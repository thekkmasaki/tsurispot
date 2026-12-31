import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 千葉県の内水面漁協（2026-12-31 確認）。
 * 出典: 千葉県「内水面の遊漁（釣り）の紹介」（漁協ごとの釣りの料金）、「千葉県の川や湖沼で釣りをする皆さんへ」（漁業権の一覧と連絡先）、
 *       内水面の漁場の図（川ごとの起点と終点）、「遊漁のルールに関するよくある問合せ」、千葉県漁業調整規則。
 * 県の遊漁規則の PDF は画像だけで文字を読めなかったので、漁協ごとの禁止区域は書いていない。
 * 江戸川（東京都内共第11号）と利根川の内共第14号は saitama.ts にある。
 */

const VERIFIED = "2026-12-31";
/** 漁業権の一覧と、漁協の電話番号がのっている県のページ */
const GUIDE = "https://www.pref.chiba.lg.jp/suisan/gyogyou/kawazuri/kawazuri.html";
const FEES = "https://www.pref.chiba.lg.jp/gyoshigen/naisuimen/yuugyo.html";
/** 料金の一覧。現場で買うときの追加の額はこちらだけにある（令和5年9月1日現在。日券・年券の額は FEES のページと同じ） */
const FEE_LIST = "https://www.pref.chiba.lg.jp/suisan/gyogyou/kawazuri/documents/yuugyoryoukinnitirann.pdf";
/** 県のよくある問合せ（対象でない魚・漁業権のない川） */
const QA = "https://www.pref.chiba.lg.jp/suisan/gyogyou/kawazuri/documents/yugyoqa.pdf";
const MAP = "https://www.pref.chiba.lg.jp/suisan/iken/r4/documents/04gyojyouzu.pdf";
const RIGHTS = "https://www.pref.chiba.lg.jp/suisan/iken/r4/documents/02soangaiyou.pdf";
const REGULATION = "https://www.pref.chiba.lg.jp/suisan/gyogyou/kawazuri/documents/20250307kisoku.pdf";
const KAMEYAMA_DAM = "https://www.pref.chiba.lg.jp/d-kameyama/jimusyokaronoonegai.html";
const TOKYO_PLAN_DRAFT = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4";

const ALL_YEAR = "1/1〜12/31";
const SHARED = { label: "県内共通券 年券", price: "6,000円", note: "アユとにじます以外", source: FEES };
const CARP_LIMIT = { text: "全長制限（県のきまり）: コイ18cm（以下は採捕禁止）", source: REGULATION };
const ASK = { text: "禁止区域や釣り方の決まりは川ごとに違う。釣りの前に漁協に確認", source: FEES };
const MINNOWS = "コイ・フナ・ウナギ";

