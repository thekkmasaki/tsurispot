/**
 * 「今日の風を避けやすい釣り場」の候補（サーバー専用。全スポットのデータを読むのでクライアントから import しない）。
 *
 * 候補に入れないもの:
 *  - 釣り禁止（全面・一部とも）と、釣り禁止・立入禁止の区域があると書かれた釣り場
 *  - 磯・沖堤防・安全メモが「危険」の釣り場（風が弱くても波やうねりの危険が残るため）
 *  - 地図の位置が確かでない釣り場（符号を作らない。scripts/wind-shelter/README.md）
 *  - 計算のあとで地図の位置を直した釣り場（計算し直すまで出さない）
 */
import type { FishingSpot } from "@/types";
import exposureData from "@/lib/data/spot-wind-exposure.json";
import { fishingSpots } from "@/lib/data/spots";
import { getSpotCategory } from "@/lib/spot-category";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

/** [緯度, 経度, 16方位の符号]。緯度経度は計算に使った地図の点 */
const exposures = exposureData.spots as unknown as Record<string, [number, number, string]>;

/** 計算したときの点と今の点がこれより離れていたら、古い計算として使わない（緯度で約100m） */
const MAX_MOVED_DEG = 0.001;

const OFFSHORE_RE = /(沖堤|一文字|沖の?防波堤|沖波止|沖磯|渡船|テトラ帯)/;

export function getWindExposure(spot: Pick<FishingSpot, "slug" | "latitude" | "longitude">): string | undefined {
  if (!Object.hasOwn(exposures, spot.slug)) return undefined;
  const [lat, lng, code] = exposures[spot.slug];
  const moved = Math.max(Math.abs(lat - spot.latitude), Math.abs(lng - spot.longitude));
  return moved <= MAX_MOVED_DEG ? code : undefined;
}

/** 風の候補に出してよい釣り場か */
export function isWindShelterCandidate(spot: FishingSpot): boolean {
  if (getSpotCategory(spot) !== "sea" || spot.spotType === "rocky") return false;
  if (spot.difficulty === "banned" || spot.safetyLevel === "danger") return false;
  if (OFFSHORE_RE.test(spot.name)) return false;
  const level = getSpotRestrictionSummary(spot)?.level;
  if (level === "ban-full" || level === "ban-partial" || level === "area") return false;
  return getWindExposure(spot) !== undefined;
}

const byPrefecture = new Map<string, FishingSpot[]>();
for (const spot of fishingSpots) {
  if (!isWindShelterCandidate(spot)) continue;
  const list = byPrefecture.get(spot.region.prefecture);
  if (list) list.push(spot);
  else byPrefecture.set(spot.region.prefecture, [spot]);
}

export function getWindShelterSpots(prefectureName: string): readonly FishingSpot[] {
  return byPrefecture.get(prefectureName) ?? [];
}

export function getWindShelterCounts(): ReadonlyMap<string, number> {
  return new Map([...byPrefecture].map(([name, list]) => [name, list.length]));
}
