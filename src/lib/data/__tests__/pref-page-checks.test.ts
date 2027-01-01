import { describe, expect, it } from "vitest";
import { FISHING_METHODS, catchMatchesMethod, getMethodBySlug } from "../fishing-methods";
import { getFishBySlug } from "../fish";
import { formatMonthRuns, getMethodPageCheck, getPrefFishCheck, prefPageCheckKeys } from "../pref-page-checks";
import { getPrefectureBySlug } from "../prefectures";
import { isRecommendLast, recommendLastSlugs } from "../recommend-last";
import { compareMonthRecommend, compareRecommend, uniqueFish } from "../recommend-order";
import { REGION_GROUPS } from "../regions-group";
import { spotPrefTop20Fixes } from "../spot-pref-top20-fixes";
import { getSpotBySlug } from "../spots";
import type { CatchableFish } from "@/types";

const cf = (fish: string, method = "穴釣り", source?: string) =>
  ({ fish: { slug: fish, name: fish }, method, monthStart: 1, monthEnd: 12, source }) as unknown as CatchableFish;

describe("時期を確かめたページ", () => {
  it("キーは実在する県（地方）と、魚か釣り方を指す", () => {
    for (const key of prefPageCheckKeys) {
      const [area, kind, slug] = key.split("/");
      expect(getPrefectureBySlug(area) ?? REGION_GROUPS.find((r) => r.slug === area), key).toBeTruthy();
      if (kind === "fish") expect(getFishBySlug(slug), key).toBeTruthy();
      else expect(FISHING_METHODS.some((m) => m.slug === slug), key).toBe(true);
    }
  });

  it("よく釣れる月は釣れる月に含まれ、根拠の URL がある", () => {
    for (const key of prefPageCheckKeys) {
      const [area, kind, slug] = key.split("/");
      const check = kind === "fish" ? getPrefFishCheck(area, slug) : getMethodPageCheck(area, slug);
      if (kind === "fish") expect(check?.seasonMonths, key).toEqual(expect.arrayContaining(check!.peakMonths));
      expect(check?.basis.every((u) => u.startsWith("https://")) && check.basis.length > 0, key).toBe(true);
    }
  });

  it("月の続きを短く書く", () => {
    expect(formatMonthRuns([11, 12, 1, 2])).toBe("11月〜2月");
    expect(formatMonthRuns([4, 5, 10, 11])).toBe("4月〜5月・10月〜11月");
    expect(formatMonthRuns([8])).toBe("8月");
  });
});

describe("おすすめの並び", () => {
  it("最後に回す釣り場はすべて実在する", () => {
    for (const slug of recommendLastSlugs) expect(getSpotBySlug(slug), slug).toBeTruthy();
  });

  it("入れないと伝わる釣り場は、魚が多くても評価が高くても最後", () => {
    const closed = { spot: { slug: "tadaoka-terrace", rating: 5 }, catches: [cf("kasago"), cf("mebaru")] };
    const open = { spot: { slug: "x", rating: 3 }, catches: [cf("kasago")] };
    expect(isRecommendLast("tadaoka-terrace")).toBe(true);
    expect([closed, open].sort((a, b) => compareRecommend(a, b))[0]).toBe(open);
  });

  it("同じ魚の2行は1種と数え、確かめたページでは出典のある釣り場が先", () => {
    expect(uniqueFish([cf("kasago"), cf("kasago"), cf("mebaru")])).toHaveLength(2);
    const two = { spot: { slug: "a", rating: 4 }, catches: [cf("kasago"), cf("mebaru")] };
    const proven = { spot: { slug: "b", rating: 3 }, catches: [cf("kasago", "穴釣り", "釣果報告")] };
    expect(compareRecommend(two, proven)).toBeLessThan(0);
    expect(compareRecommend(two, proven, true)).toBeGreaterThan(0);
  });
});

describe("月のページの並び", () => {
  it("確かめたページでは、釣り堀より自然の釣り場が先", () => {
    const pond = { spot: { slug: "p", rating: 5, isManagedPond: true }, catches: [cf("madai", "釣り堀", "公式"), cf("aji", "釣り堀", "公式")] };
    const sea = { spot: { slug: "s", rating: 3 }, catches: [cf("kasago")] };
    expect(compareMonthRecommend(pond, sea)).toBeLessThan(0);
    expect(compareMonthRecommend(pond, sea, true)).toBeGreaterThan(0);
  });
});

describe("並べて書いた釣り方", () => {
  const anazuri = getMethodBySlug("anazuri")!;
  const jigging = getMethodBySlug("jigging")!;

  it("「・」や「／」でつないだ記録も数える", () => {
    for (const m of ["ブラクリ・穴釣り", "ルアー（ロックフィッシュ）／穴釣り", "穴釣り（ブラクリ）"])
      expect(catchMatchesMethod(anazuri, cf("kasago", m)), m).toBe(true);
    for (const m of ["ショアジギング・弓角", "ルアー（ショアジギング）", "カゴ釣り・ショアジギ"])
      expect(catchMatchesMethod(jigging, cf("sawara", m)), m).toBe(true);
  });

  it("氷上のワカサギと、毒のあるハオコゼは穴釣りに数えない", () => {
    expect(catchMatchesMethod(anazuri, cf("wakasagi", "氷上の穴釣り"))).toBe(false);
    expect(catchMatchesMethod(anazuri, cf("haokoze", "穴釣り（外道）"))).toBe(false);
  });
});

describe("20ページで見つけた釣れる魚の直し", () => {
  it("釣り場はすべて実在し、時期と釣り方が当たっている", () => {
    for (const [slug, fixes] of Object.entries(spotPrefTop20Fixes)) {
      const spot = getSpotBySlug(slug);
      expect(spot, slug).toBeTruthy();
      for (const fix of fixes) {
        const rows = spot!.catchableFish.filter((c) => c.fish.slug === fix.fish);
        const label = `${slug} ${fix.fish}`;
        if (fix.remove) expect(rows, label).toHaveLength(0);
        else if (fix.dedupe) expect(rows, label).toHaveLength(1);
        else if (fix.months)
          expect(
            rows.some(
              (c) =>
                c.monthStart === fix.months![0] && c.monthEnd === fix.months![1] && (!fix.method || c.method === fix.method),
            ),
            label,
          ).toBe(true);
        else expect(rows.length, label).toBeGreaterThan(0);
      }
    }
  });
});
