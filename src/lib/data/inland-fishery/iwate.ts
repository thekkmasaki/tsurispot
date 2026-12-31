import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 岩手県の内水面漁協（2026-12-31 確認）。
 * 出典: 岩手県「第五種共同漁業権漁場図・遊漁規則」（川ごとの漁協と規則PDF）、岩手県漁業調整規則（2025年6月1日）、
 *       水産庁の岩手県の共同漁業権の一覧（久慈川漁協は2025年3月31日の解散で漁業権が消滅）。
 * 甲子川と久慈川は一覧に漁業権がないので outside。河口で海の魚だけを案内している掲載は登録しない。
 */

const VERIFIED = "2026-12-31";
const LIST = "https://www.pref.iwate.jp/sangyoukoyou/suisan/naisuimen/1008532.html";
const RULE = "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/";
const PREF_RULES = "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf";
const RIGHTS = "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-455.pdf";
const HEI_RULES = `${RULE}0901heigawakisou.pdf`;
const SHIZUKUISHI_RULES = `${RULE}0901jyouryuuyuugyokisoku.pdf`;
const KESEN_RULES = `${RULE}20260916_kesenkisokugaiyou.pdf`;
const SATETSU_RULES = `${RULE}0901satetugawakisoku.pdf`;
const TSUGARUISHI_RULES = `${RULE}0901tugaruishigawakisoku.pdf`;
const AKKA_RULES = `${RULE}0901akkagawakaryuu.pdf`;
const GANDO_RULES = `${RULE}0901gandoukokisoku.pdf`;
const KITAKAMI_RULES = `${RULE}0901kitakamigawajyouryuukisoku.pdf`;

const ALL_YEAR = "1/1〜12/31";
const TROUT = "3/1〜9/30";
const MASU = "3/1〜6/30";
const DOUBLE = "現場で払うと日券と同じ額を加算";

