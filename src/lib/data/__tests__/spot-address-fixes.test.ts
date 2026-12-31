import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { spotAddressFixes } from "@/lib/data/spot-address-fixes";
import { extractMunicipality } from "@/lib/geo/municipality";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("崩れた住所の直し", () => {
  it("直した住所が、実在する釣り場に当たっている", () => {
    for (const [slug, address] of Object.entries(spotAddressFixes)) {
      expect(bySlug.get(slug)?.address, slug).toBe(address);
    }
  });

  it("郵便番号・県名・市町村名の順に並び、県は釣り場の県と同じ", () => {
    for (const [slug, address] of Object.entries(spotAddressFixes)) {
      const spot = bySlug.get(slug)!;
      const pref = spot.region.prefecture;
      expect(address, slug).toMatch(new RegExp(`^〒\\d{3}-\\d{4} ${pref}\\S+$`));
      expect(extractMunicipality(address, pref), slug).toBeTruthy();
    }
  });

  it("郵便番号の重なりや英語の地名が、ほかの釣り場の住所に残っていない", () => {
    const broken = fishingSpots
      .filter((s) => {
        const rest = s.address.replace(/^〒\s*\d{3}-\d{4}\s*/, "");
        return /〒|Unnamed| Sea$|県県/.test(rest);
      })
      .map((s) => `${s.slug}: ${s.address}`);
    expect(broken).toEqual([]);
  });
});
