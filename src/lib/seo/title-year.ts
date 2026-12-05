/**
 * title / OGP に入れる「【YYYY年版】」などの年号を日本時間で返す。
 *
 * 年号を文字列で直書きすると、年が変わった瞬間に検索結果で「去年の情報」に見え CTR を落とす。
 * データから自動生成している一覧ページ（中身が常に最新のもの）だけで使う。
 * 手書きの記事・ガイドは中身を更新しないまま年だけ進めると実態と合わないため、ここでは扱わない。
 *
 * サーバーは UTC で動くため、getFullYear() だと 1/1 0:00〜9:00（JST）の間だけ前年になる。
 */
export function getTitleYearJst(now: Date = new Date()): number {
  const year = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
  }).format(now);
  return Number(year);
}
