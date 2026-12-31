import type { PrefBanEntry } from "./types";

/** 静岡県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/shizuoka.md */
const CONFIRMED = "2026-12-31";

export const SHIZUOKA_ENTRIES: Record<string, PrefBanEntry> = {
  // 御前崎港堤防
  "omaezaki-ko-teibo": {
    fishingBan: {
      scope: "full",
      reason: "静岡県御前崎港管理事務所の「御前崎港ハーバーセーフティマップ」は、港の5つの防波堤を立ち入り禁止、西・中央・東の各埠頭を関係者以外立ち入り禁止と示しています。ふだんは釣りで入れず、岸壁を開放する催しの日だけが例外です。",
      sourceUrls: ["https://www.pref.shizuoka.jp/machizukuri/kowan/1083737/1083717/1085514.html", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/085/514/o-hsm.pdf", "https://www.mlit.go.jp/kowan/content/001731862.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "御前崎港の堤防です。静岡県の御前崎港管理事務所の地図では、港の5つの防波堤は立ち入り禁止で、埠頭も関係者以外は入れません。堤防には入らず、別の釣り場を選んでください。岸壁を開放する催しの日は、御前崎市の案内で確かめられます。",
  },
  // 大川港
  "okawa-port": {
    fishingBan: {
      scope: "partial",
      reason: "大川漁港では、堤防の外側に積まれた消波ブロックの上が立入禁止になっていると、2つの釣りサイトが伝えています。船着場や漁船の作業場所の近くでも、竿を出さないよう呼びかけています。漁港を管理する東伊豆町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishing-field.com/detail?id=19", "https://bonjourphoto.yokohama/izu-okawa-port-fishing.html"],
      sourceNote: "釣りサイト2件の情報。東伊豆町の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※堤防の外側の消波ブロックは立入禁止との情報があります。釣りは堤防の内側からにして、船着場や漁船の近くは避け、現地の看板に従ってください。東伊豆町の静かな漁港。大川温泉の近く。",
    limitedAccess: true,
  },
  // 中木港
  "nakagi-port": {
    fishingBan: {
      scope: "partial",
      reason: "中木港では、西側の堤防が落石の危険で立入禁止になっていると、複数の釣りサイトが伝えています。堤防の上段や外側での夜釣りも禁止で、現地にその表示があるそうです。漁港を管理する南伊豆町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turidoco.com/home/blog/389", "https://uosoku.com/home/tokai/shizuoka/izu/nakagi/", "https://fish-beginner.com/minamiizu-nakagi", "https://fishing-field.com/detail?id=44"],
      sourceNote: "釣りサイト4件（2023年7月、2023年11月時点、2026年11月更新、日付なし1件）。南伊豆町の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※西側の堤防は立入禁止、堤防の上段や外側での夜釣りは禁止との情報があります。夏は渡し船の利用客で混み合います。現地の表示に従ってください。南伊豆の漁師町・中木の港。ヒリゾ浜への渡し船の出発地としても有名。",
    limitedAccess: true,
  },
  // 下田港堤防
  "shimoda-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "下田港では、犬走堤防と福浦堤防に立入禁止の表示があり、魚市場前の突堤も関係者以外立入禁止だと、複数の釣りサイトが伝えています。竿を出せるのは、まどが浜海遊公園や柿崎の弁天島の周辺などに限られるそうです。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/shimoda-port-fishing.html", "https://fish-beginner.com/minamiizu-shimodakou", "https://turidoco.com/home/blog/388"],
      sourceNote: "釣りサイト3件（2021年7月時点、2023年7月、2026年12月確認）。静岡県・下田市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※犬走堤防・福浦堤防・魚市場前の突堤は立入禁止との情報があります。釣りをするなら、まどが浜海遊公園や柿崎の弁天島の周辺など、柵や表示のない場所を選んでください。伊豆半島の南の端にある港です。アジやクロダイ、アオリイカなどが狙えます。",
    limitedAccess: true,
  },
  // 下田港
  "shimoda-port": {
    fishingBan: {
      scope: "partial",
      reason: "下田港では、犬走堤防と福浦堤防に立入禁止の表示があり、魚市場前の突堤も関係者以外立入禁止だと、複数の釣りサイトが伝えています。竿を出せるのは、まどが浜海遊公園や柿崎の弁天島の周辺などに限られるそうです。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/shimoda-port-fishing.html", "https://fish-beginner.com/minamiizu-shimodakou", "https://turidoco.com/home/blog/388"],
      sourceNote: "釣りサイト3件（2021年7月時点、2023年7月、2026年12月確認）。静岡県・下田市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※犬走堤防・福浦堤防・魚市場前の突堤は立入禁止との情報があります。釣りをするなら、まどが浜海遊公園や柿崎の弁天島の周辺など、柵や表示のない場所を選んでください。伊豆半島南端の港。黒潮の影響で魚種が豊富。アジ、クロダイ、アオリイカなど四季を通じて楽しめる。",
    limitedAccess: true,
  },
  // 伊豆下田港
  "izu-shimoda-port": {
    fishingBan: {
      scope: "partial",
      reason: "下田港では、犬走堤防と福浦堤防に立入禁止の表示があり、魚市場前の突堤も関係者以外立入禁止だと、複数の釣りサイトが伝えています。竿を出せるのは、まどが浜海遊公園や柿崎の弁天島の周辺などに限られるそうです。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/shimoda-port-fishing.html", "https://fish-beginner.com/minamiizu-shimodakou", "https://turidoco.com/home/blog/388"],
      sourceNote: "釣りサイト3件（2021年7月時点、2023年7月、2026年12月確認）。静岡県・下田市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※犬走堤防・福浦堤防・魚市場前の突堤は立入禁止との情報があります。釣りをするなら、まどが浜海遊公園や柿崎の弁天島の周辺など、柵や表示のない場所を選んでください。伊豆半島南端の港。黒潮の影響で魚種豊富。イサキやカンパチなど暖かい海の魚が多い。開国の街の歴史も魅力。",
    limitedAccess: true,
  },
  // 須崎港
  "suzaki-port-shimoda": {
    fishingBan: {
      scope: "partial",
      reason: "須崎港は夜釣りが禁止で、東側の堤防の先端は立入禁止になっていると、複数の釣りサイトが伝えています。先端のテトラ帯には有刺鉄線が張られているそうです。漁港を管理する下田市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-beginner.com/minamiizu-suzaki", "https://fishing-field.com/detail.php?id=30", "https://hama-angler.com/archives/34971"],
      sourceNote: "釣りサイト3件（2023年7月、2026年10月更新、日付なし1件）。下田市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "夜釣りは禁止との情報",
      forbidden: ["night"],
      reason: "須崎港は夜釣りが禁止だと、複数の釣りサイトが伝えています。漁港を管理する下田市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-beginner.com/minamiizu-suzaki", "https://fishing-field.com/detail.php?id=30", "https://hama-angler.com/archives/34971"],
      sourceNote: "釣りサイト3件（2023年7月、2026年10月更新、日付なし1件）。下田市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※夜釣りは禁止で、東側の堤防の先端は立入禁止との情報があります。昼に、柵や表示のない場所で釣りをして、暗くなる前に片付けてください。下田市須崎半島にある漁港。須崎御用邸で知られるエリア。",
    limitedAccess: true,
  },
  // いるか浜
  "iruka-beach": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県熱海土木事務所は、管理する港湾・漁港の堤防や岸壁での釣りをすべて禁止と案内しています。いるか浜の隣の川奈港は、県が管理する伊東港の一部です。また川奈の決められた海面では、4月1日から9月30日までいか類の採捕が禁止です。",
      sourceUrls: ["https://www.pref.shizuoka.jp/machizukuri/dobokujimusho/atamidoboku/1047126/1047133.html", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-10itouatamiika.pdf", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=114"],
      confirmedAt: CONFIRMED,
    },
    description: "※隣の堤防は、県の案内では釣り禁止です。白灯のある堤防は立入禁止です。夏は海水浴場になります。4〜9月は決められた海面でイカ類も釣れません。現地の看板で確かめてください。伊東市の人工ビーチ。夏は海水浴場だが、春秋は投げ釣りでキスが好調。",
    limitedAccess: true,
  },
  // 川奈港
  "kawana-port": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県熱海土木事務所は、港湾・漁港の堤防や岸壁での釣りを「全て禁止」と案内しています（2023年1月）。川奈港は、県が管理する伊東港の川奈地区です。案内に川奈の名前はなく、釣りサイトには一部の堤防は禁止ではないとする記述もあります。",
      sourceUrls: ["https://www.pref.shizuoka.jp/machizukuri/dobokujimusho/atamidoboku/1047126/1047133.html", "https://www.pref.shizuoka.jp/machizukuri/kowan/1003578/1029642.html", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-10itouatamiika.pdf", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=114"],
      confirmedAt: CONFIRMED,
    },
    description: "※県は、管理する港の堤防や岸壁での釣りをすべて禁止と案内しています。この案内に川奈の名前は書かれておらず、範囲は言い切れません。釣りの前に静岡県熱海土木事務所の案内と現地の看板で確かめてください。伊東市の南部にある港です。",
    limitedAccess: true,
  },
  // 西伊豆・土肥港
  "nishiizu-toi-kou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "土肥港では、港の中央へ延びる突堤の入口に立入禁止の看板があると、複数の釣りサイトが伝えています。2023年11月の時点で港内は関係者以外立入禁止だとするサイトもあります。港を管理する静岡県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/toi-port-fishing.html", "https://fish-beginner.com/nishiizu-toi", "https://turidoco.com/home/blog/389"],
      sourceNote: "釣りサイト3件（2023年7月、2023年11月時点、2026年12月確認）。静岡県・伊豆市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※港の中央の突堤と、旧港の関係者用の区域は立入禁止との情報があります。釣りができるのは屋形堤防などに限られるとされているため、現地の看板で確かめてください。伊豆市土肥にある、駿河湾に面した港です。",
    limitedAccess: true,
  },
  // 土肥港
  "toi-kou": {
    fishingBan: {
      scope: "partial",
      reason: "土肥港では、港の中央へ延びる突堤の入口に立入禁止の看板があると、複数の釣りサイトが伝えています。2023年11月の時点で港内は関係者以外立入禁止だとするサイトもあります。港を管理する静岡県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/toi-port-fishing.html", "https://fish-beginner.com/nishiizu-toi", "https://turidoco.com/home/blog/389"],
      sourceNote: "釣りサイト3件（2023年7月、2023年11月時点、2026年12月確認）。静岡県・伊豆市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※港の中央の突堤と、旧港の関係者用の区域は立入禁止との情報があります。釣りができるのは屋形堤防などに限られるとされているため、現地の看板で確かめてください。駿河湾に面し、初夏〜冬は夕マヅメのサビキでアジ、秋はエギングでアオリイカが好調。冬場はウキフカセでメジナ、夜は穴釣りでカサゴも。",
    limitedAccess: true,
  },
  // 御前崎港
  "omaezaki-ko-shizuoka": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県御前崎港管理事務所の「御前崎港ハーバーセーフティマップ」は、港の5つの防波堤を立ち入り禁止、西・中央・東の各埠頭を関係者以外立ち入り禁止と示しています。マリンパークの浜と園地は、この図では立入禁止になっていません。",
      sourceUrls: ["https://www.pref.shizuoka.jp/machizukuri/kowan/1083737/1083717/1085514.html", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/085/514/o-hsm.pdf", "https://www.mlit.go.jp/kowan/content/001731862.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※御前崎港の5つの防波堤は立入禁止、西・中央・東の各埠頭は関係者以外立入禁止です。釣りをするときは、立入禁止の区域の外に限り、現地の看板で確かめてください。御前崎市の駿河湾の入口にある港です。",
    limitedAccess: true,
  },
  // 御前崎港・新堤防
  "omaezaki-shin-teihou-a9": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県御前崎港管理事務所の「御前崎港ハーバーセーフティマップ」は、港の5つの防波堤を立ち入り禁止、西・中央・東の各埠頭を関係者以外立ち入り禁止と示しています。「新堤防」という名前は図にありません。",
      sourceUrls: ["https://www.pref.shizuoka.jp/machizukuri/kowan/1083737/1083717/1085514.html", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/085/514/o-hsm.pdf", "https://www.mlit.go.jp/kowan/content/001731862.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※御前崎港の5つの防波堤は立入禁止、西・中央・東の各埠頭は関係者以外立入禁止です。「新堤防」がどの堤防を指すかは公式の図では確かめられていませんが、図にある防波堤はどれも入れません。御前崎港の堤防として登録されている場所です。",
    limitedAccess: true,
  },
  // 稲取港
  "inatori-port": {
    fishingBan: {
      scope: "partial",
      reason: "稲取港では、2023年11月の時点で各堤防の入口に立入禁止の看板があり、ほぼ釣りができないと釣りサイトが伝えています。2026年8月更新の別のサイトも、白灯の先端は立入禁止で新堤にフェンスがあるとしています。県や町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turidoco.com/home/blog/388", "https://uosoku.com/home/tokai/shizuoka/izu/inatori/", "https://fish-beginner.com/higashiizu-inatori"],
      sourceNote: "釣りサイト3件（2023年7月、2023年11月時点、2026年8月更新）。県・東伊豆町の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※稲取港の堤防は、入口に立入禁止の看板があるとの情報があります。特に白灯の堤防の先端と新堤には入らないでください。竿を出せる場所があるかは、現地の看板で確かめてください。東伊豆最大級の漁港。金目鯛の水揚げで全国的に有名。",
    limitedAccess: true,
  },
  // 稲取港堤防
  "inatori-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "稲取港では、2023年11月の時点で各堤防の入口に立入禁止の看板があり、ほぼ釣りができないと釣りサイトが伝えています。2026年8月更新の別のサイトも、白灯の先端は立入禁止で新堤にフェンスがあるとしています。県や町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turidoco.com/home/blog/388", "https://uosoku.com/home/tokai/shizuoka/izu/inatori/", "https://fish-beginner.com/higashiizu-inatori"],
      sourceNote: "釣りサイト3件（2023年7月、2023年11月時点、2026年8月更新）。県・東伊豆町の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※稲取港の堤防は、入口に立入禁止の看板があるとの情報があります。特に白灯の堤防の先端と新堤には入らないでください。竿を出せる場所があるかは、現地の看板で確かめてください。東伊豆の風光明媚な漁港。黒潮が近く年間を通じて多彩な魚が狙える。",
    limitedAccess: true,
  },
  // 見高磯
  "midaka-iso": {
    fishingBan: {
      scope: "partial",
      reason: "静岡海区漁業調整委員会の指示で、東伊豆町稲取から河津町見高にかけての海岸と、その沖合約1.4キロまでの海面では、一年中、魚類を採ることが禁止されています。魚を増やすための増殖場がある区域で、釣りも例外になっていません。",
      sourceUrls: ["https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-7saihokinshi.pdf", "https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisanshigen/1047551/1028141.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※見高から稲取側へかけての海岸の一部は、一年中、魚を採ることが禁止の区域です。境は現地の標識（見高と稲取に設置）と県の区域図で確かめ、区域の中では竿を出さないでください。東伊豆の本格磯釣りポイント。ゴロタ石と岩礁が続く磯場で、メジナやクロダイのフカセ釣りが有名。春秋のアオリイカも実績が高い上級者向けの磯。",
    limitedAccess: true,
  },
  // 三津浜
  "mitohama-port": {
    fishingBan: {
      scope: "partial",
      reason: "内浦漁港の三津では、沖へ延びるL字型の防波堤が立入禁止になっていると、複数の釣りサイトが伝えています。港の中も釣り禁止になったとするサイトがあります。漁港を管理する沼津市のページには制限区域の地図がありますが、釣りの可否は書かれていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/uchiura-port-fishing.html", "https://cat-land-fishing.jp/numazu-tsuri/", "https://tsuribaannai.com/izupeninsula/", "https://www.city.numazu.shizuoka.jp/shisei/office/ichiran/sangyo/suisan/new_cov_seigen.htm"],
      sourceNote: "釣りサイト3件（2021年、2024年時点、2026年12月確認）。沼津市の公式ページ（2024年4月1日更新）に釣り禁止の記載は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三津の沖へ延びる防波堤は立入禁止で、港の中も釣り禁止との情報があります。竿を出す前に、現地の看板か、漁港を管理する沼津市の水産海浜課に確かめてください。沼津市の内浦湾に面した三津浜。三津シーパラダイスに隣接し、駿河湾の深い地形がすぐそばに迫る独特な環境。深場のため冬場でもアジの回遊があり通年で釣りが楽しめる。",
    limitedAccess: true,
  },
  // 内浦漁港
  "uchiura-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "内浦漁港の三津では、沖へ延びるL字型の防波堤が立入禁止になっていると、複数の釣りサイトが伝えています。港の中も釣り禁止になったとするサイトがあります。漁港を管理する沼津市のページには制限区域の地図がありますが、釣りの可否は書かれていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/uchiura-port-fishing.html", "https://cat-land-fishing.jp/numazu-tsuri/", "https://tsuribaannai.com/izupeninsula/", "https://www.city.numazu.shizuoka.jp/shisei/office/ichiran/sangyo/suisan/new_cov_seigen.htm"],
      sourceNote: "釣りサイト3件（2021年、2024年時点、2026年12月確認）。沼津市の公式ページ（2024年4月1日更新）に釣り禁止の記載は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三津の沖へ延びる防波堤は立入禁止で、港の中も釣り禁止との情報があります。竿を出す前に、現地の看板か、漁港を管理する沼津市の水産海浜課に確かめてください。沼津市内浦長浜、駿河湾の内浦湾に面した静かな漁港。水深があり、4月〜11月はカゴ釣りのマダイとウキフカセのクロダイが朝マヅメに実績十分。5月〜11月はサビキ釣りのアジが夕マヅメに安定し、9月〜12月は朝のルアーでカマスの回遊も狙える。港周辺に無料駐車場とトイレがあり、無料で釣りができるのも魅力。JR沼津駅からバスで約30分、東名沼津ICから車で約25分。",
    limitedAccess: true,
  },
  // 沼津港外防波堤
  "numazu-sotobouchoutei-e8": {
    fishingBan: {
      scope: "partial",
      reason: "沼津港の外港にある赤灯台・白灯台の堤防は立入禁止になっていると、複数の釣りサイトが伝えています。沖側の堤防は途中が施設の敷地になり、通り抜けられないそうです。港を管理する静岡県や沼津市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/numazuport/", "https://tokyo360photo.com/numadu-port-fishing", "https://fishingoody.com/numazu-port-fishing/", "https://bonjourphoto.yokohama/numazu-sea-fishing-points.html"],
      sourceNote: "釣りサイト4件（2022年6月、2024年8月、2026年10月、2026年12月確認）。静岡県・沼津市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※沼津港の外港にある赤灯台・白灯台の堤防は、立入禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。沼津港の外側にのびる防波堤です。",
    limitedAccess: true,
  },
  // 沼津港・我入道
  "numazu-ganyudo-a10": {
    fishingBan: {
      scope: "partial",
      reason: "沼津港は釣り禁止の区域が広がり、外港の堤防は立入禁止で、釣りができるのは港口公園の駐車場前の護岸など一部だけだと、複数の釣りサイトが伝えています。水門「びゅうお」の周りも制限があるそうです。県や市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/numazuport/", "https://tokyo360photo.com/numadu-port-fishing", "https://fishingoody.com/numazu-port-fishing/", "https://bonjourphoto.yokohama/numazu-sea-fishing-points.html"],
      sourceNote: "釣りサイト4件（2022年6月、2024年8月、2026年10月、2026年12月確認）。静岡県・沼津市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※外港の堤防は立入禁止で、港の中も多くの場所が釣り禁止との情報があります。竿を出せるのは港口公園前の護岸など一部とされているため、現地の看板で確かめてください。沼津市の狩野川の河口に近い場所です。",
    limitedAccess: true,
  },
  // 沼津港外港堤防
  "numazu-gaiko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "沼津港の外港にある赤灯台・白灯台の堤防は立入禁止になっていると、複数の釣りサイトが伝えています。沖側の堤防は途中が施設の敷地になり、通り抜けられないそうです。港を管理する静岡県や沼津市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/numazuport/", "https://tokyo360photo.com/numadu-port-fishing", "https://fishingoody.com/numazu-port-fishing/", "https://bonjourphoto.yokohama/numazu-sea-fishing-points.html"],
      sourceNote: "釣りサイト4件（2022年6月、2024年8月、2026年10月、2026年12月確認）。静岡県・沼津市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※沼津港の外港にある赤灯台・白灯台の堤防は、立入禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。駿河湾に面した沼津港の外港の堤防です。",
    limitedAccess: true,
  },
  // 沼津港外港
  "numazu-gaiko-add3": {
    fishingBan: {
      scope: "partial",
      reason: "沼津港は釣り禁止の区域が広がり、外港の堤防は立入禁止で、釣りができるのは港口公園の駐車場前の護岸など一部だけだと、複数の釣りサイトが伝えています。水門「びゅうお」の周りも制限があるそうです。県や市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/numazuport/", "https://tokyo360photo.com/numadu-port-fishing", "https://fishingoody.com/numazu-port-fishing/", "https://bonjourphoto.yokohama/numazu-sea-fishing-points.html"],
      sourceNote: "釣りサイト4件（2022年6月、2024年8月、2026年10月、2026年12月確認）。静岡県・沼津市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※外港の堤防は立入禁止で、港の中も多くの場所が釣り禁止との情報があります。竿を出せるのは港口公園前の護岸など一部とされているため、現地の看板で確かめてください。駿河湾の奥に位置する沼津港の外港エリア。",
    limitedAccess: true,
  },
  // 沼津内港
  "numazu-naiko": {
    fishingBan: {
      scope: "partial",
      reason: "沼津港は釣り禁止の区域が広がり、外港の堤防は立入禁止で、釣りができるのは港口公園の駐車場前の護岸など一部だけだと、複数の釣りサイトが伝えています。水門「びゅうお」の周りも制限があるそうです。県や市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribaannai.com/numazuport/", "https://tokyo360photo.com/numadu-port-fishing", "https://fishingoody.com/numazu-port-fishing/", "https://bonjourphoto.yokohama/numazu-sea-fishing-points.html"],
      sourceNote: "釣りサイト4件（2022年6月、2024年8月、2026年10月、2026年12月確認）。静岡県・沼津市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※外港の堤防は立入禁止で、港の中も多くの場所が釣り禁止との情報があります。竿を出せるのは港口公園前の護岸など一部とされているため、現地の看板で確かめてください。沼津市の内港です。JR沼津駅から徒歩約15分で、近くに飲食店街があります。",
    limitedAccess: true,
  },
  // 大瀬崎
  "osezaki": {
    fishingBan: {
      scope: "partial",
      reason: "大瀬崎は2020年8月7日から釣り禁止だと、釣具店や複数の釣りサイトが伝えています。地元の漁協・神社・潜水協会などの連名の看板があり、ゴロタ浜や堤防も対象です。漁協の連合会も釣りはできないと答えたそうです。沼津市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.ishiguro-gr.com/stores/blog/detail.php?id=15928", "https://tsuritasu.com/spot_osezaki_ban_20240628/", "https://turidoco.com/home/blog/389"],
      sourceNote: "釣具店の告知（2020年8月）と釣りサイト2件（2024年6月、2026年5月）。沼津市・漁協の公式ページでの公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※大瀬崎は、ゴロタ浜や堤防も含めて釣り禁止との情報があります。地元の漁協などの看板があるとされます。沼津市の公表は確認できていないので、現地の看板で確かめてください。沼津市の、駿河湾に突き出した岬です。",
    limitedAccess: true,
  },
  // 浜名湖・舞阪漁港
  "hamanako-maisaka-e8": {
    fishingBan: {
      scope: "partial",
      reason: "舞阪漁港は、港内のほとんどが関係者以外立入禁止や釣り禁止になっていると、複数の釣りサイトが伝えています。今切口の導流堤（舞阪堤）も立入禁止とされています。漁港を管理する静岡県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://jpcmap.com/fishing/map/shizuoka/western-shizuoka/amihoshiba", "https://cho-hamanako.info/blog/guide/beginner/hamanako-fishing-rules-and-manners/", "https://fish.240.cfbx.jp/spot.php?id=278"],
      sourceNote: "釣りサイト3件（日付なし）。静岡県・浜松市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※港内の多くと今切口の導流堤は立入禁止との情報があります。釣りができるのは網干場などの手前の護岸とされているため、区画のロープや看板のある場所には入らないでください。浜名湖の入り口にあたる舞阪漁港。汽水域と外海の魚が交じり合い、クロダイ・キビレ・シーバスなど多彩なターゲットが狙える。今切口の激流ポイントも有名。",
    limitedAccess: true,
  },
  // 舞阪漁港
  "maisaka-gyokou-hamamatsu-a9": {
    fishingBan: {
      scope: "partial",
      reason: "舞阪漁港は、港内のほとんどが関係者以外立入禁止や釣り禁止になっていると、複数の釣りサイトが伝えています。今切口の導流堤（舞阪堤）も立入禁止とされています。漁港を管理する静岡県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://jpcmap.com/fishing/map/shizuoka/western-shizuoka/amihoshiba", "https://cho-hamanako.info/blog/guide/beginner/hamanako-fishing-rules-and-manners/", "https://fish.240.cfbx.jp/spot.php?id=278"],
      sourceNote: "釣りサイト3件（日付なし）。静岡県・浜松市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※港内の多くと今切口の導流堤は立入禁止との情報があります。釣りができるのは網干場などの手前の護岸とされているため、区画のロープや看板のある場所には入らないでください。浜松市の浜名湖と遠州灘の境に位置する漁港。シーバスやクロダイの魚影が濃く、河口部のルアーゲームが盛んな実力派ポイント。",
    limitedAccess: true,
  },
  // 舞阪港
  "maisaka-port": {
    fishingBan: {
      scope: "partial",
      reason: "舞阪漁港は、港内のほとんどが関係者以外立入禁止や釣り禁止になっていると、複数の釣りサイトが伝えています。今切口の導流堤（舞阪堤）も立入禁止とされています。漁港を管理する静岡県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://jpcmap.com/fishing/map/shizuoka/western-shizuoka/amihoshiba", "https://cho-hamanako.info/blog/guide/beginner/hamanako-fishing-rules-and-manners/", "https://fish.240.cfbx.jp/spot.php?id=278"],
      sourceNote: "釣りサイト3件（日付なし）。静岡県・浜松市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※港内の多くと今切口の導流堤は立入禁止との情報があります。釣りができるのは網干場などの手前の護岸とされているため、区画のロープや看板のある場所には入らないでください。浜名湖の南端、遠州灘への出口に位置する漁港。シラス漁で有名な港だが、堤防釣りでもクロダイ、キビレ、シーバスが好釣果。港内ではサビキでアジやコノシロも狙える。えんばい朝市で新鮮な地魚が手に入り、釣りと食の両方を満喫できるスポット。",
    limitedAccess: true,
  },
  // 浜名湖今切口
  "hamanako-imagiri": {
    fishingBan: {
      scope: "partial",
      reason: "今切口の導流堤は、黄色い看板の先から立入禁止だと、複数の釣りサイトが伝えています。転落などの死亡事故が続いたためとされ、舞阪側も新居側も対象です。手前の護岸では釣りができるとされています。県の公式ページでの公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://jpcmap.com/fishing/map/shizuoka/western-shizuoka/amihoshiba", "https://aichi-turi.com/hamanako-imakiri-maisaka-point/", "https://cho-hamanako.info/blog/guide/beginner/hamanako-fishing-rules-and-manners/", "https://ameblo.jp/sgr01700/entry-12777687845.html"],
      sourceNote: "釣りサイト・ブログ4件（日付なし）。静岡県の公式ページでの公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※今切口の導流堤（舞阪堤など）は、看板の先が立入禁止との情報があります。流れが速く、死亡事故も起きています。導流堤には上がらず、手前の護岸など表示のない場所を選んでください。浜名湖と遠州灘をつなぐ水路です。潮の流れがとても速い場所です。",
    limitedAccess: true,
  },
  // 焼津港・小川港
  "yaizu-ogawa-kou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県焼津漁港管理事務所は、焼津・小川の両地区で、外側の防波堤を立入禁止区域としています。水揚げや荷降ろしをする岸壁の周辺や、漁業者が作業する場所での釣りも控えるよう求めています。市が案内する釣り場は、新港地区のふぃしゅーなです。",
      sourceUrls: ["http://doboku.pref.shizuoka.jp/desaki2/yaizu/news/news22111002.html", "http://doboku.pref.shizuoka.jp/desaki2/yaizu/news/news230914.html", "https://www.city.yaizu.lg.jp/faq/shigoto/suisangyo/suisangyo002.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※外側の防波堤は立入禁止です。水揚げや荷降ろしをする岸壁の周辺では釣りを控えてください。釣りは親水公園「ふぃしゅーな」のフィッシングゾーンなど、認められた場所で。カツオの水揚げで知られる焼津市の港です。",
    limitedAccess: true,
  },
  // 焼津・小川港
  "yaizu-kogawa-kou": {
    fishingBan: {
      scope: "partial",
      reason: "小川港は、県が管理する焼津漁港の小川地区です。静岡県焼津漁港管理事務所は、港の外側の防波堤を立入禁止区域としています。水揚げや荷降ろしをする岸壁の周辺や、漁業者が作業する場所での釣りも控えるよう求めています。",
      sourceUrls: ["http://doboku.pref.shizuoka.jp/desaki2/yaizu/news/news22111002.html", "http://doboku.pref.shizuoka.jp/desaki2/yaizu/news/news230914.html", "https://www.city.yaizu.lg.jp/faq/shigoto/suisangyo/suisangyo002.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※小川港の外側の防波堤は立入禁止です。水揚げや荷降ろしをする岸壁の周辺では釣りを控えてください。立入禁止の範囲は、焼津漁港管理事務所のお知らせの図面で確かめられます。静岡県焼津市の小川港は、生マグロやカツオの水揚げで知られる焼津を代表する漁港のひとつ。8月〜12月は夜のテンヤでタチウオが回遊し、3月〜12月にはウキフカセでクロダイも狙える。夕マヅメが特に好機。",
    limitedAccess: true,
  },
  // 焼津港 新港
  "yaizu-ko-shinko": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県焼津漁港管理事務所は、焼津漁港の外側の防波堤を立入禁止区域とし、新港の岸壁など水揚げや荷降ろしをする場所の周辺でも釣りを控えるよう求めています。新港地区で市が釣り場として案内しているのは、親水公園ふぃしゅーなのフィッシングゾーンです。",
      sourceUrls: ["http://doboku.pref.shizuoka.jp/desaki2/yaizu/news/news22111002.html", "http://doboku.pref.shizuoka.jp/desaki2/yaizu/news/news230914.html", "https://www.city.yaizu.lg.jp/faq/shigoto/suisangyo/suisangyo002.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※外側の防波堤は立入禁止で、水揚げ岸壁の周辺でも釣りを控えるよう求められています。新港地区で釣りをするなら、ふぃしゅーなのフィッシングゾーンを使ってください。マグロやカツオの水揚げで知られる焼津市の港です。",
    limitedAccess: true,
  },
  // 大井川港堤防
  "oigawa-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "大井川港は大部分が立入禁止になり、北防波堤にも入れないと、2026年11月更新の釣りサイトが伝えています。釣具店の案内でも、港内の半分は企業の岸壁で立入禁止です。港を管理する焼津市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/shizuoka/suruga/ooi/", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=112", "https://bonjourphoto.yokohama/oigawa-port-fishing-ban.html"],
      sourceNote: "釣りサイト2件と釣具店の案内（2026年11月更新、2026年12月確認、日付なし1件）。焼津市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※港の大部分と北防波堤は立入禁止との情報があります。企業の岸壁やフェンス、立入禁止の表示がある場所には入らないでください。市などが開く釣り大会の日は扱いが変わります。大井川河口の港でクロダイ・シーバス・アオリイカが狙える。",
    limitedAccess: true,
  },
  // 大井川港
  "oigawa-ko-shizuoka": {
    fishingBan: {
      scope: "partial",
      reason: "大井川港は大部分が立入禁止になり、北防波堤にも入れないと、2026年11月更新の釣りサイトが伝えています。釣具店の案内でも、港内の半分は企業の岸壁で立入禁止です。港を管理する焼津市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/shizuoka/suruga/ooi/", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=112", "https://bonjourphoto.yokohama/oigawa-port-fishing-ban.html"],
      sourceNote: "釣りサイト2件と釣具店の案内（2026年11月更新、2026年12月確認、日付なし1件）。焼津市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※港の大部分と北防波堤は立入禁止との情報があります。企業の岸壁やフェンス、立入禁止の表示がある場所には入らないでください。市などが開く釣り大会の日は扱いが変わります。焼津市の大井川河口に位置する港。秋にはタチウオも接岸する。",
    limitedAccess: true,
  },
  // 多賀港
  "taga-port": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県熱海土木事務所は、港湾・漁港の堤防や岸壁での釣りを「全て禁止」と案内しています（2023年1月）。多賀の港は、県が管理する熱海港の多賀地区です。案内に多賀の名前はなく、釣りサイトには全面禁止ではないとする記述もあります。",
      sourceUrls: ["https://www.pref.shizuoka.jp/machizukuri/dobokujimusho/atamidoboku/1047126/1047133.html", "https://www.pref.shizuoka.jp/machizukuri/kowan/1003578/1029638.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※県は、管理する港の堤防や岸壁での釣りをすべて禁止と案内しています。県が釣り場として案内しているのは、熱海港の海釣り施設です。この案内に多賀の名前は書かれておらず、範囲は言い切れません。釣りの前に静岡県熱海土木事務所の案内と現地の看板で確かめてください。熱海と網代の間にある小さな港です。",
    limitedAccess: true,
  },
  // 熱海サンビーチ護岸
  "atami-sunbeach-gogan": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県熱海土木事務所は、管理する港湾・漁港の堤防や岸壁などの施設での釣りをすべて禁止と案内しています。熱海サンビーチは県が管理する熱海港の海岸にあり、港の堤防や岸壁では釣りができません。砂浜での釣りについての公式の案内は見つかっていません。",
      sourceUrls: ["https://www.pref.shizuoka.jp/machizukuri/dobokujimusho/atamidoboku/1047126/1047133.html", "https://www.pref.shizuoka.jp/machizukuri/kowan/1003578/1029638.html", "https://www.city.atami.lg.jp/shisetsu/bunka/1002073/1002074.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※隣の熱海港の堤防や岸壁は、県が釣りをすべて禁止しています。夏は海水浴場になります。護岸や砂浜で竿を出せるかは、熱海市の公園緑地課か現地の表示で確かめてください。熱海市の温泉街の前にある砂浜と護岸です。",
    limitedAccess: true,
  },
  // 網代漁港
  "ajiro-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県熱海土木事務所は、管理する港湾・漁港の堤防や岸壁での釣りをすべて禁止と案内しています。網代漁港も県の管理で、2016年から立入禁止が徹底されてきました。釣りができるのは、北防波堤の内側を使う予約制の開放日だけです。",
      sourceUrls: ["https://www.pref.shizuoka.jp/machizukuri/dobokujimusho/atamidoboku/1047126/1047133.html", "https://umigo.co.jp/ajiro-fishing-port/", "https://umigo.co.jp/hello-new-fishing-spot/", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-10itouatamiika.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※ふだんは堤防も岸壁も釣り禁止です。竿を出せるのは、北防波堤内側の指定区域を予約制で開く日だけです。開放日はUMIGOの網代漁港のページで確かめてください。熱海市の南に位置する温泉街の漁港。",
    limitedAccess: true,
  },
  // 網代港
  "ajiro-port": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県熱海土木事務所は、管理する港湾・漁港の堤防や岸壁での釣りをすべて禁止と案内しています。網代漁港も県の管理で、2016年から立入禁止が徹底されてきました。釣りができるのは、北防波堤の内側を使う予約制の開放日だけです。",
      sourceUrls: ["https://www.pref.shizuoka.jp/machizukuri/dobokujimusho/atamidoboku/1047126/1047133.html", "https://umigo.co.jp/ajiro-fishing-port/", "https://umigo.co.jp/hello-new-fishing-spot/", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-10itouatamiika.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※ふだんは堤防も岸壁も釣り禁止です。竿を出せるのは、北防波堤内側の指定区域を予約制で開く日だけです。開放日はUMIGOの網代漁港のページで確かめてください。熱海の南に位置する風情ある漁港。",
    limitedAccess: true,
  },
  // 相良港堤防
  "sagara-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "相良港では、沖へ延びる防波堤の入口に立入禁止の表示があると、複数の釣りサイトが伝えています。2023年7月の記事は南側の防波堤と北側の突堤、2026年11月更新のサイトは東防波堤を挙げています。港を管理する県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-beginner.com/sagarakou", "https://uosoku.com/home/tokai/shizuoka/suruga/sagara/"],
      sourceNote: "釣りサイト2件（2023年7月、2026年11月更新）。静岡県の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※沖へ延びる防波堤と北側の突堤の先は立入禁止との情報があります。釣りは防波堤の根元の内側など、表示のない場所だけにしてください。遠州灘に面した静かな漁港。人が少なくのんびり釣りを楽しめる隠れたスポット。夏の夜釣りではアナゴも釣果がある。",
    limitedAccess: true,
  },
  // 相良港
  "sagara-kou": {
    fishingBan: {
      scope: "partial",
      reason: "相良港では、沖へ延びる防波堤の入口に立入禁止の表示があると、複数の釣りサイトが伝えています。2023年7月の記事は南側の防波堤と北側の突堤、2026年11月更新のサイトは東防波堤を挙げています。港を管理する県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fish-beginner.com/sagarakou", "https://uosoku.com/home/tokai/shizuoka/suruga/sagara/"],
      sourceNote: "釣りサイト2件（2023年7月、2026年11月更新）。静岡県の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※沖へ延びる防波堤と北側の突堤の先は立入禁止との情報があります。釣りは防波堤の根元の内側など、表示のない場所だけにしてください。牧之原市の駿河湾に面した港。サーフと隣接しキスの投げ釣りが盛ん。港内ではアジのサビキ釣りも楽しめる。",
    limitedAccess: true,
  },
  // 福田港
  "fukude-port": {
    fishingBan: {
      scope: "partial",
      reason: "福田漁港では、東西の外側の防波堤と中堤防がフェンスで閉じられて立入禁止だと、複数の釣りサイトが伝えています。市場前の突堤も、市場側へ竿を出すのは禁止だそうです。漁港を管理する静岡県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/shizuoka/suruga/fukuda/", "https://fish-beginner.com/fukudegyokou"],
      sourceNote: "釣りサイト2件（2023年7月、2026年8月更新）。静岡県・磐田市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※東防波堤・西防波堤・中堤防と市場の周辺は立入禁止や釣り禁止との情報があります。釣りができるのは市場前の突堤の外向きなどに限られるため、現地の看板に従ってください。磐田市の太田川河口に位置する漁港。河口部ではシーバスやクロダイの実績も高い。周辺にはサーフポイントも多く、広範囲を攻められる。",
    limitedAccess: true,
  },
  // 田子漁港
  "tago-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "西伊豆町の田子漁港は、釣り人と漁業者のトラブルで釣りが禁止された後、アプリで予約と支払いをした人だけが決まった場所で釣れるようになりました。東防波堤の先から合之浦にかけての海面は、委員会の指示で一年中、魚類の採捕が禁止です。",
      sourceUrls: ["https://www.jfa.maff.go.jp/j/kikaku/wpaper/r05_h/trend/1/t1_f_2_2.html", "https://umigo.co.jp/tago-fishing-port/", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-7saihokinshi.pdf"],
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "予約した人だけ・夜は不可",
      forbidden: ["night"],
      reason: "田子漁港で釣りができるのは、アプリで予約した人だけです。時間は5月から9月が5時から18時、10月から4月が6時から17時で、夜は利用できません。",
      sourceUrls: ["https://www.jfa.maff.go.jp/j/kikaku/wpaper/r05_h/trend/1/t1_f_2_2.html", "https://umigo.co.jp/tago-fishing-port/", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-7saihokinshi.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※釣りができるのは、アプリ「UMIGO（海釣りGO）」で予約した人が、白灯台堤防・タンク下・赤崎堤防の決まった時間に行う場合だけです。夜は利用できず、集魚灯や遠投カゴ釣りも禁止です。西伊豆町にある漁港です。秋から冬はアオリイカが狙えます。修善寺駅からバスで約90分です。",
    limitedAccess: true,
  },
  // 西伊豆・松崎港
  "nishiizu-matsuzaki-kou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "松崎新港の沖へ延びる大型堤防は、静岡県が柵を設けて長く立入禁止にしてきたと、釣り開放の発表資料が伝えています。釣りができるのは、日時と人数を限った予約制の催しの日だけです。県の公式ページでは立入禁止の記載を確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://prtimes.jp/main/html/rd/p/000000001.000190204.html", "https://umigo.co.jp/hello-new-fishing-spot/", "https://bunshun.jp/articles/-/83083"],
      sourceNote: "開放の発表資料、予約サービスの公式ページ、文春オンラインの記事。県による公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※松崎新港の大型堤防は、予約制の開放日を除いて立入禁止です。旧港の外向きの堤防も立入禁止との情報があります。柵や看板のある場所には入らないでください。夕陽が美しい漁港で穏やかに釣りが楽しめる。",
    limitedAccess: true,
  },
  // 仁科漁港
  "nishina-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "西伊豆町の仁科漁港は、原則として釣り禁止だった防波堤を2024年8月から予約制で開放しています。アプリか現地の受付で予約して料金を払った人が、北側と南側の堤防で、決められた時間だけ釣りをする仕組みです。",
      sourceUrls: ["https://umigo.co.jp/nishina-fishing-port/", "https://umigo.co.jp/hello-new-fishing-spot/", "https://shimoda.keizai.biz/headline/489/"],
      confirmedAt: CONFIRMED,
    },
    description: "※釣りができるのは予約した人だけで、場所は北側と南側の堤防です。予約なしの釣りは禁止されています。釣りは足元が原則で、ルアーはすぐ回収できる場合に限られます。時間と予約はUMIGOの仁科漁港のページで確かめてください。西伊豆町仁科の入り江にある漁港で、堂ヶ島に近い場所です。マダイやイサキ、メジナ、アオリイカなどが狙えます。修善寺駅からバスで約80分です。",
    limitedAccess: true,
  },
  // 伊豆・仁科漁港
  "izu-nishina-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "西伊豆町の仁科漁港は、原則として釣り禁止だった防波堤を2024年8月から予約制で開放しています。アプリか現地の受付で予約して料金を払った人が、北側と南側の堤防で、決められた時間だけ釣りをする仕組みです。",
      sourceUrls: ["https://umigo.co.jp/nishina-fishing-port/", "https://umigo.co.jp/hello-new-fishing-spot/", "https://shimoda.keizai.biz/headline/489/"],
      confirmedAt: CONFIRMED,
    },
    description: "※釣りができるのは予約した人だけで、場所は北側と南側の堤防です。予約なしの釣りは禁止されています。釣りは足元が原則で、ルアーはすぐ回収できる場合に限られます。時間と予約はUMIGOの仁科漁港のページで確かめてください。西伊豆町仁科の入り江にある漁港で、堂ヶ島に近い場所です。マダイやイサキ、メジナ、アオリイカなどが狙えます。修善寺駅からバスで約80分です。",
    limitedAccess: true,
  },
  // 安良里港
  "arari-port": {
    fishingBan: {
      scope: "partial",
      reason: "西伊豆町の安良里漁港は、2025年10月から予約制の釣り場になりました。予約して料金を払った人が、多目的広場・向山岸壁・網屋崎岸壁の決められた区域で釣りをします。港の入口近くの海面は、委員会の指示で一年中、魚類の採捕が禁止です。",
      sourceUrls: ["https://umigo.co.jp/arari-fishing-port/", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-7saihokinshi.pdf", "https://www.nishiizu-kankou.com/play/umigo"],
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "予約した人だけ・夜は不可",
      forbidden: ["night"],
      reason: "安良里漁港で釣りができるのは、アプリで予約した人だけです。時間は5月から9月が5時から18時、10月から4月が6時から17時で、夜は利用できません。",
      sourceUrls: ["https://umigo.co.jp/arari-fishing-port/", "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-7saihokinshi.pdf", "https://www.nishiizu-kankou.com/play/umigo"],
      confirmedAt: CONFIRMED,
    },
    description: "※釣りができるのは、アプリ「UMIGO（海釣りGO）」で予約した人が、決められた3か所で昼間に行う場合だけです。漁協前の「漁港管理区域」の表示がある場所では、町外の人は釣りができません。西伊豆町にある風光明媚な漁港。黄金崎の美しい景観が間近に楽しめ、ダイビングスポットとしても有名な澄み切った海が特徴。",
    limitedAccess: true,
  },
  // 清水港日の出埠頭
  "shimizu-hinode-futo": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省の資料によると、清水港の日の出岸壁は国際船の保安区域（SOLAS区域）で、釣り場として開くのは年に数回の開放日だけです。静岡市も「釣りフェスタ」の開催日を案内しています。周辺も多くが立入禁止だと、釣りサイトが伝えています。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/002026827.pdf", "https://www.city.shizuoka.lg.jp/s2431/s004730.html", "https://fish-beginner.com/shimizu-dreamplaza"],
      confirmedAt: CONFIRMED,
    },
    description: "※日の出ふ頭の岸壁で釣りができるのは、釣りフェスタの開催日だけです。ふだんはフェンスの中は立入禁止です。開催日は静岡市の案内で確かめてください。静岡市清水区にある、大きな船が着くふ頭です。",
    limitedAccess: true,
  },
  // 興津港
  "okitsu-port-shizuoka": {
    fishingBan: {
      scope: "partial",
      reason: "興津埠頭は、沖へ延びる岸壁の多くが関係者以外立入禁止だと、複数の釣りサイトが伝えています。同じ興津清見寺町には、静岡市の清水港海づり公園が2026年4月29日に開園し、土日祝に釣りができます。埠頭の立入禁止について県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuritasu.com/spot_shimizuko_ban_20240418/", "https://fishingoody.com/shimizu-port-fishing/", "https://bonjourphoto.yokohama/shimizu-port-fishing.html", "https://www.city.shizuoka.lg.jp/s7524/s013047.html"],
      sourceNote: "釣りサイト3件（2024年4月〜2026年11月確認）。埠頭の立入禁止について静岡県の公式の公表は確認できていない。海づり公園は静岡市の公式案内",
      confirmedAt: CONFIRMED,
    },
    description: "※興津埠頭の岸壁は関係者以外立入禁止との情報があります。釣りは、土日祝に開いている静岡市の清水港海づり公園を使ってください。営業日と時間は市のページで確かめられます。静岡市清水区の興津にある港です。天気のよい日は富士山が見えます。",
    limitedAccess: true,
  },
  // 清水港江尻埠頭
  "shimizu-ejiri-futo": {
    fishingBan: {
      scope: "partial",
      reason: "江尻埠頭では、フェンスより先が国際船の保安のため立入禁止だと、釣具店と釣りサイトが伝えています。1号岸壁は工事のため釣り禁止だとする2026年10月の記事もあります。県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=103", "https://fishingoody.com/shimizu-port-fishing/", "https://bonjourphoto.yokohama/shimizu-port-fishing.html", "https://tsuritasu.com/spot_shimizuko_ban_20240418/"],
      sourceNote: "釣具店と釣りサイト3件（2024年4月〜2026年10月）。静岡県清水港管理局の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※フェンスの先は立入禁止で、1号岸壁は工事のため釣り禁止との情報があります。釣りができるのは河岸の市の前あたりとされているため、現地の看板に従ってください。静岡市の清水駅に近いふ頭です。天気のよい日は富士山が見えます。",
    limitedAccess: true,
  },
  // 静岡用宗漁港堤防
  "mochimune-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "用宗漁港では、白灯台の堤防が全面立入禁止で、黄灯台の堤防も先端の高い場所は立入禁止だと、釣りサイトが伝えています。東側のマリーナの周辺も関係者以外は入れないそうです。漁港を管理する静岡市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/mochimune-port-fishing-ban.html", "https://fish-beginner.com/mochimune-hirono", "https://www.city.shizuoka.lg.jp/s2473/s009001.html"],
      sourceNote: "釣りサイト2件（2023年7月、2026年12月確認）。用宗漁港の立入禁止について静岡市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※白灯台の堤防、黄灯台の先端、マリーナの周辺は立入禁止との情報があります。釣りは、静岡市が釣り護岸を設けている隣の広野海岸公園が確実です。静岡市駿河区にある、しらす漁で知られる港です。",
    limitedAccess: true,
  },
  // 用宗港堤防
  "mochimune-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "用宗漁港では、白灯台の堤防が全面立入禁止で、黄灯台の堤防も先端の高い場所は立入禁止だと、釣りサイトが伝えています。東側のマリーナの周辺も関係者以外は入れないそうです。漁港を管理する静岡市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/mochimune-port-fishing-ban.html", "https://fish-beginner.com/mochimune-hirono", "https://www.city.shizuoka.lg.jp/s2473/s009001.html"],
      sourceNote: "釣りサイト2件（2023年7月、2026年12月確認）。用宗漁港の立入禁止について静岡市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※白灯台の堤防、黄灯台の先端、マリーナの周辺は立入禁止との情報があります。釣りは、静岡市が釣り護岸を設けている隣の広野海岸公園が確実です。静岡市駿河区にある、しらす漁で知られる港です。",
    limitedAccess: true,
  },
  // 用宗港
  "mochimune-ko-shizuoka": {
    fishingBan: {
      scope: "partial",
      reason: "用宗漁港では、白灯台の堤防が全面立入禁止で、黄灯台の堤防も先端の高い場所は立入禁止だと、釣りサイトが伝えています。東側のマリーナの周辺も関係者以外は入れないそうです。漁港を管理する静岡市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/mochimune-port-fishing-ban.html", "https://fish-beginner.com/mochimune-hirono", "https://www.city.shizuoka.lg.jp/s2473/s009001.html"],
      sourceNote: "釣りサイト2件（2023年7月、2026年12月確認）。用宗漁港の立入禁止について静岡市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※白灯台の堤防、黄灯台の先端、マリーナの周辺は立入禁止との情報があります。釣りは、静岡市が釣り護岸を設けている隣の広野海岸公園が確実です。静岡市駿河区にある、しらす漁で知られる港です。",
    limitedAccess: true,
  },
  // 下田外浦港
  "shimoda-sotora-port": {
    fishingLimit: {
      label: "夜釣り・まき餌は禁止との情報",
      forbidden: ["night", "chum"],
      reason: "外浦漁港の堤防には「夜釣り禁止」と書かれていると、釣り番組のサイトなど複数の釣りサイトが伝えています。まき餌（コマセ）も禁止だとする釣りサイトが2つあります。漁港を管理する下田市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-v.jp/premium/574.html", "https://tsuriba.info/spot/141", "https://uosoku.com/home/tokai/shizuoka/izu/sotourakou/", "https://tsuribaannai.com/sotourafishingport/"],
      sourceNote: "釣りサイト4件（2022年11月〜2026年11月）。まき餌禁止は2件。下田市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "伊豆半島の南、下田市にある小さな漁港です。夜釣りとまき餌を使う釣りは禁止との情報があります。昼に、アオリイカのエギングやメジナのウキ釣りなどを楽しんでください。漁船が出入りするため、係留ロープと船の通り道には近づかないでください。夏は隣が海水浴場になります。伊豆急下田駅から車で約5分から10分です。出かける前に、現地の看板を確かめてください。",
  },
  // 下田港・外浦
  "shimoda-sotoura-a10": {
    fishingLimit: {
      label: "夜釣り・まき餌は禁止との情報",
      forbidden: ["night", "chum"],
      reason: "外浦漁港の堤防には「夜釣り禁止」と書かれていると、釣り番組のサイトなど複数の釣りサイトが伝えています。まき餌（コマセ）も禁止だとする釣りサイトが2つあります。漁港を管理する下田市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-v.jp/premium/574.html", "https://tsuriba.info/spot/141", "https://uosoku.com/home/tokai/shizuoka/izu/sotourakou/", "https://tsuribaannai.com/sotourafishingport/"],
      sourceNote: "釣りサイト4件（2022年11月〜2026年11月）。まき餌禁止は2件。下田市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "伊豆半島の南、下田市にある小さな漁港です。夜釣りとまき餌を使う釣りは禁止との情報があります。昼に、アオリイカのエギングやメジナのウキ釣りなどを楽しんでください。漁船が出入りするため、係留ロープと船の通り道には近づかないでください。夏は隣が海水浴場になります。伊豆急下田駅から車で約5分から10分です。出かける前に、現地の看板を確かめてください。",
  },
  // 下田港・外浦堤防
  "shimoda-sotoura-teirou-a12": {
    fishingLimit: {
      label: "夜釣り・まき餌は禁止との情報",
      forbidden: ["night", "chum"],
      reason: "外浦漁港の堤防には「夜釣り禁止」と書かれていると、釣り番組のサイトなど複数の釣りサイトが伝えています。まき餌（コマセ）も禁止だとする釣りサイトが2つあります。漁港を管理する下田市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-v.jp/premium/574.html", "https://tsuriba.info/spot/141", "https://uosoku.com/home/tokai/shizuoka/izu/sotourakou/", "https://tsuribaannai.com/sotourafishingport/"],
      sourceNote: "釣りサイト4件（2022年11月〜2026年11月）。まき餌禁止は2件。下田市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "伊豆半島の南、下田市にある小さな漁港です。夜釣りとまき餌を使う釣りは禁止との情報があります。昼に、アオリイカのエギングやメジナのウキ釣りなどを楽しんでください。漁船が出入りするため、係留ロープと船の通り道には近づかないでください。夏は隣が海水浴場になります。伊豆急下田駅から車で約5分から10分です。出かける前に、現地の看板を確かめてください。",
  },
  // 田牛海岸
  "toji-coast": {
    fishingLimit: {
      label: "夏の海水浴場の区域では釣りをしない決まり",
      reason: "下田市は海水浴場のルールとして、釣りは海水浴場の開設区域の外でするよう求めています。田牛海水浴場が開いている夏の間は、区域の中で竿を出せません。開設の時期は毎年変わるため、市の案内で確かめてください。",
      sourceUrls: ["https://www.city.shimoda.shizuoka.jp/file/%E5%BA%83%E5%A0%B1%E3%81%97%E3%82%82%E3%81%A0%E5%B9%B3%E6%88%9030%E5%B9%B47%E6%9C%88%E5%8F%B72-3%E9%A0%81.pdf", "https://www.city.shimoda.shizuoka.jp/category/100100midokoro/155720.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 白浜海岸
  "shirahama-coast-shimoda": {
    fishingLimit: {
      label: "夏の海水浴場の区域では釣りをしない決まり",
      reason: "下田市は海水浴場のルールとして、釣りは海水浴場の開設区域の外でするよう求めています。白浜大浜などの海水浴場が開いている夏の間は、区域の中で竿を出せません。開設の時期は毎年変わるため、市の案内で確かめてください。",
      sourceUrls: ["https://www.city.shimoda.shizuoka.jp/file/%E5%BA%83%E5%A0%B1%E3%81%97%E3%82%82%E3%81%A0%E5%B9%B3%E6%88%9030%E5%B9%B47%E6%9C%88%E5%8F%B72-3%E9%A0%81.pdf", "https://www.city.shimoda.shizuoka.jp/category/100100midokoro/155720.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 八幡野港
  "yahawano-port": {
    fishingLimit: {
      label: "4〜9月は堤防周辺でイカ類の釣りが禁止",
      reason: "静岡海区漁業調整委員会の指示で、八幡野漁港の第一防波堤の灯台から半径200mの海面では、毎年4月1日から9月30日までいか類を採ることが禁止されています。釣り上げるのも対象です。ほかの魚の釣りは、この指示の対象ではありません。",
      sourceUrls: ["https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-10itouatamiika.pdf", "https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisanshigen/1047551/1028141.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 宇佐美漁港
  "usami-gyokou": {
    fishingLimit: {
      label: "4〜9月は堤防周辺でイカ類の釣りが禁止",
      reason: "静岡海区漁業調整委員会の指示で、宇佐美漁港の東防波堤の灯台のすぐ東の地点から半径100mの海面では、毎年4月1日から9月30日までいか類を採ることが禁止されています。釣り上げるのも対象です。ほかの魚の釣りは、この指示の対象ではありません。",
      sourceUrls: ["https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-10itouatamiika.pdf", "https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisanshigen/1047551/1028141.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 富戸漁港
  "futo-gyokou": {
    fishingLimit: {
      label: "4〜9月は堤防周辺でイカ類の釣りが禁止",
      reason: "静岡海区漁業調整委員会の指示で、富戸漁港の北防波堤の先端から半径150mの海面では、毎年4月1日から9月30日までいか類を採ることが禁止されています。釣り上げるのも対象です。ほかの魚の釣りは、この指示の対象ではありません。",
      sourceUrls: ["https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-10itouatamiika.pdf", "https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisanshigen/1047551/1028141.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 赤沢港
  "akazawa-port": {
    fishingLimit: {
      label: "4〜9月は堤防周辺でイカ類の釣りが禁止",
      reason: "静岡海区漁業調整委員会の指示で、赤沢漁港の防波堤の南西端から半径100mの海面では、毎年4月1日から9月30日までいか類を採ることが禁止されています。釣り上げるのも対象です。ほかの魚の釣りは、この指示の対象ではありません。",
      sourceUrls: ["https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/141/7-10itouatamiika.pdf", "https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisanshigen/1047551/1028141.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 浜松 弁天島海浜公園
  "hamamatsu-bentenjima-kaihin": {
    fishingLimit: {
      label: "海水浴期間は遊泳区域で釣り禁止との情報",
      reason: "弁天島海浜公園では、海水浴の期間（7月中旬から8月下旬ごろ）は遊泳区域での釣りが禁止だと、2つの釣りサイトが伝えています。遊泳区域の外の護岸では釣りができるとされています。浜松市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://hama-angler.com/archives/27295", "https://cho-hamanako.info/blog/guide/beginner/hamanako-fishing-rules-and-manners/"],
      sourceNote: "釣りサイト2件（1件は2026年8月更新、1件は日付なし）。浜松市・観光協会の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
  },
  // 河津浜漁港
  "kawazu-hama-gyokou": {
    fishingLimit: {
      label: "夜釣りは禁止との情報",
      forbidden: ["night"],
      reason: "河津浜の南の端にある波来（はらい）港の堤防には、夜釣り禁止の表示があると、3つの釣りサイトが伝えています。昼の釣りを禁止する情報は見つかっていません。河津町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishing-field.com/detail.php?id=25", "https://fish-beginner.com/higashiizu-kawazugawakakou", "https://turidoco.com/home/blog/388"],
      sourceNote: "釣りサイト3件（1件は2023年7月、2件は日付なし）。河津町の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
  },
};
