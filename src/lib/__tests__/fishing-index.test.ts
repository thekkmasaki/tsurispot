import { describe, it, expect } from "vitest";
import { calcFishingIndex, fishingIndexLabel } from "@/lib/weather/fishing-index";
import type { DayWeatherDigest } from "@/lib/weather/day-digest";
import type { HourCondition, TideInfo } from "@/lib/weather/calculations";

function hourly(wet = false, windMin = 0, windMax: number | null = 2): HourCondition[] {
  return Array.from({ length: 24 }, () => ({ wet, windMin, windMax }));
}

function day(overrides: Partial<DayWeatherDigest> = {}): DayWeatherDigest {
  return {
    date: "2026-08-16",
    weather: "晴れ",
    kind: "sun",
    tempMax: 30,
    windMin: 0,
    windMax: 2,
    windLevel: "calm",
    windText: null,
    sunrise: "05:00",
    sunset: "18:30",
    hourly: hourly(),
    ...overrides,
  };
}

// 潮情報は呼出側（APIルート）が @/lib/tide で解決して渡す契約。
// テストでは実データ相当のフィクスチャを使う（2026-08-16 東京: 中潮・月齢3.4）。
function tide(overrides: Partial<TideInfo> = {}): TideInfo {
  return {
    moonAge: 3.4,
    tideType: "中潮",
    tideLabel: "中潮",
    fishingScore: 4,
    highTides: ["04:31", "17:56"],
    lowTides: ["11:12", "23:22"],
    description: "適度な潮の流れがあり、安定した釣果が期待できる。",
    ...overrides,
  };
}

const levelOf = (windMin: number) =>
  windMin < 6 ? "calm" : windMin < 10 ? "breezy" : windMin < 15 ? "fresh" : "strong";

describe("calcFishingIndex", () => {
  it("内訳の合計が必ず総合点に一致する（③の信頼性の要）", () => {
    for (const d of [
      day(),
      day({ tempMax: null }),
      day({ weather: "雨", kind: "rain", windMin: 6, windMax: 9, windLevel: "breezy", tempMax: 35 }),
      day({ weather: "雨 で 雷を伴う", kind: "thunder", windMin: 20, windMax: null, windLevel: "strong" }),
    ]) {
      const r = calcFishingIndex(tide(), d);
      const sum = r.breakdown.reduce((a, b) => a + b.value, 0);
      expect(sum).toBe(r.score);
    }
  });

  it("スコアは0-100の範囲", () => {
    const good = calcFishingIndex(tide(), day());
    const bad = calcFishingIndex(
      tide(),
      day({ kind: "thunder", windMin: 15, windMax: 19, windLevel: "strong", tempMax: 36 }),
    );
    expect(good.score).toBeGreaterThan(bad.score);
    expect(good.score).toBeLessThanOrEqual(100);
    expect(bad.score).toBeGreaterThanOrEqual(0);
  });

  it("配点は4項目で、満点は100", () => {
    const r = calcFishingIndex(tide(), day());
    expect(r.breakdown.map((b) => b.key)).toEqual(["tide", "twilight", "wind", "weather"]);
    expect(r.breakdown.reduce((a, b) => a + b.max, 0)).toBe(100);
  });

  it("潮回りのスコアが潮の配点に反映される（大潮35点・長潮7点）", () => {
    const spring = calcFishingIndex(
      tide({ tideType: "大潮", tideLabel: "大潮", fishingScore: 5 }),
      day(),
    );
    const neap = calcFishingIndex(
      tide({ tideType: "長潮", tideLabel: "長潮", fishingScore: 1 }),
      day(),
    );
    expect(spring.breakdown.find((b) => b.key === "tide")!.value).toBe(35);
    expect(neap.breakdown.find((b) => b.key === "tide")!.value).toBe(7);
  });

  it("満干時刻が空（淡水・データ未整備）でも計算が成立する", () => {
    const r = calcFishingIndex(tide({ highTides: [], lowTides: [] }), day());
    const sum = r.breakdown.reduce((a, b) => a + b.value, 0);
    expect(sum).toBe(r.score);
    expect(r.best).not.toBeNull(); // マヅメ・風だけでもベスト時間帯は出る
  });

  it("マヅメ帯の雨で減点される", () => {
    const rainMorning = hourly();
    for (let h = 4; h <= 6; h++) rainMorning[h].wet = true;
    const r = calcFishingIndex(tide(), day({ hourly: rainMorning }));
    const tw = r.breakdown.find((b) => b.key === "twilight")!;
    expect(tw.value).toBe(20);
    expect(tw.reason).toContain("朝マヅメが雨予報");
  });

  it("風は予報の幅で段階的に減点し、幅のまま見せる", () => {
    const wind = (windMin: number, windMax: number | null) =>
      calcFishingIndex(tide(), day({ windMin, windMax, windLevel: levelOf(windMin) })).breakdown.find((b) => b.key === "wind")!;
    expect([wind(0, 2), wind(3, 5), wind(6, 9), wind(10, 14), wind(20, null)].map((w) => w.value)).toEqual([20, 12, 5, 0, 0]);
    expect(wind(6, 9).label).toContain("6〜9m/s");
    expect(wind(20, null).label).toContain("20m/s以上");
    expect(wind(15, 19).reason).toContain("中止");
    expect(calcFishingIndex(tide(), day({ windMin: 10, windMax: 14, windLevel: "fresh" })).best).toBeNull();
  });

  it("海上の風が強い日は、陸の風が弱くても通知の基準（80点）に届かない", () => {
    const text = "北の風 海上 では 北の風 非常に強く";
    const best = tide({ tideType: "大潮", tideLabel: "大潮", fishingScore: 5 });
    const r = calcFishingIndex(best, day({ windMin: 0, windMax: 2, windLevel: "strong", windText: text }));
    expect(r.score).toBeLessThanOrEqual(79);
    expect(r.best).toBeNull();
    expect(r.breakdown.find((b) => b.key === "wind")!.reason).toContain(text);
  });

  it("予報の無い時間はベスト時間帯に選ばない", () => {
    const fromNoon = hourly().map((h, i) => (i < 12 ? null : h));
    const r = calcFishingIndex(tide(), day({ hourly: fromNoon }));
    expect(r.best!.startHour).toBeGreaterThanOrEqual(12);
    expect(calcFishingIndex(tide(), day({ hourly: hourly().map(() => null) })).best).toBeNull();
    expect(calcFishingIndex(tide(), day({ hourly: [] })).best).toBeNull();
  });
});

describe("fishingIndexLabel", () => {
  it("境界値", () => {
    expect(fishingIndexLabel(85)).toBe("絶好");
    expect(fishingIndexLabel(84)).toBe("かなり良い");
    expect(fishingIndexLabel(70)).toBe("かなり良い");
    expect(fishingIndexLabel(69)).toBe("まずまず");
    expect(fishingIndexLabel(55)).toBe("まずまず");
    expect(fishingIndexLabel(54)).toBe("やや厳しい");
    expect(fishingIndexLabel(40)).toBe("やや厳しい");
    expect(fishingIndexLabel(39)).toBe("見送り推奨");
  });
});
