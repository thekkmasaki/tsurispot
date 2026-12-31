import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 山梨県の内水面漁協（2026-12-31 確認）。
 * 出典: 山梨県「漁業協同組合ごとの遊漁規則と漁場図」に並ぶ各漁協の遊漁規則、
 *       山梨県の内水面漁場計画（漁業権ごとの川の名前と基点）、
 *       県の一覧表「遊漁料金一覧表」（2026-10-16 現在）・「遊漁の方法」（2026-03-27）・「遊漁の制限」（2025-08-01）、漁協の公式サイト。
 * 富士五湖は湖ごとに漁協と決まりが違う。
 */

const VERIFIED = "2026-12-31";
const DOC = "https://www.pref.yamanashi.jp/documents/2016/";
const RULE = "https://www.pref.yamanashi.jp/documents/57627/";
const PLAN = `${DOC}gyojyoukeikaku.pdf`;
const FEES = `${DOC}yuugyoryoukinn261016.pdf`;
const METHOD = `${DOC}yuugyonohouhou260327.pdf`;
const LIMIT = `${DOC}yuugyonoseigenn250801.pdf`;
const MEMBERS = "https://www.yamanashi-gyoren.com/member.html";

const KYOHOKU_RULES = `${RULE}naikyou1yuugyokisoku250401.pdf`;
const KYOTO_PRICE = "https://kyoutou-gyokyou.com/price/";
const KYOTO_INFO = "https://kyoutou-gyokyou.com/info/";
const FUJIKAWA_RULES = `${RULE}naikyou4yuugyokisoku240101.pdf`;
const HAYAKAWA_RULES = `${RULE}naikyou5yuugyokisoku250401.pdf`;
const TABAGAWA_RULES = `${RULE}naikyou6yuugyokisoku250501.pdf`;
const KOSUGE_RULES = `${RULE}naikyou7yuugyokisoku260601.pdf`;
const KATSURA_RULES = `${RULE}katuragawagyokyouyuugyokisoku.pdf`;
const TSURU_RULES = `${RULE}naikyou9yuugyokisoku261016.pdf`;
const AKIYAMA_RULES = `${RULE}naikyou10yuugyokisoku260101.pdf`;
const SHIBOKUSA_RULES = `${RULE}naikyou11yuugyokisoku.pdf`;
const DOSHI_RULES = `${RULE}naikyou12yuugyokisoku250401.pdf`;
const YAMANAKA_RULES = `${RULE}naikyou13yuugyokisoku260327.pdf`;
const KAWAGUCHI_RULES = `${RULE}naikyou14yuugyokisoku.pdf`;
const KAWAGUCHI_SITE = "https://kawagy.com/?page_id=266";
const SAIKO_FISHING = "https://lakesaiko.com/fishing";
const SAIKO_MANNER = "https://lakesaiko.com/manner";
const SHOJI_RULES = `${RULE}naikyou16yuugyokisoku260801.pdf`;
const MOTOSU_RULES = `${RULE}naikyou17yuugyokisoku250401.pdf`;

const ALL_YEAR = "1/1〜12/31";
const NOT_APRIL = "1/1〜3/31と5/1〜12/31";
const AYU_OPEN = "漁協が決める解禁日〜11/30";

