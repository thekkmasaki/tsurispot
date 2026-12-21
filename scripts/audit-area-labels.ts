/**
 * エリア表示（region.areaName）の取り違えの候補を一覧にする（全スポット）。
 *
 * 2026-12-21 千葉ヒラメTOP8リールの見直しで、一括生成ファイル（*-e8 / *-a12 / *-a13 など）の
 * 千葉のスポットに同じエリアがまとめて付いていた（片貝が「外房・勝浦」、本須賀が「鴨川・天津小湊」）。
 * 11月の補正（generated/spot-region-overrides.json）は座標の逆ジオコーダで照合したため、
 * 座標が沖合・内陸にずれているスポットを取りこぼしていた。ここでは住所の市区町村ごとに
 * 多数派のエリアと食い違うものを出す。自動では直さない（多数派が正しいとは限らないため、人が見て補正表に足す）。
 *
 * 使い方: npx --yes tsx@4.23.15 scripts/audit-area-labels.ts [--pref 千葉県]
 */
import { fishingSpots } from "@/lib/data/spots";

const prefArg = process.argv.includes("--pref") ? process.argv[process.argv.indexOf("--pref") + 1] : undefined;
const cityOf = (addr: string) => {
  const m = (addr || "").replace(/〒[\d-]+\s*/, "").match(/(?:都|道|府|県)(.+?郡)?(.+?[市区町村])/);
  return m ? m[2] : "";
};
type Spot = (typeof fishingSpots)[number];
const byPrefCity = new Map<string, Map<string, Spot[]>>();
const areaCities = new Map<string, Map<string, number>>();
for (const s of fishingSpots) {
  const city = cityOf(s.address);
  if (!city) continue;
  const key = `${s.region.prefecture}|${city}`;
  const m = byPrefCity.get(key) ?? new Map<string, Spot[]>();
  m.set(s.region.areaName, [...(m.get(s.region.areaName) ?? []), s]);
  byPrefCity.set(key, m);
  const ak = `${s.region.prefecture}|${s.region.areaName}`;
  const am = areaCities.get(ak) ?? new Map<string, number>();
  am.set(city, (am.get(city) ?? 0) + 1);
  areaCities.set(ak, am);
}
const rows: string[] = [];
for (const [key, m] of byPrefCity) {
  const [pref, city] = key.split("|");
  if (prefArg && pref !== prefArg) continue;
  const total = [...m.values()].reduce((x, y) => x + y.length, 0);
  const [majArea, majSpots] = [...m].sort((a, b) => b[1].length - a[1].length)[0];
  // 多数派がはっきりしている市区町村だけ（3件以上・6割以上）
  if (majSpots.length < 3 || majSpots.length / total < 0.6) continue;
  for (const [area, spots] of m) {
    if (area === majArea) continue;
    if (area.includes(city.replace(/[市区町村]$/, ""))) continue; // エリア名に市町村名が入っていれば正しい
    const am = areaCities.get(`${pref}|${area}`)!;
    const here = am.get(city) ?? 0;
    const all = [...am.values()].reduce((x, y) => x + y, 0);
    if (here / all > 0.25) continue; // そのエリア名がこの市町村でもよく使われている
    for (const s of spots) rows.push([s.slug, s.name, `${pref}${city}`, area, `多数派: ${majArea}`].join("\t"));
  }
}
console.log(rows.sort().join("\n"));
console.error(`候補 ${rows.length} 件（補正済みは generated/spot-region-overrides.json）`);
