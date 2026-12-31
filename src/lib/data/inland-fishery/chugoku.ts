import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 中国5県（岡山・広島・山口・島根・鳥取）の内水面漁協（2026-12-31 確認）。
 * 出典: 水産庁が公開する県ごとの漁業権の一覧（漁場の区域）、県が公開する遊漁規則、漁協の公式サイト。
 *
 * 川の中で漁業権がどこから始まるかは、水産庁の一覧の「基点」で決めた。基点より下流の河口は outside にし、
 * 地図の位置が基点の上流か下流か決められない掲載（吉井川河口の1つ、高梁川の片島町、大分川の河口など）は登録していない。
 * 湯原漁協・新見漁協・錦川漁協・湖山池漁協は、規則が画像だけか公式サイトを開けず、料金を確かめられなかったので書いていない。
 */

const VERIFIED = "2026-12-31";
const JFA = "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-";

// 岡山県
const OKAYAMA_RIGHTS = `${JFA}223.pdf`;
const OKAYAMA_LIST = "https://www.pref.okayama.lg.jp/uploaded/attachment/396560.pdf";
const OKAYAMA_COOPS = "https://www.pref.okayama.jp/page/detail-6534.html";
const ASAHIGAWA_NANBU = "https://asahigawa-nanbu.or.jp/";
const ASAHIGAWA_KITA = "https://www.asahigawa-kita.com/";
const TAKAHASHIGAWA_FEES = "https://takahashigawa.jp/about/index3.html";
const TAKAHASHIGAWA_CLOSED = "https://takahashigawa.jp/about/index4.html";

// 広島県
const HIROSHIMA_RIGHTS = `${JFA}224.pdf`;
const HIROSHIMA_CITY_RULES = "https://www.pref.hiroshima.lg.jp/uploaded/attachment/587429.pdf";
const GONOKAWA_RULES = "https://www.pref.hiroshima.lg.jp/uploaded/attachment/621274.pdf";
const SAIJOGAWA_RULES = "https://www.pref.hiroshima.lg.jp/uploaded/attachment/662361.pdf";
const ASHIDAGAWA_RULES = "https://www.pref.hiroshima.lg.jp/uploaded/attachment/650040.pdf";

// 山口県
const YAMAGUCHI_RIGHTS = `${JFA}392.pdf`;
const YAMAGUCHI_RULES_LIST = "https://www.pref.yamaguchi.lg.jp/soshiki/108/250770.html";

// 島根県
const SHIMANE_RIGHTS = `${JFA}222.pdf`;
const SHIMANE_PAGE = "https://www.pref.shimane.lg.jp/suisan/naisuimen.html";
const SHIMANE_REGULATION = "https://www.pref.shimane.lg.jp/suisan/naisuimen.data/kisoku20250411.pdf";
const HIIKAWA_FEES = "https://www.hiikawafish.jp/chet";
const HIIKAWA_MAP = "https://www.hiikawafish.jp/fishingmap";
const TAKATSUGAWA = "https://www.takatugawa.or.jp/";
const TAKATSUGAWA_INFO =
  "https://www.takatugawa.or.jp/%E3%83%9B%E3%83%BC%E3%83%A0/%E3%81%82%E3%82%86%E9%87%A3%E3%82%8A%E3%82%A4%E3%83%B3%E3%83%95%E3%82%A9%E3%83%A1%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3/";
const TAKATSUGAWA_GUIDE =
  "https://www.takatugawa.or.jp/%E3%83%9B%E3%83%BC%E3%83%A0/%E9%AB%98%E6%B4%A5%E5%B7%9D%E3%81%A7%E3%81%82%E3%82%86%E9%87%A3%E3%82%8A%E3%82%92%E3%81%95%E3%82%8C%E3%82%8B%E6%96%B9%E3%81%B8/";

// 鳥取県
const TOTTORI_RULES_LIST = "https://www.pref.tottori.lg.jp/308836.htm";
const TOTTORI_PAGE = "https://www.pref.tottori.lg.jp/305500.htm";
const HINOGAWA_RULES = "https://www.pref.tottori.lg.jp/secure/1333357/hino-r7-10-1-all.pdf";

