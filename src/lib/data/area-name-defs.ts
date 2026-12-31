/**
 * 市町村をまたぐ地域の呼び名（湘南・房総・伊豆など）の定義。/area-guide/[slug] の元データ。
 *
 * - range は「どこからどこまでか」。国・自治体・百科事典の説明を読んで、自分たちの言葉で書いたもの（sources に出典）。
 *   ほかの釣り場サイトの区分や文章は使わない。
 * - members は範囲に入る市町村。市の一部だけが入るもの（横須賀市の東京湾側など）は area-regions.ts の AREA_LIMITS で絞る。
 * - facts は選ぶときに役立つ地形・海の特徴。出典で確かめたものだけを書く。釣果や魚の話はここに書かず、釣り場データから計算する。
 * - kind: coast=海沿い / lake=湖 / hub=いくつかの呼び名をまとめて比べるページ（children）
 *
 * このファイルはスポットデータを import しない（next.config や軽いテストからも読めるように）。
 */
export interface AreaNameDef {
  slug: string;
  name: string;
  /** 別の呼び方（「内浦湾」など）。見出しとタイトルで（）に入れる */
  alias?: string;
  kind: "coast" | "lake" | "hub";
  /** 都道府県 → 市町村 */
  members?: Record<string, string[]>;
  /** hub だけ。比べる呼び名の slug */
  children?: string[];
  /** hub だけ。当てはまる呼び名のページが無く、県まるごとで加える県（東北の秋田県） */
  extraPrefectures?: string[];
  range: string;
  source: { title: string; url: string };
  facts: { text: string; url: string }[];
  /** 範囲の決め方で断っておくこと */
  note?: string;
}

