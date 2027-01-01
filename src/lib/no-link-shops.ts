/**
 * ページへのリンクと、内容の利用を断っている釣具店。出典にもリンク先にも使わない（2027-01-01 に規約を確認）。
 *
 * - イシグロ: 基本規約の第7条14号で、無断の複写とリンクを禁止している。店舗ページの公式サイトのリンク（shops の website）も載せない
 * - 釣具のポイント: リンクを禁じる条項は無いが、第9条・第12条で私的な利用に限り、情報の収集を目的とする行為を禁止している。店舗ページの公式サイトのリンクは載せてよい
 */
export const NO_LINK_SHOPS: readonly { host: string; name: string; /** 文字にこれがあれば、店の名前を足さない */ nameRe: RegExp }[] = [
  { host: "ishiguro-gr.com", name: "イシグロ", nameRe: /イシグロ/ },
  { host: "point-i.jp", name: "釣具のポイント", nameRe: /ポイント/ },
];

export function noLinkShopOf(url: string) {
  let host: string;
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    return undefined;
  }
  return NO_LINK_SHOPS.find((s) => host === s.host || host.endsWith(`.${s.host}`));
}

/**
 * 記事HTMLから、リンクを断っている店へのリンクだけを外す（文字は残す）。
 * 週報の出典は「12/23」のように日付だけのことがあるので、どの店の情報か分かるように名前を足す。
 * microCMS の本文そのものは変えず、表示のときに外す。
 */
export function unlinkNoLinkShops(html: string): string {
  if (!html) return html;
  return html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (whole, attrs: string, inner: string) => {
    const href = /\bhref\s*=\s*(["'])(.*?)\1/i.exec(attrs)?.[2];
    const shop = href ? noLinkShopOf(href) : undefined;
    if (!shop) return whole;
    const text = inner.replace(/<[^>]+>/g, "").trim();
    return text === "" || shop.nameRe.test(text) ? inner : `${shop.name} ${inner}`;
  });
}
