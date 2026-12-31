import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { RIVERS_TOCHIGI_TOKYO_LIMITS, RIVERS_TOCHIGI_TOKYO_OVERRIDES } from "@/lib/data/spot-ban-rivers-tochigi-tokyo";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { BENCHMARK_1226_LIMITS, BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { RIVERS_1231_LIMITS, RIVERS_1231_OVERRIDES } from "@/lib/data/spot-ban-rivers-1231";
import { spotFishingLimits } from "@/lib/data/spot-fishing-limits";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
import { isNightFishingAdvisable } from "@/lib/utils/spot-rule-consistency";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("栃木・東京の遊漁規則で見つかった禁止区域（2026-12-31）", () => {
  it("公式の出典つきで、禁止の表示が出る", () => {
    for (const [slug, o] of Object.entries(RIVERS_TOCHIGI_TOKYO_OVERRIDES)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe(o.fishingBan.scope === "full" ? "ban-full" : "ban-partial");
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
      if (o.fishingBan.scope === "partial") expect(["beginner", "all"], slug).not.toContain(spot!.difficulty);
      expect(spot!.description, slug).not.toMatch(/初心者|ファミリー|お子様|足場が?良/);
      expect(slug in AUDIT_1225_OVERRIDES || slug in BENCHMARK_1226_OVERRIDES || slug in RIVERS_1231_OVERRIDES, slug).toBe(false);
    }
  });

  it("夜の釣りが禁止の区域で、夜の釣りをすすめない", () => {
    expect(Object.keys(RIVERS_TOCHIGI_TOKYO_LIMITS).length).toBeGreaterThan(50);
    for (const [slug, limit] of Object.entries(RIVERS_TOCHIGI_TOKYO_LIMITS)) {
      const spot = bySlug.get(slug);
      expect(spot?.fishingLimit, slug).toEqual(limit);
      expect(slug in spotFishingLimits || slug in BENCHMARK_1226_LIMITS || slug in RIVERS_1231_LIMITS, slug).toBe(false);
      expect(isNightFishingAdvisable(spot!), slug).toBe(false);
      expect(spot!.bestTimes.some((b) => b.label.includes("夜")), slug).toBe(false);
      expect(spot!.rules?.nightFishing, slug).not.toBe(true);
      expect(spot!.description, slug).not.toMatch(/夜釣り|夜の|ナイトゲーム/);
    }
  });
});