export const AREA_NAME_DEFS: AreaNameDef[] = [
  {
    slug: "donan",
    name: "道南",
    kind: "coast",
    members: {
      北海道: ["函館市", "北斗市", "松前町", "福島町", "知内町", "木古内町", "江差町", "上ノ国町", "乙部町", "せたな町", "奥尻町", "森町", "鹿部町", "八雲町", "長万部町"],
    },
    range:
      "北海道南西部の渡島・檜山地方。南は松前町や函館市、北は太平洋側の長万部町、日本海側のせたな町までで、奥尻島も含む。",
    source: {
      title: "連携地域別政策展開方針(R3.12策定)について（北海道）",
      url: "https://www.pref.hokkaido.lg.jp/ss/csr/chicho/H28tenkaihousin.html",
    },
    facts: [
      {
        text: "東は噴火湾、西は日本海、南は津軽海峡と太平洋で、三方を性格の違う海に囲まれている。",
        url: "https://www.maff.go.jp/hokkaido/hakodate/attach/pdf/index-34.pdf",
      },
    ],
  },
  {
    slug: "shakotan",
    name: "積丹半島",
    kind: "coast",
    members: {
      北海道: ["余市町", "古平町", "積丹町", "神恵内村", "泊村", "岩内町", "共和町"],
    },
    range:
      "北海道西部で日本海に突き出す半島。東の付け根の余市町から古平町・積丹町を回り、神恵内村・泊村、西の付け根の共和町・岩内町あたりまで。",
    source: {
      title: "積丹半島（コトバンク：日本歴史地名大系、ブリタニカ国際大百科事典ほか）",
      url: "https://kotobank.jp/word/%E7%A9%8D%E4%B8%B9%E5%8D%8A%E5%B3%B6-75913",
    },
    facts: [
      {
        text: "平地が少なく、山がそのまま海に迫って高い崖になった海岸が多い。",
        url: "https://kotobank.jp/word/%E7%A9%8D%E4%B8%B9%E5%8D%8A%E5%B3%B6-75913",
      },
      {
        text: "先端側には積丹岬と神威岬という2つの岬がある。",
        url: "https://kotobank.jp/word/%E7%A9%8D%E4%B8%B9%E5%8D%8A%E5%B3%B6-75913",
      },
    ],
  },
  {
    slug: "funka-bay",
    name: "噴火湾",
    alias: "内浦湾",
    kind: "coast",
    members: {
      北海道: ["室蘭市", "伊達市", "豊浦町", "洞爺湖町", "長万部町", "八雲町", "森町"],
    },
    range:
      "室蘭市のチキウ岬（地球岬）と、駒ヶ岳の北にある森町の砂崎を結んだ線の内側。伊達市・豊浦町・長万部町・八雲町を回る丸い湾。",
    source: {
      title: "内浦湾（コトバンク：改訂新版 世界大百科事典、日本大百科全書、日本歴史地名大系ほか）",
      url: "https://kotobank.jp/word/%E5%86%85%E6%B5%A6%E6%B9%BE-34751",
    },
    facts: [
      {
        text: "西側の八雲から静狩までは、ほぼまっすぐな砂浜が続く。",
        url: "https://kotobank.jp/word/%E5%86%85%E6%B5%A6%E6%B9%BE-34751",
      },
      {
        text: "北側の静狩から豊浦にかけては、高い崖が続く海岸になっている。",
        url: "https://kotobank.jp/word/%E5%86%85%E6%B5%A6%E6%B9%BE-34751",
      },
    ],
  },
  {
    slug: "hidaka",
    name: "日高",
    kind: "coast",
    members: {
      北海道: ["えりも町", "様似町", "浦河町", "新ひだか町", "新冠町", "日高町"],
    },
    range:
      "北海道の太平洋側、日高振興局の管内。西の日高町から新冠町・新ひだか町・浦河町・様似町を通り、襟裳岬のあるえりも町まで。",
    source: {
      title: "国土利用計画法の管轄（総合）振興局と市町村（北海道）",
      url: "https://www.pref.hokkaido.lg.jp/ss/stt/80746.html",
    },
    facts: [
      {
        text: "襟裳岬の先端付近は磯がよく発達し、コンブの仲間が茂る。",
        url: "https://www.env.go.jp/nature/biodic/kaiyo-hozen/kaiiki/engan/11201.html",
      },
    ],
  },
  {
    slug: "dohoku",
    name: "道北",
    alias: "稚内・留萌",
    kind: "coast",
    members: {
      北海道: ["稚内市", "留萌市", "増毛町", "羽幌町", "苫前町", "初山別村", "遠別町", "天塩町", "礼文町", "利尻町", "利尻富士町", "小平町", "幌延町", "豊富町", "猿払村", "浜頓別町", "枝幸町"],
    },
    range:
      "北海道北部の上川・留萌・宗谷地方。海沿いは日本海側の増毛町から稚内市を回り、オホーツク海側の枝幸町までと、利尻島・礼文島。",
    source: {
      title: "連携地域別政策展開方針(R3.12策定)について（北海道）",
      url: "https://www.pref.hokkaido.lg.jp/ss/csr/chicho/H28tenkaihousin.html",
    },
    facts: [
      {
        text: "サロベツの海岸線には、約40kmにわたって砂丘が何列も並ぶ。",
        url: "https://www.env.go.jp/nature/nationalparks/list/rishiri-rebun-sarobetsu/feature/",
      },
      {
        text: "礼文島の西側は、断崖と奇岩が続く海岸になっている。",
        url: "https://www.env.go.jp/nature/nationalparks/list/rishiri-rebun-sarobetsu/feature/",
      },
    ],
  },
  {
    slug: "okhotsk",
    name: "オホーツク",
    kind: "coast",
    members: {
      北海道: ["稚内市", "猿払村", "浜頓別町", "枝幸町", "雄武町", "興部町", "紋別市", "湧別町", "佐呂間町", "北見市", "網走市", "小清水町", "斜里町"],
    },
    range:
      "北海道の北東側、オホーツク海に面した海岸。北の稚内市から猿払村・枝幸町・紋別市・網走市を通り、知床の斜里町まで。",
    source: {
      title: "オホーツク海沿岸における設計津波水位（北海道）",
      url: "https://www.pref.hokkaido.lg.jp/kn/kss/172922.html",
    },
    facts: [
      {
        text: "紋別から知床の付け根までは、自然のままの大きな砂浜がよく残っている。",
        url: "https://www.env.go.jp/nature/biodic/kaiyo-hozen/kaiiki/engan/10202.html",
      },
      {
        text: "砂浜の内側には、サロマ湖・能取湖・濤沸湖など、もとは海だった湖が並ぶ。",
        url: "https://www.env.go.jp/nature/biodic/kaiyo-hozen/kaiiki/engan/10202.html",
      },
    ],
    note: "稚内市は宗谷岬から東のオホーツク海側だけを入れています。",
  },
  {
    slug: "doto",
    name: "道東",
    alias: "釧路・根室・十勝",
    kind: "coast",
    members: {
      北海道: ["釧路市", "釧路町", "根室市", "厚岸町", "浜中町", "白糠町", "別海町", "標津町", "羅臼町", "広尾町", "大樹町", "豊頃町", "浦幌町"],
    },
    range:
      "北海道東部の太平洋から根室海峡にかけての地域。十勝の広尾町から釧路地方・根室市を回り、知床半島東側の羅臼町まで。",
    source: {
      title: "事務所所在地別事業体情報（道東）（北海道）",
      url: "https://www.pref.hokkaido.lg.jp/sr/rrm/tourokuseido/jusho_doeast.html",
    },
    facts: [
      {
        text: "釧路町東部から浜中町にかけては、海岸段丘や高い崖が続き、奇岩も多い。",
        url: "https://www.pref.hokkaido.lg.jp/ks/skn/environ/parks/akkeshi-quasi-nationalpark.html",
      },
      {
        text: "野付半島の内側の野付湾には、広い干潟とアマモの茂る浅場がある。",
        url: "https://www.env.go.jp/nature/biodic/kaiyo-hozen/kaiiki/engan/10901.html",
      },
    ],
    note: "オホーツク海側（網走・紋別など）も道東と呼ぶことがありますが、海の性格が違うため「オホーツク」のページに分けています。",
  },
  {
    slug: "tsugaru-strait",
    name: "津軽海峡",
    kind: "coast",
    members: {
      北海道: ["函館市", "北斗市", "木古内町", "知内町", "福島町", "松前町"],
      青森県: ["外ヶ浜町", "今別町", "中泊町", "佐井村", "大間町", "風間浦村", "むつ市", "東通村"],
    },
    range:
      "本州と北海道の間の海峡。東の口は函館市の恵山岬と東通村の尻屋崎、西の口は松前町の弁天岬と中泊町の小泊岬を結ぶ線。",
    source: {
      title: "津軽海峡（コトバンク：日本歴史地名大系、改訂新版 世界大百科事典ほか）",
      url: "https://kotobank.jp/word/%E6%B4%A5%E8%BB%BD%E6%B5%B7%E5%B3%A1",
    },
    facts: [
      {
        text: "海流は西の日本海側から東の太平洋側へ流れ、海峡の中央では2〜4ノットほどになる。",
        url: "https://kotobank.jp/word/%E6%B4%A5%E8%BB%BD%E6%B5%B7%E5%B3%A1",
      },
      {
        text: "下北半島の海峡側は、大畑漁港を境に東が砂浜、西が岩場の海岸に分かれる。",
        url: "https://www.pref.aomori.lg.jp/soshiki/kendo/kasensabo/files/H29-shimokitahachinohe_01.pdf",
      },
    ],
    note: "青森県側は海峡に面した場所だけを入れ、陸奥湾の中は「陸奥湾」のページに分けています。",
  },
  {
    slug: "tsugaru-peninsula",
    name: "津軽半島",
    kind: "coast",
    members: {
      青森県: ["外ヶ浜町", "今別町", "中泊町", "五所川原市", "つがる市", "蓬田村"],
    },
    range:
      "陸奥湾側の蓬田村・外ヶ浜町から、北端の龍飛崎、今別町・中泊町を経て、日本海側の五所川原市・つがる市までの半島。",
    source: {
      title: "津軽地域半島振興計画（青森県、平成28年2月）",
      url: "https://www.pref.aomori.lg.jp/soshiki/kikaku/chikatsu/files/tsugaru-hantou-keikaku.pdf",
    },
    facts: [
      {
        text: "日本海側は低く平らな土地が広がり、陸奥湾側は平地が少ない。",
        url: "https://www.pref.aomori.lg.jp/soshiki/kikaku/chikatsu/files/tsugaru-hantou-keikaku.pdf",
      },
      {
        text: "今別町や外ヶ浜町では、急な山が海のすぐ近くまで迫っている。",
        url: "https://www.pref.aomori.lg.jp/soshiki/kikaku/chikatsu/files/tsugaru-hantou-keikaku.pdf",
      },
    ],
  },
  {
    slug: "tsugaru-west",
    name: "津軽西海岸",
    alias: "深浦・鰺ヶ沢",
    kind: "coast",
    members: {
      青森県: ["鰺ヶ沢町", "深浦町"],
    },
    range:
      "青森県の日本海側のうち、北の鰺ヶ沢町から、深浦町の南端に近い大間越までの海岸を指す。",
    source: {
      title: "津軽国定公園（青森県 自然保護課）",
      url: "https://www.pref.aomori.lg.jp/soshiki/kankyo/shizen/kouen_tsugaru.html",
    },
    facts: [
      {
        text: "鰺ヶ沢から岩崎にかけては、海沿いに階段状の台地（海岸段丘）が続く。",
        url: "https://www.pref.aomori.lg.jp/soshiki/kankyo/shizen/kouen_tsugaru.html",
      },
      {
        text: "大戸瀬崎・行合崎・艫作崎では、波に削られた平らな岩場と崖が見られる。",
        url: "https://www.pref.aomori.lg.jp/soshiki/kankyo/shizen/kouen_tsugaru.html",
      },
    ],
  },
  {
    slug: "mutsu-bay",
    name: "陸奥湾",
    kind: "coast",
    members: {
      青森県: ["青森市", "平内町", "野辺地町", "横浜町", "むつ市", "外ヶ浜町", "蓬田村"],
    },
    range:
      "津軽半島と下北半島に囲まれた湾。むつ市脇野沢の北海岬から横浜町・野辺地町・平内町・青森市・蓬田村を回り、外ヶ浜町平舘まで。",
    source: {
      title: "陸奥湾沿岸海岸保全基本計画（青森県、平成15年6月）",
      url: "https://www.pref.aomori.lg.jp/soshiki/kendo/kasensabo/files/genbunmutu.pdf",
    },
    facts: [
      {
        text: "全体は砂浜が中心で、夏泊半島と下北半島の西側には岩場の海岸がある。",
        url: "https://www.pref.aomori.lg.jp/soshiki/kendo/kasensabo/files/genbunmutu.pdf",
      },
      {
        text: "湾の口が狭く、外海のうねりの影響は湾口の近くにとどまる。",
        url: "https://www.pref.aomori.lg.jp/soshiki/kendo/kasensabo/files/genbunmutu.pdf",
      },
    ],
    note: "むつ市と外ヶ浜町は湾に面した側だけを入れています。",
  },
  {
    slug: "shimokita",
    name: "下北半島",
    kind: "coast",
    members: {
      青森県: ["むつ市", "大間町", "風間浦村", "佐井村", "東通村", "横浜町", "六ヶ所村", "野辺地町"],
    },
    range:
      "青森県の北東に突き出す半島。付け根の野辺地町・横浜町・六ヶ所村から、むつ市・東通村、北端の大間町や風間浦村・佐井村まで。",
    source: {
      title: "下北地域半島振興計画（青森県、平成28年2月）",
      url: "https://www.pref.aomori.lg.jp/soshiki/kikaku/chikatsu/files/simokita-hantou-keikaku.pdf",
    },
    facts: [
      {
        text: "北側は恐山山地が広がる山がちな地形、南側はなだらかな台地になっている。",
        url: "https://www.mlit.go.jp/kokudoseisaku/chisei/kokudoseisaku_chisei_tk_000115.html",
      },
      {
        text: "陸奥湾が深く入り込んでいるため海岸線は約317kmと長く、港も多い。",
        url: "https://www.pref.aomori.lg.jp/soshiki/kikaku/chikatsu/files/simokita-hantou-keikaku.pdf",
      },
    ],
  },
  {
    slug: "sanriku",
    name: "三陸海岸",
    kind: "coast",
    members: {
      青森県: ["八戸市", "階上町"],
      岩手県: ["洋野町", "久慈市", "野田村", "普代村", "田野畑村", "岩泉町", "宮古市", "山田町", "大槌町", "釜石市", "大船渡市", "陸前高田市"],
      宮城県: ["気仙沼市", "南三陸町", "女川町", "石巻市"],
    },
    range:
      "青森県八戸市の鮫角から階上町を通り、岩手県の沿岸全体を経て、宮城県石巻市の牡鹿半島・金華山まで続く長い海岸。",
    source: {
      title: "三陸海岸（コトバンク：精選版 日本国語大辞典、改訂新版 世界大百科事典ほか）",
      url: "https://kotobank.jp/word/%E4%B8%89%E9%99%B8%E6%B5%B7%E5%B2%B8-71594",
    },
    facts: [
      {
        text: "宮古より北は高い崖と階段状の台地が続き、宮古より南は深い湾と岬が繰り返すリアス海岸になる。",
        url: "https://www.env.go.jp/content/900522155.pdf",
      },
      {
        text: "北の端の八戸市種差から階上町にかけては、岩場と広い砂浜が入り混じる。",
        url: "https://www.env.go.jp/content/900522155.pdf",
      },
    ],
    note: "八戸市は鮫町より南、石巻市は牡鹿半島と北上川河口より北の海岸だけを入れています。",
  },
  {
    slug: "oshika",
    name: "牡鹿半島",
    kind: "coast",
    members: {
      宮城県: ["石巻市", "女川町"],
    },
    range:
      "宮城県東部で太平洋に突き出す半島。大部分は石巻市で、北東側が女川町。南東の沖に金華山がある。",
    source: {
      title: "牡鹿半島（コトバンク：日本大百科全書ほか）",
      url: "https://kotobank.jp/word/%E7%89%A1%E9%B9%BF%E5%8D%8A%E5%B3%B6-40249",
    },
    facts: [
      {
        text: "海岸は入り組んだリアス海岸で、入り江と崖が多い。",
        url: "https://kotobank.jp/word/%E7%89%A1%E9%B9%BF%E5%8D%8A%E5%B3%B6-40249",
      },
    ],
  },
  {
    slug: "sendai-bay",
    name: "仙台湾",
    kind: "coast",
    members: {
      宮城県: ["石巻市", "東松島市", "松島町", "塩竈市", "利府町", "七ヶ浜町", "多賀城市", "仙台市", "名取市", "岩沼市", "亘理町", "山元町"],
      福島県: ["新地町", "相馬市"],
    },
    range:
      "宮城県石巻市の牡鹿半島から、松島湾、仙台市、名取市、山元町を通り、福島県北部の鵜ノ尾崎まで続く、太平洋に開いた湾。",
    source: {
      title: "仙台湾（コトバンク：改訂新版 世界大百科事典、デジタル大辞泉ほか）",
      url: "https://kotobank.jp/word/%E4%BB%99%E5%8F%B0%E6%B9%BE",
    },
    facts: [
      {
        text: "東の牡鹿半島は岩場の海岸で、七ヶ浜半島より南は砂浜が長く続く。",
        url: "https://kotobank.jp/word/%E4%BB%99%E5%8F%B0%E6%B9%BE",
      },
      {
        text: "牡鹿半島と松島湾は、入り組んだリアス式の崖の海岸になっている。",
        url: "https://www.pref.miyagi.jp/documents/68046/220-sendaiwan-dai1syou.pdf",
      },
    ],
    note: "石巻市のうち牡鹿半島は「牡鹿半島」のページに分けています。",
  },
  {
    slug: "shonai",
    name: "庄内",
    kind: "coast",
    members: {
      山形県: ["遊佐町", "酒田市", "鶴岡市"],
    },
    range:
      "山形県の日本海側の地方。海沿いは北の遊佐町から酒田市を通って南の鶴岡市までで、酒田市の沖にある飛島も含む。",
    source: {
      title: "庄内地域の概況 令和8年度版（山形県庄内総合支庁）",
      url: "https://www500.pref.yamagata.jp/documents/4771/r8shonaitiikinogaikyo.pdf",
    },
    facts: [
      {
        text: "遊佐町吹浦から鶴岡市湯野浜まで、約35kmの砂丘が海沿いに続く。",
        url: "https://kotobank.jp/word/%E5%BA%84%E5%86%85%E7%A0%82%E4%B8%98",
      },
      {
        text: "鶴岡市の加茂や三瀬には、磯場のある海岸がある。",
        url: "https://www100.pref.yamagata.jp/documents/34761/kaiganmonogatari2023.pdf",
      },
    ],
  },
  {
    slug: "hamadori",
    name: "浜通り",
    kind: "coast",
    members: {
      福島県: ["新地町", "相馬市", "南相馬市", "浪江町", "双葉町", "大熊町", "富岡町", "楢葉町", "広野町", "いわき市"],
    },
    range:
      "福島県の太平洋側の地方。北の新地町・相馬市・南相馬市から、浪江町〜広野町の双葉郡沿岸を経て、南のいわき市まで。",
    source: {
      title: "【浜通り】もっと 知って ふくしま！第2弾 浜通り総集編（福島県広報課）",
      url: "https://www.pref.fukushima.lg.jp/site/movie-now/ch-shitte2-allhama.html",
    },
    facts: [],
  },
  {
    slug: "kashima-nada",
    name: "鹿島灘",
    kind: "coast",
    members: {
      茨城県: ["大洗町", "鉾田市", "鹿嶋市", "神栖市"],
    },
    range:
      "茨城県の大洗町（大洗岬）から鉾田市・鹿嶋市を通り、利根川河口の神栖市波崎まで続く約70kmの海岸と、その沖の海。",
    source: {
      title: "侵食対策事業（茨城県 土木部河川課）",
      url: "https://www.pref.ibaraki.jp/doboku/kasen/coast/034130.html",
    },
    facts: [
      {
        text: "砂浜の海岸で、海岸線から沖へ突き出す人工の岬（ヘッドランド）が約1kmごとに造られている。",
        url: "https://www.pref.ibaraki.jp/doboku/kasen/coast/documents/headland_pamphlet.pdf",
      },
      {
        text: "海底は遠浅で傾きがゆるく、夏は黒潮、冬は親潮の影響を受ける。",
        url: "https://kotobank.jp/word/%E9%B9%BF%E5%B3%B6%E7%81%98",
      },
    ],
  },
  {
    slug: "kasumigaura",
    name: "霞ヶ浦・北浦",
    kind: "lake",
    members: {
      茨城県: ["土浦市", "かすみがうら市", "石岡市", "小美玉市", "行方市", "潮来市", "稲敷市", "美浦村", "阿見町", "鉾田市", "鹿嶋市", "神栖市"],
    },
    range:
      "茨城県南東部の2つの湖。土浦市・かすみがうら市・稲敷市などが囲む西浦と、行方市をはさんで東の鉾田市・鹿嶋市側にある北浦。",
    source: {
      title: "利根川水系 霞ヶ浦河川整備計画【大臣管理区間】（案）（国土交通省 関東地方整備局、平成27年12月）",
      url: "https://www.ktr.mlit.go.jp/ktr_content/content/000637880.pdf",
    },
    facts: [
      {
        text: "広さは約220km²あるが、深さは平均約4m、最も深い所でも7mほどと浅い。",
        url: "https://www.ktr.mlit.go.jp/ktr_content/content/000896180.pdf",
      },
      {
        text: "浅いので、風で波が強まると湖底の泥まで巻き上げられやすい。",
        url: "https://www.ktr.mlit.go.jp/ktr_content/content/000896180.pdf",
      },
    ],
  },
  {
    slug: "boso-peninsula",
    name: "房総半島",
    kind: "hub",
    children: ["uchibo", "sotobo", "minami-boso", "kujukuri"],
    range:
      "千葉県の大部分を占める半島で、東と南は太平洋、西は東京湾と浦賀水道に面する。付け根は浦安と銚子を結ぶあたり。",
    source: {
      title: "房総半島（コトバンク）",
      url: "https://kotobank.jp/word/%E6%88%BF%E7%B7%8F%E5%8D%8A%E5%B3%B6-132264",
    },
    facts: [
      {
        text: "太平洋側の東岸は岩場の多い外房、浦賀水道側の西岸は入り組んだ内房と呼び分ける。",
        url: "https://kotobank.jp/word/%E6%88%BF%E7%B7%8F%E5%8D%8A%E5%B3%B6-132264",
      },
    ],
  },
  {
    slug: "uchibo",
    name: "内房",
    kind: "coast",
    members: {
      千葉県: ["富津市", "鋸南町", "南房総市", "館山市"],
    },
    range:
      "千葉県の房総半島のうち東京湾・浦賀水道側の海岸。富津市の富津岬から鋸南町・南房総市を通り、館山市の洲崎まで。",
    source: {
      title: "内房（コトバンク：改訂新版 世界大百科事典、ブリタニカ国際大百科事典ほか）",
      url: "https://kotobank.jp/word/%E5%86%85%E6%88%BF-34791",
    },
    facts: [
      {
        text: "岬と入り江が多く、砂浜と岩場が交互に現れる。",
        url: "https://kotobank.jp/word/%E5%86%85%E6%88%BF-34791",
      },
      {
        text: "保田・岩井・富浦・館山には、湾になった砂浜がある。",
        url: "https://kotobank.jp/word/%E5%86%85%E6%88%BF-34791",
      },
    ],
    note: "木更津市や君津市まで内房と呼ぶこともありますが、富津岬より北は「東京湾」のページに入れています。",
  },
  {
    slug: "sotobo",
    name: "外房",
    kind: "coast",
    members: {
      千葉県: ["館山市", "南房総市", "鴨川市", "勝浦市", "御宿町", "いすみ市"],
    },
    range:
      "千葉県の房総半島のうち太平洋側の海岸。館山市の洲崎から南房総市・鴨川市・勝浦市・御宿町を通り、広くはいすみ市の太東崎まで。",
    source: {
      title: "外房（コトバンク：改訂新版 世界大百科事典、日本大百科全書ほか）",
      url: "https://kotobank.jp/word/%E5%A4%96%E6%88%BF",
    },
    facts: [
      {
        text: "波に削られた岩場の海岸が続き、ところどころに砂浜がある。",
        url: "https://kotobank.jp/word/%E5%A4%96%E6%88%BF",
      },
    ],
  },
  {
    slug: "minami-boso",
    name: "南房総",
    kind: "coast",
    members: {
      千葉県: ["鋸南町", "館山市", "南房総市", "鴨川市"],
    },
    range:
      "千葉県の房総半島南端の地域。東京湾側の鋸南町から館山市・南房総市を回り、太平洋側の鴨川市まで（安房地域の3市1町）。",
    source: {
      title: "日本風景街道「南房総・花海街道」（国土交通省 関東地方整備局サイト掲載、南房総・花海街道パートナーシップ）",
      url: "https://www.ktr.mlit.go.jp/ktr_content/content/000716650.pdf",
    },
    facts: [
      {
        text: "南房総市の岩井海岸は、約2kmにわたってゆるく弧を描く海岸になっている。",
        url: "https://www.mboso-etoko.jp/_mgmt/img/2024/03/locamap2019.pdf",
      },
    ],
    note: "内房と外房の南半分にまたがる呼び名です。",
  },
  {
    slug: "kujukuri",
    name: "九十九里",
    kind: "coast",
    members: {
      千葉県: ["旭市", "匝瑳市", "横芝光町", "山武市", "九十九里町", "大網白里市", "白子町", "長生村", "一宮町", "いすみ市"],
    },
    range:
      "千葉県東部の弓形の砂浜。北は旭市飯岡の刑部岬、南はいすみ市岬町の太東崎まで、約60km続く。",
    source: {
      title: "九十九里浜（コトバンク：日本大百科全書、日本歴史地名大系ほか）",
      url: "https://kotobank.jp/word/%E4%B9%9D%E5%8D%81%E4%B9%9D%E9%87%8C%E6%B5%9C",
    },
    facts: [
      {
        text: "海岸のほぼ全体が、ゆるく曲がった砂浜になっている。",
        url: "https://kotobank.jp/word/%E4%B9%9D%E5%8D%81%E4%B9%9D%E9%87%8C%E6%B5%9C",
      },
      {
        text: "中央の片貝付近は砂浜が沖へ広がってきた一方、北の飯岡と南の一宮では波で削られている。",
        url: "https://kotobank.jp/word/%E4%B9%9D%E5%8D%81%E4%B9%9D%E9%87%8C%E6%B5%9C",
      },
    ],
  },
  {
    slug: "tokyo-bay",
    name: "東京湾",
    kind: "coast",
    members: {
      千葉県: ["富津市", "君津市", "木更津市", "袖ケ浦市", "市原市", "千葉市", "習志野市", "船橋市", "市川市", "浦安市"],
      東京都: ["江戸川区", "江東区", "中央区", "港区", "品川区", "大田区"],
      神奈川県: ["川崎市", "横浜市", "横須賀市"],
    },
    range:
      "横須賀市の観音崎と富津市の富津岬を結ぶ線より北の海。広い意味では、三浦市の剱崎と館山市の洲崎を結ぶ線までを含む。",
    source: {
      title: "東京湾（コトバンク：精選版 日本国語大辞典、日本歴史地名大系ほか）",
      url: "https://kotobank.jp/word/%E6%9D%B1%E4%BA%AC%E6%B9%BE",
    },
    facts: [
      {
        text: "埋め立てが進み、水際のおよそ8割が護岸などの人工の海岸になっている。",
        url: "https://kotobank.jp/word/%E6%9D%B1%E4%BA%AC%E6%B9%BE",
      },
      {
        text: "盤洲・富津・三番瀬などには、いまも自然の干潟が残る。",
        url: "https://www.ktr.mlit.go.jp/ktr_content/content/000010108.pdf",
      },
    ],
    note: "このページは観音崎と富津岬より奥の範囲です。湾口側は「三浦半島」「内房」のページにあります。",
  },
  {
    slug: "izu-islands",
    name: "伊豆諸島",
    kind: "coast",
    members: {
      東京都: ["大島町", "利島村", "新島村", "神津島村", "三宅村", "御蔵島村", "八丈町", "青ヶ島村"],
    },
    range:
      "東京の南の海に連なる島々。北の大島から利島・新島・式根島・神津島・三宅島・御蔵島・八丈島を経て、南の青ヶ島まで2町6村。",
    source: {
      title: "第2章 伊豆諸島について（東京都総務局サイト掲載の資料）",
      url: "https://www.soumu.metro.tokyo.lg.jp/documents/d/soumu/02_izusyotonituite",
    },
    facts: [
      {
        text: "どの島も火山でできた島で、平らな土地が少ない。",
        url: "https://www.soumu.metro.tokyo.lg.jp/documents/d/soumu/02_izusyotonituite",
      },
      {
        text: "海岸は波に削られた断崖が多く、入り江は少ない。",
        url: "https://www.soumu.metro.tokyo.lg.jp/documents/d/soumu/02_izusyotonituite",
      },
    ],
  },
  {
    slug: "fuji-goko",
    name: "富士五湖",
    kind: "lake",
    members: {
      山梨県: ["山中湖村", "富士河口湖町", "身延町"],
    },
    range:
      "山梨県側の富士山のふもとにある5つの湖。山中湖（山中湖村）、河口湖・西湖・精進湖（富士河口湖町）、本栖湖（富士河口湖町と身延町）。",
    source: {
      title: "湖（山梨県「水が創りだす美しさ」）",
      url: "https://www.pref.yamanashi.jp/water/megumi/utsukushisa/mizuumi.html",
    },
    facts: [
      {
        text: "最も深いのは本栖湖の121.6m、次が西湖の71.7mで、山中湖・河口湖・精進湖はどれも15m前後と浅い。",
        url: "https://www.env.go.jp/park/fujihakone/guide/files/a_ra_intro_fuji_1102-1103.pdf",
      },
      {
        text: "西湖の南岸には、富士山の噴火で流れてきた溶岩が岸辺まで届いた跡がある。",
        url: "https://www.env.go.jp/park/fujihakone/guide/files/a_ra_intro_fuji_1102-1103.pdf",
      },
    ],
  },
  {
    slug: "sagami-bay",
    name: "湘南・三浦",
    alias: "相模湾",
    kind: "hub",
    children: ["shonan", "miura", "seisho"],
    range:
      "三浦市の城ヶ島と真鶴半島を結ぶ線より北の海が相模湾で、岸は三浦市から葉山・鎌倉・平塚・小田原を通り真鶴町まで。",
    source: {
      title: "相模灘沿岸海岸保全基本計画 改定素案（神奈川県）",
      url: "https://www.pref.kanagawa.jp/documents/127169/kaiganhozenkihonkeikakukaiteisoan.pdf",
    },
    facts: [
      {
        text: "東の三浦半島は岩場と平らな磯、中央の湘南は砂浜、西は砂浜と箱根火山のすその岩場、と海岸の様子が3つに分かれる。",
        url: "https://www.pref.kanagawa.jp/documents/127169/kaiganhozenkihonkeikakukaiteisoan.pdf",
      },
      {
        text: "江の島から真鶴岬までの岸は砂浜が中心で、相模川の河口に干潟がある。",
        url: "https://www.env.go.jp/nature/biodic/kaiyo-hozen/kaiiki/engan/12801.html",
      },
    ],
    note: "三浦半島の東京湾側と湯河原町は、地図の上では相模湾の外ですが、同じ日に回れる範囲なのでここに含めています。",
  },
  {
    slug: "shonan",
    name: "湘南",
    kind: "coast",
    members: {
      神奈川県: ["葉山町", "逗子市", "鎌倉市", "藤沢市", "茅ヶ崎市", "平塚市", "大磯町", "二宮町"],
    },
    range:
      "相模湾の北側に面した海辺で、東の葉山町・逗子市・鎌倉市から藤沢市・茅ヶ崎市・平塚市を通り、西の大磯町・二宮町まで。",
    source: {
      title: "湘南（コトバンク：日本大百科全書、改訂新版 世界大百科事典ほか）",
      url: "https://kotobank.jp/word/%E6%B9%98%E5%8D%97",
    },
    facts: [
      {
        text: "鎌倉・藤沢のあたりは遠浅の砂浜で、平塚から大磯の東側にかけては急に深くなる砂浜になる。",
        url: "https://www.pref.kanagawa.jp/documents/127169/kaiganhozenkihonkeikakukaiteisoan.pdf",
      },
      {
        text: "長者ヶ崎や稲村ヶ崎などの岬には波に削られた崖があり、片瀬から西は砂浜が続く。",
        url: "https://kotobank.jp/word/%E6%B9%98%E5%8D%97",
      },
    ],
    note: "湘南の範囲に決まった線はなく、鎌倉から西だけを指すこともあります。",
  },
  {
    slug: "miura",
    name: "三浦半島",
    kind: "coast",
    members: {
      神奈川県: ["横須賀市", "三浦市", "葉山町", "逗子市", "鎌倉市"],
    },
    range:
      "東京湾と相模湾を分ける半島で、横須賀市・三浦市・逗子市・葉山町に、付け根の鎌倉市を加えた範囲。南の端は城ヶ島と剱崎。",
    source: {
      title: "三浦半島（コトバンク：改訂新版 世界大百科事典、日本大百科全書ほか）",
      url: "https://kotobank.jp/word/%E4%B8%89%E6%B5%A6%E5%8D%8A%E5%B3%B6",
    },
    facts: [
      {
        text: "相模湾側は鎌倉から葉山にかけて砂浜があり、南端の西岸には油壺や小網代のような細長い入り江が並ぶ。",
        url: "https://kotobank.jp/word/%E4%B8%89%E6%B5%A6%E5%8D%8A%E5%B3%B6",
      },
      {
        text: "相模湾側の海岸は平らな磯が多く、小さな川の河口に小さな砂浜が点々とはさまる。",
        url: "https://www.pref.kanagawa.jp/documents/127169/kaiganhozenkihonkeikakukaiteisoan.pdf",
      },
    ],
  },
  {
    slug: "seisho",
    name: "西湘",
    kind: "coast",
    members: {
      神奈川県: ["大磯町", "二宮町", "小田原市", "真鶴町", "湯河原町"],
    },
    range:
      "神奈川県西部の海辺で、東の大磯港から二宮町・小田原市の砂浜を通り、西の真鶴町・湯河原町（静岡県境）まで。",
    source: {
      title: "西湘海岸の保全に関する資料（国土交通省 京浜河川事務所。文書内に題名の記載なし）",
      url: "https://www.ktr.mlit.go.jp/ktr_content/content/000916072.pdf",
    },
    facts: [
      {
        text: "大磯港から酒匂川にかけては、沖に向かって海底が急に落ち込み、谷のような深みが岸の近くまで来ている。",
        url: "https://www.ktr.mlit.go.jp/ktr_content/content/000916072.pdf",
      },
      {
        text: "小田原は東側が急深の砂浜、西側が急深の岩場に分かれる。",
        url: "https://www.pref.kanagawa.jp/documents/127169/kaiganhozenkihonkeikakukaiteisoan.pdf",
      },
    ],
  },
  {
    slug: "izu",
    name: "伊豆半島",
    kind: "hub",
    children: ["higashi-izu", "nishi-izu", "minami-izu"],
    range:
      "静岡県東部で太平洋へ約50km突き出し、東の相模灘と西の駿河湾を分ける半島。付け根は熱海市と函南町のあたり。",
    source: {
      title: "伊豆半島（コトバンク）",
      url: "https://kotobank.jp/word/%E4%BC%8A%E8%B1%86%E5%8D%8A%E5%B3%B6-30833",
    },
    facts: [
      {
        text: "海岸の大部分は岩場の磯で、波に削られた断崖や洞穴と入り江が交互に続く。",
        url: "https://kotobank.jp/word/%E4%BC%8A%E8%B1%86%E5%8D%8A%E5%B3%B6-30833",
      },
    ],
  },
  {
    slug: "higashi-izu",
    name: "東伊豆",
    kind: "coast",
    members: {
      静岡県: ["熱海市", "伊東市", "東伊豆町", "河津町", "下田市"],
    },
    range:
      "伊豆半島の東海岸で、北の神奈川県境から熱海市・伊東市・東伊豆町・河津町を通り、南は下田市の爪木崎あたりまで。",
    source: {
      title: "伊豆半島沿岸海岸保全基本計画（静岡県）",
      url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/078/783/kaiganhozen_izuhanto.pdf",
    },
    facts: [
      {
        text: "伊東市の川奈崎より北は湾になった地形で埋め立てや護岸が多く、南は外海の波を直接受ける崖や岩場が多い。",
        url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/078/783/kaiganhozen_izuhanto.pdf",
      },
      {
        text: "岩場の間に、河津町の今井浜や下田市の白浜のような比較的長い砂浜がある。",
        url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/078/783/kaiganhozen_izuhanto.pdf",
      },
    ],
    note: "町名の「東伊豆町」だけでなく、半島の東海岸全体を指します。",
  },
  {
    slug: "nishi-izu",
    name: "西伊豆",
    kind: "coast",
    members: {
      静岡県: ["沼津市", "伊豆市", "西伊豆町", "松崎町"],
    },
    range:
      "伊豆半島の西海岸で、北は沼津市の大瀬崎から戸田、伊豆市の土肥、西伊豆町を通り、南は松崎町まで。",
    source: {
      title: "伊豆半島沿岸海岸保全基本計画（静岡県）",
      url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/078/783/kaiganhozen_izuhanto.pdf",
    },
    facts: [
      {
        text: "田子から大瀬崎にかけては入り組んだ崖が多く、岸まで下りられる所が限られ、弧を描く小さな砂浜が点在する。",
        url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/078/783/kaiganhozen_izuhanto.pdf",
      },
      {
        text: "西に開けているため冬の強い波を受けやすく、海底も急に深くなる。",
        url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/078/783/kaiganhozen_izuhanto.pdf",
      },
    ],
    note: "町名の「西伊豆町」だけでなく、半島の西海岸全体を指します。沼津市は大瀬崎から南だけを入れています。",
  },
  {
    slug: "minami-izu",
    name: "南伊豆",
    kind: "coast",
    members: {
      静岡県: ["下田市", "南伊豆町"],
    },
    range:
      "伊豆半島の南の端で、東は下田市、中央は石廊崎のある南伊豆町。松崎町まで含めるかは資料によって分かれる。",
    source: {
      title: "「伊豆 歴史散歩」南伊豆・西伊豆編（静岡県立中央図書館 歴史文化情報センター）",
      url: "https://www.tosyokan.pref.shizuoka.jp/assets/izu_rekishi_minami_nishi.pdf",
    },
    facts: [
      {
        text: "下田市から南伊豆町にかけては、入田浜や吉佐美、弓ヶ浜のように岬にはさまれた砂浜が点々とある。",
        url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/078/783/kaiganhozen_izuhanto.pdf",
      },
      {
        text: "石廊崎のまわりは、海底に流れ出た溶岩が固まったごつごつした岩場になっている。",
        url: "https://www.env.go.jp/nature/ecotourism/try-ecotourism/certification/izuhantou/images/document/kousou.pdf",
      },
    ],
    note: "町名の「南伊豆町」だけでなく、半島の南端を指します。",
  },
  {
    slug: "suruga-bay",
    name: "駿河湾",
    kind: "coast",
    members: {
      静岡県: ["沼津市", "富士市", "静岡市", "焼津市", "吉田町", "牧之原市", "御前崎市", "伊豆市", "西伊豆町", "松崎町", "南伊豆町"],
    },
    range:
      "伊豆半島の南端の石廊崎と御前崎を結ぶ線より北の海で、岸は南伊豆町から沼津市・静岡市・焼津市を通り御前崎市まで。",
    source: {
      title: "駿河湾（コトバンク：日本大百科全書、ブリタニカ国際大百科事典ほか）",
      url: "https://kotobank.jp/word/%E9%A7%BF%E6%B2%B3%E6%B9%BE-85262",
    },
    facts: [
      {
        text: "東の伊豆側は入り組んだ岩場、北と西は比較的まっすぐな砂浜が中心になる。",
        url: "https://kotobank.jp/word/%E9%A7%BF%E6%B2%B3%E6%B9%BE-85262",
      },
      {
        text: "湾の中央は水深約1,500mと深く、富士川の沖では深い谷が岸の近くまで迫る一方、相良から御前崎は遠浅の砂浜になる。",
        url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/078/783/kaiganhozen_surugawan.pdf",
      },
    ],
  },
  {
    slug: "enshu-nada",
    name: "遠州灘",
    kind: "coast",
    members: {
      静岡県: ["御前崎市", "掛川市", "袋井市", "磐田市", "浜松市", "湖西市"],
      愛知県: ["豊橋市", "田原市"],
    },
    range:
      "御前崎から伊良湖岬まで約117kmの外海沿いで、静岡県の御前崎市から湖西市までの6市と、愛知県の豊橋市・田原市。",
    source: {
      title: "遠州灘沿岸海岸保全基本計画（愛知県・静岡県）",
      url: "https://www.pref.aichi.jp/uploaded/attachment/593409.pdf",
    },
    facts: [
      {
        text: "天竜川の河口を頂点にゆるい弧を描く長い砂浜が大部分を占め、背後に砂丘が続く。",
        url: "https://www.pref.aichi.jp/uploaded/attachment/593409.pdf",
      },
      {
        text: "愛知県側は豊橋市から田原市にかけて海食崖が続き、伊良湖岬の先端近くは岩場になる。",
        url: "https://www.pref.aichi.jp/uploaded/attachment/593409.pdf",
      },
    ],
    note: "浜名湖の中は「浜名湖」、三河湾側は「三河湾」のページに分けています。",
  },
  {
    slug: "hamanako",
    name: "浜名湖",
    kind: "coast",
    members: {
      静岡県: ["浜松市", "湖西市"],
    },
    range:
      "静岡県西部にある、海水のまじる湖。東と北の岸は浜松市、西の岸は湖西市で、南の端の今切口で遠州灘とつながる。",
    source: {
      title: "浜名湖（コトバンク：日本大百科全書ほか）",
      url: "https://kotobank.jp/word/%E6%B5%9C%E5%90%8D%E6%B9%96",
    },
    facts: [
      {
        text: "北半分は水深6〜12mと深く、南半分は砂がたまった浅瀬が多い。",
        url: "https://kotobank.jp/word/%E6%B5%9C%E5%90%8D%E6%B9%96",
      },
      {
        text: "猪鼻湖、引佐細江、庄内湖、松見ヶ浦など、奥まった入り江がいくつも枝分かれしている。",
        url: "https://kotobank.jp/word/%E6%B5%9C%E5%90%8D%E6%B9%96",
      },
    ],
  },
  {
    slug: "mikawa-bay",
    name: "三河湾",
    kind: "coast",
    members: {
      愛知県: ["碧南市", "高浜市", "西尾市", "蒲郡市", "豊川市", "豊橋市", "田原市"],
    },
    range:
      "知多半島と渥美半島に囲まれた内湾で、西の知多湾と東の渥美湾に分かれる。岸は南知多町から西尾市・豊橋市を回り田原市まで。",
    source: {
      title: "三河湾（コトバンク：日本大百科全書、改訂新版 世界大百科事典ほか）",
      url: "https://kotobank.jp/word/%E4%B8%89%E6%B2%B3%E6%B9%BE",
    },
    facts: [
      {
        text: "湾の大部分は水深20mより浅く、岸の近くは5mより浅い遠浅になっている。",
        url: "https://kotobank.jp/word/%E4%B8%89%E6%B2%B3%E6%B9%BE",
      },
      {
        text: "岸の約8割は護岸などの人工の海岸で、渥美半島の先端のほうには砂浜が長く続く。",
        url: "https://www.pref.aichi.jp/uploaded/life/596433_2741635_misc.pdf",
      },
    ],
    note: "知多半島の東岸も三河湾に面しますが、「知多半島」のページに分けています。",
  },
  {
    slug: "chita",
    name: "知多半島",
    kind: "coast",
    members: {
      愛知県: ["東海市", "大府市", "知多市", "東浦町", "阿久比町", "常滑市", "半田市", "武豊町", "美浜町", "南知多町"],
    },
    range:
      "名古屋市の南に突き出た半島で、付け根の東海市・大府市・東浦町から先端の南知多町まで5市5町。日間賀島と篠島も含む。",
    source: {
      title: "あいちビジョン2030 関連資料 知多地区（愛知県）",
      url: "https://www.pref.aichi.jp/kikaku/aichivision2030report2022/2-2_chita.pdf",
    },
    facts: [
      {
        text: "西は伊勢湾、東は知多湾と衣浦湾に面し、1つの半島で2つの内湾に出られる。",
        url: "https://kotobank.jp/word/%E7%9F%A5%E5%A4%9A%E5%8D%8A%E5%B3%B6",
      },
      {
        text: "中部から北の岸は遠浅の海を埋め立てた工業地帯が多く、先端部には波が削った崖がある。",
        url: "https://kotobank.jp/word/%E7%9F%A5%E5%A4%9A%E5%8D%8A%E5%B3%B6",
      },
    ],
  },
  {
    slug: "ise-bay",
    name: "伊勢湾",
    kind: "coast",
    members: {
      愛知県: ["南知多町", "美浜町", "常滑市", "知多市", "東海市", "名古屋市", "飛島村", "弥富市"],
      三重県: ["木曽岬町", "桑名市", "川越町", "四日市市", "鈴鹿市", "津市", "松阪市", "明和町", "伊勢市", "鳥羽市"],
    },
    range:
      "伊良湖岬と鳥羽沖の答志島の間を湾口とする内湾で、岸は知多半島の西側から名古屋市・四日市市・津市を回り伊勢市・鳥羽市まで。",
    source: {
      title: "伊勢湾（コトバンク：精選版 日本国語大辞典、日本歴史地名大系、日本大百科全書ほか）",
      url: "https://kotobank.jp/word/%E4%BC%8A%E5%8B%A2%E6%B9%BE",
    },
    facts: [
      {
        text: "三重県側は鈴鹿市から明和町にかけて砂浜が長く続き、雲出川・櫛田川・宮川などの河口に干潟が残る。",
        url: "https://www.pref.mie.lg.jp/common/content/001213915.pdf",
      },
      {
        text: "知多半島側は岩場の岬にはさまれた小さな砂浜が点在し、名古屋市から弥富市は埋め立てや干拓の人工の岸が中心。",
        url: "https://www.pref.aichi.jp/uploaded/life/596433_2741635_misc.pdf",
      },
    ],
  },
  {
    slug: "kii-peninsula",
    name: "紀伊半島",
    kind: "hub",
    children: ["kii-channel", "kichu", "nanki", "higashi-kishu", "ise-shima"],
    range:
      "紀ノ川と櫛田川を結ぶ線より南の、和歌山・奈良・三重の3県にまたがる半島で、紀伊水道・熊野灘・伊勢湾に囲まれる。",
    source: {
      title: "紀伊半島（コトバンク）",
      url: "https://kotobank.jp/word/%E7%B4%80%E4%BC%8A%E5%8D%8A%E5%B3%B6-49859",
    },
    facts: [
      {
        text: "海岸は入り江や曲がりが多く良港に恵まれ、熊野灘側などでは段丘が崖になって海に落ち込む。",
        url: "https://kotobank.jp/word/%E7%B4%80%E4%BC%8A%E5%8D%8A%E5%B3%B6-49859",
      },
    ],
  },
  {
    slug: "ise-shima",
    name: "伊勢志摩",
    kind: "coast",
    members: {
      三重県: ["伊勢市", "鳥羽市", "志摩市", "南伊勢町"],
    },
    range:
      "三重県の志摩半島とそのまわりで、北の伊勢市から鳥羽市・志摩市を通り、南西の南伊勢町まで。伊勢志摩国立公園の3市1町と同じ。",
    source: {
      title: "伊勢志摩国立公園（環境省）",
      url: "https://www.env.go.jp/nature/nationalparks/list/ise-shima/index.html",
    },
    facts: [
      {
        text: "小さな入り江と岬が数多く並ぶ、入り組んだリアス海岸が広がる。",
        url: "https://www.env.go.jp/nature/nationalparks/list/ise-shima/index.html",
      },
    ],
  },
  {
    slug: "higashi-kishu",
    name: "東紀州",
    kind: "coast",
    members: {
      三重県: ["紀北町", "尾鷲市", "熊野市", "御浜町", "紀宝町"],
    },
    range:
      "三重県の南部で、北の紀北町から尾鷲市・熊野市・御浜町を通り、和歌山県境の紀宝町まで。熊野灘に面する2市3町。",
    source: {
      title: "観光地域づくり法人形成・確立計画（東紀州地域振興公社、観光庁サイト掲載）",
      url: "https://www.mlit.go.jp/kankocho/content/001760769.pdf",
    },
    facts: [
      {
        text: "尾鷲市の港はリアス海岸の入り江の奥にあり、南の御浜町には七里御浜の長い砂利浜が続く。",
        url: "https://www.kankomie.or.jp/special/pokemon/area/higashikishu/index.html",
      },
      {
        text: "熊野市には、熊野灘の波が岩を削ってできた鬼ヶ城がある。",
        url: "https://www.kankomie.or.jp/special/pokemon/area/higashikishu/index.html",
      },
    ],
  },
  {
    slug: "nanki",
    name: "南紀",
    kind: "coast",
    members: {
      和歌山県: ["みなべ町", "田辺市", "白浜町", "すさみ町", "串本町", "那智勝浦町", "太地町", "新宮市"],
    },
    range:
      "和歌山県南部の海辺で、北のみなべ町から田辺市・白浜町・串本町を通り、三重県境の新宮市まで。広い意味では三重県南部も含む。",
    source: {
      title: "吉野熊野国立公園（和歌山県海岸地域）公園区域及び公園計画変更書 原案（環境省）",
      url: "https://www.env.go.jp/content/900523275.pdf",
    },
    facts: [
      {
        text: "白浜町からすさみ町にかけては波が削った平らな岩棚や高い崖が多く、合間に砂浜や砂利浜がある。",
        url: "https://www.env.go.jp/content/900523275.pdf",
      },
      {
        text: "太地町から那智勝浦町は入り江が多く、新宮市の王子ヶ浜は約3kmの砂利浜になる。",
        url: "https://www.env.go.jp/content/900523275.pdf",
      },
    ],
  },
  {
    slug: "kichu",
    name: "紀中",
    kind: "coast",
    members: {
      和歌山県: ["有田市", "湯浅町", "広川町", "由良町", "日高町", "美浜町", "御坊市", "印南町"],
    },
    range:
      "和歌山県の中ほどの海辺で、北の有田市から湯浅町・由良町・御坊市を通り、南は印南町・みなべ町あたりまで。",
    source: {
      title: "紀中地域森林計画書（和歌山県）",
      url: "https://www.pref.wakayama.lg.jp/prefg/070600/shinrinkeikakuseido/shinrinkeikaku_d/fil/R7kichu_sakutei.pdf",
    },
    facts: [
      {
        text: "湯浅湾や由良湾のような入り組んだ湾があり、出入りの多い海岸になっている。",
        url: "https://kotobank.jp/word/%E7%B4%80%E4%BC%8A%E6%B0%B4%E9%81%93",
      },
      {
        text: "有田川と日高川の下流に平野が開け、御坊市のまわりの海沿いは低い丘が続く。",
        url: "https://www.pref.wakayama.lg.jp/prefg/070600/shinrinkeikakuseido/shinrinkeikaku_d/fil/R7kichu_sakutei.pdf",
      },
    ],
    note: "みなべ町は「南紀」のページに入れています。",
  },
  {
    slug: "kii-channel",
    name: "紀伊水道",
    kind: "coast",
    members: {
      和歌山県: ["和歌山市", "海南市", "有田市", "湯浅町", "広川町", "由良町", "日高町", "美浜町"],
      徳島県: ["鳴門市", "松茂町", "徳島市", "小松島市", "阿南市"],
    },
    range:
      "和歌山県と徳島県の間の海で、北は紀淡海峡と鳴門海峡、南は美浜町の日ノ御埼と阿南市の蒲生田岬を結ぶ線まで。",
    source: {
      title: "紀伊水道（コトバンク：改訂新版 世界大百科事典、日本歴史地名大系ほか）",
      url: "https://kotobank.jp/word/%E7%B4%80%E4%BC%8A%E6%B0%B4%E9%81%93",
    },
    facts: [
      {
        text: "湯浅湾・由良湾や徳島側の橘湾は入り組んだ海岸で、紀の川・吉野川・那賀川の河口はなだらかな砂浜になる。",
        url: "https://kotobank.jp/word/%E7%B4%80%E4%BC%8A%E6%B0%B4%E9%81%93",
      },
      {
        text: "水深はおおむね20〜100mで、海底は平らかゆるい傾斜のところが多い。",
        url: "https://kotobank.jp/word/%E7%B4%80%E4%BC%8A%E6%B0%B4%E9%81%93",
      },
    ],
  },
  {
    slug: "noto",
    name: "能登半島",
    kind: "coast",
    members: {
      石川県: ["かほく市", "宝達志水町", "羽咋市", "志賀町", "輪島市", "珠洲市", "能登町", "穴水町", "七尾市", "中能登町"],
    },
    range:
      "石川県北部から日本海に突き出た半島で、付け根はかほく市・宝達志水町・羽咋市と七尾市、先端は珠洲市。東の付け根は富山県氷見市にかかる。",
    source: {
      title: "能登地域半島振興計画（石川県・富山県）",
      url: "https://www.pref.ishikawa.lg.jp/shinkou/hantou/documents/keikaku2015.pdf",
    },
    facts: [
      {
        text: "日本海側の外浦は崖や岩場が多くて冬の波を強く受け、富山湾側の内浦と七尾湾は入り江が多く波が穏やか。",
        url: "https://www.pref.ishikawa.lg.jp/kasen/kaetu/documents/n_all.pdf",
      },
      {
        text: "付け根に近い西側の海岸は長い砂浜が続き、砂が締まっていて車で走れる区間もある。",
        url: "https://www.pref.ishikawa.lg.jp/shinkou/hantou/documents/keikaku2015.pdf",
      },
    ],
    note: "氷見市は富山県のページにあります。",
  },
  {
    slug: "echizen-coast",
    name: "越前海岸",
    kind: "coast",
    members: {
      福井県: ["坂井市", "福井市", "越前町", "南越前町"],
    },
    range:
      "福井県の北側の海岸で、坂井市の東尋坊から福井市・越前町・南越前町を通り、敦賀市北部の杉津まで。",
    source: {
      title: "越前海岸（コトバンク：デジタル大辞泉、改訂新版 世界大百科事典ほか）",
      url: "https://kotobank.jp/word/%E8%B6%8A%E5%89%8D%E6%B5%B7%E5%B2%B8",
    },
    facts: [
      {
        text: "山がそのまま海に迫る岩場と崖の海岸で、越前岬のあたりでは崖の高さが100m前後になる。",
        url: "https://kotobank.jp/word/%E8%B6%8A%E5%89%8D%E6%B5%B7%E5%B2%B8",
      },
      {
        text: "九頭竜川の河口から福井市の浜住までは砂浜で、その南の鷹巣港から越前岬までは岩場が続く。",
        url: "https://www.pref.fukui.lg.jp/doc/sabo/hozenkeikaku_d/fil/003.pdf",
      },
    ],
    note: "敦賀市の北部は「若狭」のページに入れています。",
  },
  {
    slug: "wakasa-bay",
    name: "若狭湾",
    kind: "hub",
    children: ["wakasa", "tango"],
    range:
      "福井県の越前岬と京都府の経ヶ岬を結ぶ線より南の海で、岸は越前町から敦賀市・小浜市・舞鶴市・宮津市を回り、伊根町の先の経ヶ岬まで。",
    source: {
      title: "若狭湾（コトバンク：日本大百科全書、改訂新版 世界大百科事典ほか）",
      url: "https://kotobank.jp/word/%E8%8B%A5%E7%8B%AD%E6%B9%BE",
    },
    facts: [
      {
        text: "湾の中に半島がいくつも突き出し、その間に小さな湾が並ぶ、出入りの多いリアス海岸になっている。",
        url: "https://kotobank.jp/word/%E8%8B%A5%E7%8B%AD%E6%B9%BE",
      },
    ],
  },
  {
    slug: "wakasa",
    name: "若狭",
    alias: "嶺南",
    kind: "coast",
    members: {
      福井県: ["敦賀市", "美浜町", "若狭町", "小浜市", "おおい町", "高浜町"],
    },
    range:
      "福井県の南西部で若狭湾に面する地域。東の敦賀市から美浜町・若狭町・小浜市・おおい町を通り、京都府境の高浜町まで。",
    source: {
      title: "福井県嶺南地域の概要資料（福井県。文書内に題名の記載なし）",
      url: "https://www.pref.fukui.lg.jp/doc/sokou/reinan/keikaku_d/fil/4.pdf",
    },
    facts: [
      {
        text: "半島と小さな湾が交互に並び、崖や岩場が多い。敦賀湾の奥や、高浜町の和田港から西の約6kmには砂浜がある。",
        url: "https://www.pref.fukui.lg.jp/doc/sabo/kaigankeikakuhenkou_d/fil/wakasawanengan_keikaku.pdf",
      },
      {
        text: "小浜湾は湾の中の波が穏やかで、岸は岩場と人工の岸が多い。",
        url: "https://www.pref.fukui.lg.jp/doc/sabo/kaigankeikakuhenkou_d/fil/wakasawanengan_keikaku.pdf",
      },
    ],
  },
  {
    slug: "tango",
    name: "丹後",
    alias: "丹後半島・舞鶴",
    kind: "coast",
    members: {
      京都府: ["舞鶴市", "宮津市", "与謝野町", "伊根町", "京丹後市"],
    },
    range:
      "京都府の日本海側で、東の舞鶴市（福井県境）から宮津市・与謝野町・伊根町を通り、西の京丹後市（兵庫県境）まで。",
    source: {
      title: "丹後沿岸海岸保全基本計画 変更案（京都府）",
      url: "https://www.pref.kyoto.jp/shingikai/kaigan-01/documents/henkouan1.pdf",
    },
    facts: [
      {
        text: "経ヶ岬より東は舞鶴湾や宮津湾など入り組んだ湾が多く、西は出入りが少なく崖と小さな砂浜が交互に続く。",
        url: "https://www.pref.kyoto.jp/shingikai/kaigan-01/documents/henkouan1.pdf",
      },
      {
        text: "京丹後市の浜詰から久美浜にかけては約7kmの広い砂浜が続く。",
        url: "https://www.pref.kyoto.jp/shingikai/kaigan-01/documents/henkouan1.pdf",
      },
    ],
  },
  {
    slug: "biwako",
    name: "琵琶湖",
    kind: "lake",
    members: {
      滋賀県: ["大津市", "草津市", "守山市", "野洲市", "近江八幡市", "東近江市", "彦根市", "米原市", "長浜市", "高島市"],
    },
    range:
      "滋賀県の中央にある日本一大きな淡水湖の全周。琵琶湖の南の端は大津市、北の端は長浜市で、広く深い北湖と狭く浅い南湖に分かれる。",
    source: {
      title: "琵琶湖（コトバンク：日本大百科全書、改訂新版 世界大百科事典ほか）",
      url: "https://kotobank.jp/word/%E7%90%B5%E7%90%B6%E6%B9%96",
    },
    facts: [
      {
        text: "平均の深さは北湖が約43m、南湖が約4mと大きく違う。",
        url: "https://www.pref.shiga.lg.jp/ippan/kankyoshizen/biwako/gaiyou.html",
      },
      {
        text: "西岸は比良山地が迫って平地が少なく、東岸は川が運んだ土砂でできた広い平野に面する。",
        url: "https://kotobank.jp/word/%E7%90%B5%E7%90%B6%E6%B9%96",
      },
    ],
  },
  {
    slug: "seto-inland",
    name: "瀬戸内海",
    kind: "hub",
    children: ["osaka-bay", "awaji", "akashi", "shodoshima", "bisan-seto", "shimanami", "hiroshima-bay", "kanmon", "kunisaki", "beppu-bay"],
    range:
      "本州・四国・九州に囲まれた東西約440kmの内海で、紀淡・鳴門・豊予・関門の4つの海峡で外の海とつながる。",
    source: {
      title: "瀬戸内海（コトバンク）",
      url: "https://kotobank.jp/word/%E7%80%AC%E6%88%B8%E5%86%85%E6%B5%B7-87477",
    },
    facts: [
      {
        text: "広い「灘」は水深20〜40mほどで流れがゆるく、鳴門や来島などの海峡は潮がとても速い。",
        url: "https://kotobank.jp/word/%E7%80%AC%E6%88%B8%E5%86%85%E6%B5%B7-87477",
      },
      {
        text: "東西の潮が出合う塩飽諸島の付近では、潮の差が最大4mになる。",
        url: "https://kotobank.jp/word/%E7%80%AC%E6%88%B8%E5%86%85%E6%B5%B7-87477",
      },
    ],
    note: "松山市や山口県の周防灘側など、ここに挙げた地域に入らない海岸は県のページにあります。",
  },
  {
    slug: "osaka-bay",
    name: "大阪湾",
    kind: "coast",
    members: {
      兵庫県: ["神戸市", "芦屋市", "西宮市", "尼崎市"],
      大阪府: ["大阪市", "堺市", "高石市", "泉大津市", "忠岡町", "岸和田市", "貝塚市", "泉佐野市", "田尻町", "泉南市", "阪南市", "岬町"],
    },
    range:
      "明石海峡と紀淡海峡にはさまれた内湾で、岸は神戸市（明石市境）から大阪市・堺市・岸和田市を回り、和歌山県境の岬町まで。",
    source: {
      title: "大阪湾沿岸海岸保全基本計画（大阪府・兵庫県）",
      url: "https://www.pref.osaka.lg.jp/documents/22589/kaiganhozenkeikaku.pdf",
    },
    facts: [
      {
        text: "岸の大半は埋め立てや護岸で、自然の海岸がまとまって残るのは南の端の岬町。",
        url: "https://www.pref.osaka.lg.jp/documents/22589/kaiganhozenkeikaku.pdf",
      },
      {
        text: "東の大阪側は水深20mより浅く、西の淡路島側へ行くほど深くなる。",
        url: "https://kotobank.jp/word/%E5%A4%A7%E9%98%AA%E6%B9%BE",
      },
    ],
    note: "淡路島の東岸も大阪湾に面しますが、「淡路島」のページに分けています。",
  },
  {
    slug: "sennan",
    name: "泉南",
    kind: "coast",
    members: {
      大阪府: ["岸和田市", "貝塚市", "泉佐野市", "田尻町", "泉南市", "阪南市", "岬町"],
    },
    range:
      "大阪府の南西の端で、海沿いは北の岸和田市から貝塚市・泉佐野市・田尻町・泉南市・阪南市を通り、和歌山県境の岬町まで。",
    source: {
      title: "自主防災組織リーダー育成研修「泉南地域の災害リスク」（大阪府、令和4年度）",
      url: "https://www.pref.osaka.lg.jp/documents/48/text5.pdf",
    },
    facts: [
      {
        text: "貝塚市には人工の砂浜の二色の浜があり、泉南市と阪南市の境の男里川の河口には干潟が残る。",
        url: "https://www.pref.osaka.lg.jp/documents/22589/kaiganhozenkeikaku.pdf",
      },
      {
        text: "岬町には自然の岩場や浜が残り、長松と小島は保全地区になっている。",
        url: "https://www.pref.osaka.lg.jp/documents/22589/kaiganhozenkeikaku.pdf",
      },
    ],
    note: "市の名前の「泉南市」だけでなく、大阪府の南部を指します。",
  },
  {
    slug: "awaji",
    name: "淡路島",
    kind: "coast",
    members: {
      兵庫県: ["淡路市", "洲本市", "南あわじ市"],
    },
    range:
      "兵庫県の島の全周で、淡路市・洲本市・南あわじ市の3市。北は明石海峡、南東は紀淡海峡、南西は鳴門海峡に面する。",
    source: {
      title: "淡路沿岸海岸保全基本計画 変更案（兵庫県）",
      url: "https://web.pref.hyogo.lg.jp/ks17/publiccomment/documents/awajienngannhonpenn.pdf",
    },
    facts: [
      {
        text: "西の播磨灘側は慶野松原や五色浜などの砂浜が多く、冬は季節風の波を受けやすい。",
        url: "https://web.pref.hyogo.lg.jp/ks17/publiccomment/documents/awajienngannhonpenn.pdf",
      },
      {
        text: "南の紀伊水道側は山が海に迫り、太平洋からのうねりの影響を強く受ける。",
        url: "https://web.pref.hyogo.lg.jp/ks17/publiccomment/documents/awajienngannhonpenn.pdf",
      },
    ],
  },
  {
    slug: "akashi",
    name: "明石・播磨",
    alias: "播磨灘",
    kind: "coast",
    members: {
      兵庫県: ["明石市", "播磨町", "加古川市", "高砂市", "姫路市", "たつの市", "相生市", "赤穂市"],
    },
    range:
      "兵庫県南西部の瀬戸内海側で、東の明石市（神戸市境）から加古川市・姫路市を通り、西の赤穂市（岡山県境）まで。家島諸島も含む。",
    source: {
      title: "播磨沿岸海岸保全基本計画 変更案（兵庫県）",
      url: "https://web.pref.hyogo.lg.jp/ks17/publiccomment/documents/harimaenngannhonpenn.pdf",
    },
    facts: [
      {
        text: "明石市の林崎から加古川市の別府にかけては海沿いに段丘の崖が続き、たつの市の新舞子は沖へ数百mの遠浅の干潟になる。",
        url: "https://web.pref.hyogo.lg.jp/ks17/publiccomment/documents/harimaenngannhonpenn.pdf",
      },
      {
        text: "播磨灘は水深がおおむね40mより浅く、明石市の沖には最も浅い所で約2mの鹿ノ瀬という浅瀬がある。",
        url: "https://kotobank.jp/word/%E6%92%AD%E7%A3%A8%E7%81%98",
      },
    ],
  },
  {
    slug: "tajima",
    name: "但馬",
    alias: "兵庫県の日本海側",
    kind: "coast",
    members: {
      兵庫県: ["豊岡市", "香美町", "新温泉町"],
    },
    range:
      "兵庫県の北部で、海沿いは東の豊岡市（京都府境）から香美町を通り、西の新温泉町（鳥取県境）まで。",
    source: {
      title: "但馬地域の紹介ページ（兵庫県）",
      url: "https://web.pref.hyogo.lg.jp/ks20/150/tajima.html",
    },
    facts: [
      {
        text: "岬と入り江が続く海岸で、波が削った崖や洞門が多い。",
        url: "https://web.pref.hyogo.lg.jp/ks20/150/tajima.html",
      },
    ],
  },
  {
    slug: "oki",
    name: "隠岐",
    kind: "coast",
    members: {
      島根県: ["隠岐の島町", "西ノ島町", "海士町", "知夫村"],
    },
    range:
      "島根半島の北およそ50〜70kmに浮かぶ諸島で、島前の西ノ島町・海士町・知夫村と、島後の隠岐の島町からなる。",
    source: {
      title: "隠岐諸島 エリア 島根県（内閣府）",
      url: "https://www8.cao.go.jp/ocean/kokkyouritou/ritou_kankou/area/area_6.html",
    },
    facts: [
      {
        text: "島前の西側の海岸は、国賀の摩天崖や知夫の赤壁のような高い断崖が続き、海食洞や岩のアーチも多い。",
        url: "https://www.pref.shimane.lg.jp/infra/nature/shizen/shimane/shimane_kouen/kokuritu_kokutei/daisen-oki/oki-dozen/",
      },
    ],
  },
  {
    slug: "shimane-peninsula",
    name: "島根半島",
    kind: "coast",
    members: {
      島根県: ["松江市", "出雲市"],
    },
    range:
      "東端の地蔵崎（松江市美保関）から西端の日御碕（出雲市大社）まで、東西およそ65kmの細長い半島で、松江市と出雲市にまたがる。",
    source: {
      title: "島根半島（コトバンク）",
      url: "https://kotobank.jp/word/%E5%B3%B6%E6%A0%B9%E5%8D%8A%E5%B3%B6-75158",
    },
    facts: [
      {
        text: "日本海に面した北側は入り組んだリアス海岸で、七類・片江・恵曇など湾の奥に港が並ぶ。",
        url: "https://kotobank.jp/word/%E5%B3%B6%E6%A0%B9%E5%8D%8A%E5%B3%B6-75158",
      },
      {
        text: "北側は山がそのまま海に落ち込んで平地が少なく、沖の海底は起伏に富み天然の岩礁が点在する。",
        url: "https://www.mlit.go.jp/kokudoseisaku/chisei/kokudoseisaku_chisei_tk_000122.html",
      },
    ],
    note: "宍道湖と、出雲市の西の海岸（多伎など）は入れていません。",
  },
  {
    slug: "iwami",
    name: "石見",
    kind: "coast",
    members: {
      島根県: ["大田市", "江津市", "浜田市", "益田市"],
    },
    range:
      "島根県の西部にあたり、海沿いは大田市・江津市・浜田市・益田市の4市で、内陸の邑智郡と鹿足郡の5町も含む。",
    source: {
      title: "地理（島根県 西部農林水産振興センター）",
      url: "https://www.pref.shimane.lg.jp/industry/suisan/chiho_kikan/hamada_suisan/fish/nature.html",
    },
    facts: [
      {
        text: "石見の海岸線はおよそ150kmあり、出入りが比較的少ない遠浅の地形で、砂浜と岩場の両方がある。",
        url: "https://www.pref.shimane.lg.jp/industry/suisan/chiho_kikan/hamada_suisan/fish/nature.html",
      },
    ],
  },
  {
    slug: "kitanagato",
    name: "北長門",
    alias: "長門・萩",
    kind: "coast",
    members: {
      山口県: ["長門市", "萩市", "阿武町"],
    },
    range:
      "山口県の日本海側で、東の須佐湾（萩市）から青海島を経て西の油谷（長門市）まで、およそ90km続く海岸線を指す。",
    source: {
      title: "北長門海岸国定公園（コトバンク）",
      url: "https://kotobank.jp/word/%E5%8C%97%E9%95%B7%E9%96%80%E6%B5%B7%E5%B2%B8%E5%9B%BD%E5%AE%9A%E5%85%AC%E5%9C%92-50921",
    },
    facts: [
      {
        text: "外海に面した海岸や島には高さ10〜20mの断崖や石門が多い一方、須佐湾は谷が沈んでできた入り江で、中に島が点在する。",
        url: "https://kotobank.jp/word/%E5%8C%97%E9%95%B7%E9%96%80%E6%B5%B7%E5%B2%B8%E5%9B%BD%E5%AE%9A%E5%85%AC%E5%9C%92-50921",
      },
    ],
  },
  {
    slug: "kanmon",
    name: "関門海峡",
    kind: "coast",
    members: {
      山口県: ["下関市"],
      福岡県: ["北九州市"],
    },
    range:
      "本州と九州の間で周防灘と響灘を結ぶ海峡で、東は門司区の部崎付近から、西は下関市の六連島付近までの約25kmを指す。",
    source: {
      title: "関門海峡（コトバンク）",
      url: "https://kotobank.jp/word/%E9%96%A2%E9%96%80%E6%B5%B7%E5%B3%A1-49703",
    },
    facts: [
      {
        text: "最も狭い早鞆ノ瀬戸は下関市壇之浦と門司の和布刈の間にあり、潮流は最高8ノットに達する。",
        url: "https://kotobank.jp/word/%E9%96%A2%E9%96%80%E6%B5%B7%E5%B3%A1-49703",
      },
      {
        text: "航路の外側では、本流と逆向きの流れ（反流）が出る場所がある。",
        url: "https://www6.kaiho.mlit.go.jp/kanmon/info/tab/marine_guide_2026.pdf",
      },
    ],
    note: "下関市と北九州市のうち、海峡に近い場所だけを入れています。",
  },
  {
    slug: "hiroshima-bay",
    name: "広島湾",
    kind: "coast",
    members: {
      広島県: ["呉市", "坂町", "海田町", "広島市", "廿日市市", "大竹市", "江田島市"],
      山口県: ["和木町", "岩国市", "周防大島町"],
    },
    range:
      "屋代島（周防大島）・柱島・倉橋島などで南の伊予灘や東の安芸灘と区切られた湾で、岸には広島市・呉市・大竹市・岩国市がある。",
    source: {
      title: "広島湾（コトバンク）",
      url: "https://kotobank.jp/word/%E5%BA%83%E5%B3%B6%E6%B9%BE-121957",
    },
    facts: [
      {
        text: "水深は湾の奥で20m未満、それより南で30m前後。湾口の狭い水道や音戸瀬戸・早瀬瀬戸などは潮が速い。",
        url: "https://www.cgr.mlit.go.jp/chiki/hiroshimawan/public/pdf/hiroshimawan2nd_honbun.pdf",
      },
      {
        text: "沿岸は入り組んだ海岸で平地が少なく、大きな平地は湾奥の太田川の三角州や西岸の河口に限られる。",
        url: "https://kotobank.jp/word/%E5%BA%83%E5%B3%B6%E6%B9%BE-121957",
      },
    ],
  },
  {
    slug: "shimanami",
    name: "しまなみ海道",
    kind: "coast",
    members: {
      広島県: ["尾道市"],
      愛媛県: ["今治市"],
    },
    range:
      "広島県尾道市と愛媛県今治市を橋で結ぶ道で、尾道側から向島・因島・生口島・大三島・伯方島・大島の6つの島を通る。",
    source: {
      title: "瀬戸内しまなみ海道｜広島サイクリング情報（広島の観光公式サイト Dive! Hiroshima）",
      url: "https://dive-hiroshima.com/feature/cycling-shimanami/",
    },
    facts: [
      {
        text: "今治側の来島海峡は、潮の流れが最大10ノットにもなる日本有数の急流である。",
        url: "https://www.city.imabari.ehime.jp/kanko/pamphlet/imabari/imabari_jp.pdf?1",
      },
    ],
    note: "橋でつながる6つの島だけを入れ、本土側の尾道市街と今治市街は入れていません。",
  },
  {
    slug: "bisan-seto",
    name: "備讃瀬戸",
    kind: "coast",
    members: {
      岡山県: ["岡山市", "玉野市", "倉敷市", "浅口市", "笠岡市"],
      香川県: ["高松市", "直島町", "坂出市", "宇多津町", "丸亀市", "多度津町"],
    },
    range:
      "岡山県と香川県の間の海域で、東は播磨灘、西は燧灘に続く。東から小豆島・直島諸島・塩飽諸島・笠岡諸島が並ぶ。",
    source: {
      title: "備讃瀬戸（コトバンク）",
      url: "https://kotobank.jp/word/%E5%82%99%E8%AE%83%E7%80%AC%E6%88%B8-1198368",
    },
    facts: [
      {
        text: "東西から来る潮が出合う場所で潮流が速く、水深は10〜30mの所が多い。",
        url: "https://kotobank.jp/word/%E5%82%99%E8%AE%83%E7%80%AC%E6%88%B8-1198368",
      },
      {
        text: "直島諸島の周りは、砂浜と岩場が交互に現れる。",
        url: "https://www.env.go.jp/nature/biodic/kaiyo-hozen/kaiiki/engan/13504.html",
      },
    ],
    note: "小豆島は「小豆島」のページに分けています。",
  },
  {
    slug: "shodoshima",
    name: "小豆島",
    kind: "coast",
    members: {
      香川県: ["土庄町", "小豆島町"],
    },
    range:
      "瀬戸内海で淡路島に次いで大きい島で、面積は約153平方km。香川県の土庄町と小豆島町の2町に分かれる。",
    source: {
      title: "小豆島（コトバンク）",
      url: "https://kotobank.jp/word/%E5%B0%8F%E8%B1%86%E5%B3%B6-79625",
    },
    facts: [
      {
        text: "海岸線は約126kmあり、南岸は半島と湾が入り組んでいる。",
        url: "https://kotobank.jp/word/%E5%B0%8F%E8%B1%86%E5%B3%B6-79625",
      },
      {
        text: "山が海岸まで迫る島で、平地は南西の池田湾や南東の内海湾の岸などに限られる。",
        url: "https://kotobank.jp/word/%E5%B0%8F%E8%B1%86%E5%B3%B6-79625",
      },
    ],
  },
  {
    slug: "minami-awa",
    name: "南阿波",
    alias: "徳島県南部",
    kind: "coast",
    members: {
      徳島県: ["阿南市", "美波町", "牟岐町", "海陽町"],
    },
    range:
      "徳島県の南部を指し、海沿いは阿南市・美波町・牟岐町・海陽町で、内陸の那賀町を加えた1市4町でまとまる地域。",
    source: {
      title: "観光地域づくり法人形成・確立計画（観光庁）",
      url: "https://www.mlit.go.jp/kankocho/content/002000906.pdf",
    },
    facts: [
      {
        text: "徳島県側の海岸は入り組んだリアス海岸で、八坂八浜や千羽海崖などの岩場の景勝地が多い。",
        url: "https://kotobank.jp/word/%E5%AE%A4%E6%88%B8%E9%98%BF%E5%8D%97%E6%B5%B7%E5%B2%B8%E5%9B%BD%E5%AE%9A%E5%85%AC%E5%9C%92-140978",
      },
      {
        text: "海岸の大部分が太平洋に面し、台風のときは高潮や高波の影響を受けやすい。",
        url: "https://www.pref.tokushima.lg.jp/file/attachment/496761.pdf",
      },
    ],
  },
  {
    slug: "uwakai",
    name: "宇和海",
    kind: "coast",
    members: {
      愛媛県: ["伊方町", "八幡浜市", "西予市", "宇和島市", "愛南町"],
    },
    range:
      "愛媛県の西部、佐田岬半島の南側で豊後水道に面した海域で、北の八幡浜から中央の宇和島、南の愛南町まで続く。",
    source: {
      title: "宇和海（コトバンク）",
      url: "https://kotobank.jp/word/%E5%AE%87%E5%92%8C%E6%B5%B7-35597",
    },
    facts: [
      {
        text: "典型的なリアス海岸で、湾の奥に八幡浜や宇和島などの天然の良港がある。",
        url: "https://kotobank.jp/word/%E5%AE%87%E5%92%8C%E6%B5%B7-35597",
      },
      {
        text: "水深100mより浅い所に「碆（はえ）」と呼ばれる暗礁が多い。",
        url: "https://kotobank.jp/word/%E5%AE%87%E5%92%8C%E6%B5%B7-35597",
      },
    ],
    note: "伊方町は佐田岬半島の両側を入れています。",
  },
  {
    slug: "hata",
    name: "幡多",
    alias: "足摺・宿毛",
    kind: "coast",
    members: {
      高知県: ["黒潮町", "四万十市", "土佐清水市", "大月町", "宿毛市"],
    },
    range:
      "高知県の西南端で、東は土佐湾、西は豊後水道に面し、宿毛市・土佐清水市・四万十市・大月町・黒潮町と内陸の三原村を含む。",
    source: {
      title: "地方振興：幡多地域（高知県）（国土交通省）",
      url: "https://www.mlit.go.jp/kokudoseisaku/chisei/kokudoseisaku_chisei_tk_000125.html",
    },
    facts: [
      {
        text: "大きな砂浜はほとんどなく、大堂海岸を中心に出入りの多いリアス海岸が続く。海岸線は約302km。",
        url: "https://www.mlit.go.jp/kokudoseisaku/chisei/kokudoseisaku_chisei_tk_000125.html",
      },
      {
        text: "足摺半島は山がちで平地が少なく、海岸には段丘と断崖が発達している。",
        url: "https://kotobank.jp/word/%E8%B6%B3%E6%91%BA%E5%8D%8A%E5%B3%B6-25276",
      },
    ],
  },
  {
    slug: "genkainada",
    name: "玄界灘",
    kind: "coast",
    members: {
      福岡県: ["宗像市", "福津市", "古賀市", "新宮町", "福岡市", "糸島市"],
      佐賀県: ["唐津市", "玄海町"],
    },
    range:
      "福岡県と佐賀県の北に広がる海で、東は宗像市の鐘ノ岬と地島を結ぶ線で響灘に、西は壱岐水道と対馬海峡に続く。",
    source: {
      title: "玄界灘（コトバンク）",
      url: "https://kotobank.jp/word/%E7%8E%84%E7%95%8C%E7%81%98-60313",
    },
    facts: [
      {
        text: "大部分が水深50〜60mより浅い大陸棚で、冬は北西の季節風が強く波が高い。",
        url: "https://kotobank.jp/word/%E7%8E%84%E7%95%8C%E7%81%98-60313",
      },
      {
        text: "さつき松原や生の松原などの砂浜と、糸島市の芥屋大門のような岩の断崖の両方がある。",
        url: "https://www.pref.fukuoka.lg.jp/uploaded/attachment/276618.pdf",
      },
    ],
    note: "芦屋町や岡垣町は響灘側なので入れていません。",
  },
  {
    slug: "ariake-sea",
    name: "有明海",
    kind: "coast",
    members: {
      福岡県: ["大牟田市", "柳川市", "大川市", "みやま市"],
      佐賀県: ["佐賀市", "小城市", "白石町", "鹿島市", "太良町"],
      長崎県: ["諫早市", "雲仙市", "島原市", "南島原市"],
      熊本県: ["荒尾市", "長洲町", "玉名市", "熊本市", "宇土市"],
    },
    range:
      "福岡・佐賀・長崎・熊本の4県に囲まれた内海で、広い意味では長崎県の瀬詰崎と熊本県の天草下島を結ぶ線より奥を指す。",
    source: {
      title: "有明海沿岸海岸保全基本計画（熊本県・福岡県・佐賀県・長崎県）",
      url: "https://www.pref.kumamoto.jp/uploaded/life/119736_217278_misc.pdf",
    },
    facts: [
      {
        text: "潮の差は湾の奥で約6mと国内最大級で、引き潮のときは広い干潟が現れる。",
        url: "https://kotobank.jp/word/%E6%9C%89%E6%98%8E%E6%B5%B7-27933",
      },
      {
        text: "湾の入口側の宇土半島から天草下島と、島原半島のあたりは山が海に迫り、岩場が多く、所々に砂浜がある。",
        url: "https://www.pref.kumamoto.jp/uploaded/life/119736_217278_misc.pdf",
      },
    ],
    note: "天草の島々は「天草」、橘湾側は入れていません。",
  },
  {
    slug: "shimabara",
    name: "島原半島",
    kind: "coast",
    members: {
      長崎県: ["島原市", "南島原市", "雲仙市"],
    },
    range:
      "長崎県の南東部で、有明海と橘湾にはさまれた半島。東の島原市、南の南島原市、西と北の雲仙市の3市からなる。",
    source: {
      title: "島原半島（コトバンク：日本大百科全書、改訂新版 世界大百科事典ほか）",
      url: "https://kotobank.jp/word/%E5%B3%B6%E5%8E%9F%E5%8D%8A%E5%B3%B6",
    },
    facts: [
      {
        text: "東の島原側は火山のすそ野がゆるく海へ続き、砂や小石の海岸が多い。",
        url: "https://kotobank.jp/word/%E5%B3%B6%E5%8E%9F%E5%8D%8A%E5%B3%B6",
      },
      {
        text: "西の橘湾側と南の岸は、岩場の海岸が多い。",
        url: "https://kotobank.jp/word/%E5%B3%B6%E5%8E%9F%E5%8D%8A%E5%B3%B6",
      },
    ],
  },
  {
    slug: "goto",
    name: "五島列島",
    kind: "coast",
    members: {
      長崎県: ["新上五島町", "五島市", "小値賀町", "佐世保市"],
    },
    range:
      "長崎市の西およそ100kmの海に、北東から南西へ約80km連なる列島で、中通島から福江島までの新上五島町と五島市が中心。",
    source: {
      title: "五島列島（コトバンク）",
      url: "https://kotobank.jp/word/%E4%BA%94%E5%B3%B6%E5%88%97%E5%B3%B6-65523",
    },
    facts: [
      {
        text: "海岸はリアス海岸と断崖が多く、福江島の大瀬崎では高さ約100mの崖が続く。",
        url: "https://kotobank.jp/word/%E4%BA%94%E5%B3%B6%E5%88%97%E5%B3%B6-65523",
      },
    ],
    note: "佐世保市は宇久島だけを入れています。",
  },
  {
    slug: "amakusa",
    name: "天草",
    kind: "coast",
    members: {
      熊本県: ["上天草市", "天草市", "苓北町"],
    },
    range:
      "熊本県の宇土半島の南西に連なる島々で、大矢野島・上島・下島を中心に、上天草市・天草市・苓北町の2市1町からなる。",
    source: {
      title: "天草諸島（コトバンク）",
      url: "https://kotobank.jp/word/%E5%A4%A9%E8%8D%89%E8%AB%B8%E5%B3%B6-27132",
    },
    facts: [
      {
        text: "海岸は出入りが多く、とくに上島の南部と下島の南西部は入り組んでいる。",
        url: "https://kotobank.jp/word/%E5%A4%A9%E8%8D%89%E8%AB%B8%E5%B3%B6-27132",
      },
    ],
  },
  {
    slug: "yatsushiro-sea",
    name: "不知火海",
    alias: "八代海",
    kind: "coast",
    members: {
      熊本県: ["宇城市", "氷川町", "八代市", "芦北町", "津奈木町", "水俣市"],
      鹿児島県: ["出水市"],
    },
    range:
      "九州本土と宇土半島・天草の島々・鹿児島県の長島に囲まれた内海で、南北およそ70km、南西の端は黒之瀬戸で外海に通じる。",
    source: {
      title: "八代海（コトバンク）",
      url: "https://kotobank.jp/word/%E5%85%AB%E4%BB%A3%E6%B5%B7-143807",
    },
    facts: [
      {
        text: "北の湾奥は水深2〜10mと浅く、川が運ぶ土砂で干潟が広がる。中部から南は40〜70mと深い。",
        url: "https://kotobank.jp/word/%E5%85%AB%E4%BB%A3%E6%B5%B7-143807",
      },
      {
        text: "南側の芦北のあたりはリアス海岸で入り江が多い。",
        url: "https://kotobank.jp/word/%E5%85%AB%E4%BB%A3%E6%B5%B7-143807",
      },
    ],
    note: "天草の島側は「天草」、長島側は「北薩」のページにあります。",
  },
  {
    slug: "kunisaki",
    name: "国東半島",
    kind: "coast",
    members: {
      大分県: ["豊後高田市", "国東市", "杵築市", "日出町", "姫島村"],
    },
    range:
      "大分県北部のほぼ円い半島で、北と西は周防灘、東は伊予灘、南は別府湾に面し、豊後高田市・国東市・杵築市・日出町からなる。",
    source: {
      title: "地方振興：国東地域（大分県）（国土交通省）",
      url: "https://www.mlit.go.jp/kokudoseisaku/chisei/kokudoseisaku_chisei_tk_000131.html",
    },
    facts: [
      {
        text: "海岸線の北半分は入り組んだリアス海岸で、南半分は段丘と松林のある砂浜が見られる。",
        url: "https://kotobank.jp/word/%E5%9B%BD%E6%9D%B1%E5%8D%8A%E5%B3%B6-55709",
      },
    ],
    note: "沖の姫島も合わせて載せています。",
  },
  {
    slug: "beppu-bay",
    name: "別府湾",
    kind: "coast",
    members: {
      大分県: ["杵築市", "日出町", "別府市", "大分市"],
    },
    range:
      "国東半島と佐賀関半島に囲まれた湾で、北岸に杵築市と日出町、湾の奥に別府市、南岸に大分市がある。",
    source: {
      title: "別府湾（コトバンク）",
      url: "https://kotobank.jp/word/%E5%88%A5%E5%BA%9C%E6%B9%BE-129660",
    },
    facts: [
      {
        text: "北西の日出のあたりを除いて岸の近くまで深く、中央部の水深は50〜60mほどある。",
        url: "https://kotobank.jp/word/%E5%88%A5%E5%BA%9C%E6%B9%BE-129660",
      },
      {
        text: "南岸はもともと遠浅で、今は埋め立てられた工業地帯が続く。",
        url: "https://kotobank.jp/word/%E5%88%A5%E5%BA%9C%E6%B9%BE-129660",
      },
    ],
  },
  {
    slug: "nippo-coast",
    name: "日豊海岸",
    kind: "coast",
    members: {
      大分県: ["大分市", "臼杵市", "津久見市", "佐伯市"],
      宮崎県: ["延岡市", "門川町", "日向市"],
    },
    range:
      "大分市の佐賀関半島から宮崎県日向市の美々津海岸まで、大分県南部から宮崎県北部にかけて続く海岸を指す。",
    source: {
      title: "日豊海岸国定公園（コトバンク）",
      url: "https://kotobank.jp/word/%E6%97%A5%E8%B1%8A%E6%B5%B7%E5%B2%B8%E5%9B%BD%E5%AE%9A%E5%85%AC%E5%9C%92-109923",
    },
    facts: [
      {
        text: "入り組んだリアス海岸で天然の良港が多く、外洋の波を受ける南東向きの海岸には断崖や洞穴が発達する。",
        url: "https://kotobank.jp/word/%E6%97%A5%E8%B1%8A%E6%B5%B7%E5%B2%B8%E5%9B%BD%E5%AE%9A%E5%85%AC%E5%9C%92-109923",
      },
      {
        text: "佐伯市の蒲江より南は、小さな半島がいくつも突き出し、島が多い。",
        url: "https://kotobank.jp/word/%E6%97%A5%E8%B1%8A%E6%B5%B7%E5%B2%B8%E5%9B%BD%E5%AE%9A%E5%85%AC%E5%9C%92-109923",
      },
    ],
    note: "大分市は佐賀関だけを入れています。",
  },
  {
    slug: "nichinan-coast",
    name: "日南海岸",
    kind: "coast",
    members: {
      宮崎県: ["宮崎市", "日南市", "串間市"],
    },
    range:
      "宮崎市南部の青島から日南市を通り、串間市の都井岬の周辺まで続く、日向灘に面した海岸を指す。",
    source: {
      title: "日南海岸（コトバンク）",
      url: "https://kotobank.jp/word/%E6%97%A5%E5%8D%97%E6%B5%B7%E5%B2%B8-109739",
    },
    facts: [
      {
        text: "青島から日南市油津までは山が海に迫り、「鬼の洗濯板」と呼ばれる波打った平らな岩場が見られる。",
        url: "https://kotobank.jp/word/%E6%97%A5%E5%8D%97%E6%B5%B7%E5%B2%B8-109739",
      },
      {
        text: "油津より南は岬と湾が交互に現れ、沖に大島や幸島などの島が点在する。",
        url: "https://kotobank.jp/word/%E6%97%A5%E5%8D%97%E6%B5%B7%E5%B2%B8-109739",
      },
    ],
    note: "宮崎市は青島から南だけを入れています。",
  },
  {
    slug: "hokusatsu",
    name: "北薩",
    kind: "coast",
    members: {
      鹿児島県: ["出水市", "長島町", "阿久根市", "薩摩川内市"],
    },
    range:
      "鹿児島県の北西部で、東シナ海に面した阿久根市・出水市・長島町・薩摩川内市と、さつま町からなり、甑島も含む。",
    source: {
      title: "北薩地域振興局（鹿児島県）",
      url: "https://www.pref.kagoshima.jp/am01/chiiki/hokusatsu/index.html",
    },
    facts: [
      {
        text: "長島と阿久根の間の黒之瀬戸は幅約350mと狭く、潮の流れがとても速い。",
        url: "https://kotobank.jp/word/%E9%BB%92%E4%B9%8B%E7%80%AC%E6%88%B8-58065",
      },
      {
        text: "甑島には、砂州でつながった島や潟湖など珍しい地形が見られる。",
        url: "https://www.pref.kagoshima.jp/am01/chiiki/hokusatsu/index.html",
      },
    ],
  },
  {
    slug: "satsuma-peninsula",
    name: "薩摩半島",
    kind: "coast",
    members: {
      鹿児島県: ["いちき串木野市", "日置市", "南さつま市", "枕崎市", "南九州市", "指宿市", "鹿児島市"],
    },
    range:
      "九州の南西端の半島で、東は鹿児島湾、西と南は東シナ海に面し、鹿児島市・日置市・枕崎市・指宿市など7市にまたがる。",
    source: {
      title: "地方振興：薩摩地域（鹿児島県）（国土交通省）",
      url: "https://www.mlit.go.jp/kokudoseisaku/chisei/kokudoseisaku_chisei_tk_000133.html",
    },
    facts: [
      {
        text: "西海岸は弧を描く長い砂丘の海岸で、南西端の坊津・野間のあたりはリアス海岸になる。",
        url: "https://www.mlit.go.jp/kokudoseisaku/chisei/kokudoseisaku_chisei_tk_000133.html",
      },
      {
        text: "東岸は平地が狭い。",
        url: "https://kotobank.jp/word/%E8%96%A9%E6%91%A9%E5%8D%8A%E5%B3%B6-69259",
      },
    ],
  },
  {
    slug: "kinko-bay",
    name: "錦江湾",
    alias: "鹿児島湾",
    kind: "coast",
    members: {
      鹿児島県: ["鹿児島市", "姶良市", "霧島市", "垂水市", "鹿屋市", "錦江町", "南大隅町", "指宿市"],
    },
    range:
      "薩摩半島と大隅半島に囲まれた湾で、西の指宿市の開聞崎と東の南大隅町の佐多岬を結ぶ線より奥の海域を指す。",
    source: {
      title: "鹿児島湾ブルー計画 第1章 計画の基本事項（鹿児島県）",
      url: "https://www.pref.kagoshima.jp/ad05/kurashi-kankyo/kankyo/suishitu/keikaku/documents/2341_20260310152302-1.pdf",
    },
    facts: [
      {
        text: "岸から急に落ち込む崖が多く、砂浜や平地は少ない。水深は中央の最も深い所で約237mある。",
        url: "https://kotobank.jp/word/%E9%B9%BF%E5%85%90%E5%B3%B6%E6%B9%BE-44032",
      },
      {
        text: "桜島と鹿児島市街の間は約40mと浅い。",
        url: "https://kotobank.jp/word/%E9%B9%BF%E5%85%90%E5%B3%B6%E6%B9%BE-44032",
      },
    ],
  },
  {
    slug: "osumi-peninsula",
    name: "大隅半島",
    kind: "coast",
    members: {
      鹿児島県: ["垂水市", "鹿屋市", "錦江町", "南大隅町", "肝付町", "東串良町", "大崎町", "志布志市"],
    },
    range:
      "鹿児島県の東部から南へ突き出た半島で、東は志布志湾、西は鹿児島湾に面し、九州最南端の佐多岬まで続く。",
    source: {
      title: "大隅半島（コトバンク）",
      url: "https://kotobank.jp/word/%E5%A4%A7%E9%9A%85%E5%8D%8A%E5%B3%B6-39307",
    },
    facts: [
      {
        text: "南部の太平洋に面した海岸は、山が海に迫る長い絶壁が続く。",
        url: "https://kotobank.jp/word/%E5%A4%A7%E9%9A%85%E5%8D%8A%E5%B3%B6-39307",
      },
      {
        text: "鹿児島湾側の岸も急な斜面になっている。",
        url: "https://kotobank.jp/word/%E5%A4%A7%E9%9A%85%E5%8D%8A%E5%B3%B6-39307",
      },
    ],
  },
  {
    slug: "yanbaru",
    name: "沖縄本島北部",
    alias: "やんばる",
    kind: "coast",
    members: {
      沖縄県: ["国頭村", "大宜味村", "東村", "今帰仁村", "本部町", "名護市", "恩納村", "宜野座村", "金武町", "伊江村"],
    },
    range:
      "はっきりした線はなく、おおむね恩納村と金武町から北の9市町村に、伊江村・伊是名村・伊平屋村の3つの離島村を加えた地域。",
    source: {
      title: "やんばる 観光ガイドライン 2023年2月（問い合わせ先: 北部広域市町村圏事務組合）",
      url: "https://www.yanbaru-oki.jp/files/5816/9146/0521/guidelines_2023.pdf",
    },
    facts: [
      {
        text: "国頭村から今帰仁村、恩納村にかけての西海岸はサンゴ礁に囲まれ、石灰岩の断崖もある。",
        url: "https://www.yanbaru-oki.jp/files/5816/9146/0521/guidelines_2023.pdf",
      },
      {
        text: "奥のあたりでは、茅打バンタから辺戸岬までの海域を除いてサンゴ礁が広がる。",
        url: "https://www.pref.okinawa.jp/okinawa_kankyo/shizen_hogo/hozen_chiiki/shishin/okinawatou_hozen_shishin/okinawatou_umi_shizen.html",
      },
    ],
  },
  {
    slug: "okinawa-chubu",
    name: "沖縄本島中部",
    kind: "coast",
    members: {
      沖縄県: ["読谷村", "うるま市", "沖縄市", "嘉手納町", "北谷町", "北中城村", "中城村", "宜野湾市", "浦添市", "西原町"],
    },
    range:
      "北はうるま市と読谷村、南は浦添市と西原町までの10市町村で、西は東シナ海、東は金武湾と中城湾に面する。",
    source: {
      title: "市町村連絡先（土砂災害関連情報）中部地域 市町村一覧（沖縄県）",
      url: "https://www.pref.okinawa.jp/machizukuri/kaigankasen/1013219/1013250/1013254.html",
    },
    facts: [
      {
        text: "西側の残波岬の北は高さ34〜37mの石灰岩の断崖になっている。",
        url: "https://www.pref.okinawa.jp/okinawa_kankyo/shizen_hogo/hozen_chiiki/shishin/okinawatou_hozen_shishin/okinawatou_umi_shizen.html",
      },
      {
        text: "東側の沖縄市のあたりには干潟が残る場所がある。",
        url: "https://www.pref.okinawa.jp/okinawa_kankyo/shizen_hogo/hozen_chiiki/shishin/okinawatou_hozen_shishin/okinawatou_umi_shizen.html",
      },
    ],
  },
  {
    slug: "okinawa-nanbu",
    name: "沖縄本島南部",
    kind: "coast",
    members: {
      沖縄県: ["那覇市", "豊見城市", "糸満市", "八重瀬町", "南城市", "与那原町", "南風原町"],
    },
    range:
      "那覇市・豊見城市・糸満市・南城市・八重瀬町・与那原町・南風原町の7市町で、県の区分では久米島や慶良間などの離島も入る。",
    source: {
      title: "市町村連絡先（土砂災害関連情報）南部地域 市町村一覧（沖縄県）",
      url: "https://www.pref.okinawa.jp/machizukuri/kaigankasen/1013219/1013250/1013252.html",
    },
    facts: [
      {
        text: "南端の具志頭から荒崎にかけては、高さ20〜35mの石灰岩の断崖が続く。",
        url: "https://www.pref.okinawa.jp/okinawa_kankyo/shizen_hogo/hozen_chiiki/shishin/okinawatou_hozen_shishin/okinawatou_umi_shizen.html",
      },
      {
        text: "知念岬から奥武島にかけては、サンゴ礁が沖のほうまで広がる。",
        url: "https://www.pref.okinawa.jp/okinawa_kankyo/shizen_hogo/hozen_chiiki/shishin/okinawatou_hozen_shishin/okinawatou_umi_shizen.html",
      },
    ],
  },
  {
    slug: "tohoku",
    name: "東北",
    kind: "hub",
    children: ["tsugaru-west", "tsugaru-peninsula", "mutsu-bay", "shimokita", "sanriku", "oshika", "sendai-bay", "hamadori", "shonai"],
    range:
      "本州の北の端から、青森県・岩手県・宮城県・秋田県・山形県・福島県の6県。日本海、津軽海峡、太平洋の3つの海に面する。",
    source: {
      title: "東北地方（コトバンク：日本大百科全書ほか）",
      url: "https://kotobank.jp/word/%E6%9D%B1%E5%8C%97%E5%9C%B0%E6%96%B9",
    },
    facts: [
      {
        text: "太平洋側は入り江の多いリアス海岸、日本海側は平野に沿った海岸が目立つ。",
        url: "https://kotobank.jp/word/%E6%9D%B1%E5%8C%97%E5%9C%B0%E6%96%B9",
      },
    ],
    extraPrefectures: ["秋田県"],
  },
];

