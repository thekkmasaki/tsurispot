"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Car, Loader2, Navigation, Toilet } from "lucide-react";
import { SpotCardCompact } from "@/components/spots/spot-card";
import { haversineKm } from "@/lib/geo/distance";
import { cn } from "@/lib/utils";
import {
  shelteredDirections,
  spotsForDirection,
  WIND_DIRECTIONS,
  type WindDirection,
  type WindShelterPayload,
  type WindShelterSpot,
} from "@/lib/wind-shelter";

const PAGE_SIZE = 20;
const STORAGE_KEY = "tsurispot-wind-prefecture";

export interface PrefectureOption {
  slug: string;
  name: string;
  region: string;
}

interface Position {
  lat: number;
  lng: number;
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
  const [data, setData] = useState<{ slug: string; payload: WindShelterPayload } | null>(null);
  const [failedSlug, setFailedSlug] = useState<string | null>(null);
  const [direction, setDirection] = useState<WindDirection | null>(null);
  const [here, setHere] = useState<Position | null>(null);
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState(false);

  // 前に選んだ県を覚えておく。風向きは日によって変わるので覚えない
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
        setData({ slug, payload });
        setFailedSlug(null);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailedSlug(slug);
      });
    return () => controller.abort();
  }, [slug]);

  const choose = (value: string) => {
    setSlug(value);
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

  const payload = data && data.slug === slug ? data.payload : null;
  const result = useMemo(
    () => (payload && direction ? spotsForDirection(payload.spots, direction) : null),
    [payload, direction],
  );
  const failed = failedSlug === slug && slug !== "";
  const listKey = `${slug}-${direction}`;
  const regions = [...new Set(prefectures.map((p) => p.region))];

  return (
    <section aria-label="風を避けやすい釣り場を探す" className="rounded-xl border p-3 sm:p-5">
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

      <p className="mt-5 text-sm font-bold" id="wind-direction-label">
        どの方角から吹く風？
      </p>
      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
        風向きは
        <a
          href="https://www.jma.go.jp/bosai/forecast/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline"
        >
          気象庁の天気予報
        </a>
        などで確かめてください。
      </p>
      <div className="mt-2 grid grid-cols-4 gap-2" role="group" aria-labelledby="wind-direction-label">
        {WIND_DIRECTIONS.map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={d === direction}
            onClick={() => setDirection(d)}
            className={cn(
              "min-h-12 rounded-lg border text-sm",
              d === direction ? "border-primary bg-primary font-bold text-primary-foreground" : "bg-background",
            )}
          >
            {d}
          </button>
        ))}
      </div>

      {slug && !payload && !failed && (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground" role="status">
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          釣り場を読み込んでいます
        </p>
      )}
      {failed && (
        <p className="mt-4 text-sm" role="alert">
          読み込めませんでした。少し時間をおいて、もう一度お試しください。
        </p>
      )}
      {direction && !slug && <p className="mt-4 text-sm">都道府県を選ぶと、釣り場が出ます。</p>}

      {payload && result && (
        <>
          <h2 className="mt-6 text-lg font-bold">
            {direction}の風をさえぎりやすい地形の釣り場 {result.sheltered.length}か所
          </h2>
          <p className="mt-2 flex items-start gap-1.5 rounded-md bg-amber-50 p-2.5 text-xs leading-relaxed text-amber-950">
            <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span>
              安全を保証するものではありません。波・うねり・突風は地形では防げません。強風や波浪の注意報・警報が出ている日は、地形に関係なく釣りを見合わせてください。
              <a
                href="https://www.jma.go.jp/bosai/warning/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 underline"
              >
                警報・注意報を見る
              </a>
            </span>
          </p>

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
            <SpotList key={`s-${listKey}`} spots={result.sheltered} prefecture={payload.prefecture} here={here} />
          ) : (
            <p className="mt-3 text-sm">
              {payload.prefecture}には、{direction}の風をさえぎる山や崖のある釣り場が見つかりませんでした。
              {result.fromLand.length > 0 ? "下の一覧か、となりの県も見てみてください。" : "となりの県も見てみてください。"}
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
              <SpotList spots={result.fromLand} prefecture={payload.prefecture} here={here} />
            </details>
          )}
        </>
      )}
    </section>
  );
}
