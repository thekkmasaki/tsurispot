"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Cloud, Droplets, Moon, ThermometerSun, Waves } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { todayJST } from "@/lib/activity";
import { cn } from "@/lib/utils";
import { calcBestFishingTime } from "@/lib/weather/calculations";
import { next14Days, nowHourJST, weekdayOf } from "@/lib/weather/jst-days";
import { windLevelOf, type AreaWeather } from "@/lib/weather/area-weather";
import { hourlyConditions } from "@/lib/weather/day-digest";
import { getSunTimes } from "@/lib/weather/sun";
import { getMoonAgeJST, getTideTypeFromMoonAge } from "@/lib/tide/moon";
import { getStationSlug } from "@/lib/tide/station-slugs";
import type { ResolvedTideStation, TideDisplayMode } from "@/lib/tide/nearest-station";
import type { TideDay } from "@/lib/tide/tide-data";
import { AreaWeatherPanel } from "./area-weather-panel";
import { TideScoreBar } from "./tide-score-bar";
import { WindNotice } from "./wind-notice";
import { isClosedOn } from "@/lib/spot-closed-days";

interface SpotWeatherTideProps {
  lat: number;
  lng: number;
  /** 気象庁の予報の地域のコード（住所から決められない釣り場は null） */
  forecastArea: string | null;
  hideBestTimes?: boolean; // 管理釣り場では潮汐・タマヅメ無関係なので「おすすめ時間帯」を隠す
  /** 潮汐表示モード（none=淡水で非表示 / phase-only=河川で潮回りのみ / full=満干時刻あり） */
  tideMode: TideDisplayMode;
  /** 最寄りの気象庁 潮位表観測地点（tideMode=none のときは null） */
  tideStation: ResolvedTideStation | null;
  /** 定休日の原文（managementInfo.closedDays）。選択日が休園日なら潮の目盛り・おすすめ時間帯を出さない */
  closedDays?: string;
}

// 曜日ラベル
const DAY_LABELS = ["日", "月", "火", "水", "木", "金", "土"];

/** "2026-12-31T11:00:00+09:00" → "12月31日11時" */
function formatReportedAt(iso: string): string {
  const m = /^\d{4}-(\d{2})-(\d{2})T(\d{2})/.exec(iso);
  return m ? `${Number(m[1])}月${Number(m[2])}日${Number(m[3])}時` : "";
}

const noSubscribe = () => () => {};

/**
 * 釣り場ページは最長7日の作り置きなので、サーバー側で日付を描くと古い「今日」が一瞬見える
 * （サーバーは UTC なので、日本の0〜9時は作りたてでも前の日になる）。
 * 日付はブラウザで開いたときに日本時間で決め、それまでは日付の要らない部分だけを出す。
 */
export function SpotWeatherTide(props: SpotWeatherTideProps) {
  const today = useSyncExternalStore(noSubscribe, todayJST, () => null);
  return today ? <ConditionCard {...props} today={today} /> : <ConditionPlaceholder {...props} />;
}

function ConditionPlaceholder({ tideMode, tideStation }: SpotWeatherTideProps) {
  return (
    <Card className="google-anno-skip overflow-hidden">
      <div className="flex items-center gap-2 bg-sky-50 px-4 py-3">
        <ThermometerSun className="h-5 w-5 text-sky-600" />
        <h3 className="text-sm font-bold">今日のコンディション</h3>
      </div>
      <CardContent className="space-y-3 p-4">
        <div className="h-40 w-full animate-pulse rounded bg-gray-100" />
        {tideMode === "full" && tideStation && <TideStationLine station={tideStation} />}
      </CardContent>
    </Card>
  );
}

function TideStationLine({ station }: { station: ResolvedTideStation }) {
  const slug = getStationSlug(station.code);
  return (
    <p className="text-[10px] leading-relaxed">
      観測地点: {station.name}（約{station.distanceKm}km）
      {slug && (
        <a href={`/tides/${slug}`} className="ml-1 text-sky-600 underline hover:text-sky-800">
          潮見表を見る
        </a>
      )}
    </p>
  );
}

