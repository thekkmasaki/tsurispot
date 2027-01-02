import type { CatchableFish, FishingSpot } from "@/types";
import { spotRankScore } from "@/lib/ranking-score";
import { isMonthInSeason } from "@/lib/spot-recent-catch";
import { isRecommendLast } from "./recommend-last";

/** 釣果週報に載った釣り場と、そこで釣れた魚 */
export interface RecentPickCatch {
  fish: string;
  /** 週報の公開日 YYYY-MM-DD */
  publishedAt: string;
}

export interface SeasonalPick {
  spot: FishingSpot;
  /** 今月が時期の魚（登録の順、重なりなし） */
  monthFish: CatchableFish[];
  recent: RecentPickCatch | null;
}

/**
 * トップの「今月おすすめの釣り場」。
 *
 * 以前は評価の高い順だけで選んでいたため、男女群島や鵜来島など、船で渡る上級者向けの磯が並んでいた（2027-01 の見直し）。
 *  - 上級者向けと、入れないと伝わる釣り場は出さない
 *  - 最近の釣果週報に載った釣り場を先に、そのあとは /ranking と同じ点数の順
 *  - 1つの県から1か所まで
 */
export function pickSeasonalSpots(
  spots: readonly FishingSpot[],
  month: number,
  recent: ReadonlyMap<string, RecentPickCatch>,
  isListed: (spot: FishingSpot, fishSlug: string) => boolean,
  limit = 6,
): SeasonalPick[] {
  const ranked = spots
    .filter((s) => s.difficulty !== "advanced" && !isRecommendLast(s.slug))
    .map((spot) => {
      const seen = new Set<string>();
      const monthFish = spot.catchableFish.filter((cf) => {
        if (seen.has(cf.fish.slug) || !isMonthInSeason(month, cf.monthStart, cf.monthEnd)) return false;
        if (!isListed(spot, cf.fish.slug)) return false;
        seen.add(cf.fish.slug);
        return true;
      });
      return { spot, monthFish, recent: recent.get(spot.slug) ?? null, score: spotRankScore(spot) };
    })
    .filter((x) => x.monthFish.length > 0)
    .sort((a, b) => Number(!!b.recent) - Number(!!a.recent) || b.score - a.score);

  const prefs = new Set<string>();
  const out: SeasonalPick[] = [];
  for (const { spot, monthFish, recent: r } of ranked) {
    if (prefs.has(spot.region.prefecture)) continue;
    prefs.add(spot.region.prefecture);
    out.push({ spot, monthFish, recent: r });
    if (out.length === limit) break;
  }
  return out;
}
