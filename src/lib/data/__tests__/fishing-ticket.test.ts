import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { toListSpot } from "@/lib/data/list-spot";
import { feeShortLabel } from "@/lib/fee-label";
import { getSpotDetails } from "@/lib/mcp/tools/spots";
import { getSpotInlandFishery } from "@/lib/data/inland-fishery";

const bySlug = (slug: string) => fishingSpots.find((s) => s.slug === slug)!;
const withTicket = fishingSpots.filter((s) => s.fishingTicket);

// 2026-12-25 点検: 本栖湖・山中湖など、遊漁券が必要な湖や川に「無料」のバッジが出ていた件の再発防止
describe("川・湖の遊漁券と「無料」", () => {
  it("漁協の区域と確かめた富士五湖は「遊漁券が必要」にする", () => {
    for (const slug of ["motosuko6", "yamanakako6", "saiko6", "shojiko6"]) {
      const spot = bySlug(slug);
      expect(spot.isFree, slug).toBe(false);
      expect(spot.fishingTicket, slug).toBe("required");
      expect(spot.feeDetail, slug).toMatch(/^.+湖漁協の遊漁券が必要です。2026年の日券: .*\d円/);
    }
    expect(feeShortLabel(bySlug("motosuko6"))).toBe("遊漁券が必要");
  });

  it("漁協を確かめられていない川は、必要と言い切らず確認を促す", () => {
    const spot = bySlug("kotohira-saidagawa-w6");
    expect(spot.fishingTicket).toBe("check");
    expect(feeShortLabel(spot)).toBe("遊漁券を確認");
    expect(feeShortLabel(toListSpot(spot))).toBe("遊漁券を確認");
    expect(getSpotDetails({ slug: spot.slug }).fee).toContain("遊漁券");
  });

  it("海・管理釣り場・遊漁券が不要な場所・琵琶湖は変えない", () => {
    expect(withTicket.every((s) => s.spotType === "river" || s.spotType === "lake")).toBe(true);
    expect(withTicket.some((s) => s.isManagedPond)).toBe(false);
    // 滋賀県で遊漁券がいるのは、漁協の区域と確かめた川と余呉湖だけ。琵琶湖・瀬田川・内湖には出さない
    const shiga = withTicket.filter((s) => s.region.prefecture === "滋賀県");
    expect(shiga.every((s) => getSpotInlandFishery(s.slug)?.kind === "coop")).toBe(true);
    expect(shiga.filter((s) => /琵琶湖|瀬田川|西の湖|南湖/.test(s.name)).map((s) => s.slug)).toEqual([]);
    for (const slug of ["toyohiragawa-trout", "kinokawa-lower-unagi", "yuragawa-kakou"]) {
      expect(bySlug(slug).fishingTicket, slug).toBeUndefined();
    }
  });

  it("「無料」と遊漁券の案内が同居しない", () => {
    expect(withTicket.length).toBeGreaterThan(100);
    expect(withTicket.filter((s) => s.isFree || !s.feeDetail).map((s) => s.slug)).toEqual([]);
    const freeText = withTicket.filter((s) => /(料金は|釣りは|釣り料金は|釣り自体は)無料/.test(s.description));
    expect(freeText.map((s) => s.slug)).toEqual([]);
  });

  it("漁協を確かめた川は、出典のない古い料金や「無料」ではなく、漁協の日券の料金を出す", () => {
    expect(bySlug("binnumagawa-tanago").feeDetail).toBe("埼玉南部漁協の遊漁券が必要です。2026年の日券: 全魚種 2,000円、アユ・ます類以外 600円");
    // 元データは実在しない「神流湖漁協」の700円だった
    expect(bySlug("kannako-shimokubo-dam").feeDetail).toBe("神流川漁協の遊漁券が必要です。2026年の日券: 全魚種（アユ含む） 1,000円");
    expect(bySlug("kannako-shimokubo-dam").fishingTicket).toBe("required");
    // 年つきで書き直してある文はそのまま
    expect(bySlug("kamogawa-river-kyoto").feeDetail).toMatch(/^賀茂川漁協の遊漁券（2026年）/);
  });

  it("施設としての料金の表示は変わらない", () => {
    expect(feeShortLabel({ isFree: true })).toBe("無料");
    expect(feeShortLabel({ isFree: false })).toBe("有料");
  });
});