function ConditionCard({
  lat,
  lng,
  forecastArea,
  hideBestTimes,
  tideMode,
  tideStation,
  closedDays,
  today,
}: SpotWeatherTideProps & { today: string }) {
  const [weather, setWeather] = useState<AreaWeather | null>(null);
  const [loading, setLoading] = useState(forecastArea !== null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [tideDays, setTideDays] = useState<Record<string, TideDay> | null>(null);
  // 満干時刻の取得に失敗したか（取得前の「—」と区別して表示する）
  const [tideFailed, setTideFailed] = useState(false);

  // 14日間の日付
  const dates = next14Days(today);
  const dateKey = dates[selectedIndex];

  // 気象庁 潮位表データ（最寄り観測地点ぶん）を1回だけ取得
  const stationCode = tideMode === "full" && tideStation ? tideStation.code : null;
  useEffect(() => {
    if (!stationCode) return;
    let cancelled = false;
    fetch(`/api/tide/${stationCode}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (cancelled) return;
        if (json?.days) setTideDays(json.days as Record<string, TideDay>);
        else setTideFailed(true);
      })
      .catch(() => {
        // 取得失敗時は満干時刻なし（潮回りのみ）で表示
        if (!cancelled) setTideFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [stationCode]);

  // 選択日の潮回り（朔テーブル由来の月齢から判定）と満干実データ
  const tidePhase = getTideTypeFromMoonAge(getMoonAgeJST(dateKey));
  const tideDay = tideMode === "full" ? (tideDays?.[dateKey] ?? null) : null;
  // 満干時刻が無いときの表示。以前は取得前も失敗時も同じ「—」で、欠損に見えていた（2026-11 監査）
  const tideMissingLabel = tideDays ? "—（データ準備中）" : tideFailed ? "取得できませんでした" : "取得中…";
  // 選択日が休園日か（休園日に潮の目盛りと「おすすめ時間帯」を出さない）
  const closedOnSelected = isClosedOn(closedDays, dateKey);
  const highTideStrs = tideDay ? tideDay.hi.map(([t]) => t) : [];
  const lowTideStrs = tideDay ? tideDay.lo.map(([t]) => t) : [];

  const isToday = selectedIndex === 0;
  const headerText = isToday
    ? "今日のコンディション"
    : `${Number(dateKey.slice(5, 7))}/${Number(dateKey.slice(8))}(${DAY_LABELS[weekdayOf(dateKey)]})のコンディション`;

  // 気象庁の予報（地域ごと）を1回だけ取得
  useEffect(() => {
    if (!forecastArea) return;
    let cancelled = false;
    fetch(`/api/area-weather/${forecastArea}`, { signal: AbortSignal.timeout(10000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!cancelled && json?.weather) setWeather(json.weather as AreaWeather);
      })
      .catch(() => {
        // 取得失敗時は天気の表示なし（潮汐はそのまま出す）
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [forecastArea]);

  const day = weather?.days.find((d) => d.date === dateKey) ?? null;
  const sun = getSunTimes(dateKey, lat, lng);
  // 今日は、もう過ぎた時間をすすめない
  const firstHour = isToday ? nowHourJST() : 0;
  // 風が強い予報の日は、時間帯をすすめず、潮がよいとも言わない
  const wind = day ? windLevelOf(day, tideMode === "full")?.level : undefined;
  const tooWindy = wind === "strong" || wind === "fresh";
  const best =
    day && !hideBestTimes && !closedOnSelected && !tooWindy
      ? calcBestFishingTime(
          hourlyConditions(day).map((h, hour) => (hour < firstHour ? null : h)),
          sun.sunrise,
          sun.sunset,
          highTideStrs,
          lowTideStrs,
        )
      : null;

  return (
    <Card className="google-anno-skip overflow-hidden">
      <div className="bg-sky-50 px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ThermometerSun className="h-5 w-5 text-sky-600" />
          <h3 className="font-bold text-sm">{headerText}</h3>
        </div>
        {closedOnSelected ? (
          <span className="shrink-0 rounded-full bg-slate-700 px-2.5 py-1 text-xs font-bold text-white">休園日</span>
        ) : tooWindy ? (
          <span
            className={cn(
              "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold text-white",
              wind === "strong" ? "bg-red-600" : "bg-orange-600",
            )}
          >
            {wind === "strong" ? "強い風の予報" : "やや強い風の予報"}
          </span>
        ) : (
          tideMode !== "none" && !loading && <TideScoreBar score={tidePhase.fishingScore} />
        )}
      </div>
      {closedOnSelected && (
        <div className="border-b bg-slate-50 px-4 py-2.5 text-xs leading-relaxed text-slate-700" role="status">
          <span className="font-bold">
            {selectedIndex === 0 ? "本日は休園日です。" : "この日は休園日です。"}
          </span>{" "}
          定休日: {closedDays}。臨時の営業・休業は公式サイトでご確認ください。
        </div>
      )}

      {/* 14日間の日付セレクター */}
      <div
        className="flex gap-1 px-3 py-2 overflow-x-auto border-b scrollbar-hide"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {dates.map((date, i) => {
          const dayOfWeek = weekdayOf(date);
          const isSat = dayOfWeek === 6;
          const isSun = dayOfWeek === 0;
          const isSelected = i === selectedIndex;
          const dayNum = Number(date.slice(8));
          const dowLabel = DAY_LABELS[dayOfWeek];

          return (
            <button
              key={i}
              onClick={() => setSelectedIndex(i)}
              aria-pressed={isSelected}
              className={cn(
                "flex-shrink-0 flex flex-col items-center justify-center rounded-lg px-2 py-1.5 min-w-[40px] transition-colors",
                isSelected
                  ? "bg-sky-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200",
                !isSelected && isSat && "text-blue-600",
                !isSelected && isSun && "text-red-600",
              )}
            >
              {i === 0 ? (
                <>
                  <span className="text-[10px] font-medium leading-tight">今日</span>
                  <span className={cn(
                    "text-xs font-bold leading-tight",
                    isSelected ? "text-white" : isSat ? "text-blue-600" : isSun ? "text-red-600" : ""
                  )}>
                    {dayNum}
                  </span>
                </>
              ) : (
                <>
                  <span className={cn(
                    "text-[10px] leading-tight",
                    isSelected ? "text-white/80" : ""
                  )}>
                    {dowLabel}
                  </span>
                  <span className="text-xs font-bold leading-tight">
                    {dayNum}
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>

      <CardContent className="p-4">
        <div className="grid gap-5">
          {/* 天気セクション（地域の予報） */}
          <div className="min-w-0 space-y-3">
            <h4 className="flex flex-wrap items-center gap-1 text-xs font-semibold text-muted-foreground">
              <Cloud className="h-3.5 w-3.5" />
              天気{weather && `（${weather.areaName}の予報）`}
            </h4>
            {loading ? (
              <div className="animate-pulse space-y-2">
                <div className="h-9 w-40 rounded bg-gray-200" />
                <div className="h-4 w-56 rounded bg-gray-200" />
                <div className="h-28 w-full rounded bg-gray-200" />
              </div>
            ) : weather ? (
              <AreaWeatherPanel weather={weather} day={day} sun={sun} showWave={tideMode === "full"} />
            ) : (
              <p className="text-xs leading-relaxed text-muted-foreground">
                {forecastArea ? "天気予報を取得できませんでした。" : "住所から予報の地域を決められないため、天気予報は出していません。"}日の出 {sun.sunrise}・日の入り {sun.sunset}
              </p>
            )}
          </div>

          {/* 潮汐セクション（淡水の湖・管理池では非表示） */}
          {tideMode !== "none" && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
              <Waves className="h-3.5 w-3.5" />
              潮回り
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "flex items-center justify-center rounded-lg h-10 w-10",
                  tidePhase.fishingScore >= 4 ? "bg-emerald-100" :
                  tidePhase.fishingScore >= 3 ? "bg-blue-100" :
                  "bg-amber-100"
                )}>
                  <span className={cn(
                    "text-sm font-bold",
                    tidePhase.fishingScore >= 4 ? "text-emerald-700" :
                    tidePhase.fishingScore >= 3 ? "text-blue-700" :
                    "text-amber-700"
                  )}>
                    {tidePhase.tideLabel}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Moon className="h-3 w-3" />
                    <span>月齢 {tidePhase.moonAge.toFixed(1)}</span>
                  </div>
                </div>
              </div>

              {tideMode === "full" ? (
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Droplets className="h-3 w-3 text-blue-500" />
                    <span>
                      満潮{" "}
                      {tideDay && tideDay.hi.length > 0
                        ? tideDay.hi.map(([t, cm]) => `${t}(${cm}cm)`).join(" / ")
                        : tideMissingLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Droplets className="h-3 w-3 text-gray-400" />
                    <span>
                      干潮{" "}
                      {tideDay && tideDay.lo.length > 0
                        ? tideDay.lo.map(([t, cm]) => `${t}(${cm}cm)`).join(" / ")
                        : tideMissingLabel}
                    </span>
                  </div>
                  {tideStation && <TideStationLine station={tideStation} />}
                </div>
              ) : (
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  河口・汽水域では潮の影響を受けます。満潮・干潮の時刻は最寄りの海の釣り場ページをご確認ください。
                </p>
              )}
            </div>
          </div>
          )}
        </div>

        {/* おすすめ時間帯 + 潮の解説 (管理釣り場では非表示) */}
        {!hideBestTimes && !closedOnSelected && !loading &&
          (best && best.score > 0 ? (
            <div className="mt-3 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 px-3 py-2.5">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base">🎯</span>
                <span className="text-xs font-bold text-amber-900">おすすめ時間帯</span>
                <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">
                  {best.startHour}:00〜{best.endHour}:00
                </span>
              </div>
              {best.reasons.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-1">
                  {best.reasons.map((r) => (
                    <span key={r} className="rounded-full bg-white/80 border border-amber-200 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                      {r}
                    </span>
                  ))}
                </div>
              )}
              <p className="text-[11px] text-amber-700 leading-relaxed">{best.detail}</p>
            </div>
          ) : tideMode !== "none" && !tooWindy ? (
            // 淡水（none）の釣り場と、風が強い日には潮の解説文を出さない
            <div className="mt-3 rounded-lg bg-gray-50 px-3 py-2">
              <p className="text-xs text-muted-foreground leading-relaxed">潮だけの目安: {tidePhase.description}</p>
            </div>
          ) : null)}

        {/* 風の注意 */}
        {day && <WindNotice day={day} isSea={tideMode === "full"} />}

        <div className="mt-3 space-y-1 text-[10px] leading-relaxed text-muted-foreground">
          {weather && (
            <p>
              天気の出典:{" "}
              <a href="https://www.jma.go.jp/bosai/forecast/" target="_blank" rel="noopener noreferrer" className="underline">
                気象庁ホームページ（天気予報）
              </a>
              。{weather.publisher}が{formatReportedAt(weather.reportedAt)}に発表した{weather.areaName}の予報で、この釣り場だけの予報ではありません。出かける前に
              <a href="https://www.jma.go.jp/bosai/warning/" target="_blank" rel="noopener noreferrer" className="underline">
                警報・注意報
              </a>
              も確かめてください。
            </p>
          )}
          {tideMode === "full" && tideStation && (
            <p>
              潮汐は気象庁 潮位表（{tideStation.name}地点）の天文潮推算値で、実際の潮位は気象の影響により変わります。航海・作業の用途には使用できません。
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
