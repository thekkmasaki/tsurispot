import { describe, expect, it } from "vitest";
import { BAN_ALTERNATIVE_MIN_KM, isSafeBanAlternative, pickBanAlternatives } from "@/lib/ban-alternatives";
import { fishingSpots, recommendableSpots } from "@/lib/data/spots";

const banned = fishingSpots.filter((s) => s.fishingBan);
// 約1,500か所 × 約5,400か所の総当たりで数秒かかる。テストごとに計算し直すと、CIの機械が遅い日に1件5秒の上限を超えるので、1回だけ計算して使い回す
const picks = banned.map((spot) => ({ spot, alternatives: pickBanAlternatives(spot, recommendableSpots) }));

describe("pickBanAlternatives", () => {
  it("禁止・立入禁止の情報がある釣り場と、自分自身は出さない", () => {
    for (const { spot, alternatives } of picks) {
      const curated = spot.fishingBan?.alternativeSpotSlugs ?? [];
      for (const { spot: alt, distanceKm } of alternatives) {
        expect(alt.slug).not.toBe(spot.slug);
        expect(isSafeBanAlternative(alt), `${spot.slug} → ${alt.slug}`).toBe(true);
        if (!curated.includes(alt.slug)) {
          expect(distanceKm, `${spot.slug} → ${alt.slug}`).toBeGreaterThanOrEqual(BAN_ALTERNATIVE_MIN_KM);
        }
      }
    }
  });

  it("9割以上の禁止ページで3つ出せる", () => {
    const full = picks.filter((p) => p.alternatives.length === 3);
    expect(full.length / banned.length).toBeGreaterThan(0.9);
  });

  it("手で選んだ代替を先に出す", () => {
    const spot = banned.find((s) =>
      s.fishingBan?.alternativeSpotSlugs?.some((slug) => recommendableSpots.some((r) => r.slug === slug && isSafeBanAlternative(r))),
    );
    expect(spot).toBeDefined();
    const [first] = pickBanAlternatives(spot!, recommendableSpots);
    expect(spot!.fishingBan!.alternativeSpotSlugs).toContain(first.spot.slug);
  });

  it("海の禁止ページに川や湖の釣り場を出さない", () => {
    const sea = banned.find((s) => s.spotType === "port" && !s.fishingBan?.alternativeSpotSlugs?.length)!;
    for (const { spot } of pickBanAlternatives(sea, recommendableSpots)) {
      expect(["river", "lake", "pond"]).not.toContain(spot.spotType);
    }
  });
});
