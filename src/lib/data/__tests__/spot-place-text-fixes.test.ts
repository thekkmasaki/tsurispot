import { describe, expect, it } from "vitest";
import { spotPlaceTextFixes } from "../spot-place-text-fixes";
import { fishingSpots, spotsBeforeFullBanFilter } from "../spots";

const bySlug = new Map(spotsBeforeFullBanFilter.map((s) => [s.slug, s]));

describe("場所を直した釣り場の説明文と交通（spot-place-text-fixes）", () => {
  it("すべて効いていて、別の場所の話が本文と交通に残っていない", () => {
    for (const [slug, fix] of Object.entries(spotPlaceTextFixes)) {
      const spot = bySlug.get(slug);
      expect(spot, slug).toBeDefined();
      for (const [from, to] of fix.description ?? []) {
        expect(spot!.description, `${slug}: 直す前の文が残っている`).not.toContain(from);
        // 禁止や制限の案内で本文ごと差し替わったページには、直した文が無くてよい
        if (to && !spot!.fishingBan && !spot!.fishingLimit) expect(spot!.description, `${slug}: 直した文が入っていない`).toContain(to);
      }
      if (fix.accessInfo) expect(spot!.accessInfo, slug).toBe(fix.accessInfo);
    }
  });

  it("名前・県・住所・地図の点が、同じ場所を指している（直した例）", () => {
    const cases: [slug: string, name: string, prefecture: string, city: string, lat: number, lng: number][] = [
      ["kunisaki-nata-gyokou-s8", "杵築・奈多漁港", "大分県", "杵築市", 33.4, 131.7],
      ["nezugaseki-kou-murakami-a12", "鼠ヶ関港", "山形県", "鶴岡市", 38.56, 139.55],
      ["suganuma-lake-a11", "菅沼", "群馬県", "片品村", 36.8, 139.4],
      ["igumi-kou-w7", "居組港", "兵庫県", "新温泉町", 35.61, 134.39],
      ["yanasegawa-kiyose6", "柳瀬川清瀬地区", "東京都", "清瀬市", 35.79, 139.51],
    ];
    for (const [slug, name, prefecture, city, lat, lng] of cases) {
      const s = fishingSpots.find((x) => x.slug === slug)!;
      expect(s.name, slug).toBe(name);
      expect(s.region.prefecture, slug).toBe(prefecture);
      expect(s.address, slug).toContain(city);
      expect(Math.abs(s.latitude - lat), slug).toBeLessThan(0.1);
      expect(Math.abs(s.longitude - lng), slug).toBeLessThan(0.1);
    }
  });

  it("兵庫県の居組港に、鳥取県の漁港の立入の注意を出さない", () => {
    const s = bySlug.get("igumi-kou-w7")!;
    expect(s.description).not.toContain("鳥取県は「県内の漁港は");
    expect(s.fishingBan).toBeUndefined();
  });
});
