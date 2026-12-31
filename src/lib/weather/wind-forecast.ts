/**
 * 風の予報の提供元。替えるときはここだけを差し替える。
 * 必要なのは、県ごとの予報（地域コードつきの風と波の予報文）と、住所から地域コードを引く関数。
 */
import { fetchJmaForecast } from "./jma-forecast";

export const fetchWindForecast = fetchJmaForecast;

export const WIND_FORECAST_CREDIT = {
  label: "気象庁ホームページ",
  url: "https://www.jma.go.jp/bosai/forecast/",
} as const;
