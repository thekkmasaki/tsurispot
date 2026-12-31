// 潮汐・天気予報・釣行指数
import { getTideStationForSpot, getTideDisplayMode } from "@/lib/tide/nearest-station";
import { getTideDay } from "@/lib/tide/tide-data";
import { getMoonAgeJST, getTideTypeFromMoonAge } from "@/lib/tide/moon";
import { getTideInfoForDate } from "@/lib/tide/tide-info";
import { windRangeLabel } from "@/lib/weather/area-weather";
import { toDayDigests } from "@/lib/weather/day-digest";
import { calcFishingIndex } from "@/lib/weather/fishing-index";
import { fetchSpotWeather } from "@/lib/weather/jma-forecast";
import { isSpotClosedOn } from "@/lib/spot-closed-days";
import {
  type ToolDef,
  ToolError,
  ToolInputError,
  str,
  ymd,
  todayJST,
  addDaysYmd,
  requireSpot,
  round1,
  siteUrl,
} from "./shared";

// ---------------------------------------------------------------------------
// get_tide
// ---------------------------------------------------------------------------

export function getTide(args: Record<string, unknown>) {
  const spot = requireSpot(args);
  const date = str(args.date, 10) ?? todayJST();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    throw new ToolInputError("date は YYYY-MM-DD 形式で指定してください");
  }

  const phase = getTideTypeFromMoonAge(getMoonAgeJST(date));
  const mode = getTideDisplayMode(spot);
  const base = {
    spot: spot.name,
    date,
    tideType: phase.tideLabel,
    moonAge: Math.round(phase.moonAge * 10) / 10,
    url: siteUrl(`/spots/${spot.slug}`),
  };
  if (mode === "none") {
    return { ...base, note: "淡水（湖・池・内陸）のスポットのため潮汐の影響はありません" };
  }
  const station = getTideStationForSpot(spot);
  const day = station && mode === "full" ? getTideDay(station.code, date) : null;
  if (!station || !day) {
    return {
      ...base,
      note:
        mode === "phase-only"
          ? "河川のスポットのため潮回りのみ表示しています"
          : "この日付の満干潮データはまだありません（潮回りのみ）",
    };
  }
  return {
    ...base,
    station: `${station.name}（約${station.distanceKm}km）`,
    highTides: day.hi.map(([t, cm]) => ({ time: t, levelCm: cm })),
    lowTides: day.lo.map(([t, cm]) => ({ time: t, levelCm: cm })),
    source: "気象庁 潮位表（天文潮推算値）",
  };
}

// ---------------------------------------------------------------------------
// get_fishing_forecast
// ---------------------------------------------------------------------------

const FORECAST_DAYS = 2; // 風と天気の3時間ごとの予報は、明日まで発表される

/**
 * スポット×日付の、地域の天気・風・波の予報（気象庁）と釣行指数。
 * 組み立ては /api/fishing-index（お気に入りの「今日の釣行指数」）と同一:
 *   満干は「フル表示スポット」だけ最寄り観測地点の気象庁データ、それ以外は潮回りのみ。
 */
