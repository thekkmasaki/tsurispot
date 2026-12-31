import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { RIVERS_TOHOKU_N_LIMITS, RIVERS_TOHOKU_N_OVERRIDES } from "@/lib/data/spot-ban-rivers-tohoku-n";
import { RIVERS_1231_LIMITS, RIVERS_1231_OVERRIDES } from "@/lib/data/spot-ban-rivers-1231";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { BENCHMARK_1226_LIMITS, BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { PREF_BAN_OVERRIDES, PREF_FISHING_LIMITS } from "@/lib/data/spot-ban-pref";
import { spotFishingLimits } from "@/lib/data/spot-fishing-limits";
import { getSpotInlandFishery, inlandFisherySpotLinks } from "@/lib/data/inland-fishery";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));
const PREFECTURES = ["北海道", "青森県", "岩手県", "秋田県", "富山県", "石川県", "福井県"];

describe("北海道・北東北・北陸の遊漁規則で見つかった禁止区域（2026-12-31）", () => {
  it("公式の出典つきで、禁止の表示が出る", () => {
    for (const [slug, o] of Object.entries(RIVERS_TOHOKU_N_OVERRIDES)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(PREFECTURES, slug).toContain(spot!.region.prefecture);
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe(o.fishingBan.scope === "full" ? "ban-full" : "ban-partial");
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
      expect(["beginner", "all"], slug).not.toContain(spot!.difficulty);
      expect(spot!.description, slug).not.toMatch(/初心者|ファミリー|足場が?良/);
    }
  });

  it("白神山地の赤石川は全面禁止で、遊漁券を案内しない", () => {
    expect(bySlug.get("akaishigawa-shirakami")?.fishingBan?.scope).toBe("full");
    expect(getSpotInlandFishery("akaishigawa-shirakami")).toBeUndefined();
  });

  it("釣り方の制限が反映され、ほかの表と二重に登録していない", () => {
    for (const [slug, limit] of Object.entries(RIVERS_TOHOKU_N_LIMITS)) {
      expect(bySlug.get(slug)?.fishingLimit, slug).toEqual(limit);
      expect([spotFishingLimits, PREF_FISHING_LIMITS, BENCHMARK_1226_LIMITS, RIVERS_1231_LIMITS].some((t) => slug in t), slug).toBe(false);
    }
    for (const slug of Object.keys(RIVERS_TOHOKU_N_OVERRIDES)) {
      expect([AUDIT_1225_OVERRIDES, BENCHMARK_1226_OVERRIDES, RIVERS_1231_OVERRIDES, PREF_BAN_OVERRIDES].some((t) => slug in t), slug).toBe(false);
    }
  });

  it("日没後の釣りが禁止の湖と川で、夜の時間をすすめない", () => {
    for (const slug of ["towadako-trout", "iwakigawa-ayu", "iwate-gandoko-lake", "awara-kitagata-ko"]) {
      expect(bySlug.get(slug)?.bestTimes.some((b) => b.label.includes("夜")), slug).toBe(false);
    }
  });

  it("漁協の遊漁券がいらない川に、出典のない日券の料金を出さない", () => {
    for (const [slug, link] of Object.entries(inlandFisherySpotLinks)) {
      const spot = bySlug.get(slug);
      if (!spot || !("outside" in link) || !PREFECTURES.includes(spot.region.prefecture)) continue;
      expect(`${spot.feeDetail ?? ""}${spot.description}`, slug).not.toMatch(/遊漁券[^。]*\d円/);
    }
  });
});
