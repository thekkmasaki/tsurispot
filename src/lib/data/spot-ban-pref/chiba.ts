import type { PrefBanEntry } from "./types";

/** 千葉県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/chiba.md */
const CONFIRMED = "2026-12-31";

export const CHIBA_ENTRIES: Record<string, PrefBanEntry> = {
  // 片貝漁港
  "katakai-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "片貝漁港の南新堤（新しい堤防）は、折れ曲がった先が立入禁止だと複数の釣りサイトが伝えています。途中にも進入禁止の掲示が出る場合があるとされます。千葉県・九十九里町の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/katagaibeach.html", "https://tokyo360photo.com/katakai-fishing-port", "https://higashimaru.net/kujukuri-fishing/", "https://a-libertyblog.com/katakai-gyokou-tsuriba-guide/"],
      sourceNote: "釣りサイト4件（2022年6月〜2026年10月）。千葉県・九十九里町の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※南新堤は陸から約150mの曲がり角から先が立入禁止とされています。掲示や柵の手前で釣りをし、漁船の係留場所やサーファーの近くでは竿を出さないでください。九十九里浜のほぼ中央、作田川河口に位置する大型漁港。海の駅九十九里が隣接し地魚グルメも楽しめる。",
    limitedAccess: true,
  },
  // 川津港
  "kawatsu-port-chiba": {
    fishingBan: {
      scope: "partial",
      reason: "川津港では、海に向かって右側の長い堤防（約370m）が途中から立入禁止だと、釣りサイト2件が伝えています。勝浦市・漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-on-search.jp/fishing-spot/kawadu-harbor/", "https://bonjourphoto.yokohama/katuura-kawatsu.html"],
      sourceNote: "釣りサイト2件（2025年1月、2026年）。勝浦市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※右側の長い堤防は途中から先が立入禁止とされています。堤防の先端まで行ける前提で計画せず、柵や看板の手前で釣りをしてください。5〜11月はサビキ釣りでアジ、9〜12月はルアーでカマス、同時期のエギングはアオリイカの実績が高い。港周辺に無料の駐車スペースがあるが、立入禁止区域の表示と外洋側の波には注意したい。",
    limitedAccess: true,
  },
  // 千葉港中央埠頭
  "chiba-port-chuo-futo": {
    fishingBan: {
      scope: "partial",
      reason: "千葉港の千葉中央ふ頭では、A〜Hの各岸壁が国際船の保安のための制限区域として千葉県の一覧に載っています。ふ頭の岸壁がどこでも釣り場になるわけではなく、フェンスや看板のある所には入れません。",
      sourceUrls: ["https://www.pref.chiba.lg.jp/kouwan/hoantaisaku/suiiki.html", "https://jpcmap.com/fishing/map/chiba/tokyowan/chiba-port-park", "https://hama-angler.com/archives/35039"],
      sourceNote: "岸壁が制限区域であることは千葉県の公式。釣りができる護岸の範囲は釣りサイト2件（2026年時点）で、公式の案内は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※中央ふ頭のA〜H岸壁は、保安のための制限区域で立入禁止です。釣りができるのはポートパーク側の柵のある護岸などに限られるとされます。フェンスの内側に入らず、現地の表示を確かめてください。千葉市の中央区にあるふ頭です。釣りができる護岸では、ハゼやシーバスが狙えます。",
    limitedAccess: true,
  },
  // 検見川浜突堤
  "kemigawahama-tottei": {
    fishingBan: {
      scope: "partial",
      reason: "検見川の浜の突堤は、老朽化などのため沖側や一部の突堤が柵で閉鎖され、立入禁止・釣り禁止だと複数の釣りサイトが伝えています。2026年6月には、入れる範囲が広がったとの口コミもあります。千葉県は2023年10月の案内で、3基の突堤に絶対に立ち入らないよう求めていましたが、そのページは2027年1月1日に開けなくなっており、いまの扱いは公式に確かめられていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/chiba/chiba/kemi/", "https://jpcmap.com/fishing/map/chiba/tokyowan/kemigawahama-jetty", "https://fish-on-search.jp/feature/tsuriba/close/", "https://bonjourphoto.yokohama/kemihawa-tottei.html"],
      sourceNote: "釣りサイト4件（2025年1月〜2026年10月更新）。どの突堤が閉鎖中かは記述が分かれます。千葉県・千葉市の公式の公表は確認できていません",
      confirmedAt: "2027-01-01",
    },
    description: "※突堤の沖側や一部の突堤は柵があり立入禁止とされています。柵の手前でも、釣りを認める公式の案内は確かめられていません。入れる範囲は年によって変わるため、現地の柵と看板に従ってください。冬はカレイの投げ釣りも実績あり。",
    limitedAccess: true,
  },
  // 千倉漁港
  "chikura-gyoko6": {
    fishingBan: {
      scope: "partial",
      reason: "千倉漁港では、白灯台のある中央の堤防と漁協の建物がある護岸が立入禁止だと、釣りサイトが伝えています。堤防の外海側は、あま漁のため5月1日〜9月15日は釣り禁止とされます。千葉県・南房総市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/chikurahedatefishingport/", "https://fun-fishing365.com/%E5%8D%83%E5%80%89%E6%B8%AF%E3%81%AE%E3%82%A2%E3%82%B8%E3%83%B3%E3%82%B0%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%E5%AE%8C%E5%85%A8%E3%82%AC%E3%82%A4%E3%83%89%EF%BC%81%E5%A4%95%E3%83%9E%E3%82%BA%E3%83%A1/", "https://chiba.turihiroba.com/turiba/tibatikurakouhedatekou.html", "https://uosoku.com/home/kanto/chiba/awa/tikura/"],
      sourceNote: "釣りサイト4件（2025年〜2026年10月更新、1件は日付不明）。千葉県・南房総市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※中央の白灯台の堤防と漁協前の護岸、平舘側の沖堤防は入れないとされます。外海側は5月1日〜9月15日が釣り禁止です。両脇の広い護岸は釣りができるとの情報ですが、現地の看板を確かめてください。南房総市千倉町にある、外房の漁港です。アジやメジナ、アオリイカなどが狙えます。磯はすべりやすいので気をつけてください。JR千倉駅から徒歩約15分です。",
    limitedAccess: true,
  },
  // 和田港
  "wada-port-chiba": {
    fishingBan: {
      scope: "partial",
      reason: "和田漁港では、約600mの長い沖側の堤防が立入禁止だと釣りサイトが伝えています。赤灯台の堤防にもフェンスと看板があるとされ、港内には釣り禁止の場所も多いとの情報です。千葉県・南房総市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-on-search.jp/fishing-spot/wada-fishing-harbor/", "https://tsuribaannai.com/nanboarea/", "https://tsuribaannai.com/wadafishingport/"],
      sourceNote: "釣りサイト2件（2024年6月、2025年1月）。どの堤防かは記述が分かれます。千葉県・南房総市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※沖側の長い堤防は立入禁止とされ、港内にも釣り禁止の場所が多いとの情報です。入り口付近の小さな堤防は釣りができるとされますが、現地の看板を確かめてください。南房総市和田にある漁港。サビキでアジ、イワシが安定して釣れるほか、エギングでアオリイカ、フカセでクロダイ・メジナも狙える。道の駅和田浦WA・O!が近く食事にも困らない。",
    limitedAccess: true,
  },
  // 和田漁港
  "wada-gyokou-chiba-a12": {
    fishingBan: {
      scope: "partial",
      reason: "和田漁港では、約600mの長い沖側の堤防が立入禁止だと釣りサイトが伝えています。赤灯台の堤防にもフェンスと看板があるとされ、港内には釣り禁止の場所も多いとの情報です。千葉県・南房総市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-on-search.jp/fishing-spot/wada-fishing-harbor/", "https://tsuribaannai.com/nanboarea/", "https://tsuribaannai.com/wadafishingport/"],
      sourceNote: "釣りサイト2件（2024年6月、2025年1月）。どの堤防かは記述が分かれます。千葉県・南房総市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※沖側の長い堤防は立入禁止とされ、港内にも釣り禁止の場所が多いとの情報です。入り口付近の小さな堤防は釣りができるとされますが、現地の看板を確かめてください。外房の和田浦に位置する漁港で、アジやカマスのサビキ釣りが好調。周辺にはクジラ料理の店もあり釣り旅にも好適。",
    limitedAccess: true,
  },
  // 富浦新港
  "tomiura-shinko": {
    fishingBan: {
      scope: "partial",
      reason: "富浦新港の西側の堤防は、根元にフェンスが設けられ、立入禁止・釣り禁止だと複数の釣りサイトが伝えています。東側の堤防は釣りができるとされてきましたが、2026年6月に注意書きが貼られたとの報告もあります。南房総市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/newtomiurafishingport/", "https://uosoku.com/home/kanto/chiba/awa/tomiurashin/", "https://fish-on-search.jp/fishing-spot/tomiura-new-harbor/", "https://ameblo.jp/me2f/entry-12970017140.html"],
      sourceNote: "釣りサイト3件とブログ1件（2026年3月〜8月）。南房総市・千葉県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※西側の長い堤防はフェンスで閉鎖され、釣り禁止とされています。東側も漁船が並ぶ内側は禁止で、2026年6月には新しい注意書きの報告があります。現地の掲示を確かめてください。南房総市富浦にある穏やかな漁港。クロダイのウキ釣りやダンゴ釣りの実績も高い。夏場はイナダなどの青物が回遊することもあり、ジギングファンにも注目されている。",
    limitedAccess: true,
  },
  // 岩井袋漁港
  "iwaibukuro-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "岩井袋港の外側（東側）の堤防は、老朽化で立入禁止の看板があると釣りサイトが伝えています。駐車できた場所も、釣り人の混雑で立入禁止になったとされます。鋸南町の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/chiba/awa/iwaibukuroko/", "https://bonjourphoto.yokohama/point-chiba4.html", "https://tsuribaannai.com/uchiboarea/"],
      sourceNote: "釣りサイト3件（2024年6月、2025年11月、2026年10月更新）。鋸南町・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※外側の堤防は立入禁止とされ、駐車場所も閉鎖されています。看板やロープのある場所には入らないでください。アオリイカの禁漁期間があるとの情報もあります。南房総市の小さな入り江にある静かな漁港。",
    limitedAccess: true,
  },
  // 浜荻漁港
  "hamaogi-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "浜荻漁港は、2024年春ごろから関係者以外立入禁止で釣りができないと、複数の釣りサイトとブログが伝えています。釣り人のマナーが原因とされます。千葉県・鴨川市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/chiba/soto/hamaogiko/", "https://ameblo.jp/k-saltman/entry-12849888739.html", "https://fish-on-search.jp/feature/tsuriba/close/"],
      sourceNote: "釣りサイト2件とブログ1件（2024年4月、2025年12月の口コミ、2026年10月更新）。千葉県・鴨川市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※浜荻漁港は、関係者以外立入禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。千葉県鴨川市浜荻にある小さな漁港です。",
    limitedAccess: true,
  },
  // 乙浜漁港
  "otohama-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "乙浜漁港で釣りができるのは、陸側の護岸の一部だけだと釣りサイトが伝えています（2026年5月の現地写真）。漁船のまわりは釣り禁止、奥の堤防と磯は立入禁止、陸側の小さな突堤はエギング禁止とされます。千葉県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/otohamafishingport/", "https://jpcmap.com/fishing/map/chiba/nanbou/otohama-port", "https://tsurinews.jp/146736/"],
      sourceNote: "釣りサイト2件（2026年5月更新、1件は日付不明）。車の進入規制は2021年1月に南部漁港事務所が取材に説明。今の区域の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※釣りができるのは、看板とバリケードで示された陸側の護岸の一部だけとされます。係留船のまわりは釣り禁止、奥の堤防は立入禁止です。必ず現地の看板で範囲を確かめてください。",
    limitedAccess: true,
  },
  // 御宿漁港
  "onjuku-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "御宿漁港の南側の堤防（白灯台側）は、途中にフェンスがあり、先端側は立入禁止だと複数の釣りサイトが伝えています。港内には釣り人向けのルールの掲示もあるとされます。御宿町の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/chiba/soto/onzyuku/", "https://tsuribaannai.com/onjyukufishport/", "https://fish-on-search.jp/fishing-spot/onjuku-fishing-harbor/"],
      sourceNote: "釣りサイト3件（2021年12月、2025年1月、2026年10月更新）。御宿町の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※南側の堤防（白灯台側）は途中のフェンスから先が立入禁止とされています。フェンスを越えず、港内では掲示された釣り人向けのルールに従ってください。童謡「月の沙漠」で有名な御宿町の漁港。",
    limitedAccess: true,
  },
  // 富津新港
  "futtsu-shinko6": {
    fishingBan: {
      scope: "partial",
      reason: "富津新港（木更津港の富津ふ頭）は立入禁止で、釣りができないと複数の釣りサイトが伝えています。千葉県木更津港湾事務所も、富津ふ頭へ入る道路は港湾関係者以外の車の進入を禁止していると案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/futtunewfishingport/", "https://tsuricast.jp/chiba/tokyobay/futtsu/futtsu-shinko", "https://uosoku.com/home/kanto/chiba/awa/fusin/", "https://kimitsu.net/%E4%BA%BA%E6%B0%97%E3%81%AE%E9%87%A3%E3%82%8A%E3%82%B9%E3%83%9D%E3%83%83%E3%83%88%E3%80%8C%E5%AF%8C%E6%B4%A5%E6%96%B0%E6%B8%AF%E3%80%8D%E3%81%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E3%81%AB%EF%BC%81/", "https://www.pref.chiba.lg.jp/cs-kisarazu-k/index.html"],
      sourceNote: "釣りサイト・地域サイト4件（2020年9月〜2026年10月）。県の公式で確認できたのは車の進入禁止までで、釣り禁止の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※富津新港は立入禁止との情報があります。富津ふ頭へ入る道路は、港の関係者以外の車は進入禁止です。釣りの扱いを示す公式の案内は見つかっていないので、現地の看板で確かめてください。東京湾に面した木更津港の富津ふ頭にあります。",
    limitedAccess: true,
  },
  // 大貫港
  "onuki-kou": {
    fishingBan: {
      scope: "partial",
      reason: "大貫港では、堤防の入り口に柵が立ち、堤防は立入禁止だと複数の釣りサイトが伝えています。港内の護岸も入れないとする記述（2022年）があります。港を管理する富津市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-on-search.jp/fishing-spot/onuki-harbor/", "https://jpcmap.com/fishing/map/chiba/uchibou/onuki-port", "https://bonjourphoto.yokohama/onuki-port-fishing.html", "https://fish-on-search.jp/feature/tsuriba/close/"],
      sourceNote: "釣りサイト3件（2022年6月ごろ、2025年1月、2026年）。富津市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※堤防は入り口に柵があり立入禁止とされています。港内も関係者以外は入れない可能性があります。隣の砂浜からの釣りは禁止されていないとの情報ですが、現地の看板を確かめてください。富津市の東京湾に面した漁港。潮干狩りでも有名なエリアで、ハゼやシーバスが通年で狙える身近な釣り場。",
    limitedAccess: true,
  },
  // 竹岡港
  "takeoka-port": {
    fishingBan: {
      scope: "partial",
      reason: "竹岡港では、漁港の入り口に漁業関係者以外の車の立入禁止と、関係者以外の立入禁止の看板があったと、2022年1月の現地報告が伝えています。立入禁止の区域が多いとする釣り場案内（2025年9月更新）もあります。",
      basis: "unofficial",
      sourceUrls: ["https://tsurikatsu.net/2022/02/%E5%8D%83%E8%91%89%E5%86%85%E6%88%BF%E3%81%AE%E8%8D%BB%E7%94%9F%E6%B8%AF%E3%81%AE%E7%A3%AF%E5%A0%B4%E3%81%A8%E9%80%B2%E5%85%A5%E7%A6%81%E6%AD%A2%E3%81%A8%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B/", "https://tsuriba.info/spot/228", "https://jimoharu.net/futtsu-kyonan-umizuri-spot-5kasho-2026/", "https://uosoku.com/home/kanto/chiba/awa/takeoka/"],
      sourceNote: "釣りサイト4件（2022年1月、2025年9月、2026年6月の口コミ、2026年10月更新）。富津市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※港内には関係者以外立入禁止の区域があります。車での乗り入れもできないとされます。看板のある場所には入らず、釣れる場所は現地の掲示で確かめてください。富津市竹岡にある内房の小さな漁港。竹岡式ラーメンで全国的に有名なエリアだが、釣り場としてもクロダイやメジナの実績が高い。",
    limitedAccess: true,
  },
  // 萩生港
  "hagyu-kou": {
    fishingBan: {
      scope: "partial",
      reason: "萩生港は全面的に釣り禁止だと、複数の釣りサイトが伝えています。無断駐車やゴミの問題が続き、2021年ごろに禁止になったとされます。港を管理する富津市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://jpcmap.com/fishing/map/chiba/uchibou/hagiu-port", "https://tsuricast.jp/chiba/uchibo/futtsu/hagio-ko-ban", "https://uosoku.com/home/kanto/chiba/awa/hagyuu/"],
      sourceNote: "釣りサイト3件（2021年2月の口コミ、2026年4月更新、2026年8月更新）。富津市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※萩生港は釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。富津市萩生にある小さな港です。",
    limitedAccess: true,
  },
  // 浜金谷港
  "hamakanaya-port": {
    fishingBan: {
      scope: "partial",
      reason: "金谷にある港のうち、フェリー港は釣り禁止、金谷漁港は港内や一部の堤防が立入禁止だと、複数の釣りサイトが伝えています。原因は漁具の盗難や破損とされます。富津市・千葉県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://jpcmap.com/fishing/map/chiba/uchibou/kanaya-fishing-port", "https://fish-on-search.jp/fishing-spot/kanaya-fishing-harbor/", "https://tsuricast.jp/chiba/uchibo/futtsu/kanaya-gyoko-ban", "https://fish-on-search.jp/feature/tsuriba/chiba/kanayaferry-close/", "https://uosoku.com/home/kanto/chiba/awa/kanayaf/"],
      sourceNote: "釣りサイト4件（2024年10月〜2026年10月）。富津市・千葉県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※漁港の港内や堤防の一部は立入禁止とされ、フェリー港側は釣り禁止です。入れる堤防があるとの情報もありますが、看板のある場所には入らず、現地の表示を確かめてください。金谷港の南側に位置する小さな漁港。メバル、カサゴなどの根魚が豊富で、夜釣りのメバリングが特に面白い。ちょい投げのシロギスやハゼも好ターゲット。",
    limitedAccess: true,
  },
  // 浜金谷港・南側
  "hamakanaya-minami-a9": {
    fishingBan: {
      scope: "partial",
      reason: "浜金谷港は、フェリー乗り場まわりに釣り禁止の看板があり、沖の堤防（通称トウフ）も老朽化で立入禁止だと、複数の釣りサイトが伝えています。千葉県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-on-search.jp/feature/tsuriba/chiba/kanayaferry-close/", "https://uosoku.com/home/kanto/chiba/awa/kanayaf/", "https://tsuribaannai.com/hamakanayafishingport/", "https://tsuricast.jp/chiba/uchibo/futtsu/hamakanaya-tofu-ban", "https://bosotown.com/archives/53969"],
      sourceNote: "釣りサイト4件（2023年11月〜2026年10月）。千葉県・富津市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※フェリー乗り場まわりと沖の堤防は釣り禁止・立入禁止とされています。南側でも、柵や看板のある場所には入らないでください。車の乗り入れもできないとされます。東京湾フェリーの乗り場に近い漁港です。",
    limitedAccess: true,
  },
  // 浜金谷堤防
  "hamakanaya-teirou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "浜金谷港の沖へ延びる堤防（通称トウフ）は、老朽化で立入禁止だと複数の釣りサイトが伝えています。フェリー乗り場まわりにも釣り禁止の看板があるとされます。千葉県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-on-search.jp/feature/tsuriba/chiba/kanayaferry-close/", "https://uosoku.com/home/kanto/chiba/awa/kanayaf/", "https://tsuribaannai.com/hamakanayafishingport/", "https://tsuricast.jp/chiba/uchibo/futtsu/hamakanaya-tofu-ban", "https://bosotown.com/archives/53969"],
      sourceNote: "釣りサイト4件（2023年11月〜2026年10月）。千葉県・富津市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※沖の堤防（通称トウフ）は立入禁止、フェリー乗り場まわりは釣り禁止とされています。柵や看板のある場所には入らず、竿を出せる場所は現地の表示で確かめてください。富津市金谷にある、東京湾に面した堤防です。JR浜金谷駅から徒歩約5分です。",
    limitedAccess: true,
  },
  // 金谷港（金谷漁港）
  "kanaya-ko": {
    fishingBan: {
      scope: "partial",
      reason: "東京湾フェリーが出る金谷の港は、フェリー乗り場まわりが釣り禁止だと複数の釣りサイトが伝えています。沖へ延びる堤防（通称トウフ）は老朽化で立入禁止とされ、2024年11月には構内で退去を促されたとの報告もあります。隣の金谷漁港も、港内は立入禁止との情報があります。",
      basis: "unofficial",
      sourceUrls: ["https://fish-on-search.jp/feature/tsuriba/chiba/kanayaferry-close/", "https://uosoku.com/home/kanto/chiba/awa/kanayaf/", "https://tsuribaannai.com/hamakanayafishingport/", "https://tsuricast.jp/chiba/uchibo/futtsu/hamakanaya-tofu-ban", "https://jpcmap.com/fishing/map/chiba/uchibou/kanaya-fishing-port", "https://fish-on-search.jp/fishing-spot/kanaya-fishing-harbor/", "https://tsuricast.jp/chiba/uchibo/futtsu/kanaya-gyoko-ban"],
      sourceNote: "釣りサイト5件（2023年11月〜2026年10月）。千葉県・富津市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※フェリー乗り場まわりと沖の堤防は釣り禁止・立入禁止とされています。隣の金谷漁港も堤防や港内に入れない所があります。看板のある場所には入らず、現地の表示を確かめてください。東京湾フェリーが発着する金谷港。サビキ釣りでアジやイワシ、投げ釣りでシロギスやカレイが狙える。フェリーで三浦半島からアクセスする釣り人も多い。",
    limitedAccess: true,
  },
  // 金谷港
  "kanaya-port": {
    fishingBan: {
      scope: "partial",
      reason: "東京湾フェリーが出る金谷の港は、フェリー乗り場まわりが釣り禁止だと複数の釣りサイトが伝えています。沖へ延びる堤防（通称トウフ）は老朽化で立入禁止とされ、2024年11月には構内で退去を促されたとの報告もあります。",
      basis: "unofficial",
      sourceUrls: ["https://fish-on-search.jp/feature/tsuriba/chiba/kanayaferry-close/", "https://uosoku.com/home/kanto/chiba/awa/kanayaf/", "https://tsuribaannai.com/hamakanayafishingport/", "https://tsuricast.jp/chiba/uchibo/futtsu/hamakanaya-tofu-ban"],
      sourceNote: "釣りサイト4件（2023年11月〜2026年10月）。千葉県・富津市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※フェリー乗り場のまわりと沖へ延びる堤防は、釣り禁止・立入禁止との情報があります。ほかの岸壁はサイトによって説明が違うので、現地の看板で確かめてください。東京湾フェリーが発着する内房の港です。鋸山ロープウェイの乗り場も近くにあります。",
    limitedAccess: true,
  },
  // 九十九里・片貝新堤防
  "kujukuri-katakai-shinteibu-a13": {
    fishingBan: {
      scope: "partial",
      reason: "片貝漁港の南新堤（新しい堤防）は、折れ曲がった先が立入禁止だと複数の釣りサイトが伝えています。途中にも進入禁止の掲示が出る場合があるとされます。千葉県・九十九里町の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/katagaibeach.html", "https://tokyo360photo.com/katakai-fishing-port", "https://higashimaru.net/kujukuri-fishing/", "https://a-libertyblog.com/katakai-gyokou-tsuriba-guide/"],
      sourceNote: "釣りサイト4件（2022年6月〜2026年10月）。千葉県・九十九里町の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※南新堤は陸から約150mの曲がり角から先が立入禁止とされています。掲示や柵の手前で釣りをし、漁船の係留場所やサーファーの近くでは竿を出さないでください。片貝漁港の新しい堤防はサーフィンエリアの北側に位置し、ヒラメやマゴチのルアー釣りで注目を集めるポイント。",
    limitedAccess: true,
  },
  // 市原・姉崎港
  "ichihara-anesaki-kou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "姉崎港では、以前は釣りができた先端の堤防（桟橋）が立入禁止になっていると、釣り場紹介サイト3件が伝えています。竿を出せるのは手前のテトラ帯の周辺だけとされます。市原市や千葉県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuricast.jp/chiba/tokyobay/sodegaura/anesaki-ko", "https://jpcmap.com/fishing/map/chiba/tokyowan/anesaki-port", "https://tsuribaannai.com/anesakifishingport/"],
      sourceNote: "釣りサイト3件（2024年7月更新、2026年4月更新、1件は日付不明）。千葉県・市原市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※堤防は立入禁止とされています。竿を出せるのは手前のテトラ帯まわりだけとの情報で、足場が悪く初心者には向きません。現地の表示を必ず確かめてください。",
    limitedAccess: true,
  },
  // 市川漁港（行徳港）
  "ichikawa-gyoko-gyotoku": {
    fishingBan: {
      scope: "partial",
      reason: "市川漁港では、石積みの堤の先にある展望デッキは釣り禁止だと、釣り場紹介サイト2件が伝えています。港内は大部分に入れないとする釣りサイトもあります。市川市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://jpcmap.com/fishing/map/chiba/tokyowan/ichikawa-fishing-por", "https://tokyoinnerbayfishing.net/chiba-ken/ichikawa-shi/%E5%B8%82%E5%B7%9D%E6%BC%81%E6%B8%AF%EF%BC%88%E8%A1%8C%E5%BE%B3%E6%B8%AF%EF%BC%89%E3%81%AE%E9%87%A3%E3%82%8A%E5%A0%B4/", "https://uosoku.com/home/kanto/chiba/chiba/gyoutoku/"],
      sourceNote: "釣りサイト3件（2021年5月、2026年10月更新、1件は日付不明）。市川市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※先端の展望デッキは釣り禁止とされ、港内にも入れない区域があるようです。係留された漁船や作業場所には近づかず、現地の看板で釣れる場所を確かめてください。市川漁港（行徳港）は東京湾奥・江戸川放水路に隣接する漁港で、ハゼやシーバスの好釣りポイント。石積みの護岸が続き足場も良好。",
    limitedAccess: true,
  },
  // 御宿港
  "onjuku-port": {
    fishingBan: {
      scope: "partial",
      reason: "御宿漁港の南側の堤防（白灯台側）は、途中にフェンスがあり、先端側は立入禁止だと複数の釣りサイトが伝えています。港内には釣り人向けのルールの掲示もあるとされます。御宿町の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/chiba/soto/onzyuku/", "https://tsuribaannai.com/onjyukufishport/", "https://fish-on-search.jp/fishing-spot/onjuku-fishing-harbor/"],
      sourceNote: "釣りサイト3件（2021年12月、2025年1月、2026年10月更新）。御宿町の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※南側の堤防（白灯台側）は途中のフェンスから先が立入禁止とされています。フェンスを越えず、港内では掲示された釣り人向けのルールに従ってください。御宿町にある外房の漁港。「月の沙漠」で有名な御宿海岸のすぐ隣に位置する。御宿の温泉と合わせて楽しめる。",
    limitedAccess: true,
  },
  // 千倉港
  "chikura-port": {
    fishingBan: {
      scope: "partial",
      reason: "千倉漁港では、白灯台のある中央の堤防と漁協の建物がある護岸が立入禁止だと、釣りサイトが伝えています。堤防の外海側は、あま漁のため5月1日〜9月15日は釣り禁止とされます。千葉県・南房総市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/chikurahedatefishingport/", "https://fun-fishing365.com/%E5%8D%83%E5%80%89%E6%B8%AF%E3%81%AE%E3%82%A2%E3%82%B8%E3%83%B3%E3%82%B0%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%E5%AE%8C%E5%85%A8%E3%82%AC%E3%82%A4%E3%83%89%EF%BC%81%E5%A4%95%E3%83%9E%E3%82%BA%E3%83%A1/", "https://chiba.turihiroba.com/turiba/tibatikurakouhedatekou.html", "https://uosoku.com/home/kanto/chiba/awa/tikura/"],
      sourceNote: "釣りサイト4件（2025年〜2026年10月更新、1件は日付不明）。千葉県・南房総市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※中央の白灯台の堤防と漁協前の護岸、平舘側の沖堤防は入れないとされます。外海側は5月1日〜9月15日が釣り禁止です。両脇の広い護岸は釣りができるとの情報ですが、現地の看板を確かめてください。秋はサビキでアジが数釣りでき、ウキフカセのクロダイや穴釣りのカサゴも通年楽しめる。",
    limitedAccess: true,
  },
  // 袖ケ浦海浜公園
  "sodegaura-seaside-park": {
    fishingBan: {
      scope: "partial",
      reason: "袖ケ浦海浜公園は、園内での釣りが禁止です。2020年8月ごろから禁止になったと複数の釣りサイトが伝えています。公園の以前の公式サイトにも、園内のつりは禁止だとするお知らせが載っています。",
      basis: "unofficial",
      sourceUrls: ["https://turi-camp.net/2022/11/18/sodegaura-seaside-park-fishing-prohibited/", "https://uosoku.com/home/kanto/chiba/chiba/sode/", "https://almosteverydayfishing.com/2022/03/15/0314c/", "http://sodegaura-kaihinkoen.com/news/%E5%9C%92%E5%86%85%E3%81%AE%E3%81%A4%E3%82%8A%E3%81%AF%E7%A6%81%E6%AD%A2%E3%81%A7%E3%81%99"],
      sourceNote: "釣りサイト3件（2020年11月〜2022年11月時点の記述、うち1件は2026年10月更新）。公園の以前の公式サイトのお知らせは、検索結果で題名を確認しただけで本文は開けていません。今の指定管理者のサイトも開けていません",
      confirmedAt: CONFIRMED,
    },
    description: "※園内での釣りは禁止との情報があります。今の管理者の案内では確かめられていないので、現地の看板で確かめてください。東京湾に面した袖ケ浦市の公園です。",
    limitedAccess: true,
  },
  // 犬吠埼灯台下
  "inubosaki-todaishita-e8": {
    fishingBan: {
      scope: "partial",
      reason: "犬吠埼の灯台下では、遊歩道の柵の外側や「バフン下」と呼ばれる磯の一部が、崩落などの安全上の理由で立入禁止だと釣り場紹介サイトが伝えています。灯台真下の胎内くぐりも立入禁止とされます。銚子市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/inubousaki.html", "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q10328656400", "https://tsuribaannai.com/fishingspotguidechibatyousiarea/"],
      sourceNote: "釣りサイト2件（2021年10月、2026年）と質問サイトの回答（2026年6月）。銚子市・観光協会の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※遊歩道の柵の外や、灯台真下の一部の磯は立入禁止とされています。柵や看板の先へは入らないでください。大みそか夜〜元日の午前は臨時の立入規制があります。銚子市の最東端に位置する磯場で、太平洋の荒波が打ち付けるダイナミックなポイント。イシダイやヒラスズキの実績があり、上級者向けの迫力ある磯釣りが楽しめる。",
  },
  // 勝山港
  "katsurama-port": {
    fishingBan: {
      scope: "partial",
      reason: "勝山漁港の沖側の堤防（赤灯台側）は、根元にフェンスがあり立入禁止だと複数の釣りサイトが伝えています。鋸南町長は2024年12月の町議会で、漁協が漁港の一部を立入禁止にしており、町として全面的な釣り禁止はしていないと答えています。",
      sourceUrls: ["https://www.town.kyonan.chiba.jp/uploaded/attachment/6954.pdf", "https://tsuribaannai.com/uchiboarea/", "https://uosoku.com/home/kanto/chiba/awa/katuyama/", "https://fish-on-search.jp/feature/tsuriba/close/"],
      sourceNote: "一部が立入禁止であることは鋸南町議会の会議録（公式）。どの堤防かは釣りサイト3件（2025年〜2026年）で、公式の区域図は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※沖側の堤防（赤灯台側）はフェンスがあり立入禁止とされています。町は港全体を釣り禁止にはしていません。柵や看板のある場所には入らず、漁船の出入りを妨げないでください。勝山漁港とも呼ばれる浮島を望む鋸南町の港。",
    limitedAccess: true,
  },
  // 布良漁港
  "mera-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "布良漁港の堤防は途中にフェンスがあり、先端側は立入禁止だと複数の釣りサイトが伝えています。港内も釣りができる範囲は限られるとされます。館山市・漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/chiba/awa/merako/", "https://fish-on-search.jp/fishing-spot/mera-fishing-harbor/", "https://bonjourphoto.yokohama/hurabeach.html"],
      sourceNote: "釣りサイト3件（2025年1月〜2026年10月更新）。館山市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※堤防の先端側はフェンスの先が立入禁止とされています。フェンスを越えず、港内でも漁船や作業場所のまわりは避けて、現地の看板を確かめてください。布良漁港はメジナ・イシダイが狙える房総南端の磯物ポイント。館山市の房総半島最南端に位置し、黒潮が近く水がクリア。秋〜春はウキフカセでメジナ、初夏〜秋はぶっこみ釣りでイシダイ、周年カサゴの穴釣りも楽しめる本格派向け。港横に無料駐車スペースあり。",
    limitedAccess: true,
  },
  // 洲崎港
  "sunosaki-port": {
    fishingBan: {
      scope: "partial",
      reason: "洲崎漁港では、港に向かって右側の堤防が立入禁止・釣り禁止だと釣りサイト3件が伝えています。先端部に入れない場合や、夜間にフェンスが閉まる場所があるとの情報もあります。館山市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-on-search.jp/fishing-spot/sunosaki-fishing-harbor/", "https://jpcmap.com/fishing/map/chiba/nanbou/sunosaki-west-port", "https://bonjourphoto.yokohama/suzaki-port.html"],
      sourceNote: "釣りサイト3件（2025年1月、2026年、1件は日付不明）。館山市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※右側の堤防は立入禁止とされています。港内も漁船が多く、釣りができる場所は限られます。看板やフェンスのある場所には入らず、現地の表示を確かめてください。館山市の、東京湾と太平洋の境目にある漁港です。洲埼灯台に近い場所です。",
    limitedAccess: true,
  },
  // 館山港
  "tateyama-ko6": {
    fishingBan: {
      scope: "partial",
      reason: "館山港の館山夕日桟橋では、歩道側と先端部、桟橋を降りての釣りを館山市が禁止しています。上投げと横投げもできません。通称「自衛隊堤防」は閉鎖され、立入禁止・釣り禁止だと釣りサイトが伝えています。",
      sourceUrls: ["https://www.city.tateyama.chiba.jp/minato/page100352.html", "https://uosoku.com/home/kanto/chiba/awa/tateti/", "https://tsuribaannai.com/nanboarea/"],
      sourceNote: "夕日桟橋のルールは館山市の公式ページ。自衛隊堤防の閉鎖は釣りサイト2件（2024年6月、2026年5月更新）で、公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※夕日桟橋の歩道側と先端部、「自衛隊堤防」では釣りができません。桟橋で竿を出せる側でも、投げ方は下投げだけです。館山市の案内と現地の看板を確かめてください。南房総の穏やかな内湾に位置する港。",
    limitedAccess: true,
  },
  // 安房小湊港
  "awa-kominato-kou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "小湊漁港の寄浦地区は、千葉県南部漁港事務所が関係者以外立入禁止にしています。祓地区でも2025年12月に、港内への車の乗り入れと釣りを禁止する看板が立ったと報じられ、同事務所が取材に理由を説明しています。",
      sourceUrls: ["https://www.pref.chiba.lg.jp/gj-nanbu/oshirase-02.html", "https://sirabee.com/2026/02/12/20163519168/", "https://tsuribaannai.com/kominatofishingport/"],
      sourceNote: "寄浦地区の立入禁止は千葉県の公式。祓地区の釣り禁止の看板は報道（2026年2月）と釣りサイト（2026年5月）で、県のページには載っていません",
      confirmedAt: CONFIRMED,
    },
    description: "※寄浦地区は立入禁止です。祓地区（ウオポート側）にも釣り禁止の看板があり、南側の堤防も立入禁止とされます。看板のない左側の堤防で釣れるとの情報（2026年5月）はありますが、現地の掲示に従ってください。鯛の浦で知られる安房小湊の港。マダイは保護区域外で狙え、サビキ釣りでアジやイワシも好調に釣れる。",
    limitedAccess: true,
  },
  // 江見漁港
  "emi-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "江見漁港は、2021年ごろから立入禁止・釣り禁止になっていると、釣りサイト2件が伝えています。ゴミなどの問題が背景にあるとされます。千葉県・鴨川市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/emifishingport/", "https://uosoku.com/home/kanto/chiba/awa/emi/"],
      sourceNote: "釣りサイト2件（2021年8月の現地写真・2024年6月更新、2026年10月更新）。千葉県・鴨川市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※江見漁港は、立入禁止・釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。鴨川市南部の江見地区にある小さな漁港です。",
    limitedAccess: true,
  },
  // 鴨川漁港
  "kamogawa-port": {
    fishingBan: {
      scope: "partial",
      reason: "鴨川漁港では、2024年1月から、オモリの付いた仕掛けを投げる釣りが禁止されています。千葉県南部漁港事務所と漁協の名前で張り紙が出たと、釣具店などが伝えています。堤防の先端部や弁天島は立入禁止とされます。",
      basis: "unofficial",
      sourceUrls: ["https://oumiya-tsuriguten.com/shop_news/%E3%80%90%E6%9C%80%E5%BE%8C%E3%81%BE%E3%81%A7%E3%81%8A%E8%AA%AD%E3%81%BF%E3%81%8F%E3%81%A0%E3%81%95%E3%81%84%E3%80%91%E9%B4%A8%E5%B7%9D%E6%BC%81%E6%B8%AF%E3%81%AE%E7%8F%BE%E7%8A%B6%E3%81%AB%E3%81%A4", "https://tsuribaannai.com/kamogawafishport/", "https://mistupsw.com/kamogawagyokouturikinnsi-info/", "https://uosoku.com/home/kanto/chiba/soto/kamo/"],
      sourceNote: "釣具店の記事（2024年2月、南部漁港事務所へ取材）と釣りサイト3件（2026年5月・10月更新など）。千葉県のページでの公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "オモリ付きの投げ釣りは禁止",
      forbidden: ["casting"],
      reason: "鴨川漁港では、2024年1月から、オモリの付いた仕掛けを投げる釣りが禁止されています。千葉県南部漁港事務所と漁協の名前で張り紙が出たと、釣具店などが伝えています。堤防の先端部や弁天島は立入禁止とされます。",
      basis: "unofficial",
      sourceUrls: ["https://oumiya-tsuriguten.com/shop_news/%E3%80%90%E6%9C%80%E5%BE%8C%E3%81%BE%E3%81%A7%E3%81%8A%E8%AA%AD%E3%81%BF%E3%81%8F%E3%81%A0%E3%81%95%E3%81%84%E3%80%91%E9%B4%A8%E5%B7%9D%E6%BC%81%E6%B8%AF%E3%81%AE%E7%8F%BE%E7%8A%B6%E3%81%AB%E3%81%A4", "https://tsuribaannai.com/kamogawafishport/", "https://mistupsw.com/kamogawagyokouturikinnsi-info/", "https://uosoku.com/home/kanto/chiba/soto/kamo/"],
      sourceNote: "釣具店の記事（2024年2月、南部漁港事務所へ取材）と釣りサイト3件（2026年5月・10月更新など）。千葉県のページでの公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※漁港内ではオモリの付いた仕掛けやジグを投げる釣りは禁止です。堤防の先端部と弁天島は立入禁止、港内は駐車もできません。足元の釣りも漁業者の作業を優先し、掲示を確かめてください。鴨川市にある、外房の大きな漁港です。足元の釣りでは、アジやサバ、カサゴなどが狙えます。",
    limitedAccess: true,
  },
  // 鴨川港
  "kamogawa-kou": {
    fishingBan: {
      scope: "partial",
      reason: "鴨川漁港では、2024年1月から、オモリの付いた仕掛けを投げる釣りが禁止されています。千葉県南部漁港事務所と漁協の名前で張り紙が出たと、釣具店などが伝えています。堤防の先端部や弁天島は立入禁止とされます。",
      basis: "unofficial",
      sourceUrls: ["https://oumiya-tsuriguten.com/shop_news/%E3%80%90%E6%9C%80%E5%BE%8C%E3%81%BE%E3%81%A7%E3%81%8A%E8%AA%AD%E3%81%BF%E3%81%8F%E3%81%A0%E3%81%95%E3%81%84%E3%80%91%E9%B4%A8%E5%B7%9D%E6%BC%81%E6%B8%AF%E3%81%AE%E7%8F%BE%E7%8A%B6%E3%81%AB%E3%81%A4", "https://tsuribaannai.com/kamogawafishport/", "https://mistupsw.com/kamogawagyokouturikinnsi-info/", "https://uosoku.com/home/kanto/chiba/soto/kamo/"],
      sourceNote: "釣具店の記事（2024年2月、南部漁港事務所へ取材）と釣りサイト3件（2026年5月・10月更新など）。千葉県のページでの公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "オモリ付きの投げ釣りは禁止",
      forbidden: ["casting"],
      reason: "鴨川漁港では、2024年1月から、オモリの付いた仕掛けを投げる釣りが禁止されています。千葉県南部漁港事務所と漁協の名前で張り紙が出たと、釣具店などが伝えています。堤防の先端部や弁天島は立入禁止とされます。",
      basis: "unofficial",
      sourceUrls: ["https://oumiya-tsuriguten.com/shop_news/%E3%80%90%E6%9C%80%E5%BE%8C%E3%81%BE%E3%81%A7%E3%81%8A%E8%AA%AD%E3%81%BF%E3%81%8F%E3%81%A0%E3%81%95%E3%81%84%E3%80%91%E9%B4%A8%E5%B7%9D%E6%BC%81%E6%B8%AF%E3%81%AE%E7%8F%BE%E7%8A%B6%E3%81%AB%E3%81%A4", "https://tsuribaannai.com/kamogawafishport/", "https://mistupsw.com/kamogawagyokouturikinnsi-info/", "https://uosoku.com/home/kanto/chiba/soto/kamo/"],
      sourceNote: "釣具店の記事（2024年2月、南部漁港事務所へ取材）と釣りサイト3件（2026年5月・10月更新など）。千葉県のページでの公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※漁港内ではオモリの付いた仕掛けやジグを投げる釣りは禁止です。堤防の先端部と弁天島は立入禁止、港内は駐車もできません。足元の釣りも漁業者の作業を優先し、掲示を確かめてください。鴨川市にある、外房の大きな漁港です。足元の釣りでは、アジやサバ、カサゴなどが狙えます。",
    limitedAccess: true,
    methods: { inada: "" },
  },
  // 天津小湊港
  "amatsu-kominato-port": {
    fishingBan: {
      scope: "partial",
      reason: "天津と小湊のどちらの漁港にも、入れない場所があります。小湊漁港の寄浦地区は千葉県が関係者以外立入禁止にしており、天津漁港は赤灯台と白灯台の堤防が立入禁止だと複数の釣りサイトが伝えています。",
      sourceUrls: ["https://www.pref.chiba.lg.jp/gj-nanbu/oshirase-02.html", "https://sirabee.com/2026/02/12/20163519168/", "https://tsuribaannai.com/kominatofishingport/", "https://tsuribaannai.com/amatufishport/", "https://jpcmap.com/fishing/map/chiba/nanbou/tianjin-port"],
      sourceNote: "寄浦地区は千葉県の公式。天津の堤防と小湊の祓地区は釣りサイト・報道（2024年8月〜2026年5月）で、公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※小湊の寄浦地区は立入禁止、天津の赤灯・白灯の堤防も立入禁止とされます。小湊の祓地区にも釣り禁止の看板があるとの報道があります。釣れる場所は現地の掲示で確かめてください。安房天津と小湊の間に位置する外房の漁港。鯛の浦で有名な小湊に隣接し、マダイの実績が高いことで知られる。日蓮聖人の誕生地・小湊の観光と合わせて楽しめる。",
    limitedAccess: true,
  },
  // 小湊港
  "kominato-port-chiba": {
    fishingBan: {
      scope: "partial",
      reason: "小湊漁港の寄浦地区は、千葉県南部漁港事務所が関係者以外立入禁止にしています。祓地区でも2025年12月に、港内への車の乗り入れと釣りを禁止する看板が立ったと報じられ、同事務所が取材に理由を説明しています。",
      sourceUrls: ["https://www.pref.chiba.lg.jp/gj-nanbu/oshirase-02.html", "https://sirabee.com/2026/02/12/20163519168/", "https://tsuribaannai.com/kominatofishingport/"],
      sourceNote: "寄浦地区の立入禁止は千葉県の公式。祓地区の釣り禁止の看板は報道（2026年2月）と釣りサイト（2026年5月）で、県のページには載っていません",
      confirmedAt: CONFIRMED,
    },
    description: "※寄浦地区は立入禁止です。祓地区（ウオポート側）にも釣り禁止の看板があり、南側の堤防も立入禁止とされます。看板のない左側の堤防で釣れるとの情報（2026年5月）はありますが、現地の掲示に従ってください。鴨川市の小湊にある外房の漁港。サビキでアジ・イワシ、エギングでアオリイカ、投げ釣りでシロギスが狙える。日蓮聖人誕生の地として観光客も訪れるエリア。",
    limitedAccess: true,
  },
  // 天津港
  "amatsu-kou": {
    fishingBan: {
      scope: "partial",
      reason: "天津漁港では、赤灯台と白灯台のある2本の堤防にゲートがあり、どちらも立入禁止だと複数の釣りサイトが伝えています。釣りは港内の護岸に限られるとされます。千葉県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/amatufishport/", "https://jpcmap.com/fishing/map/chiba/nanbou/tianjin-port", "https://bonjourphoto.yokohama/amatukou.html"],
      sourceNote: "釣りサイト3件（2024年8月更新、2026年、1件は日付不明）。千葉県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※赤灯台・白灯台の堤防は立入禁止とされています。釣りができるのは港内の護岸だけとの情報です。漁船や作業場所を避け、現地の看板を確かめてください。鴨川市の静かな漁港。周辺の磯場ではメジナやカサゴも狙える。観光客が少なくゆったり釣れる。",
    limitedAccess: true,
  },
  // 岩船漁港
  "iwafune-gyokou-chiba": {
    fishingLimit: {
      label: "コマセ（まき餌）は禁止",
      forbidden: ["chum"],
      reason: "岩船漁港では、コマセ（まき餌）が禁止だと釣りサイト3件が伝えています。夜釣りの禁止や、広い新しい護岸の立入禁止を伝える釣り場案内もあります。いすみ市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/chiba/soto/iwafunekou/", "https://jpcmap.com/fishing/map/chiba/sotobou/iwafune-port", "https://tsuribaannai.com/iwahunafishingport/"],
      sourceNote: "釣りサイト3件（2024年6月更新、2026年10月更新、1件は日付不明）。いすみ市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "いすみ市の、外房に面した小さな漁港です。コマセ（まき餌）は禁止との情報があります。エサを針につけるだけの穴釣りやウキ釣りで、カサゴやメジナが狙えます。夜の釣りや新しい護岸への立入りも禁止とする情報があるので、現地の看板を確かめてください。漁船の出入りがあるため、係留ロープや船の通り道に気をつけてください。JR長者町駅から車で約10分です。",
  },
  // 鵜原漁港
  "ubara-gyokou": {
    fishingLimit: {
      label: "港内はコマセ（まき餌）禁止",
      forbidden: ["chum"],
      reason: "鵜原漁港の港内は、コマセ（まき餌）が禁止だと複数の釣りサイトが伝えています。イセエビのいけすがあるためとされ、西側の勝場港にも掲示があるとの情報です。勝浦市・漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/chiba/soto/ubarako/", "https://jpcmap.com/fishing/map/chiba/sotobou/ubara-port", "https://bonjourphoto.yokohama/ubaragyokou.html", "https://chiba-tsuri.net/sotobo/ubarako/"],
      sourceNote: "釣りサイト4件（2024年9月〜2026年）。勝浦市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "勝浦市にある漁港で、景勝地の鵜原理想郷に近い場所です。港の中ではコマセ（まき餌）が禁止との情報があります。竿を出すときは、エサを針につけるだけの釣り方にしてください。イセエビのいけすや係留船のロープの周りには近づかず、漁の作業のじゃまにならないようにしてください。JR鵜原駅から徒歩約10分です。",
  },
  // 太海漁港
  "futomi-gyokou": {
    fishingLimit: {
      label: "4〜12月はコマセ禁止",
      reason: "太海漁港（浜波太）は、4月〜12月のあいだコマセ（まき餌）が使えないと、釣りサイト2件が伝えています。仁右衛門島への渡し船の乗り場前では、船の出入りが優先です。鴨川市・漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/chiba/awa/futomikou/", "https://bonjourphoto.yokohama/hamanabuto-fishing-port.html"],
      sourceNote: "釣りサイト2件（2026年10月更新）。鴨川市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "鴨川市太海浜にある小さな漁港で、仁右衛門島への渡し船が出ます。4月から12月はコマセ（まき餌）を使えないとの情報があります。この時期は、コマセを使うサビキ釣りはできません。秋から春は夜のメバリング、一年を通して穴釣りのカサゴが狙えます。渡し船の乗り場の前では竿を出さないでください。JR太海駅から徒歩約10分です。",
  },
  // 太海フラワー磯釣りセンター
  "chiba-kamogawa-futomi-flower-iso-tsuri-center": {
    fishingLimit: {
      label: "9:30〜16時のみ・竿の持ち込み不可",
      forbidden: ["night", "lure"],
      reason: "太海フラワー磯釣りセンターの営業は9時30分〜16時（受付は15時まで）で、それ以外の時間は釣りができません。竿とエサの持ち込みはできず、施設で借ります。釣った魚はリリースする決まりです。",
      sourceUrls: ["https://kamotabi.jp/news/detail/19"],
      confirmedAt: CONFIRMED,
    },
  },
};
