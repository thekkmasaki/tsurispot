import type { PrefBanEntry } from "./types";

/** 三重県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/mie.md */
const CONFIRMED = "2026-12-31";

export const MIE_ENTRIES: Record<string, PrefBanEntry> = {
  // 鳥羽港
  "toba-fishing-port": {
    fishingBan: {
      scope: "partial",
      reason: "鳥羽港では、岸壁に釣り禁止の看板があると、2026年2月に現地を見た釣りブログが伝えています。赤崎岸壁の看板だとする釣りサイトもあり、フェリー乗り場の堤防は立入禁止との記載もあります。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuripapa.com/no-280-%E4%B8%89%E9%87%8D%E7%9C%8C%E9%B3%A5%E7%BE%BD%E5%B8%82%E3%81%AE%E3%82%A2%E3%82%B8%E3%81%8C%E8%89%AF%E3%81%8F%E9%87%A3%E3%82%8C%E3%81%9F%E5%9B%BD%E5%B4%8E%E6%BC%81%E6%B8%AF%E3%81%AE%E5%A0%A4/", "https://cat-land-fishing.jp/toba/", "https://tsuribaannai.com/mieprefecture/"],
      sourceNote: "釣りブログ・釣りサイト3件（2023年12月、2026年2月）。三重県・鳥羽市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※赤崎岸壁などの岸壁は釣り禁止、フェリー乗り場の堤防は立入禁止との情報があります。定期船や観光船の発着場所にも近づかず、現地の看板のない場所か確かめてください。真珠養殖で有名な鳥羽の港。鳥羽水族館や志摩観光と合わせて。",
    limitedAccess: true,
  },
  // 四日市港霞ふ頭護岸
  "yokkaichi-kasumi-futo": {
    fishingBan: {
      scope: "partial",
      reason: "四日市港の霞ヶ浦では、霞釣り公園の柵の外とテトラ帯が立入禁止で、ウール岸壁も荷役中は関係者以外入れないと、釣りサイトが伝えています。四日市港管理組合は、霞に魚釣り施設を設けて案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://sabiki.tsurigood.com/yokkaichi-fishing-spots/", "https://www.yokkaichi-port.or.jp/parkguide.html"],
      sourceNote: "立入禁止は釣りサイト（2026年12月更新）の記述。四日市港管理組合の公式の案内には、魚釣り施設の紹介だけがあり、禁止の記載は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※霞釣り公園の柵の外とテトラ帯、荷役中のウール岸壁は立入禁止との情報があります。釣りは、管理組合が案内する霞の魚釣り施設でするのが確実です。伊勢湾に面した四日市港の霞ふ頭。工業地帯の大型護岸でクロダイ・キビレのヘチ釣りが盛ん。秋のタチウオシーズンは多くのアングラーが訪れる。常夜灯が充実しており夜釣りのシーバスにも好適。",
  },
  // 鈴鹿港堤防
  "suzuka-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "鈴鹿漁港（長太）では、以前は釣りができた白灯の堤防が、今は立入禁止だと、釣りサイト2件が伝えています。釣りは港内で行うよう案内されています。鈴鹿市・三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turihiroba.com/suzukasi.html", "https://tsurerun.com/spots/suzuka-gyoko-nago"],
      sourceNote: "釣りサイト2件（2026年10月時点、2026年11月確認）。鈴鹿市・三重県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※白灯の堤防は立入禁止との情報があります。堤防には入らず、釣りは港内で漁の作業のじゃまにならない場所に限り、現地の看板を確かめてください。伊勢湾に面した鈴鹿市の漁港。",
    limitedAccess: true,
  },
  // 津ヨットハーバー護岸
  "tsu-yacht-harbor-gokan": {
    fishingBan: {
      scope: "partial",
      reason: "津ヨットハーバーでは、ハーバーの中が立入禁止・釣り禁止だと、釣りサイト2件が伝えています。南の防波堤にも立入禁止の看板があるとの記載があります。施設や三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/mie/tuyacht/", "https://fishing-1.com/tsuyottoharbor/"],
      sourceNote: "釣りサイト2件（2023年3月更新、2026年11月更新）。施設・三重県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※ヨットハーバーの中は立入禁止・釣り禁止との情報があります。南の防波堤にも立入禁止の看板があるとされています。釣りは外側の開放された場所に限ってください。津市のヨットハーバーに隣接した護岸。アジやハゼのほか、シーバスも狙えるポイント。津なぎさまちと呼ばれる観光地と一体化した都市型釣り場。",
    limitedAccess: true,
  },
  // 松阪港堤防
  "matsusaka-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "松阪港（大口）では、東と西の防波堤の手前に関係者以外立入禁止の看板やフェンスがあり、港の大部分が釣り禁止になっていると、釣りサイト2件が伝えています。三重県・松阪市の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turihiroba.com/turiba2/matusakakou.html", "https://uosoku.com/home/tokai/mie/matu/"],
      sourceNote: "釣りサイト2件（1件は日付なし、1件は2026年11月更新）。三重県・松阪市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※松阪港の東と西の防波堤は、手前に立入禁止の看板やフェンスがあり、入れないとの情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。松阪市大口町の、貨物船が使う港にある堤防です。",
    limitedAccess: true,
  },
  // 宿田曽港堤防
  "shukudaso-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "宿田曽漁港では、沖側の田曽大突堤が2022年2月から立入禁止だと、釣りサイト2件が伝えています。釣りは、立ち入れる埋め立て地などで行うよう案内されています。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/mie/taso/", "https://tsuribaannai.com/mieprefecture/"],
      sourceNote: "釣りサイト2件（2023年12月、2026年11月更新）。三重県・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※沖側の田曽大突堤は、2022年2月から立入禁止との情報があります。突堤には入らず、釣りは立ち入れる岸壁などに限り、現地の看板を確かめてください。エギングのアオリイカとメバルが狙える宿田曽港の堤防。熊野灘に面し黒潮の影響を受ける海域で、9〜11月はアオリイカ、11〜4月はメバルが最盛期。10〜3月はウキフカセでメジナも狙える。港周辺に無料駐車場とトイレがあり、大潮・中潮の満潮前後が狙い目。外海に面するため波と冬の北西風には注意。",
  },
  // 錦港堤防
  "nishiki-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "錦漁港では、西の防波堤が工事のため立入禁止だと、釣りサイトが伝えています（2026年12月更新）。港内の養殖いけすの近く、とくに市場の前では、まき餌も禁止とされています。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/mie/nishikig/"],
      sourceNote: "釣りサイト1件（2026年12月15日更新）。三重県・大紀町の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※西の防波堤は工事で立入禁止、養殖いけすの近くや市場前はまき餌禁止との情報があります。防波堤には入らず、工事の範囲を現地の表示で確かめてください。伊勢志摩国立公園内の錦港。透明度の高い熊野灘の玄関口で、アオリイカ・クロダイが高実績。",
    limitedAccess: true,
  },
  // 紀伊長島港堤防
  "kiinagashima-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "紀伊長島港（長島港）では、外側の堤防が立入禁止だと釣りサイトが伝えています。別のサイトも、江の浦の突堤は立入禁止のようだとし、釣り禁止の港の一覧に入れているサイトもあります。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/kihokuc/", "https://turihiroba.com/turiba/kihokukiinagasima.html", "https://tsurigood.com/miekinshi/"],
      sourceNote: "釣りサイト3件（2026年8月更新、2026年12月時点ほか）。三重県・紀北町の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※外側の堤防と江の浦の突堤は立入禁止との情報があります。堤防には入らず、岸壁も荷役や漁の作業の場所を避け、現地の張り紙や看板を確かめてください。熊野灘に面した紀伊長島漁港。魚の宝庫として名高く、アジゴ・サバゴのサビキから大物のブリまで楽しめる。",
    limitedAccess: true,
  },
  // 鳥羽港堤防
  "toba-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "鳥羽港では、岸壁に釣り禁止の看板があると、2026年2月に現地を見た釣りブログが伝えています。赤崎岸壁の看板だとする釣りサイトもあり、フェリー乗り場の堤防は立入禁止との記載もあります。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuripapa.com/no-280-%E4%B8%89%E9%87%8D%E7%9C%8C%E9%B3%A5%E7%BE%BD%E5%B8%82%E3%81%AE%E3%82%A2%E3%82%B8%E3%81%8C%E8%89%AF%E3%81%8F%E9%87%A3%E3%82%8C%E3%81%9F%E5%9B%BD%E5%B4%8E%E6%BC%81%E6%B8%AF%E3%81%AE%E5%A0%A4/", "https://cat-land-fishing.jp/toba/", "https://tsuribaannai.com/mieprefecture/"],
      sourceNote: "釣りブログ・釣りサイト3件（2023年12月、2026年2月）。三重県・鳥羽市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※赤崎岸壁などの岸壁は釣り禁止、フェリー乗り場の堤防は立入禁止との情報があります。定期船や観光船の発着場所にも近づかず、現地の看板のない場所か確かめてください。伊勢志摩観光の拠点・鳥羽港。伊勢湾の豊かな漁場に面しており、冬のカレイやメバル、春のアオリイカも期待できる。",
    limitedAccess: true,
  },
  // 千代崎漁港
  "chiyozaki-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "千代崎漁港では、海水浴場のほうから延びる白い灯台のある堤防が立入禁止だと、釣りサイト2件が伝えています（2026年）。ほかの堤防は釣り場として紹介されています。三重県・鈴鹿市の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://hama-angler.com/archives/34959", "https://uosoku.com/suzuka/"],
      sourceNote: "釣りサイト2件（2026年8月更新、2026年12月時点）。三重県・鈴鹿市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※海水浴場から延びる白い灯台の堤防は立入禁止との情報があります。釣りをするなら金沢川の河口側の堤防などにし、現地の看板を確かめてください。近鉄千代崎駅から徒歩約15分、複数の防波堤に釣り座が分かれる伊勢湾の漁港。",
    limitedAccess: true,
  },
  // 安乗漁港
  "anori-gyokou-mie": {
    fishingBan: {
      scope: "partial",
      reason: "安乗漁港では、魚市場前の岸壁や渡船乗り場、ビーチが釣り禁止だと、釣りサイト2件が伝えています。安乗の沿岸は、コマセを使うサビキ釣りなど、まき餌を使う釣りも三重海区漁業調整委員会の指示で禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf", "https://hama-angler.com/archives/34934", "https://uosoku.com/shimashi/"],
      sourceNote: "場所の禁止は釣りサイト2件（2026年）で、志摩市・三重県・漁協の公式の告知は確認できていない。まき餌の禁止は公式",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会の指示で、志摩市安乗の沿岸では、まき餌（コマセ）を使う釣りが禁止されています。漁協が認めた区域は除かれます。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf", "https://hama-angler.com/archives/34934", "https://uosoku.com/shimashi/"],
      sourceNote: "場所の禁止は釣りサイト2件（2026年）で、志摩市・三重県・漁協の公式の告知は確認できていない。まき餌の禁止は公式",
      confirmedAt: CONFIRMED,
    },
    description: "※魚市場前の岸壁・渡船乗り場・ビーチは釣り禁止との情報があります。まき餌（コマセ）を使う釣りは、公式の指示で禁止です。ほかの場所も看板を確かめてください。志摩市安乗の漁港。灯台周辺の磯場からはグレやイシダイも狙える上級者向けポイントもある。",
  },
  // 相差漁港
  "osatsu-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "相差漁港では、赤灯のある東の防波堤が柵で立入禁止だと、釣りサイト2件が伝えています。港内は夜釣りと、まき餌やダンゴの使用も禁止とする記載があります。沿岸では、オキアミやアミエビをまき餌に使う釣りも、委員会の指示で禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/mie/ousa/", "https://tsuribaannai.com/ousatufishport/", "https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm"],
      sourceNote: "釣りサイト2件（2025年9月、2026年11月更新）。鳥羽市・漁協の公式の告知は確認できていない（アミ類のまき餌の指示は公式）",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "夜釣りとまき餌・ダンゴは禁止",
      forbidden: ["night", "chum"],
      reason: "相差漁港の港内では、夜釣りと、まき餌やダンゴの使用が禁止だと釣りサイトが伝えています。沿岸では、オキアミやアミエビをまき餌に使う釣りも、委員会の指示で禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/mie/ousa/", "https://tsuribaannai.com/ousatufishport/", "https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm"],
      sourceNote: "釣りサイト2件（2025年9月、2026年11月更新）。鳥羽市・漁協の公式の告知は確認できていない（アミ類のまき餌の指示は公式）",
      confirmedAt: CONFIRMED,
    },
    description: "※赤灯のある東の防波堤は柵があり立入禁止、港内は夜釣りとまき餌・ダンゴも禁止との情報があります。昼間に、漁船から離れた場所で、現地の看板に従ってください。鳥羽市の太平洋に面した漁港。海女の町として有名な相差は、磯に恵まれた豊かな海が魅力。無料駐車場・トイレ完備で、釣り後は相差名物の海鮮料理も楽しめる。",
    limitedAccess: true,
  },
  // 梶賀漁港
  "kajika-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "梶賀漁港では、夜の釣りが禁止で、清掃協力金が必要だという看板があると、釣りサイト2件が伝えています。外側の堤防は入口に網が張られているとの記載もあります。尾鷲市・漁協の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-shinnosuke.com/kajika2022/", "https://tsuriba.info/spot/552"],
      sourceNote: "釣りサイト2件（2023年2月、2025年11月更新）。尾鷲市・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "夜釣りは禁止（未確認情報）",
      forbidden: ["night"],
      reason: "梶賀漁港には夜の釣りを禁じる看板があると、釣りサイト2件が伝えています。尾鷲市や漁協の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-shinnosuke.com/kajika2022/", "https://tsuriba.info/spot/552"],
      sourceNote: "釣りサイト2件（2023年2月、2025年11月更新）。尾鷲市・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※夜釣りは禁止、清掃協力金が必要との看板があります。外側の堤防は入口に網があるとの情報もあり、立入禁止の場所には入らず、釣れる時期と場所を現地で確かめてください。尾鷲市南部にある小さな漁港。断崖絶壁の入り江に位置する秘境感あふれるポイントで、アオリイカの実績は尾鷲エリア随一。",
    limitedAccess: true,
  },
  // 古江漁港
  "furue-gyoko-owase": {
    fishingBan: {
      scope: "partial",
      reason: "古江漁港では、10月から4月まで、午後2時から翌朝5時までの釣りが禁止だと、看板を見た釣りブログ2件が伝えています。尾鷲市は、港の臨港道路の一部を、危険なため関係者以外立入禁止にすると公表しています。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-shinnosuke.com/furue2022/", "https://ameblo.jp/honda7305/entry-12827323445.html", "https://www.city.owase.lg.jp/0000016671.html"],
      sourceNote: "時間の禁止は釣りブログ2件（2023年11月ごろ、2026年2月更新）で、公式の告知は確認できていない。臨港道路の立入禁止は尾鷲市の公式",
      confirmedAt: CONFIRMED,
    },
    description: "※10月から4月は、午後2時から翌朝5時まで釣り禁止との情報があります。港の臨港道路の一部も関係者以外立入禁止です（尾鷲市）。看板とロープの先には入らないでください。尾鷲市古江にある漁港。夏〜秋のアジ・サバの回遊が特に良く、数釣りが楽しめる。投げ釣りでキス、エギングでアオリイカも。",
  },
  // 磯津漁港
  "isozu-gyoko-yokkaichi": {
    fishingBan: {
      scope: "partial",
      reason: "磯津漁港では、漁船が泊まる奥の船着き場が関係者以外立入禁止だと、釣りサイト2件が伝えています（2026年）。南の堤防などは釣り場として紹介されています。四日市市の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://sabiki.tsurigood.com/yokkaichi-fishing-spots/", "https://tsurerun.com/rules/mie"],
      sourceNote: "釣りサイト2件（2026年11月確認、2026年12月更新）。四日市市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※漁船が泊まる奥の船着き場は、関係者以外立入禁止との情報があります。釣りは南側の堤防などにし、係留した船や漁具に近づかないでください。四日市市の伊勢湾に面した漁港。工業都市のイメージが強い四日市だが、磯津周辺は意外な好漁場。ハゼ・キス・カレイの投げ釣りが盛んで、秋にはサヨリの回遊も。コンビナートの夜景を眺めながらの夜釣りは独特の雰囲気。",
  },
  // 波切漁港
  "nakiri-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "波切漁港では、北の防波堤などが立入禁止で、中堤は禁漁区、夜釣りも禁止だと、複数の釣りサイトが伝えています。波切の沿岸は、まき餌（コマセ）を使う釣りも三重海区漁業調整委員会の指示で禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf", "https://hama-angler.com/archives/34934", "https://tsuribaannai.com/mieprefecture/", "https://uosoku.com/shimashi/"],
      sourceNote: "場所と夜釣りの禁止は釣りサイト3件（2023年12月、2026年8月更新、2026年12月時点）で、公式の告知は確認できていない。まき餌の禁止は公式",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "まき餌を使う釣りと夜釣りは禁止",
      forbidden: ["chum", "night"],
      reason: "三重海区漁業調整委員会の指示で、志摩市波切の沿岸では、まき餌（コマセ）を使う釣りが禁止されています。夜釣りも禁止だと、複数の釣りサイトが伝えています。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf", "https://hama-angler.com/archives/34934", "https://tsuribaannai.com/mieprefecture/", "https://uosoku.com/shimashi/"],
      sourceNote: "場所と夜釣りの禁止は釣りサイト3件（2023年12月、2026年8月更新、2026年12月時点）で、公式の告知は確認できていない。まき餌の禁止は公式",
      confirmedAt: CONFIRMED,
    },
    description: "※北の防波堤などは立入禁止、中堤は禁漁区、夜釣りも禁止との情報があります。まき餌を使う釣りは公式の指示で禁止です。昼間に、看板のない開放された場所だけで釣ってください。志摩市の波切漁港は太平洋に面した好漁場。大王埼灯台の近くに位置し、潮通しが良い。グレ・クロダイの磯釣りが盛んで、アオリイカの実績も高い。",
    limitedAccess: true,
  },
  // 紀伊長島港
  "kiinagashima-ko": {
    fishingBan: {
      scope: "partial",
      reason: "紀伊長島港（長島港）では、外側の堤防が立入禁止だと釣りサイトが伝えています。別のサイトも、江の浦の突堤は立入禁止のようだとし、釣り禁止の港の一覧に入れているサイトもあります。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/kihokuc/", "https://turihiroba.com/turiba/kihokukiinagasima.html", "https://tsurigood.com/miekinshi/"],
      sourceNote: "釣りサイト3件（2026年8月更新、2026年12月時点ほか）。三重県・紀北町の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※外側の堤防と江の浦の突堤は立入禁止との情報があります。堤防には入らず、岸壁も荷役や漁の作業の場所を避け、現地の張り紙や看板を確かめてください。紀北町の紀伊長島港は熊野灘への玄関口。大型漁港でアジ・サバのサビキが好調。",
    limitedAccess: true,
  },
  // 松阪港
  "matsusaka-kou": {
    fishingBan: {
      scope: "partial",
      reason: "松阪港では、北岸壁と東西の防波堤が関係者以外立入禁止で、港の大部分が釣り禁止になっていると、釣りサイト2件が伝えています。三重県・松阪市の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turihiroba.com/turiba2/matusakakou.html", "https://uosoku.com/home/tokai/mie/matu/"],
      sourceNote: "釣りサイト2件（1件は日付なし、1件は2026年11月更新）。三重県・松阪市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※北岸壁と東西の防波堤は立入禁止で、港の大部分が釣り禁止との情報があります。看板やフェンスの先には入らず、ほかの釣り場を選ぶことも考えてください。松阪市の伊勢湾に面した商港。",
    limitedAccess: true,
  },
  // 四日市港霞ケ浦
  "yokkaichi-kasumigaura": {
    fishingBan: {
      scope: "partial",
      reason: "四日市港の霞ヶ浦では、霞釣り公園の柵の外とテトラ帯が立入禁止で、ウール岸壁も荷役中は関係者以外入れないと、釣りサイトが伝えています。四日市港管理組合は、霞に魚釣り施設を設けて案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://sabiki.tsurigood.com/yokkaichi-fishing-spots/", "https://www.yokkaichi-port.or.jp/parkguide.html"],
      sourceNote: "立入禁止は釣りサイト（2026年12月更新）の記述。四日市港管理組合の公式の案内には、魚釣り施設の紹介だけがあり、禁止の記載は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※霞釣り公園の柵の外とテトラ帯、荷役中のウール岸壁は立入禁止との情報があります。釣りは、管理組合が案内する霞の魚釣り施設でするのが確実です。四日市市の工業港エリア。シーバスのルアーフィッシングが盛んで、夜間のランカーシーバスの実績が高い。",
  },
  // 白塚漁港
  "shiratsuka-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "白塚漁港では、南北の波止がどちらも立入禁止だと、複数の釣りサイトが伝えています（看板の報告は2020年7月）。その後に堤防で釣りをした報告もあり、今の扱いは分かれています。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turihiroba.com/turiba2/tusisiratukagyokou.html", "https://tsuriyoho.com/regulations/mie", "https://tsurigood.com/miekinshi/"],
      sourceNote: "釣りサイト3件（2020年7月、2026年8月更新ほか）。三重県・津市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南北の波止はどちらも立入禁止との情報があります。波止には入らず、港内の岸壁も現地の看板を確かめてください。近くの町屋海岸なら砂浜から竿を出せます。白塚漁港は三重県津市の伊勢湾に面した釣り場です。志登茂川の河口が近く、4〜11月は夜のルアーでシーバス、6〜10月は夕マヅメのサビキでアジが狙えます。5〜9月は朝マヅメの投げ釣りでキス、7〜11月はちょい投げでハゼも釣れます。駐車場とトイレ、コンビニがそろい入場無料。近鉄名古屋線白塚駅から徒歩約10分、伊勢自動車道津ICから約15分です。",
    limitedAccess: true,
  },
  // 国崎港
  "kuzaki-kou": {
    fishingBan: {
      scope: "partial",
      reason: "国崎漁港では、2025年11月下旬から南の堤防と東の赤灯の堤防に柵が付き、どちらも立入禁止になったと、現地を見た釣りブログ2件が伝えています。沿岸では、オキアミやアミエビをまき餌に使う釣りも、委員会の指示で禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://tsuripapa.com/no-280-%E4%B8%89%E9%87%8D%E7%9C%8C%E9%B3%A5%E7%BE%BD%E5%B8%82%E3%81%AE%E3%82%A2%E3%82%B8%E3%81%8C%E8%89%AF%E3%81%8F%E9%87%A3%E3%82%8C%E3%81%9F%E5%9B%BD%E5%B4%8E%E6%BC%81%E6%B8%AF%E3%81%AE%E5%A0%A4/", "https://www.lureturi.com/entry/kuzaki%E2%80%90turi%E2%80%90kinnshi", "https://cat-land-fishing.jp/toba/", "https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm"],
      sourceNote: "現地を見た釣りブログ2件（2025年12月、2026年2月）と釣りサイト1件。鳥羽市・漁協の公式の告知は確認できていない（まき餌の指示は公式）",
      confirmedAt: CONFIRMED,
    },
    description: "※南の堤防と東の赤灯の堤防は、柵があり立入禁止との情報があります（2025年11月下旬から）。堤防には入らず、港内も現地の看板と漁協の案内を確かめてください。鳥羽市の太平洋側に位置する漁師町の港。磯が近くグレやチヌの実績が高く、春はアオリイカも好調。",
    limitedAccess: true,
  },
  // 賀田湾・古江港
  "katawan-furue-kou": {
    fishingBan: {
      scope: "partial",
      reason: "古江漁港では、10月から4月まで、午後2時から翌朝5時までの釣りが禁止だと、看板を見た釣りブログ2件が伝えています。尾鷲市は、港の臨港道路の一部を、危険なため関係者以外立入禁止にすると公表しています。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-shinnosuke.com/furue2022/", "https://ameblo.jp/honda7305/entry-12827323445.html", "https://www.city.owase.lg.jp/0000016671.html"],
      sourceNote: "時間の禁止は釣りブログ2件（2023年11月ごろ、2026年2月更新）で、公式の告知は確認できていない。臨港道路の立入禁止は尾鷲市の公式",
      confirmedAt: CONFIRMED,
    },
    description: "※10月から4月は、午後2時から翌朝5時まで釣り禁止との情報があります。港の臨港道路の一部も関係者以外立入禁止です（尾鷲市）。看板とロープの先には入らないでください。尾鷲と紀北の間にある深い入り江の港。",
  },
  // 九鬼港
  "kuki-kou": {
    fishingBan: {
      scope: "partial",
      reason: "九鬼町の公式サイトは、釣りで訪れる人に、漁の作業船が出入りする場所、九鬼漁港・魚市場の周辺、私有地への立ち入りを禁止していると案内しています。九木神社の下の堤防も立入禁止だと、釣りサイトが伝えています。",
      sourceUrls: ["https://www.kukicho.com/", "https://uosoku.com/home/tokai/mie/kukig/"],
      confirmedAt: CONFIRMED,
    },
    description: "※九鬼漁港・魚市場の周辺、作業船が出入りする場所、私有地は立入禁止です（九鬼町の公式サイト）。釣ってよい場所と駐車場は、行く前に確かめてください。リアス式海岸の深い入り江にある漁港。水深があり大型のアジやグレが居着く。静かで落ち着いて釣りができる。",
  },
  // 宿田曽漁港
  "shukutaso-gyokou-mie": {
    fishingBan: {
      scope: "partial",
      reason: "宿田曽漁港では、沖側の田曽大突堤が2022年2月から立入禁止だと、釣りサイト2件が伝えています。釣りは、立ち入れる埋め立て地などで行うよう案内されています。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/mie/taso/", "https://tsuribaannai.com/mieprefecture/"],
      sourceNote: "釣りサイト2件（2023年12月、2026年11月更新）。三重県・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※沖側の田曽大突堤は、2022年2月から立入禁止との情報があります。突堤には入らず、釣りは立ち入れる岸壁などに限り、現地の看板を確かめてください。南伊勢町の宿田曽漁港。五ヶ所湾の入口に位置し、潮通しが良くアジやグレ、アオリイカの実績が高い。",
  },
  // 松阪港 大口堤防
  "matsusaka-ko-oguchi-bohatei": {
    fishingBan: {
      scope: "partial",
      reason: "松阪港（大口）では、東と西の防波堤の手前に関係者以外立入禁止の看板やフェンスがあり、港の大部分が釣り禁止になっていると、釣りサイト2件が伝えています。三重県・松阪市の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turihiroba.com/turiba2/matusakakou.html", "https://uosoku.com/home/tokai/mie/matu/"],
      sourceNote: "釣りサイト2件（1件は日付なし、1件は2026年11月更新）。三重県・松阪市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※松阪港の東と西の防波堤は、手前に立入禁止の看板やフェンスがあり、入れないとの情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。松阪市大口町の、貨物船が使う港にある堤防です。",
    limitedAccess: true,
  },
  // 四日市港霞ヶ浦
  "yokkaichi-kasumigaura-k8": {
    fishingBan: {
      scope: "partial",
      reason: "四日市港の霞ヶ浦では、霞釣り公園の柵の外とテトラ帯が立入禁止で、ウール岸壁も荷役中は関係者以外入れないと、釣りサイトが伝えています。四日市港管理組合は、霞に魚釣り施設を設けて案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://sabiki.tsurigood.com/yokkaichi-fishing-spots/", "https://www.yokkaichi-port.or.jp/parkguide.html"],
      sourceNote: "立入禁止は釣りサイト（2026年12月更新）の記述。四日市港管理組合の公式の案内には、魚釣り施設の紹介だけがあり、禁止の記載は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※霞釣り公園の柵の外とテトラ帯、荷役中のウール岸壁は立入禁止との情報があります。釣りは、管理組合が案内する霞の魚釣り施設でするのが確実です。四日市港の南側に位置する埋立地周辺の釣り場。",
  },
  // 津ヨットハーバー
  "tsu-yacht-harbour-k8": {
    fishingBan: {
      scope: "partial",
      reason: "津ヨットハーバーでは、ハーバーの中が立入禁止・釣り禁止だと、釣りサイト2件が伝えています。南の防波堤にも立入禁止の看板があるとの記載があります。施設や三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/mie/tuyacht/", "https://fishing-1.com/tsuyottoharbor/"],
      sourceNote: "釣りサイト2件（2023年3月更新、2026年11月更新）。施設・三重県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※ヨットハーバーの中は立入禁止・釣り禁止との情報があります。南の防波堤にも立入禁止の看板があるとされています。釣りは外側の開放された場所に限ってください。",
    limitedAccess: true,
  },
  // 国崎漁港
  "kuzaki-gyokou-k8": {
    fishingBan: {
      scope: "partial",
      reason: "国崎漁港では、2025年11月下旬から南の堤防と東の赤灯の堤防に柵が付き、どちらも立入禁止になったと、現地を見た釣りブログ2件が伝えています。沿岸では、オキアミやアミエビをまき餌に使う釣りも、委員会の指示で禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://tsuripapa.com/no-280-%E4%B8%89%E9%87%8D%E7%9C%8C%E9%B3%A5%E7%BE%BD%E5%B8%82%E3%81%AE%E3%82%A2%E3%82%B8%E3%81%8C%E8%89%AF%E3%81%8F%E9%87%A3%E3%82%8C%E3%81%9F%E5%9B%BD%E5%B4%8E%E6%BC%81%E6%B8%AF%E3%81%AE%E5%A0%A4/", "https://www.lureturi.com/entry/kuzaki%E2%80%90turi%E2%80%90kinnshi", "https://cat-land-fishing.jp/toba/", "https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm"],
      sourceNote: "現地を見た釣りブログ2件（2025年12月、2026年2月）と釣りサイト1件。鳥羽市・漁協の公式の告知は確認できていない（まき餌の指示は公式）",
      confirmedAt: CONFIRMED,
    },
    description: "※南の堤防と東の赤灯の堤防は、柵があり立入禁止との情報があります（2025年11月下旬から）。堤防には入らず、港内も現地の看板と漁協の案内を確かめてください。鳥羽市南部の海女漁で知られる漁港。透明度の高い海が魅力。",
    limitedAccess: true,
  },
  // 奈屋浦漁港
  "nayaura-gyokou-minamiise-a9": {
    fishingBan: {
      scope: "partial",
      reason: "奈屋浦漁港では、内側の赤灯と白灯の堤防が釣り禁止で、釣りができるのは外側の堤防だと、釣りサイト2件が伝えています。工事で外側にも入れないとの記述もあります。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-shinnosuke.com/nayaura2023", "https://tsurerun.com/spots/nayaura-port"],
      sourceNote: "釣りサイト2件（2023年3月、2026年11月確認。2021年12月の新聞記事の引用を含む）。三重県・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※内側の赤灯・白灯の堤防は釣り禁止との情報があります。釣りができるとされる外側の堤防も、工事で入れないことがあるので、現地の看板を確かめてください。三重県南伊勢町、複雑に入り組んだリアス式海岸に位置する奈屋浦漁港。潮通しの良い港内外で、10〜5月のグレ（メジナ）と4〜11月のチヌ（クロダイ）がフカセ釣りで狙える磯釣り師の中継地。漁港内に駐車スペースがあり、入場無料。伊勢自動車道玉城ICから車で約40分。冬場のメジナ狙いに実績のある三重県の漁港ポイントだ。",
  },
  // 遊木漁港
  "yuki-gyokou-kumano-a9": {
    fishingBan: {
      scope: "partial",
      reason: "遊木漁港は、入口に関係者以外立入禁止の看板があり、港の全体が立入禁止で釣りもできないと、釣りサイト2件が伝えています（2023年2月、2026年12月更新）。熊野市の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishing-shinnosuke.com/yuuki2022/", "https://fishing-port.jp/fishingpordetail/mie-yuki/", "https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm"],
      sourceNote: "釣りサイト2件（2023年2月、2026年12月更新）。熊野市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※遊木漁港は、入口に関係者以外立入禁止の看板があり、港の全体で釣りができないとの情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。熊野市遊木町にある、サンマ漁で知られた漁港です。",
    limitedAccess: true,
  },
  // 安楽島漁港
  "arajima-gyokou-toba-a9": {
    fishingBan: {
      scope: "partial",
      reason: "安楽島漁港では、突堤に防波堤の上での釣りを禁じる看板があり、港内もカキの盗難を防ぐために釣り禁止になっていると、2026年2月の新聞の取材を引いて釣りサイトが伝えています。鳥羽市・漁協の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://cat-land-fishing.jp/toba/", "https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm"],
      sourceNote: "釣りサイト1件（中日新聞の2026年2月28日の取材を引用）。鳥羽市・鳥羽磯部漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※安楽島漁港は、突堤の上も港内も釣り禁止との情報があります（2026年2月）。管理者の公表は確認できていないので、現地の看板で確かめてください。鳥羽市安楽島町にある、カキの養殖がさかんな漁港です。",
    limitedAccess: true,
  },
  // 長島港
  "nagashima-kou-a10": {
    fishingBan: {
      scope: "partial",
      reason: "紀伊長島港（長島港）では、外側の堤防が立入禁止だと釣りサイトが伝えています。別のサイトも、江の浦の突堤は立入禁止のようだとし、釣り禁止の港の一覧に入れているサイトもあります。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/kihokuc/", "https://turihiroba.com/turiba/kihokukiinagasima.html", "https://tsurigood.com/miekinshi/"],
      sourceNote: "釣りサイト3件（2026年8月更新、2026年12月時点ほか）。三重県・紀北町の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※外側の堤防と江の浦の突堤は立入禁止との情報があります。堤防には入らず、岸壁も荷役や漁の作業の場所を避け、現地の張り紙や看板を確かめてください。紀北町の入り江にある静かな港。テトラ帯が発達しておりカサゴやメバルの根魚が安定して釣れる。足場も比較的良好。",
    limitedAccess: true,
  },
  // 霞ヶ浦緑地護岸
  "kasumi-ryokuchi-gogan-a10": {
    fishingBan: {
      scope: "partial",
      reason: "四日市港の霞ヶ浦では、霞釣り公園の柵の外とテトラ帯が立入禁止で、ウール岸壁も荷役中は関係者以外入れないと、釣りサイトが伝えています。四日市港管理組合は、霞に魚釣り施設を設けて案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://sabiki.tsurigood.com/yokkaichi-fishing-spots/", "https://www.yokkaichi-port.or.jp/parkguide.html"],
      sourceNote: "立入禁止は釣りサイト（2026年12月更新）の記述。四日市港管理組合の公式の案内には、魚釣り施設の紹介だけがあり、禁止の記載は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※霞釣り公園の柵の外とテトラ帯、荷役中のウール岸壁は立入禁止との情報があります。釣りは、管理組合が案内する霞の魚釣り施設でするのが確実です。四日市港に隣接する整備された護岸。",
  },
  // 鵜殿港
  "udono-kou-a10": {
    fishingBan: {
      scope: "partial",
      reason: "鵜殿港では、南側から延びる長い防波堤（大波止）が立入禁止だと、釣りサイトが伝えています。製紙工場の周りにも入れないとされています。三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turihiroba.com/turiba3/mieudonokou.html", "https://tsurerun.com/spots/udono-port"],
      sourceNote: "釣りサイト2件（2023年ごろ、2026年11月確認）。三重県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南側の長い防波堤（大波止）と工場の周りは立入禁止との情報があります。釣りは北側の波止など、柵や看板のない場所に限り、現地の表示に従ってください。紀宝町の熊野川河口に近い港。河口域の汽水環境でスズキやチヌの実績が高く、ルアーでのシーバスゲームが特に盛り上がる。",
    limitedAccess: true,
  },
  // 九鬼漁港
  "kuki-gyokou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "九鬼町の公式サイトは、釣りで訪れる人に、漁の作業船が出入りする場所、九鬼漁港・魚市場の周辺、私有地への立ち入りを禁止していると案内しています。九木神社の下の堤防も立入禁止だと、釣りサイトが伝えています。",
      sourceUrls: ["https://www.kukicho.com/", "https://uosoku.com/home/tokai/mie/kukig/"],
      confirmedAt: CONFIRMED,
    },
    description: "※九鬼漁港・魚市場の周辺、作業船が出入りする場所、私有地は立入禁止です（九鬼町の公式サイト）。釣ってよい場所と駐車場は、行く前に確かめてください。尾鷲市の入り江に佇む漁港。深い湾内は潮通しが良くアジやグレが周年通う。テトラ際のカサゴも安定した実績あり。",
  },
  // 石鏡漁港
  "ijika-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "石鏡漁港では、堤防に釣り禁止の看板があると、2026年2月に現地を見た釣りブログなど2件が伝えています。港全体が釣り禁止かどうかは、はっきりしません。沿岸では、オキアミやアミエビをまき餌に使う釣りも、委員会の指示で禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://tsuripapa.com/no-280-%E4%B8%89%E9%87%8D%E7%9C%8C%E9%B3%A5%E7%BE%BD%E5%B8%82%E3%81%AE%E3%82%A2%E3%82%B8%E3%81%8C%E8%89%AF%E3%81%8F%E9%87%A3%E3%82%8C%E3%81%9F%E5%9B%BD%E5%B4%8E%E6%BC%81%E6%B8%AF%E3%81%AE%E5%A0%A4/", "https://cat-land-fishing.jp/toba/", "https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm"],
      sourceNote: "釣りブログ1件（2026年2月に現地確認）と、新聞の取材を引く釣りサイト1件。鳥羽市・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※堤防には釣り禁止の看板があるとの情報があります（2026年2月）。堤防では釣りをせず、港のほかの場所も、現地の看板と漁協の案内を確かめてください。鳥羽市の外洋に面した漁港で潮通し抜群。",
  },
  // 迫間浦漁港
  "hasamaura-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "迫間浦漁港には釣り禁止の看板があり、漁港での釣りは禁止されていると、写真つきの釣りサイト（2023年3月）が伝えています。別の釣りサイトも釣り禁止の港に挙げています。南伊勢町の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-shinnosuke.com/sakoma2023", "https://tsurigood.com/miekinshi/"],
      sourceNote: "釣りサイト2件（2023年3月に看板の写真、2026年8月更新の一覧）。南伊勢町・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※迫間浦漁港には、釣り禁止の看板があるとの情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。南伊勢町の入り組んだ湾にある漁港です。",
    limitedAccess: true,
  },
  // 島勝漁港
  "shimakatsu-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "島勝漁港では、第一防波堤が関係者以外立入禁止になっていると、釣りサイトが2022年11月に伝えています。白灯の波止は夜釣り禁止とする釣りサイトもあります。紀北町の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turihiroba.com/turiba/kihokusimakatugyokou.html", "https://uosoku.com/kihokuc/"],
      sourceNote: "釣りサイト2件（2022年11月、2026年12月時点）。紀北町の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※第一防波堤（白灯の波止）は、立入禁止または夜釣り禁止との情報があります。防波堤には入らず、港のほかの場所も現地の看板を確かめてください。紀北町の断崖に囲まれた入江にある漁港。",
    limitedAccess: true,
  },
  // 答志島
  "toshijima-tsuri": {
    fishingLimit: {
      label: "オキアミ・アミエビのまき餌は禁止",
      reason: "三重海区漁業調整委員会が、鳥羽市答志島の沿岸の共同漁業権の全域で、オキアミやアミエビなどのアミ類をまき餌に使う釣りを禁止しています。アミエビをかごに入れるサビキ釣りもこれにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 志摩港
  "shima-port": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、英虞湾（志摩市阿児町神明）の共同漁業権の全域で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "三重県志摩市の港。英虞湾に面しアオリイカの好ポイント。真珠の海でもある美しい湾内で釣りが楽しめる。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
  },
  // 熊野港
  "kumano-port": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、大泊の海を含む熊野市の沿岸の漁場で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "三重県南部の小さな港。暖流の影響で魚種豊富。穴場的存在でクロダイやアオリイカが好調。世界遺産・熊野古道の近く。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 浜島港
  "hamajima-ko-add3": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、志摩市浜島町の沿岸の共同漁業権の全域で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "志摩市南部のリアス式海岸に面した港。アオリイカのエギングが盛んで、秋には良型の新子が回遊する。グレ・チヌの実績も高い。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 鬼ヶ城
  "onigajo-k8": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、鬼ヶ城から木本の海を含む熊野市の沿岸の漁場で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "熊野市の世界遺産にも登録された奇岩が連なる鬼ヶ城の海岸線。豪快な岩場からの磯釣りが魅力で、10〜5月はグレ（メジナ）、5〜10月はイシダイをブッコミ釣りで狙える上級者向けフィールド。無料駐車場とトイレが整い、JR熊野市駅から徒歩約20分とアクセスも良い。ただし波が高い日は危険なため足場に注意し、朝マヅメを中心に安全第一で入釣したい。まき餌（コマセ）を使う釣りは禁止です。",
  },
  // 答志島漁港
  "toshijima-gyoko": {
    fishingLimit: {
      label: "オキアミ・アミエビのまき餌は禁止",
      reason: "三重海区漁業調整委員会が、鳥羽市答志町の沿岸の共同漁業権の全域で、オキアミやアミエビなどのアミ類をまき餌に使う釣りを禁止しています。アミエビをかごに入れるサビキ釣りもこれにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 大王崎
  "daiozaki-mie": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、志摩市大王町波切の沿岸の共同漁業権の全域で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "志摩市の太平洋に突き出た岬。灯台で有名だが、磯釣りの一級ポイントでもある。メジナ・クロダイ・イシダイの実績が高く、本格的な磯釣り師に人気。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 七里御浜
  "shichiri-mihama": {
    fishingLimit: {
      label: "熊野市側の海岸はまき餌を使う釣りが禁止",
      reason: "七里御浜のうち熊野市側（木本から有馬のあたり）の海では、三重海区漁業調整委員会が、まき餌を使う遊びの釣りを禁止しています。御浜町の沖にも禁止区域が2か所あります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 大淀港
  "oyodo-kou": {
    fishingLimit: {
      label: "港内の投げ釣りは禁止（未確認情報）",
      forbidden: ["casting"],
      reason: "大淀漁港では、港内の投げ釣りが禁止だと、釣りサイトが2025年6月の情報として伝えています。ルアーやぶっ込み釣りもできないとする記載もあります。明和町・三重県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurerun.com/spots/ooyodo-fishing-port", "https://www.youtube.com/watch?v=vSRgRQpGBJM"],
      sourceNote: "釣りサイト（2025年6月の情報）と釣り場紹介の動画の題名。明和町・三重県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "明和町の小さな漁港で地元民に愛される穴場。ハゼ釣りの名所で、秋にはサイズの良いマハゼが揃う。港内の投げ釣りは禁止との情報があります。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
    methods: { haze: "", kisu: "" },
  },
  // 鬼ヶ城・木本港
  "onigajo-kinomoto-kou": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、木本の海を含む熊野市の沿岸の漁場で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "世界遺産鬼ヶ城の近くにある小港。磯釣りとのアクセスが良く、グレやイシダイの大物が期待できるロケーション。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
  },
  // 二木島港
  "nikishima-kou-k8": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、二木島湾を含む熊野市の沿岸の漁場で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "奥まった入り江に位置する静かな漁港。湾内はスズキやクロダイが居着いており、外向きではアオリイカのエギングが秋に好実績。穏やかで釣りやすい。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 浜島漁港
  "hamashima-gyokou-mie": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、志摩市浜島町の沿岸の共同漁業権の全域で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "志摩市浜島にある漁港。伊勢エビの水揚げで有名な港だが、釣りではアオリイカや根魚が人気。リアス式海岸の入り組んだ地形が魚の隠れ家を作っている。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 英虞湾 御座漁港
  "agobay-goza-gyokou": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、志摩市志摩町御座の沿岸の共同漁業権の全域で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "英虞湾の入口に位置する御座白浜近くの漁港。リアス式海岸の複雑な地形で根魚が豊富。真珠養殖で知られる美しい湾内での釣りが楽しめる。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 和具漁港
  "wagu-gyokou-k8": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、志摩市志摩町和具の沿岸の共同漁業権の全域で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "志摩半島南端にある漁港で、外海に面した堤防は潮通しが抜群。イシダイやグレの実績が高く、秋から冬にかけてのアオリイカエギングも人気。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 御座白浜海岸
  "goza-shirahama-k8": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、志摩市志摩町御座の沿岸の共同漁業権の全域で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "志摩半島南端の美しい白砂のビーチ。夏場のキス投げ釣りが絶好で、遠浅の海底が広がりファミリーにも最適。秋にはヒラメやマゴチも期待できる。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 古和浦漁港
  "kowaura-gyokou-k8": {
    fishingLimit: {
      label: "夜釣りは禁止（未確認情報）",
      forbidden: ["night"],
      reason: "古和浦漁港では、夜釣りが禁止だと釣りサイト2件が伝えています。車1台につき500円の清掃協力金が必要だとする記載もあります。南伊勢町・漁協の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/minamiise/", "https://tsurerun.com/spots/kowaura-fishing-port"],
      sourceNote: "釣りサイト2件（2025年8月の情報、2026年10月時点）。南伊勢町・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "南伊勢町の深い入り江に位置する漁港。チヌの筏釣りが盛んで、湾内の筏から年間を通じて良型が上がる。エギングのアオリイカも実績あり。夜釣りは禁止との情報があります。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 答志島桃取漁港
  "toshijima-momotori-a10": {
    fishingLimit: {
      label: "オキアミ・アミエビのまき餌は禁止",
      reason: "三重海区漁業調整委員会が、鳥羽市桃取町の沿岸の共同漁業権の全域で、オキアミやアミエビなどのアミ類をまき餌に使う釣りを禁止しています。アミエビをかごに入れるサビキ釣りもこれにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 新鹿海岸
  "atashika-kaigan-a10": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、新鹿湾を含む熊野市の沿岸の漁場で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "熊野市の白砂ビーチが広がるサーフポイント。投げ釣りでキスが高確率で釣れ、夏場は海水浴客が引けた夕方が狙い目。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
  },
  // 大王埼灯台下磯
  "daiozaki-iso-a12": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、志摩市大王町波切の沿岸の共同漁業権の全域で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "三重県志摩市、志摩半島の突端に位置する大王埼灯台下の磯は、黒潮の分流が差し込む潮通し抜群の本格磯釣りスポット。足場は起伏があり中〜上級者向けだが、絵になる灯台の景観も魅力。灯台駐車場・トイレが利用でき、近鉄鵜方駅から車で約20分。磯靴・ライフジャケットなど安全装備を整えて臨みたい。まき餌（コマセ）を使う釣りは禁止です。",
  },
  // 御座漁港
  "goza-gyokou-a13": {
    fishingLimit: {
      label: "まき餌（コマセ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "三重海区漁業調整委員会が、志摩市志摩町御座の沿岸の共同漁業権の全域で、まき餌を使う遊びの釣りを禁止しています。コマセを使うサビキ釣りやフカセ釣りも、まき餌を使う釣りにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "志摩半島先端の漁港で潮通しが抜群。グレやチヌの魚影が濃く、秋にはアオリイカも回遊する好ポイント。まき餌（コマセ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
  },
  // 浦村漁港
  "uramura-gyokou-a13": {
    fishingLimit: {
      label: "オキアミ・アミエビのまき餌は禁止",
      reason: "三重海区漁業調整委員会が、鳥羽市浦村町の沿岸の共同漁業権の全域で、オキアミやアミエビなどのアミ類をまき餌に使う釣りを禁止しています。アミエビをかごに入れるサビキ釣りもこれにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 菅島漁港
  "sugashima-gyokou-a13": {
    fishingLimit: {
      label: "オキアミ・アミエビのまき餌は禁止",
      reason: "三重海区漁業調整委員会が、鳥羽市菅島町の沿岸の共同漁業権の全域で、オキアミやアミエビなどのアミ類をまき餌に使う釣りを禁止しています。アミエビをかごに入れるサビキ釣りもこれにあたります。地元の漁協が認めた区域は除かれます。",
      sourceUrls: ["https://www.pref.mie.lg.jp/KAIKUI/HP/06466002039.htm", "https://www.pref.mie.lg.jp/common/content/000924372.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 海上釣堀 辨屋
  "mie-minamiise-kureura-benya": {
    fishingLimit: {
      label: "ルアー・サビキ・まき餌は禁止",
      forbidden: ["lure", "chum", "casting"],
      reason: "海上釣堀 辨屋は、ルアー、サビキ、ギジエの使用と、まき餌を禁止しています。使えるのは竿1本・針1本で、4.5m以上の竿は使えません（貸切の筏は竿を複数出せます）。仕掛けを対岸まで飛ばすこともできません。",
      sourceUrls: ["https://www.benya.tv/onegai/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 海上釣り堀 福寿丸
  "mie-minamiise-hasamaura-fukujyumaru": {
    fishingLimit: {
      label: "ルアー・サビキ・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "海上釣り堀 福寿丸は、ルアーとサビキの使用、まき餌を禁止しています。竿は1人2本までで、混み具合によっては1本にするよう頼まれることがあります。",
      sourceUrls: ["https://fukujyumaru.com/notes"],
      confirmedAt: CONFIRMED,
    },
  },
  // つり掘 傳八屋
  "mie-minamiise-hasamaura-denpachiya": {
    fishingLimit: {
      label: "ルアー・サビキ・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "つり掘 傳八屋は、サビキとルアーの使用、まき餌を禁止しています。使えるのは針が1本の仕掛けだけで、1人が同時に出せる竿は1本までです。",
      sourceUrls: ["https://denpachiya.net/guide.php"],
      confirmedAt: CONFIRMED,
    },
  },
  // ハルキチ屋
  "mie-minamiise-hasamaura-harukichiya": {
    fishingLimit: {
      label: "ルアー・サビキ・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "ハルキチ屋では、サビキ、まき餌、ルアー釣りが禁止だと、管理釣り場の案内サイトが伝えています。同じ迫間浦のほかの釣り堀も、公式サイトで同じ決まりを示しています。施設の公式ページは確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://kanritsuriba.com/cgi-bin/mie/harukichi/sea.cgi"],
      sourceNote: "管理釣り場の案内サイト1件（更新日不明、2026年12月に確認）。施設の公式ページは未確認",
      confirmedAt: CONFIRMED,
    },
    description: "駐車場から歩いて渡れる、陸続きの海上釣り堀。マダイ、ハマチ、カンパチ、シマアジ、ヒラマサ、イシダイ、イサキなどが釣れ、季節で開始時刻が変わる日中の部に加えて午後のナイターもある。エサは売っていないので持参する。外釣りだけの安い料金もあり、トイレは洋式に改修されている。完全予約制。ルアー・サビキ・まき餌は禁止との情報があります。",
  },
  // 釣り公園 佐助屋
  "mie-minamiise-hasamaura-sasukeya": {
    fishingLimit: {
      label: "まき餌・ルアー・桟橋での投げ釣りは禁止",
      forbidden: ["lure", "chum", "casting"],
      reason: "釣り公園 佐助屋は、まき餌、サビキ、2本針の仕掛け、ルアーを禁止しています。桟橋では、事故を防ぐため投げ釣りも禁止です。竿は1人1本までです。",
      sourceUrls: ["https://fishing-sasukeya.com/qa.php"],
      confirmedAt: CONFIRMED,
    },
  },
};
