import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 青森県の内水面漁協（2026-12-31 確認）。
 * 出典: 青森県「内水面漁場計画」（漁業権ごとの区域と魚）、遊漁規則の公示（2023年9月1日施行の全漁協分、
 *       2026年3月11日の岩木川、2026年5月20日の奥入瀬川の変更）、十和田湖の遊漁規則と漁場計画。
 * 漁協ごとの規則PDFは画像で読めないものが多く、文字で読める公示のほうを出典にした。
 * 計画に載っていない沼や川は outside にする。河口で海の魚だけを案内している掲載は、遊漁券の要否を言い切れないので登録しない。
 */

const VERIFIED = "2026-12-31";
const BASE = "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/";
const LIST = `${BASE}suisan_kisoku_5yugyok.html`;
const PLAN = `${BASE}files/naisuimenkeikaku.pdf`;
const NOTICE = `${BASE}files/20230901kouji.pdf`;
const IWAKI_RULES = `${BASE}files/20260311kouji.pdf`;
const OIRASE_RULES = `${BASE}files/20260520kouji.pdf`;
const TOWADA_RULES = `${BASE}files/towadakoyugyokisoku.pdf`;
const TOWADA_PLAN = `${BASE}files/towadakogyojoukeikaku.pdf`;

const ALL_YEAR = "1/1〜12/31";
const HALF = "未就学児は無料。小・中学生は半額";
const NO_RELEASE = "釣ったブラックバスとブルーギルは、放してはいけない";
const n = (text: string) => ({ text, source: NOTICE });

