import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 兵庫県の内水面漁協（2026-12-31 確認）。
 * 出典: 兵庫県「兵庫県の内水面漁業」の漁場図（2023年9月1日免許）、兵庫県公報の遊漁規則の認可（2023年10月17日）、
 *       揖保川漁協の変更認可（2026年5月29日の公報）、加古川漁協の公式サイト。
 *
 * 岸田川の河口（浜坂）は、岸田川漁協の区域の下流端のすぐそばで、内か外かを決められないので登録していない。
 * 円山川・千種川の料金は、2023年の認可の後に変わっていないかを確かめられていないので、seasonYear を 2023 にしている。
 */

const VERIFIED = "2026-12-31";
const HYOGO_LIST = "https://web.pref.hyogo.lg.jp/nk16/af18_000000002.html";
const MAP = "https://web.pref.hyogo.lg.jp/nk16/documents/";
const GAZETTE_2023 = "https://web.pref.hyogo.lg.jp/kk32/koho/documents/20231017g1.pdf";
const IBOGAWA_2026 = "https://web.pref.hyogo.lg.jp/kk32/koho/documents/20260529g2.pdf";
const KAKOGAWA_RULES = "https://www.kakogawa-gyokyo.com/%E9%81%8A%E6%BC%81%E3%83%AB%E3%83%BC%E3%83%AB";
const ALL_YEAR = "1/1〜12/31";
const FEE_2023 = { text: "料金は、2023年に県が認可した遊漁規則の金額。今の金額は、漁協で確認", source: GAZETTE_2023 };

