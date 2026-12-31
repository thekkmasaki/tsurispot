import type { FishingBan } from "@/types";
import { PREF_BAN_OVERRIDES } from "./spot-ban-pref";
import { AUDIT_1225_OVERRIDES } from "./spot-ban-audit-1225";
import { BENCHMARK_1226_OVERRIDES } from "./spot-ban-benchmark-1226";
import { RIVERS_1231_OVERRIDES } from "./spot-ban-rivers-1231";
import { RIVERS_TOCHIGI_TOKYO_OVERRIDES } from "./spot-ban-rivers-tochigi-tokyo";
import { RIVERS_GIFU_SHIGA_OVERRIDES } from "./spot-ban-rivers-gifu-shiga";
import { RIVERS_NAGANO_YAMANASHI_OVERRIDES } from "./spot-ban-rivers-nagano-yamanashi";
import { RIVERS_WEST_OVERRIDES } from "./spot-ban-rivers-west";
import { RIVERS_KINKI_OVERRIDES } from "./spot-ban-rivers-kinki";
import { RIVERS_KANTO_TOKAI_OVERRIDES } from "./spot-ban-rivers-kanto-tokai";
import { RIVERS_TOHOKU_S_OVERRIDES } from "./spot-ban-rivers-tohoku-s";
import { RIVERS_TOHOKU_N_OVERRIDES } from "./spot-ban-rivers-tohoku-n";

/**
 * 釣り禁止の監査結果（2026-11）。重複統合後の slug → 禁止情報。spots.ts の applyBanOverrides で適用する。
 *
 * 外部監査で「立入禁止・釣り禁止なのに通常の釣り場として掲載」と指摘された場所を、
 * 港湾管理者・自治体の公式ページで1件ずつ確認したものだけを載せる。
 * 2026-11-28 から、公式で裏が取れなくても具体的な二次情報があるものは basis: "unofficial" で載せる
 * （同じバナーに「未確認情報」と表示する。表示の統一）。根拠が見つからないものは載せない。
 *
 * - description: 本文を丸ごと差し替える（全面禁止で、元の本文が釣行を勧めているとき）
 * - notice: 元の本文の先頭に足す注記（一部禁止で、元の本文を残すとき）
 * - limitedAccess: 一部禁止のうち、釣りを認めている場所・時期が限られるか、掲載の住所や本文が指す場所
 *   そのものが禁止・自粛の対象のとき true。「初心者向け」「安全」の札と家族向けの案内を外す
 * - safetyNotes: 元の安全メモが決まりと食い違うときに差し替える
 */
export interface SpotBanOverride {
  fishingBan: FishingBan;
  description?: string;
  notice?: string;
  limitedAccess?: true;
  safetyNotes?: string[];
}

const CONFIRMED = "2026-11-21";

// ── 大阪港（大阪港湾局：大阪市港湾施設条例第10条に基づく立入禁止区域） ──
const OSAKA_PORT_BAN_URLS = [
  "https://www.city.osaka.lg.jp/port/page/0000062374.html",
  "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/fuzoku3.pdf",
  "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf",
];
const MAISHIMA: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "大阪港湾局は、舞洲地区護岸のうち外海側の消波ブロック（表テトラ）部分と北東護岸の大部分を、大阪市港湾施設条例に基づく立入禁止区域に指定しています。釣りができるのは、立入禁止としない区域とされている南護岸と北東護岸の一部だけです。救命胴衣の着用と、一人で釣りをしないことが求められています。",
    sourceUrls: OSAKA_PORT_BAN_URLS,
    confirmedAt: CONFIRMED,
  },
  notice:
    "※舞洲の護岸は、表テトラと北東護岸の大部分が立入禁止区域です（大阪港湾局）。釣りができるのは南護岸と北東護岸の一部の開放区間だけです。",
};

// ── 神戸港（神戸市：港湾管理者） ──
const KOBE_PORT_FISHING_URLS = [
  "https://www.city.kobe.lg.jp/a42810/kannrizimusho.html",
  "https://www.city.kobe.lg.jp/a42810/business/kowanjigyo/kobekukonishiryokuchi-tsuri.html",
];

// ── 南芦屋浜・南護岸（兵庫県・芦屋市のエリア分け） ──
const MINAMI_ASHIYA: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "兵庫県と芦屋市は、南芦屋浜の南護岸（約1.1km）を、釣りが「できるエリア」（東側）と「できないエリア」（西側）に分けて開放しています。開放は8時〜20時で、20時までに退出が必要です。ごみの不法投棄や釣りエサの悪臭が多い場合は閉鎖することがあるとしています。",
    sourceUrls: [
      "https://www.city.ashiya.lg.jp/gairoju/documents/minamigoganeria.pdf",
      "https://www.city.ashiya.lg.jp/gairoju/documents/kaihouzikannohenkou.pdf",
      "https://web.pref.hyogo.lg.jp/org/amagasakikokanri/documents/keiisaisyuu.pdf",
    ],
    confirmedAt: CONFIRMED,
  },
  notice:
    "※南芦屋浜の南護岸は、釣りができるのは東側の「釣りができるエリア」だけで、西側は釣り禁止です。開放は8時〜20時（兵庫県・芦屋市）。夜釣りはできません。",
};

// ── 小田原漁港（神奈川県西部漁港事務所） ──
const ODAWARA: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "神奈川県西部漁港事務所は、小田原漁港の消波ブロック（テトラポッド等）の上を全面的に、海面から高さのある防波堤の一部と蓄養生簀の周辺を立入禁止としています。立入禁止の場所に入るのは軽犯罪法違反になるおそれがあります。また本港の1号防波堤付近など図示した場所では投げ釣りが禁止されています（投げ釣り以外の釣りは従来どおり可能）。",
    sourceUrls: [
      "https://www.pref.kanagawa.jp/docs/s3w/2020/00-submenu/03.html",
      "https://www.pref.kanagawa.jp/docs/s3w/index.html",
      "https://www.pref.kanagawa.jp/documents/16616/nagetsurikinnshi_heimenzu.pdf",
    ],
    confirmedAt: CONFIRMED,
  },
  notice:
    "※小田原漁港は消波ブロックの上と防波堤の一部が立入禁止で、1号防波堤付近などでは投げ釣りも禁止されています（神奈川県西部漁港事務所）。釣りは立入禁止でない岸壁で、掲示に従ってください。",
};

// ── 横浜港（横浜市港湾局） ──
const YOKOHAMA_PORT_URLS = [
  "https://www.city.yokohama.lg.jp/city-info/yokohamashi/yokohamako/kkihon/kikikanri/seigen.html",
  "https://www.city.yokohama.lg.jp/city-info/yokohamashi/yokohamako/kkihon/kikikanri/seigen.files/0003_20250410.pdf",
];

// ── 博多港・須崎ふ頭（福岡市港湾空港局） ──
const HAKATA_SUZAKI: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "福岡市港湾空港局は、須崎ふ頭の一部の岸壁を国際船舶・港湾保安法に基づく制限区域にしており、正当な理由なく立ち入ることはできません。須崎ふ頭は穀物などを扱う物流拠点で、市は釣り場として案内していません。制限区域や立入禁止の表示がある場所には入らず、荷役作業の妨げにならないようにしてください。",
    sourceUrls: [
      "https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/hoan.html",
      "https://www.city.fukuoka.lg.jp/kowan/somu/hakata-port/futo_goannai.html",
    ],
    confirmedAt: CONFIRMED,
  },
  notice:
    "※須崎ふ頭の一部の岸壁は港湾保安上の制限区域で、立入禁止です（福岡市港湾空港局）。荷役中の物流拠点なので、立入禁止の表示がある場所には入らないでください。",
};

// ── 2026-11-21 一斉監査（全5,610件）の反映分。港湾管理者・県の公式ページで確認できた港だけ ──
// 監査で禁止と判定されたが公式で裏が取れなかったもの（名古屋港ガーデンふ頭）は載せない。
// 福浦岸壁・明石海峡大橋下の舞子側護岸は、運営者の確認（横浜市港湾局・神戸市の公表）を受けて 2026-11-21 に追加した。

/** 全面禁止の港をまとめて登録する。元の本文（釣行を勧める紹介文）は禁止の説明に差し替える */
function fullBanGroup(
  names: Record<string, string>,
  fishingBan: FishingBan,
  body: string
): Record<string, SpotBanOverride> {
  return Object.fromEntries(
    Object.entries(names).map(([slug, name]) => [slug, { fishingBan, description: `${name}。${body}` }])
  );
}

// 仙台塩釜港（宮城県仙台塩釜港湾事務所「仙台塩釜港内における釣りについて」2025-10-20 掲載）
const SENDAI_SHIOGAMA_URLS = ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html"];
const SENDAI_SHIOGAMA_FULL = fullBanGroup(
  {
    "shiogama-ko": "塩釜港",
    "sendai-shiogama-port": "仙台塩釜港",
    "sendai-nakanosakai-wharf": "仙台港中野栄岸壁",
    "shiogama-marinegate": "塩釜港マリンゲート前",
    "ishinomaki-ko": "石巻港",
    "shiogama-higashi-bouhatei": "塩釜港東防波堤",
    "shiogama-kou": "塩竈港",
    // 2026-11-25 個別調査で追加（同じ仙台塩釜港内）
    "shiogama-kitahama-bouhatei-e8": "塩釜北浜防波堤",
    "shiogama-kitahama-breakwater": "塩竈市北浜防波堤",
    "shiogama-marinegate-pier-a13": "塩釜市マリンゲート桟橋",
    "sendai-shinko": "仙台新港",
    "sendai-takasago-futou6": "仙台港高砂埠頭",
    "shiogama-marinegate-e8": "塩釜港マリンゲート",
    "sendai-nakano-wharf-a10": "仙台港中野埠頭",
    "sendai-takasago-quay-a13": "仙台港高砂岸壁",
  },
  {
    scope: "full",
    reason:
      "港湾管理者の宮城県は、仙台塩釜港の港内を全面釣り禁止としています。ふ頭では大型の重機やトラックが作業しているため関係者以外は立ち入れず、防波堤やテトラポットにも転落の危険があるため立ち入らないよう求めています。港内で釣りができるのは、NX仙台港パーク（仙台港中央公園）の「海の広場」だけです。",
    sourceUrls: SENDAI_SHIOGAMA_URLS,
    confirmedAt: CONFIRMED,
  },
  "港湾管理者の宮城県は、仙台塩釜港の港内を全面釣り禁止としており、岸壁・ふ頭・防波堤のいずれでも釣りはできません（関係者以外の立ち入りも禁止）。港内で釣りができるのは、NX仙台港パーク（仙台港中央公園）の「海の広場」だけです。釣りに行くなら、海の広場の利用ルールを確認してから利用してください。"
);
const SENDAI_PARK: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "宮城県は仙台塩釜港の港内を全面釣り禁止としていますが、NX仙台港パーク（仙台港中央公園）の「海の広場」だけは釣りができる場所としています。海の広場以外の岸壁・護岸では釣りはできません。",
    sourceUrls: SENDAI_SHIOGAMA_URLS,
    confirmedAt: CONFIRMED,
  },
  notice:
    "※仙台塩釜港は港内全面釣り禁止で、釣りができるのはNX仙台港パーク（仙台港中央公園）の「海の広場」だけです（宮城県）。海の広場の利用ルールに従ってください。",
};

