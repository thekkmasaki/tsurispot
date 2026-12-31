import type { InlandFisheryCoop, InlandFisherySeason, InlandFisherySpotLink, SourcedText } from "./types";

/**
 * 静岡県の内水面漁協（2026-12-31 確認）。
 * 出典: 静岡県の漁協ごとの遊漁規則、「内水面漁場計画」（漁業権ごとの区域と条件）、「内水面における遊漁のルールについて」（県のきまり）、
 *       静岡県漁業調整規則 第40条（河口の禁止区域）。
 * 伊東市松川・芝川観光・大井川・新大井川・天竜川・気田川の遊漁規則は、PDF が画像か文字化けで読めなかった。
 * この6つは料金を書かず、区域と県のきまりだけを載せる。狩野川は規則の料金表の列が崩れていて、魚と金額の対応が分からないので料金を書かない。
 */

const VERIFIED = "2026-12-31";
const PAGE = "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/";
const DOC = `${PAGE}028/126/`;
/** 漁協の住所と電話番号 */
const COOP_LIST = "https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisangyo/1040454/1027945.html";
const PLAN = `${PAGE}056/401/naisuimengyozyokeikaku.pdf`;
const RIGHTS = `${DOC}r5-2gyogyoukennitirann.pdf`;
const PREF_RULES = "https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisanshigen/1047550/1028120.html";
const REGULATION = `${PAGE}028/135/r6gyogyoutyousei_kisoku_kaisei.pdf`;
const ABE_RULES = `${DOC}abewarasinagawa20260101.pdf`;
const KANO_RULES = `${DOC}08_kanogawa.pdf`;
const OKITSU_RULES = `${DOC}13_okitsugawa.pdf`;

const AMAGO_PREF: InlandFisherySeason = { fish: "アマゴ・ヤマメ・イワナ", period: "3/1〜10/31のうち、漁協が決める期間", source: PREF_RULES };
const AYU_PREF: InlandFisherySeason = { fish: "アユ", period: "6/1〜翌1/31のうち、漁協が決める期間", source: PREF_RULES };
const EEL_PREF: InlandFisherySeason = { fish: "ウナギ", period: "3/1〜9/30", source: PREF_RULES };
const SIZE_PREF: SourcedText = { text: "全長制限（県のきまり）: アマゴ・イワナ・ニジマス12cm、コイ20cm、ウナギ13cm（以下は採捕禁止）", source: PREF_RULES };
const ASK_RULES: SourcedText = { text: "料金・解禁日・禁止区域は、漁協に電話で確認（番号は県の一覧にある）", source: COOP_LIST };

