/**
 * スポット×魚種の「最後に釣果が確認された月」。サーバー専用。
 *
 * 1. generated/last-confirmed-catch.json … 全スポット見直しの記録と過去の釣果週報から作った月
 *    （scripts/catch-evidence/build-last-confirmed.ts。数えない記録の規則は catch-evidence/last-confirmed.ts）
 * 2. 直近の釣果週報で、このスポットにリンクされた行（週報が出るたびに自動で新しくなる）
 *
 * 利用者の釣果投稿は、編集部が内容を確かめていないので数えない（ページには別に件数と投稿を出している）。
 */
import type { CatchableFish } from "@/types";
import generated from "./generated/last-confirmed-catch.json";

const MONTHS: Readonly<Record<string, Readonly<Record<string, string>>>> = generated.months;

export interface WeeklyRowForConfirm {
  /** 魚種セル（例「タチウオ・カマス・豆アジ（15cm）」） */
  fish: string;
  /** 例 /blog/chouka-shuho-akashi-kobe-2026-12-week2 */
  articleHref: string;
}

/** 週報の行の魚名。部分一致だと「シマアジ」が「アジ」に当たるので、区切って完全一致で見る */
export function weeklyRowFishNames(cell: string): string[] {
  return cell
    .replace(/[（(][^）)]*[）)]/g, "")
    .split(/[・、,，/／\s]+/)
    .map((n) => n.trim())
    .filter(Boolean);
}

/** fish.slug → YYYY-MM。記録の無い魚は入らない */
export function getLastConfirmedMonths(
  slug: string,
  catchableFish: readonly Pick<CatchableFish, "fish">[],
  weeklyRows: readonly WeeklyRowForConfirm[] = [],
): Map<string, string> {
  const out = new Map<string, string>();
  const base = MONTHS[slug] ?? {};
  for (const { fish } of catchableFish) {
    if (base[fish.slug]) out.set(fish.slug, base[fish.slug]);
    for (const row of weeklyRows) {
      const month = /-(20\d{2}-(?:0[1-9]|1[0-2]))-week\d/.exec(row.articleHref)?.[1];
      if (!month || !weeklyRowFishNames(row.fish).includes(fish.name)) continue;
      if (month > (out.get(fish.slug) ?? "")) out.set(fish.slug, month);
    }
  }
  return out;
}

/** "2026-12" → "2026年12月" */
export function formatConfirmedMonth(month: string): string {
  const [y, m] = month.split("-");
  return `${y}年${Number(m)}月`;
}
