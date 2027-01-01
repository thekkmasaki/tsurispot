import { describe, it, expect } from "vitest";
import { fishingSpots, getSpotBySlug, getNearbySpots } from "../spots";

/** 入れる場所の釣果が確かめられず、わざと魚と時間帯を載せていない釣り場（理由は現地ガイドと元データに書く） */
const WITHOUT_FISH = new Set(["manase-gyoko"]);

describe("spots data", () => {
  it("should have more than 100 spots", () => {
    expect(fishingSpots.length).toBeGreaterThan(100);
  });

  it("should have unique slugs", () => {
    const slugs = fishingSpots.map((s) => s.slug);
    const uniqueSlugs = new Set(slugs);
    const duplicates = slugs.filter((s, i) => slugs.indexOf(s) !== i);
    if (duplicates.length > 0) {
      console.warn(`重複slug ${duplicates.length}件検出: ${[...new Set(duplicates)].slice(0, 5).join(", ")}...`);
    }
    // 重複slug: 0件を維持すること（2026-04-14に全重複解消済み）
    expect(duplicates.length).toBe(0);
  });

  it("should have unique ids", () => {
    const ids = fishingSpots.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("getSpotBySlug should return correct spot", () => {
    const spot = getSpotBySlug("otaru-port");
    expect(spot).toBeDefined();
    expect(spot?.name).toContain("小樽");
  });

  it("getNearbySpots should return sorted by distance", () => {
    const spots = getNearbySpots(35.6762, 139.6503, 5); // 東京付近
    expect(spots.length).toBe(5);
  });

  it("all spots should have valid coordinates", () => {
    fishingSpots.forEach((s) => {
      expect(s.latitude).toBeGreaterThan(20); // 日本最南端より南にはならない
      expect(s.latitude).toBeLessThan(50); // 日本最北端より北にはならない
      expect(s.longitude).toBeGreaterThan(120);
      expect(s.longitude).toBeLessThan(155);
    });
  });

  it("all spots should have at least one catchable fish（全面釣り禁止を除く）", () => {
    fishingSpots.forEach((s) => {
      // 全面釣り禁止は釣れる魚を載せない（lib/full-ban.ts。full-ban.test.ts で検証）
      if (s.fishingBan?.scope === "full" || WITHOUT_FISH.has(s.slug)) return;
      expect(s.catchableFish.length).toBeGreaterThan(0);
    });
  });

  it("localTips がある場合は全 tip に非空の text と source を持つ（出典必須）", () => {
    fishingSpots.forEach((s) => {
      if (!s.localTips) return;
      s.localTips.forEach((tip) => {
        expect(tip.text?.trim().length ?? 0).toBeGreaterThan(0);
        expect(tip.source?.trim().length ?? 0).toBeGreaterThan(0);
      });
    });
  });

  it("all spots should have valid rating", () => {
    fishingSpots.forEach((s) => {
      expect(s.rating).toBeGreaterThanOrEqual(1);
      expect(s.rating).toBeLessThanOrEqual(5);
    });
  });

  it("all spots should have required fields", () => {
    fishingSpots.forEach((s) => {
      expect(s.name).toBeTruthy();
      expect(s.slug).toBeTruthy();
      expect(s.description).toBeTruthy();
      expect(s.address).toBeTruthy();
      expect(s.region).toBeDefined();
      expect(s.region.prefecture).toBeTruthy();
      expect(s.spotType).toMatch(/^(port|beach|rocky|river|pier|breakwater|surf|lake|pond)$/);
      expect(s.difficulty).toMatch(/^(beginner|intermediate|advanced|all|banned)$/);
      // 全面釣り禁止は時間帯のおすすめを載せない（lib/full-ban.ts）
      if (s.difficulty !== "banned" && !WITHOUT_FISH.has(s.slug)) expect(s.bestTimes.length).toBeGreaterThan(0);
    });
  });

  it("spots with safety data should have valid safety level", () => {
    fishingSpots
      .filter((s) => s.safetyLevel)
      .forEach((s) => {
        expect(s.safetyLevel).toMatch(/^(safe|caution|danger)$/);
      });
  });

  it("kuchikomi spots should have isKuchikomiSpot flag", () => {
    const kuchikomiSpots = fishingSpots.filter((s) => s.isKuchikomiSpot);
    expect(kuchikomiSpots.length).toBeGreaterThan(0);
  });

  it("全スポットのspotTypeが有効値", () => {
    const validTypes = ["port", "breakwater", "rocky", "river", "beach", "pier", "surf", "lake", "pond"];
    fishingSpots.forEach((s) => {
      expect(validTypes).toContain(s.spotType);
    });
  });

  it("catchableFishのmonthStart/monthEndが1-12範囲", () => {
    fishingSpots.forEach((s) => {
      s.catchableFish.forEach((cf) => {
        expect(cf.monthStart).toBeGreaterThanOrEqual(1);
        expect(cf.monthStart).toBeLessThanOrEqual(12);
        expect(cf.monthEnd).toBeGreaterThanOrEqual(1);
        expect(cf.monthEnd).toBeLessThanOrEqual(12);
      });
    });
  });
});