export const CHIBA_COOPS: InlandFisheryCoop[] = [
  {
    id: "yorogawa",
    name: "養老川漁業協同組合",
    shortName: "養老川漁協",
    prefecture: "千葉県",
    officialUrl: GUIDE,
    jurisdiction: { text: "大多喜町会所の隧道から、市原市五井海岸の石油パイプラインまでの養老川（高滝湖を含む）と、平蔵川・内田川・古敷谷川などの支流。", source: MAP },
    fees: [
      { label: "フナなど（アユ以外の釣り） 日券", price: "660円", note: "現場で買うと300円の追加", source: FEE_LIST },
      { label: "フナなど（アユ以外の釣り） 年券", price: "4,400円", source: FEES },
      { label: "アユ（釣り） 日券", price: "2,200円", source: FEES },
      { label: "アユ（釣り） 年券", price: "7,700円", source: FEES },
      SHARED,
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜9/30", source: FEES },
      { fish: `${MINNOWS}・オイカワ・ウグイ・ワカサギ`, period: ALL_YEAR, source: RIGHTS },
    ],
    rules: [CARP_LIMIT, ASK],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "obitsugawa",
    name: "小櫃川漁業協同組合",
    shortName: "小櫃川漁協",
    prefecture: "千葉県",
    officialUrl: GUIDE,
    jurisdiction: { text: "白岩橋から木更津市畔戸の標柱までの小櫃川（亀山湖を含む）と、笹川（笹川湖を含む）・猪ノ川・松川などの支流。", source: MAP },
    fees: [
      { label: "フナなど（アユ以外の釣り） 日券", price: "450円", note: "現場で買うと550円の追加", source: FEE_LIST },
      { label: "フナなど（アユ以外の釣り） 年券", price: "4,000円", source: FEES },
      { label: "アユ（釣り） 日券", price: "1,000円", source: FEES },
      { label: "アユ（釣り） 年券", price: "4,000円", source: FEES },
      SHARED,
    ],
    seasons: [
      { fish: "アユ", period: "6/15〜9/30", source: FEES },
      { fish: `${MINNOWS}・オイカワ・ウグイ・ニジマス・ワカサギ`, period: ALL_YEAR, source: RIGHTS },
    ],
    rules: [
      { text: "亀山ダムと片倉ダムの本体の上下流200mは、人も船も立入禁止", source: KAMEYAMA_DAM },
      { text: "桟橋を使うには、ボート組合の許可が必要。エンジンつきのボートは原則禁止", source: KAMEYAMA_DAM },
      CARP_LIMIT,
      ASK,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nabakigawa",
    name: "南白亀川漁業協同組合",
    shortName: "南白亀川漁協",
    prefecture: "千葉県",
    officialUrl: GUIDE,
    jurisdiction: { text: "清水地区の水門から河口の導流堤までの南白亀川と、赤目川。", source: MAP },
    fees: [
      { label: "フナなど（釣り） 日券", price: "300円", note: "現場で買うと100円の追加", source: FEE_LIST },
      { label: "フナなど（釣り） 年券", price: "2,000円", source: FEES },
      SHARED,
    ],
    seasons: [{ fish: MINNOWS, period: ALL_YEAR, source: RIGHTS }],
    rules: [{ text: "シジミには漁協の漁業権があるので、とってはいけない", source: RIGHTS }, CARP_LIMIT, ASK],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "teganuma",
    name: "手賀沼漁業協同組合・我孫子手賀沼漁業協同組合",
    shortName: "手賀沼の2漁協",
    prefecture: "千葉県",
    officialUrl: GUIDE,
    jurisdiction: { text: "手賀沼と下手賀沼の全面、手賀川、呼塚橋から下流の大堀川、中之橋から下流の大津川など。", source: MAP },
    fees: [
      { label: "フナなど（釣り） 日券", price: "500円", source: FEES },
      { label: "フナなど（釣り） 年券", price: "3,000円", source: FEES },
      SHARED,
    ],
    seasons: [{ fish: `${MINNOWS}・ワカサギ`, period: ALL_YEAR, source: RIGHTS }],
    rules: [CARP_LIMIT, ASK],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "inbanuma",
    name: "印旛沼漁業協同組合",
    shortName: "印旛沼漁協",
    prefecture: "千葉県",
    officialUrl: GUIDE,
    jurisdiction: { text: "西印旛沼と北印旛沼の全面、印旛捷水路、長門川、村上橋までの新川、手繰橋から下流の手繰川、鹿島川など（中央排水路は除く）。", source: MAP },
    fees: [
      { label: "フナなど（釣り） 日券", price: "500円", note: "現場で買うと100円の追加", source: FEE_LIST },
      { label: "フナなど（釣り） 年券", price: "3,000円", source: FEES },
      SHARED,
    ],
    seasons: [{ fish: `${MINNOWS}・ワカサギ・モツゴ`, period: ALL_YEAR, source: RIGHTS }],
    rules: [CARP_LIMIT, ASK],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "sawara-tone",
    name: "佐原漁業協同組合（利根川・内共第10号）",
    shortName: "佐原漁協",
    prefecture: "千葉県",
    officialUrl: GUIDE,
    jurisdiction: { text: "香取市と神崎町の境から、香取市一ノ分目までの利根川のうち、千葉県側。", source: MAP },
    fees: [
      { label: "フナなど（釣り） 日券", price: "200円", note: "現場で買うと100円の追加", source: FEE_LIST },
      { label: "フナなど（釣り） 年券", price: "1,000円", source: FEES },
      SHARED,
    ],
    seasons: [{ fish: MINNOWS, period: ALL_YEAR, source: RIGHTS }],
    rules: [
      { text: "利根川河口堰の上下流110mは、1年中、すべての魚が禁止", source: REGULATION },
      CARP_LIMIT,
      ASK,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const link = (coopId: string, text: string, note?: string): InlandFisherySpotLink => ({
  coopId,
  evidence: { text, source: MAP },
  ...(note ? { note } : {}),
});
const outside = (text: string, source: string): InlandFisherySpotLink => ({ outside: true, reason: { text, source } });

const BASS_NOTE = "千葉県の案内では、ブラックバスなど対象でない魚だけをねらうときは、遊漁券はいりません。コイ・フナ・ウナギなどがかかったときは、放しても遊漁券が必要です。";
const INBANUMA = link("inbanuma", "印旛沼は、西印旛沼も北印旛沼も全面が印旛沼漁協の区域（内共第8号）", BASS_NOTE);
const SAWARA_NOTE =
  "一ノ分目から下流の利根川河口堰までは、笹川・北総・中利根の3漁協の区域で、釣りの日券は300円、年券は2,000円です。茨城県側には、別の漁協の区域があります。";
const SAWARA = link("sawara-tone", "香取市佐原の利根川は、佐原漁協の区域（内共第10号）", SAWARA_NOTE);
const EDOGAWA_FLOODWAY = outside(
  "江戸川の4漁協の区域は、行徳可動堰から上流です。妙典などの江戸川放水路は、堰より下流なので入っていません。",
  TOKYO_PLAN_DRAFT,
);

/**
 * 対応づけていないもの
 * - kuriyamagawa-kakou・yorogawa-kakko6・obitsu-kakko6: 河口も漁協の区域に入るが、対象の魚（コイ・フナ・ウナギなど）をねらう場所ではなく、
 *   遊漁券が必要と言い切れない
 * - tone-river-mouth: 河口堰の上流（3漁協の区域）と下流（魚の漁業権なし）のどちらを指すか決められない
 * - teganuma-canal-tanago: 用水路は、漁場の図の区域にのっていない
 * - yatsu-canal-dojou: 釣りをしてよい水路か確かめられていない
 */
export const CHIBA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "yorogawa-river": link("yorogawa", "養老川は、大多喜町から市原市の河口近くまでが、養老川漁協の区域（内共第1号）"),
  "takatakiko-bass": link("yorogawa", "高滝湖は、養老川漁協の区域（内共第1号）に含まれる", BASS_NOTE),
  "kimitsu-kameyamako-a13": link("obitsugawa", "亀山湖は、小櫃川漁協の区域（内共第2号）に含まれる", BASS_NOTE),
  "nabakigawa-kakko6": link(
    "nabakigawa",
    "南白亀川は、河口の導流堤までが南白亀川漁協の区域（内共第5号）",
    "対象の魚は、コイ・フナ・ウナギです。シーバスやハゼだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "teganuma-lake": link("teganuma", "手賀沼は、全面が手賀沼漁協と我孫子手賀沼漁協の区域（内共第7号）", BASS_NOTE),
  "inbanuma-bass": INBANUMA,
  "inbanuma-raigyo": INBANUMA,
  "inbanuma-yachiyo-sakura-a12": INBANUMA,
  "tonegawa-sawara": SAWARA,
  "tonegawa-lower-chiba": SAWARA,
  "tonegawa-lower-unagi": link(
    "sawara-tone",
    "香取市佐原の利根川は、佐原漁協の区域（内共第10号）",
    `${SAWARA_NOTE}河口堰より下流には、魚の漁業権がありません。`,
  ),

  "edogawa-hosuiro6": EDOGAWA_FLOODWAY,
  "edogawa-housui-ichikawa-a11": EDOGAWA_FLOODWAY,
  "kyu-edogawa-mouth": outside("江戸川の4漁協の区域に入る旧江戸川は、上流側だけです。舞浜の河口は入っていません。", TOKYO_PLAN_DRAFT),
  "hanamigawa-tenaga": outside(
    "千葉県は、花見川を、魚の漁業権がない川にあげています。八千代市の村上橋から上流の新川は、印旛沼漁協の区域です。",
    QA,
  ),
  "mishimako-herabuna": outside(
    "小糸川漁協の区域は、三島ダムの下流100mから下流です。三島湖は入っていません。ボートや桟橋の料金と決まりは、湖の釣舟店に確認してください。",
    MAP,
  ),
  "tozurahara-dam": outside(
    "湊川漁協の区域は、戸面原ダムの下流端から下流です。ダム湖は入っていません。ボートの料金と決まりは、戸面原ダムの貸船の組合に確認してください。",
    MAP,
  ),
};
