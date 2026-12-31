import type { PrefBanEntry } from "./types";

/** 石川県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/ishikawa.md */
const CONFIRMED = "2026-12-31";

export const ISHIKAWA_ENTRIES: Record<string, PrefBanEntry> = {
  // 金沢港
  "kanazawa-kou-ishikawa": {
    fishingBan: {
      scope: "partial",
      reason: "石川県金沢港湾事務所は、転落などの危険があるため、金沢港の防波堤への立ち入りを禁止しています。海外貨物を扱う御供田埠頭と戸水埠頭は、保安対策として金網で囲われ、出入りが管理されています。",
      sourceUrls: ["https://www.pref.ishikawa.lg.jp/kanazawakouwan/p04a.html", "https://www.pref.ishikawa.lg.jp/kanazawakouwan/p05b.html", "https://www.pref.ishikawa.lg.jp/minato/documents/anzennotebiki-japanese_3.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※金沢港の防波堤は立入禁止で、御供田・戸水の埠頭も囲われています（石川県）。釣りは県が釣り施設として案内する大野地区の釣り護岸か、4〜10月に開く大浜地区のふれあい広場でお願いします。金沢市の玄関口となる港。金沢駅からのアクセスも良好。",
    limitedAccess: true,
  },
  // 輪島港
  "wajima-port": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で輪島港の第一・第四・第五防波堤や波除堤などを立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。輪島港では復旧工事が続いてきました。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.pref.ishikawa.lg.jp/suisanka/notohantoujishin/documents/fukkyu_261214.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※地震の被害で、輪島港の防波堤は国が立入禁止としていました（2024年2月時点）。今の範囲の公表は見つかりません。防波堤には入らず、看板と工事の囲いに従ってください。能登半島北部の朝市で有名な港。",
    limitedAccess: true,
  },
  // 七尾港
  "nanao-port": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で七尾港の大田・万行・矢田新・府中地区の護岸や野積場の一部を立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。2026年3月時点でも大田地区の岸壁などで復旧工事が残っています。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.hrr.mlit.go.jp/press/2025/3/260331notokouwan.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※七尾港では、地震の被害で護岸や野積場の一部を国が立入禁止としていました（2024年2月時点）。今の範囲の公表は見つかりません。看板と工事の囲いに従ってください。能登半島内浦の港町。穏やかな七尾湾でアジやキス、ハゼが狙える。和倉温泉に近く観光も楽しめる。",
  },
  // 金沢港大浜釣り護岸
  "kanazawa-ohama-fishing": {
    fishingBan: {
      scope: "partial",
      reason: "石川県金沢港湾事務所によると、大浜地区のふれあい広場の開放期間は4月から10月までです。冬の風と波による事故を防ぐため、11月から3月は立ち入りが禁止されています。開放期間中も、防護柵の外側は立入禁止です。",
      sourceUrls: ["https://www.pref.ishikawa.lg.jp/kanazawakouwan/p05b.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※大浜地区のふれあい広場に入れるのは4〜10月だけで、11〜3月は立入禁止です（石川県）。開いている時期も、防護柵の外側は立入禁止です。金沢市内からアクセス抜群の整備された釣り護岸。アジやキスを中心に多彩な魚種が狙える。",
    limitedAccess: true,
  },
  // 輪島港マリンタウン
  "wajima-marinetown": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害でマリンタウンの隣の船溜波除堤を含む、輪島港の防波堤などを立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。マリンタウンの岸壁全体が禁止とは書かれていません。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.pref.ishikawa.lg.jp/suisanka/notohantoujishin/documents/fukkyu_261214.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※地震の被害で、マリンタウン横の波除堤など輪島港の防波堤は、国が立入禁止としていました（2024年2月時点）。今の範囲の公表は見つかりません。防波堤には入らず、看板と工事の囲いに従ってください。朝市で有名な輪島の港。",
    limitedAccess: true,
  },
  // 七尾港矢田新埠頭
  "nanao-yatashin-wharf": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で七尾港矢田新地区の護岸や野積場、道路の一部を立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。矢田新のさん橋は2026年3月までに復旧が終わっていますが、護岸などの扱いは公表が見つかりません。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.hrr.mlit.go.jp/press/2025/3/260331notokouwan.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※矢田新埠頭では、地震の被害で先端の護岸や野積場の一部を国が立入禁止としていました（2024年2月時点）。今の範囲は不明です。看板と工事の囲いに従ってください。七尾湾に面した穏やかな港。",
  },
  // 黒島漁港
  "kuroshima-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "石川県は、能登半島地震で被災した黒島漁港を「利用不可」の漁港としています（2026年3月31日時点）。県内69の漁港のうち、利用できないとされているのは黒島を含む3つです。釣り禁止や立入禁止とまでは書かれていません。",
      sourceUrls: ["https://www.pref.ishikawa.lg.jp/suisanka/notohantoujishin/documents/fukkyu_261214.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※黒島漁港は地震の被害で、石川県が「利用不可」としています（2026年3月末時点）。立入禁止の表示や工事の範囲は公表が見つかりません。出かける前に輪島市か県に確かめてください。輪島市門前町に位置する静かな漁港。北前船の寄港地として栄えた歴史がある。根魚の魚影が濃く、カサゴ・メバルの穴釣りや、秋のアオリイカが好調。",
  },
  // 小松・安宅漁港
  "komatsu-ataka-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "梯川の河口にある導流堤では、釣りなどの利用が禁止されています（国の金沢河川国道事務所の回答、2015年）。また、石川県の規則で、4〜6月は梯川河口の中央から半径100m以内で魚などをとることが禁止されています。",
      sourceUrls: ["https://www.hrr.mlit.go.jp/kanazawa/mb2_jigyo/river/kakemeeting/cnf04/04-03.pdf", "https://www.pref.ishikawa.lg.jp/suisanka/gyogyoutyouseikisoku/documents/tyouseikisoku20250725.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※梯川河口の導流堤は釣りなどの利用が禁止です（国の河川事務所、2015年）。4〜6月は河口の中央から半径100m以内で魚をとることも県の規則で禁止です。河口から離れた場所を選んでください。歌舞伎「勧進帳」の舞台で知られる安宅の関跡に隣接する漁港。",
  },
  // 珠洲飯田港
  "suzu-iida-kou": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で飯田港の東防波堤・西防波堤、護岸、緑地などを立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。2026年3月時点でも、岸壁300mのうち90mしか復旧が終わっていません。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.hrr.mlit.go.jp/press/2025/3/260331notokouwan.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※飯田港の防波堤や護岸の多くは、地震の被害で国が立入禁止としていました（2024年2月時点）。岸壁の復旧工事も残っています。防波堤には入らず、看板と工事の囲いに従ってください。日本海と富山湾の潮がぶつかる好漁場で、マダイやイナダの回遊が期待できる。奥能登の秘境感を味わえる。",
    limitedAccess: true,
  },
  // 七尾港 府中埠頭
  "nanao-ko-fuchu-futo": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で七尾港府中地区の七尾マリンパーク、湊遊歩道、府中護岸などを立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。解除されたかどうかの公表は見つかっていません。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.hrr.mlit.go.jp/press/2025/3/260331notokouwan.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※七尾マリンパークや湊遊歩道など府中地区の一部は、地震の被害で国が立入禁止としていました（2024年2月時点）。今の範囲は不明です。看板と工事の囲いに従ってください。七尾湾に面した七尾港の府中埠頭。アジのサビキ釣りやチヌのフカセ釣りが中心。能登の食と観光を楽しみながら釣りができる。",
  },
  // 小木港
  "ogi-kou-a9": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で小木港の東・西・北・南・本小木の各防波堤を立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。県によると、2026年12月時点も九十九湾側の物揚場で復旧工事が続いています。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.pref.ishikawa.lg.jp/suisanka/notohantoujishin/documents/fukkyu_261214.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※小木港の防波堤は、地震の被害で国が立入禁止としていました（2024年2月時点）。復旧工事も続いています。防波堤には入らず、看板と工事の囲いに従ってください。能登半島の内浦側に位置する天然の良港。",
    limitedAccess: true,
  },
  // 能登・宇出津港
  "noto-ushitsu-kou": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で宇出津港の東・西・南・藤波の各防波堤と野積場の一部を立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。県によると、2026年12月時点も物揚場の復旧工事が続いています。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.pref.ishikawa.lg.jp/suisanka/notohantoujishin/documents/fukkyu_261214.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※宇出津港の防波堤は、地震の被害で国が立入禁止としていました（2024年2月時点）。物揚場の復旧工事も続いています。防波堤には入らず、看板と工事の囲いに従ってください。能登町の中心港で、キリコ祭りの舞台。七尾湾に面した穏やかな港で、アジやクロダイが楽しめる。周辺の磯場ではメジナも狙える好漁場。",
    limitedAccess: true,
  },
  // 能登・小木港
  "noto-ogi-kou-ishikawa": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で小木港の東・西・北・南・本小木の各防波堤を立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。県によると、2026年12月時点も九十九湾側の物揚場で復旧工事が続いています。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.pref.ishikawa.lg.jp/suisanka/notohantoujishin/documents/fukkyu_261214.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※小木港の防波堤は、地震の被害で国が立入禁止としていました（2024年2月時点）。復旧工事も続いています。防波堤には入らず、看板と工事の囲いに従ってください。能登町のイカ釣り基地として有名な港。イカの駅も近い。",
    limitedAccess: true,
  },
  // 能登・九十九湾
  "noto-tsukumo-wan": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で九十九湾にある小木港の越坂防波堤を立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。県によると、2026年12月時点も九十九湾の物揚場で復旧工事が続いています。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.pref.ishikawa.lg.jp/suisanka/notohantoujishin/documents/fukkyu_261214.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※九十九湾の越坂防波堤は、地震の被害で国が立入禁止としていました（2024年2月時点）。物揚場の復旧工事も続いています。防波堤と工事の区域には入らないでください。能登町にあるリアス式海岸の入り江。日本百景に数えられる美しい湾で、穏やかな海面からアジやクロダイが狙える。グラスボートでも有名。",
    limitedAccess: true,
  },
  // 羽咋・滝港
  "hakui-taki-kou-ishikawa": {
    fishingBan: {
      scope: "partial",
      reason: "羽咋市の滝港にある石川県滝港マリーナは、利用のきまりで、マリーナ内での釣りと遊泳を禁止しています。マリーナの外の堤防については、公式の案内に記載が見つかりませんでした。",
      sourceUrls: ["https://takikou.marina.projectdo.jp/rules.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※滝港マリーナの中は釣り禁止です（マリーナの利用のきまり）。マリーナの外で釣る場合も、立入禁止の看板や工事の囲いがないかを現地で確かめてください。羽咋市にある小さな漁港。",
  },
  // 滝港
  "taki-kou-a9": {
    fishingBan: {
      scope: "partial",
      reason: "羽咋市の滝港にある石川県滝港マリーナは、利用のきまりで、マリーナ内での釣りと遊泳を禁止しています。マリーナの外の堤防については、公式の案内に記載が見つかりませんでした。",
      sourceUrls: ["https://takikou.marina.projectdo.jp/rules.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※滝港マリーナの中は釣り禁止です（マリーナの利用のきまり）。マリーナの外で釣る場合も、立入禁止の看板や工事の囲いがないかを現地で確かめてください。志賀町の能登半島外浦に面した小港。外海の潮通しが良くキジハタの実績が高い。テトラ帯ではカサゴやメバルも安定して釣れる。",
  },
  // 門前・黒島漁港
  "monzen-kuroshima-gyokou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "石川県は、能登半島地震で被災した黒島漁港を「利用不可」の漁港としています（2026年3月31日時点）。県内69の漁港のうち、利用できないとされているのは黒島を含む3つです。釣り禁止や立入禁止とまでは書かれていません。",
      sourceUrls: ["https://www.pref.ishikawa.lg.jp/suisanka/notohantoujishin/documents/fukkyu_261214.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※黒島漁港は地震の被害で、石川県が「利用不可」としています（2026年3月末時点）。立入禁止の表示や工事の範囲は公表が見つかりません。出かける前に輪島市か県に確かめてください。輪島市門前町の漁港。",
  },
  // 金沢・金石港
  "kanazawa-kanaiwa-kou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "石川県金沢港湾事務所は、転落などの危険があるため、金沢港の防波堤への立ち入りを禁止しています。金石西防波堤は、県の施設一覧で金沢港の防波堤に入っています。",
      sourceUrls: ["https://www.pref.ishikawa.lg.jp/kanazawakouwan/p04a.html", "https://www.pref.ishikawa.lg.jp/kanazawakouwan/p01c.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※金石西防波堤を含む金沢港の防波堤は立入禁止です（石川県）。防波堤には入らず、港の中でも立入禁止の看板や漁の作業の場所を避けてください。金沢市内からアクセスしやすい港で、アジのサビキ釣りやシーバスのルアーが楽しめる。",
    limitedAccess: true,
  },
  // 輪島・舳倉島航路堤防
  "wajima-hegura-kouro-teirou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、能登半島地震の被害で輪島港の第一・第四・第五防波堤や波除堤を立入禁止施設として示していました（2024年2月2日時点）。立入禁止の標識がある防波堤も同じ扱いです。釣り場の名前がどの防波堤を指すかは、はっきりしません。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/001721724.pdf", "https://www.pref.ishikawa.lg.jp/suisanka/notohantoujishin/documents/fukkyu_261214.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※輪島港の防波堤は、地震の被害で国が立入禁止としていました（2024年2月時点）。解除の公表は見つかっていません。防波堤には入らないでください。輪島港の舳倉島航路発着場周辺にある大型防波堤。外海に面しており、9月〜1月はルアーで狙うブリの青物シーズンが本番を迎える。4月〜10月は投げ釣りでマダイの実績もあり、いずれも朝マヅメが勝負どころ。料金は無料で、輪島港内に駐車場があるほかトイレ・コンビニも近く設備面は良好。のと里山海道穴水ICから車で約30分。足場の広い堤防で、大物狙いと数釣りの両方が楽しめる中級者向けポイント。",
    limitedAccess: true,
  },
  // 金沢港大野からくり記念館前
  "kanazawa-ko-ohno": {
    fishingLimit: {
      label: "防護柵の外側と防波堤は立入禁止",
      reason: "石川県金沢港湾事務所は、大野地区の釣り護岸を釣り施設として案内していますが、防護柵の外側は立入禁止としています。すぐ沖へ延びる西防波堤を含め、金沢港の防波堤も立入禁止です。",
      sourceUrls: ["https://www.pref.ishikawa.lg.jp/kanazawakouwan/p05b.html", "https://www.pref.ishikawa.lg.jp/kanazawakouwan/p04a.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 金沢港 大野埠頭
  "kanazawa-ko-ono-futo": {
    fishingLimit: {
      label: "そばの防波堤は立入禁止",
      reason: "石川県金沢港湾事務所は、転落などの危険があるため、金沢港の防波堤への立ち入りを禁止しています。大野埠頭のそばの防波堤にも入れません。県が釣り施設として案内しているのは、大野地区の釣り護岸と大浜地区のふれあい広場です。",
      sourceUrls: ["https://www.pref.ishikawa.lg.jp/kanazawakouwan/p04a.html", "https://www.pref.ishikawa.lg.jp/kanazawakouwan/p05b.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 金沢・大野からくり記念館前
  "kanazawa-ohno-kaigan": {
    fishingLimit: {
      label: "防護柵の外側と防波堤は立入禁止",
      reason: "石川県金沢港湾事務所は、大野地区の釣り護岸を釣り施設として案内していますが、防護柵の外側は立入禁止としています。すぐ沖へ延びる西防波堤を含め、金沢港の防波堤も立入禁止です。",
      sourceUrls: ["https://www.pref.ishikawa.lg.jp/kanazawakouwan/p05b.html", "https://www.pref.ishikawa.lg.jp/kanazawakouwan/p04a.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
