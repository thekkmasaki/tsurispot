import type { PrefBanEntry } from "./types";

/** 岩手県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/iwate.md */
const CONFIRMED = "2026-12-31";

export const IWATE_ENTRIES: Record<string, PrefBanEntry> = {
  // 宮古港
  "miyako-ko": {
    fishingBan: {
      scope: "partial",
      reason: "宮古港の出崎地区では、岩手県が浮桟橋を釣りに使うことを禁止しています。しおかぜ公園も、釣りができるのは約150mの海釣りエリアだけで、ほかでは釣りをしないよう案内しています。藤原ふ頭は立入禁止と釣りサイトが伝えています。",
      sourceUrls: ["https://www.pref.iwate.jp/engan/miya_doboku/1068766/1068769/1057757.html", "https://sanriku-travel.jp/archive/contents-1502", "https://uosoku.com/home/touhoku/iwate/miyako/"],
      confirmedAt: CONFIRMED,
    },
    description: "※出崎地区の浮桟橋は釣り禁止です（岩手県）。しおかぜ公園では約150mの海釣りエリアだけで釣ってください。藤原ふ頭は立入禁止との情報があります。看板や柵のある岸壁には入らないでください。宮古港は三陸海岸の中心に位置する宮古市の主要港で、カレイ・アイナメ・ソイの根魚釣りが周年楽しめる釣り場。浄土ヶ浜に近い風光明媚なエリアで、夏にはサバやイワシの回遊もある。震災復興後、防波堤が整備され釣りやすくなった。",
    limitedAccess: true,
  },
  // 大船渡港
  "ofunato-port": {
    fishingBan: {
      scope: "partial",
      reason: "大船渡港は、野々田地区の公共岸壁が関係者以外立入禁止と釣りサイトが伝え、立入禁止の場所があるとするサイトもほかにあります（2026年）。港を管理する岩手県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba2/iwateoofunatokounonodatiku.html", "https://cat-land-fishing.jp/iwate-umitsuri/", "https://uosoku.com/home/touhoku/iwate/oofunato/"],
      sourceNote: "釣りサイト3つの記述です（場所を名指ししているのは1つで日付なし、ほかは2026年の更新）。岩手県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※野々田地区の公共岸壁などは関係者以外立入禁止との情報があります（公式の公表は未確認）。フェンスや看板のある岸壁には入らず、開いている場所で釣ってください。三陸リアス海岸の大船渡湾に面した港。復興した美しい港町。",
  },
  // 釜石港
  "kamaishi-port": {
    fishingBan: {
      scope: "partial",
      reason: "岩手県は、釜石港で保安の対策をとっている岸壁などに制限区域を設け、用のない人の立ち入りを禁止しています。公共ふ頭の制限区域に入るには県の許可証が要ります。ほかの岸壁での釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/engan/doboku/1063211/1063337/1017022.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※釜石港の公共ふ頭などにある制限区域は、用のない人は立入禁止です（岩手県）。フェンスや看板のある岸壁では釣りをせず、ほかの場所でも荷役や漁業の作業を優先してください。三陸海岸の中心都市・釜石の港。リアス式海岸の入り江に位置し、根魚やカレイが豊富。復興した美しい港で釣りが楽しめる。",
  },
  // 久慈港
  "kuji-port": {
    fishingBan: {
      scope: "partial",
      reason: "久慈港は、外側の長い堤防が立入禁止、南側のすわ緑地が看板で釣り禁止、シーサイドパークの東の波止も柵で立入禁止と、複数の釣りサイトが伝えています。北側の岸壁では釣りができるとされています。岩手県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/iwate/kuji/", "https://t.turihiroba.com/turiba2/iwatekujikou.html"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年の更新、1つは日付なし）。岩手県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※久慈港は、外側の長い堤防とシーサイドパーク東の波止が立入禁止、すわ緑地が釣り禁止との情報があります（公式の公表は未確認）。柵や看板のある所には入らないでください。久慈港は冬のアイナメ・クロソイ釣りが本命の港。10〜4月はブラクリのアイナメ、11月以降は夜のワームでクロソイと、寒い時期ほど根魚の釣果が伸びる。久慈駅から徒歩約15分と電車釣行もでき、漁港内に無料駐車スペースとトイレ、近くにコンビニもある。あまちゃんの舞台として知られる港町散策と合わせて楽しめる。漁船の出入りが多いので係留ロープや航路には注意。",
    limitedAccess: true,
  },
  // 久慈港北防波堤
  "kuji-kita-bohatei": {
    fishingBan: {
      scope: "partial",
      reason: "久慈港では、外側の長い堤防が立入禁止で、釣りは手前の北側の岸壁でするよう釣りサイトが伝えています（2026年の更新）。立入禁止の場所が多いとする別のサイトもあります。岩手県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/iwate/kuji/", "https://t.turihiroba.com/turiba2/iwatekujikou.html"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年の更新、1つは日付なし）。岩手県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※久慈港の外側の長い堤防は立入禁止との情報があります（公式の公表は未確認）。堤防には出ず、手前の岸壁で、柵や看板に従って釣ってください。久慈港の北側に延びる防波堤。あまちゃんのロケ地で有名な久慈市の港。防波堤からはアイナメ・ソイの根魚やカレイが狙え、秋にはサバの回遊もある。",
    limitedAccess: true,
  },
  // 宮古港藤原ふ頭
  "miyako-fujiwara-futo": {
    fishingBan: {
      scope: "partial",
      reason: "藤原ふ頭は現在立入禁止、または全域が釣り禁止になっていると、複数の釣りサイトが伝えています（2026年の更新）。港を管理する岩手県の公式の公表は確認できていません。貨物を扱う岸壁です。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/iwate/miyako/", "https://tsuriyoho.com/port/miyako-kou"],
      sourceNote: "釣りサイト2つの記述です（2026年の更新）。岩手県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※藤原ふ頭は立入禁止、または釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。宮古港では、県が案内するしおかぜ公園の海釣りエリア（約150m）で釣りができます。宮古港の南側にある、貨物船などが使う岸壁です。",
    limitedAccess: true,
  },
  // 大船渡港野々田ふ頭
  "ofunato-nonoda-futo": {
    fishingBan: {
      scope: "partial",
      reason: "野々田地区の北側にある公共岸壁は関係者以外立入禁止と、釣りサイトが伝えています。大船渡港に立入禁止の場所があるとするサイトはほかにもあります（2026年）。港を管理する岩手県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba2/iwateoofunatokounonodatiku.html", "https://cat-land-fishing.jp/iwate-umitsuri/", "https://uosoku.com/home/touhoku/iwate/oofunato/"],
      sourceNote: "釣りサイト3つの記述です（場所を名指ししているのは1つで日付なし、ほかは2026年の更新）。岩手県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※野々田地区の公共岸壁は関係者以外立入禁止との情報があります（公式の公表は未確認）。フェンスや看板のある岸壁には入らず、開いている場所でも荷役の邪魔をしないでください。大船渡湾内の広い岸壁。大船渡市の中心部に近くアクセス良好。",
  },
  // 宮古港（藤原埠頭）
  "miyako-fujiwara-futou": {
    fishingBan: {
      scope: "partial",
      reason: "藤原ふ頭は現在立入禁止、または全域が釣り禁止になっていると、複数の釣りサイトが伝えています（2026年の更新）。港を管理する岩手県の公式の公表は確認できていません。貨物を扱う岸壁です。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/iwate/miyako/", "https://tsuriyoho.com/port/miyako-kou"],
      sourceNote: "釣りサイト2つの記述です（2026年の更新）。岩手県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※藤原ふ頭は立入禁止、または釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。宮古港では、県が案内するしおかぜ公園の海釣りエリア（約150m）で釣りができます。宮古港の南側にある、貨物船などが使う岸壁です。",
    limitedAccess: true,
  },
  // 宮古港出崎埠頭
  "miyako-desaki-futou6": {
    fishingBan: {
      scope: "partial",
      reason: "出崎地区の浮桟橋は、岩手県が釣りに使うことを禁止しています。しおかぜ公園も、釣りができるのは約150mの海釣りエリアだけで、ほかでは釣りをしないよう案内しています。出崎防波堤より閉伊川の河口側では、9月から翌年2月末までサケ釣りも禁止です。",
      sourceUrls: ["https://www.pref.iwate.jp/engan/miya_doboku/1068766/1068769/1057757.html", "https://sanriku-travel.jp/archive/contents-1502", "https://www.pref.iwate.jp/engan/miya_doboku/1068762/1068763/1058063.html", "https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※浮桟橋は釣り禁止です（岩手県）。しおかぜ公園では約150mの海釣りエリアだけで釣り、ほかの場所では竿を出さないでください。9月〜2月末は河口側でのサケ釣りも禁止です。宮古市の中心港で三陸を代表する釣り場。広い埠頭から投げ釣りやサビキ釣りが楽しめる。浄土ヶ浜にも近い。",
    limitedAccess: true,
  },
  // 小袖漁港
  "kosode-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "小袖漁港は、堤防の先端と沖側（外側）が立入禁止と、複数の釣りサイトが伝えています（2026年の更新ほか）。堤防の内側や港内の岸壁では釣りができるとされています。久慈市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/iwate/kosodeg/", "https://t.turihiroba.com/turiba2/iwatekosodegyokou.html", "https://tsuri-kahoku.jp/howto/14430"],
      sourceNote: "釣りサイト3つの記述です（2016年、日付なし、2026年12月更新）。久慈市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※小袖漁港は、堤防の先端と沖側が立入禁止との情報があります（公式の公表は未確認）。釣りは堤防の内側や港内の岸壁で、海女の実演や漁業の邪魔にならないようにしてください。NHKあまちゃんのロケ地として全国的に有名な漁港。根魚とカレイが中心。",
    limitedAccess: true,
  },
  // 久喜漁港
  "kuki-port-a11": {
    fishingBan: {
      scope: "partial",
      reason: "久喜漁港は、外海側の大きな赤灯の堤防が立入禁止、またはその先端側に入れないと、2つの釣りサイトが伝えています。港内の岸壁に立入禁止の記載はありません。漁港を管理する岩手県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba2/iwatekukigyokou.html", "https://tsuri-kahoku.jp/howto/14430"],
      sourceNote: "釣りサイト2つの記述です（2016年の釣り大会の禁止エリア一覧と、日付のない記述）。岩手県・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※久喜漁港は、外海側の大きな赤灯の堤防に立入禁止の所があるとの情報があります（公式の公表は未確認）。看板のある堤防には出ず、港内の岸壁で作業の邪魔をしないように釣ってください。洋野町南部の小漁港。岩礁帯に囲まれた入り江で、ソイやメバルのロックフィッシュゲームが盛んなスポット。",
    limitedAccess: true,
  },
  // 久慈市久慈港南堤防
  "kuji-south-breakwater-a12": {
    fishingBan: {
      scope: "partial",
      reason: "久慈港の南側では、すわ緑地が看板で釣り禁止、シーサイドパークの東の波止が柵で立入禁止と、釣りサイトが伝えています。外側の長い堤防も立入禁止とする別のサイトがあります。岩手県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/iwate/kuji/", "https://t.turihiroba.com/turiba2/iwatekujikou.html"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年の更新、1つは日付なし）。岩手県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※久慈港南側のすわ緑地は釣り禁止、シーサイドパーク東の波止は立入禁止との情報があります（公式の公表は未確認）。柵や看板のある堤防には入らないでください。あまちゃんの舞台として有名な久慈港の南堤防。サビキでアジやイワシ、探り釣りで根魚が楽しめる。",
  },
  // 田老漁港
  "taro-gyokou6": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、田老川の河口付近の海（浪板崎と小長島を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 陸前高田広田湾
  "rikuzentakata-hirota-bay": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、気仙川の河口付近の海（米ケ崎・真崎・油崎・野島を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 山田漁港
  "yamada-gyokou6": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、織笠川・関口川・大沢川の河口付近の海（船越第9地割・大島・神倉川を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 大槌港
  "otsuchi-ko": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、大槌川・小鎚川の河口付近の海（蓬莱島・雀島・かも鼻を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 田野畑村島越漁港
  "tanohata-shimakoshi-gyoko": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、松前川の河口付近の海（島越漁港の灯台と和野はいぺ南鼻を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 野田漁港
  "noda-gyokou6": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、宇部川の河口付近の海（野田漁港の灯台と野田地区の防潮堤2号陸閘を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 越喜来漁港
  "okirai-gyokou6": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、浦浜川の河口付近の海（館ヶ崎とガマガ崎を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 鵜住居漁港
  "unosumai-gyokou6": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、鵜住居川の河口付近の海（鳩崎・早障子崎・平磯崎・まし島を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 山田港
  "yamada-kou-iwate": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、織笠川・関口川・大沢川の河口付近の海（船越第9地割・大島・神倉川を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 大槌漁港
  "otsuchi-gyokou6": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、大槌川・小鎚川の河口付近の海（蓬莱島・雀島・かも鼻を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 根浜海岸
  "nehama-kaigan-e8": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、鵜住居川の河口付近の海（鳩崎・早障子崎・平磯崎・まし島を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 織笠漁港
  "orikasa-port-a11": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、織笠川・関口川・大沢川の河口付近の海（船越第9地割・大島・神倉川を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 田野畑村島越漁港外堤防
  "tanohata-shimanokoshi-outer-a12": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、松前川の河口付近の海（島越漁港の灯台と和野はいぺ南鼻を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 陸前高田市広田湾奥
  "rikuzentakata-hirotawan-a12": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、気仙川の河口付近の海（米ケ崎・真崎・油崎・野島を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 宮古市津軽石漁港
  "miyako-tsugaruishi-port-a12": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、津軽石川の河口付近の海（三ツ石と磯鶏の牛鼻を結ぶ線より湾の奥）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 岩泉町小本浜海岸
  "iwaizumi-omotohama-surf-a12": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、小本川の河口付近の海（龍甲岩を中心に半径1,000m以内）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 宮古市赤前漁港
  "miyako-akamae-port-a13": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、津軽石川の河口付近の海（三ツ石と磯鶏の牛鼻を結ぶ線より湾の奥）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 山田町大沢漁港
  "yamada-osawa-port-a13": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、織笠川・関口川・大沢川の河口付近の海（船越第9地割・大島・神倉川を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 田野畑村明戸海岸
  "tanohata-aketo-beach-a13": {
    fishingLimit: {
      label: "河口付近は9〜2月サケ釣り禁止",
      reason: "岩手県漁業調整規則により、明戸川の河口付近の海（羅賀のひらなめ海岸と明戸の黒磯島を結ぶ線より河口側）では、9月1日から翌年2月末日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.iwate.jp/sangyoukoyou/suisan/suisanbutsu/saibai/1008494.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
