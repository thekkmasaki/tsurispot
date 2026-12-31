import { fishingSpots } from "@/lib/data/spots";
import type { FishingSpot } from "@/types";
import { inlandFisherySpotLinks } from "./index";
import type { SourcedText } from "./types";

/**
 * 県ごとの「川・湖の漁協の遊漁券がいらない釣り場」。
 *
 * 「遊漁券 いらない 川 ○○県」という検索に、一次情報で漁業権の区域の外と確かめた所だけで答える。
 * 「券なしで釣れる」と読めてしまう所は出さない: 全面釣り禁止、採捕が1年中禁止の区間がある所、
 * 一部の魚だけ遊漁券がいる所、管理者が釣りを控えるよう求めている所。
 */
const NOT_SIMPLY_FREE =
  /釣りはできません|1年中、(すべての魚の)?採捕|遊漁券が必要です|控えるように求めている場所です/;

export interface NoTicketGroup {
  /** 理由の先頭2文。禁漁期間などの細かい決まりは各釣り場のページに任せる */
  reason: SourcedText;
  spots: Pick<FishingSpot, "slug" | "name">[];
}

function headSentences(text: string, count = 2): string {
  return (text.match(/[^。]+。/g) ?? [text]).slice(0, count).join("");
}

export function getNoTicketGroups(prefName: string): NoTicketGroup[] {
  const groups = new Map<string, NoTicketGroup>();
  for (const spot of fishingSpots) {
    if (spot.region.prefecture !== prefName || spot.isManagedPond || spot.fishingBan?.scope === "full") continue;
    const link = inlandFisherySpotLinks[spot.slug];
    if (!link || !("outside" in link)) continue;
    if (NOT_SIMPLY_FREE.test(link.reason.text)) continue;
    const key = headSentences(link.reason.text);
    const group = groups.get(key) ?? { reason: { text: key, source: link.reason.source }, spots: [] };
    group.spots.push({ slug: spot.slug, name: spot.name });
    groups.set(key, group);
  }
  // 1つの理由で多くの釣り場が決まるもの（琵琶湖など）を先に出す
  return [...groups.values()].sort((a, b) => b.spots.length - a.spots.length);
}

/** 漁協の遊漁券がいると確かめた川・湖の数。いらない所が1つでもある県は 0（「すべて要る」と書かないため） */
export function countTicketOnlySpots(prefName: string): number {
  const links = fishingSpots
    .filter((s) => s.region.prefecture === prefName && !s.isManagedPond)
    .map((s) => inlandFisherySpotLinks[s.slug])
    .filter((l) => l !== undefined);
  return links.some((l) => "outside" in l) ? 0 : links.length;
}

/** 「すべて遊漁券がいる」と答えるのに足りる、確かめた釣り場の数 */
const MIN_CHECKED_FOR_NONE = 20;

/** FAQ の答え。答えられるだけの確認がない県は null */
export function buildNoTicketAnswer(prefName: string, groups: readonly NoTicketGroup[]): string | null {
  if (groups.length === 0) {
    const checked = countTicketOnlySpots(prefName);
    if (checked < MIN_CHECKED_FOR_NONE) return null;
    return `ツリスポが公的な資料で確かめた${prefName}の川と湖${checked}か所は、すべて漁協などの遊漁券（釣り券）がいる所でした。遊漁券がいらない所は、まだ見つかっていません。券がいるかどうかは魚の種類や区間でも変わるので、漁協か県に確かめてください。`;
  }
  const total = groups.reduce((n, g) => n + g.spots.length, 0);
  // 同じ理由の釣り場ばかり並ばないよう、理由ごとに1か所ずつ出す
  const names = groups.slice(0, 4).map((g) => g.spots[0].name);
  return `はい。ツリスポが公的な資料で確かめた範囲では、${prefName}に${total}か所あります（${names.join("、")}${total > names.length ? "など" : ""}）。川や湖の漁協の漁業権の区域に入っていない所です。同じ川でも上流は遊漁券が必要なことがあり、魚の種類で変わる所もあります。釣りの前に現地の掲示と県の案内を確かめてください。`;
}
