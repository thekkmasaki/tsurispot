/**
 * アフィリエイト商品データ
 *
 * ユーザー提供のアフィリエイトリンクのみを使用。
 * 勝手にリンクを生成しないこと。
 */

export interface AffiliateProduct {
  id: string;
  name: string;
  url: string;
  description: string;
  /** どの釣り方に関連するか（部分一致で判定） */
  methodKeywords: string[];
  /** どの魚種に効くか（スポットの釣れる魚名と部分一致で加点。旬魚×専用ギアの文脈提案用） */
  fishKeywords?: string[];
  /** どの季節に関連するか */
  seasons: ("spring" | "summer" | "autumn" | "winter" | "all")[];
  category: "tackle" | "bait" | "wear" | "accessory" | "book";
  /** 特定の都道府県でのみ表示する（未指定なら全国対象） */
  prefectures?: string[];
  /** 価格帯の目安（表示用） */
  priceRange?: string;
  /**
   * 商品写真。public/images/affiliate/ に置いた画像のパス（例: "/images/affiliate/xxx.jpg"）
   * Amazon の画像は規約上ダウンロードして自サーバーに置けないため使わない。
   * 現在の画像はメーカー・販売店の商品写真の一時利用。将来アフィリエイト公式画像に差し替える前提。
   */
  image?: string;
  /** 編集部おすすめフラグ（高単価・高品質商品に設定） */
  isRecommended?: boolean;
}

/**
 * 月から季節を判定
 */
export function getSeasonFromMonth(month: number): "spring" | "summer" | "autumn" | "winter" {
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter"; // 12, 1, 2
}

/**
 * 高単価商品ID（紹介料が高い商品を優先表示する）
 * ハリス¥300→紹介料¥12 vs 入門セット¥10,000→紹介料¥400
 */
const HIGH_VALUE_PRODUCT_IDS = new Set([
  "af-beginner-set",      // 入門セット ¥8,000-12,000
  "af-rod-shimano",       // ロッド ¥6,000-8,000
  "af-reel-shimano",      // リール ¥2,300-4,700
  "af-eging-rod",         // エギングロッド ¥5,000-10,000
  "af-tackle-box",        // タックルボックス ¥3,900-7,200
  "af-fishing-bag-large", // バッグ40L ¥3,000-5,000
  "af-heated-vest",       // 電熱ベスト ¥3,000-6,000
  "af-daiwa-inner-down",  // ダイワ インナーダウン ¥12,000-16,000
  "af-lifejacket",        // ライフジャケット ¥3,000-8,000
  "af-shimano-polarized-wellington", // 偏光グラス ¥5,000-10,000
]);

/**
 * 提供済みアフィリエイト商品一覧
 */
