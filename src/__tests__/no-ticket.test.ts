import { describe, expect, it } from "vitest";
import { prefectures } from "@/lib/data/prefectures";
import { getSpotBySlug } from "@/lib/data/spots";
import { buildNoTicketAnswer, getNoTicketGroups } from "@/lib/data/inland-fishery/no-ticket";

describe("遊漁券がいらない川・湖の一覧", () => {
  const all = prefectures.map((p) => ({ pref: p.name, groups: getNoTicketGroups(p.name) }));

  it("全面禁止の所と、川の中が1年中採捕禁止の所は出さない", () => {
    for (const { groups } of all) {
      for (const g of groups) {
        expect(g.reason.text).not.toMatch(/釣りはできません/);
        expect(g.reason.source).toMatch(/^https?:\/\//);
        for (const s of g.spots) expect(getSpotBySlug(s.slug)?.fishingBan?.scope, s.slug).not.toBe("full");
      }
    }
  });

  it("検索の多い県で答えが出る。該当がない県は出さない", () => {
    for (const pref of ["千葉県", "宮城県", "滋賀県"]) {
      const groups = getNoTicketGroups(pref);
      expect(buildNoTicketAnswer(pref, groups), pref).toMatch(/か所あります/);
    }
    // いらない所が見つからない県: 十分に確かめた県だけ「すべて要る」と答える
    expect(getNoTicketGroups("栃木県")).toEqual([]);
    expect(buildNoTicketAnswer("栃木県", [])).toMatch(/すべて漁協などの遊漁券/);
    expect(buildNoTicketAnswer("長崎県", getNoTicketGroups("長崎県"))).toBeNull();
  });
});