export async function getFishingForecast(args: Record<string, unknown>) {
  const spot = requireSpot(args);
  const today = todayJST();
  const date = ymd(args.date) ?? today;
  const last = addDaysYmd(today, FORECAST_DAYS - 1);
  if (date < today || date > last) {
    throw new ToolInputError(
      `date は今日（${today}）か明日（${last}）で指定してください。それより先の潮回りは get_tide で確認できます`,
    );
  }

  const forecast = await fetchSpotWeather(spot);
  const digests = forecast ? toDayDigests(forecast, spot.latitude, spot.longitude, today, getTideDisplayMode(spot) === "full") : [];
  if (!forecast || digests.length === 0) {
    throw new ToolError(
      "天気予報サービスに一時的に接続できませんでした。少し時間をおいて再試行するか、潮回り・満干潮は get_tide で確認してください。",
    );
  }
  const day = digests.find((d) => d.date === date);
  const text = forecast.days.find((d) => d.date === date);
  if (!day || !text) {
    throw new ToolError(`${date} の予報がありません（夜は今日の予報が終わっていることがあります）。別の日付で指定してください`);
  }

  const tideCode = getTideDisplayMode(spot) === "full" ? (getTideStationForSpot(spot)?.code ?? null) : null;
  const index = calcFishingIndex(getTideInfoForDate(tideCode, day.date), day);
  // 休園日（定休・季節休業）は指数とおすすめ時間を出さない（サイトの「今日の釣行指数」と同じ扱い）
  const closed = isSpotClosedOn(spot, date);
  const closedNote = spot.managementInfo?.closedDays;
  const outlook = digests.map((d) =>
    isSpotClosedOn(spot, d.date)
      ? { date: d.date, score: null, closed: true as const }
      : { date: d.date, score: calcFishingIndex(getTideInfoForDate(tideCode, d.date), d).score },
  );

  return {
    spot: spot.name,
    date,
    ...(closed
      ? { closed: { reason: `${date} はこの施設の休園日です`, closedDays: closedNote } }
      : {}),
    weather: {
      area: forecast.areaName,
      summary: day.weather,
      wind: text.wind ?? undefined,
      wave: text.wave ?? undefined,
      strongestWind: windRangeLabel(day),
      precipitationChancePercent: text.pop ?? undefined,
      tempMaxC: day.tempMax ?? undefined,
      sunrise: day.sunrise,
      sunset: day.sunset,
    },
    tide: {
      tideType: index.tide.tideLabel,
      moonAge: round1(index.tide.moonAge),
      highTides: index.tide.highTides,
      lowTides: index.tide.lowTides,
      note: tideCode ? undefined : "このスポットは満干時刻を表示しない種類（湖・池・河川など）のため潮回りのみ",
    },
    fishingIndex: closed
      ? undefined
      : {
          score: index.score,
          label: index.label,
          breakdown: index.breakdown.map((b) => ({ item: b.label, points: `${b.value}/${b.max}`, reason: b.reason })),
          bestTime: index.best
            ? { from: `${index.best.startHour}:00`, to: `${index.best.endHour}:00`, reason: index.best.detail }
            : undefined,
        },
    outlook,
    source: `天気・風・波: 気象庁ホームページ（${forecast.publisher}発表、${forecast.areaName}の予報）／潮: 気象庁 潮位表（推算値）／釣行指数: ツリスポ独自（潮35・マヅメ25・風20・天気20点）`,
    url: siteUrl(`/spots/${spot.slug}`),
    notice: "予報は変わります。強風・高波・雷の予報がある日は釣行を中止してください。",
  };
}

// ---------------------------------------------------------------------------
// 定義
// ---------------------------------------------------------------------------

export const TIDE_TOOLS: ToolDef[] = [
  {
    name: "get_tide",
    title: "潮汐（満潮・干潮）",
    description:
      "釣り場の指定日の潮回り（大潮・小潮など）と満潮・干潮の時刻・潮位を返します（気象庁の推算値、最寄り観測地点）。" +
      "例: {\"slug\":\"daikoku-fishing-facility\",\"date\":\"2026-12-01\"}",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "search_spots が返した slug" },
        date: { type: "string", description: "日付 YYYY-MM-DD（省略時は今日・日本時間）" },
      },
      required: ["slug"],
    },
    run: getTide,
  },
  {
    name: "get_fishing_forecast",
    title: "釣り予報（天気・風・釣行指数）",
    description:
      "釣り場のある地域の今日と明日の天気・風・波の予報（気象庁）、潮回りと、0〜100点の釣行指数（内訳つき）・おすすめ時間帯を返します。" +
      "「明日◯◯に行って釣れそう？」に使ってください（outlook に今日と明日の指数）。" +
      "例: {\"slug\":\"daikoku-fishing-facility\",\"date\":\"2026-11-21\"}",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "search_spots が返した slug" },
        date: { type: "string", description: "日付 YYYY-MM-DD（今日か明日。省略時は今日・日本時間）" },
      },
      required: ["slug"],
    },
    run: getFishingForecast,
    // 気象庁の予報（外部）を読みに行くため
    annotations: { openWorldHint: true },
  },
];
