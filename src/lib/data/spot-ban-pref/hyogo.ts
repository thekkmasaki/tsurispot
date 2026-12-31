import type { PrefBanEntry } from "./types";

/** 兵庫県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/hyogo.md */
const CONFIRMED = "2026-12-31";

export const HYOGO_ENTRIES: Record<string, PrefBanEntry> = {
  // 室津漁港
  "murotsu-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、室津漁港では、水産直売所や水産加工場の近くの護岸に釣り禁止の立て札があります。禁止の範囲がどこまでかは、はっきりしないとされます。たつの市や漁協の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rental-boatfishing.com/archives/4930", "https://tokyo360photo.com/murotsu-fishing-port"],
      sourceNote: "釣りサイト2つ（2022年6月更新と、日付の記載がないもの）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※室津漁港は、水産直売所と加工場の付近の護岸が釣り禁止との情報があります（公式の公表は未確認）。立て札のある場所では釣らず、漁協の人の案内に従ってください。たつの市にある歴史ある漁港。約2000年の歴史を持つ室津は牡蠣養殖でも有名。栄養豊富な海域でチヌの魚影が非常に濃く、フカセ釣りの実績が特に高い。",
  },
  // 津井漁港
  "tsui-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "兵庫県の漁業調整規則により、南あわじ市の津井から湊の岩神の鼻にかけての沿岸は保護水面に指定され、釣りを含めて水産動植物をとることが一切禁止されています。漁港の全体が対象という意味ではありません。",
      sourceUrls: ["https://web.pref.hyogo.lg.jp/nk16/documents/tyouseikisoku.pdf", "https://www.hyogo-suigi.jp/fishing/manners/area/"],
      confirmedAt: CONFIRMED,
    },
    description: "※津井から湊にかけての沿岸には、釣りを含む一切の採捕が禁止された保護水面があります。漁港の外の海岸で竿を出す前に、県の区域図で範囲を確かめてください。南あわじ市の津井にある、播磨灘に面した漁港です。",
    limitedAccess: true,
  },
  // 丸山海釣り公園跡
  "maruyama-tsuri-ato": {
    fishingBan: {
      scope: "partial",
      reason: "南あわじ市の丸山海釣り公園は、2024年3月末で運営を終えて閉園しました。水産庁の資料に、運営の終了と施設を撤去する予定が書かれています。跡地の立入りについての公式の案内は見つかっていません。",
      sourceUrls: ["https://www.jfa.maff.go.jp/j/keikaku/attach/pdf/230718-92.pdf", "https://www.awajishima-kanko.jp/manual/detail.html?bid=632"],
      confirmedAt: CONFIRMED,
    },
    description: "※丸山海釣り公園は2024年3月末で閉園しました。施設での釣りはできません。跡地に入れるかどうかの公式の案内は見つかっていないので、立入禁止の看板や柵があれば従ってください。淡路島の南あわじ市にあった海釣り公園です。",
    limitedAccess: true,
  },
  // 淡路島・丸山漁港
  "awaji-maruyama-gyokou-k8": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場地図と釣りサイトによると、丸山漁港のうち、海の展望広場がある護岸は釣り禁止です。隣の丸山海釣り公園も2024年3月末で閉園しました。漁港を管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.taikobo.net/place/map/pdf/awaji7.pdf?230922", "https://cat-land-fishing.jp/awajishima/"],
      sourceNote: "釣具店の釣り場地図（2022年10月時点）と釣りサイト（2026年12月確認）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※丸山漁港では、海の展望広場がある護岸が釣り禁止との情報があります（公式の公表は未確認）。閉園した海釣り公園にも入らず、現地の看板を確かめてください。淡路島南部の小さな漁港。",
  },
  // 広畑港
  "hirohata-ko": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、姫路港の広畑地区は大部分が海運会社の私有地で、フェンスやゲートで閉じられています。広畑緑地も、沖へ延びる石畳の途中のフェンスから先は立入禁止です。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/hirohata-ryokuchi/", "https://rental-boatfishing.com/archives/5787"],
      sourceNote: "釣りサイト2つ（2025年8月、2024年11月更新）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※広畑で釣りができるのは広畑緑地だけで、石畳の途中のフェンスから先は立入禁止との情報があります（公式の公表は未確認）。ほかの岸壁には入らないでください。姫路市南部の工業地帯に隣接する漁港で、港内の岸壁や周辺の護岸から釣りが楽しめる。チヌの落とし込み釣りで実績が高く、年間を通じて40cmクラスが期待できる。",
    limitedAccess: true,
  },
  // 妻鹿漁港
  "mega-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、妻鹿漁港の東の防波堤は、外側のテトラ帯が立入禁止で、先端手前の突堤にもフェンスがあります。釣りができるのは防波堤の内向きとされます。姫路市や漁協の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/megagyoko_higashi_bouhatei/", "https://hyougo-awajisima.okaturitai.com/2takasago-ako/07mega-nadahama/"],
      sourceNote: "釣りサイト2つ（2025年4月、2024年10月更新）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※妻鹿漁港の東の防波堤は、外側のテトラ帯とフェンスのある突堤が立入禁止との情報があります（公式の公表は未確認）。釣りは内向きからにし、柵を越えないでください。姫路市白浜町にある漁港です。アジやハゼ、キス、カサゴ、チヌなどが狙えます。山陽電鉄の妻鹿駅から徒歩約10分です。",
  },
  // 姫路港 飾磨埠頭
  "himeji-ko-shikama-futo": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、姫路港の中島埠頭では、岸壁の角を曲がった先にある東側のテトラ帯が立入禁止とされています。保安のため閉じられる岸壁もあります。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rental-boatfishing.com/archives/5203", "https://rental-boatfishing.com/archives/5742"],
      sourceNote: "釣りサイト（2024年12月更新）の記述。別のサイトも紹介している。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※中島埠頭は、東側のテトラ帯が立入禁止との情報があります（公式の公表は未確認）。はしごで先へ進まず、フェンスやゲートの中にも入らないでください。姫路市の飾磨埠頭。播磨灘に面した大型港で、サビキ釣りのアジやサバから、タチウオの夜釣りまで多彩に楽しめる。世界遺産姫路城のおひざもと。",
  },
  // 灘浜東テトラ
  "nadahama-higashi-tetra": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、灘浜緑地の護岸は南側にフェンスがあり、その先は立入禁止です。フェンスの先の赤灯台の長い波止にも、陸からは入れません。姫路港を管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rental-boatfishing.com/archives/6008", "https://hyougo-awajisima.okaturitai.com/2takasago-ako/07mega-nadahama/"],
      sourceNote: "釣りサイト2つ（2024年11月、2024年10月更新）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※灘浜緑地の南側はフェンスがあり、その先は立入禁止との情報があります（公式の公表は未確認）。フェンスを越えず、手前の入れる場所でだけ釣りをしてください。姫路市の灘浜緑地東側に広がるテトラ帯で、根魚の宝庫として知られるポイント。テトラの隙間にブラクリを落とし込めばガシラやメバルが飽きない程度に釣れ続ける。フカセ釣りではチヌやグレの実績もあり、特に冬場のグレは良型が混じることも。",
    limitedAccess: true,
  },
  // 姫路港飾磨
  "himeji-ko-shikama": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、姫路港の飾磨地区は、一万トン岸壁が保安のため閉じられることがあり、反対側の西の岸壁はフェンスで立入禁止、フェリー乗り場の周辺は釣り禁止とされています。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rental-boatfishing.com/archives/5742", "https://uosoku.com/himejituri/"],
      sourceNote: "釣りサイト2つ（2024年11月、2024年9月更新）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※飾磨港は、西側の岸壁が立入禁止、フェリー乗り場の周辺が釣り禁止との情報があります（公式の公表は未確認）。ゲートやフェンスの中には入らないでください。姫路市の主要港。播磨灘に面し広い岸壁が特徴。サビキでアジ・サバ、投げ釣りでキス・カレイ、シーバスのルアー釣りも盛ん。都市部からアクセス良好。",
    limitedAccess: true,
  },
  // 姫路飾磨港
  "himeji-shikama-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、姫路港の飾磨地区は、一万トン岸壁が保安のため閉じられることがあり、反対側の西の岸壁はフェンスで立入禁止、フェリー乗り場の周辺は釣り禁止とされています。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rental-boatfishing.com/archives/5742", "https://uosoku.com/himejituri/"],
      sourceNote: "釣りサイト2つ（2024年11月、2024年9月更新）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※飾磨港は、西側の岸壁が立入禁止、フェリー乗り場の周辺が釣り禁止との情報があります（公式の公表は未確認）。ゲートやフェンスの中には入らないでください。飾磨港はアジ・キス・タチウオが狙える姫路の釣り場。播磨灘に面した姫路飾磨港で、サビキでアジ、ちょい投げでキス、夜はテンヤでタチウオ、穴釣りでカサゴが楽しめる。",
    limitedAccess: true,
  },
  // 本荘人工島（播磨新島）
  "honjo-jinkoutou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、本荘人工島（播磨町新島）は大部分が工場の敷地で、西側の岸壁はフェンスで閉じられ立入禁止です。釣具店の地図も、立入禁止や釣り禁止の区間が多いとしています。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rental-boatfishing.com/archives/6703", "https://www.taikobo.net/place/map/pdf/shinmei_06.pdf"],
      sourceNote: "釣りサイト（日付の記載なし）と釣具店の地図（2022年11月時点）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※本荘人工島（新島）は、西側の岸壁などがフェンスで閉じられ立入禁止との情報があります（公式の公表は未確認）。工場の敷地や柵の中には入らないでください。本荘人工島の釣果はチヌとアコウの根魚が二本柱。加古郡播磨町沖に浮かぶ播磨新島の南側護岸は、全長約1.2kmのテトラ帯が続く根魚天国。年末近くまで落とし込みでチヌが釣れる実績があり、夏（6〜10月）はアコウ（キジハタ）、秋（8〜12月）はタチウオの釣果が好調。投げ釣りでキス・カレイ、タコエギでタコも狙える。",
  },
  // 播磨町新島
  "harima-niijima": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、本荘人工島（播磨町新島）は大部分が工場の敷地で、西側の岸壁はフェンスで閉じられ立入禁止です。釣具店の地図も、立入禁止や釣り禁止の区間が多いとしています。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rental-boatfishing.com/archives/6703", "https://www.taikobo.net/place/map/pdf/shinmei_06.pdf"],
      sourceNote: "釣りサイト（日付の記載なし）と釣具店の地図（2022年11月時点）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※本荘人工島（新島）は、西側の岸壁などがフェンスで閉じられ立入禁止との情報があります（公式の公表は未確認）。工場の敷地や柵の中には入らないでください。播磨町の人工島で、広大な護岸から投げ釣り・ルアーが楽しめる好スポット。テトラ帯ではメバル・カサゴの根魚も豊富。播磨灘に面した開放的なロケーションで、広いエリアを探れるのが魅力。",
  },
  // 二見人工島（東二見人工島）
  "futami-jinkoutou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、東二見人工島では、南側のテトラ帯の途中にある排水口の張り出した護岸が立入禁止です。島の西側も企業の敷地で、柵があり入れません。明石市や兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/higashifutami-jinkotou/", "https://rental-boatfishing.com/archives/6854"],
      sourceNote: "釣りサイト2つ（2024年11月、2026年5月更新）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※東二見人工島は、南側テトラ帯の途中にある排水口の護岸と、西側の企業の敷地が立入禁止との情報があります（公式の公表は未確認）。柵の中には入らないでください。明石市二見町の人工島。広大な護岸が続き、サビキ釣り・投げ釣り・ルアーとあらゆる釣りが楽しめる。秋のタチウオは大阪湾〜播磨灘でトップクラスの実績。",
  },
  // 東二見人工島南テトラ
  "higashi-futami-south-tetra": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、東二見人工島では、南側のテトラ帯の途中にある排水口の張り出した護岸が立入禁止です。島の西側も企業の敷地で、柵があり入れません。明石市や兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/higashifutami-jinkotou/", "https://rental-boatfishing.com/archives/6854"],
      sourceNote: "釣りサイト2つ（2024年11月、2026年5月更新）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※東二見人工島は、南側テトラ帯の途中にある排水口の護岸と、西側の企業の敷地が立入禁止との情報があります（公式の公表は未確認）。柵の中には入らないでください。東二見人工島の南側に約2kmにわたって広がる広大なテトラ帯。播磨灘に面した外洋向きのポイントで、チヌ・アコウ・カンダイ（コブダイ）の大物実績が非常に高い。特に50cm超の大型マダイやカレイの実績は播磨エリア屈指。テトラの穴釣りでカサゴ・メバルの数釣りも楽しめる。",
  },
  // 東二見人工島
  "higashi-futami-jinkoto": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、東二見人工島では、南側のテトラ帯の途中にある排水口の張り出した護岸が立入禁止です。島の西側も企業の敷地で、柵があり入れません。明石市や兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/higashifutami-jinkotou/", "https://rental-boatfishing.com/archives/6854"],
      sourceNote: "釣りサイト2つ（2024年11月、2026年5月更新）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※東二見人工島は、南側テトラ帯の途中にある排水口の護岸と、西側の企業の敷地が立入禁止との情報があります（公式の公表は未確認）。柵の中には入らないでください。東二見人工島の釣果はテトラ帯の根魚が中心。播磨灘に突き出た人工島で、広大なテトラ帯がメバル・カサゴの宝庫として知られる。夏〜秋は投げ釣りでキス・カレイ、秋（8〜12月）にはタチウオの回遊も狙える。無料駐車スペースがあり車でのアクセスが便利。テトラ帯での釣りが中心のため中級者以上向きで、滑りにくい靴とライトを忘れずに。",
  },
  // 新浜漁港（明石浦漁港）
  "shinhama-gyoko-akashi": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、明石浦漁港の中は漁業関係者以外は立入禁止で、車やバイクの駐車も禁止とされています。外側の明石新波止は釣り場として使われています。明石市や漁協の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/akashi-shinhato/", "https://cat-land-fishing.jp/akashi-tsuri/"],
      sourceNote: "釣りサイト（2026年1月更新）の記述。別の釣りサイト（2026年）も同じ表示の報告があると紹介。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※明石浦漁港の中は、漁業関係者以外は立入禁止との情報があります（公式の公表は未確認）。港内には入らず、駐車もせず、現地の看板を確かめてください。明石港の近くにある、明石浦漁業協同組合の漁港です。漁船の出入りが多い場所です。釣りをするときは、外側の明石新波止など、入れる場所を選んでください。",
    limitedAccess: true,
  },
  // 明石浦漁港西波止
  "akashiura-nishi-hato": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、明石浦漁港の中は漁業関係者以外は立入禁止で、車やバイクの駐車も禁止とされています。外側の明石新波止は釣り場として使われています。明石市や漁協の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/akashi-shinhato/", "https://cat-land-fishing.jp/akashi-tsuri/"],
      sourceNote: "釣りサイト（2026年1月更新）の記述。別の釣りサイト（2026年）も同じ表示の報告があると紹介。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※明石浦漁港の中は、漁業関係者以外は立入禁止との情報があります（公式の公表は未確認）。港内には入らず、駐車もせず、現地の看板を確かめてください。明石浦漁港の西側にある波止です。この波止が立入禁止の範囲に入るかは確かめられていません。釣りをするときは、外側の明石新波止など、入れる場所を選んでください。",
    limitedAccess: true,
  },
  // 明石港
  "akashi-port-detail": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、明石港の東外港南防波堤は、内側の一部が遊漁船の停泊場所で、立入禁止の区域があります。詳しい範囲は現地の案内板で確かめるよう書かれています。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/higashisgaikou_minamibouhatei/", "https://xn--nbk170jyl2b.net/hyogo/2630/"],
      sourceNote: "釣りサイト（2025年9月更新）と釣り場のまとめサイト（2026年10月）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※明石港の東外港南防波堤は、遊漁船が停まる内側の一部が立入禁止との情報があります（公式の公表は未確認）。案内板を確かめ、船の近くには入らないでください。日本有数のタイの名産地・明石の中心港。明石海峡の激流が育てた「明石鯛」は全国ブランド。港内ではサビキでアジ・イワシ、外側の堤防ではタチウオ・メバルが狙える。遊漁船の拠点としても有名。",
  },
  // 林崎漁港
  "hayashisaki-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "複数の釣りサイトによると、林崎漁港では、ベランダの入口付近から東側の防波堤にかけてと、ベランダの奥のテトラ帯が立入禁止とされています。ベランダでは釣りができるとされます。明石市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/hayashizaki-veranda/", "https://fishingnavi-kansai.com/hayasizaki-port-underwater-navi/", "https://tsurigood.com/hyogo-fishing-ban-2026/"],
      sourceNote: "釣りサイト3つ（2023年12月、2025年4月、2026年8月更新）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※林崎漁港は、東側の防波堤とベランダ奥のテトラ帯が立入禁止との情報があります（公式の公表は未確認）。柵の先には入らず、入れるベランダでだけ釣りをしてください。明石市の、林崎松江海岸のとなりにある漁港です。入れるベランダでは、アジやメバル、カサゴなどが狙えます。タコを釣れるのは12月から3月の朝5時から正午までです。",
    limitedAccess: true,
  },
  // 都志港
  "toshi-ko": {
    fishingBan: {
      scope: "partial",
      reason: "複数の釣りサイトによると、都志港の北防波堤（長波止）はフェンスがあり立入禁止で、港内にもロープや柵で区切られた場所があります。釣りができるのは手すり付きの護岸とされます。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/tsushiko/", "https://uosoku.com/home/kinki/hyougo/tushi/", "https://taikobo.net/place/map/pdf/awaji9.pdf?230922="],
      sourceNote: "釣りサイト3つ（2024年8月、2026年10月更新）と釣具店の地図（2022年10月）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※都志港の北防波堤は立入禁止との情報があります（公式の公表は未確認）。釣りは手すり付きの護岸からにし、ロープや柵の内側には入らないでください。港内に流れ込む小河川の影響でベイトフィッシュが集まりやすく、特に秋から冬にかけてランカークラスのシーバスの実績がある。メバルやカサゴの根魚も港内全域で狙え、テトラ帯での穴釣りが面白い。アジのサビキ釣りは夕方の回遊が安定しており、チヌのフカセ釣りも波止外向きで実績がある。",
    limitedAccess: true,
  },
  // 船瀬漁港
  "funase-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "兵庫県の漁業調整規則により、船瀬の北側の海岸から都志角川にかけての沖およそ850mまでは保護水面で、釣りを含めて水産動植物をとることが一切禁止されています。漁港の全体が対象という意味ではありません。",
      sourceUrls: ["https://web.pref.hyogo.lg.jp/nk16/documents/tyouseikisoku.pdf", "https://www.hyogo-suigi.jp/fishing/manners/area/"],
      confirmedAt: CONFIRMED,
    },
    description: "※船瀬漁港のすぐ北の海岸から都志角川までは保護水面で、釣りを含む一切の採捕が禁止です。漁港の北側の海岸では釣らず、県の区域図で範囲を確かめてください。洲本市五色町にある、播磨灘に面した漁港です。",
    limitedAccess: true,
  },
  // 洲本港
  "sumoto-kou-add4": {
    fishingBan: {
      scope: "partial",
      reason: "複数の釣りサイトによると、洲本港の赤灯波止はフェンスがあり立入禁止で、2022年から2026年まで続けて伝えられています。中浜公園の近くにも立入禁止の場所があるとされます。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.egingpoint.com/posts/%E6%B7%A1%E8%B7%AF%E5%B3%B6%E3%81%AE%E6%B4%B2%E6%9C%AC%E6%B8%AF%E8%B5%A4%E7%81%AF%E3%81%AE%E3%82%A8%E3%82%AE%E3%83%B3%E3%82%B0%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%E7%B5%82%E4%BA%86.html/", "https://wataruawaji.livedoor.blog/archives/28533299.html", "https://www.taikobo.net/place/map/pdf/awaji5.pdf"],
      sourceNote: "釣りサイト（2026年11月更新）、地元のブログ（2025年10月）、釣具店の地図（2022年10月）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※洲本港の赤灯波止は立入禁止との情報があります（公式の公表は未確認）。フェンスの先には入らず、釣りは中浜公園の手すりのある護岸など、入れる場所からにしてください。淡路島東岸の中心港。洲本一文字ではコブダイも狙え、投げ釣りでキス・カレイ、ルアーでシーバスも楽しめる。",
  },
  // 古茂江
  "komoe": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、古茂江の大波止は付け根のフェンスから先が立入禁止で、2026年11月の時点でも続いています。マリーナの付近や港内の桟橋と波止も釣り禁止とされます。管理者の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.egingpoint.com/posts/%E5%8F%A4%E8%8C%82%E6%B1%9F.html/", "https://www.egingpoint.com/posts/%E6%B7%A1%E8%B7%AF%E5%B3%B6%E3%81%AE%E6%B4%B2%E6%9C%AC%E6%B8%AF%E8%B5%A4%E7%81%AF%E3%81%AE%E3%82%A8%E3%82%AE%E3%83%B3%E3%82%B0%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%E7%B5%82%E4%BA%86.html/"],
      sourceNote: "釣りサイト1つ（2026年11月更新）の具体的な記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※古茂江の大波止は、付け根のフェンスから先が立入禁止との情報があります（公式の公表は未確認）。フェンスを越えず、マリーナの桟橋や波止でも竿を出さないでください。淡路島中部の洲本市にある古茂江は、大型シーバスの実績が高いことで知られる釣り場。チヌやグレのフカセ釣りでも良型が上がり、テトラ帯ではメバルやカサゴの根魚も豊富。潮通しが良く、多彩なターゲットが狙える中級者向けポイント。",
    limitedAccess: true,
  },
  // 仮屋漁港
  "kariya-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、仮屋漁港の仮屋地区では、港内にロープが張られ、漁港関係者以外は立入禁止の看板があります。別のサイトも2026年5月に釣り禁止としています。淡路市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/kariya-gyoko/", "https://akashi-shiosai-lc.com/awaji-fishing-spots/"],
      sourceNote: "釣りサイト2つ（2025年5月更新、2026年5月時点）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※仮屋漁港の仮屋地区の港内は、関係者以外立入禁止の看板があるとの情報があります（公式の公表は未確認）。ロープの内側には入らず、現地の看板に従ってください。カワハギやベラなどの五目釣りが楽しめ、秋にはアオリイカのエギングも好調。チヌのフカセ釣りやメバリングの実績も高い。",
    limitedAccess: true,
  },
  // 淡路島・仮屋漁港
  "awaji-kariya-gyokou-k8": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、仮屋漁港の仮屋地区では、港内にロープが張られ、漁港関係者以外は立入禁止の看板があります。別のサイトも2026年5月に釣り禁止としています。淡路市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/kariya-gyoko/", "https://akashi-shiosai-lc.com/awaji-fishing-spots/"],
      sourceNote: "釣りサイト2つ（2025年5月更新、2026年5月時点）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※仮屋漁港の仮屋地区の港内は、関係者以外立入禁止の看板があるとの情報があります（公式の公表は未確認）。ロープの内側には入らず、現地の看板に従ってください。アジは5〜12月と長く釣れ、夕マヅメのサビキが安定している。サバは7〜10月の朝マヅメ、タチウオは8〜12月にテンヤで夜に狙える。大阪湾に面した淡路島東岸の漁港で、神戸淡路鳴門自動車道東浦ICから約5分。漁港に駐車スペースがあり、近くにコンビニもある無料の釣り場。",
    limitedAccess: true,
  },
  // 翼港
  "tsubasa-port": {
    fishingBan: {
      scope: "partial",
      reason: "兵庫県は、淡路交流の翼港の防潮堤で、船を係留する側に向けた釣りを禁止し、外海側だけ釣りを認めています。柵のある浮桟橋も、係留する船の利用者以外は立ち入れません。",
      sourceUrls: ["http://web.pref.hyogo.lg.jp/ks17/documents/00_shitsumonkaitou0827.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※翼港で釣りができるのは、防潮堤の外海側だけです。船を係留する内側での釣りと、浮桟橋への立ち入りは禁止されています。現地の看板も確かめてください。淡路島北端の港。明石海峡の潮流が近く大型の青物やマダイが回遊する。",
    limitedAccess: true,
  },
  // 岩屋港
  "iwaya-kou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "複数の釣りサイトによると、岩屋港では迷惑行為などを理由に一部が立入禁止で、防波堤の多くにも入れません。ただし、はっきりした禁止は確認できないとするサイトもあります。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kinki/hyougo/iwayak/", "https://ameblo.jp/d-anglers/entry-12873156556.html", "https://akashi-shiosai-lc.com/awaji-fishing-spots/"],
      sourceNote: "釣りサイト3つ（2024年11月、2026年5月、2026年10月更新）の記述。範囲の書き方は一致せず、公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※岩屋港は、防波堤の多くと港の一部が立入禁止との情報があります（公式の公表は未確認）。柵や看板がある場所には入らず、駐車禁止の表示にも従ってください。淡路島の玄関口にある港。明石海峡の激流に面し、メバルやカサゴの良型が期待できる。",
    limitedAccess: true,
  },
  // 淡路島・津名港
  "awaji-tsuna-kou-k8": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトなどによると、津名港の岸壁には関係者以外立入禁止の貼り紙があり、岸壁前の駐車場も閉じられています。車の乗り入れも禁止とされます。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.kaedediy.com/2023/04/19/%E6%B7%A1%E8%B7%AF%E5%B3%B6%E6%B4%A5%E5%90%8D%E6%B8%AF%E3%81%AF%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%EF%BC%9F/", "https://ameblo.jp/d-anglers/entry-12873156556.html"],
      sourceNote: "個人のブログ（2023年4月18日の現地写真）と釣り団体のブログ（2024年11月）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※津名港の岸壁は、関係者以外立入禁止の貼り紙があるとの情報があります（公式の公表は未確認）。岸壁には入らず、車も乗り入れず、現地の表示を確かめてください。淡路島東岸の大きな港。アクセスも良好。",
    limitedAccess: true,
  },
  // 津名港（志筑）
  "tsuna-port-shizuki": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトなどによると、津名港の岸壁には関係者以外立入禁止の貼り紙があり、岸壁前の駐車場も閉じられています。車の乗り入れも禁止とされます。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.kaedediy.com/2023/04/19/%E6%B7%A1%E8%B7%AF%E5%B3%B6%E6%B4%A5%E5%90%8D%E6%B8%AF%E3%81%AF%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%EF%BC%9F/", "https://ameblo.jp/d-anglers/entry-12873156556.html"],
      sourceNote: "個人のブログ（2023年4月18日の現地写真）と釣り団体のブログ（2024年11月）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※津名港の岸壁は、関係者以外立入禁止の貼り紙があるとの情報があります（公式の公表は未確認）。岸壁には入らず、車も乗り入れず、現地の表示を確かめてください。淡路島中部東海岸の大型港。",
    limitedAccess: true,
  },
  // 垂水漁港
  "tarumi-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、垂水漁港では大波止が立入禁止で、中波止も先端の柵から先には入れません。マリンピア神戸側の東の護岸も一部が釣り禁止とされます。範囲はサイトで少し違い、神戸市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/tarumi_gyoko/", "https://ovlier.com/tarumigyokou/"],
      sourceNote: "釣りサイト2つ（1つは2026年12月27日に最終確認と記載）。神戸市の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※垂水漁港は、大波止と中波止の先端などが立入禁止との情報があります（公式の公表は未確認）。柵やフェンスの先には入らず、現地の看板を確かめてください。JR垂水駅から徒歩圏内の便利な漁港。大阪湾と播磨灘の境目に位置し、多彩な魚種が回遊する好立地。サビキでアジ・イワシ、ルアーでメバル・カサゴ・シーバスと幅広い釣りが楽しめる。",
    limitedAccess: true,
  },
  // 舞子公園護岸
  "maiko-kouen-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "国の姫路河川国道事務所は、護岸の下に空洞が見つかった舞子海岸の一部で、陸側のコンクリート床版部への立入を制限しています。釣りサイトは舞子公園の護岸も対象と伝えています。海側のケーソン部は解除済みです。",
      basis: "unofficial",
      sourceUrls: ["https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh000000bdb1-att/251205_kisyahappyou.pdf", "https://tsuriba-navi.com/%E3%80%902025%E5%B9%B4%E6%9C%80%E6%96%B0%E6%83%85%E5%A0%B1%E3%80%91%E5%A4%A7%E8%94%B5%E6%B5%B7%E5%B2%B8%E3%83%BB%E8%88%9E%E5%AD%90%E5%85%AC%E5%9C%92%E3%83%BB%E3%82%A2%E3%82%B8%E3%83%A5%E3%83%BC/"],
      sourceNote: "国の発表（2025年4月・12月）は「舞子海岸の一部」とし、舞子公園の名は出てこない。舞子公園も対象とするのは釣りサイト（2025年4月24日）",
      confirmedAt: CONFIRMED,
    },
    description: "※舞子海岸の護岸では、陸側のコンクリート床版部が立入制限中です。舞子公園の護岸も対象との情報があるため、フェンスの中には入らず、現地の案内を確かめてください。神戸市垂水区の明石海峡大橋直下にある護岸。激流が生む好環境でサゴシやタチウオの回遊が非常に濃い。",
  },
  // 垂水漁港護岸
  "tarumi-gyokou-gogan-a13": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、垂水漁港では大波止が立入禁止で、中波止も先端の柵から先には入れません。マリンピア神戸側の東の護岸も一部が釣り禁止とされます。範囲はサイトで少し違い、神戸市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/tarumi_gyoko/", "https://ovlier.com/tarumigyokou/"],
      sourceNote: "釣りサイト2つ（1つは2026年12月27日に最終確認と記載）。神戸市の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※垂水漁港は、大波止と中波止の先端などが立入禁止との情報があります（公式の公表は未確認）。柵やフェンスの先には入らず、現地の看板を確かめてください。神戸市垂水区の明石海峡に面した護岸。明石海峡大橋を望む絶景で、アジのサビキ釣りやイワシが楽しめる好アクセスの釣り場。なお須磨〜垂水地区はタコの共同漁業権区域にあたり、タコの採捕は禁止されている（違反は罰金対象）。",
    limitedAccess: true,
  },
  // マリンピア神戸裏護岸
  "marinpia-kobe-gogan": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、マリンピア神戸の東側の護岸は釣り禁止、または先端の柵の中が立入禁止とされています。サイトによって範囲が違い、神戸市や施設の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba-navi.com/tarumi_gyoko/", "https://ovlier.com/tarumigyokou/"],
      sourceNote: "釣りサイト2つ（1つは2026年12月27日に最終確認と記載）。神戸市の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※マリンピア神戸の東側の護岸は、釣り禁止や立入禁止の場所があるとの情報があります（公式の公表は未確認）。柵の中には入らず、現地の看板に従ってください。三井アウトレットパークマリンピア神戸の裏手にある護岸。ショッピングの合間に釣りができるユニークなスポット。",
  },
  // 甲子園浜護岸
  "koshienhama-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "西宮市は、甲子園浜の一部を生物保護地区とし、渡り鳥の餌場を守るため毎年4月1日から5月31日まで立入を禁止しています。無許可で入ると罰則が適用されることがあります。沖側の東の護岸も釣り禁止との情報があります。",
      sourceUrls: ["https://www.nishi.or.jp/kotsu/kankyo/seibutsutayosei/hogo/seibutsuhogochiku.html", "https://www.nishi.or.jp/access/koen/koshienhama.html", "https://tsuriba-navi.com/koshien-hama/"],
      sourceNote: "沖側の東の護岸の釣り禁止は釣りサイト（2026年3月更新）の情報で、公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※甲子園浜の一部は、4月と5月は生物保護地区として立入禁止です（西宮市）。沖側の東の護岸も釣り禁止との情報があるため、柵やのぼり、看板を確かめてください。西宮市の埋立地沿いに整備された護岸。都市部ながらハゼやチヌが釣れ、電車アクセスの良さが魅力。",
  },
  // 赤穂港
  "ako-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、赤穂港では、西岸壁の沖側と西の波止、東の波止がフェンスで閉じられ立入禁止です。東の岸壁には立入禁止の場所はないとされます。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rental-boatfishing.com/archives/6167", "https://ameblo.jp/salt-angler1990/entry-12632257402.html"],
      sourceNote: "釣りサイト2つの記述（どちらも禁止の日付は記載なし）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※赤穂港は、西岸壁の沖側と東西の波止が立入禁止との情報があります（公式の公表は未確認）。フェンスが破れていても入らず、東の岸壁など入れる場所を選んでください。赤穂港はアジ・キス・クロダイが狙える兵庫の釣り場。サビキでアジ・サバ・イワシ、投げ釣りでキス・カレイ、ルアーでシーバス・チヌが狙える。",
    limitedAccess: true,
  },
  // 伊保港
  "ibo-port-takasago": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、伊保港の西側に続くテトラは柵で閉じられ、立入禁止になっています。過去の転落事故を受けたものとされています。管理する兵庫県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rental-boatfishing.com/archives/6588", "https://tsuriba-navi.com/ikaho-thodai/"],
      sourceNote: "釣りサイト2つ（2024年11月更新と2025年6月公開）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※伊保港の西側奥のテトラは、柵があり立入禁止との情報があります（公式の公表は未確認）。柵の先には入らず、現地の看板を確かめてください。法華山谷川河口でチヌ・シーバスの魚影が特に濃い高砂市伊保町の港。関西電力高砂火力発電所の温排水の影響で冬場でも魚の活性が高いのが最大の特徴で、通称「関電白灯」と呼ばれる白灯台付近が主な釣りポイント。テトラ帯ではカサゴ・メバル・アコウの根魚が豊富で、温排水効果で真冬でもアジが釣れることがある。",
  },
  // 沼島
  "nushima": {
    fishingLimit: {
      label: "夏の沼島海水浴場は釣り禁止",
      reason: "南あわじ市は、沼島海水浴場の開設期間中、場内での釣りを禁止しています。2026年の期間は7月18日から8月18日まででした。島のほかの磯まで禁止しているものではありません。",
      sourceUrls: ["https://www.city.minamiawaji.hyogo.jp/soshiki/suisan/nushima-kaisuiyokujyou.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 阿万海岸
  "ama-kaigan-a10": {
    fishingLimit: {
      label: "海水浴場の期間中は釣り禁止",
      reason: "南あわじ市は、阿万海岸海水浴場の開設期間中、場内での釣りを禁止しています。2026年の期間は7月4日から8月23日まででした。期間は毎年変わるため、夏に行くときは市の案内を確かめてください。",
      sourceUrls: ["https://www.city.minamiawaji.hyogo.jp/soshiki/shoukou/ama-kaisuiyokujyou.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // メガフロート（南あわじ市）
  "megafloat-minamiawaji": {
    fishingLimit: {
      label: "夜釣りは不可（開園時間内のみ）",
      forbidden: ["night"],
      reason: "南あわじ市の海釣り公園メガフロートは開園時間が決まっており、4月から10月は6時から18時、11月から3月は7時から17時です。夜釣りはできません。火曜と年末年始（12月29日から1月3日）、荒天の日は休園します。",
      sourceUrls: ["https://www.city.minamiawaji.hyogo.jp/soshiki/suisan/umidurikouen-mega.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 明石 海上釣り堀 あっとしぃー
  "hyogo-akashi-kaijo-tsuribori-at-sea": {
    fishingLimit: {
      label: "まき餌は禁止・営業時間内だけ",
      forbidden: ["chum", "night"],
      reason: "明石海上釣り堀あっとしぃーは、公式サイトで餌をまく行為と、2本竿・枝針、3.5mを超える竿を禁止しています。釣りができるのは予約した営業時間内だけで、通常は7時から12時、別に午後のコースがあります。",
      sourceUrls: ["https://at-sea-akashi.com/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 明石市役所裏ベランダ（中崎展望広場）
  "akashi-nakasaki-beranda": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 二見港
  "futami-kou-a11": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 東二見漁港
  "higashi-futami-gyoko": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 明石海浜公園護岸
  "akashi-kaihin-koen-gogan": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 二見港防波堤
  "futami-port-bouhatei": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 林崎松江海岸
  "hayashizaki-matsue-kaigan": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 江井ヶ島港
  "eigashima-ko": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
    description: "江井ヶ島酒造で有名な港町に位置する穴場漁港。堤防からの投げ釣りでキス・カレイ、サビキでアジが狙える。人気スポットに比べて釣り人が少なく、のんびりと釣りを楽しめるのが最大の魅力。テトラ帯ではメバル・カサゴの根魚も豊富。タコを釣れるのは12月から3月の朝5時から正午までです。",
  },
  // 明石新波止
  "akashi-shinhato": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 松江漁港
  "matsue-gyoko-akashi": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 望海浜公園
  "bokaihama-koen": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 藤江海岸
  "fujie-kaigan": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 魚住漁港
  "uozumi-gyoko": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 魚住港
  "uozumi-ko": {
    fishingLimit: {
      label: "タコ釣りは12〜3月の朝だけ",
      reason: "明石市漁業組合連合会のルールにより、明石市沿岸の共同漁業権の区域でタコを釣れるのは、12月1日から3月31日の午前5時から正午までです。1人10匹までで、陸からの釣りも対象です。ほかの魚の釣りを禁じるものではありません。",
      sourceUrls: ["https://www.hyogo-suigi.jp/fishing/manners/local-rule/", "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-7.pdf", "https://tsurigu-np.jp/news/30458/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 神戸空港ベランダ
  "kobe-airport-veranda": {
    fishingLimit: {
      label: "通路での釣りと航路近くへの遠投は禁止",
      reason: "神戸市は、神戸空港島の親水護岸（通称ベランダ）を魚釣りができる場所として24時間開放しています。ただし黄色で示された通路での釣り、航路近くへの遠投、立入禁止エリアへの侵入、手すりを越える行為は禁止しています。",
      sourceUrls: ["https://www.city.kobe.lg.jp/a42810/business/kowanjigyo/kobekukonishiryokuchi-tsuri.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
