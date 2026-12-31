import type { RestrictedSpotEntry } from "@/lib/data/prefecture-restricted-spots";

/**
 * 県別ルールページ（/fishing-rules/[prefecture]）の title・H1・description で使う
 * 「釣り禁止・制限 ○ヶ所」の文言。
 *
 * 背景（2026-12-31 の順位比較）: 「神奈川 釣り禁止 漁港」「兵庫県 釣り禁止 場所」で競合に負けていた。
 * 神奈川は 40 か所の情報をページに載せているのに、検索結果の説明には県の海面ルールの
 * 「4件」しか出ていなかった。件数は必ずページの表と同じデータ
 * （getPrefectureRestrictedSpots）から数え、手で書かない。
 */

/** これ未満の県は「これだけしか無い」と誤解されやすいので、件数を title に出さない */
export const MIN_RESTRICTED_FOR_COUNT = 5;

export function showsRestrictedCount(hasSea: boolean, restricted: readonly unknown[]): boolean {
  return hasSea && restricted.length >= MIN_RESTRICTED_FOR_COUNT;
}

/** 件数を出す県の title。件数を出さない県は null（呼び出し側が従来の title を使う） */
export function buildRestrictedCountTitle(
  prefName: string,
  hasSea: boolean,
  restricted: readonly unknown[],
): string | null {
  if (!showsRestrictedCount(hasSea, restricted)) return null;
  return `${prefName}の釣り禁止・制限${restricted.length}ヶ所一覧｜禁漁期間・タコ・漁業権のルール`;
}

/** 件数を出す県の H1。件数を出さない県は null */
export function buildRestrictedCountHeading(
  prefName: string,
  hasSea: boolean,
  restricted: readonly unknown[],
): string | null {
  if (!showsRestrictedCount(hasSea, restricted)) return null;
  return `${prefName}の釣り禁止・制限${restricted.length}ヶ所と釣りルール`;
}

/**
 * description の1文目。並び順は表と同じ（全面禁止 → 一部禁止 → 区域 → 釣り方）で、先頭から最大3件の名前を出す。
 */
export function buildRestrictedCountSentence(
  prefName: string,
  hasSea: boolean,
  restricted: readonly Pick<RestrictedSpotEntry, "spot">[],
): string | null {
  if (!showsRestrictedCount(hasSea, restricted)) return null;
  const names: string[] = [];
  for (const { spot } of restricted.slice(0, 3)) {
    // 1件目は必ず出し、2件目以降は合計24字までにする
    if (names.length > 0 && [...names, spot.name].join("・").length > 24) break;
    names.push(spot.name);
  }
  return `${prefName}で釣り禁止・制限の情報がある釣り場${restricted.length}ヶ所（${names.join("・")}など）を一覧で掲載。`;
}
