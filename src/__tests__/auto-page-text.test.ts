import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { fishingSpots, getSpotBySlug } from "@/lib/data/spots";
import { buildMatrixDescription, buildSpotMetaDescription } from "@/lib/seo/meta-description";
import { buildStrikingSpotTitle, PARTIAL_BAN_TITLE_TRIAL } from "@/lib/seo/striking-spot-heading";

describe("自動で作るページの文", () => {
  it("一部禁止の釣り場は、検索結果の説明に必ず禁止・立入禁止が出る", () => {
    const partial = fishingSpots.filter((s) => s.fishingBan?.scope === "partial" && !s.isManagedPond);
    expect(partial.length).toBeGreaterThan(500);
    const missing = partial.filter((s) => !/禁止/.test(buildSpotMetaDescription(s))).map((s) => s.slug);
    expect(missing).toEqual([]);
  });

  it("題名を試す8か所は、一部禁止のあいだだけ題名で知らせる", () => {
    for (const slug of PARTIAL_BAN_TITLE_TRIAL) {
      const spot = getSpotBySlug(slug);
      expect(spot, slug).toBeDefined();
      if (spot!.fishingBan?.scope === "partial") expect(buildStrikingSpotTitle(spot!), slug).toMatch(/一部区域が(釣り|立入)禁止/);
      expect(buildStrikingSpotTitle({ ...spot!, fishingBan: undefined }), slug).toBeNull();
    }
  });

  it("最盛期でない月を「狙い目シーズン」と書かず、最盛期の月を示す", () => {
    const base = { prefName: "宮城県", monthName: "4月", fishName: "マゴチ", spotCount: 2, topSpotNames: ["石巻漁港"], topMethods: ["ルアー"], waterTemp: "13〜17℃" };
    const d = buildMatrixDescription({ ...base, isPeak: false, peakMonths: ["6月", "7月"] });
    expect(d).toContain("最盛期は6月・7月ですが、4月も釣れる時期");
    expect(d).not.toContain("狙い目シーズン");
    expect(buildMatrixDescription({ ...base, isPeak: false, peakMonths: ["4月"] })).not.toContain("ですが");
  });

  it("釣り方が空の登録は、県のページの集計に入れない", () => {
    expect(fishingSpots.some((s) => s.catchableFish.some((cf) => !cf.method))).toBe(true);
    const pages = ["[slug]/page.tsx", "[slug]/[month]/page.tsx", "[slug]/[month]/[fishSlug]/page.tsx", "[slug]/fish/[fishSlug]/page.tsx"];
    for (const p of pages) {
      const lines = readFileSync(`src/app/prefecture/${p}`, "utf8").split("\n");
      lines.forEach((line, i) => {
        if (/[mM]ethod(Count)?(Map|Count)?\.set\(/.test(line)) {
          expect(lines.slice(Math.max(0, i - 4), i + 1).join("\n"), `${p}:${i + 1}`).toMatch(/if \(!?(cf|catchInfo)\??\.method/);
        }
      });
    }
  });
});
