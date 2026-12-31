import type { PrefBanEntry } from "./types";

/** 東京都。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/tokyo.md */
const CONFIRMED = "2026-12-31";

export const TOKYO_ENTRIES: Record<string, PrefBanEntry> = {
  // 豊洲ぐるり公園
  "toyosu-gururi-park": {
    fishingBan: {
      scope: "partial",
      reason: "公園の管理者は、園路の幅が狭い場所を釣り禁止エリアにしています（2021年3月から）。ほかの場所でも、大きく振りかぶる投げ方は禁止で、エサは釣り針に直接つけるものに限られます。柵を乗り越えることも禁止です。",
      sourceUrls: ["https://toyosugururi.jp/tousers.html", "https://toyosugururi.jp/news/entry-293.html"],
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "振りかぶる投げ釣り・まき餌は不可",
      forbidden: ["casting", "chum"],
      reason: "公園の管理者は、大きく振りかぶる投げ方を禁止し、エサは釣り針に直接つけるものに限っています。コマセを使うサビキ釣りはできません。",
      sourceUrls: ["https://toyosugururi.jp/tousers.html", "https://toyosugururi.jp/news/entry-293.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※園路の幅が狭い場所は釣り禁止です（範囲は公園の公式ページの図で確認）。ほかの場所でも、振りかぶる投げ釣りと、まき餌を使う釣りは禁止されています。江東区の豊洲にある、海沿いをぐるりと回る公園です。釣りができる場所では、足元に仕掛けを落とす釣り方で、シーバスやクロダイ、カサゴなどが狙えます。",
    limitedAccess: true,
    methods: { haze: "ミャク釣り（足元）", karei: null },
  },
  // 東京湾大井埠頭
  "tokyo-wan-ooi6": {
    fishingBan: {
      scope: "partial",
      reason: "東京都港湾局は、大井コンテナふ頭と大井水産物ふ頭などの前の海を、国際船舶の保安のための制限区域にしています。範囲は岸壁からおおむね50〜80mです。京浜運河に面した護岸は、この区域に入っていません。",
      sourceUrls: ["https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/39228_kokusaisuiikishisetsu_seigen"],
      confirmedAt: CONFIRMED,
    },
    description: "※大井ふ頭のうち、コンテナ船などが使う岸壁とその前の海は、保安のための制限区域です（東京都）。フェンスや立入禁止の表示の先には入らず、運河側でも現地の表示を確かめてください。運河側では、大井ふ頭中央海浜公園の決まった場所で釣りができます。公園の案内で、場所と決まりを確かめてください。",
    limitedAccess: true,
  },
  // 神津島港
  "kozushima-ko6": {
    fishingBan: {
      scope: "partial",
      reason: "神津島村は、前浜港から沢尻湾にかけての区域を禁漁区とし、遊泳や釣りなどの立入りも禁止しています。違反すると罰則があると案内しています。港や海岸で、関係者以外立入禁止の表示がある場所にも入れません。",
      sourceUrls: ["https://www.vill.kouzushima.tokyo.jp/images/2024/06/20240617_r6_rule.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※前浜港から沢尻湾にかけては、禁漁区域のため釣りも立入りも禁止です（神津島村）。港でも、関係者以外立入禁止の表示がある場所には入らず、釣りができる場所を村役場か観光協会で確かめてください。伊豆諸島の神津島にある港です。",
    limitedAccess: true,
  },
  // 八丈島底土港
  "hachijojima-sokodo6": {
    fishingBan: {
      scope: "partial",
      reason: "東京都八丈支庁の港湾課は、岸壁や防波堤などの港湾施設を、関係者以外立入禁止と案内しています。船が着いているときは、ロープが切れたり車とぶつかったりする危険があるとしています。底土港も島の港のひとつです。",
      sourceUrls: ["https://www.soumu.metro.tokyo.lg.jp/09hatijou/kakuka_top/d-top/d-tatiiri"],
      confirmedAt: CONFIRMED,
    },
    description: "※岸壁や防波堤などの港湾施設は、関係者以外立入禁止です（東京都八丈支庁）。釣りをする前に、入ってよい場所を八丈支庁の港湾課か現地の看板で確かめ、船の発着中は近づかないでください。八丈島の東側にある、定期船が着く港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 品川ふ頭
  "shinagawa-futo6": {
    fishingBan: {
      scope: "partial",
      reason: "東京都港湾局は、品川ふ頭のコンテナふ頭の前の海を、国際船舶の保安のための制限区域にしています。範囲は岸壁からおおむね50〜80mです。貨物船が使う岸壁側では釣りができません。運河側の護岸の扱いは公表が見つかっていません。",
      sourceUrls: ["https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/39228_kokusaisuiikishisetsu_seigen"],
      confirmedAt: CONFIRMED,
    },
    description: "※品川ふ頭のコンテナふ頭は、岸壁の前の海まで保安のための制限区域です（東京都）。フェンスや立入禁止の表示の先には入らず、釣りをする前に現地の表示を確かめてください。港区の港南にある、貨物船が使うふ頭です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 八丈島・神湊漁港
  "hachijojima-kaminato-a9": {
    fishingBan: {
      scope: "partial",
      reason: "東京都八丈支庁の港湾課は、岸壁や防波堤などの港湾施設を、関係者以外立入禁止と案内しています。船が着いているときは、ロープが切れたり車とぶつかったりする危険があるとしています。神湊漁港も島の港のひとつです。",
      sourceUrls: ["https://www.soumu.metro.tokyo.lg.jp/09hatijou/kakuka_top/d-top/d-tatiiri"],
      confirmedAt: CONFIRMED,
    },
    description: "※岸壁や防波堤などの港湾施設は、関係者以外立入禁止です（東京都八丈支庁）。釣りをする前に、入ってよい場所を八丈支庁の港湾課か現地の看板で確かめ、船の発着中は近づかないでください。八丈島の東側にある漁港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 八丈島・神湊港
  "hachijojima-kamminato-kou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "東京都八丈支庁の港湾課は、岸壁や防波堤などの港湾施設を、関係者以外立入禁止と案内しています。船が着いているときは、ロープが切れたり車とぶつかったりする危険があるとしています。神湊漁港も島の港のひとつです。",
      sourceUrls: ["https://www.soumu.metro.tokyo.lg.jp/09hatijou/kakuka_top/d-top/d-tatiiri"],
      confirmedAt: CONFIRMED,
    },
    description: "※岸壁や防波堤などの港湾施設は、関係者以外立入禁止です（東京都八丈支庁）。釣りをする前に、入ってよい場所を八丈支庁の港湾課か現地の看板で確かめ、船の発着中は近づかないでください。八丈島の東側にある漁港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 新木場・夢の島緑道公園
  "shinkiba-yumenoshima-a13": {
    fishingBan: {
      scope: "partial",
      reason: "管理者の東京港埠頭は、夢の島緑道公園の東側の釣りエリアを工事のため閉鎖し、「当公園では現在、釣りをすることができません」と案内しています。終わる時期は未定です。新木場緑道公園については触れていません。",
      sourceUrls: ["https://www.tptc.co.jp/park/03_03/news/detail/1877", "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/guide25_01"],
      confirmedAt: CONFIRMED,
    },
    description: "※夢の島緑道公園は、護岸の工事のため、いま釣りができません（終わる時期は未定）。新木場緑道公園での釣りの扱いは公式の案内で確かめられていないので、現地の看板で確かめてください。江東区の夢の島マリーナの近くです。",
    limitedAccess: true,
  },
  // 有明西ふ頭公園
  "ariake-nishi-futo-park": {
    fishingLimit: {
      label: "投げ釣りは禁止（下手投げは可）",
      reason: "有明西ふ頭公園は釣りができる公園ですが、海上公園の管理者は、振りかぶったり横に振ったりして仕掛けを投げる投げ釣りを、すべての海上公園で禁止しています。下手で軽く投げるちょい投げは認められています。",
      sourceUrls: ["https://www.tptc.co.jp/cms/park/pages/park/03_09/camp/tsurimanners.pdf", "https://www.tptc.co.jp/park/02_05"],
      confirmedAt: CONFIRMED,
    },
    methods: { karei: "ちょい投げ（下手投げ）" },
  },
  // 新木場公園
  "shinkiba-park": {
    fishingLimit: {
      label: "投げ釣りは禁止（下手投げは可）",
      reason: "新木場公園は釣りができる公園ですが、海上公園の管理者は、振りかぶったり横に振ったりして仕掛けを投げる投げ釣りを、すべての海上公園で禁止しています。下手で軽く投げるちょい投げは認められています。",
      sourceUrls: ["https://www.tptc.co.jp/cms/park/pages/park/03_09/camp/tsurimanners.pdf", "https://www.tptc.co.jp/park/03_04"],
      confirmedAt: CONFIRMED,
    },
  },
};
