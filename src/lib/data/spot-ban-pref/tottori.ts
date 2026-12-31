import type { PrefBanEntry } from "./types";

/** 鳥取県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/tottori.md */
const CONFIRMED = "2026-12-31";

export const TOTTORI_ENTRIES: Record<string, PrefBanEntry> = {
  // 鳥取港湾防波堤（千代水地区）
  "tottori-chiyomi-breakwater": {
    fishingBan: {
      scope: "full",
      reason: "鳥取県の資料は、高波や転落の危険があるため、県内のすべての防波堤が管理者により立入禁止とされていると説明しています。鳥取港の千代水地区の防波堤もこれに当たり、釣りはできません。境港管理組合も、立入禁止の防波堤に入らないよう呼びかけています。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf", "https://sakai-port.com/pages/26/"],
      confirmedAt: CONFIRMED,
    },
    description: "鳥取港の外側にある防波堤です。鳥取県の資料では、県内のすべての防波堤が管理者により立入禁止とされています。高波や転落の危険があり、釣りはできません。鳥取市で釣りをするときは、砂浜や岩場など、立入が認められている場所を選んでください。",
  },
  // 境港公共マリーナ
  "sakaiminato-marina-c8": {
    fishingBan: {
      scope: "full",
      reason: "境港公共マリーナの利用ルールは、「マリーナ内における花火・釣り及び遊泳、飲酒は禁止します」と定めています。マリーナの岸壁や桟橋での釣りはできません。",
      sourceUrls: ["https://sakai-m.com/wp-content/uploads/2025/07/marinarule.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "境港市にある、美保湾に面した公共マリーナです。指定管理者の利用ルールで、マリーナ内での釣りは禁止されています。岸壁や桟橋からの釣りはできません。境港で釣りをするときは、立入禁止の表示や柵がない場所を選んでください。",
  },
  // 鳥取港西防波堤
  "tottori-kou-nishi-bouhatei-w7": {
    fishingBan: {
      scope: "full",
      reason: "鳥取県の資料は、高波や転落の危険があるため、県内のすべての防波堤が管理者により立入禁止とされていると説明しています。鳥取港の西防波堤もこれに当たり、釣りはできません。境港管理組合も、立入禁止の防波堤に入らないよう呼びかけています。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf", "https://sakai-port.com/pages/26/"],
      confirmedAt: CONFIRMED,
    },
    description: "鳥取港の西側に延びる長い防波堤です。鳥取県の資料では、県内のすべての防波堤が管理者により立入禁止とされています。高波や転落の危険があり、釣りはできません。鳥取市で釣りをするときは、砂浜や岩場など、立入が認められている場所を選んでください。",
  },
  // 鳥取港東防波堤
  "tottori-kou-higashi-w6": {
    fishingBan: {
      scope: "full",
      reason: "鳥取県の資料は、高波や転落の危険があるため、県内のすべての防波堤が管理者により立入禁止とされていると説明しています。鳥取港の東防波堤もこれに当たり、釣りはできません。境港管理組合も、立入禁止の防波堤に入らないよう呼びかけています。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf", "https://sakai-port.com/pages/26/"],
      confirmedAt: CONFIRMED,
    },
    description: "鳥取港の東側にある、テトラの入った防波堤です。鳥取県の資料では、県内のすべての防波堤が管理者により立入禁止とされています。高波や転落の危険があり、釣りはできません。鳥取市で釣りをするときは、砂浜や岩場など、立入が認められている場所を選んでください。",
  },
  // 泊港
  "tomari-kou-tottori-w6": {
    fishingBan: {
      scope: "partial",
      reason: "鳥取県は、県内の漁港は原則として関係者以外立入禁止としています。県内のすべての防波堤も、管理者により立入禁止とされています。釣りは、岩場や砂浜など、認められた場所で行うよう求めています。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/299045.htm", "https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※鳥取県は、県内の漁港を原則関係者以外立入禁止とし、防波堤もすべて立入禁止としています。防波堤には入らず、漁港の岸壁で釣る前に、釣りが認められているか現地の掲示で必ず確かめてください。鳥取県東部の小さな漁港で、湯梨浜町に位置する。夏のアジ・イワシのサビキ釣りが特に好調。",
    limitedAccess: true,
  },
  // 泊漁港
  "tomari-port-tottori": {
    fishingBan: {
      scope: "partial",
      reason: "鳥取県は、県内の漁港は原則として関係者以外立入禁止としています。県内のすべての防波堤も、管理者により立入禁止とされています。釣りは、岩場や砂浜など、認められた場所で行うよう求めています。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/299045.htm", "https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※鳥取県は、県内の漁港を原則関係者以外立入禁止とし、防波堤もすべて立入禁止としています。防波堤には入らず、漁港の岸壁で釣る前に、釣りが認められているか現地の掲示で必ず確かめてください。鳥取県東部の泊漁港。日本海に面した小さな漁港だが、潮通しが良くアジやサバの回遊が活発。",
    limitedAccess: true,
  },
  // 賀露みなと海鮮市場裏護岸
  "karo-ichiba-ura-gokan": {
    fishingBan: {
      scope: "partial",
      reason: "鳥取県の資料は、県内のすべての防波堤が管理者により立入禁止とされていると説明しています。鳥取港の防波堤も対象です。市場の裏の護岸そのものを禁止する案内は見つかっていません。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf", "https://sakai-port.com/pages/26/"],
      confirmedAt: CONFIRMED,
    },
    description: "※鳥取港を含め、県内の防波堤はすべて立入禁止です（鳥取県）。市場裏の護岸から先の防波堤には入らないでください。護岸で釣る前にも、立入禁止の表示がないか現地で確かめてください。鳥取港に隣接する賀露みなと海鮮市場の裏手にある護岸。市場で新鮮な海産物も楽しめる観光と釣りの両立スポット。",
    limitedAccess: true,
  },
  // 境水道護岸
  "sakaisuido-gokan": {
    fishingBan: {
      scope: "partial",
      reason: "鳥取県は、県内の漁港は原則として関係者以外立入禁止としています。境水道沿いには境漁港があり、岸壁や市場のまわりが対象です。県内のすべての防波堤も、管理者により立入禁止とされています。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/299045.htm", "https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf", "https://y-nax.com/keep-out-area2/"],
      confirmedAt: CONFIRMED,
    },
    description: "※境水道沿いの境漁港は、原則として関係者以外立入禁止です（鳥取県）。市場や係留中の漁船のまわりでは釣らないでください。漁港の外の護岸で釣るときも、現地の表示を確かめてください。境港と松江市美保関の間の境水道沿いの護岸。潮流が速く魚影が濃い。",
  },
  // 美保湾岸壁
  "miho-bay-ganpeki": {
    fishingBan: {
      scope: "partial",
      reason: "境港では、美保湾側の昭和南1〜4号、中野1号、外港1・2号、竹内南1号の各岸壁が国際埠頭施設です。こうした施設にはフェンスなどで立入を制限する区域が設けられます。また鳥取県の資料は、県内のすべての防波堤が立入禁止とされていると説明しています。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404146.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※美保湾側の昭和南、中野1号、外港1・2号、竹内南1号の各岸壁は、立入が制限される国際埠頭施設です（国土交通省）。フェンスの中は立入禁止です。どの岸壁なら入れるか、現地の表示で確かめてください。境港市の美保湾に面した岸壁。岸壁横に無料駐車スペース（約20台）があり、JR境港駅から車で約10分・米子自動車道米子ICから約30分。トイレはないため事前に済ませておきたい。",
  },
  // 由良漁港
  "yura-gyokou-hokuei-a11": {
    fishingBan: {
      scope: "partial",
      reason: "鳥取県は、県内の漁港は原則として関係者以外立入禁止としています。県内のすべての防波堤も、管理者により立入禁止とされています。釣りは、岩場や砂浜など、認められた場所で行うよう求めています。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/299045.htm", "https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※鳥取県は、県内の漁港を原則関係者以外立入禁止とし、防波堤もすべて立入禁止としています。防波堤には入らず、漁港の岸壁で釣る前に、釣りが認められているか現地の掲示で必ず確かめてください。北栄町の日本海に面した漁港。",
    limitedAccess: true,
  },
  // 境港市・中野港堤防
  "sakaiminato-nakano-kou": {
    fishingBan: {
      scope: "partial",
      reason: "境港では、中野1号岸壁と昭和南1〜4号岸壁などが国際埠頭施設です。こうした施設にはフェンスなどで立入を制限する区域が設けられます。また鳥取県の資料は、県内のすべての防波堤が立入禁止とされていると説明しています。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404146.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※中野1号岸壁は立入が制限される国際埠頭施設で、県内の防波堤もすべて立入禁止です（国土交通省・鳥取県）。赤灯の波止など、釣り場として紹介される防波堤にも入らないでください。境港の東側に位置する中野港。",
    limitedAccess: true,
  },
  // 鳥取市・賀露みなと海鮮市場裏
  "tottori-karo-minato-ura": {
    fishingBan: {
      scope: "partial",
      reason: "鳥取県の資料は、県内のすべての防波堤が管理者により立入禁止とされていると説明しています。鳥取港の防波堤も対象です。市場の裏の護岸そのものを禁止する案内は見つかっていません。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf", "https://sakai-port.com/pages/26/"],
      confirmedAt: CONFIRMED,
    },
    description: "※鳥取港を含め、県内の防波堤はすべて立入禁止です（鳥取県）。市場裏の護岸から先の防波堤には入らないでください。護岸で釣る前にも、立入禁止の表示がないか現地で確かめてください。賀露港の海鮮市場裏手の護岸。アジやサバのサビキ釣りが安定して好調。",
    limitedAccess: true,
  },
  // 境港市・夢みなと公園護岸
  "sakaiminato-yumeminato-gogan": {
    fishingBan: {
      scope: "partial",
      reason: "鳥取県の資料は、県内のすべての防波堤が管理者により立入禁止とされていると説明しています。夢みなと公園の先端の防波堤も、フェンスがあり立入禁止だと釣り場サイトが伝えています。公園の護岸は、禁止の案内が見つかっていません。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf", "https://www.mlit.go.jp/common/001404146.pdf", "https://c.turihiroba.com/turiba1/toltutoriyumeminatokouenn.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※公園の先端の防波堤は立入禁止です。鳥取県は、県内の防波堤をすべて立入禁止としています。となりの竹内南岸壁にも制限区域があるため、柵の先には入らず、公園の護岸で釣ってください。夢みなと公園護岸はサビキのアジ、ちょい投げのキス・ハゼが狙える。",
    limitedAccess: true,
  },
  // 境港・昭和南公共岸壁
  "sakaiminato-showa-w6": {
    fishingBan: {
      scope: "partial",
      reason: "境港では、昭和南1〜4号岸壁などが国際埠頭施設です。こうした施設にはフェンスなどで立入を制限する区域が設けられます。また鳥取県の資料は、県内のすべての防波堤が立入禁止とされていると説明しています。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404146.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※昭和南1〜4号岸壁は、立入が制限される国際埠頭施設です（国土交通省）。フェンスやゲートの中は立入禁止で、釣りはできません。入れる場所があるか、現地の表示で確かめてください。境港の主要な釣り場の一つ。サビキ釣りやちょい投げで多彩な魚種が楽しめる。",
  },
  // 竹内工業団地護岸
  "takeuchi-kougyou-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "境港では、竹内南1号岸壁などが国際埠頭施設です。こうした施設にはフェンスなどで立入を制限する区域が設けられます。また鳥取県の資料は、県内のすべての防波堤が立入禁止とされていると説明しています。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404146.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://www.pref.tottori.lg.jp/secure/125627/R801_yugyosen_tourokuuketa_minasamahe.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※竹内団地の竹内南1号岸壁は、立入が制限される国際埠頭施設です（国土交通省）。フェンスの中と防波堤は立入禁止です。工業団地の護岸で釣るときも、現地の表示を確かめてください。境港市の工業団地沿い護岸。美保湾に面し、秋のサゴシやハマチの回遊が楽しめるショアジギングの好場。",
    limitedAccess: true,
  },
};
