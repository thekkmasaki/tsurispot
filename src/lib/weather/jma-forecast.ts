/**
 * 気象庁の予報を取る（サーバー専用）。
 *
 * 使う理由:
 *  - 気象庁ホームページの内容は「公共データ利用規約（第1.0版）」で、出典を書けば広告のあるサイトでも無料で使える
 *    https://www.jma.go.jp/jma/kishou/info/coment.html
 *  - 発表された予報の転載に、予報業務の許可は要らない
 *    https://www.jma.go.jp/jma/kishou/minkan/q_a_m.html
 *  - 前に使っていた Open-Meteo の無料枠は、広告のあるサイトでは使えない
 *
 * 使うもの（どれも地域＝一次細分区域ごと）:
 *  - 地域時系列予報: 3時間ごとの天気・風・気温（明日の24時まで）
 *  - 府県天気予報: あさってまでの天気・風・波の予報文と降水確率
 *  - 週間天気予報: 7日先までの天気・気温・降水確率
 *
 * JSON の形式は気象庁が保証しているものではないので、読めない部分は抜いて返す。何も読めなければ null。
 */
import type { AreaWeather, AreaWeatherDay, WeatherBlock } from "./area-weather";
import { type ForecastArea, forecastAreaInfo, forecastAreaOf } from "./forecast-area";
import { weeklyWeatherText } from "./jma-weather-codes";

const BASE = "https://www.jma.go.jp/bosai";
const FORECAST_TTL_SEC = 30 * 60;
const FAIL_TTL_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;

interface JmaSeriesArea {
  area?: { name?: string; code?: string };
  weathers?: string[];
  winds?: string[];
  waves?: string[];
  pops?: string[];
  weatherCodes?: string[];
  tempsMin?: string[];
  tempsMax?: string[];
}

export interface JmaForecastFile {
  publishingOffice?: string;
  reportDatetime?: string;
  timeSeries?: { timeDefines?: string[]; areas?: JmaSeriesArea[] }[];
}

export interface JmaTimeSeriesFile {
  reportDateTime?: string;
  areaTimeSeries?: {
    timeDefines?: { dateTime?: string }[];
    weather?: string[];
    wind?: { direction?: string; range?: string }[];
  };
  pointTimeSeries?: {
    pointNameJP?: string;
    timeDefines?: { dateTime?: string }[];
    temperature?: (number | string)[];
    maxTemperature?: (number | string)[];
    minTemperature?: (number | string)[];
  };
}

const tidy = (s: string) => s.replace(/[\s　]+/g, " ").trim();
const num = (v: number | string | undefined): number | null =>
  v === undefined || v === "" || Number.isNaN(Number(v)) ? null : Number(v);

// ---------------------------------------------------------------------------
// 予報の読み取り
// ---------------------------------------------------------------------------

const emptyDay = (date: string): AreaWeatherDay => ({
  date, weather: null, wind: null, wave: null, pop: null, tempMin: null, tempMax: null, blocks: [],
});

/** "6 9" → 6〜9。上限の無い書き方（"20"）は max を null にする */
function parseRange(range: string | undefined): { windMin: number; windMax: number | null } | null {
  const values = (range ?? "").match(/\d+/g)?.map(Number) ?? [];
  if (values.length === 0) return null;
  return { windMin: values[0], windMax: values.length > 1 ? values[1] : null };
}

