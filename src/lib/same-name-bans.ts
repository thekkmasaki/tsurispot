import type { FishingSpot } from "@/types";
import { haversineKm } from "@/lib/geo/distance";

/** 同じ場所の別ページとみなす距離（km） */
export const SAME_NAME_MAX_KM = 3;

/**
 * 禁止の登録がない釣り場のうち、同じ名前で始まる近くの釣り場に釣り禁止の情報があるものを返す。
 * 例: 「城ヶ島」（登録なし）→「城ヶ島岸壁」（一部禁止）。
 *
 * 「城ヶ島 釣り禁止」のように地名で探した人が、登録のないページだけを見て帰らないようにするため。
 * 名前が2文字以下のものは、無関係な釣り場に当たりやすいので対象にしない。
 */
export function findSameNameBans(spot: FishingSpot, all: readonly FishingSpot[], limit = 3): FishingSpot[] {
  if (spot.fishingBan || spot.isManagedPond) return [];
  const base = spot.name.replace(/[（(].*?[）)]/g, "").trim();
  if (base.length < 3) return [];
  return all
    .filter((s) => s.fishingBan && s.slug !== spot.slug && !s.isManagedPond && s.region.prefecture === spot.region.prefecture && s.name.startsWith(base))
    .map((s) => ({ s, km: haversineKm(spot.latitude, spot.longitude, s.latitude, s.longitude) }))
    .filter((e) => e.km <= SAME_NAME_MAX_KM)
    .sort((a, b) => a.km - b.km)
    .slice(0, limit)
    .map((e) => e.s);
}
