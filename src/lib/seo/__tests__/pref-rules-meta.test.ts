import { describe, expect, it } from "vitest";
import { prefectures } from "@/lib/data/prefectures";
import { getFishingRuleByPrefSlug } from "@/lib/data/fishing-rules-data";
import { getPrefectureRestrictedSpots } from "@/lib/data/prefecture-restricted-spots";
import { TITLE_MAX } from "@/lib/utils/seo";
import {
  buildRestrictedCountHeading,
  buildRestrictedCountSentence,
  buildRestrictedCountTitle,
  MIN_RESTRICTED_FOR_COUNT,
} from "../pref-rules-meta";

describe("県別ルールページの件数つき title", () => {
  it("title・H1・説明の件数が、ページの表の件数と一致する", () => {
    let counted = 0;
    for (const pref of prefectures) {
      const hasSea = Boolean(getFishingRuleByPrefSlug(pref.slug)?.seaRules);
      const restricted = getPrefectureRestrictedSpots(pref.name);
      const title = buildRestrictedCountTitle(pref.name, hasSea, restricted);
      const heading = buildRestrictedCountHeading(pref.name, hasSea, restricted);
      const sentence = buildRestrictedCountSentence(pref.name, hasSea, restricted);
      if (!hasSea || restricted.length < MIN_RESTRICTED_FOR_COUNT) {
        expect([title, heading, sentence], pref.name).toEqual([null, null, null]);
        continue;
      }
      counted++;
      const n = `${restricted.length}ヶ所`;
      expect(title, pref.name).toContain(n);
      expect(heading, pref.name).toContain(n);
      expect(sentence, pref.name).toContain(n);
      expect(sentence, pref.name).toContain(restricted[0].spot.name);
      expect(title!.length, pref.name).toBeLessThanOrEqual(TITLE_MAX);
    }
    expect(counted).toBeGreaterThan(10);
  });
});
