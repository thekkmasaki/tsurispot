import type { PrefBanEntry } from "./types";

/** 香川県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/kagawa.md */
const CONFIRMED = "2026-12-31";

export const KAGAWA_ENTRIES: Record<string, PrefBanEntry> = {
  // 高松港玉藻公園前
  "takamatsu-tamamo-park": {
    fishingBan: {
      scope: "partial",
      reason: "香川県の高松港管理事務所は、船の安全確保などのため、サンポート高松に魚釣りを禁止する区域を設けています。県の図では、玉藻防波堤の付け根からフェリー乗り場、客船乗り場までの岸壁と桟橋が対象です。",
      sourceUrls: ["https://www.pref.kagawa.lg.jp/takamatsukokanri/port_takamatsu/kisou2nd3rd.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※玉藻公園の前にあたるフェリー乗り場、客船乗り場まわりの岸壁と桟橋は釣り禁止です（香川県）。釣りの前に、県のページの図と現地の表示で禁止区域を必ず確かめてください。JR高松駅から徒歩約10分。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
  },
  // 坂出港番の州
  "sakaide-bannosu": {
    fishingBan: {
      scope: "partial",
      reason: "坂出市は、坂出港のうち国際航海船舶が使う埠頭や岸壁について、船の接岸中は、あらかじめ認められた人や車以外の立入を制限しています。番の州地区では、石油会社や化学会社の桟橋が国際埠頭施設です。",
      sourceUrls: ["https://www.city.sakaide.lg.jp/soshiki/kouwanka/sea-zone-security.html", "https://www.mlit.go.jp/common/001269523.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※番の州地区の南東側に並ぶ石油・化学会社の桟橋と岸壁は、外航船の接岸中は立入禁止です（坂出市）。工場の敷地にも入れません。番の州公園や瀬戸大橋記念公園の側は、市の図の区域に入っていません。香川県坂出市番の州町10-8にある場所です。",
    limitedAccess: true,
  },
  // 高松市サンポート高松護岸
  "takamatsu-sunport-gokan": {
    fishingBan: {
      scope: "partial",
      reason: "香川県の高松港管理事務所は、船の安全確保などのため、サンポート高松に魚釣りを禁止する区域を設けています。県の図では、玉藻防波堤の付け根からフェリー乗り場、客船乗り場までの岸壁と桟橋が対象です。",
      sourceUrls: ["https://www.pref.kagawa.lg.jp/takamatsukokanri/port_takamatsu/kisou2nd3rd.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※サンポート高松では、フェリー乗り場、客船乗り場まわりの岸壁と桟橋が釣り禁止です（香川県）。県の図では西側の護岸は禁止区域に入っていません。竿を出す前に図と現地の表示を確かめてください。高松市のサンポート高松護岸。JR高松駅直結の都市型ウォーターフロントで、仕事帰りに立ち寄れるアーバンフィッシングスポット。",
  },
  // 坂出港林田防波堤
  "sakaide-hayashida-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "坂出市は、坂出港のうち国際航海船舶が使う埠頭や岸壁について、船の接岸中は、あらかじめ認められた人や車以外の立入を制限しています。林田地区では、北側に並ぶ林田A号岸壁と全農岸壁が国際埠頭施設です。",
      sourceUrls: ["https://www.city.sakaide.lg.jp/soshiki/kouwanka/sea-zone-security.html", "https://www.mlit.go.jp/common/001269523.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※林田地区の北側にある林田A号岸壁と全農岸壁は、外航船の接岸中は立入禁止です（坂出市）。対象は北側の岸壁です。フェンスやゲートが閉まっている所には入らず、現地の看板で範囲を確かめてください。坂出市の林田防波堤。",
    limitedAccess: true,
  },
  // 仁尾マリーナ護岸
  "nio-marina-gokan": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場案内サイト2つが、仁尾マリーナの内側は釣り禁止と伝えています。釣りができるとされているのは、マリーナの外側の波止です。マリーナや三豊市の公式の案内は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://goofish.jp/spot/kagawa/mitoyo/nio-marina.php", "http://fishing-memo.com/archives/752"],
      sourceNote: "釣り場案内サイト2つの記述(1つは2021年5月、もう1つは日付なし)。公式は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※仁尾マリーナの内側は釣り禁止との情報があります。係留中の船のそばや桟橋には入らないでください。外側の波止で釣る前に、現地の看板で範囲を確かめてください。三豊市仁尾のマリーナ護岸。紫雲出山を背景にした美しいマリーナで、キスの投げ釣りやチヌ釣りが楽しめる。父母ヶ浜（日本のウユニ塩湖）にも近い。",
  },
  // 坂出市・林田港堤防
  "sakaide-hayashida-kou": {
    fishingBan: {
      scope: "partial",
      reason: "坂出市は、坂出港のうち国際航海船舶が使う埠頭や岸壁について、船の接岸中は、あらかじめ認められた人や車以外の立入を制限しています。林田地区では、北側に並ぶ林田A号岸壁と全農岸壁が国際埠頭施設です。",
      sourceUrls: ["https://www.city.sakaide.lg.jp/soshiki/kouwanka/sea-zone-security.html", "https://www.mlit.go.jp/common/001269523.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※林田地区の北側にある林田A号岸壁と全農岸壁は、外航船の接岸中は立入禁止です（坂出市）。対象は北側の岸壁です。フェンスやゲートが閉まっている所には入らず、現地の看板で範囲を確かめてください。瀬戸大橋のたもとに位置する林田港の堤防。",
    limitedAccess: true,
  },
  // 白方漁港
  "shirakata-gyokou-kagawa": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場案内サイトによると、白方漁港の西波止の先端は、フェンスがあり立入禁止です。漁港を管理する町や県の公式の案内では、確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba1/kagawasirakatagyokou.html", "https://www.turi-portal.com/matome/tsuri-kinshi/kagawa"],
      sourceNote: "釣り場案内サイト2つの記述(禁止の日付なし)。公式は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※西波止の先端は、フェンスがあり立入禁止との情報があります。公式では確認できていないため、範囲は現地の看板で確かめ、柵の先には入らないでください。坂出市の海岸沿いにある小さな漁港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 東かがわ・引田港
  "hiketa-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場のまとめサイトによると、引田港の北波止はフェンスが設けられ、釣り禁止になっています（2024年9〜10月の記述）。東側の長い波止の禁止は見つかっていません。市や県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-portal.com/matome/tsuri-kinshi/kagawa"],
      sourceNote: "釣り場まとめサイトの記述(2024年9〜10月の現地取材記事の引用)。元の記事と公式は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※引田港の北波止は、フェンスが設けられ釣り禁止との情報があります。公式では確認できていないため、範囲は現地の看板で確かめ、柵の先には入らないでください。東かがわ市引田の港。ハマチ養殖発祥の地として知られる。港周辺は魚影が濃く、チヌやアジの釣りが盛ん。歴史ある港町の風情も楽しめる。",
  },
  // 高松港・サンポート
  "takamatsu-sunport-c8": {
    fishingBan: {
      scope: "partial",
      reason: "香川県の高松港管理事務所は、船の安全確保などのため、サンポート高松に魚釣りを禁止する区域を設けています。県の図では、玉藻防波堤の付け根からフェリー乗り場、客船乗り場までの岸壁と桟橋が対象です。",
      sourceUrls: ["https://www.pref.kagawa.lg.jp/takamatsukokanri/port_takamatsu/kisou2nd3rd.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※サンポート高松では、フェリー乗り場、客船乗り場まわりの岸壁と桟橋が釣り禁止です（香川県）。県の図では西側の護岸は禁止区域に入っていません。竿を出す前に図と現地の表示を確かめてください。高松市の玄関口であるサンポート周辺の護岸。",
  },
  // 高松港朝日埠頭
  "kagawa-takamatsu-asahi-futo-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "香川県は高松港で、国際航海船舶が使う埠頭にフェンスやゲートで制限区域を設け、関係者以外の立入を禁止しています。朝日地区では、コンテナターミナルと水深12m、10m、7.5mの各岸壁が国際埠頭施設です。",
      sourceUrls: ["https://www.pref.kagawa.lg.jp/shakaikiban/kuko-kowan/1008750/1008801/1008822.html", "https://www.mlit.go.jp/common/001269504.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※朝日地区のコンテナターミナルと大型船用の岸壁は、関係者以外立入禁止の制限区域です（香川県）。フェンスやゲートの中では釣りができません。範囲は県のページの図と現地の表示で確かめてください。高松港の東側、朝日町の埠頭一帯。常夜灯まわりは夜にメバルやアジが寄り、夏から秋にはタチウオやマダコも上がる。水深はそこそこあり、コンテナ作業エリアには立ち入らない配慮が必要。",
    limitedAccess: true,
  },
  // 荘内半島・箱漁港
  "shonai-hako-gyokou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "地元のNPOが詫間漁協箱浦支部の協力で作った海遊びの手引きによると、漁協事務所の脇の桟橋と係留中の船は、一般の人は立入禁止です。海岸近くの駐車場は漁業者の作業場所のため、駐車禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://fields.canpan.info/report/download?id=42318", "https://tsuriba.info/spot/945"],
      sourceNote: "NPO法人が漁協の協力で作った手引き(2022年ごろ)と、釣り場サイトの2015年の書き込み。市や県の公式は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※漁協事務所の脇の桟橋は一般の人の立入禁止です。海岸近くの駐車場も、漁業者の作業場所のため駐車できません。奥の波止も関係者以外立入禁止との情報があるため、現地の看板で確かめてください。三豊市の荘内半島にある漁港。",
    limitedAccess: true,
  },
  // 宇多津臨海公園
  "utazu-rinkai-kouen-a11": {
    fishingBan: {
      scope: "partial",
      reason: "釣り場案内サイトによると、うたづ臨海公園の東側の護岸は立入禁止です。駐車場は夜間に閉まるとも書かれています。宇多津町の公園のページには、釣りについての記載がありません。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba1/kagawautadurinnkaikouenn.html", "https://www.turi-portal.com/matome/tsuri-kinshi/kagawa"],
      sourceNote: "釣り場案内サイト2つの記述(どちらも禁止の日付なし)。宇多津町の公式ページでは確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※公園の東側の護岸は立入禁止との情報があります。町の公式ページでは確認できていないため、範囲は現地の看板で確かめてください。駐車場は夜間に閉まるとされています。宇多津町の瀬戸大橋近くの海浜公園。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 番の州護岸
  "bannosu-gogan-a11": {
    fishingBan: {
      scope: "partial",
      reason: "坂出市は、坂出港のうち国際航海船舶が使う埠頭や岸壁について、船の接岸中は、あらかじめ認められた人や車以外の立入を制限しています。番の州地区では、石油会社や化学会社の桟橋が国際埠頭施設です。",
      sourceUrls: ["https://www.city.sakaide.lg.jp/soshiki/kouwanka/sea-zone-security.html", "https://www.mlit.go.jp/common/001269523.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※番の州地区の南東側に並ぶ石油・化学会社の桟橋と岸壁は、外航船の接岸中は立入禁止です（坂出市）。工場の敷地にも入れません。番の州公園や瀬戸大橋記念公園の側は、市の図の区域に入っていません。坂出市の番の州臨海工業地帯に隣接する護岸。",
    limitedAccess: true,
  },
  // 林田港
  "hayashida-kou-sakaide-a13": {
    fishingBan: {
      scope: "partial",
      reason: "坂出市は、坂出港のうち国際航海船舶が使う埠頭や岸壁について、船の接岸中は、あらかじめ認められた人や車以外の立入を制限しています。林田地区では、北側に並ぶ林田A号岸壁と全農岸壁が国際埠頭施設です。",
      sourceUrls: ["https://www.city.sakaide.lg.jp/soshiki/kouwanka/sea-zone-security.html", "https://www.mlit.go.jp/common/001269523.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※林田地区の北側にある林田A号岸壁と全農岸壁は、外航船の接岸中は立入禁止です（坂出市）。対象は北側の岸壁です。フェンスやゲートが閉まっている所には入らず、現地の看板で範囲を確かめてください。坂出市の瀬戸大橋近くにある港で潮流が速い。",
    limitedAccess: true,
  },
};