// 山形県の港湾（酒田港・加茂港・鼠ヶ関港。山形県「山形県の港湾」2026-07-10 更新）
const YAMAGATA_FULL = fullBanGroup(
  {
    "sakata-ko": "酒田港",
    "sakata-chuo-wharf": "酒田港中央埠頭",
    "kamo-port-yamagata": "加茂港",
    "nezugaseki-ko": "鼠ヶ関港",
    "sakata-gaikou6": "酒田港外港",
    "sakata-honkou6": "酒田港本港",
    "sakata-kitako-port-a10": "酒田港北港",
    "sakata-south-breakwater-a10": "酒田港南防波堤",
    "nezugaseki-south-breakwater-a11": "鼠ヶ関港南堤防",
    "sakata-gaiko-breakwater-a11": "酒田港外港堤防",
    "tsuruoka-nezugaseki-north-a12": "鶴岡市鼠ヶ関港北堤防",
    "tsuruoka-kamo-south-breakwater-a12": "鶴岡市加茂港南堤防",
  },
  {
    scope: "full",
    reason:
      "港湾管理者の山形県は、酒田港・加茂港・鼠ヶ関港の3港について、船舶や荷役作業の事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています。",
    sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html"],
    confirmedAt: CONFIRMED,
  },
  "港湾管理者の山形県は、酒田港・加茂港・鼠ヶ関港の3港で港内での釣りを禁止しています（船舶・荷役作業の事故防止と安全確保のため）。防波堤・岸壁を含め、現在ここで釣りはできません。"
);

// 新潟港（新潟県新潟港湾事務所「新潟港（西港区・東港区）の防波堤等で魚釣りはできません」2022-07-25 更新）
const NIIGATA_PORT_URLS = ["https://www.pref.niigata.lg.jp/sec/niigata_kouwan/1356894878931.html"];
const NIIGATA_PORT_REASON =
  "新潟県新潟港湾事務所は、新潟港の西港区・東港区で、防波堤や護岸などの港湾管理施設に魚釣り等の目的で立ち入ることを禁止しています（事故防止・船舶の安全・テロ対策のため）。釣りができる場所として、西港区の新潟港海岸（西海岸地区）第1〜第4突堤と、東港区の第2東防波堤管理釣り場を案内しています。";
const NIIGATA_FULL = fullBanGroup(
  {
    "niigata-yamashita-futo": "新潟港山の下埠頭",
    "niigata-higashi-kou-dai3": "新潟東港第3東防波堤",
    "niigata-nishikou-yamanoshita-a12": "新潟西港・山の下埠頭",
  },
  { scope: "full", reason: NIIGATA_PORT_REASON, sourceUrls: NIIGATA_PORT_URLS, confirmedAt: CONFIRMED },
  "新潟県新潟港湾事務所は、新潟港の防波堤・護岸・ふ頭などの港湾管理施設に釣りの目的で立ち入ることを禁止しており、ここで釣りはできません。新潟港で釣りをするなら、県が案内している西海岸地区の第1〜第4突堤か、東港区の第2東防波堤管理釣り場を利用してください。"
);
const NIIGATA_PARTIAL: SpotBanOverride = {
  fishingBan: { scope: "partial", reason: NIIGATA_PORT_REASON, sourceUrls: NIIGATA_PORT_URLS, confirmedAt: CONFIRMED },
  notice:
    "※新潟港の防波堤・護岸などは釣り目的の立ち入りが禁止です（新潟県新潟港湾事務所）。釣りができるのは西海岸地区の第1〜第4突堤と、東港区の第2東防波堤管理釣り場だけです。",
};

// 茨城港大洗港区（茨城県茨城港湾事務所大洗港区事業所。茨城県港湾施設管理条例第4条第7項）
const OARAI_FULL = fullBanGroup(
  { "oarai-port": "大洗港", "oarai-teiho": "大洗・大洗港堤防" },
  {
    scope: "full",
    reason:
      "茨城県茨城港湾事務所大洗港区事業所は、大洗港区内の岸壁・防波堤などでの魚釣りを禁止しています（茨城県港湾施設管理条例第4条第7項）。",
    sourceUrls: ["https://www.pref.ibaraki.jp/doboku/ibako/okoku/index.html"],
    confirmedAt: CONFIRMED,
  },
  "茨城県は、大洗港区内の岸壁・防波堤などでの魚釣りを禁止しています（茨城県港湾施設管理条例第4条第7項）。港の岸壁や堤防では釣りができません。"
);

// 鳥取県の漁港（鳥取県「遊漁者へのお願い」。新型コロナ対策の呼びかけページの中の記載で、条例・規則ではない）
const TOTTORI_GYOKO: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "鳥取県は、遊漁者へのお願いの中で「県内の漁港は、原則、関係者以外立ち入り禁止」としています。釣りは岩場や砂浜など釣りが認められている場所で行い、釣り禁止・立入禁止の場所には入らないよう求めています。どこが立入禁止かは、漁港ごとに現地の掲示で確認する必要があります。",
    sourceUrls: ["https://www.pref.tottori.lg.jp/299045.htm"],
    confirmedAt: CONFIRMED,
  },
  notice:
    "※鳥取県は「県内の漁港は、原則、関係者以外立ち入り禁止」としています。漁港の岸壁・防波堤で釣りをする前に、現地の掲示で立ち入りが認められているか必ず確認してください。",
};
// 焼津漁港（静岡県焼津漁港管理事務所「焼津漁港に釣り等で来訪される皆様にお願いです」2023-09-14。静岡県漁港管理条例第9条）
// 図面の赤い区域（外側の防波堤）が立入禁止。どの堤防名が赤い区域かは図面の文字が読めず特定できないため partial にとどめる。
const YAIZU_GYOKO: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "静岡県焼津漁港管理事務所は、高波を防ぐための外側の防波堤を立入禁止区域としています（静岡県漁港管理条例第9条）。水揚げ・せり・荷降ろしの周辺や漁業者の作業場所でも釣りを控えるよう求めており、処罰の対象になる場合があるとしています。釣り用に整備されているのは親水公園「ふぃしゅーな」の釣り護岸です。",
    sourceUrls: [
      "http://doboku.pref.shizuoka.jp/desaki2/yaizu/news/news230914.html",
      "http://doboku.pref.shizuoka.jp/desaki2/yaizu/sisetsu.html",
    ],
    confirmedAt: CONFIRMED,
  },
  notice:
    "※焼津漁港は外側の防波堤が立入禁止で、水揚げ場周辺や漁業者の作業場所での釣りも控えるよう求められています（静岡県焼津漁港管理事務所）。釣りは親水公園「ふぃしゅーな」の釣り護岸など、認められた場所で。",
};

// 玉原湖（利根漁業協同組合遊漁規則 第5条。群馬県が掲載する認可済み規則、2026-03-01 施行）
const TAMBARA: SpotBanOverride = {
  fishingBan: {
    scope: "full",
    reason:
      "利根漁業協同組合の遊漁規則は、発知川の玉原ダム副ダムから上流の玉原ダム調整池内全域を、1月1日から12月31日まで遊漁の禁止区域としています。玉原湖では一年中、釣りができません。",
    sourceUrls: ["https://www.pref.gunma.jp/page/217085.html", "https://www.pref.gunma.jp/uploaded/attachment/691065.pdf"],
    confirmedAt: CONFIRMED,
  },
  description:
    "玉原湖（たんばらダム湖）。群馬県沼田市の玉原ダム調整池。利根漁業協同組合の遊漁規則で、副ダムから上流の調整池全域が一年中遊漁禁止とされており、ここでは釣りができません。",
};

const TOTTORI_GYOKO_SLUGS = [
  "sakaiminato-port", "tottori-port", "karo-port", "sakaiminato-gaiko", "iwami-tago-port", "kotoura-outtsuka-port",
  "daisen-mikuriya-port", "tottori-karo-port", "uradome-ajiro-port", "natsudumari-gyokou-w7", "nakayama-ousaka-port",
  "yodoe-gyokou-w7", "higashihama-port-tottori", "hashizu-port", "aoya-gyokou-w6", "daisen-shiotsu-port",
  "yurihama-tomari-port", "hamamura-port", "iwado-port-tottori", "yonago-kou-w7", "nawa-gyokou-w7", "yura-port-tottori",
  "sakaiminato-suido", "ajiro-gyokou-tottori", "iwami-hao-gyokou", "tottori-sakatsu-gyokou",
  "akasaki-gyokou-tottori", "sakatsu-gyokou-tottori-w6", "sotoe-kou-sakaiminato-w6", "funaiso-kou-w6", "igumi-kou-w7",
  "hamamura-kou-w7", "tottori-iwami-makidani-bulk", "tottori-iwami-kugami-bulk", "tottori-aoya-nagawase-bulk",
  "tottori-kotoura-bessho-bulk", "tottorikou-karo-a9", "kotoura-kou-a11", "tohaku-gyokou-a12", "fukube-gyokou-a13",
  "watari-gyokou-sakaiminato-a13", "daiei-gyokou-a13", "nakayama-gyokou-daisen-a13",
];

// ─────────── 2026-11-23 指示書03（禁止の疑い35件の公式調査、docs/fishing-ban-investigation-03.md）の反映 ───────────
const INVESTIGATION_03 = "2026-11-21";

// 鹿児島港（港湾管理者: 鹿児島県）。県は港湾の岸壁を原則関係者以外立入禁止とし、
// 本港区北ふ頭1号岸壁などは国際船舶・港湾保安法の制限区域（立入に許可証が必要）。
const KAGOSHIMA_PORT_URLS = [
  "https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html",
  "https://www.pref.kagoshima.jp/ah09/20130305.html",
  "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/kasenkowan/q2.html",
];
const KAGOSHIMA_PORT_REASON =
  "鹿児島港を管理する鹿児島県は、港湾の岸壁について、事故防止などの観点から原則として関係者以外の立入を禁止しています。また本港区北ふ頭1号岸壁などは、国際船舶・港湾保安法に基づく制限区域で、立入には県の許可証が必要です。岸壁で釣りをすることはできないと考えてください。";
const kagoshimaPort = (description: string): SpotBanOverride => ({
  fishingBan: { scope: "partial", reason: KAGOSHIMA_PORT_REASON, sourceUrls: KAGOSHIMA_PORT_URLS, confirmedAt: INVESTIGATION_03 },
  description,
});

// 徳山ダム（岐阜県揖斐川町）。県の内水面漁場管理委員会指示で、上流の支流は全魚種・周年の採捕禁止。
// 湖面の立入禁止は徳山会館の指定管理者の告知でのみ確認でき、ダム管理者（水資源機構）の公式ページは
// 取得できなかったため、fishingBan は公式で確認できた上流の採捕禁止を根拠に partial とする。
const TOKUYAMA_DAM: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "岐阜県内水面漁場管理委員会の指示により、徳山ダムの上流のうち、揖斐川町塚の才谷合流点から上流の揖斐川とその支派川、門入の黒谷合流点から上流の西谷・黒谷とその支派川では、一年中すべての魚の採捕が禁止されています。ダム湖は漁業権のない自由漁場ですが、湖面は通常立入禁止と案内されており（現地の徳山会館の告知）、湖面開放日でも魚釣りは禁止とされています。",
    sourceUrls: [
      "https://www.pref.gifu.lg.jp/page/8519.html",
      "https://www.pref.gifu.lg.jp/uploaded/attachment/35697.pdf",
      "https://www.pref.gifu.lg.jp/uploaded/attachment/383183.pdf",
    ],
    confirmedAt: INVESTIGATION_03,
  },
  description:
    "岐阜県揖斐川町にある日本最大級の貯水量を持つ徳山ダムと、そのダム湖（徳山湖）。湖面は通常立入禁止と案内されており、湖面開放日でも魚釣りは禁止とされている。上流の才谷合流点・黒谷合流点より上の揖斐川や支流も、岐阜県の指示で一年中すべての魚の採捕が禁止されている。ダム湖周辺で釣りをすることはできないので、ダム見学や紅葉ドライブで訪れてほしい。",
};

