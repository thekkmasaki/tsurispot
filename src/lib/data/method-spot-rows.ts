/**
 * 県×釣り方ページの釣り場一覧の並びと1行ぶんのデータ。サーバー専用（全件データに依存する）。
 */
import type { FishingSpot } from "@/types";
import type { MethodSpotRow } from "@/components/prefecture/method-spot-list";
import { spotBanLabel } from "@/lib/fishing-ban-label";
import { formatConfirmedMonth, getLastConfirmedMonths } from "./last-confirmed-catch";

interface Matched {
  spot: FishingSpot;
  matchingFishNames: string[];
}

/** 最初に見せる釣り場どうしの最低の距離。同じ港の別の登録が並ばないようにする */
const MIN_DISTANCE_KM = 2;

function distanceKm(a: FishingSpot, b: FishingSpot): number {
  const rad = Math.PI / 180;
  const x = (b.longitude - a.longitude) * rad * Math.cos(((a.latitude + b.latitude) / 2) * rad);
  const y = (b.latitude - a.latitude) * rad;
  return 6371 * Math.hypot(x, y);
}

/** 近い、または片方の名前がもう片方を含む（伊良湖港と渥美半島伊良湖港）なら同じ場所とみなす */
function isSamePlace(a: FishingSpot, b: FishingSpot): boolean {
  return distanceKm(a, b) < MIN_DISTANCE_KM || a.name.includes(b.name) || b.name.includes(a.name);
}

/**
 * 先頭の count か所を、互いに離れた釣り場にする。元の並びの順に選び、選ばなかった所は元の順のまま後ろに続ける。
 * 離れた所が足りないときは、元の並びの順で埋める。
 */
export function spreadTop<T extends { spot: FishingSpot }>(items: readonly T[], count = 3): T[] {
  const top: T[] = [];
  for (const item of items) {
    if (top.length >= count) break;
    if (!top.some((t) => isSamePlace(t.spot, item.spot))) top.push(item);
  }
  const picked = new Set(top);
  return [...top, ...items.filter((i) => !picked.has(i))];
}

export function toMethodSpotRows(matched: readonly Matched[]): MethodSpotRow[] {
  return spreadTop(matched).map(({ spot, matchingFishNames }) => {
    const names = new Set(matchingFishNames);
    // この釣り方の対象魚だけを見る。ほかの釣り方で釣れた月を出すと「この釣り方で釣れた」と読める
    const latest = [
      ...getLastConfirmedMonths(
        spot.slug,
        spot.catchableFish.filter((cf) => names.has(cf.fish.name)),
      ).values(),
    ]
      .sort()
      .at(-1);
    return {
      slug: spot.slug,
      name: spot.name,
      spotType: spot.spotType,
      areaName: spot.region.areaName,
      fishNames: matchingFishNames.slice(0, 3),
      hasParking: spot.hasParking,
      hasToilet: spot.hasToilet,
      banLabel: spotBanLabel(spot),
      confirmedMonth: latest ? formatConfirmedMonth(latest) : undefined,
    };
  });
}
