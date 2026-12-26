/**
 * 「最後に釣果が確認された月」（src/lib/data/generated/last-confirmed-catch.json）を作る。
 *
 *   npx --yes tsx@4.23.15 scripts/catch-evidence/build-last-confirmed.ts [--list]
 *
 * 入力:
 * - scripts/output/spot-verification/*.json … 全スポット見直し（2026-12）の確認記録。URL・日付・メモつき
 * - src/lib/data/spot-weekly-evidence-fixes.ts … 釣果週報（2026-03〜12）でスポットにリンクされ、2週以上出た魚
 * 週報は 2026-03 からなので年は 2026 で固定（WEEKLY_YEAR）。
 * いま「釣れる魚」に載っている魚だけを出す。全面釣り禁止の釣り場は釣れる魚が空なので何も出ない。
 * --list を付けると、数えなかった記録と理由を標準出力に出す。
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fishingSpots } from "@/lib/data/spots";
import { spotWeeklyEvidenceFixes } from "@/lib/data/spot-weekly-evidence-fixes";
import { buildPlaceIndex, lastConfirmedMonth, rejectReason, type EvidenceSource } from "@/lib/catch-evidence/last-confirmed";

const RECORDS = "scripts/output/spot-verification";
const OUT = "src/lib/data/generated/last-confirmed-catch.json";
const WEEKLY_YEAR = "2026";

interface FishRecord {
  fish?: string;
  slug?: string;
  status?: string;
  sources: EvidenceSource[];
}
interface SpotRecord {
  slug: string;
  listed: FishRecord[];
  missing: FishRecord[];
}

const today = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);
const list = process.argv.includes("--list");
const index = buildPlaceIndex(fishingSpots);

const sourcesBySpot = new Map<string, Map<string, EvidenceSource[]>>();
for (const file of readdirSync(RECORDS).filter((f) => f.endsWith(".json"))) {
  for (const rec of JSON.parse(readFileSync(`${RECORDS}/${file}`, "utf8")) as SpotRecord[]) {
    const bySlug = sourcesBySpot.get(rec.slug) ?? new Map<string, EvidenceSource[]>();
    for (const r of [...rec.listed.filter((l) => l.status === "confirmed"), ...rec.missing]) {
      const fish = r.fish ?? r.slug;
      if (fish) bySlug.set(fish, [...(bySlug.get(fish) ?? []), ...r.sources]);
    }
    sourcesBySpot.set(rec.slug, bySlug);
  }
}

const months: Record<string, Record<string, string>> = {};
const count = { listed: 0, confirmed: 0, dated: 0 };
const rejected: Record<string, number> = {};
for (const spot of fishingSpots) {
  const out: Record<string, string> = {};
  for (const fish of new Set(spot.catchableFish.map((c) => c.fish.slug))) {
    count.listed++;
    const sources = sourcesBySpot.get(spot.slug)?.get(fish) ?? [];
    if (sources.some((s) => /^20\d{2}-\d{2}/.test(s.date))) count.dated++;
    for (const s of sources) {
      const reason = rejectReason(spot, s, index, today);
      if (!reason) continue;
      rejected[reason] = (rejected[reason] ?? 0) + 1;
      if (list) console.log([reason, spot.slug, fish, s.date, s.url, s.note ?? ""].join("\t"));
    }
    let month = lastConfirmedMonth(spot, sources, index, today);
    const weekly = spotWeeklyEvidenceFixes[spot.slug]?.find((w) => w.fish === fish);
    if (weekly && weekly.months.length > 0) {
      const m = `${WEEKLY_YEAR}-${String(Math.max(...weekly.months)).padStart(2, "0")}`;
      if (!month || m > month) month = m;
    }
    if (month) {
      out[fish] = month;
      count.confirmed++;
    }
  }
  if (Object.keys(out).length > 0) months[spot.slug] = out;
}

const lines = Object.keys(months)
  .sort()
  .map((slug) => `    ${JSON.stringify(slug)}: ${JSON.stringify(months[slug])}`);
writeFileSync(
  OUT,
  `{\n  "about": "scripts/catch-evidence/build-last-confirmed.ts の生成物。手で直さない",\n  "builtOn": "${today}",\n  "months": {\n${lines.join(",\n")}\n  }\n}\n`,
);
console.error({ ...count, spots: Object.keys(months).length, rejected });
