import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 神奈川県の内水面漁協（2026-12-31 確認）。
 * 出典: 神奈川県「川・湖のルールを守りましょう」に並ぶ各漁協の遊漁規則（相模川・酒匂川は2026年6月1日施行）と、
 *       神奈川県の内水面漁場計画（漁業権ごとの区域と、区域に入らない区間）。
 * 多摩川の多摩川原橋〜ガス橋（川崎河川漁協と多摩川漁協）は tokyo.ts にある。
 */

const VERIFIED = "2026-12-31";
/** 漁協ごとの遊漁規則が並ぶ県のページ */
const GUIDE = "https://www.pref.kanagawa.jp/docs/kb2/cnt/f790/p504690.html";
const DOC = "https://www.pref.kanagawa.jp/documents/31525/";
const PLAN = "https://www.pref.kanagawa.jp/documents/102156/r5naisuimen_gyojoukeikaku.pdf";
const SAGAMI_RULES = `${DOC}20260601sagamikisoku.pdf`;
const SAKAWA_RULES = `${DOC}20260601sakawakisoku.pdf`;
const ASHINOKO_RULES = `${DOC}20231201ashinoko_kisoku.pdf`;
// 川崎河川漁協と多摩川漁協の区域の境（tokyo.ts と同じ資料）
const TOKYO_PLAN_DRAFT = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4";

const ALL_YEAR = "1/1〜12/31";
const NIGHT = "釣りができるのは、日の出の1時間前から日没の1時間後まで（ウナギを除く）";

