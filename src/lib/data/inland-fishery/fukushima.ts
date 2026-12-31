import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 福島県の内水面漁協（2026-12-31 確認）。
 * 出典: 福島県水産課が載せている漁協ごとの遊漁規則（2026-11-27 更新のページ）、漁場計画（漁場の区域）、
 *       内水面の採捕・出荷制限等の措置一覧（2026-11-12 現在）、福島県漁業調整規則。
 *
 * - 檜枝岐村漁協の規則は 2027-01-01 施行の新しいもの。
 * - 阿武隈川漁協は、料金表の魚種と金額の対応を確かめられなかったので、料金を書いていない。会津非出資漁協は、確かめられたアユの日券だけ書いた。
 * - 河口の5か所（真野川・新田川・請戸川・夏井川・鮫川）は、川の中が県の規則で1年中採捕禁止。遊漁券を買っても釣れないので、
 *   漁協に結びつけず outside で理由を書く。
 */

const VERIFIED = "2026-12-31";
const PDF = "https://www.pref.fukushima.lg.jp/uploaded/attachment/";
const LIST = "https://www.pref.fukushima.lg.jp/sec/36035e/naisuimenkyoudougyojyoukeikaku.html";
const PLAN = `${PDF}575297.pdf`;
const RADIATION = `${PDF}770991.pdf`;
const PREF_RULE = "https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html";

const HIBARA = `${PDF}593046.pdf`;
const ONOGAWA = `${PDF}593045.pdf`;
const INAWASHIRO = `${PDF}593043.pdf`;
const AKIMOTO = `${PDF}593044.pdf`;
const IHOKU = `${PDF}726230.pdf`;
const SEIBU = `${PDF}593057.pdf`;
const HINOEMATA = `${PDF}772908.pdf`;
const AIZU = `${PDF}593049.pdf`;
const ABUKUMA = `${PDF}593041.pdf`;
const NATSUI = `${PDF}593039.pdf`;

const ALL_YEAR = "1/1〜12/31";
const TROUT = "4/1〜9/30";
const DESK = "組合事務所か取扱所で買うとき。現場では";