// ─────────── 2026-11-25 SNSリール掲載候補の個別調査（3,149件を1件ずつ WebSearch）の反映 ───────────
// 公式（県・市・国）の案内で、スポットそのものが釣り禁止・立入禁止とされたものだけを載せる。
// 報道だけが根拠のもの（釧路港・那覇一文字・読谷漁港）や範囲が特定できないものは載せず、SNSリールからの除外にとどめる
// （scripts/sns/ranking-reel/ban-audit.json）。この環境では公式ページの本文を直接取得できず、検索結果で確認した。
const AUDIT_1125 = "2026-11-25";

// 新潟県（上越地域振興局・糸魚川地域振興局）。港湾内・漁港内は関係者以外立入禁止で、港内での釣りは禁止
const NIIGATA_JOETSU_URLS = [
  "https://www.pref.niigata.lg.jp/sec/jouetsu_naoetsu/1356811949543.html",
  "https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html",
];
const NIIGATA_JOETSU_FULL = fullBanGroup(
  { "naoetsu-port": "直江津港", "joetsu-port": "上越港（直江津港地区）" },
  {
    scope: "full",
    reason:
      "新潟県直江津港湾事務所は、テロ対策と事故防止のため、釣りを目的に直江津港の港内へ立ち入ることを禁止しています。港内で釣りができるのは、釣り場として開放されている第3東防波堤（有料の管理釣り場）だけです。",
    sourceUrls: NIIGATA_JOETSU_URLS,
    confirmedAt: AUDIT_1125,
  },
  "新潟県直江津港湾事務所は、釣り目的での港内への立入を禁止しており、岸壁や防波堤では釣りができません。直江津港で釣りをするなら、開放されている第3東防波堤の管理釣り場を利用してください。"
);
const NIIGATA_ITOIGAWA_URLS = [
  "https://www.pref.niigata.lg.jp/sec/itoigawa_seibi/1356783520787.html",
  "https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html",
];
const NIIGATA_ITOIGAWA_FULL = fullBanGroup(
  { "itoigawa-port": "糸魚川港", "nou-gyoko": "能生漁港", "tsutsuishi-kou-niigata": "筒石港" },
  {
    scope: "full",
    reason:
      "新潟県糸魚川地域振興局は、管内の港湾と漁港は関係者以外立入禁止で、港内での魚釣りも禁止していると案内しています。柵や看板の設置、パトロールで周知しています。",
    sourceUrls: NIIGATA_ITOIGAWA_URLS,
    confirmedAt: AUDIT_1125,
  },
  "新潟県糸魚川地域振興局は、管内の港湾・漁港を関係者以外立入禁止とし、港内での魚釣りを禁止しています。ここでは釣りができません。"
);

// 小名浜港（福島県小名浜港湾建設事務所）。釣りができるのは指定の2か所だけ
const ONAHAMA_URLS = [
  "https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html",
  "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html",
];
const ONAHAMA_FULL = fullBanGroup(
  {
    "onahama-ko": "小名浜港",
    "onahama-bouhatei-e8": "小名浜港防波堤",
    "onahama-ichigou-futou6": "小名浜港1号埠頭",
    "onahama-sango-wharf-a11": "小名浜港3号埠頭",
    "onahama-yongo-wharf-a13": "小名浜港4号埠頭",
    "onahama-east-breakwater-a12": "小名浜港東堤防",
    "onahama-west-breakwater-a11": "小名浜港西堤防",
    "iwaki-onahama-uoichiba-e8": "小名浜魚市場前",
  },
  {
    scope: "full",
    reason:
      "福島県小名浜港湾建設事務所は、小名浜港で釣りができる場所を「2号埠頭先端部」と「いわきサンマリーナ釣り桟橋」の2か所に限っています。港内のそれ以外の場所には立入禁止区域・釣り禁止区域が設けられており、指定場所以外での釣りは禁止されています。",
    sourceUrls: ONAHAMA_URLS,
    confirmedAt: AUDIT_1125,
  },
  "福島県は、小名浜港で釣りができる場所を2号埠頭先端部といわきサンマリーナ釣り桟橋の2か所に限っており、ここでは釣りができません。小名浜港で釣りをするなら、この2か所を利用してください。"
);

// 青森港（青森県青森港管理所）。港湾での釣りは禁止。浜町緑地などで限定開放あり
const AOMORI_PORT_URLS = [
  "https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-FAQ.html",
  "https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-08-seigen2014-2.html",
];
const AOMORI_PORT_BAN: FishingBan = {
  scope: "full",
  reason:
    "青森県青森港管理所は、高潮などの危険があるため港湾での釣りを禁止し、港湾施設は原則として関係者以外立入禁止としています。国際埠頭は保安上の立入制限区域です。釣りが限定的に開放されているのは浜町緑地などの指定場所だけです。",
  sourceUrls: AOMORI_PORT_URLS,
  confirmedAt: AUDIT_1125,
};
const AOMORI_FULL = fullBanGroup(
  { "aomori-chuo-futo-e8": "青森港中央ふ頭", "aomori-okidate-futo": "青森港沖館ふ頭" },
  AOMORI_PORT_BAN,
  "青森県は港湾での釣りを禁止しており、ふ頭の岸壁は関係者以外立入禁止です。ここでは釣りができません。青森港で釣りをするなら、県が限定開放している浜町緑地などの指定場所を利用してください。"
);
const AOMORI_PARTIAL: SpotBanOverride = {
  fishingBan: { ...AOMORI_PORT_BAN, scope: "partial" },
  notice:
    "※青森県は青森港の港湾での釣りを禁止しており、岸壁・防波堤は原則として関係者以外立入禁止です（青森港管理所）。釣りができるのは浜町緑地など限定開放されている指定場所だけです。",
};

// 閖上漁港（宮城県仙台地方振興事務所）。南導流堤・南防波堤は柵から先が立入禁止
const YURIAGE_FULL = fullBanGroup(
  { "yuriage-breakwater-a10": "閖上漁港防波堤", "natori-yuriage-south-breakwater-a13": "閖上港南堤防" },
  {
    scope: "full",
    reason:
      "宮城県は転落事故を防ぐため、閖上漁港の防波堤への立入を禁止しており、南導流堤と南防波堤は侵入防止柵から先が立入禁止区域です。",
    sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgsin-sg/suyuriage.html"],
    confirmedAt: AUDIT_1125,
  },
  "宮城県は閖上漁港の防波堤への立入を禁止しており、南導流堤と南防波堤は柵から先が立入禁止です。防波堤の上では釣りができません。"
);

// 北九州港（北九州市港湾空港局）。海釣り公園など一部を除き、岸壁・防波堤での釣りは禁止
const KITAKYUSHU_FULL = fullBanGroup(
  { "kitakyushu-mojiko-breakwater": "北九州門司港堤防", "kanmon-kaikyo-moji-kou": "関門海峡・門司港" },
  {
    scope: "full",
    reason:
      "北九州市港湾空港局は、日明海峡海釣り公園などの一部の施設を除き、北九州港の岸壁・防波堤での釣りを禁止しています。門司港の岸壁も釣り禁止とされています。",
    sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf"],
    confirmedAt: AUDIT_1125,
    alternativeSpotSlugs: ["kokura-hiagari-tsuri-kouen"],
  },
  "北九州市は、海釣り公園などを除いて北九州港の岸壁・防波堤での釣りを禁止しており、門司港の岸壁や堤防では釣りができません。関門海峡で釣りをするなら、市の日明海峡海釣り公園を利用してください。"
);

const AUDIT_1125_OVERRIDES: Record<string, SpotBanOverride> = {
  ...NIIGATA_JOETSU_FULL,
  ...NIIGATA_ITOIGAWA_FULL,
  ...ONAHAMA_FULL,
  ...AOMORI_FULL,
  "aomori-port": AOMORI_PARTIAL,
  "aomori-kita-breakwater": AOMORI_PARTIAL,
  ...YURIAGE_FULL,
  ...KITAKYUSHU_FULL,
  "hiroshima-kannon-marina-gokan": {
    fishingBan: {
      scope: "full",
      reason:
        "広島県は、観音マリーナ海浜公園での魚釣りを禁止しています。近くで釣りができるのは、期間と時間を決めて開放されている観音東防波堤だけで、そこでもマリーナ側での釣り、投げ釣り、まき餌釣りは禁止です。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/soshiki/221/park-park03.html"],
      confirmedAt: AUDIT_1125,
    },
    description:
      "広島観音マリーナ護岸。広島県は観音マリーナ海浜公園での魚釣りを禁止しており、ここでは釣りができません。近くで釣りをするなら、期間・時間を限って開放されている観音東防波堤を利用してください（マリーナ側での釣り・投げ釣り・まき餌釣りは禁止）。",
  },
  "ibaraki-kou-hitachinaka-a10": {
    fishingBan: {
      scope: "full",
      reason:
        "茨城県は、茨城港の港区内の岸壁・防波堤などでの魚釣りを港湾施設管理条例で禁止しています。常陸那珂港区の国際港湾施設は、正当な目的のない立入も禁止されています。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/ibako/okoku/index.html", "https://www.pref.ibaraki.jp/doboku/ibako/hoanntaisaku.html"],
      confirmedAt: AUDIT_1125,
    },
    description:
      "茨城港常陸那珂港区。茨城県は茨城港の港区内の岸壁・防波堤などでの魚釣りを条例で禁止しており、国際港湾施設は正当な目的のない立入も禁止です。ここでは釣りができません。",
  },
  "kashimanada-headland6": {
    fishingBan: {
      scope: "full",
      reason:
        "茨城県は、鹿島灘の海岸に設けたヘッドランド（人工の突堤）とその周辺は離岸流が発生しやすく危険なため、立ち入らないよう求め、立入禁止としています。",
      sourceUrls: [
        "https://www.pref.ibaraki.jp/doboku/kasen/kanri/kaiganpato.html",
        "https://www.pref.ibaraki.jp/doboku/kasen/coast/documents/headland_pamphlet.pdf",
      ],
      confirmedAt: AUDIT_1125,
    },
    description:
      "鹿島灘のヘッドランド。茨城県はヘッドランドとその周辺を、離岸流が発生しやすく危険なため立入禁止としており、ヘッドランドの上やそのすぐ周りでは釣りができません。鹿島灘で釣りをするなら、ヘッドランドから離れた砂浜で、現地の掲示に従ってください。",
  },
};


