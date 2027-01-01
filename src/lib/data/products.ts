/**
 * アフィリエイト商品データ
 *
 * 各商品にはAmazon ASIN、楽天検索クエリ、対象魚・釣法の関連情報を含みます。
 */

export type ProductCategory =
  | "rod"
  | "reel"
  | "tackle"
  | "accessory"
  | "wear"
  | "cooler"
  | "other";

export type ProductDifficulty = "beginner" | "intermediate" | "advanced";

export interface Product {
  id: string;
  name: string;
  description: string;
  priceRange: string;
  imageDescription: string;
  amazonAsin: string;
  rakutenSearchQuery: string;
  category: ProductCategory;
  difficulty: ProductDifficulty;
  relatedMethods: string[];
  relatedFish: string[];
  priority: number;
  /** ユーザー提供の直接アフィリエイトURL（設定時はAmazon検索URLの代わりに使用） */
  amazonDirectUrl?: string;
}

export const products: Product[] = [
  // ============================================
  // 初心者セット（高コンバージョン）
  // ============================================
  {
    id: "p1",
    name: "プロマリン わくわくサビキ釣りセットDX",
    description:
      "竿・リール・仕掛け・バケツまで全部入りの完全セット。買ったその日にサビキ釣りを始められます。初めての1本に最適。",
    priceRange: "3,000〜4,000円",
    imageDescription: "サビキ釣りセット一式",
    amazonAsin: "B0BXLZ4Q3X",
    rakutenSearchQuery: "プロマリン サビキ釣りセット DX",
    category: "other",
    difficulty: "beginner",
    relatedMethods: ["sabiki"],
    relatedFish: ["aji", "saba", "iwashi"],
    priority: 1,
  },
  {
    id: "p2",
    name: "ダイワ リバティクラブ 磯風 3-45遠投",
    description:
      "ダイワの人気万能磯竿。サビキ釣りからウキ釣りまで幅広く使えます。しなやかで扱いやすく、初心者にも安心の1本。",
    priceRange: "5,000〜7,000円",
    imageDescription: "ダイワ リバティクラブ 磯風",
    amazonAsin: "B00NFQ5E8S",
    rakutenSearchQuery: "ダイワ リバティクラブ 磯風 3号",
    category: "rod",
    difficulty: "beginner",
    relatedMethods: ["sabiki", "ukifishing", "choinage"],
    relatedFish: ["aji", "saba", "iwashi", "kurodai", "sayori"],
    priority: 2,
  },
  {
    id: "p3",
    name: "シマノ セドナ 2500",
    description:
      "シマノの定番エントリーリール。滑らかな巻き心地と安定したドラグ性能で、初心者から長く使えるコスパ抜群のリール。",
    priceRange: "5,000〜6,000円",
    imageDescription: "シマノ セドナ 2500",
    amazonAsin: "B0B5ZRMLZZ",
    rakutenSearchQuery: "シマノ セドナ 2500",
    category: "reel",
    difficulty: "beginner",
    relatedMethods: ["sabiki", "ukifishing", "choinage", "ajing"],
    relatedFish: ["aji", "saba", "iwashi", "kurodai", "kisu"],
    priority: 3,
  },

  // ============================================
  // 仕掛け・小物（頻繁に買い替え＝リピート収益）
  // ============================================
  {
    id: "p4",
    name: "ハヤブサ 実戦サビキ ピンクスキン 6本鈎",
    description:
      "サビキ釣りの定番仕掛け。ピンクスキンはアジ・サバ・イワシに幅広く対応。消耗品なので予備を数セット持っておくと安心。",
    priceRange: "200〜400円",
    imageDescription: "ハヤブサ サビキ仕掛け ピンクスキン",
    amazonAsin: "B00CMQGRJK",
    rakutenSearchQuery: "ハヤブサ サビキ仕掛け ピンクスキン",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["sabiki"],
    relatedFish: ["aji", "saba", "iwashi"],
    priority: 4,
  },
  {
    id: "p5",
    name: "マルキュー アミ姫",
    description:
      "チューブタイプのコマセ（撒き餌）。フルーティーな香りでにおいが少なく、手が汚れにくい。女性やお子さんにも人気。",
    priceRange: "300〜500円",
    imageDescription: "マルキュー アミ姫 チューブタイプ",
    amazonAsin: "B00TYF5RUS",
    rakutenSearchQuery: "マルキュー アミ姫",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["sabiki"],
    relatedFish: ["aji", "saba", "iwashi"],
    priority: 5,
  },
  {
    id: "p6",
    name: "ささめ針 ちょい投げセット",
    description:
      "天秤・オモリ・針がセットになったちょい投げ仕掛け。砂浜や堤防からキスやハゼを手軽に狙えます。",
    priceRange: "300〜500円",
    imageDescription: "ささめ針 ちょい投げセット",
    amazonAsin: "B004JKJD8A",
    rakutenSearchQuery: "ささめ針 ちょい投げセット",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["choinage"],
    relatedFish: ["kisu", "haze", "karei"],
    priority: 6,
  },
  {
    id: "p7",
    name: "ブラクリ 3号",
    description:
      "穴釣り専用の仕掛け。テトラポッドや岩の隙間に落とすだけでカサゴやメバルが狙えます。根がかりしにくい設計。",
    priceRange: "200〜400円",
    imageDescription: "ブラクリ仕掛け",
    amazonAsin: "B004JKJD6I",
    rakutenSearchQuery: "ブラクリ 3号 穴釣り",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["anazuri"],
    relatedFish: ["kasago", "mebaru", "ainame", "kurosoi"],
    priority: 7,
  },

  // ============================================
  // ルアー（中〜上級者向け・単価高め）
  // ============================================
  {
    id: "p8",
    name: "ダイワ 月下美人 アジング 60UL-S",
    description:
      "ルアーでアジを狙うアジング専用ロッド。繊細なティップで小さなアタリも逃さない。軽量ジグヘッドの操作性に優れたモデル。",
    priceRange: "8,000〜10,000円",
    imageDescription: "ダイワ 月下美人 アジングロッド",
    amazonAsin: "B09KN5G6ZP",
    rakutenSearchQuery: "ダイワ 月下美人 アジング ロッド",
    category: "rod",
    difficulty: "intermediate",
    relatedMethods: ["ajing", "mebaring"],
    relatedFish: ["aji", "mebaru"],
    priority: 8,
  },
  {
    id: "p9",
    name: "メジャークラフト ジグパラ ショート 30g",
    description:
      "ショアジギングの定番メタルジグ。ただ巻きでもよく泳ぎ、初心者でも扱いやすい。青物からフラットフィッシュまで対応。",
    priceRange: "500〜700円",
    imageDescription: "メジャークラフト ジグパラ ショート",
    amazonAsin: "B00G3L15V0",
    rakutenSearchQuery: "メジャークラフト ジグパラ ショート",
    category: "tackle",
    difficulty: "intermediate",
    relatedMethods: ["shorejigging", "lure"],
    relatedFish: ["inada", "saba", "kamasu", "hirame", "magochi", "buri"],
    priority: 9,
  },
  {
    id: "p10",
    name: "ダイワ エメラルダス ラトル 3.5号",
    description:
      "アオリイカ狙いのエギング定番エギ。ラトル入りで音でもアピール。ダートアクションの切れが良く、初心者でも操作しやすい。",
    priceRange: "700〜1,000円",
    imageDescription: "ダイワ エメラルダス エギ",
    amazonAsin: "B07L5N7CZX",
    rakutenSearchQuery: "ダイワ エメラルダス エギ 3.5号",
    category: "tackle",
    difficulty: "intermediate",
    relatedMethods: ["eging"],
    relatedFish: ["aoriika", "yariika", "kouika"],
    priority: 10,
  },

  // ============================================
  // アクセサリー（高利益率）
  // ============================================
  {
    id: "p11",
    name: "シマノ ラフトエアジャケット（ライフジャケット）",
    description:
      "国土交通省認定の膨張式ライフジャケット。ウエストタイプで動きやすく、堤防釣りでも邪魔になりません。安全のための必須アイテム。",
    priceRange: "4,000〜6,000円",
    imageDescription: "シマノ ライフジャケット ウエストタイプ",
    amazonAsin: "B0CMP3RCT3",
    rakutenSearchQuery: "シマノ ライフジャケット 膨張式 ウエスト",
    category: "accessory",
    difficulty: "beginner",
    relatedMethods: ["sabiki", "ukifishing", "choinage", "ajing", "eging"],
    relatedFish: [],
    priority: 11,
  },
  {
    id: "p12",
    name: "ダイワ クールラインα3 S1500",
    description:
      "釣った魚の鮮度を保つ15Lクーラーボックス。軽量で持ち運びやすく、堤防釣りにちょうどいいサイズ。保冷力も抜群。",
    priceRange: "4,000〜6,000円",
    imageDescription: "ダイワ クーラーボックス 15L",
    amazonAsin: "B0CVYV893K",
    rakutenSearchQuery: "ダイワ クーラーボックス 15L 釣り",
    category: "cooler",
    difficulty: "beginner",
    relatedMethods: ["sabiki", "ukifishing", "choinage"],
    relatedFish: [],
    priority: 12,
  },
  {
    id: "p13",
    name: "ウミボウズ フィッシュグリップ",
    description:
      "魚を安全につかむためのグリップ。ヒレのトゲや歯から手を守ります。計量機能付きで釣果の記録にも便利。",
    priceRange: "1,500〜2,500円",
    imageDescription: "フィッシュグリップ",
    amazonAsin: "B074P3D6R9",
    rakutenSearchQuery: "フィッシュグリップ 計量 釣り",
    category: "accessory",
    difficulty: "beginner",
    relatedMethods: ["sabiki", "ukifishing", "choinage", "ajing", "lure"],
    relatedFish: [],
    priority: 13,
  },
  {
    id: "p14",
    name: "第一精工 高速リサイクラー 2.0",
    description:
      "リールの糸巻き・糸交換が簡単にできるラインワインダー。自宅でのライン交換の必需品。時間と手間を大幅に節約。",
    priceRange: "2,000〜3,000円",
    imageDescription: "第一精工 高速リサイクラー",
    amazonAsin: "B001FWIQDW",
    rakutenSearchQuery: "第一精工 高速リサイクラー",
    category: "accessory",
    difficulty: "beginner",
    relatedMethods: [],
    relatedFish: [],
    priority: 14,
  },
  {
    id: "p15",
    name: "冒険王 偏光サングラス SC-10",
    description:
      "水面のギラつきを抑え、水中の魚影や地形が見やすくなる偏光グラス。紫外線カットで目の保護にも。釣り全般に必須。",
    priceRange: "1,500〜2,500円",
    imageDescription: "偏光サングラス フィッシング用",
    amazonAsin: "B0741FXFQZ",
    rakutenSearchQuery: "偏光サングラス 釣り フィッシング",
    category: "wear",
    difficulty: "beginner",
    relatedMethods: [],
    relatedFish: [],
    priority: 15,
  },
  // ============================================
  // 上級者向け大型魚ターゲット（アカメ・シーバス・ヒラスズキ等）
  // ============================================
  {
    id: "p20",
    name: "シマノ ディアルーナ S96MH",
    description:
      "大型シーバスからアカメまで対応するパワーロッド。9.6ftのレングスで飛距離を稼ぎつつ、MHパワーでメーター級の大型魚とも勝負できる。河口・サーフ・磯とフィールドを選ばない万能さ。",
    priceRange: "20,000〜28,000円",
    imageDescription: "シマノ ディアルーナ シーバスロッド",
    amazonAsin: "B0BXLZ4Q3X",
    rakutenSearchQuery: "シマノ ディアルーナ S96MH シーバスロッド",
    category: "rod",
    difficulty: "advanced",
    relatedMethods: ["lure"],
    relatedFish: ["akame", "suzuki", "hiramasa", "buri"],
    priority: 20,
  },
  {
    id: "p21",
    name: "シマノ ツインパワー 4000XG",
    description:
      "高剛性メタルボディで大型魚の強烈な引きに対応するハイエンドリール。4000番のXGギアでルアー回収が速く、アカメの激しいエラ洗いにも負けないドラグ性能。",
    priceRange: "30,000〜40,000円",
    imageDescription: "シマノ ツインパワー スピニングリール",
    amazonAsin: "B0BXLZ4Q3X",
    rakutenSearchQuery: "シマノ ツインパワー 4000XG スピニングリール",
    category: "reel",
    difficulty: "advanced",
    relatedMethods: ["lure"],
    relatedFish: ["akame", "suzuki", "hiramasa", "buri"],
    priority: 21,
  },
  {
    id: "p22",
    name: "東レ スーパーストロング PE×8 2号 200m",
    description:
      "8本編みの高強度PEライン。2号で約35lbの引張強度があり、アカメや大型シーバスの強烈なファイトにも対応。高密度編みでガイドの摩擦にも強く、飛距離も出る。",
    priceRange: "2,500〜3,500円",
    imageDescription: "東レ PEライン 2号",
    amazonAsin: "B0BXLZ4Q3X",
    rakutenSearchQuery: "東レ スーパーストロング PE 2号 8本編み",
    category: "tackle",
    difficulty: "advanced",
    relatedMethods: ["lure"],
    relatedFish: ["akame", "suzuki", "hiramasa", "buri", "shiira"],
    priority: 22,
  },
  {
    id: "p23",
    name: "クレハ シーガー グランドマックスFX 10号（40lb）",
    description:
      "アカメ・大型根魚用のショックリーダー。フロロカーボン100%で根ズレに強く、10号（40lb）で大型魚のファイトにも余裕の強度。しなやかさと強度を両立。",
    priceRange: "1,500〜2,500円",
    imageDescription: "クレハ フロロカーボン ショックリーダー",
    amazonAsin: "B0BXLZ4Q3X",
    rakutenSearchQuery: "シーガー グランドマックス フロロカーボン リーダー 10号",
    category: "tackle",
    difficulty: "advanced",
    relatedMethods: ["lure"],
    relatedFish: ["akame", "suzuki", "hiramasa", "buri"],
    priority: 23,
  },
  {
    id: "p24",
    name: "ボガグリップ 30lb フィッシュグリップ",
    description:
      "大型魚対応のフィッシュグリップ。アカメのような歯やエラが鋭い魚を安全にホールドできる。計量機能付きで最大30lb（約13.6kg）まで計測可能。",
    priceRange: "3,000〜5,000円",
    imageDescription: "大型フィッシュグリップ 計量付き",
    amazonAsin: "B0BXLZ4Q3X",
    rakutenSearchQuery: "フィッシュグリップ 大型魚 計量 ステンレス",
    category: "accessory",
    difficulty: "advanced",
    relatedMethods: ["lure"],
    relatedFish: ["akame", "suzuki", "hiramasa", "buri", "shiira", "magochi"],
    priority: 24,
  },
  {
    id: "p25",
    name: "ダイワ サゴシーZ 95HS（サワラ専用ミノー）",
    description:
      "サワラ（サゴシ）専用設計のヘビーシンキングミノー。95mmボディで飛距離抜群、高速巻きでの安定したスイムアクションがサワラの捕食本能を刺激。鋭い歯によるラインブレイク対策にワイヤーリーダーとの併用がおすすめ。",
    priceRange: "1,200〜1,500円",
    imageDescription: "ダイワ サゴシーZ 95HS ミノー",
    amazonAsin: "",
    rakutenSearchQuery: "ダイワ サゴシーZ 95HS",
    category: "tackle",
    difficulty: "intermediate",
    relatedMethods: ["shorejigging", "lure"],
    relatedFish: ["sawara"],
    priority: 25,
  },
  {
    id: "p26",
    name: "タコ釣りボール（12粒セット・貝殻容器2個付）",
    description:
      "タコエギに付けるだけで集魚効果がアップする専用エサ。貝殻容器付きで手軽にセットでき、初心者からベテランまで使いやすい。タコエギのアピール力を底上げしたい方に。",
    priceRange: "1,000〜1,500円",
    imageDescription: "タコ釣りボール 12粒セット",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/3NNwHmh",
    rakutenSearchQuery: "タコ釣りボール 釣りエサ 集魚",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["takoegi", "tenya"],
    relatedFish: ["madako"],
    priority: 26,
  },

  // ============================================
  // ライン・小物・防寒（ガイド別収益化 Phase1第2弾 / ユーザー提供アフィリンク）
  // ============================================
  {
    id: "p27",
    name: "エギ 10本セット（ラトル入り・夜光）",
    description:
      "サイズ・カラーが揃ったエギの10本セット。ラトル入り・夜光タイプでアピール力◎。号数や色を試しながらアオリイカを攻略できる、コスパ重視のエギング入門に最適。",
    priceRange: "2,000〜3,000円",
    imageDescription: "エギ10本セット 夜光",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/3Nc9r10",
    rakutenSearchQuery: "エギ セット 3.5号 夜光",
    category: "tackle",
    difficulty: "intermediate",
    relatedMethods: ["eging"],
    relatedFish: ["aori-ika"],
    priority: 27,
  },
  {
    id: "p28",
    name: "東レ PEライン（道糸）",
    description:
      "ルアー・エギング・ショアジギングの道糸に。高強度・低伸度で感度が高く、飛距離も伸びる定番PEライン。号数を選んで使えます。",
    priceRange: "1,500〜2,500円",
    imageDescription: "東レ PEライン",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4s45H0i",
    rakutenSearchQuery: "東レ PEライン 釣り 道糸",
    category: "tackle",
    difficulty: "intermediate",
    relatedMethods: ["lure", "shorejigging", "eging", "ajing", "line"],
    relatedFish: [],
    priority: 28,
  },
  {
    id: "p29",
    name: "フロロカーボンライン（リーダー/道糸）",
    description:
      "擦れに強く感度の高いフロロカーボン。アジング・エギングのショックリーダーやウキ釣りの道糸に。根ズレ対策にも有効です。",
    priceRange: "800〜1,500円",
    imageDescription: "フロロカーボンライン",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4tKXyzu",
    rakutenSearchQuery: "フロロカーボン ライン 釣り",
    category: "tackle",
    difficulty: "intermediate",
    relatedMethods: ["ajing", "eging", "ukifishing", "line"],
    relatedFish: [],
    priority: 29,
  },
  {
    id: "p30",
    name: "東レ ナイロンライン（道糸）",
    description:
      "しなやかで扱いやすいナイロン道糸。サビキ・ちょい投げ・ウキ釣り・泳がせ釣りまで幅広く使える、初心者にやさしいラインです。",
    priceRange: "600〜1,200円",
    imageDescription: "東レ ナイロンライン",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4s1SPaX",
    rakutenSearchQuery: "東レ ナイロンライン 釣り 道糸",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["sabiki", "choinage", "ukifishing", "oyogase", "line"],
    relatedFish: [],
    priority: 30,
  },
  {
    id: "p31",
    name: "フロロカーボン ハリス",
    description:
      "仕掛けの先に結ぶハリス。魚に見えにくく食い込みが良い。ウキ釣り・ちょい投げの仕掛け自作や交換用に常備しておきたい消耗品。",
    priceRange: "500〜900円",
    imageDescription: "フロロカーボン ハリス",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/408jI1f",
    rakutenSearchQuery: "フロロカーボン ハリス 釣り",
    category: "tackle",
    difficulty: "intermediate",
    relatedMethods: ["ukifishing", "choinage", "line", "rigs"],
    relatedFish: [],
    priority: 31,
  },
  {
    id: "p32",
    name: "第一精工 パックオモリ 六角型 15号",
    description:
      "ちょい投げや投げ釣りに使う15号のおもり。根がかりで減りやすいので、予備があると安心です。",
    priceRange: "400〜600円",
    imageDescription: "六角型のおもり 15号",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4cFGDbl",
    rakutenSearchQuery: "第一精工 パックオモリ 六角 15号",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["choinage", "sinker", "jet-sinker", "oyogase"],
    relatedFish: [],
    priority: 32,
  },
  {
    id: "p33",
    name: "富士工業 ジェット天秤 15号",
    description:
      "投げ釣りの定番天秤。着底後に浮き上がる構造で根掛かりを軽減し、遠投性能も高い。ちょい投げから本格投げ釣りまで活躍します。",
    priceRange: "400〜800円",
    imageDescription: "ジェット天秤",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4l7BnQg",
    rakutenSearchQuery: "ジェット天秤 投げ釣り",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["choinage", "jet-sinker", "entou-kago", "sinker"],
    relatedFish: ["kisu", "karei"],
    priority: 33,
  },
  {
    id: "p34",
    name: "ベアリング入りスナップ付きサルカン",
    description:
      "糸のよれを逃がすサルカンとスナップが一体になった金具。ルアーや仕掛けをすぐ付け替えられます。",
    priceRange: "300〜600円",
    imageDescription: "スナップ付きサルカン",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4c9oMcU",
    rakutenSearchQuery: "ボールベアリング スナップ付き サルカン 釣り",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["lure", "eging", "shorejigging", "rigs"],
    relatedFish: [],
    priority: 34,
  },
  {
    id: "p35",
    name: "シマノ ホリデーパック 10-180T",
    description:
      "たたんで持ち運べる1.8mの振り出し竿。堤防のサビキ釣りやちょい投げに使えます。",
    priceRange: "6,000〜8,000円",
    imageDescription: "シマノ ホリデーパック 10-180T",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4s4i64m",
    rakutenSearchQuery: "シマノ ホリデーパック 10-180T",
    category: "rod",
    difficulty: "beginner",
    relatedMethods: ["sabiki", "choinage"],
    relatedFish: [],
    priority: 35,
  },
  {
    id: "p36",
    name: "シマノ 19 FX 2500（糸付き）",
    description:
      "2.5号のナイロン糸が150m巻いてあるシマノの入門用リール。サビキやウキ釣り、軽いルアー釣りに使えます。",
    priceRange: "2,300〜4,700円",
    imageDescription: "シマノ 19 FX 2500",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4atW7Om",
    rakutenSearchQuery: "シマノ 19 FX 2500 糸付き",
    category: "reel",
    difficulty: "beginner",
    relatedMethods: ["sabiki", "choinage", "ukifishing", "lure", "eging"],
    relatedFish: [],
    priority: 36,
  },
  {
    id: "p37",
    name: "電熱ベスト",
    description:
      "モバイルバッテリーで暖を取れる電熱ベスト。冷え込む夜釣り・冬の釣りの強い味方。寒さで集中力を切らさないために。",
    priceRange: "4,000〜7,000円",
    imageDescription: "電熱ベスト 防寒",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/40sdGZ6",
    rakutenSearchQuery: "電熱ベスト 釣り 防寒",
    category: "wear",
    difficulty: "beginner",
    relatedMethods: ["night-fishing"],
    relatedFish: [],
    priority: 37,
  },
  {
    id: "p38",
    name: "Anker Nano Power Bank (10000mAh, 45W, 巻取り式USB-C) A1638",
    description:
      "USB-Cケーブルが本体に巻き取れる、約230gのモバイルバッテリー。夜釣りのスマホの電池切れに備えられます。",
    priceRange: "価格は商品ページで確認",
    imageDescription: "Anker Nano Power Bank 巻取り式",
    amazonAsin: "",
    amazonDirectUrl: "https://www.amazon.co.jp/dp/B0FKTHY9RR?tag=tsurispot-22",
    rakutenSearchQuery: "Anker Nano Power Bank 45W 巻取り式 A1638",
    category: "accessory",
    difficulty: "beginner",
    relatedMethods: ["night-fishing"],
    relatedFish: [],
    priority: 38,
  },
  {
    id: "p39",
    name: "防寒 釣り用グローブ",
    description:
      "指先が出せるタイプで仕掛け操作もしやすい防寒グローブ。夜釣り・冬釣りの冷えから手を守ります。",
    priceRange: "1,500〜3,000円",
    imageDescription: "釣り用 防寒グローブ",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/3ZOdinM",
    rakutenSearchQuery: "釣り 防寒 グローブ 手袋",
    category: "accessory",
    difficulty: "beginner",
    relatedMethods: ["night-fishing"],
    relatedFish: [],
    priority: 39,
  },
  {
    id: "p40",
    name: "大容量フィッシングバッグ 40L",
    description:
      "タックルや着替え、クーラーまで入る大容量バッグ。遠征やショアジギング、ファミリーフィッシングの荷物運びに。",
    priceRange: "4,000〜6,000円",
    imageDescription: "フィッシングバッグ 40L",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4aOYPgo",
    rakutenSearchQuery: "フィッシングバッグ 大容量 40L",
    category: "accessory",
    difficulty: "beginner",
    relatedMethods: ["shorejigging", "entou-kago"],
    relatedFish: [],
    priority: 40,
  },
  // ============================================
  // エギング特集（ロッド・エギ）
  // ============================================
  {
    id: "p41",
    name: "シマノ 25ソルティーアドバンス ショアモデル エギング S83ML",
    description:
      "編集部おすすめの1本。エギングロッドは軽さが正義で、約100gの軽量設計だから一日中シャクっても疲れにくい。8.3ft・MLで堤防エギングにちょうどよく、この価格帯でこの軽さはコスパ抜群。",
    priceRange: "12,000円前後",
    imageDescription: "シマノ 25ソルティーアドバンス ショアモデル エギング S83ML",
    amazonAsin: "",
    amazonDirectUrl: "https://link.amazon/B0aq95SSM",
    rakutenSearchQuery: "シマノ 25 ソルティーアドバンス ショアモデル エギング S83ML",
    category: "rod",
    difficulty: "beginner",
    relatedMethods: ["eging"],
    relatedFish: ["aoriika", "kouika", "yariika"],
    priority: 41,
  },
  {
    id: "p42",
    name: "シマノ セフィア BB（エギングロッド）",
    description:
      "エギング専用設計の定番シリーズ。軽量でシャクリの疲れにくさを重視したい人向けのステップアップロッド。",
    priceRange: "10,000〜15,000円",
    imageDescription: "シマノ セフィア BB エギングロッド",
    amazonAsin: "",
    rakutenSearchQuery: "シマノ セフィア BB エギングロッド",
    category: "rod",
    difficulty: "intermediate",
    relatedMethods: ["eging"],
    relatedFish: ["aoriika", "kouika", "yariika"],
    priority: 42,
  },
  {
    id: "p43",
    name: "ダイワ エメラルダス（エギングロッド）",
    description:
      "エギングの代名詞ブランドのロッド。エギのダートを出しやすい操作感で、中級者以上の本格志向にも。",
    priceRange: "15,000〜30,000円",
    imageDescription: "ダイワ エメラルダス エギングロッド",
    amazonAsin: "",
    amazonDirectUrl: "https://amzn.to/4rLFPqc",
    rakutenSearchQuery: "ダイワ エメラルダス エギングロッド",
    category: "rod",
    difficulty: "intermediate",
    relatedMethods: ["eging"],
    relatedFish: ["aoriika", "kouika", "yariika"],
    priority: 43,
  },
  {
    id: "p44",
    name: "ヤマシタ エギ王 K 3.5号",
    description:
      "編集部おすすめのエギ。昼は「ムラムラチェリー」、夜は「軍艦グリーン」から試すのが定番。号数別の沈下速度が公表されているので、フォール秒数の目安も立てやすい。",
    priceRange: "1,000〜1,500円",
    imageDescription: "ヤマシタ エギ王 K エギ",
    amazonAsin: "",
    amazonDirectUrl: "https://link.amazon/B0ejsJWxb",
    rakutenSearchQuery: "ヤマシタ エギ王K 3.5号",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["eging"],
    relatedFish: ["aoriika", "kouika", "yariika"],
    priority: 44,
  },
  {
    id: "p45",
    name: "ヤマシタ ナオリー RH 3.5号",
    description:
      "ヤマシタの人気エギ。カラーが豊富で、エギ王Kとローテーションして反応を探る2本目に便利。",
    priceRange: "900〜1,400円",
    imageDescription: "ヤマシタ ナオリー エギ",
    amazonAsin: "",
    rakutenSearchQuery: "ヤマシタ ナオリー RH 3.5号",
    category: "tackle",
    difficulty: "beginner",
    relatedMethods: ["eging"],
    relatedFish: ["aoriika", "kouika", "yariika"],
    priority: 45,
  },
  {
    id: "p48",
    name: "シーボンズ 釣り用ヘッドライト（赤色LED搭載・タイプC充電）",
    description:
      "夜エギングの必需品。赤色LED搭載で、白色光より魚やイカを警戒させにくいと言われています。約114gの軽量設計・IP66防水で、釣り用に作られた1台。",
    priceRange: "4,000円前後",
    imageDescription: "シーボンズ ヘッドライト 赤色LED",
    amazonAsin: "",
    amazonDirectUrl: "https://link.amazon/B0bKAPmlT",
    rakutenSearchQuery: "ヘッドライト 釣り 赤色LED 充電式",
    category: "accessory",
    difficulty: "beginner",
    relatedMethods: ["eging", "ajing", "mebaru"],
    relatedFish: ["aoriika", "kouika", "yariika"],
    priority: 48,
  },
  {
    id: "p49",
    name: "ギャフ（エギング用・取り込み）",
    description:
      "秋〜春に釣れるイカは大型になるので、足場の高い堤防での取り込みにギャフは必須。抜き上げでのバラシ防止にも。",
    priceRange: "価格は商品ページで確認",
    imageDescription: "エギング用ギャフ",
    amazonAsin: "",
    amazonDirectUrl: "https://link.amazon/B0aF4BHmA",
    rakutenSearchQuery: "エギング ギャフ",
    category: "accessory",
    difficulty: "beginner",
    relatedMethods: ["eging"],
    relatedFish: ["aoriika", "kouika", "yariika"],
    priority: 49,
  },
];

