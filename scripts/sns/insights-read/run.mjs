#!/usr/bin/env node
/**
 * 一度だけの読み取り: リール1本ごとの成績とフォロワーの増減を読み、公開鍵で暗号化して out.enc に書く。
 * 読むだけ（GET と台帳の LRANGE のみ）。ログは公開なので、数字・鍵・エラー本文は出さない。マージしない。
 */
import crypto from "crypto";
import fs from "fs";
import { call, igHost } from "../ranking-reel/platforms.mjs";
import { getToken, readLedger } from "../ranking-reel/lib.mjs";

const userId = process.env.INSTAGRAM_USER_ID, token = await getToken("instagram");
if (!userId || !token) { console.log("認証情報なし"); process.exit(1); }
const host = igHost(token), out = { at: new Date().toISOString(), errors: {} };
const get = (p, q) => call(`${host}/${p}`, { ...q, access_token: token }, "GET");
const clean = (e) => String(e?.message ?? e).split(token).join("***").slice(0, 300);
const tryGet = async (name, p, q) => { try { return await get(p, q); } catch (e) { (out.errors[name] ??= []).push({ code: e.code, m: clean(e) }); return null; } };

out.me = await tryGet("me", userId, { fields: "username,followers_count,follows_count,media_count" });
const media = [];
let after;
for (let i = 0; i < 12; i++) {
  const r = await tryGet("media", `${userId}/media`, { fields: "id,permalink,timestamp,media_type,media_product_type,like_count,comments_count,caption", limit: "50", ...(after ? { after } : {}) });
  if (!r?.data?.length) break;
  media.push(...r.data);
  after = r.paging?.cursors?.after;
  if (!after || !r.paging?.next) break;
}
console.log(`投稿の一覧を読みました（${media.length > 0 ? "成功" : "0件"}）`);

// 使える指標を1本で確かめてから、まとめて読む
const WANT = ["views", "reach", "saved", "shares", "total_interactions", "ig_reels_avg_watch_time", "ig_reels_video_view_total_time", "reels_skip_rate", "reposts", "follows", "profile_visits", "profile_activity"];
const probe = media.find((m) => m.media_product_type === "REELS" && Date.now() - Date.parse(m.timestamp) > 2 * 864e5);
const ok = [];
if (probe) for (const m of WANT) if (await tryGet(`metric:${m}`, `${probe.id}/insights`, { metric: m })) ok.push(m);
out.metrics = ok;
console.log(`使える指標: ${ok.join(",") || "なし"}`);
if (ok.length) for (let i = 0; i < media.length; i += 5) {
  await Promise.all(media.slice(i, i + 5).map(async (m) => {
    const list = m.media_product_type === "REELS" ? ok : ok.filter((k) => !/reels/.test(k));
    const r = await tryGet("insights", `${m.id}/insights`, { metric: list.join(",") });
    for (const row of r?.data ?? []) m[row.name] = row.values?.[0]?.value ?? row.total_value?.value;
  }));
}
out.media = media;
// 公式の別の項目（view_count）でも再生数が読めるか、1本だけ確かめる
if (!ok.length && probe) {
  out.viewField = await tryGet("view_count", probe.id, { fields: "id,view_count" });
  if (out.me?.username && host.includes("facebook")) out.disc = await tryGet("business_discovery", userId, { fields: `business_discovery.username(${out.me.username}){followers_count,media.limit(50){id,permalink,view_count,like_count}}` });
}
out.hostKind = host.includes("facebook") ? "facebook" : "instagram";

// アカウント全体: 日ごとのフォロー増減・リーチ・プロフィール表示
const day = 86400, end = Math.floor(Date.now() / 1000 / day) * day;
out.followerCount = await tryGet("follower_count", `${userId}/insights`, { metric: "follower_count", period: "day", since: String(end - 29 * day), until: String(end) });
out.daily = {};
for (const [metric, breakdown] of [["follows_and_unfollows", "follow_type"], ["profile_views", ""], ["reach", "follow_type"], ["views", "follow_type"], ["reach", "media_product_type"]]) {
  const key = `${metric}|${breakdown}`;
  out.daily[key] = {};
  for (let d = 1; d <= 75; d++) {
    const since = end - d * day;
    const r = await tryGet(`daily:${key}`, `${userId}/insights`, { metric, period: "day", metric_type: "total_value", since: String(since), until: String(since + day), ...(breakdown ? { breakdown } : {}) });
    if (!r) break;
    out.daily[key][new Date(since * 1000).toISOString().slice(0, 10)] = r.data?.[0]?.total_value ?? null;
  }
  console.log(`日ごと ${key}: ${Object.keys(out.daily[key]).length ? "読めた" : "読めない"}`);
}
out.ledger = await readLedger(400);

const key = crypto.randomBytes(32), iv = crypto.randomBytes(12);
const c = crypto.createCipheriv("aes-256-gcm", key, iv);
const body = Buffer.concat([c.update(JSON.stringify(out), "utf8"), c.final()]);
const wrapped = crypto.publicEncrypt({ key: fs.readFileSync(new URL("./pubkey.txt", import.meta.url)), oaepHash: "sha256", padding: crypto.constants.RSA_PKCS1_OAEP_PADDING }, key);
fs.writeFileSync("out.enc", JSON.stringify({ k: wrapped.toString("base64"), iv: iv.toString("base64"), t: c.getAuthTag().toString("base64"), b: body.toString("base64") }));
console.log("暗号化して書き出しました");
