import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 長野県の内水面漁協（2026-12-31 確認）。
 * 出典: 長野県と長野県漁業協同組合連合会の「遊漁ハンドブック」（2025年2月改訂。漁協ごとの管理漁場・遊漁料・期間・禁止区域の表）、
 *       県漁連の公式サイト「長野釣り人ナビ」（2026年の解禁日の表）、長野県の「漁業権の免許の内容等」、長野県報、漁協の公式サイト。
 * ハンドブックより後の料金の変更は、県の内水面漁場管理委員会の議事録（第251回）と県報（2026-03-02、2026-08-10）で確かめ、
 * 変わった漁協は新しい額に直した。出てこない漁協はハンドブックの額が今も続いている。
 */

const VERIFIED = "2026-12-31";
const HANDBOOK = "https://nagano-angler-navi.jp/wp-content/uploads/2025/04/01c409374f554fbf85399d70ae13de2c.pdf";
const OPEN_2026 = "https://nagano-angler-navi.jp/?page_id=11823";
const LICENSE = "https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/menkyo.html";
const JOSHO_FEES = "https://www.josyogyokyo.com/%E6%94%B9%E5%AE%9A-%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87/";
const NARAI_MAP =
  "https://www.naraigawa.jp/wp-content/uploads/2026/01/%E2%97%86%E5%A5%88%E8%89%AF%E4%BA%95%E5%B7%9D%E6%BC%81%E5%8D%94%E9%87%A3%E3%82%8A%E5%A0%B4%E6%A1%88%E5%86%85%E5%9B%B3_%E4%BB%A4%E5%92%8C%EF%BC%98%E5%B9%B4%E5%BA%A6.pdf";
const TENRYU_SITE = "https://tenryu-gyokyo.com/";
const NOJIRI_INFO = "https://nojiriko-gyokyo.com/fishinginfo";
const HIMEKAWA_INFO = "https://www.himekawa-jouryugyokyo.com/information";
const COMMITTEE_251 = "https://www.pref.nagano.lg.jp/enchiku/kensei/soshiki/soshiki/kencho/naisuimen/documents/gijiroku1.pdf";
const SAKU_FEES = "https://www.pref.nagano.lg.jp/kokai/kensei/kenpo/r08/r0808/documents/kokoku20260810.pdf";

const navi = (id: number) => `https://nagano-angler-navi.jp/?page_id=${id}`;

const ALL_YEAR = "1/1〜12/31";
const TROUT = "2/16〜9/30";
const KAJIKA = "5/16〜翌2月末";
const SIZE = "全長制限: ヤマメ・アマゴ・イワナ・ニジマス15cm、ウグイ10cm、コイ18cm、フナ10cm、オイカワ8cm、ウナギ30cm（以下は採捕禁止）";
const TROUT_SIZE = "全長制限: ヤマメ・アマゴ・イワナ・ニジマス15cm、ウグイ10cm（以下は採捕禁止）";

const hb = (text: string) => ({ text, source: HANDBOOK });
const onSite = (yen: string) => `現場で払うと${yen}加算`;