// ── 2026-11-28 禁止表示の統一 ──
// ── 石巻市 鮎川港（牡鹿半島） ──
// 2026-12-07 リール「アイナメが釣れる宮城の釣り場TOP10」に「鮎川は釣り禁止になったような」とコメント。
// 港全体の禁止ではないが、観光桟橋は釣り禁止（看板）、赤灯堤防・最南端の大型堤防・外堤防の先端は立入禁止で
// 警察も巡回しているとの報告が複数ある。石巻市・宮城県・漁協の公式の公表は未確認 → unofficial / partial。
const AYUKAWA_BAN: FishingBan = {
  scope: "partial",
  basis: "unofficial",
  reason:
    "鮎川港は、港内の観光桟橋が釣り禁止（釣り禁止の看板あり）、赤灯堤防と最南端の大型堤防（外堤防の先端部）が立入禁止になっていて、警察も巡回していると、複数の釣りサイトが伝えています（2025年の現地情報）。牡鹿半島では2024〜2025年に釣り禁止の場所が増えているとの情報もあります。白灯堤防や港内の岸壁では釣りができるとされていますが、石巻市・宮城県・漁協の公式の公表は確認できていません。",
  sourceUrls: [
    "https://uosoku.com/home/touhoku/miyagi/ayu/",
    "https://t.turihiroba.com/turiba1/miyagiayukawakou.html",
    "https://turi-post.com/3502",
    "https://prdse.net/ayukawa/",
    "https://prdse.net/oshika-nofishing/",
  ],
  sourceNote: "現地の看板・立入禁止を伝える釣りサイト（石巻市・宮城県・漁協の公式の公表は未確認）",
  confirmedAt: "2026-12-07",
};
const AYUKAWA_NOTICE =
  "※鮎川港は観光桟橋が釣り禁止、赤灯堤防と最南端の大型堤防（外堤防の先端部）が立入禁止との情報があります。看板・柵のある場所には入らず、白灯堤防や港内の岸壁など釣りができる場所で、漁業者の作業の邪魔にならないように釣ってください。";
const AYUKAWA_OVERRIDES: Record<string, SpotBanOverride> = {
  "oshika-ayukawa-kou": { fishingBan: AYUKAWA_BAN, notice: AYUKAWA_NOTICE },
  "ayukawa-kou6": { fishingBan: AYUKAWA_BAN, notice: AYUKAWA_NOTICE },
  "ishinomaki-ayukawa-outer-a13": { fishingBan: AYUKAWA_BAN, notice: AYUKAWA_NOTICE },
  // 鮎川浜の堤防（鮎川港に駐車）。リールの4位「金華山沖堤防」
  "kinkazan-breakwater-a10": { fishingBan: AYUKAWA_BAN, notice: AYUKAWA_NOTICE },
  // 観光桟橋そのもの。元の本文が「観光釣りスポット」と釣りを勧めているため本文を差し替える
  "ishinomaki-ayukawa-pier-a12": {
    fishingBan: AYUKAWA_BAN,
    description:
      "牡鹿半島先端、かつての捕鯨の町・鮎川の港にある観光桟橋。金華山航路の船が発着し、金華山を望む景色が楽しめる。ただし観光桟橋は釣り禁止との情報があり（看板あり）、赤灯堤防や最南端の大型堤防も立入禁止とされている。釣りをするなら、看板・柵のない白灯堤防や港内の岸壁で、船の発着や漁業者の作業の邪魔にならないようにすること。",
  },
};

// ── 下田港 犬走堤防・犬走島 ──
// 2026-12-13 メバルのリールに「犬走は釣り禁止ですよ？」とコメント。入口に立入禁止の表示と簡易バリケードがあり、
// 陸続きの犬走島も立入禁止との報告が複数（2018年ごろから）。下田市・静岡県の公式の公表は未確認 → unofficial / full。
const INUBASHIRI_BAN: FishingBan = {
  scope: "full",
  basis: "unofficial",
  reason:
    "下田港の犬走堤防は入口に立入禁止の表示と簡易バリケードがあり、堤防と陸続きの犬走島も立入禁止になっていると、複数の釣りサイトが伝えています（2018年ごろから立入禁止との情報、2026年4月の更新でも釣り禁止の扱い）。下田市・静岡県の公式の公表は確認できていません。",
  sourceUrls: [
    "https://tsuricast.jp/shizuoka/higashi-izu/shimoda/shimoda-ko-inubashiri",
    "https://turidoco.com/home/blog/388",
    "https://uosoku.com/home/tokai/shizuoka/izu/inu/",
  ],
  sourceNote: "現地の立入禁止表示・バリケードを伝える釣りサイト（下田市・静岡県の公式の公表は未確認）",
  confirmedAt: "2026-12-13",
};
const INUBASHIRI_OVERRIDES: Record<string, SpotBanOverride> = {
  "shimoda-inubashiri-breakwater": {
    fishingBan: INUBASHIRI_BAN,
    description:
      "下田港の東側にある犬走堤防。以前はサビキやエギング、カゴ釣りで人気の釣り場だったが、現在は入口に立入禁止の表示と簡易バリケードがあり、釣り禁止・立入禁止になっているとの情報が多い。陸続きの犬走島も立入禁止とされる。堤防には入らず、下田港の釣りができる場所を選ぶこと。",
  },
  "shimoda-inubashiri-e8": {
    fishingBan: INUBASHIRI_BAN,
    description:
      "下田港内にある犬走島。以前は堤防からグレやイシダイ、アオリイカが狙えたが、現在は犬走堤防とあわせて立入禁止になっているとの情報が多い。島と堤防には入らず、下田港の釣りができる場所を選ぶこと。",
  },
};

// ── 2026-12-21 千葉ヒラメTOP8リールの見直し ──
// リール「ヒラメが釣れる千葉の釣り場TOP8」に「聞きかじった噂だけで、いい加減な情報流すな」とコメント。
// 8か所を1件ずつ調べ、港の禁止情報が見つかった3港に付ける。千葉県・市町・漁協の公式の公表は未確認 → unofficial / partial。
const CHIBA_1221_OVERRIDES: Record<string, SpotBanOverride> = {
  "taito-port": {
    // 2026-12-29 partial → full。港のどの堤防・突堤も釣り禁止との情報で、港として釣りができる場所がない。
    // partial のままだとヒラメの検索（12月の千葉で2番目）や魚ページに出続けていた（全面禁止なら lib/full-ban.ts が外す）
    fishingBan: {
      scope: "full",
      basis: "unofficial",
      reason:
        "太東漁港は、右岸の防波堤・中央突堤・右岸のヘッドランド・左岸の堤防に釣り禁止の看板があり、港の周辺で釣りができる場所はないと、釣りサイトが伝えています。",
      sourceUrls: ["https://jpcmap.com/fishing/map/chiba/sotobou/taito-port"],
      sourceNote: "現地の釣り禁止の看板を伝える釣りサイト（いすみ市・千葉県・漁協の公式の公表は未確認、記事の日付は不明）",
      confirmedAt: "2026-12-21",
    },
    // 元の本文が「堤防からのルアーフィッシングやジギングが人気」と釣りを勧めているため本文を差し替える
    description:
      "いすみ市岬町、太東埼灯台の下にある漁港。港内の堤防・突堤・ヘッドランドには釣り禁止の看板があるとの情報があり、港の中では釣りができないと考えたほうがよい。周辺の海岸で釣りをする場合も、現地の掲示とサーファー・漁業者の動きに注意すること。",
  },
  "hota-port": {
    // 2026-12-29 partial → full。禁止の情報は「港内全域」で、このページは港そのもの。
    // partial のままだと「初心者向け」・サビキのアジ・「堤防は足場良好」が警告と並んで出ていた
    fishingBan: {
      scope: "full",
      basis: "unofficial",
      reason:
        "保田港は、2008年10月から港内が釣り禁止になり、釣り客の駐車もできないと、釣り場紹介サイトが伝えています（看板の写真あり、2025年9月更新）。",
      sourceUrls: ["https://tsuriba.info/spot/233"],
      sourceNote: "現地の看板を伝える釣り場紹介サイト（鋸南町・千葉県・漁協の公式の公表は未確認）",
      confirmedAt: "2026-12-21",
    },
    // 元の本文が「堤防からアジ、イワシ、サバのサビキ釣りが盛ん」と釣りを勧めているため本文を差し替える
    description:
      "鋸山の麓、鋸南町にある内房の漁港。2008年10月から港内が釣り禁止になり、釣り客の駐車もできないとの情報があり（現地の看板を伝える釣り場紹介サイト、2025年9月更新）、港の中では釣りができないと考えたほうがよい。港の目の前にある漁師直営の食堂「ばんや」は、食事処として知られている。周辺で釣りをする場合も、現地の掲示と漁港関係者の指示に従うこと。",
  },
  "iioka-port": {
    fishingBan: {
      scope: "partial",
      basis: "unofficial",
      reason:
        "飯岡漁港は、刑部岬から延びる大堤防に立入禁止の柵があり、新堤防の白灯のある先端と、そこへ続く旧堤防も立入禁止、船揚場も釣り禁止と考えるよう、釣りサイトが伝えています。",
      sourceUrls: ["https://jpcmap.com/fishing/map/chiba/sotobou/iioka-fishing-port"],
      sourceNote: "現地の柵・立入禁止を伝える釣りサイト（旭市・千葉県・漁協の公式の公表は未確認）",
      confirmedAt: "2026-12-21",
    },
    notice:
      "※飯岡漁港は、大堤防・新堤防の先端・旧堤防が立入禁止との情報があります。ヒラメ・マゴチは港内より隣の飯岡海岸（サーフ）で狙う人が多い釣り場です。",
  },
  // ── 2026-12-22 カサゴ千葉TOP10リール（1位）に「岩和田は釣り禁止になりました」とコメント ──
  // 港全体の釣り禁止は、御宿町・千葉県・漁協の公表でも釣りサイト・SNSでも確認できなかった。
  // 確認できたのは、釣り禁止・立入禁止の区域があること（2025-04更新）、西防波堤の立入規制の情報（2026-10更新）、
  // 港内の撒き餌禁止・堤防から先の車両進入禁止。→ unofficial / partial。全面禁止は断定しない。
  "onjuku-iwawada-kou-e8": {
    fishingBan: {
      scope: "partial",
      basis: "unofficial",
      reason:
        "岩和田漁港には釣り禁止エリアと立入禁止エリアがあると、釣り場解説サイトが伝えています（2025年4月更新）。西防波堤は立ち入りが規制されているとの情報もあります（2026年10月更新）。港内は撒き餌（コマセ）禁止、堤防から先は漁業関係者以外の車両進入禁止とされています。2026年12月には「港全体が釣り禁止になった」という利用者の声もありますが、御宿町・千葉県・漁協の公式の発表は確認できていません。",
      sourceUrls: [
        "https://www.tokioanglers.com/fishing-spot/chiba/iwawada-fishing-port/",
        "https://uosoku.com/home/kanto/chiba/soto/iwawada/",
        "https://jpcmap.com/fishing/map/chiba/sotobou/onjuku-iwawada-fishing-port",
        "https://tsuriba.info/spot/303",
      ],
      sourceNote:
        "釣り場解説サイト（2025年4月〜2026年10月更新）と、2026年12月のツリスポのSNS投稿への利用者のコメント（御宿町・千葉県・漁協の公式の公表は未確認）",
      confirmedAt: "2026-12-22",
    },
    notice:
      "※岩和田漁港は、釣り禁止・立入禁止の区域があり（西防波堤は立ち入り規制の情報あり）、港内は撒き餌禁止との情報があります。2026年12月には「釣り禁止になった」との声も寄せられています。行く前に御宿町役場などで最新の状況を確かめ、看板・柵のある場所には入らず、現地の掲示と漁港関係者の指示に従ってください。",
  },
};