/**
 * カテゴリでフィルタリング
 */
export function getProductsByCategory(category: ProductCategory): Product[] {
  return products
    .filter((p) => p.category === category)
    .sort((a, b) => a.priority - b.priority);
}

/**
 * 難易度でフィルタリング
 */
export function getProductsByDifficulty(difficulty: ProductDifficulty): Product[] {
  return products
    .filter((p) => p.difficulty === difficulty)
    .sort((a, b) => a.priority - b.priority);
}

/**
 * 釣り方でフィルタリング
 */
export function getProductsByMethod(method: string): Product[] {
  return products
    .filter((p) => p.relatedMethods.includes(method))
    .sort((a, b) => a.priority - b.priority);
}

/**
 * 対象魚でフィルタリング
 */
export function getProductsByFish(fishSlug: string): Product[] {
  return products
    .filter((p) => p.relatedFish.includes(fishSlug))
    .sort((a, b) => a.priority - b.priority);
}

/**
 * 優先度上位の商品を取得
 */
export function getTopProducts(count: number): Product[] {
  return [...products].sort((a, b) => a.priority - b.priority).slice(0, count);
}

/**
 * 初心者向け必須アイテムを取得
 */
export function getBeginnerEssentials(): Product[] {
  return products
    .filter((p) => p.difficulty === "beginner")
    .sort((a, b) => a.priority - b.priority);
}

/**
 * カテゴリラベルの定義
 */
export const PRODUCT_CATEGORY_LABELS: Record<ProductCategory, string> = {
  rod: "ロッド（竿）",
  reel: "リール",
  tackle: "仕掛け・ルアー",
  accessory: "アクセサリー",
  wear: "ウェア",
  cooler: "クーラー・保冷",
  other: "セット・その他",
};
