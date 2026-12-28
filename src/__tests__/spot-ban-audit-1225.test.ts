import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fishingSpots } from "@/lib/data/spots";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { spotFishingLimits } from "@/lib/data/spot-fishing-limits";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
import { getAdvisableCatchableFish, getForbiddenMethods, isNightFishingAdvisable } from "@/lib/utils/spot-rule-consistency";
import { generateImprovedFAQs, generateSpotTips, generateTimeAdvice } from "@/lib/utils/spot-content-generator";
import { usesChum } from "@/lib/data/prefecture-chum-ban";
import { limitLabel } from "@/lib/fishing-ban-label";
import { checkFishingRules } from "@/lib/mcp/tools/rules";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("208か所の確かめ直し（2026-12-25）", () => {
  it("判定した208か所が、表示か、理由つきの除外のどちらかになっている", () => {
    // 監査で指摘があったのに黙って消える場所を作らない
    const doc = readFileSync(join(process.cwd(), "docs/fishing-ban-audit-2026-12-25.md"), "utf8");
    const excluded = [...doc.split("## 外した場所と理由")[1].split("## 次に見直すとき")[0].matchAll(/^\| [^|]+ \| ([a-z0-9-]+) \| ([^|]+) \|$/gm)].filter(([, slug]) => slug !== "slug");
    const shown = new Set([...Object.keys(AUDIT_1225_OVERRIDES), ...Object.keys(spotFishingLimits)]);
    expect(excluded.length).toBe(35);
    expect(shown.size + excluded.length).toBe(208);
    for (const [, slug, reason] of excluded) {
      expect(shown.has(slug), `${slug}: 外したのに表示にも入っている`).toBe(false);
      expect(reason.trim().length, `${slug}: 外した理由が無い`).toBeGreaterThan(10);
    }
  });

  it("表示すると決めた場所は、すべて要約が出る", () => {
    for (const slug of [...Object.keys(AUDIT_1225_OVERRIDES), ...Object.keys(spotFishingLimits)]) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(getSpotRestrictionSummary(spot!), slug).not.toBeNull();
    }
  });
});

describe("釣り方・魚種の制限（fishingLimit）", () => {
  it("出典・確認日・本文がそろっている", () => {
    for (const [slug, limit] of Object.entries(spotFishingLimits)) {
      expect(limit.sourceUrls.length, slug).toBeGreaterThan(0);
      for (const url of limit.sourceUrls) expect(url, slug).toMatch(/^https?:\/\//);
      expect(limit.confirmedAt, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(limit.reason.length, slug).toBeGreaterThan(20);
      expect(limit.label.length, slug).toBeLessThanOrEqual(30);
      if (limit.basis === "unofficial") expect(limit.sourceNote, slug).toBeTruthy();
    }
  });

  it("釣り禁止とは表示せず、未確認のものはそう明示する", () => {
    const beach = bySlug.get("mikuni-sunset-beach")!;
    expect(beach.fishingBan).toBeUndefined();
    const summary = getSpotRestrictionSummary(beach)!;
    expect(summary.level).toBe("method");
    expect(summary.label).toContain("未確認情報");
    expect(limitLabel({ label: "まき餌釣り禁止" })).toBe("まき餌釣り禁止");
  });

  it("場所全体で禁止の釣り方は、おすすめから外れる", () => {
    const gyokou = bySlug.get("imabetsu-gyokou6")!;
    expect(getForbiddenMethods(gyokou).has("サビキ釣り")).toBe(true);
    expect(getAdvisableCatchableFish(gyokou).some((cf) => cf.method === "サビキ釣り")).toBe(false);
    expect(isNightFishingAdvisable(bySlug.get("hiratsuka-shinko")!)).toBe(false);
  });

  it("夜に入れない場所で、夜の時間帯や夜釣りを勧めない", () => {
    for (const [slug, limit] of Object.entries(spotFishingLimits)) {
      if (!limit.forbidden?.includes("night")) continue;
      const spot = bySlug.get(slug)!;
      expect(spot.bestTimes.some((b) => b.label.includes("夜")), slug).toBe(false);
      expect((spot.safetyNotes ?? []).some((n) => n.includes("夜釣り")), slug).toBe(false);
      expect(spot.description, slug).not.toMatch(/夜のルアー|ナイトゲーム|夜釣りでも安心|電気ウキ/);
    }
  });

  it("まき餌が禁止の場所の本文が、サビキ釣りやカゴ釣りを勧めない", () => {
    for (const [slug, limit] of Object.entries(spotFishingLimits)) {
      if (!limit.forbidden?.includes("chum")) continue;
      expect(bySlug.get(slug)!.description, slug).not.toMatch(/(サビキ|カゴ釣り|フカセ)[^。]*(楽しめ|狙|釣れ|人気)/);
    }
  });

  it("釣れる魚の欄とFAQ・コツも、禁止の釣り方や夜の時間帯を勧めない", () => {
    // 2026-12-26 本番の確認: 今別漁港のホッケが「サビキ釣り」、芦屋浜のシーバスが「夜」のままだった
    for (const [slug, limit] of Object.entries(spotFishingLimits)) {
      const spot = bySlug.get(slug)!;
      const text = [...generateImprovedFAQs(spot).map((f) => f.answer), ...generateSpotTips(spot), generateTimeAdvice(spot)].join("。");
      if (limit.forbidden?.includes("chum")) {
        expect(spot.catchableFish.filter((cf) => usesChum(cf.method)).map((cf) => cf.fish.name), slug).toEqual([]);
        expect(text.split("。").filter((t) => /サビキ|カゴ釣り|フカセ|コマセ/.test(t) && !/禁止|できない|できません/.test(t)), slug).toEqual([]);
      }
      if (limit.forbidden?.includes("night")) {
        expect(spot.catchableFish.filter((cf) => cf.recommendedTime.includes("夜")).map((cf) => cf.fish.name), slug).toEqual([]);
        expect(text.split("。").filter((t) => /夜/.test(t) && !/禁止|できない|できません|不可|閉鎖/.test(t)), slug).toEqual([]);
      }
      if (limit.forbidden?.includes("casting")) {
        expect(spot.catchableFish.filter((cf) => /投げ/.test(cf.method)).map((cf) => cf.fish.name), slug).toEqual([]);
      }
    }
  });

  it("区域・期間が限られる制限では、おすすめの釣り方を消さない", () => {
    expect(getForbiddenMethods(bySlug.get("takehara-tadanoumi-port")!).size).toBe(0);
  });

  it("MCP の check_fishing_rules でも制限と出典を返す", () => {
    const res = checkFishingRules({ slug: "imabetsu-gyokou6" }) as { restriction: { summary: string; sources: string[] } };
    expect(res.restriction.summary).toBe("まき餌釣り禁止");
    expect(res.restriction.sources.length).toBeGreaterThan(0);
  });
});
