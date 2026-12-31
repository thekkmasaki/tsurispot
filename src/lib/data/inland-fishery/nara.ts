import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 奈良県の内水面漁協（2026-12-31 確認）。
 * 出典: 奈良県「つりのルール」と令和8年のアユ・アマゴの解禁一覧、内水面漁場管理委員会の資料（2025年12月・2026年3月）、
 *       奈良県の漁業権の一覧（水産庁に掲載）、奈良県漁業協同組合連合会の漁協一覧、各漁協・村の公式サイト、水資源機構のダム湖の利用ルール。
 *
 * 県の解禁一覧（PDF）は表の列が崩れていて、料金と漁協の対応を読み取れない。料金は漁協・村のページで読めたものだけを書いた。
 * 桜井市大福の大和川源流の掲載は、桜井〜天理と広く、大和川の区域の上流端（桜井市江包）をまたぐので未確認のままにしている。
 */

const VERIFIED = "2026-12-31";
const PREF_RULES = "https://www.pref.nara.lg.jp/n118/16650.html";
const AYU_2026 = "https://www.pref.nara.lg.jp/documents/7693/20260515131448.pdf";
const AMAGO_2026 = "https://www.pref.nara.lg.jp/n118/p043002.html";
const COMMITTEE_2025_12 = "https://www.pref.nara.lg.jp/documents/7695/siryour071216.pdf";
const COMMITTEE_2026_03 = "https://www.pref.nara.lg.jp/documents/7695/20260410100435.pdf";
/** 奈良県漁連の漁協一覧（漁協ごとの主な河川・ダム） */
const FED_LIST = "https://naragyoren.com/gyokyo.html";
const WAKASAGI_2026 = "https://naragyoren.com/R8wakasagikaikin.pdf";

const GOJO = "https://www.gojo-fishery.info/";
const GOJO_RULES = `${GOJO}%E9%81%8A%E6%BC%81%E3%83%AB%E3%83%BC%E3%83%AB/`;
const YOSHINO = "https://www3.hp-ez.com/hp/yosinogawa/page11";
const YOSHINO_STOCKING = "https://www3.hp-ez.com/hp/yosinogawa/page17";
const KAWAKAMI = "https://www.kawakamigenryu.com/";
const KAWAKAMI_RULES = "https://4025c144-256f-4369-b64f-1678d399cb20.filesusr.com/ugd/6eed56_33c912324f7c47a790f4b56171317c71.pdf";
const HIGASHIYOSHINO = "https://higashiyoshino.com/pg67.html";
const TENKAWA = "https://tenkawagyokyou.jimdofree.com/";
const TENKAWA_MAP = `${TENKAWA}%E3%82%A8%E3%83%AA%E3%82%A2%E3%83%9E%E3%83%83%E3%83%97/`;
const SHIMOKITA = "https://www.shimokita-gyokyo.com/%E9%81%8A%E6%BC%81%E6%9C%9F%E9%96%93%E5%8F%8A%E3%81%B3%E6%BC%81%E6%A5%AD%E6%96%99%E9%87%91%E8%A6%8F%E5%89%87";
const SHIMOKITA_VILLAGE = "https://www.vill.shimokitayama.nara.jp/kankou/fishing.html";
const KAMIKITA = "https://www.kamikitayamamura-gyokyo.com/fishing";
const KAMIKITA_RULES = "https://032c8e34-7475-4010-a503-5a214287ac7b.filesusr.com/ugd/7b313a_836507c2b61a442fab6018c7c67430f6.pdf";
const WAKAYAMA_APPROVAL = "https://www.pref.wakayama.lg.jp/prefg/071500/d00214143.html";
const SONI = "https://sonimura.com/sightseeing/19/";
const TAKAYAMA_DAM = "https://www.water.go.jp/kansai/kizugawa/takayama/rule/pdf/takaturi.pdf";
const NUNOME_DAM = "https://www.water.go.jp/kansai/kizugawa/nunome/komen/komenrule.pdf";
const MUROU_DAM = "https://www.water.go.jp/kansai/kizugawa/muro/pdf/komen.pdf";
/** 奈良県の内水面の漁業権の一覧（奈内共第1号〜第40号の区域と対象の魚） */
const N_RIGHTS = "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-220.pdf";

