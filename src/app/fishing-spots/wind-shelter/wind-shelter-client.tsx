"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Car, Loader2, Navigation, Toilet, Wind } from "lucide-react";
import { SpotCardCompact } from "@/components/spots/spot-card";
import { haversineKm } from "@/lib/geo/distance";
import { cn } from "@/lib/utils";
import {
  areaDaysOn,
  dateJst,
  forecastDates,
  HIGH_WAVE_M,
  shelteredDirections,
  spotsForDirection,
  spotsForForecast,
  WIND_DIRECTIONS,
  type AreaDay,
  type WindDirection,
  type WindShelterPayload,
  type WindShelterSpot,
} from "@/lib/wind-shelter";

const PAGE_SIZE = 20;
const STORAGE_KEY = "tsurispot-wind-prefecture";
const DAY_LABELS = ["今日", "明日", "あさって"];

export interface PrefectureOption {
  slug: string;
  name: string;
  region: string;
}

interface Position {
  lat: number;
  lng: number;
}

const shortDate = (date: string) => `${Number(date.slice(5, 7))}/${Number(date.slice(8, 10))}`;

function dayLabel(date: string, today: string): string {
  const diff = Math.round((Date.parse(date) - Date.parse(today)) / 86_400_000);
  return DAY_LABELS[diff] ? `${DAY_LABELS[diff]} ${shortDate(date)}` : shortDate(date);
}

/** "2026-12-31T11:00:00+09:00" → "12/31 11時" */
function reportedLabel(iso: string): string {
  return iso.length >= 13 ? `${shortDate(iso)} ${Number(iso.slice(11, 13))}時` : "";
}

function Chip({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "min-h-11 shrink-0 rounded-full border px-4 text-sm",
        pressed ? "border-primary bg-primary font-bold text-primary-foreground" : "bg-background",
      )}
    >
      {children}
    </button>
  );
}

function AreaForecastRow({ areaDay }: { areaDay: AreaDay }) {
  const { area, day, wind, waveMax, tooRough } = areaDay;
  const rough = !tooRough && (wind.strength === "fresh" || (waveMax ?? 0) > HIGH_WAVE_M);
  return (
    <li className="rounded-lg border p-3 text-sm">
      <p className="font-bold">{area.name}</p>
      <p className="mt-0.5 leading-relaxed">
        風: {day.wind}
        {day.wave && (
          <>
            <br />
            波: {day.wave}
          </>
        )}
      </p>
      {(tooRough || rough || wind.directions.length === 0) && (
        <p className="mt-2 flex items-start gap-1.5 rounded-md bg-amber-50 p-2 text-xs leading-relaxed text-amber-950">
          <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span>
            {tooRough
              ? "強い風かしけの予報です。この地域の釣り場は、地形に関係なく候補に出しません。日を改めてください。"
              : wind.directions.length === 0
                ? "風向きを読み取れないため、この地域の釣り場は候補に出しません。"
                : "風か波が高めの予報です。風をさえぎる地形でも波は回り込みます。"}
          </span>
        </p>
      )}
    </li>
  );
}

function SpotList({ spots, prefecture, here }: { spots: WindShelterSpot[]; prefecture: string; here: Position | null }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const list = useMemo(() => {
    if (!here) return spots.map((spot) => ({ spot, km: undefined }));
    return spots
      .map((spot) => ({ spot, km: haversineKm(here.lat, here.lng, spot.lat, spot.lng) }))
      .sort((a, b) => a.km - b.km);
  }, [spots, here]);

  return (
    <>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {list.slice(0, limit).map(({ spot, km }) => {
          const directions = shelteredDirections(spot.exposure);
          return (
            <li key={spot.slug}>
              <SpotCardCompact
                className="h-full"
                distance={km}
                spot={{
                  slug: spot.slug,
                  name: spot.name,
                  spotType: spot.spotType,
                  region: { prefecture, areaName: spot.areaName },
                  rating: spot.rating,
                }}
              >
                <div className="flex flex-wrap gap-x-3 gap-y-1 rounded-lg bg-muted px-2.5 py-1.5">
                  {directions.length > 0 && (
                    <span className="w-full font-bold">地形がさえぎる風: {directions.join("・")}</span>
                  )}
                  {spot.hasParking && (
                    <span className="inline-flex items-center gap-1">
                      <Car className="size-3.5" aria-hidden="true" />
                      駐車場あり
                    </span>
                  )}
                  {spot.hasToilet && (
                    <span className="inline-flex items-center gap-1">
                      <Toilet className="size-3.5" aria-hidden="true" />
                      トイレあり
                    </span>
                  )}
                  {spot.limits.length > 0 && <span className="w-full">{spot.limits.join("・")}は禁止</span>}
                </div>
              </SpotCardCompact>
            </li>
          );
        })}
      </ul>
      {list.length > limit && (
        <button
          type="button"
          onClick={() => setLimit((n) => n + PAGE_SIZE)}
          className="mt-4 min-h-11 w-full rounded-lg border text-sm font-medium"
        >
          もっと見る（残り{list.length - limit}か所）
        </button>
      )}
    </>
  );
}

