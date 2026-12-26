import { describe, it, expect } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { BENCHMARK_1226_LIMITS, BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { spotFishingLimits } from "@/lib/data/spot-fishing-limits";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
import { getAdvisableCatchableFish, getForbiddenMethods, isNightFishingAdvisable } from "@/lib/utils/spot-rule-consistency";
import { checkFishingRules } from "@/lib/mcp/tools/rules";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));
const entries = Object.entries(BENCHMARK_1226_OVERRIDES);

describe("採点表で見つかった見逃しの直し（2026-12-26）", () => {
  it("55か所すべてに、公式の出典つきの表示が出る", () => {
    expect(entries.length).toBe(55);
    for (const [slug, o] of entries) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe(o.fishingBan.scope === "full" ? "ban-full" : "ban-partial");
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
      expect(o.fishingBan.reason.length, slug).toBeGreaterThan(30);
      expect(o.fishingBan.scope === "full" ? !!o.description : !!(o.description ?? o.notice), `${slug}: 本文か注記が要る`).toBe(true);
    }
  });

  it("前の監査の表と同じ釣り場を二重に登録していない", () => {
    for (const [slug] of entries) expect(slug in AUDIT_1225_OVERRIDES, slug).toBe(false);
    for (const slug of Object.keys(BENCHMARK_1226_LIMITS)) expect(slug in spotFishingLimits, slug).toBe(false);
  });

  it("釣れる場所や時期が限られる釣り場に「初心者向け」「安全」と出さない", () => {
    const limited = entries.filter(([, o]) => o.limitedAccess);
    expect(limited.length).toBe(12);
    for (const [slug, o] of limited) {
      expect(o.fishingBan.scope, slug).toBe("partial");
      const spot = bySlug.get(slug)!;
      expect(["beginner", "all"], slug).not.toContain(spot.difficulty);
      expect(spot.safetyLevel, slug).not.toBe("safe");
      expect(spot.description, slug).not.toMatch(/初心者|ファミリー|足場が?良/);
    }
  });

  it("夜に入れない・まき餌禁止・投げ釣り禁止の釣り場で、その釣りを勧めない", () => {
    for (const [slug, limit] of Object.entries(BENCHMARK_1226_LIMITS)) {
      const spot = bySlug.get(slug)!;
      expect(spot.fishingLimit, slug).toEqual(limit);
      if (limit.forbidden?.includes("night")) {
        expect(isNightFishingAdvisable(spot), slug).toBe(false);
        expect(spot.bestTimes.some((b) => b.label.includes("夜")), slug).toBe(false);
      }
    }
    const hayama = bySlug.get("hayama-port")!;
    expect(getForbiddenMethods(hayama).has("サビキ釣り")).toBe(true);
    expect(getAdvisableCatchableFish(hayama).some((cf) => ["サビキ釣り", "投げ釣り"].includes(cf.method))).toBe(false);
  });

  it("AI向けの窓口でも、55か所すべてが引けて制限が返る（葉山港・室生ダムは転送表のせいで引けなかった）", () => {
    for (const [slug] of entries) {
      const res = checkFishingRules({ slug }) as { restriction: { summary: string; sources: string[] } };
      expect(res.restriction.summary, slug).toContain("釣り禁止");
      expect(res.restriction.sources.length, slug).toBeGreaterThan(0);
    }
  });
});
