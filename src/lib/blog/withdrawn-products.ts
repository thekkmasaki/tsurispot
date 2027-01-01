/**
 * 紹介をやめた商品（回収の対象を含む型番など）を、記事の HTML から外す。
 *
 * microCMS の記事は GitHub の外にあり、コードの商品データを直しても古いリンクが残る。
 * 描画の直前にここで外せば、記事側を1本ずつ書き換えなくても紹介が止まる。
 *
 * Anker Power Bank (10000mAh, 22.5W) 型番 A1257:
 *   2025年6月26日までに販売された一部が回収の対象で、火災の事故も報告されている。
 *   対象かどうかは製造番号でしか分からないため、型番ごと紹介をやめた。
 *   - メーカー: https://corp.ankerjapan.com/news/555
 *   - 消費者庁: https://www.recall.caa.go.jp/result/detail.php?rcl=00000034018
 *
 * 代わりの Anker Nano Power Bank 型番 A1638 は、上の案内にも、2025年10月の回収
 * （https://corp.ankerjapan.com/news/579）の対象型番にも入っていない（2027-01-01 に確認）。
 */
export const WITHDRAWN_LINKS = ["amzn.to/4s3kDvE", "amzn.to/4s2zhmT", "B0CQX67KTW"] as const;

export function isWithdrawnLink(url: string): boolean {
  return WITHDRAWN_LINKS.some((w) => url.includes(w));
}

const ANCHOR = /<a\b[^>]*>[\s\S]*?<\/a>/gi;

function hrefOf(anchor: string): string {
  return /\bhref\s*=\s*(["'])(.*?)\1/i.exec(anchor)?.[2] ?? "";
}

/** 紹介をやめた商品だけの囲みは丸ごと消し、文中のリンクは文字だけ残す */
export function removeWithdrawnProducts(html: string): string {
  if (!html || !isWithdrawnLink(html)) return html;
  const withoutBoxes = html.replace(/<div\b[^>]*>(?:(?!<\/?div\b)[\s\S])*<\/div>\s*/gi, (box) => {
    const links = (box.match(ANCHOR) ?? []).map(hrefOf);
    // 長い本文の囲みを消さないよう、商品紹介の囲み（短く、リンクがその商品だけ）に限る
    return box.length < 1200 && links.length > 0 && links.every(isWithdrawnLink) ? "" : box;
  });
  return withoutBoxes.replace(ANCHOR, (a) =>
    isWithdrawnLink(hrefOf(a)) ? a.replace(/^<a\b[^>]*>|<\/a>$/gi, "").replace(/\s*→\s*$/, "") : a,
  );
}
