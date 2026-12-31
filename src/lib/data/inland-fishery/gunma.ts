import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 群馬県の内水面漁協（2026-12-31 確認）。
 * 出典: 群馬県「遊漁に関するルールについて」（2026-02-25 更新）に並ぶ各漁協の遊漁規則、
 *       群馬県告示の内水面漁場計画（漁業権ごとの川の名前と基点）、
 *       群馬県漁業協同組合連合会のサイト（漁協ごとの受け持ち区間、2026年の解禁日）、漁協の公式サイト。
 * 1つの漁業権を2つの漁協で分けている川（烏川・神流川・利根川の前橋〜伊勢崎）は、県漁連・漁協が示す境で決める。
 */

const VERIFIED = "2026-12-31";
const DOC = "https://www.pref.gunma.jp/uploaded/attachment/";
const PLAN = `${DOC}162164.pdf`;
const DAM_LIST = "https://www.pref.gunma.jp/04/b4000044.html";

const TONE_RULES = `${DOC}691065.pdf`;
const BANDO_RULES = `${DOC}691066.pdf`;
const GUNMA_RULES = `${DOC}691067.pdf`;
const TOMO_RULES = `${DOC}654048.pdf`;
const AGATSUMA_RULES = `${DOC}691068.pdf`;
const JOSHU_RULES = `${DOC}654050.pdf`;
const KARASU_RULES = `${DOC}618365.pdf`;
const NANKAN_RULES = `${DOC}618366.pdf`;
const UENO_RULES = `${DOC}691069.pdf`;
const KANNA_RULES = `${DOC}602160.pdf`;
const RYOMO_RULES = `${DOC}691285.pdf`;
const ORA_RULES = `${DOC}602162.pdf`;
const HINATA_RULES = `${DOC}602164.pdf`;
const JONUMA_RULES = `${DOC}602165.pdf`;
const AKAGI_RULES = `${DOC}602166.pdf`;
const HARUNA_RULES = `${DOC}602167.pdf`;
const KYO9_RULES = "https://www.pref.saitama.lg.jp/documents/3345/12no9_recreational_fishing_rules.pdf";

// 群馬県漁業協同組合連合会
const FED = "https://www.gunfish.jp/";
const AYU_2026 = `${FED}kaikin/22ayu.htm`;
const WAKASAGI_2026 = `${FED}kaikin/wakasagi.htm`;
const FED_MEMBERS = `${FED}kumisyo/meibo.htm`;
const JOSHU_AREA = `${FED}kumisyo/jyosyusyo.htm`;
const KARASU_AREA = `${FED}kumisyo/karasusyo.htm`;
const TOMO_AREA = `${FED}kumisyo/tomosyo.htm`;
const NANKAN_AREA = `${FED}kumisyo/nankansyo.htm`;
const UENO_AREA = `${FED}kumisyo/ueno.htm`;
const AGATSUMA_AREA = `${FED}kumisyo/agatumasyo.htm`;
const GUNMA_TOMO_BORDER = "https://gunmagyokyo.com/map/fisheriesagreement.html";

const ALL_YEAR = "1/1〜12/31";
const TROUT = "3/1〜9/20";
const TROUT_LIMIT = "ヤマメ・イワナ・サクラマスは合わせて1人1日20尾まで";

