import { describe, it, expect } from "vitest";
import { affiliateProducts, getSeasonFromMonth } from "../affiliate-products";

describe("affiliate products data", () => {
  it("affiliateProducts配列が空でない", () => {
    expect(affiliateProducts.length).toBeGreaterThan(0);
  });

  it("全商品のURLがアフィリエイトリンク（amzn.to / a.r10.to / tag=tsurispot-22 付きの amazon.co.jp）", () => {
    affiliateProducts.forEach((p) => {
      const isShort = /^https:\/\/(amzn\.to|a\.r10\.to)\//.test(p.url);
      const isTaggedAmazon = /^https:\/\/www\.amazon\.co\.jp\/.*[?&]tag=tsurispot-22(&|$)/.test(p.url);
      expect(isShort || isTaggedAmazon, `${p.id}: ${p.url}`).toBe(true);
    });
  });

  it("全商品のidが一意", () => {
    const ids = affiliateProducts.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("全商品の必須フィールドが非空", () => {
    affiliateProducts.forEach((p) => {
      expect(p.id).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.url).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(p.seasons.length).toBeGreaterThan(0);
      expect(p.category).toBeTruthy();
    });
  });

  it("categoryが有効値", () => {
    const validCategories = ["tackle", "bait", "wear", "accessory", "book"];
    affiliateProducts.forEach((p) => {
      expect(validCategories).toContain(p.category);
    });
  });

  it("seasonsが有効値", () => {
    const validSeasons = ["spring", "summer", "autumn", "winter", "all"];
    affiliateProducts.forEach((p) => {
      p.seasons.forEach((s) => {
        expect(validSeasons).toContain(s);
      });
    });
  });

  it("getSeasonFromMonthが正しく季節を返す", () => {
    expect(getSeasonFromMonth(3)).toBe("spring");
    expect(getSeasonFromMonth(6)).toBe("summer");
    expect(getSeasonFromMonth(9)).toBe("autumn");
    expect(getSeasonFromMonth(12)).toBe("winter");
    expect(getSeasonFromMonth(1)).toBe("winter");
  });
});