export const affiliateProducts: AffiliateProduct[] = [
  {
    id: "af-beginner-set",
    name: "釣り入門セット（ロッド・リール・仕掛け付き）",
    url: "https://amzn.to/4l80eDk",
    description: "ロッド・リール・仕掛けがすべて揃った初心者向け豪華セット。これ1つで釣りを始められます。",
    methodKeywords: ["サビキ", "ちょい投げ", "ウキ釣り", "探り釣り", "胴突き"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥8,000〜12,000",
    isRecommended: true,
  },
  {
    id: "af-rod-shimano",
    name: "シマノ ホリデーパック 10-180T",
    url: "https://amzn.to/4s4i64m",
    description: "たたんで持ち運べる1.8mの振り出し竿。堤防のサビキ釣りやちょい投げ、船の小物釣りに使える1本です。",
    methodKeywords: ["サビキ", "ウキ釣り", "ちょい投げ", "投げ釣り", "カゴ釣り", "探り釣り"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥6,000〜8,000",
    isRecommended: true,
  },
  {
    id: "af-reel-shimano",
    name: "シマノ 19 FX 2500（糸付き）",
    url: "https://amzn.to/4atW7Om",
    description: "2.5号のナイロン糸が150m巻いてある、シマノの入門用リール。サビキやウキ釣り、軽いルアー釣りに使えます。",
    methodKeywords: ["サビキ", "ウキ釣り", "ちょい投げ", "投げ釣り", "カゴ釣り", "ルアー", "エギング", "ショアジギ"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥2,300〜4,700",
    isRecommended: true,
  },
  {
    id: "af-eging-rod",
    name: "エギングロッド",
    url: "https://amzn.to/4rLFPqc",
    description: "エギング専用ロッド。しゃくりやすい軽量設計で、アオリイカやヤリイカ狙いに最適です。",
    methodKeywords: ["エギング"],
    fishKeywords: ["アオリイカ", "コウイカ", "ヤリイカ", "ケンサキイカ", "スルメイカ", "モンゴウイカ"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥5,000〜10,000",
    isRecommended: true,
    image: "/images/affiliate/eging-rod-v2.jpg",
  },
  {
    id: "af-lifejacket",
    name: "ライフジャケット",
    url: "https://amzn.to/4s1DpU5",
    description: "装着感が良く、腰に巻いた感じも快適。お手頃価格で初心者やコストを抑えたい方におすすめです。磯釣り・堤防釣りの必需品。",
    methodKeywords: [],
    seasons: ["all"],
    category: "wear",
    priceRange: "¥3,000〜8,000",
    isRecommended: true,
    image: "/images/affiliate/life-jacket-v2.jpg",
  },
  {
    id: "af-shimano-polarized-wellington",
    name: "シマノ 偏光グラス ウェリントングラス01",
    url: "https://amzn.to/4rzZOHr",
    description: "普段使いから釣りまで使えるシマノの定番偏光グラス。水面の反射を抑え、地形や潮の流れが見えるようになり釣果アップに直結。",
    methodKeywords: ["サイトフィッシング", "エギング", "アジング", "メバリング", "渓流ルアー", "ショアジギ", "ルアー", "フカセ"],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥5,000〜10,000",
    isRecommended: true,
    image: "/images/affiliate/shimano-wellington-glass-v2.jpg",
  },
  {
    id: "af-tackle-box",
    name: "メイホウ バケットマウス BM-5000（座れる収納箱）",
    url: "https://amzn.to/4rvRhGx",
    description: "座れる容量20Lの収納箱。ぶっこみ釣りや泳がせ釣りの待ち時間も快適です。",
    methodKeywords: [],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥3,900〜7,200",
  },
  {
    id: "af-fishing-bag-large",
    name: "大容量フィッシングバッグ（40L）",
    url: "https://amzn.to/4aOYPgo",
    description: "約40Lの大容量で釣り道具を一式収納。2層構造で整理しやすく、前後左右のポケットで効率よく分けて収納できます。",
    methodKeywords: [],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥3,000〜5,000",
  },
  {
    id: "af-egi-set",
    name: "エギ ルアー 10本セット（ラトル内蔵・夜光）",
    url: "https://amzn.to/3Nc9r10",
    description: "2.5号・3.0号・3.5号の餌木10本セット。ラトル内蔵で集魚力抜群、夜光タイプで夜釣りにも対応。アオリイカ・ヤリイカ・タコ狙いに。",
    methodKeywords: ["エギング", "タコエギ"],
    fishKeywords: ["アオリイカ", "コウイカ", "ヤリイカ", "ケンサキイカ", "スルメイカ", "マダコ", "イイダコ"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥1,500〜2,500",
    image: "/images/affiliate/egi-set-v2.jpg",
  },
  {
    id: "af-rod-holder",
    name: "第一精工 スーパー受太郎（竿受け）",
    url: "https://amzn.to/4cuGPu5",
    description: "幅15〜85mmの場所に取り付けられる竿受け。ぶっこみ釣りやサビキの置き竿に便利で、両手が空くので仕掛け交換も楽になります。",
    methodKeywords: ["サビキ", "ちょい投げ", "投げ釣り", "ぶっこみ", "ぶっ込み", "ブッコミ", "胴突き", "泳がせ", "吸い込み", "吸込み", "石鯛", "打ち込み", "筏釣り"],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥2,600〜3,900",
  },
  {
    id: "af-harris",
    name: "ハリス（フロロカーボン）",
    url: "https://amzn.to/408jI1f",
    description: "フカセ釣りやウキ釣りに欠かせないハリス。魚に警戒されにくいフロロカーボン素材で、食い渋り時にも効果的です。",
    methodKeywords: ["フカセ", "ウキ釣り", "ウキフカセ", "カゴ釣り", "落とし込み", "ヘチ釣り", "胴突き", "探り釣り", "エサ釣り", "餌釣り", "ミャク釣り", "石鯛", "ヘラブナ", "ヘラ釣り", "へら竿", "ダンゴ釣り", "タナゴ", "延べ竿", "紀州釣り", "前打ち", "筏釣り", "渚釣り"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥300〜800",
  },
  {
    id: "af-fluorocarbon-line",
    name: "フロロカーボンライン",
    url: "https://amzn.to/4tKXyzu",
    description: "感度が高く根ズレに強いフロロカーボンライン。ルアーフィッシングのリーダーやメインラインに最適です。",
    methodKeywords: ["ルアー", "エギング", "アジング", "メバリング", "ショアジギ", "サーフルアー", "ワインド", "渓流ルアー", "ワーム", "ロックフィッシュ", "テキサスリグ", "ミノー", "スプーン", "トップウォーター", "フロッグ", "渓流釣り", "タイラバ"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥500〜1,500",
  },
  {
    id: "af-winter-gloves",
    name: "防寒フィッシンググローブ",
    url: "https://amzn.to/3ZOdinM",
    description: "冬の釣りの必需品。指先が出せるタイプで、仕掛けの操作もしやすい防寒手袋です。",
    methodKeywords: [],
    seasons: ["winter"],
    category: "wear",
    priceRange: "¥1,500〜3,000",
  },
  // 2026-12 ダイワの冬ウェア（Amazon）。短縮URLが無い商品は tag=tsurispot-22 付きの直リンク
  {
    id: "af-daiwa-inner-down",
    name: "ダイワ ライトインナーストレッチダウンジャケット DJ-2620",
    url: "https://www.amazon.co.jp/dp/B08MM9R8Q5?tag=tsurispot-22",
    description: "ダウン90%の薄手インナーダウン。伸びる生地で竿を振っても突っ張らず、レインウェアや防寒着の下に重ねれば冬の堤防・夜釣りでも芯から暖かい。",
    methodKeywords: [],
    seasons: ["winter"],
    category: "wear",
    priceRange: "¥12,000〜16,000",
    isRecommended: true,
  },
  {
    id: "af-daiwa-winter-suit",
    name: "ダイワ RAINMAX ウインタースーツ DW-3526",
    url: "https://www.amazon.co.jp/s?k=%E3%83%80%E3%82%A4%E3%83%AF+DW-3526&tag=tsurispot-22",
    description: "2026年秋冬モデルの上下セットの防寒スーツ。防水のRAINMAX生地に中綿入りで、船釣りや真冬の堤防で波しぶき・雨・風をまとめて防ぐ。ダイワの防寒スーツでは手の届きやすい価格帯。",
    methodKeywords: [],
    seasons: ["winter"],
    category: "wear",
    priceRange: "¥25,000〜32,000",
  },
  {
    id: "af-heated-vest",
    name: "電熱ベスト",
    url: "https://amzn.to/40sdGZ6",
    description: "普段使いもできる電熱ベスト。大容量バッテリー付きで長持ちし、腰まで暖かいと好評。冬の長時間釣行の必需品です。",
    methodKeywords: [],
    seasons: ["winter"],
    category: "wear",
    priceRange: "¥3,000〜6,000",
    isRecommended: true,
  },
  {
    id: "af-mobile-battery",
    name: "モバイルバッテリー",
    url: "https://amzn.to/4s3kDvE",
    description: "釣り場でのスマホ充電やライト・電熱ベストの給電に。大容量タイプで1日安心の備えです。",
    methodKeywords: [],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥2,000〜4,000",
  },
  {
    id: "af-amihime",
    name: "マルキュー アミ姫 ナチュラル（コマセ）",
    url: "https://amzn.to/4c6gaUn",
    description: "チューブタイプで手が汚れにくいコマセ。サビキ釣りのカゴにそのまま詰めて使えます。",
    methodKeywords: ["サビキ", "カゴ釣り"],
    fishKeywords: ["アジ", "イワシ", "サバ", "サッパ", "コノシロ", "メバル"],
    seasons: ["all"],
    category: "bait",
    priceRange: "¥500〜800",
  },
  {
    id: "af-pe-line",
    name: "東レ PEライン（道糸）",
    url: "https://amzn.to/4s45H0i",
    description: "日本繊維メーカー最大手・東レ製のPEライン。感度と強度に優れ、ルアーフィッシングやショアジギングの道糸に最適です。",
    methodKeywords: ["ルアー", "ショアジギ", "エギング", "アジング", "メバリング", "サーフルアー", "ワインド", "ジギング", "タイラバ", "イカメタル", "ロックフィッシュ", "フロッグ", "ビッグベイト", "トローリング"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥1,000〜2,500",
  },
  {
    id: "af-nylon-line",
    name: "東レ ナイロンライン（道糸）",
    url: "https://amzn.to/4s1SPaX",
    description: "視認性が高く天候を選ばず見やすいナイロンライン。強度も高く風にも強い。アタリの把握がしやすいと好評です。",
    methodKeywords: ["サビキ", "ウキ釣り", "フカセ", "カゴ釣り", "投げ釣り", "ちょい投げ", "胴突き", "穴釣り", "エサ釣り", "餌釣り", "ワカサギ", "吸い込み", "吸込み", "ヘラブナ", "ヘラ釣り", "へら竿", "延べ竿", "タナゴ", "ミャク釣り", "ダンゴ釣り", "紀州釣り"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥500〜1,500",
  },
  {
    id: "af-anker-charger",
    name: "Anker モバイルバッテリー",
    url: "https://amzn.to/4s2zhmT",
    description: "信頼のAnker製モバイルバッテリー。電熱ベストの給電やスマホ充電に。釣り場での長時間使用も安心です。",
    methodKeywords: [],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥3,000〜5,000",
  },
  {
    id: "af-balaclava",
    name: "バラクラバ ネックウォーマー",
    url: "https://amzn.to/3ZMtLc7",
    description: "首元からの冷風をしっかりガード。保温性が高く、釣りだけでなく普段使いもできるネックウォーマーです。",
    methodKeywords: [],
    seasons: ["winter"],
    category: "wear",
    priceRange: "¥1,000〜2,000",
  },
  {
    id: "af-fishing-bag-rakuten",
    name: "釣りバッグ",
    url: "https://a.r10.to/h5iiZA",
    description: "釣り道具の持ち運びに便利なフィッシングバッグ。あると無難な必需品です。",
    methodKeywords: [],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥2,000〜4,000",
  },
  {
    id: "af-polarized-glasses",
    name: "偏光サングラス",
    url: "https://amzn.to/3ZPBnuq",
    description: "水面の反射を抑えて魚が見える偏光グラス。調光レンズで天候を選ばず使えます。軽量コンパクトフレームで長時間でも快適。",
    methodKeywords: ["サイトフィッシング", "エギング", "アジング", "メバリング", "渓流ルアー", "友釣り", "渓流釣り", "テンカラ", "フライ", "毛バリ", "毛鉤", "毛針", "毛ばり", "ワーム", "ロックフィッシュ", "前打ち", "ヘチ釣り"],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥2,000〜5,000",
  },
  {
    id: "af-fishing-vest",
    name: "釣り用ベスト",
    url: "https://amzn.to/4kLuCTM",
    description: "小物をすぐ取り出せるフィッシングベスト。仕掛けやハサミなどをポケットに整理でき、釣りが格段に楽になります。",
    methodKeywords: [],
    seasons: ["all"],
    category: "wear",
    priceRange: "¥2,000〜5,000",
  },
  {
    id: "af-tako-ball",
    name: "タコ釣りボール（12粒セット・貝殻容器付）",
    url: "https://amzn.to/3NNwHmh",
    description: "タコエギに付けるだけで集魚効果がアップする専用エサ。貝殻容器付きでセットも簡単。初心者からベテランまでタコ釣りの釣果アップに。",
    methodKeywords: ["タコエギ", "タコ", "テンヤ", "タコジグ"],
    fishKeywords: ["タコ", "マダコ", "イイダコ"],
    seasons: ["summer", "autumn"],
    category: "bait",
    priceRange: "¥800〜1,200",
  },
  {
    id: "af-sinker",
    name: "第一精工 パックオモリ 六角型 15号",
    url: "https://amzn.to/4cFGDbl",
    description: "ちょい投げや投げ釣り、ぶっこみ釣りに使う15号のおもり。根がかりで減りやすいので、予備があると安心です。",
    methodKeywords: ["ちょい投げ", "チョイ投げ", "投げ釣り", "ウキ釣り", "カゴ釣り", "胴突き", "探り釣り", "ぶっこみ", "ぶっ込み", "ブッコミ", "穴釣り", "ブラクリ", "ミャク釣り", "エサ釣り", "餌釣り"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥400〜600",
  },
  {
    id: "af-snap",
    name: "ベアリング入りスナップ付きサルカン",
    url: "https://amzn.to/4c9oMcU",
    description: "糸のよれを逃がすサルカンとスナップが一体になった金具。ルアーや仕掛けをすぐ付け替えられます。",
    methodKeywords: ["ルアー", "エギング", "アジング", "メバリング", "ショアジギ", "サーフルアー", "ワインド", "ワーム", "ミノー", "スプーン", "タイラバ", "ロックフィッシュ", "トップウォーター"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥300〜600",
  },
  {
    id: "af-rod-stand",
    name: "ロッドスタンド",
    url: "https://amzn.to/3OwwVy8",
    description: "タックルボックスに設置できるロッドスタンド。ぶっこみ釣りや泳がせ釣りがとても楽になります。",
    methodKeywords: ["ぶっこみ", "ぶっ込み", "ブッコミ", "泳がせ", "投げ釣り", "ちょい投げ", "吸い込み", "吸込み", "石鯛", "打ち込み"],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥1,500〜3,000",
  },
  {
    id: "af-basket",
    name: "買い物かご（釣り用）",
    url: "https://amzn.to/3ME1wt6",
    description: "たまにしか釣りしない方に。買い物かごで道具をまとめて持ち運べます。座れないのが難点ですが、手軽に始められます。",
    methodKeywords: [],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥500〜1,000",
  },
  {
    id: "af-line-recycler",
    name: "第一精工 高速リサイクラー2.0",
    url: "https://amzn.to/40kfHGS",
    description: "ラインの巻き替えが驚くほど楽になる高速リサイクラー。ライン交換の手間を大幅に短縮できます。",
    methodKeywords: [],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥2,000〜3,000",
  },
  {
    id: "af-water",
    name: "飲料水（まとめ買い）",
    url: "https://amzn.to/3OWQtfi",
    description: "釣り場での水分補給は必須。特に夏場は熱中症対策として最低1リットルは持参しましょう。まとめ買いでストックしておくと安心です。",
    methodKeywords: [],
    seasons: ["all"],
    category: "accessory",
    priceRange: "¥1,000〜2,000",
  },
  {
    id: "af-sagoshiz",
    name: "ダイワ サゴシーZ 95HS（サワラ専用ミノー）",
    url: "https://amzn.to/4ldWbp4",
    description: "サワラ（サゴシ）専用設計のヘビーシンキングミノー。高速巻きでの安定スイムがサワラの捕食本能を刺激。飛距離も抜群でショアからのサワラ狙いに最適です。",
    methodKeywords: ["ショアジギ", "ルアー", "キャスティング"],
    seasons: ["spring", "autumn"],
    category: "tackle",
    priceRange: "¥1,200〜1,800",
  },
  {
    id: "af-jet-sinker",
    name: "富士工業 ジェット天秤 15号",
    url: "https://amzn.to/4l7BnQg",
    description: "ちょい投げ・投げ釣りの必需品。遠投性能が高く、海底を引いても根がかりしにくい設計です。",
    methodKeywords: ["ちょい投げ", "チョイ投げ", "投げ釣り", "カレイ", "キス", "ぶっ込み", "打ち込み"],
    seasons: ["all"],
    category: "tackle",
    priceRange: "¥300〜600",
  },
  {
    id: "af-drivemap-osaka-harima",
    name: "令和版 海釣りドライブマップ② 大阪湾〜播磨灘",
    url: "https://amzn.to/4qTgsSj",
    description: "大阪湾から播磨灘までの釣り場を網羅したドライブマップ。各ポイントのアクセス・駐車場・トイレ情報が詳しく、初めての釣り場でも安心です。",
    methodKeywords: [],
    seasons: ["all"],
    category: "book",
    prefectures: ["大阪府", "兵庫県"],
    priceRange: "¥1,500〜2,000",
  },
  {
    id: "af-drivemap-ise-kito",
    name: "令和版 海釣りドライブマップ① 伊勢湾〜紀東",
    url: "https://amzn.to/4sp5Go3",
    description: "伊勢湾から紀東エリアの釣り場を完全収録したドライブマップ。ポイントごとの釣れる魚・時期・仕掛けも紹介されており、釣行計画に最適です。",
    methodKeywords: [],
    seasons: ["all"],
    category: "book",
    prefectures: ["三重県", "和歌山県"],
    priceRange: "¥1,500〜2,000",
  },
  {
    id: "af-drivemap-tokyo-boso",
    name: "令和版 海釣りドライブマップ① 東京湾〜房総半島",
    url: "https://amzn.to/4lkVquI",
    description: "東京湾から房総半島までの釣り場を完全収録したドライブマップ。各ポイントの釣れる魚・アクセス・駐車場情報が充実しており、関東の釣行計画に最適です。",
    methodKeywords: [],
    seasons: ["all"],
    category: "book",
    prefectures: ["東京都", "神奈川県", "千葉県"],
    priceRange: "¥1,500〜2,000",
  },
  {
    id: "af-drivemap-tokyo-miura",
    name: "令和版 海釣りドライブマップ 東京湾〜三浦半島",
    url: "https://amzn.to/4sxzoHj",
    description: "東京湾から三浦半島エリアの釣り場を網羅したドライブマップ。横須賀・三浦・葉山など人気ポイントのアクセス・駐車場・釣れる魚が詳しく、初めての釣り場でも安心です。",
    methodKeywords: [],
    seasons: ["all"],
    category: "book",
    prefectures: ["東京都", "神奈川県"],
    priceRange: "¥1,500〜2,000",
  },
  {
    id: "af-drivemap-sagami",
    name: "令和版 相模湾海釣りドライブマップ",
    url: "https://amzn.to/4b0Z5Zy",
    description: "相模湾エリアの釣り場を完全収録したドライブマップ。湘南・小田原・真鶴など人気ポイントの釣れる魚・アクセス・駐車場情報が充実しています。",
    methodKeywords: [],
    seasons: ["all"],
    category: "book",
    prefectures: ["神奈川県", "静岡県"],
    priceRange: "¥1,500〜2,000",
  },
];

/**
 * スポットの釣り方リストと現在の月に基づいて、関連するアフィリエイト商品を返す
 *
 * スコアリングロジック:
 * - 高単価商品にボーナス（+30点）→ 紹介料の高い商品を優先
 * - 編集部おすすめにボーナス（+20点）
 * - 釣り方マッチ（+10点/マッチ、上限30点）→ 安い消耗品の過剰優先を防止
 * - 都道府県限定書籍（+15点）
 * - 夜釣りスポットでのバッテリー（+15点）
 */
export function getRelevantAffiliateProducts(
  methods: string[],
  currentMonth: number,
  maxItems: number = 3,
  isNightFishing: boolean = false,
  prefecture?: string,
  fishNames: string[] = []
): AffiliateProduct[] {
  const currentSeason = getSeasonFromMonth(currentMonth);

  const nightFishingProductIds = ["af-mobile-battery", "af-anker-charger"];

  const scored = affiliateProducts
    .filter((product) => {
      if (!product.seasons.includes("all") && !product.seasons.includes(currentSeason)) return false;
      if (product.prefectures && product.prefectures.length > 0) {
        if (!prefecture || !product.prefectures.includes(prefecture)) return false;
      }
      return true;
    })
    .map((product) => {
      let score = 0;
      // 釣り方キーワードが実際にこの釣り場の釣法と一致した数（表示枠の文脈判定に使う）
      let methodMatchCount = 0;

      // 高単価商品ボーナス（紹介料が高い商品を優先）
      if (HIGH_VALUE_PRODUCT_IDS.has(product.id)) {
        score += 30;
      }

      // 編集部おすすめボーナス
      if (product.isRecommended) {
        score += 20;
      }

      if (product.methodKeywords.length === 0) {
        score += 1;
        if (product.prefectures && product.prefectures.length > 0) {
          score += 15;
        }
      } else {
        // 釣り方マッチ（上限30点 = 3マッチまで）
        for (const method of methods) {
          if (methodMatchCount >= 3) break;
          for (const keyword of product.methodKeywords) {
            if (method.includes(keyword)) {
              score += 10;
              methodMatchCount++;
              break;
            }
          }
        }
      }

      // 魚種マッチ: このスポットで釣れる魚に効く専用ギアを強く加点（旬魚×専用ギアの文脈提案）
      if (product.fishKeywords && product.fishKeywords.length > 0 && fishNames.length > 0) {
        let fishMatch = 0;
        for (const fishName of fishNames) {
          if (fishMatch >= 2) break;
          for (const fk of product.fishKeywords) {
            if (fishName.includes(fk) || fk.includes(fishName)) {
              score += 25;
              fishMatch++;
              break;
            }
          }
        }
      }

      if (isNightFishing && nightFishingProductIds.includes(product.id)) {
        score += 15;
      }

      return { product, score, methodMatched: methodMatchCount > 0 };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const picked = scored.slice(0, maxItems);

  // 表示枠が広い面（スポット詳細=6枠）では、高単価ボーナス(+30)と編集部おすすめ(+20)だけで
  // 上位が埋まり切り、どの釣り場でも同じ商品が並ぶ。「この釣り場の釣り方に合った装備」という
  // 見出しに対し、釣り方キーワードを持つのに1つもマッチしていない商品（例: エギングをしない
  // 釣り場でのエギングロッド）が残るのは文脈違いなので、後半枠は実際にマッチした商品へ譲る。
  // 釣り方キーワードを持たない商品（ライフジャケット等の釣法非依存アイテム）は差し替え対象外。
  if (maxItems >= 5) {
    const pickedIds = new Set(picked.map((item) => item.product.id));
    const contextual = scored.filter((item) => item.methodMatched && !pickedIds.has(item.product.id));
    for (let i = picked.length - 1; i >= 4 && contextual.length > 0; i--) {
      const item = picked[i];
      if (item.product.methodKeywords.length > 0 && !item.methodMatched) {
        picked[i] = contextual.shift()!;
      }
    }
  }

  return picked.map((item) => item.product);
}
