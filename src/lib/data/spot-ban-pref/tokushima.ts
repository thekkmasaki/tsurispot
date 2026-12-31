import type { PrefBanEntry } from "./types";

/** 徳島県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/tokushima.md */
const CONFIRMED = "2026-12-31";

export const TOKUSHIMA_ENTRIES: Record<string, PrefBanEntry> = {
  // 鳴門・ウチノ海総合公園護岸
  "naruto-uchinoumi": {
    fishingBan: {
      scope: "full",
      reason: "鳴門ウチノ海総合公園は、公園内での釣りを、花火や遊泳などとともに禁止しています。近隣の住民やほかの利用者の迷惑になるためとしています。公園の護岸でも釣りはできません。",
      sourceUrls: ["https://www.uchinoumipark.jp/899/"],
      confirmedAt: CONFIRMED,
    },
    description: "鳴門市高島にある、ウチノ海に面した公園です。公園は、園内での釣りを禁止しています。護岸からの釣りもできません。ウチノ海のまわりで釣りをするときは、公園の外で、立入禁止の表示がない場所を選んでください。",
  },
  // 鳴門ウチノ海総合公園
  "naruto-uchinomi-park": {
    fishingBan: {
      scope: "full",
      reason: "鳴門ウチノ海総合公園は、公園内での釣りを、花火や遊泳などとともに禁止しています。近隣の住民やほかの利用者の迷惑になるためとしています。公園の護岸でも釣りはできません。",
      sourceUrls: ["https://www.uchinoumipark.jp/899/"],
      confirmedAt: CONFIRMED,
    },
    description: "鳴門市高島にある、ウチノ海に面した公園です。公園は、園内での釣りを禁止しています。護岸からの釣りもできません。ウチノ海のまわりで釣りをするときは、公園の外で、立入禁止の表示がない場所を選んでください。",
  },
  // 鳴門海峡ウチノ海
  "naruto-uchinoumi-fishing": {
    fishingBan: {
      scope: "partial",
      reason: "ウチノ海に面した鳴門ウチノ海総合公園は、公園内での釣りを禁止しています。公園の護岸からの釣りはできません。公園の外の護岸については、禁止の案内は見つかっていません。",
      sourceUrls: ["https://www.uchinoumipark.jp/899/"],
      confirmedAt: CONFIRMED,
    },
    description: "※鳴門ウチノ海総合公園の中は、護岸も含めて釣り禁止です（公園のお知らせ）。公園の外で釣るときも、養殖の施設や係留中の船に近づかず、現地の表示を確かめてください。鳴門海峡に近い穏やかな内海。潮通しの良さから多彩な魚種が集まり、タチウオやアジ、メバルが好調。大鳴門橋を望む絶景ポイント。",
  },
  // 徳島港沖洲
  "tokushima-okisu": {
    fishingBan: {
      scope: "partial",
      reason: "徳島県は徳島小松島港の沖洲地区などの岸壁と荷さばき地で、国際航海船舶が利用するとき、正当な理由のない人や車の立入を制限しています。出入口には警備員などが置かれます。",
      sourceUrls: ["https://www.pref.tokushima.lg.jp/FAQ/docs/00031189"],
      confirmedAt: CONFIRMED,
    },
    description: "※沖洲地区の岸壁と荷さばき地は、外航船が使うときは関係者以外立入禁止です（徳島県）。ゲートや警備員の案内に従い、立入禁止の表示がある所では釣らないでください。徳島市内からアクセス良好な港。マリンピア沖洲に隣接し、サビキ釣りやシーバス狙いのルアーが楽しめる都市型スポット。",
  },
  // 鳴門・亀浦観光港
  "naruto-kameura": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場案内サイト2つが、亀浦観光港の堤防の先端部はフェンスがあり立入禁止だと伝えています。港は徳島県が管理していますが、県の公式の案内では確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/naruto/", "http://s.turihiroba.com/turiba1/tokusimakameurakannkoukou.html"],
      sourceNote: "釣り場案内サイト2つの記述(1つは2026年11月更新、もう1つは日付なし)。公式は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※堤防の先端部は、フェンスがあり立入禁止との情報があります。公式では確認できていないため、範囲は現地の看板で確かめてください。観光船の乗り場のまわりでも竿を出さないでください。徳島県鳴門市の亀浦観光港。うずしお観光船の発着港で、鳴門海峡の潮流が生み出す豊かな漁場に近い。鳴門の渦潮観光と合わせて楽しめる。",
    limitedAccess: true,
  },
  // 徳島・マリンピア沖洲
  "tokushima-marinpia-okisu": {
    fishingBan: {
      scope: "partial",
      reason: "徳島県は徳島小松島港の沖洲地区などの岸壁と荷さばき地で、国際航海船舶が利用するとき、正当な理由のない人や車の立入を制限しています。出入口には警備員などが置かれます。",
      sourceUrls: ["https://www.pref.tokushima.lg.jp/FAQ/docs/00031189"],
      confirmedAt: CONFIRMED,
    },
    description: "※沖洲地区の岸壁と荷さばき地は、外航船が使うときは関係者以外立入禁止です（徳島県）。ゲートや警備員の案内に従い、立入禁止の表示がある所では釣らないでください。7〜12月はハゼのちょい投げが数釣り向きで、5〜11月はアジも回る。仕事帰りの短時間釣行にも使える都市型フィッシングポイント。",
  },
  // 徳島市・沖洲マリンターミナル護岸
  "tokushima-okisu-marine-terminal": {
    fishingBan: {
      scope: "partial",
      reason: "徳島県は徳島小松島港の沖洲地区などの岸壁と荷さばき地で、国際航海船舶が利用するとき、正当な理由のない人や車の立入を制限しています。出入口には警備員などが置かれます。",
      sourceUrls: ["https://www.pref.tokushima.lg.jp/FAQ/docs/00031189"],
      confirmedAt: CONFIRMED,
    },
    description: "※沖洲地区の岸壁と荷さばき地は、外航船が使うときは関係者以外立入禁止です（徳島県）。ゲートや警備員の案内に従い、立入禁止の表示がある所では釣らないでください。徳島市の海の玄関口・沖洲マリンターミナルの護岸。市街地から最も近い海釣りスポットで、足場良好。",
  },
  // 北泊漁港
  "kitadomari-gyokou-tokushima": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場案内サイトは、北泊漁港は現在釣り禁止だと伝えています（2026年11月更新）。漁港の入口に、関係者以外立入禁止の表示があったとの2020年の書き込みもあります。県や漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/sikoku/tokushima/kitadomarig/", "https://tsuriba.info/spot/1112"],
      sourceNote: "釣り場案内サイト2つの記述(2026年11月更新、2020年8月の書き込み)。公式は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※北泊漁港は釣り禁止、関係者以外立入禁止との情報があります。公式では確認できておらず、範囲もはっきりしません。現地の看板を確かめ、表示があれば入らないでください。鳴門市の北灘に位置する漁港で、内湾の穏やかな海面が広がる。",
  },
  // 鳴門・亀浦港
  "naruto-kameura-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場案内サイトによると、鳴門市の亀浦港では、波止の手前に漁業関係者以外の立入禁止を示す看板があります。となりの亀浦観光港も、堤防の先端部がフェンスで立入禁止とされています。公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba1/tokusimakameuragyokou.html", "http://s.turihiroba.com/turiba1/tokusimakameurakannkoukou.html", "https://xn--nbk170jyl2b.net/tokushima/"],
      sourceNote: "釣り場案内サイトの記述(看板の内容。日付なし)と、禁止情報のまとめサイトの記載。公式は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※港の波止の手前に、漁業関係者以外立入禁止の看板があるとの情報があります。公式では確認できていないため、範囲は現地の看板で確かめ、表示のある所には入らないでください。鳴門海峡のすぐ近くに位置する漁港。",
  },
  // 鳴門・ウチノ海
  "naruto-uchinoumi-w6": {
    fishingBan: {
      scope: "partial",
      reason: "ウチノ海に面した鳴門ウチノ海総合公園は、公園内での釣りを禁止しています。公園の護岸からの釣りはできません。公園の外の護岸については、禁止の案内は見つかっていません。",
      sourceUrls: ["https://www.uchinoumipark.jp/899/"],
      confirmedAt: CONFIRMED,
    },
    description: "※鳴門ウチノ海総合公園の中は、護岸も含めて釣り禁止です（公園のお知らせ）。公園の外で釣るときも、養殖の施設や係留中の船に近づかず、現地の表示を確かめてください。鳴門海峡の内側に広がる穏やかな内海。カヤック釣りやボート釣りも盛んだが、護岸からもチヌやアジが狙える。",
  },
  // 鳴門・北泊港
  "naruto-kitatomari-c8": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場案内サイトは、北泊漁港は現在釣り禁止だと伝えています（2026年11月更新）。漁港の入口に、関係者以外立入禁止の表示があったとの2020年の書き込みもあります。県や漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/sikoku/tokushima/kitadomarig/", "https://tsuriba.info/spot/1112"],
      sourceNote: "釣り場案内サイト2つの記述(2026年11月更新、2020年8月の書き込み)。公式は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※北泊漁港は釣り禁止、関係者以外立入禁止との情報があります。公式では確認できておらず、範囲もはっきりしません。現地の看板を確かめ、表示があれば入らないでください。鳴門市北灘町の漁港。鳴門海峡の潮流の恩恵を受け、マダイやアジの魚影が濃い。",
  },
  // 沖洲マリンターミナル周辺
  "okisu-marine-shuhen-a10": {
    fishingBan: {
      scope: "partial",
      reason: "徳島県は徳島小松島港の沖洲地区などの岸壁と荷さばき地で、国際航海船舶が利用するとき、正当な理由のない人や車の立入を制限しています。出入口には警備員などが置かれます。",
      sourceUrls: ["https://www.pref.tokushima.lg.jp/FAQ/docs/00031189"],
      confirmedAt: CONFIRMED,
    },
    description: "※沖洲地区の岸壁と荷さばき地は、外航船が使うときは関係者以外立入禁止です（徳島県）。ゲートや警備員の案内に従い、立入禁止の表示がある所では釣らないでください。護岸近くに駐車スペースがあり、コンビニも近いので夜釣り前の買い出しにも便利。徳島ICから車で約15分とアクセスしやすい。トイレはないため事前に済ませておきたい。",
  },
  // 亀浦漁港
  "kameura-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場案内サイトによると、鳴門市の亀浦港では、波止の手前に漁業関係者以外の立入禁止を示す看板があります。となりの亀浦観光港も、堤防の先端部がフェンスで立入禁止とされています。公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba1/tokusimakameuragyokou.html", "https://xn--nbk170jyl2b.net/tokushima/"],
      sourceNote: "釣り場案内サイトの記述(看板の内容。日付なし)と、禁止情報のまとめサイトの記載。公式は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※港の波止の手前に、漁業関係者以外立入禁止の看板があるとの情報があります。公式では確認できていないため、範囲は現地の看板で確かめ、表示のある所には入らないでください。徳島県鳴門市、鳴門海峡の激しい潮流からやや奥まった亀浦地区にある漁港。潮の流れが速いため仕掛けは重めを用意し、潮どまり前後の時合いを意識するのがコツだ。漁港付近に駐車スペースはあるが、トイレやコンビニ、釣具店は近くにないため事前準備を整えてから訪れたい。神戸淡路鳴門自動車道鳴門北ICから車で約10分。",
  },
  // 金磯護岸
  "kanaiso-gogan-a13": {
    fishingBan: {
      scope: "partial",
      reason: "徳島県は徳島小松島港の金磯地区などの岸壁と荷さばき地で、国際航海船舶が利用するとき、正当な理由のない人や車の立入を制限しています。出入口には警備員などが置かれます。",
      sourceUrls: ["https://www.pref.tokushima.lg.jp/FAQ/docs/00031189"],
      confirmedAt: CONFIRMED,
    },
    description: "※金磯地区の岸壁と荷さばき地は、外航船が使うときは関係者以外立入禁止です（徳島県）。ゲートや警備員の案内に従い、立入禁止の表示がある所では釣らないでください。小松島市の金磯エリアはチヌの数釣りで有名な護岸。落とし込みやダンゴ釣りで年間を通じて安定した釣果が見込める。",
  },
  // 津田港護岸
  "tsuda-kou-gogan-tokushima-a13": {
    fishingBan: {
      scope: "partial",
      reason: "徳島県は徳島小松島港の津田地区などの岸壁と荷さばき地で、国際航海船舶が利用するとき、正当な理由のない人や車の立入を制限しています。出入口には警備員などが置かれます。",
      sourceUrls: ["https://www.pref.tokushima.lg.jp/FAQ/docs/00031189"],
      confirmedAt: CONFIRMED,
    },
    description: "※津田地区の岸壁と荷さばき地は、外航船が使うときは関係者以外立入禁止です（徳島県）。ゲートや警備員の案内に従い、立入禁止の表示がある所では釣らないでください。徳島市津田地区の港湾護岸。市街地から近く仕事帰りに立ち寄れるアクセスの良さが魅力。シーバスとチヌのルアー釣りが盛ん。",
  },
};
