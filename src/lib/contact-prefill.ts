/** /contact のURLのパラメータから、最初に入れておく種別と本文を決める（純関数） */
export interface ContactPrefill {
  category?: string;
  message?: string;
}

/**
 * /contact へのリンク先を作る。引き継ぐ値は `?` ではなく `#` の後ろに置く。
 *
 * 釣り場ごとに `/contact?category=…&spot=…` を張っていたため、中身が同じURLが釣り場の数だけでき、
 * GSC「クロール済み - インデックス未登録」の見られる例1,000件のうち848件を占めていた（2026-12-31）。
 * Google は `#` より後ろを別のURLとして扱わないので、これで全部が /contact の1ページにまとまる。
 * robots.txt では塞がない: すでに知られたURLの canonical（/contact）を読めなくなるため。
 */
export function contactHref(params: Record<string, string>): string {
  return `/contact#${new URLSearchParams(params).toString()}`;
}

/** 開いたURLから引き継ぐ値を読む。`?` の形の古いリンク（共有・ブックマーク）も使えるようにしておく */
export function readContactParams(search: string, hash: string): URLSearchParams {
  const fromHash = hash.replace(/^#/, "");
  return new URLSearchParams(fromHash.includes("=") ? fromHash : search);
}

const SLUG_RE = /^[a-z0-9-]{1,100}$/;

export function getContactPrefill(params: URLSearchParams): ContactPrefill {
  const from = params.get("from");
  if (from === "partner") return { category: "partner" };

  // 釣果投稿(/post)で見つからなかった釣り場の追加リクエスト導線。検索語を本文に引き継ぐ
  if (from === "spot-request") {
    const q = params.get("q")?.trim().slice(0, 100);
    return {
      category: "spot-request",
      message: q
        ? `追加してほしい釣り場: ${q}\n\n（場所の目印・住所・釣れる魚など、わかる範囲で教えてください）`
        : undefined,
    };
  }

  // 釣り場ページからの連絡。どの釣り場かが抜けないよう、ページのURLを本文に入れておく
  const spot = params.get("spot") ?? "";
  const page = SLUG_RE.test(spot) ? `対象のページ: https://tsurispot.com/spots/${spot}\n` : "";
  if (from === "facility") {
    return {
      category: "facility-update",
      message: `${page}施設名とご担当者名: \n直してほしい内容（料金・営業時間・定休日・釣ってよい場所・写真など）: \n公式ページや告知のURL（あれば）: \n`,
    };
  }
  if (params.get("category") === "spot-correction") {
    return { category: "spot-correction", message: page ? `${page}直してほしい内容: \n` : undefined };
  }
  return {};
}
