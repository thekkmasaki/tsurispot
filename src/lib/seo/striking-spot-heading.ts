import type { FishingSpot } from "@/types";
import { strikingSpots } from "@/lib/data/striking-spots";
import { banShortLabel } from "@/lib/fishing-ban-label";
import { buildSpotTitle, TITLE_MAX } from "@/lib/utils/seo";

/**
 * 「あと一歩」の釣り場（striking-spots.ts）だけの title と H1。
 *
 * 2026-12-31 の順位比較で、釣り場名の検索では競合に負けることが多かった。該当ページは
 * - 名前が市町村名から始まり、検索語（「御来屋漁港」など）が先頭に来ない
 * - H1 が「カレイ・イワシ が 投げ釣り で釣れる漁港」のように途切れて見え、検索結果でも題名に使われる
 * という状態だったため、検索される名前から始まる短い形にそろえて効果を測る。
 *
 * まず striking-spots.ts の釣り場だけで試し、4週間後に順位を比べてから広げるか決める。
 * 全面釣り禁止は「釣れる魚」を出さない従来の title を使うので対象外（null を返す）。
 */
/** 2026-12-31 の時点で狙った語の1位。題名を変えて落とすおそれのほうが大きいので触らない */
const KEEP_CURRENT_TITLE = new Set(["akashi-shinhato"]);

/**
 * 一部禁止なのに題名でそれが分からず、検索結果に多く出てもクリックされにくい釣り場
 * （Search Console 2026-09-30〜12-29: 表示2,000以上・CTR4%未満）。題名だけで「一部区域が禁止」と分かるようにして試す。
 * 理由の推測なので、この8か所だけで4週間後に比べてから広げるか決める。H1 は変えない。
 */
export const PARTIAL_BAN_TITLE_TRIAL = new Set([
  "tsuruga-shinko-fukui",
  "chiba-port-chuo-futo",
  "nata-port-breakwater",
  "hakozaki-futou-a12",
  "rokko-island-marine-park",
  "kashimanada-surf",
  "nogi-gyokou-itoshima-w6",
  "futami-jinkoutou",
]);

const strikingBySlug = new Map(strikingSpots.map((s) => [s.slug, s]));

type HeadingSpot = Pick<FishingSpot, "slug" | "name" | "catchableFish" | "hasParking" | "fishingBan" | "isManagedPond">;

/** 題名の先頭に置く名前。対象外の釣り場は null */
export function getStrikingSpotLabel(spot: HeadingSpot): string | null {
  const entry = strikingBySlug.get(spot.slug);
  if (!entry || KEEP_CURRENT_TITLE.has(spot.slug) || spot.isManagedPond || spot.fishingBan?.scope === "full" || spot.catchableFish.length === 0) return null;
  return entry.searchName ?? spot.name;
}

export function buildStrikingSpotTitle(
  spot: HeadingSpot,
  latestCatch?: Parameters<typeof buildSpotTitle>[1],
): string | null {
  const label = getStrikingSpotLabel(spot);
  if (!label) {
    if (!latestCatch && spot.fishingBan?.scope === "partial" && PARTIAL_BAN_TITLE_TRIAL.has(spot.slug)) {
      const head = `${spot.name}の釣果・釣り情報`;
      const full = `${head}｜${banShortLabel(spot.fishingBan)}・釣れる魚${spot.catchableFish.length}種`;
      return full.length <= TITLE_MAX ? full : `${head}｜${banShortLabel(spot.fishingBan)}`;
    }
    return null;
  }
  // 実在する最新釣果があるときは、これまでどおり日付・件数を見せる（名前だけそろえる）
  if (latestCatch) return buildSpotTitle({ ...spot, name: label }, latestCatch);
  const fish = `釣れる魚${spot.catchableFish.length}種`;
  const head = `${label}の釣り・釣果`;
  const full = spot.fishingBan
    ? `${head}｜${banShortLabel(spot.fishingBan)}・${fish}`
    : `${head}｜${fish}と時期・${spot.hasParking ? "駐車場" : "アクセス"}`;
  return full.length <= TITLE_MAX ? full : head;
}

/**
 * 公開情報で確かめた釣果があり、一部禁止でもある釣り場の題名。日付・魚と並べて禁止も必ず見せる
 * （「最新釣果」だけだと、立入禁止の場所でも釣ってよいように読めるため）。対象外は null。
 */
export function buildPublicCatchTitle(
  spot: HeadingSpot,
  latestCatch: { latestDate: string; count: number; fishNames: string[]; publicCount: number } | null,
): string | null {
  if (!latestCatch?.publicCount || spot.fishingBan?.scope !== "partial") return null;
  const [, m, d] = latestCatch.latestDate.split("-").map(Number);
  const head = `${getStrikingSpotLabel(spot) ?? spot.name}の最新釣果【${m}/${d}・${latestCatch.count}件】`;
  const ban = banShortLabel(spot.fishingBan);
  const candidates = [2, 1, 0].map((n) => `${head}${latestCatch.fishNames.slice(0, n).join("・")}｜${ban}`);
  return candidates.find((t) => t.length <= TITLE_MAX) ?? null;
}

/** H1 の主部と補足。補足は空白で区切らず1つの文字列にする（検索結果で途切れて見えないように） */
export function buildStrikingSpotHeading(
  spot: HeadingSpot & Pick<FishingSpot, "region">,
): { main: string; sub: string } | null {
  const label = getStrikingSpotLabel(spot);
  if (!label) return null;
  const top = spot.catchableFish
    .slice(0, 2)
    .map((cf) => cf.fish.name)
    .join("・");
  return {
    main: `${label}の釣り・釣果`,
    sub: `${spot.region.prefecture}｜${top}など${spot.catchableFish.length}種`,
  };
}
