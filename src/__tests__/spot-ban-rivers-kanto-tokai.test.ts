import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { RIVERS_KANTO_TOKAI_LIMITS, RIVERS_KANTO_TOKAI_OVERRIDES } from "@/lib/data/spot-ban-rivers-kanto-tokai";
import { RIVERS_1231_LIMITS, RIVERS_1231_OVERRIDES } from "@/lib/data/spot-ban-rivers-1231";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { BENCHMARK_1226_LIMITS, BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { spotFishingLimits } from "@/lib/data/spot-fishing-limits";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("茨城・千葉・神奈川・静岡・愛知の規則で見つかった禁止区域（2026-12-31）", () => {
  it("公式の出典つきで、禁止の表示が出る", () => {
    for (const [slug, o] of Object.entries(RIVERS_KANTO_TOKAI_OVERRIDES)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe("ban-partial");
      expect(spot!.fishingBan, slug).toMatchObject(o.fishingBan);
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
      for (const url of o.fishingBan.sourceUrls) expect(url, slug).toMatch(/^https:\/\/www\.pref\.(ibaraki|chiba\.lg|kanagawa|shizuoka|aichi)\.jp\//);
      expect(["beginner", "all"], slug).not.toContain(spot!.difficulty);
      expect(spot!.description, slug).not.toMatch(/初心者|ファミリー|足場が?良/);
      // 期間だけの禁止でも、本文の先頭で分かるようにする
      expect(spot!.description, slug).toMatch(/禁止/);
    }
  });

  it("河口の禁止は、期間を本文の先頭に出す", () => {
    for (const [slug, period] of [
      ["tenryugawa-kakou-e8", "10月1日から11月15日まで"],
      ["tenryugawa-lower-unagi", "10月1日から11月15日まで"],
      ["ooigawa-lower-unagi", "10月11日から11月15日まで"],
      ["kakegawa-ootagawa-kakou-a13", "10月11日から11月15日まで"],
      // 漁協の規則のほうが長い
      ["okitsugawa-shimizu-okitsu-a12", "10月11日から12月15日まで"],
    ]) {
      const first = bySlug.get(slug)!.description.split("。")[0];
      expect(first, slug).toMatch(/^※/);
      expect(first, slug).toContain(period);
    }
  });

  it("1年中禁止の寒川取水堰〜神川橋を、釣り場としてすすめない", () => {
    const spot = bySlug.get("sagamigawa-lower-unagi")!;
    expect(spot.description).not.toContain("寒川取水堰より下流が主なポイント");
    expect(spot.description).toMatch(/神川橋までは.*1年中.*釣り禁止/);
  });

  it("頭首工のすぐ下流を、いつでも釣れる場所としてすすめない", () => {
    expect(bySlug.get("toyogawa-river")!.description).toMatch(/牟呂松原頭首工の上下流100mは毎年4月1日から6月30日まで/);
    expect(bySlug.get("toyogawa-river")!.description).not.toContain("有名ポイント");
    expect(bySlug.get("kisogawa-middle-river")!.description).toMatch(/犬山頭首工.*1年中、釣り禁止/);
  });

  it("釣り方の制限が反映され、ほかの表と二重に登録していない", () => {
    for (const [slug, limit] of Object.entries(RIVERS_KANTO_TOKAI_LIMITS)) {
      expect(bySlug.get(slug)?.fishingLimit, slug).toEqual(limit);
      expect(slug in spotFishingLimits || slug in BENCHMARK_1226_LIMITS || slug in RIVERS_1231_LIMITS, slug).toBe(false);
      if (limit.forbidden?.includes("night")) {
        expect(bySlug.get(slug)!.bestTimes.some((b) => b.label.includes("夜")), slug).toBe(false);
      }
    }
    for (const slug of Object.keys(RIVERS_KANTO_TOKAI_OVERRIDES)) {
      expect(slug in AUDIT_1225_OVERRIDES || slug in BENCHMARK_1226_OVERRIDES || slug in RIVERS_1231_OVERRIDES, slug).toBe(false);
    }
  });
});