export const HYOGO_COOPS: InlandFisheryCoop[] = [
  {
    id: "ibogawa",
    name: "揖保川漁業協同組合",
    shortName: "揖保川漁協",
    prefecture: "兵庫県",
    officialUrl: "https://www.ayuibogawa.com/",
    jurisdiction: {
      text: "姫路市の網干水門や、たつの市御津町の中川橋・元川橋より上流の揖保川と支流。引原ダム（音水湖）と安富ダムの湖も含む。",
      source: `${MAP}7.pdf`,
    },
    fees: [
      { label: "アユ（友釣り） 日券", price: "3,500円", source: IBOGAWA_2026 },
      { label: "アユ（友釣り） 年券", price: "13,500円", source: IBOGAWA_2026 },
      { label: "渓流魚（アマゴ・イワナなど） 日券", price: "2,600円", source: IBOGAWA_2026 },
      { label: "渓流魚（アマゴ・イワナなど） 年券", price: "7,200円", source: IBOGAWA_2026 },
      { label: "コイ・フナ・オイカワなど 日券", price: "700円", note: "年券は2,600円", source: IBOGAWA_2026 },
      { label: "ウナギ 日券", price: "2,500円", note: "年券は10,000円", source: IBOGAWA_2026 },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜10/31のうち、漁協が公表する期間", source: IBOGAWA_2026 },
      { fish: "アマゴ・サツキマス・ニジマス・イワナ", period: "3/1〜9/30", source: IBOGAWA_2026 },
      { fish: "コイ・フナ・ウナギ・オイカワ・ウグイ・ワカサギ", period: ALL_YEAR, source: IBOGAWA_2026 },
    ],
    rules: [
      { text: "1年中、釣り禁止: 引原ダムのダムサイドから上流のごみ除けの柵まで、安富ダムの網場〜減勢工、三方のもみの木口から上流", source: GAZETTE_2023 },
      { text: "8/1〜8/31は、新宮町・揖保川町の4つの区間が釣り禁止", source: GAZETTE_2023 },
      { text: "アユのコロガシ釣りとルアー釣りは禁止", source: GAZETTE_2023 },
      { text: "竿は1人1本（ウナギは3本まで）", source: IBOGAWA_2026 },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "maruyamagawa",
    name: "円山川漁業協同組合",
    shortName: "円山川漁協",
    prefecture: "兵庫県",
    officialUrl: HYOGO_LIST,
    jurisdiction: {
      text: "豊岡市の港大橋から上流の円山川と、出石川・大屋川・八木川などの支流。朝来市の多々良木川の一部は除く。",
      source: `${MAP}10.pdf`,
    },
    fees: [
      { label: "全魚種 日券", price: "3,500円", source: GAZETTE_2023 },
      { label: "全魚種 年券", price: "16,000円", source: GAZETTE_2023 },
      { label: "アユ以外 日券", price: "3,000円", source: GAZETTE_2023 },
      { label: "アユ以外 年券", price: "12,000円", source: GAZETTE_2023 },
      { label: "フナ・オイカワ 日券", price: "1,000円", note: "年券は5,000円", source: GAZETTE_2023 },
    ],
    seasons: [
      { fish: "アユ", period: "5/26より後で漁協が公示する日〜12/31", source: GAZETTE_2023 },
      { fish: "ヤマメ・サクラマス・アマゴ", period: "3/1〜9/30", source: GAZETTE_2023 },
      { fish: "フナ・ウナギ・ニジマス", period: ALL_YEAR, source: GAZETTE_2023 },
    ],
    rules: [
      { text: "円山川の府市場（日高町）〜佐野の八代川樋門の約4.1kmは、9/22の18時〜10/22の7時が釣り禁止。中筋・土渕の境〜八代川樋門は、10/1〜11/30も禁止", source: GAZETTE_2023 },
      { text: "八鹿駅の裏の小田井堰の上流10m〜下流50mと、日高の土居井堰の上流10m〜下流130mは、5/1〜6/30が釣り禁止", source: GAZETTE_2023 },
      { text: "大屋の加保井堰と蔵垣井堰の下流100mは、5/1〜5/31が釣り禁止", source: GAZETTE_2023 },
      { text: "但東の小坂川は、草谷橋から上流の中堰堤まで、1年中、釣り禁止", source: GAZETTE_2023 },
      { text: "6/1〜9/30は、毛鉤釣りと友釣りだけの区間が各地にある", source: GAZETTE_2023 },
      FEE_2023,
    ],
    seasonYear: "2023",
    verifiedAt: VERIFIED,
  },
  {
    id: "kakogawa",
    name: "加古川漁業協同組合",
    shortName: "加古川漁協",
    prefecture: "兵庫県",
    officialUrl: "https://www.kakogawa-gyokyo.com/",
    jurisdiction: { text: "山陽電鉄の加古川橋梁から上流の加古川と支流、東条湖。", source: `${MAP}4_1.pdf` },
    fees: [
      { label: "アユ 日券", price: "2,160円", source: KAKOGAWA_RULES },
      { label: "アマゴ 日券", price: "2,160円", source: KAKOGAWA_RULES },
      { label: "全魚種（モクズガニを除く） 年券", price: "8,640円", source: KAKOGAWA_RULES },
      { label: "コイ・フナ・ニジマス・オイカワなど 日券", price: "860円", note: "年券は5,400円", source: KAKOGAWA_RULES },
      { label: "ワカサギ 日券", price: "1,000円", note: "年券は6,260円", source: KAKOGAWA_RULES },
      { label: "ウナギ・モクズガニ 年券", price: "3,240円", source: KAKOGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜12/31（闘竜灘は5/1から）", source: KAKOGAWA_RULES },
      { fish: "アマゴ", period: "3/1〜9/30", source: KAKOGAWA_RULES },
      { fish: "コイ・フナ・ウナギ・ニジマス・オイカワ・ワカサギなど", period: ALL_YEAR, source: KAKOGAWA_RULES },
    ],
    rules: [
      { text: "1年中、釣り禁止: 加古川市神吉町升田の西川橋の上下流150m、杉原川の大袋橋（多可町加美区）の上流100m、東条湖の余水吐から網場まで", source: GAZETTE_2023 },
      { text: "ゴロ引き・引っ掛けは、すべての魚で禁止", source: GAZETTE_2023 },
      { text: "竿は3本まで", source: GAZETTE_2023 },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "chikusagawa",
    name: "千種川漁業協同組合",
    shortName: "千種川漁協",
    prefecture: "兵庫県",
    officialUrl: "https://www.chikusagawa.jp/kaikin.html",
    jurisdiction: { text: "赤穂市の新赤穂大橋から上流の千種川と、佐用川などの支流。安室ダム・長谷ダムの湖も含む。", source: `${MAP}8.pdf` },
    fees: [
      { label: "全魚種 日券", price: "3,200円", source: GAZETTE_2023 },
      { label: "全魚種 年券", price: "13,700円", source: GAZETTE_2023 },
      { label: "アユ以外 日券", price: "2,200円", source: GAZETTE_2023 },
      { label: "アユ以外 年券", price: "6,400円", source: GAZETTE_2023 },
      { label: "オイカワ・ウグイ・テナガエビ 日券", price: "500円", note: "年券は2,200円", source: GAZETTE_2023 },
    ],
    seasons: [
      { fish: "アユ", period: "5/26〜12/31のうち、漁協が公表する期間", source: GAZETTE_2023 },
      { fish: "アマゴ", period: "3/1〜9/30のうち、漁協が公表する期間", source: GAZETTE_2023 },
      { fish: "コイ・フナ・ウナギ・オイカワ・ウグイ・ワカサギ", period: ALL_YEAR, source: GAZETTE_2023 },
    ],
    rules: [
      { text: "1年中、釣り禁止: 千種町西河内の大橋から下流1,000m、安室ダムと長谷ダムの堤体の近く", source: GAZETTE_2023 },
      { text: "木津井堰〜潮止井堰は、10/1〜10/31がすべての魚の釣り禁止（アユの産卵場所）", source: GAZETTE_2023 },
      { text: "アユのルアー釣りと、コロガシなどのすがけは禁止", source: GAZETTE_2023 },
      { text: "竿は1本", source: GAZETTE_2023 },
      FEE_2023,
    ],
    seasonYear: "2023",
    verifiedAt: VERIFIED,
  },
];

function link(coopId: string, text: string, source: string, note?: string): InlandFisherySpotLink {
  return { coopId, evidence: { text, source }, ...(note ? { note } : {}) };
}
function outside(text: string, source: string): InlandFisherySpotLink {
  return { outside: true, reason: { text, source } };
}

const MARUYAMAGAWA = link("maruyamagawa", "豊岡市の港大橋から上流の円山川と支流は、円山川漁協の区域（内共第10号）", `${MAP}10.pdf`);
const IZUSHIGAWA = link("maruyamagawa", "出石川は円山川の支流で、円山川漁協の区域（内共第10号）", `${MAP}10.pdf`);
const KAKOGAWA_LOWER_NOTE = "山陽電鉄の加古川橋梁から下流は、加古川漁協の区域の外です。";
const KAKOGAWA_LOWER = link("kakogawa", "山陽電鉄の加古川橋梁から上流の加古川は、加古川漁協の区域（内共第4号）", `${MAP}4_1.pdf`, KAKOGAWA_LOWER_NOTE);
const KAKOGAWA_MOUTH = outside(
  "加古川で遊漁券がいるのは、山陽電鉄の加古川橋梁から上流の区間（加古川漁協）です。河口のあたりは、その区域に入りません。",
  `${MAP}4_1.pdf`,
);

export const HYOGO_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "mukogawa-kakou": outside(
    "武庫川で遊漁券がいるのは、武庫川橋（西宮市小松南町）から上流の区間（武庫川漁協）です。河口のあたりは、その区域に入りません。",
    `${MAP}2.pdf`,
  ),
  "kakogawa-kakou": KAKOGAWA_MOUTH,
  "kakogawa-sagan-gogan": KAKOGAWA_MOUTH,
  "kakogawa-lower-unagi": KAKOGAWA_LOWER,
  "kakogawa-lower-takasago": KAKOGAWA_LOWER,
  "kakogawa-upper-nishiwaki": link("kakogawa", "西脇市・加東市の加古川は、加古川漁協の区域（内共第4号）", `${MAP}4_1.pdf`),
  "ibogawa-river": link("ibogawa", "宍粟市の揖保川は、揖保川漁協の区域（内共第7号）", `${MAP}7.pdf`),
  "hikiharagawa-river": link(
    "ibogawa",
    "引原川は揖保川の支流で、引原ダムの湖も含めて揖保川漁協の区域（内共第7号）",
    `${MAP}7.pdf`,
    "引原ダムのダムサイドから、上流のごみ除けの柵までは、1年中、釣り禁止です。",
  ),
  "ibogawa-kakou": outside(
    "揖保川で遊漁券がいるのは、姫路市の網干水門や、たつの市御津町の中川橋・元川橋から上流の区間（揖保川漁協）です。その下流の河口は、区域に入りません。",
    `${MAP}7.pdf`,
  ),
  "maruyamagawa-river": MARUYAMAGAWA,
  "maruyamagawa-yabu": MARUYAMAGAWA,
  "asago-maruyamagawa-k8": MARUYAMAGAWA,
  "yabu-oyagawa-k8": link(
    "maruyamagawa",
    "大屋川は円山川の支流で、円山川漁協の区域（内共第10号）",
    `${MAP}10.pdf`,
    "大屋町の加保井堰と蔵垣井堰の下流100mは、5/1〜5/31が釣り禁止です。",
  ),
  "toyooka-izushigawa-k8": IZUSHIGAWA,
  "izushigawa-toyooka-k8": {
    ...IZUSHIGAWA,
    note: "日高町の円山川の本流では、府市場から佐野の八代川樋門まで、秋（9/22の18時から）が釣り禁止です。",
  },
  "sayogawa-k8": link("chikusagawa", "佐用川は千種川の支流で、千種川漁協の区域（内共第8号）", `${MAP}8.pdf`),
};
