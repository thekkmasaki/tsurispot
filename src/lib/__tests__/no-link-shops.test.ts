import { describe, expect, it } from "vitest";
import { noLinkShopOf, unlinkNoLinkShops } from "@/lib/no-link-shops";
import { spotFieldGuides } from "@/lib/data/spot-field-guides";
import { tackleShops } from "@/lib/data/shops";
import { fishingSpots } from "@/lib/data/spots";

describe("リンクを断っている店", () => {
  it("サブドメインも含めて見分け、似た名前の別のサイトは対象にしない", () => {
    expect(noLinkShopOf("https://www.ishiguro-gr.com/enjoy/")?.name).toBe("イシグロ");
    expect(noLinkShopOf("https://shop.ishiguro-gr.com/")?.name).toBe("イシグロ");
    expect(noLinkShopOf("https://www.point-i.jp/fishing_infos/1")?.name).toBe("釣具のポイント");
    expect(noLinkShopOf("https://example-point-i.jp/")).toBeUndefined();
    expect(noLinkShopOf("/spots/x")).toBeUndefined();
  });
});

describe("記事のリンクを外す", () => {
  it("リンクだけを外し、店の名前が無い文字には名前を足す", () => {
    const html =
      '<p>出典：<a href="https://www.ishiguro-gr.com/enjoy/fishing/detail.php?id=1" target="_blank">12/23</a>｜' +
      '<a style="color:#0ea5e9" href="https://www.ishiguro-gr.com/enjoy/fishing/">釣具のイシグロ 釣り情報</a>｜' +
      '<a href="https://www.point-i.jp/fishing_infos/2">12/21</a>｜<a href="https://www.point-i.jp/x">ポイント 赤坂海岸店</a></p>';
    expect(unlinkNoLinkShops(html)).toBe(
      "<p>出典：イシグロ 12/23｜釣具のイシグロ 釣り情報｜釣具のポイント 12/21｜ポイント 赤坂海岸店</p>",
    );
  });

  it("ほかのリンクには触らない", () => {
    const html = '<a href="/spots/x">本牧</a><a href="https://kameya-choka.com/x">12/24</a><a id="top"></a><abbr>釣</abbr>';
    expect(unlinkNoLinkShops(html)).toBe(html);
    expect(unlinkNoLinkShops("")).toBe("");
  });
});

describe("釣り場の出典", () => {
  it("リンクを断っている店のページを、釣り場の注意や現地ガイドの出典に使わない", () => {
    const urls: [string, string][] = [];
    for (const s of fishingSpots) {
      const list = [s.fishingBan?.sourceUrls, s.fishingLimit?.sourceUrls, s.rules?.restriction?.sourceUrls];
      for (const u of list.flatMap((x) => x ?? [])) urls.push([s.slug, u]);
    }
    for (const [slug, g] of Object.entries(spotFieldGuides)) for (const u of g.sourceUrls) urls.push([slug, u]);
    expect(urls.length).toBeGreaterThan(500);
    expect(urls.filter(([, u]) => noLinkShopOf(u))).toEqual([]);
  });
});

describe("店舗ページの公式サイト", () => {
  it("イシグロの店舗は残し、公式サイトへのリンクだけ載せない", () => {
    expect(tackleShops.filter((s) => s.name.includes("イシグロ")).length).toBeGreaterThanOrEqual(24);
    expect(tackleShops.filter((s) => s.website && noLinkShopOf(s.website)?.name === "イシグロ").map((s) => s.slug)).toEqual([]);
  });
});
