/** SNSランキング投稿の共通ユーティリティ（Redis台帳・トークン・Discord・S3） */
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import { fileURLToPath } from "url";

export const LEDGER_KEY = "sns:ranking:ledger";
// 週次の事前チェック（PRECHECK.md）で承認したお題。ハッシュ: フィールド "YYYY-MM-DD-am|pm" → JSON
export const APPROVED_KEY = "sns:ranking:approved";
export const TOKEN_KEYS = { instagram: "sns:token:instagram", threads: "sns:token:threads" };

// ── Upstash Redis (REST) ──
function redisCfg() {
  const url = (process.env.UPSTASH_REDIS_REST_URL ?? "").trim();
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN ?? "").trim();
  return url && token ? { url, token } : null;
}
export async function redis(cmd) {
  const cfg = redisCfg();
  if (!cfg) return null;
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  if (!res.ok) throw new Error(`Redis ${cmd[0]} 失敗: HTTP ${res.status}`);
  return (await res.json()).result;
}

/** 直近の投稿履歴（新しい順） */
export async function readLedger(n = 90) {
  const rows = (await redis(["LRANGE", LEDGER_KEY, "0", String(n - 1)])) ?? [];
  return rows.map((r) => { try { return JSON.parse(r); } catch { return null; } }).filter(Boolean);
}
export async function appendLedger(entry) {
  await redis(["LPUSH", LEDGER_KEY, JSON.stringify(entry)]);
  await redis(["LTRIM", LEDGER_KEY, "0", "399"]);
}

/** HGETALL の結果（[キー, JSON, ...] の並び）を { キー: 値 } にする。読めない行は捨てる */
export function hashRows(flat) {
  const out = {};
  for (let i = 0; i + 1 < (flat?.length ?? 0); i += 2) {
    try { out[flat[i]] = JSON.parse(flat[i + 1]); } catch { /* 壊れた行は無視 */ }
  }
  return out;
}
/** 今日から from の前日までの承認のうち、まだ投稿していない枠（古い順。投稿しない枠も含む） */
export function pendingApprovals(approved, ledger, today, from) {
  const posted = new Set(ledger.filter((e) => e.ok).map((e) => `${e.date}-${e.slot === "am" ? "am" : "pm"}`));
  return approved
    .filter((e) => e?.date >= today && e.date < from && !posted.has(`${e.date}-${e.slot}`))
    .sort((a, b) => `${a.date}-${a.slot}`.localeCompare(`${b.date}-${b.slot}`));
}

const SELECT_TOPIC = path.join(path.dirname(fileURLToPath(import.meta.url)), "select-topic.ts");
/**
 * 承認のとおりにお題を作る（投稿はしない）。投稿（run.mjs）・承認の保存・作れるかの確認（plan-week.mjs）が同じものを使う。
 * 承認のあとに釣り禁止や休業が登録されると、確かめた釣り場が落ちることがある。予備（spare）があればその分だけ入れ替わる。
 * 返り値: topic（作れないときは null）/ banChanged（一部禁止の説明が変わった釣り場）/ reason（作れない理由）/ dropped（落ちた釣り場の slug）/ crashed（条件ではなくエラーで止まった）
 */
