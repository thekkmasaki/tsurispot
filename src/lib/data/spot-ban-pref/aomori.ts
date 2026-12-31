import type { PrefBanEntry } from "./types";

/** 青森県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/aomori.md */
const CONFIRMED = "2026-12-31";

export const AOMORI_ENTRIES: Record<string, PrefBanEntry> = {
  // 鯵ヶ沢漁港
  "ajigasawa-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "鰺ヶ沢漁港は、冬の間、北防波堤と第二東防波堤が閉鎖されると、釣りサイトが伝えています（2020年度は11月1日から1月31日まで）。別のサイトも、11月から2月はハタハタ漁の安全のため入れない期間があるとしています。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba2/aomoriajigasawagyokou.html", "https://uosoku.com/ajigasawa/"],
      sourceNote: "釣りサイト2つの記述です（1つは2020年度の期間、もう1つは2026年12月に確認）。鰺ヶ沢町・青森県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※鰺ヶ沢漁港の北防波堤と第二東防波堤は、ハタハタ漁の時期を中心に冬の間は閉鎖・立入禁止との情報があります。期間は年で変わることがあるので、現地のバリケードと看板で確かめ、閉じている所には入らないでください。津軽の日本海側に位置する漁港。白神山地からの清流が注ぐ海域でアジ・メバルの魚影が濃い。夏場のイカ釣りや秋のハマチ回遊も見逃せない。",
  },
  // 鰺ヶ沢漁港
  "ajigasawa-port": {
    fishingBan: {
      scope: "partial",
      reason: "鰺ヶ沢漁港は、冬の間、北防波堤と第二東防波堤が閉鎖されると、釣りサイトが伝えています（2020年度は11月1日から1月31日まで）。別のサイトも、11月から2月はハタハタ漁の安全のため入れない期間があるとしています。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba2/aomoriajigasawagyokou.html", "https://uosoku.com/ajigasawa/"],
      sourceNote: "釣りサイト2つの記述です（1つは2020年度の期間、もう1つは2026年12月に確認）。鰺ヶ沢町・青森県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※鰺ヶ沢漁港の北防波堤と第二東防波堤は、ハタハタ漁の時期を中心に冬の間は閉鎖・立入禁止との情報があります。期間は年で変わることがあるので、現地のバリケードと看板で確かめ、閉じている所には入らないでください。日本海に面した津軽の漁港。アジやメバルが通年で狙え、夏のイカ釣りも盛ん。白神山地を望む絶景ポイント。",
  },
  // 三沢漁港
  "misawa-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "三沢漁港は、北防波堤など外側の堤防の多くが立入禁止で、フェンスが置かれている所もあると、複数の釣りサイトが伝えています。釣りは港内の岸壁が中心とされています。三沢市は漁港公園への立入禁止も知らせていますが、範囲は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/aomori/misawa/", "https://t.turihiroba.com/turiba3/aomorimisawagyokou.html"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月18日更新、もう1つは日付なし）。県・三沢市の公式の内容は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※三沢漁港は、北防波堤など外側の堤防の多くが立入禁止との情報があります。堤防の先や柵・看板のある所には入らず、開いている港内の岸壁だけを使い、漁の作業を優先してください。三沢漁港はカレイの投げ釣りやサビキが楽しめる青森県三沢市の釣り場。港内に駐車場・トイレ・コンビニがそろい、米軍基地の街ならではの国際色豊かな雰囲気も魅力。",
    limitedAccess: true,
  },
  // 鰺ヶ沢港
  "ajigasawa-ko": {
    fishingBan: {
      scope: "partial",
      reason: "鰺ヶ沢漁港は、冬の間、北防波堤と第二東防波堤が閉鎖されると、釣りサイトが伝えています（2020年度は11月1日から1月31日まで）。別のサイトも、11月から2月はハタハタ漁の安全のため入れない期間があるとしています。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba2/aomoriajigasawagyokou.html", "https://uosoku.com/ajigasawa/"],
      sourceNote: "釣りサイト2つの記述です（1つは2020年度の期間、もう1つは2026年12月に確認）。鰺ヶ沢町・青森県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※鰺ヶ沢漁港の北防波堤と第二東防波堤は、ハタハタ漁の時期を中心に冬の間は閉鎖・立入禁止との情報があります。期間は年で変わることがあるので、現地のバリケードと看板で確かめ、閉じている所には入らないでください。鰺ヶ沢町の港でアジ・サバのサビキ釣りが盛ん。その名の通りアジがよく釣れることで知られ、夏はアジ・サバ、秋にはハマチ（イナダ）の回遊も狙える。寒い時期はカレイやメバルの根魚釣りも楽しめ、白神山地を望む日本海の好ロケーション。",
  },
  // 鰺ヶ沢漁港南防波堤
  "ajigasawa-minami-bohatei": {
    fishingBan: {
      scope: "partial",
      reason: "鰺ヶ沢漁港は、冬の間、北防波堤と第二東防波堤が閉鎖されると、釣りサイトが伝えています（2020年度は11月1日から1月31日まで）。別のサイトも、11月から2月はハタハタ漁の安全のため入れない期間があるとしています。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba2/aomoriajigasawagyokou.html", "https://uosoku.com/ajigasawa/"],
      sourceNote: "釣りサイト2つの記述です（1つは2020年度の期間、もう1つは2026年12月に確認）。鰺ヶ沢町・青森県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※鰺ヶ沢漁港の北防波堤と第二東防波堤は、ハタハタ漁の時期を中心に冬の間は閉鎖・立入禁止との情報があります。期間は年で変わることがあるので、現地のバリケードと看板で確かめ、閉じている所には入らないでください。日本海に面した鰺ヶ沢町の漁港。南防波堤からは広範囲を探れ、アジ・サバのサビキ釣りやクロダイのウキ釣りが楽しめる。夏〜秋がベストシーズン。",
  },
  // 三沢港
  "misawa-ko": {
    fishingBan: {
      scope: "partial",
      reason: "三沢漁港は、北防波堤など外側の堤防の多くが立入禁止で、フェンスが置かれている所もあると、複数の釣りサイトが伝えています。釣りは港内の岸壁が中心とされています。三沢市は漁港公園への立入禁止も知らせていますが、範囲は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/aomori/misawa/", "https://t.turihiroba.com/turiba3/aomorimisawagyokou.html"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月18日更新、もう1つは日付なし）。県・三沢市の公式の内容は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※三沢漁港は、北防波堤など外側の堤防の多くが立入禁止との情報があります。堤防の先や柵・看板のある所には入らず、開いている港内の岸壁だけを使い、漁の作業を優先してください。太平洋に面した三沢市の港。米軍基地の近くにあり、投げ釣りでカレイ、サビキでイワシ・サバが安定して釣れる。秋にはハゼのちょい投げも好調。",
    limitedAccess: true,
  },
  // 野辺地港
  "noheji-kou6": {
    fishingBan: {
      scope: "partial",
      reason: "野辺地港は、大きく沖へ伸びる赤灯台の波止が立入禁止になっていると、複数の釣りサイトが伝えています。西側の堤防の先にも立入禁止の看板があるとされています。釣りは手前の岸壁が中心です。青森県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba3/aomorinohejikou.html", "https://uosoku.com/home/touhoku/aomori/nohezik/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月22日更新、もう1つは日付なし）。青森県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※野辺地港は、赤灯台のある波止と西側の堤防の先が立入禁止との情報があります。看板のある波止には入らず、手前の岸壁でも現地の表示を確かめてください。下北半島の付け根に位置する陸奥湾の港。カレイやハゼの投げ釣りが中心で冬場はワカサギ釣りも楽しめる。",
    limitedAccess: true,
  },
  // 尾駮漁港
  "obuchi-port-a11": {
    fishingBan: {
      scope: "partial",
      reason: "尾駮漁港は、外側（北側）の防波堤にフェンスが設けられ、立入禁止になっていると、複数の釣りサイトが伝えています。過去に死亡事故があったとも書かれています。釣りは港内の岸壁が中心とされています。県や六ヶ所村の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/shimokita/", "https://t.turihiroba.com/turiba3/aomoriroltukasyomura.html"],
      sourceNote: "釣りサイト2つの記述です（日付の記載なし、2026年12月に確認）。青森県・六ヶ所村の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※尾駮漁港の外側（北側）の防波堤は、フェンスがあり立入禁止との情報があります。防波堤には入らず、開いている港内の岸壁でも看板と漁の作業を優先してください。六ヶ所村の太平洋側に位置する港。尾駮沼の近くでシーバスやヒラメが狙え、秋にはサケの遡上も見られる。",
    limitedAccess: true,
  },
  // 三沢市三沢港南堤防
  "misawa-south-breakwater-a12": {
    fishingBan: {
      scope: "partial",
      reason: "三沢漁港は、北防波堤など外側の堤防の多くが立入禁止で、フェンスが置かれている所もあると、複数の釣りサイトが伝えています。釣りは港内の岸壁が中心とされています。三沢市は漁港公園への立入禁止も知らせていますが、範囲は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/aomori/misawa/", "https://t.turihiroba.com/turiba3/aomorimisawagyokou.html"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月18日更新、もう1つは日付なし）。県・三沢市の公式の内容は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※三沢漁港は、北防波堤など外側の堤防の多くが立入禁止との情報があります。堤防の先や柵・看板のある所には入らず、開いている港内の岸壁だけを使い、漁の作業を優先してください。三沢港の南側にある堤防。太平洋の回遊魚を狙えるポイントで、夏〜秋はイナダの回遊もある。",
    limitedAccess: true,
  },
  // 鰺ヶ沢町舞戸漁港
  "ajigasawa-maito-port-a13": {
    fishingBan: {
      scope: "partial",
      reason: "鰺ヶ沢漁港は、冬の間、北防波堤と第二東防波堤が閉鎖されると、釣りサイトが伝えています（2020年度は11月1日から1月31日まで）。別のサイトも、11月から2月はハタハタ漁の安全のため入れない期間があるとしています。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba2/aomoriajigasawagyokou.html", "https://uosoku.com/ajigasawa/"],
      sourceNote: "釣りサイト2つの記述です（1つは2020年度の期間、もう1つは2026年12月に確認）。鰺ヶ沢町・青森県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※鰺ヶ沢漁港の北防波堤と第二東防波堤は、ハタハタ漁の時期を中心に冬の間は閉鎖・立入禁止との情報があります。期間は年で変わることがあるので、現地のバリケードと看板で確かめ、閉じている所には入らないでください。鰺ヶ沢の中心部に近い舞戸漁港。",
  },
  // 青森市油川漁港
  "aomori-aburakawa-port-a13": {
    fishingBan: {
      scope: "partial",
      reason: "青森県の青森港管理所は、高潮などの危険があるとして釣りを禁止し、防波堤や岸壁を関係者以外立入禁止としています。油川漁港も青森港の区域にあり釣り禁止だと、釣りサイトが伝えています。県のページには、油川漁港が対象かどうかは書かれていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-FAQ.html", "https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-09-riyou.html", "https://uosoku.com/home/touhoku/aomori/aburakawag/"],
      sourceNote: "青森港の禁止は県の公式です。油川漁港が対象だとするのは釣りサイト1つの記述（2026年12月更新、2021年の書き込みも同じ内容）で、県の公式では確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※青森港では釣りが禁止され、岸壁や防波堤は関係者以外立入禁止です。油川漁港も釣り禁止との情報があります。県の案内に油川の名前はないため、現地の看板で確かめてください。陸奥湾の奥に面する油川漁港。",
    limitedAccess: true,
  },
  // 青森市浅虫温泉堤防
  "aomori-asamushi-breakwater-a13": {
    fishingBan: {
      scope: "partial",
      reason: "青森県の青森港管理所は、高潮などの危険があるとして釣りを禁止し、防波堤は関係者以外の出入りを制限しています。国の資料では浅虫にも青森港の緑地があり、青森港の一部です。ただし、県のページには浅虫の堤防が対象かどうかまでは書かれていません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-FAQ.html", "https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-09-riyou.html", "https://www.pa.thr.mlit.go.jp/s002/050/010/020/kouwanryokuchiH28.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※青森港の港湾施設では釣りが禁止され、防波堤は関係者以外立入禁止です。浅虫の堤防が対象かは県の案内に書かれていないため、現地の看板で確かめ、釣りは浅虫海づり公園（4月末〜10月中旬）を使ってください。浅虫温泉街にある堤防釣り場。",
    limitedAccess: true,
  },
  // 深浦港
  "fukaura-port": {
    fishingLimit: {
      label: "まき餌（コマセ）釣りは禁止",
      forbidden: ["chum"],
      reason: "青森県西部海区漁業調整委員会の指示で、深浦町の横磯・深浦・広戸・追良瀬の地先の海は、全域で遊漁者のまき餌釣りが禁止されています。今の指示の期間は2027年3月31日までです。まき餌を使わない釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/seibu_hukaurahoka.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
      confirmedAt: CONFIRMED,
    },
    description: "白神山地の麓、日本海に面した小さな港。真鯛やクロダイの実績があり、エギングでアオリイカも狙える穴場。まき餌（コマセ）釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
    methods: { kurodai: "", aji: "" },
  },
  // むつ市大畑漁港
  "mutsu-oohata-gyokou6": {
    fishingLimit: {
      label: "まき餌禁止、秋は河口のサケ釣り禁止",
      forbidden: ["chum"],
      reason: "青森県東部海区漁業調整委員会の指示で、大畑漁港の東防波堤に囲まれた港内と、第1東防波堤から北の海では、遊漁者のまき餌釣りが禁止です（2027年3月31日まで）。大畑川の河口付近では、10月から12月にさお釣り・手釣りでサケを捕ることも禁止されています。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/tobu_oohata.pdf", "https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "下北半島北部の津軽海峡に面した漁港。秋のサケ釣りが有名で河口付近は釣り人で賑わう。イカ釣りも盛んで夜の漁火が幻想的。まき餌禁止、秋は河口のサケ釣り禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
    methods: { hokke: "" },
  },
  // 大畑漁港外防波堤
  "ohata-soto-bohatei": {
    fishingLimit: {
      label: "まき餌禁止、秋は河口のサケ釣り禁止",
      forbidden: ["chum"],
      reason: "青森県東部海区漁業調整委員会の指示で、大畑漁港の東防波堤に囲まれた港内と、第1東防波堤から北の海では、遊漁者のまき餌釣りが禁止です（2027年3月31日まで）。大畑川の河口付近では、10月から12月にさお釣り・手釣りでサケを捕ることも禁止されています。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/tobu_oohata.pdf", "https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "下北半島北東部の太平洋に面した漁港。外防波堤からは潮通しが良く、根魚や回遊魚が期待できる。イカ釣りの好ポイントとしても知られる。まき餌禁止、秋は河口のサケ釣り禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 白糠漁港
  "shiranuka-gyoko-aomori": {
    fishingLimit: {
      label: "港内はまき餌（コマセ）釣り禁止",
      forbidden: ["chum"],
      reason: "青森県東部海区漁業調整委員会の指示で、東通村の白糠漁港は、北護岸・東防波堤・東護岸と南防波堤に囲まれた港内で、遊漁者のまき餌釣りが禁止されています。今の指示の期間は2027年3月31日までです。まき餌を使わない釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/tobu_shiranuka.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
      confirmedAt: CONFIRMED,
    },
    description: "青森県八戸市南部の太平洋に面した漁港。投げ釣りでカレイが安定して釣れ、根魚のブラクリ釣りも楽しめる。種差海岸に近く景勝地としても知られる。港内はまき餌（コマセ）釣り禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
    methods: { saba: "" },
  },
  // 五所川原市十三漁港
  "jusangyoko": {
    fishingLimit: {
      label: "十三湖の水戸口周辺はまき餌釣り禁止",
      reason: "青森県西部海区漁業調整委員会の指示で、十三湖の水戸口（海への出口）の中央から半径1,000m以内では、遊漁者のまき餌釣りが禁止されています。今の指示の期間は2027年3月31日までです。まき餌を使わない釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/seibu_jyusan.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 浅虫温泉海づり公園
  "asamushi-umizuri-kouen6": {
    fishingLimit: {
      label: "4月末〜10月中旬の昼間だけ営業",
      forbidden: ["night"],
      reason: "青森市が営む有料の釣り施設で、決まった期間と時間だけ釣りができます。2026年度は4月29日から10月12日まで、9時から17時（10月は16時まで）、毎週火曜休み（祝日なら翌平日）でした。持ち込みの竿は2本までで、荒天の日は臨時休園します。",
      sourceUrls: ["https://www.city.aomori.aomori.jp/sangyo_koyou/nourinsuisangyou/1004278/1004288.html"],
      confirmedAt: CONFIRMED,
    },
    description: "陸奥湾に面した浅虫温泉街にある海釣り公園。桟橋が整備されており手ぶらで気軽に釣りが楽しめる。温泉と釣りのセットで家族旅行にも人気。4月末〜10月中旬の昼間だけ営業。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 百石漁港
  "momoishi-gyokou6": {
    fishingLimit: {
      label: "河口付近のサケ釣り禁止（10〜12月）",
      reason: "青森県東部海区漁業調整委員会の指示で、奥入瀬川の河口付近の海では毎年秋にサケの採捕が制限されています。2026年は10月1日から12月31日まで、さお釣りと手釣りでサケを釣ることが禁止です。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf", "https://www.pref.aomori.lg.jp/soshiki/kaiku/files/kiseizutoubu.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // おいらせ町百石漁港北堤防
  "oirase-momoishi-north-breakwater-a12": {
    fishingLimit: {
      label: "河口付近のサケ釣り禁止（10〜12月）",
      reason: "青森県東部海区漁業調整委員会の指示で、奥入瀬川の河口付近の海では毎年秋にサケの採捕が制限されています。2026年は10月1日から12月31日まで、さお釣りと手釣りでサケを釣ることが禁止です。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf", "https://www.pref.aomori.lg.jp/soshiki/kaiku/files/kiseizutoubu.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 東通村尻屋崎
  "higashidori-shiriyazaki-rocky-a12": {
    fishingLimit: {
      label: "夜間と冬（12〜3月）は入れない",
      forbidden: ["night"],
      reason: "尻屋崎に入る道のゲートは開く時間が決まっています。青森県の公式観光サイトでは、4月は8時から15時45分、5月から11月は7時から16時45分まで、12月から3月の冬の間は閉鎖と案内されています。夜や早朝の釣りはできません。",
      sourceUrls: ["https://aomori-tourism.com/spot/detail_49.html", "https://simokita.org/sight/siriya/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 今別町袰月海岸
  "imabetsu-horotsuki-beach-a12": {
    fishingLimit: {
      label: "まき餌（コマセ）釣りは禁止",
      forbidden: ["chum"],
      reason: "青森県西部海区漁業調整委員会の指示で、今別町の袰月の地先では、大泊との境から高野崎までを結ぶ線の内側で、遊漁者のまき餌釣りが禁止されています。今の指示の期間は2027年3月31日までです。まき餌を使わない釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/seibu_hototsuki.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 中泊町権現崎磯
  "nakadomari-gongenzaki-rocky-a12": {
    fishingLimit: {
      label: "南側（下前側）はまき餌釣り禁止",
      reason: "青森県西部海区漁業調整委員会の指示で、権現崎の先端から下前側（南側）の海では、岸から沖600〜800mほどまで、遊漁者のまき餌釣りが禁止されています。今の指示の期間は2027年3月31日までです。区域図では、岬の北側と小泊港の側は対象に入っていません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/seibu_kodomari.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 八戸市鮫漁港
  "hachinohe-same-port-a13": {
    fishingLimit: {
      label: "港内のサケ釣り禁止（10〜12月）",
      reason: "青森県東部海区漁業調整委員会の指示で、新井田川と馬淵川の河口につながる八戸港内（蕪島まで）では毎年秋にサケの採捕が制限されています。2026年は10月1日から12月31日まで、さお釣りと手釣りが禁止です。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf", "https://www.pref.aomori.lg.jp/soshiki/kaiku/files/kiseizutoubu.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 深浦町岡崎海岸
  "fukaura-okazaki-beach-a13": {
    fishingLimit: {
      label: "まき餌（コマセ）釣りは禁止",
      forbidden: ["chum"],
      reason: "青森県西部海区漁業調整委員会の指示で、深浦町の横磯・深浦・広戸・追良瀬の地先の海は、全域で遊漁者のまき餌釣りが禁止されています。今の指示の期間は2027年3月31日までです。まき餌を使わない釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/seibu_hukaurahoka.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
      confirmedAt: CONFIRMED,
    },
    description: "世界遺産白神山地のふもとに広がる岡崎海岸。磯混じりのサーフでクロダイやキスが狙える。まき餌（コマセ）釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
  },
  // 深浦町行合崎磯
  "fukaura-yukiaizaki-rocky-a13": {
    fishingLimit: {
      label: "まき餌（コマセ）釣りは禁止",
      forbidden: ["chum"],
      reason: "青森県西部海区漁業調整委員会の指示で、深浦町の横磯・深浦・広戸・追良瀬の地先の海は、全域で遊漁者のまき餌釣りが禁止されています。今の指示の期間は2027年3月31日までです。まき餌を使わない釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/seibu_hukaurahoka.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
      confirmedAt: CONFIRMED,
    },
    description: "日本海に突き出た行合崎の磯場。春のメバルと秋のアオリイカエギングが面白い。まき餌（コマセ）釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
  },
};
