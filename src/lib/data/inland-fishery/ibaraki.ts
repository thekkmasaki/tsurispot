import type { InlandFisheryCoop, InlandFisheryFee, InlandFisherySpotLink } from "./types";

/**
 * 茨城県の内水面漁協と、霞ヶ浦・北浦の扱い（2026-12-31 確認）。
 * 出典: 茨城県報 号外第109号（令和5年12月28日。漁協ごとの遊漁規則）と、その後の変更（最後は令和8年9月17日。料金は変わっていない）、
 *       茨城県「内水面漁場計画」（漁業権16件の区域）、茨城県「川や湖沼で釣りなどをするには」（県内共通の料金と禁止区域）。
 *
 * 霞ヶ浦・北浦は、漁業法では内水面でなく海と同じ扱い（霞ケ浦北浦海区漁業調整委員会の説明）。県は「釣り対象に関わらず
 * 遊漁券の購入は不要」と案内しているので outside にし、代わりに守るきまりを書く。流れ込む川は、河口の橋や水門から上流が内水面。
 */

const VERIFIED = "2026-12-31";
const DOC = "https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/documents/";
const RULES = `${DOC}231228ibarakikennpou109gou.pdf`;
const PLAN = `${DOC}naisuigyojoukeikaku.pdf`;
/** 料金・禁止期間・禁止区域・県内水面漁連の電話番号がまとまっている県のページ */
const GUIDE = "https://www.pref.ibaraki.jp/koho/kurashi-qanda/kyoiku-bunka/yoka-recreation/kawa_kosyou.html";
const REGULATION = "https://www.pref.ibaraki.jp/somu/somu/hosei/cont/reiki_int/reiki_honbun/o400RG00002067.html";
const KASUMI_QA = "https://www.pref.ibaraki.jp/nourinsuisan/kasui/contents/tsuriqa.html";

const ALL_YEAR = "1/1〜12/31";
const SIZE_CARP_EEL = "全長制限: コイ15cm、ウナギ23cm（以下は採捕禁止）";
const RODS = "竿は3本まで。4本目からは1本につき200円の追加";
const FREE = "小学生以下と75歳以上は無料（アユ・ヤマメなどの券は別）";

/** 県内の漁業権の区域で共通に使える券（アユ・ヤマメ・イワナ・サクラマス以外） */
const sharedFees = (source: string): InlandFisheryFee[] => [
  { label: "アユ・ヤマメ・イワナ・サクラマス以外 年券", price: "6,000円", note: "県内のほかの漁協の区域でも使える", source },
  { label: "アユ・ヤマメ・イワナ・サクラマス以外 日券", price: "600円", note: "現場で払うと200円の追加", source },
];
const CARP_SEASON = { fish: "コイ", period: "6/11〜翌5/10", source: GUIDE };

