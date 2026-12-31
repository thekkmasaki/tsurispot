import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { RIVERS_WEST_OVERRIDES } from "@/lib/data/spot-ban-rivers-west";
import { RIVERS_1231_OVERRIDES } from "@/lib/data/spot-ban-rivers-1231";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
import { isNightFishingAdvisable } from "@/lib/utils/spot-rule-consistency";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("中国・四国・九州の川で見つかった禁止区域（2026-12-31）", () => {
  it("公式の出典つきで、一部禁止の表示が出る", () => {
    for (const [slug, o] of Object.entries(RIVERS_WEST_OVERRIDES)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe("ban-partial");
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
      expect(spot!.description, slug).toMatch(/禁止|禁漁区/);
    }
  });

  it("ほかの表と二重に登録していない", () => {
    for (const slug of Object.keys(RIVERS_WEST_OVERRIDES)) {
      expect(slug in AUDIT_1225_OVERRIDES || slug in BENCHMARK_1226_OVERRIDES || slug in RIVERS_1231_OVERRIDES, slug).toBe(false);
    }
  });

  it("菊池渓谷を釣り場としてすすめない", () => {
    const spot = bySlug.get("kumamoto-kikuchigawa-upper-stream")!;
    expect(spot.description).toContain("菊池渓谷は禁漁区");
    expect(spot.description).not.toMatch(/楽しめる|人気スポット/);
    expect(["beginner", "all"]).not.toContain(spot.difficulty);
  });

  it("夜の釣りができない筑後川で、夜のウナギ釣りをすすめない", () => {
    const spot = bySlug.get("chikugogawa-lower-unagi")!;
    expect(spot.description).toContain("日没から日の出まで釣れません");
    expect(spot.description).not.toMatch(/遊漁券不要|夜のぶっ込み/);
    for (const slug of ["chikugogawa-river", "chikugogawa-lower-unagi", "tosu-chikugogawa-churyuu-s8", "mikumagawa-hita-w6"]) {
      expect(bySlug.get(slug)?.fishingLimit?.forbidden, slug).toContain("night");
      expect(isNightFishingAdvisable(bySlug.get(slug)!), slug).toBe(false);
    }
  });
});
