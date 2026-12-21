import { createHash } from "node:crypto";

/**
 * 釣果投稿の二重送信防止（同じ内容の投稿を一定時間だけ弾く）。
 *
 * 2026-12 の実態: 5月以降の投稿27件のうち、同じ人・同じ釣り場・同じ魚・同じ日付・同じコメントの
 * 「まったく同じ投稿」が2組あった（3分差・2時間40分差）。どちらもサイトに2件並んで表示されていた。
 *
 * 判定は「投稿者・釣り場・魚・釣った日・コメント・サイズ・釣法」の一致。写真は再アップロードで
 * URL が変わるため含めない。どれか1つでも違えば別の投稿として通す（訂正の再投稿は止めない）。
 */

/** 同じ内容を弾く期間（秒）。2時間40分差の重複も拾えるよう24時間 */
export const CATCH_DEDUP_WINDOW_SECONDS = 24 * 60 * 60;

/** 全角半角・連続空白・前後の空白の違いを吸収する */
export function normalizeForDedup(s: string | undefined | null): string {
  return (s ?? "").normalize("NFKC").replace(/\s+/g, " ").trim();
}

export interface CatchDedupInput {
  /** ログイン済みは tsuriId、匿名はニックネーム */
  tsuriId?: string;
  userName: string;
  spotSlug: string;
  fishName: string;
  date: string;
  comment: string;
  sizeCm?: number;
  method?: string;
}

export function catchFingerprint(input: CatchDedupInput): string {
  const owner = input.tsuriId ? `u:${input.tsuriId}` : `a:${normalizeForDedup(input.userName)}`;
  const parts = [
    owner,
    input.spotSlug,
    normalizeForDedup(input.fishName),
    input.date,
    normalizeForDedup(input.comment),
    input.sizeCm ?? "",
    input.method ?? "",
  ];
  return createHash("sha256").update(JSON.stringify(parts)).digest("hex").slice(0, 32);
}

export const DUPLICATE_CATCH_ERROR =
  "同じ内容の釣果はすでに投稿されています。ページを更新すると表示されます。";