const ALL_YEAR = "1/1〜12/31";
const SIZE_LIMIT = {
  text: "全長制限（県のきまり）: アマゴ・イワナ・ヤマメ10cm、コイ15cm、ウナギ30cm（以下は採捕禁止）",
  source: PREF_RULES,
};
const CLOSED_SEASON = {
  text: "県のきまりで、アマゴ・イワナ・ヤマメは10/1〜翌2月末、アユは1/1〜5/25、ウグイは4/1〜5/25が採捕禁止",
  source: PREF_RULES,
};

export const NARA_COOPS: InlandFisheryCoop[] = [
  {
    id: "gojo",
    name: "五條市漁業協同組合",
    shortName: "五條市漁協",
    prefecture: "奈良県",
    officialUrl: GOJO,
    jurisdiction: { text: "五條市の吉野川と丹生川など。熊野川水系の舟の川・宮谷川なども管理している。", source: GOJO },
    fees: [
      { label: "アユ 日券", price: "1,000円", source: GOJO_RULES },
      { label: "アユ 年券", price: "5,000円", source: GOJO_RULES },
      { label: "アマゴ 日券", price: "3,000円", source: GOJO_RULES },
      { label: "アマゴ 年券", price: "7,000円", source: GOJO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は6/1解禁。10/31までのうち、漁協が公表する期間", source: AYU_2026 },
      { fish: "アマゴ", period: "3/1〜9/30のうち、漁協が公表する期間", source: GOJO_RULES },
    ],
    rules: [
      { text: "アユのルアー釣りは、漁場の全域でできる", source: GOJO_RULES },
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "yoshino",
    name: "吉野漁業協同組合",
    shortName: "吉野漁協",
    prefecture: "奈良県",
    officialUrl: "https://www3.hp-ez.com/hp/yosinogawa/page1",
    jurisdiction: {
      text: "川上村との境から、大淀町・下市町までの吉野川と支流（津風呂川と高見川の上流を除く）、下市町の丹生川。",
      source: N_RIGHTS,
    },
    fees: [
      { label: "アユ（友釣り） 日券", price: "3,000円", note: "監視員から買うと2,000円増し", source: YOSHINO },
      { label: "アユ（友釣り） 年券", price: "11,000円", source: YOSHINO },
      { label: "コイ・ウナギなど 年券", price: "2,000円", source: YOSHINO },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は6/1解禁。12/31まで（コロガシは9/1から）", source: YOSHINO },
      { fish: "アマゴ", period: "2026年は3/1解禁（下市町の丹生川）", source: YOSHINO },
      { fish: "ウナギ", period: "4/1〜9/30", source: YOSHINO },
    ],
    rules: [
      { text: "アユ釣りでは、リールは使えない", source: YOSHINO },
      { text: "コロガシ（段引き）は、9/1の日の出まで川の全域で禁止", source: YOSHINO },
      { text: "1年中、採捕禁止: 吉野町樫尾の関西電力第二堰堤の上流400m〜下流210m、大淀町下渕の下渕頭首工の上流77m〜下流85m", source: PREF_RULES },
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kawakami",
    name: "川上村漁業協同組合",
    shortName: "川上村漁協",
    prefecture: "奈良県",
    officialUrl: KAWAKAMI,
    jurisdiction: { text: "川上村の吉野川と、中奥川・中井川・高原川・井光川・本沢川などの支流。", source: FED_LIST },
    fees: [
      { label: "アマゴ 日券", price: "3,500円", note: "解禁から15日間。16日目からは3,000円", source: KAWAKAMI_RULES },
      { label: "アマゴ 年券", price: "10,000円", source: KAWAKAMI },
      { label: "アユ 日券", price: "3,000円", source: KAWAKAMI },
      { label: "アユ 年券", price: "8,000円", note: "アマゴと共通の年券は13,000円", source: KAWAKAMI },
      { label: "ウナギ 年券", price: "5,000円", source: KAWAKAMI_RULES },
    ],
    seasons: [
      { fish: "アマゴ", period: "2026年は3/1解禁。9/30まで", source: AMAGO_2026 },
      { fish: "アユ", period: "2026年の中奥川は5/31解禁。10/31まで（中奥川の谷口橋より上流は9/30まで）", source: AYU_2026 },
      { fish: "ウナギ", period: "5/26〜9/30のうち、漁協が公表する期間", source: KAWAKAMI_RULES },
    ],
    rules: [
      { text: "大迫ダムのうち、本沢川と北股川の合流点にかかる二乃股橋から下流は、立入も禁止", source: KAWAKAMI },
      { text: "井光川の井光養魚場の入口（ロータリー橋）から上流と、三之公川の山村体験交流施設から上流は、1年中、釣り禁止", source: KAWAKAMI_RULES },
      { text: "下多古から大滝ダムの網場までは禁漁区", source: KAWAKAMI },
      { text: "中井川・高原川・井光川の特別区域は、料金が別（1日4,500円〜5,000円）", source: KAWAKAMI_RULES },
      { text: "全長制限: アマゴ10cm、ウナギ30cm（以下は採捕禁止）", source: KAWAKAMI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tsuburoko",
    name: "津風呂湖漁業協同組合",
    shortName: "津風呂湖漁協",
    prefecture: "奈良県",
    officialUrl: "https://www.tsuritickets.com/org/9a76234bbcce4809b0052af61ccd2cdd",
    jurisdiction: { text: "吉野町の津風呂湖。", source: FED_LIST },
    fees: [
      { label: "ワカサギ 日券", price: "1,100円", source: WAKASAGI_2026 },
      { label: "ワカサギ 年券", price: "5,500円", source: WAKASAGI_2026 },
    ],
    seasons: [{ fish: "ワカサギ", period: "2026年は11/1解禁", source: WAKASAGI_2026 }],
    rules: [
      { text: "ワカサギのほかの魚の遊漁料は、漁協（電話 0746-32-5881）で確認", source: "https://www.tsuritickets.com/org/9a76234bbcce4809b0052af61ccd2cdd" },
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "higashiyoshino",
    name: "東吉野村漁業協同組合",
    shortName: "東吉野村漁協",
    prefecture: "奈良県",
    officialUrl: HIGASHIYOSHINO,
    jurisdiction: { text: "東吉野村の高見川・日裏川など。", source: FED_LIST },
    fees: [
      { label: "アユ（友釣り） 日券", price: "3,000円", note: "現場で払うと1,000円増し", source: HIGASHIYOSHINO },
      { label: "アユ（友釣り） 年券", price: "10,000円", source: HIGASHIYOSHINO },
      { label: "アマゴ 日券", price: "3,000円", note: "解禁から10日間。11日目からは2,000円", source: HIGASHIYOSHINO },
      { label: "アマゴ 年券", price: "7,000円", source: HIGASHIYOSHINO },
      { label: "ウナギ 年券", price: "3,000円", source: HIGASHIYOSHINO },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は6/7解禁", source: HIGASHIYOSHINO },
      { fish: "アマゴ", period: "漁協が公表する解禁日〜9/30", source: HIGASHIYOSHINO },
    ],
    rules: [
      { text: "大字小の象の淵岩から、高見川の上流80m〜下流300mと、四郷川の上流80mは、1年中、採捕禁止", source: PREF_RULES },
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tenkawa",
    name: "天川村漁業協同組合",
    shortName: "天川村漁協",
    prefecture: "奈良県",
    officialUrl: TENKAWA,
    jurisdiction: { text: "天川村を流れるすべての川。", source: TENKAWA_MAP },
    fees: [
      { label: "アユ 日券", price: "3,500円", note: "現場で払うと5,500円。解禁券は4,000円", source: TENKAWA },
      { label: "アユ 年券", price: "15,000円", source: TENKAWA },
      { label: "アマゴ 日券", price: "3,500円", note: "現場で払うと5,500円。解禁日は4,000円", source: TENKAWA },
      { label: "アマゴ 年券", price: "13,000円", source: TENKAWA },
      { label: "ウナギ 日券", price: "1,000円", note: "年券は3,000円", source: TENKAWA },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は5/26〜10/31", source: TENKAWA },
      { fish: "アマゴ", period: "2026年は3/1〜9/15", source: TENKAWA },
      { fish: "ウナギ", period: "2026年は3/1〜10/31", source: TENKAWA },
      { fish: "ニジマス（冬の管理釣り場）", period: "2026年10/1〜2027年2/25", source: TENKAWA },
    ],
    rules: [
      { text: "弥山川、オソゴヤ谷、山上川と、小泉川の一部（洞川旅館街）は禁漁。坪内谷も復旧工事のため禁漁", source: TENKAWA },
      { text: "弁天橋の近く〜弥山橋はキャッチ＆リリース区間。返しのない1本針だけ", source: TENKAWA },
      { text: "アユは、生きたオトリを使う友釣りだけ。ルアーは禁止（9/15からは乱引きもできる）", source: TENKAWA },
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "totsukawa",
    name: "十津川村漁業協同組合",
    shortName: "十津川村漁協",
    prefecture: "奈良県",
    officialUrl: FED_LIST,
    jurisdiction: {
      text: "十津川村の熊野川（十津川）と支流、二津野ダム・風屋ダム。",
      source: FED_LIST,
    },
    fees: [],
    seasons: [{ fish: "アマゴ", period: "2026年は3/1解禁", source: AMAGO_2026 }],
    rules: [
      { text: "遊漁料とアユの解禁日は、漁協（電話 0746-66-0305）で確認", source: FED_LIST },
      CLOSED_SEASON,
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shimokitayama",
    name: "下北山村漁業協同組合",
    shortName: "下北山村漁協",
    prefecture: "奈良県",
    officialUrl: "https://www.shimokita-gyokyo.com/",
    jurisdiction: { text: "下北山村の北山川と、池原ダム・七色ダム。前鬼川・池郷川・西ノ川でも、アユやアマゴの遊漁券を出している。", source: FED_LIST },
    fees: [
      { label: "川（アユ・アマゴ） 日券", price: "3,000円", note: "解禁日から3日間。4日目からは2,000円", source: SHIMOKITA },
      { label: "川（アユ・アマゴ） 年券", price: "10,000円", source: SHIMOKITA },
      { label: "ダム湖（コイ・フナなど） 日券", price: "1,500円", source: SHIMOKITA },
      { label: "ダム湖（コイ・フナなど） 年券", price: "4,000円", source: SHIMOKITA },
      { label: "バス釣りの環境整備協力金", price: "1日300円", note: "年2,000円", source: SHIMOKITA_VILLAGE },
    ],
    seasons: [
      { fish: "アユ", period: "6月の第1日曜（2026年は6/7）〜9/30", source: SHIMOKITA },
      { fish: "アマゴ", period: "3/1〜9/30", source: SHIMOKITA },
      { fish: "コイ・フナ・ウナギ", period: ALL_YEAR, source: SHIMOKITA },
    ],
    rules: [
      { text: "アユは友釣りだけ。ルアー釣りは禁止", source: SHIMOKITA },
      { text: "竿は1人1本", source: SHIMOKITA },
      { text: "漁場の監視員に払うと、500円増し", source: SHIMOKITA },
      { text: "全長制限: アマゴ10cm、コイ15cm、ウナギ30cm（以下は採捕禁止）", source: SHIMOKITA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kamikitayama",
    name: "上北山村漁業協同組合",
    shortName: "上北山村漁協",
    prefecture: "奈良県",
    officialUrl: KAMIKITA,
    jurisdiction: { text: "上北山村の北山川などの川と、池原ダム（下北山村の区域を除く）。", source: FED_LIST },
    fees: [
      { label: "アユ・アマゴ・ウナギ 日券", price: "3,000円", note: "監視員に払うと1,000円増し", source: KAMIKITA },
      { label: "アユ・アマゴ・ウナギ 年券", price: "12,000円", source: KAMIKITA },
      { label: "コイ・フナ 日券", price: "1,000円", source: KAMIKITA },
      { label: "コイ・フナ 年券", price: "3,000円", source: KAMIKITA },
    ],
    seasons: [
      { fish: "アユ", period: "6月の第2日曜（2026年は6/14）〜9/30", source: KAMIKITA },
      { fish: "アマゴ", period: "3月の第3日曜〜8/31", source: KAMIKITA },
      { fish: "コイ・フナ・ウナギ", period: ALL_YEAR, source: KAMIKITA },
    ],
    rules: [
      { text: "1年中、釣り禁止: 東ノ川の薬師平より上流、ツキ谷川、奥玉川、白川又川の取入口の下流50mより上流、白川発電所の放流口の上下流100m、坂本ダムの上流300m・下流330m、坂本ダム古川取水口の上下流200m", source: KAMIKITA },
      { text: "アユのルアー釣りと、まき餌は禁止", source: KAMIKITA },
      { text: "和佐又の特別区域は、料金が別（1日4,000円）", source: KAMIKITA_RULES },
      { text: "全長制限: アユ・アマゴ10cm、コイ・フナ15cm、ウナギ30cm（以下は採捕禁止）", source: KAMIKITA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "sonimura",
    name: "曽爾村漁業協同組合",
    shortName: "曽爾村漁協",
    prefecture: "奈良県",
    officialUrl: SONI,
    jurisdiction: { text: "曽爾村の青蓮寺川（曽爾川）。村の南の掛から、三重県境の落合までの約18km。", source: SONI },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: "解禁日は4,000円", source: SONI },
      { label: "アユ 年券", price: "10,000円", source: SONI },
      { label: "アマゴ 日券", price: "2,000円", note: "解禁日は3,000円", source: SONI },
      { label: "アマゴ 年券", price: "4,000円", source: SONI },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は6/28解禁", source: AYU_2026 },
      { fish: "アマゴ", period: "漁協が決める解禁日（3月中旬）から", source: SONI },
    ],
    rules: [
      { text: "横輪川は、今井3号橋の下流約100mの堰堤から上流が、1年中、釣り禁止（2026年3月の県の委員会の資料）", source: COMMITTEE_2026_03 },
      CLOSED_SEASON,
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tsukigase",
    name: "月ヶ瀬漁業協同組合",
    shortName: "月ヶ瀬漁協",
    prefecture: "奈良県",
    officialUrl: FED_LIST,
    jurisdiction: {
      text: "名張川と、高山ダムの湖（月ヶ瀬湖）の上流側。月ヶ瀬・波多野・五月川の3つの漁協で共通の遊漁券になっている。湖の下流側は木津川漁協（京都府）の区域。",
      source: TAKAYAMA_DAM,
    },
    fees: [
      { label: "アユ 日券", price: "3,000円", source: COMMITTEE_2025_12 },
      { label: "アユ 年券", price: "9,000円", source: COMMITTEE_2025_12 },
    ],
    seasons: [{ fish: "アユ", period: "2026年の名張川（波多野漁協）は6/21解禁", source: AYU_2026 }],
    rules: [
      { text: "コイ・フナも遊漁券がいる。2025年12月の県の委員会に、1日1,500円・1年4,000円への値上げ案が出ているので、今の金額は漁協（電話 0743-92-0649）で確認", source: COMMITTEE_2025_12 },
      CLOSED_SEASON,
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nunomegawa",
    name: "布目川漁業協同組合",
    shortName: "布目川漁協",
    prefecture: "奈良県",
    officialUrl: "https://yamazoekanko.jp/play/fishing/",
    jurisdiction: { text: "京都府との境から奈良市荻町の前川橋までの布目川と、布目ダムの湖。対象は、コイ・フナ・ウナギ・ニジマス・ワカサギ。", source: N_RIGHTS },
    fees: [
      { label: "全魚種 日券", price: "1,000円", note: "巡回の監視員から買うと500円増し", source: COMMITTEE_2026_03 },
      { label: "全魚種 年券", price: "5,000円", source: COMMITTEE_2026_03 },
    ],
    seasons: [
      { fish: "コイ・フナ・ウナギ・ニジマス", period: "11/1〜翌10/31（遊漁券の1年の区切り）", source: COMMITTEE_2026_03 },
      { fish: "ワカサギ", period: "11/1〜翌3/31のうち、漁協が公表する期間", source: COMMITTEE_2026_03 },
    ],
    rules: [
      { text: "ダムの上流の網場の区間、副ダムの上流の網場の区間、副ダムの下流80mは釣り禁止", source: NUNOME_DAM },
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "udagawa-murou",
    name: "宇陀川漁業協同組合・室生漁業協同組合",
    shortName: "宇陀川漁協・室生漁協",
    prefecture: "奈良県",
    officialUrl: MUROU_DAM,
    jurisdiction: { text: "室生ダムから宇陀市榛原檜牧の高倉橋までの宇陀川（対象は、コイ・フナ・ワカサギ）と、室生川の上流（対象は、アマゴ）。", source: N_RIGHTS },
    fees: [],
    seasons: [],
    rules: [
      { text: "ダム堰堤〜下山橋、龍鎮橋の下流30m、赤人橋の下流500m、水質保全ダムの上下流200mは釣り禁止", source: MUROU_DAM },
      { text: "外来魚などの放流は禁止", source: MUROU_DAM },
      SIZE_LIMIT,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "yamatogawa-suiiki",
    name: "大和川水域河川漁業協同組合",
    shortName: "大和川水域河川漁協",
    prefecture: "奈良県",
    officialUrl: FED_LIST,
    jurisdiction: {
      text: "大阪府との境から、桜井市江包（田原本町との境）までの大和川と、佐保川・富雄川・曽我川・飛鳥川・寺川の下流側。対象は、コイとフナ。",
      source: N_RIGHTS,
    },
    fees: [],
    seasons: [],
    rules: [
      { text: "遊漁料は、漁協（川西町唐院、電話 0745-42-0040）で確認", source: FED_LIST },
      SIZE_LIMIT,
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

const GOJO_YOSHINOGAWA = link(
  "gojo",
  "五條市の吉野川（紀の川）は、五條市漁協の区域（奈内共第14号）",
  N_RIGHTS,
  "吉野川の漁業権の対象は、アユです。コイやオイカワだけをねらうときの扱いは、漁協に確認してください。",
);
const SHIMOBUCHI_NOTE = "大淀町下渕の下渕頭首工は、上流77mから下流85mまで、県のきまりで1年中、採捕禁止です。";
const OYODO = link("yoshino", "大淀町下渕の吉野川は、吉野漁協がアユを放流している区間（下流の佐名伝まで）", YOSHINO_STOCKING, SHIMOBUCHI_NOTE);
const TSUBUROKO = link("tsuburoko", "津風呂湖は、津風呂湖漁協の区域", FED_LIST);
const HIGASHIYOSHINO_LINK = link(
  "higashiyoshino",
  "東吉野村の高見川は、東吉野村漁協の区域",
  FED_LIST,
  "丹生川上神社の近く、大字小の象の淵岩から、上流80m・下流300mまでは、県のきまりで1年中、採捕禁止です。",
);
const TENKAWA_DOROGAWA = link(
  "tenkawa",
  "天川村の川は、すべて天川村漁協の区域",
  TENKAWA_MAP,
  "洞川では、山上川と、小泉川の洞川旅館街のあたりが禁漁です。釣りができるのは、禁漁の区間の外だけです。",
);
const TOTSUKAWA = link("totsukawa", "十津川村の熊野川（十津川）と支流は、十津川村漁協の区域", FED_LIST);
const TOTSUKAWA_BORDER = link(
  "totsukawa",
  "瀞峡のあたりの北山川は、和歌山県の漁業権（和内共第1号）の区域で、十津川村漁協も免許を受けている",
  WAKAYAMA_APPROVAL,
  "和歌山県・三重県との境の区間は、いくつかの漁協の共通の区域です。遊漁券の種類は、買うときに確かめてください。",
);
const SHIMOKITA_DAM = link("shimokitayama", "下北山村の池原ダムと七色ダムは、下北山村漁協の区域", FED_LIST);
const NANAIRO = link(
  "shimokitayama",
  "下北山村の池原ダムと七色ダムは、下北山村漁協の区域",
  FED_LIST,
  "下流側の三重県熊野市・和歌山県北山村の区間は、別の漁協の区域です。",
);
const IKEHARA_UPPER_NOTE = "湖の上流側の上北山村の区間は、上北山村漁協の区域です。";
const SHIMOKITA_RIVER = link("shimokitayama", "下北山村の川は、下北山村漁協の区域", SHIMOKITA_VILLAGE);
const KAMIKITA_LINK = link("kamikitayama", "上北山村の川は、上北山村漁協の区域（奈内共第8号・第9号）", KAMIKITA_RULES);
const HATSUSEGAWA = outside(
  "奈良県の漁業権で、大和川の区域は、大阪府との境から桜井市江包（田原本町との境）までです。その上流の初瀬川は、区域に入りません。",
  N_RIGHTS,
);
const YAMATOGAWA = link(
  "yamatogawa-suiiki",
  "大阪府との境から桜井市江包までの大和川は、大和川水域河川漁協の区域（奈内共第40号）",
  N_RIGHTS,
  "漁業権の対象は、コイとフナです。",
);

export const NARA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  // 吉野川（五條市）
  "yoshino-river-gojo": GOJO_YOSHINOGAWA,
  "yoshinogawa-gojo": GOJO_YOSHINOGAWA,
  "kinokawa-gojo-yoshino": GOJO_YOSHINOGAWA,
  "yoshinogawa-gojo-kasenshiki-a9": GOJO_YOSHINOGAWA,
  "yoshinogawa-gojo-a10": GOJO_YOSHINOGAWA,
  "kinokawa-gojo-minami-a11": GOJO_YOSHINOGAWA,
  // 吉野川（吉野町〜大淀町・下市町）
  "yoshinogawa-nara": link("yoshino", "吉野町飯貝の吉野川は、吉野漁協の区域（漁協の事務所も飯貝にある）", YOSHINO),
  "yoshinogawa-oyodo": OYODO,
  "yoshinogawa-oyodo-kasenshiki-a13": OYODO,
  "yoshinogawa-shimoichi-k8": link(
    "yoshino",
    "下市のあたりの吉野川は、吉野漁協がアユを放流している区間（下流の佐名伝まで）",
    YOSHINO_STOCKING,
    `対岸の${SHIMOBUCHI_NOTE}`,
  ),
  // 吉野川の上流・支流
  "kawakami-keiryu": link(
    "kawakami",
    "川上村の中奥川と吉野川の源流は、川上村漁協の区域（奈内共第18号〜第24号）",
    KAWAKAMI_RULES,
    "大迫ダムの、二乃股橋から下流は、立入も釣りも禁止です。中奥川のうち、アユの友釣り専用区は、現地の看板で確かめてください。",
  ),
  "tsufuroko-lake": TSUBUROKO,
  "tsufuroko-bass-wakasagi": TSUBUROKO,
  "tsufuro-dam-a11": TSUBUROKO,
  "takamigawa-higashiyoshino-a9": HIGASHIYOSHINO_LINK,
  "takamigawa-higashiyoshino-a12": HIGASHIYOSHINO_LINK,
  // 熊野川水系（天川村・十津川村）
  "tennokawa-detail": link("tenkawa", "天川村の川は、すべて天川村漁協の区域", TENKAWA_MAP),
  "tenkawa-dorogawa": TENKAWA_DOROGAWA,
  "tenkawa-dorogawa-keiryu-a11": TENKAWA_DOROGAWA,
  "totsukawa-river": TOTSUKAWA,
  "totsukawa-nara-add3": TOTSUKAWA,
  "totsukawa-kamiyukawa": TOTSUKAWA,
  "totsukawa-oridate-a13": TOTSUKAWA,
  "totsukawa-dorokyo-k8": TOTSUKAWA_BORDER,
  "totsukawa-dorokyo-a11": TOTSUKAWA_BORDER,
  "kitayamagawa-dorokyo": TOTSUKAWA_BORDER,
  // 北山川（下北山村・上北山村）
  "ikehara-dam": { ...SHIMOKITA_DAM, note: IKEHARA_UPPER_NOTE },
  "ikehara-kamiikehara-wand-a13": { ...SHIMOKITA_DAM, note: IKEHARA_UPPER_NOTE },
  "nanairo-dam": NANAIRO,
  "nanairo-dam-detail": NANAIRO,
  "kitayamagawa-shimokitayama": SHIMOKITA_RIVER,
  "kitayamagawa-shimokitayama-a12": SHIMOKITA_RIVER,
  "shimokitayama-sports-park": SHIMOKITA_RIVER,
  "kamikitayama-keiryu": KAMIKITA_LINK,
  "odaigahara-kitayamagawa-k8": KAMIKITA_LINK,
  "kitayamagawa-jouryuuiki-a9": KAMIKITA_LINK,
  // 淀川水系（名張川・青蓮寺川・布目川・宇陀川）
  "nabarigawa-tsukigase-baikei-a9": link("tsukigase", "月ヶ瀬梅渓のあたりの名張川は、月ヶ瀬・波多野・五月川の3漁協が共通の遊漁券で管理する区域", TAKAYAMA_DAM),
  "shorenji-soni-a12": link("sonimura", "曽爾村の青蓮寺川（曽爾川）は、曽爾村漁協の区域", SONI),
  "nunomedam-bass": link("nunomegawa", "布目ダムの湖は、布目川漁協の区域（奈内共第34号）", COMMITTEE_2026_03),
  "nunomegawa-keiryu-a12": link(
    "nunomegawa",
    "奈良市の布目川は、京都府との境から荻町まで、布目川漁協の区域（奈内共第33号）",
    N_RIGHTS,
    "漁業権の対象は、ウナギ・ニジマス・コイです。布目ダムの副ダムの下流80mは釣り禁止です。",
  ),
  "murou-dam": link("udagawa-murou", "室生ダムの湖では、宇陀川漁協と室生漁協の遊漁規則を守ることになっている", MUROU_DAM),
  // 大和川
  "yamatogawa-oji": YAMATOGAWA,
  "yamatogawa-oji-k8": YAMATOGAWA,
  "yamatogawa-sango-a9": YAMATOGAWA,
  "yamatogawa-kawai-a13": YAMATOGAWA,
  "hatsusegawa-river": HATSUSEGAWA,
  "hasegawa-sakurai": HATSUSEGAWA,
  "hatsusegawa-sakurai-a11": HATSUSEGAWA,
  "hase-dam-mahoroba": HATSUSEGAWA,
};
