/**
 * 名前・住所と地図の位置を直した釣り場で、別の場所の話になっていた説明文と交通の直し（2027-01-01）。
 *
 * - 重複統合後の slug に対して spots.ts の applyPlaceTextFixes で当てる（本文を自動で補う前の、元の説明文に対する置き換え）
 * - 新しい事実は足さず、国土地理院の地図と住所で誤りと分かった語だけを言い換えるか消す
 * - 正しい行き方が確かめられないものは、地名だけを書いて地図を見てもらう
 */
export interface SpotPlaceTextFix {
  /** [元の説明文にある文字列, 置き換え後] */
  description?: readonly (readonly [string, string])[];
  accessInfo?: string;
}

export const spotPlaceTextFixes: Readonly<Record<string, SpotPlaceTextFix>> = {
  // 阿武隈川河口
  "abukumagawa-kakou-miyagi6": {
    description: [
      ["宮城・福島県境を流れる広大な河口域で、", "岩沼市と亘理町の間に広がる広大な河口域で、"],
    ],
  },
  // 吾妻川渓流
  "agatsumagawa-keiryu6": {
    accessInfo: "関越道渋川伊香保ICから約40分。",
  },
  // 明石海浜公園護岸
  "akashi-kaihin-koen-gogan": {
    description: [
      ["大型公園の南側護岸。", "大型公園の護岸。"],
    ],
  },
  // 秋田マリーナ周辺
  "akita-marina-a11": {
    description: [
      ["秋田市南部のマリーナ施設周辺。", "秋田市北部のマリーナ施設周辺。"],
    ],
  },
  // 安芸津港堤防
  "akitsu-port-breakwater": {
    description: [
      ["江の川河口に近く淡水と海水が混じる豊かな環境が特徴。", ""],
    ],
  },
  // 秋山川（佐野市・葛生地区）
  "akiyamagawa-sano-kuzuu-a11": {
    accessInfo: "佐野市秋山町。行き方は、地図の位置を確かめてください。",
  },
  // 天面漁港
  "amatsura-gyokou": {
    description: [
      ["南房総の東端にある小さな漁港。", "鴨川市天面にある小さな漁港。"],
    ],
    accessInfo: "鴨川市天面。行き方は、地図の位置を確かめてください。",
  },
  // 荒雄川（鳴子温泉）
  "araogawa-keiryu": {
    description: [
      ["鳴子温泉郷を流れる名取川水系の渓流。", "鳴子温泉郷を流れる江合川（荒雄川）の渓流。"],
    ],
  },
  // びん沼川（ライギョ釣り場）
  "binnumagawa-raigyo": {
    description: [
      ["埼玉県富士見市のびん沼川", "埼玉県さいたま市西区のびん沼川"],
    ],
  },
  // 望海浜公園
  "bokaihama-koen": {
    description: [
      ["林崎漁港の西側に隣接し", "林崎漁港の東側に隣接し"],
    ],
  },
  // 藤江海岸
  "fujie-kaigan": {
    description: [
      ["林崎松江海岸と大蔵海岸の間に位置し、サーフ", "サーフ"],
    ],
  },
  // 浜荻漁港
  "hamaogi-gyokou": {
    accessInfo: "鴨川市浜荻。行き方は、地図の位置を確かめてください。",
  },
  // 日野川河口
  "hinogawa-kakou-a12": {
    description: [
      ["蒲生エリアで琵琶湖に注ぐ", "近江八幡市佐波江町で琵琶湖に注ぐ"],
    ],
    accessInfo: "近江八幡市佐波江町。行き方は、地図の位置を確かめてください。",
  },
  // 宝亀漁港
  "houki-gyokou-a13": {
    description: [
      ["平戸市の西海岸にある漁港。", "平戸島の東側、平戸市宝亀町にある漁港。"],
    ],
  },
  // 居組港
  "igumi-kou-w7": {
    description: [
      ["兵庫県との県境近くにある静かな漁港。", "鳥取県との県境に近い、兵庫県新温泉町居組の静かな漁港。"],
    ],
  },
  // 石田フィッシャリーナ
  "ishida-fisherina-toyama": {
    description: [
      ["富山県富山市石田にある場所です。", "富山県黒部市石田にある場所です。"],
    ],
    accessInfo: "富山地方鉄道石田駅から徒歩約10分。黒部ICから車で約15分。",
  },
  // 岩井袋漁港
  "iwaibukuro-gyokou": {
    description: [
      ["南房総市の小さな入り江", "鋸南町岩井袋の小さな入り江"],
    ],
  },
  // いわき市沼之内漁港
  "iwaki-numanouchi-port-a10": {
    accessInfo: "いわき市平沼ノ内。行き方は、地図の位置を確かめてください。",
  },
  // いわき市鮫川河口サーフ
  "iwaki-samegawa-surf-a12": {
    description: [
      ["いわき市勿来町で駐車スペースもあり、", "駐車スペースもあり、"],
    ],
  },
  // 伊予市双海シーサイド
  "iyo-futami-seaside": {
    description: [
      ["下灘駅から近い海岸沿いの釣りスポットで", "伊予上灘駅から近い海岸沿いの釣りスポットで"],
    ],
    accessInfo: "最寄りはJR予讃線伊予上灘駅。松山自動車道伊予ICから約30分。",
  },
  // 出雲市・河下港堤防
  "izumo-kawashimo-kou": {
    description: [
      ["神戸川河口に位置する河下港。", "出雲市河下町にある河下港。"],
    ],
  },
  // 掛川・太田川河口
  "kakegawa-ootagawa-kakou-a13": {
    accessInfo: "磐田市豊浜。行き方は、地図の位置を確かめてください。",
  },
  // 上関港
  "kaminoseki-kou-yamaguchi": {
    description: [
      ["山口県熊毛郡上関町室津にある場所です。", "山口県熊毛郡上関町長島にある場所です。"],
    ],
  },
  // 霞ヶ浦周辺田園水路
  "kasumi-tanbo-dojou": {
    accessInfo: "土浦市大岩田の霞ヶ浦総合公園。行き方は、地図の位置を確かめてください。",
  },
  // 霞ヶ浦・歩崎公園前
  "kasumigaura-ayumizaki-a12": {
    description: [
      ["霞ヶ浦南岸・歩崎公園前", "霞ヶ浦北岸・歩崎公園前"],
    ],
  },
  // 気仙川
  "kesengawa-keiryu": {
    description: [
      ["岩手県住田町から大船渡市を流れる三陸沿岸の清流。", "岩手県住田町から陸前高田市を通って広田湾へ注ぐ、三陸沿岸の清流。"],
    ],
  },
  // 鬼怒川（上三依地区）
  "kinugawa-kamimiyori-a12": {
    description: [
      ["鬼怒川上流部のポイントで、", "鬼怒川の支流・男鹿川のポイントで、"],
    ],
  },
  // 北泊漁港
  "kitadomari-gyokou-tokushima": {
    description: [
      ["鳴門市の北灘に位置する漁港で、", "鳴門市瀬戸町北泊に位置する漁港で、"],
    ],
  },
  // 北浦・鉾田市付近
  "kitaura-hokota-a9": {
    description: [
      ["北浦の南岸エリア。", "北浦の東岸エリア。"],
    ],
  },
  // 小舟渡漁港
  "kofunato-gyokou": {
    description: [
      ["八戸市南部の漁港。", "階上町道仏の漁港。"],
    ],
  },
  // 倉敷市児島琴浦港
  "kojima-kotoura-port": {
    description: [
      ["瀬戸大橋のたもと、倉敷市児島に位置する琴浦港。橋脚周りは潮流が複雑で魚影が濃く、チヌ", "倉敷市児島に位置する琴浦港。チヌ"],
    ],
  },
  // 久喜漁港
  "kuki-port-a11": {
    description: [
      ["洋野町南部の小漁港。", "久慈市南部の小漁港。"],
    ],
    accessInfo: "久慈市宇部町。行き方は、地図の位置を確かめてください。",
  },
  // 国東・奈多漁港
  "kunisaki-nata-gyokou-s8": {
    description: [
      ["国東半島北部の奈多漁港。", "杵築市の奈多漁港。"],
    ],
  },
  // 黒部ダム下流域
  "kurobegawa-karyo-nagano": {
    description: [
      ["大町市の黒部ダムから流れ出る黒部川の長野県側。", "富山県立山町の黒部ダムから流れ出る黒部川。"],
    ],
  },
  // 恩納村・前兼久漁港
  "maekaneoku-gyokou-onna-w6": {
    description: [
      ["国頭郡恩納村の前兼久漁港。万座毛の近くに位置するリゾートエリアの漁港。", "国頭郡恩納村の、リゾートエリアにある前兼久漁港。"],
    ],
  },
  // 三尾漁港
  "mio-gyokou-k8": {
    description: [
      ["香美町の日本海に面した漁港。", "新温泉町三尾の、日本海に面した漁港。"],
    ],
  },
  // 茂師漁港
  "moshi-port-a11": {
    description: [
      ["化石の産地として知られる田野畑の小漁港。", "化石の産地として知られる岩泉町小本の小漁港。"],
    ],
    accessInfo: "岩泉町小本。行き方は、地図の位置を確かめてください。",
  },
  // 室戸岬港
  "muroto-misaki-port": {
    description: [
      ["四国最東端・室戸岬の漁港。", "室戸岬の漁港。"],
    ],
  },
  // 鳴門・北泊港
  "naruto-kitatomari-c8": {
    description: [
      ["鳴門市北灘町の漁港。", "鳴門市瀬戸町北泊の漁港。"],
    ],
  },
  // 新島・前浜海岸
  "niijima-maehama-a9": {
    description: [
      ["新島の東海岸に広がる", "新島の西海岸に広がる"],
    ],
  },
  // 土佐湾・仁淀川河口
  "niyodogawa-kakou-w6": {
    description: [
      ["いの町を流れる仁淀川の河口。", "土佐市新居にある仁淀川の河口。"],
    ],
  },
  // 野々市・犀川河口
  "nonoichi-saigawa-kakou": {
    accessInfo: "北陸自動車道金沢西ICから約10分。",
  },
  // 能代市落合海岸
  "noshiro-ochiai-surf-a12": {
    description: [
      ["米代川河口の南に広がる砂浜海岸。", "米代川河口の北に広がる砂浜海岸。"],
    ],
  },
  // 大畠漁港
  "obatake-gyokou-okayama-w6": {
    description: [
      ["瀬戸内市邑久町の小さな漁港。", "倉敷市大畠の小さな漁港。"],
    ],
    accessInfo: "倉敷市大畠。行き方は、地図の位置を確かめてください。",
  },
  // 大台ヶ原・北山川
  "odaigahara-kitayamagawa-k8": {
    description: [
      ["十津川の支流で、アマゴやイワナ", "新宮川（熊野川）に入る北山川で、アマゴやイワナ"],
    ],
  },
  // 大台ヶ原・大杉谷渓谷
  "odaigahara-osugi": {
    description: [
      ["上北山村にある大杉谷は", "三重県大台町にある大杉谷は"],
    ],
    accessInfo: "三重県大台町大杉。行き方は、地図の位置を確かめてください。",
  },
  // 男鹿半島椿漁港
  "oga-tsubaki-port-a10": {
    description: [
      ["男鹿半島の東側に位置する漁港。", "男鹿半島の南側に位置する漁港。"],
    ],
  },
  // 男鹿川
  "ojikagawa": {
    description: [
      ["川俣温泉への途中にある。", ""],
    ],
  },
  // 小美玉・霞ヶ浦南岸
  "omitama-kasumigaura-south-a13": {
    description: [
      ["霞ヶ浦の南側護岸はバス釣りの穴場で、", "小美玉市の霞ヶ浦の護岸はバス釣りの穴場で、"],
    ],
  },
  // 大堂津港
  "oodotsu-kou": {
    description: [
      ["油津港に隣接する落ち着いた港で、", "落ち着いた港で、"],
    ],
  },
  // 唐津・相賀漁港
  "ouka-gyokou-w6": {
    description: [
      ["佐賀県唐津市相知町にある場所です。", "佐賀県唐津市相賀にある場所です。"],
    ],
    accessInfo: "唐津市相賀。行き方は、地図の位置を確かめてください。",
  },
  // 境水道・美保関
  "sakai-suido-mihonoseki": {
    description: [
      ["美保神社の参拝と合わせて。", ""],
    ],
    accessInfo: "松江市美保関町森山。行き方は、地図の位置を確かめてください。",
  },
  // 酒津漁港
  "sakatsu-gyokou-tottori-w6": {
    description: [
      ["琴浦町にある小さな漁港。", "鳥取市気高町酒津にある小さな漁港。"],
    ],
    accessInfo: "鳥取市気高町酒津。行き方は、地図の位置を確かめてください。",
  },
  // 崎浜漁港
  "sakihama-gyoko": {
    description: [
      ["大船渡市末崎半島の先端にある漁港。碁石海岸に隣接する景勝地で、根魚が豊富。", "大船渡市三陸町越喜来にある漁港。根魚が豊富。"],
    ],
    accessInfo: "大船渡市三陸町越喜来。行き方は、地図の位置を確かめてください。",
  },
  // 仙台市井土浜海岸
  "sendai-idohama-beach-a12": {
    description: [
      ["宮城県仙台市若林区、仙台空港にほど近い広大な砂浜サーフ。", "宮城県仙台市若林区にある広大な砂浜サーフ。"],
      ["仙台空港駅から車で約10分、海岸沿いに駐車スペースあり。", "海岸沿いに駐車スペースあり。"],
    ],
    accessInfo: "仙台市若林区井土。行き方は、地図の位置を確かめてください。",
  },
  // 七里長浜
  "shichiri-nagahama6": {
    accessInfo: "五所川原から車で約30分。",
  },
  // 松江市・雲津漁港
  "shimane-matsue-kumozu-bulk": {
    description: [
      ["島根半島北岸・島根町の雲津（くもづ）にある日本海の小漁港。加賀の潜戸に近いリアス地形の入り江にあり、", "島根半島北岸・美保関町の雲津（くもづ）にある日本海の小漁港。リアス地形の入り江にあり、"],
    ],
    accessInfo: "松江市美保関町雲津。行き方は、地図の位置を確かめてください。駐車は港の空きスペース。",
  },
  // 四万十川河口平野
  "shimanto-hirano-a12": {
    description: [
      ["四万十市の河口域に広がるサーフ。汽水域にスズキやヒラメが集まり、", "四万十市平野の、外海に面したサーフ。スズキやヒラメが集まり、"],
    ],
  },
  // 菅沼
  "suganuma-lake-a11": {
    description: [
      ["奥日光の山あいにある神秘的な湖", "群馬県片品村の山あいにある神秘的な湖"],
    ],
  },
  // 高砂港曽根護岸
  "takasago-sone-gogan-a12": {
    description: [
      ["兵庫県高砂市、加古川河口近くの高砂港曽根護岸。", "兵庫県高砂市曽根町にある高砂港曽根護岸。"],
    ],
  },
  // 富田漁港
  "tomita-fishing-port": {
    description: [
      ["宮崎市北部に位置する小規模ながら好釣果が多い漁港。", "新富町富田にある、小規模ながら好釣果が多い漁港。"],
    ],
  },
  // 十和田湖（西湖畔・子ノ口）
  "towadako-west-konokuchi": {
    description: [
      ["十和田湖西岸の子ノ口エリア。", "十和田湖東岸の子ノ口エリア。"],
    ],
  },
  // 津保川・美濃加茂エリア
  "tsubogawa-minokamo-gifu": {
    description: [
      ["関市から美濃加茂市を流れる津保川。", "関市を流れる津保川。"],
    ],
  },
  // 鶴岡市大山川河口
  "tsuruoka-oyamagawa-river-a12": {
    description: [
      ["庄内平野を流れる大山川の河口。", "庄内平野を流れる大山川が赤川に合流する所。"],
    ],
    accessInfo: "酒田市浜中。行き方は、地図の位置を確かめてください。",
  },
  // 鶴岡市由良海岸
  "tsuruoka-yura-coast": {
    accessInfo: "鶴岡市由良。行き方は、地図の位置を確かめてください。",
  },
  // 宇部市床波漁港
  "ube-tokonami-port": {
    accessInfo: "最寄りはJR宇部線床波駅。山陽自動車道宇部ICから約15分。",
  },
  // 内海港
  "uchiumi-kou-miyazaki": {
    description: [
      ["日南市の内海漁港。", "宮崎市の内海漁港。"],
    ],
  },
  // 宇土マリーナ
  "uto-marina": {
    description: [
      ["JR住吉駅から車で約5分、九州道松橋ICから約20分とアクセスしやすく、マリーナの駐車場とトイレを利用できるので", "九州道松橋ICから約20分で、マリーナの駐車場とトイレを利用できるので"],
    ],
    accessInfo: "宇土市下網田町。九州自動車道松橋ICから約20分。",
  },
  // 渡漁港
  "watari-gyokou-sakaiminato-a13": {
    description: [
      ["境港市の美保湾に面した漁港で、弓ヶ浜サーフの付け根に位置する。ヒラメやマゴチのルアーフィッシングが盛んで、砂地の根魚も期待できる。", "境港市渡町の、中海に面した漁港。"],
    ],
  },
  // 矢作川
  "yahagigawa-river": {
    accessInfo: "豊田市室町。行き方は、地図の位置を確かめてください。",
  },
  // 米子漁港
  "yonago-yamagata-port-a10": {
    accessInfo: "鶴岡市温海。行き方は、地図の位置を確かめてください。",
  },
  // 湧別漁港
  "yubetsu-port-a10": {
    description: [
      ["サロマ湖の出口に位置するオホーツク海沿いの漁港。", "湧別町港町にあるオホーツク海沿いの漁港。"],
    ],
  },
  // 由良漁港
  "yura-gyokou-awaji-a11": {
    description: [
      ["淡路島南東部の漁港で鳴門海峡の潮流が効く好立地。", "淡路島南東部の漁港で、紀淡海峡（友ヶ島水道）の側にある。"],
    ],
  },
};
