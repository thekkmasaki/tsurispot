#!/usr/bin/env node
/**
 * 意外な事実ショートを YouTube に予約する（公開時刻は YouTube が守る）。
 *   node scripts/sns/fact-reel/youtube-run.mjs --from 1 --to 7 [--start 2027-01-02] [--dry-run]
 * 予約済みは Redis のハッシュ sns:yt:facts（slug → JSON）。同じ動画は2回上げない。
 */
import fs from "fs";
import path from "path";
import { redis, discord } from "../ranking-reel/lib.mjs";
import { uploadYouTubeVideo, youtubeConfigured } from "../youtube.mjs";
import { findFact } from "./facts.mjs";
import { renderFact } from "./render.mjs";
import { START, youtubePlan } from "./youtube-plan.mjs";

const KEY = "sns:yt:facts";
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const dryRun = process.argv.includes("--dry-run"), from = Number(arg("from", 1)), to = Number(arg("to", 7)), start = arg("start", START);
const outDir = path.resolve(arg("out", "out/fact-shorts"));
fs.mkdirSync(outDir, { recursive: true });

if (!(from >= 1 && to >= from)) throw new Error(`範囲が正しくありません: ${from}〜${to}`);
const items = youtubePlan(start).filter((p) => p.no >= from && p.no <= to);
if (!dryRun && !youtubeConfigured()) throw new Error("YouTube の認証情報がありません");
// 予約の記録が読めないときは二重に上げるおそれがあるので止める
if (!dryRun && !(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)) throw new Error("予約の記録（Redis）を読めません");
// 過ぎた日時は YouTube がすぐ公開してしまうので、1本でもあれば何も上げずに止める
const late = items.filter((p) => new Date(p.publishAt).getTime() < Date.now() + 15 * 60e3);
if (!dryRun && late.length) throw new Error(`公開日時が過ぎています: ${late.map((p) => p.no).join(", ")}（--start を直してください）`);

const jst = (iso) => new Date(iso).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", weekday: "short", hour: "2-digit", minute: "2-digit" });
const lines = [];
for (const p of items) {
  if (!dryRun && (await redis(["HEXISTS", KEY, p.slug]))) { console.log(`${p.no} ${p.slug}: 予約済み`); continue; }
  const file = path.join(outDir, `${String(p.no).padStart(2, "0")}-${p.slug}.mp4`);
  await renderFact(findFact(p.slug), null, file);
  fs.writeFileSync(file.replace(/mp4$/, "json"), JSON.stringify(p, null, 2));
  if (dryRun) { console.log(`[dry-run] ${p.no} ${jst(p.publishAt)} ${p.title}`); continue; }
  const r = await uploadYouTubeVideo({ file, title: p.title, description: p.description, tags: p.tags, publishAt: p.publishAt });
  await redis(["HSET", KEY, p.slug, JSON.stringify({ id: r.id, publishAt: p.publishAt, at: new Date().toISOString() })]);
  lines.push(`${jst(p.publishAt)} ${p.title}\n${r.url}`);
  console.log(`${p.no} ${p.slug}: ${r.url} → ${r.publishAt ?? "公開日時が付いていません"}`);
  if (!r.publishAt) throw new Error("公開日時が付かないまま上がりました（非公開のまま）。YouTube Studio を確認してください");
}
if (lines.length) await discord(`📅 **YouTube ショートを予約** ${lines.length}本\n${lines.join("\n")}`.slice(0, 1900));