// 本文やルール欄にだけ書かれていた立入禁止・釣り禁止の告知を、同じ警告バナー（fishingBan）にそろえる。
// 公式で確認できたものは basis 省略（official）、公式未確認で二次情報が具体的なものは basis: "unofficial"
// （バナーに「未確認情報」と出る）。根拠が見つからなかった坂田港は載せない。調査記録: docs/fishing-ban-unify-2026-11-28.md
const UNIFY_1128_OVERRIDES: Record<string, SpotBanOverride> = {
  // 2026-12-23 リール「メバルが釣れる神奈川の釣り場TOP10」（9位）に「秋谷は釣り禁止だし」とコメント
  // → 横須賀市の指定管理者のサイトで、漁港内すべての場所で釣りができないことを確認（official / full）
  "akiya-gyokou": {
    fishingBan: {
      scope: "full",
      reason:
        "秋谷漁港の船舶保管施設などを管理する横須賀市の指定管理者は、漁港内のすべての場所で釣りはできないと案内しています。西側の防波堤も釣り禁止、小さな堤防も立入禁止になっていると、釣りサイトが伝えています（2026年7月更新）。",
      sourceUrls: ["https://www.yokosuka.or.jp/akiya/"],
      confirmedAt: "2026-12-24",
    },
    description:
      "横須賀市秋谷、立石公園の近くにある相模湾側の小さな漁港。現在は港内のすべての場所で釣りが禁止されている（横須賀市の指定管理者の案内）。かつてはカサゴやメバルなどを狙う釣り人が訪れたが、今は堤防も岸壁も釣りはできない。釣りをするなら、別の釣り場を選んでほしい。",
  },
  // 2026-12-06 釣果投稿に「立ち禁の場所で釣りをさせてもらっている」と本人が書き込み（ガシラ・穴釣り）→ 堤防の一部が立入禁止との報告多数
  "tsu-karashu-gyokou": {
    fishingBan: {
      scope: "partial",
      basis: "unofficial",
      reason:
        "香良洲漁港は南北の堤防（突堤）に釣り禁止・立入禁止の区域があり、北側の突堤はバリケードで入れないようにしてあると、複数の釣りサイトが伝えています（2026年1月の現地確認の報告あり）。土日祝は関係者以外立入禁止になるとの情報もあります。津市・漁協の公式の公表は確認できていません。",
      sourceUrls: [
        "https://turiniikou.com/home/map-mie-kita/map-mie-chuubu-2/point-karasu/",
        "https://uosoku.com/home/tokai/mie/karasg/",
        "https://ameblo.jp/mierikimaru/entry-12699910471.html",
        "https://www.youtube.com/watch?v=Eqfp4tq5oH4",
      ],
      sourceNote: "現地の看板・バリケードを伝える釣りサイトと地元の釣り船の告知（津市・漁協の公式の公表は未確認）",
      confirmedAt: "2026-12-06",
      alternativeSpotSlugs: ["karasugawa-kaigan-k8"],
    },
    description:
      "津市香良洲町の漁港。伊勢湾に面した砂地の港で、キスやハゼが釣れる。ただし南北の堤防（突堤）には釣り禁止・立入禁止の区域があり、土日祝は関係者以外立入禁止になるとの情報もある。柵・看板・バリケードのある場所には入らず、漁業者の作業の邪魔にならない場所で釣ること。近くの香良洲海岸（サーフ）ならキスの投げ釣りが楽しめる。",
  },
  // 2026-12-05 リールのコメント「大原港は釣り禁止ですよ」→ 2023年1月から港内釣り禁止（看板）、堤防も立入禁止との報告多数
  "ohara-port": {
    fishingBan: {
      scope: "full",
      basis: "unofficial",
      reason:
        "大原漁港は2023年1月ごろから港内が釣り禁止になり、堤防の入口に「港内釣り禁止」の看板があると、複数の釣りサイトが伝えています。沖側の堤防も立ち入りできなくなったとの報告があります。漁港を管理する千葉県の公式の公表は確認できていません。",
      sourceUrls: [
        "https://anglers.jp/areas/3374",
        "https://tsuribaannai.com/oharafishingport/",
        "https://jpcmap.com/fishing/map/chiba/sotobou/ohara-fishing-port",
        "https://bonjourphoto.yokohama/oohara-port.html",
      ],
      sourceNote: "現地の看板を伝える釣りサイト（千葉県の公式の公表は未確認）",
      confirmedAt: "2026-12-05",
    },
    description:
      "千葉県いすみ市の大原漁港。外房を代表する大規模漁港で、かつてはマダコ釣りなどで知られた。2023年1月ごろから港内は釣り禁止で、堤防も立ち入りできないとされている。立入禁止の看板やフェンスがある場所には入らないこと。",
  },
  // 2026-11-29 リールのコメント「姫路市立遊漁センターは何年も前に無くなりましたが？」→ 2024年3月31日で休園（老朽化）
  "himeji-yugyo-center": {
    fishingBan: {
      scope: "full",
      basis: "unofficial",
      reason:
        "姫路市立遊漁センターは、施設の老朽化のため2024年3月31日で休園し、4月1日以降は入園・営業していないと複数の釣りサイトが伝えています。再開の見通しは発表されていません。",
      sourceUrls: [
        "https://kaijo-fishing.com/fishing-facility/himeji-city-fishing-center/",
        "https://rental-boatfishing.com/archives/5587",
        "https://m0679147.hatenadiary.jp/entry/2024/04/11/153706",
      ],
      sourceNote: "姫路市の休園の発表を伝える釣りサイト・ブログ（市のページ本文は未確認）",
      confirmedAt: "2026-11-29",
      alternativeSpotSlugs: ["hiraiso-fishing-park", "hyogo-himeji-ieshima-tsuribori-suiho"],
    },
    description:
      "姫路市的形町にあった有料の海釣り施設。施設の老朽化のため2024年3月31日で休園し、現在は入園できず釣りもできない（再開の見通しは発表されていない）。近くで釣りをするなら、平磯海づり公園などの営業中の施設を選んでほしい。",
  },
  "katsuura-port": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、2024年4月から勝浦漁協の掲示で、製氷工場付近から漁協前までの区域が関係者以外立入禁止になりました。港内で釣りができるのは船揚げ場左右の護岸など一部に限られるとされます。県・市の公式発表は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://tsuritasu.com/diary_katsuuragyokou_ban_20240320/",
        "https://tsuribaannai.com/katsuurafishingport/",
        "https://www.anahazetaro.com/entry/2024/12/20/000000",
        "https://a-libertyblog.com/katsuura-gyoko-fishing-guide-new/"
      ],
      "sourceNote": "勝浦漁協の掲示・説明を伝える釣りサイト・ブログ。管理者の千葉県の公式ページには一般的な啓発（https://www.pref.chiba.lg.jp/gyokou/keihatu.html）しかない",
      "confirmedAt": "2026-11-28"
    },
    "notice": "※2024年4月から、漁協の掲示で港内の多くが関係者以外立入禁止になったとの情報があります（公式の公表は未確認）。"
  },
  "katsuura-suminawa-breakwater": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、勝浦漁港では2024年4月から勝浦漁協の掲示で港内の多くが関係者以外立入禁止です。墨名堤防の先端は以前から立入禁止とされます。県・市の公式発表は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://tsuritasu.com/diary_katsuuragyokou_ban_20240320/",
        "https://tsuribaannai.com/katsuurafishingport/",
        "https://www.anahazetaro.com/entry/2024/12/20/000000"
      ],
      "sourceNote": "勝浦漁協の掲示を伝える釣りサイト・ブログ",
      "confirmedAt": "2026-11-28"
    }
  },
  "katsuura-kou-e8": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、勝浦漁港では2024年4月から勝浦漁協の掲示で港内の多くが関係者以外立入禁止になり、釣りができるのは船揚げ場の護岸など一部に限られるとされます。公式発表は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://tsuritasu.com/diary_katsuuragyokou_ban_20240320/",
        "https://tsuribaannai.com/katsuurafishingport/",
        "https://tsurimap.net/chiba/katsuurakou"
      ],
      "sourceNote": "勝浦漁協の掲示を伝える釣りサイト",
      "confirmedAt": "2026-11-28"
    }
  },
  "choshi-port": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、銚子市漁協の告知で、2023年9月28日から銚子外港・黒生港・夫婦ヶ鼻堤防などが関係者以外立入禁止です。漁協建屋のある中央埠頭も釣り禁止との報告があります。県（漁港管理者）の公式発表は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://anglers.jp/areas/3367",
        "https://tsuriyoho.com/port/choshi-gyokou",
        "https://jpcmap.com/fishing/map/chiba/sotobou/kurohae-port",
        "https://fish-on-search.jp/fishing-spot/kurohae-harbor/"
      ],
      "sourceNote": "銚子市漁協の告知を伝える釣りサイト",
      "confirmedAt": "2026-11-28"
    }
  },
  // 2026-12-29 銚子外港・銚子港外堤防は partial → full。立入禁止の情報が「外港」「外側の堤防」というページそのものを指し、
  // partial のままだと千葉×12月×ヒラメの検索で1位に出ていた（全面禁止なら lib/full-ban.ts が勧める情報を外す）。公式未確認は変わらない
  "choshi-gaiko": {
    "fishingBan": {
      "scope": "full",
      "reason": "釣りサイトによると、銚子市漁協の告知で2023年9月28日から銚子外港は関係者以外立入禁止です。2026年3月時点で、夫婦ヶ鼻堤防とそこへ続く堤防に入れないとの報告もあります。公式発表は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://anglers.jp/areas/3367",
        "https://tsuriyoho.com/port/choshi-gyokou",
        "https://tsuribaannai.com/tyoshioutsidefishingport/"
      ],
      "sourceNote": "銚子市漁協の告知を伝える釣りサイト",
      "confirmedAt": "2026-11-28"
    },
    "description": "銚子市の外港。外洋に面した堤防は以前は青物やヒラメの釣り場として知られていたが、銚子市漁協の告知で2023年9月から関係者以外立入禁止との情報があり（2026年3月時点でも夫婦ヶ鼻堤防とそこへ続く堤防に入れないとの報告あり）、外港では釣りができないと考えたほうがよい。公式の公表は見つかっていない。銚子で釣りをするなら、立入禁止の場所には入らず、現地の掲示に従うこと。"
  },
  "choshi-soto-boutei-e8": {
    "fishingBan": {
      "scope": "full",
      "reason": "釣りサイトによると、銚子市漁協の告知で2023年9月以降、夫婦ヶ鼻堤防など銚子港の外側の堤防は関係者以外立入禁止とされます（2026年3月時点でも入れないとの報告あり）。公式発表は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://anglers.jp/areas/3367",
        "https://tsuriyoho.com/port/choshi-gyokou"
      ],
      "sourceNote": "銚子市漁協の告知を伝える釣りサイト",
      "confirmedAt": "2026-11-28"
    }
  },
  "choshi-marina-teibo": {
    "fishingBan": {
      "scope": "partial",
      "reason": "マリーナ内は立入禁止・釣り禁止という点で釣りサイトの記述は一致しています。マリーナを囲う堤防については「立入禁止」とするサイトと「出入り自由」とするサイトに分かれます。港湾管理者（千葉県）の公式な告知は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://tsurimap.net/chiba/choshi-marina-teibou",
        "https://fish-on-search.jp/fishing-spot/choshi-marina/",
        "https://fishing.nabeconblog.com/chiba-07-tyoushimarina/",
        "https://www.gyonet.jp/place/kanto/chiba/2/4112.html"
      ],
      "sourceNote": "釣りサイト（堤防の扱いはサイトにより食い違い）",
      "confirmedAt": "2026-11-28"
    }
  },
  "shimonoseki-port": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、南風泊地区では波止・消波ブロック・道路沿いの外海側護岸が立入禁止で、釣りができるのは港内の岸壁の一部に限られるとされます。西波止の入口には「漁業関係者以外立入禁止」の掲示があるとの記述もあります。管理者（山口県）の公式発表は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://www.turi-search.jp/2018/09/14/%E4%B8%8B%E9%96%A2%E5%B8%82-%E5%8D%97%E9%A2%A8%E6%B3%8A%E6%B8%AF/",
        "https://fishcast.jp/restrictions/yamaguchi",
        "https://tsuriyoho.com/port/shimonoseki-kou"
      ],
      "sourceNote": "現地の掲示を伝える釣りサイト（2018年の記事が中心）",
      "confirmedAt": "2026-11-28"
    },
    "notice": "※南風泊地区の波止・消波ブロック・外海側の護岸は立入禁止との情報があります（公式の公表は未確認）。"
  },
  "hikoshima-hayatomari-w6": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、南風泊港では波止・テトラ・道路沿いの外海側護岸・沖の一文字波止が立入禁止で、釣りができるのは港内の岸壁の一部に限られるとされます。公式発表は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://www.turi-search.jp/2018/09/14/%E4%B8%8B%E9%96%A2%E5%B8%82-%E5%8D%97%E9%A2%A8%E6%B3%8A%E6%B8%AF/",
        "https://fishcast.jp/restrictions/yamaguchi",
        "http://d-tako0701.cocolog-nifty.com/blog/2017/10/post-82aa.html"
      ],
      "sourceNote": "現地の掲示を伝える釣りサイト・ブログ",
      "confirmedAt": "2026-11-28"
    }
  },
  "nishiura-gyoko-teibo-fukuoka": {
    "fishingBan": {
      "scope": "partial",
      "reason": "2026年8月ごろから、防波堤の途中にフェンスと扉が設けられ、その先と荷捌き所が関係者以外立入禁止になったと、釣りメディアや個人ブログが伝えています。管理者の福岡市による告知は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://fishhook-line.com/2026/08/19/%E6%82%B2%E5%A0%B1-%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%EF%BC%9F%E7%A6%8F%E5%B2%A1%E5%B8%82%E5%86%85%E3%81%A7%E3%82%82%E5%B1%88%E6%8C%87%E3%81%AE%E4%BA%BA%E6%B0%97%E6%BC%81%E6%B8%AF%E3%81%AB/",
        "https://fukuoka-leapup.jp/city/202507.59018",
        "https://plaza.rakuten.co.jp/uchounotawagoto/diary/202608120000/"
      ],
      "sourceNote": "釣りメディア（2026年10月追記）と個人ブログ（2026/8/12）。市の資料には西浦漁港の放置艇51隻の報告（https://www.city.fukuoka.lg.jp/shisei/kouhou-hodo/hodo-happyo/2025/documents/250909pbpuresu.pdf）があるだけで、立入禁止の告知はない",
      "confirmedAt": "2026-11-28"
    }
  },
  "mera-gyokou-shizuoka": {
    "fishingBan": {
      "scope": "partial",
      "reason": "静岡県の告知で、2024年10月1日から妻良漁港親水施設の開放は7月1日〜9月30日（8:30〜17:00）になりました。期間外は施設全体が関係者以外立入禁止です。白灯堤防・先端・外側テトラの立入禁止は釣りサイトの情報です。",
      "sourceUrls": [
        "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/040/189/meragyokoushinnsuishisetsu.pdf",
        "https://tsuribaannai.com/merafishport/",
        "https://uosoku.com/home/tokai/shizuoka/izu/mera/"
      ],
      "confirmedAt": "2026-11-28"
    }
  },
  "sado-himezu-gyokou": {
    "fishingBan": {
      "scope": "partial",
      "reason": "新潟県は、転落事故が起きているため漁港の防波堤への立入を禁止しています。姫津漁港は西防波堤のみ釣り場として開放され、開放期間は5月1日〜10月31日、時間は10時〜16時です。気象や修繕で閉鎖されることがあります。",
      "sourceUrls": [
        "https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html",
        "https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html"
      ],
      "confirmedAt": "2026-11-28"
    }
  },
  "tomakomai-nishi-port": {
    "fishingBan": {
      "scope": "partial",
      "reason": "苫小牧港管理組合は、防波堤・離岸堤・波消しブロックを関係者以外立入禁止としています。ふ頭（岸壁・荷さばき地）でも釣りを控えるよう求めています。釣りができるのは管理組合が指定した施設（入船公園など）に限られます。",
      "sourceUrls": [
        "https://www.jptmk.com/040citizens/05keepoff.html"
      ],
      "confirmedAt": "2026-11-28"
    },
    "notice": "※苫小牧港管理組合は、防波堤・離岸堤・波消しブロックを関係者以外立入禁止としています。"
  },
  "oiso-port-west-breakwater": {
    "fishingBan": {
      "scope": "partial",
      "reason": "大磯町は、東防波堤を「大磯港活性化整備計画」に基づく立入禁止区域としています。釣りができるのは西防波堤の港内側の釣り場です。",
      "sourceUrls": [
        "https://www.town.oiso.kanagawa.jp/soshiki/sangyokankoubu/sangyo/tanto/oisoko/1358496911892.html",
        "https://hama-angler.com/archives/38118"
      ],
      "confirmedAt": "2026-11-28"
    }
  },
  "otomi-oohato": {
    "fishingBan": {
      "scope": "full",
      "reason": "若狭高浜観光協会の告知によると、2024年3月から、音海大波止は事故防止のため立入禁止です。2026年現在も入口にフェンスと看板があるとされます。町・県（管理者）の告知は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://wakasa-takahama.jp/2024037382/",
        "https://wakasa-takahama.jp/2024047672/",
        "https://tsuritasu.com/diary_otomiohato_ban_20240320/",
        "https://canpblog.com/2026/02/25/%E3%80%902026%E5%B9%B4%E6%9C%80%E6%96%B0%E3%80%91%E9%9F%B3%E6%B5%B7%E5%A4%A7%E6%B3%A2%E6%AD%A2%E3%81%AF%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E3%83%BB%E9%96%89%E9%8E%96%E4%B8%AD%EF%BC%81%E7%A6%8F/"
      ],
      "sourceNote": "若狭高浜観光協会の公式告知「音海大波止での釣りについて」（2024年3月・4月）と釣りサイト。観光協会は管理者ではないため準公式",
      "confirmedAt": "2026-11-28"
    },
    "description": "高浜町音海にある巨大な防波堤。かつては若狭湾の釣り場として知られたが、2024年3月から事故防止のため立入禁止になっている（若狭高浜観光協会の告知）。高さがあり転落の危険もあるため、入らず、別の釣り場を選んでほしい。"
  },
  "nishinomiyahama": {
    "fishingBan": {
      "scope": "partial",
      "reason": "兵庫県尼崎港管理事務所は、西宮内防波堤（通称・西宮ケーソン）への立入を禁止しています（2024年2月末からフェンスで封鎖と報道）。西宮浜全体が釣り禁止という意味ではありません。",
      "sourceUrls": [
        "https://web.pref.hyogo.lg.jp/org/amagasakikokanri/documents/nishinomiya.pdf",
        "https://tsuriba-navi.com/nishinomiya_caisson/",
        "https://tsurikatsu.com/6511/"
      ],
      "confirmedAt": "2026-11-28"
    }
  },
  "shioya-gyoko": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、塩屋漁港の大波止は立入禁止で、釣りができるのは短波止・東波止など一部に限られます（2026年7月確認との記載あり）。大波止の全体か先端だけかはサイトにより異なります。神戸市の公式告知は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://fishingnavi-kansai.com/shioya-fishing-point-underwater/",
        "https://tsuriba-navi.com/shioya-gyoko/"
      ],
      "sourceNote": "現地の掲示を伝える釣りサイト",
      "confirmedAt": "2026-11-28"
    },
    "notice": "※大波止は立入禁止との情報があります（公式の公表は未確認）。"
  },
  "maiko-gyoko": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、舞子漁港（西舞子）北西側の波止ブロックは柵があり立入禁止です。近隣のアジュール舞子では、2024年11月から国の立入制限が出され、2025年に一部が解除されています。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://lifewak.com/nishimaiko/",
        "https://lifewak.com/kobe-nishimaiko/",
        "https://tsuriba-navi.com/%E3%80%902025%E5%B9%B4%E6%9C%80%E6%96%B0%E6%83%85%E5%A0%B1%E3%80%91%E5%A4%A7%E8%94%B5%E6%B5%B7%E5%B2%B8%E3%83%BB%E8%88%9E%E5%AD%90%E5%85%AC%E5%9C%92%E3%83%BB%E3%82%A2%E3%82%B8%E3%83%A5%E3%83%BC/"
      ],
      "sourceNote": "釣りサイト。アジュール舞子の制限は国交省姫路河川国道事務所の記者発表（https://www.kkr.mlit.go.jp/himeji/kisya/2024/20241113）。漁港そのものの制限ではない",
      "confirmedAt": "2026-11-28"
    }
  },
  "minato-ko-minamiawaji": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトの2019年6月の調査では、長波止の付け根付近から並んで延びる桟橋に立入禁止のフェンスがありました。赤灯台の長波止にはフェンスがなく、釣り禁止ではないとされます。現在の状況と公式の告知は確認できていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://hyougo-awajisima.okaturitai.com/4awajishima-nishi/05minato/"
      ],
      "sourceNote": "釣りサイトの現地調査（2019年6月）",
      "confirmedAt": "2026-11-28"
    }
  },
  "ine-gyoko": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、伊根では平田駐車場前の堤防や浮き桟橋など一部が釣り禁止です。漁業施設・船着き場付近と、立入禁止の看板がある場所でも釣りは禁止とされます。舟屋は個人の所有物で、観光協会が配慮を求めています。「舟屋前面は釣り禁止」と明記した公式の告知は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://tsuriyoho.com/port/ine-gyokou",
        "https://kitakinki-turiba-navi.com/inegyokou/",
        "https://www.ine-kankou.jp/first"
      ],
      "sourceNote": "釣りサイトと伊根町観光協会の案内（舟屋は私有物との注意）",
      "confirmedAt": "2026-11-28"
    },
    "notice": "※堤防や浮き桟橋の一部、漁業施設・船着き場付近は釣り禁止との情報があります（公式の公表は未確認）。"
  },
  "okinawa-naha-migusuku-bulk": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、三重城の漁港内（船着き場）は釣り禁止で、釣りができるのはフェンス裏や外海側に限られます。駐車場は21時に閉まります。那覇港管理組合・那覇市の公式告知は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://turido.net/migusuku/",
        "https://fukase-fishing-info.com/fishing-point-01/",
        "https://tokyo360photo.com/miegusuku-harbor"
      ],
      "sourceNote": "現地の看板を伝える釣りサイト・ブログ",
      "confirmedAt": "2026-11-28"
    }
  },
  "chigasaki-headland": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、ヘッドランド（Tバー）の上と先端のテトラ帯は立入禁止です。根元の砂浜では投げ釣りができるとされます。神奈川県・茅ヶ崎市の公式告知は見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://tsuribaannai.com/chigasakiheadland/",
        "https://turiba.tokyo/2021/06/19/chigasaki-hedland-fishing/",
        "https://tokyo360photo.com/chigasaki-coast-fishing"
      ],
      "sourceNote": "釣りサイト",
      "confirmedAt": "2026-11-28"
    },
    "notice": "※ヘッドランド（Tバー）の上と先端のテトラ帯は立入禁止との情報があります。釣りは根元の砂浜から。"
  },
  "numazu-port": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、沼津港では赤灯台・白灯台のある堤防が立入禁止で、港内の釣り禁止区域は広がっています。「深海水族館前は釣り禁止」の根拠は見つかりませんでした。県・市の公式告知も見つかっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://ameblo.jp/salt-angler1990/entry-12427661120.html",
        "https://suzuki-shounika.com/fishing-prohibited-at-numazu-port/"
      ],
      "sourceNote": "釣りサイト・ブログ",
      "confirmedAt": "2026-11-28"
    },
    "notice": "※赤灯台・白灯台のある堤防は立入禁止との情報があります（公式の公表は未確認）。"
  },
  "sakai-senboku-port": {
    "fishingBan": {
      "scope": "partial",
      "reason": "大阪府は、大阪府港湾施設条例に基づき、堺泉北港の大浜5号・助松・小松・松の浜・汐見・夕凪などの岸壁と関連施設を立入制限区域に指定しています（前面水域を含む）。釣りサイトでは、ほかの防波堤も立入禁止とされます。",
      "sourceUrls": [
        "https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html",
        "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html",
        "https://jpcmap.com/fishing/map/osaka/senshu/sakai-senboku-port"
      ],
      "confirmedAt": "2026-11-28"
    },
    "notice": "※堺泉北港の岸壁の多くは大阪府の立入制限区域です。釣りは開放された護岸に限られます。"
  },
  "hakata-wharf": {
    "fishingBan": {
      "scope": "partial",
      "reason": "釣りサイトによると、ベイサイドプレイス前とフェリー乗り場の岸壁は釣り禁止で、釣りは対岸のイベント広場周辺やサンセットパーク内に限られます（約5年前の記事）。福岡市港湾管理課は、条例で釣りを禁止してはいないが積極的に認めてもいない、と説明しているそうです。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://tsuritai.com/hakatawan/chuoufuto/",
        "https://yumuya-brog.com/hakatahutou20260914/",
        "https://fukuoka-leapup.jp/city/202407.34117"
      ],
      "sourceNote": "釣りサイト・ブログ（市の見解は2026年9月のブログでの引用）",
      "confirmedAt": "2026-11-28"
    },
    "notice": "※ベイサイドプレイス前とフェリー乗り場の岸壁は釣り禁止との情報があります（公式の公表は未確認）。"
  },
  "tateyama-jieitai-breakwater": {
    "fishingBan": {
      "scope": "full",
      "reason": "釣りサイトや報道によると、館山自衛隊堤防（館山港2号防波堤）は自衛隊敷地を通る必要があり、2020年ごろから立入禁止で釣りはできません。釣り場として使えるか、国・県が検討しています（試し釣り調査あり）が、開放は決まっていません。",
      "basis": "unofficial",
      "sourceUrls": [
        "https://tsuricast.jp/chiba/uchibo/tateyama/tateyama-jieitai-breakwater",
        "https://news.yahoo.co.jp/articles/95ab588812a315f67a3376b792533867e92f538d",
        "https://jpcmap.com/fishing/map/chiba/nanbou/tateyama-embankment",
        "https://www.pref.chiba.lg.jp/kouwan/press/2024/documents/press-r6tsuribunka.pdf"
      ],
      "sourceNote": "釣りサイト・房日新聞の報道。千葉県の釣り文化振興モデル港の発表では、2号防波堤は「活用方策を検討」とされる",
      "confirmedAt": "2026-11-28"
    },
    "description": "館山市の自衛隊基地横にある堤防（館山港2号防波堤）。かつては釣り場として知られたが、2020年ごろから立入禁止で、釣りはできないとされている（公式の公表は未確認）。堤防には入らず、別の釣り場を選んでほしい。"
  },
  "sakai-ohama-futo": {
    "fishingBan": {
      "scope": "partial",
      "reason": "大阪府は、大阪府港湾施設条例に基づき、堺泉北港の大浜5号岸壁などを立入制限区域に指定しています（前面水域を含む）。釣りサイトでは、ほかの防波堤も立入禁止とされます。",
      "sourceUrls": [
        "https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html",
        "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html",
        "https://jpcmap.com/fishing/map/osaka/senshu/sakai-senboku-port"
      ],
      "confirmedAt": "2026-11-28"
    },
    "notice": "※大浜5号岸壁などは大阪府の立入制限区域です。釣りは開放された護岸に限られます。"
  },
};

