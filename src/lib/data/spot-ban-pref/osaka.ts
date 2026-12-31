import type { PrefBanEntry } from "./types";

/** 大阪府。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/osaka.md */
const CONFIRMED = "2026-12-31";

export const OSAKA_ENTRIES: Record<string, PrefBanEntry> = {
  // 鶴浜地区護岸
  "tsuruhama-gogan": {
    fishingBan: {
      scope: "full",
      reason: "大阪港湾局は、大正区鶴町にある鶴浜地区の北側護岸・南側護岸・西側護岸と、鶴浜通船だまりの北波除堤を、大阪市港湾施設条例にもとづく立入禁止区域に指定しています。鶴浜地区の護岸は3つとも全体が対象で、釣りはできません。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "大阪市大正区の鶴町にある、埋立地の鶴浜地区を囲む護岸。大阪港湾局が条例にもとづく立入禁止区域に指定していて、北側・南側・西側の護岸はどれも立ち入れず、釣りはできない。転落などの危険があるため護岸には入らず、大阪南港魚つり園など、釣りが認められている場所を選んでほしい。",
  },
  // 泉大津・汐見埠頭
  "izumiotsu-shiomi": {
    fishingBan: {
      scope: "partial",
      reason: "大阪府は港湾施設条例にもとづき、汐見埠頭の2号から6号までの岸壁と関連施設を、保安のための立入制限区域に指定しています。関係者以外は入れません。釣りサイトでは、夜8時から朝5時まで埠頭への立ち入りが閉鎖されるとされています。",
      sourceUrls: ["https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html", "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html", "https://jpcmap.com/fishing/map/osaka/senshu/shiomi-wharf"],
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "夜8時から朝5時は閉鎖との情報",
      forbidden: ["night"],
      reason: "釣りサイトでは、夜8時から朝5時まで汐見埠頭への立ち入りが閉鎖されるとされています。公式の公表は確認できていません。",
      sourceUrls: ["https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html", "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html", "https://jpcmap.com/fishing/map/osaka/senshu/shiomi-wharf"],
      confirmedAt: CONFIRMED,
    },
    description: "※汐見2号から6号の岸壁は関係者以外立入禁止です（大阪府）。夜8時から朝5時までは埠頭が閉鎖されて立入禁止との情報もあります。フェンスの先や荷役中の岸壁には入らず、現地の看板に従ってください。泉大津市の汐見埠頭です。",
    limitedAccess: true,
  },
  // 泉南・樽井漁港
  "sennan-tarui": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、樽井漁港では、外海側のテトラ帯がある護岸と、漁港内の岸壁に立入禁止の看板があります。となりの海水浴場タルイサザンビーチは釣り禁止とされています。くわしい範囲と、大阪府や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://ameblo.jp/salt-angler1990/entry-12622272922.html", "https://jpcmap.com/fishing/map/osaka/senshu/tarui-fishing-port", "https://fishingnavi-kansai.com/osaka-fishing-navi-taruiport/"],
      sourceNote: "釣りサイト3件（日付の記載がないもの）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※外海側の護岸と漁港内の岸壁に、立入禁止の看板があるとの情報があります（公式の公表は未確認）。となりのサザンビーチは釣り禁止とされます。看板のない場所か現地で確かめてください。りんくうタウン近くの漁港。関西空港の対岸に位置。",
    limitedAccess: true,
  },
  // 南港大橋下（フェリーターミナル横）
  "nanko-ohashi": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、この周辺の南港中1丁目の護岸、南港西護岸、南港南ふ頭の北護岸と東護岸の一部などを、条例にもとづく立入禁止区域に指定しています。フェリーが着く岸壁など、船の係留や荷役に使う場所も関係者以外は入れません。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※南港大橋のまわりの護岸は、多くが立入禁止区域です（大阪港湾局）。船の係留や荷役に使う岸壁も関係者以外立入禁止です。入れる範囲は市の位置図と現地の看板で確かめてください。フェリーターミナル横のポイント。橋脚とフェリーの水流で魚が集まりやすい。",
    limitedAccess: true,
  },
  // 汐見埠頭 砂上げ場
  "shiomi-wharf": {
    fishingBan: {
      scope: "partial",
      reason: "大阪府は港湾施設条例にもとづき、汐見埠頭の2号から6号までの岸壁と関連施設を、保安のための立入制限区域に指定しています。関係者以外は入れません。釣りサイトでは、夜8時から朝5時まで埠頭への立ち入りが閉鎖されるとされています。",
      sourceUrls: ["https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html", "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html", "https://jpcmap.com/fishing/map/osaka/senshu/shiomi-wharf"],
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "夜8時から朝5時は閉鎖との情報",
      forbidden: ["night"],
      reason: "釣りサイトでは、夜8時から朝5時まで汐見埠頭への立ち入りが閉鎖されるとされています。公式の公表は確認できていません。",
      sourceUrls: ["https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html", "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html", "https://jpcmap.com/fishing/map/osaka/senshu/shiomi-wharf"],
      confirmedAt: CONFIRMED,
    },
    description: "※汐見2号から6号の岸壁は関係者以外立入禁止です（大阪府）。夜8時から朝5時までは埠頭が閉鎖されて立入禁止との情報もあります。フェンスの先や荷役中の岸壁には入らず、現地の看板に従ってください。大阪府泉大津市汐見町106にある場所です。",
    limitedAccess: true,
  },
  // 小島漁港
  "kojima-port-osaka": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、小島漁港は防波堤の大半が立入禁止です。立入禁止の表示がある岸壁や作業場所でも釣りはできません。ヌカを使う紀州釣りは、漁港と漁協の管理区域で禁止とする記事もあります。町や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba.info/spot/502", "https://jpcmap.com/fishing/map/osaka/senshu/kojima-fishing-port", "https://www.tsurisoku.com/news/35503/"],
      sourceNote: "釣りサイト2件（うち1件は2025年10月更新）と釣り雑誌の記事（2021年）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※防波堤の大半は立入禁止との情報があります（公式の公表は未確認）。立入禁止の表示がある岸壁や作業場所も避け、釣れる範囲と協力金は現地の看板や係の案内で確かめてください。漁港周辺に駐車スペースは少数で、トイレはないため事前に準備を。多奈川駅からバス約10分。漁港関係者の作業を優先し、係留ロープ周りは避けること。",
    limitedAccess: true,
  },
  // 泉佐野食品コンビナート
  "izumisano-combinat": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、泉佐野食品コンビナートでは、以前の主な釣り場だった「ドラム缶」と呼ばれる護岸と、沖に面したテトラ帯の全体が立入禁止です。入口の角はフェンスで閉じられています。泉佐野市や企業の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kinki/oosaka/conb/", "https://jpcmap.com/fishing/map/osaka/senshu/food-complex", "https://ameblo.jp/salt-angler1990/entry-12621764735.html"],
      sourceNote: "釣りサイト3件（うち1件は2026年9月更新）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※ドラム缶と呼ばれる護岸と、沖向きのテトラ帯は立入禁止との情報があります（公式の公表は未確認）。フェンスや看板の先、企業の敷地には入らず、範囲は現地で確かめてください。泉佐野市の岸壁。関空も近い。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 泉大津人工島
  "izumiotsu-jinkoutou": {
    fishingBan: {
      scope: "partial",
      reason: "大阪府は、泉大津フェニックスの処分場と事業地を関係者以外立入厳禁とし、釣りの目的で柵を越えて入る人がいるとして、やめるよう呼びかけています。夕凪1号岸壁と関連施設も、保安のための立入制限区域です。",
      sourceUrls: ["https://www.pref.osaka.lg.jp/o150010010/kowan/keepout/index.html", "https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html", "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※泉大津フェニックスの処分場・事業地と夕凪1号岸壁は関係者以外立入禁止です（大阪府）。釣りができるのは柵の外の一部だけなので、フェンスや看板の先には入らないでください。大阪府泉大津市小津島町にある場所です。",
    limitedAccess: true,
  },
  // 深日港
  "fuke-kou-osaka": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、深日港では、港内の北側にある岸壁の北の端から東が立入禁止で、船が停泊している場所にも入れないとされています。くわしい範囲は現地の掲示に従うよう案内されています。大阪府や町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishingnavi-kansai.com/osaka-fishing-navi-fukeport/", "https://tsuriba.info/spot/483", "https://jpcmap.com/fishing/map/osaka/senshu/fuke-port"],
      sourceNote: "釣りサイト3件（うち1件は2025年10月更新）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※港内北側の岸壁の北端から東と、船の停泊場所は立入禁止との情報があります（公式の公表は未確認）。柵や看板の先には入らず、範囲は現地の掲示で確かめてください。岬町にある小さな漁港。淡路島へのフェリーが発着する。",
    limitedAccess: true,
  },
  // 泉佐野漁港
  "izumisano-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、泉佐野漁港では、漁港の中とヨットハーバーの中が釣り禁止・立入禁止で、釣りができるのは南西側の護岸の一部だけとされています。港の防波堤も大半が立入禁止とされます。漁協や大阪府の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishingnavi-kansai.com/osaka-fishing-navi-izumisanoport/", "https://ameblo.jp/salt-angler1990/entry-12621852954.html"],
      sourceNote: "釣りサイト2件（2025年4月更新と、日付の記載がないもの）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※漁港内とヨットハーバー内、防波堤の大半は釣り禁止・立入禁止との情報があります（公式の公表は未確認）。釣れるのは南西側の護岸の一部だけとされるので、現地の看板で確かめてください。大阪府泉佐野市新浜町にある場所です。",
    limitedAccess: true,
  },
  // 南港
  "nanko-tsuri": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、南港の北防波堤・西護岸・東護岸・南護岸・南港中1丁目の護岸など多くの場所を、条例にもとづく立入禁止区域に指定しています。船の係留や荷役をしている岸壁も、関係者以外は立ち入れません。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※南港の護岸と岸壁の多くは立入禁止です（大阪港湾局）。釣りは大阪南港魚つり園や、立入禁止としない区域だけにしてください。範囲は市の位置図と現地の看板で確かめられます。大阪市住之江区の南港にある岸壁です。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 大阪北港ヨットハーバー護岸
  "osaka-hokko-yacht-gogan": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、此花区の北港緑地2丁目と北港白津2丁目に続く舞洲地区の護岸の多くと、向かいの常吉防波堤の一部を、条例にもとづく立入禁止区域に指定しています。北東側の護岸で立入禁止としないのは、一部の区間だけです。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※北港白津から舞洲にかけての護岸は、大部分が立入禁止区域です（大阪港湾局）。入れるのは位置図で示された一部の区間だけなので、市の位置図と現地の看板で確かめてください。此花区の北港エリアにある護岸。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 大阪南港フェリーターミナル裏
  "osaka-nanko-ferry-ura": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、船の係留や荷役作業をしている港湾施設への、関係者以外の立ち入りを禁止しています。フェリーが着く岸壁もこれに当たります。南港では、北防波堤や護岸の多くも条例にもとづく立入禁止区域に指定されています。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※フェリーが着く岸壁など、船の係留や荷役に使う場所は関係者以外立入禁止です。まわりの護岸にも立入禁止区域が多くあります。入れる範囲は市の位置図と現地の看板で確かめてください。南港のフェリーターミナル裏手の護岸。",
    limitedAccess: true,
  },
  // 泉佐野旧港
  "izumisano-kyukou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、泉佐野漁港では、漁港の中とヨットハーバーの中が釣り禁止・立入禁止で、釣りができるのは南西側の護岸の一部だけとされています。港の防波堤も大半が立入禁止とされます。漁協や大阪府の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishingnavi-kansai.com/osaka-fishing-navi-izumisanoport/", "https://ameblo.jp/salt-angler1990/entry-12621852954.html"],
      sourceNote: "釣りサイト2件（2025年4月更新と、日付の記載がないもの）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※漁港内とヨットハーバー内、防波堤の大半は釣り禁止・立入禁止との情報があります（公式の公表は未確認）。釣れるのは南西側の護岸の一部だけとされるので、現地の看板で確かめてください。関空の対岸にある歴史ある漁港。",
    limitedAccess: true,
  },
  // 尾崎漁港
  "ozaki-gyokou-k8": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、尾崎港では、赤い灯台のある波止の先端側がフェンスで仕切られ、立入禁止になっています。以前は先端から50メートルほどの区間が釣り場でした。市や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://pochasan.com/expedition-ozakikou/", "https://jpcmap.com/fishing/map/osaka/senshu/ozaki-port", "https://cat-land-fishing.jp/osaka-tsuri/"],
      sourceNote: "釣りサイト3件（2022年11月の現地写真つきの記事、2026年9月時点のまとめ、日付の記載がないもの）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※赤灯のある波止の先端側は、フェンスで閉じられ立入禁止との情報があります（公式の公表は未確認）。フェンスは越えず、手前の入れる場所だけにしてください。範囲は現地の看板で確かめられます。阪南市の小さな漁港。アクセスも良好。",
    limitedAccess: true,
  },
  // 大阪南港 かもめ大橋下
  "nanko-kamome-ohashi": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、かもめ大橋の東側に続く南港南護岸の全体と、西側の南港南ふ頭の東護岸・南護岸の一部を、条例にもとづく立入禁止区域に指定しています。位置図で立入禁止としない区域とされているのは、橋の西側の角の付近だけです。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※橋の東側に続く南港南護岸は全体が立入禁止、西側のふ頭の護岸も大部分が立入禁止です（大阪港湾局）。入れるのは橋の西側の一部だけなので、市の位置図と現地の看板で範囲を確かめてください。大阪府大阪市住之江区南港南にある場所です。",
    limitedAccess: true,
  },
  // 堺旧港 大浜埠頭
  "sakai-kyuko-ohama": {
    fishingBan: {
      scope: "partial",
      reason: "大阪府は港湾施設条例にもとづき、堺泉北港の大浜5号岸壁と関連施設を、保安のための立入制限区域に指定しています。釣りサイトでは、大浜埠頭の先端の東側も、陥没のおそれがあるため立ち入りが制限されているとされます。",
      sourceUrls: ["https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html", "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html", "https://fishingnavi-kansai.com/osaka-fishinnavi-sakai/"],
      confirmedAt: CONFIRMED,
    },
    description: "※大浜5号岸壁と関連施設は関係者以外立入禁止です（大阪府）。埠頭の先端の東側も立ち入りが制限されているとの情報があります。フェンスや看板の先には入らないでください。堺市の歴史ある港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 谷川漁港
  "tanigawa-gyokou-osaka": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、谷川漁港には立入禁止の場所があり、テトラ帯の一部が釣り禁止とされています。くわしい範囲は書かれておらず、現地の掲示に従うよう案内されています。町や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba.info/spot/484", "https://jpcmap.com/fishing/map/osaka/senshu/tanigawa-fishing-port"],
      sourceNote: "釣りサイト2件（うち1件は2025年10月更新）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※立入禁止の場所があり、テトラ帯の一部は釣り禁止との情報があります（公式の公表は未確認）。範囲がはっきりしないので、現地の掲示を確かめてから竿を出してください。小規模だが魚影が濃い。出かける前に、管理者の最新の案内も確かめておくと安心です。",
  },
  // 大阪南港サンセット広場
  "nanko-sunset-plaza": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、南港北1丁目と2丁目の護岸の一部、南港北ふ頭西護岸の一部、南港北防波堤を、条例にもとづく立入禁止区域に指定しています。市は、近くの海浜緑地でも、看板や路面で示した開放区域だけで釣りを認めています。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf", "https://www.city.osaka.lg.jp/seisakukikakushitsu/page/0000666979.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※南港北の護岸には立入禁止区域があり、海浜緑地で釣りができるのは表示のある開放区域だけです（大阪市）。範囲は市の位置図と現地の看板で確かめ、柵の外には出ないでください。大阪南港の北側に位置するサンセット広場は、その名の通り美しい夕日が楽しめるロケーション。都市部からのアクセスが良好で、仕事帰りの夕マヅメ釣行にも便利。",
    limitedAccess: true,
  },
  // 大阪北港ヨットハーバー
  "osaka-hokkou-yacht-k8": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、此花区常吉2丁目にある常吉防波堤の一部を、条例にもとづく立入禁止区域に指定しています。残りの部分は、渡船を使う場合に限り立入禁止としない区域です。荷役や係留に使う岸壁も、関係者以外は立ち入れません。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※常吉防波堤は陸に近い部分が立入禁止区域で、残りは渡船を使う場合だけ入れます（大阪港湾局）。荷役に使う岸壁も関係者以外立入禁止です。範囲は市の位置図と現地の看板で確かめてください。此花区にあるヨットハーバー周辺の護岸。",
    limitedAccess: true,
  },
  // 岸和田沖一文字
  "kishiwada-oki-ichimonji-k8": {
    fishingBan: {
      scope: "partial",
      reason: "沖一文字へ渡す岸和田渡船の案内図では、陸側にあるフェンスから先が立入禁止とされています。釣りができるのは、フェンスより沖の約600メートルの区間です。乗船中と釣りの間は、救命胴衣を必ず着ける決まりです。",
      sourceUrls: ["https://kishiwadatosen.com/wp-content/themes/def_sp/img/map.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※沖一文字は、陸側のフェンスから先が立入禁止です（岸和田渡船の案内図）。渡船で渡れる沖側の区間だけで釣り、フェンスは越えないでください。救命胴衣の着用が必要です。大阪府岸和田市（沖合）にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 泉南里海公園
  "sennan-satoumi-park-k8": {
    fishingBan: {
      scope: "partial",
      reason: "大阪府の管理マニュアルによると、せんなん里海公園のさとうみ磯浜（タイドプールと外海部分）はふだん立入禁止で、使えるのは決められた場合だけです。説明を受けた人の釣りも磯釣りだけが認められ、投げ釣りは禁止されています。",
      sourceUrls: ["https://www.pref.osaka.lg.jp/documents/11573/sennankouen20kanrimanual20honpen.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※さとうみ磯浜はふだん立入禁止で、説明を受けた人の磯釣りだけが認められ、投げ釣りは禁止です（大阪府）。ほかの浜や護岸の扱いは、管理事務所か現地の看板で確かめてください。大阪湾に面した海浜公園です。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 忠岡・高場テトラ帯
  "tadaoka-takaba-tetra-a9": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトや釣具情報によると、忠岡テラスと高場は施設の老朽化で安全を保てないため、2023年3月31日に入口の柵から閉鎖され、立入禁止になりました。2026年に更新された案内でも立入禁止とされています。町や大阪府の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurineta.69moons.com/fishing-point-tadaokatakaba/", "https://uosoku.com/home/kinki/oosaka/tadaokam/", "https://jpcmap.com/fishing/map/osaka/senshu/tadaoka-takaba"],
      sourceNote: "釣りサイト3件（2023年3月の閉鎖の記述と、2026年11月・12月更新の記述）。公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※この護岸は2023年3月31日から入口の柵で閉鎖され、全体が立入禁止・釣り禁止との情報があります。再開の案内は見つかっていません。範囲は現地の看板で確かめ、柵の先には入らないでください。忠岡町の臨海部にある、テトラ帯のある護岸です。",
    limitedAccess: true,
  },
  // 大阪南港・フェリーターミナル付近
  "osaka-nankou-ferry-a9": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、船の係留や荷役作業をしている港湾施設への、関係者以外の立ち入りを禁止しています。フェリーが着く岸壁もこれに当たります。南港では、北防波堤や護岸の多くも条例にもとづく立入禁止区域に指定されています。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※フェリーが着く岸壁など、船の係留や荷役に使う場所は関係者以外立入禁止です。まわりの護岸にも立入禁止区域が多くあります。入れる範囲は市の位置図と現地の看板で確かめてください。大阪府大阪市住之江区南港にある場所です。",
    limitedAccess: true,
  },
  // 忠岡テラス護岸
  "tadaoka-terrace-gogan-a10": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトや釣具情報によると、忠岡テラスと高場は施設の老朽化で安全を保てないため、2023年3月31日に入口の柵から閉鎖され、立入禁止になりました。2026年に更新された案内でも立入禁止とされています。町や大阪府の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurineta.69moons.com/fishing-point-tadaokatakaba/", "https://uosoku.com/home/kinki/oosaka/tadaokam/", "https://jpcmap.com/fishing/map/osaka/senshu/tadaoka-takaba"],
      sourceNote: "釣りサイト3件（2023年3月の閉鎖の記述と、2026年11月・12月更新の記述）。公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※この護岸は2023年3月31日から入口の柵で閉鎖され、全体が立入禁止・釣り禁止との情報があります。再開の案内は見つかっていません。範囲は現地の看板で確かめ、柵の先には入らないでください。忠岡町の臨海工業地帯にある護岸です。",
    limitedAccess: true,
  },
  // 泉佐野食品コンビナート護岸
  "izumisano-food-combinat-a10": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、泉佐野食品コンビナートでは、以前の主な釣り場だった「ドラム缶」と呼ばれる護岸と、沖に面したテトラ帯の全体が立入禁止です。入口の角はフェンスで閉じられています。泉佐野市や企業の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kinki/oosaka/conb/", "https://jpcmap.com/fishing/map/osaka/senshu/food-complex", "https://ameblo.jp/salt-angler1990/entry-12621764735.html"],
      sourceNote: "釣りサイト3件（うち1件は2026年9月更新）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※ドラム缶と呼ばれる護岸と、沖向きのテトラ帯は立入禁止との情報があります（公式の公表は未確認）。フェンスや看板の先、企業の敷地には入らず、範囲は現地で確かめてください。泉佐野市の工業地帯にある広い護岸。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 忠岡高場護岸
  "tadaoka-takaba-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトや釣具情報によると、忠岡テラスと高場は施設の老朽化で安全を保てないため、2023年3月31日に入口の柵から閉鎖され、立入禁止になりました。2026年に更新された案内でも立入禁止とされています。町や大阪府の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurineta.69moons.com/fishing-point-tadaokatakaba/", "https://uosoku.com/home/kinki/oosaka/tadaokam/", "https://jpcmap.com/fishing/map/osaka/senshu/tadaoka-takaba"],
      sourceNote: "釣りサイト3件（2023年3月の閉鎖の記述と、2026年11月・12月更新の記述）。公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※この護岸は2023年3月31日から入口の柵で閉鎖され、全体が立入禁止・釣り禁止との情報があります。再開の案内は見つかっていません。範囲は現地の看板で確かめ、柵の先には入らないでください。忠岡町の工場地帯沿いの護岸。",
    limitedAccess: true,
  },
  // 石津漁港
  "ishizu-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、石津漁港は釣り人と漁業関係者のトラブルがあり、港の全体が釣り禁止・立入禁止になっているとされています。2026年に更新された案内でも釣り禁止とされています。堺市や漁協の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://jpcmap.com/fishing/map/osaka/senshu/ishizu-fishing-port", "https://uosoku.com/home/kinki/oosaka/ishiddug/", "https://tsuriyoho.com/regulations/osaka"],
      sourceNote: "釣りサイト3件（うち1件は2026年9月更新）。堺市・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※石津漁港は、港の全体が釣り禁止・立入禁止との情報があります（公式の公表は未確認）。港内では釣りをせず、範囲は現地の看板や漁協の案内で確かめてください。堺市西区の小規模な漁港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 此花区常吉護岸
  "konohana-tsuneyoshi-gogan-a13": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、此花区常吉2丁目にある常吉防波堤の一部を、条例にもとづく立入禁止区域に指定しています。残りの部分は、渡船を使う場合に限り立入禁止としない区域です。荷役や係留に使う岸壁も、関係者以外は立ち入れません。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://www.city.osaka.lg.jp/port/cmsfiles/contents/0000062/62374/R808itizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※常吉防波堤は陸に近い部分が立入禁止区域で、残りは渡船を使う場合だけ入れます（大阪港湾局）。荷役に使う岸壁も関係者以外立入禁止です。範囲は市の位置図と現地の看板で確かめてください。大阪市此花区の工業地帯にある護岸。",
    limitedAccess: true,
  },
  // 忠岡テラス
  "tadaoka-terrace": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトや釣具情報によると、忠岡テラスと高場は施設の老朽化で安全を保てないため、2023年3月31日に入口の柵から閉鎖され、立入禁止になりました。2026年に更新された案内でも立入禁止とされています。町や大阪府の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurineta.69moons.com/fishing-point-tadaokatakaba/", "https://uosoku.com/home/kinki/oosaka/tadaokam/", "https://jpcmap.com/fishing/map/osaka/senshu/tadaoka-takaba"],
      sourceNote: "釣りサイト3件（2023年3月の閉鎖の記述と、2026年11月・12月更新の記述）。公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※この護岸は2023年3月31日から入口の柵で閉鎖され、全体が立入禁止・釣り禁止との情報があります。再開の案内は見つかっていません。範囲は現地の看板で確かめ、柵の先には入らないでください。忠岡町の臨海部にある護岸です。",
    limitedAccess: true,
  },
  // 堺浜海釣りテラス
  "sakai-hama-fishing": {
    fishingLimit: {
      label: "投げ釣りとまき餌は禁止（9時〜17時）",
      forbidden: ["casting", "chum", "night"],
      reason: "堺市は、海釣りテラスでの投げ釣りとまき餌（サビキを除く）を禁止しています。開場は午前9時から午後5時までで、夏の土日祝は午前7時から午後7時までです。海とのふれあい広場では、テラス以外での釣りはできません。",
      sourceUrls: ["https://www.city.sakai.lg.jp/shisei/toshi/rinkai/umifureai/umizuriterasu.html"],
      confirmedAt: CONFIRMED,
    },
    description: "堺市の海沿いに整備された釣りテラス。シーバスやタチウオも人気。投げ釣りとまき餌は禁止（9時〜17時）。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
    methods: { aji: "" },
  },
  // 海上釣堀・岬
  "osaka-misaki-fuke-kaijo-tsuribori-misaki": {
    fishingLimit: {
      label: "ルアー釣り・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "施設の案内では、まき餌、紀州だんご、複数の針、疑似餌、ルアーなどの使用が禁止されています。竿は一人一本、針は一本に決められています。集魚効果のある団子も使えません。",
      sourceUrls: ["https://www.osaka-misaki.com/guide/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 泉南フィッシング・パーク SAZAN
  "osaka-sennan-sazan-fishing-park": {
    fishingLimit: {
      label: "ルアー釣り・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "樽井漁業協同組合が運営する海上釣り堀で、公式の案内では、まき餌、サビキ、2本針、ルアー、紀州釣りが禁止されています。竿は一人一本で、持ち込みは3.5メートルまでです。",
      sourceUrls: ["https://www.sazanfisher.com/beginner/"],
      confirmedAt: CONFIRMED,
    },
    description: "樽井漁港内にある樽井漁業協同組合の海上釣り堀。マダイやブリ・ヒラマサなどの青物に加え、シマアジ、クエ、マハタ、トラフグ、ヒラメなど放流魚の種類が多い。釣りは朝7時から昼過ぎまでで、夏の土日祝には夕方のナイターコースもある。釣った魚は持ち帰れ、締めは無料で行ってくれる。ルアー釣り・まき餌は禁止です。",
  },
};
