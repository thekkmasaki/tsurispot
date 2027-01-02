"use client";

import { useState, useMemo, useCallback, useEffect, Fragment } from "react";
import { Trophy, Fish, ChevronDown, Info, Navigation, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ListSpot } from "@/types";
import { SpotCardCompact } from "@/components/spots/spot-card";
import { InFeedAd } from "@/components/ads/ad-unit";
import { getBucket } from "@/lib/ab-test";

/** サーバーから渡される軽量スポットデータ */
export interface RankingSpot {
  id: string;
  slug: string;
  name: string;
  rating: number;
  reviewCount: number;
  prefecture: string;
  spotType: string;
  difficulty: string;
  latitude: number;
  longitude: number;
  hasParking: boolean;
  hasToilet: boolean;
  hasRentalRod: boolean;
  isFree: boolean;
  /** 釣り禁止の短いラベル（登録が無ければ無し） */
  banLabel?: string;
  fishCount: number;
  /** サーバーで事前計算したランキングスコア（@/lib/ranking-score） */
  score: number;
  topFish: { id: string; name: string }[];
  bestTimes: { label: string; rating: string }[];
}

type TabKey = "all" | "beginner" | "family" | "night" | "port";

const PREFECTURE_GROUPS = [
  { label: "全国", prefectures: ["全国"] },
  { label: "北海道・東北", prefectures: ["北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県"] },
  { label: "関東", prefectures: ["茨城県", "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県"] },
  { label: "中部", prefectures: ["新潟県", "富山県", "石川県", "福井県", "山梨県", "長野県", "岐阜県", "静岡県", "愛知県"] },
  { label: "近畿", prefectures: ["三重県", "滋賀県", "京都府", "大阪府", "兵庫県", "奈良県", "和歌山県"] },
  { label: "中国・四国", prefectures: ["鳥取県", "島根県", "岡山県", "広島県", "山口県", "徳島県", "香川県", "愛媛県", "高知県"] },
  { label: "九州・沖縄", prefectures: ["福岡県", "佐賀県", "長崎県", "熊本県", "大分県", "宮崎県", "鹿児島県", "沖縄県"] },
];

const TABS: { key: TabKey; label: string }[] = [
  { key: "all", label: "総合" },
  { key: "beginner", label: "初心者向け" },
  { key: "family", label: "ファミリー向け" },
  { key: "night", label: "夜釣り" },
  { key: "port", label: "堤防・漁港" },
];

const DIFFICULTY_LABELS: Record<string, string> = {
  beginner: "初心者",
  intermediate: "中級者",
  advanced: "上級者",
};

const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-yellow-100 text-yellow-700",
  advanced: "bg-red-100 text-red-700",
};

function hasNightFishing(spot: RankingSpot): boolean {
  return spot.bestTimes.some(
    (t) => t.label === "夜" && (t.rating === "best" || t.rating === "good")
  );
}

function filterByPrefecture(spots: RankingSpot[], prefecture: string): RankingSpot[] {
  if (prefecture === "全国") return spots;
  return spots.filter((s) => {
    const spotPref = s.prefecture;
    return spotPref === prefecture
      || spotPref === prefecture.replace(/[都道府県]$/, "")
      || spotPref.replace(/[都道府県]$/, "") === prefecture.replace(/[都道府県]$/, "");
  });
}

function filterSpots(spots: RankingSpot[], tab: TabKey): RankingSpot[] {
  switch (tab) {
    case "all":
      return spots;
    case "beginner":
      return spots.filter((s) => s.difficulty === "beginner");
    case "family":
      return spots.filter((s) => s.hasToilet && s.hasParking);
    case "night":
      return spots.filter(hasNightFishing);
    case "port":
      return spots.filter((s) => s.spotType === "port" || s.spotType === "pier");
    default:
      return spots;
  }
}

function sortSpots(spots: RankingSpot[]): RankingSpot[] {
  // score はサーバーで事前計算済み（@/lib/ranking-score）。クライアントでは再計算しない。
  return [...spots].sort((a, b) => b.score - a.score);
}

function calcDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

interface SpotCardProps {
  spot: RankingSpot;
  rank: number;
  distanceKm?: number;
}

const MEDAL_COLORS = ["text-yellow-500", "text-gray-400", "text-amber-600"];

/** 正規 SpotCardCompact にランキング固有情報（メダル・スコア・難易度・対象魚）を children で足す */
function RankingSpotCard({ spot, rank, distanceKm }: SpotCardProps) {
  return (
    <SpotCardCompact
      spot={{
        slug: spot.slug,
        name: spot.name,
        spotType: spot.spotType as ListSpot["spotType"],
        region: { prefecture: spot.prefecture, areaName: "" },
        rating: spot.rating,
        banLabel: spot.banLabel,
      }}
      rank={rank}
      distance={distanceKm}
      headingAs="h2"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {rank <= 3 && (
          <span className="inline-flex items-center gap-0.5 font-bold">
            <Trophy className={cn("size-3.5", MEDAL_COLORS[rank - 1])} aria-hidden="true" />
            TOP{rank}
          </span>
        )}
        <span className="font-semibold text-primary">{spot.score.toFixed(1)}pt</span>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-medium",
            DIFFICULTY_COLORS[spot.difficulty]
          )}
        >
          {DIFFICULTY_LABELS[spot.difficulty]}
        </span>
      </div>
      {spot.topFish.length > 0 && (
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <Fish className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          {spot.topFish.map((f) => (
            <span key={f.id} className="rounded-md border px-1.5 py-0.5 text-xs">
              {f.name}
            </span>
          ))}
        </div>
      )}
    </SpotCardCompact>
  );
}

