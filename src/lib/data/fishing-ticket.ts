// next.config.ts（→ spots.ts）から読まれるため相対パスで書く
import type { FishingSpot } from "../../types";
import { getSpotInlandFishery, type InlandFisheryCoop } from "./inland-fishery";

/**
 * 川・湖の釣り場の「無料」を、遊漁券の案内に置き換える。
 *
 * 2026-12-25 点検: 本栖湖・山中湖など、漁協の遊漁券が必要な湖や川に「無料」のバッジが出ていた。
 * 元データの isFree は「入場料がない」という意味で付けられたもので、遊漁券のことは考えられていない。
 * 画面・検索条件・MCP・構造化データはどれも isFree を見ているため、統合データの段階で直す。
 *
 * - "required": 遊漁券が必要と確かめられた場所（漁協データ・ルール・公的な案内・日券の料金の記載がある）
 * - "check":    必要な可能性が高いが、管轄の漁協を確かめられていない場所。必要とは言い切らず確認を促す
 * - undefined:  対象外（海・管理釣り場・遊漁券が不要と分かっている場所・判断材料がない場所）。「無料」のまま
 */
export type FishingTicketStatus = NonNullable<FishingSpot["fishingTicket"]>;

/**
 * 漁協の遊漁規則があると確かめた湖（2026-12-25 確認）。
 * 出典: 山梨県の漁場図・遊漁規則の一覧 https://www.pref.yamanashi.jp/shokusui/gyojyouzuyuugyokisoku.html
 */
const CONFIRMED_LAKES: Record<string, string> = {
  motosuko6: "本栖湖漁業協同組合",
  yamanakako6: "山中湖漁業協同組合",
  "yamanakako-asahigaoka-wand-a13": "山中湖漁業協同組合",
  saiko6: "西湖漁業協同組合",
  "saiko-nenba-hama-a13": "西湖漁業協同組合",
  shojiko6: "精進湖漁業協同組合",
  "shojiko-kodaki-fuji-a13": "精進湖漁業協同組合",
};

/** 川・湖の漁協が増やしていて、遊漁券の対象になることが多い魚 */
const TICKET_FISH = new Set([
  "アユ", "ヤマメ", "イワナ", "アマゴ", "ニジマス", "ワカサギ", "ヒメマス", "サクラマス", "サツキマス", "ブラウントラウト",
]);

/** 琵琶湖（竿釣りは遊漁券なし）と、漁業権のない川が多い北海道は、確かめられた場所だけを対象にする */
const PREFECTURES_WITHOUT_GUESS = new Set(["滋賀県", "北海道"]);

const TICKET_PRICE = /遊漁券[^。]{0,6}日券[^。]{0,4}\d/;

function ownText(spot: FishingSpot): string {
  return [spot.description, spot.feeDetail, ...(spot.rules?.otherRules ?? []), ...(spot.safetyNotes ?? [])]
    .filter(Boolean)
    .join("。");
}

export function getFishingTicketStatus(spot: FishingSpot): FishingTicketStatus | undefined {
  if (spot.isManagedPond) return undefined;
  if (spot.spotType !== "river" && spot.spotType !== "lake") return undefined;

  const fishery = getSpotInlandFishery(spot.slug);
  if (fishery?.kind === "coop") return "required";
  if (!spot.isFree || fishery?.kind === "outside") return undefined;
  if (CONFIRMED_LAKES[spot.slug]) return "required";

  if (spot.rules?.fishingLicenseRequired === true) return "required";
  if (spot.rules?.fishingLicenseRequired === false) return undefined;

  const text = ownText(spot);
  if (/遊漁券(は|が)?不要/.test(text)) return undefined;

  // 河口は海の魚だけを狙うなら遊漁券がいらない場所が多いので、料金の記載があっても言い切らない
  const isRiverMouth = /河口(?!湖)/.test(spot.name);
  if (TICKET_PRICE.test(spot.feeDetail ?? "")) return isRiverMouth ? "check" : "required";
  if (isRiverMouth || PREFECTURES_WITHOUT_GUESS.has(spot.region.prefecture)) return undefined;

  if (/遊漁券が必要な場合が多い/.test(text)) return "check";
  return spot.catchableFish.some((cf) => TICKET_FISH.has(cf.fish.name)) ? "check" : undefined;
}

/** 「アユ 日券（竿釣）」→「アユ（竿釣）3,000円」 */
function dayTickets(coop: InlandFisheryCoop): string {
  return coop.fees
    .filter((f) => f.label.includes("日券"))
    .map((f) => `${f.label.replace(/ ?日券/, "")} ${f.price}`.trim())
    .join("、");
}

function ticketFeeDetail(spot: FishingSpot, status: FishingTicketStatus): string {
  const fishery = getSpotInlandFishery(spot.slug);
  // 元データの料金は出典がなく、存在しない漁協の名前や「無料」もあった。
  // 規則で確かめた漁協の料金があるときはそちらを出す（漁協の料金を年つきで書き直した文は残す）
  if (fishery?.kind === "coop" && !spot.feeDetail?.startsWith(`${fishery.coop.shortName}の遊漁券`)) {
    const { shortName, seasonYear } = fishery.coop;
    const tickets = dayTickets(fishery.coop);
    return tickets
      ? `${shortName}の遊漁券が必要です。${seasonYear}年の日券: ${tickets}`
      : `${shortName}の遊漁券が必要です。料金は公式の案内で確認してください`;
  }
  if (spot.feeDetail) return spot.feeDetail;
  const coop = CONFIRMED_LAKES[spot.slug];
  if (coop) return `遊漁券が必要です（${coop}の区域）。料金は年ごとに変わるため、漁協の案内で確認してください`;
  if (status === "required") return "遊漁券が必要です。料金と買える場所は、管轄の漁協か現地の案内で確認してください";
  return "入場料はかかりませんが、川や湖の多くは漁協の遊漁券が必要です。必要かどうかと料金は、管轄の漁協か現地の看板で確認してください";
}

/** 遊漁券の案内が要る釣り場から「無料」を外し、料金欄に案内を入れる */
export function applyFishingTickets(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const status = getFishingTicketStatus(spot);
    if (!status) return spot;
    return { ...spot, isFree: false, fishingTicket: status, feeDetail: ticketFeeDetail(spot, status) };
  });
}
