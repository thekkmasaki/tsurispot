import type { CatchableFish, FishingSpot } from "@/types";
import { isRecommendLast } from "./recommend-last";

/** 同じ魚が2行以上（釣り方や時期ちがい）登録されていても、1種として数える */
export function uniqueFish(catches: readonly CatchableFish[]): CatchableFish[] {
  const seen = new Set<string>();
  return catches.filter((cf) => {
    if (seen.has(cf.fish.slug)) return false;
    seen.add(cf.fish.slug);
    return true;
  });
}

interface Candidate {
  spot: Pick<FishingSpot, "slug" | "rating" | "isManagedPond">;
  /** このページの条件（釣り方・月・魚）に合う登録 */
  catches: readonly CatchableFish[];
}

/**
 * おすすめの並び。入れないと伝わる釣り場はいつも最後。あとは合う魚の種類、評価の順。
 * evidenceFirst（時期を確かめたページ）では、釣果の出典がある魚の種類が多い釣り場を先にする。
 */
export function compareRecommend(a: Candidate, b: Candidate, evidenceFirst = false): number {
  const last = Number(isRecommendLast(a.spot.slug)) - Number(isRecommendLast(b.spot.slug));
  if (last !== 0) return last;
  if (evidenceFirst) {
    const proven = (c: Candidate) => uniqueFish(c.catches.filter((cf) => cf.source)).length;
    const diff = proven(b) - proven(a);
    if (diff !== 0) return diff;
  }
  return uniqueFish(b.catches).length - uniqueFish(a.catches).length || b.spot.rating - a.spot.rating;
}

/**
 * 「◯◯県の12月の釣り」のページの並び。確かめたページでは、自然の釣り場を釣り堀・管理釣り場より先にする。
 * 釣り堀は放した魚が一年中いるので、魚の種類の数で比べると、その月に岸から釣れる所より上に来てしまう。
 */
export function compareMonthRecommend(a: Candidate, b: Candidate, checked = false): number {
  const pond = checked ? Number(a.spot.isManagedPond ?? false) - Number(b.spot.isManagedPond ?? false) : 0;
  return pond || compareRecommend(a, b, checked);
}
