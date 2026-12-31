import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { RIVERS_1231_LIMITS, RIVERS_1231_OVERRIDES } from "@/lib/data/spot-ban-rivers-1231";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { BENCHMARK_1226_LIMITS, BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { spotFishingLimits } from "@/lib/data/spot-fishing-limits";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
import { getAdvisableCatchableFish } from "@/lib/utils/spot-rule-consistency";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("埼玉・群馬の遊漁規則で見つかった禁止区域（2026-12-31）", () => {
  it("公式の出典つきで、禁止の表示が出る", () => {
    for (const [slug, o] of Object.entries(RIVERS_1231_OVERRIDES)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe(o.fishingBan.scope === "full" ? "ban-full" : "ban-partial");
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
      expect(["beginner", "all"], slug).not.toContain(spot!.difficulty);
      expect(spot!.description, slug).not.toMatch(/初心者|ファミリー|足場が?良/);
    }
  });

  it("釣り方の制限が反映され、ほかの表と二重に登録していない", () => {
    for (const [slug, limit] of Object.entries(RIVERS_1231_LIMITS)) {
      expect(bySlug.get(slug)?.fishingLimit, slug).toEqual(limit);
      expect(slug in spotFishingLimits || slug in BENCHMARK_1226_LIMITS, slug).toBe(false);
    }
    for (const slug of Object.keys(RIVERS_1231_OVERRIDES)) {
      expect(slug in AUDIT_1225_OVERRIDES || slug in BENCHMARK_1226_OVERRIDES, slug).toBe(false);
    }
    const akagi = getAdvisableCatchableFish(bySlug.get("akagi-oonuma6")!);
    expect(akagi.some((cf) => cf.method.includes("ルアー"))).toBe(false);
  });
});
