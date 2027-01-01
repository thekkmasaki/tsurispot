import { describe, expect, it } from "vitest";
import exposureData from "@/lib/data/spot-wind-exposure.json";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
import {
  isFromLand,
  isSheltered,
  shelteredDirections,
  spotsForDirection,
  type WindShelterSpot,
} from "@/lib/wind-shelter";
import { getWindExposure, getWindShelterCounts, getWindShelterSpots } from "@/lib/wind-shelter-spots";

const spot = (over: Partial<WindShelterSpot>): WindShelterSpot => ({
  slug: "a",
  name: "A",
  spotType: "port",
  areaName: "",
  rating: 3,
  lat: 35,
  lng: 139,
  exposure: "ssooooooooooosss",
  limits: [],
  hasParking: false,
  hasToilet: false,
  ...over,
});

describe("風をさえぎる地形の判定", () => {
  it("両どなりの方位に海から受ける向きがあれば数えない", () => {
    expect(isSheltered("ssooooooooooosss", "北")).toBe(true);
    expect(isSheltered("ssooooooooooosss", "北西")).toBe(true);
    expect(isSheltered("ssooooooooooosss", "北東")).toBe(false);
    expect(isSheltered("soooooooooooooos", "北")).toBe(false);
    expect(isSheltered("", "北")).toBe(false);
    expect(shelteredDirections("ssooooooooooosss")).toEqual(["北", "北西"]);
  });

  it("陸の側からの風は、さえぎる地形とは別に数える", () => {
    expect(isFromLand("llooooooooooooll", "北")).toBe(true);
    expect(isFromLand("ssooooooooooosss", "北")).toBe(false);
    expect(isFromLand("loooooooooooooll", "北")).toBe(false);
  });

  it("選んだ風向きで分け、評価の高い順に並べる", () => {
    const list = [spot({}), spot({ slug: "b", rating: 4 }), spot({ slug: "c", exposure: "llooooooooooooll" })];
    const { sheltered, fromLand } = spotsForDirection(list, "北");
    expect(sheltered.map((s) => s.slug)).toEqual(["b", "a"]);
    expect(fromLand.map((s) => s.slug)).toEqual(["c"]);
    expect(spotsForDirection(list, "南")).toEqual({ sheltered: [], fromLand: [] });
  });
});

describe("地形のデータと候補", () => {
  const candidates = [...getWindShelterCounts().keys()].flatMap((p) => getWindShelterSpots(p));

  it("符号は16方位ぶんの s / l / o だけ", () => {
    for (const [slug, [lat, lng, code]] of Object.entries(exposureData.spots) as unknown as [string, [number, number, string]][]) {
      expect(code, slug).toMatch(/^[slo]{16}$/);
      expect(lat, slug).toBeGreaterThan(20);
      expect(lng, slug).toBeGreaterThan(120);
    }
  });

  it("釣り禁止・立入禁止の区域がある釣り場、磯、危険とされた釣り場は候補に入れない", () => {
    // 地図の位置を直した釣り場は、地形を計算し直すまで候補から外れる（2027-01-01 に40か所減って1,000か所）
    expect(candidates.length).toBeGreaterThan(900);
    for (const s of candidates) {
      expect(s.spotType, s.slug).not.toBe("rocky");
      expect(s.difficulty, s.slug).not.toBe("banned");
      expect(s.safetyLevel, s.slug).not.toBe("danger");
      expect(["ban-full", "ban-partial", "area"], s.slug).not.toContain(getSpotRestrictionSummary(s)?.level);
    }
  });

  it("計算したあとで地図の位置が動いた釣り場には、古い符号を使わない", () => {
    const s = candidates[0];
    expect(getWindExposure(s)).toBeDefined();
    expect(getWindExposure({ ...s, latitude: s.latitude + 0.01 })).toBeUndefined();
  });
});
