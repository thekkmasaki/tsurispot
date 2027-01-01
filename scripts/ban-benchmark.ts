/**
 * 釣り禁止の採点表（src/lib/ban-benchmark/）を手元で動かす。
 *
 *   npx --yes tsx@4.23.15 scripts/ban-benchmark.ts                    サイトのデータと、過去のAI調査を採点
 *   npx --yes tsx@4.23.15 scripts/ban-benchmark.ts --questions        答えを抜いた問題を書き出す（調査の手順を試すとき、AIに渡す）
 *   npx --yes tsx@4.23.15 scripts/ban-benchmark.ts --grade 回答.json  調査の回答を採点（{"slug":"banned|partial|none", ...}）
 *   npx --yes tsx@4.23.15 scripts/ban-benchmark.ts --update           known-misses.json を今の見逃しに縮める（増やさない）
 *
 * bun でも動く（bun scripts/ban-benchmark.ts）。
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { banQuestions, banQuestions2701, predictLive, resolveBenchmarkSpot } from "../src/lib/ban-benchmark/live";
import { formatBanScore, scoreBanBenchmark, type BanPrediction } from "../src/lib/ban-benchmark/score";
import banAudit from "./sns/ranking-reel/ban-audit.json";

const ROOT = path.resolve(__dirname, "..");
const KNOWN = path.join(ROOT, "src/lib/ban-benchmark/known-misses.json");
const [mode, file] = process.argv.slice(2);

/** 11/21 の全件調査（docs/audit-data）と 11/25 のリール候補調査（ban-audit.json）を合わせた、当時の判定 */
function novemberSurvey(): (slug: string) => BanPrediction | undefined {
  const csv = readFileSync(path.join(ROOT, "docs/audit-data/prohibition_classification_all.csv"), "utf8");
  const nov21 = new Map<string, BanPrediction>();
  for (const line of csv.split("\n")) {
    const m = line.match(/\/spots\/([^,]+),.*?,(prohibited|partial|page_note|unconfirmed|ok_checked),/);
    if (m) nov21.set(m[1], m[2] === "prohibited" ? "banned" : m[2] === "ok_checked" ? "none" : "partial");
  }
  const nov25 = banAudit.entries as Record<string, { verdict: string }>;
  return (slug) => {
    const a = nov21.get(slug);
    const v = nov25[slug]?.verdict;
    if (a === undefined && v === undefined) return undefined;
    const b: BanPrediction = !v || v === "lifted" ? "none" : v.endsWith("_full") ? "banned" : "partial";
    return a === "banned" || b === "banned" ? "banned" : a === "partial" || b === "partial" ? "partial" : "none";
  };
}

if (mode === "--questions") {
  // 元の並びは答えの順なので、slug 順にして渡す（並びから答えが分からないように）
  const rows = [...banQuestions].sort((a, b) => (a.slug < b.slug ? -1 : 1)).map((q) => {
    const s = resolveBenchmarkSpot(q.slug);
    return { slug: q.slug, name: q.name, pref: q.pref, address: s?.address, type: q.type, latitude: s?.latitude, longitude: s?.longitude };
  });
  console.log(JSON.stringify(rows, null, 1));
} else if (mode === "--grade" && file) {
  const answers = JSON.parse(readFileSync(file, "utf8")) as Record<string, BanPrediction>;
  const s = scoreBanBenchmark(banQuestions, (slug) => answers[slug]);
  console.log(formatBanScore(`回答の採点（${path.basename(file)}）`, banQuestions, s));
  for (const q of s.missed) console.log(`見逃し: ${q.slug} ${q.pref} ${q.name} ${q.sourceUrl}`);
  for (const q of s.falseBan) console.log(`誤禁止: ${q.slug} ${q.pref} ${q.name} ${q.sourceUrl}`);
} else {
  const s = scoreBanBenchmark(banQuestions, predictLive);
  console.log(formatBanScore("サイトのデータ（check_fishing_rules も同じデータ）", banQuestions, s));
  const s2 = scoreBanBenchmark(banQuestions2701, predictLive);
  console.log(`\n${formatBanScore("サイトのデータ（2027年1月の99問）", banQuestions2701, s2)}`);
  for (const q of [...s.missed, ...s2.missed]) console.log(`見逃し: ${q.slug} ${q.pref} ${q.name} ${q.sourceUrl}`);
  for (const q of [...s.falseBan, ...s2.falseBan]) console.log(`誤禁止: ${q.slug} ${q.pref} ${q.name} ${q.sourceUrl}`);
  console.log(`\n${formatBanScore("2026年11月のAI調査（2回分を合わせた判定）", banQuestions, scoreBanBenchmark(banQuestions, novemberSurvey()))}`);
  if (mode === "--update") {
    const missed = new Set(s.missed.map((q) => q.slug));
    const known = JSON.parse(readFileSync(KNOWN, "utf8")) as string[];
    const next = known.filter((slug) => missed.has(slug));
    writeFileSync(KNOWN, `${JSON.stringify(next, null, 2)}\n`);
    console.log(`\nknown-misses.json: ${known.length} → ${next.length}`);
  }
}
