import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { RIVERS_GIFU_SHIGA_OVERRIDES } from "@/lib/data/spot-ban-rivers-gifu-shiga";
import { RIVERS_1231_OVERRIDES } from "@/lib/data/spot-ban-rivers-1231";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("岐阜・滋賀の川と湖で見つかった禁止区域（2026-12-31）", () => {
  it("公式の出典つきで、禁止の表示が出る", () => {
    for (const [slug, o] of Object.entries(RIVERS_GIFU_SHIGA_OVERRIDES)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(["岐阜県", "滋賀県"], slug).toContain(spot!.region.prefecture);
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe(o.fishingBan.scope === "full" ? "ban-full" : "ban-partial");
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
      expect(["beginner", "all"], slug).not.toContain(spot!.difficulty);
      expect(spot!.description, slug).not.toMatch(/初心者|ファミリー|足場が?良/);
    }
  });

  it("ほかの表と二重に登録していない", () => {
    for (const slug of Object.keys(RIVERS_GIFU_SHIGA_OVERRIDES)) {
      expect(slug in AUDIT_1225_OVERRIDES || slug in BENCHMARK_1226_OVERRIDES || slug in RIVERS_1231_OVERRIDES, slug).toBe(false);
    }
  });

  it("琵琶湖の河口は、アユの保護水面の期間（9/1〜11/30）を本文でも伝える", () => {
    for (const slug of ["anegawa-kakou-k8", "inukamigawa-kakou-k8", "biwako-adogawa-kakou", "biwako-makino-chinaihama", "biwako-makino"]) {
      expect(bySlug.get(slug)?.description, slug).toContain("9月1日から11月30日まで");
    }
  });
});
