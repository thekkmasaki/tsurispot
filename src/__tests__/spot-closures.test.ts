import { describe, it, expect } from "vitest";
import { closedSpots, fishingSpots, getClosedSpotBySlug, getSpotBySlug, spotsBeforeFullBanFilter } from "@/lib/data/spots";
import { spotClosures } from "@/lib/data/spot-closures";
import { buildRankingSpots } from "@/lib/data/ranking-spots";
import { getManagedByPrefecture } from "@/lib/managed-pond-hub";
import { findNearbySpots, searchSpots } from "@/lib/mcp/tools/spots";
import { buildClosedSpotMetadata, closedSpotAlternatives } from "@/components/spots/closed-spot-page";
import { DESCRIPTION_MAX, TITLE_MAX } from "@/lib/utils/seo";
import spotExclude from "../../scripts/sns/ranking-reel/spot-exclude.json";

/**
 * 閉店した施設（spot-closures.ts）が、一覧・ランキング・検索に出ず、個別ページの案内だけに残ることの検証。
 * 発端: 2026-12-27、閉店が決まっていた川口市の釣り堀を「釣り堀 埼玉のおすすめTOP10」のリールで紹介し、コメントで指摘された。
 */
const slugs = Object.keys(spotClosures);
const all = new Set(spotsBeforeFullBanFilter.map((s) => s.slug));

describe("閉店した施設", () => {
  it("表の slug は実在し、日付・根拠・出典がそろっている", () => {
    expect(slugs.length).toBeGreaterThan(0);
    for (const [slug, c] of Object.entries(spotClosures)) {
      expect(all.has(slug), `${slug}: 統合後の slug を書く`).toBe(true);
      expect(c.closedOn, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(c.confirmedAt, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(c.note.length, slug).toBeGreaterThan(20);
      expect(c.sourceUrls.length, slug).toBeGreaterThan(0);
      for (const url of c.sourceUrls) expect(url, slug).toMatch(/^https?:\/\//);
    }
    expect(closedSpots.map((s) => s.slug).sort()).toEqual([...slugs].sort());
  });

  it("fishingSpots から外れ、個別ページ用の取得だけで見つかる", () => {
    const live = new Set(fishingSpots.map((s) => s.slug));
    for (const slug of slugs) {
      expect(live.has(slug), slug).toBe(false);
      expect(getSpotBySlug(slug), slug).toBeUndefined();
      expect(getClosedSpotBySlug(slug)?.closure, slug).toEqual(spotClosures[slug]);
    }
    expect(fishingSpots.length + closedSpots.length).toBe(spotsBeforeFullBanFilter.length);
  });

  it("ランキング・管理釣り場の一覧・検索・近くの釣り場に出ない", () => {
    const ranking = JSON.stringify(buildRankingSpots());
    const managed = new Set(getManagedByPrefecture().flatMap((g) => g.spots.map((s) => s.slug)));
    for (const spot of closedSpots) {
      expect(ranking.includes(spot.slug), spot.slug).toBe(false);
      expect(managed.has(spot.slug), spot.slug).toBe(false);
      expect(JSON.stringify(searchSpots({ query: spot.name, limit: 20 })).includes(spot.slug), spot.slug).toBe(false);
      expect(
        JSON.stringify(findNearbySpots({ latitude: spot.latitude, longitude: spot.longitude, limit: 20 })).includes(spot.slug),
        spot.slug,
      ).toBe(false);
    }
  });

  it("SNSリールの除外表にも閉店として載っている", () => {
    const entries = spotExclude.entries as Record<string, { status: string; months?: number[] }>;
    for (const slug of slugs) {
      expect(entries[slug]?.status, slug).toBe("closed");
      expect(entries[slug]?.months, slug).toBeUndefined();
    }
  });

  it("個別ページのタイトルに閉店日が入り、代わりの施設に閉店した所が混ざらない", () => {
    for (const spot of closedSpots) {
      const closed = getClosedSpotBySlug(spot.slug)!;
      const meta = buildClosedSpotMetadata(closed);
      const [y, m, d] = closed.closure.closedOn.split("-").map(Number);
      expect(meta.title, spot.slug).toContain(`${y}年${m}月${d}日で閉店`);
      expect(String(meta.title).length, spot.slug).toBeLessThanOrEqual(TITLE_MAX);
      expect(String(meta.description).length, spot.slug).toBeLessThanOrEqual(DESCRIPTION_MAX);
      const alternatives = closedSpotAlternatives(spot);
      expect(alternatives.length, spot.slug).toBeGreaterThan(0);
      for (const a of alternatives) expect(slugs).not.toContain(a.spot.slug);
    }
  });
});
