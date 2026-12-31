import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 九州（福岡・佐賀・熊本・大分・宮崎・鹿児島）の内水面漁協（2026-12-31 確認）。
 * 出典: 福岡県・大分県・熊本県・鹿児島県が公開する漁協ごとの遊漁規則、宮崎県「遊漁規則概要」（2026年9月30日掲載）、
 *       宮崎県内水面漁業協同組合連合会の漁場の説明、水産庁が公開する県ごとの漁業権の一覧。
 *
 * 1つの漁業権を何組合かで持つ川（五ヶ瀬川・耳川・一ツ瀬川・大淀川・大野川）は、県の一覧の代表の漁協でまとめた。
 * 熊本県は、河口がどこまで漁業権の区域かを読める資料がなかったので、緑川・菊池川・球磨川の河口は登録していない。
 */

const VERIFIED = "2026-12-31";
const JFA = "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-";

// 福岡県・佐賀県
const FUKUOKA_RIGHTS = `${JFA}227.pdf`;
const FUKUOKA_RULES_LIST = "https://www.pref.fukuoka.lg.jp/contents/naisui-yugyokisoku.html";
const YABEGAWA_RULES = "https://www.pref.fukuoka.lg.jp/uploaded/attachment/202352.pdf";
const SHIMOCHIKUGO_RULES = "https://www.pref.fukuoka.lg.jp/uploaded/attachment/202359.pdf";
const OKAWA_RULES = "https://www.pref.fukuoka.lg.jp/uploaded/attachment/202362.pdf";
const SAGA_RIGHTS = `${JFA}228.pdf`;
const SAGA_PAGE = "https://www.pref.saga.lg.jp/kiji00350576/index.html";

// 熊本県
const KUMAMOTO_RULES = "https://www.pref.kumamoto.jp/uploaded/attachment/238186.pdf";
const KUMAMOTO_PAGE = "https://www.pref.kumamoto.jp/kiji_30111.html";
const KUMAMOTO_CLOSED = "https://www.pref.kumamoto.jp/uploaded/attachment/144117.pdf";

// 大分県
const OITA_RIGHTS = `${JFA}229.pdf`;
const OITA_RULES_LIST = "https://www.pref.oita.jp/soshiki/16350/09.html";
const YAMAKUNI_RULES = "https://www.pref.oita.jp/uploaded/attachment/2221490.pdf";
const ONOGAWA_RULES = "https://www.pref.oita.jp/uploaded/attachment/2275642.pdf";
const HITA_RULES = "https://www.pref.oita.jp/uploaded/attachment/2249731.pdf";
const OITAGAWA_RULES = "https://pref.oita.jp/uploaded/attachment/2249733.pdf";

// 宮崎県
const MIYAZAKI_PAGE = "http://www.pref.miyazaki.lg.jp/gyogyo-kanri/shigoto/suisangyo/20201224102748.html";
const MIYAZAKI_RULES = "https://www.pref.miyazaki.lg.jp/documents/57558/57558_20260930093115-1.pdf";
const MIYAZAKI_AREAS = "https://www.miyazaki-ngr.jp/map/index2.html";
const MIYAZAKI_MAP = "http://www.miyazaki-ngr.jp/map/";

// 鹿児島県
const KAGOSHIMA_RIGHTS = `${JFA}230.pdf`;
const KAGOSHIMA_RULES_LIST = "https://www.pref.kagoshima.jp/af05/suisan/gyochou/yuugyokisoku.html";
const SENDAIGAWA_RULES = "https://www.pref.kagoshima.jp/af05/suisan/gyochou/documents/113240_20240501133121-1.pdf";
const AMORIGAWA_RULES = "https://www.pref.kagoshima.jp/af05/suisan/gyochou/documents/113240_20261119104106-1.pdf";

/** 宮崎県漁業調整規則の禁止期間の裏返し（ウナギは内水面漁場管理委員会の指示） */
const MIYAZAKI_SEASONS = {
  ayu: { fish: "アユ", period: "6/1〜12/31", source: MIYAZAKI_PAGE },
  yamame: { fish: "ヤマメ（エノハ）", period: "3/1〜9/30。15cm以下はとれない", source: MIYAZAKI_PAGE },
  eel: { fish: "ウナギ", period: "4/1〜9/30。25cm以下はとれない", source: MIYAZAKI_PAGE },
};
const KUMAMOTO_YAMAME = { fish: "ヤマメ", period: "3/1〜9/30", source: KUMAMOTO_PAGE };
const KUMAMOTO_EEL = { fish: "ウナギ", period: "4/1〜9/30（県のきまり）", source: KUMAMOTO_PAGE };

