import { describe, expect, it } from "vitest";
import exposureData from "@/lib/data/spot-wind-exposure.json";
import {
  forecastAreaOf,
  officesOf,
  parseForecastFile,
  type JmaAreas,
  type JmaForecastFile,
} from "@/lib/weather/jma-forecast";
import {
  areaDaysOn,
  forecastDates,
  isFromLand,
  isSheltered,
  maxWaveMeters,
  parseWindText,
  shelteredDirections,
  spotsForDirection,
  spotsForForecast,
  type PrefectureForecast,
  type WindShelterSpot,
} from "@/lib/wind-shelter";
import { getWindExposure, getWindShelterCounts, getWindShelterSpots } from "@/lib/wind-shelter-spots";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

const spot = (over: Partial<WindShelterSpot>): WindShelterSpot => ({
  slug: "a",
  name: "A",
  spotType: "port",
  areaName: "",
  rating: 3,
  lat: 35,
  lng: 139,
  forecastArea: "140010",
  exposure: "ssooooooooooosss",
  limits: [],
  hasParking: false,
  hasToilet: false,
  ...over,
});

const forecast = (wind: string, wave: string | null): PrefectureForecast => ({
  publisher: "横浜地方気象台",
  reportedAt: "2026-12-31T11:00:00+09:00",
  areas: [{ code: "140010", name: "東部", days: [{ date: "2026-12-31", wind, wave }] }],
});

describe("気象庁の予報文を読む", () => {
  it("風向きをすべて拾い、一番強い表現を取る", () => {
    expect(parseWindText("北の風 後 西の風 やや強く 海上 では 西の風 非常に強く")).toEqual({
      directions: ["北", "西"],
      strength: "strong",
    });
    expect(parseWindText("北西の風　やや強く")).toEqual({ directions: ["北西"], strength: "fresh" });
    expect(parseWindText("南東の風 後 北東の風")).toEqual({ directions: ["南東", "北東"], strength: "normal" });
    expect(parseWindText("西の風　強く").strength).toBe("strong");
  });

  it("波は全角の数字も読み、一番高い値を取る", () => {
    expect(maxWaveMeters("１メートル　後　２．５メートル　うねり　を伴う")).toBe(2.5);
    expect(maxWaveMeters("0.5メートル")).toBe(0.5);
    expect(maxWaveMeters("")).toBeNull();
  });

  it("予報ファイルから地域ごとの風と波を取り出し、読めない形なら空にする", () => {
    const file: JmaForecastFile[] = [
      {
        timeSeries: [
          {
            timeDefines: ["2026-12-31T11:00:00+09:00", "2027-01-01T00:00:00+09:00"],
            areas: [
              { area: { name: "東部", code: "140010" }, winds: ["北の風", "西の風　強く"], waves: ["１メートル", "３メートル"] },
              { area: { name: "山の中", code: "140099" }, winds: ["北の風"] },
            ],
          },
        ],
      },
    ];
    expect(parseForecastFile(file)).toEqual([
      {
        code: "140010",
        name: "東部",
        days: [
          { date: "2026-12-31", wind: "北の風", wave: "１メートル" },
          { date: "2027-01-01", wind: "西の風 強く", wave: "３メートル" },
        ],
      },
      { code: "140099", name: "山の中", days: [{ date: "2026-12-31", wind: "北の風", wave: null }] },
    ]);
    expect(parseForecastFile([{}])).toEqual([]);
    expect(parseForecastFile([])).toEqual([]);
  });

  it("住所から予報の地域を引く。同じ市が複数の地域に分かれるときは決めない", () => {
    const areas: JmaAreas = {
      offices: { "140000": { name: "神奈川県" }, "014030": { name: "十勝地方" }, "014100": { name: "釧路・根室地方" } },
      class10s: {},
      class15s: { a: { name: "", parent: "140010" }, b: { name: "", parent: "140020" } },
      class20s: {
        "1420100": { name: "横須賀市", parent: "a" },
        "1438200": { name: "箱根町", parent: "b" },
        "1499901": { name: "分割市東部", parent: "a" },
        "1499902": { name: "分割市西部", parent: "b" },
      },
    };
    expect(forecastAreaOf(areas, "神奈川県", "神奈川県横須賀市平成町3丁目")).toBe("140010");
    expect(forecastAreaOf(areas, "神奈川県", "〒250-0500 神奈川県足柄下郡箱根町元箱根")).toBe("140020");
    expect(forecastAreaOf(areas, "神奈川県", "神奈川県分割市1-1")).toBeNull();
    expect(forecastAreaOf(areas, "神奈川県", "神奈川県どこか")).toBeNull();
    expect(officesOf(areas, "神奈川県")).toEqual(["140000"]);
    expect(officesOf(areas, "北海道")).toEqual(["014100"]);
  });
});

describe("風をさえぎる地形の判定", () => {
  it("両どなりの方位に海から受ける向きがあれば数えない", () => {
    expect(isSheltered("ssooooooooooosss", ["北"])).toBe(true);
    expect(isSheltered("ssooooooooooosss", ["北", "北西"])).toBe(true);
    expect(isSheltered("ssooooooooooosss", ["北東"])).toBe(false);
    expect(isSheltered("soooooooooooooos", ["北"])).toBe(false);
    expect(isSheltered("ssooooooooooosss", [])).toBe(false);
    expect(isSheltered("", ["北"])).toBe(false);
    expect(shelteredDirections("ssooooooooooosss")).toEqual(["北", "北西"]);
  });

  it("陸の側からの風は、さえぎる地形とは別に数える", () => {
    expect(isFromLand("llooooooooooooll", ["北"])).toBe(true);
    expect(isFromLand("ssooooooooooosss", ["北"])).toBe(false);
    expect(isFromLand("loooooooooooooll", ["北"])).toBe(false);
  });

  it("強い風やしけの予報の地域は、さえぎる地形でも候補に出さない", () => {
    const names = (wind: string, wave: string | null) => {
      const r = spotsForForecast([spot({}), spot({ slug: "b", exposure: "llooooooooooooll" })], areaDaysOn(forecast(wind, wave), "2026-12-31"));
      return [r.sheltered.map((s) => s.slug), r.fromLand.map((s) => s.slug)];
    };
    expect(names("北の風 やや強く", "１メートル")).toEqual([["a"], ["b"]]);
    expect(names("北の風 強く", "１メートル")).toEqual([[], []]);
    expect(names("北の風", "４メートル")).toEqual([[], []]);
    expect(names("北の風 後 南の風", "１メートル")).toEqual([[], []]);
    expect(names("風向は変わりやすい", null)).toEqual([[], []]);
  });

  it("予報の地域が分からない釣り場は、県内のすべての地域の風で判定する", () => {
    const f = forecast("北の風", null);
    f.areas.push({ code: "140020", name: "西部", days: [{ date: "2026-12-31", wind: "南の風", wave: null }] });
    const days = areaDaysOn(f, "2026-12-31");
    expect(spotsForForecast([spot({})], days).sheltered).toHaveLength(1);
    expect(spotsForForecast([spot({ forecastArea: null })], days).sheltered).toHaveLength(0);
  });

  it("過ぎた日の予報は出さない。評価の高い順に並べる", () => {
    expect(forecastDates(forecast("北の風", null), "2027-01-01")).toEqual([]);
    const list = spotsForDirection([spot({}), spot({ slug: "b", rating: 4 })], "北").sheltered;
    expect(list.map((s) => s.slug)).toEqual(["b", "a"]);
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
    expect(candidates.length).toBeGreaterThan(1000);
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
