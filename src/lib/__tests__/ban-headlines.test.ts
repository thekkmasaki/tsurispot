import { describe, expect, it } from "vitest";
import { applyBanHeadlines, banHeadlines, banReasonKey } from "@/lib/data/ban-headlines";
import { fishingSpots } from "@/lib/data/spots";
import { banShortLabel, banSummaryLabel } from "@/lib/fishing-ban-label";
import type { FishingSpot } from "@/types";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("一部禁止の見出し", () => {
  it("1つの釣り場に見出しは1つだけ", () => {
    const slugs = banHeadlines.flatMap((h) => h.slugs);
    expect(slugs.length).toBe(new Set(slugs).size);
  });

  it("見出しだけを読んでも、禁止か立入の決まりが分かる", () => {
    for (const h of banHeadlines) {
      expect(h.headline, h.slugs[0]).toMatch(
        /禁止|禁漁|入れません|できません|だけ|以外|制限|厳禁|断られ|求め|入ることは|入らないで|開放日|までです|案内しています|規制|禁止区域|ありません|閉園|利用不可|とれません|釣れません|密漁|保安対象|しか使えません/,
      );
      expect(h.headline.length, h.headline).toBeLessThanOrEqual(60);
      expect(h.headline, h.headline).not.toMatch(/—|――/);
    }
  });

  it("短いラベルを「釣り可」に替える所にも、禁止の内容を必ず入れる", () => {
    for (const h of banHeadlines.filter((x) => x.openLabel)) {
      expect(h.openLabel).toMatch(/釣り可.*・.*禁止/);
      expect(h.headline).toMatch(/禁止|できません|はできません/);
    }
  });

  it("「釣りができます」は、釣り可のラベルを付けた所か、場所や時期を限った所だけ", () => {
    for (const h of banHeadlines) {
      if (h.openLabel || !/釣りができます/.test(h.headline)) continue;
      expect(h.headline, h.slugs[0]).toMatch(/だけで釣りができます|海づり公園で釣りができます/);
    }
  });

  it("付いた見出しは公式の一部禁止だけ。ラベルは openLabel の無い所では弱めない", () => {
    let applied = 0;
    for (const h of banHeadlines) {
      for (const slug of h.slugs) {
        const ban = bySlug.get(slug)?.fishingBan;
        if (!ban || (ban.headline !== h.headline && ban.open?.headline !== h.headline)) continue;
        applied++;
        expect(ban.scope).toBe("partial");
        expect(ban.basis).not.toBe("unofficial");
        if (!h.openLabel) {
          expect(banShortLabel(ban)).toBe("一部区域が釣り禁止");
          expect(banSummaryLabel(ban)).toBe("一部区域・条件付きで釣り禁止");
        }
      }
    }
    // 本文が直されると見出しは外れる。外れたままの所が増えたら、読み直して reasonKey を直す
    expect(applied / banHeadlines.flatMap((h) => h.slugs).length).toBeGreaterThan(0.9);
  });

  it("本文が書き換わったら、古い見出しを出さない", () => {
    const h = banHeadlines[0];
    const spot = bySlug.get(h.slugs[0])!;
    const plain = { scope: "partial" as const, reason: spot.fishingBan!.reason, sourceUrls: [], confirmedAt: "2027-01-01" };
    const at = (reason: string) => applyBanHeadlines([{ ...spot, fishingBan: { ...plain, reason } } as FishingSpot])[0].fishingBan!;
    expect(banReasonKey(plain.reason)).toBe(h.reasonKey);
    expect(at(plain.reason).headline ?? at(plain.reason).open?.headline).toBe(h.headline);
    expect(at(`${plain.reason}追記。`).headline).toBeUndefined();
    expect(at(`${plain.reason}追記。`).open).toBeUndefined();
  });
});
