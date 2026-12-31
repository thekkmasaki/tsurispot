import type { PrefBanEntry } from "./types";

/** 宮崎県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/miyazaki.md */
const CONFIRMED = "2026-12-31";

export const MIYAZAKI_ENTRIES: Record<string, PrefBanEntry> = {
  // 青島港
  "aoshima-port": {
    fishingBan: {
      scope: "partial",
      reason: "青島漁港（青島港）では、東側（外側）の波止と、西側の波止から沖へ分かれた部分が立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba3/miyazakiaosimakou.html", "https://uosoku.com/home/kyuu/miyazaki/aoshimak/"],
      sourceNote: "波止の場所は釣りサイト2つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※青島漁港（青島港）では、県の看板や柵がある防波堤は進入禁止です。東側（外側）の波止と、西側の波止から沖へ分かれた部分は立入禁止との情報があるので、柵や看板の先には入らないでください。宮崎市南部の青島近くの港。亜熱帯植物に囲まれたトロピカルな雰囲気。",
    limitedAccess: true,
  },
  // 宮崎港
  "miyazaki-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "宮崎港のみやざき臨海公園は、県の基準で、サンマリーナ宮崎などを使える時間が5時から21時までと決まっています。園の赤灯の波止は立入禁止、東側の埠頭へ渡る橋は21時から翌5時まで通行止めとの情報もあります。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/documents/110215/110215_20260629103942-1.pdf", "https://k.turihiroba.com/turiba3/miyazakirinnkaikouenn.html", "https://k.turihiroba.com/turiba3/miyazakikou.html", "https://uosoku.com/home/kyuu/miyazaki/miyazakirinkai/"],
      sourceNote: "公園の時間は県の資料。波止と橋は釣りサイト2つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※みやざき臨海公園を使えるのは5時から21時までです。園の赤灯の波止は立入禁止、東側の埠頭へ渡る橋も夜は通行止めとの情報があるので、現地の看板で確かめてください。宮崎市にある港で、市街地から近い場所です。",
    limitedAccess: true,
  },
  // 日向市細島港
  "hyuga-hososhima-kou": {
    fishingBan: {
      scope: "partial",
      reason: "細島港は、工業港の1号・2号・5号岸壁が荷役の作業中は立入禁止で、ゲートも19時に閉まるとの情報があります。商業港の漁協近くの波止も立入禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba2/miyazakihososimakougyoukou.html", "https://tsuriba.info/spot/2399", "https://uosoku.com/home/kyuu/miyazaki/hososhima/"],
      sourceNote: "釣りサイト3つの記述（1つは2025年12月に更新、日付のない記述）。港を管理する宮崎県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※細島港の1号・2号・5号岸壁は、荷役の作業中と夜は立入禁止との情報があります。漁協近くの波止も含め、範囲は現地の看板で確かめてください。宮崎県日向市細島にある場所です。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 延岡新港
  "nobeoka-shinko": {
    fishingBan: {
      scope: "partial",
      reason: "延岡新港は、北側と南側の埠頭の手前にゲートがあり、17時（土日と祝日は終日）に閉まるとの情報があります。港内に立入禁止の部分があるとも書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba2/miyazakinobeokasinnkou.html", "https://uosoku.com/home/kyuu/miyazaki/nobe/"],
      sourceNote: "釣りサイト2つの記述（ゲートの看板の写真つき、1つは2026年11月に更新）。港を管理する宮崎県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※延岡新港の埠頭は、17時（土日・祝日は終日）にゲートが閉まり立入禁止との情報があります。夜に行く前に、入れる場所を現地の看板で確かめてください。延岡市の日向灘に面した港です。工事や行事で入れる範囲が変わることもあります。",
  },
  // 富田漁港
  "tomita-fishing-port": {
    fishingBan: {
      scope: "partial",
      reason: "富田漁港は宮崎県が管理する漁港です。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。釣りを港全体で禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://www.jfa.maff.go.jp/j/gyoko_gyozyo/g_zyoho_bako/gyoko_itiran/attach/pdf/sub81-295.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※富田漁港では、県の看板や柵がある防波堤は進入禁止です。柵や看板の先には入らず、入れる場所でも漁船や漁具のじゃまにならないようにしてください。宮崎市北部に位置する小規模ながら好釣果が多い漁港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 都農港
  "tsuno-port": {
    fishingBan: {
      scope: "partial",
      reason: "都農漁港では、白灯台のある南側の波止などが立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba2/miyazakitunogyokou.html", "https://uosoku.com/home/kyuu/miyazaki/tuno/"],
      sourceNote: "波止の場所は釣りサイト2つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※都農漁港では、県の看板や柵がある防波堤は進入禁止です。白灯台のある南側の波止などは立入禁止との情報があるので、柵や看板の先には入らないでください。宮崎県中部の日向灘に面した小さな漁港。秋冬にはカマスの群れが接岸し入れ食いになることもある。",
    limitedAccess: true,
  },
  // 日南海岸南郷港
  "nichinan-nango-port": {
    fishingBan: {
      scope: "partial",
      reason: "目井津漁港（南郷）では、漁港を囲む南側の波止が立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba3/miyazakimeitukou.html"],
      sourceNote: "波止の場所は釣りサイト1つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※目井津漁港（南郷）では、県の看板や柵がある防波堤は進入禁止です。漁港を囲む南側の波止は立入禁止との情報があるので、柵や看板の先には入らないでください。日南海岸の南部に位置する南郷港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 延岡・土々呂港
  "totoro-kou-nobeoka-w6": {
    fishingBan: {
      scope: "partial",
      reason: "土々呂漁港は宮崎県が管理する漁港です。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。釣りを港全体で禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://www.jfa.maff.go.jp/j/gyoko_gyozyo/g_zyoho_bako/gyoko_itiran/attach/pdf/sub81-295.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※土々呂漁港では、県の看板や柵がある防波堤は進入禁止です。柵や看板の先には入らず、入れる場所でも漁船や漁具のじゃまにならないようにしてください。延岡市土々呂の港。日向灘に面した漁港で、となりのトトロにちなんだ名前で親しまれる。",
    limitedAccess: true,
  },
  // 内海港
  "uchiumi-kou-miyazaki": {
    fishingBan: {
      scope: "partial",
      reason: "内海港は、東側（外側）の防波堤が危険なため立入禁止になっているとの情報が、3つの釣りサイトにあります。港の全体を禁じる公表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/miyazaki/utumi/", "https://www.miyaturi.com/point/uchiumikou.html", "https://k.turihiroba.com/turiba3/miyazakiutiumikou.html"],
      sourceNote: "釣りサイト3つの記述（1つは2026年11月に更新）。港を管理する宮崎県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※内海港の東側（外側）の防波堤は、立入禁止との情報があります。立入禁止の看板があるとされるので、看板の先には入らないでください。日南市の内海漁港。ごみは持ち帰り、車は決められた場所に止めてください。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 日南・目井津港
  "nichinan-meitsu-kou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "目井津漁港（南郷）では、漁港を囲む南側の波止が立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba3/miyazakimeitukou.html"],
      sourceNote: "波止の場所は釣りサイト1つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※目井津漁港（南郷）では、県の看板や柵がある防波堤は進入禁止です。漁港を囲む南側の波止は立入禁止との情報があるので、柵や看板の先には入らないでください。日南市の目井津港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 大堂津港
  "oodotsu-kou": {
    fishingBan: {
      scope: "partial",
      reason: "大堂津漁港は宮崎県が管理する漁港です。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。釣りを港全体で禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://www.jfa.maff.go.jp/j/gyoko_gyozyo/g_zyoho_bako/gyoko_itiran/attach/pdf/sub81-295.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※大堂津漁港では、県の看板や柵がある防波堤は進入禁止です。柵や看板の先には入らず、入れる場所でも漁船や漁具のじゃまにならないようにしてください。日南市の大堂津漁港。油津港に隣接する落ち着いた港で、波止からアジ・カマスのサビキ釣りやルアー釣りが楽しめる。",
    limitedAccess: true,
  },
  // 北浦漁港
  "kitaura-gyokou-miyazaki-s8": {
    fishingBan: {
      scope: "partial",
      reason: "北浦漁港では、宮野浦地区にある赤灯の波止が立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba2/miyazakimiyanourakou.html", "https://www.jfa.maff.go.jp/j/gyosei/assess/gizyutu/attach/pdf/r010802-7.pdf"],
      sourceNote: "波止の場所は釣りサイト1つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※北浦漁港では、県の看板や柵がある防波堤は進入禁止です。宮野浦地区にある赤灯の波止は立入禁止との情報があるので、柵や看板の先には入らないでください。延岡市北浦町の漁港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 日南市油津港
  "aburatsu-kou-nichinan": {
    fishingBan: {
      scope: "partial",
      reason: "油津港は、東側の埠頭の先にある外側の大きな波止が立入禁止で、東側の埠頭の入口のゲートも19時から翌朝7時まで閉まるとの情報があります。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba3/miyazakiaburatukou.html", "https://uosoku.com/home/kyuu/miyazaki/abura/"],
      sourceNote: "釣りサイト2つの記述（1つは2025年12月に更新、日付のない記述）。港を管理する宮崎県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※油津港の外側の大きな波止は、立入禁止との情報があります。東側の埠頭は19時から翌朝7時までゲートが閉まるとされるので、現地の看板で確かめてください。日南市の太平洋に面した港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 日南・南郷港
  "nango-kou-nichinan-w6": {
    fishingBan: {
      scope: "partial",
      reason: "目井津漁港（南郷）では、漁港を囲む南側の波止が立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba3/miyazakimeitukou.html"],
      sourceNote: "波止の場所は釣りサイト1つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※目井津漁港（南郷）では、県の看板や柵がある防波堤は進入禁止です。漁港を囲む南側の波止は立入禁止との情報があるので、柵や看板の先には入らないでください。日南市南郷町の港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 日南・鵜戸漁港
  "udo-gyokou-nichinan-w6": {
    fishingBan: {
      scope: "partial",
      reason: "鵜戸漁港では、東側の波止が立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba3/miyazakiudogyokou.html"],
      sourceNote: "波止の場所は釣りサイト1つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※鵜戸漁港では、県の看板や柵がある防波堤は進入禁止です。東側の波止は立入禁止との情報があるので、柵や看板の先には入らないでください。日南市の鵜戸漁港。鵜戸神宮の麓にある漁港で、断崖に囲まれたダイナミックなロケーション。",
    limitedAccess: true,
  },
  // 串間・市木漁港
  "ichiki-gyokou-kushima-w6": {
    fishingBan: {
      scope: "partial",
      reason: "市木漁港は宮崎県が管理する漁港です。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。釣りを港全体で禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://www.jfa.maff.go.jp/j/gyoko_gyozyo/g_zyoho_bako/gyoko_itiran/attach/pdf/sub81-295.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※市木漁港では、県の看板や柵がある防波堤は進入禁止です。柵や看板の先には入らず、入れる場所でも漁船や漁具のじゃまにならないようにしてください。串間市の市木漁港。志布志湾に面した漁港で、宮崎県最南端エリア。黒潮の影響を受けた温暖な海で、回遊魚やイカの実績が豊富。",
    limitedAccess: true,
  },
  // 宮崎・内海漁港
  "miyazaki-uchiumi-port-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "内海港は、東側（外側）の防波堤が危険なため立入禁止になっているとの情報が、3つの釣りサイトにあります。港の全体を禁じる公表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/miyazaki/utumi/", "https://www.miyaturi.com/point/uchiumikou.html", "https://k.turihiroba.com/turiba3/miyazakiutiumikou.html"],
      sourceNote: "釣りサイト3つの記述（1つは2026年11月に更新）。港を管理する宮崎県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※内海港の東側（外側）の防波堤は、立入禁止との情報があります。立入禁止の看板があるとされるので、看板の先には入らないでください。宮崎市南部、青島の南に位置する内海漁港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 日南・油津港（堀川運河）
  "miyazaki-nichinan-aburatsu-port-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "油津港は、東側の埠頭の先にある外側の大きな波止が立入禁止で、東側の埠頭の入口のゲートも19時から翌朝7時まで閉まるとの情報があります。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba3/miyazakiaburatukou.html", "https://uosoku.com/home/kyuu/miyazaki/abura/"],
      sourceNote: "釣りサイト2つの記述（1つは2025年12月に更新、日付のない記述）。港を管理する宮崎県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※油津港の外側の大きな波止は、立入禁止との情報があります。東側の埠頭は19時から翌朝7時までゲートが閉まるとされるので、現地の看板で確かめてください。日南市の油津港は宮崎港・細島港と並ぶ宮崎の主要港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 日南・南郷目井津港
  "miyazaki-nango-port-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "目井津漁港（南郷）では、漁港を囲む南側の波止が立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba3/miyazakimeitukou.html"],
      sourceNote: "波止の場所は釣りサイト1つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※目井津漁港（南郷）では、県の看板や柵がある防波堤は進入禁止です。漁港を囲む南側の波止は立入禁止との情報があるので、柵や看板の先には入らないでください。日南市南郷町、目井津・栄松エリアに近い港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 串間・都井漁港
  "miyazaki-kushima-toi-port-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "都井漁港では、毛久保地区の南側の波止と北側の波止が立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba3/miyazakitoikoukekubo.html", "https://uosoku.com/home/kyuu/miyazaki/toig/"],
      sourceNote: "波止の場所は釣りサイト2つの記述です（1つは場所の記載なし）。",
      confirmedAt: CONFIRMED,
    },
    description: "※都井漁港では、県の看板や柵がある防波堤は進入禁止です。毛久保地区の南側の波止と北側の波止は立入禁止との情報があるので、柵や看板の先には入らないでください。串間市、都井岬の付け根に位置する漁港。都井からは沖磯への渡船も出る。",
    limitedAccess: true,
  },
  // 土々呂漁港
  "totoro-gyokou-a10": {
    fishingBan: {
      scope: "partial",
      reason: "土々呂漁港は宮崎県が管理する漁港です。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。釣りを港全体で禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://www.jfa.maff.go.jp/j/gyoko_gyozyo/g_zyoho_bako/gyoko_itiran/attach/pdf/sub81-295.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※土々呂漁港では、県の看板や柵がある防波堤は進入禁止です。柵や看板の先には入らず、入れる場所でも漁船や漁具のじゃまにならないようにしてください。延岡市の日向灘に面した漁港。アジの魚影が非常に濃く、サビキで束釣りも珍しくない。カマスやタチウオの回遊もあり、四季を通じて楽しめる。",
    limitedAccess: true,
  },
  // 南郷漁港
  "nango-gyokou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "目井津漁港（南郷）では、漁港を囲む南側の波止が立入禁止になっているとの情報が釣りサイトにあります。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://k.turihiroba.com/turiba3/miyazakimeitukou.html"],
      sourceNote: "波止の場所は釣りサイト1つの記述です。",
      confirmedAt: CONFIRMED,
    },
    description: "※目井津漁港（南郷）では、県の看板や柵がある防波堤は進入禁止です。漁港を囲む南側の波止は立入禁止との情報があるので、柵や看板の先には入らないでください。日南市南郷の太平洋に面した漁港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 市木漁港
  "ichiki-gyokou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "市木漁港は宮崎県が管理する漁港です。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。釣りを港全体で禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://www.jfa.maff.go.jp/j/gyoko_gyozyo/g_zyoho_bako/gyoko_itiran/attach/pdf/sub81-295.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※市木漁港では、県の看板や柵がある防波堤は進入禁止です。柵や看板の先には入らず、入れる場所でも漁船や漁具のじゃまにならないようにしてください。串間市の太平洋に面した小さな漁港。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 島野浦漁港
  "shimanoura-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "島野浦漁港は宮崎県が管理する漁港です。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。釣りを港全体で禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://www.jfa.maff.go.jp/j/gyoko_gyozyo/g_zyoho_bako/gyoko_itiran/attach/pdf/sub81-295.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※島野浦漁港では、県の看板や柵がある防波堤は進入禁止です。柵や看板の先には入らず、入れる場所でも漁船や漁具のじゃまにならないようにしてください。延岡市沖の島野浦島にある漁港です。浦城港から渡船で約15分です。港にトイレやコンビニはないので、水や食料は本土側で用意してください。",
    limitedAccess: true,
  },
  // 本城漁港
  "honjo-gyokou-kushima-a13": {
    fishingBan: {
      scope: "partial",
      reason: "本城漁港は宮崎県が管理する漁港です。県は、管理する23の漁港のすべてで、看板や柵を置いて防波堤への進入を禁止するなどの対策をしていると説明しています。釣りを港全体で禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/kense/koho/kenminnokoe/koe_page/20171001171548.html", "https://www.jfa.maff.go.jp/j/gyoko_gyozyo/g_zyoho_bako/gyoko_itiran/attach/pdf/sub81-295.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※本城漁港では、県の看板や柵がある防波堤は進入禁止です。柵や看板の先には入らず、入れる場所でも漁船や漁具のじゃまにならないようにしてください。串間市の太平洋に面した漁港。黒潮の支流が当たるためグレやイサキの魚影が濃く、磯釣りの拠点としても利用される。",
    limitedAccess: true,
  },
  // 高鍋港
  "takanabe-port": {
    fishingLimit: {
      label: "まき餌禁止の区域あり（高鍋町の海）",
      reason: "宮崎海区漁業調整委員会の指示（第147号）により、川南町から高鍋町にかけての海では、まき餌を使う釣りが禁止されています（2030年12月31日まで）。高鍋町の南寄りの水深30mより浅い海は対象外です。境は町内の鉄塔と金比羅山を見通す線なので、使う前に県に確かめてください。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/gyogyo-kanri/shigoto/suisangyo/20201221153542.html", "https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 高鍋・蚊口浜
  "kaguchihama-takanabe-w6": {
    fishingLimit: {
      label: "まき餌禁止の区域あり（高鍋町の海）",
      reason: "宮崎海区漁業調整委員会の指示（第147号）により、川南町から高鍋町にかけての海では、まき餌を使う釣りが禁止されています（2030年12月31日まで）。高鍋町の南寄りの水深30mより浅い海は対象外です。境は町内の鉄塔と金比羅山を見通す線なので、使う前に県に確かめてください。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/gyogyo-kanri/shigoto/suisangyo/20201221153542.html", "https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 川南・通浜海岸
  "kayoihama-kawaminami-w6": {
    fishingLimit: {
      label: "まき餌は禁止（川南町の海）",
      forbidden: ["chum"],
      reason: "宮崎海区漁業調整委員会の指示（第147号）により、川南町から高鍋町にかけての海では、まき餌を使う釣りが禁止されています。期間は2026年1月1日から2030年12月31日までです。まき餌を使わない投げ釣りやルアー釣りは対象ではありません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/gyogyo-kanri/shigoto/suisangyo/20201221153542.html", "https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "児湯郡川南町の通浜海岸。太平洋に面した砂浜海岸で、投げ釣りのメッカ。キスの大型の実績が高く、釣り大会も開催される。まき餌は禁止（川南町の海）。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
  },
  // 高鍋・蚊口海岸
  "takanabe-kaguchi-kaigan-s8": {
    fishingLimit: {
      label: "まき餌禁止の区域あり（高鍋町の海）",
      reason: "宮崎海区漁業調整委員会の指示（第147号）により、川南町から高鍋町にかけての海では、まき餌を使う釣りが禁止されています（2030年12月31日まで）。高鍋町の南寄りの水深30mより浅い海は対象外です。境は町内の鉄塔と金比羅山を見通す線なので、使う前に県に確かめてください。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/gyogyo-kanri/shigoto/suisangyo/20201221153542.html", "https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 五十鈴漁港
  "isuzu-gyokou-kadogawa-a13": {
    fishingLimit: {
      label: "アミ餌（アミエビ）を使う釣りは禁止",
      forbidden: ["chum"],
      reason: "宮崎海区漁業調整委員会の指示（第27号）により、門川町の海ではアミ餌（アミエビ）を使う釣りが全面的に禁止されています。期限の定めはありません。アミ餌を使うサビキ釣りはできません。",
      sourceUrls: ["https://www.pref.miyazaki.lg.jp/gyogyo-kanri/shigoto/suisangyo/20201221153542.html", "https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "門川町の日向灘に面した漁港。港内は穏やかで子ども連れでも安心して楽しめる。アミ餌（アミエビ）を使う釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
    methods: { aji: "", iwashi: "" },
  },
};
