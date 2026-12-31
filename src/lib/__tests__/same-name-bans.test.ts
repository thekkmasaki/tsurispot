import { describe, expect, it } from "vitest";
import { fishingSpots, getSpotBySlug } from "@/lib/data/spots";
import { countRestrictedByMunicipality, getPrefectureRestrictedSpots } from "@/lib/data/prefecture-restricted-spots";
import { findSameNameBans, SAME_NAME_MAX_KM } from "@/lib/same-name-bans";
import { haversineKm } from "@/lib/geo/distance";
import { generateImprovedFAQs } from "@/lib/utils/spot-content-generator";

describe("同じ名前の近くの釣り場の禁止情報", () => {
  it("城ヶ島のページから、城ヶ島岸壁の情報に行ける", () => {
    expect(findSameNameBans(getSpotBySlug("jogashima6")!, fishingSpots).map((s) => s.slug)).toContain("jogashima-wharf");
  });

  it("出すのは、禁止の登録があり、3km以内で、同じ県の釣り場だけ", () => {
    let pages = 0;
    for (const spot of fishingSpots) {
      const bans = findSameNameBans(spot, fishingSpots);
      if (bans.length > 0) pages++;
      for (const b of bans) {
        expect(spot.fishingBan, spot.slug).toBeUndefined();
        expect(b.fishingBan, b.slug).toBeDefined();
        expect(b.region.prefecture, b.slug).toBe(spot.region.prefecture);
        expect(haversineKm(spot.latitude, spot.longitude, b.latitude, b.longitude), b.slug).toBeLessThanOrEqual(SAME_NAME_MAX_KM);
      }
    }
    expect(pages).toBeGreaterThan(0);
    expect(pages).toBeLessThan(60);
  });
});

describe("「○○は釣り禁止ですか？」への答え", () => {
  it("一部禁止の釣り場は、全面禁止ではないことと理由を最初に答える", () => {
    const partial = fishingSpots.filter((s) => s.fishingBan?.scope === "partial" && !s.isManagedPond);
    expect(partial.length).toBeGreaterThan(300);
    for (const s of partial) {
      const [first] = generateImprovedFAQs(s);
      expect(first.question, s.slug).toBe(`${s.name}は釣り禁止ですか？`);
      expect(first.answer, s.slug).toMatch(/^全面禁止ではありませんが/);
      expect(first.answer, s.slug).toContain(s.fishingBan!.reason);
    }
  });
});

describe("県別ルールページの市区町村", () => {
  it("件数の合計は、市区町村を取れた釣り場の数と同じ", () => {
    const entries = getPrefectureRestrictedSpots("大分県");
    const counts = countRestrictedByMunicipality(entries);
    expect(counts.reduce((n, c) => n + c.count, 0)).toBe(entries.filter((e) => e.municipality).length);
    expect(counts.map((c) => c.name)).toContain("佐伯市");
  });
});
