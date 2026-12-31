/**
 * 今日の釣行指数（案③）。0-100 の合成スコア。
 * 重み: 潮35 / マヅメ25 / 風20 / 天気20
 * 天気と風は気象庁が地域ごとに発表した予報（3時間ごと・明日まで）をそのまま使う。
 *
 * 設計原則: 内訳の合計 = 総合点（1点もズレない）。計算方法は全部ユーザーに見せる。
 * 時間帯おすすめは既存 calcBestFishingTime（マヅメ+4/潮変わり目+3/…）をそのまま使う。
 */
import {
  calcBestFishingTime,
  type BestTimeResult,
  type TideInfo,
} from "./calculations";
import { windRangeLabel, type WeatherKind } from "./area-weather";
import type { DayWeatherDigest } from "./day-digest";

export interface IndexBreakdownRow {
  key: "tide" | "twilight" | "wind" | "weather";
  label: string;
  value: number;
  max: number;
  reason: string;
}

export interface FishingIndexResult {
  score: number;
  label: string;
  breakdown: IndexBreakdownRow[];
  tide: TideInfo;
  best: BestTimeResult | null;
}

export function fishingIndexLabel(score: number): string {
  if (score >= 85) return "絶好";
  if (score >= 70) return "かなり良い";
  if (score >= 55) return "まずまず";
  if (score >= 40) return "やや厳しい";
  return "見送り推奨";
}

/** マヅメ帯（時刻±1h）に雨や雪の予報があるか */
function rainAtTwilight(day: DayWeatherDigest, timeHHMM: string): boolean {
  const hour = Number(timeHHMM.slice(0, 2));
  if (Number.isNaN(hour)) return false;
  for (let h = Math.max(0, hour - 1); h <= Math.min(23, hour + 1); h++) {
    if (day.hourly[h]?.wet) return true;
  }
  return false;
}

function tidePoints(tide: TideInfo): IndexBreakdownRow {
  // fishingScore は 1-5（大潮5/中潮3-4/小潮・若潮2/長潮1）→ 35点満点に線形マップ
  const value = Math.round((tide.fishingScore / 5) * 35);
  return {
    key: "tide",
    label: `潮回り（${tide.tideLabel}・月齢${tide.moonAge.toFixed(1)}）`,
    value,
    max: 35,
    reason: tide.description,
  };
}

function twilightPoints(day: DayWeatherDigest): IndexBreakdownRow {
  const morningRain = rainAtTwilight(day, day.sunrise);
  const eveningRain = rainAtTwilight(day, day.sunset);
  const value = 25 - (morningRain ? 5 : 0) - (eveningRain ? 5 : 0);
  let reason = `朝マヅメ（日出${day.sunrise}）・夕マヅメ（日没${day.sunset}）の両方が狙えます。`;
  if (morningRain && eveningRain) {
    reason = "朝夕どちらのマヅメも雨予報。時合いの威力が落ちます。";
  } else if (morningRain) {
    reason = `朝マヅメが雨予報。夕マヅメ（日没${day.sunset}）が本命です。`;
  } else if (eveningRain) {
    reason = `夕マヅメが雨予報。朝マヅメ（日出${day.sunrise}）が本命です。`;
  }
  return { key: "twilight", label: "マヅメ", value, max: 25, reason };
}

function windPoints(day: DayWeatherDigest): IndexBreakdownRow {
  let value: number;
  let reason: string;
  if (day.windLevel === "strong") {
    value = 0;
    reason = "強い風の予報。危険なので釣行は中止してください。";
  } else if (day.windLevel === "fresh") {
    value = 0;
    reason = "やや強い風の予報。無理な釣行は避け、安全を最優先に。";
  } else if (day.windLevel === "breezy") {
    value = 5;
    reason = "風が強めの時間があります。風裏になる釣り座を選びたい日です。";
  } else if (day.windMin >= 3) {
    value = 12;
    reason = "やや風があります。仕掛けは重めが無難です。";
  } else {
    value = 20;
    reason = "弱い風の予報。ウキ・サビキとも扱いやすいコンディションです。";
  }
  return { key: "wind", label: `風（強い時間で${windRangeLabel(day)}）`, value, max: 20, reason: day.windText ? `${reason}（予報: ${day.windText}）` : reason };
}

const WEATHER_POINTS: Readonly<Record<WeatherKind, number>> = {
  sun: 19,
  "sun-cloud": 17,
  cloud: 15,
  fog: 12,
  rain: 7,
  snow: 4,
  thunder: 3,
};

function weatherPoints(day: DayWeatherDigest): IndexBreakdownRow {
  let base = WEATHER_POINTS[day.kind];
  const temp = day.tempMax;
  const notes: string[] = [temp === null ? day.weather : `${day.weather}・最高${temp}℃`];
  if (temp !== null && temp >= 35) {
    base -= 6;
    notes.push("猛暑日。熱中症警戒、日中の釣行は避けたい");
  } else if (temp !== null && temp >= 33) {
    base -= 4;
    notes.push("熱中症警戒。朝夕の涼しい時間帯に");
  } else if (temp !== null && temp <= 2) {
    base -= 3;
    notes.push("厳寒。防寒と足元の凍結に注意");
  }
  return {
    key: "weather",
    label: temp === null ? "天気" : `天気（最高${temp}℃）`,
    value: Math.max(0, base),
    max: 20,
    reason: notes.join("。") + "。",
  };
}

/**
 * 1スポット×1日の指数を計算する。
 * @param tide その日・そのスポットの潮情報（呼出側が @/lib/tide で解決して渡す。
 *             満干時刻は気象庁 潮位表データ由来。誤差の大きい近似式へのフォールバックはしない）
 * @param day その日の天気ダイジェスト
 */
export function calcFishingIndex(
  tide: TideInfo,
  day: DayWeatherDigest,
): FishingIndexResult {
  const breakdown: IndexBreakdownRow[] = [
    tidePoints(tide),
    twilightPoints(day),
    windPoints(day),
    weatherPoints(day),
  ];

  const score = breakdown.reduce((sum, row) => sum + row.value, 0);

  // やや強い風より強い予報の日は、時間帯をすすめない（釣り場ページと同じ）
  const best =
    day.windLevel === "fresh" || day.windLevel === "strong"
      ? null
      : calcBestFishingTime(day.hourly, day.sunrise, day.sunset, tide.highTides, tide.lowTides);

  return {
    score,
    label: fishingIndexLabel(score),
    breakdown,
    tide,
    best,
  };
}
