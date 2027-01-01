import { describe, expect, it } from "vitest";
import { fishingSpots, getSpotBySlug } from "@/lib/data/spots";
import { weeklyRowFishNames } from "@/lib/data/last-confirmed-catch";
import { buildFishEntries, fishAnchorId, seasonRangeText } from "@/lib/spot-fish-entries";
import { findParentSpot, findSubSpots, SUB_SPOT_LIMIT, SUB_SPOT_MAX_KM, subSpotBaseName } from "@/lib/sub-spots";

describe("魚ごとの欄（「沼津港のアジ」）", () => {
  it("同じ魚は1つの欄にまとめ、登録された行を落とさない", () => {
    for (const s of fishingSpots) {
      const entries = buildFishEntries(s.catchableFish);
      const ids = entries.map((e) => fishAnchorId(e.slug));
      expect(new Set(ids).size, s.slug).toBe(ids.length);
      expect(entries.flatMap((e) => e.rows).length, s.slug).toBe(s.catchableFish.length);
    }
  });

  it("時期は登録どおりに書き、12か月続くときだけ「一年中」にする", () => {
    expect(seasonRangeText(5, 11)).toBe("5月〜11月");
    expect(seasonRangeText(11, 4)).toBe("11月〜4月");
    expect(seasonRangeText(5, 5)).toBe("5月");
    expect(seasonRangeText(1, 12)).toBe("一年中");
    expect(seasonRangeText(4, 3)).toBe("一年中");
    expect(seasonRangeText(12, 1)).toBe("12月〜1月");
  });

  it("釣果は魚の名前が完全に合うものだけを、2件まで付ける", () => {
    const aji = fishingSpots.flatMap((s) => s.catchableFish).find((cf) => cf.fish.slug === "aji")!;
    const row = (fish: string) => ({ fish, articleHref: "/blog/x" });
    const [entry] = buildFishEntries([aji], [row("シマアジ"), row("アジ・サバ"), row("アジ（20cm）"), row("アジ")], weeklyRowFishNames);
    expect(entry.catches.map((c) => c.fish)).toEqual(["アジ・サバ", "アジ（20cm）"]);
  });
});

describe("港の中の堤防・岸壁の一覧", () => {
  const parents = fishingSpots.map((p) => ({ p, subs: findSubSpots(p, fishingSpots) })).filter((e) => e.subs.length > 0);

  it("名前が親で始まる、同じ県の近くの釣り場だけを並べる", () => {
    expect(parents.length).toBeGreaterThan(200);
    for (const { p, subs } of parents) {
      expect(subs.length, p.slug).toBeLessThanOrEqual(SUB_SPOT_LIMIT);
      const names = subs.map((s) => subSpotBaseName(s.name));
      expect(new Set(names).size, p.slug).toBe(names.length);
      for (const s of subs) {
        expect(subSpotBaseName(s.name).startsWith(subSpotBaseName(p.name)), `${p.slug} ${s.slug}`).toBe(true);
        expect(s.region.prefecture, s.slug).toBe(p.region.prefecture);
        expect(s.distanceKm, s.slug).toBeLessThanOrEqual(SUB_SPOT_MAX_KM);
        expect(["river", "lake", "pond"], s.slug).not.toContain(s.spotType);
        expect(s.isManagedPond, s.slug).toBeFalsy();
      }
    }
  });

  it("禁止の釣り場も外さず、堤防のページからは港のページへ戻れる", () => {
    const otaru = findSubSpots(getSpotBySlug("otaru-port") ?? parents.find((e) => e.p.name === "小樽港")!.p, fishingSpots);
    expect(otaru.some((s) => s.fishingBan?.scope === "full")).toBe(true);
    for (const { p, subs } of parents.slice(0, 50)) {
      const back = findParentSpot(subs[0], fishingSpots);
      expect(back, p.slug).toBeDefined();
      expect(subSpotBaseName(subs[0].name).startsWith(subSpotBaseName(back!.name))).toBe(true);
    }
  });
});
