import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { RIVERS_NAGANO_YAMANASHI_LIMITS, RIVERS_NAGANO_YAMANASHI_OVERRIDES } from "@/lib/data/spot-ban-rivers-nagano-yamanashi";
import { RIVERS_1231_LIMITS, RIVERS_1231_OVERRIDES } from "@/lib/data/spot-ban-rivers-1231";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { BENCHMARK_1226_LIMITS, BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { spotFishingLimits } from "@/lib/data/spot-fishing-limits";
import { getSpotInlandFishery } from "@/lib/data/inland-fishery";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
import { getAdvisableCatchableFish } from "@/lib/utils/spot-rule-consistency";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("長野・山梨の遊漁規則で見つかった禁止区域（2026-12-31）", () => {
  it("公式の出典つきで、禁止の表示が出る", () => {
    for (const [slug, o] of Object.entries(RIVERS_NAGANO_YAMANASHI_OVERRIDES)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe(o.fishingBan.scope === "full" ? "ban-full" : "ban-partial");
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
      expect(["beginner", "all"], slug).not.toContain(spot!.difficulty);
      expect(spot!.description, slug).not.toMatch(/初心者|ファミリー|足場が?良/);
    }
  });

  it("上高地は全面禁止で、遊漁券を案内しない", () => {
    expect(bySlug.get("azusagawa-kamikochi-trout")?.fishingBan?.scope).toBe("full");
    expect(getSpotInlandFishery("azusagawa-kamikochi-trout")).toBeUndefined();
  });

  it("釣り方の制限が反映され、ほかの表と二重に登録していない", () => {
    for (const [slug, limit] of Object.entries(RIVERS_NAGANO_YAMANASHI_LIMITS)) {
      expect(bySlug.get(slug)?.fishingLimit, slug).toEqual(limit);
      expect(slug in spotFishingLimits || slug in BENCHMARK_1226_LIMITS || slug in RIVERS_1231_LIMITS, slug).toBe(false);
    }
    for (const slug of Object.keys(RIVERS_NAGANO_YAMANASHI_OVERRIDES)) {
      expect(slug in AUDIT_1225_OVERRIDES || slug in BENCHMARK_1226_OVERRIDES || slug in RIVERS_1231_OVERRIDES, slug).toBe(false);
    }
  });

  it("ルアー釣りが禁止の諏訪湖で、ルアー釣りをすすめない", () => {
    const suwa = bySlug.get("suwako-nagano-add5")!;
    expect(suwa.description).not.toMatch(/ルアーで|ぶっこみ/);
    expect(getAdvisableCatchableFish(suwa).some((cf) => cf.method.includes("ルアー"))).toBe(false);
  });
});
