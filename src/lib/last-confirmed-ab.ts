/**
 * 「最終確認の月」の表示の比較（ページ単位の分割テスト）
 *
 * 釣れる魚に「最終確認 2026年12月」「目安」を出すページを半分にして、1訪問あたりの閲覧ページ数と
 * 検索のクリックを比べる。spot-layout-ab.ts（2026-11-14〜）がまだ動いているので、
 * 分け方をそれと無関係にしてある（あちらは slug の文字数の偶奇、こちらは3文字目）。
 * どちらの群にも新旧レイアウトが半々に入るため、2つの比較を同時に読める。
 *
 * slug 単位で分ける理由・群の差の打ち消し方（導入前後の変化率の差）は spot-layout-ab.ts と同じ。
 */
export type LastConfirmedRollout = "off" | "half" | "all";

/** 比較が終わったら "all"（全ページに出す）か "off"（やめる）にする */
const ROLLOUT: LastConfirmedRollout = "half";

/** GA4 で表示ありの群を絞り込む pagePath 正規表現（RE2） */
export const LAST_CONFIRMED_ON_PATH_REGEX = "^/spots/..[a-k]";
/** GA4 で表示なしの群を絞り込む pagePath 正規表現（RE2） */
export const LAST_CONFIRMED_OFF_PATH_REGEX = "^/spots/..[^a-k]";

export function showsLastConfirmed(slug: string, rollout: LastConfirmedRollout = ROLLOUT): boolean {
  if (rollout !== "half") return rollout === "all";
  return /^..[a-k]/.test(slug);
}
