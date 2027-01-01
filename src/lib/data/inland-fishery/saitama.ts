import type { InlandFisheryCoop, InlandFisheryFee, InlandFisherySpotLink } from "./types";

/**
 * 埼玉県の内水面漁協（2026-12-31 確認）。
 * 出典: 埼玉県「規則とルール」に並ぶ各漁協の遊漁規則（令和6年1月1日施行、その後の改正分を含む）と、
 *       埼玉県「第五種共同漁業権漁場総括表」の河川一覧（漁協ごとの管轄の境が書いてある）。
 * アユなど「組合が定めて公表した日」から始まる魚は、2026年の解禁日を漁協の公式サイトで確認できたもの
 * （秩父漁協）だけ日付を入れ、ほかは規則の書き方のまま出す。
 * 県境をまたぐ川は、免許した都県ごとに別の遊漁規則がある（荒川下流=共第8号、利根川中流=共第9号、江戸川=東京都内共第11号など）。
 */

const VERIFIED = "2026-12-31";
const DOC = "https://www.pref.saitama.lg.jp/documents/3345/";
const GROUND = "https://www.pref.saitama.lg.jp/documents/20283/";

const CHICHIBU_RULES = `${DOC}01chichibu_recreational_fishing_rules.pdf`;
const CHUO_RULES = `${DOC}chuo0712.pdf`;
const MUSASHI_RULES = `${DOC}03musasi_recreational_fishing_rules.pdf`;
const SEIBU_RULES = `${DOC}yuugyo_seibu_r080625.pdf`;
const IRUMA_RULES = `${DOC}05iruma_recreational_fishing_rules.pdf`;
const NANBU_RULES = `${DOC}06nannbu_recreational_fishing_rules.pdf`;
const KODAMA_RULES = `${DOC}07kodama_recreational_fishing_rules.pdf`;
const HOKUBU_RULES = `${DOC}08hokubu_recreational_fishing_rules.pdf`;
const TOBU_RULES = `${DOC}r8tobugyokyou.pdf`;
const KYO8_RULES = `${DOC}11no8_recreational_fishing_rules.pdf`;

const KYO9_RULES = `${DOC}12no9_recreational_fishing_rules.pdf`;
const EDOGAWA_RULES = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/2026-07-07-170929-337";
const TOKYO_PLAN_DRAFT = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4";
const CHIBA_RIGHTS = "https://www.pref.chiba.lg.jp/suisan/gyogyou/documents/gyogyoukengaiyou3.pdf";

// 公式サイトが見つからない漁協は、県の「遊漁券取扱店」（電話番号と買える店の一覧）を案内先にする
const TICKET_SHOPS = "https://www.pref.saitama.lg.jp/a0904/yuugyokenntoriatukaitenn.html";
const CHICHIBU_SITE = "https://gyokyou.com/";
const CHICHIBU_KEIRYU_2026 = "https://gyokyou.com/entry/2026/01/21/134113";
const CHICHIBU_AYU_2026 = "https://gyokyou.com/entry/2026/01/21/132715";
const CHICHIBU_WAKASAGI = "https://gyokyou.com/archive/category/%E3%82%8F%E3%81%8B%E3%81%95%E3%81%8E%E9%87%A3%E3%82%8A%E6%83%85%E5%A0%B1";
const CHICHIBU_URAYAMA = "https://gyokyou.com/entry//2024-07-06";
const IRUMA_SITE = "https://sites.google.com/view/irumanosakana/%E3%83%9B%E3%83%BC%E3%83%A0";
// 入間漁協の公式ブログ（公式サイトからリンクされている）
const IRUMA_NAGURI_LAKE = "https://irumafish.hatenablog.jp/archive/category/%E5%90%8D%E6%A0%97%E6%B9%96%E9%87%A3%E3%82%8A";

const GROUND_1 = `${GROUND}fishing_ground_no_1.pdf`;
const GROUND_2 = `${GROUND}fishing_ground_no_2.pdf`;
const GROUND_3 = `${GROUND}fishing_ground_no_3.pdf`;
const GROUND_4 = `${GROUND}fishing_ground_no_4.pdf`;
const GROUND_5 = `${GROUND}fishing_ground_no_5.pdf`;
const GROUND_8 = `${GROUND}fishing_ground_no_8.pdf`;
const GROUND_9 = `${GROUND}fishing_ground_no_9.pdf`;
const GROUND_OTHER = `${GROUND}fishing_ground_other_prefecture.pdf`;

const ALL_YEAR = "1/1〜12/31";
const AYU_ANNOUNCED = "漁協が公表する日〜12/31";
const SIZE_LIMIT = "全長制限: ます類15cm・こい18cm・うなぎ26cm（以下は採捕禁止）";

/** 県漁連の県内共通券。どの漁協の規則にも同じ条件で載っている */
function sharedTicket(source: string): InlandFisheryFee {
  return { label: "県内共通券 年券", price: "6,000円", note: "アユ・ます類とリール釣りは対象外", source };
}

