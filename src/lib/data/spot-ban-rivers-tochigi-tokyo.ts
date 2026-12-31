import type { FishingLimit } from "@/types";
import { TOCHIGI_SPOT_LINKS } from "./inland-fishery/tochigi";
import { TOKYO_SPOT_LINKS } from "./inland-fishery/tokyo";
import type { InlandFisherySpotLink } from "./inland-fishery/types";
import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 栃木県・東京都の漁協の遊漁規則を読んで見つかった、釣り禁止の区域と時間の制限（2026-12-31 確認）。
 * 禁止は、掲載の場所が禁止区域そのもの（またはその大きな部分）に当たるものだけを載せる。
 * 区域が離れているものは inland-fishery の note に書く。
 */
const CONFIRMED = "2026-12-31";
const TOCHIGI_DOC = "https://www.pref.tochigi.lg.jp/g02/suisan/documents/";
const TOKYO_DOC = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/";
const SHIMOTSUGA_RULES = `${TOCHIGI_DOC}shimotuga250829.pdf`;
const CHUZENJI_RULES = `${TOCHIGI_DOC}chuzenji2025.pdf`;
const KAWAMATA_RULES = `${TOCHIGI_DOC}20231227141805.pdf`;

export const RIVERS_TOCHIGI_TOKYO_OVERRIDES: Record<string, SpotBanOverride> = {
  "uzumagawa-tochigishi-kura-a13": {
    fishingBan: {
      scope: "full",
      reason:
        "下都賀漁協の遊漁規則は、栃木市の巴波川のうち、JR両毛線の鉄橋から上流の原の橋（小平町）までを、1年中、釣り禁止にしています。蔵の街を流れる巴波川は、この区間に入ります。",
      sourceUrls: [SHIMOTSUGA_RULES, "https://www.city.tochigi.lg.jp/uploaded/attachment/26097.pdf"],
      confirmedAt: CONFIRMED,
    },
    description:
      "栃木市の蔵の街を流れる巴波川です。JR両毛線の鉄橋から上流の原の橋までは、下都賀漁協の遊漁規則で1年中、釣り禁止です。蔵の街のあたりでは釣りができません。",
  },
  "chuzenji-lake-fishing": {
    fishingBan: {
      scope: "partial",
      reason:
        "中禅寺湖漁協の遊漁規則は、岸ヶ淵と松ヶ崎を結んだ線から西側の中禅寺湖を、1年中、釣り禁止にしています（漁協が公示する特例の区域と期間を除く）。湖に流れ込む川と、湖から華厳の滝までの大谷川も、1年中、釣り禁止です。",
      sourceUrls: [CHUZENJI_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "日光市の標高1,269mにある湖で、ヒメマスやニジマス、ブラウントラウトなどのマス類がいます。釣りができるのは、岸ヶ淵と松ヶ崎を結んだ線から東側だけです。西側と、湖に流れ込む川は、1年中、釣り禁止です。期間は、4月1日以降で漁協が決める解禁日から9月19日までです。JR日光駅からバスで約45分、日光宇都宮道路の清滝ICから約30分です。",
    limitedAccess: true,
  },
  "oku-kinugawa-keiryu6": {
    fishingBan: {
      scope: "partial",
      reason:
        "川俣湖漁協の遊漁規則は、奥鬼怒第5砂防ダム（オロオソロシ沢との合流点のすぐ下）から上流の鬼怒川本流の全域と、下ノ沢の合流点から川俣湖までの鬼怒川本流を、1年中、釣り禁止にしています（漁協が公示する区域と期間を除く）。",
      sourceUrls: [KAWAMATA_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "日光市川俣の、川俣湖より上流の鬼怒川です。奥鬼怒第5砂防ダムから上流の本流の全域と、下ノ沢の合流点から川俣湖までの本流は、川俣湖漁協の遊漁規則で1年中、釣り禁止です。イワナやヤマメを釣るなら、禁止区域の外で、4月の第1日曜日から9月19日までです。行く前に漁協に確かめてください。",
    limitedAccess: true,
  },
  "kawamata-ko6": {
    fishingBan: {
      scope: "partial",
      reason:
        "川俣湖漁協の遊漁規則は、川俣ダムから上流350mまでを、1年中、釣り禁止にしています。湖に流れ込む鬼怒川の本流（下ノ沢の合流点から湖まで）と、熊野沢・無砂谷沢・馬坂沢の第1砂防ダムから湖までも、1年中、釣り禁止です（漁協が公示する区域と期間を除く）。",
      sourceUrls: [KAWAMATA_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "日光市川俣の、川俣ダムのダム湖です。イワナ、ヤマメ、ニジマスなどがいて、釣りには川俣湖漁協の遊漁券が必要です。ダムから上流350mまでと、流れ込む川の一部は、1年中、釣り禁止です。マス類の期間は、4月の第1日曜日から9月19日までです。東武鬼怒川温泉駅から車で約1時間です。",
    limitedAccess: true,
  },
};

/** 遊漁規則で、日の出から日没までしか釣りができない漁協（内共の区域の全体・1年中）→ 出典 */
const DAYLIGHT_ONLY: Record<string, { name: string; source: string }> = {
  kinugawa: { name: "鬼怒川漁協", source: `${TOCHIGI_DOC}kinugawa56715_20241119.pdf` },
  shiobara: { name: "塩原漁協", source: `${TOCHIGI_DOC}shiobara240101.pdf` },
  chuzenjiko: { name: "中禅寺湖漁協", source: CHUZENJI_RULES },
  "ojika-kinu": { name: "おじか・きぬ漁協", source: `${TOCHIGI_DOC}ojikinu250829.pdf` },
  yunishigawa: { name: "湯西川漁協", source: `${TOCHIGI_DOC}20240311101848.pdf` },
  kuriyama: { name: "栗山漁協", source: `${TOCHIGI_DOC}20231227141747.pdf` },
  kawamatako: { name: "川俣湖漁協", source: KAWAMATA_RULES },
  shimotsuga: { name: "下都賀漁協", source: SHIMOTSUGA_RULES },
  "shimotsuga-naganogawa": { name: "下都賀漁協", source: `${TOCHIGI_DOC}20231227141850.pdf` },
  "kurokawa-kanuma": { name: "黒川漁協", source: `${TOCHIGI_DOC}20261225143120.pdf` },
  "watarase-tochigi": { name: "渡良瀬漁協", source: `${TOCHIGI_DOC}20261014105651.pdf` },
  "okutama-hikawa": { name: "奥多摩漁協・氷川漁協", source: `${TOKYO_DOC}1-yugyo_2` },
  akigawa: { name: "秋川漁協", source: `${TOKYO_DOC}akigawa02-2_4` },
  tamagawa: { name: "多摩川漁協", source: `${TOKYO_DOC}2025-09-17-093648-205` },
  "tamagawa-kawasaki": { name: "多摩川漁協・川崎河川漁協", source: `${TOKYO_DOC}2025-05-02-173323-806` },
  "edogawa-tokyo-kyo11": { name: "江戸川の4漁協", source: `${TOKYO_DOC}2026-07-07-170929-337` },
};

/**
 * - ikari-lake-a12: 水面の利用時間として spot-fishing-limits.ts に登録済み
 * - ほかの3か所は、ハゼやシーバスなど漁業権の対象でない魚が中心の場所。規則が夜に禁じているのは
 *   コイ・ウナギなど対象の魚をとることなので、夜の釣り全部が禁止とは書かず、inland-fishery の note に書いた
 */
const NIGHT_LIMIT_EXCEPTIONS = new Set([
  "ikari-lake-a12",
  "tamagawa-gas-bashi",
  "tamagawa-maruko-bashi",
  "edogawa-shinozaki-suimon-a13",
]);

function nightLimits(links: Record<string, InlandFisherySpotLink>): Record<string, FishingLimit> {
  const out: Record<string, FishingLimit> = {};
  for (const [slug, l] of Object.entries(links)) {
    const rule = "coopId" in l ? DAYLIGHT_ONLY[l.coopId] : undefined;
    if (!rule || NIGHT_LIMIT_EXCEPTIONS.has(slug)) continue;
    out[slug] = {
      label: "日没から日の出までは釣り禁止",
      forbidden: ["night"],
      reason: `${rule.name}の遊漁規則で、釣りができるのは日の出から日没までです。`,
      sourceUrls: [rule.source],
      confirmedAt: CONFIRMED,
    };
  }
  return out;
}

export const RIVERS_TOCHIGI_TOKYO_LIMITS: Record<string, FishingLimit> = {
  ...nightLimits(TOCHIGI_SPOT_LINKS),
  ...nightLimits(TOKYO_SPOT_LINKS),
};
