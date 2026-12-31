import { describe, it, expect } from "vitest";
import { spotTipsAdd } from "@/lib/data/spot-tips-add";
import { fishingSpots } from "@/lib/data/spots";

describe("攻略メモの出典", () => {
  it("競合の釣り場サイト（FishCast）を出典にしていない", () => {
    // 2026-12-31: 8件あったため、市の公式ページや別の釣り場情報で書き直した
    const hits = Object.entries(spotTipsAdd).flatMap(([slug, tips]) =>
      tips.filter((t) => /fishcast/i.test(t.source)).map((t) => `${slug}: ${t.text}`),
    );
    expect(hits).toEqual([]);
  });
});

describe("馬堀海岸の釣り禁止", () => {
  it("遊歩道が釣り禁止と出て、釣りを勧める情報が残っていない", () => {
    const spot = fishingSpots.find((s) => s.slug === "mabori-kaigan")!;
    expect(spot.fishingBan?.scope).toBe("full");
    expect(spot.fishingBan?.reason).toContain("遊歩道");
    expect(spot.difficulty).toBe("banned");
    expect(spot.catchableFish).toEqual([]);
    expect(spot.description).toContain("釣り禁止");
    expect(spot.description).not.toMatch(/ファミリーにも安心|狙える/);
  });
});
