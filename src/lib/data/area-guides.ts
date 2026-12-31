/**
 * サーバー専用: 地域の呼び名ページ（/area-guide/[slug]）の一覧用データ。
 *
 * 2026-12-31 作り直し: 以前は県名だけで釣り場を拾っていたため、「湘南」のページに芦ノ湖や三浦の磯が並び、
 * 「房総半島」と「千葉」、「湘南・相模湾」と「湘南・西湘」が同じ中身になっていた。
 * 範囲は area-name-defs.ts（市町村）、釣り場と集計は area-regions.ts が持ち、ここは県ページ・llms.txt・
 * トップの近場のおすすめなど、一覧で使う形に詰め替えるだけ。魚と時期はすべて掲載データから計算する。
 */
import { AREA_NAME_DEFS } from "./area-name-defs";
import { areaDisplayName, getAreaRegion } from "./area-regions";

export interface AreaGuide {
  slug: string;
  /** 「湘南・三浦（相模湾）」 */
  name: string;
  description: string;
  prefectures: string[];
  /** 掲載データで釣れる魚が多い月 */
  bestSeason: string;
  mainFish: string[];
  /** 釣りができる釣り場の数（全面禁止を除く） */
  spotCount: number;
  isHub: boolean;
}

export const areaGuides: AreaGuide[] = AREA_NAME_DEFS.map((def) => {
  const region = getAreaRegion(def.slug)!;
  return {
    slug: def.slug,
    name: areaDisplayName(def),
    description: def.range,
    prefectures: region.prefectures,
    bestSeason: region.bestMonths,
    mainFish: region.fishCalendar.slice(0, 5).map((f) => f.name),
    spotCount: region.spots.length,
    isHub: def.kind === "hub",
  };
});
