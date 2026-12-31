import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 石川県の内水面漁協（2026-12-31 確認）。
 * 出典: 石川県「内水面漁業権免許について」（漁業権ごとの区間と基点）、県が公開する漁協ごとの遊漁規則。
 * 金沢漁協は日券がなく、年券だけ。
 */

const VERIFIED = "2026-12-31";
const DOC = "https://www.pref.ishikawa.lg.jp/suisanka/gyogyouken/documents/";
const LIST = "https://www.pref.ishikawa.lg.jp/suisanka/gyogyouken/15naisuimengyogyoukennmenkyo.html";
const DAISHOJI_RIGHT = `${DOC}01naisuimen.pdf`;
const SHIBAYAMA_RIGHT = `${DOC}02naisuimen.pdf`;
const TEDORI_LOWER_RIGHT = `${DOC}10naisuimen.pdf`;
const SAIGAWA_RIGHT = `${DOC}17naisuimen.pdf`;
const ASANO_RIGHT = `${DOC}18naisuimen.pdf`;
const DAISHOJI_RULES = `${DOC}01daisyouji.pdf`;
const SHIBAYAMA_RULES = `${DOC}02sibayamagata.pdf`;
const HAKUSAN_RULES = `${DOC}05hakusantedori.pdf`;
const SHIRAMINE_RULES = `${DOC}07siramine.pdf`;
const KANAZAWA_RULES = `${DOC}08kanazawa.pdf`;

const h = (text: string) => ({ text, source: HAKUSAN_RULES });
const kz = (text: string) => ({ text, source: KANAZAWA_RULES });
const d = (text: string) => ({ text, source: DAISHOJI_RULES });

