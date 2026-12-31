import type { FishingLimit } from "@/types";
import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 中国・四国・九州の遊漁規則と県の採捕禁止区域を読んで見つかった、釣り禁止の区域（2026-12-31 確認）。
 * 掲載の住所か本文が、禁止区域そのもの（菊池渓谷・筑後大堰・球磨川堰・川上頭首工）を指していたものと、
 * 川の全域がすべての魚の釣り禁止になる時期がある高津川だけを載せる。離れた禁止区域は inland-fishery の note に書く。
 */
const CONFIRMED = "2026-12-31";
const KUMAMOTO_CLOSED = "https://www.pref.kumamoto.jp/uploaded/attachment/144117.pdf";
const KUMAMOTO_PAGE = "https://www.pref.kumamoto.jp/kiji_30111.html";
const TAKATSUGAWA = "https://www.takatugawa.or.jp/";
const TAKATSUGAWA_GUIDE =
  "https://www.takatugawa.or.jp/%E3%83%9B%E3%83%BC%E3%83%A0/%E9%AB%98%E6%B4%A5%E5%B7%9D%E3%81%A7%E3%81%82%E3%82%86%E9%87%A3%E3%82%8A%E3%82%92%E3%81%95%E3%82%8C%E3%82%8B%E6%96%B9%E3%81%B8/";

/** 高津川と支流。10/11〜11/30（2026年は10日早い10/1から）は、遊漁者もすべての魚が対象 */
const takatsugawa = (river: string): SpotBanOverride => ({
  fishingBan: {
    scope: "partial",
    reason: `高津川漁協は、${river}を含む川の全域で、毎年10月11日から11月30日まで、すべての魚の釣りを禁止しています。2026年は、10日早い10月1日から禁止でした。橋の上と公道からの釣りは、1年中禁止です。`,
    sourceUrls: [TAKATSUGAWA, TAKATSUGAWA_GUIDE],
    confirmedAt: CONFIRMED,
  },
  notice: `※${river}は、毎年10月11日から11月30日まで、すべての魚が釣り禁止です（2026年は10月1日から）。橋の上と公道からの釣りは、1年中できません。`,
});

