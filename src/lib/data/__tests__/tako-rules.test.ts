import { describe, expect, it } from "vitest";
import { prefectures } from "@/lib/data/prefectures";
import { prefectureFishingRules } from "@/lib/data/fishing-rules-data";
import { getTakoRule, takoAnswer, takoRules } from "@/lib/data/tako-rules";

describe("都道府県別のタコ釣りの決まり", () => {
  it("海のルールを持つ県すべてにあり、内陸県にはない", () => {
    for (const pref of prefectures) {
      const hasSea = Boolean(prefectureFishingRules.find((r) => r.prefSlug === pref.slug)?.seaRules);
      expect(Boolean(getTakoRule(pref.slug)), pref.name).toBe(hasSea);
    }
  });

  it("出典は1件以上で、すべて https の公的機関か漁協・漁連のページ", () => {
    for (const [slug, rule] of Object.entries(takoRules)) {
      expect(rule.sources.length, slug).toBeGreaterThan(0);
      for (const s of rule.sources) {
        expect(s.url, slug).toMatch(/^https:\/\/([\w.-]+\.)?(lg\.jp|go\.jp|pref\.[a-z]+\.jp|hyogo-suigi\.jp|hyugacity\.jp)\//);
        expect(s.org, slug).not.toBe("");
      }
    }
  });

  it("岡山と広島を「漁業権の対象」「禁止」と書かない（2026-12-31 に誤りを直した）", () => {
    for (const slug of ["okayama", "hiroshima"]) {
      const sea = prefectureFishingRules.find((r) => r.prefSlug === slug)?.seaRules;
      expect(JSON.stringify(sea), slug).not.toContain("タコ");
      expect(takoAnswer(takoRules[slug]), slug).not.toMatch(/^はい/);
    }
  });

  it("県のルールの一覧に、出典のないタコの記載が残っていない", () => {
    for (const r of prefectureFishingRules) expect(JSON.stringify(r.seaRules ?? {}), r.prefSlug).not.toContain("タコ");
  });
});