export const ISHIKAWA_COOPS: InlandFisheryCoop[] = [
  {
    id: "hakusan-tedorigawa",
    name: "白山手取川漁業協同組合",
    shortName: "白山手取川漁協",
    prefecture: "石川県",
    officialUrl: LIST,
    jurisdiction: { text: "北陸本線の鉄橋（白山市美川南町）から上流の手取川と、大日川・直海谷川・瀬波川・尾添川などの支流。", source: HAKUSAN_RULES },
    fees: [
      { label: "アユ 日券", price: "2,000円", note: "現場で払うと1,000円加算", source: HAKUSAN_RULES },
      { label: "アユ 年券", price: "8,000円", note: "毛針釣は5,000円", source: HAKUSAN_RULES },
      { label: "ヤマメ・サクラマス（手取川の本流） 日券", price: "3,000円", source: HAKUSAN_RULES },
      { label: "ヤマメ・サクラマス（手取川の本流） 年券", price: "10,000円", source: HAKUSAN_RULES },
      { label: "ヤマメ・イワナ（支流） 日券", price: "2,000円", source: HAKUSAN_RULES },
      { label: "ヤマメ・イワナ（支流） 年券", price: "6,000円", source: HAKUSAN_RULES },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: "3/1〜9/30のうち、漁協が決める期間", source: HAKUSAN_RULES },
      { fish: "サクラマス", period: "3/1〜6/15のうち、漁協が決める期間", source: HAKUSAN_RULES },
      { fish: "アユ", period: "6/16〜12/31のうち、漁協が決める期間", source: HAKUSAN_RULES },
    ],
    rules: [
      h("1年中、釣り禁止の区域: 手取川の白山発電用ダムの上流50m〜一の宮大橋、大日川の河野三ケ用水ダムの上流50m〜大日橋と、大日川第2発電所ダムの上流50m〜下流100m"),
      h("北陸本線の鉄橋〜手取川大橋は、9/15〜11/30がアユ釣り禁止"),
      h("ヤマメ・サクラマス・イワナは15cm以下をとってはいけない"),
      h("高校生以下と女性は無料。70歳以上は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shiramine",
    name: "白峰漁業協同組合",
    shortName: "白峰漁協",
    prefecture: "石川県",
    officialUrl: LIST,
    jurisdiction: { text: "白山市白峰のあたりの手取川上流と、下田原川・赤谷川・大嵐谷川・小嵐谷川。", source: SHIRAMINE_RULES },
    fees: [
      { label: "イワナ・ヤマメ 日券", price: "2,000円", note: "現場で払うと1,000円加算", source: SHIRAMINE_RULES },
      { label: "イワナ・ヤマメ 年券", price: "6,000円", source: SHIRAMINE_RULES },
    ],
    seasons: [{ fish: "イワナ・ヤマメ", period: "3/1以降の漁協が決める日〜9/30", source: SHIRAMINE_RULES }],
    rules: [
      { text: "手取川ダムの湖岸で釣りができるのは、漁協が指定した釣り場だけ", source: SHIRAMINE_RULES },
      { text: "三ツ谷川の支流の西俣谷川は、小倉谷の合流点のすぐ下の谷止工から上流が、1年中、イワナ釣り禁止", source: SHIRAMINE_RULES },
      { text: "1人1日50尾まで。15cm以下はとれない", source: SHIRAMINE_RULES },
      { text: "竿は1人2本まで", source: SHIRAMINE_RULES },
      { text: "未就学児は無料。小・中学生は半額", source: SHIRAMINE_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kanazawa",
    name: "金沢漁業協同組合",
    shortName: "金沢漁協",
    prefecture: "石川県",
    officialUrl: LIST,
    jurisdiction: { text: "犀川橋（金沢市普正寺町）から上流の犀川と内川、中島橋から上流の浅野川、森下川。", source: KANAZAWA_RULES },
    fees: [
      { label: "アユ（友釣・テンカラ） 年券", price: "7,000円", note: "現場で払うと2,000円加算。日券はない", source: KANAZAWA_RULES },
      { label: "アユ（毛鉤釣） 年券", price: "4,000円", source: KANAZAWA_RULES },
      { label: "ヤマメ・イワナ（犀川の法師えん堤から上流、浅野川、森下川） 年券", price: "4,000円", source: KANAZAWA_RULES },
      { label: "ヤマメ・サクラマス（犀川の法師えん堤から下流） 年券", price: "8,000円", source: KANAZAWA_RULES },
    ],
    seasons: [
      { fish: "ヤマメ", period: "3/1〜9/30", source: KANAZAWA_RULES },
      { fish: "サクラマス", period: "3/1〜8/31", source: KANAZAWA_RULES },
      { fish: "アユ", period: "6/16以降の漁協が決める日〜12/31（犀川の法師えん堤から上流は7月第1日曜から）", source: KANAZAWA_RULES },
      { fish: "カジカ", period: "6/1〜12/31", source: KANAZAWA_RULES },
    ],
    rules: [
      kz("犀川で1年中、釣り禁止の区域: 犀川大橋の上流98m〜新橋、伏見川の合流点の上流460m、上菊橋〜雪見橋の2つの落差工"),
      kz("浅野川で1年中、釣り禁止の区域: 浅野川小橋の上流200m〜下流100m"),
      kz("犀川の法師堰堤〜下流110mは、6/1〜12/31がヤマメ・サクラマス釣り禁止"),
      kz("全長制限: ヤマメ・サクラマス・イワナ15cm、カジカ5cm"),
      kz("アユの竿釣りでは、エサ釣りとコロコロ釣りは禁止"),
      kz("18歳未満と女性は、アユ・ヤマメ・イワナの竿釣りが無料。30歳未満はアユの竿釣りが無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "daishojigawa",
    name: "大聖寺川漁業協同組合",
    shortName: "大聖寺川漁協",
    prefecture: "石川県",
    officialUrl: LIST,
    jurisdiction: { text: "塩屋橋（加賀市塩屋町）から我谷ダムまでの大聖寺川と、上流の川・支流。", source: DAISHOJI_RIGHT },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: "現場で払うと1,000円加算", source: DAISHOJI_RULES },
      { label: "アユ 年券", price: "8,000円", source: DAISHOJI_RULES },
      { label: "イワナ・ヤマメ・サクラマス・ウナギ 日券", price: "1,500円", source: DAISHOJI_RULES },
      { label: "イワナ・ヤマメ・サクラマス・ウナギ 年券", price: "5,000円", source: DAISHOJI_RULES },
    ],
    seasons: [
      { fish: "イワナ・ヤマメ", period: "3/1以降の漁協が決める日〜9/30", source: DAISHOJI_RULES },
      { fish: "サクラマス", period: "3/1〜5/31", source: DAISHOJI_RULES },
      { fish: "アユ", period: "6/16以降の漁協が決める日〜12/31", source: DAISHOJI_RULES },
      { fish: "ウナギ", period: "4/1〜12/31", source: DAISHOJI_RULES },
    ],
    rules: [
      d("下河崎橋の下流〜鹿ヶ鼻の用水放出口は、9/1〜10/31がアユ釣り禁止"),
      d("杉の水川の桜橋から上流と、漁協が発表した区間は、3/1〜9/30がイワナ・ヤマメ釣り禁止"),
      d("九谷ダムから上流のアユ釣りは、6/16〜6/30が禁止"),
      d("全長制限: イワナ・ヤマメ15cm、ウナギ30cm、アユ6cm"),
      d("中学生以下は無料。アユの竿釣りは女性も無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shibayamagata",
    name: "柴山潟漁業協同組合",
    shortName: "柴山潟漁協",
    prefecture: "石川県",
    officialUrl: LIST,
    jurisdiction: { text: "柴山潟と新堀川、動橋大橋から下流の動橋川、猫橋から下流の八日市川。対象はコイ・フナ・ウナギ。", source: SHIBAYAMA_RIGHT },
    fees: [
      { label: "コイ・フナ 日券", price: "1,000円", note: "現場で払うと200円加算", source: SHIBAYAMA_RULES },
      { label: "コイ・フナ 年券", price: "3,000円", source: SHIBAYAMA_RULES },
      { label: "ウナギ 日券", price: "3,000円", source: SHIBAYAMA_RULES },
      { label: "ウナギ 年券", price: "10,000円", source: SHIBAYAMA_RULES },
    ],
    seasons: [
      { fish: "コイ・フナ", period: "6/1〜翌4/30（5月は禁漁）", source: SHIBAYAMA_RULES },
      { fish: "ウナギ", period: "4/1〜11/30", source: SHIBAYAMA_RULES },
    ],
    rules: [
      { text: "全長制限: コイ20cm、フナ6cm、ウナギ30cm", source: SHIBAYAMA_RULES },
      { text: "ウナギは1人1日3尾まで", source: SHIBAYAMA_RULES },
      { text: "未就学児は無料。小・中学生は半額", source: SHIBAYAMA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const SHIBAYAMA: InlandFisherySpotLink = { coopId: "shibayamagata", evidence: { text: "加賀市の柴山潟は柴山潟漁協の区域（内共第2号）", source: SHIBAYAMA_RIGHT }, note: "5月は、コイとフナが禁漁です。" };
const SAIGAWA_MOUTH: InlandFisherySpotLink = {
  outside: true,
  reason: { text: "犀川で金沢漁協の遊漁券がいるのは、犀川橋（金沢市普正寺町）から上流です。河口のあたりは、その区域に入りません。", source: SAIGAWA_RIGHT },
};

export const ISHIKAWA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "tedorigawa-tsuri": {
    coopId: "hakusan-tedorigawa",
    evidence: { text: "北陸本線の鉄橋から上流の手取川は白山手取川漁協の区域（内共第5号・第10号）", source: HAKUSAN_RULES },
    note: "白山発電用ダムの上流50mから一の宮大橋までは、1年中、釣り禁止です。",
  },
  "ishikawa-tedorigawa-upper-stream": {
    coopId: "shiramine",
    evidence: { text: "白山市白峰の手取川上流は白峰漁協の区域（内共第12〜16号）", source: SHIRAMINE_RULES },
    note: "手取川ダムから下流は、白山手取川漁協の区域です。",
  },
  "saigawa-kanazawa": {
    coopId: "kanazawa",
    evidence: { text: "犀川橋（普正寺町）から上流の犀川は金沢漁協の区域（内共第17号）", source: SAIGAWA_RIGHT },
    note: "犀川大橋の上流98mから新橋までは、1年中、釣り禁止です。",
  },
  "asanogawa-kanazawa": {
    coopId: "kanazawa",
    evidence: { text: "中島橋（淵上町）から上流の浅野川は金沢漁協の区域（内共第18号）", source: ASANO_RIGHT },
    note: "浅野川小橋の上流200mから下流100mまでは、1年中、釣り禁止です。ひがし茶屋街の近くなので、橋の位置を確かめてください。",
  },
  "daishojigawa-river": { coopId: "daishojigawa", evidence: { text: "塩屋橋〜我谷ダムの大聖寺川と上流は大聖寺川漁協の区域（内共第1号）", source: DAISHOJI_RIGHT } },
  "katayamatsu-shibayamagata": SHIBAYAMA,
  "kaga-shibayamagata-a13": SHIBAYAMA,
  "tedorigawa-kakou-ishikawa": {
    outside: true,
    reason: { text: "手取川で漁協の遊漁券がいるのは、北陸本線の鉄橋（白山市美川南町〜湊町）から上流です。鉄橋から河口までは、その区域に入りません。", source: TEDORI_LOWER_RIGHT },
  },
  "saigawa-kakou-e8": SAIGAWA_MOUTH,
  "nonoichi-saigawa-kakou": SAIGAWA_MOUTH,
  "uchinada-housuiro": {
    outside: true,
    reason: { text: "内灘の放水路と河北潟は、石川県の内水面の漁業権の一覧（23件）に入っていません。立入禁止の場所がないか、現地の看板で確かめてください。", source: LIST },
  },
};