export const SHIZUOKA_COOPS: InlandFisheryCoop[] = [
  {
    id: "ito-matsukawa",
    name: "伊東市松川漁業協同組合",
    shortName: "伊東市松川漁協",
    prefecture: "静岡県",
    officialUrl: COOP_LIST,
    jurisdiction: { text: "渚橋から伊東市十足までの伊東大川と、落合川・奈畑川の下流側。", source: PLAN },
    fees: [],
    seasons: [AMAGO_PREF, AYU_PREF],
    rules: [
      { text: "奥野ダムの軸の上流300mから、付替トンネルの下流端までは、水産動植物をとってはいけない", source: PLAN },
      { text: "通学橋から河口までは、10/11〜11/15が禁止", source: REGULATION },
      SIZE_PREF,
      ASK_RULES,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kanogawa",
    name: "狩野川漁業協同組合",
    shortName: "狩野川漁協",
    prefecture: "静岡県",
    officialUrl: COOP_LIST,
    jurisdiction: { text: "永代橋（沼津市）から上流の狩野川と、大見川・黄瀬川・柿田川などの支流。", source: PLAN },
    fees: [],
    seasons: [
      { fish: "アユ", period: "5/20以降で漁協が公表する日〜12/31", source: KANO_RULES },
      { fish: "アマゴ・ニジマス", period: "3/1〜10/31（柿田川を除く）", source: KANO_RULES },
      { fish: "オイカワ", period: "1/1〜12/31", source: KANO_RULES },
      EEL_PREF,
    ],
    rules: [
      { text: "釣りができるのは、夜明けから日没まで（ウナギを除く）", source: KANO_RULES },
      { text: "石堂橋〜永代橋と柿田川の下流側は、10/11〜11/30に禁止がある", source: KANO_RULES },
      { text: "魚道の上下5m以内は、1年中禁止", source: KANO_RULES },
      { text: "全長制限: コイ20cm、ウグイ・ニジマス・アマゴ12cm、ウナギ26cm、オイカワ5cm（以下は採捕禁止）", source: KANO_RULES },
      { text: "中学生以下は無料。現場で払うと、料金が2倍になる", source: KANO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shibakawa",
    name: "芝川観光非出資漁業協同組合",
    shortName: "芝川観光漁協",
    prefecture: "静岡県",
    officialUrl: COOP_LIST,
    jurisdiction: { text: "富士宮市羽鮒から山梨県境までの富士川と、猪之頭の堰堤から下流の芝川、稲子川などの支流。", source: PLAN },
    fees: [],
    seasons: [AYU_PREF, AMAGO_PREF],
    rules: [SIZE_PREF, ASK_RULES],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "okitsugawa",
    name: "興津川非出資漁業協同組合",
    shortName: "興津川漁協",
    prefecture: "静岡県",
    officialUrl: COOP_LIST,
    jurisdiction: { text: "河口近くから上流の興津川と、中河内川・黒川・湯沢川などの支流。", source: PLAN },
    fees: [
      { label: "全魚種（釣り） 日券", price: "2,000円", note: "現場で払うと2,000円の追加", source: OKITSU_RULES },
      { label: "全魚種（釣り） 年券", price: "10,000円", source: OKITSU_RULES },
      { label: "オイカワ 日券", price: "1,000円", note: "年券は3,000円", source: OKITSU_RULES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: "5/20以降で漁協が公表する日〜12/31", source: OKITSU_RULES },
      { fish: "ウナギ", period: "4/1〜9/30", source: OKITSU_RULES },
      { fish: "アマゴ・ニジマス", period: "3/1〜10/14", source: OKITSU_RULES },
    ],
    rules: [
      { text: "新浦安橋（八木間町）から河口までは、10/11〜12/15が禁止", source: OKITSU_RULES },
      { text: "堰堤の魚道の上下10mと、堰堤の下流10mは、1年中禁止", source: OKITSU_RULES },
      { text: "アユは、午後7時〜午前5時の釣りが禁止", source: OKITSU_RULES },
      { text: "全長制限: アユ10cm、アマゴ・ニジマス15cm、ウナギ30cm（以下は採捕禁止）", source: OKITSU_RULES },
      { text: "中学生以下は無料", source: OKITSU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "abe-warashina",
    name: "安倍藁科川漁業協同組合",
    shortName: "安倍藁科川漁協",
    prefecture: "静岡県",
    officialUrl: COOP_LIST,
    jurisdiction: { text: "河口の0km地点から上流の安倍川と、藁科川・足久保川・中河内川・丸子川などの支流。", source: PLAN },
    fees: [
      { label: "オイカワ以外の全魚種 日券", price: "1,500円", note: "現場で払うと1,000円の追加", source: ABE_RULES },
      { label: "オイカワ以外の全魚種 年券", price: "7,000円", source: ABE_RULES },
      { label: "梅ヶ島の常設釣場（アマゴ） 日券", price: "3,000円", note: "小学生は1,500円", source: ABE_RULES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: "6/1以降で漁協が決める日〜11/30", source: ABE_RULES },
      { fish: "アマゴ・ニジマス", period: "3/1〜9/30", source: ABE_RULES },
      { fish: "ウナギ", period: "4/1〜9/30", source: ABE_RULES },
    ],
    rules: [
      { text: "東名高速の安倍川橋から河口までは、1年中、すべての魚とすべての釣り方が禁止", source: ABE_RULES },
      { text: "ほかの1年中の禁止区域: 清沢えん堤の上下流100m、日向大川えん堤の上下流200m（藁科川）、黒樫沢、原橋から上流の中尾沢、緑橋から下流の大門川", source: ABE_RULES },
      { text: "釣りができるのは、夜明けから日没まで（ウナギを除く）", source: ABE_RULES },
      { text: "ルアーとフライは、使える区域と期間が決まっている", source: ABE_RULES },
      { text: "全長制限: アユ7cm、アマゴ・ニジマス12cm、ウナギ30cm（以下は採捕禁止）", source: ABE_RULES },
      { text: "中学生以下と、オイカワの釣りは無料", source: ABE_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ooigawa-shizuoka",
    name: "大井川非出資漁業協同組合・新大井川非出資漁業協同組合（大井川・内共第17号）",
    shortName: "大井川漁協・新大井川漁協",
    prefecture: "静岡県",
    officialUrl: COOP_LIST,
    jurisdiction: { text: "河口近くから奥泉ダムまでの大井川と、寸又川・笹間川・家山川・伊久美川などの支流。2つの漁協が受け持つ。", source: PLAN },
    fees: [],
    seasons: [AYU_PREF, AMAGO_PREF, EEL_PREF],
    rules: [
      { text: "富士見橋から河口までは、10/11〜11/15が禁止", source: REGULATION },
      { text: "長島ダムの上流500m〜市代橋などは、水産動植物をとってはいけない", source: PLAN },
      SIZE_PREF,
      ASK_RULES,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tenryugawa-shizuoka",
    name: "天竜川漁業協同組合",
    shortName: "天竜川漁協",
    prefecture: "静岡県",
    officialUrl: COOP_LIST,
    jurisdiction: { text: "河口近くから秋葉ダムまでの天竜川と、一雲済川・二俣川・百古里川・横山川などの支流。", source: PLAN },
    fees: [],
    seasons: [AYU_PREF, AMAGO_PREF, EEL_PREF],
    rules: [{ text: "浜北大橋から河口までは、10/1〜11/15が禁止", source: REGULATION }, SIZE_PREF, ASK_RULES],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ketagawa",
    name: "気田川漁業協同組合",
    shortName: "気田川漁協",
    prefecture: "静岡県",
    officialUrl: COOP_LIST,
    jurisdiction: { text: "天竜川との合流点から上流の気田川と、熊切川・杉川・石切川・不動川などの支流。", source: RIGHTS },
    fees: [],
    seasons: [AYU_PREF, AMAGO_PREF, EEL_PREF],
    rules: [SIZE_PREF, ASK_RULES],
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

/**
 * 対応づけていないもの
 * - tenryugawa-kakou-e8・shizuoka-abekawa-kakou-a13: 漁業権の対象の魚（アユ・ウナギなど）をねらう場所ではなく、遊漁券が必要と言い切れない。
 *   禁止の区域と期間は spot-ban-rivers-kanto-tokai.ts にある
 * - tanukiko6: 田貫湖キャンプ場が釣りの年間証を売っているが、料金と、だれに必要かを確かめられていない（漁業権の一覧には入っていない）
 */
export const SHIZUOKA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "kanogawa-ayu": link("kanogawa", "狩野川は、沼津市の永代橋から上流が狩野川漁協の区域（内共第8号）"),
  "shibakawa-keiryu": link("shibakawa", "芝川は、富士宮市猪之頭から下流が芝川観光漁協の区域（内共第12号）"),
  "okitsugawa-shimizu-okitsu-a12": link("okitsugawa", "興津川は、河口近くから上流が興津川漁協の区域（内共第13号）"),
  "abekawa-river": link("abe-warashina", "安倍川は、河口の0km地点から上流が安倍藁科川漁協の区域（内共第14号）"),
  "ooigawa-lower-unagi": link("ooigawa-shizuoka", "大井川は、河口近くから奥泉ダムまでが、大井川漁協と新大井川漁協の区域（内共第17号）"),
  "oigawa-upper-sumatakyo": link(
    "ooigawa-shizuoka",
    "寸又川は、大井川漁協と新大井川漁協の区域（内共第17号）",
    "奥泉ダムから上の大井川は区域が違い、井川ダムから上流は井川漁協の区域です。",
  ),
  "tenryugawa-middle": link("tenryugawa-shizuoka", "二俣町の天竜川は、河口近くから秋葉ダムまでを受け持つ天竜川漁協の区域（内共第21号）"),
  "tenryugawa-lower-unagi": link("tenryugawa-shizuoka", "天竜川の下流は、河口近くから秋葉ダムまでを受け持つ天竜川漁協の区域（内共第21号）"),
  "ketagawa-river": link("ketagawa", "春野町の気田川は、気田川漁協の区域（内共第25号）", undefined, RIGHTS),
  "matsukawako-okuno-dam": link(
    "ito-matsukawa",
    "松川湖は伊東大川の奥野ダムの湖。伊東大川の漁業権（内共第1号）の条件に、奥野ダムの上流の禁止区域がのっている",
    "奥野ダムの軸の上流300mから付替トンネルの下流端までは、1年中、釣り禁止です。湖で釣りができる場所と期間は、漁協に確認してください。",
  ),

  "hamanako-miyakodagawa": outside("都田川漁協の区域は、浜松市の都田橋から上流です。浜名湖の近くの河口は入っていません。県の漁業調整規則で、都田川の潜竜橋から田米寺橋までは、毎年10/11〜11/15、釣りを含めて魚などをとることが禁止です。"),
  "fujikawa-kakou": outside("富士川の漁協の区域は、富士宮市羽鮒から上流です。河口は入っていません。"),
  "shimizu-tomoegawa-kakou": outside("静岡県の内水面の漁業権の一覧に、清水の巴川は入っていません。", RIGHTS),
  "kakegawa-kikugawa-kakou-e8": outside("静岡県の内水面の漁業権の一覧に、菊川は入っていません。", RIGHTS),
  "kakegawa-ootagawa-kakou-a13": outside("太田川漁協の区域は、袋井市の深山橋から上流です。河口は入っていません。"),
  "hamamatsu-magomegawa-kakou-a13": outside("静岡県の内水面の漁業権の一覧に、馬込川は入っていません。", RIGHTS),
};