export function buildAreaWeather(
  area10: string,
  info: ForecastArea,
  forecast: readonly JmaForecastFile[] | null,
  series: JmaTimeSeriesFile | null,
): AreaWeather | null {
  const days = new Map<string, AreaWeatherDay>();
  const dayOf = (iso: string) => {
    const date = iso.slice(0, 10);
    const day = days.get(date) ?? emptyDay(date);
    days.set(date, day);
    return day;
  };

  // 府県天気予報: 予報文と降水確率
  for (const s of forecast?.[0]?.timeSeries ?? []) {
    const area = s.areas?.find((a) => a.area?.code === area10);
    if (!area) continue;
    (s.timeDefines ?? []).forEach((iso, i) => {
      const day = dayOf(iso);
      if (area.weathers?.[i]) day.weather = tidy(area.weathers[i]);
      if (area.winds?.[i]) day.wind = tidy(area.winds[i]);
      if (area.waves?.[i]) day.wave = tidy(area.waves[i]);
      const pop = num(area.pops?.[i]);
      if (pop !== null) day.pop = Math.max(day.pop ?? 0, pop);
    });
  }

  // 地域時系列予報: 3時間ごと
  const temps = new Map<string, number>();
  const point = series?.pointTimeSeries;
  (point?.timeDefines ?? []).forEach(({ dateTime }, i) => {
    if (!dateTime) return;
    const t = num(point?.temperature?.[i]);
    if (t !== null) temps.set(dateTime, t);
    const date = dateTime.slice(0, 10);
    const max = num(point?.maxTemperature?.[i]);
    const min = num(point?.minTemperature?.[i]);
    if (max !== null) dayOf(date).tempMax = max;
    if (min !== null) dayOf(date).tempMin = min;
  });
  const hours = series?.areaTimeSeries;
  (hours?.timeDefines ?? []).forEach(({ dateTime }, i) => {
    const wind = hours?.wind?.[i];
    const range = parseRange(wind?.range);
    const weather = hours?.weather?.[i];
    if (!dateTime || !range || !weather) return;
    const block: WeatherBlock = {
      hour: Number(dateTime.slice(11, 13)),
      weather: tidy(weather),
      windDirection: wind?.direction ?? "",
      ...range,
      temp: temps.get(dateTime) ?? null,
    };
    dayOf(dateTime).blocks.push(block);
  });

  // 週間天気予報: 府県天気予報に無い日と、気温・降水確率
  const [weekWeather, weekTemps] = forecast?.[1]?.timeSeries ?? [];
  const candidates = info.weeks.map(([code]) => code);
  const weekIndex = weekWeather?.areas?.findIndex((a) => candidates.includes(a.area?.code ?? "")) ?? -1;
  const weekArea = weekIndex >= 0 ? weekWeather?.areas?.[weekIndex] : undefined;
  if (weekArea) {
    (weekWeather?.timeDefines ?? []).forEach((iso, i) => {
      const day = dayOf(iso);
      day.weather ??= weeklyWeatherText(weekArea.weatherCodes?.[i]);
      day.pop ??= num(weekArea.pops?.[i]);
    });
    const amedas = info.weeks.find(([code]) => code === weekArea.area?.code)?.[1];
    const temp = weekTemps?.areas?.find((a) => a.area?.code === amedas);
    (weekTemps?.timeDefines ?? []).forEach((iso, i) => {
      const day = dayOf(iso);
      day.tempMin ??= num(temp?.tempsMin?.[i]);
      day.tempMax ??= num(temp?.tempsMax?.[i]);
    });
  }

  const list = [...days.values()].filter((d) => d.weather || d.blocks.length > 0).sort((a, b) => (a.date < b.date ? -1 : 1));
  if (list.length === 0) return null;
  const reported = [forecast?.[0]?.reportDatetime, series?.reportDateTime].filter((s): s is string => Boolean(s)).sort();
  return {
    areaName: info.name,
    tempPoint: point?.pointNameJP ?? null,
    publisher: forecast?.[0]?.publishingOffice ?? "気象庁",
    reportedAt: reported[0] ?? "",
    days: list,
  };
}

// ---------------------------------------------------------------------------
// 取得
// ---------------------------------------------------------------------------

const memo = new Map<string, { until: number; data: Promise<unknown> }>();

/** 同じものは使い回す（同時に来た分もまとめる）。取れなかったときは null を短い間だけ覚える */
function fetchJson<T>(url: string, ttlSec: number): Promise<T | null> {
  const hit = memo.get(url);
  if (hit && Date.now() < hit.until) return hit.data as Promise<T | null>;
  const data = fetch(url, { next: { revalidate: ttlSec }, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) })
    .then((r) => (r.ok ? (r.json() as Promise<T>) : null))
    .catch(() => null)
    .then((json) => {
      if (json === null) memo.set(url, { until: Date.now() + FAIL_TTL_MS, data });
      return json;
    });
  memo.set(url, { until: Date.now() + ttlSec * 1000, data });
  return data;
}

/** 予報の地域（一次細分区域のコード）の予報。知らない地域や、取れなかったときは null */
export async function fetchAreaWeather(area10: string): Promise<AreaWeather | null> {
  const info = forecastAreaInfo(area10);
  if (!info) return null;
  const [forecast, series] = await Promise.all([
    fetchJson<JmaForecastFile[]>(`${BASE}/forecast/data/forecast/${info.office}.json`, FORECAST_TTL_SEC),
    fetchJson<JmaTimeSeriesFile>(`${BASE}/jmatile/data/wdist/VPFD/${area10}.json`, FORECAST_TTL_SEC),
  ]);
  return buildAreaWeather(area10, info, Array.isArray(forecast) ? forecast : null, series);
}

/** 釣り場のある地域の予報。住所から地域を決められないときや、取れなかったときは null */
export async function fetchSpotWeather(spot: Parameters<typeof forecastAreaOf>[0]): Promise<AreaWeather | null> {
  const area10 = forecastAreaOf(spot);
  return area10 ? fetchAreaWeather(area10) : null;
}