export const AOMORI_COOPS: InlandFisheryCoop[] = [
  {
    id: "towadako",
    name: "十和田湖増殖漁業協同組合",
    shortName: "十和田湖増殖漁協",
    prefecture: "青森県",
    alsoPrefectures: ["秋田県"],
    officialUrl: LIST,
    jurisdiction: { text: "十和田湖の全面と、奥入瀬川の子ノ口〜銚子大滝。釣りができるのは、東の宇樽部キャンプ場から北まわりで御前ヶ浜までの、湖岸と沖合300mまで。", source: TOWADA_PLAN },
    fees: [
      { label: "ヒメマス（岸釣り） 日券", price: "1,200円", source: TOWADA_RULES },
      { label: "ヒメマス（船釣り） 日券", price: "2,400円", source: TOWADA_RULES },
      { label: "サクラマス（岸釣り） 日券", price: "1,300円", source: TOWADA_RULES },
      { label: "サクラマス（船釣り） 日券", price: "2,600円", source: TOWADA_RULES },
      { label: "コイ・フナ 日券", price: "250円", note: "年券は2,500円", source: TOWADA_RULES },
    ],
    seasons: [
      { fish: "ヒメマス（岸釣り）", period: "10/1〜翌6/20、7/11〜7/20", source: TOWADA_RULES },
      { fish: "ヒメマス（船釣り）", period: "10/1〜12/31、4/1〜6/20、7/11〜7/20", source: TOWADA_RULES },
      { fish: "サクラマス（岸釣り）", period: "12/1〜翌2月末、6/1〜6/20、7/11〜7/20", source: TOWADA_RULES },
      { fish: "サクラマス（船釣り）", period: "12/1〜12/31、6/1〜6/20、7/11〜7/20", source: TOWADA_RULES },
      { fish: "コイ・フナ", period: "7/21〜9/30（船は使えない）", source: TOWADA_RULES },
    ],
    rules: [
      { text: "釣りは日の出から日没まで", source: TOWADA_RULES },
      { text: "10月は、秋田県側の一夜島と金木森を結ぶ線より南が、漁協の決める期間は禁止", source: TOWADA_RULES },
      { text: "1人1日、ヒメマスは20尾、サクラマスは15尾まで。どちらも15cm以下はとれない", source: TOWADA_RULES },
      { text: "竿は1人2本まで", source: TOWADA_RULES },
      { text: "未就学児は無料。小・中学生は半額", source: TOWADA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "iwakigawa",
    name: "岩木川漁業協同組合",
    shortName: "岩木川漁協",
    prefecture: "青森県",
    officialUrl: LIST,
    jurisdiction: { text: "河口から平川の合流点までの岩木川と、合流点から上流の岩木川と支流（後長根川を除く）。", source: PLAN },
    fees: [
      { label: "アユ・コイ・フナ・ウグイ 日券", price: "1,000円", note: "現場で払うと500円加算", source: IWAKI_RULES },
      { label: "アユ・コイ・フナ・ウグイ 年券", price: "6,000円", source: IWAKI_RULES },
      { label: "イワナ・ヤマメ 日券", price: "1,000円", note: "相馬川の放流区間は半日券3,000円", source: IWAKI_RULES },
      { label: "イワナ・ヤマメ 年券", price: "6,000円", source: IWAKI_RULES },
      { label: "サクラマス 日券", price: "2,000円", source: IWAKI_RULES },
      { label: "サクラマス 年券", price: "8,000円", source: IWAKI_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "7/1〜12/31", source: IWAKI_RULES },
      { fish: "イワナ・ヤマメ", period: "4/1〜9/30", source: IWAKI_RULES },
      { fish: "サクラマス", period: "6/1〜7/31", source: IWAKI_RULES },
      { fish: "コイ・フナ・ウグイ・カジカ", period: ALL_YEAR, source: IWAKI_RULES },
    ],
    rules: [
      { text: "釣りは日の出から日没まで", source: IWAKI_RULES },
      { text: "頭首工・ダム・砂防ダムのまわりなど11の区域は、1年中、釣り禁止。清瀬橋〜安東橋の下流100mは9/15〜10/31が禁止", source: IWAKI_RULES },
      { text: "富士見橋の上流〜統合頭首工の下流200mは、アユの友釣り専用区", source: IWAKI_RULES },
      { text: "相馬川堰堤〜第3号堰堤の相馬川は、4/1〜9/30に釣ったイワナ・ヤマメをその場で放流する", source: IWAKI_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス15cm、コイ20cm、アユ・フナ・ウグイ7cm（以下は採捕禁止）", source: IWAKI_RULES },
      { text: NO_RELEASE, source: IWAKI_RULES },
      { text: "中学生以下は無料", source: IWAKI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "asaseishigawa",
    name: "浅瀬石川漁業協同組合",
    shortName: "浅瀬石川漁協",
    prefecture: "青森県",
    officialUrl: LIST,
    jurisdiction: { text: "平川の合流点から上流の浅瀬石川と、その支流。", source: PLAN },
    fees: [
      { label: "全魚種 日券", price: "500円", note: "現場で払うと500円加算", source: NOTICE },
      { label: "全魚種 年券", price: "3,000円", source: NOTICE },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・ニジマス", period: "4/1〜9/30", source: NOTICE },
      { fish: "アユ", period: "7/1〜10/31", source: NOTICE },
      { fish: "コイ・フナ", period: "1/1〜5/31、8/1〜12/31", source: NOTICE },
      { fish: "ウグイ", period: "4/1〜12/31", source: NOTICE },
    ],
    rules: [
      n("1年中、釣り禁止の区域: 浅瀬石川ダムの上流300m〜下流200m、二庄内ダムの上流600m〜下流530m、温湯・第1・第2頭首工と葛川堰堤の上流100m〜下流200m、田山堰・青荷頭首工のまわり"),
      n("全長制限: ヤマメ・イワナ・ニジマス15cm、アユ・コイ・フナ・ウグイ10cm（以下は採捕禁止）"),
      n(HALF),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "akaishigawa",
    name: "赤石地区漁業協同組合・鰺ヶ沢町漁業協同組合",
    shortName: "赤石地区漁協",
    prefecture: "青森県",
    officialUrl: LIST,
    jurisdiction: { text: "河口から上流の赤石川と、その支流。2つの漁協が一緒に管理している。", source: PLAN },
    fees: [
      { label: "アユ・ヤマメ・イワナ・ウグイ 日券", price: "800円", note: "現場で払うと200円加算", source: NOTICE },
      { label: "アユ・ヤマメ・イワナ・ウグイ 年券", price: "6,000円", source: NOTICE },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: "4/1〜9/30", source: NOTICE },
      { fish: "アユ", period: "7/1〜翌3/31", source: NOTICE },
      { fish: "ウグイ・カジカ", period: ALL_YEAR, source: NOTICE },
    ],
    rules: [
      n("赤石堰堤から上流は、支流も1年中、釣り禁止"),
      n("鏡世橋の上流200m〜河口は、9/1〜9/30が釣り禁止"),
      n("ヤマメ・イワナは15cm以下をとってはいけない"),
      n(HALF),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "jusan",
    name: "十三漁業協同組合・車力漁業協同組合",
    shortName: "十三漁協",
    prefecture: "青森県",
    officialUrl: LIST,
    jurisdiction: { text: "十三湖の全域と唐川。対象はフナ・ウグイ・ワカサギ・エビ。2つの漁協が一緒に管理している。", source: PLAN },
    fees: [
      { label: "ワカサギ・フナ・ウグイ・エビ 日券", price: "400円", note: "現場で払うと50円加算", source: NOTICE },
      { label: "ワカサギ・フナ・ウグイ・エビ 年券", price: "3,000円", source: NOTICE },
    ],
    seasons: [{ fish: "ワカサギ", period: "9/1〜翌3/15、4/21〜6/20", source: NOTICE }],
    rules: [n("全長制限: ワカサギ7cm、フナ・ウグイ10cm（以下は採捕禁止）"), n(HALF)],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ogawarako",
    name: "小川原湖漁業協同組合",
    shortName: "小川原湖漁協",
    prefecture: "青森県",
    officialUrl: LIST,
    jurisdiction: { text: "小川原湖・内沼・姉沼と、花切川・砂土路川・七戸川など。", source: PLAN },
    fees: [
      { label: "日券", price: "300円", note: "現場で払うと50円加算", source: NOTICE },
      { label: "年券", price: "2,500円", source: NOTICE },
    ],
    seasons: [
      { fish: "ワカサギ", period: "9/1〜翌3/15、4/21〜6/20", source: NOTICE },
      { fish: "ヤマメ・イワナ", period: "4/1〜9/30", source: NOTICE },
      { fish: "コイ・フナ・ウグイ・ウナギ", period: ALL_YEAR, source: NOTICE },
    ],
    rules: [
      n("七戸川では、1年中、ワカサギをとってはいけない"),
      n("全長制限: ウナギ40cm、コイ20cm、ヤマメ・イワナ15cm（以下は採捕禁止）"),
      n(NO_RELEASE),
      n(HALF),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "oirasegawa",
    name: "奥入瀬川漁業協同組合",
    shortName: "奥入瀬川漁協",
    prefecture: "青森県",
    officialUrl: LIST,
    jurisdiction: { text: "河口から銚子大滝の下流までの奥入瀬川と、支流・明神川（稲生川を除く）。", source: PLAN },
    fees: [
      { label: "サクラマス以外 日券", price: "1,000円", note: "現場で払うと200円加算", source: OIRASE_RULES },
      { label: "サクラマス以外 年券", price: "6,000円", source: OIRASE_RULES },
      { label: "サクラマスを含む 日券", price: "3,000円", note: "現場で払うと500円加算", source: OIRASE_RULES },
      { label: "サクラマスを含む 年券", price: "12,000円", source: OIRASE_RULES },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・ニジマス・ウグイ・ウナギ", period: "4/1〜9/30", source: OIRASE_RULES },
      { fish: "アユ", period: "7/1〜9/30", source: OIRASE_RULES },
      { fish: "サクラマス", period: "6/1〜7/31（大堀橋から上流は禁止）", source: OIRASE_RULES },
      { fish: "コイ", period: ALL_YEAR, source: OIRASE_RULES },
    ],
    rules: [
      n("1年中、釣り禁止の区域: 河口〜開運橋（1,000m）、立石発電所の上流100m〜下流200m、鮭簗場の上流250m〜御幸橋の下流60m、支流の篠田地川の、合流点から上流1,200m"),
      { text: "まき餌は使えない", source: OIRASE_RULES },
      { text: "全長制限: アユ・ヤマメ・イワナ・ニジマス・サクラマス・コイ・ウグイ15cm、ウナギ40cm（以下は採捕禁止）", source: OIRASE_RULES },
      { text: HALF, source: OIRASE_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

function notInPlan(place: string, extra = ""): InlandFisherySpotLink {
  return { outside: true, reason: { text: `${place}は、青森県の内水面漁場計画（漁協の遊漁券がいる川と湖の一覧）に入っていません。${extra}釣りができる場所かどうかは、現地の看板で確かめてください。`, source: PLAN } };
}
const TSUTSUMIGAWA = notInPlan("堤川の本流", "漁業権があるのは、支流の合子沢川だけです。");

export const AOMORI_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "towadako-trout": { coopId: "towadako", evidence: { text: "十和田湖の全面は十和田湖増殖漁協の区域（十内共第1号）", source: TOWADA_PLAN } },
  "towadako-west-konokuchi": {
    coopId: "towadako",
    evidence: { text: "十和田湖の全面と、奥入瀬川の子ノ口〜銚子大滝は十和田湖増殖漁協の区域（十内共第1号）", source: TOWADA_PLAN },
    note: "遊漁規則で釣りができるのは湖の決められた区域だけです。子ノ口から銚子大滝までの奥入瀬川は、その区域に入っていません。",
  },
  "iwakigawa-ayu": { coopId: "iwakigawa", evidence: { text: "岩木川の本流は岩木川漁協の区域（内共第13号）", source: PLAN } },
  "ogawarako-bass": { coopId: "ogawarako", evidence: { text: "小川原湖は小川原湖漁協の区域（内共第36号）", source: PLAN } },
  "oirasegawa-keiryu": {
    coopId: "oirasegawa",
    evidence: { text: "河口〜銚子大滝の下流の奥入瀬川は奥入瀬川漁協の区域（内共第37号）", source: PLAN },
    note: "銚子大滝から子ノ口までは、この漁協の区域の外です（十和田湖増殖漁協の漁業権の区域）。",
  },
  "asaseishigawa-keiryu": { coopId: "asaseishigawa", evidence: { text: "平川の合流点から上流の浅瀬石川は浅瀬石川漁協の区域（内共第15号）", source: PLAN } },
  "akaishigawa-keiryu": {
    coopId: "akaishigawa",
    evidence: { text: "赤石川は赤石地区漁協と鰺ヶ沢町漁協の区域（内共第5号）", source: PLAN },
    note: "赤石堰堤から上流は、1年中、釣り禁止です。",
  },
  "goshogawara-jusanko-bridge-a13": {
    coopId: "jusan",
    evidence: { text: "十三湖の全域は十三漁協と車力漁協の区域（内共第11号）", source: PLAN },
    note: "遊漁規則の対象は、ワカサギ・フナ・ウグイ・エビです。ハゼは対象に入っていません。",
  },
  "takahokonuma": notInPlan("鷹架沼"),
  "rokkasho-obuchinuma-lake-a13": notInPlan("尾駮沼"),
  // 津軽富士見湖（tsuruta-fujimiko-lake-a12）は計画の一覧に無いが、鶴田町が遊漁券が必要と案内しているので「いらない」側に入れない（spot-ban-pref/lakes.ts）
  "noheji-makado-river-a12": notInPlan("馬門川"),
  "aomori-tsutsumigawa-kakou6": TSUTSUMIGAWA,
  "aomori-tsutsumigawa-river-a12": TSUTSUMIGAWA,
};