export function selectApproved(approval, extraArgs = [], runner = ["npx", "--yes", "tsx@4.23.15"]) {
  const args = ["--date", approval.date, ...extraArgs, "--pref", approval.pref, "--fish", approval.fish];
  if (approval.excludeSpots?.length) args.push("--exclude-spots", approval.excludeSpots.join(","));
  if (approval.spots?.length) args.push("--only-spots", approval.spots.join(","));
  if (approval.spare?.length) args.push("--spare-spots", approval.spare.join(","));
  const r = spawnSync(runner[0], [...runner.slice(1), SELECT_TOPIC, ...args], { encoding: "utf8", maxBuffer: 1e8 });
  if (r.stderr) process.stderr.write(r.stderr);
  // 終了コード2 = 条件に合わず作れない。それ以外の失敗は仕組みの故障として分ける
  if (r.status !== 0) {
    return { topic: null, dropped: [], banChanged: [], crashed: r.status !== 2, reason: (r.stderr || String(r.error ?? "")).trim().split("\n").pop() || "原因不明" };
  }
  const topic = JSON.parse(r.stdout);
  // excludeSpots だけの承認は select-topic 側に下限が無いので、ここで同じ下限（3件）を掛ける
  if (topic.spots.length < 3) return { topic: null, dropped: [], banChanged: [], crashed: false, reason: `載せられる釣り場が${topic.spots.length}件しかない` };
  const used = new Set(topic.spots.map((s) => s.slug));
  const dropped = (approval.spots ?? []).filter((x) => !used.has(x));
  // 承認のあとに「一部だけ禁止」の説明が付いた・変わった釣り場（保存した banLabels と比べる。載せるのは今の説明）
  const before = approval.banLabels ?? {};
  const banChanged = approval.spots?.length
    ? topic.spots.filter((s) => (s.ban?.label ?? "") !== (before[s.slug] ?? "")).map((s) => `${s.slug}: ${s.ban?.label ?? "説明なし"}`)
    : [];
  // ひとこと（営業日など）の「○か所」は、実際に載る数に合わせる
  if (approval.lead) topic.lead = approval.lead.replace(/\d+か所/, `${topic.spots.length}か所`);
  return { topic, dropped, banChanged, crashed: false, reason: null };
}

/** まだ投稿の時刻が来ていない承認だけを残す（朝は7:30、夜は19:55に出る。hour は日本時間の時） */
export function upcomingApprovals(pending, today, hour) {
  return pending.filter((e) => !e.skip && (e.date > today || (e.slot === "am" ? hour < 7 : hour < 20)));
}

/** トークン: Redis（自動更新済みの最新値）→ 環境変数（初期値）の順に採用 */
export async function getToken(platform) {
  try {
    const v = await redis(["GET", TOKEN_KEYS[platform]]);
    if (v) return v;
  } catch (e) { console.warn(`Redisからトークン取得失敗(${platform}): ${e.message}`); }
  return platform === "instagram" ? process.env.INSTAGRAM_ACCESS_TOKEN : process.env.THREADS_ACCESS_TOKEN;
}

// ── Discord ──
export async function discord(content, filePath) {
  const hook = process.env.DISCORD_WEBHOOK_URL;
  if (!hook) return;
  try {
    if (filePath && fs.existsSync(filePath)) {
      const fd = new FormData();
      fd.append("payload_json", JSON.stringify({ content }));
      const ext = filePath.split(".").pop().toLowerCase();
      const type = ext === "mp4" ? "video/mp4" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : "image/png";
      fd.append("files[0]", new Blob([fs.readFileSync(filePath)], { type }), `post.${ext}`);
      await fetch(hook, { method: "POST", body: fd });
    } else {
      await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content }) });
    }
  } catch (e) { console.warn("Discord通知失敗:", e.message); }
}

// ── S3（公開読み取りの既存バケット。Instagram/Threads が URL から取得するため） ──
const BUCKET = process.env.SNS_MEDIA_BUCKET || "tsurispot-uploads";
const REGION = process.env.AWS_REGION || "ap-northeast-1";
let s3mod, s3client;
async function s3() {
  s3mod ??= await import("@aws-sdk/client-s3");
  s3client ??= new s3mod.S3Client({ region: REGION });
  return { client: s3client, m: s3mod };
}
export async function uploadPublic(localPath, key, contentType) {
  const { client, m } = await s3();
  await client.send(new m.PutObjectCommand({
    Bucket: BUCKET, Key: key, Body: fs.readFileSync(localPath), ContentType: contentType, CacheControl: "public, max-age=86400",
  }));
  return `https://${BUCKET}.s3.${REGION}.amazonaws.com/${key}`;
}
export async function removePublic(key) {
  try { const { client, m } = await s3(); await client.send(new m.DeleteObjectCommand({ Bucket: BUCKET, Key: key })); } catch (e) { console.warn("S3削除失敗:", key, e.message); }
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