export const IBARAKI_COOPS: InlandFisheryCoop[] = [
  {
    id: "ushikunuma",
    name: "牛久沼漁業協同組合",
    shortName: "牛久沼漁協",
    prefecture: "茨城県",
    officialUrl: GUIDE,
    jurisdiction: { text: "龍ケ崎市小通幸谷町の谷田川往還橋から上流の谷田川（牛久沼を含む）と、西谷田川・稲荷川。", source: PLAN },
    fees: sharedFees(RULES),
    seasons: [
      CARP_SEASON,
      { fish: "フナ・ウナギ・モツゴ・タナゴ・モロコ", period: ALL_YEAR, source: PLAN },
      { fish: "ワカサギ", period: "3/1〜4/30、7/21〜翌1/20", source: GUIDE },
    ],
    rules: [
      { text: "引っかけ釣りは1年中禁止の区域がある", source: RULES },
      { text: "全長制限（県のきまり）: コイ15cm、ウナギ23cm（以下は採捕禁止）", source: GUIDE },
      { text: RODS, source: RULES },
      { text: FREE, source: RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kokaigawa-4",
    name: "鬼怒小貝・関東・鬼怒利根・小貝川漁業協同組合（小貝川・茨内共第4号）",
    shortName: "小貝川の4漁協",
    prefecture: "茨城県",
    officialUrl: GUIDE,
    jurisdiction: {
      text: "利根町羽根野から栃木県境までの小貝川と、五行川・大谷川・糸繰川・八間堀川・中通川などの支流、つながる水路。4つの漁協に同じ区域の遊漁規則がある。",
      source: PLAN,
    },
    fees: sharedFees(RULES),
    seasons: [CARP_SEASON, { fish: "フナ・ウナギ・モツゴ・ドジョウ・ナマズ", period: ALL_YEAR, source: PLAN }],
    rules: [
      { text: "毛針釣りは3/1〜5/31が禁止の区域がある", source: RULES },
      { text: SIZE_CARP_EEL, source: RULES },
      { text: RODS, source: RULES },
      { text: FREE, source: GUIDE },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "sakuragawa-ibaraki",
    name: "桜川漁業協同組合・霞ヶ浦漁業協同組合（桜川・茨内共第12号）",
    shortName: "桜川漁協・霞ヶ浦漁協",
    prefecture: "茨城県",
    officialUrl: GUIDE,
    jurisdiction: { text: "土浦市の河口から上流の桜川と、その支流、土地改良区が管理する水路。2つの漁協に同じ区域の遊漁規則がある。", source: PLAN },
    fees: sharedFees(RULES),
    seasons: [
      CARP_SEASON,
      { fish: "フナ・ニゴイ・オイカワ・ハゼ", period: ALL_YEAR, source: PLAN },
      { fish: "ワカサギ", period: "3/1〜4/30、7/21〜翌1/20", source: GUIDE },
    ],
    rules: [
      { text: "放流のときに、しばらく釣りが禁止になることがある", source: RULES },
      { text: "全長制限: コイ15cm（以下は採捕禁止）", source: RULES },
      { text: RODS, source: RULES },
      { text: FREE, source: GUIDE },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nakagawa-ibaraki",
    name: "那珂川漁業協同組合・那珂川第一漁業協同組合（那珂川・茨内共第13号）",
    shortName: "那珂川漁協・那珂川第一漁協",
    prefecture: "茨城県",
    officialUrl: GUIDE,
    jurisdiction: { text: "那珂湊漁港のあたりの河口から栃木県境までの那珂川と、緒川などの支流（涸沼川を除く）。", source: PLAN },
    fees: [
      ...sharedFees(RULES),
      { label: "アユ・ヤマメ 年券", price: "10,000円", source: RULES },
      { label: "アユ・ヤマメ 日券", price: "2,000円", note: "アユの券を現場で払うと1,000円の追加", source: RULES },
      { label: "サクラマス 日券", price: "2,000円", note: "年券は5,000円。那珂川第一漁協の券は日券1,500円・年券4,000円", source: RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜12/31（緒川・藤井川は7/1から）", source: RULES },
      { fish: "ヤマメ", period: "4/1〜9/30", source: RULES },
      { fish: "サクラマス", period: "3/1〜4/30", source: RULES },
      CARP_SEASON,
      { fish: "フナ・ウナギ・ニゴイ・オイカワ・ボラ・カジカ", period: ALL_YEAR, source: RULES },
      { fish: "ハゼ", period: `${ALL_YEAR}（ひたちなか市・水戸市の一部の区域は12/1〜翌4/30が禁止）`, source: RULES },
    ],
    rules: [
      { text: "水戸市渡里町と田谷町の間の本流に、1年中、すべての魚が禁止の区域がある", source: RULES },
      { text: "水戸市田谷町から上流の那珂川と支流は、10/1・10/10・10/20・10/30・11/10の午前6時から翌日の午前6時まで、すべての魚の釣りが禁止", source: RULES },
      { text: "小場江せき（常陸大宮市三美）の上流50m〜下流100mは、1年中禁止", source: REGULATION },
      { text: "サケは1年中、とってはいけない", source: GUIDE },
      { text: "全長制限: コイ15cm、ウナギ23cm、ヤマメ15cm、サクラマス25cm（以下は採捕禁止）", source: RULES },
      { text: "アユ・ヤマメ・サクラマスの竿は1本まで。サクラマスは長さ4m以下の竿と、シングルフックのソフトルアーだけ", source: GUIDE },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "oohinuma",
    name: "大涸沼漁業協同組合",
    shortName: "大涸沼漁協",
    prefecture: "茨城県",
    officialUrl: "https://oohinumagyokyo.jp",
    jurisdiction: { text: "水戸市川又町の東の端から上流の涸沼川（涸沼を含む）と、その支流。", source: PLAN },
    fees: sharedFees(RULES),
    seasons: [
      CARP_SEASON,
      { fish: "ハゼ・ボラ・フナ・ウグイ・ウナギ", period: ALL_YEAR, source: RULES },
      { fish: "アユ", period: "6/1〜12/31", source: RULES },
      { fish: "ワカサギ", period: "3/1〜4/30、7/21〜翌1/20", source: RULES },
    ],
    rules: [
      { text: "岸からのリール竿の釣りは、糸の長さ10m以内という決まりがある。くわしくは漁協に確認", source: RULES },
      { text: "シジミには漁協の漁業権があるので、とってはいけない（漁協が開放する区域を除く）", source: GUIDE },
      { text: SIZE_CARP_EEL, source: RULES },
      { text: RODS, source: RULES },
      { text: FREE, source: RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kujigawa",
    name: "久慈川漁業協同組合",
    shortName: "久慈川漁協",
    prefecture: "茨城県",
    officialUrl: GUIDE,
    jurisdiction: { text: "日立市留町と東海村豊岡を結ぶ線から福島県境までの久慈川と、山田川・里川などの支流（竜神ダムより上流の竜神川を除く）。", source: PLAN },
    fees: [
      ...sharedFees(RULES),
      { label: "アユ・ヤマメ・イワナ 年券", price: "10,000円", source: RULES },
      { label: "アユ・ヤマメ・イワナ 日券", price: "2,000円", note: "現場で払うと2,000円の追加", source: RULES },
      { label: "サクラマス 日券", price: "2,000円", note: "年券は5,000円", source: RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜12/31（支流は7/1から）", source: RULES },
      { fish: "ヤマメ・イワナ", period: "4/1〜9/30", source: RULES },
      { fish: "サクラマス", period: "3/1〜4/30", source: RULES },
      CARP_SEASON,
      { fish: "フナ・ウナギ・ウグイ・オイカワ・ハゼ", period: ALL_YEAR, source: PLAN },
    ],
    rules: [
      { text: "1年中禁止の区域あり: 岩崎せきの上流300m〜小貫橋、里川の田渡せき・里の宮せきの上下流500m、八溝川の門の井橋〜桜井橋", source: REGULATION },
      { text: "常陸大宮市の保護水面は、9/20〜11/30が禁止。辰の口せきの上下流600mは、12/1〜翌9/19が禁止", source: REGULATION },
      { text: "サケは1年中、とってはいけない", source: GUIDE },
      { text: "全長制限: コイ・ヤマメ・イワナ15cm、ウナギ23cm、サクラマス25cm（以下は採捕禁止）", source: RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ookitagawa",
    name: "大北川漁業協同組合",
    shortName: "大北川漁協",
    prefecture: "茨城県",
    officialUrl: GUIDE,
    jurisdiction: { text: "北茨城市磯原町から上流の大北川と、花園川などの支流、つながる水路。", source: PLAN },
    fees: [
      { label: "アユ・ヤマメ・イワナ 年券", price: "10,000円", source: RULES },
      { label: "アユ・ヤマメ・イワナ 日券", price: "2,000円", note: "現場で払うと200円の追加", source: RULES },
      ...sharedFees(RULES),
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: "4/1〜9/30", source: RULES },
      { fish: "アユ", period: "6/1〜12/31（9/25〜10/24は禁止の区域がある）", source: RULES },
      { fish: "フナ・ウナギ・ウグイ・ハゼ", period: ALL_YEAR, source: RULES },
    ],
    rules: [
      { text: "花園川の1年中禁止の区域: 花園の花吉橋〜花園橋、上小津田の地切せき（浄蓮寺せき）の上下流50m、車の伊豆堂せきの上下流50m", source: REGULATION },
      { text: "大北川の大塚せき（石岡）の上流30m〜下流50mは、1年中禁止", source: REGULATION },
      { text: "ルアー釣りとコロガシ釣りは、時期によって区域が決まっている", source: RULES },
      { text: "全長制限: コイ・フナ・ヤマメ・イワナ15cm、ウナギ23cm、ウグイ・アユ10cm、ハゼ・ワカサギ7cm（以下は採捕禁止）", source: RULES },
      { text: "アユ・ヤマメ・イワナの竿は1本まで", source: RULES },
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
const outside = (text: string, source: string): InlandFisherySpotLink => ({ outside: true, reason: { text, source } });

const kasumi = (place = ""): InlandFisherySpotLink =>
  outside(
    `霞ヶ浦と北浦は、法律では海と同じ扱いの湖です。どの魚をねらうときも、遊漁券はいりません。まき餌釣りは禁止です。県が決めた保護水面と禁止区域では、1年中、魚をとれません（標柱・看板・点滅するブイが目印）。${place}コイは5/11〜6/10、ワカサギは1/21〜2月末と5/1〜7/20が禁漁です。流れ込む川には、遊漁券がいる川があります。`,
    KASUMI_QA,
  );
const KASUMI = kasumi();
const TSUCHIURA_PORT = kasumi("土浦港は、管理者が釣りか立入りを禁止しているか、控えるように求めている場所です。");
const CANAL = outside(
  "茨城県の内水面の漁業権16件に、このあたりの用水路は入っていません。霞ヶ浦と北浦の湖の中も、遊漁券はいりません。水路は農業のための施設です。管理者の表示に従ってください。",
  PLAN,
);

const USHIKUNUMA = link("ushikunuma", "牛久沼は、牛久沼漁協の区域（茨内共第3号）");
const KOKAIGAWA = link("kokaigawa-4", "小貝川は、栃木県境までが4漁協の区域（茨内共第4号）", "常総市上蛇町とつくば市上郷の、小貝川の廃川は区域に入りません。");
const HINUMA = link("oohinuma", "涸沼と涸沼川は、大涸沼漁協の区域（茨内共第14号）", "ハゼ・ボラ・ウナギも対象の魚です。シーバスだけをねらうときの扱いは、漁協に確認してください。");
const NAKAGAWA_MOUTH = link(
  "nakagawa-ibaraki",
  "那珂川は、那珂湊漁港のあたりの河口から上流が、2つの漁協の区域（茨内共第13号）",
  "ハゼとボラも対象の魚です。ハゼは、12/1〜翌4/30が禁止の区域があります。シーバスだけをねらうときの扱いは、漁協に確認してください。",
);
const HANAZONO = link(
  "ookitagawa",
  "花園川は大北川の支流で、大北川漁協の区域（茨内共第17号）",
  "花園の花吉橋から花園橋までは、1年中、すべての魚が禁止です。",
);
const TONE_MOUTH = outside(
  "神栖市波崎と矢田部の利根川にある漁業権は、カキ・アサリ・ハマグリなどの貝だけで、魚は入っていません。貝はとらないでください。利根川河口堰の上下流110mは、1年中、魚をとれません。",
  PLAN,
);

/**
 * 対応づけていないもの
 * - ibaraki-nakagawa-daigo-stream: 名前は那珂川だが、大子町を流れるのは久慈川で、名前と場所が合わない
 * - tonegawa-kamisu-kakou-a12: 住所の大野原は、川の漁業権の区域（常陸川漁協）と、名前の「河口域」のどちらを指すか決められない
 * - mito-senbako-a13: 水戸市の案内に遊漁券のことが書かれていない
 * - kasumi-tanbo-dojou: 土浦市の水路で、桜川の漁業権に入る水路かどうか分からない
 */
export const IBARAKI_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "kasumigaura-tsuri": kasumi("かすみがうら市では、坂〜田伏の湖岸が保護水面、戸崎〜加茂と安食の湖岸が禁止区域です。"),
  "kasumigaura-ayumizaki-a12": kasumi("かすみがうら市では、坂〜田伏の湖岸が保護水面、戸崎〜加茂と安食の湖岸が禁止区域です。"),
  "kasumigaura-tsuchiura": kasumi("土浦港は、管理者が釣りか立入りを禁止しているか、控えるように求めています。"),
  "kasumigaura-tsuchiura6": TSUCHIURA_PORT,
  "tsuchiura-kou-kasumigaura-a12": TSUCHIURA_PORT,
  "kasumigaura-aso-gyokou-a12": kasumi("行方市麻生の湖岸には、禁止区域があります。船だまりは、管理者が釣りを禁止しているか、控えるように求めている場所があります。"),
  "ushibori-kasumigaura-a9": KASUMI,
  "omitama-kasumigaura-south-a13": KASUMI,
  "kitaura-tsuri6": KASUMI,
  "kitaura-hokota-a9": KASUMI,
  "kitaura-itako": kasumi("潮来市大生〜行方市宇崎の湖岸は、禁止区域です。"),
  "kitaura-namegata-asou-a13": kasumi("行方市では、天掛〜吉川の湖岸が保護水面、宇崎〜潮来市大生の湖岸が禁止区域です。"),
  "kitaura-itako-suigo-maekawa-a12": outside("茨城県の内水面の漁業権16件に、潮来市の前川は入っていません。霞ヶ浦と北浦の湖の中も、遊漁券はいりません。", PLAN),
  "kasumigaura-nishiura-tanago": CANAL,
  "kasumigaura-kitaura-tanago": CANAL,

  "ushikunuma-tsuri6": USHIKUNUMA,
  "ushikunuma-raigyo": USHIKUNUMA,
  "tsukuba-ushikunuma-west-a13": USHIKUNUMA,
  "kokaigawa-fishing": KOKAIGAWA,
  "kokaigawa-shimotsuma": KOKAIGAWA,
  "tsukuba-sakuragawa6": link("sakuragawa-ibaraki", "桜川市の桜川は、土浦市の河口から上流を受け持つ2つの漁協の区域（茨内共第12号）"),

  "hinuma-tsuri6": HINUMA,
  "hinuma-ooba-a9": HINUMA,
  "hinumagawa-kakou": HINUMA,
  "hinumagawa-onuki-a11": HINUMA,

  "nakagawa-lower-unagi": link(
    "nakagawa-ibaraki",
    "水戸市〜ひたちなか市の那珂川は、2つの漁協の区域（茨内共第13号）",
    "水戸市渡里町1042番地・田谷町4844番地1を結ぶ線と、渡里町795番地・田谷町5045番地1を結ぶ線の間の本流は、1年中、すべての魚が禁止です。",
  ),
  "nakagawa-naka-ibaraki": link(
    "nakagawa-ibaraki",
    "那珂市の那珂川は、2つの漁協の区域（茨内共第13号）",
    "水戸市田谷町から上流は、10/1・10/10・10/20・10/30・11/10の午前6時から翌日の午前6時まで、すべての魚の釣りが禁止です。",
  ),
  "nakagawa-kakou-ibaraki6": NAKAGAWA_MOUTH,
  "nakagawa-kakou-hitachinaka-a13": NAKAGAWA_MOUTH,

  "kujigawa-kakou": link(
    "kujigawa",
    "久慈川は、日立市留町と東海村豊岡を結ぶ線から上流が、久慈川漁協の区域（茨内共第15号）",
    "この線より海側は区域に入りません。ハゼとアユは対象の魚です。シーバスだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "hanazono-gawa-keikoku": HANAZONO,
  "hanazono-gawa-keiryu6": HANAZONO,

  "tonegawa-kakou-ibaraki6": TONE_MOUTH,
  "tonegawa-kamisu-kakou-a9": TONE_MOUTH,
};
