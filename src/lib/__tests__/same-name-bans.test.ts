import { describe, expect, it } from "vitest";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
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
  it("一部禁止の釣り場は、場所によることと理由を最初に答える", () => {
    const partial = fishingSpots.filter((s) => s.fishingBan?.scope === "partial" && !s.isManagedPond);
    expect(partial.length).toBeGreaterThan(300);
    for (const s of partial) {
      const [first] = generateImprovedFAQs(s);
      expect(first.question, s.slug).toBe(`${s.name}は釣り禁止ですか？`);
      // 釣りができると公式の案内で確かめた所は、「場所によります」ではなく釣りができることを先に答える
      if (s.fishingBan!.open) expect(first.answer.startsWith(s.fishingBan!.open.headline), s.slug).toBe(true);
      else expect(first.answer, s.slug).toMatch(/^場所によります。/);
      expect(first.answer, s.slug).toContain(s.fishingBan!.reason);
    }
  });
});

describe("釣りはできて、一部だけが禁止の所（fishingBan.open）", () => {
  const open = fishingSpots.filter((s) => s.fishingBan?.open);

  it("公式の出典があり、一部禁止のときだけ使う", () => {
    expect(open.map((s) => s.slug)).toContain("azure-maiko");
    for (const s of open) {
      const ban = s.fishingBan!;
      expect(ban.scope, s.slug).toBe("partial");
      expect(ban.basis ?? "official", s.slug).toBe("official");
      expect(ban.open!.headline, s.slug).toMatch(/釣りができ(ます|る)|釣りのできる|釣り場です|釣りは.*できます/);
      expect(ban.open!.headline + ban.open!.label, s.slug).toMatch(/禁止/);
      expect(ban.open!.label.length, s.slug).toBeLessThanOrEqual(22);
      if (ban.announcedAt) expect(ban.announcedAt <= ban.confirmedAt, s.slug).toBe(true);
    }
  });

  it("要約のラベルでも、釣りができることと禁止の両方が分かる", () => {
    const s = open.find((x) => x.slug === "azure-maiko")!;
    expect(getSpotRestrictionSummary(s)?.label).toBe("釣り可・柵の中は立入禁止");
    expect(getSpotRestrictionSummary(s)?.level).toBe("ban-partial");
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
