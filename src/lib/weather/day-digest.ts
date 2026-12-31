/** 気象庁の予報（地域ごと）を、釣行指数の計算に使う1日ぶんの形にまとめる */
import {
  strongestBlock,
  weatherKind,
  windLevelOf,
  type AreaWeather,
  type AreaWeatherDay,
  type WeatherKind,
  type WindLevel,
} from "./area-weather";
import type { HourCondition } from "./calculations";
import { getSunTimes } from "./sun";

export interface DayWeatherDigest {
  date: string; // YYYY-MM-DD (JST)
  /** 気象庁の予報文（例「晴れ 夜 くもり」） */
  weather: string;
  kind: WeatherKind;
  /** 発表が無いとき（夕方の発表の当日など）は null */
  tempMax: number | null;
  /** 一番強い時間帯の風速の幅（m/s）。max が null のときは min 以上 */
  windMin: number;
  windMax: number | null;
  /** 釣り場ページの風の注意と同じ段階。海の釣り場では「海上では」の風も見る */
  windLevel: WindLevel;
  /** 3時間ごとの予報より強い風が予報文にあるとき、その予報文 */
  windText: string | null;
  sunrise: string; // "HH:MM"
  sunset: string; // "HH:MM"
  /** 0〜23時。予報の無い時間は null */
  hourly: (HourCondition | null)[];
}

const isWet = (kind: WeatherKind) => kind === "rain" || kind === "snow" || kind === "thunder";

export function hourlyConditions(day: Pick<AreaWeatherDay, "blocks">): (HourCondition | null)[] {
  return Array.from({ length: 24 }, (_, hour) => {
    const block = day.blocks.find((b) => hour >= b.hour && hour < b.hour + 3);
    return block
      ? { wet: isWet(weatherKind(block.weather)), windMin: block.windMin, windMax: block.windMax }
      : null;
  });
}

/** 風と天気の3時間ごとの予報がある日（今日と明日）だけを返す */
export function toDayDigests(weather: AreaWeather, lat: number, lng: number, today: string, isSea: boolean): DayWeatherDigest[] {
  return weather.days.flatMap((day) => {
    const top = strongestBlock(day.blocks);
    const wind = windLevelOf(day, isSea);
    if (!top || !wind || day.date < today) return [];
    // 予報文だけ読めなかったときは、3時間ごとの予報の最初の天気を使う
    const text = day.weather ?? day.blocks[0].weather;
    return [
      {
        date: day.date,
        weather: text,
        kind: weatherKind(text),
        tempMax: day.tempMax,
        windMin: top.windMin,
        windMax: top.windMax,
        windLevel: wind.level,
        windText: wind.from === "text" ? day.wind : null,
        ...getSunTimes(day.date, lat, lng),
        hourly: hourlyConditions(day),
      },
    ];
  });
}
