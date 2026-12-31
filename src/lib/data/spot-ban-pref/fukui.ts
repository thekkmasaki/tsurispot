import type { PrefBanEntry } from "./types";

/** 福井県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/fukui.md */
const CONFIRMED = "2026-12-31";

export const FUKUI_ENTRIES: Record<string, PrefBanEntry> = {
  // 三国港突堤
  "mikuni-tottei": {
    fishingBan: {
      scope: "full",
      reason: "福井県福井港湾事務所は「防波堤・護岸等での釣りは禁止です」と案内しています（2026年12月23日更新）。立入禁止の看板があるのに柵や壁を乗り越える人がいて、海へ落ちたり、津波のときに逃げられなかったりする危険があるとしています。例として三国防波堤の写真を載せています。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/fu-kouwan/index.html"],
      confirmedAt: CONFIRMED,
    },
    description: "九頭竜川の河口から沖へ延びる、三国港の長い突堤（三国防波堤）です。福井県は、福井港の防波堤や護岸での釣りを禁止しており、三国防波堤は写真つきで危険な場所とされています。入口の柵や壁を越えて入ってはいけません。ここで釣りはできません。釣りをするときは、立入禁止になっていない場所を選んでください。",
  },
  // 三国港
  "mikuni-kou-fukui": {
    fishingBan: {
      scope: "partial",
      reason: "福井県福井港湾事務所は「防波堤・護岸等での釣りは禁止です」と案内しています（2026年12月23日更新）。立入禁止の看板があるのに柵や壁を乗り越える人がいて、海へ落ちたり、津波のときに逃げられなかったりする危険があるとしています。三国港地区も福井港の一部です。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/fu-kouwan/index.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※三国港を含む福井港では、防波堤と護岸での釣りが禁止されています（福井県）。三国港は坂井市にある港で、越前がにの水揚げで知られています。防波堤や護岸には入らず、ほかの場所でも立入禁止の看板や、漁の作業をしている場所を避けてください。釣ってよい場所の一覧は公表されていないため、分からないときは福井港湾事務所の案内を確かめてください。",
    limitedAccess: true,
  },
  // 三国港 九頭竜川河口
  "mikuni-ko-kuzuryu-kakou": {
    fishingBan: {
      scope: "partial",
      reason: "福井県福井港湾事務所は「防波堤・護岸等での釣りは禁止です」と案内しています（2026年12月23日更新）。立入禁止の看板があるのに柵や壁を乗り越える人がいて、海へ落ちたり、津波のときに逃げられなかったりする危険があるとしています。三国港地区も福井港の一部です。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/fu-kouwan/index.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※三国港を含む福井港では、防波堤と護岸での釣りが禁止されています（福井県）。三国港の九頭竜川河口は坂井市にある港で、越前がにの水揚げで知られています。防波堤や護岸には入らず、ほかの場所でも立入禁止の看板や、漁の作業をしている場所を避けてください。釣ってよい場所の一覧は公表されていないため、分からないときは福井港湾事務所の案内を確かめてください。",
    limitedAccess: true,
  },
  // 坂井・三国温泉堤防
  "sakai-mikuni-onsen-teibu-a13": {
    fishingBan: {
      scope: "partial",
      reason: "福井県福井港湾事務所は「防波堤・護岸等での釣りは禁止です」と案内しています（2026年12月23日更新）。立入禁止の看板があるのに柵や壁を乗り越える人がいて、海へ落ちたり、津波のときに逃げられなかったりする危険があるとしています。三国港地区も福井港の一部です。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/fu-kouwan/index.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※三国港を含む福井港では、防波堤と護岸での釣りが禁止されています（福井県）。坂井市三国町の、三国温泉に近い海沿いの堤防です。防波堤や護岸には入らないでください。隣の三国サンセットビーチで釣るときは、海水浴場の期間と、まき餌の決まりを確かめてください。",
    limitedAccess: true,
  },
  // 三国港（サンセットビーチ前）
  "mikuni-ko-sunset-beach": {
    fishingBan: {
      scope: "partial",
      reason: "福井県福井港湾事務所は「防波堤・護岸等での釣りは禁止です」と案内しています（2026年12月23日更新）。立入禁止の看板があるのに柵や壁を乗り越える人がいて、海へ落ちたり、津波のときに逃げられなかったりする危険があるとしています。三国港地区も福井港の一部です。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/fu-kouwan/index.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※三国港を含む福井港では、防波堤と護岸での釣りが禁止されています（福井県）。サンセットビーチの脇の突堤（三国防波堤）は立入禁止です。東尋坊に近い坂井市三国の海辺で、砂浜からの投げ釣りでキスを狙えます。海水浴の期間は避け、まき餌の決まりも確かめてください。えちぜん鉄道三国港駅から徒歩約10分。",
    limitedAccess: true,
  },
  // 福井新港
  "fukui-shinkou": {
    fishingBan: {
      scope: "partial",
      reason: "福井県福井港湾事務所は「防波堤・護岸等での釣りは禁止です」と案内しています（2026年12月23日更新）。立入禁止の看板があるのに柵や壁を乗り越える人がいて、海へ落ちたり、津波のときに逃げられなかったりする危険があるとしています。福井港の本港地区（福井新港）も対象です。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/fu-kouwan/index.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※福井港では、防波堤と護岸での釣りが禁止されています（福井県）。福井新港は、福井市と坂井市にまたがる福井港の本港地区です。工業団地「テクノポート福井」の港で、大きな貨物船が使います。北防波堤と南防波堤には入らないでください。岸壁も荷役の作業場なので、立入禁止の看板や柵がある場所には入れません。",
    limitedAccess: true,
  },
  // 越前漁港
  "echizen-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "福井県は、高波による転落などの危険があるとして、越前漁港の防波堤等への立入を禁止しています。県の図で赤色に示された施設には入れません。ほかの防波堤でも、上の面や消波ブロックには乗らないよう求めています。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/etizen/tachiirikinshi.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※越前漁港では、福井県の図で赤色に示された防波堤等が立入禁止です。防波堤の上や消波ブロックには乗らず、漁の作業をしている場所では釣りを控えてください。越前がにで有名な漁港。磯場も近く多彩な釣りが楽しめる。",
    limitedAccess: true,
  },
  // 越前港
  "echizen-kou": {
    fishingBan: {
      scope: "partial",
      reason: "福井県は、高波による転落などの危険があるとして、越前漁港の防波堤等への立入を禁止しています。県の図で赤色に示された施設には入れません。ほかの防波堤でも、上の面や消波ブロックには乗らないよう求めています。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/etizen/tachiirikinshi.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※越前漁港では、福井県の図で赤色に示された防波堤等が立入禁止です。防波堤の上や消波ブロックには乗らず、漁の作業をしている場所では釣りを控えてください。越前がにの水揚げで知られる福井県越前町厨の漁港。4月〜11月は朝マヅメのカゴ釣りでマダイ、日中のウキフカセでグレ（メジナ）が本命となり、6月〜11月は夕マヅメのサビキでアジ、9月〜11月はエギングでアオリイカも狙える。隣接する越前海岸の磯場は実績が高い一方で足場に注意が必要。JR武生駅・北陸道鯖江ICからいずれも車で約40分。",
    limitedAccess: true,
  },
  // 越前・厨漁港
  "echizen-kuriya-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "福井県は、高波による転落などの危険があるとして、越前漁港の防波堤等への立入を禁止しています。県の図で赤色に示された施設には入れません。ほかの防波堤でも、上の面や消波ブロックには乗らないよう求めています。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/etizen/tachiirikinshi.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※越前漁港では、福井県の図で赤色に示された防波堤等が立入禁止です。防波堤の上や消波ブロックには乗らず、漁の作業をしている場所では釣りを控えてください。越前町の越前ガニ漁の中心港。冬の味覚「越前ガニ」の直売所もある。",
    limitedAccess: true,
  },
  // 越前海岸・鷹巣漁港
  "echizen-takasu-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "福井県は、高波による転落などの危険があるとして、鷹巣漁港の防波堤等への立入を禁止しています。県の図で赤色に示された施設には入れません。ほかの防波堤でも、上の面や消波ブロックには乗らないよう求めています。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/etizen/tachiirikinshi.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※鷹巣漁港では、福井県の図で赤色に示された防波堤等が立入禁止で、消波ブロック（テトラ）にも乗らないよう求められています。福井市北部の越前海岸にある漁港です。11月から5月はメバル、10月から4月はカサゴが狙えるとされています。釣りをするときは立入禁止でない岸壁で、漁の作業のじゃまにならないようにしてください。トイレとコンビニは近くにありません。北陸道福井北ICから車で約30分。",
  },
  // 美浜・早瀬漁港
  "mihama-hayase-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "美浜町の早瀬漁港では、防波堤（大波止）と、久々子湖へつながる水路の波止が立入禁止になっていると、釣りサイト2つが伝えています。管理者の福井県による公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishingroom.net/f220705/", "https://turihiroba.com/turiba2/fukuihayasegyokou.html"],
      sourceNote: "釣りサイト2つ（2022年7月、日付なし）の記述です。福井県や美浜町の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※早瀬漁港では、防波堤（大波止）と久々子湖につながる水路の波止が立入禁止との情報があります。竿を出せるのは港内の岸壁だけとされるので、現地の看板を確かめてください。美浜町にある、日本海に面した漁港です。",
    limitedAccess: true,
  },
  // 越前海岸 梅浦漁港
  "echizen-umeura-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "福井県は、高波による転落などの危険があるとして、梅浦を含む越前漁港の防波堤等で、図に赤色で示した施設への立入を禁止しています。ほかの防波堤でも、上の面や消波ブロックには乗らないよう求めています。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/etizen/tachiirikinshi.html", "https://www.pref.fukui.lg.jp/doc/suisan/gyokou/0104etizentyou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※梅浦は越前漁港の一地区で、福井県の図に赤色で示された防波堤等は立入禁止です。防波堤の上や消波ブロックには乗らず、漁の作業をしている場所では釣りを控えてください。越前町の、日本海に面した漁港です。",
    limitedAccess: true,
  },
  // 越前・河野漁港
  "echizen-kouno-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "南越前町の河野漁港は、入口に立入禁止の看板があり、漁港の中で釣りはできないと、釣りサイトが2023年3月に写真つきで伝えています。2026年の釣り大会の案内も、漁港内を立入禁止場所と呼び、釣りを控えるよう求めています。管理者の南越前町による公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-shinnosuke.com/kouno2023/", "https://www.turi-portal.com/teibo/2028", "https://turihiroba.com/etizenncyou.html", "https://www.minamiechizen.com/wp-content/uploads/2026/07/%E3%82%A8%E3%82%AE%E3%83%B3%E3%82%B02026.pdf"],
      sourceNote: "釣りサイト3つの記述です（写真つきの記事は2023年3月、ほかは2026年10月の掲載と日付なし）。南越前町の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※河野漁港の中は立入禁止で、釣りはできないとの情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。南越前町の日本海に面した漁港です。",
    limitedAccess: true,
  },
  // 河野漁港
  "kohno-gyoko-fukui": {
    fishingBan: {
      scope: "partial",
      reason: "南越前町の河野漁港は、入口に立入禁止の看板があり、漁港の中で釣りはできないと、釣りサイトが2023年3月に写真つきで伝えています。2026年の釣り大会の案内も、漁港内を立入禁止場所と呼び、釣りを控えるよう求めています。管理者の南越前町による公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-shinnosuke.com/kouno2023/", "https://www.turi-portal.com/teibo/2028", "https://turihiroba.com/etizenncyou.html", "https://www.minamiechizen.com/wp-content/uploads/2026/07/%E3%82%A8%E3%82%AE%E3%83%B3%E3%82%B02026.pdf"],
      sourceNote: "釣りサイト3つの記述です（写真つきの記事は2023年3月、ほかは2026年10月の掲載と日付なし）。南越前町の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※河野漁港の中は立入禁止で、釣りはできないとの情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。越前海岸の南部にある漁港です。",
    limitedAccess: true,
  },
  // 甲楽城漁港
  "kaburagi-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "南越前町の甲楽城漁港は、漁港全体が立入禁止で釣りはできないと、釣りサイト2つが伝えています。2026年の釣り大会の案内も、漁港内を立入禁止場所と呼び、釣りを控えるよう求めています。管理者の南越前町による公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-shinnosuke.com/kaburagi2023/", "http://namashiitake.com/kaburakigyokou", "https://www.minamiechizen.com/wp-content/uploads/2026/07/%E3%82%A8%E3%82%AE%E3%83%B3%E3%82%B02026.pdf"],
      sourceNote: "釣りサイト2つ（2020年9月、2023年3月）の記述です。南越前町の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※甲楽城漁港の中は立入禁止で、釣りはできないとの情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。越前海岸にある小さな漁港です。",
    limitedAccess: true,
  },
  // 大飯・あかぐり海岸
  "ohi-akaguri-kaigan-fukui": {
    fishingBan: {
      scope: "partial",
      reason: "おおい町大島の赤礁崎オートキャンプ場は、キャンプ場内での釣りを認めていません。運営会社のサイトにある釣り場の案内図も、大島半島内は危険防止のため釣り禁止区域だとして、近くのあかぐり海釣公園の桟橋での釣りをすすめています。",
      sourceUrls: ["https://www.wakasa-ohi.co.jp/wakasa-ohi/wp-content/uploads/2020/02/%E9%87%A3%E3%82%8A%E5%A0%B4%E6%A1%88%E5%86%85.pdf", "https://www.wakasa-ohi.co.jp/?p=3296"],
      confirmedAt: CONFIRMED,
    },
    description: "※赤礁崎オートキャンプ場の中では釣りができません。運営会社の案内図は大島半島内を釣り禁止区域としています。磯には入らず、あかぐり海釣公園の桟橋を使ってください。おおい町の大島半島にある海岸です。あかぐり海釣公園は冬に休みの時期があるため、出かける前に開いている日を確かめてください。",
    limitedAccess: true,
  },
  // 和田漁港
  "wada-gyoko-takahama": {
    fishingBan: {
      scope: "partial",
      reason: "若狭高浜観光協会は、和田漁港には立入禁止区域があり、漁港施設の周辺は立入禁止だと案内しています。釣りサイト2つは、外側の堤防の先端がフェンスで閉鎖され、隣のマリーナは釣り禁止だと伝えています。町の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://wakasa-takahama.jp/spot/wadafishingport/", "https://uosoku.com/home/hokuriku/fukui/wadag/", "https://www.fishing-shinnosuke.com/wada190908/"],
      sourceNote: "若狭高浜観光協会の案内（2026年6月更新）と、釣りサイト2つ（2020年2月更新、日付なし）の記述です。管理者の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※和田漁港には立入禁止区域があります（若狭高浜観光協会）。堤防の先端はフェンスで閉鎖、隣のマリーナは釣り禁止との情報もあるので、現地の看板のある場所には入らないでください。高浜町にある、若狭湾に面した漁港です。",
  },
  // 若狭高浜海釣り公園
  "wakasa-takahama-umizuri": {
    fishingBan: {
      scope: "partial",
      reason: "若狭高浜観光協会の施設案内によると、若狭高浜海釣り公園は、古くなった桟橋と一部の区域が立入禁止です。指定された場所以外では釣りができません。利用は4〜11月の8時から17時までで、水曜日は休みです。",
      basis: "unofficial",
      sourceUrls: ["https://wakasa-takahama.jp/spot/umizuripark/"],
      sourceNote: "若狭高浜観光協会の施設案内です。設置者の高浜町や指定管理者のページでは、立入禁止の範囲を確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※若狭高浜海釣り公園では、古くなった桟橋と一部の区域が立入禁止です。釣りは指定された場所だけで、4〜11月の8時から17時まで（水曜定休）です。高浜町にある、有料の海釣り施設です。出かける前に、入れる場所と料金を施設の案内で確かめてください。",
    limitedAccess: true,
  },
  // 音海港
  "otomi-kou": {
    fishingBan: {
      scope: "partial",
      reason: "若狭高浜観光協会は、県内の防波堤で転落死亡事故が起きたことを受けて、音海大波止の防波堤には立ち入らず、釣りは防波堤以外の場所で楽しむよう求めています。2024年3月の告知では、大波止は立入禁止としています。町や県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://wakasa-takahama.jp/2024037382/", "https://wakasa-takahama.jp/2024047672/", "https://www.fuku-e.com/topics/detail_2720.html"],
      sourceNote: "若狭高浜観光協会の告知（2024年3月・4月）と、県の観光サイトの転載（2024年7月）です。防波堤の管理者の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※音海の大きな防波堤（音海大波止）は、事故防止のため立入禁止です（若狭高浜観光協会、2024年3月の告知）。防波堤には入らず、ほかの場所も現地の看板を確かめてください。高浜町の内浦半島にある港です。",
    limitedAccess: true,
  },
  // 鯉川漁港
  "koigawa-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "小浜市は、鯉川の海辺にある海水浴の施設「若狭鯉川シーサイドパーク」での釣りは禁止と案内しています。県の漁港一覧に鯉川の漁港はなく、施設の外の扱いは確かめられていません。",
      sourceUrls: ["http://www1.city.obama.fukui.jp/kanko-bunka/kanko/kaisuiyokujo/60.html", "https://www.pref.fukui.lg.jp/doc/suisan/gyokou/0109obamasi.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※鯉川の海辺にある「若狭鯉川シーサイドパーク」では、釣りが禁止されています（小浜市）。浜や突堤では釣りをせず、周りの海岸でも現地の看板を確かめてください。小浜市の西部、若狭湾に面した場所です。県の漁港の一覧に、鯉川という名前の漁港はありません。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 敦賀新港
  "tsuruga-shinko-fukui": {
    fishingBan: {
      scope: "partial",
      reason: "敦賀新港の鞠山海遊パークでは、親水護岸「フェリオス」での魚釣りが禁止、防波堤は柵の外への立入が禁止です（敦賀観光公式サイト）。福井県敦賀港湾事務所も、敦賀港の防波堤・岸壁・親水護岸に入って釣りをしないよう求めています。釣り場は鞠山北魚釣り護岸です。",
      sourceUrls: ["https://tsuruga-kanko.jp/spot/nature/mariyama-sea-park/", "https://www.pref.fukui.lg.jp/doc/tu-kouwan/"],
      confirmedAt: CONFIRMED,
    },
    description: "※敦賀新港で釣りができるのは、鞠山海遊パークの北側にある「鞠山北魚釣り護岸」です。親水護岸「フェリオス」での釣りは禁止で、防波堤の柵の外は立入禁止です。岸壁でも釣りはできません。敦賀市の港にある、海沿いの公園の周りです。釣り護岸では、アジやサバ、クロダイなどが狙えます。工事などで入れないこともあるため、出かける前に敦賀港湾事務所の案内を確かめてください。",
    limitedAccess: true,
  },
  // 敦賀・立石漁港
  "tsuruga-tateishi-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "敦賀市の立石漁港では、港の外側にある大きな波止がフェンスで閉鎖され、立入禁止になっていると、釣りサイト2つが伝えています。管理者の敦賀市による公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turihiroba.com/turiba2/fukuitateisi.html", "https://fishing-1.com/tateishigyokou-misaki/"],
      sourceNote: "釣りサイト2つの記述です（1つは2023年3月更新、もう1つは日付なし）。敦賀市など管理者の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※立石漁港では、沖側の大きな波止がフェンスで閉鎖され、立入禁止になっているとの情報があります。波止には入らず、ほかの場所も現地の看板を確かめてください。敦賀半島の先のほうにある漁港です。",
  },
  // 敦賀新港（鞠山海遊パーク）
  "tsuruga-shinkou-mariyama-e8": {
    fishingBan: {
      scope: "partial",
      reason: "敦賀新港の鞠山海遊パークでは、親水護岸「フェリオス」での魚釣りが禁止、防波堤は柵の外への立入が禁止です（敦賀観光公式サイト）。福井県敦賀港湾事務所も、敦賀港の防波堤・岸壁・親水護岸に入って釣りをしないよう求めています。釣り場は鞠山北魚釣り護岸です。",
      sourceUrls: ["https://tsuruga-kanko.jp/spot/nature/mariyama-sea-park/", "https://www.pref.fukui.lg.jp/doc/tu-kouwan/"],
      confirmedAt: CONFIRMED,
    },
    description: "※敦賀新港で釣りができるのは、鞠山海遊パークの北側にある「鞠山北魚釣り護岸」です。親水護岸「フェリオス」での釣りは禁止で、防波堤の柵の外は立入禁止です。岸壁でも釣りはできません。敦賀市の港にある、海沿いの公園です。釣り護岸では、アジやサバ、クロダイなどが狙えます。工事などで入れないこともあるため、出かける前に敦賀港湾事務所の案内を確かめてください。",
    limitedAccess: true,
  },
  // 敦賀港・鞠山海釣り公園
  "tsuruga-mariyama-park-a10": {
    fishingBan: {
      scope: "partial",
      reason: "敦賀新港の鞠山海遊パークでは、親水護岸「フェリオス」での魚釣りが禁止、防波堤は柵の外への立入が禁止です（敦賀観光公式サイト）。福井県敦賀港湾事務所も、敦賀港の防波堤・岸壁・親水護岸に入って釣りをしないよう求めています。釣り場は鞠山北魚釣り護岸です。",
      sourceUrls: ["https://tsuruga-kanko.jp/spot/nature/mariyama-sea-park/", "https://www.pref.fukui.lg.jp/doc/tu-kouwan/"],
      confirmedAt: CONFIRMED,
    },
    description: "※敦賀新港で釣りができるのは、鞠山海遊パークの北側にある「鞠山北魚釣り護岸」です。親水護岸「フェリオス」での釣りは禁止で、防波堤の柵の外は立入禁止です。岸壁でも釣りはできません。敦賀市の港にある、海沿いの公園です。釣り護岸では、アジやサバ、クロダイなどが狙えます。工事などで入れないこともあるため、出かける前に敦賀港湾事務所の案内を確かめてください。",
    limitedAccess: true,
  },
  // 海上釣堀フィッシングレインボー
  "fukui-mihama-fishing-rainbow": {
    fishingLimit: {
      label: "ルアー・サビキ・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "海上釣堀フィッシングレインボーの規則では、ルアーや疑似餌、サビキ、掛け針の使用と、まき餌が禁止です。竿は1人1本、長さ4.5m以内と決まっています。余ったエサをイケスにまくこともできません。",
      sourceUrls: ["http://www.fishing-r.com/rule.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // ブルーパーク阿納
  "fukui-obama-blue-park-ano": {
    fishingLimit: {
      label: "まき餌・引っ掛け釣りは禁止（15時まで）",
      forbidden: ["chum", "night"],
      reason: "ブルーパーク阿納の利用案内では、まき餌と、針で魚を引っ掛ける釣り方が禁止です。竿とエサは施設のものを使い、釣った魚は放さずに持ち帰ります。営業は5月から11月の8時から15時までで、夜釣りはできません。",
      sourceUrls: ["https://bluepark-ano.com/guide/"],
      confirmedAt: CONFIRMED,
    },
  },
};
