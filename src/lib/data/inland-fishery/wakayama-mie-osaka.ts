import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 和歌山県・三重県・大阪府の内水面漁協（2026-12-31 確認）。
 * 出典: 和歌山県の漁業権の一覧（水産庁に掲載）、和歌山県内水面漁連の令和8年度の解禁情報、三重県「内水面で遊漁等を楽しむみなさんへ」、
 *       大阪府の内水面漁場計画、各漁協の公式サイト。
 *
 * 紀ノ川下流（和歌山市）は、漁業権の対象がアユとモクズガニだけで、掲載の中心のウナギは対象でない。
 * 「遊漁券が必要」と言い切れないので登録していない。有田川と古座川の河口は、区域の下流端の近くで決められず、未確認のまま。
 */

const VERIFIED = "2026-12-31";
const ALL_YEAR = "1/1〜12/31";

// 和歌山県
const W_RIGHTS = "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-221.pdf";
const W_PLAN = "https://www.pref.wakayama.lg.jp/prefg/071500/keikaku/d00217037_d/fil/naisuimengyojyoukeikaku.pdf";
/** 和歌山県内水面漁連の解禁情報（令和8年度の解禁日と料金） */
const W_2026 = "https://naisuimen.com/local/kaikin.html";
const KINOKAWA = "https://kinogyo.ne.jp/angler/";
const ARIDAGAWA = "http://aridagawa.com/annai.html";
const HIDAKAGAWA = "https://naisuimen.com/local/hidakagawa.html";
const HIKIGAWA_RULES = "https://hikigawagyokyou.eek.jp/ruru.htm";
const KOZAGAWA = "https://naisuimen.com/local/kozagawa.html";
const KOZAGAWA_2026 = "https://www.pref.wakayama.lg.jp/prefg/071500/d00222234_d/fil/dai26goushinkyutaisyouhyo.pdf";
/** 和歌山県漁業調整規則（第28条の禁止区域、第29条のアユの禁止期間） */
const W_REGULATION = "https://www.pref.wakayama.lg.jp/prefg/010100/reiki/reiki_honbun/k501RG00001556.html";

// 三重県
const M_LIST = "https://www.pref.mie.lg.jp/SUISAN/HP/86303033603.htm";
const M_FED_CHOSHI = "https://www.mie-naisuimen.com/%E9%8A%9A%E5%AD%90%E5%B7%9D";
const M_FED_OUCHI = "https://www.mie-naisuimen.com/%E5%A4%A7%E5%86%85%E5%B1%B1%E5%B7%9D";
const M_COMMITTEE_2025 = "https://www.pref.mie.lg.jp/common/content/001219028.pdf";
const OUCHIYAMAGAWA = "https://www.ayuriver.jp/fishing-rule";
const KUMOZUGAWA = "https://www.kumozugawa.com/";
const SHORENJIGAWA = "https://www.shorenjigawa.com/%E3%83%AB%E3%83%BC%E3%83%AB";
const SHORENJI_DAM = "https://www.water.go.jp/kansai/kizugawa/syourenji/vision/pdf/20231225_dam_komenriyo.pdf";

// 大阪府
const O_PLAN = "https://www.pref.osaka.lg.jp/documents/7987/naikeikaku.pdf";
const YAMATOGAWA_MLIT = "https://www.kkr.mlit.go.jp/yamato/special/iinkai/report/pdf/3/02-05-05.pdf";

