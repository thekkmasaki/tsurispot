import type { FishingSpot } from "@/types";
import { haversineKm } from "@/lib/geo/distance";

/** 「○○港」のページから「○○港 △△堤防」を案内する距離の上限（km） */
export const SUB_SPOT_MAX_KM = 5;
/** 1ページに並べる上限。多い港でもページが一覧だけにならないようにする */
export const SUB_SPOT_LIMIT = 12;

/** 比べるための名前。かっこ書きと空白を除く（「沼津港（内港）」→「沼津港」） */
export function subSpotBaseName(name: string): string {
  return name.replace(/[（(].*?[）)]/g, "").replace(/[\s　・]/g, "");
}

type SubSpotInput = Pick<FishingSpot, "slug" | "name" | "latitude" | "longitude" | "region" | "isManagedPond" | "spotType">;

/** 川と湖は、同じ川の名前でも場所と遊漁規則が別なので「中の釣り場」として並べない */
const isInland = (s: SubSpotInput) => s.spotType === "river" || s.spotType === "lake" || s.spotType === "pond";
/** 「○○港」と同じ場所を言いかえただけの名前（「○○港周辺」「○○港付近」） */
const SAME_PLACE_SUFFIX = /^(周辺|付近|一帯)$/;

/** parent の名前で始まる、別の名前の近くの釣り場か（「沼津港」と「沼津港外港」） */
function isSubSpot(parent: SubSpotInput, child: SubSpotInput): boolean {
  if (child.slug === parent.slug || child.isManagedPond || parent.isManagedPond) return false;
  if (isInland(parent) || isInland(child)) return false;
  if (child.region.prefecture !== parent.region.prefecture) return false;
  const base = subSpotBaseName(parent.name);
  const name = subSpotBaseName(child.name);
  // 2文字以下（「三崎」など）は、無関係な釣り場に当たりやすい
  if (base.length < 3 || name.length <= base.length || !name.startsWith(base)) return false;
  if (SAME_PLACE_SUFFIX.test(name.slice(base.length))) return false;
  return haversineKm(parent.latitude, parent.longitude, child.latitude, child.longitude) <= SUB_SPOT_MAX_KM;
}

export type SubSpot<T> = T & { distanceKm: number };

/**
 * 「○○港はどこで釣れる？」の一覧。名前が親で始まる近くの釣り場を、近い順に返す。
 * 禁止の登録がある釣り場も外さない（入れない堤防がどれか分かるほうが役に立つため。表示側で禁止と書く）。
 * 同じ名前の重複ページは、いちばん近い1件だけにする。
 */
export function findSubSpots<T extends SubSpotInput>(parent: SubSpotInput, all: readonly T[], limit = SUB_SPOT_LIMIT): SubSpot<T>[] {
  const seen = new Set<string>();
  return all
    .filter((s) => isSubSpot(parent, s))
    .map((s) => ({ ...s, distanceKm: haversineKm(parent.latitude, parent.longitude, s.latitude, s.longitude) }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .filter((s) => {
      const key = subSpotBaseName(s.name);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit);
}

/** 「沼津港外港」から見た「沼津港」。候補が複数なら、名前がいちばん長い（＝いちばん近い範囲の）もの */
export function findParentSpot<T extends SubSpotInput>(child: SubSpotInput, all: readonly T[]): T | undefined {
  return all
    .filter((s) => isSubSpot(s, child))
    .sort((a, b) => subSpotBaseName(b.name).length - subSpotBaseName(a.name).length || a.slug.localeCompare(b.slug))[0];
}