export const CHUGOKU_COOPS: InlandFisheryCoop[] = [
  // ── 岡山県 ──
  {
    id: "asahigawa-nanbu",
    name: "旭川南部漁業協同組合",
    shortName: "旭川南部漁協",
    prefecture: "岡山県",
    officialUrl: ASAHIGAWA_NANBU,
    jurisdiction: {
      text: "岡山市の中心部の京橋から、上流の旭川ダムまでの旭川と、宇甘川などの支流。",
      source: ASAHIGAWA_NANBU,
    },
    fees: [
      { label: "アユ・ウナギ 日券", price: "3,000円", note: "年券は10,000円", source: ASAHIGAWA_NANBU },
      { label: "コイ 日券", price: "1,500円", note: "年券は6,000円", source: ASAHIGAWA_NANBU },
      { label: "そのほかの魚 日券", price: "500円", note: "年券は3,000円", source: ASAHIGAWA_NANBU },
    ],
    seasons: [{ fish: "アユ（竿釣）", period: "6/1の朝5時〜11/30", source: ASAHIGAWA_NANBU }],
    rules: [
      { text: "建部町川口・八幡橋・幸福橋のあたりに、アユの友釣専用区がある", source: ASAHIGAWA_NANBU },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "yubara",
    name: "湯原漁業協同組合",
    shortName: "湯原漁協",
    prefecture: "岡山県",
    officialUrl: OKAYAMA_COOPS,
    jurisdiction: {
      text: "真庭市の旧湯原町と旧美甘村の旭川と支流。湯原湖を含む。",
      source: OKAYAMA_RIGHTS,
    },
    fees: [],
    seasons: [],
    rules: [
      { text: "漁業権がある魚は、アユ・アマゴ・ニジマス・ウナギ・コイ・ハエ。解禁日と禁止区域は漁協（電話 0867-62-2273）で確認", source: OKAYAMA_LIST },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "asahigawa-kita",
    name: "旭川北漁業協同組合",
    shortName: "旭川北漁協",
    prefecture: "岡山県",
    officialUrl: ASAHIGAWA_KITA,
    jurisdiction: {
      text: "真庭市蒜山地域の旭川の上流と、植杉川・津黒川などの支流。",
      source: OKAYAMA_RIGHTS,
    },
    fees: [],
    seasons: [
      { fish: "アマゴ", period: "3/1〜8/31", source: ASAHIGAWA_KITA },
      { fish: "アユ", period: "7/1より後の、漁協が決める日〜12/31", source: ASAHIGAWA_KITA },
      { fish: "コイ・ウナギ・ハエ・ニジマス", period: "1年中", source: ASAHIGAWA_KITA },
    ],
    rules: [
      { text: "遊漁券は釣り方で等級が分かれる（1日券は2,500円・5,000円・10,000円）。どの券がいるかは漁協で確認", source: ASAHIGAWA_KITA },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "takahashigawa",
    name: "高梁川漁業協同組合",
    shortName: "高梁川漁協",
    prefecture: "岡山県",
    officialUrl: "https://takahashigawa.jp/about/index.html",
    jurisdiction: {
      text: "倉敷市玉島上成の防潮堤（潮止めの堰）から上流の、倉敷市・総社市・高梁市の高梁川と支流（成羽町・川上町・備中町は除く）。",
      source: OKAYAMA_RIGHTS,
    },
    fees: [
      { label: "アユ 日券", price: "1,700円", note: "年券は8,000円", source: TAKAHASHIGAWA_FEES },
      { label: "アユのほかの竿釣り 日券", price: "400円", note: "年券は1,700円", source: TAKAHASHIGAWA_FEES },
    ],
    seasons: [{ fish: "アユ", period: "6/15〜12/31のうち、漁協が毎年決める期間", source: TAKAHASHIGAWA_CLOSED }],
    rules: [
      { text: "総社市の湛井堰の上流100m・下流100mは、3/1〜10/31がすべての魚の釣り禁止", source: TAKAHASHIGAWA_CLOSED },
      { text: "倉敷市酒津の八ケ郷用水の堰から下流1,000mは、10/1〜10/31がすべての魚の釣り禁止", source: TAKAHASHIGAWA_CLOSED },
      { text: "倉敷市玉島上成の潮止めの堰から上流250mは、10/1〜10/31がすべての魚の釣り禁止", source: TAKAHASHIGAWA_CLOSED },
      { text: "倉敷大橋の上流220m・下流350mは、10/1〜10/31がアユ禁止", source: TAKAHASHIGAWA_CLOSED },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "niimi",
    name: "新見漁業協同組合",
    shortName: "新見漁協",
    prefecture: "岡山県",
    officialUrl: OKAYAMA_COOPS,
    jurisdiction: { text: "新見市の高梁川の上流と、本郷川・高瀬川などの支流。", source: OKAYAMA_RIGHTS },
    fees: [],
    seasons: [],
    rules: [
      { text: "漁業権がある魚は、アユ・アマゴ・ウナギ・ハエ・ワカサギ。解禁日と禁止区域は漁協（電話 0867-72-2570）で確認", source: OKAYAMA_LIST },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 広島県 ──
  {
    id: "hiroshima-shi",
    name: "広島市内水面漁業協同組合",
    shortName: "広島市内水面漁協",
    prefecture: "広島県",
    officialUrl: HIROSHIMA_CITY_RULES,
    jurisdiction: {
      text: "東区牛田新町の祇園新橋の少し下流から下流の、旧太田川（本川）・天満川・元安川・京橋川・猿猴川。それぞれの川の河口に近い区間は除く。",
      source: HIROSHIMA_RIGHTS,
    },
    fees: [
      { label: "アユ 日券", price: "500円", note: "年券は2,500円", source: HIROSHIMA_CITY_RULES },
      { label: "コイ・フナ 日券", price: "200円", note: "年券は1,000円", source: HIROSHIMA_CITY_RULES },
    ],
    seasons: [{ fish: "アユ", period: "6/1〜11/30のうち、漁協が決める期間", source: HIROSHIMA_CITY_RULES }],
    rules: [
      { text: "竿は1人1本まで。現場で払うと300円高くなる", source: HIROSHIMA_CITY_RULES },
      { text: "全長制限: コイ15cm、フナ6cm、ウナギ30cm（以下は採捕禁止）", source: HIROSHIMA_CITY_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "gonokawa-miyoshi",
    name: "江の川漁業協同組合",
    shortName: "江の川漁協",
    prefecture: "広島県",
    officialUrl: GONOKAWA_RULES,
    jurisdiction: {
      text: "安芸高田市甲田町と吉田町の境のあたりから、三次市作木町の両国橋までの江の川と、馬洗川・上下川などの支流。",
      source: HIROSHIMA_RIGHTS,
    },
    fees: [
      { label: "アユ（友釣・ルアー） 日券", price: "2,500円", note: "2日間使える。年券は8,000円", source: GONOKAWA_RULES },
      { label: "マス類 日券", price: "1,500円", note: "2日間使える。年券は4,500円", source: GONOKAWA_RULES },
      { label: "コイ（投釣） 日券", price: "1,500円", note: "2日間使える。年券は4,500円", source: GONOKAWA_RULES },
      { label: "フナ・ハヤ（竿釣） 日券", price: "300円", note: "2日間使える。年券は1,000円", source: GONOKAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "5/20〜11/30のうち、漁協が決める解禁日〜11/30", source: GONOKAWA_RULES },
      { fish: "マス類", period: "3/1〜8/31のうち、漁協が決める解禁日〜8/31", source: GONOKAWA_RULES },
      { fish: "コイ・フナ・ハヤ", period: "1年中", source: GONOKAWA_RULES },
    ],
    rules: [
      { text: "南畑敷頭首工（馬洗川）の上流30m〜下流70mは、1年中すべての釣りが禁止", source: GONOKAWA_RULES },
      { text: "三次市粟屋町の江の川（長谷川の合流点〜中国電力の導水路の排砂門）は、1年中すべての釣りが禁止", source: GONOKAWA_RULES },
      { text: "灰塚ダムの上流1,000m〜下流240mなど、1年中禁止の区域がほかにもある", source: GONOKAWA_RULES },
      { text: "山根川尻〜両国橋は、10/25〜11/30がアユ禁止", source: GONOKAWA_RULES },
      { text: "現場で払うと500円高くなる", source: GONOKAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "saijogawa",
    name: "西城川漁業協同組合",
    shortName: "西城川漁協",
    prefecture: "広島県",
    officialUrl: SAIJOGAWA_RULES,
    jurisdiction: {
      text: "萩川との合流点から上流の、庄原市の西城川と、比和川・大屋川などの支流。",
      source: HIROSHIMA_RIGHTS,
    },
    fees: [
      { label: "アユ 日券", price: "3,000円", note: "税別。年券は9,000円", source: SAIJOGAWA_RULES },
      { label: "アマゴ・ヤマメ・コイ・ウナギ 日券", price: "3,000円", note: "税別。年券は5,000円", source: SAIJOGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜11/30のうち、漁協が決める解禁日〜11/30", source: SAIJOGAWA_RULES },
      { fish: "マス類（アマゴなど）", period: "4/1〜8/31のうち、漁協が決める解禁日〜8/31", source: SAIJOGAWA_RULES },
      { fish: "コイ・ウナギ", period: "1年中", source: SAIJOGAWA_RULES },
    ],
    rules: [
      { text: "小鳥原川との合流点〜古谷橋の西城川は、9/1〜翌年のマス解禁日がすべての釣り禁止", source: SAIJOGAWA_RULES },
      { text: "小鳥原川・六の原川・熊野川・大屋川・川北川・古頃川・比和川にも、同じ期間の禁止区間がある", source: SAIJOGAWA_RULES },
      { text: "現場で払うと500円高くなる", source: SAIJOGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ashidagawa-fukuyama",
    name: "福山市芦田川漁業協同組合",
    shortName: "福山市芦田川漁協",
    prefecture: "広島県",
    officialUrl: ASHIDAGAWA_RULES,
    jurisdiction: {
      text: "福山市芦田町の福戸橋から、水呑町の小水呑橋のあたりまでの芦田川。瀬戸川の下流も含む。",
      source: HIROSHIMA_RIGHTS,
    },
    fees: [
      { label: "フナ・ウナギ（竿釣） 日券", price: "600円", note: "年券は3,000円", source: ASHIDAGAWA_RULES },
      { label: "フナ・ウナギ（船を使う） 日券", price: "1,200円", note: "年券は8,400円", source: ASHIDAGAWA_RULES },
    ],
    seasons: [],
    rules: [{ text: "漁業権がある魚は、フナとウナギ", source: ASHIDAGAWA_RULES }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 山口県 ──
  {
    id: "nishikigawa",
    name: "錦川漁業協同組合",
    shortName: "錦川漁協",
    prefecture: "山口県",
    officialUrl: YAMAGUCHI_RULES_LIST,
    jurisdiction: {
      text: "周南市金峰の発電所の堰堤から、岩国市の門前川・今津川の河口のあたりまでの錦川と支流。",
      source: YAMAGUCHI_RIGHTS,
    },
    fees: [],
    seasons: [],
    rules: [
      { text: "漁業権がある魚は、アユ・ウナギ・コイ・ハヤ・フナ・マス類。解禁日と禁止区域は、漁協の遊漁規則で確認", source: YAMAGUCHI_RIGHTS },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 島根県 ──
  {
    id: "hiikawa",
    name: "斐伊川漁業協同組合",
    shortName: "斐伊川漁協",
    prefecture: "島根県",
    officialUrl: "https://www.hiikawafish.jp/",
    jurisdiction: {
      text: "赤川との合流点のあたり（出雲市上島町）から上流の斐伊川と、三刀屋川などの支流。",
      source: SHIMANE_RIGHTS,
    },
    fees: [
      { label: "アユ 日券", price: "1,500円", note: "年券は7,000円", source: HIIKAWA_FEES },
      { label: "ヤマメ・ゴギ 日券", price: "1,500円", note: "年券は7,000円", source: HIIKAWA_FEES },
      { label: "ウナギ・コイ・ウグイ・フナ 日券", price: "800円", note: "年券は4,000円", source: HIIKAWA_FEES },
    ],
    seasons: [
      { fish: "アユ", period: "7/1の正午〜12/31", source: HIIKAWA_FEES },
      { fish: "ヤマメ・ゴギ", period: "3/1〜8/31", source: HIIKAWA_FEES },
      { fish: "ウナギ・コイ・ウグイ・フナ", period: "1年中", source: HIIKAWA_FEES },
    ],
    rules: [
      { text: "三沢堰堤・三成発電所の堰堤・平田堰堤・西日登の大島の堰など、堰の上下に1年中禁止の区域がある", source: HIIKAWA_MAP },
      { text: "木次町木次の久野川（木次橋から上流500m）は禁漁区", source: HIIKAWA_MAP },
      { text: "里熊大橋から上流300mは、10/1〜10/31がすべての釣り禁止", source: HIIKAWA_MAP },
      { text: "現場で払うと500円高くなる", source: HIIKAWA_FEES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "takatsugawa",
    name: "高津川漁業協同組合",
    shortName: "高津川漁協",
    prefecture: "島根県",
    officialUrl: TAKATSUGAWA,
    jurisdiction: {
      text: "益田市中島町と高津七丁目を結ぶ線から上流の高津川と、津和野川などの支流。",
      source: SHIMANE_RIGHTS,
    },
    fees: [
      { label: "アユ・渓流魚・ウナギなど 日券", price: "3,200円", note: "年券は12,700円", source: TAKATSUGAWA_INFO },
      { label: "渓流魚（ヤマメ・ゴギなど） 日券", price: "2,200円", note: "年券は6,400円。3/1〜8/31だけ", source: TAKATSUGAWA_INFO },
      { label: "コイ・オイカワ 日券", price: "600円", note: "年券は1,600円", source: TAKATSUGAWA_INFO },
    ],
    seasons: [
      { fish: "アユ（竿釣）", period: "2026年は5/27の朝5時解禁。9/30まで", source: TAKATSUGAWA },
      { fish: "渓流魚", period: "3/1〜8/31", source: TAKATSUGAWA },
    ],
    rules: [
      { text: "川の全域が、10/11〜11/30はすべての魚の釣り禁止（2026年は10/1から）", source: TAKATSUGAWA_GUIDE },
      { text: "西益田大橋〜飯田吊橋は、10/6〜11/30がすべての釣り禁止", source: TAKATSUGAWA_GUIDE },
      { text: "橋の上と公道からの釣りは禁止", source: TAKATSUGAWA },
      { text: "アユの友釣専用区では、ルアー・餌釣り・渓流釣りはできない", source: TAKATSUGAWA },
      { text: "現場で払うと1,000円高くなる", source: TAKATSUGAWA_INFO },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 鳥取県 ──
  {
    id: "hinogawa-tottori",
    name: "日野川水系漁業協同組合",
    shortName: "日野川水系漁協",
    prefecture: "鳥取県",
    officialUrl: TOTTORI_RULES_LIST,
    jurisdiction: { text: "日野川と支流（内共第3号）。", source: TOTTORI_RULES_LIST },
    fees: [
      { label: "アユ・コイ 日券", price: "3,300円", note: "年券は9,000円", source: HINOGAWA_RULES },
      { label: "ヤマメ・アマゴ・イワナ・ニジマス 日券", price: "3,300円", note: "年券は6,000円", source: HINOGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜9/25と11/1〜翌1/31のうち、漁協が決める期間", source: HINOGAWA_RULES },
      { fish: "ヤマメ・アマゴ・イワナ・ニジマス", period: "3/1〜9/30", source: HINOGAWA_RULES },
      { fish: "コイ・ウナギ", period: "1年中", source: HINOGAWA_RULES },
    ],
    rules: [
      { text: "米子市皆生の河口、古豊千・観音寺の堰のまわり、江府町の堰のまわりなどに、禁止の区域がある", source: HINOGAWA_RULES },
      { text: "全長制限: コイ・ヤマメ・アマゴ・イワナ・ニジマス15cm、ウナギ30cm（以下は採捕禁止）", source: HINOGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "koyamaike",
    name: "湖山池漁業協同組合",
    shortName: "湖山池漁協",
    prefecture: "鳥取県",
    officialUrl: TOTTORI_RULES_LIST,
    jurisdiction: { text: "鳥取市の湖山池（内共第4号）。", source: TOTTORI_RULES_LIST },
    fees: [],
    seasons: [],
    rules: [
      { text: "漁業権がある魚は、コイ・フナ・ウナギ・ワカサギ・シラウオ・エビ。釣るには漁協に遊漁料を払う", source: TOTTORI_PAGE },
      { text: "しじみは、とってはいけない", source: TOTTORI_PAGE },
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

const ASAHIGAWA_MOUTH = outside(
  "旭川の漁業権の区域は、岡山市の京橋・小橋から上流です。それより下流の河口は、区域に入りません。京橋から上流でアユやウナギ、コイを釣るときは、旭川南部漁協の遊漁券がいります。",
  OKAYAMA_RIGHTS,
);
const OTAGAWA_HOUSUIRO = outside(
  "広島市内水面漁協の漁業権は、大芝橋のあたりで分かれる旧太田川と、天満川・元安川・京橋川・猿猴川にあります。放水路の側は、区域に入っていません。",
  HIROSHIMA_RIGHTS,
);
const SHINJIKO = outside(
  "島根県は、宍道湖には遊漁規則がないので、遊漁券なしで釣りができると案内しています。しじみはとれません。ウナギは1/1〜3/31が禁止です。",
  SHIMANE_PAGE,
);
const NAKAUMI = outside(
  "中海は、島根県の漁業調整規則で海としてあつかわれ、川や湖の漁協の漁業権はありません。釣りのきまりは海と同じです。",
  SHIMANE_REGULATION,
);
const NISHIKIGAWA = link(
  "nishikigawa",
  "周南市金峰〜岩国市の河口の錦川は、錦川漁協の区域（内共第2号）",
  YAMAGUCHI_RIGHTS,
  "錦川には、玖北漁協・三須漁協・錦川上流漁協の区域もあり、遊漁券は別です。",
);
const TAKATSUGAWA_CLOSED = "10/11〜11/30（2026年は10/1から）は、川の全域で、すべての魚の釣りが禁止です。";

export const CHUGOKU_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  // ── 岡山県 ──
  "asahikawa-river-okayama": link(
    "yubara",
    "真庭市湯原温泉の旭川は、旧湯原町を管轄する湯原漁協の区域（内共第9号）",
    OKAYAMA_RIGHTS,
    "旭川は場所で漁協が変わります。蒜山は旭川北漁協、真庭市の勝山のあたりは旭川中央漁協、旭川ダムから下流は旭川南部漁協です。",
  ),
  "okayama-asahikawa-hiruzen-stream": link("asahigawa-kita", "真庭市蒜山の旭川は、旭川北漁協の区域（内共第10号）", OKAYAMA_RIGHTS),
  "asahikawa-lower-unagi": link(
    "asahigawa-nanbu",
    "京橋から上流の旭川は、旭川南部漁協の区域（内共第7号）",
    OKAYAMA_RIGHTS,
    "京橋・小橋から下流は、区域の外です。",
  ),
  "okayama-asahigawa-kakou": ASAHIGAWA_MOUTH,
  "asahigawa-kakou-okayama-w6": ASAHIGAWA_MOUTH,
  "yoshiigawa-kakou": outside(
    "吉井川の漁業権の区域は、岡山市東区西大寺の旧永安橋から上流です。それより下流の河口は、区域に入りません。旧永安橋から上流でアユやウナギ、コイを釣るときは、吉井川南部漁協の遊漁券がいります。",
    OKAYAMA_RIGHTS,
  ),
  "takahashigawa-kakou-w6": outside(
    "高梁川の漁業権の区域は、倉敷市玉島上成の潮止めの堰から上流です。それより下流の河口は、区域に入りません。堰から上流250mは、10/1〜10/31がすべての魚の釣り禁止です。",
    OKAYAMA_RIGHTS,
  ),
  "takahashigawa-lower-unagi": link(
    "takahashigawa",
    "総社市と倉敷市の高梁川は、玉島上成の潮止めの堰から上流を管轄する高梁川漁協の区域（内共第11号）",
    OKAYAMA_RIGHTS,
    "潮止めの堰から下流は、区域の外です。",
  ),
  "soja-takahashigawa": link("takahashigawa", "総社市の高梁川は、高梁川漁協の区域（内共第11号）", OKAYAMA_RIGHTS),
  "soja-takahashigawa-c8": link(
    "takahashigawa",
    "総社市の高梁川は、高梁川漁協の区域（内共第11号）",
    OKAYAMA_RIGHTS,
    "総社市の湛井堰の上流100m・下流100mは、3/1〜10/31がすべての魚の釣り禁止です。",
  ),
  "takahashigawa-upper-niimi": link(
    "niimi",
    "新見市の高梁川は、新見漁協の区域（内共第17号）",
    OKAYAMA_RIGHTS,
    "高梁市に入ると、高梁川漁協の区域です。",
  ),
  // ── 広島県 ──
  "otagawa-lower-unagi": link(
    "hiroshima-shi",
    "広島市の旧太田川・元安川・京橋川などは、広島市内水面漁協の区域（内水共第9号）",
    HIROSHIMA_RIGHTS,
    "それぞれの川の河口に近い区間と、太田川放水路は、区域の外です。",
  ),
  "hiroshima-otagawa-housui": OTAGAWA_HOUSUIRO,
  "otagawa-housui-kakou-hiroshima": OTAGAWA_HOUSUIRO,
  "otagawa-housui-w6": OTAGAWA_HOUSUIRO,
  "gonokawa-river-miyoshi": link(
    "gonokawa-miyoshi",
    "三次市の江の川と馬洗川は、江の川漁協の区域（内水共第40号）",
    HIROSHIMA_RIGHTS,
    "三次市作木町の両国橋から下流の島根県側は、別の漁協（江川漁協）の区域です。",
  ),
  "hiroshima-saijogawa-river": link(
    "saijogawa",
    "庄原市西城町の西城川は、西城川漁協の区域（内水共第38号・第39号）",
    HIROSHIMA_RIGHTS,
    "小鳥原川との合流点から古谷橋までは、9/1から翌年のマス解禁日まで、すべての釣りが禁止です。",
  ),
  "ashidagawa-river": link(
    "ashidagawa-fukuyama",
    "福山市の芦田川は、福戸橋〜小水呑橋を管轄する福山市芦田川漁協の区域（内水共第55号）",
    HIROSHIMA_RIGHTS,
    "福戸橋から上流の府中市などは、芦田川府中漁協の区域です。遊漁券は別です。",
  ),
  // ── 山口県 ──
  "nishikigawa-river": NISHIKIGAWA,
  "iwakuni-kintaikyo-kasen": NISHIKIGAWA,
  "iwakuni-kintaikyo-c8": NISHIKIGAWA,
  // ── 島根県 ──
  "shinjiko-lake": SHINJIKO,
  "shinjiko-seabass": SHINJIKO,
  "shinjiko-matsue-shinai": SHINJIKO,
  "shinji-ko-shimane": SHINJIKO,
  "shinjiko-higashi-w6": SHINJIKO,
  "shinjiko-matsue-w7": SHINJIKO,
  "matsue-nakaumi": NAKAUMI,
  "nakaumi-daikonshima-w7": NAKAUMI,
  "shimane-hiigawa-river": link(
    "hiikawa",
    "雲南市木次町の斐伊川は、出雲市上島町から上流を管轄する斐伊川漁協の区域（内共第2号）",
    SHIMANE_RIGHTS,
    "木次町には、里方の小原床止堰堤・平田堰堤・西日登の大島の堰のまわりと、木次橋から上流500mの久野川に、釣り禁止の区域があります。",
  ),
  "takatsugawa-river": link(
    "takatsugawa",
    "益田市の高津川は、中島町と高津七丁目を結ぶ線から上流を管轄する高津川漁協の区域（内共第9号）",
    SHIMANE_RIGHTS,
    `${TAKATSUGAWA_CLOSED}中島町と高津七丁目を結ぶ線から下流の河口は、区域の外です。`,
  ),
  "tsuwanogawa-shimane-w7": link(
    "takatsugawa",
    "津和野川は高津川の支流で、高津川漁協の区域（内共第9号）",
    SHIMANE_RIGHTS,
    TAKATSUGAWA_CLOSED,
  ),
  "masuda-takatsugawa-kakou-w7": outside(
    "高津川の漁業権の区域は、益田市中島町と高津七丁目を結ぶ線から上流です。それより下流の河口は、区域に入りません。線から上流では、10/11〜11/30（2026年は10/1から）がすべての魚の釣り禁止です。",
    SHIMANE_RIGHTS,
  ),
  // ── 鳥取県 ──
  "hinogawa-kakou-w7": link(
    "hinogawa-tottori",
    "日野川水系漁協の遊漁規則は、米子市皆生の河口のきまりも決めている（内共第3号）",
    HINOGAWA_RULES,
    "漁業権がある魚は、アユ・ヤマメ・イワナ・アマゴ・ニジマス・コイ・ウナギです。スズキやハゼだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "koyama-ike-w7": link(
    "koyamaike",
    "湖山池は、湖山池漁協の区域（内共第4号）",
    TOTTORI_RULES_LIST,
    "漁業権がある魚は、コイ・フナ・ウナギ・ワカサギ・シラウオ・エビです。スズキやハゼだけをねらうときの扱いと料金は、漁協に確認してください。",
  ),
};
