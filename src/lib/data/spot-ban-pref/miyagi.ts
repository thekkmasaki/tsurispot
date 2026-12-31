import type { PrefBanEntry } from "./types";

/** 宮城県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/miyagi.md */
const CONFIRMED = "2026-12-31";

export const MIYAGI_ENTRIES: Record<string, PrefBanEntry> = {
  // 七ヶ浜花渕浜漁港
  "shichigahama-hanabuchi-e8": {
    fishingBan: {
      scope: "full",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の港の平面図では、花渕浜の港（花渕港・吉田港・小浜港）は塩釜港区の「吉田・花渕浜地区」に入っています。防波堤も立入禁止です。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "七ヶ浜町花渕浜にある港です。県が管理する仙台塩釜港（塩釜港区）の一部で、宮城県は港の中を全面釣り禁止とし、防波堤への立ち入りも禁じています。釣りはできません。近くで釣りをするなら、県が港内で唯一釣りを認めている仙台市のNX仙台港パーク「海の広場」を利用してください。",
  },
  // 七ヶ浜代ヶ崎漁港
  "shichigahama-yogasaki-e8": {
    fishingBan: {
      scope: "full",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の港の平面図では、代ヶ崎の港（清水浜・谷地）は塩釜港区の地区に入っています。防波堤も立入禁止です。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "七ヶ浜町代ヶ崎浜にある港です。県が管理する仙台塩釜港（塩釜港区）の一部で、宮城県は港の中を全面釣り禁止とし、防波堤への立ち入りも禁じています。釣りはできません。近くで釣りをするなら、県が港内で唯一釣りを認めている仙台市のNX仙台港パーク「海の広場」を利用してください。",
  },
  // 松島海岸桟橋
  "matsushima-pier-a10": {
    fishingBan: {
      scope: "full",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の港の平面図では、松島海岸の桟橋や岸壁は松島港区の「海岸前地区」に入っています。桟橋は遊覧船が発着する場所でもあります。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "松島海岸にある、遊覧船が発着する桟橋です。県が管理する仙台塩釜港（松島港区）の施設で、宮城県は港の中を全面釣り禁止としています。桟橋や岸壁で竿を出すことはできません。釣りをするなら、県が港内で唯一釣りを認めている仙台市のNX仙台港パーク「海の広場」を利用してください。",
  },
  // 菖蒲田海岸
  "shobutada-beach": {
    fishingBan: {
      scope: "partial",
      reason: "菖蒲田浜の砂浜には、釣り禁止と書かれた立て看板があると、釣りサイトが伝えています（2025年12月の更新）。看板の範囲や期間は書かれていません。七ヶ浜町などの公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1"],
      sourceNote: "釣りサイト1つの、現地の立て看板を見たとする記述です（2025年12月1日更新）。七ヶ浜町・観光協会の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※菖蒲田浜には釣り禁止の立て看板があるとの情報があります（公式の公表は未確認）。看板のある所では釣りをせず、海水浴の期間は遊泳区域に近づかないでください。宮城県七ヶ浜町花渕浜長須賀にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 石巻漁港
  "ishinomaki-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "石巻漁港は、南側岸壁の先の波止に立入禁止の看板があり、西港の堤防へ向かう道や防波堤の入口も閉じられていたと、複数の釣りサイトが伝えています（2021〜2025年の情報）。魚市場の前も作業のため釣りはできないとされています。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/1627", "https://t.turihiroba.com/turiba1/miyagiisinomakigyokou.html"],
      sourceNote: "釣りサイト2つの記述です（2024年5月の現地情報と、2021年10月ごろの情報）。宮城県・石巻市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※石巻漁港は、堤防の先や西港の防波堤、魚市場の前が立入禁止・釣り不可との情報があります（公式の公表は未確認）。柵や看板のある所には入らず、開いている岸壁でも作業の邪魔をしないでください。石巻駅から車約10分・石巻港ICから約5分で、無料駐車場とトイレを備え、近隣にコンビニ・釣具店もそろう。",
    limitedAccess: true,
  },
  // 気仙沼港
  "kesennuma-ko": {
    fishingBan: {
      scope: "partial",
      reason: "気仙沼港では、魚市場の周りが関係者以外立入禁止と、複数の釣りサイトが伝えています（2025年12月の更新ほか）。立入禁止や釣り禁止の場所がほかにもあるとするサイトもあります。市や県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1", "https://fish.240.cfbx.jp/spot.php?id=209", "https://uosoku.com/home/touhoku/miyagi/kesennumakou/"],
      sourceNote: "釣りサイト3つの記述です（2025年12月更新ほか）。気仙沼市・宮城県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※気仙沼魚市場の周りと荷役中の岸壁は、関係者以外立入禁止との情報があります（公式の公表は未確認）。看板のある所には入らず、開いている岸壁でも船と作業を優先してください。宮城県気仙沼市大浦260-8にある場所です。",
    limitedAccess: true,
  },
  // 女川港
  "onagawa-port": {
    fishingBan: {
      scope: "partial",
      reason: "女川港の観光桟橋（離島への船が出る船着き場）は釣り禁止と、複数の釣りサイトが伝えています。女川町は2026年、岸壁にマナーの看板を立て、改善されなければ漁港内の釣りを制限することがあると呼びかけています。町の公式ページでは桟橋の禁止を確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://miyagi-bassturi.com/archives/4026", "https://turi-post.com/1207", "https://x.com/TownOnagawa/status/2027186924620804562"],
      sourceNote: "釣りサイト2つの記述です（2024年3月の現地情報ほか）。船会社にも同じ趣旨の案内がありますが、ページが開けず本文は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※女川港の観光桟橋・船着き場は釣り禁止との情報があります。桟橋では竿を出さないでください。町は、ごみや迷惑行為が続けば漁港内の釣りを制限することがあるとしています。リアス海岸で水深があり、復興後に整備された岸壁は足場も良い。クロソイ・メバル・カサゴのロックフィッシュも通年で楽しめる。駅前に無料駐車場がありアクセスも良好。",
    limitedAccess: true,
  },
  // 松島湾内
  "matsushima-bay-fishing": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図では、松島海岸の桟橋・岸壁と周りの護岸（海岸前・東浜・浪打浜の各地区）が松島港区に入っています。湾内の島や港の外まで一律に禁止とする記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※松島海岸の桟橋・岸壁など仙台塩釜港（松島港区）の中は釣り禁止です（宮城県）。港の区域の外でも、現地の看板と養殖施設に注意し、分からないときは釣りを控えてください。宮城県松島町松島町内にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 七ヶ浜町湊浜
  "shichigahama-minatohama": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図では、湊浜の緑地とその前の海が仙台港区の「湊浜地区」に入っています。浜での釣りを名指しで禁じる掲示は、公式のページでは確認できていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/senndaikoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※湊浜の海岸は仙台塩釜港（仙台港区）の区域に入り、県は港の中を釣り禁止としています。浜で竿を出してよいかは、現地の看板か県の仙台塩釜港湾事務所で確かめてください。仙台市近郊の七ヶ浜町にあるサーフスポット。",
    limitedAccess: true,
  },
  // 鳥の海（荒浜漁港）
  "torinoumi-arahama-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "亘理町は、荒浜漁港の区域内（陸閘の内側）を関係者以外立入禁止にしています。町の図では、北側と西側の岸壁、フィッシャリーナの一帯が立入禁止です。東側の釣りデッキは区域の外に描かれています。",
      sourceUrls: ["https://www.town.watari.miyagi.jp/work/detail.php?content=1221"],
      confirmedAt: CONFIRMED,
    },
    description: "※荒浜漁港の北側・西側の岸壁とフィッシャリーナの一帯は、関係者以外立入禁止です（亘理町）。釣りをするなら、区域の外にある東側の釣りデッキで、現地の看板に従ってください。亘理町にある汽水湖・鳥の海に隣接する漁港。",
  },
  // 松島海岸
  "matsushima-kaigan-tsuri6": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の港の平面図では、松島海岸の桟橋や岸壁は松島港区の「海岸前地区」に入っています。遊覧船の桟橋の周りも港の中です。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※松島海岸の桟橋と岸壁は仙台塩釜港の中で、釣り禁止です（宮城県）。港の区域の外かどうかは、現地の看板で確かめてください。日本三景・松島の観光の中心で、遊覧船が発着する海岸です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 菖蒲田漁港
  "shobuta-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "菖蒲田漁港は関係者以外立入禁止、または港内が釣り禁止になっていると、複数の釣りサイトが伝えています（2025〜2026年の更新）。七ヶ浜町や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1", "https://prdse.net/oshika-nofishing/", "https://uosoku.com/home/touhoku/miyagi/syoubutag/"],
      sourceNote: "釣りサイト3つの記述です（2025年12月〜2026年12月更新）。七ヶ浜町・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※菖蒲田漁港は、関係者以外立入禁止、または釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。七ヶ浜町の菖蒲田浜の西にある漁港です。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 松島海岸桂島
  "matsushima-katsurashima": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図（塩釜港区離島）では、桂島の桟橋・防波堤・護岸の一部が塩釜港区の施設として示されています。漁港の部分を釣り禁止とする公式の記載は見つかっていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※桂島の桟橋や防波堤のうち、仙台塩釜港（塩釜港区）に入る所は釣り禁止・立入禁止です（宮城県）。どこが港の区域かは、現地の看板か市営汽船・県の事務所で確かめてください。日本三景松島の島々の一つ桂島の釣り場。松島湾内の穏やかな海でハゼやカレイがのんびり狙える。",
  },
  // 菖蒲田浜
  "shobuta-hama": {
    fishingBan: {
      scope: "partial",
      reason: "菖蒲田浜の砂浜には、釣り禁止と書かれた立て看板があると、釣りサイトが伝えています（2025年12月の更新）。看板の範囲や期間は書かれていません。七ヶ浜町などの公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1"],
      sourceNote: "釣りサイト1つの、現地の立て看板を見たとする記述です（2025年12月1日更新）。七ヶ浜町・観光協会の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※菖蒲田浜には釣り禁止の立て看板があるとの情報があります（公式の公表は未確認）。看板のある所では釣りをせず、海水浴の期間は遊泳区域に近づかないでください。七ヶ浜町の砂浜海岸。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 亘理荒浜漁港
  "watari-arahama-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "亘理町は、荒浜漁港の区域内（陸閘の内側）を関係者以外立入禁止にしています。町の図では、北側と西側の岸壁、フィッシャリーナの一帯が立入禁止です。東側の釣りデッキは区域の外に描かれています。",
      sourceUrls: ["https://www.town.watari.miyagi.jp/work/detail.php?content=1221"],
      confirmedAt: CONFIRMED,
    },
    description: "※荒浜漁港の北側・西側の岸壁とフィッシャリーナの一帯は、関係者以外立入禁止です（亘理町）。釣りをするなら、区域の外にある東側の釣りデッキで、現地の看板に従ってください。阿武隈川河口に近い亘理町の漁港。工事や行事で入れる範囲が変わることもあります。",
  },
  // 渡波漁港
  "watanoha-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "渡波漁港は、佐須側の堤防が金網などで閉じられて入れないと、釣りサイトが伝えています（2025年12月の情報）。工事のため港の多くが立入禁止とする別のサイトもあります。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/4696", "https://uosoku.com/home/touhoku/miyagi/watanohag/"],
      sourceNote: "釣りサイト2つの記述です（2025年12月の情報と更新）。宮城県・石巻市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※渡波漁港は、佐須側の堤防が封鎖されて立入禁止、港内も工事で入れない所が多いとの情報があります（公式の公表は未確認）。柵や看板のある所には入らないでください。石巻市の渡波地区にある漁港。万石浦の入口に位置しハゼやカレイが豊富。",
    limitedAccess: true,
  },
  // 七ヶ浜代ヶ崎
  "shichigahama-yogasaki6": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図では、代ヶ崎の清水浜・谷地の港と護岸が塩釜港区に入っています。港の区域の外の磯まで禁止とする記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※代ヶ崎の港と防波堤・護岸は仙台塩釜港の中で、釣り禁止です（宮城県）。磯で釣る前に、港の区域の外かどうかを現地の看板で確かめてください。七ヶ浜町東部の磯場。松島湾の入口に位置し潮通しが良い。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 蛤浜
  "hamaguri-hama6": {
    fishingBan: {
      scope: "partial",
      reason: "蛤浜漁港は進入禁止、または釣り禁止になっていると、複数の釣りサイトが伝えています（2025〜2026年の更新）。車の進入だけを禁じているとするサイトもあります。石巻市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1", "https://prdse.net/oshika-nofishing/", "https://t.turihiroba.com/turiba1/miyagikyuuisinomakisi.html"],
      sourceNote: "釣りサイト3つの記述です（2025年12月・2026年12月の更新ほか）。石巻市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※蛤浜の漁港は進入禁止・釣り禁止との情報があります（公式の公表は未確認）。漁港の中や堤防には入らず、浜でも看板と地元の案内に従ってください。石巻市の牡鹿半島基部にある小さな浜。穏やかな入り江で根魚やカレイが釣れる隠れた名スポット。カフェが併設された復興の浜。",
    limitedAccess: true,
  },
  // 松島海岸磯場
  "matsushima-kaigan-iso-e8": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図では、松島海岸の桟橋・岸壁と周りの護岸（海岸前・東浜・浪打浜の各地区）が松島港区に入っています。港の区域の外の磯まで禁止とする記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※松島海岸の桟橋・岸壁・港の護岸は仙台塩釜港（松島港区）の中で、釣り禁止です（宮城県）。磯に出る前に、港の区域の外かどうかと現地の看板を確かめてください。日本三景・松島の島々を望む磯場。出かける前に、管理者の最新の案内も確かめておくと安心です。",
  },
  // 仙台新港サーフ
  "sendai-shinkou-surf-e8": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止とし、防波堤への立ち入りも禁じています。サーフの北側にある南防波堤や向洋ふ頭は港の施設です。砂浜での釣りを名指しで禁じる記載は確認できていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/senndaikoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※サーフの北側の南防波堤・向洋ふ頭は仙台塩釜港の施設で、立入禁止・釣り禁止です（宮城県）。砂浜でも港に近い側は避け、現地の看板に従ってください。宮城県仙台市宮城野区港にある場所です。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 菖蒲田海水浴場周辺
  "shobutahama-beach-a10": {
    fishingBan: {
      scope: "partial",
      reason: "菖蒲田浜の砂浜には、釣り禁止と書かれた立て看板があると、釣りサイトが伝えています（2025年12月の更新）。看板の範囲や期間は書かれていません。七ヶ浜町などの公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1"],
      sourceNote: "釣りサイト1つの、現地の立て看板を見たとする記述です（2025年12月1日更新）。七ヶ浜町・観光協会の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※菖蒲田浜には釣り禁止の立て看板があるとの情報があります（公式の公表は未確認）。看板のある所では釣りをせず、海水浴の期間は遊泳区域に近づかないでください。七ヶ浜町の砂浜。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 松島湾奥内海
  "matsushima-bay-port-a10": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図では、松島海岸の桟橋・岸壁と周りの護岸（海岸前・東浜・浪打浜の各地区）が松島港区に入っています。東浜地区の防波堤は高城川の河口の近くまであります。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※松島海岸から高城川の河口近くまでの港（松島港区）の中は釣り禁止です（宮城県）。養殖いかだの周りでも竿を出さず、現地の看板を確かめてください。松島湾の奥深い水域。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 名取川河口サーフ
  "natorigawa-surf-a10": {
    fishingBan: {
      scope: "partial",
      reason: "名取川の河口にある閖上漁港では、宮城県が南導流堤と南防波堤の侵入防止柵から先を立入禁止にしています。また、河口から1km以内の海では、9月から12月までサケを釣ることも禁止です。砂浜での釣りを禁じる記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgsin-sg/suyuriage.html", "https://www.pref.miyagi.jp/documents/25065/gyogyochoseikisoku_260109.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※河口の南導流堤と南防波堤は、侵入防止柵から先が立入禁止です（宮城県）。9〜12月は河口から1km以内のサケ釣りも禁止です。砂浜から、柵の先に入らずに釣ってください。仙台空港近くの名取川河口域のサーフ。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 東松島市宮戸島
  "higashimatsushima-miyatojima-a11": {
    fishingBan: {
      scope: "partial",
      reason: "宮戸島では、里浜漁港が釣り禁止、月浜漁港と大浜漁港が関係者以外立入禁止、室浜漁港も堤防の先が立入禁止と、複数の釣りサイトが伝えています（2024〜2026年）。東松島市や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1", "https://prdse.net/oshika-nofishing/", "https://turi-post.com/1687"],
      sourceNote: "釣りサイト2つの記述です（2024年5月の現地情報、2025年12月・2026年12月の更新）。東松島市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※宮戸島の里浜・月浜・大浜の各漁港は釣り禁止か立入禁止、室浜漁港も堤防の先は立入禁止との情報があります（公式の公表は未確認）。漁港では看板を確かめ、入れる場所だけで釣ってください。奥松島の宮戸島。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 塩釜市浦戸諸島桂島漁港
  "shiogama-urato-katsurashima-port-a12": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図（塩釜港区離島）では、桂島の桟橋・防波堤・護岸の一部が塩釜港区の施設として示されています。漁港の部分を釣り禁止とする公式の記載は見つかっていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※桂島の桟橋や防波堤のうち、仙台塩釜港（塩釜港区）に入る所は釣り禁止・立入禁止です（宮城県）。どこが港の区域かは、現地の看板か市営汽船・県の事務所で確かめてください。松島湾に浮かぶ浦戸諸島の桂島。離島ならではの豊かな魚影でカレイやアイナメが期待できる別天地。",
  },
  // 七ヶ浜町吉田浜海岸
  "shichigahama-yoshidahama-beach-a12": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図では、吉田浜の港（吉田港）と防波堤が塩釜港区の「吉田・花渕浜地区」に入っています。港の外の浜を名指しで禁止とする記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※吉田浜の港と防波堤は仙台塩釜港の中で、釣り禁止・立入禁止です（宮城県）。浜で釣る前に、港の区域の外かどうかを現地の看板で確かめてください。仙台湾に面した砂浜海岸。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 塩釜市千賀の浦湾
  "shiogama-chiganoura-a12": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。千賀の浦は塩釜港のある入り江で、岸壁や防波堤は塩釜港区に入っています。各ふ頭も関係者以外は立入禁止です。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※塩釜港の岸壁と防波堤は仙台塩釜港の中で、釣り禁止です（宮城県）。各ふ頭も関係者以外は立入禁止です。塩釜の市街地に面した、塩釜港のある入り江です。ごみは持ち帰り、車は決められた場所に止めてください。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 亘理町鳥の海堤防
  "watari-torinoumi-breakwater-a12": {
    fishingBan: {
      scope: "partial",
      reason: "亘理町は、荒浜漁港の区域内（陸閘の内側）を関係者以外立入禁止にしています。町の図では、北側と西側の岸壁、フィッシャリーナの一帯が立入禁止です。東側の釣りデッキは区域の外に描かれています。鳥の海の出口の導流堤も、先端部は立入禁止と釣りサイトが伝えています。",
      sourceUrls: ["https://www.town.watari.miyagi.jp/work/detail.php?content=1221", "https://uosoku.com/home/touhoku/miyagi/torinoumi/"],
      confirmedAt: CONFIRMED,
    },
    description: "※荒浜漁港の北側・西側の岸壁とフィッシャリーナの一帯は立入禁止です（亘理町）。導流堤の先端も立入禁止との情報があります。東側の釣りデッキなど、看板で入れると分かる所だけで釣ってください。阿武隈川河口に広がる汽水湖・鳥の海の堤防。",
    limitedAccess: true,
  },
  // 東松島市大浜漁港
  "higashimatsushima-ohama-port-a12": {
    fishingBan: {
      scope: "partial",
      reason: "大浜漁港の前に「関係者以外進入禁止」の看板があると、釣りサイトが写真つきで伝えています（2024年5月の現地情報、2025年12月の一覧でも立入禁止の扱い）。車だけを止めているとするサイトもあります。東松島市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/1687", "https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1"],
      sourceNote: "釣りサイト1つの、現地の看板を見たとする記述です（2024年5月、2025年12月更新）。東松島市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※大浜漁港には関係者以外の進入禁止の看板があるとの情報があります（公式の公表は未確認）。漁港の中には入らず、釣りは隣の大浜の砂浜など、看板のない所でしてください。奥松島の静かな入り江にある漁港。牡蠣養殖の筏が点在する豊かな海でカレイやハゼが安定的に釣れる。",
    limitedAccess: true,
  },
  // 亘理町荒浜港南堤防
  "watari-arahama-south-breakwater-a13": {
    fishingBan: {
      scope: "partial",
      reason: "亘理町は、荒浜漁港の区域内（陸閘の内側）を関係者以外立入禁止にしています。町の図では、北側と西側の岸壁、フィッシャリーナの一帯が立入禁止です。東側の釣りデッキは区域の外に描かれています。鳥の海の出口の導流堤も、先端部は立入禁止と釣りサイトが伝えています。",
      sourceUrls: ["https://www.town.watari.miyagi.jp/work/detail.php?content=1221", "https://uosoku.com/home/touhoku/miyagi/torinoumi/"],
      confirmedAt: CONFIRMED,
    },
    description: "※荒浜漁港の北側・西側の岸壁とフィッシャリーナの一帯は立入禁止です（亘理町）。導流堤の先端も立入禁止との情報があります。東側の釣りデッキなど、看板で入れると分かる所だけで釣ってください。阿武隈川河口に近い荒浜港の南堤防。",
    limitedAccess: true,
  },
  // 女川港桟橋公園
  "onagawa-sanbashi-park-a13": {
    fishingBan: {
      scope: "partial",
      reason: "女川港の観光桟橋（離島への船が出る船着き場）は釣り禁止と、複数の釣りサイトが伝えています。女川町は2026年、岸壁にマナーの看板を立て、改善されなければ漁港内の釣りを制限することがあると呼びかけています。町の公式ページでは桟橋の禁止を確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://miyagi-bassturi.com/archives/4026", "https://turi-post.com/1207", "https://x.com/TownOnagawa/status/2027186924620804562"],
      sourceNote: "釣りサイト2つの記述です（2024年3月の現地情報ほか）。船会社にも同じ趣旨の案内がありますが、ページが開けず本文は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※女川港の観光桟橋・船着き場は釣り禁止との情報があります。桟橋では竿を出さないでください。町は、ごみや迷惑行為が続けば漁港内の釣りを制限することがあるとしています。女川駅前に再整備された桟橋公園。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 七ヶ浜町湊浜漁港
  "shichigahama-minatohama-port-a13": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図では、湊浜の海岸が仙台港区に入っています。東隣の松ヶ浜漁港も、関係者以外立入禁止と釣りサイトが伝えています。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/senndaikoukukannnaizu.pdf", "https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1"],
      confirmedAt: CONFIRMED,
    },
    description: "※湊浜は仙台塩釜港の区域に入り、県は港の中を釣り禁止としています。隣の松ヶ浜漁港も関係者以外立入禁止との情報があります。看板を確かめ、分からないときは釣りを控えてください。松島湾の入口に位置する湊浜漁港。",
    limitedAccess: true,
  },
  // 東松島市室浜漁港
  "higashimatsushima-murohama-port-a13": {
    fishingBan: {
      scope: "partial",
      reason: "室浜漁港は、堤防の先端と港内の突堤が立入禁止と、複数の釣りサイトが伝えています（2025年5月の現地情報ほか）。釣り禁止の漁港に挙げるサイトもあります。東松島市や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/1325", "https://uosoku.com/home/touhoku/miyagi/murohamag/", "https://prdse.net/oshika-nofishing/"],
      sourceNote: "釣りサイト3つの記述です（2025年5月の現地情報、2025年12月・2026年12月の更新）。東松島市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※室浜漁港は、堤防の先端と港内の突堤が立入禁止との情報があります（公式の公表は未確認）。柵や看板のある所には入らず、開いている場所でも漁業の作業を優先してください。奥松島の室浜漁港は穏やかな入り江。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 石巻市渡波漁港外堤防
  "ishinomaki-watanoha-outer-a13": {
    fishingBan: {
      scope: "partial",
      reason: "渡波漁港は、佐須側の堤防が金網などで閉じられて入れないと、釣りサイトが伝えています（2025年12月の情報）。工事のため港の多くが立入禁止とする別のサイトもあります。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/4696", "https://uosoku.com/home/touhoku/miyagi/watanohag/"],
      sourceNote: "釣りサイト2つの記述です（2025年12月の情報と更新）。宮城県・石巻市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※渡波漁港は、佐須側の堤防が封鎖されて立入禁止、港内も工事で入れない所が多いとの情報があります（公式の公表は未確認）。柵や看板のある所には入らないでください。渡波漁港の外堤防は石巻湾に面し潮通し良好。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 松島町磯崎漁港
  "matsushima-isozaki-port-a13": {
    fishingBan: {
      scope: "partial",
      reason: "磯崎漁港は釣り禁止になっていると、複数の釣りサイトが伝えています（2025年12月・2026年12月の更新）。漁港を管理する宮城県や松島町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1", "https://prdse.net/oshika-nofishing/"],
      sourceNote: "2つ以上の釣りサイト（2025年12月・2026年12月更新）の記述です。公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※磯崎漁港は釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。松島町磯崎にある、カキの養殖が盛んな漁港です。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 塩釜市浦戸桂島磯
  "shiogama-urato-katsurashima-rocky-a13": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。県の平面図（塩釜港区離島）では、桂島の桟橋・防波堤・護岸の一部が塩釜港区の施設として示されています。漁港の部分を釣り禁止とする公式の記載は見つかっていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※桂島の桟橋や防波堤のうち、仙台塩釜港（塩釜港区）に入る所は釣り禁止・立入禁止です（宮城県）。どこが港の区域かは、現地の看板か市営汽船・県の事務所で確かめてください。浦戸諸島の桂島は渡船で渡る磯釣りの楽園。クロダイやアイナメの大物が期待できる。",
  },
  // 七ヶ浜町花渕崎磯
  "shichigahama-hanabuchisaki-rocky-a13": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。花渕崎のすぐ北にある小浜港・花渕港と防波堤は塩釜港区に入ります。岬の磯そのものを禁止とする記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://www.pref.miyagi.jp/documents/36159/shiogamakoukukannnaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※花渕崎の北側にある小浜港・花渕港と防波堤は仙台塩釜港の中で、釣り禁止・立入禁止です（宮城県）。港や防波堤からは竿を出さず、磯でも現地の看板に従ってください。メバルやアイナメの型物が出る。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 志津川漁港
  "shizugawa-gyokou6": {
    fishingLimit: {
      label: "河口近くは9〜12月サケ釣り禁止",
      reason: "宮城県漁業調整規則により、八幡川・水尻川の河口の中心から半径1,000m以内の海では、9月1日から12月31日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/documents/25065/gyogyochoseikisoku_260109.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 小泉海岸
  "koizumi-kaigan6": {
    fishingLimit: {
      label: "河口近くは9〜12月サケ釣り禁止",
      reason: "宮城県漁業調整規則により、小泉川の河口の中心から半径1,000m以内の海では、9月1日から12月31日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/documents/25065/gyogyochoseikisoku_260109.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 蒲生干潟周辺
  "gamo-higata-e8": {
    fishingLimit: {
      label: "干潟の横断や保全区域への立入は控える",
      reason: "蒲生干潟自然再生協議会（問い合わせ先は宮城県自然保護課）は、利用ルールで、鳥などを守る重点保全区域への立ち入りを極力避けること、干潟を横断しないこと、車は駐車場にとめることを求めています。釣りを禁じる記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/documents/24185/riyouru-ruchuugoku.pdf", "https://tohoku.env.go.jp/blog/2025/05/page_00419.html"],
      confirmedAt: CONFIRMED,
    },
    description: "仙台港の南に広がる蒲生干潟は、野鳥の多い自然の残る場所です。ハゼやスズキの釣り場としても知られます。干潟を横断せず、重点保全区域にはできるだけ入らないよう、協議会が呼びかけています。現地の掲示板で区域を確かめ、外側の岸から静かに釣ってください。車は駐車場に止め、鳥が巣を作る春から夏は特に気をつけてください。",
  },
  // 東松島野蒜海岸
  "higashimatsushima-nobiru-e8": {
    fishingLimit: {
      label: "河口近くは9〜12月サケ釣り禁止",
      reason: "宮城県漁業調整規則により、鳴瀬川の河口の中心から半径1,000m以内の海では、9月1日から12月31日までサケを捕ることが禁止され、釣りも対象です。浜の東側が河口に近い所です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/documents/25065/gyogyochoseikisoku_260109.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 荒浜海岸サーフ
  "arahama-surf-miyagi-e8": {
    fishingLimit: {
      label: "河口近くは9〜12月サケ釣り禁止",
      reason: "宮城県漁業調整規則により、阿武隈川の河口の中心から半径1,000m以内の海では、9月1日から12月31日までサケを捕ることが禁止され、釣りも対象です。浜の北側が河口に近い所です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/documents/25065/gyogyochoseikisoku_260109.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 石巻市北上河口サーフ
  "ishinomaki-kitakami-surf-a13": {
    fishingLimit: {
      label: "河口近くは9〜12月サケ釣り禁止",
      reason: "宮城県漁業調整規則により、追波川（北上川の河口）の河口の中心から半径1,000m以内の海では、9月1日から12月31日までサケを捕ることが禁止され、釣りも対象です。ほかの魚の釣りを禁じる記載は見つかっていません。",
      sourceUrls: ["https://www.pref.miyagi.jp/documents/25065/gyogyochoseikisoku_260109.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
};
