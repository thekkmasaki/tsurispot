import type { PrefBanEntry } from "./types";

/** 岡山県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/okayama.md */
const CONFIRMED = "2026-12-31";

export const OKAYAMA_ENTRIES: Record<string, PrefBanEntry> = {
  // 田井漁港
  "tai-gyokou-tamano-a13": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、同じ田井地区にある田井新港のAドルフィンとB・C・D岸壁への立入を制限しています。釣りを目的とした立入はできません。漁港の中を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※となりの田井新港では、AドルフィンとB・C・D岸壁が釣りのための立入禁止です（岡山県）。車を寄せられる広い岸壁は対象のことがあるので、柵や看板を確かめ、入れない所では釣らないでください。玉野市の穏やかな瀬戸内に面した漁港。",
    limitedAccess: true,
  },
  // 玉島港・E地区
  "tamashima-e-chiku": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、倉敷市玉島乙島にある玉島3号埠頭岸壁、4号埠頭岸壁、玉島ハーバーアイランドの外貿1号・6号・4号（一部）の埠頭岸壁への立入を制限しています。釣りを目的とした立入はできません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf", "https://hopeless-fishing.com/tamashima-echiku-point-map/"],
      confirmedAt: CONFIRMED,
    },
    description: "※玉島3号・4号埠頭とハーバーアイランドの埠頭岸壁は、釣りのための立入が禁止です（岡山県）。砂山なども立入禁止との情報があります。柵や看板のある所には入らないでください。朝マヅメはヒラメの実績もある。工事や行事で入れる範囲が変わることもあります。",
  },
  // 岡山市岡山港（新岡山港）
  "okayama-shinko": {
    fishingBan: {
      scope: "partial",
      reason: "複数の釣りサイトによると、新岡山港ではフェリー乗り場の周辺や一部の岸壁・護岸が立入禁止・釣り禁止になっています。岡山県の公表は確認できていません。ほかの護岸は釣り場として紹介されています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/okayama-teibou/", "https://uosoku.com/home/cyuu/okayama/shinoka/", "https://ameblo.jp/salt-angler1990/entry-12643544615.html", "https://hopeless-fishing.com/shinokayamako/"],
      sourceNote: "釣りサイト3つの記述（uosokuは2026年10月更新、hopeless-fishingは2022年1月更新、ブログは日付なし）。岡山県の公式な案内では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※新岡山港では、フェリー乗り場の周辺と一部の岸壁・護岸が立入禁止・釣り禁止との情報があります。範囲ははっきりしないので、現地の看板や柵で確かめてください。小豆島行きフェリーが発着する護岸で、ターミナルの駐車場とトイレ、コンビニが近く無料。",
    limitedAccess: true,
  },
  // 岡山市新岡山港東護岸
  "okayama-shinko-higashi": {
    fishingBan: {
      scope: "partial",
      reason: "複数の釣りサイトによると、新岡山港ではフェリー乗り場の周辺や一部の岸壁・護岸が立入禁止・釣り禁止になっています。岡山県の公表は確認できていません。ほかの護岸は釣り場として紹介されています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/okayama-teibou/", "https://uosoku.com/home/cyuu/okayama/shinoka/", "https://ameblo.jp/salt-angler1990/entry-12643544615.html", "https://hopeless-fishing.com/shinokayamako/"],
      sourceNote: "釣りサイト3つの記述（uosokuは2026年10月更新、hopeless-fishingは2022年1月更新、ブログは日付なし）。岡山県の公式な案内では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※新岡山港では、フェリー乗り場の周辺と一部の岸壁・護岸が立入禁止・釣り禁止との情報があります。範囲ははっきりしないので、現地の看板や柵で確かめてください。新岡山港の東側護岸。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 備前市鹿久居島
  "bizen-kakuijima": {
    fishingBan: {
      scope: "partial",
      reason: "岡山海区漁業調整委員会の指示で、鹿久居島の堤の東端の標識と、だん亀の南西端を結んだ線の内側は保護区域とされ、釣りを含む魚などの採捕が2028年12月31日まで禁止されています。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408724_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※鹿久居島には、釣りを含む魚などの採捕が禁止された保護区域（堤の東端とだん亀の南西端を結ぶ線の内側）があります。磯に入る前に、岡山県の図で範囲を確かめてください。日生諸島の鹿久居島。備前♡日生大橋で本土と繋がりアクセスが改善。メバルやチヌの他、マダイの実績も高い離島ならではの好漁場。",
  },
  // 笠岡諸島・北木島
  "kasaoka-kitagi-island": {
    fishingBan: {
      scope: "partial",
      reason: "岡山海区漁業調整委員会の指示で、北木島の矢櫃の地先にある幅100m、長さ300mの区域では、釣りを含むすべての方法で魚などをとることが2031年12月31日まで禁止されています。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408733_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※北木島の矢櫃（やびつ）の地先には、釣りを含む採捕がすべて禁止された区域があります。島のほかの場所は対象ではありません。範囲は岡山県の図で確かめてください。岡山県笠岡市北木島町にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
  },
  // 片上湾
  "katakami-bay": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、東備港片上地区（片上港）の水深4.5mと5.5mの岸壁（備前市穂浪）への立入を制限しています。釣りを目的とした立入はできません。湾の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※片上港の水深4.5mと5.5mの岸壁（備前市穂浪）は、釣りのための立入が禁止です（岡山県）。柵や看板のある岸壁には入らず、入れる場所を現地で確かめてください。チヌやメバルも狙え、年間を通じて多彩な釣りが可能。",
  },
  // 寄島・三ツ山港
  "yorishima-mitsuyama-kou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイト（2026年4月更新）によると、寄島漁港は東側が立入禁止になり、釣りができなくなっています。西側も立入禁止と書いた箇所があります。漁港を管理する岡山県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://hopeless-fishing.com/yorishimagyoko/", "https://hopeless-fishing.com/yorishima-tsuriba/"],
      sourceNote: "釣りサイト1つの2ページ（2026年4月16日・17日更新）の記述。岡山県や浅口市の公式な案内では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※寄島漁港は東側が立入禁止で、西側にも立入禁止の場所があるとの情報があります。範囲は現地の看板や柵で確かめ、入れない場所では釣らないでください。浅口市寄島町にある地元密着型の小さな漁港。トイレや売店はないため準備は事前に。JR鴨方駅・山陽自動車道鴨方ICからいずれも約15分とアクセスも良好。",
  },
  // 備前・片上港
  "bizen-katakami-kou": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、東備港片上地区（片上港）の水深4.5mと5.5mの岸壁（備前市穂浪）への立入を制限しています。釣りを目的とした立入はできません。湾の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※片上港の水深4.5mと5.5mの岸壁（備前市穂浪）は、釣りのための立入が禁止です（岡山県）。柵や看板のある岸壁には入らず、入れる場所を現地で確かめてください。備前焼の里・備前市の片上港。備前焼の窯元が点在する歴史あるエリアの港で、サビキ釣りでアジ、投げ釣りでカレイやキスが楽しめる。",
  },
  // 玉島港・乙島
  "tamashima-kou-otoshima": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、玉島港のうち乙島の3号・4号埠頭岸壁と、玉島ハーバーアイランドの埠頭岸壁の一部への立入を制限しています。釣りを目的とした立入はできません。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf", "https://hopeless-fishing.com/tamashima-echiku-point-map/"],
      confirmedAt: CONFIRMED,
    },
    description: "※玉島港では、乙島の3号・4号埠頭とハーバーアイランドの埠頭岸壁が、釣りのための立入禁止です（岡山県）。ほかの護岸でも、柵や看板のある所には入らないでください。倉敷市玉島にある歴史ある港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 倉敷市・玉島港E岸壁
  "kurashiki-tamashima-e-ganpeki": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、倉敷市玉島乙島にある玉島3号埠頭岸壁、4号埠頭岸壁、玉島ハーバーアイランドの外貿1号・6号・4号（一部）の埠頭岸壁への立入を制限しています。釣りを目的とした立入はできません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf", "https://hopeless-fishing.com/tamashima-echiku-point-map/"],
      confirmedAt: CONFIRMED,
    },
    description: "※玉島3号・4号埠頭とハーバーアイランドの埠頭岸壁は、釣りのための立入が禁止です（岡山県）。砂山なども立入禁止との情報があります。柵や看板のある所には入らないでください。玉島港東側の広い岸壁。出かける前に、管理者の最新の案内も確かめておくと安心です。",
  },
  // 倉敷市・水島港西公共埠頭
  "kurashiki-mizushima-nishi-futou": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、水島港の西埠頭1号・2号岸壁への立入を制限しており、釣りを目的とした立入はできないと案内しています。県の公共埠頭の一覧で、西埠頭の岸壁はこの2つだけです。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/page/detail-42612.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※水島港の西埠頭1号・2号岸壁は、釣りを目的とした立入が禁止です（岡山県）。このページの場所が西埠頭のどこを指すかは確かめられていないので、柵や看板のある所には入らないでください。倉敷市の水島港にある公共埠頭です。",
    limitedAccess: true,
  },
  // 玉野市・宇野港フェリー乗り場横
  "tamano-uno-kou-ferry": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、宇野港の宇野地区では第3突堤の水深10m岸壁への立入を制限しています。釣りを目的とした立入はできません。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://uosoku.com/home/cyuu/okayama/uno/", "https://hopeless-fishing.com/unoko/"],
      confirmedAt: CONFIRMED,
    },
    description: "※宇野港の第3突堤の水深10m岸壁は、釣りのための立入が禁止です（岡山県）。西側の埠頭や奥の桟橋も立入禁止・釣り禁止との情報があります。柵や看板のある所には入らないでください。直島行きフェリーが発着する宇野港のすぐ横。",
    limitedAccess: true,
  },
  // 岡山市・新岡山港南堤防
  "okayama-shin-okayama-kou-minami": {
    fishingBan: {
      scope: "partial",
      reason: "複数の釣りサイトによると、新岡山港ではフェリー乗り場の周辺や一部の岸壁・護岸が立入禁止・釣り禁止になっています。岡山県の公表は確認できていません。ほかの護岸は釣り場として紹介されています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/okayama-teibou/", "https://uosoku.com/home/cyuu/okayama/shinoka/", "https://ameblo.jp/salt-angler1990/entry-12643544615.html", "https://hopeless-fishing.com/shinokayamako/"],
      sourceNote: "釣りサイト3つの記述（uosokuは2026年10月更新、hopeless-fishingは2022年1月更新、ブログは日付なし）。岡山県の公式な案内では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※新岡山港では、フェリー乗り場の周辺と一部の岸壁・護岸が立入禁止・釣り禁止との情報があります。範囲ははっきりしないので、現地の看板や柵で確かめてください。小豆島行きフェリーが発着する新岡山港の南側堤防。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 玉野市・日比港堤防
  "tamano-hibi-kou-teihou": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、宇野港日比地区（日比港）の水深10m岸壁への立入を制限しています。釣りを目的とした立入はできません。堤防を名指しした禁止は、県の案内では確認できていません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf", "https://uosoku.com/home/cyuu/okayama/hibi/"],
      confirmedAt: CONFIRMED,
    },
    description: "※日比港の水深10m岸壁は、釣りのための立入が禁止です（岡山県）。西側の防波堤と岸壁も立入禁止との情報があります。入れる範囲は現地の柵や看板で確かめてください。玉野市日比地区の漁港堤防。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 玉島港
  "tamashima-kou-okayama-w6": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、玉島港のうち乙島の3号・4号埠頭岸壁と、玉島ハーバーアイランドの埠頭岸壁の一部への立入を制限しています。釣りを目的とした立入はできません。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf", "https://hopeless-fishing.com/tamashima-echiku-point-map/"],
      confirmedAt: CONFIRMED,
    },
    description: "※玉島港では、乙島の3号・4号埠頭とハーバーアイランドの埠頭岸壁が、釣りのための立入禁止です（岡山県）。ほかの護岸でも、柵や看板のある所には入らないでください。倉敷市玉島の歴史ある港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 寄島漁港
  "yorishima-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイト（2026年4月更新）によると、寄島漁港は東側が立入禁止になり、釣りができなくなっています。西側も立入禁止と書いた箇所があります。漁港を管理する岡山県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://hopeless-fishing.com/yorishimagyoko/", "https://hopeless-fishing.com/yorishima-tsuriba/"],
      sourceNote: "釣りサイト1つの2ページ（2026年4月16日・17日更新）の記述。岡山県や浅口市の公式な案内では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※寄島漁港は東側が立入禁止で、西側にも立入禁止の場所があるとの情報があります。範囲は現地の看板や柵で確かめ、入れない場所では釣らないでください。浅口市にある漁港。干拓地に面した独特の地形で、チヌやハゼの釣りが盛ん。牡蠣の養殖も行われており、冬場は特に魚影が濃い。",
  },
  // 水島港
  "mizushima-kou-c8": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、倉敷市水島海岸通にある水島港の西埠頭1号・2号岸壁への立入を制限しています。釣りを目的とした立入はできません。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※水島港の西埠頭1号・2号岸壁は、釣りのための立入が禁止です（岡山県）。工場の専用岸壁にも入れません。柵や看板のある所には入らず、入れる場所か現地で確かめてください。倉敷市水島のコンビナート地帯にある港。工業港だが釣り場は意外と豊かで、チヌやシーバスの魚影が濃い。夜釣りでのタチウオも実績があり、工場夜景と共に楽しめる。",
  },
  // 児島港
  "kojima-kou-okayama-w6": {
    fishingBan: {
      scope: "partial",
      reason: "岡山海区漁業調整委員会の指示で、児島味野の沖の竪場島のまわりにある4つの区域では、釣りを含むすべての方法で魚などをとることが2031年12月31日まで禁止されています。9月はマダコの採捕も禁止です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408735_misc.pdf", "https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※児島の沖の竪場島のまわりには、釣りを含む採捕がすべて禁止された区域が4つあり、橙色の標識灯が目印です。沖へ投げるときは範囲を確かめてください。港の釣りを禁止するものではありません。岡山県倉敷市児島、ジーンズの街として知られる港町の港。トイレやコンビニが近く駐車スペースもあり、無料で楽しめるのも嬉しい。JR児島駅から車で約5分。潮の速い場所もあり中級者向けの港。",
  },
  // 田井港
  "tai-kou-tamano-w6": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、宇野港田井地区（田井新港）の田井AドルフィンとB・C・D岸壁への立入を制限しています。釣りを目的とした立入はできません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf", "https://hopeless-fishing.com/taishinko/", "https://uosoku.com/okayama-teibou/"],
      confirmedAt: CONFIRMED,
    },
    description: "※田井新港のAドルフィンとB・C・D岸壁は、釣りのための立入が禁止です（岡山県）。端の波止も柵があって入れないとの情報があります。柵や看板のある所には入らないでください。玉野市の小さな港。周辺は養殖筏が多く魚影が濃い。",
  },
  // 犬島
  "inujima-okayama-w6": {
    fishingBan: {
      scope: "partial",
      reason: "岡山海区漁業調整委員会の指示で、犬島海水浴場の西防波堤の先端から西へ約300m、沖へ約40〜100mの区域では、釣りを含むすべての方法で魚などをとることが2031年12月31日まで禁止されています。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408734_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※犬島海水浴場の西防波堤から西側の海には、釣りを含む採捕がすべて禁止された区域があります。島のほかの場所は対象ではありません。範囲は岡山県の図で確かめてください。岡山市東区に属する瀬戸内海の小島。出かける前に、管理者の最新の案内も確かめておくと安心です。",
  },
  // 寄島港
  "yorishima-kou-c8": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイト（2026年4月更新）によると、寄島漁港は東側が立入禁止になり、釣りができなくなっています。西側も立入禁止と書いた箇所があります。漁港を管理する岡山県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://hopeless-fishing.com/yorishimagyoko/", "https://hopeless-fishing.com/yorishima-tsuriba/"],
      sourceNote: "釣りサイト1つの2ページ（2026年4月16日・17日更新）の記述。岡山県や浅口市の公式な案内では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※寄島漁港は東側が立入禁止で、西側にも立入禁止の場所があるとの情報があります。範囲は現地の看板や柵で確かめ、入れない場所では釣らないでください。浅口市寄島町の漁港。三ツ山をバックにした風光明媚な港で、カキの養殖が盛ん。港内のサビキ釣りでイワシやアジ、外波止からは投げ釣りでカレイが狙える。",
  },
  // 宇野港護岸
  "uno-kou-gogan-a10": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、宇野港の宇野地区では第3突堤の水深10m岸壁への立入を制限しています。釣りを目的とした立入はできません。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://uosoku.com/home/cyuu/okayama/uno/", "https://hopeless-fishing.com/unoko/"],
      confirmedAt: CONFIRMED,
    },
    description: "※宇野港の第3突堤の水深10m岸壁は、釣りのための立入が禁止です（岡山県）。西側の埠頭や奥の桟橋も立入禁止・釣り禁止との情報があります。柵や看板のある所には入らないでください。玉野市のフェリーターミナルがある港。",
    limitedAccess: true,
  },
  // 水島港護岸
  "mizushima-kou-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、倉敷市水島海岸通にある水島港の西埠頭1号・2号岸壁への立入を制限しています。釣りを目的とした立入はできません。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※水島港の西埠頭1号・2号岸壁は、釣りのための立入が禁止です（岡山県）。工場の専用岸壁にも入れません。柵や看板のある所には入らず、入れる場所か現地で確かめてください。倉敷市水島の工業地帯にある護岸。入れる場所でも、作業中の人や船を優先してください。",
  },
  // 玉島港護岸
  "tamashima-kou-gogan-a13": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は保安対策のため、玉島港のうち乙島の3号・4号埠頭岸壁と、玉島ハーバーアイランドの埠頭岸壁の一部への立入を制限しています。釣りを目的とした立入はできません。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html", "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815378_misc.pdf", "https://hopeless-fishing.com/tamashima-echiku-point-map/"],
      confirmedAt: CONFIRMED,
    },
    description: "※玉島港では、乙島の3号・4号埠頭とハーバーアイランドの埠頭岸壁が、釣りのための立入禁止です（岡山県）。ほかの護岸でも、柵や看板のある所には入らないでください。倉敷市玉島の瀬戸内海に面した護岸。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 下津井港
  "shimotsui-kou-w6": {
    fishingLimit: {
      label: "9月はマダコの採捕が禁止",
      reason: "岡山海区漁業調整委員会の指示で、倉敷市と玉野市の境から西の児島・下津井の沖では、毎年9月1日から30日まで、マダコをとることがすべての漁法で禁止されています。期間は2028年12月31日までで、ほかの魚の釣りは対象外です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 児島・田の口港
  "kojima-tanokuchi": {
    fishingLimit: {
      label: "9月はマダコの採捕が禁止",
      reason: "岡山海区漁業調整委員会の指示で、倉敷市と玉野市の境から西の児島・下津井の沖では、毎年9月1日から30日まで、マダコをとることがすべての漁法で禁止されています。期間は2028年12月31日までで、ほかの魚の釣りは対象外です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 倉敷市児島琴浦港
  "kojima-kotoura-port": {
    fishingLimit: {
      label: "9月はマダコの採捕が禁止",
      reason: "岡山海区漁業調整委員会の指示で、倉敷市と玉野市の境から西の児島・下津井の沖では、毎年9月1日から30日まで、マダコをとることがすべての漁法で禁止されています。期間は2028年12月31日までで、ほかの魚の釣りは対象外です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 倉敷市下津井田之浦漁港
  "shimotsui-tanoura-port": {
    fishingLimit: {
      label: "9月はマダコの採捕が禁止",
      reason: "岡山海区漁業調整委員会の指示で、倉敷市と玉野市の境から西の児島・下津井の沖では、毎年9月1日から30日まで、マダコをとることがすべての漁法で禁止されています。期間は2028年12月31日までで、ほかの魚の釣りは対象外です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 倉敷市六口島漁港
  "kurashiki-muguchijima-port": {
    fishingLimit: {
      label: "9月はマダコの採捕が禁止",
      reason: "岡山海区漁業調整委員会の指示で、倉敷市と玉野市の境から西の児島・下津井の沖では、毎年9月1日から30日まで、マダコをとることがすべての漁法で禁止されています。期間は2028年12月31日までで、ほかの魚の釣りは対象外です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 渋川海岸
  "shibukawa-kaigan-okayama-w6": {
    fishingLimit: {
      label: "海開き期間中は遊泳場内の釣り禁止",
      reason: "渋川海水浴場の海開き期間中のローカルルール（令和8年度版）で、海水浴場のエリア内での釣りが禁止されています。ほかの利用者のけがを防ぐためです。海開きの期間以外の釣りを禁止するものではありません。",
      sourceUrls: ["https://shibukawa-water-park.com/pages/%E6%B8%8B%E5%B7%9D%E6%B5%B7%E6%B0%B4%E6%B5%B4%E5%A0%B4%E6%B5%B7%E9%96%8B%E3%81%8D%E6%9C%9F%E9%96%93%E4%B8%AD%E3%81%AE%E3%83%AD%E3%83%BC%E3%82%AB%E3%83%AB%E3%83%AB%E3%83%BC%E3%83%AB"],
      confirmedAt: CONFIRMED,
    },
  },
  // 玉野市・渋川海岸東護岸
  "tamano-shibukawa-higashi-gogan": {
    fishingLimit: {
      label: "海開き期間中は遊泳場内の釣り禁止",
      reason: "渋川海水浴場の海開き期間中のローカルルール（令和8年度版）で、海水浴場のエリア内での釣りが禁止されています。ほかの利用者のけがを防ぐためです。海開きの期間以外の釣りを禁止するものではありません。",
      sourceUrls: ["https://shibukawa-water-park.com/pages/%E6%B8%8B%E5%B7%9D%E6%B5%B7%E6%B0%B4%E6%B5%B4%E5%A0%B4%E6%B5%B7%E9%96%8B%E3%81%8D%E6%9C%9F%E9%96%93%E4%B8%AD%E3%81%AE%E3%83%AD%E3%83%BC%E3%82%AB%E3%83%AB%E3%83%AB%E3%83%BC%E3%83%AB"],
      confirmedAt: CONFIRMED,
    },
  },
  // 大畠漁港
  "obatake-gyokou-okayama-w6": {
    fishingLimit: {
      label: "9月はマダコの採捕が禁止",
      reason: "岡山海区漁業調整委員会の指示で、倉敷市と玉野市の境から西の児島・下津井の沖では、毎年9月1日から30日まで、マダコをとることがすべての漁法で禁止されています。期間は2028年12月31日までで、ほかの魚の釣りは対象外です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 六口島
  "muguchijima-okayama-w6": {
    fishingLimit: {
      label: "9月はマダコの採捕が禁止",
      reason: "岡山海区漁業調整委員会の指示で、倉敷市と玉野市の境から西の児島・下津井の沖では、毎年9月1日から30日まで、マダコをとることがすべての漁法で禁止されています。期間は2028年12月31日までで、ほかの魚の釣りは対象外です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 倉敷市・唐琴港
  "okayama-kurashiki-karakoto-bulk": {
    fishingLimit: {
      label: "9月はマダコの採捕が禁止",
      reason: "岡山海区漁業調整委員会の指示で、倉敷市と玉野市の境から西の児島・下津井の沖では、毎年9月1日から30日まで、マダコをとることがすべての漁法で禁止されています。期間は2028年12月31日までで、ほかの魚の釣りは対象外です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", "https://www.pref.okayama.lg.jp/page/803754.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