export const KYUSHU_COOPS: InlandFisheryCoop[] = [
  // ── 福岡県 ──
  {
    id: "yabegawa",
    name: "矢部川漁業協同組合",
    shortName: "矢部川漁協",
    prefecture: "福岡県",
    officialUrl: FUKUOKA_RULES_LIST,
    jurisdiction: {
      text: "柳川市大和町と三橋町の境のあたりから上流の矢部川と支流。沖端川・花宗川・山ノ井川・塩塚川の下流は除く。",
      source: FUKUOKA_RIGHTS,
    },
    fees: [
      { label: "アユ（竿釣） 日券", price: "2,000円", note: "現場で払うと3,000円", source: YABEGAWA_RULES },
      { label: "コイ・フナ・オイカワ・ウナギ・ヤマメなど（竿釣） 日券", price: "500円", source: YABEGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜10/15と、11/1〜12/31", source: YABEGAWA_RULES },
      { fish: "ヤマメ", period: "3/1〜9/30", source: YABEGAWA_RULES },
      { fish: "コイ・フナ", period: "6月を除く1年中", source: YABEGAWA_RULES },
    ],
    rules: [
      { text: "名鶴井堰・太田堰（みやま市）、本星野堰（八女市星野村）のまわりは、1年中釣り禁止", source: YABEGAWA_RULES },
      { text: "ほかの堰のまわりにも、期間を決めた禁止区域がある。現地の標柱で確認", source: YABEGAWA_RULES },
      { text: "全長制限: コイ20cm、フナ7cm、ウナギ25cm、ヤマメ10cm、オイカワ5cm（以下は採捕禁止）", source: YABEGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shimochikugogawa",
    name: "下筑後川漁業協同組合",
    shortName: "下筑後川漁協",
    prefecture: "福岡県",
    alsoPrefectures: ["佐賀県"],
    officialUrl: FUKUOKA_RULES_LIST,
    jurisdiction: {
      text: "久留米市の宮の陣橋から下流の筑後川と、宝満川・新宝満川、広川の下流。久留米市城島町から河口までも、ほかの漁協と一緒に管轄する。",
      source: SHIMOCHIKUGO_RULES,
    },
    fees: [
      { label: "アユ・コイ・フナ・ウナギ・オイカワなど（竿釣） 日券", price: "500円", source: SHIMOCHIKUGO_RULES },
      { label: "船を使う釣り 年券", price: "7,000円", note: "ゴムボートを含む", source: SHIMOCHIKUGO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "5/20〜12/31", source: SHIMOCHIKUGO_RULES },
      { fish: "コイ・フナ", period: "6月を除く1年中", source: SHIMOCHIKUGO_RULES },
    ],
    rules: [
      { text: "日没から日の出までの釣りは禁止", source: SHIMOCHIKUGO_RULES },
      { text: "橋の上からの釣りは禁止", source: SHIMOCHIKUGO_RULES },
      { text: "筑後大堰の上流300m・下流300mは、1年中禁止", source: SHIMOCHIKUGO_RULES },
      { text: "小森野堰のあたり（新宝満川の合流点など）から下流300mは、2/1〜4/30が禁止", source: SHIMOCHIKUGO_RULES },
      { text: "竿は1人3本まで", source: SHIMOCHIKUGO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "okawa-shi",
    name: "大川市漁業協同組合",
    shortName: "大川市漁協",
    prefecture: "福岡県",
    officialUrl: FUKUOKA_RULES_LIST,
    jurisdiction: {
      text: "久留米市城島町から、有明海との境（柳川市七ツ家のあたり）までの筑後川と、早津江川など。川口漁協・柳川漁協・佐賀県有明海漁協なども、同じ区域に漁業権を持つ。",
      source: FUKUOKA_RIGHTS,
    },
    fees: [
      { label: "コイ・フナ・ウナギなど（竿釣） 日券", price: "500円", source: OKAWA_RULES },
      { label: "船を使う釣り 年券", price: "7,000円", note: "ゴムボートを含む", source: OKAWA_RULES },
    ],
    seasons: [{ fish: "コイ・フナ", period: "6月を除く1年中", source: OKAWA_RULES }],
    rules: [
      { text: "日没から日の出までの釣りは禁止", source: OKAWA_RULES },
      { text: "橋の上からの釣りは禁止", source: OKAWA_RULES },
      { text: "佐賀市諸富町の蒲田津橋のあたりと、久留米市城島町の3か所は、11/1〜3/31が禁止", source: OKAWA_RULES },
      { text: "竿は1人3本まで", source: OKAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 熊本県 ──
  {
    id: "kikuchigawa",
    name: "菊池川漁業協同組合",
    shortName: "菊池川漁協",
    prefecture: "熊本県",
    officialUrl: KUMAMOTO_RULES,
    jurisdiction: { text: "菊池川と支流（内共第1号）。", source: KUMAMOTO_RULES },
    fees: [
      { label: "アユ（友釣） 日券", price: "2,000円", note: "年券は6,000円", source: KUMAMOTO_RULES },
      { label: "コイなど（竿釣） 日券", price: "1,000円", note: "年券は3,000円", source: KUMAMOTO_RULES },
    ],
    seasons: [
      { fish: "アユ（友釣）", period: "6/1〜11/30", source: KUMAMOTO_RULES },
      KUMAMOTO_YAMAME,
      KUMAMOTO_EEL,
    ],
    rules: [
      { text: "菊池市の重味字大塘と原字下角の標柱を結ぶ線から下流の大場ぜきまで、菊池川第4発電所の堰の上流75m、菰入ぜきの上流200mなどは、1年中釣り禁止", source: KUMAMOTO_CLOSED },
      { text: "白石ぜき（玉名市・和水町）の上流120m・下流100mは、1/1〜5/31が禁止", source: KUMAMOTO_CLOSED },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shirakawa",
    name: "白川漁業協同組合",
    shortName: "白川漁協",
    prefecture: "熊本県",
    officialUrl: KUMAMOTO_RULES,
    jurisdiction: { text: "白川と支流（内共第2号）。", source: KUMAMOTO_RULES },
    fees: [
      { label: "アユ（竿釣） 日券", price: "1,000円", note: "年券は5,000円", source: KUMAMOTO_RULES },
      { label: "ヤマメ（竿釣） 日券", price: "500円", note: "年券は3,000円", source: KUMAMOTO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜12/31", source: KUMAMOTO_RULES },
      { fish: "ヤマメ", period: "3/1〜9/30", source: KUMAMOTO_RULES },
      KUMAMOTO_EEL,
    ],
    rules: [
      { text: "立野ダムの下流（流木を止める施設まで）は、釣り禁止", source: KUMAMOTO_RULES },
      { text: "黒川第2・第3発電所の堰の上流100m・下流150mは、1年中禁止", source: KUMAMOTO_CLOSED },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "midorikawa",
    name: "緑川漁業協同組合",
    shortName: "緑川漁協",
    prefecture: "熊本県",
    officialUrl: KUMAMOTO_RULES,
    jurisdiction: { text: "緑川と支流（内共第4号）。", source: KUMAMOTO_RULES },
    fees: [{ label: "アユ（竿釣） 日券", price: "1,000円", note: "年券は5,000円", source: KUMAMOTO_RULES }],
    seasons: [
      { fish: "アユ（竿釣）", period: "6/1〜12/31", source: KUMAMOTO_RULES },
      KUMAMOTO_YAMAME,
      KUMAMOTO_EEL,
    ],
    rules: [
      { text: "乙女橋〜田口橋は、9/1〜10/31がすべての釣り禁止", source: KUMAMOTO_RULES },
      { text: "甲佐発電所の堰の上流100m、杉島堰・高町堰などの上流100m・下流100mは、1年中禁止", source: KUMAMOTO_CLOSED },
      { text: "全長制限: ヤマメ10cm、ウナギ25cm（以下は採捕禁止）", source: KUMAMOTO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kumagawa",
    name: "球磨川漁業協同組合",
    shortName: "球磨川漁協",
    prefecture: "熊本県",
    officialUrl: KUMAMOTO_RULES,
    jurisdiction: { text: "球磨川と、川辺川などの支流（内共第6号）。", source: KUMAMOTO_RULES },
    fees: [
      { label: "全魚種（A券） 日券", price: "2,000円", note: "年券は8,000円", source: KUMAMOTO_RULES },
      { label: "アユを除く（B券） 日券", price: "2,000円", note: "年券は6,000円", source: KUMAMOTO_RULES },
      { label: "一部の魚だけ（C券） 日券", price: "500円", note: "年券は3,000円", source: KUMAMOTO_RULES },
    ],
    seasons: [
      { fish: "アユ（竿釣）", period: "6/1〜12/31", source: KUMAMOTO_RULES },
      KUMAMOTO_YAMAME,
      { fish: "コイ（竿釣）", period: "1年中", source: KUMAMOTO_RULES },
      KUMAMOTO_EEL,
    ],
    rules: [
      { text: "八代市麦島東町の球磨川堰と新前川堰は、上流30m〜下流80mが1年中釣り禁止", source: KUMAMOTO_PAGE },
      { text: "遙拝頭首工の上流50m・下流100mは、1年中釣り禁止", source: KUMAMOTO_CLOSED },
      { text: "遙拝頭首工〜鹿児島本線の鉄橋は、11/1〜11/30がすべての釣り禁止", source: KUMAMOTO_CLOSED },
      { text: "ヤマメは10cm以下が採捕禁止", source: KUMAMOTO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 大分県 ──
  {
    id: "yamakunigawa",
    name: "山国川漁業協同組合",
    shortName: "山国川漁協",
    prefecture: "大分県",
    officialUrl: OITA_RULES_LIST,
    jurisdiction: { text: "河口の山国橋から上流の山国川と支流。", source: OITA_RIGHTS },
    fees: [
      { label: "全魚種（竿釣・友釣） 日券", price: "2,000円", note: "年券は5,000円", source: YAMAKUNI_RULES },
      { label: "アユを除く（竿釣） 日券", price: "1,000円", note: "年券は2,500円", source: YAMAKUNI_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "5/20〜12/31のうち、漁協が決める期間", source: YAMAKUNI_RULES },
      { fish: "ヤマメ・アマゴ（エノハ）", period: "3/1〜9/30", source: YAMAKUNI_RULES },
    ],
    rules: [
      { text: "料金の表は「ルアー使用は除く」としている。ルアーで釣るときは、漁協に確認", source: YAMAKUNI_RULES },
      { text: "全長制限: アユ・コイ15cm、フナ・エノハ10cm、ウナギ20cm（以下は採捕禁止）", source: YAMAKUNI_RULES },
      { text: "現場で払うと500円高くなる", source: YAMAKUNI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "onogawa",
    name: "大野川漁業協同組合",
    shortName: "大野川漁協",
    prefecture: "大分県",
    officialUrl: OITA_RULES_LIST,
    jurisdiction: {
      text: "大分市の海原橋から上流の大野川と支流。竹田市（直入町を除く）・豊後大野市を含む。鶴崎漁協と一緒に漁業権を持つ。",
      source: OITA_RIGHTS,
    },
    fees: [
      { label: "ウナギを除く全魚種（竿釣） 日券", price: "2,200円", note: "年券は5,500円", source: ONOGAWA_RULES },
      { label: "アユ・ウナギ・エノハを除く（竿釣） 日券", price: "550円", note: "年券は3,300円", source: ONOGAWA_RULES },
    ],
    seasons: [{ fish: "ヤマメ・アマゴ（エノハ）", period: "3/1〜9/30", source: ONOGAWA_RULES }],
    rules: [
      { text: "竹田市の神原川の上流と濁淵川、豊後大野市の緒方川（原尻の滝の下流）などに、禁止の区域がある。期間は漁協で確認", source: ONOGAWA_RULES },
      { text: "現場で払うと100円高くなる", source: ONOGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hita",
    name: "日田漁業協同組合",
    shortName: "日田漁協",
    prefecture: "大分県",
    officialUrl: OITA_RULES_LIST,
    jurisdiction: {
      text: "夜明けダムから上流の、日田市の筑後川（三隈川）・玖珠川・大山川など。中津江村・上津江町などは除く。",
      source: OITA_RIGHTS,
    },
    fees: [
      { label: "アユ 日券", price: "3,100円", note: "年券は10,200円", source: HITA_RULES },
      { label: "コイ・エノハ 日券", price: "1,100円", note: "年券は3,600円", source: HITA_RULES },
      { label: "ワカサギ 日券", price: "500円", note: "年券は3,600円", source: HITA_RULES },
      { label: "フナ・オイカワ・ウグイ 日券", price: "300円", note: "年券は2,100円", source: HITA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "5/20〜12/31", source: HITA_RULES },
      { fish: "ヤマメ・アマゴ（エノハ）", period: "3/1〜9/30", source: HITA_RULES },
      { fish: "ワカサギ", period: "10/1〜3/31", source: HITA_RULES },
    ],
    rules: [
      { text: "夜の釣りは、すべて禁止", source: HITA_RULES },
      { text: "石井発電所の放水口の上流80m〜下流200mなど、発電所や堰のまわりの4か所と、大山ダムのまわりは禁漁区", source: HITA_RULES },
      { text: "全長制限: コイ20cm、ウナギ25cm、フナ10cm、エノハ15cm（以下は採捕禁止）", source: HITA_RULES },
      { text: "現場で払うと500円高くなる", source: HITA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "oitagawa",
    name: "大分川漁業協同組合",
    shortName: "大分川漁協",
    prefecture: "大分県",
    officialUrl: OITA_RULES_LIST,
    jurisdiction: { text: "大分市の舞鶴橋から上流の大分川と、七瀬川・芹川などの支流。裏川は除く。", source: OITA_RIGHTS },
    fees: [
      { label: "全魚種 日券", price: "1,000円", note: "年券は5,000円。現場で払うと500円高い", source: OITAGAWA_RULES },
      { label: "舟を使う 日券", price: "1,000円", note: "釣りの遊漁料とは別", source: OITAGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜12/31", source: OITAGAWA_RULES },
      { fish: "ヤマメ・アマゴ（エノハ）", period: "3/1〜9/30", source: OITAGAWA_RULES },
      { fish: "ワカサギ", period: "10/1〜翌4/10", source: OITAGAWA_RULES },
    ],
    rules: [
      { text: "七瀬川との合流点の下流430m〜上流120mは、9/20〜12/31が禁止", source: OITAGAWA_RULES },
      { text: "由布市湯布院町の川上城橋〜川南御幸橋、竹田市直入町長湯の天満橋〜肥後井ぜき（芹川）などは、1年中禁止", source: OITAGAWA_RULES },
      { text: "ウナギは21cm以下が採捕禁止", source: OITAGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 宮崎県 ──
  {
    id: "gokasegawa",
    name: "五ヶ瀬川漁業協同組合ほか3組合",
    shortName: "五ヶ瀬川の漁協",
    prefecture: "宮崎県",
    officialUrl: MIYAZAKI_MAP,
    jurisdiction: {
      text: "延岡市の五ヶ瀬川と大瀬川から上流の、五ヶ瀬川と支流（内共第4号）。五ヶ瀬川・延岡五ヶ瀬川・大瀬川・西臼杵の4つの漁協が漁業権を持つ。",
      source: MIYAZAKI_AREAS,
    },
    fees: [
      { label: "アユ（竿釣） 日券", price: "4,000円", note: "年券は8,000円", source: MIYAZAKI_RULES },
      { label: "ヤマメ（竿釣） 日券", price: "3,000円", note: "年券は5,000円", source: MIYAZAKI_RULES },
      { label: "そのほかの魚（竿釣） 日券", price: "1,000円", note: "年券は3,000円", source: MIYAZAKI_RULES },
    ],
    seasons: [MIYAZAKI_SEASONS.ayu, MIYAZAKI_SEASONS.yamame, MIYAZAKI_SEASONS.eel],
    rules: [
      { text: "星山発電所の上流50m〜下流200mは、1年中釣り禁止", source: MIYAZAKI_RULES },
      { text: "現場で払うと500円高くなる", source: MIYAZAKI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "gokasegawa-kakou",
    name: "祝子川漁業協同組合・延岡五ヶ瀬川漁業協同組合",
    shortName: "五ヶ瀬川河口の漁協",
    prefecture: "宮崎県",
    officialUrl: MIYAZAKI_MAP,
    jurisdiction: { text: "延岡市の五ヶ瀬川の河口域（内共第3号）。", source: MIYAZAKI_MAP },
    fees: [
      { label: "アユ（竿釣） 日券", price: "4,000円", note: "年券は10,000円", source: MIYAZAKI_RULES },
      { label: "そのほかの魚（竿釣） 日券", price: "1,000円", note: "年券は3,000円", source: MIYAZAKI_RULES },
    ],
    seasons: [MIYAZAKI_SEASONS.ayu, MIYAZAKI_SEASONS.eel],
    rules: [{ text: "現場で払うと500円高くなる", source: MIYAZAKI_RULES }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "mimikawa",
    name: "西郷漁業協同組合ほか5組合",
    shortName: "耳川の漁協",
    prefecture: "宮崎県",
    officialUrl: MIYAZAKI_MAP,
    jurisdiction: {
      text: "日向市の美々津大橋から上流の耳川と支流（内共第7号）。西郷・椎葉村・諸塚・耳川などの6つの漁協が漁業権を持つ。",
      source: MIYAZAKI_AREAS,
    },
    fees: [
      { label: "ヤマメ（竿釣） 日券", price: "2,000円", note: "年券は4,000円", source: MIYAZAKI_RULES },
      { label: "アユ・コイ・ウナギなど（竿釣） 日券", price: "1,000円", note: "年券は3,000円", source: MIYAZAKI_RULES },
    ],
    seasons: [MIYAZAKI_SEASONS.ayu, MIYAZAKI_SEASONS.yamame, MIYAZAKI_SEASONS.eel],
    rules: [{ text: "現場で払うと100円高くなる", source: MIYAZAKI_RULES }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hitotsusegawa",
    name: "新佐漁業協同組合ほか3組合",
    shortName: "一ツ瀬川の漁協",
    prefecture: "宮崎県",
    officialUrl: MIYAZAKI_MAP,
    jurisdiction: {
      text: "河口に近い新富町のあたりから上流の一ツ瀬川と支流（内共第12号）。新佐・一ツ瀬川・西米良・椎葉村の4つの漁協が漁業権を持つ。",
      source: MIYAZAKI_AREAS,
    },
    fees: [{ label: "竿釣・手釣 日券", price: "1,500円", note: "年券は4,000円", source: MIYAZAKI_RULES }],
    seasons: [MIYAZAKI_SEASONS.ayu, MIYAZAKI_SEASONS.yamame, MIYAZAKI_SEASONS.eel],
    rules: [
      { text: "一ツ瀬橋の上流900m・下流300mは、10/1〜12/15が釣り禁止", source: "https://www.pref.miyazaki.lg.jp/documents/84960/84960_20231227152823-1.pdf" },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "oyodogawa",
    name: "都城淡水漁業協同組合ほか11組合",
    shortName: "大淀川の漁協",
    prefecture: "宮崎県",
    officialUrl: MIYAZAKI_MAP,
    jurisdiction: {
      text: "宮崎市高洲町のあたりから上流の大淀川と支流（内共第14号）。宮崎内水面・大淀川第一・都城淡水などの12の漁協が漁業権を持つ。",
      source: MIYAZAKI_AREAS,
    },
    fees: [{ label: "竿釣・手釣 日券", price: "1,000円", note: "年券は3,500円", source: MIYAZAKI_RULES }],
    seasons: [MIYAZAKI_SEASONS.ayu, MIYAZAKI_SEASONS.yamame, MIYAZAKI_SEASONS.eel],
    rules: [
      { text: "リールやルアーでアユをとるのは禁止", source: MIYAZAKI_RULES },
      { text: "花見橋から下流1,000mは10/1〜12/15が禁止。梶山橋の上下200mと、天神ダムの一部も禁止", source: "https://www.pref.miyazaki.lg.jp/documents/84960/84960_20231227152823-1.pdf" },
      { text: "コイは10cm以下が採捕禁止", source: MIYAZAKI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "sendaigawa-joryu",
    name: "川内川上流漁業協同組合",
    shortName: "川内川上流漁協",
    prefecture: "宮崎県",
    // 掲載「川内川上流（えびの市）」は鹿児島県の釣り場として登録されている
    alsoPrefectures: ["鹿児島県"],
    officialUrl: MIYAZAKI_MAP,
    jurisdiction: { text: "えびの市の川内川と支流（内共第17号）。", source: MIYAZAKI_AREAS },
    fees: [{ label: "ウナギを除く魚（竿釣） 日券", price: "1,000円", note: "年券は3,500円", source: MIYAZAKI_RULES }],
    seasons: [MIYAZAKI_SEASONS.ayu, MIYAZAKI_SEASONS.yamame, MIYAZAKI_SEASONS.eel],
    rules: [{ text: "3/1〜5/31は、蚊針でヤマメを釣るのが禁止", source: MIYAZAKI_RULES }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nichinan-hirotogawa",
    name: "日南広渡川漁業協同組合",
    shortName: "日南広渡川漁協",
    prefecture: "宮崎県",
    officialUrl: MIYAZAKI_MAP,
    jurisdiction: { text: "日南市の広渡大橋から上流の広渡川と支流（内共第18号）。", source: MIYAZAKI_AREAS },
    fees: [
      { label: "アユ・ヤマメ（竿釣） 日券", price: "1,000円", note: "年券は3,000円", source: MIYAZAKI_RULES },
      { label: "ウナギ・コイ（竿釣） 日券", price: "500円", note: "年券は3,000円", source: MIYAZAKI_RULES },
    ],
    seasons: [MIYAZAKI_SEASONS.ayu, MIYAZAKI_SEASONS.yamame, MIYAZAKI_SEASONS.eel],
    rules: [
      { text: "酒谷川との合流点から上流1,000mの広渡川は、9/15〜12/15が釣り禁止", source: MIYAZAKI_RULES },
      { text: "コイは15cm以下が採捕禁止", source: MIYAZAKI_RULES },
      { text: "現場で払うと500円高くなる", source: MIYAZAKI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kobayashi-takaharu-nojiri",
    name: "小林高原野尻漁業協同組合",
    shortName: "小林高原野尻漁協",
    prefecture: "宮崎県",
    officialUrl: MIYAZAKI_MAP,
    jurisdiction: { text: "都城市と高原町にまたがる御池（内共第21号）。", source: MIYAZAKI_AREAS },
    fees: [{ label: "竿釣・手釣 日券", price: "1,000円", note: "年券は3,000円", source: MIYAZAKI_RULES }],
    seasons: [MIYAZAKI_SEASONS.ayu, MIYAZAKI_SEASONS.eel],
    rules: [
      { text: "ワカサギは、漁協が決める期間だけ", source: MIYAZAKI_RULES },
      { text: "コイは10cm以下が採捕禁止", source: MIYAZAKI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 鹿児島県 ──
  {
    id: "sendaigawa",
    name: "川内川漁業協同組合",
    shortName: "川内川漁協",
    prefecture: "鹿児島県",
    officialUrl: KAGOSHIMA_RULES_LIST,
    jurisdiction: { text: "薩摩川内市の白浜橋から上流の、さつま町などの川内川と支流（内共第4号）。鶴田ダムの湖は別の区域。", source: SENDAIGAWA_RULES },
    fees: [
      { label: "アユ（竿釣） 日券", price: "2,000円", source: SENDAIGAWA_RULES },
      { label: "コイ（竿釣） 日券", price: "1,000円", source: SENDAIGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜10/31のうち、漁協が決める期間", source: SENDAIGAWA_RULES },
      { fish: "ウナギ", period: "3/1〜9/30のうち、漁協が決める期間", source: SENDAIGAWA_RULES },
      { fish: "コイ", period: "1年中（漁協が決める期間）", source: SENDAIGAWA_RULES },
    ],
    rules: [
      { text: "さつま町虎居の轟瀬の上流90m・下流90mは、1年中釣り禁止", source: SENDAIGAWA_RULES },
      { text: "さつま町神子の湯田発電所の井ぜきと、そこから下流10mは、1年中釣り禁止", source: SENDAIGAWA_RULES },
      { text: "全長制限: ウナギ21cm、コイ20cm（以下は採捕禁止）", source: SENDAIGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kirishima-amorigawa",
    name: "霧島天降川漁業協同組合",
    shortName: "霧島天降川漁協",
    prefecture: "鹿児島県",
    officialUrl: KAGOSHIMA_RULES_LIST,
    jurisdiction: { text: "霧島市の天降川と、霧島川・中津川・石坂川などの支流（内共第13号）。", source: KAGOSHIMA_RIGHTS },
    fees: [
      { label: "アユ（竿釣） 年券", price: "2,000円", source: AMORIGAWA_RULES },
      { label: "コイ（竿釣） 年券", price: "2,000円", source: AMORIGAWA_RULES },
      { label: "ウナギ（竿釣など） 年券", price: "2,000円", source: AMORIGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜12/31のうち、漁協が決める期間", source: AMORIGAWA_RULES },
      { fish: "コイ", period: "6/1〜翌年2月の末日のうち、漁協が決める期間", source: AMORIGAWA_RULES },
      { fish: "ウナギ", period: "3/1〜9/30のうち、漁協が決める期間", source: AMORIGAWA_RULES },
    ],
    rules: [
      { text: "規則にある遊漁券は年券だけ", source: AMORIGAWA_RULES },
      { text: "霧島川との合流点〜日当山橋は、10/15〜11/30がすべての釣り禁止", source: AMORIGAWA_RULES },
      { text: "新川発電所の取入口の上下50m、牧園町持松の小鹿野滝の上流360m・下流180mなど、1年中禁止の区域がある", source: AMORIGAWA_RULES },
      { text: "全長制限: アユ10cm、コイ20cm、ウナギ21cm（以下は採捕禁止）", source: AMORIGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const link = (coopId: string, text: string, source: string, note?: string): InlandFisherySpotLink => ({
  coopId,
  evidence: { text, source },
  ...(note && { note }),
});
const outside = (text: string, source: string): InlandFisherySpotLink => ({ outside: true, reason: { text, source } });

/** 河口の掲載は海の魚が中心なので、遊漁券がいる魚を分けて伝える */
const seaFishNote = (fish: string) =>
  `漁業権がある魚は、${fish}です。スズキやハゼなど海の魚だけをねらうときの扱いは、漁協に確認してください。`;

const ONGAGAWA = outside(
  "福岡県の川の漁協の漁業権は、矢部川・筑後川・八木山川・今川・祓川・岩岳川などにあり、遠賀川の本流は入っていません。支流の八木山川（宮若市）には漁業権があります。",
  FUKUOKA_RIGHTS,
);
const NO_NIGHT = "日没から日の出までの釣りは禁止です。";

/** 佐賀県が漁協の漁業権を案内しているのは、嘉瀬川の上流（富士町）・玉島川・伊岐佐川・筑後川水系だけ */
const saga = (river: string, weir = "") =>
  outside(
    `佐賀県の川で漁協の漁業権があるのは、佐賀市富士町の嘉瀬川の上流、玉島川、唐津市相知町の伊岐佐川と、筑後川の水系です。${river}${weir}ブラックバスとブルーギルは、釣った場所に戻してはいけません。`,
    // 堰の禁止は、県のページから開ける内水面漁場管理委員会の指示（第68号・第69号）
    weir ? SAGA_PAGE : SAGA_RIGHTS,
  );
const MATSUURAGAWA_WEIR = "松浦大堰（唐津市原）の上流50m・下流50mは、釣り禁止です。";
const MATSUURAGAWA = saga("松浦川の本流は入っていません。", MATSUURAGAWA_WEIR);

const MIMIKAWA = "耳川は、美々津大橋から上流が耳川の6つの漁協の区域（内共第7号）";
const OYODOGAWA = "大淀川は、宮崎市高洲町のあたりから上流が12の漁協の区域（内共第14号）";
const OYODO_SEA = seaFishNote("アユ・コイ・ウナギ・フナ・オイカワ・ヤマメ・ウグイ・モクズガニ");
const EBINO = link("sendaigawa-joryu", "えびの市の川内川は、川内川上流漁協の区域（内共第17号）", MIYAZAKI_AREAS);
const KUMAGAWA = "球磨川は、球磨川漁協の区域（内共第6号）";

export const KYUSHU_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  // ── 福岡県 ──
  "ongagawa-bass": ONGAGAWA,
  "ongagawa-nogata": ONGAGAWA,
  "ongagawa-kakou-w6": ONGAGAWA,
  "chikugogawa-river": link(
    "shimochikugogawa",
    "久留米市瀬下町の筑後川は、宮の陣橋から下流を管轄する下筑後川漁協の区域（内共第2号）",
    SHIMOCHIKUGO_RULES,
    `${NO_NIGHT}ブラックバスだけをねらうときの扱いは、漁協に確認してください。`,
  ),
  "chikugogawa-lower-unagi": link(
    "shimochikugogawa",
    "久留米市安武町の筑後川は、宮の陣橋から下流を管轄する下筑後川漁協の区域（内共第2号）",
    SHIMOCHIKUGO_RULES,
    `${NO_NIGHT}筑後大堰の上流300m・下流300mは、1年中禁止です。`,
  ),
  "chikugogawa-kakou-w6": link(
    "okawa-shi",
    "筑後川の下流は、久留米市城島町から有明海との境までが、大川市漁協などの区域（内共第3号）",
    FUKUOKA_RIGHTS,
    `${seaFishNote("コイ・フナ・ウナギ・テナガエビ・モクズガニ")}これらの魚は、日没から日の出まで釣れません。`,
  ),
  "fukuoka-yabegawa-stream": link(
    "yabegawa",
    "八女市星野村の川は矢部川の支流で、矢部川漁協の区域（内共第1号）。規則には、星野村の禁止区域も書かれている",
    YABEGAWA_RULES,
    "星野村の本星野堰のまわりは、1年中釣り禁止です。",
  ),
  // ── 佐賀県 ──
  "kasegawa-saga-yamato": saga("大和町の嘉瀬川は入っていません。", "川上頭首工から惣座橋までは、すべての魚の釣りが禁止です。"),
  "saga-kasegawa-kakou-s8": saga("嘉瀬川の下流は入っていません。", "大和町の川上頭首工から惣座橋までは、すべての魚の釣りが禁止です。"),
  "ureshino-shiodagawa-w6": saga("塩田川は入っていません。"),
  "ogi-ushizugawa-s8": saga("牛津川は入っていません。"),
  "matsuuragawa-kakou-s8": MATSUURAGAWA,
  "ouchi-matsuuragawa-jouryuu-s8": MATSUURAGAWA,
  "ouchi-gyokou-a11": MATSUURAGAWA,
  "tosu-chikugogawa-churyuu-s8": link(
    "shimochikugogawa",
    "鳥栖市の前の筑後川と宝満川は、宮の陣橋から下流を管轄する下筑後川漁協の区域（内共第2号）",
    SHIMOCHIKUGO_RULES,
    `${NO_NIGHT}ブラックバスだけをねらうときの扱いは、漁協に確認してください。宮の陣橋から上流は、筑後川漁協などの区域です。`,
  ),
  // ── 熊本県 ──
  "midorikawa-river": link("midorikawa", "緑川は、緑川漁協の区域（内共第4号）", KUMAMOTO_RULES),
  "shirakawa-kumamoto": link("shirakawa", "白川は、白川漁協の区域（内共第2号）", KUMAMOTO_RULES),
  "kumagawa-lower-unagi": link(
    "kumagawa",
    KUMAGAWA,
    KUMAMOTO_RULES,
    "八代市麦島東町の球磨川堰は、上流30mから下流80mまでが1年中、釣り禁止です。",
  ),
  "kumagawa-hitoyoshi": link("kumagawa", KUMAGAWA, KUMAMOTO_RULES),
  "kumamoto-kikuchigawa-upper-stream": link(
    "kikuchigawa",
    "菊池川は、菊池川漁協の区域（内共第1号）",
    KUMAMOTO_RULES,
    "菊池渓谷は禁漁区です。遊漁券があっても釣りはできません。",
  ),
  // ── 大分県 ──
  "yabakei-river": link(
    "yamakunigawa",
    "中津市の山国川は、山国橋から上流を管轄する山国川漁協の区域（内共第1号）",
    OITA_RIGHTS,
    "遊漁料の表は「ルアー使用は除く」としています。ルアーで釣るときは、先に漁協へ確認してください。",
  ),
  "onogawa-upper-river": link("onogawa", "竹田市の大野川は、大野川漁協の区域（内共第3号）", OITA_RIGHTS),
  "hakusui-dam-taketa-w6": link("onogawa", "竹田市の大野川は、大野川漁協の区域（内共第3号）", OITA_RIGHTS),
  "oitagawa-river": link(
    "oitagawa",
    "大分市の大分川は、舞鶴橋から上流を管轄する大分川漁協の区域（内共第8号）",
    OITA_RIGHTS,
    "舞鶴橋から下流の河口は、区域の外です。",
  ),
  "mikumagawa-hita-w6": link(
    "hita",
    "日田市の三隈川（筑後川）は、日田漁協の区域（内共第7号）",
    OITA_RIGHTS,
    "夜の釣りは、すべて禁止です。",
  ),
  // ── 宮崎県 ──
  "mimikawa-river": link("mimikawa", MIMIKAWA, MIYAZAKI_AREAS),
  "miyazaki-mimikawa-shiiba-stream": link("mimikawa", MIMIKAWA, MIYAZAKI_AREAS, "椎葉村では、椎葉村漁協が漁業権を持つ漁協の1つです。"),
  "oyodogawa-river": link("oyodogawa", OYODOGAWA, MIYAZAKI_AREAS),
  "ooyodogawa-lower-miyazaki": link("oyodogawa", OYODOGAWA, MIYAZAKI_AREAS, OYODO_SEA),
  "oyodogawa-kakou-w6": link("oyodogawa", OYODOGAWA, MIYAZAKI_AREAS, OYODO_SEA),
  "miike-miyakonojo-w6": link(
    "kobayashi-takaharu-nojiri",
    "御池は、小林高原野尻漁協の区域（内共第21号）",
    MIYAZAKI_AREAS,
    "ブラックバスだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "hitotsusegawa-saito-w6": link("hitotsusegawa", "西都市の一ツ瀬川は、一ツ瀬川の4つの漁協の区域（内共第12号）", MIYAZAKI_AREAS),
  "gokasegawa-takachiho-w6": link("gokasegawa", "高千穂町の五ヶ瀬川は、五ヶ瀬川の4つの漁協の区域（内共第4号）", MIYAZAKI_AREAS),
  "gokasegawa-kakou-s8": link(
    "gokasegawa-kakou",
    "延岡市の五ヶ瀬川の河口域は、祝子川漁協と延岡五ヶ瀬川漁協の区域（内共第3号）",
    MIYAZAKI_MAP,
    `${seaFishNote("アユ・ウナギ・オイカワ・モクズガニ")}少し上流からは、別の漁業権（内共第4号）の区域です。`,
  ),
  "sendaigawa-ebino-w6": EBINO,
  "hirotogawa-kitago-w6": link("nichinan-hirotogawa", "日南市北郷町の広渡川は、日南広渡川漁協の区域（内共第18号）", MIYAZAKI_AREAS),
  // ── 鹿児島県 ──
  "sendaigawa-river-kagoshima": link(
    "sendaigawa",
    "さつま町の川内川は、白浜橋から上流を管轄する川内川漁協の区域（内共第4号）",
    SENDAIGAWA_RULES,
    "鶴田ダムの湖は、別の遊漁規則（内共第5号）の区域です。",
  ),
  "kagoshima-sendaigawa-upper-stream": EBINO,
  "amorigawa-kirishima": link(
    "kirishima-amorigawa",
    "霧島市牧園町の天降川と支流は、霧島天降川漁協の区域（内共第13号）",
    KAGOSHIMA_RIGHTS,
    "漁業権がある魚は、アユ・コイ・ウナギ・モクズガニです。ヤマメだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "ikedako-lake": outside(
    "鹿児島県の川と湖の漁協の漁業権（共同漁業権）は15件で、池田湖は入っていません。湖には、コイなどの養殖の区画があります。いけすには近づかないでください。",
    KAGOSHIMA_RIGHTS,
  ),
};