export const RIVERS_WEST_OVERRIDES: Record<string, SpotBanOverride> = {
  // ── 熊本県 ──
  "kumamoto-kikuchigawa-upper-stream": {
    fishingBan: {
      scope: "partial",
      reason:
        "菊池渓谷は、国の観光案内で禁漁区と紹介されています。熊本県の規則でも、菊池市の重味字大塘と原字下角の標柱を結ぶ線から、下流の大場ぜきまでの菊池川は、1年中、すべての魚の釣りが禁止です。菊池川第4発電所の取水堰の上流75mも禁止です。",
      sourceUrls: [KUMAMOTO_CLOSED, "https://www.mlit.go.jp/tagengo-db/R4-00405.html", "https://www.mlit.go.jp/tagengo-db/R4-00404.html"],
      confirmedAt: CONFIRMED,
    },
    description:
      "熊本県菊池市の菊池渓谷と、そのまわりの菊池川の上流です。菊池渓谷は禁漁区で、釣りはできません。渓谷より下流の、重味字大塘と原字下角の標柱を結ぶ線から大場ぜきまでも、県の規則で1年中、すべての魚が釣り禁止です。釣りをするなら、禁止区間の外で、菊池川漁協の遊漁券を買い、現地の標柱を確かめてください。",
    limitedAccess: true,
    safetyNotes: ["渓谷の中は滑りやすい", "夏の増水に注意"],
  },
  "kumagawa-lower-unagi": {
    fishingBan: {
      scope: "partial",
      reason:
        "熊本県の内水面漁場管理委員会は、八代市麦島東町の球磨川堰と、その横の新前川堰の、それぞれ上流30mから下流80mまでを、1年中、釣り禁止にしています。上流の遙拝頭首工も、上流50mから下流100mまでが1年中禁止で、そこから鹿児島本線の鉄橋までは11月が禁止です。",
      sourceUrls: [KUMAMOTO_PAGE, KUMAMOTO_CLOSED],
      confirmedAt: CONFIRMED,
    },
    notice:
      "※八代市麦島東町の球磨川堰と新前川堰は、上流30mから下流80mまでが1年中、釣り禁止です。遙拝頭首工のまわりも禁止です。堰から離れた場所で釣ってください。ウナギは10月1日から翌年3月31日まで禁止です。",
  },
  // ── 福岡県 ──
  "chikugogawa-lower-unagi": {
    fishingBan: {
      scope: "partial",
      reason:
        "下筑後川漁協の遊漁規則は、久留米市安武町の筑後大堰の上流300mから下流300mまでを、1年中、釣り禁止にしています。佐賀県の側も同じ範囲が禁止です。堰から離れた場所でも、ウナギやコイなどは、日没から日の出まで釣れません。橋の上からの釣りも禁止です。",
      sourceUrls: [
        "https://www.pref.fukuoka.lg.jp/uploaded/attachment/202359.pdf",
        "https://www.pref.saga.lg.jp/kiji00350576/3_50576_up_5cu4x8js.pdf",
      ],
      confirmedAt: CONFIRMED,
    },
    description:
      "久留米市から大川市にかけての、筑後川の中・下流です。久留米市安武町の筑後大堰は、上流300mから下流300mまでが1年中、釣り禁止です。ウナギやコイなど、漁業権がある魚は、日没から日の出まで釣れません。橋の上からの釣りも禁止です。釣りをするなら、堰から離れた場所で、日の出から日没までの間に、下筑後川漁協の遊漁券を買ってください。",
    limitedAccess: true,
    safetyNotes: ["有明海の干満差が大きいので潮位に注意"],
  },
  // ── 佐賀県 ──
  "kasegawa-saga-yamato": {
    fishingBan: {
      scope: "partial",
      reason:
        "佐賀県の内水面漁場管理委員会は、佐賀市大和町の嘉瀬川のうち、川上頭首工（魚道を含む）から惣座橋までを、すべての魚の釣り禁止にしています。期間は2028年12月31日までです。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00350576/3_50576_up_5cu4x8js.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※佐賀市大和町の嘉瀬川は、川上頭首工から惣座橋まで、すべての魚が釣り禁止です。釣りは、惣座橋より下流でしてください。",
  },
  // ── 島根県 ──
  "takatsugawa-river": takatsugawa("高津川"),
  "tsuwanogawa-shimane-w7": takatsugawa("津和野川"),
};

/** 下筑後川漁協の遊漁規則 第11条第5項。海の魚が中心の筑後川河口は、規則の対象の魚が違うので inland-fishery の note に書く */
const CHIKUGO_NIGHT: FishingLimit = {
  label: "日没から日の出までは釣り禁止",
  forbidden: ["night"],
  reason: "下筑後川漁協の遊漁規則は、日没から日の出までの釣りを禁止しています。久留米市の宮の陣橋から下流の筑後川と宝満川が対象です。橋の上からの釣りも禁止です。",
  sourceUrls: ["https://www.pref.fukuoka.lg.jp/uploaded/attachment/202359.pdf"],
  confirmedAt: CONFIRMED,
};

/** 禁止区域の外でも、漁協の遊漁規則で夜の釣りができない場所 */
export const RIVERS_WEST_LIMITS: Record<string, FishingLimit> = {
  "mikumagawa-hita-w6": {
    label: "夜の釣りは禁止",
    forbidden: ["night"],
    reason: "日田漁協の遊漁規則は、夜の釣りをすべて禁止しています。三隈川は、日田漁協の漁業権の区域です。",
    sourceUrls: ["https://www.pref.oita.jp/uploaded/attachment/2249731.pdf"],
    confirmedAt: CONFIRMED,
  },
  "chikugogawa-river": CHIKUGO_NIGHT,
  "chikugogawa-lower-unagi": CHIKUGO_NIGHT,
  "tosu-chikugogawa-churyuu-s8": CHIKUGO_NIGHT,
};
