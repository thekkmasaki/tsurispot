import type { CatchableFish, FishingSpot } from "@/types";
import { getLastConfirmedMonths, weeklyRowFishNames } from "@/lib/data/last-confirmed-catch";
import { spotCatchVerificationFixes } from "@/lib/data/spot-catch-verification";
import { spotWeeklyEvidenceFixes } from "@/lib/data/spot-weekly-evidence-fixes";
import { isFullyBanned } from "@/lib/full-ban";
import type { SpotWeeklyCatchRow } from "@/lib/spot-catch-summary";
import { buildFishEntries, type FishEntry } from "@/lib/spot-fish-entries";

export interface FishRecordEntry extends FishEntry<SpotWeeklyCatchRow> {
  /** いちばん新しい釣果の月 YYYY-MM */
  latestMonth: string;
  /** 日付つきの釣果があった月（1〜12、重複なし）。分からなければ latestMonth の月だけ */
  recordedMonths: number[];
}

/**
 * 「釣れる魚」を、この釣り場の日付つきの釣果で確かめられた魚と、それ以外に分ける。
 * 登録の7割ほどは釣果の裏付けがなく、時期・釣り方の文が何百か所でも同じになる。
 * そのまま見出しを付けると中身のない文が増えるだけなので、見出しは前者だけに付ける。
 */
export function splitFishByRecord(
  spot: Pick<FishingSpot, "slug" | "catchableFish" | "isManagedPond" | "fishingBan">,
  weeklyRows: readonly SpotWeeklyCatchRow[] = [],
): { entries: FishRecordEntry[]; rest: CatchableFish[] } {
  if (spot.isManagedPond || isFullyBanned(spot)) return { entries: [], rest: spot.catchableFish };
  const latest = getLastConfirmedMonths(spot.slug, spot.catchableFish, weeklyRows);
  const fixes = [...(spotCatchVerificationFixes[spot.slug] ?? []), ...(spotWeeklyEvidenceFixes[spot.slug] ?? [])];
  const entries = buildFishEntries(spot.catchableFish.filter((cf) => latest.has(cf.fish.slug)), weeklyRows, weeklyRowFishNames).map((e) => {
    const latestMonth = latest.get(e.slug)!;
    const months = new Set([Number(latestMonth.slice(5)), ...fixes.filter((f) => f.fish === e.slug).flatMap((f) => f.months)]);
    return { ...e, latestMonth, recordedMonths: [...months].sort((a, b) => a - b) };
  });
  return { entries, rest: spot.catchableFish.filter((cf) => !latest.has(cf.fish.slug)) };
}