export const YAMANASHI_COOPS: InlandFisheryCoop[] = [
  {
    id: "kyohoku",
    name: "峡北漁業協同組合",
    shortName: "峡北漁協",
    prefecture: "山梨県",
    officialUrl: "https://kyohoku-gyokyo.com/",
    jurisdiction: {
      text: "双田橋（甲斐市・南アルプス市）から国界橋（北杜市白州町・長野県境）までの釜無川と、その支流（塩川・須玉川・大武川・尾白川など）。御勅使川と、大門ダム・塩川ダムの湖は除く。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 日券", price: "2,000円", note: "現場で払うと3,000円", source: FEES },
      { label: "アユ 年券", price: "8,000円", source: FEES },
      { label: "アユ以外 日券", price: "1,000円", note: "現場で払うと2,000円", source: FEES },
      { label: "アユ以外 年券", price: "5,000円", source: FEES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: AYU_OPEN, source: METHOD },
      { fish: "アマゴ（ヤマメ）・イワナ・ニジマス", period: "漁協が決める解禁日〜9/30", source: METHOD },
      { fish: "コイ・オイカワ・ウナギ", period: ALL_YEAR, source: METHOD },
      { fish: "ウグイ", period: NOT_APRIL, source: METHOD },
    ],
    rules: [
      { text: "塩川ダムの貯水池では、アマゴ・イワナ・ニジマス釣りが1年中禁止", source: LIMIT },
      { text: "川俣川渓流釣場（月の木上橋の下流50m〜上流約2,000m）は別料金", source: KYOHOKU_RULES },
      { text: "中学生以下は無料", source: FEES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "yamanashi-chuo",
    name: "山梨中央漁業協同組合",
    shortName: "山梨中央漁協",
    prefecture: "山梨県",
    officialUrl: "https://yamanashi-chuo-fishing.jimdofree.com/",
    jurisdiction: {
      text: "三郡東橋・三郡西橋から双田橋までの釜無川、小石和樋門（笛吹市石和町）から下流の笛吹川と、その支流（荒川・御勅使川など）。荒川ダムの湖と千代田湖は除く。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 日券", price: "1,800円", note: "現場で払うと2,400円", source: FEES },
      { label: "アユ以外 日券", price: "800円", note: "現場で払うと1,200円", source: FEES },
      { label: "アユ以外 年券", price: "4,000円", source: FEES },
      { label: "アユ 年券", price: "7,000円", note: "ルアー釣りもするなら8,000円", source: FEES },
      { label: "全魚種 年券", price: "10,000円", source: FEES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: AYU_OPEN, source: METHOD },
      { fish: "アマゴ（ヤマメ）・イワナ", period: "3/1〜9/30", source: METHOD },
      { fish: "ニジマス・オイカワ・フナ・コイ・ウナギ", period: ALL_YEAR, source: METHOD },
      { fish: "ウグイ", period: NOT_APRIL, source: METHOD },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 昇仙峡の仙峨滝〜石門の荒川、甲府市平瀬町の平瀬取水口〜万年橋の下流50mの堰堤の荒川、小瀬スポーツ公園内の蛭沢川、甲斐市上芦沢の水道取り入れ口より上流", source: LIMIT },
      { text: "釣りができる時間は、日の出1時間前〜日没1時間後（ウナギを除く）", source: METHOD },
      { text: "アマゴ・イワナは15cm以下、ウナギは24cm以下をとってはいけない。アマゴ・イワナは1人1日20尾まで", source: LIMIT },
      { text: "中学生以下は無料", source: FEES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kyoto-yamanashi",
    name: "峡東漁業協同組合",
    shortName: "峡東漁協",
    prefecture: "山梨県",
    officialUrl: "https://kyoutou-gyokyou.com/",
    jurisdiction: {
      text: "小石和樋門（笛吹市石和町）から上流の笛吹川と、その支流（日川・重川・琴川など）、向橋から上流の平等川。上日川ダムと琴川ダムの湖は除く。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 日券", price: "1,800円", note: "現場で払うと2,400円", source: KYOTO_PRICE },
      { label: "アユ以外 日券", price: "1,000円", note: "現場で払うと3,000円", source: KYOTO_PRICE },
      { label: "アユ以外 年券", price: "5,000円", source: KYOTO_PRICE },
      { label: "全魚種 年券", price: "8,000円", source: KYOTO_PRICE },
    ],
    seasons: [
      { fish: "アユ（友釣り・ルアー）", period: AYU_OPEN, source: KYOTO_PRICE },
      { fish: "アマゴ（ヤマメ）・イワナ", period: "2026年は3/1解禁。9/30まで", source: KYOTO_INFO },
      { fish: "ニジマス", period: "3/1〜9/30", source: KYOTO_PRICE },
      { fish: "オイカワ・コイ・ウナギ", period: ALL_YEAR, source: METHOD },
      { fish: "ウグイ", period: NOT_APRIL, source: METHOD },
    ],
    rules: [
      { text: "笛吹川の鵜飼橋〜石和橋は、10/15〜翌2/15がニジマスの冬季釣場。年券は使えない。1/15までは釣った魚を放流する", source: KYOTO_PRICE },
      { text: "アマゴ・イワナ・ニジマスは15cm以下、コイは17cm以下、ウナギは24cm以下をとってはいけない", source: LIMIT },
      { text: "高校生以下は日券が無料", source: KYOTO_PRICE },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "fujikawa-yamanashi",
    name: "富士川漁業協同組合",
    shortName: "富士川漁協",
    prefecture: "山梨県",
    officialUrl: "https://fujikawa-gyokyo.or.jp/",
    jurisdiction: {
      text: "静岡県境から三郡東橋・三郡西橋（市川三郷町・南アルプス市）までの富士川と、その支流。早川橋より上流の早川と、戸川・坪川は除く。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種 日券", price: "2,000円", note: "現場で払うと4,000円", source: FEES },
      { label: "全魚種 年券", price: "9,000円", source: FEES },
      { label: "アユ以外 日券", price: "1,000円", note: "現場で払うと2,000円", source: FEES },
      { label: "アユ以外 年券", price: "5,000円", source: FEES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: AYU_OPEN, source: FUJIKAWA_RULES },
      { fish: "アユ（さくり・ころがし・ルアー）", period: "10/1〜11/30", source: FUJIKAWA_RULES },
      { fish: "アマゴ（ヤマメ）・イワナ", period: "漁協が決める解禁日〜9/30", source: FUJIKAWA_RULES },
      { fish: "ニジマス・コイ・オイカワ・ウナギ", period: ALL_YEAR, source: FUJIKAWA_RULES },
      { fish: "ウグイ", period: NOT_APRIL, source: FUJIKAWA_RULES },
    ],
    rules: [{ text: "高校生以下は無料", source: FEES }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hayakawa",
    name: "早川漁業協同組合",
    shortName: "早川漁協",
    prefecture: "山梨県",
    officialUrl: "https://r.goope.jp/hayagyo/",
    jurisdiction: {
      text: "早川橋（身延町）から上流の早川と、その支流（雨畑川など）。発電所の取水ダムより下流の仙城沢川・黒河内川・白河内川は除く。",
      source: PLAN,
    },
    fees: [
      { label: "日券", price: "1,000円", note: "現場で払うと2,000円", source: FEES },
      { label: "年券", price: "4,000円", source: FEES },
    ],
    seasons: [
      { fish: "アマゴ（ヤマメ）・イワナ・ニジマス", period: "3/15〜9/30", source: METHOD },
      { fish: "ウグイ", period: "3/15〜3/31と5/1〜9/30", source: METHOD },
    ],
    rules: [
      { text: "釣った魚をすぐ放流する区間（返しのない1本針の疑似餌だけ）: 早川本流の湯島橋（山梨県企業局の橋）〜滑河内川の合流点（3/15〜9/30）、北沢の合流点より上流の早川と支流（3/15〜9/15。一部を除く）", source: LIMIT },
      { text: "前白根沢の本流と支流は1年中、釣り禁止", source: LIMIT },
      { text: "持ち帰りは1人1日20尾まで", source: HAYAKAWA_RULES },
      { text: "保川渓流釣堀場は別料金。中学生以下は無料", source: HAYAKAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tabagawa",
    name: "丹波川漁業協同組合",
    shortName: "丹波川漁協",
    prefecture: "山梨県",
    officialUrl: MEMBERS,
    jurisdiction: {
      text: "後山川の合流点（丹波山村親川）から上流の多摩川（丹波川）と、その支流。丹波山村と、甲州市塩山高橋・落合。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 日券", price: "1,800円", note: "現場で払うと2,400円", source: FEES },
      { label: "アユ 年券", price: "7,000円", source: FEES },
      { label: "ヤマメ・イワナなど 日券", price: "1,500円", note: "現場で払うと4,500円", source: FEES },
      { label: "ヤマメ・イワナなど 年券", price: "6,000円", source: FEES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: "漁協が決める解禁日〜9/30", source: METHOD },
      { fish: "ヤマメ・イワナ・ニジマス・ウグイ", period: "漁協が決める解禁日〜9/30（ウグイは4月を除く）", source: METHOD },
    ],
    rules: [
      { text: "マリコ川は1年中、釣り禁止", source: LIMIT },
      { text: "丹波山村川釣場（約1,000mの区間）は別料金", source: TABAGAWA_RULES },
      { text: "中学生以下は無料", source: FEES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kosugemura",
    name: "小菅村漁業協同組合",
    shortName: "小菅村漁協",
    prefecture: "山梨県",
    officialUrl: "http://kosugeriver.com/",
    jurisdiction: { text: "金風呂橋（小菅村）から上流の小菅川と、その支流。", source: PLAN },
    fees: [
      { label: "日券", price: "1,500円", note: "現場で払うと3,000円", source: FEES },
      { label: "年券", price: "6,000円", note: "冬のニジマス釣り区域では使えない", source: FEES },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・ウグイ・ニジマス", period: "漁協が決める解禁日〜9/30（ウグイは4月を除く）", source: METHOD },
      { fish: "ニジマス（冬期釣り場だけ）", period: "10/1〜解禁日", source: METHOD },
    ],
    rules: [
      { text: "宮川・山沢川・玉川は1年中、釣り禁止", source: LIMIT },
      { text: "ワームなど、やわらかいプラスチックの疑似餌は全域で禁止", source: LIMIT },
      { text: "漁協の標識（小菅村セト）〜金風呂橋は、釣った魚をすぐ放流する区間。返しのない1本針の疑似餌だけ", source: LIMIT },
      { text: "橋立地区の上流（第1堰堤より上）の持ち帰りは、1人1日5尾まで", source: LIMIT },
      { text: "村営の第1・第2釣場は別料金。中学生以下は無料", source: KOSUGE_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "katsuragawa-yamanashi",
    name: "桂川漁業協同組合",
    shortName: "桂川漁協",
    prefecture: "山梨県",
    officialUrl: "https://www.katsuragawa-gyokyo.net/",
    jurisdiction: {
      text: "神奈川県境から、大月市と都留市の境の上流750mまでの桂川と、その支流（鶴川・葛野川・笹子川など）。葛野川・土室川のダムの湖などは除く。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 日券", price: "2,500円", note: "現場で払うと3,500円", source: FEES },
      { label: "アユ 年券", price: "10,000円", source: FEES },
      { label: "アユ以外 日券", price: "1,000円", note: "現場で払うと1,500円", source: FEES },
      { label: "アユ以外 年券", price: "5,000円", source: FEES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: "漁協が決める解禁日〜11/30", source: METHOD },
      { fish: "ヤマメ・イワナ・ニジマス", period: "漁協が決める解禁日〜9/30", source: METHOD },
      { fish: "コイ・フナ・オイカワ・ワカサギ・ウナギ", period: ALL_YEAR, source: METHOD },
      { fish: "ウグイ", period: NOT_APRIL, source: METHOD },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: ホリジロ堰堤（上野原市松留）の上下270m、駒橋発電所（大月市）の上下270m", source: LIMIT },
      { text: "コイ釣りの竿は1人3本まで", source: LIMIT },
      { text: "鶴川・真木川・小俣川の特設釣場は別料金。中学生以下は無料", source: KATSURA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tsuru",
    name: "都留漁業協同組合",
    shortName: "都留漁協",
    prefecture: "山梨県",
    officialUrl: "https://tsuru-gyokyo.org/",
    jurisdiction: {
      text: "大月市と都留市の境の上流750mから、富士吉田市と忍野村の境までの桂川と、その支流。都留市・西桂町・富士吉田市が主な流域。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 日券", price: "1,800円", note: "現場で払うと2,400円", source: FEES },
      { label: "アユ以外 日券", price: "1,800円", note: "現場で払うと2,300円", source: FEES },
      { label: "全魚種 年券", price: "9,000円", source: FEES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: AYU_OPEN, source: METHOD },
      { fish: "ヤマメ・イワナ・ニジマス・ウグイ", period: "漁協が決める解禁日〜9/30（ウグイは4月と5月を除く）", source: METHOD },
    ],
    rules: [
      { text: "ヤマメ・イワナ・ニジマスは15cm以下をとってはいけない。1人1日20尾まで", source: LIMIT },
      { text: "鹿留川ふる里釣場は別料金。小学生以下は無料", source: TSURU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "akiyama",
    name: "秋山漁業協同組合",
    shortName: "秋山漁協",
    prefecture: "山梨県",
    officialUrl: MEMBERS,
    jurisdiction: { text: "上野原市秋山を流れる秋山川と、その支流（一部の区間を除く）。", source: PLAN },
    fees: [
      { label: "アユ 日券", price: "2,500円", note: "現場で払うと3,600円", source: FEES },
      { label: "アユ 年券", price: "8,000円", source: FEES },
      { label: "アユ以外 日券", price: "1,500円", note: "現場で払うと3,000円", source: FEES },
      { label: "アユ以外 年券", price: "5,000円", source: FEES },
      { label: "全魚種 年券", price: "9,000円", source: FEES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: "漁協が決める解禁日〜9/30", source: METHOD },
      { fish: "ヤマメ・イワナ・ニジマス", period: "3/1〜9/30", source: METHOD },
      { fish: "ウグイ", period: "3/1〜3/31と5/1〜9/30", source: AKIYAMA_RULES },
    ],
    rules: [
      { text: "夜の釣りは禁止", source: METHOD },
      { text: "ヤマメは15cm以下をとってはいけない。1人1日20尾まで", source: LIMIT },
      { text: "小学生以下は無料", source: FEES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shibokusa",
    name: "忍草漁業協同組合",
    shortName: "忍草漁協",
    prefecture: "山梨県",
    officialUrl: MEMBERS,
    jurisdiction: { text: "忍野村を流れる桂川（富士吉田市との境〜山中湖村との境）と、その支流。", source: PLAN },
    fees: [
      { label: "日券", price: "1,000円", note: "現場で払うと1,600円", source: FEES },
      { label: "年券", price: "6,000円", source: FEES },
    ],
    seasons: [{ fish: "ニジマス・イワナ・ヤマメ・ブラウントラウト", period: "3/15〜9/30", source: SHIBOKUSA_RULES }],
    rules: [
      { text: "日没1時間後〜日の出1時間前は釣り禁止", source: SHIBOKUSA_RULES },
      { text: "小学生以下は無料", source: FEES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "doshimura",
    name: "道志村漁業協同組合",
    shortName: "道志村漁協",
    prefecture: "山梨県",
    officialUrl: "https://r.goope.jp/doushigyokyou/",
    jurisdiction: {
      text: "道志村を流れる道志川と、その支流。神奈川県境が川の中にある区間の本流は、相模川漁連と共同の別の漁業権（内共第18号）で、料金も違う。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 日券", price: "2,000円", note: "現場で払うと4,000円", source: FEES },
      { label: "アユ 年券", price: "10,000円", source: FEES },
      { label: "アユ以外 日券", price: "1,500円", note: "現場で払うと3,000円", source: FEES },
      { label: "アユ以外 年券", price: "7,000円", source: FEES },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: "漁協が決める解禁日〜10/31", source: METHOD },
      { fish: "ヤマメ・イワナ・ニジマス", period: "3/1〜9/30", source: METHOD },
      { fish: "ウグイ", period: "3/1〜3/31と5/1〜9/30", source: METHOD },
    ],
    rules: [
      { text: "櫓沢・室久保川・道坂川・御正体沢（坂の沢、桐久保沢）は1年中、釣り禁止", source: LIMIT },
      { text: "ヤマメは15cm以下をとってはいけない。1人1日20尾まで", source: LIMIT },
      { text: "道志川渓流フィッシングセンターは別料金。小学生以下は無料", source: DOSHI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "yamanakako",
    name: "山中湖漁業協同組合",
    shortName: "山中湖漁協",
    prefecture: "山梨県",
    officialUrl: "https://www.lake-yamanaka.net/",
    jurisdiction: { text: "山中湖の全域。", source: PLAN },
    fees: [
      { label: "全魚種 日券", price: "1,000円", note: "現場で払うと2,000円", source: YAMANAKA_RULES },
      { label: "全魚種 年券", price: "10,000円", source: YAMANAKA_RULES },
    ],
    seasons: [
      { fish: "ワカサギ", period: "9/1〜翌6/30（日の出〜日没）", source: YAMANAKA_RULES },
      { fish: "オオクチバス・コイ・フナ・ウナギ・ウグイ・オイカワ", period: "1/1〜12/31（日の出〜日没）", source: YAMANAKA_RULES },
    ],
    rules: [
      { text: "釣りができるのは日の出から日没まで。夜釣りは禁止", source: YAMANAKA_RULES },
      { text: "オオクチバスを生きたまま山中湖から持ち出してはいけない", source: YAMANAKA_RULES },
      { text: "小学生以下は無料。中学生は日券300円", source: YAMANAKA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kawaguchiko",
    name: "河口湖漁業協同組合",
    shortName: "河口湖漁協",
    prefecture: "山梨県",
    officialUrl: "https://kawagy.com/",
    jurisdiction: { text: "河口湖の全域。", source: PLAN },
    fees: [
      { label: "全魚種 日券", price: "900円", note: "現場で払うと1,400円。別に遊漁税がかかる", source: FEES },
      { label: "全魚種 年券", price: "12,000円", source: FEES },
    ],
    seasons: [
      { fish: "ワカサギ", period: "10/1〜翌5/15のうち、漁協が決める期間", source: KAWAGUCHI_RULES },
      { fish: "オオクチバス・ニジマス・コイ・フナ・オイカワ・ウナギ", period: ALL_YEAR, source: METHOD },
    ],
    rules: [
      { text: "船津浜と浅川浜（船津字中村6722先〜浅川字高石1081-11先の、標柱で示した区域）は、観光客が多く危ないため1年中、釣り禁止", source: KAWAGUCHI_RULES },
      { text: "寺屋敷前ワンド（小立）と久保井ワンド（大石）は、4/1〜6/30が禁漁", source: KAWAGUCHI_RULES },
      { text: "ワームは禁止。トローリングも禁止", source: KAWAGUCHI_RULES },
      { text: "釣りができる時間は、日の出1時間前〜日没1時間後。夜釣りは禁止", source: KAWAGUCHI_SITE },
      { text: "竿は1人2本まで。まき餌はコイ・フナ釣りだけ、胴付き仕掛けはワカサギ釣りだけ", source: KAWAGUCHI_RULES },
      { text: "オオクチバス25cm、コイ18cm、フナ15cm、オイカワ10cm未満は放流。ニジマスは1日15尾まで", source: KAWAGUCHI_SITE },
      { text: "11/20〜翌3/20は、標柱のある湖岸から沖50mがフライ釣り専用", source: KAWAGUCHI_SITE },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "saiko",
    name: "西湖漁業協同組合",
    shortName: "西湖漁協",
    prefecture: "山梨県",
    officialUrl: "https://lakesaiko.com/",
    jurisdiction: { text: "西湖の全域。", source: PLAN },
    fees: [
      { label: "ヒメマス・ワカサギ 日券", price: "1,700円", note: "現場で払うと3,500円", source: FEES },
      { label: "ヒメマス・ワカサギ以外 日券", price: "700円", note: "現場で払うと1,200円", source: FEES },
      { label: "ヒメマス・ワカサギ以外 年券", price: "7,000円", source: SAIKO_FISHING },
    ],
    seasons: [
      { fish: "ヒメマス・ワカサギ", period: "3/20〜5/31と10/1〜12/31", source: SAIKO_FISHING },
      { fish: "オオクチバス", period: "3/1〜12/31", source: SAIKO_FISHING },
      { fish: "ヘラブナ", period: "4/1〜12/31", source: SAIKO_FISHING },
      { fish: "オイカワ", period: "6/15〜12/31", source: SAIKO_FISHING },
    ],
    rules: [
      { text: "1月と2月は、湖の全域が禁漁", source: "https://lakesaiko.com/" },
      { text: "夜釣りは禁止。釣りの時間は漁協が決める", source: SAIKO_MANNER },
      { text: "ヒメマス・ワカサギの岸釣りは禁止。まき餌とコマセかごも1年中禁止", source: SAIKO_MANNER },
      { text: "ワームは禁止。オオクチバスのエサ釣り（ムーチング）も禁止", source: LIMIT },
      { text: "ヒメマスは1人1日30尾まで", source: SAIKO_MANNER },
      { text: "エンジン付きボートの乗り入れは禁止。ゴムボート・カヌー・フローターでの釣りもできない", source: SAIKO_MANNER },
      { text: "漁協が指定した保護区は3/1〜12/31、西湖駒形の川（左右25m・沖30m）は9/1〜12/31が釣り禁止", source: METHOD },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shojiko",
    name: "精進湖漁業協同組合",
    shortName: "精進湖漁協",
    prefecture: "山梨県",
    officialUrl: MEMBERS,
    jurisdiction: { text: "精進湖の全域。", source: PLAN },
    fees: [
      { label: "全魚種 日券", price: "1,000円", source: SHOJI_RULES },
      { label: "全魚種 年券", price: "7,000円", source: SHOJI_RULES },
    ],
    seasons: [{ fish: "ワカサギ・コイ・フナ・オイカワ・ウナギ", period: ALL_YEAR, source: SHOJI_RULES }],
    rules: [{ text: "中学生以下は無料", source: SHOJI_RULES }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "motosuko",
    name: "本栖湖漁業協同組合",
    shortName: "本栖湖漁協",
    prefecture: "山梨県",
    officialUrl: MEMBERS,
    jurisdiction: { text: "本栖湖の全域。", source: PLAN },
    fees: [
      { label: "ヒメマス 日券", price: "3,150円", source: MOTOSU_RULES },
      { label: "ヒメマス以外 日券", price: "800円", note: "現場で払うと1,000円", source: MOTOSU_RULES },
      { label: "ヒメマス以外 年券", price: "8,400円", source: MOTOSU_RULES },
    ],
    seasons: [
      { fish: "ヒメマス", period: "3/25〜4/25と10/25〜11/25のうち、漁協が決める期間", source: MOTOSU_RULES },
      { fish: "ニジマス・コイ・オイカワ・ウナギ", period: ALL_YEAR, source: MOTOSU_RULES },
    ],
    rules: [
      { text: "5/1〜6/30は、湖の全域でエサ釣りが禁止（ルアー・フライはできる）", source: MOTOSU_RULES },
      { text: "岸からのカゴ釣り（まき餌を使う投げ竿の浮き釣り）は禁止", source: MOTOSU_RULES },
      { text: "竿は1人2本まで。ヒメマスは1日30尾、ニジマスは15尾まで", source: MOTOSU_RULES },
      { text: "小学生以下は無料", source: MOTOSU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const link = (coopId: string, text: string, note?: string): InlandFisherySpotLink => ({
  coopId,
  evidence: { text, source: PLAN },
  ...(note ? { note } : {}),
});

const KYOHOKU_KAMANASHI = link("kyohoku", "韮崎市の釜無川は、双田橋〜国界橋を管轄する峡北漁協の区域（山梨県内共第1号）");
const CHUO_ARAKAWA = link(
  "yamanashi-chuo",
  "荒川は笛吹川の支流で、山梨中央漁協の区域（山梨県内共第2号）",
  "昇仙峡の仙峨滝〜石門と、平瀬町の平瀬取水口〜万年橋の下流50mの堰堤は、1年中、釣り禁止です。",
);
const KYOTO_ISAWA = link(
  "kyoto-yamanashi",
  "石和町市部の笛吹川は、小石和樋門から上流を管轄する峡東漁協の区域（山梨県内共第3号）",
  "小石和樋門から下流は山梨中央漁協の区域で、遊漁券も違います。鵜飼橋〜石和橋は、10/15〜翌2/15がニジマスの冬季釣場です。",
);
const KYOTO_OMOKAWA = link("kyoto-yamanashi", "重川は笛吹川の支流で、峡東漁協の区域（山梨県内共第3号）");
const KYOTO_HIKAWA = link("kyoto-yamanashi", "日川は笛吹川の支流で、峡東漁協の区域（山梨県内共第3号）", "上日川ダムの湖（大菩薩湖）は、漁協の区域に入っていません。");
const FUJIKAWA_KAJIKAZAWA = link("fujikawa-yamanashi", "富士川町鰍沢の富士川は、静岡県境〜三郡東橋・三郡西橋を管轄する富士川漁協の区域（山梨県内共第4号）");
const HAYAKAWA_UPPER = link(
  "hayakawa",
  "早川町の早川は、早川橋から上流を管轄する早川漁協の区域（山梨県内共第5号）",
  "湯島橋〜滑河内川の合流点と、北沢の合流点より上流は、釣った魚をすぐ放流する区間です。エサ釣りはできません。",
);
const TABAGAWA = link("tabagawa", "丹波山村の丹波川（多摩川）は丹波川漁協の区域（山梨県内共第6号）");
const KATSURA_OTSUKI = link(
  "katsuragawa-yamanashi",
  "大月市の桂川は桂川漁協の区域（山梨県内共第8号）",
  "駒橋発電所の上下270mは1年中、釣り禁止です。",
);
const TSURU = link("tsuru", "都留市の桂川は都留漁協の区域（山梨県内共第9号）");
const OSHINO = link("shibokusa", "忍野村の桂川は忍草漁協の区域（山梨県内共第11号）");
const DOSHI = link("doshimura", "道志村の道志川は道志村漁協の区域（山梨県内共第12号）");
const YAMANAKA = link("yamanakako", "山中湖は山中湖漁協の区域（山梨県内共第13号）");
const KAWAGUCHI_BAN = "船津浜と浅川浜の、標柱で示した区域は1年中、釣り禁止です。";
const KAWAGUCHI = link("kawaguchiko", "河口湖は河口湖漁協の区域（山梨県内共第14号）", KAWAGUCHI_BAN);
const SAIKO = link("saiko", "西湖は西湖漁協の区域（山梨県内共第15号）", "1月と2月は、湖の全域が禁漁です。");
const SHOJI = link("shojiko", "精進湖は精進湖漁協の区域（山梨県内共第16号）");

const outside = (text: string): InlandFisherySpotLink => ({ outside: true, reason: { text, source: PLAN } });
const DAM_ASK = "釣りをしてよい場所かどうかと、別の料金がかかるかどうかは、管理者の案内で確かめてください。";

export const YAMANASHI_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "kamanashigawa-nirasaki-a11": KYOHOKU_KAMANASHI,
  "kamanashigawa-nirasaki6": KYOHOKU_KAMANASHI,
  "kaikoma-keiryu6": link("kyohoku", "北杜市白州町の川は釜無川の支流で、峡北漁協の区域（山梨県内共第1号）"),
  "ojira-keikoku6": link("kyohoku", "尾白川は釜無川の支流で、峡北漁協の区域（山梨県内共第1号）"),
  "hokuto-obukawa-a13": link("kyohoku", "大武川は釜無川の支流で、峡北漁協の区域（山梨県内共第1号）"),
  "sutamagawa6": link("kyohoku", "須玉川は塩川の支流で、峡北漁協の区域（山梨県内共第1号）", "塩川ダムの貯水池では、アマゴ・イワナ・ニジマス釣りが1年中禁止です。"),
  "shiokawa-kai6": link("kyohoku", "塩川は釜無川の支流で、峡北漁協の区域（山梨県内共第1号）"),
  "daimon-dam6": outside(`大門ダムの湖（清里湖）は、峡北漁協の漁業権の区域から除かれています。${DAM_ASK}`),
  "kai-shosenkyo-arakawa-a11": CHUO_ARAKAWA,
  "kai-mitake-shosenkyo-arakawa-a12": CHUO_ARAKAWA,
  "kofu-arakawa-shosenkyo-a13": CHUO_ARAKAWA,
  "arakawa-dam-nosen6": outside(`荒川ダムの湖（能泉湖）は、山梨中央漁協の漁業権の区域から除かれています。${DAM_ASK}`),
  "chiyodako6": outside(`千代田湖（丸山溜池）は、山梨中央漁協の漁業権の区域から除かれています。${DAM_ASK}`),
  "fuefukigawa-keiryu": link("kyoto-yamanashi", "山梨市の笛吹川は、小石和樋門から上流を管轄する峡東漁協の区域（山梨県内共第3号）"),
  "fuefukigawa-isawa": KYOTO_ISAWA,
  "fuefukigawa-isawa6": KYOTO_ISAWA,
  "fuefukigawa-isawa-a9": KYOTO_ISAWA,
  "omogawa-yamanashi6": KYOTO_OMOKAWA,
  "omokawa-yamanashi-makioka-a11": KYOTO_OMOKAWA,
  "koushu-enzan-omokawa-jouryu-a13": KYOTO_OMOKAWA,
  "daibosatsu-keiryu6": link("kyoto-yamanashi", "甲州市塩山上萩原の川は笛吹川の支流で、峡東漁協の区域（山梨県内共第3号）"),
  "daibosatsu-hikawa-a11": KYOTO_HIKAWA,
  "hikawa-keikoku6": KYOTO_HIKAWA,
  "fujigawa-kajikazawa6": FUJIKAWA_KAJIKAZAWA,
  "fujikawa-kajikazawa-e8": FUJIKAWA_KAJIKAZAWA,
  "minobu-fujikawa-minobubashi-a13": link("fujikawa-yamanashi", "身延町の富士川は、静岡県境〜三郡東橋・三郡西橋を管轄する富士川漁協の区域（山梨県内共第4号）"),
  "hayakawa-narada": HAYAKAWA_UPPER,
  "hayakawa-minamialps-e8": HAYAKAWA_UPPER,
  "hayakawa-minami-alps-a10": HAYAKAWA_UPPER,
  "hayakawa-minobu6": link("hayakawa", "早川は、早川橋（身延町）から上流が早川漁協の区域（山梨県内共第5号）", "早川橋から下流は富士川漁協の区域で、遊漁券も違います。"),
  "narada-lake-hayakawa-a11": link("hayakawa", "奈良田湖は早川の西山ダムの湖で、早川橋から上流を管轄する早川漁協の区域（山梨県内共第5号）"),
  "amehata-ko6": link("hayakawa", "雨畑湖は早川の支流、雨畑川のダム湖で、早川漁協の区域（山梨県内共第5号）"),
  "tabagawa6": TABAGAWA,
  "yamanashi-tabagawa-stream": TABAGAWA,
  "tabayama-tanbagawa-a12": TABAGAWA,
  "kosugegawa6": link("kosugemura", "小菅川は小菅村漁協の区域（山梨県内共第7号）"),
  "katsuragawa-otsuki6": KATSURA_OTSUKI,
  "katsuragawa-otsuki-a9": KATSURA_OTSUKI,
  "katsuragawa-tsuru": TSURU,
  "sagamigawa-tsuru6": TSURU,
  "katsuragawa-tsuru-tokaichiba-a12": TSURU,
  "tsuru-katsuragawa-tanokura-a13": link("tsuru", "都留市の桂川は都留漁協の区域（山梨県内共第9号）", "大月市との境から上流750mまでは桂川漁協の区域で、遊漁券も違います。"),
  "akiyamagawa6": link("akiyama", "上野原市秋山の秋山川は秋山漁協の区域（山梨県内共第10号）"),
  "oshinohakkai-katsuragawa6": OSHINO,
  "fujiyoshida-katsuragawa-oshino-a13": OSHINO,
  "doshigawa6": DOSHI,
  "doshigawa-doshimura-a9": DOSHI,
  "doshigawa-doshimichi-kubo-a12": DOSHI,
  "yamanakako6": YAMANAKA,
  "yamanakako-pier": YAMANAKA,
  "yamanakako-bass": YAMANAKA,
  "yamanakako-hirano-wand-a12": YAMANAKA,
  "yamanakako-asahigaoka-wand-a13": YAMANAKA,
  "kawaguchiko-tsuri": KAWAGUCHI,
  "kawaguchiko-oishi-park-a12": link("kawaguchiko", "河口湖は河口湖漁協の区域（山梨県内共第14号）", "大石の久保井ワンドは、4/1〜6/30が禁漁です。標柱で確かめてください。"),
  "kawaguchiko-koumi-park-a12": KAWAGUCHI,
  "kawaguchiko-asakawa-a13": KAWAGUCHI,
  "saiko6": SAIKO,
  "saiko-nenba-hama-a13": SAIKO,
  "shojiko6": SHOJI,
  "shojiko-kodaki-fuji-a13": SHOJI,
  "motosuko6": link("motosuko", "本栖湖は本栖湖漁協の区域（山梨県内共第17号）"),
};
