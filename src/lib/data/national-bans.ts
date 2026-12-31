import type { FishingBan, FishingSpot } from "@/types";
import { banShortLabel, isUnofficialBan } from "@/lib/fishing-ban-label";
import { prefectures } from "@/lib/data/prefectures";
import { fishingSpots } from "@/lib/data/spots";

/** 釣り禁止の登録がある釣り場の全国集計（/fishing-bans と、引用用の CSV で共用） */
export interface BannedSpot {
  slug: string;
  name: string;
  prefecture: string;
  areaName: string;
  label: string;
  scope: FishingBan["scope"];
  unofficial: boolean;
  confirmedAt: string;
}

export interface PrefectureBanCount {
  slug: string;
  name: string;
  /** 掲載している釣り場の数 */
  spots: number;
  full: number;
  partial: number;
  /** full + partial のうち、公式の公表を確認できていないもの */
  unofficial: number;
}

type BanInput = Pick<FishingSpot, "slug" | "name" | "region" | "fishingBan">;

export function toBannedSpots(spots: readonly BanInput[]): BannedSpot[] {
  return spots.flatMap((s) =>
    s.fishingBan
      ? [
          {
            slug: s.slug,
            name: s.name,
            prefecture: s.region.prefecture,
            areaName: s.region.areaName,
            label: banShortLabel(s.fishingBan),
            scope: s.fishingBan.scope,
            unofficial: isUnofficialBan(s.fishingBan),
            confirmedAt: s.fishingBan.confirmedAt,
          },
        ]
      : [],
  );
}

export const bannedSpots: BannedSpot[] = toBannedSpots(fishingSpots);

export function getPrefectureBanCounts(): PrefectureBanCount[] {
  return prefectures.map((p) => {
    const banned = bannedSpots.filter((s) => s.prefecture === p.name);
    return {
      slug: p.slug,
      name: p.name,
      spots: fishingSpots.filter((s) => s.region.prefecture === p.name).length,
      full: banned.filter((s) => s.scope === "full").length,
      partial: banned.filter((s) => s.scope === "partial").length,
      unofficial: banned.filter((s) => s.unofficial).length,
    };
  });
}

/** 新しく確認した順。同じ日は全面禁止を先に、次に県の並び順 */
export function getRecentlyConfirmedBans(limit: number): BannedSpot[] {
  const order = new Map(prefectures.map((p, i) => [p.name, i]));
  return [...bannedSpots]
    .sort(
      (a, b) =>
        b.confirmedAt.localeCompare(a.confirmedAt) ||
        Number(b.scope === "full") - Number(a.scope === "full") ||
        (order.get(a.prefecture) ?? 99) - (order.get(b.prefecture) ?? 99),
    )
    .slice(0, limit);
}

/** 登録のうち、いちばん新しい確認日 */
export function getLatestConfirmedAt(): string {
  return bannedSpots.reduce((max, s) => (s.confirmedAt > max ? s.confirmedAt : max), "");
}

/** 都道府県ごとの件数だけの CSV（釣り場ごとの中身は各ページで見てもらう） */
export function buildPrefectureBanCsv(): string {
  const rows = getPrefectureBanCounts().map((c) => [c.name, c.spots, c.full, c.partial, c.unofficial]);
  const header = ["都道府県", "掲載している釣り場", "全面禁止", "一部禁止", "禁止のうち公式の公表が未確認"];
  // Excel で文字化けしないよう BOM を付ける
  return "\uFEFF" + [header, ...rows].map((r) => r.join(",")).join("\r\n") + "\r\n";
}
