import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { getHiddenAccessNotes, getUnverifiedAccessNotes } from "@/lib/spot-access-notes";
import { checkFishingRules } from "@/lib/mcp/tools/rules";

// 2026-12-25 点検: 「釣り禁止区域あり」と登録済みなのに、安全レベルが「安全」の釣り場では画面に出ていなかった件の再発防止
describe("釣り禁止・立入禁止に触れた安全メモ", () => {
  it("安全レベルが「安全」の釣り場でも、別の欄に出すメモとして返す", () => {
    const spot = fishingSpots.find((s) => s.slug === "toyosu-gururi-park")!;
    expect(spot.safetyLevel).toBe("safe");
    expect(getHiddenAccessNotes(spot)).toEqual(["釣り禁止区域あり看板を確認"]);
  });

  it("注意・危険の釣り場は安全メモの欄に出ているので、二重に出さない", () => {
    const notes = { safetyNotes: ["先端は立入禁止"] };
    expect(getHiddenAccessNotes({ ...notes, safetyLevel: "caution" })).toEqual([]);
    expect(getHiddenAccessNotes({ ...notes, safetyLevel: "danger" })).toEqual([]);
    expect(getHiddenAccessNotes({ ...notes, safetyLevel: undefined })).toEqual(["先端は立入禁止"]);
    expect(getUnverifiedAccessNotes({ ...notes })).toEqual(["先端は立入禁止"]);
  });

  it("出典つきの釣り禁止・立入禁止区域がある釣り場は、そちらを優先する", () => {
    const safetyNotes = ["先端は立入禁止"];
    expect(
      getUnverifiedAccessNotes({
        safetyNotes,
        fishingBan: { scope: "partial", reason: "先端は立入禁止", sourceUrls: [], confirmedAt: "2026-12-25" },
      }),
    ).toEqual([]);
    expect(
      getUnverifiedAccessNotes({
        safetyNotes,
        rules: { castingAllowed: true, lureAllowed: true, chumAllowed: true, fishingLicenseRequired: false, restrictedAreas: ["先端"] },
      }),
    ).toEqual([]);
  });

  it("関係のないメモは拾わない", () => {
    expect(getUnverifiedAccessNotes({ safetyNotes: ["足元が滑りやすい", "ライフジャケット着用"] })).toEqual([]);
  });

  it("check_fishing_rules がメモを返し、「情報はありません」だけで終わらない", () => {
    const res = checkFishingRules({ slug: "toyosu-gururi-park" }) as {
      restriction: { summary: string };
      unverifiedAccessNotes?: string[];
    };
    expect(res.unverifiedAccessNotes).toEqual(["釣り禁止区域あり看板を確認"]);
    expect(res.restriction.summary).toContain("メモがあります");
  });
});
