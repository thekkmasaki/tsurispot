import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 秋田県の内水面漁協（2026-12-31 確認）。
 * 出典: 秋田県「内水面漁場計画」（漁業権ごとの区間）、県が公開する漁協ごとの遊漁規則（2026年4月1日時点）、
 *       「秋田川釣りガイド」（料金の表は2024年1月1日時点。鹿角市河川漁協の規則PDFは開けず、ガイドだけで確かめた）。
 * 規則PDFは表がくずれて読めるため、ガイドの表と合った料金だけを書いた。
 * 太平湖と田沢湖の湖面、米代川の河口（サクラマス以外）は、漁業権の区域かどうかを確かめられなかったので登録しない。
 */

const VERIFIED = "2026-12-31";
const PLAN = "https://www.pref.akita.lg.jp/uploads/public/archive_0000074601_00/%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%86%85%E6%B0%B4%E9%9D%A2%E6%BC%81%E5%A0%B4%E8%A8%88%E7%94%BB.pdf";
const LIST = "https://www.pref.akita.lg.jp/pages/archive/78926";
const RULE = "https://www.pref.akita.lg.jp/uploads/public/archive_0000078926_00/";
const GUIDE = "https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/%E7%A7%8B%E7%94%B0%E5%B7%9D%E9%87%A3%E3%82%8A%E3%82%AC%E3%82%A4%E3%83%89.pdf";
const OMONO_RULES = `${RULE}%E5%86%85%E5%85%B1%E7%AC%AC%EF%BC%94%E5%8F%B7%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf`;
const KAKUNODATE_RULES = `${RULE}%E2%91%A9%E8%A7%92%E9%A4%A8%E3%80%80%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf`;
const ANI_RULES = `${RULE}%E2%91%B2%E2%91%B3%E9%98%BF%E4%BB%81%E5%B7%9D%E3%80%80%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf`;
const KOYOSHI_RULES = `${RULE}23%E5%8F%B7%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf`;
const YONESHIRO_MASU_RULES = `${RULE}%E5%86%85%E5%85%B1%E7%AC%AC22%E5%8F%B7%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf`;
const HACHIROKO_MINUTES = "https://www.pref.akita.lg.jp/uploads/public/archive_0000058258_00/21-05gijiroku-nai_.pdf";

const ALL_YEAR = "1/1〜12/31";
const TROUT = "4/1〜9/20";
const TROUT_SIZE = "イワナ・ヤマメは15cm以下をとってはいけない";

