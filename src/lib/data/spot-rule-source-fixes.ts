import type { SpotRules } from "@/types";

/**
 * 「投げ釣り・ルアーは禁止」の登録と、紹介文・釣れる魚の釣り方が食い違っていた釣り場の修正表（2026-12-31 点検）。
 * 重複統合後の slug → 直す項目。spots.ts の applyRuleSourceFixes で適用する。
 *
 * 出典のない一括ルール（spots-rules-batch.ts）と本文のどちらが正しいかを1か所ずつ確かめた結果。
 * 登録が正しければ釣り方と本文を、登録が誤りなら rules を直す。
 *
 * - basis: 管理者・自治体のページで確かめたものは "official"、釣具店・釣り情報サイトだけのものは "unofficial"
 *   （unofficial は、誰が言っているかを otherRules に書く。rules.verifiedAt は付けない）
 * - methods: 魚種 slug → 新しい釣り方。"" は「釣り方は書かない」（代わりの釣り方を推測で埋めない）
 * - description: 本文の置き換え [元の文字列, 新しい文字列]
 * - otherRules に「投げ釣り…禁止」と書くと投げ釣り禁止として扱われる（spot-rule-consistency.ts）
 */
export interface RuleSourceFix {
  basis: "official" | "unofficial";
  methods?: Record<string, string>;
  rules?: Partial<SpotRules>;
  description?: [string, string][];
  sourceUrls: string[];
  /** 確認日 "YYYY-MM-DD" */
  confirmedAt: string;
}

const CONFIRMED = "2026-12-31";

// 八戸のまき餌禁止: 県の指示は「共同漁業権の漁場の全域」で、県の区域図で赤いのは八太郎北防波堤の沖と、
// 蕪島から鮫角灯台の南までの外海だけ。八戸港の中と白浜は塗られていない（2026-12-31に図を見て確認）。
// 蕪島堤防と鮫角灯台の磯は区域に接するか中にあるので、禁止の登録のまま
const HACHINOHE_SOURCES = [
  "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html",
  "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/R5-makiekinnshi-minatomachi.pdf",
  "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/tobu_samemati.pdf",
  "https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf",
];
const HACHINOHE_PORT_RULES = [
  "青森県の区域図では、八戸港の中はまき餌釣りの禁止区域に入っていません。禁止区域は八太郎北防波堤の沖と、蕪島から鮫角灯台にかけての海です。区域は毎年見直されるので、青森県の公式ページで確かめてください",
  "秋は、港の中でサケを狙うさお釣り・手釣りが禁止です（2026年は10月1日から12月31日）",
];
const HACHINOHE_SAKE_SOURCE = "https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf";

