import type { CatchableFish } from "@/types";

/** 週報の行（この釣り場にリンクされたもの）のうち、魚ごとの欄に使う項目 */
export interface FishEntryCatch {
  fish: string;
  articleHref: string;
}

export interface FishEntry<T extends FishEntryCatch = FishEntryCatch> {
  slug: string;
  name: string;
  /** 「釣れる魚」に登録された行。同じ魚に釣り方が2つあれば2行 */
  rows: CatchableFish[];
  /** 「1月〜12月」は「一年中」、重なりのある期間はそのまま並べる */
  seasonText: string;
  peak: boolean;
  catches: T[];
}

/** ページ内リンク（#fish-aji）の id */
export function fishAnchorId(fishSlug: string): string {
  return `fish-${fishSlug}`;
}

export function seasonRangeText(start: number, end: number): string {
  if (start === end) return `${start}月`;
  const isWholeYear = (start === 1 && end === 12) || (end % 12) + 1 === start;
  return isWholeYear ? "一年中" : `${start}月〜${end}月`;
}

/**
 * 「釣れる魚」を魚ごとに1つの欄へまとめる（「沼津港のアジ」）。
 * 登録済みの時期・釣り方・時間帯と、この釣り場の日付つきの釣果だけを使い、文章は作り足さない。
 */
export function buildFishEntries<T extends FishEntryCatch>(
  catchableFish: readonly CatchableFish[],
  catches: readonly T[] = [],
  fishNamesOf: (cell: string) => string[] = (c) => [c],
  maxCatches = 2,
): FishEntry<T>[] {
  const bySlug = new Map<string, CatchableFish[]>();
  for (const cf of catchableFish) {
    const rows = bySlug.get(cf.fish.slug);
    if (rows) rows.push(cf);
    else bySlug.set(cf.fish.slug, [cf]);
  }
  return [...bySlug.entries()].map(([slug, rows]) => ({
    slug,
    name: rows[0].fish.name,
    rows,
    seasonText: [...new Set(rows.map((r) => seasonRangeText(r.monthStart, r.monthEnd)))].join("、"),
    peak: rows.some((r) => r.peakSeason),
    catches: catches.filter((c) => fishNamesOf(c.fish).includes(rows[0].fish.name)).slice(0, maxCatches),
  }));
}
