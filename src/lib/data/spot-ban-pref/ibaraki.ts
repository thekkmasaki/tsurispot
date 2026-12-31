import type { PrefBanEntry } from "./types";

/** 茨城県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/ibaraki.md */
const CONFIRMED = "2026-12-31";

export const IBARAKI_ENTRIES: Record<string, PrefBanEntry> = {
  // 磯崎港
  "isozaki-kou": {
    fishingBan: {
      scope: "full",
      reason: "磯崎漁港は、2025年ごろから漁港の中に立ち入れなくなり、全面釣り禁止になっていると、複数の釣りサイトが伝えています。現地には、漁港内に立ち入らないよう求める看板があるとされます。管理者の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/ibaraki/isozaki/", "https://jpcmap.com/fishing/map/ibaraki/ibarakiko/isozaki-port"],
      sourceNote: "釣りサイト2つ（1つは2026年11月更新、もう1つは日付なし）の記述です。ひたちなか市や茨城県の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "ひたちなか市の、阿字ヶ浦の近くにある漁港です。漁港の中は立入禁止で、釣りもできないとの情報があります。現地には立ち入らないよう求める看板があるとされます。ここでの釣りは控えてください。釣りをするときは、漁港の外で立入禁止になっていない場所を選び、現地の看板を確かめてください。",
  },
  // 磯崎漁港
  "isozaki-gyokou6": {
    fishingBan: {
      scope: "full",
      reason: "磯崎漁港は、2025年ごろから漁港の中に立ち入れなくなり、全面釣り禁止になっていると、複数の釣りサイトが伝えています。現地には、漁港内に立ち入らないよう求める看板があるとされます。管理者の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kanto/ibaraki/isozaki/", "https://jpcmap.com/fishing/map/ibaraki/ibarakiko/isozaki-port"],
      sourceNote: "釣りサイト2つ（1つは2026年11月更新、もう1つは日付なし）の記述です。ひたちなか市や茨城県の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "ひたちなか市の、阿字ヶ浦の近くにある漁港です。漁港の中は立入禁止で、釣りもできないとの情報があります。現地には立ち入らないよう求める看板があるとされます。ここでの釣りは控えてください。釣りをするときは、漁港の外で立入禁止になっていない場所を選び、現地の看板を確かめてください。",
  },
  // 大洗磯前海岸
  "oarai-isozen-coast": {
    fishingBan: {
      scope: "partial",
      reason: "大洗磯前神社は、「神磯の鳥居」が立つ岩場（神磯）を、足を踏み入れてはいけない神聖な場所（禁足地）としています。この岩場には入れないため、釣りもできません。周りの磯での釣りを禁じる案内は見つかっていません。",
      sourceUrls: ["https://www.oarai-isosakijinja.net/keidai/kamiiso/"],
      confirmedAt: CONFIRMED,
    },
    description: "※「神磯の鳥居」が立つ岩場は、大洗磯前神社が禁足地（立入禁止）としていて入れません。釣りは鳥居の岩場から離れた磯で、柵や看板、高波に注意してください。大洗町にある、海の中に立つ鳥居で知られる磯です。",
  },
  // 神栖市波崎海岸サーフ
  "kamisu-hasaki-surf": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の河川課は、大洗町から神栖市まで続く鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）の周辺を立入禁止、遊泳禁止としています。突堤から離れた砂浜での釣りを禁じる案内は見つかっていません。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html", "https://www.pref.ibaraki.jp/doboku/kasen/coast/documents/headland_pamphlet.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）とその周辺は立入禁止です（茨城県）。釣りは突堤から離れた砂浜でしてください。波崎海岸はヒラメ・マゴチが狙えるフラットフィッシュ天国のサーフ。",
  },
  // 鹿島灘海岸サーフ（大竹海岸）
  "kashimanada-ohtake-surf": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の河川課は、大洗町から神栖市まで続く鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）の周辺を立入禁止、遊泳禁止としています。突堤から離れた砂浜での釣りを禁じる案内は見つかっていません。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html", "https://www.pref.ibaraki.jp/doboku/kasen/coast/documents/headland_pamphlet.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）とその周辺は立入禁止です（茨城県）。釣りは突堤から離れた砂浜でしてください。秋〜冬はルアーでヒラメ、初夏〜秋はキスの投げ釣りやマゴチが狙える。",
  },
  // 鹿島灘・下津海岸
  "kashimanada-shimotsu-a11": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の河川課は、大洗町から神栖市まで続く鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）の周辺を立入禁止、遊泳禁止としています。突堤から離れた砂浜での釣りを禁じる案内は見つかっていません。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html", "https://www.pref.ibaraki.jp/doboku/kasen/coast/documents/headland_pamphlet.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）とその周辺は立入禁止です（茨城県）。釣りは突堤から離れた砂浜でしてください。鹿行エリアの広い砂浜でヒラメやマゴチのルアーフィッシングが盛ん。秋冬はカレイの投げ釣りも実績が高い。",
  },
  // 鹿島灘・須田浜海岸
  "kashimanada-sudahama-a12": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の河川課は、大洗町から神栖市まで続く鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）の周辺を立入禁止、遊泳禁止としています。突堤から離れた砂浜での釣りを禁じる案内は見つかっていません。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html", "https://www.pref.ibaraki.jp/doboku/kasen/coast/documents/headland_pamphlet.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）とその周辺は立入禁止です（茨城県）。釣りは突堤から離れた砂浜でしてください。広大なサーフが広がるポイントで、ヒラメやマゴチのフラットフィッシュゲームが楽しめる。秋冬はキスの投げ釣りにも好適。",
  },
  // 大竹海岸・鉾田エリア
  "otake-kaigan-hokota-a12": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の河川課は、大洗町から神栖市まで続く鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）の周辺を立入禁止、遊泳禁止としています。突堤から離れた砂浜での釣りを禁じる案内は見つかっていません。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html", "https://www.pref.ibaraki.jp/doboku/kasen/coast/documents/headland_pamphlet.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）とその周辺は立入禁止です（茨城県）。釣りは突堤から離れた砂浜でしてください。大竹海岸はルアーのヒラメ・シーバスが狙える鉾田のサーフ。春〜初夏と秋にヒラメの実績が高く、波打ち際の投げ釣りではキスも楽しめる。",
  },
  // 鉾田・大竹海岸南側サーフ
  "hokota-otake-south-surf-a13": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の河川課は、大洗町から神栖市まで続く鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）の周辺を立入禁止、遊泳禁止としています。突堤から離れた砂浜での釣りを禁じる案内は見つかっていません。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html", "https://www.pref.ibaraki.jp/doboku/kasen/coast/documents/headland_pamphlet.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※鹿島灘の海岸で、砂浜から沖へ伸びる突堤（ヘッドランド）とその周辺は立入禁止です（茨城県）。釣りは突堤から離れた砂浜でしてください。大竹海岸の南側サーフは、ヒラメのルアー釣りとシロギスの投げ釣りが釣果の柱。ヒラメは秋から冬（9〜2月）が最盛期で、朝マヅメの回遊を狙う。シロギスは初夏から秋（5〜10月）に投げ釣りで数が出る。海岸沿いに駐車スペースがある無料のサーフだが、トイレやコンビニはないため事前の準備が必要。潮の流れを読んで立ち位置を決めたい中級者向けの砂浜。",
  },
  // 鹿島港魚釣園
  "kashima-port-fishing-park": {
    fishingLimit: {
      label: "利用時間は日中だけ（夜は閉園）",
      forbidden: ["night"],
      reason: "茨城県は、鹿島港で釣りができるのは魚釣園だけと案内しています。魚釣園の利用時間は5月から10月が7時から19時、11月から4月が8時から17時で、夜は利用できません。園の外の防波堤や岸壁は立入禁止です。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kako/tsuri.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