export const NAGANO_COOPS: InlandFisheryCoop[] = [
  {
    id: "saku",
    name: "佐久漁業協同組合",
    shortName: "佐久漁協",
    prefecture: "長野県",
    officialUrl: "https://sakugyo.com/",
    jurisdiction: hb("小諸市から佐久穂町の旧佐久町までの千曲川と、その支流。"),
    fees: [
      { label: "全魚種 日券", price: "2,000円", note: onSite("1,000円"), source: SAKU_FEES },
      { label: "全魚種 1か月券", price: "3,500円", source: SAKU_FEES },
      { label: "全魚種 年券", price: "8,000円", note: "ニジマスは2/16〜9/30だけ", source: SAKU_FEES },
      { label: "冬のニジマス券（10月第2土曜〜翌2/15）", price: "4,000円", source: SAKU_FEES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は友釣りが7/4、友釣り以外が7/11解禁。12/31まで", source: OPEN_2026 },
      { fish: "ヤマメ・イワナ", period: TROUT, source: HANDBOOK },
      { fish: "ニジマス", period: "2/16〜9/30。10月第2土曜〜翌2/15は、佐久大橋の下流端〜小諸発電所の今井取水堰堤の千曲川本流だけ", source: HANDBOOK },
      { fish: "カジカ", period: "5/16〜12/31", source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 千曲川の臼田発電所の堰堤の上下110m（佐久穂町高野町）、島川原発電所の西浦ダムの上流110m〜下流300m（小諸市）"),
      hb("竿は1人1本（コイ・フナ釣りは2本まで）"),
      hb(SIZE),
      { text: "小・中学生は無料", source: SAKU_FEES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "josho",
    name: "上小漁業協同組合",
    shortName: "上小漁協",
    prefecture: "長野県",
    officialUrl: "https://www.josyogyokyo.com/",
    jurisdiction: hb("上田市から東御市までの千曲川と、その支流（依田川・鹿曲川など）。"),
    fees: [
      { label: "アユ 日券", price: "2,500円", source: JOSHO_FEES },
      { label: "アユ 年券", price: "14,000円", source: JOSHO_FEES },
      { label: "アユ以外 日券", price: "2,000円", source: JOSHO_FEES },
      { label: "アユ以外 年券", price: "9,000円", source: JOSHO_FEES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は6/20解禁。12/31までのうち漁協が決める期間", source: OPEN_2026 },
      { fish: "ヤマメ・イワナ・ニジマス", period: TROUT, source: HANDBOOK },
      { fish: "カジカ", period: KAJIKA, source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: "1/1〜12/31（毛ばり釣りは4/1〜アユの解禁日が禁止）", source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 千曲川の塩川発電所の堰堤の上下90m（東御市羽毛山）、六ヶ郷堰堤の下流30m（上田市下半過）、上田農水（小牧）堰堤の上流30m〜下流（右岸30m・左岸80m）など"),
      hb("竿は、ニジマス・ヤマメ・イワナ釣りは1人1本。ほかは2本まで"),
      hb(SIZE),
      { text: "中学生以下は無料", source: JOSHO_FEES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "koshoku",
    name: "更埴漁業協同組合",
    shortName: "更埴漁協",
    prefecture: "長野県",
    officialUrl: navi(4838),
    jurisdiction: hb("長野市松代町から坂城町までの千曲川と、その支流。"),
    fees: [
      { label: "アユ 日券", price: "2,160円", note: onSite("1,000円"), source: navi(4838) },
      { label: "アユ 年券", price: "12,960円", source: navi(4838) },
      { label: "アユ以外 日券", price: "880円", note: onSite("1,000円"), source: navi(4838) },
      { label: "アユ以外 年券", price: "6,000円", source: navi(4838) },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は7/5解禁。12/31までのうち漁協が決める期間", source: OPEN_2026 },
      { fish: "ヤマメ・イワナ", period: TROUT, source: HANDBOOK },
      { fish: "ニジマス", period: "1年中。10/1〜翌2/15は千曲市の万葉橋〜大正橋が放流区間", source: HANDBOOK },
      { fish: "カジカ", period: KAJIKA, source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("千曲市の万葉橋〜大正橋は、10/1〜翌2/15に釣ったニジマスをその場で放流する"),
      hb("竿は1人2本まで（アユ釣りは1本）"),
      hb(SIZE),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kosui",
    name: "高水漁業協同組合",
    shortName: "高水漁協",
    prefecture: "長野県",
    officialUrl: navi(2683),
    jurisdiction: hb("中野市から下流（新潟県境まで）の千曲川と、その支流。切明発電所から下流の中津川。"),
    fees: [
      { label: "日券", price: "800円", note: onSite("700円"), source: navi(2683) },
      { label: "年券", price: "5,000円", source: navi(2683) },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・ニジマス", period: "3/16〜9/30", source: HANDBOOK },
      { fish: "カジカ", period: KAJIKA, source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 西大滝ダム（飯山市照岡）の上流180m〜下流365m、北野川の支流の滝より上流、ムジナ沢川"),
      hb("竿は1人2本まで"),
      hb(SIZE),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "susobanagawa",
    name: "裾花川水系漁業協同組合",
    shortName: "裾花川水系漁協",
    prefecture: "長野県",
    officialUrl: navi(2686),
    jurisdiction: { text: "長安橋（長野市）から上流の裾花川と、その支流。", source: LICENSE },
    fees: [
      { label: "アユ 日券", price: "1,500円", note: onSite("1,000円"), source: navi(2686) },
      { label: "アユ 年券", price: "6,000円", source: navi(2686) },
      { label: "アユ以外 日券", price: "1,000円", note: onSite("1,000円"), source: navi(2686) },
      { label: "アユ以外 年券", price: "5,000円", source: navi(2686) },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: "3月第2日曜〜9/30", source: HANDBOOK },
      { fish: "ニジマス", period: "2026年は3/8解禁。10/1〜翌3月第2日曜の前日は、長安橋〜参宮橋（戸隠）の本流だけ", source: OPEN_2026 },
      { fish: "カジカ", period: "5/16〜9/30", source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: "1/1〜12/31（参宮橋より上流は3月第2日曜〜9/30）", source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 鬼無里の奥裾花ダムより上流（三枚沢の流れ込みまで）とダム放水口の下流30m、大佐出沢、クルワド沢、濁川"),
      hb("竿は1人2本まで（アユ釣りは1本）"),
      hb(SIZE),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "naraigawa",
    name: "奈良井川漁業協同組合",
    shortName: "奈良井川漁協",
    prefecture: "長野県",
    officialUrl: "https://www.naraigawa.jp/",
    jurisdiction: hb("鎖川の合流点（松本市の島立橋の上）から上流の奈良井川、鎖川、並柳橋（松本市）から上流の田川。"),
    fees: [
      { label: "全魚種（アユ含む） 日券", price: "1,000円", note: "現場で払うと2,000円", source: NARAI_MAP },
      { label: "全魚種（アユ含む） 年券", price: "7,000円", source: NARAI_MAP },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は7/11解禁（午前9時から）。9/30まで", source: OPEN_2026 },
      { fish: "ヤマメ・イワナ・ニジマス", period: "3/1〜9/30", source: HANDBOOK },
      { fish: "カジカ", period: "5/16〜9/30", source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      { text: "釣り禁止の区域: 奈良井ダムの中心線の上下300m、片平取水堰（塩尻市贄川）の上下50m、栃洞沢・白川・黒川、鎖川の樫俣沢（2027年2月末まで）、中俣沢（2028年2月末まで）", source: NARAI_MAP },
      { text: "旧栃洞沢キャンプ場より上流の奈良井川は、支流もふくめて7/1〜翌2月末が禁漁", source: NARAI_MAP },
      hb("竿は1人2本まで（アユ釣りは1本）"),
      hb(SIZE),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "saigawa",
    name: "犀川漁業協同組合",
    shortName: "犀川漁協",
    prefecture: "長野県",
    officialUrl: navi(2748),
    jurisdiction: hb("生坂村・長野市大岡から松本市までの犀川と、その支流（穂高川・女鳥羽川など）。松川村から下流の高瀬川・乳川、松本市内の梓川・奈良井川・田川の下流。"),
    fees: [
      { label: "日券", price: "1,000円", note: onSite("700円"), source: navi(2748) },
      { label: "年券", price: "6,300円", source: navi(2748) },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・ニジマス", period: TROUT, source: HANDBOOK },
      { fish: "カジカ", period: KAJIKA, source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 犀川発電所の堰堤（安曇野市豊科光）の上下110m、奈良井川の勘左衛門堰堤（松本市島立荒井）の上下110m、女鳥羽川の三才山一ノ瀬の堰堤より上流、薄川の扉ダムより上流など"),
      hb("竿は1人2本まで"),
      hb(SIZE),
      hb("小学生以下は無料、中学生は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hata",
    name: "波田漁業協同組合",
    shortName: "波田漁協",
    prefecture: "長野県",
    officialUrl: "http://www.mhata-sci.jp/gyogyou/",
    jurisdiction: hb("梓橋（松本市・安曇野市）から黒川の合流点までの梓川と、その支流（島々谷川を除く）。一部は安曇漁協と共同。"),
    fees: [
      { label: "日券", price: "1,100円", note: onSite("1,000円"), source: HANDBOOK },
      { label: "年券", price: "4,400円", source: HANDBOOK },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・ニジマス", period: "2/16〜9/30（当沢の合流点〜黒川の合流点の本流は3/1から）", source: HANDBOOK },
      { fish: "カジカ", period: KAJIKA, source: HANDBOOK },
      { fish: "ウグイ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 梓川頭首工の上下150m、梓発電所の排水路〜梓川の合流点、釜沢（釜沢橋の上流300m〜下流100m）"),
      hb("竿は1人1本"),
      hb(TROUT_SIZE),
      hb("小学生以下は無料、中学生は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "azumi",
    name: "安曇漁業協同組合",
    shortName: "安曇漁協",
    prefecture: "長野県",
    officialUrl: navi(2673),
    jurisdiction: hb("松本市の安曇と奈川を流れる梓川と、その支流。一部は波田漁協と共同。"),
    fees: [
      { label: "日券", price: "1,050円", note: onSite("1,000円"), source: navi(2673) },
      { label: "年券", price: "4,200円", source: navi(2673) },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・ニジマス・ウグイ", period: TROUT, source: HANDBOOK },
      { fish: "カジカ", period: "5/16〜9/30", source: HANDBOOK },
    ],
    rules: [
      hb("大正池ダムの下流110mから上流は、上高地をふくむ全域が1年中、釣り禁止"),
      hb("ほかの1年中、釣り禁止の区域: 霞沢発電所の堰堤の上下110m、稲核ダムの堰堤の下流100m〜奈川渡ダムの上流500m、赤松発電所の堰堤の下流100m〜上流50m、梓川頭首工の上下150m、奈川の金原砂防堰堤の下流150m"),
      hb("竿は1人1本"),
      hb(TROUT_SIZE),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hokuan-chubu",
    name: "北安中部漁業協同組合",
    shortName: "北安中部漁協",
    prefecture: "長野県",
    officialUrl: navi(2739),
    jurisdiction: hb("大町市を流れる高瀬川・乳川と、農具川。"),
    fees: [
      { label: "竿釣り 日券", price: "1,000円", note: onSite("500円"), source: navi(2739) },
      { label: "竿釣り 年券", price: "5,000円", source: navi(2739) },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は7/10解禁", source: OPEN_2026 },
      { fish: "ヤマメ・イワナ・ニジマス", period: TROUT, source: HANDBOOK },
      { fish: "カジカ", period: KAJIKA, source: HANDBOOK },
      { fish: "コイ・ウグイ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 高瀬ダム・七倉ダムの下流（放流の出口〜その上流）、中の沢発電所の放流口の上下25m、鹿島川の支流の井出の沢など"),
      hb("竿は1人1本"),
      hb("全長制限: ヤマメ・イワナ・ニジマス15cm、ウグイ10cm、コイ18cm（以下は採捕禁止）"),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "suwako",
    name: "諏訪湖漁業協同組合",
    shortName: "諏訪湖漁協",
    prefecture: "長野県",
    officialUrl: "http://www.suwakogyokyou.com/",
    jurisdiction: hb("諏訪湖と、流れ込む川（上川・宮川は諏訪市から下流）。岡谷市から上流の天竜川。"),
    fees: [
      { label: "日券", price: "1,000円", note: onSite("500円"), source: HANDBOOK },
      { label: "年券", price: "6,000円", source: HANDBOOK },
    ],
    seasons: [
      { fish: "ワカサギ", period: "漁協が公示する禁止期間を除く", source: HANDBOOK },
      { fish: "アマゴ・イワナ", period: "4/1〜9/30", source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ナマズ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("ルアー釣りは禁止"),
      hb("重りを付けた投げ釣りは禁止。リールを使えるのは、ワカサギ釣り・コイ釣り・毛ばり釣りだけ"),
      hb("上川の下流と、湖の南側の保護水面は、1/1〜5/31が禁漁。標柱で確かめる"),
      hb("竿は1人2本まで"),
      hb("全長制限: コイ30cm、アマゴ・イワナ15cm、フナ・ウグイ10cm、オイカワ8cm（以下は採捕禁止）"),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tenryugawa",
    name: "天竜川漁業協同組合",
    shortName: "天竜川漁協",
    prefecture: "長野県",
    officialUrl: "https://tenryu-gyokyo.com/",
    jurisdiction: hb("辰野町から中川村・松川町までの天竜川と、その支流（三峰川・横川川など）。小渋ダムから下流の小渋川。"),
    fees: [
      { label: "アユ 日券", price: "2,750円", note: onSite("1,000円"), source: TENRYU_SITE },
      { label: "アユ 年券", price: "11,000円", source: TENRYU_SITE },
      { label: "アユ以外 日券", price: "1,650円", note: onSite("1,000円"), source: TENRYU_SITE },
      { label: "アユ以外 年券", price: "7,700円", source: TENRYU_SITE },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は本流が6/27、支流が7/4解禁", source: OPEN_2026 },
      { fish: "ヤマメ・アマゴ・イワナ・ニジマス", period: TROUT, source: HANDBOOK },
      { fish: "ワカサギ", period: "10/1〜翌3/31のうち、漁協が決める期間", source: HANDBOOK },
      { fish: "カジカ", period: "5/16〜12/31", source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: "1/1〜12/31（毛ばり釣りは4/1〜アユの友釣り解禁が禁止）", source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 天竜川の南向発電所・大久保発電所の堰堤（駒ヶ根市）の上流55m〜下流275m、平出の取水堰（辰野町）の上流55m〜下流180m、三峰川の美和ダム・高遠ダムの上下100m、横川ダムの上流200m〜下流300mなど"),
      { text: "子どもだけが釣りをできる区域が、黒川（伊那市長谷黒河内の約700m）と鼠川（駒ヶ根市赤穂の220m）にある", source: COMMITTEE_251 },
      hb("竿は1人2本まで"),
      hb(SIZE),
      hb("小学生以下は無料、高校生は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shimoina",
    name: "下伊那漁業協同組合",
    shortName: "下伊那漁協",
    prefecture: "長野県",
    officialUrl: "https://shimoinagyokyou.com/",
    jurisdiction: hb("松川町から平岡ダム（天龍村）までの天竜川と、その支流（松川・阿知川など。遠山川と浪合の和知野川は除く）、早木戸川、虫川。"),
    fees: [
      { label: "アユ 日券", price: "2,000円", note: onSite("1,000円"), source: HANDBOOK },
      { label: "アユ以外 日券", price: "1,000円", note: onSite("1,000円"), source: HANDBOOK },
      { label: "全魚種 年券", price: "10,000円", source: HANDBOOK },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は6/6解禁", source: OPEN_2026 },
      { fish: "ヤマメ・アマゴ・イワナ・ニジマス", period: TROUT, source: HANDBOOK },
      { fish: "カジカ", period: KAJIKA, source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 泰阜ダムの上流300m〜下流670m、平岡ダムの上流330m、松川ダム（飯田市上飯田）の上流200m〜下流150m、片桐ダムの上流450m〜下流350mなど"),
      hb("竿は1人2本まで（アユ釣りは1本）"),
      hb("全長制限: ヤマメ・アマゴ・イワナ・ニジマス15cm、ウグイ・フナ10cm、コイ18cm、オイカワ8cm（以下は採捕禁止）"),
      hb("中学生以下は無料、高校生は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "toyama-nagano",
    name: "遠山漁業協同組合",
    shortName: "遠山漁協",
    prefecture: "長野県",
    officialUrl: HANDBOOK,
    jurisdiction: hb("飯田市の上村・南信濃を流れる遠山川と、その支流。"),
    fees: [
      { label: "日券", price: "2,000円", note: onSite("700円"), source: HANDBOOK },
      { label: "年券", price: "7,000円", source: HANDBOOK },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は6/20解禁", source: OPEN_2026 },
      { fish: "アマゴ・イワナ", period: "3/1〜9/30", source: HANDBOOK },
      { fish: "カジカ", period: KAJIKA, source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 伊藤沢川の砂防ダムより上流、加加良沢の全域"),
      hb("竿は1人1本"),
      hb("全長制限: アマゴ・イワナ15cm（以下は採捕禁止）"),
      hb("小学生以下は無料、中学生は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kisogawa",
    name: "木曽川漁業協同組合",
    shortName: "木曽川漁協",
    prefecture: "長野県",
    officialUrl: navi(12202),
    jurisdiction: hb("長野県内の木曽川と、その支流（王滝川・味噌川など）。岐阜県境の本流も区域。"),
    fees: [
      { label: "全魚種 日券", price: "2,000円", note: "現場で払うと3,000円", source: navi(12202) },
      { label: "全魚種 年券", price: "9,000円", source: navi(12202) },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は7/18解禁（日義の木曽川、上松の小川）。9/30まで", source: navi(12202) },
      { fish: "ヤマメ・アマゴ・イワナ・ニジマス", period: "3/1〜9/30", source: HANDBOOK },
      { fish: "カジカ", period: KAJIKA, source: HANDBOOK },
      { fish: "コイ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 木曽川の大桑・桃山（上松町）・寝覚（木曽町福島）・新開（木曽町日義）の各発電所の堰堤の上下110m、王滝川の常盤・牧尾・滝越・三浦ダムの近くなど"),
      hb("中学生以下だけが釣りをできる子ども専用の区域がある（木祖村の川の駅、八沢川など）"),
      hb("竿は1人1本（コイ釣りは3本まで、5尾まで）"),
      hb("全長制限: ヤマメ・アマゴ・イワナ・ニジマス15cm、ウグイ10cm、コイ20cm（以下は採捕禁止）"),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "himekawa-joryu",
    name: "姫川上流漁業協同組合",
    shortName: "姫川上流漁協",
    prefecture: "長野県",
    officialUrl: "https://www.himekawa-jouryugyokyo.com/",
    jurisdiction: hb("長野県内（白馬村・小谷村）の姫川と、その支流。新潟県境の本流は糸魚川内水面漁協と共同。"),
    fees: [
      { label: "日券", price: "1,100円", note: onSite("1,000円"), source: HIMEKAWA_INFO },
      { label: "年券", price: "5,000円", source: HIMEKAWA_INFO },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・ニジマス", period: "3/1〜9/30", source: HANDBOOK },
      { fish: "ウグイ", period: ALL_YEAR, source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 大網発電所の堰堤（小谷村北小谷）の上流365m〜下流455m、姫川第2発電所の第2ダム（白馬村北城）の上下90m、大海川の明才堰頭首工より上流、内山橋（白馬村神城）より上流"),
      hb("竿は1人1本"),
      hb(TROUT_SIZE),
      hb("小学生以下は無料、中学生は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "matsubarako",
    name: "松原湖漁業協同組合",
    shortName: "松原湖漁協",
    prefecture: "長野県",
    officialUrl: navi(2751),
    jurisdiction: hb("小海町の松原湖（猪名湖）と長湖。"),
    fees: [
      { label: "松原湖（猪名湖） 日券", price: "1,000円", note: "桟橋を使うなら別に1,000円", source: navi(2751) },
      { label: "長湖 日券", price: "500円", note: "桟橋を使うなら別に500円", source: navi(2751) },
      { label: "コイ・フナ 年券", price: "6,000円", source: navi(2751) },
      { label: "ワカサギ シーズン券", price: "3,500円", source: navi(2751) },
    ],
    seasons: [
      { fish: "コイ・フナ", period: "4月〜11月", source: navi(2751) },
      { fish: "ワカサギ", period: "12月末〜3月第1日曜（氷と天気による）", source: navi(2751) },
    ],
    rules: [
      hb("動力付きボートでの釣りは禁止。竿は1人2本まで"),
      hb("全長制限: コイ18cm、フナ10cm（以下は採捕禁止）"),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nojiriko",
    name: "野尻湖漁業協同組合",
    shortName: "野尻湖漁協",
    prefecture: "長野県",
    officialUrl: "http://nojiriko-gyokyo.com/",
    jurisdiction: hb("信濃町の野尻湖と古海川など。"),
    fees: [
      { label: "日券", price: "700円", note: onSite("500円"), source: NOJIRI_INFO },
      { label: "年券", price: "6,000円", source: NOJIRI_INFO },
    ],
    seasons: [
      { fish: "ルアー釣り（バスなど）", period: "2026年は4/25〜10/31", source: NOJIRI_INFO },
      { fish: "ワカサギ", period: "11/1〜3/31", source: NOJIRI_INFO },
      { fish: "ヒメマス", period: "7月と8月は禁漁", source: NOJIRI_INFO },
    ],
    rules: [
      { text: "岸釣りは日の出から日没まで、船釣りは午前7時〜午後4時。夜釣りは禁止", source: NOJIRI_INFO },
      { text: "竿は1人2本まで。ブラックバスとブルーギルは、生きたまま持ち出してはいけない", source: NOJIRI_INFO },
      hb("舟瀬の標柱を結んだ線の北西側は1年中、釣り禁止。ほかに6/15〜9/15が禁止の区域が5か所ある。標識で確かめる"),
      hb("全長制限: ヒメマス15cm、コイ18cm、ウグイ・フナ10cm、ウナギ30cm（以下は採捕禁止）"),
      hb("中学生以下は無料"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "aokiko",
    name: "青木湖漁業協同組合",
    shortName: "青木湖漁協",
    prefecture: "長野県",
    officialUrl: navi(6001),
    jurisdiction: hb("大町市の青木湖と中綱湖、農具川。"),
    fees: [
      { label: "日券", price: "1,000円", source: navi(6001) },
      { label: "年券", price: "4,000円", source: navi(6001) },
    ],
    seasons: [
      { fish: "ヒメマス・シナノユキマス", period: "1/1〜12/31（日の出〜日没）", source: HANDBOOK },
      { fish: "イワナ", period: "2/16〜9/30（日の出〜日没）", source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギなど", period: "1/1〜12/31（日の出〜日没）", source: HANDBOOK },
    ],
    rules: [
      hb("釣りができるのは日の出から日没まで"),
      hb("青木湖の青木発電所の放水口から半径100mは1年中、釣り禁止"),
      hb("全長制限: イワナ・ヒメマス・シナノユキマス15cm、コイ18cm、フナ・ウグイ・オイカワ10cm、ウナギ30cm（以下は採捕禁止）"),
      hb("小学生以下は無料、中学生は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kizakiko",
    name: "木崎湖漁業協同組合",
    shortName: "木崎湖漁協",
    prefecture: "長野県",
    officialUrl: HANDBOOK,
    jurisdiction: hb("大町市の木崎湖と農具川。"),
    fees: [
      { label: "日券", price: "1,000円", source: HANDBOOK },
      { label: "年券", price: "4,000円", source: HANDBOOK },
    ],
    seasons: [
      { fish: "木崎マス", period: "4/1〜9/14", source: HANDBOOK },
      { fish: "イワナ", period: TROUT, source: HANDBOOK },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギなど", period: "1/1〜12/31（日の出〜日没）", source: HANDBOOK },
    ],
    rules: [
      hb("1年中、釣り禁止の区域: 農具川のトチス橋〜木崎湖の流れ込みの上流250m、稲尾沢川の境橋の上流200m〜下流2,100m、一津沢川の一部、トチス川"),
      hb("全長制限: 木崎マス・イワナ15cm、コイ18cm、フナ・ウグイ・オイカワ10cm、ウナギ30cm（以下は採捕禁止）"),
      hb("小学生以下は無料、中学生は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const link = (coopId: string, text: string, note?: string): InlandFisherySpotLink => ({
  coopId,
  evidence: { text, source: HANDBOOK },
  ...(note ? { note } : {}),
});

const SAKU = link("saku", "佐久市の千曲川は、小諸市〜旧佐久町を管理する佐久漁協の区域");
const UEDA = link("josho", "上田市の千曲川は、上田市〜東御市を管理する上小漁協の区域", "上田農水（小牧）堰堤の近くと、下半過の六ヶ郷堰堤の下流30mは1年中、釣り禁止です。");
const TOGURA = link("koshoku", "千曲市の千曲川は、長野市松代町〜坂城町を管理する更埴漁協の区域");
const NARAI = link("naraigawa", "塩尻市の奈良井川は、鎖川の合流点から上流を管理する奈良井川漁協の区域");
const SAIGAWA = link(
  "saigawa",
  "安曇野市の犀川は、生坂村・長野市大岡〜松本市を管理する犀川漁協の区域",
  "犀川発電所の堰堤（豊科光）の上下110mは1年中、釣り禁止です。",
);
const HATA = link("hata", "松本市波田・新村のあたりの梓川は、梓橋から上流を管理する波田漁協の区域", "梓橋から下流は犀川漁協の区域で、遊漁券も違います。梓川頭首工の上下150mは1年中、釣り禁止です。");
const AZUMI = link(
  "azumi",
  "松本市安曇の梓川は安曇漁協の区域",
  "大正池ダムの下流110mから上流（上高地）は1年中、釣り禁止です。霞沢発電所の堰堤の上下110mと、稲核ダムの下流100m〜奈川渡ダムの上流500mも禁止です。波田漁協と共同の区間もあるため、どちらの遊漁券が要るかは漁協で確かめてください。",
);
const INA = link("tenryugawa", "伊那市の天竜川は、辰野町〜中川村・松川町を管理する天竜川漁協の区域");
const KOMAGANE = link("tenryugawa", "駒ヶ根市の天竜川は、辰野町〜中川村・松川町を管理する天竜川漁協の区域", "南向発電所と大久保発電所の堰堤の、上流55m〜下流275mは1年中、釣り禁止です。");
const MIBUGAWA = link("tenryugawa", "三峰川は天竜川の支流で、天竜川漁協の区域", "高遠ダムと美和ダムの、上下100mは1年中、釣り禁止です。");
const TENRYUKYO = link("shimoina", "飯田市の天竜川は、松川町〜平岡ダムを管理する下伊那漁協の区域");
const KISO = link("kisogawa", "木曽町の木曽川は木曽川漁協の区域", "寝覚発電所（福島中組）と新開発電所（日義）の堰堤の、上下110mは1年中、釣り禁止です。");
const KIZAKI = link("kizakiko", "木崎湖は木崎湖漁協の区域", "農具川の流れ込みの上流250m〜トチス橋と、稲尾沢川の一部は1年中、釣り禁止です。");
const NAKATSUNA = link("aokiko", "中綱湖は青木湖漁協の区域");
const TAKASE = link("hokuan-chubu", "大町市の高瀬川は北安中部漁協の区域");

export const NAGANO_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "chikumagawa-saku": SAKU,
  "chikumagawa-saku-nagano": SAKU,
  "chikumagawa-saku-iwamura-a10": SAKU,
  "chikumagawa-komoro-mimaki-a12": link(
    "saku",
    "小諸市の千曲川は、小諸市〜旧佐久町を管理する佐久漁協の区域",
    "西浦ダム（小諸市山浦）の上流110m〜下流300mは1年中、釣り禁止です。",
  ),
  "chikumagawa-ueda-saku": UEDA,
  "chikumagawa-ueda": UEDA,
  "chikumagawa-ueda-hange-a9": UEDA,
  "chikumagawa-ueda-shioda-a12": UEDA,
  "ueda-chikumagawa-uedajo-a13": UEDA,
  "daimongawa-nagawa-nagano": link("josho", "長和町の大門川は、上小漁協が管理する依田川の支流"),
  "chikumagawa-togura-nagano": TOGURA,
  "chikumagawa-togura-kamiyamada-a11": TOGURA,
  "iiyama-chikumagawa-iiyama-a13": link("kosui", "飯山市の千曲川は、中野市から下流を管理する高水漁協の区域"),
  "susobana-togakushi-nagano": link("susobanagawa", "長野市の裾花川は裾花川水系漁協の区域"),
  "naraigawa-nagano": NARAI,
  "naraigawa-shiojiri": NARAI,
  "naraigawa-shiojiri-a9": NARAI,
  "naraigawa-shiojiri-a11": NARAI,
  "naraigawa-matsumoto-nagano": {
    coopId: "saigawa",
    evidence: {
      text: "松本市街の奈良井川は、鎖川の合流点より下流。奈良井川漁協は、合流点から下流を犀川漁協の管轄と案内している",
      source: "https://www.naraigawa.jp/",
    },
    note: "鎖川の合流点から上流は奈良井川漁協の区域で、遊漁券も違います。勘左衛門堰堤（島立荒井）の上下110mは1年中、釣り禁止です。",
  },
  "matsumoto-metoba-shiroyama-a13": link("saigawa", "女鳥羽川は、犀川漁協の遊漁規則に決まりがある川"),
  "utsukushigahara-sanjo-keiryuu-a12": link(
    "saigawa",
    "松本市入山辺の川は薄川の流域で、薄川は犀川漁協の遊漁規則に決まりがある川",
    "薄川の扉ダムの堰堤から上流は、支流もふくめて1年中、釣り禁止です。",
  ),
  "saigawa-azumino-akashina": SAIGAWA,
  "saigawa-azumino": SAIGAWA,
  "saigawa-akashina-nagano": SAIGAWA,
  "saigawa-azumino-e8": SAIGAWA,
  "saigawa-azumino-akashina-a9": SAIGAWA,
  "saigawa-azumino-akashina-a10": SAIGAWA,
  "nakafusagawa-hotaka-nagano": link("saigawa", "中房川は安曇野市を流れる犀川の支流で、犀川漁協の区域"),
  "azumino-hotakagawa-daiou-a13": link("saigawa", "穂高川は安曇野市で犀川に合流する支流で、犀川漁協の区域"),
  "azusagawa-azumino-toyoshina-a12": link("saigawa", "梓橋から下流の梓川は犀川漁協の区域"),
  "azusagawa-matsumoto": HATA,
  "matsumoto-azusagawa-niimura-a13": HATA,
  "azusagawa-kamikochi": AZUMI,
  "azusagawa-kamikochi-nagano": AZUMI,
  "azusagawa-kamikochi-e8": AZUMI,
  "azusagawa-sawando-a10": AZUMI,
  "takasegawa-omachi-nagano": TAKASE,
  "takasegawa-omachi-a11": TAKASE,
  "kizakiko-nagano": KIZAKI,
  "kizakiko-nangan-wand-a9": KIZAKI,
  "nishina-kizakiko-south-a12": KIZAKI,
  "aokiko-nagano": link("aokiko", "青木湖は青木湖漁協の区域", "青木発電所の放水口から半径100mは1年中、釣り禁止です。"),
  "nakatsunako-nagano": NAKATSUNA,
  "nakatunako-fishing-a11": NAKATSUNA,
  "suwako-nagano-add5": link("suwako", "諏訪湖は諏訪湖漁協の区域", "漁協の規則で、ルアー釣りと、重りを付けた投げ釣りは禁止です。"),
  "tenryugawa-upper": INA,
  "tenryugawa-ina": INA,
  "nagano-tenryugawa-ina-stream": INA,
  "tenryugawa-ina-nagano": INA,
  "tenryugawa-ina-a9": INA,
  "tenryugawa-ina-komagane": KOMAGANE,
  "tenryugawa-komagane-a11": KOMAGANE,
  "takatou-dam-nagano": MIBUGAWA,
  "takato-mibugawa-a10": MIBUGAWA,
  "ina-mibugawa-takato-dam-a13": MIBUGAWA,
  "iida-tenryukyo-nagano": TENRYUKYO,
  "tenryugawa-iida-kawaji-a12": TENRYUKYO,
  "iida-tenryugawa-tenryukyo-a13": TENRYUKYO,
  "iida-matsukawa-alps-a13": link("shimoina", "飯田市の松川は天竜川の支流で、下伊那漁協の区域", "松川ダム（飯田市上飯田）の上流200m〜下流150mは1年中、釣り禁止です。"),
  "toyamagawa-minamishinshu": link("toyama-nagano", "遠山川は遠山漁協の区域"),
  "kiso-river-upstream": KISO,
  "kisogawa-kiso-fukushima": KISO,
  "kisogawa-kisofukushima-a10": KISO,
  "kisogawa-agematsu-nagano": link("kisogawa", "上松町の木曽川は木曽川漁協の区域", "桃山発電所の堰堤（上松町荻原）の上下110mは1年中、釣り禁止です。"),
  "himekawa-river": link("himekawa-joryu", "白馬村の姫川は姫川上流漁協の区域", "姫川第2ダム（北城）の上下90mと、内山橋（神城）から上流は1年中、釣り禁止です。"),
  "himekawa-otari-a11": link("himekawa-joryu", "小谷村の姫川は姫川上流漁協の区域", "大網発電所の堰堤（北小谷）の上流365m〜下流455mは1年中、釣り禁止です。"),
  "matsubarako-nagano": link("matsubarako", "松原湖は松原湖漁協の区域"),
  "nojiriko-nagano": link("nojiriko", "野尻湖は野尻湖漁協の区域"),
};
