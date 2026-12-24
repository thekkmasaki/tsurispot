#!/usr/bin/env node
/**
 * Instagram に付いた新しいコメントを集めて知らせる: 取得 → Redis に控える → Discord とメール（GAS 経由）
 *
 *   node scripts/sns/comments/run.mjs
 *
 * - 読み取りだけ。返信・非表示・削除はしない。
 * - 控えは Redis のハッシュ sns:ig:comments（コメントID → JSON）。同じコメントは1回しか知らせない。
 *   届いたかは送り先ごとに記録し、失敗した送り先だけ次の回で送り直す。
 * - 公開リポジトリの実行ログは誰でも読めるので、コメントの本文や名前はログに出さない（件数だけ）。
 *
 * 必要な環境変数: INSTAGRAM_USER_ID / INSTAGRAM_ACCESS_TOKEN, UPSTASH_REDIS_REST_URL / _TOKEN,
 *   DISCORD_WEBHOOK_URL, ADMIN_RECONCILE_TOKEN（メール用。サイトの /api/admin/sns-comments を呼ぶ）
 */
import { discord, getToken, redis } from "../ranking-reel/lib.mjs";
import { buildDigest, fetchComments, splitBlocks } from "./collect.mjs";

const KEY = "sns:ig:comments";
const FIRST_RUN_DAYS = 7; // 初回は過去のコメントが一度に出るため、直近分だけ知らせる
const KEEP_DAYS = 180; // 控えを残す日数（見る投稿は90日以内なので、消しても再通知にはならない）
const MAIL_MAX = 30; // メール1通に載せる件数（残りは次の回）
const SITE = process.env.SITE_BASE_URL || "https://tsurispot.com";

/** 同じ警告は3日に1回だけ Discord に出す */
async function warn(kind, message) {
  console.log(`::warning::${message}`);
  const first = await redis(["SET", `sns:ig:comments:warn:${kind}`, "1", "NX", "EX", String(3 * 86400)]);
  if (first === "OK") await discord(`⚠️ **インスタのコメント収集** ${message}\n手順: scripts/sns/comments/README.md`);
}

async function sendDiscord({ summary, blocks }) {
  const hook = process.env.DISCORD_WEBHOOK_URL;
  if (!hook) throw new Error("DISCORD_WEBHOOK_URL が未設定");
  for (const content of splitBlocks([`💬 **インスタの新しいコメント** ${summary}`, ...blocks])) {
    const res = await fetch(hook, {
      method: "POST", headers: { "Content-Type": "application/json" },
      // コメントに @everyone などが書かれていても通知を飛ばさない。リンクの展開もしない
      body: JSON.stringify({ content, allowed_mentions: { parse: [] }, flags: 4 }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  }
}

async function sendMail({ summary, blocks }) {
  if (!process.env.ADMIN_RECONCILE_TOKEN) throw new Error("ADMIN_RECONCILE_TOKEN が未設定");
  const res = await fetch(`${SITE}/api/admin/sns-comments`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.ADMIN_RECONCILE_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ summary, text: blocks.join("\n\n") }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

const userId = process.env.INSTAGRAM_USER_ID;
// Redis が無いと「知らせ済み」を覚えられず、毎回すべてのコメントを知らせてしまう
if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) { console.log("::error::Redis の認証情報が未登録"); process.exit(1); }
const token = await getToken("instagram");
if (!userId || !token) { console.log("::error::Instagram の認証情報が未登録"); process.exit(1); }

let result;
try {
  result = await fetchComments({ userId, token });
} catch (e) {
  const denied = e.code === 10 || (e.code >= 200 && e.code < 300);
  if (!denied) {
    await warn("fetch", `コメントの取得に失敗しました（code ${e.code ?? "なし"}）: ${e.message}`);
    process.exit(1);
  }
  await warn("permission", `コメントを読む権限がありません（code ${e.code}）。トークンに instagram_business_manage_comments を付けて作り直す必要があります。`);
  process.exit(0);
}
// 権限のエラーは出ないのに中身だけ空のときは、Meta アプリが公開（ライブ）になっていない疑い
if (result.counted > 0 && result.fetched === 0) {
  await warn("empty", `コメントが${result.counted}件あるのに中身を読めません。Meta のアプリが未公開（開発モード）の可能性があります。`);
  process.exit(0);
}

// HGETALL は [キー, 値, キー, 値, …] で返る
const flat = (await redis(["HGETALL", KEY])) ?? [];
const saved = new Map();
for (let i = 0; i < flat.length; i += 2) saved.set(flat[i], JSON.parse(flat[i + 1]));
const save = async (records) => {
  if (records.length) await redis(["HSET", KEY, ...records.flatMap((r) => [r.id, JSON.stringify(r)])]);
};

const now = Date.now();
const firstRun = saved.size === 0;
const fresh = result.comments.filter((c) => !saved.has(c.id)).map((c) => {
  const old = firstRun && now - Date.parse(c.at) > FIRST_RUN_DAYS * 864e5;
  return { ...c, foundAt: new Date(now).toISOString(), sent: { discord: old, mail: old } };
});
await save(fresh);
for (const r of fresh) saved.set(r.id, r);
console.log(`コメント ${result.comments.length}件中、新しいもの ${fresh.length}件${firstRun ? `（初回。知らせるのは直近${FIRST_RUN_DAYS}日分）` : ""}`);

let failed = false;
for (const [channel, send, max] of [["discord", sendDiscord, Infinity], ["mail", sendMail, MAIL_MAX]]) {
  const pending = [...saved.values()].filter((r) => !r.sent[channel]).slice(0, max);
  if (!pending.length) continue;
  try {
    await send(buildDigest(pending));
    for (const r of pending) r.sent[channel] = true;
    await save(pending);
    console.log(`${channel}: ${pending.length}件を知らせた`);
  } catch (e) {
    failed = true;
    console.log(`::warning::${channel} への通知に失敗（次の回で送り直す）: ${e.message}`);
  }
}

const expired = [...saved.values()].filter((r) => now - Date.parse(r.foundAt) > KEEP_DAYS * 864e5 && r.sent.discord && r.sent.mail);
if (expired.length) await redis(["HDEL", KEY, ...expired.map((r) => r.id)]);
process.exit(failed ? 1 : 0);