export const SAITAMA_COOPS: InlandFisheryCoop[] = [
  {
    id: "chichibu",
    name: "秩父漁業協同組合",
    shortName: "秩父漁協",
    prefecture: "埼玉県",
    officialUrl: CHICHIBU_SITE,
    jurisdiction: {
      text: "長瀞町矢那瀬と寄居町金尾を結ぶ線（玉淀ダムの上流）から上流の荒川と、その支流（赤平川・吉田川・横瀬川・浦山川・中津川など）。",
      source: GROUND_1,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "14,000円", source: CHICHIBU_RULES },
      { label: "全魚種（アユ含む） 日券", price: "3,000円", note: "現場で買うと5,000円", source: CHICHIBU_RULES },
      { label: "渓流券（アユ・ワカサギを除く） 年券", price: "9,000円", source: CHICHIBU_RULES },
      { label: "渓流券（アユ・ワカサギを除く） 日券", price: "2,500円", note: "現場で買うと5,000円", source: CHICHIBU_RULES },
      { label: "アユ・ます類以外 年券", price: "6,500円", source: CHICHIBU_RULES },
      { label: "アユ・ます類以外 日券", price: "1,000円", note: "現場で買うと2,500円", source: CHICHIBU_RULES },
      { label: "冬季にじます券 日券", price: "2,000円", note: "現場で買うと3,000円。シーズン券は5,500円", source: CHICHIBU_RULES },
      sharedTicket(CHICHIBU_RULES),
    ],
    seasons: [
      { fish: "アユ", period: "2026年は友釣 4/25 午前6時解禁、12/31まで", source: CHICHIBU_AYU_2026 },
      { fish: "ます類（ヤマメ・イワナなど）", period: "3/1〜9/30（2026年の初日は午前6時から）", source: CHICHIBU_KEIRYU_2026 },
      { fish: "にじます", period: "3/1〜9/30。荒川の巴川橋から埼玉中央漁協との境までと特設釣区は1年中", source: CHICHIBU_RULES },
      { fish: "ワカサギ", period: "2026年度は9/19〜翌2/28（合角ダム・浦山ダム・滝沢ダム・二瀬ダム）", source: CHICHIBU_WAKASAGI },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ・ナマズ・カジカ", period: ALL_YEAR, source: CHICHIBU_RULES },
    ],
    rules: [
      { text: "通年の禁止区域: 吉田川の合角ダム上流200m〜下流300m、魚道の上下流10m", source: CHICHIBU_RULES },
      { text: "さくら湖（浦山ダム）の大久保橋での釣りは通年禁止。バス釣りも遊漁券が必要", source: CHICHIBU_URAYAMA },
      { text: "冬（10/1〜翌2月末）の荒川の巴川橋〜埼玉中央漁協との境は、ます類は1人1日3尾まで", source: CHICHIBU_RULES },
      { text: SIZE_LIMIT, source: CHICHIBU_RULES },
      { text: "道糸は2本以内。18歳以下の遊漁料は無料", source: CHICHIBU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "saitama-chuo",
    name: "埼玉中央漁業協同組合",
    shortName: "埼玉中央漁協",
    prefecture: "埼玉県",
    officialUrl: TICKET_SHOPS,
    jurisdiction: {
      text: "長瀞町矢那瀬と寄居町金尾を結ぶ線から下流、大芦橋（鴻巣市）までの荒川と、その支流（和田吉野川など）。福川、小山川の滝岡橋から下流、元荒川の榎戸堰から上流なども含む。",
      source: GROUND_1,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "9,000円", source: CHUO_RULES },
      { label: "全魚種（アユ含む） 日券（釣り）", price: "2,100円", note: "現場で買うと2,600円", source: CHUO_RULES },
      { label: "ます類券（アユを除く） 年券", price: "6,000円", source: CHUO_RULES },
      { label: "ます類券（アユを除く） 日券", price: "1,000円", source: CHUO_RULES },
      { label: "アユ・ます類以外 年券", price: "3,500円", note: "リール釣りは対象外", source: CHUO_RULES },
      { label: "アユ・ます類以外 日券", price: "500円", note: "リール釣りは対象外", source: CHUO_RULES },
      sharedTicket(CHUO_RULES),
    ],
    seasons: [
      { fish: "アユ", period: AYU_ANNOUNCED, source: CHUO_RULES },
      { fish: "ます類（ヤマメ・イワナなど）", period: "3/1〜9/30", source: CHUO_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギ・ナマズなど", period: ALL_YEAR, source: CHUO_RULES },
    ],
    rules: [
      { text: "通年の禁止区域: 荒川の六堰（深谷市永田）の上流100m〜下流200m、魚道など", source: CHUO_RULES },
      { text: "玉淀ダム〜正喜橋（寄居町）の荒川は、10/1〜10/31のアユ釣りが禁止", source: CHUO_RULES },
      { text: SIZE_LIMIT, source: CHUO_RULES },
      { text: "道糸は2本以内。中学生以下の遊漁料は無料", source: CHUO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "musashi",
    name: "武蔵漁業協同組合",
    shortName: "武蔵漁協",
    prefecture: "埼玉県",
    officialUrl: TICKET_SHOPS,
    jurisdiction: {
      text: "都幾川・槻川とその支流、市野川、大芦橋から市野川の合流点までの荒川、越辺川の高坂橋から下流、入間川の東武東上線鉄橋〜釘無橋など。",
      source: GROUND_3,
    },
    fees: [
      { label: "全魚種（アユ・ます類含む） 年券", price: "7,000円", source: MUSASHI_RULES },
      { label: "全魚種（アユ・ます類含む） 日券（釣り）", price: "1,500円", note: "現場で買うと2,000円", source: MUSASHI_RULES },
      { label: "アユ・ます類以外 年券", price: "4,000円", source: MUSASHI_RULES },
      { label: "アユ・ます類以外 日券", price: "500円", note: "現場で買うと1,000円", source: MUSASHI_RULES },
      sharedTicket(MUSASHI_RULES),
    ],
    seasons: [
      { fish: "アユ", period: AYU_ANNOUNCED, source: MUSASHI_RULES },
      { fish: "ます類（にじますを除く）", period: "3/1〜9/30。槻川の大寺橋〜坂田橋下流300mは5/1〜9/30", source: MUSASHI_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギ・ナマズなど", period: ALL_YEAR, source: MUSASHI_RULES },
    ],
    rules: [
      { text: "槻川の大寺橋〜坂田橋下流300m（小川町）は、10/1〜翌4/30のにじますは釣った場所で放流", source: MUSASHI_RULES },
      { text: "通年の禁止区域: 荒川の武蔵水路合流点（鴻巣市糠田）の上下流100m、魚道", source: MUSASHI_RULES },
      { text: SIZE_LIMIT, source: MUSASHI_RULES },
      { text: "道糸は2本以内。中学生以下の遊漁料は無料", source: MUSASHI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "saitama-seibu",
    name: "埼玉西部漁業協同組合",
    shortName: "埼玉西部漁協",
    prefecture: "埼玉県",
    officialUrl: TICKET_SHOPS,
    jurisdiction: {
      text: "高麗川とその支流、高坂橋（東松山市毛塚）から上流の越辺川とその支流（大谷木川・毛呂川など）。",
      source: GROUND_3,
    },
    fees: [
      { label: "全魚種（アユ・ます類含む） 年券", price: "7,000円", source: SEIBU_RULES },
      { label: "全魚種（アユ・ます類含む） 日券（釣り）", price: "1,500円", note: "現場で買うと2,000円", source: SEIBU_RULES },
      { label: "アユ・ます類以外 年券", price: "4,000円", source: SEIBU_RULES },
      { label: "アユ・ます類以外 日券", price: "500円", note: "現場で買うと1,000円", source: SEIBU_RULES },
      sharedTicket(SEIBU_RULES),
    ],
    seasons: [
      { fish: "アユ", period: "6/15〜12/31", source: SEIBU_RULES },
      { fish: "ます類（ヤマメ・イワナなど）", period: "3/1〜9/30", source: SEIBU_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギ・ナマズなど", period: ALL_YEAR, source: SEIBU_RULES },
    ],
    rules: [
      { text: "魚道と、漁協が標識で示した産卵場は釣り禁止", source: SEIBU_RULES },
      { text: SIZE_LIMIT, source: SEIBU_RULES },
      { text: "道糸は2本以内。小学生以下の遊漁料は無料", source: SEIBU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "iruma",
    name: "入間漁業協同組合",
    shortName: "入間漁協",
    prefecture: "埼玉県",
    officialUrl: IRUMA_SITE,
    jurisdiction: {
      text: "東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川（名栗川）と、その支流（有間川・成木川の両郡橋から下流・霞川など）。",
      source: GROUND_3,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "8,000円", source: IRUMA_RULES },
      { label: "全魚種（アユ含む） 日券", price: "2,000円", note: "現場で買うと3,000円", source: IRUMA_RULES },
      { label: "ます類券（アユを除く） 日券", price: "1,200円", note: "現場で買うと2,000円", source: IRUMA_RULES },
      { label: "アユ・ます類以外 年券", price: "5,000円", source: IRUMA_RULES },
      { label: "アユ・ます類以外 日券", price: "700円", note: "現場で買うと1,000円", source: IRUMA_RULES },
      { label: "アユ・ます類・ワカサギ以外 日券", price: "400円", note: "リール釣りは対象外。現場で買うと500円", source: IRUMA_RULES },
      sharedTicket(IRUMA_RULES),
    ],
    seasons: [
      { fish: "アユ", period: AYU_ANNOUNCED, source: IRUMA_RULES },
      { fish: "ます類（ヤマメ・イワナなど）", period: "3/1〜9/30", source: IRUMA_RULES },
      { fish: "にじます", period: "3/1〜9/30。入間川の小瀬戸頭首工から下流と、有間川の特設釣区から下流は1年中", source: IRUMA_RULES },
      { fish: "ワカサギ", period: "名栗湖は2026年11/1解禁、3月末まで", source: IRUMA_NAGURI_LAKE },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ・ナマズ", period: ALL_YEAR, source: IRUMA_RULES },
    ],
    rules: [
      { text: "釣り禁止の区域あり: 入間川の扇橋〜小瀬戸頭首工（飯能市小瀬戸）、笹井堰堤の上流100m〜下流200m、有間ダムの流木止め〜堰堤下流300m、魚道の上下流5mなど", source: IRUMA_RULES },
      { text: "名栗湖（有間ダム）は湖の中や岸の斜面への立入が県により禁止。釣りができるのは名栗カヌー工房のボート・カヌー・桟橋だけ", source: IRUMA_NAGURI_LAKE },
      { text: SIZE_LIMIT, source: IRUMA_RULES },
      { text: "道糸は3本以内。中学生以下の遊漁料は無料", source: IRUMA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "saitama-nanbu",
    name: "埼玉南部漁業協同組合",
    shortName: "埼玉南部漁協",
    prefecture: "埼玉県",
    // 柳瀬川は東京都の東村山市・清瀬市の区間も管轄（埼玉県共第2号 2-9）
    alsoPrefectures: ["東京都"],
    officialUrl: TICKET_SHOPS,
    jurisdiction: {
      text: "太郎右衛門橋（桶川市）から笹目橋までの荒川（荒川第一調節池を除く）、びん沼川、新河岸川（白子川の合流点まで）、柳瀬川、笹目川など。",
      source: GROUND_2,
    },
    fees: [
      { label: "全魚種 年券", price: "6,000円", source: NANBU_RULES },
      { label: "全魚種 日券", price: "2,000円", source: NANBU_RULES },
      { label: "アユ・ます類以外 年券", price: "4,000円", source: NANBU_RULES },
      { label: "アユ・ます類以外 日券", price: "600円", source: NANBU_RULES },
      sharedTicket(NANBU_RULES),
    ],
    seasons: [
      { fish: "アユ", period: AYU_ANNOUNCED, source: NANBU_RULES },
      { fish: "ます類（ヤマメ・イワナなど）", period: "3/1〜9/30", source: NANBU_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギ・ナマズなど", period: ALL_YEAR, source: NANBU_RULES },
    ],
    rules: [
      { text: "釣り禁止の区域あり: 新河岸川の新城下橋〜石原橋（川越市）、伊佐沼の標識から北、魚道の上下流5m。黒目川の岡橋〜花の木橋（朝霞市）は10/1〜10/15", source: NANBU_RULES },
      { text: "全長制限: ます類15cm・こい18cm・うなぎ26cm、柳瀬川（里橋〜英橋）のあゆ10cm（以下は採捕禁止）", source: NANBU_RULES },
      { text: "道糸は3本以内（幅3m以内）。中学生以下の遊漁料は無料", source: NANBU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "saitama-nanbu-tokyo-tobu",
    name: "埼玉南部漁業協同組合・東京東部漁業協同組合",
    shortName: "埼玉南部漁協・東京東部漁協",
    prefecture: "埼玉県",
    alsoPrefectures: ["東京都"],
    officialUrl: TICKET_SHOPS,
    jurisdiction: {
      text: "笹目橋（戸田市早瀬・板橋区高島平）から芝川水門（川口市領家・北区志茂）までの荒川。2つの漁協が共同で管理。",
      source: GROUND_8,
    },
    fees: [
      { label: "釣り 年券", price: "4,000円", source: KYO8_RULES },
      { label: "釣り 日券", price: "600円", source: KYO8_RULES },
    ],
    seasons: [{ fish: "コイ・フナ・ウナギ・ナマズ", period: ALL_YEAR, source: KYO8_RULES }],
    rules: [
      { text: "全長制限: こい18cm・うなぎ26cm（以下は採捕禁止）", source: KYO8_RULES },
      { text: "道糸は3本以内（幅3m以内）。中学生以下の遊漁料は無料", source: KYO8_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kodama-gunshi",
    name: "児玉郡市漁業協同組合",
    shortName: "児玉郡市漁協",
    prefecture: "埼玉県",
    officialUrl: TICKET_SHOPS,
    jurisdiction: {
      text: "間瀬川・小平川・女堀川・志戸川、滝岡橋（深谷市岡・本庄市堀田）から上流の小山川など。",
      source: GROUND_4,
    },
    fees: [
      { label: "全魚種（ます類・ワカサギ含む） 年券", price: "6,000円", source: KODAMA_RULES },
      { label: "全魚種（ます類・ワカサギ含む） 日券", price: "800円", note: "現場で買うと1,000円", source: KODAMA_RULES },
      { label: "ます類・ワカサギ以外 年券", price: "3,000円", note: "間瀬湖では使えない", source: KODAMA_RULES },
      { label: "ます類・ワカサギ以外 日券", price: "500円", note: "現場で買うと700円", source: KODAMA_RULES },
      { label: "県内共通券 年券", price: "6,000円", note: "ます類とリール釣りは対象外", source: KODAMA_RULES },
    ],
    seasons: [
      { fish: "ます類（ヤマメ・イワナなど）", period: "3/1〜9/30", source: KODAMA_RULES },
      { fish: "ワカサギ", period: "10/1〜翌3/31", source: KODAMA_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギ・ナマズなど", period: ALL_YEAR, source: KODAMA_RULES },
    ],
    rules: [
      { text: "魚道と、漁協が標識で示した産卵場は釣り禁止", source: KODAMA_RULES },
      { text: SIZE_LIMIT, source: KODAMA_RULES },
      { text: "道糸は2本以内。小学生以下の遊漁料は無料", source: KODAMA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "saitama-hokubu",
    name: "埼玉県北部漁業協同組合",
    shortName: "埼玉県北部漁協",
    prefecture: "埼玉県",
    officialUrl: TICKET_SHOPS,
    jurisdiction: {
      text: "榎戸堰（鴻巣市）から慈恩寺橋（さいたま市岩槻区）までの元荒川、門樋橋（久喜市八甫）から上流の中川、会の川、青毛堀川など。",
      source: GROUND_5,
    },
    fees: [
      { label: "釣り 年券", price: "4,000円", source: HOKUBU_RULES },
      { label: "釣り 日券", price: "500円", source: HOKUBU_RULES },
      { label: "県内共通券 年券", price: "6,000円", note: "リール釣りは対象外", source: HOKUBU_RULES },
    ],
    seasons: [
      { fish: "コイ・フナ・オイカワ・ウナギ・ドジョウ・ナマズ", period: ALL_YEAR, source: HOKUBU_RULES },
      { fish: "ワカサギ", period: "10/1〜翌3/31", source: HOKUBU_RULES },
    ],
    rules: [
      { text: "魚道と、漁協が標識で示した産卵場は釣り禁止", source: HOKUBU_RULES },
      { text: "全長制限: こい18cm・うなぎ26cm（以下は採捕禁止）", source: HOKUBU_RULES },
      { text: "道糸は2本以内。中学生以下の遊漁料は無料", source: HOKUBU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "saitama-tobu",
    name: "埼玉東部漁業協同組合",
    shortName: "埼玉東部漁協",
    prefecture: "埼玉県",
    officialUrl: TICKET_SHOPS,
    jurisdiction: {
      text: "門樋橋（久喜市八甫）から大場川の合流点までの中川、大落古利根川、慈恩寺橋（さいたま市岩槻区）から下流の元荒川、権現堂川、新方川など。",
      source: GROUND_5,
    },
    fees: [
      { label: "釣り 年券", price: "4,000円", source: TOBU_RULES },
      { label: "釣り 日券", price: "500円", source: TOBU_RULES },
      { label: "県内共通券 年券", price: "6,000円", note: "リール釣りは対象外", source: TOBU_RULES },
    ],
    seasons: [{ fish: "コイ・フナ・オイカワ・ウナギ・ドジョウ・ワカサギ・ナマズ", period: ALL_YEAR, source: TOBU_RULES }],
    rules: [
      { text: "釣り禁止の区域あり: 中川の垳川合流点から上流200m（八潮市）、元荒川の瓦曽根堰の上流20m〜下流50m（越谷市）と末田須賀堰の上流50m〜下流110m（さいたま市岩槻区）、権現堂川の越流堤から上流200m（幸手市）、魚道など", source: TOBU_RULES },
      { text: "全長制限: こい18cm・うなぎ26cm（以下は採捕禁止）", source: TOBU_RULES },
      { text: "道糸は3本以内。中学生以下の遊漁料は無料", source: TOBU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tonegawa-saitama-kyo9",
    name: "埼玉県共第9号の5漁協（埼玉中央・児玉郡市・埼玉県北部・烏川・東毛漁業協同組合）",
    shortName: "利根川中流の5漁協",
    prefecture: "埼玉県",
    alsoPrefectures: ["群馬県"],
    officialUrl: KYO9_RULES,
    jurisdiction: {
      text: "五料橋（群馬県玉村町・伊勢崎市）から加須市飯積までの利根川、県境から利根川までの烏川、渡戸橋から下流の神流川。5つの漁協に共通の遊漁規則がある。",
      source: GROUND_9,
    },
    fees: [
      { label: "全魚種（アユ・ます類含む） 年券", price: "6,000円", source: KYO9_RULES },
      { label: "全魚種（アユ・ます類含む） 日券", price: "1,000円", note: "現場で買うと1,500円", source: KYO9_RULES },
      { label: "アユ・ます類以外 日券", price: "500円", note: "現場で買うと1,000円", source: KYO9_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1以降で漁協が公表する日〜12/31", source: KYO9_RULES },
      { fish: "ます類（ヤマメ・イワナなど）", period: "3/1〜9/20", source: KYO9_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギ・ナマズなど", period: ALL_YEAR, source: KYO9_RULES },
    ],
    rules: [
      { text: "利根大堰の上流160m〜下流200mは1/1〜9/30、上流160m〜下流500mは10/1〜12/31、すべての魚の釣りが禁止", source: KYO9_RULES },
      { text: "上武大橋の上流1500m〜下流500mは、10/1〜10/31のアユ釣りが禁止", source: KYO9_RULES },
      { text: "全長制限: ます類15cm・うぐい8cm・こい18cm・うなぎ30cm（以下は採捕禁止）", source: KYO9_RULES },
      { text: "道糸は2本以内", source: KYO9_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tonegawa-chiba-kyo14",
    name: "埼玉県北部漁業協同組合（利根川・千葉県内共第14号）",
    shortName: "埼玉県北部漁協など",
    prefecture: "千葉県",
    alsoPrefectures: ["埼玉県"],
    officialUrl: TICKET_SHOPS,
    jurisdiction: {
      text: "加須市飯積から下流の利根川（久喜市の利根川はすべてこの区域）。千葉県が免許した漁業権で、埼玉県側は埼玉県北部漁協が受け持つ。",
      source: GROUND_OTHER,
    },
    fees: [
      { label: "日券", price: "300円・500円", note: "釣り方などで違う。漁協で確認", source: CHIBA_RIGHTS },
      { label: "年券", price: "2,000円・3,000円", note: "釣り方などで違う。漁協で確認", source: CHIBA_RIGHTS },
    ],
    seasons: [{ fish: "コイ・フナ・ウナギ", period: ALL_YEAR, source: CHIBA_RIGHTS }],
    rules: [
      { text: "埼玉県北部漁協の年券があれば、埼玉県側（川の中央より埼玉寄り）で釣りができる", source: CHIBA_RIGHTS },
      { text: "埼玉県の県内共通券は、埼玉県側での手釣・竿釣だけに使える（リール釣りは対象外）", source: CHIBA_RIGHTS },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "edogawa-tokyo-kyo11",
    name: "東京東部・埼玉東部・松戸市・市川市漁業協同組合（江戸川・東京都内共第11号）",
    shortName: "江戸川の4漁協",
    prefecture: "東京都",
    alsoPrefectures: ["埼玉県"],
    officialUrl: EDOGAWA_RULES,
    jurisdiction: {
      text: "関宿水閘門から行徳可動堰までの江戸川と、旧江戸川の上流側（旧向卯水門跡のあたりより上流）。東京都が免許した漁業権で、埼玉県側（茨城県境から東京都境まで）は埼玉東部漁協が受け持つ。",
      source: TOKYO_PLAN_DRAFT,
    },
    fees: [
      { label: "手釣・竿釣 日券", price: "300円", source: EDOGAWA_RULES },
      { label: "手釣・竿釣 年券", price: "3,000円", source: EDOGAWA_RULES },
      { label: "リール釣 日券", price: "500円", source: EDOGAWA_RULES },
      { label: "リール釣 年券", price: "4,000円", source: EDOGAWA_RULES },
    ],
    seasons: [{ fish: "コイ・フナ・ウナギ", period: "日の出から日没まで（夜は禁止）", source: EDOGAWA_RULES }],
    rules: [
      { text: "日没から日の出までは釣り禁止", source: EDOGAWA_RULES },
      { text: "全長制限: こい18cm・うなぎ26cm（以下は採捕禁止）", source: EDOGAWA_RULES },
      { text: "小学生以下の遊漁料は無料。中学生は半額", source: EDOGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

export const SAITAMA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "iruma-river-upstream": {
    coopId: "iruma",
    evidence: { text: "飯能市の入間川。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "irumagawa-hanno-iruma": {
    coopId: "iruma",
    evidence: { text: "飯能市の入間川。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "irumagawa-hanno6": {
    coopId: "iruma",
    evidence: { text: "飯能市の入間川。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "hanno-naguri-kawaharaa13": {
    coopId: "iruma",
    evidence: { text: "飯能河原は飯能市の入間川（名栗川）。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "nagurigawa-keiryu": {
    coopId: "iruma",
    evidence: { text: "名栗川は飯能市の入間川上流部の呼び名。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "naguri-gawa-keikoku": {
    coopId: "iruma",
    evidence: { text: "名栗川は飯能市の入間川上流部の呼び名。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "naguri-gawa": {
    coopId: "iruma",
    evidence: { text: "名栗川は飯能市の入間川上流部の呼び名。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "naguri-gawa-keiryu6": {
    coopId: "iruma",
    evidence: { text: "名栗川は飯能市の入間川上流部の呼び名。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "irumagawa-fishing": {
    coopId: "iruma",
    evidence: { text: "入間市仏子の入間川。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "iruma-gawa-sayama": {
    coopId: "iruma",
    evidence: { text: "狭山市の入間川。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "irumagawa-sayama-hirose-a12": {
    coopId: "iruma",
    evidence: { text: "狭山市の入間川。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流の入間川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "iruma-river-hosui-bridge": {
    coopId: "iruma",
    evidence: { text: "入間漁協の遊漁規則に、狭山市根岸の豊水橋の区域がのっている（埼玉県共第3号）", source: IRUMA_RULES },
  },
  "naguriko-arima-dam": {
    coopId: "iruma",
    evidence: { text: "名栗湖は有間川の有間ダムの湖。有間川は入間漁協の管轄で、規則に有間ダムの区域がのっている（埼玉県共第3号）", source: IRUMA_RULES },
    note: "湖の中や岸の斜面は立入禁止で、釣りができるのは名栗カヌー工房のボート・カヌー・桟橋だけです（入間漁協の案内）。有間ダムの流木止めから堰堤の下流300mまでは釣り禁止です。",
  },
  "naguri-ko": {
    coopId: "iruma",
    evidence: { text: "名栗湖は有間川の有間ダムの湖。有間川は入間漁協の管轄で、規則に有間ダムの区域がのっている（埼玉県共第3号）", source: IRUMA_RULES },
    note: "湖の中や岸の斜面は立入禁止で、釣りができるのは名栗カヌー工房のボート・カヌー・桟橋だけです（入間漁協の案内）。有間ダムの流木止めから堰堤の下流300mまでは釣り禁止です。",
  },
  "arakawa-chichibu": {
    coopId: "chichibu",
    evidence: { text: "秩父市の荒川。秩父漁協が長瀞町矢那瀬・寄居町金尾の境から上流の荒川を管轄（埼玉県共第1号）", source: GROUND_1 },
  },
  "chichibu-arakawa-keiryu6": {
    coopId: "chichibu",
    evidence: { text: "秩父市の荒川。秩父漁協が長瀞町矢那瀬・寄居町金尾の境から上流の荒川を管轄（埼玉県共第1号）", source: GROUND_1 },
  },
  "arakawa-chichibu-nagatoro": {
    coopId: "chichibu",
    evidence: { text: "長瀞町長瀞の荒川。秩父漁協が長瀞町矢那瀬・寄居町金尾の境から上流の荒川を管轄（埼玉県共第1号）", source: GROUND_1 },
  },
  "nagatoro-keikoku6": {
    coopId: "chichibu",
    evidence: { text: "長瀞町長瀞の荒川。秩父漁協が長瀞町矢那瀬・寄居町金尾の境から上流の荒川を管轄（埼玉県共第1号）", source: GROUND_1 },
  },
  "arakawa-chichibu-e8": {
    coopId: "chichibu",
    evidence: { text: "長瀞町長瀞の荒川。秩父漁協が長瀞町矢那瀬・寄居町金尾の境から上流の荒川を管轄（埼玉県共第1号）", source: GROUND_1 },
  },
  "arakawa-chichibu-nagatoro-a10": {
    coopId: "chichibu",
    evidence: { text: "長瀞町長瀞の荒川。秩父漁協が長瀞町矢那瀬・寄居町金尾の境から上流の荒川を管轄（埼玉県共第1号）", source: GROUND_1 },
  },
  "arakawa-yorii-nagatoro": {
    coopId: "chichibu",
    evidence: { text: "掲載の住所は長瀞町長瀞。秩父漁協が長瀞町矢那瀬・寄居町金尾の境から上流の荒川を管轄（埼玉県共第1号）", source: GROUND_1 },
    note: "寄居町金尾より下流（寄居側）は埼玉中央漁協の管轄です。",
  },
  "yokozegawa-keiryu6": {
    coopId: "chichibu",
    evidence: { text: "横瀬川は秩父漁協の管轄（埼玉県共第1号 1-104）", source: GROUND_1 },
  },
  "nakatsugawa-chichibu-e8": {
    coopId: "chichibu",
    evidence: { text: "中津川は秩父漁協の管轄（埼玉県共第1号 1-160）", source: GROUND_1 },
  },
  "urayama-dam-sakurako6": {
    coopId: "chichibu",
    evidence: { text: "さくら湖は浦山川の浦山ダムの湖。浦山川は秩父漁協の管轄（埼玉県共第1号 1-122）", source: GROUND_1 },
    note: "大久保橋からの釣りは1年中禁止です。",
  },
  "kakkaku-dam": {
    coopId: "chichibu",
    evidence: { text: "合角ダムは吉田川のダム。秩父漁協の遊漁規則に合角ダムの区域がのっている（埼玉県共第1号）", source: CHICHIBU_RULES },
    note: "合角ダムの上流200mから下流300mまでは1年中、釣り禁止です。",
  },
  "kakkaku-dam-chichibu-yoshida-a12": {
    coopId: "chichibu",
    evidence: { text: "合角ダムは吉田川のダム。秩父漁協の遊漁規則に合角ダムの区域がのっている（埼玉県共第1号）", source: CHICHIBU_RULES },
    note: "合角ダムの上流200mから下流300mまでは1年中、釣り禁止です。",
  },
  "arakawa-kumagaya6": {
    coopId: "saitama-chuo",
    evidence: { text: "熊谷市の荒川は、寄居町金尾〜大芦橋を管轄する埼玉中央漁協の区域（埼玉県共第1号）", source: GROUND_1 },
  },
  "arakawa-yorii-tamayodo-a12": {
    coopId: "saitama-chuo",
    evidence: { text: "寄居町寄居の荒川は、寄居町金尾〜大芦橋を管轄する埼玉中央漁協の区域（埼玉県共第1号）", source: GROUND_1 },
    note: "玉淀ダムから正喜橋までは、10月のアユ釣りが禁止です。",
  },
  "oppegawa-river": {
    coopId: "saitama-seibu",
    evidence: { text: "坂戸市〜鳩山町の越辺川。埼玉西部漁協が高坂橋（東松山市毛塚）から上流の越辺川を管轄（埼玉県共第3号）", source: GROUND_3 },
    note: "高坂橋より下流は武蔵漁協の管轄です。",
  },
  "oppegawa-sakado": {
    coopId: "saitama-seibu",
    evidence: { text: "坂戸市〜鳩山町の越辺川。埼玉西部漁協が高坂橋（東松山市毛塚）から上流の越辺川を管轄（埼玉県共第3号）", source: GROUND_3 },
    note: "高坂橋より下流は武蔵漁協の管轄です。",
  },
  "oppegawa-moroyama6": {
    coopId: "saitama-seibu",
    evidence: { text: "毛呂山町の越辺川。埼玉西部漁協が高坂橋（東松山市毛塚）から上流の越辺川を管轄（埼玉県共第3号）", source: GROUND_3 },
  },
  "komagawa-river": {
    coopId: "saitama-seibu",
    evidence: { text: "高麗川は埼玉西部漁協の管轄（埼玉県共第3号 3-51）", source: GROUND_3 },
  },
  "komagawa-hidaka": {
    coopId: "saitama-seibu",
    evidence: { text: "高麗川は埼玉西部漁協の管轄（埼玉県共第3号 3-51）", source: GROUND_3 },
  },
  "komagawa-hidaka6": {
    coopId: "saitama-seibu",
    evidence: { text: "高麗川は埼玉西部漁協の管轄（埼玉県共第3号 3-51）", source: GROUND_3 },
  },
  "tsukigawa-ogawa6": {
    coopId: "musashi",
    evidence: { text: "槻川は武蔵漁協の管轄（埼玉県共第3号 3-11）", source: GROUND_3 },
    note: "小川町の大寺橋〜坂田橋下流300mでは、10/1〜翌4/30のにじますは釣った場所で放流します。",
  },
  "tsukigawa-ogawa-sengenyama-a11": {
    coopId: "musashi",
    evidence: { text: "槻川は武蔵漁協の管轄（埼玉県共第3号 3-11）", source: GROUND_3 },
    note: "小川町の大寺橋〜坂田橋下流300mでは、10/1〜翌4/30のにじますは釣った場所で放流します。",
  },
  "tsukigawa-ogawa-ranzan-a12": {
    coopId: "musashi",
    evidence: { text: "槻川は武蔵漁協の管轄（埼玉県共第3号 3-11）", source: GROUND_3 },
    note: "小川町の大寺橋〜坂田橋下流300mでは、10/1〜翌4/30のにじますは釣った場所で放流します。",
  },
  "tokigawa-ranzan-keikoku-a11": {
    coopId: "musashi",
    evidence: { text: "嵐山町の都幾川と槻川は、どちらも武蔵漁協の管轄（埼玉県共第3号 3-1・3-11）", source: GROUND_3 },
  },
  "yoshimi-sakura-arakawa-a10": {
    coopId: "musashi",
    evidence: { text: "吉見町の荒川は、大芦橋〜市野川の合流点を管轄する武蔵漁協の区域（埼玉県共第2号）", source: GROUND_2 },
  },
  "akigase-park-arakawa": {
    coopId: "saitama-nanbu",
    evidence: { text: "さいたま市・志木市の秋ヶ瀬の荒川。埼玉南部漁協が太郎右衛門橋〜笹目橋の荒川を管轄（埼玉県共第2号）", source: GROUND_2 },
    note: "荒川の本流で釣る場合の案内です。荒川第一調節池はこの漁業権の区域に入っていません。彩湖は釣り禁止です。",
  },
  "arakawa-akigase": {
    coopId: "saitama-nanbu",
    evidence: { text: "さいたま市・志木市の秋ヶ瀬の荒川。埼玉南部漁協が太郎右衛門橋〜笹目橋の荒川を管轄（埼玉県共第2号）", source: GROUND_2 },
    note: "荒川の本流で釣る場合の案内です。荒川第一調節池はこの漁業権の区域に入っていません。彩湖は釣り禁止です。",
  },
  "arakawa-akigase-park6": {
    coopId: "saitama-nanbu",
    evidence: { text: "さいたま市・志木市の秋ヶ瀬の荒川。埼玉南部漁協が太郎右衛門橋〜笹目橋の荒川を管轄（埼玉県共第2号）", source: GROUND_2 },
    note: "荒川の本流で釣る場合の案内です。荒川第一調節池はこの漁業権の区域に入っていません。彩湖は釣り禁止です。",
  },
  "arakawa-akigase-tenaga": {
    coopId: "saitama-nanbu",
    evidence: { text: "さいたま市桜区の荒川。埼玉南部漁協が太郎右衛門橋〜笹目橋の荒川を管轄（埼玉県共第2号）", source: GROUND_2 },
  },
  "arakawa-shiki-asaka-e8": {
    coopId: "saitama-nanbu",
    evidence: { text: "志木市・朝霞市の荒川。埼玉南部漁協が太郎右衛門橋〜笹目橋の荒川を管轄（埼玉県共第2号）", source: GROUND_2 },
    note: "荒川の本流で釣る場合の案内です。荒川第一調節池はこの漁業権の区域に入っていません。彩湖は釣り禁止です。",
  },
  "yanasegawa-river": {
    coopId: "saitama-nanbu",
    evidence: { text: "柳瀬川は、東京都の東村山市・清瀬市の区間も含めて埼玉南部漁協の管轄（埼玉県共第2号 2-9）", source: GROUND_2 },
  },
  "yanase-gawa-kiyose": {
    coopId: "saitama-nanbu",
    evidence: { text: "柳瀬川は、東京都の東村山市・清瀬市の区間も含めて埼玉南部漁協の管轄（埼玉県共第2号 2-9）", source: GROUND_2 },
  },
  "yanasegawa-shiki-niiza": {
    coopId: "saitama-nanbu",
    evidence: { text: "柳瀬川は、東京都の東村山市・清瀬市の区間も含めて埼玉南部漁協の管轄（埼玉県共第2号 2-9）", source: GROUND_2 },
  },
  "yanasegawa-kiyose6": {
    coopId: "saitama-nanbu",
    evidence: { text: "柳瀬川は、東京都の東村山市・清瀬市の区間も含めて埼玉南部漁協の管轄（埼玉県共第2号 2-9）", source: GROUND_2 },
  },
  "tokorozawa-yanasegawa-kanayama-a13": {
    coopId: "saitama-nanbu",
    evidence: { text: "柳瀬川は、東京都の東村山市・清瀬市の区間も含めて埼玉南部漁協の管轄（埼玉県共第2号 2-9）", source: GROUND_2 },
  },
  "binnumagawa-tanago": {
    coopId: "saitama-nanbu",
    evidence: { text: "びん沼川は埼玉南部漁協の管轄（埼玉県共第2号 2-18）", source: GROUND_2 },
  },
  "binnumagawa-raigyo": {
    coopId: "saitama-nanbu",
    evidence: { text: "びん沼川は埼玉南部漁協の管轄（埼玉県共第2号 2-18）", source: GROUND_2 },
  },
  "binnuma-gawa6": {
    coopId: "saitama-nanbu",
    evidence: { text: "びん沼川は埼玉南部漁協の管轄（埼玉県共第2号 2-18）", source: GROUND_2 },
  },
  "shingashigawa-fujimino-a11": {
    coopId: "saitama-nanbu",
    evidence: { text: "ふじみ野市の新河岸川は埼玉南部漁協の管轄（埼玉県共第2号 2-4）", source: GROUND_2 },
  },
  "shingashigawa-kawagoe-tojo-a12": {
    coopId: "saitama-nanbu",
    evidence: { text: "川越市の新河岸川は埼玉南部漁協の管轄（埼玉県共第2号 2-4）", source: GROUND_2 },
    note: "新城下橋（川越市城下町）から石原橋（川越市石原町）までの新河岸川は、1年中、釣り禁止です。元町のあたりはこの区間に入るとみられるので、現地の標識を確認してください。",
  },
  "toda-sasamegawa-a13": {
    coopId: "saitama-nanbu",
    evidence: { text: "笹目川は埼玉南部漁協の管轄（埼玉県共第2号 2-15）", source: GROUND_2 },
  },
  "toda-boat-course-arakawa-a12": {
    coopId: "saitama-nanbu-tokyo-tobu",
    evidence: { text: "戸田公園の荒川本流は、笹目橋〜芝川水門の共同管理の区域（埼玉県共第8号）", source: GROUND_8 },
    note: "荒川の本流で釣る場合の案内です。戸田漕艇場（ボートコース）の水面は、この区域に書かれていません。",
  },
  "mase-lake-saitama-a11": {
    coopId: "kodama-gunshi",
    evidence: { text: "間瀬湖は間瀬川の湖で、児玉郡市漁協の遊漁規則に「間瀬湖を含む」と書かれている（埼玉県共第4号）", source: KODAMA_RULES },
  },
  "motoarakawa-hasuda": {
    coopId: "saitama-hokubu",
    evidence: { text: "蓮田市の元荒川は、榎戸堰〜慈恩寺橋を管轄する埼玉県北部漁協の区域（埼玉県共第5号）", source: GROUND_5 },
  },
  "motoarekawa-hasuda6": {
    coopId: "saitama-hokubu",
    evidence: { text: "蓮田市の元荒川は、榎戸堰〜慈恩寺橋を管轄する埼玉県北部漁協の区域（埼玉県共第5号）", source: GROUND_5 },
  },
  "koshigaya-motoarakawa-shirakobato-a13": {
    coopId: "saitama-tobu",
    evidence: { text: "越谷市の元荒川は、慈恩寺橋から下流を管轄する埼玉東部漁協の区域（埼玉県共第5号）", source: GROUND_5 },
  },
  "furutonegawa-unagi": {
    coopId: "saitama-tobu",
    evidence: { text: "大落古利根川は埼玉東部漁協の管轄（埼玉県共第5号 5-17）", source: GROUND_5 },
  },
  "furutone-kitakoshigaya6": {
    coopId: "saitama-tobu",
    evidence: { text: "大落古利根川は埼玉東部漁協の管轄（埼玉県共第5号 5-17）", source: GROUND_5 },
  },
  "furutonego-kasukabe-a12": {
    coopId: "saitama-tobu",
    evidence: { text: "大落古利根川は埼玉東部漁協の管轄（埼玉県共第5号 5-17）", source: GROUND_5 },
  },
  "nakagawa-koshigaya": {
    coopId: "saitama-tobu",
    evidence: { text: "越谷市・吉川市・草加市の中川は、門樋橋〜大場川の合流点を管轄する埼玉東部漁協の区域（埼玉県共第5号）", source: GROUND_5 },
  },
  "nakagawa-yoshikawa6": {
    coopId: "saitama-tobu",
    evidence: { text: "越谷市・吉川市・草加市の中川は、門樋橋〜大場川の合流点を管轄する埼玉東部漁協の区域（埼玉県共第5号）", source: GROUND_5 },
  },
  "nakagawa-koshigaya-soka-a12": {
    coopId: "saitama-tobu",
    evidence: { text: "越谷市・吉川市・草加市の中川は、門樋橋〜大場川の合流点を管轄する埼玉東部漁協の区域（埼玉県共第5号）", source: GROUND_5 },
  },
  "satte-nakagawa-gongendo-a13": {
    coopId: "saitama-tobu",
    evidence: { text: "幸手市の中川は、門樋橋〜大場川の合流点を管轄する埼玉東部漁協の区域（埼玉県共第5号）", source: GROUND_5 },
    note: "権現堂川の越流堤（中川との合流点）から上流200mまでは、釣り禁止の区域です。期間は漁協の規則か現地の標識で確かめてください。",
  },
  "gongendo-chouseichi-satte-a12": {
    coopId: "saitama-tobu",
    evidence: { text: "権現堂調節池は権現堂川を利用した池（埼玉県杉戸県土整備事務所）。権現堂川は埼玉東部漁協の管轄（埼玉県共第5号 5-30）", source: GROUND_5 },
    note: "権現堂川の越流堤（中川との合流点）から上流200mまでは、釣り禁止の区域です。期間は漁協の規則か現地の標識で確かめてください。",
  },
  "tonegawa-kurihashi": {
    coopId: "tonegawa-chiba-kyo14",
    evidence: { text: "久喜市の利根川は、加須市飯積〜茨城県境の千葉県内共第14号の区域", source: GROUND_OTHER },
  },
  "tonegawa-kuki6": {
    coopId: "tonegawa-chiba-kyo14",
    evidence: { text: "久喜市の利根川は、加須市飯積〜茨城県境の千葉県内共第14号の区域", source: GROUND_OTHER },
  },
  "edogawa-misato6": {
    coopId: "edogawa-tokyo-kyo11",
    evidence: { text: "三郷市の江戸川は、茨城県境〜東京都境の東京都内共第11号の区域", source: GROUND_OTHER },
    note: "漁協の規則で、日没から日の出までの釣りは禁止です。",
  },
  "kannako-lake-a11": {
    coopId: "kannagawa-gunma",
    evidence: { text: "神川町の神流湖は、神川町境〜渡戸橋の神流川（群馬県共第7号）の区域", source: GROUND_OTHER },
    note: "下久保ダムの上流400mから下流600mまでは1年中、釣り禁止です。",
  },
};
