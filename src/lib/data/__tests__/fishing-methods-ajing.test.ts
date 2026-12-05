import { describe, expect, it } from "vitest";
import {
  catchMatchesMethod,
  getMethodBySlug,
} from "@/lib/data/fishing-methods";
import { fishingSpots } from "@/lib/data/spots";
import { prefectures } from "@/lib/data/prefectures";
import { isFishListedAtSpot } from "@/lib/data/fish-aptitude";

const ajing = getMethodBySlug("ajing");

const cf = (fishSlug: string, method: string) => ({
  method,
  fish: { slug: fishSlug },
});

describe("アジング（ajing）の判定", () => {
  it("釣り方定義が存在する", () => {
    expect(ajing).toBeDefined();
  });

  it("釣り方が「アジング」の記録は魚種を問わず含める", () => {
    expect(catchMatchesMethod(ajing!, cf("kasago", "アジング"))).toBe(true);
  });

  it("アジ・メバルをルアー/ワームで釣った記録を含める", () => {
    expect(catchMatchesMethod(ajing!, cf("aji", "ルアー"))).toBe(true);
    expect(catchMatchesMethod(ajing!, cf("aji", "ワーム"))).toBe(true);
    expect(catchMatchesMethod(ajing!, cf("mebaru", "ルアー釣り"))).toBe(true);
  });

  it("アジでもサビキの記録は含めない", () => {
    expect(catchMatchesMethod(ajing!, cf("aji", "サビキ釣り"))).toBe(false);
  });

  it("アジ・メバル以外のルアーの記録は含めない", () => {
    expect(catchMatchesMethod(ajing!, cf("suzuki", "ルアー"))).toBe(false);
  });

  it("extraCatches を持たない釣り方は従来どおり名前の一致だけで判定する", () => {
    const sabiki = getMethodBySlug("sabiki")!;
    expect(catchMatchesMethod(sabiki, cf("aji", "サビキ釣り"))).toBe(true);
    expect(catchMatchesMethod(sabiki, cf("aji", "ルアー"))).toBe(false);
  });

  it("県×アジングのページが作られる県（スポット3件以上）が十分にある", () => {
    const prefCounts = prefectures
      .map((pref) => ({
        name: pref.name,
        count: fishingSpots.filter(
          (s) =>
            s.region.prefecture === pref.name &&
            s.catchableFish.some(
              (c) =>
                catchMatchesMethod(ajing!, c) &&
                isFishListedAtSpot(s, c.fish.slug)
            )
        ).length,
      }))
      .filter((p) => p.count >= 3);
    // CI のログで規模を確認できるように出力する
    console.log(
      `県×アジング: ${prefCounts.length}県 / ` +
        prefCounts.map((p) => `${p.name}${p.count}`).join(" ")
    );
    expect(prefCounts.length).toBeGreaterThanOrEqual(10);
  });
});
