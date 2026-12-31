import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import {
  strongestBlock,
  weatherKind,
  windDirectionDeg,
  windLevelOf,
  windRangeLabel,
  type AreaWeatherDay,
} from "@/lib/weather/area-weather";
import { hourlyConditions, toDayDigests } from "@/lib/weather/day-digest";
import { forecastAreaInfo, forecastAreaOf } from "@/lib/weather/forecast-area";
import { buildAreaWeather, type JmaForecastFile, type JmaTimeSeriesFile } from "@/lib/weather/jma-forecast";
import { weeklyWeatherText } from "@/lib/weather/jma-weather-codes";
import { getSunTimes } from "@/lib/weather/sun";

const at = (address: string, prefecture: string) => forecastAreaOf({ address, region: { prefecture } });

describe("釣り場の住所から予報の地域を引く", () => {
  it("市区町村で引く（郵便番号・郡・県名の有無はどれでもよい）", () => {
    expect(at("神奈川県三浦市三崎町", "神奈川県")).toBe("140010");
    expect(at("〒238-0243 三浦市三崎町", "神奈川県")).toBe("140010");
    expect(at("余市郡余市町港町", "北海道")).toBe("016030");
    expect(forecastAreaInfo("140010")).toMatchObject({ name: "神奈川県東部", office: "140000" });
  });

  it("市の中で地域が分かれる所は、町の名前で分ける", () => {
    expect(at("仙台市宮城野区港", "宮城県")).toBe("040010");
    expect(at("仙台市太白区秋保町湯元", "宮城県")).toBe("040020");
    expect(at("佐世保市相浦町", "長崎県")).toBe("420020");
    expect(at("佐世保市宇久町平", "長崎県")).toBe("420040");
  });

  it("住所の県が登録の県と違うときは住所に合わせ、決められない住所は null", () => {
    expect(at("埼玉県行田市大字須加", "群馬県")).toBe("110020");
    expect(at("大阪湾・武庫川河口沖", "大阪府")).toBeNull();
    expect(at("三浦市", "神奈川")).toBeNull();
    expect(forecastAreaInfo("constructor")).toBeNull();
  });

  it("ほぼすべての釣り場で地域が決まる", () => {
    const missing = fishingSpots.filter((s) => !forecastAreaOf(s));
    expect(missing.length / fishingSpots.length < 0.005).toBe(true);
  });
});

const D1 = "2026-12-31";
const D2 = "2027-01-01";
const times = [`${D1}T12:00:00+09:00`, `${D1}T21:00:00+09:00`, `${D2}T00:00:00+09:00`].map((dateTime) => ({ dateTime }));
const series: JmaTimeSeriesFile = {
  reportDateTime: `${D1}T11:00:00+09:00`,
  areaTimeSeries: {
    timeDefines: times,
    weather: ["晴れ", "雨または雪", "くもり"],
    wind: [{ direction: "西", range: "6 9" }, { direction: "北西", range: "20 INF" }, { direction: "北", range: "0 2" }],
  },
  pointTimeSeries: { pointNameJP: "横浜", timeDefines: times, temperature: [9, 3, 2], maxTemperature: [10, "", 8], minTemperature: ["", "", 1] },
};
const forecast: JmaForecastFile[] = [
  {
    publishingOffice: "横浜地方気象台",
    reportDatetime: `${D1}T11:00:00+09:00`,
    timeSeries: [
      {
        timeDefines: [`${D1}T11:00:00+09:00`, `${D2}T00:00:00+09:00`],
        areas: [
          { area: { code: "140020" }, weathers: ["雪", "雪"] },
          { area: { code: "140010" }, weathers: ["晴れ　夜　くもり", "くもり"], winds: ["西の風　やや強く", "北の風"], waves: ["１メートル", "０．５メートル"] },
        ],
      },
      { timeDefines: [`${D1}T12:00:00+09:00`, `${D1}T18:00:00+09:00`], areas: [{ area: { code: "140010" }, pops: ["10", "40"] }] },
    ],
  },
  {
    timeSeries: [
      {
        timeDefines: [`${D2}T00:00:00+09:00`, "2027-01-02T00:00:00+09:00", "2027-01-03T00:00:00+09:00"],
        areas: [{ area: { code: "140000" }, weatherCodes: ["100", "201", "999"], pops: ["", "20", "30"] }],
      },
      {
        timeDefines: [`${D2}T00:00:00+09:00`, "2027-01-02T00:00:00+09:00", "2027-01-03T00:00:00+09:00"],
        areas: [{ area: { code: "46106" }, tempsMin: ["", "3", "4"], tempsMax: ["", "11", "12"] }],
      },
    ],
  },
];
const info = forecastAreaInfo("140010")!;