/**
 * initialSpots: 既定表示（全国・総合）の TOP10（SSR）。
 * 絞り込み・現在地ランキングに必要な全件は、表示後に /api/ranking/spots（force-static・CDN）から1回だけ取得する。
 */
export function RankingClient({ initialSpots }: { initialSpots: RankingSpot[] }) {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [activePrefecture, setActivePrefecture] = useState("全国");
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [nearbyMode, setNearbyMode] = useState(false);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [locating, setLocating] = useState(false);

  const [allSpots, setAllSpots] = useState<RankingSpot[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/ranking/spots")
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((data: RankingSpot[]) => {
          if (alive) setAllSpots(data);
        })
        .catch(() => {
          if (alive) setLoadError(true);
        });
    // 初期表示（LCP）を邪魔しないようアイドル時に取得
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => load(), { timeout: 1500 });
    } else {
      setTimeout(load, 300);
    }
    return () => {
      alive = false;
    };
  }, []);
  const spots = allSpots ?? initialSpots;
  const isDefaultView = activeTab === "all" && activePrefecture === "全国" && !nearbyMode;
  // 全件の取得前に既定以外の表示を選んだ場合は、読み込み中を出す（誤った「見つかりません」を防ぐ）
  const waitingAll = allSpots === null && !loadError && !isDefaultView;

  // A/B: ranking_infeed 実験。SSR は control 相当（広告なし）で描画し、マウント後に確定する。
  const [adBucket, setAdBucket] = useState<"control" | "treatment" | null>(null);
  useEffect(() => {
    setAdBucket(getBucket("ranking_infeed"));
  }, []);
  const showInfeedAd = adBucket === "treatment";

  const handleLocate = useCallback(() => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation([pos.coords.latitude, pos.coords.longitude]);
        setNearbyMode(true);
        setActivePrefecture("全国");
        setLocating(false);
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  const rankedSpots = useMemo(() => {
    if (nearbyMode && userLocation) {
      const filtered = filterSpots(spots, activeTab);
      return filtered
        .map((s) => {
          const dist = calcDistance(userLocation[0], userLocation[1], s.latitude, s.longitude);
          const score = s.score;
          const distBonus = dist <= 30 ? 20 : dist <= 100 ? 20 * (1 - (dist - 30) / 70) : 0;
          return { spot: s, score: score + distBonus, dist };
        })
        .filter((x) => x.dist <= 100)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)
        .map((x) => ({ ...x.spot, _dist: x.dist }));
    }
    const byPref = filterByPrefecture(spots, activePrefecture);
    const filtered = filterSpots(byPref, activeTab);
    return sortSpots(filtered).slice(0, 10);
  }, [spots, activeTab, activePrefecture, nearbyMode, userLocation]);

  return (
    <div>
      {/* 現在地ボタン */}
      <div className="mb-3">
        <button
          onClick={() => {
            if (nearbyMode) {
              setNearbyMode(false);
            } else {
              handleLocate();
            }
          }}
          disabled={locating}
          className={cn(
            "flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all w-full sm:w-auto",
            nearbyMode
              ? "bg-emerald-600 text-white shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 border border-gray-200"
          )}
        >
          {locating ? <Loader2 className="size-4 animate-spin" /> : <Navigation className="size-4" />}
          {nearbyMode ? "現在地の近く（100km以内）を表示中" : "現在地の近くでランキング"}
        </button>
        {nearbyMode && (
          <p className="mt-1.5 text-xs text-emerald-600">
            スコアに距離ボーナスを加算。近い＋評価の高いスポットが上位に表示されます。
          </p>
        )}
      </div>

      {/* 都道府県フィルタ - モバイル: セレクトボックス */}
      <div className={cn("mb-4 sm:hidden", nearbyMode && "opacity-50 pointer-events-none")}>
        <div className="relative">
          <select
            value={activePrefecture}
            onChange={(e) => setActivePrefecture(e.target.value)}
            className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 pr-10 text-sm font-medium text-gray-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {PREFECTURE_GROUPS.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.prefectures.map((pref) => (
                  <option key={pref} value={pref}>{pref}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* 都道府県フィルタ - PC: 地域別グループ */}
      <div className={cn("mb-4 hidden sm:block space-y-2", nearbyMode && "opacity-50 pointer-events-none")}>
        <div className="flex flex-wrap gap-2 items-center">
          <button
            onClick={() => setActivePrefecture("全国")}
            aria-pressed={activePrefecture === "全国"}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-bold transition-colors",
              activePrefecture === "全国"
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            )}
          >
            全国
          </button>
          <span className="text-xs text-muted-foreground">｜</span>
          {PREFECTURE_GROUPS.slice(1).map((group) => (
            <button
              key={group.label}
              onClick={() => setActiveRegion(activeRegion === group.label ? null : group.label)}
              aria-pressed={activeRegion === group.label}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                activeRegion === group.label
                  ? "bg-blue-100 text-blue-700 ring-1 ring-blue-300"
                  : group.prefectures.includes(activePrefecture)
                  ? "bg-blue-50 text-blue-600"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {group.label}
            </button>
          ))}
        </div>
        {activeRegion && (
          <div className="flex flex-wrap gap-1.5 pl-2 border-l-2 border-blue-200 ml-2">
            {PREFECTURE_GROUPS.find((g) => g.label === activeRegion)?.prefectures.map((pref) => (
              <button
                key={pref}
                onClick={() => { setActivePrefecture(pref); setActiveRegion(null); }}
                aria-pressed={activePrefecture === pref}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  activePrefecture === pref
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-blue-50 hover:border-blue-200"
                )}
              >
                {pref}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* カテゴリタブフィルタ */}
      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            aria-pressed={activeTab === tab.key}
            className={cn(
              "min-h-[40px] rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              activeTab === tab.key
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 件数表示 */}
      <p aria-live="polite" className="mb-4 text-sm text-muted-foreground">
        {nearbyMode ? "現在地の近く" : activePrefecture}・{TABS.find((t) => t.key === activeTab)?.label ?? "総合"} TOP10
        （{waitingAll ? "…" : rankedSpots.length}件）
      </p>

      {loadError && (
        <p className="mb-3 text-xs text-red-600">
          ランキングデータの読み込みに失敗しました。ページを再読み込みしてください。
        </p>
      )}

      {/* ランキングリスト */}
      {waitingAll ? (
        <div className="flex flex-col items-center gap-2 py-12 text-sm text-muted-foreground" role="status">
          <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
          ランキングを集計しています…
        </div>
      ) : rankedSpots.length > 0 ? (
        <div className="space-y-3">
          {rankedSpots.map((spot, index) => (
            <Fragment key={spot.id}>
              <RankingSpotCard
                spot={spot}
                rank={index + 1}
                distanceKm={nearbyMode && "_dist" in spot ? (spot as RankingSpot & { _dist: number })._dist : undefined}
              />
              {/* A/B(treatment) のみ：高PVな縦リスト中盤に in-feed 広告を挿入 */}
              {showInfeedAd && (index === 2 || index === 6) && index < rankedSpots.length - 1 && (
                <InFeedAd />
              )}
            </Fragment>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-gray-100 bg-gray-50 py-12 text-center">
          <p className="text-muted-foreground">該当するスポットが見つかりませんでした。</p>
        </div>
      )}

      {/* ランキング基準の説明 */}
      <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50/50 p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-3">
          <Info className="h-4 w-4 text-blue-600" />
          <h3 className="text-sm font-bold text-blue-900">ランキングの算出基準</h3>
        </div>
        <p className="text-xs text-blue-800 mb-3">
          ツリスポのランキングは以下5つの指標を総合的に評価し、100点満点のスコアで順位を決定しています。
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg bg-white/70 px-3 py-2">
            <div className="text-xs font-semibold text-gray-800">評価スコア（最大50pt）</div>
            <div className="text-xs text-gray-500 mt-0.5">ベイズ平均を使用。レビュー数が少ない場合は全体平均に補正され、信頼性を確保。</div>
          </div>
          <div className="rounded-lg bg-white/70 px-3 py-2">
            <div className="text-xs font-semibold text-gray-800">魚種の豊富さ（最大15pt）</div>
            <div className="text-xs text-gray-500 mt-0.5">釣れる魚の種類数が多いほど高評価。8種以上で満点。</div>
          </div>
          <div className="rounded-lg bg-white/70 px-3 py-2">
            <div className="text-xs font-semibold text-gray-800">設備の充実度（最大15pt）</div>
            <div className="text-xs text-gray-500 mt-0.5">駐車場・トイレ・レンタル竿の有無、無料かどうかを評価。</div>
          </div>
          <div className="rounded-lg bg-white/70 px-3 py-2">
            <div className="text-xs font-semibold text-gray-800">人気度（最大10pt）</div>
            <div className="text-xs text-gray-500 mt-0.5">レビュー数に基づく注目度。200件以上で満点。</div>
          </div>
          <div className="rounded-lg bg-white/70 px-3 py-2 sm:col-span-2">
            <div className="text-xs font-semibold text-gray-800">アクセスのしやすさ（最大10pt）</div>
            <div className="text-xs text-gray-500 mt-0.5">初心者向け＝10pt、中級者向け＝5pt、上級者向け＝2pt。誰でも行きやすいスポットを高評価。</div>
          </div>
        </div>
      </div>
    </div>
  );
}