export const IWATE_COOPS: InlandFisheryCoop[] = [
  {
    id: "shizukuishigawa",
    name: "雫石川漁業協同組合",
    shortName: "雫石川漁協",
    prefecture: "岩手県",
    officialUrl: LIST,
    jurisdiction: { text: "鹿妻穴口頭首工の水門から上流の雫石川と、その支流。", source: SHIZUKUISHI_RULES },
    fees: [
      { label: "アユ（友釣） 日券", price: "2,000円", note: DOUBLE, source: SHIZUKUISHI_RULES },
      { label: "アユ（友釣） 年券", price: "12,000円", source: SHIZUKUISHI_RULES },
      { label: "ヤマメ・イワナなどアユ以外 日券", price: "1,200円", note: DOUBLE, source: SHIZUKUISHI_RULES },
      { label: "ヤマメ・イワナなどアユ以外 年券", price: "9,000円", source: SHIZUKUISHI_RULES },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: "4/1〜9/30", source: SHIZUKUISHI_RULES },
      { fish: "アユ", period: "7/1〜11/30のうち、漁協が決める期間", source: SHIZUKUISHI_RULES },
      { fish: "サクラマス", period: "4/1〜6/30", source: SHIZUKUISHI_RULES },
      { fish: "ウグイ", period: "4/1〜12/31", source: SHIZUKUISHI_RULES },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 御所ダムの上流600m〜下流450m、鹿妻穴口頭首工の上流100m、葛根田川と竜川の頭首工・えん堤の下流50〜60m", source: SHIZUKUISHI_RULES },
      { text: "矢筈橋〜葛根田第二発電所えん堤は、4/1〜9/30に釣ったヤマメ・イワナ・ウグイ・カジカをその場で放流する", source: SHIZUKUISHI_RULES },
      { text: "全長制限: ヤマメ・イワナ・コイ15cm、ウグイ10cm（以下は採捕禁止）", source: SHIZUKUISHI_RULES },
      { text: "中学生以下は無料。75歳以上は半額", source: SHIZUKUISHI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "heigawa",
    name: "閉伊川漁業協同組合",
    shortName: "閉伊川漁協",
    prefecture: "岩手県",
    officialUrl: LIST,
    jurisdiction: { text: "宮古市の閉伊川と、その支流。", source: HEI_RULES },
    fees: [
      { label: "アユ・全魚種 日券", price: "3,000円", note: `${DOUBLE}。高校生は1,500円`, source: HEI_RULES },
      { label: "アユ・全魚種 年券", price: "13,000円", source: HEI_RULES },
      { label: "ヤマメ・イワナなどアユ以外 日券", price: "2,000円", note: `${DOUBLE}。高校生は1,000円`, source: HEI_RULES },
      { label: "ヤマメ・イワナなどアユ以外 年券", price: "10,000円", source: HEI_RULES },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: TROUT, source: HEI_RULES },
      { fish: "サクラマス", period: MASU, source: HEI_RULES },
      { fish: "アユ（友釣・どぶ釣）", period: "7/1〜11/30", source: HEI_RULES },
      { fish: "ウグイ", period: TROUT, source: HEI_RULES },
      { fish: "カジカ", period: "6/1〜9/30", source: HEI_RULES },
    ],
    rules: [
      { text: "川井の発電用の取水えん堤の上流100m〜下流100mは、1年中、釣り禁止", source: HEI_RULES },
      { text: "ヤマメ・イワナは13cm以下をとってはいけない（県の規則）", source: PREF_RULES },
      { text: "中学生以下は無料。75歳以上は半額", source: HEI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kesengawa",
    name: "気仙川漁業協同組合",
    shortName: "気仙川漁協",
    prefecture: "岩手県",
    officialUrl: LIST,
    jurisdiction: { text: "住田町と陸前高田市の気仙川と、その支流。", source: KESEN_RULES },
    fees: [
      { label: "アユ・全魚種 日券", price: "1,600円", note: DOUBLE, source: KESEN_RULES },
      { label: "アユ・全魚種 年券", price: "12,000円", source: KESEN_RULES },
      { label: "ヤマメ・イワナなどアユ以外 日券", price: "1,300円", note: DOUBLE, source: KESEN_RULES },
      { label: "ヤマメ・イワナなどアユ以外 年券", price: "9,000円", source: KESEN_RULES },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: TROUT, source: KESEN_RULES },
      { fish: "サクラマス", period: MASU, source: KESEN_RULES },
      { fish: "アユ", period: "7/1〜11/30のうち、漁協が決める期間", source: KESEN_RULES },
      { fish: "ウグイ・コイ・フナ", period: ALL_YEAR, source: KESEN_RULES },
      { fish: "ウナギ", period: "3/1〜12/31", source: KESEN_RULES },
    ],
    rules: [
      { text: "横田町の金成橋の上流50m〜下流100mは、1年中、釣り禁止", source: KESEN_RULES },
      { text: "竹駒町の竹駒鉄橋の上流50m〜下流100mは、9/1〜11/30が釣り禁止。水量測定ポールの下流130mにも禁止の区間あり", source: KESEN_RULES },
      { text: "全長制限: ヤマメ・イワナ13cm、ウグイ・コイ10cm、ウナギ30cm（以下は採捕禁止）", source: KESEN_RULES },
      { text: "中学生以下は無料", source: KESEN_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "satetsugawa",
    name: "砂鉄川漁業協同組合",
    shortName: "砂鉄川漁協",
    prefecture: "岩手県",
    officialUrl: LIST,
    jurisdiction: { text: "一関市の砂鉄川と、その支流。", source: SATETSU_RULES },
    fees: [
      { label: "アユ 日券", price: "1,500円", note: DOUBLE, source: SATETSU_RULES },
      { label: "アユ 年券", price: "7,000円", source: SATETSU_RULES },
      { label: "ヤマメ・イワナなどアユ以外 日券", price: "1,000円", note: DOUBLE, source: SATETSU_RULES },
      { label: "ヤマメ・イワナなどアユ以外 年券", price: "5,000円", source: SATETSU_RULES },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: TROUT, source: SATETSU_RULES },
      { fish: "サクラマス", period: MASU, source: SATETSU_RULES },
      { fish: "アユ", period: "7/1〜11/30のうち、漁協が決める期間", source: SATETSU_RULES },
      { fish: "ウグイ・コイ", period: ALL_YEAR, source: SATETSU_RULES },
    ],
    rules: [
      { text: "大東町摺沢の小沼発電所の取水えん堤の上流100m〜下流100mは、1年中、釣り禁止（9/10〜10/10のアユの友釣りなどを除く）", source: SATETSU_RULES },
      { text: "北上川の合流点〜川崎町の砂鉄橋は、県の規則で釣り禁止", source: PREF_RULES },
      { text: "まき餌は使えない", source: SATETSU_RULES },
      { text: "中学生以下は無料。75歳以上は半額", source: SATETSU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "miyako-tsugaruishigawa",
    name: "宮古漁業協同組合",
    shortName: "宮古漁協",
    prefecture: "岩手県",
    officialUrl: LIST,
    jurisdiction: { text: "津軽石川と、その支流。対象はアユとウグイ。", source: TSUGARUISHI_RULES },
    fees: [
      { label: "アユ・ウグイ 日券", price: "300円", note: "現場で払うと200円加算", source: TSUGARUISHI_RULES },
      { label: "アユ・ウグイ 年券", price: "2,000円", source: TSUGARUISHI_RULES },
    ],
    seasons: [
      { fish: "アユ（友釣など）", period: "7/1〜11/30のうち、漁協が決める期間", source: TSUGARUISHI_RULES },
      { fish: "ウグイ", period: TROUT, source: TSUGARUISHI_RULES },
      { fish: "ヤマメ・イワナ", period: `${TROUT}（県の規則）`, source: PREF_RULES },
    ],
    rules: [
      { text: "河口から稲荷橋の上流230mまでは、11/1〜2月末が釣り禁止", source: TSUGARUISHI_RULES },
      { text: "ヤマメ・イワナは13cm以下をとってはいけない（県の規則）", source: PREF_RULES },
      { text: "小学生以下は無料。中学生と75歳以上は半額", source: TSUGARUISHI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shimoakka",
    name: "下安家漁業協同組合",
    shortName: "下安家漁協",
    prefecture: "岩手県",
    officialUrl: LIST,
    jurisdiction: { text: "野田村と岩泉町の境から下流の安家川と、その支流。", source: AKKA_RULES },
    fees: [
      { label: "アユ・全魚種 日券", price: "1,500円", note: DOUBLE, source: AKKA_RULES },
      { label: "アユ・全魚種 年券", price: "8,500円", source: AKKA_RULES },
      { label: "ヤマメ・イワナなどアユ以外 日券", price: "1,000円", note: DOUBLE, source: AKKA_RULES },
      { label: "ヤマメ・イワナなどアユ以外 年券", price: "6,000円", source: AKKA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "8/1〜10/31", source: AKKA_RULES },
      { fish: "ヤマメ・イワナ", period: TROUT, source: AKKA_RULES },
      { fish: "サクラマス", period: MASU, source: AKKA_RULES },
      { fish: "ウグイ", period: "3/1〜12/31", source: AKKA_RULES },
    ],
    rules: [
      { text: "下安家大橋から、規則で決めた線までの区域は、1年中、釣り禁止。その上流1,800mは1/1〜4/30も禁止", source: AKKA_RULES },
      { text: "まき餌は使えない", source: AKKA_RULES },
      { text: "全長制限: ヤマメ・イワナ・ウグイ13cm、ウナギ30cm（以下は採捕禁止）", source: AKKA_RULES },
      { text: "小学生以下は無料。中学生と75歳以上は半額", source: AKKA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "gandoko",
    name: "岩洞湖漁業協同組合",
    shortName: "岩洞湖漁協",
    prefecture: "岩手県",
    officialUrl: LIST,
    jurisdiction: { text: "岩洞湖。", source: GANDO_RULES },
    fees: [
      { label: "日券", price: "800円", note: "現場で払うと800円加算", source: GANDO_RULES },
      { label: "年券", price: "8,000円", source: GANDO_RULES },
    ],
    seasons: [
      { fish: "ワカサギ", period: "1年中。氷上釣りは漁協が決める期間", source: GANDO_RULES },
      { fish: "ヤマメ・イワナ", period: TROUT, source: GANDO_RULES },
      { fish: "サクラマス", period: MASU, source: GANDO_RULES },
      { fish: "ヒメマス・ウグイ・コイ・フナ", period: ALL_YEAR, source: GANDO_RULES },
    ],
    rules: [
      { text: "日没から日の出までは釣り禁止", source: GANDO_RULES },
      { text: "えん堤から50mまで（氷上のワカサギ釣りの期間を除く）と、注水口・取水口のまわりは、1年中、釣り禁止", source: GANDO_RULES },
      { text: "船を使った釣りは禁止", source: GANDO_RULES },
      { text: "全長制限: サクラマス25cm、ヒメマス15cm、ヤマメ・イワナ13cm、ウグイ・コイ・フナ10cm", source: GANDO_RULES },
      { text: "小学生以下は無料。中学生と75歳以上は半額", source: GANDO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const HEI_EVIDENCE = { text: "宮古市の閉伊川は、支流も含めて閉伊川漁協の区域（内共第8号）", source: HEI_RULES };
const KASSHI =
  "甲子川は、岩手県の漁業権の一覧に入っていないため、漁協の遊漁券はありません。ただし2026年は、6/1〜12/31に、県の内水面漁場管理委員会の指示でアユなどをとることが制限されました。釣りの前に、県の最新の指示を確かめてください。";

export const IWATE_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "shizukuishigawa-keiryu": {
    coopId: "shizukuishigawa",
    evidence: { text: "雫石町の雫石川は、鹿妻穴口頭首工から上流を管轄する雫石川漁協の区域（内共第22号）", source: SHIZUKUISHI_RULES },
    note: "鹿妻穴口頭首工から下流は、雫石川東部漁協の区域です。",
  },
  "heigawa-ayu": { coopId: "heigawa", evidence: HEI_EVIDENCE },
  "iwate-heigawa-kawai-stream": {
    coopId: "heigawa",
    evidence: HEI_EVIDENCE,
    note: "川井の発電用の取水えん堤の上流100m〜下流100mは、1年中、釣り禁止です。",
  },
  "kesengawa-keiryu": {
    coopId: "kesengawa",
    evidence: { text: "気仙川の本流と支流は気仙川漁協の区域（内共第15号）", source: KESEN_RULES },
    note: "横田町の金成橋の上流50mから下流100mまでは、1年中、釣り禁止です。",
  },
  "kesengawa-river-a11": {
    coopId: "kesengawa",
    evidence: { text: "気仙川の本流と支流は気仙川漁協の区域（内共第15号）", source: KESEN_RULES },
    note: "シーバスやハゼなど海の魚は、遊漁規則の対象に入っていません。",
  },
  "satetsugawa-keiryu": { coopId: "satetsugawa", evidence: { text: "砂鉄川の本流と支流は砂鉄川漁協の区域（内共第33号）", source: SATETSU_RULES } },
  "miyako-tsugaruishi-mid-a13": {
    coopId: "miyako-tsugaruishigawa",
    evidence: { text: "津軽石川の本流と支流は宮古漁協の区域（内共第9号）", source: TSUGARUISHI_RULES },
    note: "遊漁規則の対象はアユとウグイです。ヤマメとイワナは対象に入っていませんが、県の規則で10/1〜2月末は禁漁です。",
  },
  "akkagawa-river-a11": {
    coopId: "shimoakka",
    evidence: { text: "野田村の安家川は、岩泉町との境から下流を管轄する下安家漁協の区域（内共第3号）", source: AKKA_RULES },
    note: "下安家大橋のあたりは、1年中、釣り禁止の区域があります。",
  },
  "iwate-gandoko-lake": { coopId: "gandoko", evidence: { text: "岩洞湖は岩洞湖漁協の区域（内共第20号）", source: GANDO_RULES } },
  "kitakamigawa-upper-keiryu": {
    outside: true,
    reason: {
      text: "北上川の本流で漁協の区域になっているのは、松川の合流点から上流（上北上川漁協）です。花巻市のあたりの本流は、その区域に入りません。支流の稗貫川・豊沢川・猿ヶ石川・和賀川には漁協があり、それぞれの遊漁券がいります。ヤマメ・イワナは10/1〜2月末、サクラマスは7/1〜2月末が、県の規則で禁漁です。",
      source: KITAKAMI_RULES,
    },
  },
  "kuji-kawakami-kakou6": {
    outside: true,
    reason: { text: "久慈川漁協は2025年3月31日に解散し、久慈川の漁業権はなくなりました。漁協の遊漁券はありません。川ではサケを1年中とれません。河口の沖の海でも、9/1〜2月末はサケをとれません（県の規則）。", source: RIGHTS },
  },
  "kashigawa-kakou6": { outside: true, reason: { text: KASSHI, source: RIGHTS } },
  "kamaishi-kasshi-mid-a13": { outside: true, reason: { text: KASSHI, source: RIGHTS } },
};
