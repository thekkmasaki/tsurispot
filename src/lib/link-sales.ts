/**
 * お問い合わせフォームに届く「相互リンク」営業の自動判定。
 *
 * 2026-11〜12 に届いた営業6件はすべて種別（category）が空欄で、
 * 本文に「相互リンク」や「お互い／相互 … リンク」の言い回しがあった。
 * 本物の問い合わせを誤って仕分けないよう、種別を選んだものは判定しない。
 */
export const LINK_SALES_CATEGORY = "営業（自動判定）";

export function isLinkSales(category: string, message: string): boolean {
  if (category) return false;
  const t = message.replace(/\s+/g, "");
  return /相互リンク|被リンク/.test(t) || (/相互|お互い/.test(t) && /リンク/.test(t));
}
