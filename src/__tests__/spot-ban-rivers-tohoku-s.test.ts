import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { RIVERS_TOHOKU_S_LIMITS, RIVERS_TOHOKU_S_OVERRIDES } from "@/lib/data/spot-ban-rivers-tohoku-s";
import { RIVERS_1231_LIMITS, RIVERS_1231_OVERRIDES } from "@/lib/data/spot-ban-rivers-1231";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { BENCHMARK_1226_LIMITS, BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { spotFishingLimits } from "@/lib/data/spot-fishing-limits";
import { getSpotInlandFishery } from "@/lib/data/inland-fishery";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("福島・山形・新潟の川で見つかった禁止区域（2026-12-31）", () => {
  it("公式の出典つきで、禁止の表示が出る", () => {
    for (const [slug, o] of Object.entries(RIVERS_TOHOKU_S_OVERRIDES)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe("ban-partial");
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
      expect(["beginner", "all"], slug).not.toContain(spot!.difficulty);
      expect(spot!.description, slug).not.toMatch(/初心者|ファミリー|足場が?良/);
    }
  });

  it("川の中が1年中禁止の福島の河口は、本文でも伝え、遊漁券を案内しない", () => {
    for (const slug of ["manogawa-river-a11", "nittakawa-kakou-e8", "namie-ukedo-river-a11", "samegawa-kakou6"]) {
      const spot = bySlug.get(slug);
      expect(spot?.fishingBan?.reason, slug).toMatch(/1年中|期間の定めはありません/);
      expect(spot?.description, slug).toMatch(/1年中|一年を通して/);
      expect(getSpotInlandFishery(slug)?.kind, slug).toBe("outside");
      expect(spot?.fishingTicket, slug).toBeUndefined();
    }
  });

  it("川・浜・まわりの海の決まりが重なる夏井川河口は、全面禁止として期間つきで伝える", () => {
    for (const slug of ["natsuigawa-kakou-e8", "iwaki-natsuigawa-left-a12", "iwaki-natsuigawa-right-a13"]) {
      const spot = bySlug.get(slug)!;
      expect(getSpotRestrictionSummary(spot)?.level, slug).toBe("ban-full");
      expect(getSpotInlandFishery(slug), slug).toBeUndefined();
      expect(spot.fishingTicket, slug).toBeUndefined();
      for (const text of [spot.fishingBan!.reason, spot.description]) {
        expect(text, slug).toMatch(/磐城舞子橋.*1年中/);
        expect(text, slug).toMatch(/5月1日から8月31日まで立入禁止/);
        expect(text, slug).toMatch(/9月1日から翌年5月31日まで採捕禁止/);
      }
    }
    // 海が6月から8月に釣れる、ほかの河口と、河口から離れた新舞子海岸は一部禁止のまま
    for (const slug of ["nittakawa-kakou-e8", "manogawa-river-a11", "namie-ukedo-river-a11", "iwaki-shinmaiko6"]) {
      expect(bySlug.get(slug)?.fishingBan?.scope, slug).toBe("partial");
    }
  });

  it("放射性物質で県が採捕の自粛を求めている川で、対象の魚を伝える", () => {
    expect(bySlug.get("manogawa-river-a11")?.description).toMatch(/アユ・ウグイ・フナ・モクズガニ.*自粛/);
    expect(bySlug.get("nittakawa-kakou-e8")?.description).toMatch(/アユとヤマメ.*自粛/);
    const natsui = getSpotInlandFishery("natsuigawa-keikoku6");
    expect(natsui?.kind === "coop" ? natsui.link.note : "").toMatch(/イワナの採捕の自粛/);
  });

  it("夜の釣りが禁止の桧原湖と小野川湖に反映され、ほかの表と二重に登録していない", () => {
    for (const [slug, limit] of Object.entries(RIVERS_TOHOKU_S_LIMITS)) {
      expect(bySlug.get(slug)?.fishingLimit, slug).toEqual(limit);
      expect(slug in spotFishingLimits || slug in BENCHMARK_1226_LIMITS || slug in RIVERS_1231_LIMITS, slug).toBe(false);
    }
    for (const slug of Object.keys(RIVERS_TOHOKU_S_OVERRIDES)) {
      expect(slug in AUDIT_1225_OVERRIDES || slug in BENCHMARK_1226_OVERRIDES || slug in RIVERS_1231_OVERRIDES, slug).toBe(false);
    }
  });
});
