#!/usr/bin/env node
/**
 * 釣果週報の表（data/weekly-raw.json）から、スポット×魚種の根拠データを作る。
 *
 *   node scripts/catch-evidence/fetch-weekly-reports.mjs      # 先に週報の表を取得
 *   node scripts/catch-evidence/build-weekly-evidence.mjs     # 根拠データを更新
 *   node scripts/catch-evidence/build-weekly-evidence.mjs --report   # 書き込まずに集計だけ表示
 *
 * 出力: src/lib/data/generated/weekly-catch-evidence.json
 *   spots: { "<スポットslug>": { "<魚種slug>": { months: [月], weeks: 週報の本数, last: 最新の週報slug } } }
 *
 * 判定（リンクされた行だけ使う・船や沖の釣果を除く・魚名の対応づけ）は
 * src/lib/catch-evidence/ にあり、テストもそちら。ここは本番と同じスポット・魚種データを
 * esbuild で読み込んで当てるだけ（scripts/spot-quality-stats.mjs と同じ方式）。
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "scripts/catch-evidence/data/weekly-raw.json");
const OUT = path.join(ROOT, "src/lib/data/generated/weekly-catch-evidence.json");
const REPORT_ONLY = process.argv.includes("--report");

if (!fs.existsSync(RAW)) {
  console.error(`${path.relative(ROOT, RAW)} がありません。先に fetch-weekly-reports.mjs を実行してください。`);
  process.exit(1);
}

async function loadRuntime() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "tsurispot-evidence-"));
  const outfile = path.join(tmpDir, "bundle.mjs");
  try {
    await build({
      stdin: {
        contents: `
          export { fishingSpots, dedupRedirects } from './src/lib/data/spots';
          export { fishSpecies } from './src/lib/data/fish';
          export { buildFishNameIndex, CANONICAL_FISH } from './src/lib/catch-evidence/fish-names';
          export { buildWeeklyEvidence } from './src/lib/catch-evidence/weekly-evidence';
        `,
        resolveDir: ROOT,
        loader: "ts",
      },
      bundle: true,
      format: "esm",
      platform: "node",
      tsconfig: path.join(ROOT, "tsconfig.json"),
      outfile,
      logLevel: "error",
    });
    return await import(pathToFileURL(outfile).href);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

const { fishingSpots, dedupRedirects, fishSpecies, buildFishNameIndex, CANONICAL_FISH, buildWeeklyEvidence } =
  await loadRuntime();

const SEA_TYPES = new Set(["port", "breakwater", "pier", "beach", "rocky", "surf"]);
const spotBySlug = new Map(fishingSpots.map((s) => [s.slug, s]));
const categoryBySlug = new Map(fishSpecies.map((f) => [f.slug, f.category]));

const raw = JSON.parse(fs.readFileSync(RAW, "utf-8"));
const evidence = buildWeeklyEvidence(raw.reports, {
  fishIndex: buildFishNameIndex(fishSpecies),
  resolveSpot: (slug) => {
    const spot = spotBySlug.get(dedupRedirects.get(slug) ?? slug);
    return spot ? { slug: spot.slug, isSea: SEA_TYPES.has(spot.spotType) } : null;
  },
  fishCategory: (slug) => categoryBySlug.get(slug),
});

const s = evidence.stats;
console.log(`週報 ${s.reports}本（${s.from}〜${s.to}）/ 行 ${s.rows}`);
console.log(`  スポットにリンクされた行 ${s.linkedRows} → 船・沖 ${s.boatRows} / 公開スポットに無い ${s.unknownSpotRows} / 根拠にした行 ${s.usedRows}`);
console.log(`  根拠: ${s.spots}スポット・${s.pairs}件（スポット×魚種）`);
const top = Object.entries(evidence.unmatched).sort((a, b) => b[1] - a[1]);
console.log(`  魚種マスタに対応づけられなかった表記 ${top.length}種: ${top.slice(0, 40).map(([k, v]) => `${k}×${v}`).join("、")}`);

if (!REPORT_ONLY) {
  const lines = Object.entries(evidence.spots).map(([slug, fish]) => `${JSON.stringify(slug)}:${JSON.stringify(fish)}`);
  const head = {
    generatedAt: raw.fetchedAt,
    reports: s.reports,
    from: s.from,
    to: s.to,
    spotCount: s.spots,
    pairCount: s.pairs,
    equivalents: CANONICAL_FISH,
  };
  // 1スポット1行。週報が増えても差分が読めるようにする
  fs.writeFileSync(OUT, `${JSON.stringify(head).slice(0, -1)},"spots":{\n${lines.join(",\n")}\n}}\n`);
  console.log(`書き出し: ${path.relative(ROOT, OUT)}`);
}
