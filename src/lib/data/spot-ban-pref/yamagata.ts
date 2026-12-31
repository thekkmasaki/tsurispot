import type { PrefBanEntry } from "./types";

/** 山形県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/yamagata.md */
const CONFIRMED = "2026-12-31";

export const YAMAGATA_ENTRIES: Record<string, PrefBanEntry> = {
  // 酒田北港
  "sakata-kitakou": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、酒田港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。防波堤やふ頭の岸壁にも柵や看板があり、関係者以外は入れません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/sisetugaiyou.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2026nen/4gatsu/0810107.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県酒田市にある酒田港の北港地区で、貨物を扱うふ頭が並ぶ港です。港湾を管理する山形県が港内での釣りを禁止しているため、岸壁でも防波堤でも釣りはできません。柵や看板のある場所へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 酒田・酒田北港
  "sakata-kitako": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、酒田港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。防波堤やふ頭の岸壁にも柵や看板があり、関係者以外は入れません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/sisetugaiyou.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2026nen/4gatsu/0810107.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県酒田市にある酒田港の北港地区で、貨物を扱うふ頭が並ぶ港です。港湾を管理する山形県が港内での釣りを禁止しているため、岸壁でも防波堤でも釣りはできません。柵や看板のある場所へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 酒田本港
  "sakata-honko": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、酒田港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。防波堤やふ頭の岸壁にも柵や看板があり、関係者以外は入れません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/sisetugaiyou.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2026nen/4gatsu/0810107.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県酒田市にある酒田港の中心の港で、最上川の河口に面しています。港湾を管理する山形県が港内での釣りを禁止しているため、岸壁でも防波堤でも釣りはできません。柵や看板のある場所へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 酒田本港防波堤
  "sakata-honkou-bouhatei-e8": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、酒田港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。防波堤やふ頭の岸壁にも柵や看板があり、関係者以外は入れません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2026nen/4gatsu/0810107.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県酒田市の酒田港から海側へ延びる防波堤です。港湾を管理する山形県が港内での釣りを禁止しており、防波堤は関係者以外入れません。ここで釣りはできません。柵や看板の先へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 酒田日和山公園下
  "sakata-hiyoriyama-e8": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、酒田港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。防波堤やふ頭の岸壁にも柵や看板があり、関係者以外は入れません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/sisetugaiyou.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2026nen/4gatsu/0810107.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県酒田市の日和山公園の下にある、酒田港本港地区の護岸です。港湾を管理する山形県が港内での釣りを禁止しているため、ここで釣りはできません。公園から港の景色を眺めるときも、柵や看板のある岸壁へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 鼠ヶ関漁港・南堤防
  "nezugaseki-minami-a9": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、鼠ヶ関港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。堤防や岸壁も港の中にあります。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/nezugaiyou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県鶴岡市の最も南にある鼠ヶ関港の堤防です。港湾を管理する山形県が港内での釣りを禁止しているため、堤防でも岸壁でも釣りはできません。漁船やプレジャーボートが出入りする港です。柵や看板の先へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 加茂漁港（山形）
  "kamo-yamagata-port-a10": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、加茂港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。防波堤や岸壁も港の中にあります。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/kamogaiyou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県鶴岡市の、加茂水族館の近くにある港です。港湾を管理する山形県が港内での釣りを禁止しているため、防波堤でも岸壁でも釣りはできません。水族館や海辺を訪れるときも、港では竿を出さないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 酒田本港埠頭
  "sakata-honko-wharf-a10": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、酒田港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。防波堤やふ頭の岸壁にも柵や看板があり、関係者以外は入れません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/sisetugaiyou.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2026nen/4gatsu/0810107.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県酒田市の市街地に近い、酒田港の本港地区のふ頭です。港湾を管理する山形県が港内での釣りを禁止しているため、足場のよい岸壁でも釣りはできません。船や貨物を扱う場所には近づかないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 酒田北港緑地
  "sakata-kitako-ryokuchi-a11": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、酒田港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。北港緑地は、県が酒田港の施設として紹介している緑地です。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/sisetugaiyou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県酒田市の酒田港国際ターミナルの南側にある緑地で、展望台や芝生広場、園路があります。酒田港の港内での釣りは、港湾を管理する山形県が禁止しているため、ここで釣りはできません。散策や展望台の見学で訪れるときも、竿は出さないでください。",
  },
  // 鶴岡市小波渡漁港堤防
  "tsuruoka-kobato-breakwater-a12": {
    fishingBan: {
      scope: "full",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。小波渡漁港も県が管理する漁港です。柵や看板を置き、巡視員が見回って注意を呼びかけています。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県鶴岡市の小波渡漁港にある堤防です。漁港を管理する山形県が、県管理のすべての漁港の防波堤を関係者以外立入禁止にしているため、ここで釣りはできません。柵や看板の先へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 鶴岡市由良漁港北堤防
  "tsuruoka-yura-north-breakwater-a13": {
    fishingBan: {
      scope: "full",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。由良漁港も県が管理する漁港です。柵や看板を置き、巡視員が見回って注意を呼びかけています。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県鶴岡市の由良漁港にある堤防で、近くに景勝地の白山島があります。漁港を管理する山形県が、防波堤を関係者以外立入禁止にしているため、ここで釣りはできません。柵や看板の先へは入らないでください。由良には有料の海洋釣堀があるので、釣りをするときは営業日を確かめて利用してください。",
  },
  // 酒田市日和山公園下海岸
  "sakata-hiyoriyama-beach-a13": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、酒田港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。防波堤やふ頭の岸壁にも柵や看板があり、関係者以外は入れません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/sisetugaiyou.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2026nen/4gatsu/0810107.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山形県酒田市の日和山公園の下にある、酒田港本港地区の水辺です。港湾を管理する山形県が港内での釣りを禁止しているため、ここで釣りはできません。柵や看板のある岸壁や防波堤へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 鶴岡市由良漁港
  "tsuruoka-yura-port": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。由良漁港も県が管理する漁港です。柵や看板を置き、巡視員が見回って注意を呼びかけています。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※由良漁港の防波堤は関係者以外立入禁止で、釣りはできません（山形県）。防波堤より内側の岸壁の扱いは公表されていないので、現地の看板を確かめ、漁の作業のじゃまにならないようにしてください。由良海岸にある漁港で、白山島が見えます。近くには有料の海の釣り堀もあります。",
    limitedAccess: true,
  },
  // 吹浦漁港
  "fukura-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。吹浦漁港も県が管理する漁港です。2023年10月と11月には防波堤から釣り人が落ちる事故があり、柵と看板を増やしています。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610099.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※吹浦漁港の防波堤は関係者以外立入禁止で、釣りはできません（山形県）。防波堤より内側の岸壁の扱いは公表されていないので、現地の看板を確かめ、漁の作業のじゃまにならないようにしてください。遊佐町にある、日本海に面した漁港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 鼠ヶ関弁天島
  "nezugaseki-bentenjima": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する山形県は、鼠ヶ関港の港内での釣りを禁止しています（2026年7月10日更新の案内）。弁天島は鼠ヶ関港の堤防や岸壁とつながっているため、島へ向かう途中の堤防を含め、港の中では釣りができません。島の磯の扱いは公表されていません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/nezugaiyou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※弁天島につながる鼠ヶ関港は、堤防や岸壁を含めて港内での釣りが禁止されています（山形県）。島の磯の扱いは公表されていません。現地の柵や看板の先へは入らず、分からないときは竿を出さないでください。鶴岡市の鼠ヶ関にある、堤防伝いに歩いて渡れる島です。磯はすべりやすく、波の高い日は近づかないでください。JR鼠ヶ関駅から徒歩約10分です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 鶴岡市立加茂水族館前堤防
  "kamo-suizokukan-teihou": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する山形県は、加茂港の港内での釣りを禁止しています（2026年7月10日更新の案内）。加茂水族館の北側の緑地や防波堤は加茂港の施設です。水族館前の堤防が港の区域に入るかどうかは、公開の資料では確かめられていません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/kamogaiyou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※水族館に隣り合う加茂港は、港内での釣りが禁止されています（山形県）。港の防波堤・岸壁・緑地では釣りをせず、水族館前の堤防も現地の看板で確かめ、分からないときは竿を出さないでください。鶴岡市の加茂水族館の前にある堤防です。水族館に来る人が多い場所です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 飛島勝浦港
  "tobishima-katsuura-kou": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。飛島漁港も県が管理する漁港です。勝浦・中村・法木の3つの港は、どれも飛島漁港の一部です。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※飛島漁港の勝浦・中村・法木の防波堤は、関係者以外立入禁止です（山形県）。防波堤より内側の岸壁の扱いは公表されていません。現地の看板に従い、分からないときは宿や酒田市の案内で確かめてください。酒田市の沖にある離島、飛島の港です。",
    limitedAccess: true,
  },
  // 堅苔沢漁港
  "katatoisawa-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。堅苔沢漁港も県が管理する漁港です。柵や看板を置き、巡視員が見回って注意を呼びかけています。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※堅苔沢漁港の防波堤は関係者以外立入禁止で、釣りはできません（山形県）。防波堤より内側の岸壁の扱いは公表されていないので、現地の看板を確かめ、漁の作業のじゃまにならないようにしてください。鶴岡市にある、日本海に面した小さな漁港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 小波渡漁港
  "kobato-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。小波渡漁港も県が管理する漁港です。柵や看板を置き、巡視員が見回って注意を呼びかけています。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※小波渡漁港の防波堤は関係者以外立入禁止で、釣りはできません（山形県）。防波堤より内側の岸壁の扱いは公表されていないので、現地の看板を確かめ、漁の作業のじゃまにならないようにしてください。鶴岡市にある、日本海に面した小さな漁港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 遊佐西浜漁港
  "yuza-nishihama-gyokou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。吹浦漁港も県が管理する漁港です。2023年10月と11月には防波堤から釣り人が落ちる事故があり、柵と看板を増やしています。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610099.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※西浜海水浴場の隣にある漁港は吹浦漁港で、その防波堤は関係者以外立入禁止です（山形県）。防波堤より内側の岸壁の扱いは公表されていないので、現地の看板を確かめてください。遊佐町の西浜海水浴場の近くです。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 飛島漁港
  "tobishima-port-a10": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。飛島漁港も県が管理する漁港です。勝浦・中村・法木の3つの港は、どれも飛島漁港の一部です。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※飛島漁港の勝浦・中村・法木の防波堤は、関係者以外立入禁止です（山形県）。防波堤より内側の岸壁の扱いは公表されていません。現地の看板に従い、分からないときは宿や酒田市の案内で確かめてください。山形県でただ一つの離島、飛島の漁港です。",
    limitedAccess: true,
  },
  // 米子漁港
  "yonago-yamagata-port-a10": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。米子漁港も県が管理する漁港です。柵や看板を置き、巡視員が見回って注意を呼びかけています。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※米子漁港の防波堤は関係者以外立入禁止で、釣りはできません（山形県）。防波堤より内側の岸壁の扱いは公表されていないので、現地の看板を確かめ、漁の作業のじゃまにならないようにしてください。県が管理する米子漁港は、鶴岡市の温海にあります。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 鶴岡市由良海岸堤防
  "tsuruoka-yura-breakwater-a12": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。由良漁港も県が管理する漁港です。柵や看板を置き、巡視員が見回って注意を呼びかけています。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※由良漁港の防波堤は関係者以外立入禁止で、釣りはできません（山形県）。由良海岸の周りでも、柵や立入禁止の看板がある堤防には入らず、扱いが分からない堤防では竿を出さないでください。鶴岡市の由良海岸にある、白山島が見える堤防です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 酒田市飛島法木港
  "sakata-tobishima-houki-port-a12": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。飛島漁港も県が管理する漁港です。勝浦・中村・法木の3つの港は、どれも飛島漁港の一部です。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※飛島漁港の勝浦・中村・法木の防波堤は、関係者以外立入禁止です（山形県）。防波堤より内側の岸壁の扱いは公表されていません。現地の看板に従い、分からないときは宿や酒田市の案内で確かめてください。酒田市の沖にある離島、飛島の港です。",
    limitedAccess: true,
  },
  // 酒田市宮海漁港
  "sakata-miyaumi-port-a13": {
    fishingBan: {
      scope: "partial",
      reason: "港湾を管理する山形県は、酒田港の港内での釣りを禁止しています（2026年7月10日更新の案内）。宮海には酒田港の北港地区のふ頭があり、岸壁や防波堤には関係者以外入れません。「宮海漁港」という名前の漁港は、県の漁港一覧には載っていません。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/sisetugaiyou.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※宮海にある港は酒田港の北港地区で、港内での釣りは禁止されています（山形県）。ふ頭の岸壁や防波堤には入らないでください。港の外の海岸でも、立入禁止の看板がないか確かめてください。酒田市の宮海にある、港の近くの海辺です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 酒田市飛島中村漁港
  "sakata-tobishima-nakamura-port-a13": {
    fishingBan: {
      scope: "partial",
      reason: "山形県は、県が管理するすべての漁港の防波堤を、安全のため関係者以外立入禁止にしています（2024年10月の回答）。飛島漁港も県が管理する漁港です。勝浦・中村・法木の3つの港は、どれも飛島漁港の一部です。",
      sourceUrls: ["https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/9gatsu/0610753.html", "https://www.pref.yamagata.jp/020026/kensei/joho/kocho/namanokoe/2024nen/4gatsu/0610126.html", "https://www.pref.yamagata.jp/documents/35612/h26-1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※飛島漁港の勝浦・中村・法木の防波堤は、関係者以外立入禁止です（山形県）。防波堤より内側の岸壁の扱いは公表されていません。現地の看板に従い、分からないときは宿や酒田市の案内で確かめてください。酒田市の沖にある離島、飛島の港です。",
    limitedAccess: true,
  },
  // 遊佐町月光川河口サーフ
  "yuza-gakkogawa-surf-a12": {
    fishingLimit: {
      label: "川側は11月〜2月15日禁漁",
      reason: "山形県の漁業調整規則で、月光川は支流を含む全区域が、毎年11月1日から翌年2月15日まで魚などをとることを禁止されています。対象は川の中で、河口の外の海の砂浜までは含まれません。河口で釣るときは、川の側へ竿を出さないでください。",
      sourceUrls: ["https://www.pref.yamagata.jp/documents/20398/r8fishingrule.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
};
