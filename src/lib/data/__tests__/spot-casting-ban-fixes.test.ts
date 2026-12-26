import { describe, it, expect } from "vitest";
import { fishingSpots } from "../spots";
import { spotCastingBanFixes } from "../spot-casting-ban-fixes";

// 投げ釣り禁止（公式で確認）の釣り場に、投げる釣り方が「釣れる魚」に残っていないこと（2026-12 監査）
const CASTING_PATTERN = /投げ|ショアジギング|ジギング|遠投/;

describe("投げ釣り禁止の釣り場の釣り方（spot-casting-ban-fixes）", () => {
  const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

  it("修正はすべて公開中のスポットに効いている", () => {
    for (const slug of Object.keys(spotCastingBanFixes)) {
      expect(bySlug.get(slug), `${slug}: 公開中のスポットに無い（統合後の slug を指定する）`).toBeDefined();
    }
  });

  it("投げ釣り禁止のままで、投げる釣り方が残っていない", () => {
    for (const slug of Object.keys(spotCastingBanFixes)) {
      const spot = bySlug.get(slug)!;
      // 禁止の登録は rules か、出典つきの制限（spot-fishing-limits.ts）のどちらか
      const banned = spot.rules?.castingAllowed === false || spot.fishingLimit?.forbidden?.includes("casting") === true;
      expect(banned, `${slug}: 投げ釣り禁止の登録`).toBe(true);
      for (const cf of spot.catchableFish) {
        expect(cf.method, `${slug}: ${cf.fish.name}`).not.toMatch(CASTING_PATTERN);
      }
    }
  });

  it("ルアー禁止にした釣り場にルアー系の釣り方が残っていない", () => {
    for (const [slug, fix] of Object.entries(spotCastingBanFixes)) {
      if (fix.rules?.lureAllowed !== false) continue;
      const spot = bySlug.get(slug)!;
      expect(spot.rules?.lureAllowed, `${slug}: lureAllowed`).toBe(false);
      for (const cf of spot.catchableFish) {
        expect(cf.method, `${slug}: ${cf.fish.name}`).not.toMatch(/ルアー|メバリング|エギ|ジグ|ワーム/);
      }
    }
  });

  it("確認日と公式ページがある", () => {
    for (const [slug, fix] of Object.entries(spotCastingBanFixes)) {
      expect(fix.confirmedAt, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(fix.sourceUrls.length, slug).toBeGreaterThan(0);
      for (const url of fix.sourceUrls) expect(url, slug).toMatch(/^https:\/\//);
    }
  });

  it("若洲海浜公園から「投げ釣りは人工磯のみ可能」の誤った記載が消えている", () => {
    const wakasu = bySlug.get("wakasu-seaside-park")!;
    expect(wakasu.rules?.otherRules?.some((r) => r.includes("人工磯エリアのみ可能"))).toBe(false);
  });
});
