import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 福井県の内水面漁協（2026-12-31 確認）。
 * 出典: 福井県内水面漁場計画（素案、2023年3月。漁業権ごとの基点と区域）、県が公開する漁協ごとの遊漁規則
 *       （九頭竜川中部・勝山市は2026年11月4日、大野市・日野川・足羽川は2026年5月15日の改正）、福井県漁業調整規則。
 * 竹田川漁協の規則は画像で読めず、足羽川漁協のイワナ・ヤマメの料金は表が読み取れなかったので、書いていない。
 */

const VERIFIED = "2026-12-31";
const PLAN = "https://www.pref.fukui.lg.jp/doc/suisan/osirase/gyojyoukeikaku_naisuisoan_2023_d/fil/naisuisoan_2023.pdf";
const LIST = "https://www.pref.fukui.lg.jp/doc/suisan/yugyokisoku/yugyokisoku.html";
const PREF_RULES = "https://info.pref.fukui.lg.jp/suisan/rlmn/umi/kenri/naisuikisoku.pdf";
const RULE = "https://www.pref.fukui.lg.jp/doc/suisan/yugyokisoku/yugyokisoku_d/fil/";
const CHUBU_RULES = `${RULE}kuzuryutyubu_r81104kaisei.pdf`;
const KATSUYAMA_RULES = `${RULE}katsuyamashi_r81104kaisei.pdf`;
const ONO_RULES = `${RULE}onoshi_r80515kaisei.pdf`;
const OKUETSU_RULES = `${RULE}okuetsu_r50901seitei.pdf`;
const HINO_RULES = `${RULE}hinogawa_r80515kaisei.pdf`;
const ASUWA_RULES = `${RULE}asuwagawa_r80515kaisei.pdf`;
const UMIYAMA_RULES = `${RULE}umiyama_r50901seitei.pdf`;
const KITAGATA_RULES = `${RULE}kitagata_r70508kaisei.pdf`;
const SAIGO_RULES = `${RULE}minamisaigo_r50901seitei.pdf`;

const ALL_YEAR = "1/1〜12/31";
const TROUT = "2/1〜9/30";
const ON_SITE = "現場で払うと3,000円加算";
const banned = (text: string) => ({ text: `1年中、釣り禁止の区域（県の規則）: ${text}`, source: PREF_RULES });
const SIZE = { text: "全長制限（県の規則）: イワナ・アユ10cm、ヤマメなどのマス類15cm、コイ20cm、ウナギ30cm（以下は採捕禁止）", source: PREF_RULES };