export const WAKAYAMA_MIE_OSAKA_COOPS: InlandFisheryCoop[] = [
  // ── 和歌山県 ──
  {
    id: "kinokawa",
    name: "紀ノ川漁業協同組合",
    shortName: "紀ノ川漁協",
    prefecture: "和歌山県",
    officialUrl: "https://kinogyo.ne.jp/",
    jurisdiction: { text: "和歌山市の北島橋から奈良県境までの紀の川と支流。漁業権の対象は、アユとモクズガニ。", source: W_PLAN },
    fees: [
      { label: "アユ 日券", price: "3,630円", note: "現場で払うと1,000円増し", source: W_2026 },
      { label: "アユ 年券", price: "12,100円", source: W_2026 },
    ],
    seasons: [{ fish: "アユ", period: "2026年は5/16解禁。12月末まで", source: W_2026 }],
    rules: [
      { text: "1年中、採捕禁止: 小田（橋本市）・藤崎（紀の川市）・岩出・新六箇（和歌山市六十谷）の頭首工の上流50m〜下流100mと、紀の川大堰（和歌山市園部）の上下流", source: W_REGULATION },
      { text: "アユの竿釣りでは、リールと舟は使えない（ルアー釣りはリールを使える）", source: KINOKAWA },
      { text: "龍王渓は、友釣りとルアー釣りの専用区", source: KINOKAWA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "aridagawa",
    name: "有田川漁業協同組合",
    shortName: "有田川漁協",
    prefecture: "和歌山県",
    officialUrl: "https://aridagawa.com/index.html",
    jurisdiction: { text: "有田市新堂から上流の有田川と支流。アマゴの漁業権は、前川橋から上流。", source: W_PLAN },
    fees: [
      { label: "アユ 日券", price: "3,630円", note: "監視員に払うと1,000円増し", source: W_2026 },
      { label: "アユ 年券", price: "12,100円", note: "5/1の早期解禁からは15,730円", source: W_2026 },
      { label: "アマゴ 年券", price: "6,050円", source: W_2026 },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は早期解禁が5/1、一般解禁が5/20。12/31まで", source: W_2026 },
      { fish: "アマゴ", period: "2026年は3/8〜6/30（3/7は特別解禁）", source: W_2026 },
    ],
    rules: [
      { text: "1年中、禁漁: 汐止堰堤・保田頭首工・宮原頭首工・吉備頭首工・岩野河発電所の放水口の上流50m〜下流100m、三田発電所の堰堤の上流50m〜下流200m、二川ダムのダムサイド〜二川橋", source: ARIDAGAWA },
      { text: "保田頭首工〜安諦橋は、10/1〜12/31が禁漁", source: ARIDAGAWA },
      { text: "アユのルアー釣りは禁止", source: ARIDAGAWA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hidakagawa",
    name: "日高川漁業協同組合",
    shortName: "日高川漁協",
    prefecture: "和歌山県",
    officialUrl: HIDAKAGAWA,
    jurisdiction: { text: "御坊市の天田橋から上流の日高川と支流。アマゴの漁業権は、日高川町の船津堰堤から上流。", source: W_PLAN },
    fees: [
      { label: "アユ 日券", price: "3,630円", source: W_2026 },
      { label: "アユ 年券", price: "12,100円", note: "5/1の早期解禁からは15,730円", source: W_2026 },
      { label: "アマゴ 日券", price: "2,420円", source: W_2026 },
      { label: "アマゴ 年券", price: "6,050円", source: W_2026 },
      { label: "ウナギ 年券", price: "3,630円", source: HIDAKAGAWA },
      { label: "コイ 年券", price: "1,210円", source: HIDAKAGAWA },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は早期解禁が5/1、一般解禁が5/20", source: W_2026 },
      { fish: "アマゴ", period: "3/1〜9/30", source: W_2026 },
      { fish: "コイ・ウナギ", period: "3/1〜12/31", source: HIDAKAGAWA },
    ],
    rules: [
      { text: "全長制限: アマゴ10cm、コイ10cm、ウナギ30cm（以下は採捕禁止）", source: HIDAKAGAWA },
      { text: "1年中、採捕禁止: 旧五味・甲斐の川・柳瀬・越方・船津・高津尾の発電所堰堤の上流50m〜下流200mと、若野頭首工の上流50m〜下流100m", source: W_REGULATION },
      { text: "若野頭首工〜天田橋は、10/11〜12/10がアユの採捕禁止", source: W_REGULATION },
      { text: "ほかにも禁漁の区域と期間があるので、漁協で確認", source: HIDAKAGAWA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hikigawa",
    name: "日置川漁業協同組合",
    shortName: "日置川漁協",
    prefecture: "和歌山県",
    officialUrl: "https://hikigawagyokyou.eek.jp/yugyo.htm",
    jurisdiction: { text: "白浜町の日置大橋・日置小橋から上流の日置川と支流。", source: W_PLAN },
    fees: [
      { label: "アユ 日券", price: "3,630円", source: W_2026 },
      { label: "アユ 年券", price: "12,100円", source: W_2026 },
      { label: "アマゴ 日券", price: "2,200円", source: W_2026 },
      { label: "アマゴ 年券", price: "5,500円", source: W_2026 },
    ],
    seasons: [
      { fish: "アユ", period: "5/26〜11/30", source: HIKIGAWA_RULES },
      { fish: "アマゴ", period: "3/1〜9/30", source: HIKIGAWA_RULES },
      { fish: "ウナギ", period: "3/1〜11/30", source: HIKIGAWA_RULES },
    ],
    rules: [
      { text: "白浜町矢田から大古・安宅の境までは、10/11〜12/10がアユの禁漁", source: HIKIGAWA_RULES },
      { text: "熊野川（日置川の支流）の大原口〜犬落滝と、北ノ川の露口橋から1,000mは、アマゴが1年中、禁漁", source: HIKIGAWA_RULES },
      { text: "すがけ、ヤス突き、水中メガネでのヒッカケ、たもは禁止", source: HIKIGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kozagawa",
    name: "古座川漁業協同組合",
    shortName: "古座川漁協",
    prefecture: "和歌山県",
    officialUrl: KOZAGAWA,
    jurisdiction: {
      text: "JR紀勢本線の鉄橋から七川ダムまでの古座川と支流。アマゴの漁業権は、小川の滝の拝から上流と、本流の三尾川口から七川ダムまで。",
      source: W_PLAN,
    },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: "現場で払うと1,000円増し", source: KOZAGAWA_2026 },
      { label: "アユ 年券", price: "12,000円", note: "女性は半額", source: KOZAGAWA_2026 },
      { label: "アマゴ 日券", price: "1,200円", source: W_2026 },
      { label: "アマゴ 年券", price: "3,500円", source: W_2026 },
      { label: "ウナギ 年券", price: "3,500円", source: KOZAGAWA_2026 },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜12/31", source: KOZAGAWA },
      { fish: "アマゴ", period: "3/1〜9/30", source: KOZAGAWA },
      { fish: "ウナギ", period: "4/1〜10/10", source: KOZAGAWA },
    ],
    rules: [
      { text: "アユの遊漁券に、餌釣りとルアー釣りは入らない", source: KOZAGAWA_2026 },
      { text: "月野瀬の牡丹岩〜高池・古田の標識は、10/11〜12/10がアユの採捕禁止", source: W_REGULATION },
      { text: "佐田の県営発電所の放水口の上流50m〜下流100mは、1年中、採捕禁止", source: W_REGULATION },
      { text: "全長制限: アマゴ15cm（以下は採捕禁止）", source: KOZAGAWA },
      { text: "ほかにも禁漁の区域と期間があるので、漁協（電話 0735-72-3800）で確認", source: KOZAGAWA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kumanogawa",
    name: "熊野川漁業協同組合",
    shortName: "熊野川漁協",
    prefecture: "和歌山県",
    officialUrl: "https://kumanogawagyokyo.com/",
    jurisdiction: {
      text: "熊野川の本流は、河口から奈良県境まで、和歌山・三重・奈良の漁協の共通の区域。漁業権の対象は、アユ・アマゴ・ウナギ。",
      source: W_RIGHTS,
    },
    fees: [
      { label: "本流のアユ 日券", price: "2,000円", source: W_2026 },
      { label: "本流のアユ 年券", price: "5,000円", source: W_2026 },
    ],
    seasons: [{ fish: "アユ", period: "2026年の本流は6/1解禁", source: W_2026 }],
    rules: [{ text: "高田川・赤木川などの支流は、料金が別", source: W_2026 }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 三重県 ──
  {
    id: "shorenjigawa-kaochi",
    name: "青蓮寺川香落漁業協同組合",
    shortName: "青蓮寺川香落漁協",
    prefecture: "三重県",
    officialUrl: "https://www.shorenjigawa.com/",
    jurisdiction: { text: "名張市の青蓮寺川と、青蓮寺湖（青蓮寺ダム）。", source: SHORENJIGAWA },
    fees: [
      { label: "青蓮寺湖（コイ・ニジマスなど） 日券", price: "1,000円", source: SHORENJIGAWA },
      { label: "青蓮寺湖（コイ・ニジマスなど） 年券", price: "3,000円", source: SHORENJIGAWA },
      { label: "アユ（青蓮寺川） 日券", price: "3,000円", note: "年券は10,000円", source: SHORENJIGAWA },
    ],
    seasons: [
      { fish: "青蓮寺湖のコイ・ニジマスなど", period: ALL_YEAR, source: SHORENJIGAWA },
      {
        fish: "アユ（青蓮寺川）",
        period: "2026年は6/21解禁",
        source: "https://www.shorenjigawa.com/post/%E9%AE%8E%E9%87%A3%E3%82%8A%E8%A7%A3%E7%A6%81%EF%BC%88%E4%BB%A4%E5%92%8C%EF%BC%98%E5%B9%B4%EF%BC%89",
      },
    ],
    rules: [
      { text: "青蓮寺湖は、ダム堰堤から網場までが釣り禁止", source: SHORENJI_DAM },
      { text: "ボートを上げ下ろしできるのは、青蓮寺B地区だけ", source: SHORENJIGAWA },
      { text: "竿は、遊漁証1枚につき1本", source: SHORENJIGAWA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kumozugawa",
    name: "雲出川漁業協同組合",
    shortName: "雲出川漁協",
    prefecture: "三重県",
    officialUrl: KUMOZUGAWA,
    jurisdiction: { text: "雲出川と、波瀬川・長野川・八手俣川などの支流。漁業権の対象は、アユとアマゴ。", source: M_LIST },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: "現場で買うと3,000円増し。解禁日の次の日から", source: KUMOZUGAWA },
      { label: "アユ 年券", price: "10,000円", source: KUMOZUGAWA },
    ],
    seasons: [
      { fish: "アユ", period: "2026年の竿釣りは、久居が6/1、一志・川口が6/14、南家城の瀬戸ヶ渕より上流と長野川の上流が6/28に解禁", source: KUMOZUGAWA },
    ],
    rules: [
      { text: "久居の一峯橋〜西川原頭首工、一志の大井トンネルの上流300m〜高野頭首工など、9つの友釣り専用区がある（網などは9/6から）", source: KUMOZUGAWA },
      { text: "瀬戸ヶ渕より上流と長野川の上流は、ガリ釣りが1年中、禁止", source: KUMOZUGAWA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ouchiyamagawa",
    name: "大内山川漁業協同組合",
    shortName: "大内山川漁協",
    prefecture: "三重県",
    officialUrl: "https://www.ayuriver.jp",
    jurisdiction: { text: "大紀町を流れる大内山川と支流。", source: M_FED_OUCHI },
    fees: [
      { label: "アユ（竿釣り） 日券", price: "3,000円", source: OUCHIYAMAGAWA },
      { label: "アユ（竿釣り） 年券", price: "13,000円", source: OUCHIYAMAGAWA },
      { label: "アユ（ルアーだけ） 日券", price: "2,000円", note: "年券は8,000円", source: OUCHIYAMAGAWA },
      { label: "アマゴ 日券", price: "1,500円", source: OUCHIYAMAGAWA },
      { label: "アマゴ 年券", price: "5,000円", source: OUCHIYAMAGAWA },
      { label: "ウナギ 日券", price: "2,000円", source: OUCHIYAMAGAWA },
    ],
    seasons: [
      { fish: "アマゴ", period: "3/1〜9月末", source: OUCHIYAMAGAWA },
      { fish: "アユ（友釣り・ルアー）", period: "2026年は5/16の夜明けから", source: OUCHIYAMAGAWA },
      { fish: "ウナギ", period: "2026年は6/1〜10月末（夜明け〜日没）", source: OUCHIYAMAGAWA },
    ],
    rules: [
      { text: "全長制限: アマゴ12cm（以下は採捕禁止）", source: OUCHIYAMAGAWA },
      { text: "ひっかけは8/1から。友釣専用区ではできない", source: OUCHIYAMAGAWA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "miyagawa-joryu",
    name: "宮川上流漁業協同組合",
    shortName: "宮川上流漁協",
    prefecture: "三重県",
    officialUrl: "https://mie-miyagawa.jp/",
    jurisdiction: { text: "宮川の上流（三重内共第12号）。対象は、アユ・アマゴ・ニジマス・オイカワ・ウナギ。", source: M_LIST },
    fees: [],
    seasons: [],
    rules: [{ text: "遊漁料・解禁日・禁漁区は、漁協の公式サイトで確認", source: M_LIST }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kushidagawa-joryu",
    name: "櫛田川上流漁業協同組合",
    shortName: "櫛田川上流漁協",
    prefecture: "三重県",
    officialUrl: "https://www.ma.mctv.ne.jp/~m-naigyo/yugyoken/kushidajyoryu.html",
    jurisdiction: { text: "櫛田川の上流（三重内共第10号）。対象は、アユとアマゴ。", source: M_LIST },
    fees: [],
    seasons: [],
    rules: [
      {
        text: "遊漁料・解禁日・禁漁区は、漁協（松阪市飯高町加波、電話 0598-47-0637）で確認",
        source: "https://www.ma.mctv.ne.jp/~m-naigyo/yugyoken/kushidajyoryu.html",
      },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "choshigawa",
    name: "銚子川漁業協同組合",
    shortName: "銚子川漁協",
    prefecture: "三重県",
    officialUrl: M_FED_CHOSHI,
    jurisdiction: { text: "紀北町の銚子川・又口川・大河内川・往古川などと支流。対象は、アユとアマゴ。", source: M_FED_CHOSHI },
    fees: [],
    seasons: [],
    rules: [
      { text: "銚子川でアユのルアー釣りやリールが使えるのは、魚飛橋より上流の銚子川だけ（2025年4月の県の委員会の議事録）", source: M_COMMITTEE_2025 },
      { text: "遊漁料と解禁日は、漁協（電話 090-2182-1365）で確認", source: M_FED_CHOSHI },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

function link(coopId: string, text: string, source: string, note?: string): InlandFisherySpotLink {
  return { coopId, evidence: { text, source }, ...(note ? { note } : {}) };
}
function outside(text: string, source: string): InlandFisherySpotLink {
  return { outside: true, reason: { text, source } };
}

const OSAKA_FIVE =
  "大阪府が川の漁業権を免許しているのは、大路次川・山辺川、余野川、安威川・下音羽川、芥川、水無瀬川の5件だけです。";
const YODOGAWA = outside(`${OSAKA_FIVE}淀川と大川は入っていません。`, O_PLAN);
const YAMATOGAWA_OSAKA = outside(`${OSAKA_FIVE}大和川の大阪府の区間は入っていません。`, O_PLAN);

export const WAKAYAMA_MIE_OSAKA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  // ── 和歌山県 ──
  "hikigawa-river": link("hikigawa", "白浜町の日置川は、日置大橋から上流を管轄する日置川漁協の区域（和内共第20号）", W_PLAN),
  "aridagawa-upper": link("aridagawa", "有田川町清水の有田川は、有田川漁協の区域（和内共第6号・第39号）", W_PLAN),
  "wakayama-hidakagawa-river": link("hidakagawa", "田辺市龍神村の日高川は、日高川漁協の区域（和内共第13号・第15号）", W_PLAN),
  "kozagawa-river": link(
    "kozagawa",
    "古座川町月野瀬の古座川は、JRの鉄橋から七川ダムまでを管轄する古座川漁協の区域（和内共第26号）",
    W_PLAN,
    "月野瀬の牡丹岩から下流は、10/11〜12/10がアユの採捕禁止です。七川ダムより上流は、遊漁券が別です。",
  ),
  "kinokawa-hashimoto-a9": link(
    "kinokawa",
    "橋本市の紀の川は、北島橋〜奈良県境を管轄する紀ノ川漁協の区域（和内共第2号）",
    W_PLAN,
    "漁業権の対象は、アユとモクズガニです。コイやオイカワだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "kumanogawa-kakou-k8": link(
    "kumanogawa",
    "熊野川の本流は、河口から和内共第1号の区域で、熊野川漁協など、流域の漁協が共同で免許を受けている",
    W_RIGHTS,
    "漁業権の対象は、アユ・アマゴ・ウナギです。シーバスやクロダイだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "susami-kawakakou": outside("和歌山県の内水面の漁業権の一覧に、周参見川は入っていません。", W_PLAN),
  // ── 三重県 ──
  "shorenji-lake": link("shorenjigawa-kaochi", "青蓮寺湖での釣りには、青蓮寺川香落漁協の遊漁券がいる", SHORENJIGAWA),
  "kumozugawa-river": link(
    "kumozugawa",
    "津市一志町の雲出川は、雲出川漁協の区域（三重内共第2号）",
    M_LIST,
    "漁業権の対象は、アユとアマゴです。シーバスやハゼだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "ouchiyamagawa-river": link("ouchiyamagawa", "大紀町の大内山川は、大内山川漁協の区域（三重内共第13号）", M_LIST),
  "miyagawa-upper-odai": link("miyagawa-joryu", "大台町の宮川の上流は、宮川上流漁協の区域（三重内共第12号）", M_LIST),
  "kushidagawa-upper": link("kushidagawa-joryu", "松阪市飯高町の櫛田川は、櫛田川上流漁協の区域（三重内共第10号）", M_LIST),
  "choshigawa-river-mie": link("choshigawa", "紀北町の銚子川は、銚子川漁協の区域（三重内共第16号）", M_LIST),
  "kuwana-ibigawa-kakou": outside("三重県の内水面の漁業権の一覧に、桑名市の揖斐川の河口は入っていません。", M_LIST),
  // ── 大阪府 ──
  "ishikawa-kawachinagano": outside(
    "大阪府が川の漁業権を免許しているのは5件だけで、石川は入っていません。石川漁協の漁業権は、2003年8月末で終わっています。",
    YAMATOGAWA_MLIT,
  ),
  "yodogawa-lower-unagi": YODOGAWA,
  "yodogawa-estuary-tenaga": YODOGAWA,
  "yodogawa-lower-hirakata": YODOGAWA,
  "yodogawa-kakou-k8": YODOGAWA,
  "okawa-osaka-k8": YODOGAWA,
  "yamatogawa-lower-unagi": YAMATOGAWA_OSAKA,
  "yamatogawa-estuary-sakai": YAMATOGAWA_OSAKA,
};