export const AKITA_COOPS: InlandFisheryCoop[] = [
  {
    id: "yakunai-omonogawa",
    name: "役内・雄物川漁業協同組合",
    shortName: "役内・雄物川漁協",
    prefecture: "秋田県",
    officialUrl: LIST,
    jurisdiction: { text: "羽後町と横手市の境から、大仙市角間川の旧旭川の合流点までの雄物川と、その支流（内共第4号）。上流の湯沢市・羽後町の雄物川も管理している。", source: PLAN },
    fees: [
      { label: "アユ 日券", price: "2,000円", note: "現場で払うと2,000円加算", source: OMONO_RULES },
      { label: "アユ 年券", price: "8,000円", source: OMONO_RULES },
      { label: "イワナ・ヤマメ 日券", price: "1,500円", note: "現場で払うと1,500円加算", source: OMONO_RULES },
      { label: "イワナ・ヤマメ 年券", price: "5,000円", source: OMONO_RULES },
      { label: "コイ・フナ・ウグイ 日券", price: "1,500円", note: "年券は5,000円", source: OMONO_RULES },
      { label: "サクラマス 日券", price: "3,500円", note: "雄物川水系サクラマス協議会の券。年券は15,000円", source: GUIDE },
    ],
    seasons: [
      { fish: "アユ", period: "7/1〜10/31", source: OMONO_RULES },
      { fish: "イワナ・ヤマメなどアユ以外", period: TROUT, source: OMONO_RULES },
      { fish: "サクラマス", period: "4/1〜8/31", source: GUIDE },
    ],
    rules: [
      { text: "横手市の山城堰頭首工の上流50m〜下流100mは、釣り禁止", source: OMONO_RULES },
      { text: "羽後町の大久保堰の上流100m〜下流100mは、県の規則で1年中、釣り禁止", source: GUIDE },
      { text: "全長制限: イワナ・ヤマメ・コイ15cm、ウグイ10cm（以下は採捕禁止）", source: OMONO_RULES },
      { text: "高校生以下は無料", source: OMONO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kakunodate",
    name: "角館漁業協同組合",
    shortName: "角館漁協",
    prefecture: "秋田県",
    officialUrl: LIST,
    jurisdiction: { text: "夏瀬ダムから入見内川の合流点までの玉川と、桧木内川・院内川・入見内川などの支流。", source: PLAN },
    fees: [
      { label: "アユ 日券", price: "1,800円", note: "現場で払うと800円加算", source: KAKUNODATE_RULES },
      { label: "アユ 年券", price: "9,000円", source: KAKUNODATE_RULES },
      { label: "イワナ・ヤマメ・ウグイ 日券", price: "1,400円", source: KAKUNODATE_RULES },
      { label: "イワナ・ヤマメ・ウグイ 年券", price: "8,000円", source: KAKUNODATE_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "7/1〜10/31", source: KAKUNODATE_RULES },
      { fish: "イワナ・ヤマメ", period: TROUT, source: KAKUNODATE_RULES },
      { fish: "カジカ", period: "5/1〜12/31", source: KAKUNODATE_RULES },
      { fish: "ウグイ", period: ALL_YEAR, source: KAKUNODATE_RULES },
    ],
    rules: [
      { text: "玉川の夏瀬ダムから大尻高堰堤の下流90mまでは、1年中、釣り禁止", source: KAKUNODATE_RULES },
      { text: TROUT_SIZE, source: KAKUNODATE_RULES },
      { text: "高校生以下は無料", source: KAKUNODATE_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "anigawa",
    name: "阿仁川漁業協同組合",
    shortName: "阿仁川漁協",
    prefecture: "秋田県",
    officialUrl: LIST,
    jurisdiction: { text: "打当川の合流点から米代川までの阿仁川と、小又川（太平湖のダムより下流）・小阿仁川などの支流。", source: PLAN },
    fees: [
      { label: "アユ（友釣） 日券", price: "1,500円", note: "現場で払うと500円加算", source: ANI_RULES },
      { label: "アユ（友釣） 年券", price: "8,000円", source: ANI_RULES },
      { label: "イワナ・ヤマメ 日券", price: "1,500円", source: ANI_RULES },
      { label: "イワナ・ヤマメ 年券", price: "6,000円", source: ANI_RULES },
      { label: "ウグイ 年券", price: "2,000円", source: ANI_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "7/1〜10/15のうち、漁協が決める期間", source: ANI_RULES },
      { fish: "イワナ・ヤマメ", period: TROUT, source: GUIDE },
    ],
    rules: [
      { text: "森吉山ダムの中の指定場所や、杉沢発電所の取水口の上下50mなど、1年中、釣り禁止の区域あり", source: ANI_RULES },
      { text: "アユのルアー釣りは禁止", source: ANI_RULES },
      { text: "小・中学生は無料。高校生は半額", source: ANI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kazuno",
    name: "鹿角市河川漁業協同組合",
    shortName: "鹿角市河川漁協",
    prefecture: "秋田県",
    officialUrl: LIST,
    jurisdiction: { text: "岩手県境から土深井川の合流点までの米代川と、大湯川・小坂川・熊沢川・夜明島川などの支流。", source: PLAN },
    fees: [
      { label: "アユ 日券", price: "1,000円", source: GUIDE },
      { label: "アユ 年券", price: "10,000円", source: GUIDE },
      { label: "イワナ・ヤマメ・ウグイ 日券", price: "1,000円", source: GUIDE },
      { label: "イワナ・ヤマメ・ウグイ 年券", price: "5,000円", source: GUIDE },
    ],
    seasons: [{ fish: "イワナ・ヤマメ", period: TROUT, source: GUIDE }],
    rules: [
      { text: "サクラマスは別の券がいる（米代川水系サクラマス協議会。4/1〜7/31）", source: YONESHIRO_MASU_RULES },
      { text: "料金は、県の「秋田川釣りガイド」にある2024年1月時点の額", source: GUIDE },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "yoneshirogawa-sakuramasu",
    name: "米代川水系サクラマス協議会",
    shortName: "米代川水系サクラマス協議会",
    prefecture: "秋田県",
    officialUrl: LIST,
    jurisdiction: { text: "米代川と支流のうち、6つの漁協の区域と、常盤川の合流点から河口までの米代川。対象はサクラマスだけ。", source: PLAN },
    fees: [
      { label: "サクラマス 日券", price: "3,500円", note: "現場で払うと1,500円加算", source: YONESHIRO_MASU_RULES },
      { label: "サクラマス 年券", price: "15,000円", source: YONESHIRO_MASU_RULES },
    ],
    seasons: [{ fish: "サクラマス", period: "4/1〜7/31", source: YONESHIRO_MASU_RULES }],
    rules: [
      { text: "1人が1シーズンにとれるのは10尾まで。15cm以下はとれない", source: YONESHIRO_MASU_RULES },
      { text: "常盤川の本流と支流のほか、それぞれの漁協の決めた区間は、1年中、サクラマス釣り禁止", source: YONESHIRO_MASU_RULES },
      { text: "船を使ったサクラマス釣りは禁止", source: GUIDE },
      { text: "河口から半径1,000m以内の海は、3/1〜5/31にサクラマスをとってはいけない（県の規則）", source: GUIDE },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "koyoshigawa",
    name: "子吉川水系漁業協同組合",
    shortName: "子吉川水系漁協",
    prefecture: "秋田県",
    officialUrl: LIST,
    jurisdiction: { text: "上流から河口までの子吉川と、石沢川・鮎川・芋川・笹子川などの支流。", source: PLAN },
    fees: [
      { label: "アユ 日券", price: "1,500円", note: "現場で払うと500円加算", source: KOYOSHI_RULES },
      { label: "アユ 年券", price: "8,000円", source: KOYOSHI_RULES },
      { label: "イワナ・ヤマメ・コイ・フナ・ウグイ 日券", price: "1,000円", source: KOYOSHI_RULES },
      { label: "イワナ・ヤマメ・コイ・フナ・ウグイ 年券", price: "4,000円", source: KOYOSHI_RULES },
      { label: "サクラマス 日券", price: "3,500円", note: "3日券は8,000円、年券は15,000円", source: KOYOSHI_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "7/1〜10/31", source: KOYOSHI_RULES },
      { fish: "イワナ・ヤマメ", period: TROUT, source: KOYOSHI_RULES },
      { fish: "サクラマス", period: "4/1〜8/31", source: KOYOSHI_RULES },
      { fish: "コイ・フナ・ウグイ", period: ALL_YEAR, source: KOYOSHI_RULES },
    ],
    rules: [
      { text: "滝沢頭首工から矢島町の標木までは、1年中、釣り禁止", source: KOYOSHI_RULES },
      { text: "鮎川の産卵場（標木の上流300m〜下流1,500m）は、9/1〜10/31が釣り禁止", source: KOYOSHI_RULES },
      { text: "全長制限: イワナ・ヤマメ・サクラマス・コイ15cm（以下は採捕禁止）", source: KOYOSHI_RULES },
      { text: "小・中学生は無料。高校生は半額", source: KOYOSHI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const HINOKINAI: InlandFisherySpotLink = {
  coopId: "kakunodate",
  evidence: { text: "角館町の桧木内川は、玉川の支流として角館漁協の区域（内共第10号）", source: PLAN },
};
const ANI: InlandFisherySpotLink = {
  coopId: "anigawa",
  evidence: { text: "打当川の合流点〜米代川の阿仁川は、阿仁川漁協の区域（内共第19号）", source: PLAN },
};
// 調整池・東部承水路・西部承水路をまとめて八郎湖と呼ぶ（県「八郎湖の概要」）
const HACHIROKO: InlandFisherySpotLink = {
  outside: true,
  reason: {
    text: "八郎湖（調整池と東部・西部の承水路）には漁業権が設定されておらず、川の漁協の遊漁規則は及びません（秋田県内水面漁場管理委員会の議事録）。釣ったブラックバスとブルーギルを放すことは、県内のどこでも禁止です。防潮水門から下流の船越水道は、鉄橋まで、1/1〜8/31に魚や貝をとることが禁止されています。",
    source: HACHIROKO_MINUTES,
  },
};

export const AKITA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "omonogawa-ayu": { coopId: "yakunai-omonogawa", evidence: { text: "横手市雄物川町の雄物川は、羽後町との境〜旧旭川の合流点を管轄する役内・雄物川漁協の区域（内共第4号）", source: PLAN } },
  "hinokinaigawa-keiryu": HINOKINAI,
  "kakunodate-hinokinaigawa6": HINOKINAI,
  "anigawa-keiryu": ANI,
  "moriyoshi-anigawa6": ANI,
  "yoneshirogawa-upper-kazuno": { coopId: "kazuno", evidence: { text: "鹿角市の米代川は、岩手県境〜土深井川の合流点を管轄する鹿角市河川漁協の区域（内共第14号）", source: PLAN } },
  "yoneshirogawa-upper-trout": {
    coopId: "yoneshirogawa-sakuramasu",
    evidence: { text: "鹿角市から河口までの米代川は、サクラマスの漁業権の区域（内共第22号）", source: PLAN },
    note: "この券がいるのは、サクラマスを釣るときです。アユ・ヤマメ・イワナを釣るときは、区間ごとの漁協（鹿角市・大館市・北秋田市・能代市）の遊漁券がいります。",
  },
  "noshiro-yoneshiro-right-a12": {
    coopId: "yoneshirogawa-sakuramasu",
    evidence: { text: "常盤川の合流点〜河口の米代川は、サクラマスの漁業権の区域（内共第22号）", source: PLAN },
    note: "この券がいるのは、川でサクラマスを釣るときです。シーバスは対象に入っていません。河口から半径1,000m以内の海では、3/1〜5/31にサクラマスをとってはいけません。",
  },
  "chokai-yoshikigawa6": { coopId: "koyoshigawa", evidence: { text: "子吉川と笹子川などの支流は子吉川水系漁協の区域（内共第23号）", source: PLAN } },
  "yurihonjo-koyoshi-mid-a13": {
    coopId: "koyoshigawa",
    evidence: { text: "子吉川の本流は、上流から河口まで子吉川水系漁協の区域（内共第23号）", source: PLAN },
    note: "滝沢頭首工から矢島町の標木までは、1年中、釣り禁止です。",
  },
  "hachirogata-zansontou6": HACHIROKO,
  "hachirogata-choseiike-e8": HACHIROKO,
  "ogata-shosui-river-a11": HACHIROKO,
  "hiyamagawa-river-a11": {
    outside: true,
    reason: { text: "桧山川は、秋田県の内水面漁場計画（漁協の遊漁券がいる川の一覧）に入っていません。釣りができる場所かどうかは、現地の看板で確かめてください。", source: PLAN },
  },
};
