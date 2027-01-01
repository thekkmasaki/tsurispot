import type { FishingSpot } from "@/types";
import { banHeadlinesClosed } from "./ban-headlines-closed";
import { banHeadlinesOpen } from "./ban-headlines-open";

/**
 * 一部禁止の釣り場のバナーに出す見出し。「◯◯には釣り禁止区域があります」だけでは、どこがだめで、
 * どこなら釣りができるのかが分からないため、禁止の本文（reason）から1か所ずつ書いた。
 *
 * 本文が書き換わったら、古い見出しが残らないように、いつもの見出しへ自動で戻る（reasonKey で見分ける）。
 * 本文を直したときは、見出しを読み直し、banReasonKey(reason) で reasonKey も直すこと。
 *
 * 見出しのほかに最新の発表日も要る "azure-maiko" だけは、spot-ban-audit-1225.ts の登録に直接書いてある。
 */
export interface BanHeadline {
  slugs: string[];
  /** 見出しを書いたときの本文の目印（banReasonKey） */
  reasonKey: string;
  headline: string;
  /** 「釣りができる」と公式の案内にあり、禁止が一部だけの所の短いラベル。禁止の内容も必ず入れる */
  openLabel?: string;
}

/** 本文の目印（FNV-1a 32bit）。暗号ではなく、書き換わったことに気づくためのもの */
export function banReasonKey(reason: string): string {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(reason)) h = Math.imul(h ^ b, 0x01000193) >>> 0;
  return h.toString(16).padStart(8, "0");
}

export const banHeadlines: BanHeadline[] = [...banHeadlinesOpen, ...banHeadlinesClosed];

const bySlug = new Map(banHeadlines.flatMap((h) => h.slugs.map((slug) => [slug, h] as const)));

/** 公式で確かめた一部禁止にだけ見出しを付ける。全面禁止・未確認情報・見出しを直接書いた所（open）は変えない */
export function applyBanHeadlines(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const ban = spot.fishingBan;
    const h = bySlug.get(spot.slug);
    if (!ban || !h || ban.scope !== "partial" || ban.basis === "unofficial" || ban.open) return spot;
    if (banReasonKey(ban.reason) !== h.reasonKey) return spot;
    return {
      ...spot,
      fishingBan: h.openLabel
        ? { ...ban, open: { headline: h.headline, label: h.openLabel } }
        : { ...ban, headline: h.headline },
    };
  });
}