export const spotRuleSourceFixes: Record<string, RuleSourceFix> = {
  // 館山夕日桟橋: 館山市が上投げ・横投げを禁止。ちょい投げとルアーは下投げだけ可
  "tateyama-port": {
    basis: "official",
    methods: { kisu: "ちょい投げ", karei: "ちょい投げ" },
    rules: {
      maxRods: 2,
      verifiedAt: CONFIRMED,
      otherRules: [
        "投げ釣り（上投げ・横投げ）は禁止。ちょい投げは下投げに限り可（館山市）",
        "ルアー釣りは足元と下投げだけ",
        "コマセはカゴに入れたものだけ使える。まき餌やひしゃくでの散布は禁止",
        "歩道側と先端部での釣り、桟橋を降りての釣りは禁止",
        "竿は1人2本まで。手すりへの置き竿は禁止",
      ],
    },
    description: [["シロギスの投げ釣り", "シロギスのちょい投げ（下投げのみ）"]],
    sourceUrls: ["https://www.city.tateyama.chiba.jp/minato/page100352.html"],
    confirmedAt: CONFIRMED,
  },

  // 尼崎市立魚つり公園: 「危険な投げ釣り及びルアー釣りは禁止」。本文がルアーのシーバスを勧めていた
  "amagasaki-fishing-park": {
    basis: "official",
    methods: { suzuki: "", karei: "" },
    rules: { verifiedAt: CONFIRMED },
    description: [["秋はルアーでシーバス、テンヤでタチウオも狙える", "秋はテンヤでタチウオも狙える"]],
    sourceUrls: ["https://amagasaki-uoturikouen.com/guide.html"],
    confirmedAt: CONFIRMED,
  },

  // 市原市海づり施設: 「危険な投げ釣りは禁止」。ちょい投げは釣り情報サイトが可としている
  "ichihara-sea-fishing": {
    basis: "official",
    methods: { karei: "ちょい投げ" },
    rules: {
      verifiedAt: CONFIRMED,
      otherRules: [
        "危険な投げ釣りは禁止（施設の案内）。ちょい投げは可と、釣り情報サイトが伝えています",
        "竿は1人2本まで",
        "施設利用料が必要",
        "営業時間内のみ利用可",
      ],
    },
    sourceUrls: ["https://ichihara-umizuri.com/guide/", "https://tsurihack.com/2541"],
    confirmedAt: CONFIRMED,
  },

  // 金沢水際線緑地: 横浜市は「釣り竿を振ったり、仕掛けを投げる行為そのもの」を禁止している
  "kanazawa-suisaisen-ryokuchi": {
    basis: "official",
    methods: { mebaru: "", madako: "" },
    rules: { verifiedAt: CONFIRMED },
    sourceUrls: ["https://www.city.yokohama.lg.jp/kanko-bunka/minato/taikan/asobu/spot/kz-suisaisenryokuchi.html"],
    confirmedAt: CONFIRMED,
  },

  // 豊浜釣り桟橋: ちょい投げ・ルアーも含めて投げる釣りは禁止（釣具店と釣りサイト。公式は記載なし）
  "toyohama-fishing-pier": {
    basis: "unofficial",
    methods: { kisu: "", mebaru: "", suzuki: "", madai: "エサ釣り" },
    rules: {
      lureAllowed: false,
      otherRules: [
        "投げ釣りは、ちょい投げやルアーを投げる釣りも含めて禁止と、地元の釣具店が案内しています",
        "紀州釣り（ダンゴ釣り）も禁止と案内されています",
      ],
    },
    description: [
      ["5〜10月はちょい投げでキス、", ""],
      ["11〜4月はメバリングと季節ごとに狙いが変わります。", "11〜4月はメバルと季節ごとに狙いが変わります。投げ釣りは、ちょい投げやルアーも含めて禁止と、釣具店が案内しています。"],
    ],
    sourceUrls: ["https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=158", "https://deraturiblog.com/spot/toyohama-fishing-pier/"],
    confirmedAt: CONFIRMED,
  },

  // 舞鶴親海公園: 投げ釣り禁止（釣り場案内サイト2つ）。本文と釣り方だけが食い違っていた
  "maizuru-shinkai-park": {
    basis: "unofficial",
    methods: { kisu: "", karei: "" },
    description: [["アジ・サバのサビキ釣り、投げ釣りでキスやカレイ、ルアーで", "アジ・サバのサビキ釣りのほか、ルアーで"]],
    sourceUrls: ["https://kitakinki-turiba-navi.com/shinkai-park/", "http://fish.boy.jp/no-site/maizuru-tsurikouen.html"],
    confirmedAt: CONFIRMED,
  },

  // 鳴尾浜臨海公園: 利用者の禁止行為に「投げ釣りをすること」がある（釣りサイトの引用）
  "naruo-hama-rinkai": {
    basis: "unofficial",
    methods: { haze: "" },
    sourceUrls: ["https://tsurihack.com/1130/3", "https://www.fishing-shinnosuke.com/naruohama2021/"],
    confirmedAt: CONFIRMED,
  },

  // 野島公園: 公園前の護岸は投げ釣り禁止。下手投げは可（釣り情報サイト）
  "nojima-kouen-gogan": {
    basis: "unofficial",
    methods: { karei: "ちょい投げ" },
    rules: {
      otherRules: [
        "公園のキャンプ場・バーベキュー場前の護岸は投げ釣り禁止。ちょい投げ（下手投げ）は可と、釣り情報サイトが伝えています",
        "公園利用者に配慮すること",
      ],
    },
    sourceUrls: ["https://oretsuri.com/nojimakoen-hirakatawan", "https://jpcmap.com/fishing/map/kanagawa/kanazawaku/nojima-park"],
    confirmedAt: CONFIRMED,
  },

  // 東海ふ頭公園: 投げ釣りもルアーも禁止（釣り情報サイト2つ。東京都の案内には記載なし）
  "tokai-futo-kouen": {
    basis: "unofficial",
    methods: { suzuki: "", haze: "", karei: "" },
    rules: {
      lureAllowed: false,
      otherRules: [
        "投げ釣りとルアー釣りは禁止と、複数の釣り情報サイトが伝えています（都の案内では未確認）",
        "ゴミは必ず持ち帰り",
      ],
    },
    sourceUrls: ["https://turiba.tokyo/2019/12/01/toukaifutou-fishing/", "https://jpcmap.com/fishing/map/tokyo/keihinunga/tokai-futo-park"],
    confirmedAt: CONFIRMED,
  },

  // 常滑りんくう釣り護岸: 「投げ釣り禁止」の登録が誤り。釣具店は投げ釣りに向くと案内し、危ないのは空港連絡橋の方向だけ
  "tokoname-rinku-gogan": {
    basis: "unofficial",
    rules: {
      castingAllowed: true,
      otherRules: [
        "空港連絡橋（橋脚）の方向には投げないこと。オモリが車や電車に当たる危険があり、現地に注意の看板が出ています",
        "釣り護岸以外の場所での釣りは禁止",
        "ゴミは必ず持ち帰り",
      ],
    },
    sourceUrls: ["https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=195", "https://www.chitamaru.jp/art/4517/"],
    confirmedAt: CONFIRMED,
  },

  // 新居海釣公園: 「投げ釣り禁止」の根拠が見つからない。釣具店と釣り情報サイトは投げ釣り・ちょい投げを案内している
  "hamanako-arai-umizuri-koen": {
    basis: "unofficial",
    rules: { castingAllowed: true },
    sourceUrls: ["https://toukaiturigu.co.jp/field_araiumiduri/", "https://uosoku.com/home/tokai/shizuoka/suruga/ara/"],
    confirmedAt: CONFIRMED,
  },
  // 八戸港
  "hachinohe-kou": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: HACHINOHE_PORT_RULES,
    },
    description: [["ただし鮫町・白銀町・湊町など港を取り巻く地先は青森県海区漁業調整委員会指示で遊漁のまき餌釣りが禁止されているため、サビキ釣りやカゴ釣りは選べない。メタルジグ", "八戸港の中は、青森県のまき餌釣り禁止区域（八太郎北防波堤の沖と、蕪島から鮫角灯台にかけての海）には入っていない。メタルジグ"]],
    sourceUrls: [...HACHINOHE_SOURCES, HACHINOHE_SAKE_SOURCE],
    confirmedAt: CONFIRMED,
  },
  // 八戸港フェリーターミナル
  "hachinohe-ferry-terminal": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: HACHINOHE_PORT_RULES,
    },
    description: [["フェリーふ頭のある河原木地先は青森県海区漁業調整委員会指示により遊漁のまき餌釣りが禁止されているため、サビキ釣りやカゴ釣りは行えない。", "八戸港の中は、青森県のまき餌釣り禁止区域（八太郎北防波堤の沖と、蕪島から鮫角灯台にかけての海）には入っていない。"]],
    sourceUrls: [...HACHINOHE_SOURCES, HACHINOHE_SAKE_SOURCE],
    confirmedAt: CONFIRMED,
  },
  // 八戸港館鼻岸壁
  "hachinohe-tatehana-ganpeki": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: HACHINOHE_PORT_RULES,
    },
    description: [["館鼻のある湊町・新湊地先は青森県海区漁業調整委員会指示により遊漁のまき餌釣りが禁止されているため、サビキ釣りやカゴ釣りは行えない。", "八戸港の中は、青森県のまき餌釣り禁止区域（八太郎北防波堤の沖と、蕪島から鮫角灯台にかけての海）には入っていない。"]],
    sourceUrls: [...HACHINOHE_SOURCES, HACHINOHE_SAKE_SOURCE],
    confirmedAt: CONFIRMED,
  },
  // 八戸港中央埠頭
  "hachinohe-chuo-futo": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: HACHINOHE_PORT_RULES,
    },
    description: [["この一帯の地先は青森県海区漁業調整委員会指示により遊漁のまき餌釣りが禁止されているため、サビキ釣りやカゴ釣りは行えない。", "八戸港の中は、青森県のまき餌釣り禁止区域（八太郎北防波堤の沖と、蕪島から鮫角灯台にかけての海）には入っていない。"]],
    sourceUrls: [...HACHINOHE_SOURCES, HACHINOHE_SAKE_SOURCE],
    confirmedAt: CONFIRMED,
  },
  // 八戸新井田川河口
  "hachinohe-niidagawa-kakou": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: HACHINOHE_PORT_RULES,
    },
    description: [["河口が注ぐ八戸港内の湊町・新湊などの地先は青森県海区漁業調整委員会指示で遊漁のまき餌釣りが禁止されているため、海側へ移動して釣る場合はサビキ釣りやカゴ釣りが行えない点に注意したい。", "毎年秋は、河口と八戸港の中でサケを狙うさお釣りと手釣りが禁止される。"]],
    sourceUrls: [...HACHINOHE_SOURCES, HACHINOHE_SAKE_SOURCE],
    confirmedAt: CONFIRMED,
  },
  // 八戸港フェリーふ頭
  "hachinohe-ferry-futo": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: HACHINOHE_PORT_RULES,
    },
    description: [["所在地の河原木地先は青森県海区漁業調整委員会指示により遊漁のまき餌釣りが禁止されているため、サビキ釣りやカゴ釣りは行えない。", "八戸港の中は、青森県のまき餌釣り禁止区域（八太郎北防波堤の沖と、蕪島から鮫角灯台にかけての海）には入っていない。"]],
    sourceUrls: [...HACHINOHE_SOURCES, HACHINOHE_SAKE_SOURCE],
    confirmedAt: CONFIRMED,
  },
  // 白銀漁港
  "shirogane-gyokou": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: HACHINOHE_PORT_RULES,
    },
    description: [["白銀町地先は青森県海区漁業調整委員会指示により遊漁のまき餌釣りが全区域で禁止されているため、サビキ釣りやカゴ釣りは行えない。", "八戸港の中は、青森県のまき餌釣り禁止区域（八太郎北防波堤の沖と、蕪島から鮫角灯台にかけての海）には入っていない。"]],
    sourceUrls: [...HACHINOHE_SOURCES, HACHINOHE_SAKE_SOURCE],
    confirmedAt: CONFIRMED,
  },
  // 八戸港館鼻漁港
  "hachinohe-tatehana-gyokou6": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: HACHINOHE_PORT_RULES,
    },
    description: [["所在地の湊町地先は青森県海区漁業調整委員会指示により遊漁のまき餌釣りが全区域で禁止されているため、サビキ釣りやカゴ釣りは行えない点にだけ注意したい。", "八戸港の中は、青森県のまき餌釣り禁止区域（八太郎北防波堤の沖と、蕪島から鮫角灯台にかけての海）には入っていない。"]],
    sourceUrls: [...HACHINOHE_SOURCES, HACHINOHE_SAKE_SOURCE],
    confirmedAt: CONFIRMED,
  },
  // 八戸港白銀堤防
  "hachinohe-shirogane-breakwater-a10": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: HACHINOHE_PORT_RULES,
    },
    description: [["所在地の白銀町地先は青森県海区漁業調整委員会指示で遊漁のまき餌釣りが全区域禁止となっているため、サビキ釣りやカゴ釣りは使えない。", "八戸港の中は、青森県のまき餌釣り禁止区域（八太郎北防波堤の沖と、蕪島から鮫角灯台にかけての海）には入っていない。"]],
    sourceUrls: [...HACHINOHE_SOURCES, HACHINOHE_SAKE_SOURCE],
    confirmedAt: CONFIRMED,
  },
  // 八戸市白浜海岸
  "hachinohe-shirahama-beach-a12": {
    basis: "official",
    rules: {
      chumAllowed: true,
      verifiedAt: CONFIRMED,
      otherRules: ["青森県の区域図では、白浜はまき餌釣りの禁止区域に入っていません。禁止区域は蕪島から鮫角灯台にかけての海です。区域は毎年見直されるので、青森県の公式ページで確かめてください"],
    },
    description: [["所在地の鮫町地先は青森県海区漁業調整委員会指示により遊漁のまき餌釣りが禁止されているため、コマセを使う釣り方は選べないが、投げ釣り主体のこの浜では影響が小さい。", "青森県のまき餌釣り禁止区域は蕪島から鮫角灯台にかけての海で、県の区域図ではこの浜は入っていない。"]],
    sourceUrls: HACHINOHE_SOURCES,
    confirmedAt: CONFIRMED,
  },
};
