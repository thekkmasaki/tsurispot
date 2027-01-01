import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { generateSpotSummary } from "@/lib/utils/spot-content-generator";

describe("釣り情報まとめの文", () => {
  const shown = fishingSpots.filter((s) => s.fishingBan?.scope !== "full" && s.catchableFish.length > 0);

  it("一言特徴が「〜は。」のように途中で切れない", () => {
    expect(shown.filter((s) => /は。/.test(generateSpotSummary(s).oneLineFeature)).map((s) => s.slug)).toEqual([]);
  });
  it("まとめを出す釣り場では、狙える魚が空にならない", () => {
    expect(shown.filter((s) => /狙える魚:\s*\//.test(generateSpotSummary(s).topFishAndSeason)).map((s) => s.slug)).toEqual([]);
  });
});
