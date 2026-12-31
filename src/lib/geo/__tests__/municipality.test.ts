import { describe, it, expect } from "vitest";
import { extractMunicipality, IRREGULAR_MUNICIPALITIES } from "../municipality";
import { extractCity } from "@/lib/seo/shop-meta";
import { municipality as pondMunicipality } from "@/lib/managed-pond";
import { fishingSpots } from "@/lib/data/spots";
import { getAllAreaGroups, getAreaRepSlug, getSpotsForArea } from "@/lib/data/area-groups";
import { AREA_PAGE_PINS } from "@/lib/data/area-page-pins";
import { AREA_SLUG_REDIRECTS } from "@/lib/data/area-slug-redirects";

/**
 * 住所→市区町村抽出の回帰テスト。エリアページを市区町村単位で束ねる土台
 * （area-groups.ts）が依存するため、抽出の代表ケースを固定する。
 */
describe("extractMunicipality", () => {
  const cases: [string, string, string | null][] = [
    ["〒626-0424 京都府伊根町亀島450", "京都府", "伊根町"],
    ["京都府与謝郡伊根町本庄浜", "京都府", "伊根町"], // 郡は基礎自治体でないため除去
    ["神奈川県横浜市中区本牧", "神奈川県", "横浜市"], // 政令市は市単位に統合
    ["東京都江東区若洲", "東京都", "江東区"], // 東京23区は区が基礎自治体
    ["岐阜県郡上市八幡町", "岐阜県", "郡上市"], // 「郡」で始まる市名を郡と誤除去しない
    ["大阪府大阪市住之江区南港南", "大阪府", "大阪市"],
    ["宮城県石巻市北上町", "宮城県", "石巻市"],
    ["大阪湾・武庫川河口沖", "大阪府", null], // 市区町村を含まない非住所
  ];
  it.each(cases)("%s → %s", (address, prefecture, expected) => {
    expect(extractMunicipality(address, prefecture)).toBe(expected);
  });
});

describe("名前の途中に市・町・村・郡がある市町村", () => {
  const cases: [string, string, string][] = [
    ["〒443-0031 愛知県蒲郡市竹島町", "愛知県", "蒲郡市"],
    ["〒510-0011 三重県四日市市霞2丁目", "三重県", "四日市市"],
    ["〒738-0054 広島県廿日市市阿品", "広島県", "廿日市市"],
    ["石川県野々市市", "石川県", "野々市市"],
    ["〒046-0003 北海道余市郡余市町港町", "北海道", "余市町"],
    ["〒398-0001 長野県大町市平", "長野県", "大町市"],
    ["佐賀県杵島郡大町町福母", "佐賀県", "大町町"],
    ["新潟県十日町市", "新潟県", "十日町市"],
    ["東京都羽村市玉川", "東京都", "羽村市"],
    ["東京都東村山市多摩湖町", "東京都", "東村山市"],
    ["東京都武蔵村山市", "東京都", "武蔵村山市"],
    ["長崎県大村市松原本町", "長崎県", "大村市"],
    ["福島県田村市船引町", "福島県", "田村市"],
    ["群馬県佐波郡玉村町", "群馬県", "玉村町"],
    ["〒639-1132 奈良県大和郡山市材木町88", "奈良県", "大和郡山市"],
    ["〒638-0041 奈良県吉野郡下市町下市", "奈良県", "下市町"],
    ["富山県中新川郡上市町", "富山県", "上市町"],
    ["兵庫県赤穂郡上郡町", "兵庫県", "上郡町"],
    ["福岡県小郡市大保", "福岡県", "小郡市"],
    ["東京都八丈島八丈町三根", "東京都", "八丈町"],
    // 前からの規則で正しく取れる、似た名前
    ["千葉県市川市塩浜1丁目", "千葉県", "市川市"],
    ["千葉県市原市養老", "千葉県", "市原市"],
    ["東京都町田市", "東京都", "町田市"],
    ["新潟県村上市寝屋", "新潟県", "村上市"],
    ["福島県郡山市田村町谷田川", "福島県", "郡山市"],
    ["福島県田村郡三春町", "福島県", "三春町"],
    ["山梨県西八代郡市川三郷町", "山梨県", "市川三郷町"],
    ["栃木県芳賀郡市貝町", "栃木県", "市貝町"],
  ];
  it.each(cases)("%s → %s %s", (address, prefecture, expected) => {
    expect(extractMunicipality(address, prefecture)).toBe(expected);
    if (!address.includes("八丈島")) {
      expect(extractCity(address, prefecture)).toBe(expected);
    }
  });

  it.each([
    ["〒796-0801 愛媛県〒796-0801, 1700-2 三崎 伊方町", "愛媛県", "伊方町"],
    ["〒447-0878 愛知県184Tkappaビル, 2F, 184 松本町 碧南市", "愛知県", "碧南市"],
    ["〒520-0047 滋賀県〒520-0047 滋賀 県 大津 市 浜大津 5 丁目 3-10 浜大津 大津市", "滋賀県", "大津市"],
    ["〒322-02 栃木県鹿沼市下沢1037", "栃木県", "鹿沼市"],
    ["〒Ha682-0722 鳥取県湯梨浜町", "鳥取県", "湯梨浜町"],
  ])("崩れた住所でも市町村名だけを取る: %s", (address, prefecture, expected) => {
    expect(extractMunicipality(address, prefecture)).toBe(expected);
  });

  it("管理釣り場の表でも同じ名前になる", () => {
    const spot = { address: "〒510-0011 三重県四日市市霞", region: { prefecture: "三重県", areaName: "-" } };
    expect(pondMunicipality(spot as Parameters<typeof pondMunicipality>[0])).toBe("四日市市");
  });

  it("一覧の市町村ページの名前が途中で切れていない", () => {
    const cut = IRREGULAR_MUNICIPALITIES.map((n) => n.slice(0, -1)).filter((n) => /[市町村]$/.test(n));
    for (const g of getAllAreaGroups()) {
      expect(g.municipalityName, g.slug).not.toMatch(/^市(?!川|原|貝)/);
      expect(g.municipalityName, g.slug).not.toMatch(/[\s\d,〒A-Za-z]/);
      expect(cut, g.slug).not.toContain(g.municipalityName);
    }
  });

  it("蒲郡市の釣り場が1つのページにそろう", () => {
    const all = fishingSpots.filter((s) => s.address.includes("愛知県蒲郡市")).map((s) => s.slug).sort();
    expect(getSpotsForArea("aichi-mikawa").map((s) => s.slug).sort()).toEqual(all);
  });

  it("転送元は一覧に残らず、転送先は代表ページになっている", () => {
    const listed = new Set(getAllAreaGroups().map((g) => g.slug));
    for (const [from, to] of Object.entries(AREA_SLUG_REDIRECTS)) {
      expect(listed.has(from), from).toBe(false);
      expect(listed.has(to), to).toBe(true);
      expect(getAreaRepSlug(from), from).toBe(to);
    }
  });
});

describe("市区町村ページのURLの固定（area-page-pins）", () => {
  it("表のURLが、その市区町村の代表ページのまま残っている", () => {
    const bySlug = new Map(getAllAreaGroups().map((g) => [g.slug, g]));
    for (const [slug, key] of Object.entries(AREA_PAGE_PINS)) {
      const g = bySlug.get(slug);
      expect(g && `${g.prefecture}|${g.municipalityName}`, slug).toBe(key);
      expect(AREA_SLUG_REDIRECTS[slug], `${slug}: 転送と固定が重なっている`).toBeUndefined();
    }
  });
});