export function WindShelterClient({ prefectures }: { prefectures: PrefectureOption[] }) {
  const [slug, setSlug] = useState("");
  const [data, setData] = useState<{ slug: string; payload: WindShelterPayload; today: string } | null>(null);
  const [failedSlug, setFailedSlug] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [direction, setDirection] = useState<WindDirection | null>(null);
  const [here, setHere] = useState<Position | null>(null);
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState(false);

  // 前に選んだ県を覚えておき、次に来たときにすぐ今日の結果を出す
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && prefectures.some((p) => p.slug === saved)) setSlug((cur) => cur || saved);
      } catch {
        // 保存が使えない環境では毎回選んでもらう
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [prefectures]);

  useEffect(() => {
    if (!slug) return;
    const controller = new AbortController();
    fetch(`/api/wind-shelter/${slug}`, { signal: controller.signal })
      .then((r) => (r.ok ? (r.json() as Promise<WindShelterPayload>) : Promise.reject(new Error(String(r.status)))))
      .then((payload) => {
        setData({ slug, payload, today: dateJst(Date.now()) });
        setFailedSlug(null);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailedSlug(slug);
      });
    return () => controller.abort();
  }, [slug]);

  const choose = (value: string) => {
    setSlug(value);
    setDirection(null);
    setFailedSlug(null);
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // 保存できなくても検索はできる
    }
  };

  const locate = () => {
    if (!navigator.geolocation) {
      setLocateError(true);
      return;
    }
    setLocating(true);
    setLocateError(false);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setHere({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
      },
      () => {
        setLocateError(true);
        setLocating(false);
      },
      { timeout: 10000 },
    );
  };

  const current = data && data.slug === slug ? data : null;
  const forecast = current?.payload.forecast ?? null;
  const dates = useMemo(() => (current && forecast ? forecastDates(forecast, current.today) : []), [current, forecast]);
  // 自分で風向きを選んでいる間は、予報は使わない
  const day = direction ? null : date && dates.includes(date) ? date : (dates[0] ?? null);
  const areaDays = useMemo(() => (forecast && day ? areaDaysOn(forecast, day) : []), [forecast, day]);
  // 風向きを自分で選ぶ使い方では予報で候補を外さないので、荒れる日があることを別に伝える
  const roughDates = useMemo(
    () => (forecast ? dates.filter((d) => areaDaysOn(forecast, d).some((a) => a.tooRough)) : []),
    [forecast, dates],
  );
  const result = useMemo(() => {
    if (!current) return null;
    if (direction) return spotsForDirection(current.payload.spots, direction);
    return day ? spotsForForecast(current.payload.spots, areaDays) : null;
  }, [current, direction, day, areaDays]);

  const failed = failedSlug === slug && slug !== "";
  const someRough = areaDays.some((a) => a.tooRough);
  const allRough = areaDays.length > 0 && areaDays.every((a) => a.tooRough);
  const listKey = `${slug}-${direction ?? day}`;
  const regions = [...new Set(prefectures.map((p) => p.region))];

  return (
    <section aria-label="今日の風を避けやすい釣り場を探す" className="rounded-xl border p-3 sm:p-5">
      <label className="block text-sm font-bold" htmlFor="wind-prefecture">
        都道府県
      </label>
      <select
        id="wind-prefecture"
        value={slug}
        onChange={(e) => choose(e.target.value)}
        className="mt-1 h-12 w-full rounded-lg border bg-background px-3 text-base focus:outline-none focus:ring-2 focus:ring-primary/40"
      >
        <option value="" disabled>
          選んでください
        </option>
        {regions.map((region) => (
          <optgroup key={region} label={region}>
            {prefectures
              .filter((p) => p.region === region)
              .map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
          </optgroup>
        ))}
      </select>

      {slug && !current && !failed && (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground" role="status">
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          風の予報を調べています
        </p>
      )}
      {failed && (
        <p className="mt-4 text-sm" role="alert">
          読み込めませんでした。少し時間をおいて、もう一度お試しください。
        </p>
      )}

      {current && (
        <div className="mt-4">
          {dates.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="日にち">
              {dates.map((d) => (
                <Chip
                  key={d}
                  pressed={d === day}
                  onClick={() => {
                    setDate(d);
                    setDirection(null);
                  }}
                >
                  {dayLabel(d, current.today)}
                </Chip>
              ))}
            </div>
          )}
          {!forecast && (
            <p className="text-sm" role="status">
              気象庁の予報を読み込めませんでした。天気予報で風向きを確かめて、下から選んでください。
            </p>
          )}

          {day && forecast && (
            <>
              <p className="mt-4 flex items-center gap-2 text-base font-bold">
                <Wind className="size-5 shrink-0 text-primary" aria-hidden="true" />
                {current.payload.prefecture}の風と波の予報
              </p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {areaDays.map((a) => (
                  <AreaForecastRow key={a.area.code} areaDay={a} />
                ))}
              </ul>
              <p className="mt-1.5 text-xs text-muted-foreground">
                {forecast.publisher} {reportedLabel(forecast.reportedAt)}発表（出典: 気象庁ホームページ）
              </p>
            </>
          )}

          <details className="mt-4 rounded-lg border p-3" open={!forecast || direction !== null}>
            <summary className="cursor-pointer text-sm font-bold">風向きを自分で選ぶ</summary>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="風向き">
              {WIND_DIRECTIONS.map((d) => (
                <Chip key={d} pressed={d === direction} onClick={() => setDirection(d === direction ? null : d)}>
                  {d}の風
                </Chip>
              ))}
            </div>
          </details>

          {result && (
            <>
              <h2 className="mt-6 text-lg font-bold">
                {direction ? `${direction}の風` : `${dayLabel(day ?? "", current.today)}の風`}をさえぎりやすい地形の釣り場{" "}
                {result.sheltered.length}か所
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                安全を保証するものではありません。波・うねり・突風は地形では防げません。出かける前に警報・注意報と波の予報を確かめ、現地で危ないと感じたら引き返してください。
              </p>

              {direction && roughDates.length > 0 && (
                <p className="mt-2 flex items-start gap-1.5 rounded-md bg-amber-50 p-2 text-xs leading-relaxed text-amber-950">
                  <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {roughDates.map((d) => dayLabel(d, current.today)).join("、")}
                    は、強い風かしけの予報の地域があります。上の日にちを押して、行く地域の予報を確かめてください。
                  </span>
                </p>
              )}

              {result.sheltered.length + result.fromLand.length > 0 && (
                <button
                  type="button"
                  onClick={locate}
                  disabled={locating}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium"
                >
                  {locating ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Navigation className="size-4" aria-hidden="true" />
                  )}
                  {here ? "現在地から近い順" : "現在地から近い順にする"}
                </button>
              )}
              {locateError && <p className="mt-2 text-xs">現在地を取得できませんでした。</p>}

              {result.sheltered.length > 0 ? (
                <SpotList
                  key={`s-${listKey}`}
                  spots={result.sheltered}
                  prefecture={current.payload.prefecture}
                  here={here}
                />
              ) : (
                <p className="mt-3 text-sm">
                  {allRough
                    ? "県内のすべての地域で強い風かしけの予報のため、釣り場は出していません。日を改めてください。"
                    : someRough
                      ? "強い風かしけの予報の地域を除くと、当てはまる釣り場はありませんでした。"
                      : direction
                        ? "当てはまる釣り場は見つかりませんでした。となりの県も見てみてください。"
                        : "当てはまる釣り場は見つかりませんでした。時間で風向きが変わる予報のときは、上の「風向きを自分で選ぶ」で、釣りをする時間の風向きから探せます。"}
                </p>
              )}

              {result.fromLand.length > 0 && (
                <details key={`l-${listKey}`} className="mt-6 rounded-lg border p-3">
                  <summary className="cursor-pointer text-sm font-bold">
                    陸の側から吹く風になる釣り場 {result.fromLand.length}か所
                  </summary>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    海からの風をまともには受けませんが、さえぎる山や崖が低いので、風は弱まらないことがあります。
                  </p>
                  <SpotList spots={result.fromLand} prefecture={current.payload.prefecture} here={here} />
                </details>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
