import type { PrefBanEntry } from "./types";

/** 神奈川県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/kanagawa.md */
const CONFIRMED = "2026-12-31";

export const KANAGAWA_ENTRIES: Record<string, PrefBanEntry> = {
  // 小坪漁港
  "kotsubo-gyoko6": {
    fishingBan: {
      scope: "full",
      reason: "漁港を管理する逗子市の計画の案（2025年）に、現状では小坪漁港の中は釣り禁止と書かれています。複数の釣り場サイトも、2020年11月から釣り禁止・立入禁止の掲示があると伝えています。",
      sourceUrls: ["https://www.city.zushi.kanagawa.jp/_res/projects/default_project/_page_/001/012/924/plan.pdf", "https://oretsuri.com/zushi-tsuriba", "https://tsuribaannai.com/miurapeninsula/", "https://zushi-portal.jp/beach/zushi-hayama-fishing-spots"],
      sourceNote: "釣り場サイト2つ（2024年2月、2021年11月）と地域サイト1つ（2026年6月）の記述です。地域サイトは「一部に釣り禁止区域」とだけ書いています。逗子市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "逗子市小坪の漁港です。逗子市の計画の案（2025年）に、いまは漁港の中は釣り禁止と書かれています。2020年11月から掲示もあるとされます。ここでの釣りはできません。釣りをするときは、釣りが認められた別の場所を選んでください。",
  },
  // 久里浜港
  "kurihama-ko6": {
    fishingBan: {
      scope: "partial",
      reason: "横須賀市は、久里浜港の久里浜外防波堤（通称・東電防波堤）を、転落などの事故を防ぐため立入禁止としています（2025年6月更新）。許可なく入ると法律で処罰されることがあると案内しています。",
      sourceUrls: ["https://www.city.yokosuka.kanagawa.jp/5820/sisetu/kurihamasotobouhatei-tatiiri.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※久里浜港の外防波堤（通称・東電防波堤）は立入禁止です（横須賀市）。防波堤には入らず、ほかの岸壁でも立入禁止の表示や作業中の場所を避けてください。サビキのアジ・イワシと投げ釣りのシロギスが狙える港。東京湾フェリーが発着する横須賀市久里浜の港で、堤防が主な釣り場になる。5〜11月は朝夕のサビキでアジ、4〜11月はイワシが上がり、5〜10月は投げ釣りでシロギス、11〜3月はカレイが本命。夜はルアーでシーバスも狙える。京急久里浜駅から徒歩15分でトイレ・コンビニ・釣具店が近く、身軽な装備でも動きやすい。駐車場は有料。",
    limitedAccess: true,
  },
  // 大津港（横須賀）
  "otsu-kou-yokosuka-a12": {
    fishingBan: {
      scope: "partial",
      reason: "横須賀市は、大津漁港施設の中への立入りを禁止しています。釣りができるのは大津地区1号護岸の遊歩道（98.8m）で、投げ釣りと撒き餌は禁止です。隣の高潮対策護岸（三春町〜大津町）は釣り禁止、近くの防波堤にも入れません。",
      sourceUrls: ["https://www.city.yokosuka.kanagawa.jp/5820/minato/amenity_kouen/1gougogan.html", "https://www.city.yokosuka.kanagawa.jp/5820/minato/amenity_kouen/ootugogan.html"],
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "投げ釣り・撒き餌は禁止",
      forbidden: ["casting", "chum"],
      reason: "横須賀市は、釣りができる大津地区1号護岸遊歩道について、投げ釣りと撒き餌を禁止しています。サビキ釣りのコマセも使えません。",
      sourceUrls: ["https://www.city.yokosuka.kanagawa.jp/5820/minato/amenity_kouen/1gougogan.html", "https://www.city.yokosuka.kanagawa.jp/5820/minato/amenity_kouen/ootugogan.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※大津で釣りができるのは「大津地区1号護岸遊歩道」だけで、投げ釣りと撒き餌は禁止です（横須賀市）。漁港の施設の中と防波堤には入れず、隣の高潮対策護岸は釣り禁止です。横須賀市の大津港は東京湾に面した港です。遊歩道では、足元に仕掛けを落とす釣り方で、アジやカワハギなどを狙えます。京急大津駅から徒歩約10分です。",
    limitedAccess: true,
  },
  // 金田漁港
  "kaneda-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "金田漁港は港の中が全面釣り禁止だと、複数の釣り場サイトが伝えています（2026年4月・12月）。漁の作業や船の出入りのじゃまになり、事故のおそれもあるためとされています。",
      basis: "unofficial",
      sourceUrls: ["https://sotoneta.com/kaneda-port/", "https://bonjourphoto.yokohama/kaneda-port.html", "https://umi2ri.com/k/port/0000.html"],
      sourceNote: "釣り場サイト3つの記述です（2026年4月、2026年12月、日付なし）。三浦市の公式ページでは、釣り禁止の告知を確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※金田漁港の中は釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。三浦半島の東京湾側にある漁港です。",
    limitedAccess: true,
  },
  // 間口港
  "maguchi-ko": {
    fishingBan: {
      scope: "partial",
      reason: "間口漁港は、堤防も岸壁も全面釣り禁止で、看板とフェンスがあると、複数の釣り場サイトが伝えています（2026年4月ほか）。船釣りの乗り場としては使われています。",
      basis: "unofficial",
      sourceUrls: ["https://sotoneta.com/maguchi-port/", "https://jpcmap.com/fishing/map/kanagawa/miura-peninsula/maguchi-fishing-port"],
      sourceNote: "釣り場サイト2つの記述です（2026年4月、日付なし）。どちらも現地の看板に触れています。三浦市の公式ページでは、釣り禁止の告知を確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※間口漁港の堤防と岸壁は釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。三浦半島の南東部、剣崎灯台に近い小さな漁港です。",
    limitedAccess: true,
  },
  // 佐島漁港
  "sajima-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "佐島漁港は、堤防と岸壁が関係者以外立入禁止で、釣りもできないと、釣り場サイトが伝えています（2026年1月）。横須賀市も、市内の漁港施設は漁などに使われており、釣りの目的で使うのは難しいと回答しています。",
      basis: "unofficial",
      sourceUrls: ["https://sotoneta.com/sajima-port/", "https://www.city.yokosuka.kanagawa.jp/voicebank/9215.html"],
      sourceNote: "港の釣り禁止は釣り場サイト1つ（2026年1月）の記述です。横須賀市のページは市内の港全体についての回答で、佐島漁港を名指しした禁止は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※佐島漁港の堤防と岸壁は立入禁止との情報があります。禁止の範囲はサイトによって違うので、現地の看板で確かめてください。横須賀市の西側、相模湾に面した漁港です。",
    limitedAccess: true,
  },
  // 走水港
  "hashirimizu-ko": {
    fishingBan: {
      scope: "partial",
      reason: "走水の漁港は、港の中や防波堤が関係者以外立入禁止で、岸からの釣りは全面禁止だと、複数の釣り場サイトが伝えています（2026年6月・7月）。釣り船の乗り場としては使われています。",
      basis: "unofficial",
      sourceUrls: ["https://sotoneta.com/hashirimizu-port/", "https://uosoku.com/home/kanto/kanagawa/miura/hashirimizukou/", "https://umi2ri.com/k/port/0000.html"],
      sourceNote: "釣り場サイト3つの記述です（2026年6月、2026年7月、日付なし）。横須賀市の公式ページでは、走水港を名指しした禁止は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※走水の漁港の中と防波堤は、釣り禁止・立入禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。横須賀市の走水海岸に面した港です。",
    limitedAccess: true,
  },
  // 真鶴・岩漁港
  "manazuru-iwa-gyokou-a9": {
    fishingBan: {
      scope: "partial",
      reason: "真鶴町の岩港は、2020年から釣り禁止になっていると、複数の釣り場サイトが伝えています（2026年4月・7月の更新でも釣り禁止と表示）。2022年の町議会の報告会でも、岩では漁協が釣りを禁止していると話されています。範囲や町の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/kanagawa/syounan/iwa/", "https://tsuricast.jp/kanagawa/sagamibay/manazuru/iwa-ko", "https://www.town.manazuru.kanagawa.jp/material/files/group/38/10gikaihoukokukai.pdf"],
      sourceNote: "釣り場サイト2つの記述です（2026年7月、2026年4月の更新）。真鶴町や漁協の公式ページでは、釣り禁止の告知を確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※岩港は、漁協が釣りを禁止しているとの情報があります。範囲を示す公式の案内は見つかっていないので、現地の看板で確かめてください。真鶴町の相模湾に面した港です。",
    limitedAccess: true,
  },
  // 岩港
  "iwa-kou-manazuru": {
    fishingBan: {
      scope: "partial",
      reason: "真鶴町の岩港は、2020年から釣り禁止になっていると、複数の釣り場サイトが伝えています（2026年4月・7月の更新でも釣り禁止と表示）。2022年の町議会の報告会でも、岩では漁協が釣りを禁止していると話されています。範囲や町の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/kanagawa/syounan/iwa/", "https://tsuricast.jp/kanagawa/sagamibay/manazuru/iwa-ko", "https://www.town.manazuru.kanagawa.jp/material/files/group/38/10gikaihoukokukai.pdf"],
      sourceNote: "釣り場サイト2つの記述です（2026年7月、2026年4月の更新）。真鶴町や漁協の公式ページでは、釣り禁止の告知を確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※岩港は、漁協が釣りを禁止しているとの情報があります。範囲を示す公式の案内は見つかっていないので、現地の看板で確かめてください。真鶴町の小さな港です。",
    limitedAccess: true,
  },
  // 毘沙門港
  "bishamon-ko": {
    fishingBan: {
      scope: "partial",
      reason: "毘沙門港は、2020年以降、関係者以外立入禁止になったと釣り場サイトが伝えています（2026年12月更新）。別のサイトは、東側の小さな堤防の付近に、釣りをしないよう求める看板があるとしています。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/bisyamon-port.html", "https://uosoku.com/home/kanto/kanagawa/miura/bisyamonkou/"],
      sourceNote: "釣り場サイト2つの記述です（2026年12月、2026年7月の更新）。範囲は食い違っていて、港全体とするのは1つです。三浦市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※毘沙門港は、港全体が関係者以外立入禁止との情報があります（公式の公表は未確認）。三浦市南下浦町毘沙門の小さな漁港です。釣りをしないよう求める看板があり、道路の脇の駐車もできないとされています。港には入らず、出かける前に別の釣り場を検討してください。",
    limitedAccess: true,
  },
  // 長井漁港
  "nagai-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "長井漁港は、赤灯台のある大きな堤防が立入禁止だと、複数の釣り場サイトが伝えています。2026年3月の記事は、港全体が立入禁止・釣り禁止としています。横須賀市も、漁港施設を釣りの目的で使うのは難しいと回答しています。",
      basis: "unofficial",
      sourceUrls: ["https://sotoneta.com/nagai-port/", "https://jpcmap.com/fishing/map/kanagawa/miura-peninsula/nagai-fishing-port", "https://www.city.yokosuka.kanagawa.jp/voicebank/9215.html"],
      sourceNote: "釣り場サイト2つの記述です（2026年3月、日付なし）。範囲は食い違っています。横須賀市のページは市内の港全体についての回答で、長井漁港を名指しした禁止は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※長井漁港は、大きな堤防が立入禁止で、港全体が釣り禁止との情報もあります（公式の公表は未確認）。三浦半島の西側にある大きな漁港で、しらす漁で知られています。堤防や岸壁には入らず、釣り船を利用するか、釣りが認められた別の場所を選んでください。",
    limitedAccess: true,
  },
  // 鴨居港
  "kamoi-ko": {
    fishingBan: {
      scope: "partial",
      reason: "鴨居港は、港の中が釣り禁止で、東側の防波堤も立入禁止だと、複数の釣り場サイトが伝えています（2026年6月・7月）。隣の浜や港の外の護岸は、釣りができるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://sotoneta.com/kamoi-port/", "https://uosoku.com/home/kanto/kanagawa/miura/kamoikou/", "https://umi2ri.com/k/port/0000.html"],
      sourceNote: "釣り場サイト3つの記述です（2026年6月、2026年7月、日付なし）。横須賀市の公式ページでは、鴨居港を名指しした禁止は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※鴨居港は、港の中が釣り禁止、東側の防波堤が立入禁止との情報があります（公式の公表は未確認）。東京湾に面した横須賀市の港です。竿を出すなら港の外の浜などに限り、現地の看板を確かめてください。京急浦賀駅からバスで約10分。",
    limitedAccess: true,
  },
  // 腰越漁港
  "koshigoe-gyoko6": {
    fishingBan: {
      scope: "partial",
      reason: "腰越漁港で釣りができるのは、西側の防砂堤の先端だけだと、釣り場サイトが伝えています（2026年6月更新）。西側の堤防の内側と東側の護岸には釣り禁止の表示があり、ほかの場所は関係者以外立入禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://oretsuri.com/koshigoe", "https://bonjourphoto.yokohama/hzkf.html"],
      sourceNote: "釣り場サイト2つの記述です（2026年6月、2026年12月の更新）。1つは港を「釣り禁止エリア」とだけ表示しています。鎌倉市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※腰越漁港で釣りができるのは西側の防砂堤の先端だけで、ほかは釣り禁止や立入禁止との情報があります（公式の公表は未確認）。先端でも、港の中に向けて投げる釣りはできないとされています。現地の看板を確かめてください。鎌倉市の江の島近くにある小さな漁港で、しらす漁で知られています。江の島を望む景色がきれいな場所です。",
    limitedAccess: true,
  },
  // 藤沢・片瀬漁港
  "fujisawa-katase-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "片瀬漁港は、西側の堤防の先端近くの決められた場所を除いて、釣り禁止だと複数の釣り場サイトが伝えています（2026年7月更新ほか）。赤灯台のある東側と、船だまり、スロープも禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://oretsuri.com/katasegyokou", "https://uosoku.com/home/kanto/kanagawa/syounan/katase/"],
      sourceNote: "釣り場サイト2つの記述です（日付なし、2026年7月更新）。藤沢市の公式ページでは、範囲を確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※片瀬漁港で釣りができるのは、西側の堤防の一部だけとの情報があります（公式の公表は未確認）。赤灯台のある東側、船だまり、スロープは釣り禁止とされています。釣りができる範囲を現地の看板で確かめてください。",
    limitedAccess: true,
  },
  // 江の島片瀬漁港
  "enoshima-katase-gyoko6": {
    fishingBan: {
      scope: "partial",
      reason: "片瀬漁港は、西側の堤防の先端近くの決められた場所を除いて、釣り禁止だと複数の釣り場サイトが伝えています（2026年7月更新ほか）。赤灯台のある東側と、船だまり、スロープも禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://oretsuri.com/katasegyokou", "https://uosoku.com/home/kanto/kanagawa/syounan/katase/"],
      sourceNote: "釣り場サイト2つの記述です（日付なし、2026年7月更新）。藤沢市の公式ページでは、範囲を確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※片瀬漁港で釣りができるのは、西側の堤防の一部だけとの情報があります（公式の公表は未確認）。赤灯台のある東側、船だまり、スロープは釣り禁止とされています。釣りができる範囲を現地の看板で確かめてください。片瀬江ノ島駅すぐの漁港で、アクセス抜群。しらす直売所も併設されており観光も楽しめる。",
    limitedAccess: true,
  },
  // 福浦漁港
  "fukuura-gyokou-kanagawa": {
    fishingBan: {
      scope: "partial",
      reason: "福浦漁港は、赤灯台のある長い堤防の先が立入禁止で、柵があると、複数の釣り場サイトが伝えています（2026年12月更新ほか）。釣りができる場所は、低い堤防のまわりに減ったとされています。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/fukuura-gyokou.html", "https://higashimaru.net/manazuru-fishing/"],
      sourceNote: "釣り場サイト2つの記述です（2026年12月更新、日付なし）。湯河原町の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※福浦漁港は、赤灯台のある長い堤防の先が立入禁止との情報があります（公式の公表は未確認）。柵の先には入らず、ほかの場所でも現地の看板を確かめてください。湯河原町の小さな漁港。相模湾の入り口に位置し、メジナやカサゴなど根魚が豊富。のんびりとした雰囲気で釣りが楽しめる。",
    limitedAccess: true,
  },
  // 真鶴港
  "manazuru-port": {
    fishingBan: {
      scope: "partial",
      reason: "真鶴港で釣りができるのは、港の一番奥にある護岸だけだと、複数の釣り場サイトが伝えています。南北の堤防や船の通り道のまわりは、立入禁止・釣り禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://jpcmap.com/fishing/map/kanagawa/seisho/manazuru-port", "https://higashimaru.net/manazuru-fishing/"],
      sourceNote: "釣り場サイト2つの記述です（どちらも日付なし、2026年12月に確認）。神奈川県や真鶴町の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※真鶴港で釣りができるのは、一番奥の護岸だけとの情報があります（公式の公表は未確認）。堤防は立入禁止・釣り禁止とされています。相模湾の西側、真鶴半島にある港です。奥の護岸ではアジやイワシなどが狙えるとされていますが、範囲は現地の看板で確かめてください。",
    limitedAccess: true,
  },
  // 江之浦漁港
  "enoura-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "江之浦漁港は、テトラ帯が立入禁止で、堤防の南側にも釣り禁止の場所があると、釣り場サイトが伝えています（2026年7月更新）。別のサイトは、東側の堤防を立入禁止としています（2023年10月）。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/kanagawa/syounan/enoura/", "https://oretsuri.com/enoura"],
      sourceNote: "釣り場サイト2つの記述です（2026年7月、2023年10月の更新）。小田原市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※江之浦漁港は、テトラ帯や東側の堤防が立入禁止で、南側にも釣り禁止の場所があるとの情報があります（公式の公表は未確認）。範囲は現地の看板で確かめてください。小田原市の西端に位置する小さな漁港。",
    limitedAccess: true,
  },
  // 二宮漁港
  "ninomiya-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "二宮漁港は、漁港の施設と突堤（梅沢堤防）が立入禁止・釣り禁止だと、釣り場サイトが伝えています（2026年12月更新）。別のサイトも、堤防の先のブロックに「立入禁止」と書かれ、付け根にフェンスがあるとしています。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/ninomiyaport.html", "https://tsuriba.info/spot/24"],
      sourceNote: "釣り場サイト2つの記述です（2026年12月、2025年7月の更新）。二宮町の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※二宮漁港の突堤（梅沢堤防）と漁港の施設は、立入禁止・釣り禁止との情報があります（公式の公表は未確認）。隣の砂浜で釣るときも、漁の道具や作業のじゃまにならないようにしてください。西湘バイパス沿いにある二宮町の小さな漁港です。まわりの砂浜では、投げ釣りでシロギスが狙えます。",
    limitedAccess: true,
  },
  // 三崎港・花暮岸壁
  "misakikou-hanagure-a9": {
    fishingBan: {
      scope: "partial",
      reason: "三崎港の花暮岸壁は、一部が柵で区切られて立入禁止だと、複数の釣り場サイトが伝えています。2026年6月更新の記事は、北側の門が施錠され、岸壁全体が立入禁止になったとしています。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/misakikou.html", "https://tsuribaannai.com/misakifishingport/", "https://oretsuri.com/misakikou"],
      sourceNote: "三崎港の釣り場サイト3つ（2026年12月、2026年6月、2024年1月の更新）の記述で、範囲は食い違っています。神奈川県東部漁港事務所や三浦市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※花暮岸壁は、一部または全体が立入禁止・釣り禁止との情報があります（公式の公表は未確認）。柵や「進入禁止」の表示がある場所には入らないでください。花暮岸壁は神奈川県三浦市の三崎港にある岸壁です。出かける前に、入れる範囲を必ず確かめてください。周辺に有料駐車場とトイレ、コンビニ、釣具店があります。京急三崎口駅からバスで約15分です。",
    limitedAccess: true,
  },
  // 花暮岸壁
  "hanagure-ganpeki": {
    fishingBan: {
      scope: "partial",
      reason: "三崎港の花暮岸壁は、一部が柵で区切られて立入禁止だと、複数の釣り場サイトが伝えています。2026年6月更新の記事は、北側の門が施錠され、岸壁全体が立入禁止になったとしています。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/misakikou.html", "https://tsuribaannai.com/misakifishingport/", "https://oretsuri.com/misakikou"],
      sourceNote: "三崎港の釣り場サイト3つ（2026年12月、2026年6月、2024年1月の更新）の記述で、範囲は食い違っています。神奈川県東部漁港事務所や三浦市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※花暮岸壁は、一部または全体が立入禁止・釣り禁止との情報があります（公式の公表は未確認）。柵や「進入禁止」の表示がある場所には入らないでください。花暮岸壁は神奈川県三浦市の三崎港にある岸壁です。出かける前に、入れる範囲を必ず確かめてください。三崎港のバス停から徒歩約5分です。",
    limitedAccess: true,
  },
  // 超低温冷蔵庫前
  "misaki-choreizouko": {
    fishingBan: {
      scope: "partial",
      reason: "超低温冷蔵庫前の隣にある白灯台の堤防と、西側の突堤は立入禁止だと、複数の釣り場サイトが伝えています（2026年12月更新ほか）。旧魚市場の前も釣り禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/misakikou.html", "https://oretsuri.com/misakikou"],
      sourceNote: "釣り場サイト2つの記述です（2026年12月、2024年1月の更新）。神奈川県東部漁港事務所や三浦市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※超低温冷蔵庫前のそばの白灯台の堤防、西側の突堤、旧魚市場の前は、立入禁止や釣り禁止との情報があります（公式の公表は未確認）。岸壁でも、市場や船の作業のじゃまになるときは釣りをやめてください。三崎港・超低温冷蔵庫前は水深があり良型の釣果実績が高い岸壁。8〜10月がベストシーズンで、回遊が当たれば数・型ともに期待できる。三崎口駅からバスで「三崎港」下車、徒歩約8分と公共交通でも行きやすい。岸壁は漁業や市場関係の車両が通るため、通路を空けて釣り座を構え、係留ロープ付近は避けよう。",
  },
  // うらり前岸壁
  "urari-mae": {
    fishingBan: {
      scope: "partial",
      reason: "「うらり」の海側のウッドデッキは、8時から17時まで釣りができないと、釣り場サイトが伝えています（2026年12月更新）。別のサイトは、うらりの東側の先端を禁止の場所に挙げています（2024年1月更新）。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/misakikou.html", "https://oretsuri.com/misakikou"],
      sourceNote: "釣り場サイト2つの記述です（2026年12月、2024年1月の更新）。施設や三浦市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※「うらり」の海側のデッキは8時から17時まで釣り不可、東側の先端も禁止との情報があります（公式の公表は未確認）。買い物客が多い場所なので、現地の表示を確かめてください。三崎港の産直センター「うらり」前の岸壁。買い物や食事と併せて楽しめる。",
  },
  // 三崎・通り矢堤防
  "misaki-toriya-teirou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "通り矢の堤防と、近くの田中堤防は釣り禁止だと、釣り場サイトが伝えています（2024年1月更新）。このほか、三崎港では、港の中のほとんどが立入禁止になったとする記事もあります（2021年11月）。",
      basis: "unofficial",
      sourceUrls: ["https://oretsuri.com/misakikou", "https://tsuribaannai.com/miurapeninsula/"],
      sourceNote: "釣り場サイト2つの記述です（2024年1月、2021年11月）。通り矢を名指しするのは1つです。神奈川県東部漁港事務所や三浦市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※通り矢の堤防は釣り禁止との情報があります（公式の公表は未確認）。柵や看板のある堤防には入らず、現地の表示を確かめてください。三崎港の近く、三浦市の通り矢にある堤防です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 城ヶ島岸壁
  "jogashima-wharf": {
    fishingBan: {
      scope: "partial",
      reason: "城ヶ島の岸壁は、海上釣り堀のまわりが釣り禁止だと、釣り場サイトが伝えています（2024年1月更新）。別のサイトは、城ヶ島大橋側の岸壁は漁協の施設で、関係者以外立入禁止としています。",
      basis: "unofficial",
      sourceUrls: ["https://oretsuri.com/misakikou", "https://tsurenakutatte.com/jyogashima/"],
      sourceNote: "釣り場サイト2つの記述です（2024年1月更新、2026年9月以降の更新）。漁協や三浦市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※城ヶ島の岸壁は、釣り堀のまわりが釣り禁止、城ヶ島大橋側が関係者以外立入禁止との情報があります（公式の公表は未確認）。看板のある場所には入らないでください。三浦半島最南端の島。",
  },
  // 逗子海岸
  "zushi-beach": {
    fishingLimit: {
      label: "海水浴場の開設中は砂浜などで釣り禁止",
      reason: "逗子市は、海水浴場の開設期間中、砂浜と遊泳区域での釣りを危険な行為として禁止しています（事前に許可を受けた場合を除く）。2026年の開設期間は7月3日から9月6日まででした。",
      sourceUrls: ["https://www.city.zushi.kanagawa.jp/shiminkatsudo/kanko/1007363/1004379/1014343.html"],
      confirmedAt: CONFIRMED,
    },
    description: "逗子湾に面した遠浅の砂浜。投げ釣りでキスやカレイが狙え、夏の海水浴場の開設中は、砂浜と遊泳区域での釣りが禁止されています。秋口からはヒラメも回遊する。穏やかな波で初心者にも優しい。広大なフィールドで場所取りの心配が少ない。初心者でも安心して楽しめる湘南の砂浜。投げ釣りや泳がせ釣りでキス・カレイ・ヒラメを狙える。ベストシーズンは9月・10月・11月頃。キスは初心者でも比較的釣りやすい。アクセスはJR逗子駅から徒歩約15分。逗葉新道出口から約5分。駐車場・トイレ・コンビニ近接など設備が整い、釣行前後の利便性も良好。底をコツコツと感じるテンションで。離岸流に注意。ウェーディングする場合はライフジャケットを着用すること。",
  },
  // 逗子海岸（小坪側）
  "zushi-kaigan-kotsubo-a11": {
    fishingLimit: {
      label: "海水浴場の開設中は砂浜などで釣り禁止",
      reason: "逗子市は、海水浴場の開設期間中、砂浜と遊泳区域での釣りを危険な行為として禁止しています（事前に許可を受けた場合を除く）。2026年の開設期間は7月3日から9月6日まででした。",
      sourceUrls: ["https://www.city.zushi.kanagawa.jp/shiminkatsudo/kanko/1007363/1004379/1014343.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 東扇島西公園
  "higashi-ogishima-nishi-park": {
    fishingLimit: {
      label: "竿は1人2本まで。公園の外の岸壁は立入禁止",
      reason: "川崎市は、東扇島西公園の釣り施設について、竿は1人2本まで、遠投するときは後ろの安全を確かめるよう求めています。公園の外では、川崎港の防波堤や岸壁は立入禁止です。",
      sourceUrls: ["https://www.city.kawasaki.jp/580/page/0000001598.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 横浜みなとみらい護岸
  "yokohama-minatomirai6": {
    fishingLimit: {
      label: "投げ釣り・ルアーは禁止",
      forbidden: ["casting", "lure"],
      reason: "みなとみらいの公園の海沿いでは、投げ釣りとルアー釣りが、ほとんどの場所の看板で禁止されていると、釣り場サイトが伝えています。女神橋のまわり、ぷかり桟橋、ハンマーヘッドの一部は釣り禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://oretsuri.com/yokohama-minatomirai"],
      sourceNote: "釣り場サイト1つ（2023年11月更新）の記述で、現地の看板の内容をまとめたものです。横浜市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "横浜みなとみらい地区の、海に面した公園や護岸です。ほとんどの場所の看板で投げ釣りとルアー釣りが禁止され、釣り禁止の場所もあるとの情報があります。竿を出すときは、現地の看板で釣りができる場所と決まりを確かめ、足元のハゼなどを狙ってください。散歩や観光の人が多い場所なので、後ろを通る人に気をつけてください。みなとみらい線の馬車道駅から徒歩約10分です。",
    methods: { haze: "ミャク釣り（足元）", suzuki: "", karei: null },
  },
  // 横浜・鶴見川河口（ふれーゆ裏）
  "yokohama-tsurumigawa-fureeyu-a13": {
    fishingLimit: {
      label: "危険な投げ釣りは禁止",
      forbidden: ["casting"],
      reason: "ふれーゆ裏の末広水際線プロムナードでは、横浜市港湾局が、竿を振りかぶるなど周りの人に危険が及ぶ投げ釣りを禁止しています。釣りそのものを禁じる記述はありません。",
      sourceUrls: ["https://www.city.yokohama.lg.jp/kanko-bunka/minato/taikan/asobu/spot/promenade/suehiro.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