/**
 * 1つの市町村がほぼそのまま呼び名になっている地域。別ページを作ると市区町村ページと中身が同じになるので、
 * /area/[slug] の見出しとタイトルに呼び名を足す。キーは「都道府県|市町村」。
 */
export const MUNICIPALITY_NICKNAMES: Record<string, string> = {
  "愛知県|田原市": "渥美半島",
  "秋田県|男鹿市": "男鹿半島",
  "愛媛県|伊方町": "佐田岬半島",
  "福岡県|福岡市": "博多湾",
};

/** 作り直しでなくした /area-guide/[slug] の移転先（next.config の redirects で使う） */
export const AREA_GUIDE_REDIRECTS: Record<string, string> = {
  // 県全体と同じ中身だったもの → 県のページ
  chiba: "/prefecture/chiba",
  wakayama: "/prefecture/wakayama",
  fukuoka: "/prefecture/fukuoka",
  "okinawa-reef": "/prefecture/okinawa",
  // 同じ呼び名が2枚以上あったもの → 残した1枚
  "shonan-coast": "/area-guide/shonan",
  "wakasa-detail": "/area-guide/wakasa-bay",
  setouchi: "/area-guide/seto-inland",
  "seto-east": "/area-guide/seto-inland",
  // 1つの市だけのもの → 市のページ
  "hakata-bay": "/area/fukuoka-hakata",
};