describe("気象庁の予報を日ごとにまとめる", () => {
  const w = buildAreaWeather("140010", info, forecast, series)!;

  it("予報文・波・降水確率・気温・3時間ごとの値を、変えずに載せる", () => {
    expect(w.areaName).toBe("神奈川県東部");
    expect(w.publisher).toBe("横浜地方気象台");
    const today = w.days[0];
    expect({ ...today, blocks: today.blocks.length }).toEqual({
      date: D1, weather: "晴れ 夜 くもり", wind: "西の風 やや強く", wave: "１メートル", pop: 40, tempMin: null, tempMax: 10, blocks: 2,
    });
    expect(today.blocks[1]).toEqual({ hour: 21, weather: "雨または雪", windDirection: "北西", windMin: 20, windMax: null, temp: 3 });
  });

  it("あさってからは週間予報。知らない天気番号の日は載せない", () => {
    expect(w.days.map((d) => d.date)).toEqual([D1, D2, "2027-01-02"]);
    expect(w.days[1].weather).toBe("くもり");
    expect(w.days[2]).toMatchObject({ weather: "くもり時々晴れ", pop: 20, tempMin: 3, tempMax: 11, blocks: [] });
  });

  it("片方のファイルしか読めなくても出し、何も読めなければ null", () => {
    expect(buildAreaWeather("140010", info, null, series)!.days[0].blocks).toHaveLength(2);
    expect(buildAreaWeather("140010", info, forecast, null)!.days[0].weather).toBe("晴れ 夜 くもり");
    expect(buildAreaWeather("140010", info, null, null)).toBeNull();
    expect(buildAreaWeather("140010", info, [{}], {})).toBeNull();
  });

  it("釣行指数には、3時間ごとの予報がある日だけを渡す", () => {
    const days = toDayDigests(w, 35.14, 139.62, D1, true);
    expect(days.map((d) => d.date)).toEqual([D1, D2]);
    expect(days[0]).toMatchObject({ windMin: 20, windMax: null, windLevel: "strong", windText: null, tempMax: 10, kind: "sun-cloud" });
    expect(toDayDigests(w, 35.14, 139.62, D2, true)).toHaveLength(1);
    const hours = hourlyConditions(w.days[0]);
    expect(hours[11]).toBeNull();
    expect(hours[12]).toEqual({ wet: false, windMin: 6, windMax: 9 });
    expect(hours[23]).toEqual({ wet: true, windMin: 20, windMax: null });
  });
});

describe("予報の言葉と風", () => {
  it("大まかな天気。「所により」から後ろは見ない", () => {
    const cases: [string, string][] = [
      ["晴れ", "sun"], ["晴れ 時々 くもり", "sun-cloud"], ["くもり 後 晴れ", "sun-cloud"], ["くもり", "cloud"],
      ["くもり 一時 雨 所により 雷 を伴う", "rain"], ["雨または雪", "rain"], ["雪", "snow"], ["くもり 時々 雪", "snow"],
      ["雨 で 雷を伴う", "thunder"], ["霧", "fog"],
    ];
    for (const [text, kind] of cases) expect(weatherKind(text)).toBe(kind);
    expect(weeklyWeatherText("101")).toBe("晴れ時々くもり");
    expect(weeklyWeatherText("999")).toBeNull();
    expect(weeklyWeatherText(undefined)).toBeNull();
  });

  it("風の強さは、3時間ごとの予報と予報文の強いほう。海上の風は海の釣り場だけで見る", () => {
    const day = (wind: string | null, windMin?: number): Pick<AreaWeatherDay, "wind" | "blocks"> => ({
      wind,
      blocks: windMin === undefined ? [] : [{ hour: 12, weather: "晴れ", windDirection: "西", windMin, windMax: null, temp: null }],
    });
    expect(windLevelOf(day("西の風", 3), true)!.level).toBe("calm");
    expect(windLevelOf(day("西の風", 6), true)!.level).toBe("breezy");
    expect(windLevelOf(day("西の風 やや強く", 6), true)).toEqual({ level: "fresh", from: "text" });
    expect(windLevelOf(day("西の風 強く", 15), true)).toEqual({ level: "strong", from: "block" });
    const sea = day("西の風 やや強く 海上 では 西の風 非常に強く", 6);
    expect(windLevelOf(sea, true)!.level).toBe("strong");
    expect(windLevelOf(sea, false)!.level).toBe("fresh");
    expect(windLevelOf(day(null), true)).toBeNull();
    expect(strongestBlock([])).toBeNull();
    expect(windRangeLabel({ windMin: 20, windMax: null })).toBe("20m/s以上");
    expect(windDirectionDeg("北西")).toBe(315);
    expect(windDirectionDeg("風弱く")).toBeNull();
  });

  it("日の出・日の入り（国立天文台の東京の値と1分以内）", () => {
    const near = (a: string, b: string) => {
      const m = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
      expect(Math.abs(m(a) - m(b)) <= 1).toBe(true);
    };
    const t = getSunTimes("2027-01-01", 35.6581, 139.7414);
    near(t.sunrise, "06:51");
    near(t.sunset, "16:38");
  });
});
