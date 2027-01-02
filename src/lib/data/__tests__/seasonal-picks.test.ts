import { describe, expect, it } from "vitest";
import { pickSeasonalSpots } from "@/lib/data/seasonal-picks";
import { recommendableSpots } from "@/lib/data/spots";

const all = () => true;
const recent = { fish: "アジ", publishedAt: "2026-12-30" };

describe("トップの「今月おすすめの釣り場」", () => {
  it("上級者向けを出さず、1つの県から1か所だけ、6か所選ぶ", () => {
    for (const month of [1, 7]) {
      const picks = pickSeasonalSpots(recommendableSpots, month, new Map(), all);
      expect(picks).toHaveLength(6);
      expect(picks.every((p) => p.spot.difficulty !== "advanced")).toBe(true);
      expect(new Set(picks.map((p) => p.spot.region.prefecture)).size).toBe(6);
      expect(picks.every((p) => p.monthFish.length > 0)).toBe(true);
    }
  });

  it("最近の釣果週報に載った釣り場を先に出す", () => {
    const map = new Map([["hiraiso-fishing-park", recent], ["otaru-port", recent]]);
    const picks = pickSeasonalSpots(recommendableSpots, 1, map, all);
    expect(picks.slice(0, 2).map((p) => p.spot.slug).sort()).toEqual(["hiraiso-fishing-park", "otaru-port"]);
    expect(picks[2].recent).toBeNull();
  });
});
