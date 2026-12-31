import type { FishingSpot } from "@/types";
import { fishingSpots } from "@/lib/data/spots";
import { extractMunicipality } from "@/lib/geo/municipality";
import { isUnofficialBan } from "@/lib/fishing-ban-label";
import {
  getSpotRestrictionSummary,
  RESTRICTION_LEVEL_ORDER,
  type SpotRestrictionSummary,
} from "@/lib/spot-restrictions";

export interface RestrictedSpotEntry {
  spot: Pick<FishingSpot, "slug" | "name" | "region">;
  /** 市区町村（「大分 佐賀関」のような地名で探す人のために表に出す）。住所から取れなければ null */
  municipality: string | null;
  restriction: SpotRestrictionSummary;
}

/**
 * 都道府県内で「釣り禁止・制限」の情報が登録されているスポット一覧。
 * 釣り禁止(全面→一部) → 禁止区域あり → 釣法の禁止 の順、同順位は名前順。
 */
export function getPrefectureRestrictedSpots(prefName: string): RestrictedSpotEntry[] {
  const entries: RestrictedSpotEntry[] = [];
  for (const spot of fishingSpots) {
    if (spot.region.prefecture !== prefName) continue;
    const restriction = getSpotRestrictionSummary(spot);
    if (!restriction) continue;
    entries.push({
      spot: { slug: spot.slug, name: spot.name, region: spot.region },
      municipality: extractMunicipality(spot.address, prefName),
      restriction,
    });
  }
  return entries.sort(
    (a, b) =>
      RESTRICTION_LEVEL_ORDER[a.restriction.level] - RESTRICTION_LEVEL_ORDER[b.restriction.level] ||
      a.spot.name.localeCompare(b.spot.name, "ja"),
  );
}

/** 市区町村ごとの件数（多い順、同数は表の並び順）。県別ルールページの「市区町村別の件数」に使う */
export function countRestrictedByMunicipality(entries: readonly Pick<RestrictedSpotEntry, "municipality">[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const { municipality } of entries) {
    if (municipality) counts.set(municipality, (counts.get(municipality) ?? 0) + 1);
  }
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}

export interface PrefectureBanCount {
  full: number;
  partial: number;
  /** full・partial のうち、公式の裏付けがまだ無いもの（basis: "unofficial"） */
  unconfirmed: number;
}

/** 県名ごとの釣り禁止（全面・一部）の登録数。登録の無い県は入らない。 */
export function countPrefectureBans(): Map<string, PrefectureBanCount> {
  const counts = new Map<string, PrefectureBanCount>();
  for (const { fishingBan, region } of fishingSpots) {
    if (!fishingBan) continue;
    const c = counts.get(region.prefecture) ?? { full: 0, partial: 0, unconfirmed: 0 };
    c[fishingBan.scope]++;
    if (isUnofficialBan(fishingBan)) c.unconfirmed++;
    counts.set(region.prefecture, c);
  }
  return counts;
}
