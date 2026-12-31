import type { FishingSpot } from "@/types";
import { haversineKm } from "@/lib/geo/distance";
import { isSitemapEligible } from "@/lib/seo-quality";
import { getUnverifiedAccessNotes } from "@/lib/spot-access-notes";
import { getSpotCategory } from "@/lib/spot-category";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

/** 代わりの釣り場として勧める範囲（km） */
export const BAN_ALTERNATIVE_MAX_KM = 40;
/** これより近い釣り場は、同じ港の別ページで同じ禁止がかかっているおそれがあるので勧めない（km） */
export const BAN_ALTERNATIVE_MIN_KM = 2;

export interface BanAlternative {
  spot: FishingSpot;
  distanceKm: number;
  /** 営業時間の登録がある施設（管理者がいて、釣りができることが前提の場所） */
  staffed: boolean;
}

/** 海上釣り堀は海の釣り場の代わりになる。川・湖の釣り堀と管理釣り場は代わりとして数えない */
function waterGroup(spot: FishingSpot): "sea" | "river" | "lake" | "pond" {
  if (spot.facilityKind === "kaijo") return "sea";
  const c = getSpotCategory(spot);
  return c === "sea" || c === "river" || c === "lake" ? c : "pond";
}

/** 勧めてよいか。釣り禁止・立入禁止に少しでも触れた情報がある釣り場は外す */
export function isSafeBanAlternative(spot: FishingSpot): boolean {
  if (spot.fishingBan || getUnverifiedAccessNotes(spot).length > 0) return false;
  if (getSpotRestrictionSummary(spot)?.level === "area") return false;
  return isSitemapEligible(spot);
}

/**
 * 釣り禁止の釣り場のページに出す「近くの釣り場」を選ぶ。
 * 選ぶ順: 手で選んだ代替（curatedSlugs）→ 管理者のいる施設を1つ → 近い場所。手で選んだ代替のあとは近い順に並べる。
 */
export function pickBanAlternatives(
  spot: FishingSpot,
  candidates: readonly FishingSpot[],
  limit = 3,
): BanAlternative[] {
  const group = waterGroup(spot);
  const curated = new Set(spot.fishingBan?.alternativeSpotSlugs ?? []);
  const entries = candidates
    .filter((c) => c.slug !== spot.slug && (curated.has(c.slug) || waterGroup(c) === group))
    .map((c) => ({
      spot: c,
      distanceKm: haversineKm(spot.latitude, spot.longitude, c.latitude, c.longitude),
      staffed: Boolean(c.managementInfo?.openingHours),
    }))
    .filter((e) => curated.has(e.spot.slug) || (e.distanceKm >= BAN_ALTERNATIVE_MIN_KM && e.distanceKm <= BAN_ALTERNATIVE_MAX_KM))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .filter((e) => isSafeBanAlternative(e.spot));

  const picked = entries.filter((e) => curated.has(e.spot.slug)).slice(0, limit);
  const add = (e: BanAlternative | undefined) => {
    if (e && picked.length < limit && !picked.includes(e)) picked.push(e);
  };
  if (!picked.some((e) => e.staffed)) add(entries.find((e) => e.staffed));
  entries.forEach(add);
  return picked.sort(
    (a, b) => Number(curated.has(b.spot.slug)) - Number(curated.has(a.spot.slug)) || a.distanceKm - b.distanceKm,
  );
}
