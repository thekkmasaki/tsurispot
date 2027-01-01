/**
 * 「県＋魚」「県＋釣り方」「県＋月」ページのおすすめの並びを、出典と禁止の登録つきで出す。
 * 毎月の確かめ方は docs/monthly-pref-page-check.md。
 *
 * 使い方: npx tsx scripts/pref-page-ranking.ts aichi/fishing/anazuri miyagi/fish/haze miyagi/december kanto/fishing/jigging
 */
import { isFishListedAtSpot } from "../src/lib/data/fish-aptitude";
import { catchMatchesMethod, getMethodBySlug, getMonthBySlug, isMonthInRange } from "../src/lib/data/fishing-methods";
import { getMethodPageCheck, getPrefFishCheck, isMonthPageChecked } from "../src/lib/data/pref-page-checks";
import { getPrefectureBySlug } from "../src/lib/data/prefectures";
import { compareMonthRecommend, compareRecommend } from "../src/lib/data/recommend-order";
import { REGION_GROUPS } from "../src/lib/data/regions-group";
import { fishingSpots } from "../src/lib/data/spots";
import type { CatchableFish } from "../src/types";

for (const page of process.argv.slice(2)) {
  const [area, kind, slug] = page.split("/");
  const pref = getPrefectureBySlug(area);
  const prefNames = pref ? [pref.name] : REGION_GROUPS.find((r) => r.slug === area)?.prefectures;
  const method = kind === "fishing" ? getMethodBySlug(slug) : undefined;
  const month = getMonthBySlug(kind);
  if (!prefNames || !(method || month || kind === "fish")) {
    console.log(`\n## ${page}: 読めない指定です`);
    continue;
  }
  const matches = (cf: CatchableFish) =>
    method
      ? catchMatchesMethod(method, cf)
      : month
        ? isMonthInRange(month.num, cf.monthStart, cf.monthEnd)
        : cf.fish.slug === slug;
  const check = method ? getMethodPageCheck(area, slug) : month ? undefined : getPrefFishCheck(area, slug);
  const checked = check !== undefined || (month !== undefined && isMonthPageChecked(area, month.num));
  const rows = fishingSpots
    .filter((s) => prefNames.includes(s.region.prefecture))
    .map((spot) => ({
      spot,
      catches: spot.catchableFish.filter((cf) => matches(cf) && isFishListedAtSpot(spot, cf.fish.slug)),
    }))
    .filter((r) => r.catches.length > 0)
    .sort((a, b) => (month ? compareMonthRecommend : compareRecommend)(a, b, checked));

  console.log(`\n## ${page} ${rows.length}か所 よく釣れる月=${check?.peakMonths.join(",") ?? "-"} 確かめた日=${check?.checkedAt ?? "-"}`);
  rows.slice(0, 10).forEach(({ spot, catches }, i) => {
    const fish = catches.map((cf) => `${cf.fish.name}${cf.monthStart}-${cf.monthEnd}月/${cf.method || "釣り方なし"}${cf.source ? "◎" : ""}`);
    console.log(`${i + 1}. ${spot.name} [${spot.slug}] ★${spot.rating} ${fish.join(" ")}`);
    if (spot.fishingBan) console.log(`   禁止の登録（${spot.fishingBan.scope}）: ${spot.fishingBan.reason ?? ""}`);
  });
}
