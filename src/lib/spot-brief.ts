/**
 * 釣り場の「行く前に見る3つ」（最近の釣果・風・禁止）を1件にまとめた形。
 * LINE の「いつもの釣り場」が使う。このファイルは釣り場のデータを import しない（LINE の受け口を重くしないため）。
 */
import type { SpotCatchSummary } from "@/lib/spot-catch-summary";
import type { SpotRestrictionSummary } from "@/lib/spot-restrictions";
import { strongestBlock, windRangeLabel, type AreaWeather } from "@/lib/weather/area-weather";

/** 1回に返す数。LINE で登録できる数と同じ */
export const MAX_BRIEF_SPOTS = 5;

export interface SpotBriefDay {
  /** YYYY-MM-DD */
  date: string;
  weather: string;
  /** 一番強い時間帯の風（例: 「15〜18時 北西 6〜9m/s」） */
  wind: string;
}

export interface SpotBrief {
  slug: string;
  name: string;
  prefecture: string;
  /** 28日以内の釣果。無ければ null */
  catches: { latestDate: string; count: number; fishNames: string[] } | null;
  /** 禁止・制限の登録。無ければ null（禁止が無いという意味ではない） */
  restriction: { label: string; full: boolean; open?: boolean; confirmedAt?: string } | null;
  /** 気象庁の地域ごとの予報（今日と明日）。読めなければ null */
  forecast: { areaName: string; days: SpotBriefDay[] } | null;
}

export function toSpotBrief(
  spot: { slug: string; name: string; region: { prefecture: string } },
  catches: SpotCatchSummary | null,
  restriction: (SpotRestrictionSummary & { open?: boolean }) | null,
  weather: AreaWeather | null,
  today: string,
): SpotBrief {
  // 予報は地域に発表されたものを、値も言葉も変えずに載せる（釣り場ごとの予報は作らない）
  const days = (weather?.days ?? []).flatMap((d): SpotBriefDay[] => {
    const top = strongestBlock(d.blocks);
    if (!top || d.date < today) return [];
    return [
      {
        date: d.date,
        weather: d.weather ?? d.blocks[0].weather,
        wind: `${top.hour}〜${top.hour + 3}時 ${top.windDirection} ${windRangeLabel(top)}`,
      },
    ];
  });
  return {
    slug: spot.slug,
    name: spot.name,
    prefecture: spot.region.prefecture,
    catches: catches && { latestDate: catches.latestDate, count: catches.count, fishNames: catches.fishNames },
    restriction: restriction && {
      label: restriction.label,
      full: restriction.level === "ban-full",
      ...(restriction.open && { open: true }),
      ...(restriction.confirmedAt && { confirmedAt: restriction.confirmedAt }),
    },
    forecast: weather && days.length ? { areaName: weather.areaName, days: days.slice(0, 2) } : null,
  };
}