export const FUKUI_COOPS: InlandFisheryCoop[] = [
  {
    id: "kuzuryugawa-chubu",
    name: "九頭竜川中部漁業協同組合",
    shortName: "九頭竜川中部漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "河口から永平寺町の市荒川発電所の放水路までの九頭竜川と、その支流（竹田川・日野川などを除く）。", source: CHUBU_RULES },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: ON_SITE, source: CHUBU_RULES },
      { label: "アユ 年券", price: "15,000円", note: "女性は7,500円", source: CHUBU_RULES },
      { label: "ヤマメ（九頭竜川の本流など） 日券", price: "3,000円", note: "年券は10,000円", source: CHUBU_RULES },
      { label: "イワナ・ヤマメ（支流）・コイ・フナ 日券", price: "1,500円", source: CHUBU_RULES },
      { label: "イワナ・ヤマメ（支流）・コイ・フナ 年券", price: "6,000円", source: CHUBU_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が決める解禁日〜11/14", source: CHUBU_RULES },
      { fish: "イワナ・ヤマメ", period: "2/16〜9/30（ルアー・フライだけの区域は2月から5/31まで）", source: CHUBU_RULES },
      { fish: "コイ・フナ", period: "2/16〜11/14（高屋橋〜北陸道の橋は1年中）", source: CHUBU_RULES },
    ],
    rules: [
      banned("鳴鹿大堰の管理橋の下流およそ200m〜鳴鹿橋、市荒川発電所の放水口の下流400m"),
      { text: "アユのルアー釣りとリールは使えない（高屋橋〜北陸道の橋を除く）", source: CHUBU_RULES },
      { text: "布施田橋から上流の本流では、ヤマメ・イワナのエサ釣りは禁止", source: CHUBU_RULES },
      SIZE,
      { text: "中学生以下は無料", source: CHUBU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "katsuyamashi",
    name: "勝山市漁業協同組合",
    shortName: "勝山市漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "市荒川発電所のあたりから上流の、勝山市の九頭竜川と支流。真名川の一部。", source: KATSUYAMA_RULES },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: ON_SITE, source: KATSUYAMA_RULES },
      { label: "アユ 年券", price: "15,000円", note: "高校生と女性は7,500円", source: KATSUYAMA_RULES },
      { label: "イワナ・ヤマメ・コイ・フナ 日券", price: "1,500円", source: KATSUYAMA_RULES },
      { label: "イワナ・ヤマメ・コイ・フナ 年券", price: "4,000円", source: KATSUYAMA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が決める解禁日〜11/30", source: KATSUYAMA_RULES },
      { fish: "イワナ・ヤマメ", period: TROUT, source: KATSUYAMA_RULES },
      { fish: "コイ・フナ", period: ALL_YEAR, source: KATSUYAMA_RULES },
    ],
    rules: [
      { text: "野津又橋から上流の野津又川は、1年中、釣り禁止", source: KATSUYAMA_RULES },
      { text: "小原大橋から上流の滝波川で釣りができるのは、7月と8月だけ", source: KATSUYAMA_RULES },
      banned("下荒井の市荒川発電所用のせきの上流400m〜下流400m"),
      SIZE,
      { text: "中学生以下は無料", source: KATSUYAMA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "onoshi",
    name: "大野市漁業協同組合",
    shortName: "大野市漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "勝山市との境から上流の真名川と、下打波・下山の境のあたりまでの、大野市の九頭竜川。", source: ONO_RULES },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: ON_SITE, source: ONO_RULES },
      { label: "アユ 年券", price: "15,000円", note: "女性は半額", source: ONO_RULES },
      { label: "イワナ・ヤマメ・コイ・フナ 日券", price: "1,500円", source: ONO_RULES },
      { label: "イワナ・ヤマメ・コイ・フナ 年券", price: "4,000円", source: ONO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が決める解禁日〜11/30", source: ONO_RULES },
      { fish: "イワナ・ヤマメ", period: TROUT, source: ONO_RULES },
      { fish: "コイ・フナ", period: ALL_YEAR, source: ONO_RULES },
    ],
    rules: [
      banned("真名川の五条方発電所用のせきの上流100m〜下流200m、九頭竜川の西勝原発電所用のせきの上流100m〜下流200mと、富田発電所の取入口の上流200m〜下流300m"),
      SIZE,
      { text: "高校生以下は無料", source: ONO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "okuetsu",
    name: "奥越漁業協同組合",
    shortName: "奥越漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "大野市下打波と下山の境から上流の九頭竜川と、その支流（九頭竜ダムから下流の一部の区間や、石徹白川の一部などを除く）。", source: PLAN },
    fees: [
      { label: "イワナ・ヤマメ 日券", price: "1,000円", note: "現場で払うと1,000円加算", source: OKUETSU_RULES },
      { label: "アユ 日券", price: "1,500円", source: OKUETSU_RULES },
      { label: "アユ 年券", price: "4,000円", source: OKUETSU_RULES },
    ],
    seasons: [
      { fish: "イワナ・ヤマメ", period: "3/1〜9/30", source: OKUETSU_RULES },
      { fish: "アユ", period: "漁協が決める解禁日〜11/30", source: OKUETSU_RULES },
      { fish: "コイ・フナ", period: ALL_YEAR, source: OKUETSU_RULES },
    ],
    rules: [{ text: "全長制限: イワナ・ヤマメ15cm、コイ・フナ20cm（以下は採捕禁止）", source: OKUETSU_RULES }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hinogawa-fukui",
    name: "日野川漁業協同組合",
    shortName: "日野川漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "九頭竜川の合流点から上流の日野川と、その支流（足羽川・天王川などを除く）。", source: PLAN },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: ON_SITE, source: HINO_RULES },
      { label: "アユ 年券", price: "12,000円", note: "女性と75歳以上は半額", source: HINO_RULES },
      { label: "ヤマメ・イワナ・コイ・フナ 日券", price: "1,000円", source: HINO_RULES },
      { label: "ヤマメ・イワナ・コイ・フナ 年券", price: "4,000円", source: HINO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が決める解禁日〜11/30", source: HINO_RULES },
      { fish: "ヤマメ・イワナ", period: TROUT, source: HINO_RULES },
      { fish: "コイ・フナ", period: ALL_YEAR, source: HINO_RULES },
    ],
    rules: [
      banned("越前市向新保の松ケ鼻農業用えん堤の上流100m〜下流200m、南越前町の上野えん堤と湯ノ尾発電所用のせきのまわり"),
      { text: "帆山橋から上流では、アユ釣りにルアーとリールは使えない", source: HINO_RULES },
      SIZE,
      { text: "中学生以下は無料", source: HINO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "asuwagawa",
    name: "足羽川漁業協同組合",
    shortName: "足羽川漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "日野川の合流点（福井市大瀬町）から上流の足羽川と、その支流。", source: PLAN },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: `${ON_SITE}。ルアーだけなら500円引き`, source: ASUWA_RULES },
      { label: "アユ 年券", price: "15,000円", note: "女性は半額", source: ASUWA_RULES },
      { label: "コイ・フナ 日券", price: "1,500円", source: ASUWA_RULES },
      { label: "コイ・フナ 年券", price: "5,000円", source: ASUWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が決める解禁日〜11/30", source: ASUWA_RULES },
      { fish: "イワナ・ヤマメ", period: TROUT, source: ASUWA_RULES },
      { fish: "コイ・フナ", period: ALL_YEAR, source: ASUWA_RULES },
    ],
    rules: [
      { text: "イワナ・ヤマメ釣りにも遊漁券がいる。金額は漁協か遊漁券の売り場で確かめる", source: ASUWA_RULES },
      { text: "アユのルアー釣りができるのは、漁協が発表した区域だけ", source: ASUWA_RULES },
      banned("池田町の特越・足羽発電所の取入口のまわり、福井市の小和清水発電所の取入口・天神の双葉農業用せき・稲津橋（下流端の上流100m〜下流500m）"),
      SIZE,
      { text: "18歳未満は無料", source: ASUWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "takedagawa-fukui",
    name: "竹田川漁業協同組合",
    shortName: "竹田川漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "御迎橋（あわら市矢地）から上流の竹田川と、その支流（龍ケ鼻ダムのまわりの一部を除く）。対象はアユ・コイ・イワナ・ヤマメ。", source: PLAN },
    fees: [],
    seasons: [],
    rules: [SIZE],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "umiyama",
    name: "海山漁業協同組合",
    shortName: "海山漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "水月湖・菅湖と浦見川。", source: PLAN },
    fees: [
      { label: "日券", price: "600円", note: "小・中学生は半額", source: UMIYAMA_RULES },
      { label: "年券", price: "6,000円", source: UMIYAMA_RULES },
    ],
    seasons: [{ fish: "コイ・フナ・ウナギなど", period: ALL_YEAR, source: UMIYAMA_RULES }],
    rules: [
      { text: "ウナギ釣りは、日没から日の出まで禁止", source: UMIYAMA_RULES },
      { text: "竿は1人3本まで、長さ8mまで", source: UMIYAMA_RULES },
      { text: "全長制限: コイ15cm、フナ10cm（以下は採捕禁止）。県の規則では、コイは20cm以下", source: UMIYAMA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kitagata",
    name: "北潟漁業協同組合",
    shortName: "北潟漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "開田橋より上の北潟湖と、観音川。対象はコイ・フナ・ウナギ・ワカサギ・エビ。", source: PLAN },
    fees: [{ label: "日券", price: "500円", note: "小・中学生は半額。20人以上の団体は400円", source: KITAGATA_RULES }],
    seasons: [{ fish: "コイ・フナ・ウナギ・ワカサギ", period: ALL_YEAR, source: KITAGATA_RULES }],
    rules: [
      { text: "日没から日の出までは、竿釣り禁止", source: KITAGATA_RULES },
      { text: "塩尻橋から上流は、1年中、釣り禁止", source: KITAGATA_RULES },
      { text: "牛ヶ鼻の標柱の上流200m〜下流200mは、投げ釣り禁止", source: KITAGATA_RULES },
      { text: "全長制限: フナ9cm、ウナギ40cm（以下は採捕禁止）", source: KITAGATA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nansaigo",
    name: "南西郷漁業協同組合・美浜町漁業協同組合",
    shortName: "南西郷漁協",
    prefecture: "福井県",
    officialUrl: LIST,
    jurisdiction: { text: "久々子湖。対象はワカサギ・ウナギ・クロダイ・ハゼ。2つの漁協が一緒に管理している。", source: PLAN },
    fees: [{ label: "日券", price: "500円", note: "現場で払うと100円加算。小・中学生は半額", source: SAIGO_RULES }],
    seasons: [{ fish: "ハゼ・クロダイ・ウナギ・ワカサギ", period: ALL_YEAR, source: SAIGO_RULES }],
    rules: [
      { text: "ウナギ釣りは、日没から日の出まで禁止", source: SAIGO_RULES },
      { text: "ハゼとクロダイは、10cm以下をとってはいけない", source: SAIGO_RULES },
      { text: "竿は1人3本まで、長さ8mまで", source: SAIGO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const CHUBU_EVIDENCE = { text: "永平寺町の九頭竜川は、河口〜市荒川発電所の放水路を管轄する九頭竜川中部漁協の区域（内共第1号）", source: CHUBU_RULES };
const NARUKA = "鳴鹿大堰の管理橋の下流およそ200mから鳴鹿橋までは、1年中、釣り禁止です。";
const HINO_EVIDENCE = { text: "九頭竜川の合流点から上流の日野川は、日野川漁協の区域（内共第3号）", source: PLAN };
const ASUWA_EVIDENCE = { text: "日野川の合流点から上流の足羽川は、足羽川漁協の区域（内共第5号）", source: PLAN };
const SUIGETSU: InlandFisherySpotLink = { coopId: "umiyama", evidence: { text: "水月湖と菅湖は海山漁協の区域（内共第20号）", source: PLAN }, note: "となりの三方湖は鳥浜漁協、久々子湖は南西郷漁協と美浜町漁協の区域です。" };

export const FUKUI_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "kuzuryugawa-river": { coopId: "onoshi", evidence: { text: "大野市の九頭竜川は大野市漁協の区域（内共第1号）", source: ONO_RULES }, note: "勝山市の区間は勝山市漁協の区域です。" },
  "managawa-river": { coopId: "onoshi", evidence: { text: "勝山市との境から上流の真名川は大野市漁協の区域（内共第1号）", source: ONO_RULES }, note: "五条方発電所用のせきの上流100m〜下流200mは、1年中、釣り禁止です。" },
  "kuzuryugawa-katsuyama-a11": { coopId: "katsuyamashi", evidence: { text: "勝山市の九頭竜川は勝山市漁協の区域（内共第1号）", source: KATSUYAMA_RULES } },
  "kuzuryugawa-middle": { coopId: "kuzuryugawa-chubu", evidence: CHUBU_EVIDENCE, note: NARUKA },
  "fukui-kuzuryugawa-eiheiji-a13": { coopId: "kuzuryugawa-chubu", evidence: CHUBU_EVIDENCE, note: NARUKA },
  "fukui-kuzuryuko-lake": { coopId: "okuetsu", evidence: { text: "下打波と下山の境から上流の九頭竜川は、旧和泉村の区間も奥越漁協の区域（内共第2号）", source: PLAN }, note: "九頭竜ダムから下流の一部の区間は、漁業権の区域から外れています。" },
  "asuwa-river": { coopId: "asuwagawa", evidence: ASUWA_EVIDENCE },
  "asuwa-gawa-fukui-sakae-a12": { coopId: "asuwagawa", evidence: ASUWA_EVIDENCE },
  "hinogawa-fukui": { coopId: "hinogawa-fukui", evidence: HINO_EVIDENCE },
  "hinogawa-sabae-takefu": { coopId: "hinogawa-fukui", evidence: HINO_EVIDENCE },
  "takedagawa-river": { coopId: "takedagawa-fukui", evidence: { text: "御迎橋（あわら市矢地）から上流の竹田川は竹田川漁協の区域（内共第6号）", source: PLAN } },
  "mikatagoko-suigetsu": SUIGETSU,
  "mikata-suigetsuko-a13": SUIGETSU,
  "awara-kitagata-ko": { coopId: "kitagata", evidence: { text: "開田橋より上の北潟湖は北潟漁協の区域（内共第16号）", source: PLAN }, note: "塩尻橋から上流は、1年中、釣り禁止です。" },
  "mihama-kugushi-ko-a13": { coopId: "nansaigo", evidence: { text: "久々子湖は南西郷漁協と美浜町漁協の区域（内共第18号）", source: PLAN } },
};