export const spotBanOverrides: Record<string, SpotBanOverride> = {
  // ─────────── 指示書03（2026-11-23） ───────────
  "kagoshima-port": kagoshimaPort(
    "鹿児島市本港新町、桜島フェリーターミナルのある鹿児島港本港区。港湾を管理する鹿児島県は、岸壁について事故防止の観点から原則として関係者以外の立入を禁止しており、本港区の一部の岸壁は保安法に基づく制限区域にもなっている。フェリーターミナル周辺の岸壁で釣りをすることはできない。錦江湾で釣りをするなら、釣りが認められた施設や場所を選び、現地の掲示に従ってほしい。"
  ),
  "kagoshima-kita-futo-w6": kagoshimaPort(
    "鹿児島港本港区の北ふ頭。北ふ頭1号岸壁は国際船舶・港湾保安法に基づく制限区域で、立入には鹿児島県の許可証が必要になる。港湾を管理する鹿児島県は、岸壁について原則として関係者以外の立入を禁止しており、北ふ頭で釣りをすることはできない。錦江湾で釣りをするなら、釣りが認められた施設や場所を選び、現地の掲示に従ってほしい。"
  ),
  "kagoshima-shinko": kagoshimaPort(
    "鹿児島市の鹿児島港。港湾を管理する鹿児島県は、岸壁について事故防止の観点から原則として関係者以外の立入を禁止しており、フェリーの見送りでも岸壁には入れないと案内している。港の岸壁で釣りをすることはできない。錦江湾で釣りをするなら、釣りが認められた施設や場所を選び、現地の掲示に従ってほしい。"
  ),
  "tokuyama-dam-gifu": TOKUYAMA_DAM,

  // ─────────── 全面禁止 ───────────
  "nanko-kita-breakwater": {
    fishingBan: {
      scope: "full",
      reason:
        "大阪港湾局は、南港北防波堤（住之江区南港北3丁目地先）を大阪市港湾施設条例第10条に基づく立入禁止区域に指定しています。防波堤の全長（約350m）が対象のため、釣りはできません。近くでは大阪南港魚つり園護岸が、時間を区切って釣りのできる区域とされています。",
      sourceUrls: OSAKA_PORT_BAN_URLS,
      confirmedAt: CONFIRMED,
      alternativeSpotSlugs: ["osaka-nanko-fishing-park"],
    },
    description:
      "大阪市住之江区、南港エリア北側の防波堤。大阪港湾局が大阪市港湾施設条例に基づく立入禁止区域に指定しており、防波堤の全長が対象のため、現在は立ち入りも釣りもできません。南港で釣りをするなら、時間を区切って開放されている大阪南港魚つり園護岸を利用してください（水曜・年末年始は休み）。",
  },
  "kobe-wadabou": {
    fishingBan: {
      scope: "full",
      reason:
        "神戸市は、和田岬防波堤をはじめ神戸港の主要な防波堤を立入禁止区域としています。防波堤は一般の利用を想定した施設ではなく転落の危険があるためで、遊漁船事業者などによる防波堤への瀬渡しも禁止しています。",
      sourceUrls: [
        "https://www.city.kobe.lg.jp/a42810/kouwanshisetu/tachiirikinnshi.html",
        "https://www.city.kobe.lg.jp/documents/37319/20260730154217.pdf",
      ],
      confirmedAt: CONFIRMED,
      alternativeSpotSlugs: ["kobe-airport-gogan"],
    },
    description:
      "神戸港・和田岬の沖にある防波堤（和田防）。港湾管理者の神戸市は、和田岬防波堤を含む神戸港の主要な防波堤を立入禁止区域としており、渡船（瀬渡し）で防波堤に渡ることも禁止しています。現在ここで釣りはできません。神戸港周辺で釣りをするなら、市が港湾施設で唯一釣りを認めている神戸空港島の親水護岸や、垂水区の平磯海づり公園を利用してください。",
  },
  // SNS「タチウオが釣れる兵庫の釣り場TOP10」へのコメント指摘を受けて、掲載10件を公式資料で確認（2026-11-21）
  "suma-ko-hitomoji": {
    fishingBan: {
      scope: "full",
      reason:
        "神戸市は、須磨港南防波堤・須磨港西波除堤など須磨海岸の各防波堤・離岸堤を立入禁止区域に指定しています。防波堤は一般の立ち入りを想定した施設ではなく転落の危険があるためで、遊漁船事業者などによる瀬渡しも禁止しています。",
      sourceUrls: ["https://www.city.kobe.lg.jp/documents/37319/kisei2.pdf", "https://www.city.kobe.lg.jp/a42810/kouwanshisetu/tachiirikinnshi.html"],
      confirmedAt: CONFIRMED,
      alternativeSpotSlugs: ["kobe-airport-gogan"],
    },
    description:
      "須磨港沖の防波堤（一文字）。港湾管理者の神戸市は、須磨港南防波堤・西波除堤など須磨海岸の防波堤・離岸堤を立入禁止区域としており、渡船（瀬渡し）で防波堤に渡ることも禁止しています。現在ここで釣りはできません。神戸周辺で釣りをするなら、市が港湾施設で唯一釣りを認めている神戸空港島の親水護岸や、垂水区の平磯海づり公園を利用してください。",
  },
  "minami-ashiyahama": MINAMI_ASHIYA,
  "minami-ashiyahama-veranda": MINAMI_ASHIYA,

  "port-island-north-park": {
    fishingBan: {
      scope: "full",
      reason:
        "神戸市は、神戸港の岸壁・物揚場・護岸での魚釣りを禁じており、港の緑地（公園）でも魚類の捕獲が禁じられているため、ポートアイランド北公園を含む神戸港内では釣りができません。神戸港の港湾施設で釣りができるのは、神戸空港島の親水護岸だけです。",
      sourceUrls: KOBE_PORT_FISHING_URLS,
      confirmedAt: CONFIRMED,
      alternativeSpotSlugs: ["kobe-airport-gogan"],
    },
    description:
      "神戸ポートアイランドの北端にある公園の護岸。神戸の街並みと海を一望できる夜景スポットだが、神戸市は神戸港の護岸や港の緑地（公園）での魚釣りを禁じており、ここで釣りはできない。神戸港で釣りをするなら、市が港湾施設で唯一釣りを認めている神戸空港島の親水護岸を利用してほしい。",
  },
  "tokyokou-harumi-futou-a13": {
    fishingBan: {
      scope: "full",
      reason:
        "東京都港湾局は、晴海ふ頭公園の「公園内の主なルール」で釣りを禁止しています。隣接する晴海緑道公園（中央区晴海四丁目の海側）は、一部のエリアを除いて釣りができる公園として案内されています。",
      sourceUrls: [
        "https://www.kouwan.metro.tokyo.lg.jp/kanko/harumi_kaien.pdf",
        "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/guide25_01",
      ],
      confirmedAt: CONFIRMED,
    },
    description:
      "中央区晴海の埠頭に整備された都立の海上公園。東京湾の夜景を望む都心のウォーターフロントだが、東京都港湾局は晴海ふ頭公園での釣りを禁止している。近くで釣りをするなら、一部のエリアを除いて釣りができる晴海緑道公園（晴海四丁目の海側）を利用し、現地の掲示に従ってほしい。",
  },

  // ─────────── 一部禁止・条件付き ───────────
  "maishima-gogan": MAISHIMA,
  "maishima-gogan-a11": MAISHIMA,
  "maishima-seaside-promenade": MAISHIMA,
  "maishima-tsuri": MAISHIMA,

  "rokko-island-marine-park": {
    // 本文はすでに「有料の釣りゾーン内に限られる」と書いているので差し替えない
    fishingBan: {
      scope: "partial",
      reason:
        "神戸市は神戸港の護岸・緑地での魚釣りを禁じています。六甲アイランドマリンパークでは、市が公募した事業者による有料の釣りゾーン「海釣りGO六甲マリンパーク」が実証事業として運営されており、釣りができるのはこのゾーンの中だけです。",
      sourceUrls: ["https://www.city.kobe.lg.jp/a49918/20240301.html", KOBE_PORT_FISHING_URLS[0]],
      confirmedAt: CONFIRMED,
    },
  },

  "odawara-hayakawa-port": ODAWARA,
  "odawara-hayakawa-kou-e8": ODAWARA,
  "odawara-kou-hayakawa-a11": ODAWARA,

  "umikaze-park": {
    fishingBan: {
      scope: "partial",
      reason:
        "横須賀市は、うみかぜ公園での釣りは平日のみ可能で、土日祝日は釣り禁止と案内しています。園内の展望台4か所は終日釣り禁止です。休日に釣りをするなら、隣接する市の「海辺つり公園」を利用できます。",
      sourceUrls: [
        "https://www.city.yokosuka.kanagawa.jp/5820/minato/amenity_kouen/umikaze/index.html",
        "https://www.city.yokosuka.kanagawa.jp/5820/minato/amenity_kouen/umituri/index.html",
      ],
      confirmedAt: CONFIRMED,
      alternativeSpotSlugs: ["umibe-tsuri-park"],
    },
    notice: "※うみかぜ公園の釣りは平日のみ。土日祝日と、展望台4か所（終日）は釣り禁止です（横須賀市）。",
  },

  "yokohama-honmoku-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason:
        "横浜市港湾局は、市が管理するふ頭の岸壁・防波堤・護岸などの港湾施設について、保安と荷役作業の安全のため一般の立ち入りを制限しており、本牧ふ頭防波堤は立入禁止としています。本牧ふ頭で釣りをするなら、市の「本牧海づり施設」を利用するよう案内しています。",
      sourceUrls: YOKOHAMA_PORT_URLS,
      confirmedAt: CONFIRMED,
      alternativeSpotSlugs: ["honmoku-fishing"],
    },
    description:
      "横浜・本牧ふ頭の護岸。横浜市は、ふ頭の岸壁・防波堤・護岸への一般の立ち入りを制限しており、本牧ふ頭防波堤は立入禁止としている。本牧で釣りをするなら、市が運営する本牧海づり施設（営業中）を利用してほしい。足場が整備され、アジ・サバのサビキやクロダイ、メバルなどが狙える。",
  },
  "daikoku-futo-ryokuchi-kouen": {
    fishingBan: {
      scope: "partial",
      reason:
        "横浜市港湾局は、ふ頭の岸壁・防波堤などへの一般の立ち入りを制限しており、大黒防波堤は立入禁止としています。大黒ふ頭で釣りをするなら、市の「大黒海づり施設」を利用するよう案内しています。",
      sourceUrls: YOKOHAMA_PORT_URLS,
      confirmedAt: CONFIRMED,
      alternativeSpotSlugs: ["daikoku-fishing-facility"],
    },
    description:
      "横浜ベイブリッジの袂、大黒ふ頭の緑地。横浜市は、ふ頭の岸壁・防波堤への一般の立ち入りを制限しており、大黒防波堤は立入禁止としている。大黒ふ頭で釣りをするなら、市が運営する大黒海づり施設を利用してほしい。駐車場・トイレがあり、アジ・イワシのサビキやシーバス、秋のタチウオなどが狙える。",
  },

  "kasai-rinkai-park": {
    fishingBan: {
      scope: "partial",
      reason:
        "東京都港湾局は、葛西臨海公園の前に広がる葛西海浜公園について「砂浜・葛西渚橋での釣りはできません」と案内しています。東なぎさは環境保全のため一般の立ち入りが禁止されています。葛西海浜公園は区域などに制限のある釣りができる公園なので、現地の掲示に従ってください。",
      sourceUrls: [
        "https://www.kouwan.metro.tokyo.lg.jp/kanko/10_kaijokouen_kasai_202404.pdf",
        "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/guide25_01",
      ],
      confirmedAt: CONFIRMED,
    },
    description:
      "東京湾に面した広大な都立公園。前に広がる葛西海浜公園は、砂浜（西なぎさ）と葛西渚橋での釣りが禁止され、東なぎさは立入禁止になっている（東京都港湾局）。釣りができるのは区域の制限を守れる場所だけなので、現地の掲示を必ず確認してほしい。秋のハゼなどが狙える。水族園や大観覧車もあり、家族連れの一日レジャーにも向く。",
  },

  "hakata-suzaki-futo-a9": HAKATA_SUZAKI,
  "hakata-suzaki-gokan": HAKATA_SUZAKI,

  // ─────────── 2026-11-21 一斉監査の反映 ───────────
  ...SENDAI_SHIOGAMA_FULL,
  "sendai-ko-chuo-koen": SENDAI_PARK,
  "sendai-chuo-park": SENDAI_PARK,
  ...YAMAGATA_FULL,
  ...NIIGATA_FULL,
  "niigata-nishi-port": NIIGATA_PARTIAL,
  "niigata-higashi-kou": NIIGATA_PARTIAL,
  "niigata-higashiko-dai2-bohatei": NIIGATA_PARTIAL,
  "niigata-higashikou-dai2-bouhatei": NIIGATA_PARTIAL,
  "niigata-higashikou-daini-bohatei-a12": NIIGATA_PARTIAL,
  ...OARAI_FULL,
  "yaizu-ko": YAIZU_GYOKO,
  "yaizu-shinko": YAIZU_GYOKO,
  "yaizu-shinko-teibo": YAIZU_GYOKO,
  "tambarako-dam-a12": TAMBARA,
  // 小樽市のページが小樽港の防波堤（北・南・島）を紹介したうえで「防波堤は越波等により危険なため立入禁止」としている
  "otaru-kita-bouhatei": {
    fishingBan: {
      scope: "full",
      reason:
        "小樽市は、北防波堤・南防波堤・島防波堤からなる小樽港の防波堤について、波が越えるなど危険なため立入禁止としています（2026年2月10日更新のページ）。北防波堤に入って釣りをすることはできません。",
      sourceUrls: ["https://www.city.otaru.lg.jp/docs/2026011900021/"],
      confirmedAt: "2026-12-25",
    },
    description:
      "小樽港の北側に延びる歴史のある防波堤。小樽市は、波が越えるなど危険なため小樽港の防波堤を立入禁止としており、ここで釣りはできません。小樽港の周辺で釣りをするなら、立入禁止になっていない場所を選び、現地の掲示に従ってください。",
  },
  // スポット自体が消波ブロックの上なので、注記ではなく本文を差し替える（消波ブロックは全面立入禁止）
  "hayakawa-kakou-tetra-e8": {
    fishingBan: { ...ODAWARA.fishingBan, scope: "full" },
    description:
      "小田原市・早川河口の消波ブロック（テトラ）帯。神奈川県西部漁港事務所は、小田原漁港（早川港）の消波ブロックの上を全面的に立入禁止としており、このテトラ帯に乗って釣りをすることはできません。立入禁止の場所に入ると軽犯罪法違反になるおそれがあります。早川周辺で釣りをするなら、立入禁止でない岸壁で、現地の掲示に従ってください。",
  },
  "fukuura-ganpeki": {
    fishingBan: {
      scope: "full",
      reason:
        "横浜市港湾局は、市が管理するふ頭の岸壁・防波堤・護岸などの港湾施設について、保安と荷役作業の安全のため一般の立ち入りを制限しており、海づり施設を除いて立ち入り・釣りはできません。横浜港で釣りをするなら、市の本牧・大黒・磯子の海づり施設を利用するよう案内しています。",
      sourceUrls: YOKOHAMA_PORT_URLS,
      confirmedAt: CONFIRMED,
      alternativeSpotSlugs: ["daikoku-fishing-facility", "honmoku-fishing"],
    },
    description:
      "横浜市金沢区福浦の岸壁。かつては八景島シーパラダイスの対岸でタチウオやアジが狙える釣り場として知られたが、横浜市港湾局は、ふ頭の岸壁・防波堤・護岸への一般の立ち入りを海づり施設を除いて制限しており、現在ここで釣りはできません。横浜港で釣りをするなら、市が運営する本牧・大黒・磯子の海づり施設を利用してください。",
  },
  // 禁止は海岸全体ではなく高潮対策護岸の遊歩道。このページの釣り場はその遊歩道なので full にする（2026-12-31 確認）
  "mabori-kaigan": {
    fishingBan: {
      scope: "full",
      reason:
        "横須賀市は、馬堀海岸の海沿いにある高潮対策護岸の遊歩道を釣り禁止としています。現地に「つり禁止」の掲示があり、土日祝日を中心に巡回と注意が行われています。立入禁止の消波ブロックに入ると警察の摘発を受けることもあります。市のページには、禁止区間の始まりと終わりまでは書かれていません。",
      sourceUrls: ["https://www.city.yokosuka.kanagawa.jp/voicebank/9213.html"],
      confirmedAt: "2026-12-31",
      alternativeSpotSlugs: ["umibe-tsuri-park"],
    },
    description:
      "横須賀市馬堀海岸の海沿いに続く、高潮対策護岸の遊歩道。シーバスやカレイの釣り場として紹介されてきたが、横須賀市はこの遊歩道を釣り禁止としており、ここで釣りはできません。土日祝日を中心に巡回も行われています。横須賀市内で釣りをするなら、平成町の海辺つり公園を利用してください。",
  },
  "akashi-kaikyo-bridge-shita": {
    fishingBan: {
      scope: "full",
      reason:
        "神戸市は、神戸港の岸壁・物揚場・護岸・防波堤での魚釣りを禁じており、港の緑地でも魚類の捕獲が禁じられています。神戸港の港湾施設で釣りができるのは、神戸空港島の親水護岸など市が開放している施設だけです。",
      sourceUrls: KOBE_PORT_FISHING_URLS,
      confirmedAt: CONFIRMED,
      alternativeSpotSlugs: ["kobe-airport-gogan"],
    },
    description:
      "明石海峡大橋の下、舞子側（神戸市垂水区）の護岸。潮通しの良い海峡に面し青物の回遊ルートとして知られてきたが、神戸市は神戸港の岸壁・護岸・防波堤での魚釣りを禁じており、現在ここで釣りはできません。神戸周辺で釣りをするなら、市が港湾施設で釣りを認めている神戸空港島の親水護岸や、垂水区の平磯海づり公園を利用してください。",
  },
  ...Object.fromEntries(TOTTORI_GYOKO_SLUGS.map((slug) => [slug, TOTTORI_GYOKO])),
  ...AUDIT_1125_OVERRIDES,
  ...UNIFY_1128_OVERRIDES,
  ...AYUKAWA_OVERRIDES,
  ...INUBASHIRI_OVERRIDES,
  ...PREF_BAN_OVERRIDES,
  ...CHIBA_1221_OVERRIDES,
  ...AUDIT_1225_OVERRIDES,
  ...BENCHMARK_1226_OVERRIDES,
  ...RIVERS_1231_OVERRIDES,
  ...RIVERS_TOCHIGI_TOKYO_OVERRIDES,
  ...RIVERS_GIFU_SHIGA_OVERRIDES,
  ...RIVERS_NAGANO_YAMANASHI_OVERRIDES,
  ...RIVERS_WEST_OVERRIDES,
  ...RIVERS_KINKI_OVERRIDES,
  ...RIVERS_KANTO_TOKAI_OVERRIDES,
  ...RIVERS_TOHOKU_S_OVERRIDES,
  ...RIVERS_TOHOKU_N_OVERRIDES,
};
