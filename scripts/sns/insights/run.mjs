#!/usr/bin/env node
/**
 * インスタの成績を記録する（読み取りだけ）。毎日フォロワー数を Redis に残し、木曜（または --report）に1週間のまとめを Discord に送る。
 * リポジトリは公開で実行ログも誰でも見られるため、数字はログに出さない。
 * 再生数・保存・シェア・視聴秒は instagram_business_manage_insights の許可が要る。無ければ、いいねとコメントだけでまとめる。
 */
import { call, igHost } from "../ranking-reel/platforms.mjs";
import { redis, getToken, discord, readLedger, hashRows } from "../ranking-reel/lib.mjs";
import { buildReport, jstDate } from "./report.mjs";

const FOLLOWERS_KEY = "sns:ig:followers"; // ハッシュ: 日付 → 人数
const userId = process.env.INSTAGRAM_USER_ID;
const token = await getToken("instagram");
if (!userId || !token) { console.log("インスタの認証情報が無いためスキップ"); process.exit(0); }
const host = igHost(token);
const today = jstDate(new Date().toISOString());

const me = await call(`${host}/${userId}`, { fields: "followers_count", access_token: token }, "GET");
if (Number.isFinite(me.followers_count)) await redis(["HSET", FOLLOWERS_KEY, today, String(me.followers_count)]);
console.log(Number.isFinite(me.followers_count) ? `${today} のフォロワー数を記録しました` : "フォロワー数は読めませんでした");

const thursday = new Date(`${today}T00:00:00Z`).getUTCDay() === 4;
if (!process.argv.includes("--report")) {
  if (!thursday) process.exit(0);
  // 1日に何度動いても、まとめは1回だけ
  if ((await redis(["SET", `sns:ig:report:${today}`, "1", "NX", "EX", "172800"])) !== "OK") process.exit(0);
}

const { data = [] } = await call(`${host}/${userId}/media`, { fields: "id,permalink,timestamp,media_product_type,like_count,comments_count", limit: "50", access_token: token }, "GET");
const reels = data.filter((m) => m.media_product_type === "REELS").map((m) => ({ id: m.id, at: m.timestamp, permalink: m.permalink, likes: m.like_count, comments: m.comments_count }));
let insightError = null;
for (const r of reels) {
  if (Date.now() - Date.parse(r.at) > 9 * 864e5 || insightError) continue;
  try {
    const { data: rows = [] } = await call(`${host}/${r.id}/insights`, { metric: "views,reach,saved,shares,ig_reels_avg_watch_time", access_token: token }, "GET");
    for (const m of rows) r[m.name === "ig_reels_avg_watch_time" ? "watch" : m.name] = m.name === "ig_reels_avg_watch_time" ? m.values?.[0]?.value / 1000 : m.values?.[0]?.value;
  } catch (e) { insightError = e; }
}
const tips = Object.fromEntries((await readLedger(90)).filter((e) => e.tip && e.instagram).map((e) => [e.instagram, e.tip]));
const followers = Object.entries(hashRows(await redis(["HGETALL", FOLLOWERS_KEY]))).map(([date, count]) => ({ date, count })).sort((a, b) => a.date.localeCompare(b.date));
await discord(buildReport({ reels, tips, followers }) + (insightError ? `\n⚠️ 再生数・保存・シェアは読めませんでした（code ${insightError.code ?? "不明"}）。インスタの鍵に instagram_business_manage_insights の許可が要ります。` : ""));
console.log("まとめを Discord に送りました");
