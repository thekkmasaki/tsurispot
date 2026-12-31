import type { PrefBanEntry } from "./types";

/** 高知県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/kochi.md */
const CONFIRMED = "2026-12-31";

export const KOCHI_ENTRIES: Record<string, PrefBanEntry> = {
  // 安芸港
  "aki-port": {
    fishingBan: {
      scope: "partial",
      reason: "高知県の公式サイトは、安芸漁港の東波止の先端部は立入禁止だと案内しています。釣りサイトも、東波止は途中にフェンスがあり、その先へは入れないと伝えています。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.kochike.jp/column/184923/", "https://s.turihiroba.com/turiba2/kochiakigyokou.html", "https://uosoku.com/home/sikoku/kochi/akiko/"],
      confirmedAt: CONFIRMED,
    },
    description: "※安芸漁港の東波止は、先端部が立入禁止です（高知県の公式サイト）。途中にフェンスがあるので、その先へは入らないでください。釣りは手前までにし、現地の看板を確かめてください。高知県東部の港。野良時計や岩崎弥太郎の生家で有名。",
  },
  // 中土佐町久礼漁港
  "nakatosa-kure-port": {
    fishingBan: {
      scope: "partial",
      reason: "久礼漁港では、カツオなどの水揚げや荷さばきの妨げになるとして、付近での駐車と釣りを控えるよう求める看板が、中土佐町と漁港の連名で立てられたと、2025年11月の個人の記事が伝えています。",
      basis: "unofficial",
      sourceUrls: ["https://note.com/michio_mayer65/n/na84048bbcc4e"],
      sourceNote: "個人の記事1件（2025年11月1日付、看板の写真と文面あり）。看板は中土佐町と久礼漁港の連名とされるが、町の公式ページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※久礼漁港の岸壁（漁協の施設や道の駅なかとさの前のあたり）は、看板で釣り禁止になったとの情報があります（2025年11月）。範囲は現地の看板で確かめ、岸壁での釣りと駐車は控えてください。カツオの一本釣りで名高い久礼の漁港。大正町市場で新鮮なカツオが味わえる。",
    limitedAccess: true,
  },
  // 桂浜
  "katsura-hama-w6": {
    fishingBan: {
      scope: "partial",
      reason: "桂浜公園の公式サイトは、園内の注意事項で、利用者の安全確保と公園管理のため、園内での釣り行為を控えるよう求めています。高知市も、公園内の波打ち際には絶対に近づかないよう案内しています。",
      sourceUrls: ["https://katsurahama-park.com/attention/", "https://www.city.kochi.kochi.jp/site/kanko/katsurahamakouen.html", "https://www.turi-portal.com/teibo/23"],
      confirmedAt: CONFIRMED,
    },
    description: "※桂浜公園の園内での釣りは、公園の公式の注意事項で控えるよう求められています。桂浜の突堤は立入禁止・釣り禁止との情報があります。園内では釣りをせず、波打ち際にも近づかないでください。太平洋に面した砂浜と磯が混在する景勝地。サーフからのキス釣りや磯場でのグレ狙いが楽しめる。遊泳禁止のため釣りには好都合。",
    limitedAccess: true,
  },
  // 安芸市・安芸漁港
  "aki-aki-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "高知県の公式サイトは、安芸漁港の東波止の先端部は立入禁止だと案内しています。釣りサイトも、東波止は途中にフェンスがあり、その先へは入れないと伝えています。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.kochike.jp/column/184923/", "https://s.turihiroba.com/turiba2/kochiakigyokou.html", "https://uosoku.com/home/sikoku/kochi/akiko/"],
      confirmedAt: CONFIRMED,
    },
    description: "※安芸漁港の東波止は、先端部が立入禁止です（高知県の公式サイト）。途中にフェンスがあるので、その先へは入らないでください。釣りは手前までにし、現地の看板を確かめてください。",
  },
  // 中土佐町・久礼港堤防
  "nakatosa-kure-kou-teihou": {
    fishingBan: {
      scope: "partial",
      reason: "久礼の港では、カツオなどの水揚げや荷さばきの妨げになるとして、付近での駐車と釣りを控えるよう求める看板が、中土佐町と漁港の連名で立てられたと、2025年11月の個人の記事が伝えています。",
      basis: "unofficial",
      sourceUrls: ["https://note.com/michio_mayer65/n/na84048bbcc4e"],
      sourceNote: "個人の記事1件（2025年11月1日付、看板の写真と文面あり）。看板は中土佐町と久礼漁港の連名とされるが、町の公式ページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※久礼の港の岸壁（漁協の施設や道の駅なかとさの前のあたり）は、看板で釣り禁止になったとの情報があります（2025年11月）。堤防も対象かは分かっていません。現地の看板で確かめてください。高知県中西部の久礼港。",
  },
  // 高知市・桂浜東側磯
  "kochi-katsurahama-higashi-iso": {
    fishingBan: {
      scope: "partial",
      reason: "桂浜公園の公式サイトは、園内の注意事項で、利用者の安全確保と公園管理のため、園内での釣り行為を控えるよう求めています。高知市も、公園内の波打ち際には絶対に近づかないよう案内しています。",
      sourceUrls: ["https://katsurahama-park.com/attention/", "https://www.city.kochi.kochi.jp/site/kanko/katsurahamakouen.html", "https://www.turi-portal.com/teibo/23"],
      confirmedAt: CONFIRMED,
    },
    description: "※桂浜公園の園内での釣りは、公園の公式の注意事項で控えるよう求められています。桂浜の突堤は立入禁止との情報もあります。園内にあたる磯では釣りをせず、範囲は公園管理事務所で確かめてください。坂本龍馬像で有名な桂浜の東側に広がる地磯で、太平洋の荒波が打ち寄せるダイナミックな磯釣りポイント。10月〜5月は朝マヅメのフカセ釣りで良型のメジナが本命となり、5月〜10月には石鯛釣りでイシダイの大物も期待できる。クロダイも4月〜11月にフカセ釣りで狙える。潮通しがよく大物実績が高い一方、断崖の足場は険しく上級者向け。桂浜駐車場（有料400円）に車を停め徒歩約15分でアクセスでき、トイレも利用できる。高知市中心部から車で約30分。",
    limitedAccess: true,
  },
  // 香南市・手結港
  "tei-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "手結港の東波止は、途中にフェンスが付けられ、先端は立入禁止になっていると、釣りサイト2件が伝えています。高知県や香南市の公式の案内は確認できていません。港の全体を禁止するものではありません。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba2/kochiteikou.html", "https://tsuriba.info/spot/1304"],
      sourceNote: "釣りサイト2件（1件は日付なし、もう1件は2020年1月の投稿）。高知県・香南市の公式の案内は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※手結港の東側の長い波止は、途中のフェンスから先が立入禁止との情報があります。フェンスの先へは入らず、赤灯の内側や港内など手前で釣りをしてください。範囲は現地の看板で確かめてください。手結港はアジ・キス・クロダイが狙える高知・香南市の漁港。日本最古の掘り込み港として知られ、可動橋が名物です。5〜11月はサビキ釣りで夕マヅメのアジ、5〜9月は投げ釣りでキス、初夏から秋はエギングでアオリイカが狙えます。",
    limitedAccess: true,
  },
  // 安芸漁港堤防
  "aki-teihou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "高知県の公式サイトは、安芸漁港の東波止の先端部は立入禁止だと案内しています。釣りサイトも、東波止は途中にフェンスがあり、その先へは入れないと伝えています。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.kochike.jp/column/184923/", "https://s.turihiroba.com/turiba2/kochiakigyokou.html", "https://uosoku.com/home/sikoku/kochi/akiko/"],
      confirmedAt: CONFIRMED,
    },
    description: "※安芸漁港の東波止は、先端部が立入禁止です（高知県の公式サイト）。途中にフェンスがあるので、その先へは入らないでください。釣りは手前までにし、現地の看板を確かめてください。安芸市の太平洋に面した漁港堤防。外向きではショアジギングでソウダガツオやブリの回遊を狙い、内向きではサビキが安定する。",
  },
  // 上川口漁港
  "kamikawaguchi-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "上川口港の西側の波止は立入禁止になっていると、釣りサイト2件が伝えています。高知県や黒潮町の公式の案内は確認できていません。港の全体を禁止するものではありません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/sikoku/kochi/kamikawagk/", "https://s.turihiroba.com/turiba2/kochisimanntosikurosiocyou.html"],
      sourceNote: "釣りサイト2件（日付の記載なし、2026年12月に確認）。高知県・黒潮町の公式の案内は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※上川口の港の西波止は、立入禁止との情報があります。西側の波止には入らないでください。ほかの場所でも、柵や看板のある所には入らず、現地の表示を確かめてください。黒潮町の太平洋に面した漁港。",
  },
  // 海上釣堀 幸丸
  "kochi-susaki-kaijo-tsuribori-sachimaru": {
    fishingLimit: {
      label: "まき餌・ルアー・サビキは禁止",
      forbidden: ["chum", "lure"],
      reason: "海上釣堀の幸丸では、まき餌、ルアー、サビキ、2本針の仕掛けが禁止だと、施設の案内を紹介する釣りサイトが伝えています。施設の公式サイトは開けず、直接は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://hama-angler.com/archives/38436"],
      sourceNote: "釣りサイト1件（2026年、施設の特集ページとQ＆Aの引用）。施設の公式サイトは開けず、直接は確認できていない",
      confirmedAt: CONFIRMED,
    },
  },
};