/** 桧原湖と小野川湖は、区域だけが違い、料金・期間・規則が同じ */
function hibaraCoop(id: string, lake: string, source: string): InlandFisheryCoop {
  return {
    id,
    name: "檜原漁業協同組合",
    shortName: "檜原漁協",
    prefecture: "福島県",
    officialUrl: LIST,
    jurisdiction: { text: `${lake}と、${lake}に流れ込む川。`, source: PLAN },
    fees: [
      { label: "岸釣り・ドーム船・屋形船 日券", price: "700円", note: `${DESK}1,000円`, source },
      { label: "船釣り 日券", price: "1,000円", note: `${DESK}1,500円`, source },
      { label: "年券", price: "12,000円", source },
      { label: "流れ込む川のイワナ・ヤマメ シーズン券", price: "6,000円", source },
    ],
    seasons: [
      { fish: "ワカサギ", period: "1/1〜3/31と11/1〜12/31", source },
      { fish: "イワナ・ヤマメ", period: TROUT, source },
      { fish: "コイ・フナ", period: ALL_YEAR, source },
    ],
    rules: [
      { text: "日没から日の出までは釣り禁止", source },
      { text: "全長制限: イワナ・ヤマメ15cm、コイ10cm、フナ7cm（以下は採捕禁止）", source },
      { text: "中学生以下と、障害者手帳を持つ人は無料", source },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  };
}

export const FUKUSHIMA_COOPS: InlandFisheryCoop[] = [
  hibaraCoop("hibara-fukushima", "桧原湖", HIBARA),
  hibaraCoop("onogawako-fukushima", "小野川湖", ONOGAWA),
  {
    id: "inawashiro",
    name: "猪苗代・秋元非出資漁業協同組合",
    shortName: "猪苗代・秋元漁協",
    prefecture: "福島県",
    officialUrl: LIST,
    jurisdiction: { text: "猪苗代湖と、湖に流れ込む川（酸川などを除く）。", source: PLAN },
    fees: [
      { label: "岸釣り 日券", price: "700円", note: `${DESK}1,000円`, source: INAWASHIRO },
      { label: "岸釣り 年券", price: "7,000円", source: INAWASHIRO },
      { label: "船釣り 日券", price: "1,000円", note: `${DESK}1,500円`, source: INAWASHIRO },
      { label: "船釣り 年券", price: "9,500円", source: INAWASHIRO },
    ],
    seasons: [
      { fish: "ワカサギ", period: "1/1〜3/31と10/1〜12/31", source: INAWASHIRO },
      { fish: "イワナ・ヤマメ", period: TROUT, source: INAWASHIRO },
      { fish: "コイ・フナ・ウグイ", period: ALL_YEAR, source: INAWASHIRO },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 新前浜の湿地帯と、郡山市の浜路浜にある水道の取水口のまわり（岸沿いに左右200m、沖へ280m）。達沢川の不動滝の上下500mも禁止", source: INAWASHIRO },
      { text: "舟津川の河口から堰までにある、ませ場（魚の産卵場）の上下10mは、5/1〜7/31が釣り禁止", source: INAWASHIRO },
      { text: "まき餌釣りができるのは、上戸浜・加賀浜・浜路浜・小倉沢浜・大向浜の決められた区間と時期だけ", source: INAWASHIRO },
      { text: "全長制限: イワナ・ヤマメ・コイ15cm、フナ・ウグイ6cm（以下は採捕禁止）", source: INAWASHIRO },
      { text: "中学生以下は無料", source: INAWASHIRO },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "akimotoko",
    name: "猪苗代・秋元非出資漁業協同組合",
    shortName: "猪苗代・秋元漁協",
    prefecture: "福島県",
    officialUrl: LIST,
    jurisdiction: { text: "秋元湖と、湖に流れ込む川。", source: PLAN },
    fees: [
      { label: "岸釣り・穴釣り 日券", price: "700円", note: `${DESK}1,000円`, source: AKIMOTO },
      { label: "岸釣り・穴釣り 年券", price: "7,000円", source: AKIMOTO },
      { label: "船釣り 日券", price: "1,000円", note: `${DESK}1,500円`, source: AKIMOTO },
      { label: "船釣り 年券", price: "9,500円", source: AKIMOTO },
    ],
    seasons: [
      { fish: "ワカサギ", period: "1/1〜3/31と10/1〜12/31", source: AKIMOTO },
      { fish: "イワナ・ヤマメ", period: TROUT, source: AKIMOTO },
      { fish: "コイ・フナ・ウグイ", period: ALL_YEAR, source: AKIMOTO },
    ],
    rules: [
      { text: "全長制限: イワナ・ヤマメ・コイ15cm、フナ・ウグイ6cm（以下は採捕禁止）", source: AKIMOTO },
      { text: "中学生以下は無料", source: AKIMOTO },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ihoku",
    name: "伊北地区非出資漁業協同組合",
    shortName: "伊北漁協",
    prefecture: "福島県",
    officialUrl: LIST,
    jurisdiction: { text: "滝湖・只見湖・田子倉湖と、流れ込む川（伊南川と、大鳥発電所の堰堤から上流の只見川を除く）。", source: PLAN },
    fees: [
      { label: "竿釣り 日券", price: "1,000円", note: `${DESK}1,500円`, source: IHOKU },
      { label: "竿釣り 年券", price: "4,500円", source: IHOKU },
      { label: "船釣り 日券", price: "3,500円", note: "同乗者は1人1日1,000円", source: IHOKU },
      { label: "船釣り 年券", price: "15,000円", source: IHOKU },
    ],
    seasons: [
      { fish: "イワナ・ヤマメ", period: TROUT, source: IHOKU },
      { fish: "ワカサギ", period: "7/1〜12/31", source: IHOKU },
      { fish: "コイ・ウグイ", period: ALL_YEAR, source: IHOKU },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 大鳥発電所の堰堤の下流850m、田子倉発電所の堰堤の上流の決められた区域と下流500m、只見発電所の堰堤の上下300m、滝発電所の堰堤の上流200m", source: IHOKU },
      { text: "叶津川と蒲生川の、只見線の鉄橋から只見川の合流点までは、5/15〜6/30が釣り禁止", source: IHOKU },
      { text: "竿は1人2本まで", source: IHOKU },
      { text: "全長制限: イワナ・ヤマメ・コイ15cm、ウグイ7cm（以下は採捕禁止）", source: IHOKU },
      { text: "小学生以下は無料。中学生は半額", source: IHOKU },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "minamiaizu-seibu",
    name: "南会津西部非出資漁業協同組合",
    shortName: "南会津西部漁協",
    prefecture: "福島県",
    officialUrl: LIST,
    jurisdiction: { text: "伊南川の本流と支流（檜枝岐村との境から上流の檜枝岐川と、長浜沢を除く）。", source: PLAN },
    fees: [
      { label: "アユ 日券", price: "2,500円", note: `${DESK}5,000円`, source: SEIBU },
      { label: "アユ 年券", price: "12,000円", source: SEIBU },
      { label: "イワナ・ヤマメ・ウグイ 日券", price: "1,100円", note: `${DESK}2,000円`, source: SEIBU },
      { label: "イワナ・ヤマメ・ウグイ 年券", price: "6,500円", source: SEIBU },
    ],
    seasons: [
      { fish: "アユ", period: "7/1〜12/31のうち漁協が決める期間", source: SEIBU },
      { fish: "イワナ・ヤマメ", period: TROUT, source: SEIBU },
      { fish: "ウグイ", period: ALL_YEAR, source: SEIBU },
    ],
    rules: [
      { text: "アユ釣りの竿は1人1本", source: SEIBU },
      { text: "全長制限: イワナ・ヤマメ15cm、ウグイ7cm（以下は採捕禁止）", source: SEIBU },
      { text: "小学生以下は無料。中学生と女性は半額", source: SEIBU },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hinoemata",
    name: "檜枝岐村漁業協同組合",
    shortName: "檜枝岐村漁協",
    prefecture: "福島県",
    officialUrl: LIST,
    jurisdiction: { text: "南会津町との境から上流の檜枝岐川と支流、只見川の支流の大津岐川など。", source: PLAN },
    fees: [
      { label: "イワナ・ヤマメ 日券", price: "1,300円", note: `${DESK}2,000円`, source: HINOEMATA },
      { label: "イワナ・ヤマメ 年券", price: "6,000円", source: HINOEMATA },
    ],
    seasons: [{ fish: "イワナ・ヤマメ", period: TROUT, source: HINOEMATA }],
    rules: [
      { text: "釣り禁止の区域: 実川と舟岐川の、合流点から上流の砂防えん堤まで。高石沢の御池田代から上流、大江川の大江橋から上流", source: HINOEMATA },
      { text: "竿は1人2本まで", source: HINOEMATA },
      { text: "全長制限: イワナ・ヤマメ15cm（以下は採捕禁止）", source: HINOEMATA },
      { text: "小学生以下は無料。中学生は半額", source: HINOEMATA },
    ],
    seasonYear: "2027",
    verifiedAt: VERIFIED,
  },
  {
    id: "aizu",
    name: "会津非出資漁業協同組合",
    shortName: "会津漁協",
    prefecture: "福島県",
    officialUrl: LIST,
    jurisdiction: { text: "会津若松市（河東を除く）・会津美里町・下郷町などの大川（阿賀川）、上開津橋から上流の宮川、湯川。", source: PLAN },
    fees: [
      { label: "アユ 日券", price: "2,500円", source: AIZU },
    ],
    seasons: [
      { fish: "アユ", period: "6/1から後の、漁協が決める日〜12/31", source: AIZU },
      { fish: "イワナ・ヤマメ", period: TROUT, source: AIZU },
      { fish: "ウグイ・ウナギ・ワカサギ", period: ALL_YEAR, source: AIZU },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 大川ダム・東山ダム・新宮川ダムの上下500m、東山発電所の堰堤の上流100m", source: AIZU },
      { text: "4/20〜4/28は、区間ごとに3日ずつ釣り禁止になる（大川は、蟹川橋から下流が4/20〜22、蟹川橋から本郷鉄橋までが4/23〜25、本郷鉄橋から上流が4/26〜28。湯川と宮川にもある）", source: AIZU },
      { text: "アユ釣りは竿1本で、リールは使えない", source: AIZU },
      { text: "アユ以外の遊漁料は、釣りの前に漁協に確かめてください", source: AIZU },
      { text: "全長制限: イワナ・ヤマメ15cm、ウグイ6cm、ウナギ21cm（以下は採捕禁止）", source: AIZU },
      { text: "小学生以下は無料", source: AIZU },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "abukumagawa-fukushima",
    name: "阿武隈川漁業協同組合",
    shortName: "阿武隈川漁協",
    prefecture: "福島県",
    officialUrl: LIST,
    jurisdiction: { text: "福島県内の阿武隈川の本流と支流（白河市の南湖、福島市の松川などを除く）。", source: PLAN },
    fees: [],
    seasons: [
      { fish: "アユ", period: "7/1〜12/31のうち漁協が決める期間", source: ABUKUMA },
      { fish: "イワナ・ヤマメ", period: TROUT, source: ABUKUMA },
    ],
    rules: [
      { text: "福島市の信夫発電所の堰堤の上流350m〜下流250mと、須賀川市の乙字橋の上流100m〜下流300mは、県の規則で1年中、採捕禁止", source: PREF_RULE },
      { text: "小学生以下は無料。中学生は1年700円", source: ABUKUMA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "natsuigawa",
    name: "夏井川漁業協同組合",
    shortName: "夏井川漁協",
    prefecture: "福島県",
    officialUrl: LIST,
    jurisdiction: { text: "いわき市・小野町などの夏井川の本流と支流（新川と南横川を除く）。", source: PLAN },
    fees: [
      { label: "全魚種 日券", price: "2,000円", note: `${DESK}3,000円`, source: NATSUI },
      { label: "全魚種 年券", price: "7,000円", note: "高校生は3,000円", source: NATSUI },
      { label: "コイ・フナ・ウグイ・ウナギ 日券", price: "1,000円", note: `${DESK}1,500円`, source: NATSUI },
    ],
    seasons: [
      { fish: "アユ", period: "6月第4土曜〜12/31のうち漁協が決める期間", source: NATSUI },
      { fish: "イワナ・ヤマメ", period: TROUT, source: NATSUI },
    ],
    rules: [
      { text: "イワナは、籠場の滝から愛谷堰までの夏井川と支流（小玉ダムより上流を除く）で、放射性物質の検査の結果により、県が採捕の自粛を求めている（2026年11月13日現在）", source: RADIATION },
      { text: "1年中、釣り禁止の区域: 磐城舞子橋から下流の全域、愛谷堰から下流100m、小野町の平館橋の上流1,200m地点〜五條橋", source: NATSUI },
      { text: "広畑橋〜平大橋の下流300mと、好間川の独古内堰から合流点までは、9/20〜11/30が釣り禁止", source: NATSUI },
      { text: "竿の長さは10mまで。アユ釣りの竿は1人1本", source: NATSUI },
      { text: "全長制限: イワナ・ヤマメ15cm、ウナギ21cm、ウグイ6cm（以下は採捕禁止）", source: NATSUI },
      { text: "中学生以下は無料", source: NATSUI },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

function link(coopId: string, text: string, note?: string): InlandFisherySpotLink {
  return { coopId, evidence: { text, source: PLAN }, ...(note ? { note } : {}) };
}

const outside = (text: string, source: string): InlandFisherySpotLink => ({ outside: true, reason: { text, source } });

const HIBARAKO = link("hibara-fukushima", "桧原湖は檜原漁協の区域（内共第16号）", "日没から日の出までは、釣り禁止です。");
const INAWASHIROKO = link("inawashiro", "猪苗代湖は猪苗代・秋元漁協の区域（内共第13号）");
const AKIMOTOKO = link("akimotoko", "秋元湖は猪苗代・秋元漁協の区域（内共第14号）");
const TADAMI = link("ihoku", "只見町の只見川は、滝湖・只見湖・田子倉湖と流れ込む川を管轄する伊北漁協の区域（内共第24号）", "発電所の堰堤の近くは、1年中、釣り禁止です。金山町の滝ダムから下流は、別の漁協の区域です。");
const HINOEMATAGAWA = link("hinoemata", "檜枝岐村の檜枝岐川は檜枝岐村漁協の区域（内共第26号）", "実川と舟岐川は、合流点から上流の砂防えん堤まで釣り禁止です。");

/** 川の中が1年中採捕禁止の河口。海で釣れる時期だけを書く */
const closedMouth = (text: string) => outside(`${text}川の中では、遊漁券があっても釣りはできません。海は、内水面の漁業権の区域の外です。`, PREF_RULE);
const NATSUI_MOUTH = closedMouth("夏井川は、磐城舞子橋から下流が、1年中、採捕禁止です。");

export const FUKUSHIMA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "hibarako-tsuri6": HIBARAKO,
  "urabandai-hibarakko-e8": HIBARAKO,
  "hibarako-higashigan-a9": HIBARAKO,
  "urabandai-hibarako-south-a12": HIBARAKO,
  "onogawako-tsuri6": link("onogawako-fukushima", "小野川湖は檜原漁協の区域（内共第15号）", "日没から日の出までは、釣り禁止です。"),
  "inawashiroko-wakasagi": INAWASHIROKO,
  "inawashiroko-tsuri6": INAWASHIROKO,
  "okinashima-wand6": INAWASHIROKO,
  "inawashiroko-nagahama-a12": INAWASHIROKO,
  "inawashiroko-shidahama-a13": INAWASHIROKO,
  "akimotoko-tsuri6": AKIMOTOKO,
  "urabandai-akimotoko-a13": AKIMOTOKO,
  "tadamigawa-upper-okuaizu": TADAMI,
  "tadamigawa-tadami": TADAMI,
  "tadamigawa-tsuri6": TADAMI,
  "tateiwa-gawa-minamiaizu": link("minamiaizu-seibu", "南会津町の舘岩川は伊南川の支流で、南会津西部漁協の区域（内共第25号）"),
  "hinoemata-keiryu": HINOEMATAGAWA,
  "hinoemata-keiryu-oze": HINOEMATAGAWA,
  "agagawa-ookawa6": link("aizu", "会津若松市の阿賀川（大川）は会津漁協の区域（内共第19号）", "市内でも、河東地区から下流は別の漁協の区域です。"),
  "fukushima-abukumagawa-shirakawa": link("abukumagawa-fukushima", "白河市の阿武隈川と支流は阿武隈川漁協の区域（内共第11号）"),
  "natsuigawa-keikoku6": link(
    "natsuigawa",
    "いわき市の夏井川は夏井川漁協の区域（内共第9号）",
    "籠場の滝から愛谷堰までの夏井川と支流では、放射性物質の検査の結果により、県がイワナの採捕の自粛を求めています（2026年11月13日現在。小玉ダムより上流は除く）。イワナをねらわず、釣る前に県の最新の一覧を確かめてください。",
  ),
  "nanko-tsuri6": outside("南湖は、阿武隈川漁協の漁業権の区域から除かれています。公園の決まりは、現地の看板で確かめてください。", PLAN),
  "natsuigawa-kakou-e8": NATSUI_MOUTH,
  "iwaki-natsuigawa-left-a12": NATSUI_MOUTH,
  "iwaki-natsuigawa-right-a13": NATSUI_MOUTH,
  "nittakawa-kakou-e8": closedMouth("新田川は、鮭川橋から下流が、1年中、採捕禁止です。"),
  "manogawa-river-a11": closedMouth("真野川は、真島橋から下流が、1年中、採捕禁止です。"),
  "namie-ukedo-river-a11": closedMouth("請戸川は、請戸橋から下流が、1年中、採捕禁止です。"),
  "samegawa-kakou6": closedMouth("鮫川は、河口に近い送電線から下流が、1年中、採捕禁止です。漁協の区域は、沼部ポンプ場の堰から上流です。"),
};