export const GUNMA_COOPS: InlandFisheryCoop[] = [
  {
    id: "tone-gunma",
    name: "利根漁業協同組合",
    shortName: "利根漁協",
    prefecture: "群馬県",
    officialUrl: "https://www.tone-fish.jp/",
    jurisdiction: {
      text: "渋川市赤城町棚下と沼田市岩本町を結ぶ線（JR上越線 第4利根川橋梁）から上流の利根川と、その支流（片品川・薄根川・赤谷川・楢俣川など）。沼田市・みなかみ町・片品村・川場村・昭和村が主な流域。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "14,000円", source: TONE_RULES },
      { label: "全魚種（アユ含む） 日券", price: "3,500円", note: "現場で監視員に払うと7,000円", source: TONE_RULES },
      { label: "アユ以外 年券", price: "9,000円", source: TONE_RULES },
      { label: "アユ以外 日券", price: "2,000円", note: "現場で監視員に払うと4,000円", source: TONE_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は薄根川・赤谷川・発知川・片品川が6/27解禁。10/31まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: TONE_RULES },
      { fish: "ワカサギ", period: "6/1〜翌3/31", source: TONE_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギなど", period: "1/1〜12/31（下の禁止期間を除く）", source: TONE_RULES },
    ],
    rules: [
      { text: "9/21〜翌2月末は、東京電力の堰堤（みなかみ町幸知）から上流の本流・支流と、それより下流の利根川の支流が禁漁（平出ダムから下流の片品川本流と湖は除く）", source: TONE_RULES },
      { text: "奥利根湖・奈良俣湖は9/21〜翌2月末が禁漁（奥利根湖のワカサギ釣りは11/20まで可）。玉原ダムの調整池と、各ダムの堤体に近い区域は通年禁止", source: TONE_RULES },
      { text: "薄根川は9/21〜翌2月末、アユの友釣り以外が禁止", source: TONE_RULES },
      { text: "まき餌釣りとオランダ釣りは禁止。川では舟を使った釣りも禁止", source: TONE_RULES },
      { text: "全長制限: ます・ヤマメ15cm、イワナ・コイ・フナ10cm、ウグイ8cm、ウナギ30cm（以下は採捕禁止）", source: TONE_RULES },
      { text: TROUT_LIMIT, source: TONE_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "bando",
    name: "阪東漁業協同組合",
    shortName: "阪東漁協",
    prefecture: "群馬県",
    officialUrl: FED_MEMBERS,
    jurisdiction: {
      text: "JR上越線 第4利根川橋梁から坂東大堰の上流端までの利根川、金井発電所の取水口の堰堤から下流の吾妻川と、その支流。渋川市が主な流域。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "11,000円", source: BANDO_RULES },
      { label: "全魚種（アユ含む） 日券", price: "3,000円", note: "現場で監視員に払うと6,000円", source: BANDO_RULES },
      { label: "アユ以外 年券", price: "8,000円", source: BANDO_RULES },
      { label: "アユ以外 日券", price: "2,000円", note: "現場で監視員に払うと4,000円", source: BANDO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は利根川・吾妻川とも6/13解禁。11/30まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: BANDO_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギなど", period: ALL_YEAR, source: BANDO_RULES },
    ],
    rules: [
      { text: "アユの友釣り専用区: 利根川の大正橋上流端〜東電サイフォン上流端など（解禁日〜9/30）", source: BANDO_RULES },
      { text: "アユのエサ釣り、オランダ釣り、舟を使った釣りは禁止", source: BANDO_RULES },
      { text: "全長制限: ます・ヤマメ・イワナ15cm、ウグイ8cm、ウナギ30cm（以下は採捕禁止）", source: BANDO_RULES },
      { text: "ヤマメ・イワナ・サクラマス・ますは合わせて1人1日20尾まで", source: BANDO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "gunma",
    name: "群馬漁業協同組合",
    shortName: "群馬漁協",
    prefecture: "群馬県",
    officialUrl: "https://gunmagyokyo.com/",
    jurisdiction: {
      text: "坂東大堰から福島橋（玉村町）までの利根川、須永橋（前橋市下増田町）から上流の広瀬川と、その支流（桃ノ木川・赤城白川など）、文珠橋から上流の荒砥川、深西橋から上流の粕川。",
      source: GUNMA_TOMO_BORDER,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "11,000円", note: "5月以降に買うと500円加算", source: GUNMA_RULES },
      { label: "全魚種（アユ含む） 日券", price: "2,000円", note: "現場で監視員に払うと4,000円", source: GUNMA_RULES },
      { label: "アユ以外 年券", price: "8,000円", note: "5月以降に買うと500円加算", source: GUNMA_RULES },
      { label: "アユ以外 日券", price: "1,500円", note: "現場で監視員に払うと3,000円", source: GUNMA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は利根川の坂東大堰〜福島橋が6/1解禁。12/31まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: GUNMA_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギ・ドジョウ・ナマズ", period: ALL_YEAR, source: GUNMA_RULES },
    ],
    rules: [
      { text: "通年の禁止区域: 坂東大堰（魚道を含む）、県営発電所（前橋市大手町）の放水路", source: GUNMA_RULES },
      { text: "荒砥川の大穴川合流点から上流と、粕川の協和橋から上流は、9/21〜翌2月末が禁漁", source: GUNMA_RULES },
      { text: "アユの友釣専用区: 利根川の新坂東橋〜中央大橋", source: GUNMA_RULES },
      { text: "冬（10/1〜翌2月末）は、坂東大堰〜群馬大橋の一部がニジマスの特設釣り場になる（別料金）", source: GUNMA_RULES },
      { text: "全長制限: ます・ヤマメ・イワナ・コイ15cm、ウグイ8cm、オイカワ5cm、ウナギ30cm（以下は採捕禁止）", source: GUNMA_RULES },
      { text: TROUT_LIMIT, source: GUNMA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tomo",
    name: "東毛漁業協同組合",
    shortName: "東毛漁協",
    prefecture: "群馬県",
    officialUrl: "https://www.tohmohgyokyo.com/",
    jurisdiction: {
      text: "福島橋（玉村町）から五料橋までの利根川、須永橋（前橋市下増田町）から下流の広瀬川と韮川・粕川などの下流域、早川・石田川など。伊勢崎市・太田市が主な流域。",
      source: TOMO_AREA,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "6,000円", source: TOMO_RULES },
      { label: "全魚種（アユ含む） 日券", price: "1,500円", note: "現場で監視員に払うと3,000円", source: TOMO_RULES },
      { label: "アユ以外 日券", price: "1,000円", note: "現場で監視員に払うと2,000円", source: TOMO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は利根川・広瀬川・早川が6/1、粕川が7/5解禁。12/31まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: TOMO_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギ・ドジョウ・ナマズ", period: ALL_YEAR, source: TOMO_RULES },
    ],
    rules: [
      { text: "アユ釣りにリール竿は使えない。ぐい釣りは全域で禁止", source: TOMO_RULES },
      { text: "全長制限: ます・ヤマメ・イワナ15cm、コイ10cm、フナ5cm、ウグイ8cm（以下は採捕禁止）", source: TOMO_RULES },
      { text: TROUT_LIMIT, source: TOMO_RULES },
      { text: "竿は2本以内。中学生以下は遊漁券なしで釣りができる", source: TOMO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "agatsuma",
    name: "吾妻漁業協同組合",
    shortName: "吾妻漁協",
    prefecture: "群馬県",
    officialUrl: AGATSUMA_AREA,
    jurisdiction: {
      text: "金井発電所の取水口の堰堤（渋川市村上・東吾妻町箱島）から上流の吾妻川と、その支流（四万川・名久田川・温川・白砂川など）。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種 年券", price: "10,000円", source: AGATSUMA_RULES },
      { label: "全魚種 日券", price: "2,000円", note: "現場で監視員に払うと4,000円", source: AGATSUMA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は名久田川が6/6、吾妻川の大前河原が7/11解禁。10/31まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: AGATSUMA_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギなど", period: "3/1〜9/20。四万湖と、岩島橋から下流の吾妻川は1年中", source: AGATSUMA_RULES },
    ],
    rules: [
      { text: "吾妻川の舟渡大橋〜箱島堰堤は、1年中すべての魚を釣った場所で放流。返しのない針を使う", source: AGATSUMA_RULES },
      { text: "吾妻川のふれあい大橋〜長野原堰（八ッ場ダムのあたり）と、お宮川は通年禁止（八ッ場大橋〜丸岩大橋の特設釣り場の日を除く）", source: AGATSUMA_RULES },
      { text: "四万川の四万発電所放水口〜四万湯原橋（約200m）などは、3/1〜5/31が禁止", source: AGATSUMA_RULES },
      { text: "全長制限: ます・ヤマメ・イワナ・コイ15cm、ウグイ・オイカワ8cm、ウナギ30cm（以下は採捕禁止）", source: AGATSUMA_RULES },
      { text: TROUT_LIMIT, source: AGATSUMA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "joshu",
    name: "上州漁業協同組合",
    shortName: "上州漁協",
    prefecture: "群馬県",
    officialUrl: "http://www.josyu-fish.jp/",
    jurisdiction: {
      text: "上信電鉄の鉄橋（高崎市）から上流の烏川と碓氷川、蛙ヶ渕（高崎市吉井町）から上流の鏑川と、その支流。碓氷湖・霧積湖・大塩湖・荒船湖など。",
      source: JOSHU_AREA,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "14,000円", note: "5月以降に買うと1,000円加算", source: JOSHU_RULES },
      { label: "全魚種（アユ含む） 日券", price: "3,000円", note: "アユの解禁日〜6/30は3,500円", source: JOSHU_RULES },
      { label: "アユ以外 年券", price: "10,700円", source: JOSHU_RULES },
      { label: "アユ以外 日券", price: "2,500円", source: JOSHU_RULES },
      { label: "アユ・ヤマメ・イワナ・サクラマス以外 年券", price: "7,000円", source: JOSHU_RULES },
      { label: "アユ・ヤマメ・イワナ・サクラマス以外 日券", price: "1,500円", note: "どの日券も、現場で監視員に払うと2倍", source: JOSHU_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は烏川・碓氷川・鏑川・西牧川・南牧川・雄川が6/1解禁。12/31まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: JOSHU_RULES },
      { fish: "ワカサギ", period: "9/21〜翌2月末", source: JOSHU_RULES },
      { fish: "ウナギ", period: "4/1〜9/30", source: JOSHU_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ドジョウ", period: "1/1〜12/31（下の禁止期間を除く）", source: JOSHU_RULES },
    ],
    rules: [
      { text: "9/21〜翌2月末は、烏川の里見発電所放水口から上流、碓氷川の久保井戸堰堤から上流、九十九川・西牧川・南牧川、碓氷湖・霧積湖・荒船湖などが禁漁（ワカサギ釣りと、9/30までのアユの友釣りは除く）", source: JOSHU_RULES },
      { text: "通年の禁止区域: 榛名川の稲荷橋から上流、鏑川の馬庭堰の上流50m〜下流100m、丹生川の岡部温故館から上流など", source: JOSHU_RULES },
      { text: "湖でのまき餌釣りは禁止。舟を使った釣りは大塩湖のほかは禁止", source: JOSHU_RULES },
      { text: "アユの友釣専用区: 碓氷川の久保井戸堰堤〜中橋など", source: JOSHU_RULES },
      { text: "全長制限: ます・ヤマメ・イワナ・コイ15cm、ウグイ・オイカワ8cm、ウナギ30cm（以下は採捕禁止）", source: JOSHU_RULES },
      { text: TROUT_LIMIT, source: JOSHU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "karasugawa",
    name: "烏川漁業協同組合",
    shortName: "烏川漁協",
    prefecture: "群馬県",
    officialUrl: KARASU_AREA,
    jurisdiction: {
      text: "上信電鉄の鉄橋（高崎市上佐野町）から埼玉県境までの烏川、松ノ木瀬橋（高崎市吉井町）から下流の鏑川、常慶橋から下流の井野川、鮎川。",
      source: KARASU_AREA,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "7,000円", source: KARASU_RULES },
      { label: "全魚種（アユ含む） 日券", price: "1,700円", note: "現場で監視員に払うと3,000円", source: KARASU_RULES },
      { label: "アユ・ヤマメ・イワナ・サクラマス以外 年券", price: "6,000円", source: KARASU_RULES },
      { label: "アユ・ヤマメ・イワナ・サクラマス以外 日券", price: "800円", note: "現場で監視員に払うと1,500円", source: KARASU_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は烏川・鏑川が6/1、鮎川が6/20解禁。12/31まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: KARASU_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギ・ドジョウ", period: ALL_YEAR, source: KARASU_RULES },
    ],
    rules: [
      { text: "鏑川の中村堰の上流50m〜下流100mは通年禁止。鮎川の小川橋〜駒留橋は4/1〜5/31禁止", source: KARASU_RULES },
      { text: "全長制限: ます・ヤマメ・イワナ15cm、ウグイ・オイカワ8cm、ウナギ30cm（以下は採捕禁止）", source: KARASU_RULES },
      { text: TROUT_LIMIT, source: KARASU_RULES },
      { text: "竿は2本以内。ぐい釣りは禁止", source: KARASU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nankan",
    name: "南甘漁業協同組合",
    shortName: "南甘漁協",
    prefecture: "群馬県",
    officialUrl: NANKAN_AREA,
    jurisdiction: {
      text: "神流町柏木（藤岡市との境）から上流の神流川と、その支流のうち、神流町の区間。",
      source: NANKAN_AREA,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "12,000円", source: NANKAN_RULES },
      { label: "全魚種（アユ含む） 日券", price: "3,000円", note: "現場で払うと6,000円", source: NANKAN_RULES },
      { label: "アユ以外 年券", price: "7,000円", source: NANKAN_RULES },
      { label: "アユ以外 日券", price: "1,500円", note: "現場で払うと3,000円", source: NANKAN_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は神流町内が6/6解禁。10/31まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: NANKAN_RULES },
      { fish: "にじますなどのます類・ウグイ", period: "3/1〜翌1/31", source: NANKAN_RULES },
      { fish: "ウナギ", period: "5/1〜9/30", source: NANKAN_RULES },
      { fish: "カジカ", period: "4/1〜翌1/31", source: NANKAN_RULES },
    ],
    rules: [
      { text: "夜の釣りは禁止（20時〜翌4時。3月は翌5時まで）", source: NANKAN_RULES },
      { text: "赤土橋から下流は9/15〜10/31、柏木ダム堰堤〜柏木橋は9/21〜翌2月末が禁止。飯島川と魚道は通年禁止", source: NANKAN_RULES },
      { text: "アユ釣りにリール竿・エサ・疑似オトリは使えない", source: NANKAN_RULES },
      { text: "全長制限: アユ10cm、ます・ヤマメ・イワナ15cm、ウグイ8cm、ウナギ30cm（以下は採捕禁止）", source: NANKAN_RULES },
      { text: "ヤマメ・イワナ・サクラマス・ニジマスは合わせて1人1日20尾まで。竿は1人1本", source: NANKAN_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "uenomura",
    name: "上野村漁業協同組合",
    shortName: "上野村漁協",
    prefecture: "群馬県",
    officialUrl: "http://ueno-fc.com/",
    jurisdiction: {
      text: "橋倉沢の合流点（上野村）から上流の神流川と、その支流。",
      source: UENO_AREA,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "14,000円", source: UENO_RULES },
      { label: "全魚種（アユ含む） 日券", price: "3,000円", note: "現場で監視員に払うと6,000円", source: UENO_RULES },
      { label: "アユ以外 日券（竿釣）", price: "2,500円", note: "現場で監視員に払うと5,000円", source: UENO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は6/13 午前5時解禁。9/30まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: UENO_RULES },
      { fish: "にじます", period: ALL_YEAR, source: UENO_RULES },
      { fish: "ウグイ", period: "3/1〜翌1/31（竿釣りは9/20まで）", source: UENO_RULES },
      { fish: "ウナギ・カジカ", period: "7/1〜9/20", source: UENO_RULES },
    ],
    rules: [
      { text: "釣った魚を放流する区間あり（アユを除く。1年中、返しのない1本針）: 神流川の川和橋〜乙母橋、向屋地先〜蛇木堰堤、野栗沢の要橋から下流など", source: UENO_RULES },
      { text: "本谷・中ノ沢の毛ばり釣り専用区、川の駅の特設釣り場、冬の釣り場は別料金。平日の火曜日は休み", source: UENO_RULES },
      { text: "夜の釣りは禁止（19時〜翌5時。3月は18時〜翌6時）", source: UENO_RULES },
      { text: "上野ダムの下部調整池の全域、住居附沢川の一部、滝の沢、鏡の沢などは通年禁止", source: UENO_RULES },
      { text: "まき餌は禁止。竿は1人1本", source: UENO_RULES },
      { text: "全長制限: ます・ヤマメ・イワナ15cm、ウグイ8cm、ウナギ30cm（以下は採捕禁止）", source: UENO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kannagawa-gunma",
    name: "神流川漁業協同組合",
    shortName: "神流川漁協",
    prefecture: "群馬県",
    alsoPrefectures: ["埼玉県"],
    officialUrl: FED_MEMBERS,
    jurisdiction: {
      text: "神流町・藤岡市の境から渡戸橋（藤岡市鬼石・埼玉県神川町）までの神流川と、その支流（三波川など）。下久保ダムの神流湖もこの区間にある。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "5,500円", source: KANNA_RULES },
      { label: "全魚種（アユ含む） 日券", price: "1,000円", note: "現場で監視員に払うと1,500円", source: KANNA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は神流川第2ダムの下流〜渡戸橋が7/1解禁。10/31まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: KANNA_RULES },
      { fish: "ワカサギ（神流湖）", period: "2026年は10/1解禁。翌3/20まで", source: WAKASAGI_2026 },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ", period: ALL_YEAR, source: KANNA_RULES },
    ],
    rules: [
      { text: "通年の禁止区域: 下久保ダムの上流400m〜下流600m、神水ダムの上流（左岸250m・右岸660m）〜下流100m、神泉橋の近くなど", source: KANNA_RULES },
      { text: "全長制限: ます・ヤマメ・イワナ15cm、ウグイ8cm、コイ18cm、フナ7cm（以下は採捕禁止）", source: KANNA_RULES },
      { text: TROUT_LIMIT, source: KANNA_RULES },
      { text: "竿は3本以内", source: KANNA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ryomo",
    name: "両毛漁業協同組合",
    shortName: "両毛漁協",
    prefecture: "群馬県",
    officialUrl: "http://www.ryomo-fishing.com/",
    jurisdiction: {
      text: "桐生川の合流点から栃木県境（みどり市東町沢入）までの渡良瀬川と、その支流。大前葉鹿用水樋管（足利市小俣町）から上流の桐生川と、その支流。草木湖・梅田湖を含む。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "12,000円", note: "5月以降に買うと500円加算", source: RYOMO_RULES },
      { label: "全魚種（アユ含む） 日券", price: "2,000円", note: "現場で監視員に払うと4,000円", source: RYOMO_RULES },
      { label: "アユ以外 年券", price: "9,000円", note: "5月以降に買うと500円加算", source: RYOMO_RULES },
      { label: "アユ以外 日券", price: "1,500円", note: "現場で監視員に払うと3,000円", source: RYOMO_RULES },
      { label: "梅田湖 日券", price: "1,500円", note: "現場で監視員に払うと3,000円", source: RYOMO_RULES },
      { label: "梅田湖 年券", price: "9,500円", source: RYOMO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は渡良瀬川が7/5、桐生川が6/21解禁（日の出から）。12/31まで", source: AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス", period: TROUT, source: RYOMO_RULES },
      { fish: "ワカサギ（草木湖）", period: "10/1〜翌3/19", source: RYOMO_RULES },
      { fish: "ワカサギ（梅田湖）", period: "2026年は10/1解禁", source: WAKASAGI_2026 },
      { fish: "カジカ", period: "5/1〜12/31", source: RYOMO_RULES },
      { fish: "にじます、コイ・フナ・ウグイ・オイカワ・ウナギなど", period: "1/1〜12/31（下の禁止期間を除く）", source: RYOMO_RULES },
    ],
    rules: [
      { text: "9/21〜翌2月末は、赤岩橋から上流の渡良瀬川の本支流（草木湖のワカサギ・フナ釣りは除く）と、観音橋から上流の桐生川の本支流（梅田湖などは除く）が禁漁", source: RYOMO_RULES },
      { text: "通年の禁止区域: 太田頭首工の上流100m〜下流200m、高津戸ダムの上流1km〜ハネタキ橋、水沼堰堤の上下流200m、草木ダムの網場〜柱戸川の合流点、桐生川ダムの網場〜下流400m、早川貯水池など", source: RYOMO_RULES },
      { text: "3/1〜9/20に釣った魚を放流する区間あり（返しのない1本針）: 渡良瀬川のハネタキ橋〜山田川合流点の下流200m、高津戸ダムの上流1km〜東瀬橋、草木湖など", source: RYOMO_RULES },
      { text: "草木湖・梅田湖のまき餌、梅田湖のねり餌は禁止", source: RYOMO_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス・コイ15cm、ウグイ8cm、オイカワ・カジカ5cm、ウナギ30cm（以下は採捕禁止）", source: RYOMO_RULES },
      { text: "ヤマメ・イワナ・サクラマス・ますは合わせて1人1日20尾まで。竿は2本以内", source: RYOMO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ora",
    name: "邑楽漁業協同組合",
    shortName: "邑楽漁協",
    prefecture: "群馬県",
    officialUrl: ORA_RULES,
    jurisdiction: {
      text: "谷田川橋（栃木市藤岡町）から上流の谷田川と、その支流。板倉川、城沼の下流の鶴生田川など。",
      source: PLAN,
    },
    fees: [
      { label: "手釣・竿釣 年券", price: "6,000円", note: "4/1〜翌3/31", source: ORA_RULES },
      { label: "手釣・竿釣 日券", price: "500円", source: ORA_RULES },
    ],
    seasons: [
      { fish: "コイ・フナ・ウナギ・ナマズ", period: ALL_YEAR, source: ORA_RULES },
    ],
    rules: [
      { text: "谷田川の蛭田沼は4/20〜5/10が禁止", source: ORA_RULES },
      { text: "蛭田橋〜藤の木橋の谷田川のうち漁協が定める区間は、釣った魚をその場で放流。リール釣りは禁止、竿は1本", source: ORA_RULES },
      { text: "全長制限: コイ20cm、フナ5cm、ウナギ30cm（以下は採捕禁止）", source: ORA_RULES },
      { text: "竿は3本以内。小学生以下は遊漁券なしで釣りができる", source: ORA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hinata",
    name: "日向漁業協同組合",
    shortName: "日向漁協",
    prefecture: "群馬県",
    officialUrl: FED_MEMBERS,
    jurisdiction: {
      text: "多々良沼と、大根橋（邑楽町中野）から下流の多々良川、新田橋（邑楽町新中野）から下流の孫兵衛川。",
      source: PLAN,
    },
    fees: [
      { label: "手釣・竿釣 年券", price: "8,000円", note: "4/1〜翌3/31", source: HINATA_RULES },
      { label: "手釣・竿釣 日券", price: "500円", note: "中学生は200円", source: HINATA_RULES },
    ],
    seasons: [
      { fish: "コイ・フナ・ウナギ", period: "1/1〜12/31の、日の出から日没まで", source: HINATA_RULES },
    ],
    rules: [
      { text: "日没から日の出までは釣り禁止", source: HINATA_RULES },
      { text: "コイとフナは、1年中、釣った場所で放流", source: HINATA_RULES },
      { text: "全長制限: コイ20cm、フナ10cm、ウナギ30cm（以下は採捕禁止）", source: HINATA_RULES },
      { text: "竿は2本以内。小学生以下は遊漁券なしで釣りができる", source: HINATA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "jonuma",
    name: "城沼漁業協同組合",
    shortName: "城沼漁協",
    prefecture: "群馬県",
    officialUrl: FED_MEMBERS,
    jurisdiction: {
      text: "城沼と古城沼、5号橋（館林市本町・松原）から首洗堰までの鶴生田川。",
      source: PLAN,
    },
    fees: [
      { label: "手釣・竿釣 年券", price: "8,000円", source: JONUMA_RULES },
      { label: "手釣・竿釣 日券", price: "500円", note: "中学生は200円", source: JONUMA_RULES },
    ],
    seasons: [
      { fish: "コイ・フナ・ウナギ・モツゴ", period: "1/1〜12/31の、日の出から日没まで", source: JONUMA_RULES },
    ],
    rules: [
      { text: "日没から日の出までは釣り禁止", source: JONUMA_RULES },
      { text: "竿は2本以内で、長さ7m以下", source: JONUMA_RULES },
      { text: "全長制限: コイ20cm、ウナギ30cm（以下は採捕禁止）", source: JONUMA_RULES },
      { text: "小学生以下は遊漁券なしで釣りができる", source: JONUMA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "akagi-onuma",
    name: "赤城大沼漁業協同組合",
    shortName: "赤城大沼漁協",
    prefecture: "群馬県",
    officialUrl: FED_MEMBERS,
    jurisdiction: {
      text: "赤城大沼と、県道 沼田・赤城線から下流の覚満川。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種 年券", price: "5,500円", note: "9/1〜翌8/31", source: AKAGI_RULES },
      { label: "全魚種 日券", price: "800円", note: "現場で監視員に払うと1,500円。中学生は無料", source: AKAGI_RULES },
    ],
    seasons: [
      { fish: "ワカサギ", period: "9/1〜翌3/31", source: AKAGI_RULES },
      { fish: "コイ・フナ・ウグイ", period: "6/1〜翌3/31", source: AKAGI_RULES },
    ],
    rules: [
      { text: "ルアー・フライ・テンカラ釣りは、1年中禁止。まき餌と、照明を使った釣りも禁止", source: AKAGI_RULES },
      { text: "通年の禁止区域: 啄木鳥橋から赤城神社の南の岬の先端までの内側と、啄木鳥橋から北の入り江、小鳥ヶ島の岸から10m", source: AKAGI_RULES },
      { text: "ボート釣りと氷上の穴釣りは、午後4時〜翌朝7時が禁止", source: AKAGI_RULES },
      { text: "氷上の穴釣りは1人2か所まで。穴の直径は15cm未満で、30cm以上あける", source: AKAGI_RULES },
      { text: "全長制限: コイ・フナ15cm、ウグイ8cm（以下は採捕禁止）", source: AKAGI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "harunako",
    name: "榛名湖漁業協同組合",
    shortName: "榛名湖漁協",
    prefecture: "群馬県",
    officialUrl: FED_MEMBERS,
    jurisdiction: {
      text: "榛名湖の全域。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種 年券", price: "5,250円", note: "5/1〜翌4/30。現場で払うと300円加算", source: HARUNA_RULES },
      { label: "全魚種 日券", price: "700円", note: "現場で払うと1,000円", source: HARUNA_RULES },
    ],
    seasons: [
      { fish: "ワカサギ", period: "2026年は9/1解禁。終わりの日は漁協が決める", source: WAKASAGI_2026 },
      { fish: "ます類・コイ・フナ", period: ALL_YEAR, source: HARUNA_RULES },
    ],
    rules: [
      { text: "夜の釣りは禁止。岸からは12〜3月が17時〜翌6時30分、4〜8月が18時〜翌5時、9〜11月が18時〜翌6時。船は16時〜翌7時", source: HARUNA_RULES },
      { text: "通年の禁止区域: キャンプ場の西の簡易水道施設から半径100m、富士川の合流点からホタル保護地区の西端までの岸から50m（氷上の穴釣りの時期を除く）", source: HARUNA_RULES },
      { text: "全長制限: ます・コイ・フナ15cm（以下は採捕禁止）", source: HARUNA_RULES },
      { text: "竿は3本以内。中学生以下は遊漁券なしで釣りができる", source: HARUNA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

export const GUNMA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "tone-river-minakami": {
    coopId: "tone-gunma",
    evidence: { text: "みなかみ町の利根川。利根漁協がJR上越線 第4利根川橋梁から上流を管轄（群馬県共第1号）", source: PLAN },
  },
  "okutonegawa-keiryu": {
    coopId: "tone-gunma",
    evidence: { text: "みなかみ町の利根川。利根漁協がJR上越線 第4利根川橋梁から上流を管轄（群馬県共第1号）", source: PLAN },
  },
  "tonegawa-joryu-numata": {
    coopId: "tone-gunma",
    evidence: { text: "みなかみ町の利根川。利根漁協がJR上越線 第4利根川橋梁から上流を管轄（群馬県共第1号）", source: PLAN },
  },
  "tonegawa-tsukiyono": {
    coopId: "tone-gunma",
    evidence: { text: "みなかみ町の利根川。利根漁協がJR上越線 第4利根川橋梁から上流を管轄（群馬県共第1号）", source: PLAN },
  },
  "tone-minakami-keiryu6": {
    coopId: "tone-gunma",
    evidence: { text: "みなかみ町の利根川。利根漁協がJR上越線 第4利根川橋梁から上流を管轄（群馬県共第1号）", source: PLAN },
  },
  "tonegawa-numata": {
    coopId: "tone-gunma",
    evidence: { text: "沼田市の利根川。利根漁協がJR上越線 第4利根川橋梁から上流を管轄（群馬県共第1号）", source: PLAN },
  },
  "tonegawa-numata6": {
    coopId: "tone-gunma",
    evidence: { text: "沼田市の利根川。利根漁協がJR上越線 第4利根川橋梁から上流を管轄（群馬県共第1号）", source: PLAN },
  },
  "usunegawa-numata": {
    coopId: "tone-gunma",
    evidence: { text: "薄根川は利根漁協の区域（群馬県共第1号）", source: PLAN },
    note: "9/21〜翌2月末は、アユの友釣り以外は禁止です。",
  },
  "usunegawa-keiryu6": {
    coopId: "tone-gunma",
    evidence: { text: "薄根川は利根漁協の区域（群馬県共第1号）", source: PLAN },
    note: "9/21〜翌2月末は、アユの友釣り以外は禁止です。",
  },
  "usunegawa-numata-a11": {
    coopId: "tone-gunma",
    evidence: { text: "薄根川は利根漁協の区域（群馬県共第1号）", source: PLAN },
    note: "9/21〜翌2月末は、アユの友釣り以外は禁止です。",
  },
  "numata-usunegawa-kanetsu-a13": {
    coopId: "tone-gunma",
    evidence: { text: "薄根川は利根漁協の区域（群馬県共第1号）", source: PLAN },
    note: "9/21〜翌2月末は、アユの友釣り以外は禁止です。",
  },
  "katashina-river": {
    coopId: "tone-gunma",
    evidence: { text: "片品川は利根漁協の区域（群馬県共第1号）", source: PLAN },
    note: "片品村の片品川は、9/21〜翌2月末が禁漁です。",
  },
  "katashina-gawa-keiryu6": {
    coopId: "tone-gunma",
    evidence: { text: "片品川は利根漁協の区域（群馬県共第1号）", source: PLAN },
    note: "片品村の片品川は、9/21〜翌2月末が禁漁です。",
  },
  "katashina-river-a10": {
    coopId: "tone-gunma",
    evidence: { text: "片品川は利根漁協の区域（群馬県共第1号）", source: PLAN },
    note: "片品村の片品川は、9/21〜翌2月末が禁漁です。",
  },
  "minakami-akayagawa-a13": {
    coopId: "tone-gunma",
    evidence: { text: "赤谷川は利根漁協の区域（群馬県共第1号）", source: PLAN },
    note: "9/21〜翌2月末は禁漁です。",
  },
  "gunma-naramatako": {
    coopId: "tone-gunma",
    evidence: { text: "ならまた湖は楢俣川の奈良俣ダムの湖。楢俣川は利根漁協の区域で、規則に奈良俣湖の決まりがある（群馬県共第1号）", source: TONE_RULES },
    note: "9/21〜翌2月末は禁漁です。ダムの堤体から導水トンネル出口の下流30mまでと、航行禁止区域は、1年中、釣り禁止です。",
  },
  "minakami-fujiwarako-a13": {
    coopId: "tone-gunma",
    evidence: { text: "藤原湖は利根川の藤原ダムの湖で、利根漁協の規則に藤原ダムの決まりがある（群馬県共第1号）", source: TONE_RULES },
    note: "藤原ダムの堤体から航路標柱までの航行禁止区域は、1年中、釣り禁止です。",
  },
  "tonegawa-shibukawa": {
    coopId: "bando",
    evidence: { text: "渋川市の利根川は、JR上越線 第4利根川橋梁〜坂東大堰を管轄する阪東漁協の区域（群馬県共第2号）", source: PLAN },
  },
  "tonegawa-shibukawa6": {
    coopId: "bando",
    evidence: { text: "渋川市の利根川は、JR上越線 第4利根川橋梁〜坂東大堰を管轄する阪東漁協の区域（群馬県共第2号）", source: PLAN },
  },
  "tonegawa-shibukawa-kanai-a12": {
    coopId: "bando",
    evidence: { text: "渋川市の利根川は、JR上越線 第4利根川橋梁〜坂東大堰を管轄する阪東漁協の区域（群馬県共第2号）", source: PLAN },
  },
  "tonegawa-shibukawa-a9": {
    coopId: "bando",
    evidence: { text: "渋川市の利根川は、JR上越線 第4利根川橋梁〜坂東大堰を管轄する阪東漁協の区域（群馬県共第2号）", source: PLAN },
  },
  "tonegawa-maebashi6": {
    coopId: "gunma",
    evidence: { text: "前橋市の利根川は、坂東大堰〜福島橋を管轄する群馬漁協の区域（群馬県共第3号）", source: AYU_2026 },
  },
  "tonegawa-maebashi-owatari-a13": {
    coopId: "gunma",
    evidence: { text: "前橋市の利根川は、坂東大堰〜福島橋を管轄する群馬漁協の区域（群馬県共第3号）", source: AYU_2026 },
  },
  "hirosegawa-maebashi-a12": {
    coopId: "gunma",
    evidence: { text: "前橋市街の広瀬川は、須永橋（前橋市下増田町）から上流を管轄する群馬漁協の区域（群馬県共第3号）", source: GUNMA_TOMO_BORDER },
  },
  "momonokigawa6": {
    coopId: "gunma",
    evidence: { text: "桃ノ木川は広瀬川の支流で、群馬漁協が管轄（群馬県共第3号）", source: GUNMA_TOMO_BORDER },
  },
  "akagi-shirakawa6": {
    coopId: "gunma",
    evidence: { text: "赤城白川は桃ノ木川・広瀬川の水系で、群馬県共第3号の区域。前橋市内の須永橋より上流は群馬漁協が管轄", source: PLAN },
  },
  "isesaki-hirosegawa-kezouji-a13": {
    coopId: "tomo",
    evidence: { text: "伊勢崎市の広瀬川は、須永橋（前橋市下増田町）から下流を管轄する東毛漁協の区域（群馬県共第3号）", source: GUNMA_TOMO_BORDER },
  },
  "gunma-agatsumagawa-stream": {
    coopId: "agatsuma",
    evidence: { text: "東吾妻町原町の吾妻川。吾妻漁協が金井発電所の取水口の堰堤から上流を管轄（群馬県共第4号）", source: PLAN },
  },
  "agatsumagawa-higashiagatsuma-haramachi-a12": {
    coopId: "agatsuma",
    evidence: { text: "東吾妻町原町の吾妻川。吾妻漁協が金井発電所の取水口の堰堤から上流を管轄（群馬県共第4号）", source: PLAN },
  },
  "agatsumagawa-e8": {
    coopId: "agatsuma",
    evidence: { text: "中之条町の吾妻川。吾妻漁協が金井発電所の取水口の堰堤から上流を管轄（群馬県共第4号）", source: PLAN },
  },
  "agatsumagawa-nakanojo-a11": {
    coopId: "agatsuma",
    evidence: { text: "中之条町の吾妻川。吾妻漁協が金井発電所の取水口の堰堤から上流を管轄（群馬県共第4号）", source: PLAN },
  },
  "agatsumagawa-keiryu6": {
    coopId: "agatsuma",
    evidence: { text: "掲載の住所は中之条町四万。吾妻川も四万川も、吾妻漁協が金井発電所の取水口の堰堤から上流を管轄（群馬県共第4号）", source: PLAN },
    note: "金井発電所の取水口の堰堤より下流（渋川市側）は阪東漁協の管轄です。",
  },
  "shimagawa-shima-onsen-a11": {
    coopId: "agatsuma",
    evidence: { text: "四万川は吾妻漁協の区域（群馬県共第4号）", source: PLAN },
    note: "四万発電所の放水口から四万湯原橋までの約200mは、3/1〜5/31が釣り禁止です。",
  },
  "karasugawa-takasaki": {
    coopId: "joshu",
    evidence: { text: "高崎市街の烏川は、上信電鉄の鉄橋から上流を管轄する上州漁協の区域（群馬県共第5号）", source: JOSHU_AREA },
    note: "上信電鉄の鉄橋より下流の烏川は烏川漁協の管轄です。",
  },
  "karasugawa-takasaki6": {
    coopId: "joshu",
    evidence: { text: "高崎市街の烏川は、上信電鉄の鉄橋から上流を管轄する上州漁協の区域（群馬県共第5号）", source: JOSHU_AREA },
    note: "上信電鉄の鉄橋より下流の烏川は烏川漁協の管轄です。",
  },
  "karasugawa-e8": {
    coopId: "joshu",
    evidence: { text: "高崎市街の烏川は、上信電鉄の鉄橋から上流を管轄する上州漁協の区域（群馬県共第5号）", source: JOSHU_AREA },
    note: "上信電鉄の鉄橋より下流の烏川は烏川漁協の管轄です。",
  },
  "karasugawa-takasaki-a9": {
    coopId: "joshu",
    evidence: { text: "高崎市街の烏川は、上信電鉄の鉄橋から上流を管轄する上州漁協の区域（群馬県共第5号）", source: JOSHU_AREA },
    note: "上信電鉄の鉄橋より下流の烏川は烏川漁協の管轄です。",
  },
  "karasugawa-takasaki-kuragano-a11": {
    coopId: "karasugawa",
    evidence: { text: "倉賀野町の烏川は、上信電鉄の鉄橋（上佐野町）から埼玉県境までを管轄する烏川漁協の区域（群馬県共第5号）", source: KARASU_AREA },
  },
  "usui-gawa": {
    coopId: "joshu",
    evidence: { text: "碓氷川は上州漁協の区域（群馬県共第5号）", source: PLAN },
    note: "久保井戸堰堤から上流の碓氷川は、9/21〜翌2月末が禁漁です（9/30までのアユの友釣りを除く）。",
  },
  "usui-gawa-annaka": {
    coopId: "joshu",
    evidence: { text: "碓氷川は上州漁協の区域（群馬県共第5号）", source: PLAN },
    note: "久保井戸堰堤から上流の碓氷川は、9/21〜翌2月末が禁漁です（9/30までのアユの友釣りを除く）。",
  },
  "usuigawa-annaka": {
    coopId: "joshu",
    evidence: { text: "碓氷川は上州漁協の区域（群馬県共第5号）", source: PLAN },
    note: "久保井戸堰堤から上流の碓氷川は、9/21〜翌2月末が禁漁です（9/30までのアユの友釣りを除く）。",
  },
  "usui-gawa-keiryu6": {
    coopId: "joshu",
    evidence: { text: "碓氷川は上州漁協の区域（群馬県共第5号）", source: PLAN },
    note: "久保井戸堰堤から上流の碓氷川は、9/21〜翌2月末が禁漁です（9/30までのアユの友釣りを除く）。",
  },
  "usuigawa-annaka-a9": {
    coopId: "joshu",
    evidence: { text: "碓氷川は上州漁協の区域（群馬県共第5号）", source: PLAN },
    note: "久保井戸堰堤から上流の碓氷川は、9/21〜翌2月末が禁漁です（9/30までのアユの友釣りを除く）。",
  },
  "annaka-usui-ko-a13": {
    coopId: "joshu",
    evidence: { text: "碓氷湖は上州漁協の湖（群馬県共第5号）", source: JOSHU_AREA },
    note: "9/21〜翌2月末は禁漁です（ワカサギ釣りを除く）。",
  },
  "michidairagawa-dam6": {
    coopId: "joshu",
    evidence: { text: "道平川ダムの湖の名前は荒船湖（群馬県のダム一覧）。荒船湖は上州漁協の湖（群馬県共第5号）", source: DAM_LIST },
    note: "9/21〜翌2月末は禁漁です（ワカサギ釣りを除く）。",
  },
  "oshio-lake-a11": {
    coopId: "joshu",
    evidence: { text: "大塩湖（大塩貯水池）は上州漁協の湖（群馬県共第5号）", source: PLAN },
  },
  "kabragawa-shimonita-a11": {
    coopId: "joshu",
    evidence: { text: "下仁田町の鏑川は、蛙ヶ渕（高崎市吉井町）から上流を管轄する上州漁協の区域（群馬県共第5号）", source: JOSHU_AREA },
  },
  "kannagawa-trout": {
    coopId: "uenomura",
    evidence: { text: "上野村の神流川は、橋倉沢の合流点から上流を管轄する上野村漁協の区域（群馬県共第6号）", source: UENO_AREA },
  },
  "kanna-river-ueno-a10": {
    coopId: "uenomura",
    evidence: { text: "上野村の神流川は、橋倉沢の合流点から上流を管轄する上野村漁協の区域（群馬県共第6号）", source: UENO_AREA },
  },
  "kannagawa-uenomura": {
    coopId: "nankan",
    evidence: { text: "掲載の住所は神流町万場。神流町の神流川は南甘漁協の区域（群馬県共第6号）", source: NANKAN_AREA },
    note: "上野村の神流川は上野村漁協の管轄です。",
  },
  "kannagawa-keiryu6": {
    coopId: "nankan",
    evidence: { text: "神流町万場の神流川は南甘漁協の区域（群馬県共第6号）", source: NANKAN_AREA },
    note: "上野村の神流川は上野村漁協の管轄です。",
  },
  "kannako-shimokubo-dam": {
    coopId: "kannagawa-gunma",
    evidence: { text: "神流湖は、神流町・藤岡市の境〜渡戸橋の神流川にある下久保ダムの湖（群馬県共第7号）", source: PLAN },
    note: "下久保ダムの上流400mから下流600mまでは1年中、釣り禁止です。",
  },
  "watarasegawa-kiryu": {
    coopId: "ryomo",
    evidence: { text: "桐生市の渡良瀬川。両毛漁協が桐生川の合流点から上流の渡良瀬川を管轄（群馬県共第9号）", source: PLAN },
    note: "桐生川の合流点より下流（足利市側）は、この漁協の区域ではありません。太田頭首工の上流100mから下流200mまでは1年中、釣り禁止です。",
  },
  "watarasegawa-kiryu6": {
    coopId: "ryomo",
    evidence: { text: "桐生市の渡良瀬川。両毛漁協が桐生川の合流点から上流の渡良瀬川を管轄（群馬県共第9号）", source: PLAN },
    note: "桐生川の合流点より下流（足利市側）は、この漁協の区域ではありません。太田頭首工の上流100mから下流200mまでは1年中、釣り禁止です。",
  },
  "watarasegawa-kiryu-umeda-a11": {
    coopId: "ryomo",
    evidence: { text: "桐生市の渡良瀬川も、掲載の住所の梅田町を流れる桐生川も、両毛漁協の区域（群馬県共第9号・第10号）", source: PLAN },
  },
  "watarasegawa-omama-a12": {
    coopId: "ryomo",
    evidence: { text: "みどり市大間々町の渡良瀬川。両毛漁協が桐生川の合流点から上流の渡良瀬川を管轄（群馬県共第9号）", source: PLAN },
    note: "高津戸ダムの上流1kmからハネタキ橋までは1年中、釣り禁止です。その下流の、山田川合流点の下流200mまでは、釣った魚を放流する区間です。",
  },
  "midori-kusaki-dam-shimoryuu-a13": {
    coopId: "ryomo",
    evidence: { text: "みどり市東町の渡良瀬川。両毛漁協が桐生川の合流点から上流の渡良瀬川を管轄（群馬県共第9号）", source: PLAN },
    note: "草木ダムから柱戸川の合流点までは1年中、釣り禁止です。それより下流も9/21〜翌2月末は禁漁です。",
  },
  "kusakiko-tsuri6": {
    coopId: "ryomo",
    evidence: { text: "草木湖は渡良瀬川の草木ダムの湖で、両毛漁協の規則に草木湖の決まりがある（群馬県共第9号）", source: RYOMO_RULES },
    note: "釣った魚は、3/1〜9/20はその場で放流します（フナは1年中）。9/21〜翌2月末は禁漁です（ワカサギとフナを除く）。ダムの網場より内側は釣り禁止です。",
  },
  "kiryugawa-umeda": {
    coopId: "ryomo",
    evidence: { text: "桐生川は両毛漁協の区域（群馬県共第10号）", source: PLAN },
    note: "梅田湖より上流の桐生川は、9/21〜翌2月末が禁漁です。",
  },
  "kiryugawa-kiryu-a9": {
    coopId: "ryomo",
    evidence: { text: "桐生川は両毛漁協の区域（群馬県共第10号）", source: PLAN },
    note: "観音橋から上流の桐生川は、9/21〜翌2月末が禁漁です。",
  },
  "kiryu-river-a10": {
    coopId: "ryomo",
    evidence: { text: "桐生川は両毛漁協の区域（群馬県共第10号）", source: PLAN },
    note: "観音橋から上流の桐生川は、9/21〜翌2月末が禁漁です。",
  },
  "umedako-tsuri6": {
    coopId: "ryomo",
    evidence: { text: "梅田湖は桐生川ダムの湖で、両毛漁協の規則に梅田湖の決まりがある（群馬県共第10号）", source: RYOMO_RULES },
    note: "釣りができるのは4月第1日曜〜翌3月下旬で、夜は禁止です。まき餌とねり餌は使えません。ダムの網場より内側は釣り禁止です。",
  },
  "yatakawa-itakura-a10": {
    coopId: "ora",
    evidence: { text: "板倉町の谷田川は邑楽漁協の区域（群馬県共第11号）", source: PLAN },
  },
  "tatara-numa6": {
    coopId: "hinata",
    evidence: { text: "多々良沼は日向漁協の区域（群馬県共第13号）", source: PLAN },
    note: "日没から日の出までは釣り禁止です。コイとフナは、釣った場所で放流します。",
  },
  "jounouma-tsuri6": {
    coopId: "jonuma",
    evidence: { text: "城沼は城沼漁協の区域（群馬県共第14号）", source: PLAN },
    note: "日没から日の出までは釣り禁止です。",
  },
  "tatebayashi-jounuma-tsutsuji-a13": {
    coopId: "jonuma",
    evidence: { text: "城沼は城沼漁協の区域（群馬県共第14号）", source: PLAN },
    note: "日没から日の出までは釣り禁止です。",
  },
  "akagi-oonuma6": {
    coopId: "akagi-onuma",
    evidence: { text: "赤城大沼は赤城大沼漁協の区域（群馬県共第16号）", source: PLAN },
    note: "ルアー・フライ・テンカラ釣りは1年中禁止です。4月と5月は、ワカサギ・コイ・フナ・ウグイの釣りができません。",
  },
  "harunako-tsuri6": {
    coopId: "harunako",
    evidence: { text: "榛名湖は榛名湖漁協の区域（群馬県共第17号）", source: PLAN },
  },
  "tone-ozeki-gyoda-ora-a12": {
    coopId: "tonegawa-saitama-kyo9",
    evidence: { text: "利根大堰の利根川は、五料橋〜加須市飯積の埼玉県共第9号の区域で、規則に利根大堰の禁止区域がある", source: KYO9_RULES },
    note: "利根大堰の上流160mから下流200mまで（10〜12月は下流500mまで）は、1年中、すべての魚が釣り禁止です。",
  },
};
