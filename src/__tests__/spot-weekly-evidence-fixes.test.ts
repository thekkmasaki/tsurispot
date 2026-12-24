import { describe, it, expect } from "vitest";
// 全面釣り禁止の釣り場も、外す前の元データで確かめる（禁止が解けたときに正しい魚が戻るように）
import { spotsBeforeFullBanFilter as fishingSpots, monthsToRange } from "@/lib/data/spots";
import { spotWeeklyEvidenceFixes } from "@/lib/data/spot-weekly-evidence-fixes";

describe("monthsToRange", () => {
  it("連続した月はそのまま", () => {
    expect(monthsToRange([3, 4, 5])).toEqual({ monthStart: 3, monthEnd: 5 });
  });
  it("年またぎはいちばん長い空白を外す", () => {
    expect(monthsToRange([11, 12, 1, 2])).toEqual({ monthStart: 11, monthEnd: 2 });
  });
  it("11か月以上は通年", () => {
    expect(monthsToRange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])).toEqual({ monthStart: 1, monthEnd: 12 });
  });
});

describe("釣果週報の記録による「釣れる魚」の追加・時期の拡大", () => {
  const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

  it("対象はすべて公開中のスポット", () => {
    const missing = Object.keys(spotWeeklyEvidenceFixes).filter((slug) => !bySlug.has(slug));
    expect(missing).toEqual([]);
  });

  it("週報に出た月は、その魚の掲載時期に入っている", () => {
    for (const [slug, fixes] of Object.entries(spotWeeklyEvidenceFixes)) {
      const spot = bySlug.get(slug)!;
      for (const fix of fixes) {
        const cf = spot.catchableFish.find((c) => c.fish.slug === fix.fish)
          ?? spot.catchableFish.find((c) => ["buri", "inada"].includes(fix.fish) && ["buri", "inada"].includes(c.fish.slug));
        expect(cf, `${slug} ${fix.fish}`).toBeDefined();
        for (const m of fix.months) {
          const inRange = cf!.monthStart <= cf!.monthEnd
            ? m >= cf!.monthStart && m <= cf!.monthEnd
            : m >= cf!.monthStart || m <= cf!.monthEnd;
          expect(inRange, `${slug} ${fix.fish} ${m}月`).toBe(true);
        }
      }
    }
  });

  it("追加した魚には出典が付く", () => {
    for (const [slug, fixes] of Object.entries(spotWeeklyEvidenceFixes)) {
      for (const fix of fixes.filter((f) => f.add)) {
        const cf = bySlug.get(slug)!.catchableFish.find((c) => c.fish.slug === fix.fish);
        // 既に別の出典で載っている魚（例: アジュール舞子のアコウ）は時期を広げるだけなので、出典があればよい
        expect(cf?.source, `${slug} ${fix.fish}`).toBeTruthy();
      }
    }
  });
});

describe("実際の釣果で確かめた結果の反映（spot-catch-verification）", () => {
  it("対象はすべて公開中のスポットで、確かめた月が掲載時期に入り、追加した魚に出典が付く", async () => {
    const { spotCatchVerificationFixes } = await import("@/lib/data/spot-catch-verification");
    const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));
    for (const [slug, fixes] of Object.entries(spotCatchVerificationFixes)) {
      const spot = bySlug.get(slug);
      expect(spot, slug).toBeDefined();
      for (const fix of fixes) {
        const fam = ["buri", "inada"].includes(fix.fish) ? ["buri", "inada"] : [fix.fish];
        const cf = spot!.catchableFish.find((c) => c.fish.slug === fix.fish) ?? spot!.catchableFish.find((c) => fam.includes(c.fish.slug));
        expect(cf, `${slug} ${fix.fish}`).toBeDefined();
        expect(cf!.source, `${slug} ${fix.fish}`).toBeTruthy();
        for (const m of fix.months) {
          const inRange = cf!.monthStart <= cf!.monthEnd ? m >= cf!.monthStart && m <= cf!.monthEnd : m >= cf!.monthStart || m <= cf!.monthEnd;
          expect(inRange, `${slug} ${fix.fish} ${m}月`).toBe(true);
        }
      }
    }
  });
  it("川魚は海の釣り場に足さず、確かめた月は魚の解禁期間（魚種マスタの時期）に入る", async () => {
    const { spotCatchVerificationFixes } = await import("@/lib/data/spot-catch-verification");
    const { getFishBySlug } = await import("@/lib/data/fish");
    // ヒラメをヤマメの別名（九州の呼び名）と取り違えて海の釣り場にヤマメを足していた（2026-12）
    const RIVER_FISH = ["ayu", "yamame", "iwana", "amago", "himemasu"];
    const SEA = ["port", "breakwater", "beach", "pier", "rocky", "surf"];
    const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));
    for (const [slug, fixes] of Object.entries(spotCatchVerificationFixes)) {
      const spot = bySlug.get(slug)!;
      for (const fix of fixes) {
        if (!RIVER_FISH.includes(fix.fish) && fix.fish !== "sakuramasu") continue;
        if (fix.add && RIVER_FISH.includes(fix.fish)) expect(SEA.includes(spot.spotType), `${slug} ${fix.fish}`).toBe(false);
        const season = getFishBySlug(fix.fish)?.seasonMonths ?? [];
        for (const m of fix.months) expect(season.includes(m), `${slug} ${fix.fish} ${m}月`).toBe(true);
      }
    }
  });
  it("釣り場の規則で禁止されている魚（例: 本牧のタコ釣り禁止）を足していない", async () => {
    const { spotCatchVerificationFixes } = await import("@/lib/data/spot-catch-verification");
    const { getFishBySlug } = await import("@/lib/data/fish");
    const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));
    for (const [slug, fixes] of Object.entries(spotCatchVerificationFixes)) {
      const rules = (bySlug.get(slug)!.rules?.otherRules ?? []).filter((r) => /禁止|不可/.test(r));
      for (const fix of fixes.filter((f) => f.add)) {
        const fish = getFishBySlug(fix.fish);
        const names = [fish?.name, ...(fish?.aliases ?? []), ...(["madako", "iidako", "mizudako"].includes(fix.fish) ? ["タコ"] : [])].filter(Boolean) as string[];
        for (const r of rules) expect(names.some((n) => r.includes(n)), `${slug} ${fix.fish}: ${r}`).toBe(false);
      }
    }
  });
});