export const KANAGAWA_COOPS: InlandFisheryCoop[] = [
  {
    id: "sagamigawa",
    name: "相模川漁業協同組合連合会",
    shortName: "相模川漁連",
    prefecture: "神奈川県",
    officialUrl: GUIDE,
    jurisdiction: {
      text: "平塚市須賀・千石河岸の標識から上流の相模川と、中津川・小鮎川などの支流、道志川、神の川。城山ダムの下（相模原市緑区小倉・川尻）から山梨県境までの相模川（津久井湖・相模湖）と、宮ヶ瀬湖のあたりは入らない。",
      source: PLAN,
    },
    fees: [
      { label: "アユ・ウグイ・オイカワ・フナ・コイ・ウナギ・テナガエビ 年券", price: "13,000円", source: SAGAMI_RULES },
      { label: "アユ・ウグイ・オイカワ・フナ・コイ・ウナギ・テナガエビ 日券", price: "2,000円", note: "現場で買うと3,500円", source: SAGAMI_RULES },
      { label: "ウグイ・オイカワ・フナ・コイ・ウナギ・テナガエビ（アユなし） 日券", price: "800円", note: "現場で買うと1,400円", source: SAGAMI_RULES },
      { label: "ヤマメ・イワナ・ニジマス 年券", price: "7,000円", source: SAGAMI_RULES },
      { label: "ヤマメ・イワナ・ニジマス 日券", price: "2,000円", note: "現場で買うと3,500円", source: SAGAMI_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1以降で連合会が公表する日〜10/14と、12/1〜12/31（2026年は10/31まで）", source: SAGAMI_RULES },
      { fish: "ヤマメ・イワナ", period: "3/1〜10/14", source: SAGAMI_RULES },
      { fish: "ニジマス", period: "3/1〜10/14（決められた区域は1年中）", source: SAGAMI_RULES },
      { fish: "ウグイ・オイカワ・フナ・コイ・ウナギ・テナガエビ", period: `${ALL_YEAR}（決められた区域は3/1〜10/14）`, source: SAGAMI_RULES },
    ],
    rules: [
      { text: "1年中禁止の区域（相模川）: 寒川取水えん堤の上流100m〜神川橋、相模取水えん堤（社家）の上流178m〜下流113m、昭和用水頭首工（妻田）の上流50m〜下流100m、磯部頭首工の上流150m〜下流500m、小沢頭首工の下流110m", source: SAGAMI_RULES },
      { text: "1年中禁止の区域（中津川）: 道満えん堤（三田）の上下流50m、第一鮎津橋（妻田）の上流20m〜下流30m、才戸・坂本・仙台下頭首工の上流20m〜下流50m、半原の4つの堰の上下流20m", source: SAGAMI_RULES },
      { text: NIGHT, source: SAGAMI_RULES },
      { text: "竿は1人2本まで（アユ釣りは1本）。アユのエサ釣りは禁止", source: SAGAMI_RULES },
      { text: "中津川・道志川・早戸川などの決められた区域では、3/1〜10/14に釣ったヤマメ・イワナ・ニジマスは、その場で放流する", source: SAGAMI_RULES },
      { text: "全長制限: ヤマメ・イワナ・ニジマス12cm、コイ18cm、ウナギ24cm（以下は採捕禁止）", source: SAGAMI_RULES },
      { text: "18歳以下は無料", source: SAGAMI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "sakawagawa",
    name: "酒匂川漁業協同組合",
    shortName: "酒匂川漁協",
    prefecture: "神奈川県",
    officialUrl: GUIDE,
    jurisdiction: {
      text: "小田原市東町・西酒匂の標柱から上流の酒匂川と、狩川・川音川・河内川などの支流。神縄えん堤から上の丹沢湖のあたりは入らず、湖に流れ込む川の上流は入る。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種（アユ・ヤマメ含む） 年券", price: "13,000円", source: SAKAWA_RULES },
      { label: "全魚種（アユ・ヤマメ含む） 日券", price: "2,000円", note: "現場で買うと3,500円", source: SAKAWA_RULES },
      { label: "ウグイ・オイカワ・フナ・コイ・ウナギ 日券", price: "800円", note: "現場で買うと1,500円", source: SAKAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜10/14と12/1〜12/31（2026年は10/31まで）", source: SAKAWA_RULES },
      { fish: "ヤマメ・イワナ", period: "3/1〜10/14", source: SAKAWA_RULES },
      { fish: "ニジマス", period: "3/1〜10/14。岸の堰堤〜飯泉橋は、10/20〜翌1/31も釣れる（漁協が決めた区域は、釣ったらその場で放流）", source: SAKAWA_RULES },
      { fish: "ウグイ・オイカワ・フナ・コイ・ウナギ", period: ALL_YEAR, source: SAKAWA_RULES },
    ],
    rules: [
      { text: "1年中禁止の区域: 飯泉取水堰堤の上流120m〜東海道本線の鉄橋、栢山頭首工の上流10m〜下流85m、内山発電所の取水堰堤の下流55m、文命用水の放水門の下流35mなど", source: SAKAWA_RULES },
      { text: NIGHT, source: SAKAWA_RULES },
      { text: "竿は1人1本（コイとウナギは2本まで）", source: SAKAWA_RULES },
      { text: "全長制限: ヤマメ・イワナ・ニジマス15cm、ウグイ・フナ10cm、コイ18cm、ウナギ24cm（以下は採捕禁止）", source: SAKAWA_RULES },
      { text: "小学生以下は無料", source: SAKAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ashinoko",
    name: "芦之湖漁業協同組合",
    shortName: "芦之湖漁協",
    prefecture: "神奈川県",
    officialUrl: GUIDE,
    jurisdiction: { text: "箱根町の芦ノ湖。", source: GUIDE },
    fees: [
      { label: "全魚種 日券", price: "1,800円", note: "現場で買うと4,000円", source: ASHINOKO_RULES },
      { label: "全魚種 年券", price: "18,500円", source: ASHINOKO_RULES },
    ],
    seasons: [
      { fish: "ニジマス・ブラウントラウト・ヒメマス・ヤマメ・イワナ", period: "2/1〜12/31のうち、漁協が公表する期間", source: ASHINOKO_RULES },
      { fish: "ワカサギ・ブラックバス・コイ・フナ・ウグイ・オイカワ", period: "3/1〜12/31のうち、漁協が公表する期間", source: ASHINOKO_RULES },
    ],
    rules: [
      { text: "百貫の鼻と立岩を結ぶ線から西側は、1年中禁止", source: ASHINOKO_RULES },
      { text: "釣りができるのは、日の出の1時間前から日没の1時間後まで", source: ASHINOKO_RULES },
      { text: "ワームなどのやわらかいルアーと、まき餌は禁止。2月はエサ釣りも禁止", source: ASHINOKO_RULES },
      { text: "竿は1人2本まで", source: ASHINOKO_RULES },
      { text: "全長制限: マス類とコイ18cm、ブラックバス25cm（以下は採捕禁止）。持ち帰りは1日にマス類15尾、ブラックバス5尾まで", source: ASHINOKO_RULES },
      { text: "中学生以下は無料", source: ASHINOKO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const link = (coopId: string, text: string, note?: string, source = PLAN): InlandFisherySpotLink => ({
  coopId,
  evidence: { text, source },
  ...(note ? { note } : {}),
});
const outside = (text: string, source = PLAN): InlandFisherySpotLink => ({ outside: true, reason: { text, source } });

const SAGAMI_EVIDENCE = "相模川と中津川は、相模川漁連の区域（内共第1号）";
const BOAT = "ボートや桟橋の料金と決まりは、湖の釣舟店に確認してください。";
const DAM_LAKE = `相模川漁連の区域は、城山ダムの下の小倉・川尻から山梨県境までの相模川を除いています。${BOAT}`;

/**
 * 対応づけていないもの
 * - sagamigawa-kakko6・sagamigawa-kakou-hiratsuka-a12・hiratsuka-sagamigawa-sagan-a13・sakawagawa-kakko6:
 *   区域の下の端が河口の標識で、海の魚をねらう場所がその内側か外側か決められない
 * - hayatogawa-miyagase: 住所の鳥屋3627番の中に、区域に入らない区間（取水せきから下流）の境がある
 */
export const KANAGAWA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "sagamigawa-ayu": link("sagamigawa", SAGAMI_EVIDENCE, "厚木市妻田の昭和用水頭首工の上流50mから下流100mまでは、1年中禁止です。"),
  "sagamigawa-lower-atsugi": link("sagamigawa", SAGAMI_EVIDENCE, "海老名市社家の相模取水えん堤の上流178mから下流113mまでは、1年中禁止です。"),
  "banyugawa6": link("sagamigawa", SAGAMI_EVIDENCE, "寒川取水えん堤の上流100mから、平塚市田村のあたりの神川橋までは、1年中禁止です。"),
  "sagamigawa-lower-unagi": link(
    "sagamigawa",
    "馬入橋から河口の標識（平塚市須賀・千石河岸）までの相模川は、相模川漁連の区域（内共第1号）",
    "ウナギは夜も釣れますが、コイやナマズなどほかの魚は、日没の1時間後から日の出の1時間前まで釣れません。シーバスやハゼだけをねらうときの扱いは、連合会に確認してください。",
  ),
  "nakatsugawa-river-kanagawa": link("sagamigawa", SAGAMI_EVIDENCE, "愛川町の中津川には、半原の4つの堰、仙台下頭首工、坂本頭首工のまわりに、1年中禁止の区域があります。"),
  "nakatsugawa-atsugi6": link("sagamigawa", SAGAMI_EVIDENCE, "厚木市三田の道満えん堤の上下流50mなどは、1年中禁止です。"),
  "sakawagawa-river": link("sakawagawa", "酒匂川は、小田原市の河口近くから上流が酒匂川漁協の区域（内共第3号）"),
  "ashinoko-lake": link("ashinoko", "芦ノ湖は、芦之湖漁協の区域（内共第5号）", undefined, GUIDE),
  "tamagawa-noborito-tenaga": link(
    "tamagawa-kawasaki",
    "川崎市多摩区登戸の多摩川は、多摩川原橋〜ガス橋を受け持つ川崎河川漁協と多摩川漁協の区域",
    "コイやオイカワなど対象の魚は、日没から日の出まで釣れません。",
    TOKYO_PLAN_DRAFT,
  ),

  "sagamiko-lake": outside(DAM_LAKE),
  "tsukuiko-lake": outside(`${DAM_LAKE}津久井湖のワカサギは、県の内水面漁場管理委員会が3/1〜4/15をとってはいけない期間にしています。`),
  "tanzawa-ko6": outside(`酒匂川漁協の区域は、神縄えん堤から、湖に流れ込む世附川・中川川・玄倉川の標柱までを除いています。丹沢湖はこの中にあります。標柱より上流の川では、酒匂川漁協の遊漁券がいります。${BOAT}`),
  "tsurumigawa-kakko6": outside("神奈川県が案内している漁協の遊漁規則は、多摩川・相模川・酒匂川・早川・芦ノ湖・千歳川の6つで、鶴見川は入っていません。", GUIDE),
};
