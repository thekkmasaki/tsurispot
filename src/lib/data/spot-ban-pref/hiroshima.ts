import type { PrefBanEntry } from "./types";

/** 広島県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/hiroshima.md */
const CONFIRMED = "2026-12-31";

export const HIROSHIMA_ENTRIES: Record<string, PrefBanEntry> = {
  // 下蒲刈島
  "shimokama-garijima": {
    fishingBan: {
      scope: "partial",
      reason: "広島海区漁業調整委員会の指示で、下蒲刈島の尾ノ鼻と白崎鼻の地先にある漁業権の区域では、岸や防波堤からまきえを使う釣りが一年中禁止されています。島のほかの場所は、この指示の対象ではありません。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/uploaded/attachment/680288.pdf", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191291252783.html", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191282911552.html", "https://ameblo.jp/salt-angler1990/entry-12709704410.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※下蒲刈島の尾ノ鼻と白崎鼻の地先は、まき餌釣りが一年中禁止です（委員会指示）。見戸代港の波止は柵があり立入禁止との情報があります。現地の看板も確かめてください。安芸灘大橋で本土と繋がる離島。瀬戸内海の好漁場で、メバルやカサゴ、チヌの実績が高い。",
  },
  // 尾道糸崎港
  "onomichi-itozaki-port": {
    fishingBan: {
      scope: "partial",
      reason: "広島県は保安対策のため、尾道糸崎港の外国船が使う岸壁などを柵とゲートで囲み、関係者以外の立入を制限しています。港の全体を禁止するものではなく、釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/site/hiroshimakennkouwann/1171008493527.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※尾道糸崎港には、柵とゲートで囲まれた関係者以外立入禁止の岸壁があります（広島県）。どの岸壁が対象かは現地の柵で確かめてください。柵や看板のある所には入らないでください。しまなみ海道の入口にある港。瀬戸内海の穏やかな海でチヌやメバルが狙える。景色も抜群。",
  },
  // 呉港
  "kure-port": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する呉市は、保安対策のため、川原石南ふ頭と阿賀マリノふ頭に柵とゲートを設け、関係者以外の出入りを制限しています。ほかのふ頭でも、関係者以外の立入を断っているとしています。",
      sourceUrls: ["https://www.city.kure.lg.jp/soshiki/34/solas-seigen.html", "https://www.city.kure.lg.jp/soshiki/34/inst-kure.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※呉港のふ頭は、関係者以外の立入が禁止・制限されています（呉市）。川原石南ふ頭と阿賀マリノふ頭には柵があります。海上自衛隊や工場の岸壁にも入らないでください。海上自衛隊の基地がある呉の港。アジやメバルが好調で、大和ミュージアム観光と合わせて楽しめる。",
  },
  // 阿賀マリノポリス護岸
  "aga-marinopolis-gokan": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する呉市は、保安対策のため、2012年10月から阿賀マリノふ頭に柵とゲートを設け、関係者以外の人や車の出入りを制限しています。ふ頭の外の波止や護岸を禁止するものではありません。",
      sourceUrls: ["https://www.city.kure.lg.jp/soshiki/34/solas-seigen.html", "https://www.city.kure.lg.jp/soshiki/34/inst-hiro.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※阿賀マリノポリスのうち、阿賀マリノふ頭は柵とゲートがあり、関係者以外の立入が禁止です（呉市）。ふ頭の外の波止や護岸でも、看板や柵のある所には入らないでください。呉市阿賀に位置する長大な波止と護岸。",
  },
  // 呉市広港堤防
  "kure-hiro-port-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する呉市は、ふ頭などの公共の港湾施設について、関係者以外の立入を断っているとしています。広港では製紙工場と木材会社の岸壁の前にも、船が入れない制限区域があります。",
      sourceUrls: ["https://www.city.kure.lg.jp/soshiki/34/solas-seigen.html", "https://www.city.kure.lg.jp/soshiki/34/inst-hiro.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※広港のふ頭や工場の岸壁は、関係者以外の立入が禁止・制限されています（呉市）。阿賀マリノふ頭には柵があります。入れる場所か、現地の看板や柵で確かめてください。呉市広の港堤防。サビキ釣りのアジやキスの投げ釣りが中心。",
  },
  // 呉市大和ミュージアム裏護岸
  "kure-yamato-museum-gokan": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する呉市は、ふ頭などの公共の港湾施設について、関係者以外の立入を断っているとしています。宝町には市のふ頭の岸壁が2つあります。桟橋や大和波止場のまわりを名指しした釣り禁止は確認できていません。",
      sourceUrls: ["https://www.city.kure.lg.jp/soshiki/34/solas-seigen.html", "https://www.city.kure.lg.jp/soshiki/34/inst-kure.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※呉港のふ頭の岸壁は、関係者以外の立入が禁止されています（呉市）。桟橋や大和波止場のまわりで釣りができるかは公表されていないので、現地の看板で確かめてください。呉市の大和ミュージアム（呉市海事歴史科学館）の裏手にある護岸。市街地にありアクセス抜群。",
  },
  // 三原市須波漁港
  "mihara-sunami-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイト2つによると、須波港では船着き場の付近が釣り禁止で、漁船が係留されている港の中は立入禁止の看板があります。三原市や広島県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/cyuu/hiro/sunami/", "https://pukutaku.com/4418/"],
      sourceNote: "釣りサイト2つの記述（uosokuは2026年10月23日更新、もう1つは2023年6月30日の記事）。三原市・広島県の公式な案内では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※須波港の船着き場の付近と、漁船が係留されている港の中は、釣り禁止・立入禁止との情報があります。範囲は現地の看板で確かめ、入れない場所では釣らないでください。三原市須波の漁港。瀬戸内海に面した穏やかな漁港で、チヌやメバルが狙える。",
    limitedAccess: true,
  },
  // 広島市草津港
  "hiroshima-kusatsu-port": {
    fishingBan: {
      scope: "partial",
      reason: "複数の釣りサイトによると、草津漁港の港内と付近の岸壁は、関係者以外立入禁止・釣り禁止の看板があり、釣りができる場所はわずかです。漁港を管理する広島県や広島市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://ameblo.jp/salt-angler1990/entry-12659478287.html", "https://ameblo.jp/salt-angler1990/entry-12675837171.html", "https://morifuji.me/wp/archives/6279"],
      sourceNote: "釣りブログと釣り場紹介サイトの2つの記述（2021年と2023年9月更新）。広島県・広島市の公式な案内では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※草津漁港の港内、防波堤、付近の岸壁は、関係者以外立入禁止・釣り禁止との情報があります。釣りができる範囲はわずかです。現地の看板に従い、柵の中には入らないでください。広島市草津港はシーバスとチヌが狙える市街地の港。太田川河口に近く汽水を好むスズキが本命で、ウキフカセでクロダイも安定。広電草津駅から徒歩約10分とアクセス良好で、仕事帰りの短時間釣行にも向く。",
    limitedAccess: true,
  },
  // 江田島・大柿港
  "etajima-ogaki-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りブログによると、大柿港（大君港）の波止は関係者以外立入禁止の表示があり、釣りができなくなっています。付近の岸壁は釣り場として紹介されています。江田島市や広島県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://ameblo.jp/salt-angler1990/entry-12700328727.html", "https://x.com/turisyoune_sima/status/1616742291301093376"],
      sourceNote: "釣りブログ1件（日付なし、写真は2021年ごろ）と、地元の釣り人のSNS投稿1件（2023年1月、検索結果の表示で確認）。公式では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※大柿港（大君港）の波止は、関係者以外立入禁止になっているとの情報があります。ロープや看板のある所には入らず、ほかの岸壁も入れるか現地で確かめてください。江田島市の大柿港は瀬戸内海に浮かぶ江田島の南端にある漁港。潮通しが良くメバル・カサゴの根魚が豊富。",
  },
  // 福山港
  "fukuyama-kou-w5": {
    fishingBan: {
      scope: "partial",
      reason: "広島県は保安対策のため、福山港の外国船が使う岸壁などを柵とゲートで囲み、関係者以外の立入を制限しています。港の全体を禁止するものではなく、釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/site/hiroshimakennkouwann/1171008493527.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※福山港には、柵とゲートで囲まれた関係者以外立入禁止の岸壁があります（広島県）。どの岸壁が対象かは現地の柵で確かめてください。柵や看板のある所には入らないでください。福山市の瀬戸内海に面した港。鞆の浦にも近い歴史あるエリアで、護岸からのサビキ釣りやチヌの前打ちが楽しめる。タコ釣りの実績も高く、夏場のマダコ狙いが盛ん。",
  },
  // 広島港宇品
  "ujina-kou-hiroshima": {
    fishingBan: {
      scope: "partial",
      reason: "広島県は保安対策のため、広島港の外国船が使う岸壁などを柵とゲートで囲み、関係者以外の立入を制限しています。港の全体を禁止するものではなく、釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/site/hiroshimakennkouwann/1171008493527.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※広島港には、柵とゲートで囲まれた関係者以外立入禁止の岸壁があります（広島県）。フェリー乗り場のとなりの外国船用の埠頭には入れません。柵や看板のある所には入らないでください。広島市中心部に近い宇品港。",
  },
  // 呉港中央桟橋
  "kure-kou-chuou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する呉市は、ふ頭などの公共の港湾施設について、関係者以外の立入を断っているとしています。宝町には市のふ頭の岸壁が2つあります。桟橋や大和波止場のまわりを名指しした釣り禁止は確認できていません。",
      sourceUrls: ["https://www.city.kure.lg.jp/soshiki/34/solas-seigen.html", "https://www.city.kure.lg.jp/soshiki/34/inst-kure.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※呉港のふ頭の岸壁は、関係者以外の立入が禁止されています（呉市）。桟橋や大和波止場のまわりで釣りができるかは公表されていないので、現地の看板で確かめてください。呉港の中央桟橋付近。大和ミュージアムに近く観光と釣りが同時に楽しめる。",
  },
  // 呉港・大和ミュージアム前
  "kure-yamato-museum-c8": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する呉市は、ふ頭などの公共の港湾施設について、関係者以外の立入を断っているとしています。宝町には市のふ頭の岸壁が2つあります。桟橋や大和波止場のまわりを名指しした釣り禁止は確認できていません。",
      sourceUrls: ["https://www.city.kure.lg.jp/soshiki/34/solas-seigen.html", "https://www.city.kure.lg.jp/soshiki/34/inst-kure.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※呉港のふ頭の岸壁は、関係者以外の立入が禁止されています（呉市）。桟橋や大和波止場のまわりで釣りができるかは公表されていないので、現地の看板で確かめてください。呉市中心部の大和ミュージアム前の護岸。",
  },
  // 草津港護岸
  "kusatsu-kou-hiroshima-a11": {
    fishingBan: {
      scope: "partial",
      reason: "複数の釣りサイトによると、草津漁港の港内と付近の岸壁は、関係者以外立入禁止・釣り禁止の看板があり、釣りができる場所はわずかです。漁港を管理する広島県や広島市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://ameblo.jp/salt-angler1990/entry-12659478287.html", "https://ameblo.jp/salt-angler1990/entry-12675837171.html", "https://morifuji.me/wp/archives/6279"],
      sourceNote: "釣りブログと釣り場紹介サイトの2つの記述（2021年と2023年9月更新）。広島県・広島市の公式な案内では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※草津漁港の港内、防波堤、付近の岸壁は、関係者以外立入禁止・釣り禁止との情報があります。釣りができる範囲はわずかです。現地の看板に従い、柵の中には入らないでください。護岸沿いは3〜12月とシーズンが長く、カキ筏周りを狙うクロダイの落とし込み・ヘチ釣りが盛んで良型の実績も多い。夜は河口部の常夜灯まわりでスズキ（シーバス）をルアーで狙え、都市型ナイトゲームのフィールドとしても知られる。広電草津駅から徒歩約10分とアクセスがよく、周辺にコンビニもあって半日釣行の拠点に向く。港周辺に駐車スペースあり。",
    limitedAccess: true,
  },
  // 呉・広港
  "kure-hiro-kou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する呉市は、ふ頭などの公共の港湾施設について、関係者以外の立入を断っているとしています。広港では製紙工場と木材会社の岸壁の前にも、船が入れない制限区域があります。",
      sourceUrls: ["https://www.city.kure.lg.jp/soshiki/34/solas-seigen.html", "https://www.city.kure.lg.jp/soshiki/34/inst-hiro.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※広港のふ頭や工場の岸壁は、関係者以外の立入が禁止・制限されています（呉市）。阿賀マリノふ頭には柵があります。入れる場所か、現地の看板や柵で確かめてください。広島県呉市広地区の港。呉の軍港の歴史を感じるエリアで、メバルやカサゴの根魚釣りが手堅い。",
  },
  // 狩留賀海浜公園護岸
  "karuga-kaihin-gokan": {
    fishingLimit: {
      label: "7・8月は釣り禁止、夜間は閉園",
      forbidden: ["night"],
      reason: "狩留賀海浜公園の管理者は、7月と8月の釣りを禁止しています。公園には開園時間があり、閉園は季節により17時から20時で、閉園後に残ることもできません。",
      sourceUrls: ["https://www.kuresen.co.jp/karugahama/", "https://www.city.kure.lg.jp/soshiki/10/karuga-kaisuiyokujyou-riyou.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 干汐漁港堤防
  "hoshishio-gyoko-teibo": {
    fishingLimit: {
      label: "干汐の地先はまき餌釣り禁止",
      forbidden: ["chum"],
      reason: "広島海区漁業調整委員会の指示で、尾道市向島町干汐の地先にある漁業権の区域（つきいその漁場）では、岸や防波堤からまきえを使う釣りが一年中禁止されています。こませ籠やだんご釣りも対象です。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/uploaded/attachment/680288.pdf", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191291252783.html", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191282911552.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 竹原市・忠海港堤防
  "takehara-tadanoumi-kou": {
    fishingLimit: {
      label: "7/10〜9/30は港内のまき餌釣り禁止",
      reason: "広島海区漁業調整委員会の指示で、忠海港の防波堤の先端と忠海東町一丁目の南端を結んだ線の内側では、7月10日から9月30日まで、岸や防波堤からまきえを使う釣りが禁止されています。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/uploaded/attachment/680288.pdf", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191291252783.html", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191282911552.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 蒲刈漁港
  "kamagari-gyokou-hiroshima": {
    fishingLimit: {
      label: "大浦・大子島の地先はまき餌釣り禁止",
      forbidden: ["chum"],
      reason: "広島海区漁業調整委員会の指示で、呉市蒲刈町大浦の大子島の地先にある漁業権の区域（たい寄魚の漁場）では、岸や防波堤からまきえを使う釣りが一年中禁止されています。こませ籠やだんご釣りも対象です。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/uploaded/attachment/680288.pdf", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191291252783.html", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191282911552.html"],
      confirmedAt: CONFIRMED,
    },
    description: "安芸灘とびしま海道の蒲刈島にある漁港。透明度の高い瀬戸内の海でメバルやカサゴのロックフィッシュが楽しめる。島の静かな環境でのんびりとした釣りが魅力。大浦・大子島の地先はまき餌釣り禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
    methods: { aji: "", madai: "" },
  },
  // 蒲刈大浦港
  "kamakari-ooura-w6": {
    fishingLimit: {
      label: "大浦・大子島の地先はまき餌釣り禁止",
      forbidden: ["chum"],
      reason: "広島海区漁業調整委員会の指示で、呉市蒲刈町大浦の大子島の地先にある漁業権の区域（たい寄魚の漁場）では、岸や防波堤からまきえを使う釣りが一年中禁止されています。こませ籠やだんご釣りも対象です。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/uploaded/attachment/680288.pdf", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191291252783.html", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191282911552.html"],
      confirmedAt: CONFIRMED,
    },
    description: "下蒲刈島の大浦港。とびしま海道で本土から橋続きで渡れる離島の港。潮通しが良く、チヌやメバルの好ポイント。のどかな島の雰囲気が魅力。大浦・大子島の地先はまき餌釣り禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
    methods: { kurodai: "", aji: "", madai: "" },
  },
  // 向島・干汐海岸
  "mukaishima-hishio-c8": {
    fishingLimit: {
      label: "干汐の地先はまき餌釣り禁止",
      forbidden: ["chum"],
      reason: "広島海区漁業調整委員会の指示で、尾道市向島町干汐の地先にある漁業権の区域（つきいその漁場）では、岸や防波堤からまきえを使う釣りが一年中禁止されています。こませ籠やだんご釣りも対象です。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/uploaded/attachment/680288.pdf", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191291252783.html", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191282911552.html"],
      confirmedAt: CONFIRMED,
    },
    description: "尾道市向島の南側海岸。しまなみ海道の玄関口にあたり、瀬戸内海の穏やかな波を見ながらのんびり釣りができる。投げ釣りでキスやカレイ、ルアーでヒラメも狙える。干汐の地先はまき餌釣り禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 幸崎漁港
  "saizaki-gyokou-a13": {
    fishingLimit: {
      label: "7/10〜9/30は港内のまき餌釣り禁止",
      reason: "広島海区漁業調整委員会の指示で、三原市幸崎町の能地漁港では、東側と西側の防波堤の先端を結んだ線の内側で、7月10日から9月30日まで、岸や防波堤からまきえを使う釣りが禁止されています。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/uploaded/attachment/680288.pdf", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191291252783.html", "https://www.pref.hiroshima.lg.jp/soshiki/88/1191282911552.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 海上釣り堀 海遊
  "hiroshima-otake-kaijo-tsuribori-kaiyu": {
    fishingLimit: {
      label: "ルアー・サビキ・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "海上釣り堀の案内サイトによると、この施設ではルアー、疑似餌、サビキと、まき餌が禁止されています。竿は1人1本、針も1本までで、竿の長さは4m以内です。",
      basis: "unofficial",
      sourceUrls: ["https://www.kaijo-turibori.info/spot/kaiyuu/"],
      sourceNote: "海上釣り堀の案内サイトの記述。施設の公式ページ（ルール・注意事項）は開けず、直接は確認できていない",
      confirmedAt: CONFIRMED,
    },
  },
  // 海上釣堀 大漁丸
  "hiroshima-otake-kaijo-tsuribori-tairyomaru": {
    fishingLimit: {
      label: "ルアー・サビキ・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "施設のルールで、ルアー、サビキ、疑似餌と、まき餌が禁止されています。竿は1人1本、針も1本までで、竿の長さは4m以内です。生きた魚のエサが使えるのは午後からです。",
      sourceUrls: ["https://tairyoumaru.jp/rule", "https://tairyoumaru.jp/archives/5269"],
      confirmedAt: CONFIRMED,
    },
  },
};
