import type { PrefBanEntry } from "./types";

/** 熊本県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/kumamoto.md */
const CONFIRMED = "2026-12-31";

export const KUMAMOTO_ENTRIES: Record<string, PrefBanEntry> = {
  // 天草下田港
  "amakusa-shimoda-port": {
    fishingBan: {
      scope: "partial",
      reason: "下田漁港は、外側の赤灯の波止が立入禁止・魚釣り禁止で、内側の2本の波止が釣り場になっているとの情報があります。別の釣りサイトにも、片側の波止が釣り禁止と書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba4/kumamotosimodagyokou.html", "https://uosoku.com/home/kyuu/kumamoto/shimodk/"],
      sourceNote: "釣りサイト2つの記述（1つは現地の写真つき、もう1つは2025年12月に更新）。漁港の管理者の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※下田漁港の赤灯の波止は、立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵や看板の先には入らないでください。天草諸島の下田温泉近くの港。東シナ海に面し、マダイやアオリイカの好漁場。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 天草・鬼池港
  "amakusa-oniike": {
    fishingBan: {
      scope: "partial",
      reason: "鬼池港は、北側の岸壁にある砂置き場が立入禁止で、東の角や手前のテトラだけで釣りができるとの情報があります。別の釣りサイトにも、港内に立入禁止の部分があると書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba3/kumamotooniikekou.html", "https://uosoku.com/home/kyuu/kumamoto/oniike/"],
      sourceNote: "釣りサイト2つの記述（掲載日の記載なし、1つは2025年12月以降に更新）。港の管理者の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※鬼池港では、北側の岸壁の砂置き場が立入禁止との情報があります。フェリー乗り場の周りも含め、範囲は現地の看板で確かめてください。フェリー乗り場の駐車場とトイレを利用でき入場無料。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 熊本港堤防
  "kumamoto-port-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "熊本港では、南側の岸壁へ渡る橋が17時30分から翌朝7時まで関係者以外立入禁止で、堤防にも立入禁止の掲示があるとの情報があります。港へ入る県道は、21時から翌3時まで二輪車（原付を除く）が通行止めです。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.kumamoto.jp/site/police/200413.html", "https://k.turihiroba.com/turiba3/kumamotokumamotosinnkou.html", "https://uosoku.com/home/kyuu/kumamoto/kuma/"],
      sourceNote: "立入禁止は釣りサイト2つの記述（橋の入口の看板の写真つき、日付なし）。二輪車の通行止めは熊本県警の案内（2024年4月1日から）。",
      confirmedAt: CONFIRMED,
    },
    description: "※熊本港の南側の岸壁へ渡る橋は、17時30分から翌朝7時まで立入禁止との情報があります。夜は中に残らず、堤防も現地の看板で確かめてください。熊本市西区の熊本港。有明海に注ぐ白川の影響を受けた豊かな漁場で、ハゼや有明海固有種の釣りが楽しめる。",
  },
  // 牛深港堤防
  "ushibuka-port-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "牛深の港では、漁港の中に立入禁止・釣り禁止の場所があるとの情報が、複数の釣りサイトにあります。どの岸壁や堤防が対象かは書かれていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.tsuri-no-hito.com/entry/2020/09/23/172755", "https://tsuriyoho.com/port/amakusa-ushibuka"],
      sourceNote: "釣りサイト2つの記述（1つは2020年公開で2024年版として掲載、もう1つは2026年版）。天草市や県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※牛深の港には、立入禁止・釣り禁止の場所があるとの情報があります。船の給油所や漁業の作業場を避け、範囲は現地の看板で確かめてください。天草最南端の牛深港。東シナ海の黒潮の影響を受けた暖かい海域で、年間を通して多彩な魚種が楽しめる。",
  },
  // 八代港堤防
  "yatsushiro-port-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "くまモンポート八代は、2026年の地震で傷んだ場所への立入りが制限されています。ほかの外港でも、セメント工場の前が釣り禁止、くまモンポート側の岸壁が立入禁止との情報があります。",
      basis: "unofficial",
      sourceUrls: ["https://kumamonport8246.com/", "https://www.qsr.mlit.go.jp/content/000002977.pdf", "https://tsuriba.info/spot/1573", "https://uosoku.com/home/kyuu/kumamoto/yasio/", "https://uosoku.com/home/kyuu/kumamoto/yanai/"],
      sourceNote: "くまモンポートの立入制限は公式サイト（2026年10月30日）。釣り禁止・立入禁止の岸壁は釣りサイト2つの投稿（2017年と2020年）で、県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※八代港は地震で岸壁が傷み、くまモンポートの一部は立入りが制限されています。内港・外港にも立入禁止・釣り禁止の場所があるとの情報があるので、現地の看板に従ってください。八代市の港湾堤防。八代海（不知火海）に面し、独特の内海環境でコノシロやカレイが豊富に釣れる。",
  },
  // 牛深港
  "ushibuka-port": {
    fishingBan: {
      scope: "partial",
      reason: "牛深の港では、漁港の中に立入禁止・釣り禁止の場所があるとの情報が、複数の釣りサイトにあります。どの岸壁や堤防が対象かは書かれていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.tsuri-no-hito.com/entry/2020/09/23/172755", "https://tsuriyoho.com/port/amakusa-ushibuka"],
      sourceNote: "釣りサイト2つの記述（1つは2020年公開で2024年版として掲載、もう1つは2026年版）。天草市や県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※牛深の港には、立入禁止・釣り禁止の場所があるとの情報があります。船の給油所や漁業の作業場を避け、範囲は現地の看板で確かめてください。天草諸島最南端に位置する熊本県下最大級の漁港。古くから漁業の街として栄え、魚影の濃さは九州でもトップクラス。",
  },
  // 樋合新港
  "hiai-shinko": {
    fishingBan: {
      scope: "partial",
      reason: "上天草市が発行する釣りガイドの樋合新港の地図では、係留所の付近が「釣り禁止」と示されています。樋合新港そのものは釣り場として紹介されています。",
      sourceUrls: ["https://kami-amakusa.jp/wp-content/themes/gamma/library/images/fishing.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※樋合新港の係留所の付近は釣り禁止です。船が着いている所では竿を出さず、範囲は現地の看板で確かめてください。上天草市の樋合島南端にあり、天草五橋の3号橋から5号橋を望むロケーション。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 合津港
  "aitsu-port": {
    fishingBan: {
      scope: "partial",
      reason: "上天草市が発行する釣りガイドの合津港の地図では、係留所の付近が「釣り禁止」と示されています。合津港そのものは釣り場として紹介されています。",
      sourceUrls: ["https://kami-amakusa.jp/wp-content/themes/gamma/library/images/fishing.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※合津港の係留所の付近は釣り禁止です。船が着いている所では竿を出さず、範囲は現地の看板で確かめてください。熊本県上天草市松島町合津7913-11にある場所です。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 八代港
  "yatsushiro-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "くまモンポート八代は、2026年の地震で傷んだ場所への立入りが制限されています。ほかの外港でも、セメント工場の前が釣り禁止、くまモンポート側の岸壁が立入禁止との情報があります。",
      basis: "unofficial",
      sourceUrls: ["https://kumamonport8246.com/", "https://www.qsr.mlit.go.jp/content/000002977.pdf", "https://tsuriba.info/spot/1573", "https://uosoku.com/home/kyuu/kumamoto/yasio/"],
      sourceNote: "くまモンポートの立入制限は公式サイト（2026年10月30日）。釣り禁止・立入禁止の岸壁は釣りサイト2つの投稿（2017年と2020年）で、県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※くまモンポート八代には、地震の被害で立入りが制限されている場所があります。外港の工場前などは釣り禁止・立入禁止との情報もあるので、現地の看板に従ってください。八代市の港。干満差が大きく潮位を確認しての釣行が必要。",
  },
  // 熊本新港
  "kumamoto-shinkou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "熊本港では、南側の岸壁へ渡る橋が17時30分から翌朝7時まで関係者以外立入禁止で、堤防にも立入禁止の掲示があるとの情報があります。港へ入る県道は、21時から翌3時まで二輪車（原付を除く）が通行止めです。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.kumamoto.jp/site/police/200413.html", "https://k.turihiroba.com/turiba3/kumamotokumamotosinnkou.html", "https://uosoku.com/home/kyuu/kumamoto/kuma/"],
      sourceNote: "立入禁止は釣りサイト2つの記述（橋の入口の看板の写真つき、日付なし）。二輪車の通行止めは熊本県警の案内（2024年4月1日から）。",
      confirmedAt: CONFIRMED,
    },
    description: "※熊本港の南側の岸壁へ渡る橋は、17時30分から翌朝7時まで立入禁止との情報があります。夜は中に残らず、堤防も現地の看板で確かめてください。熊本市西区の新港。ごみは持ち帰り、車は決められた場所に止めてください。",
  },
  // 八代外港
  "yatsushiro-gaiko": {
    fishingBan: {
      scope: "partial",
      reason: "くまモンポート八代は、2026年の地震で傷んだ場所への立入りが制限されています。ほかの外港でも、セメント工場の前が釣り禁止、くまモンポート側の岸壁が立入禁止との情報があります。",
      basis: "unofficial",
      sourceUrls: ["https://kumamonport8246.com/", "https://www.qsr.mlit.go.jp/content/000002977.pdf", "https://tsuriba.info/spot/1573", "https://uosoku.com/home/kyuu/kumamoto/yasio/"],
      sourceNote: "くまモンポートの立入制限は公式サイト（2026年10月30日）。釣り禁止・立入禁止の岸壁は釣りサイト2つの投稿（2017年と2020年）で、県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※くまモンポート八代には、地震の被害で立入りが制限されている場所があります。外港の工場前などは釣り禁止・立入禁止との情報もあるので、現地の看板に従ってください。熊本県八代市港町にある場所です。入れる場所でも、作業中の人や船を優先してください。",
  },
  // 水俣港
  "minamata-kou": {
    fishingBan: {
      scope: "partial",
      reason: "水俣港では、南側の岸壁の一部に立入禁止の区画があるとの情報があります。別の釣りサイトにも、よく使われていた釣り場が立入禁止になったという投稿があります。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/kumamoto/minamata/", "https://tsuriba.info/spot/1551"],
      sourceNote: "釣りサイト2つの記述（1つは2026年12月に更新、もう1つは2018年5月の投稿）。県や水俣市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※水俣港の南側の岸壁などに、立入禁止の区画があるとの情報があります。範囲は現地の看板で確かめ、柵や看板の先には入らないでください。不知火海に面した水俣の港。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 天草 牛深漁港
  "ushibuka-gyokou-amakusa": {
    fishingBan: {
      scope: "partial",
      reason: "牛深の港では、漁港の中に立入禁止・釣り禁止の場所があるとの情報が、複数の釣りサイトにあります。どの岸壁や堤防が対象かは書かれていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.tsuri-no-hito.com/entry/2020/09/23/172755", "https://tsuriyoho.com/port/amakusa-ushibuka"],
      sourceNote: "釣りサイト2つの記述（1つは2020年公開で2024年版として掲載、もう1つは2026年版）。天草市や県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※牛深の港には、立入禁止・釣り禁止の場所があるとの情報があります。船の給油所や漁業の作業場を避け、範囲は現地の看板で確かめてください。天草諸島の最南端に位置する牛深漁港。東シナ海に面した好漁場で、マダイやイサキの実績が高い。ハイヤ節発祥の地としても知られ、釣りと文化を両方楽しめる。",
  },
  // 長洲港
  "nagasu-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "長洲港では、立入禁止・釣り禁止になっている場所が多いとの情報があります。別の釣りサイトには、2019年に長い堤防が工事で立入禁止だったと書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/kumamoto/naga/", "https://uzakituka.com/2019/01/15/28957"],
      sourceNote: "釣りサイト2つの記述（1つは2026年12月に更新、もう1つは2019年1月の釣行記）。長洲町や県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※長洲港には、立入禁止・釣り禁止の場所があるとの情報があります。フェリー乗り場や堤防の範囲は、現地の看板で確かめてください。玉名郡長洲町の港。有明海フェリーの発着港。広い岸壁でサビキ釣りやちょい投げが楽しめる。金魚の産地として知られる町の港。",
  },
  // 熊本港
  "kumamoto-kou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "熊本港では、南側の岸壁へ渡る橋が17時30分から翌朝7時まで関係者以外立入禁止で、堤防にも立入禁止の掲示があるとの情報があります。港へ入る県道は、21時から翌3時まで二輪車（原付を除く）が通行止めです。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.kumamoto.jp/site/police/200413.html", "https://k.turihiroba.com/turiba3/kumamotokumamotosinnkou.html", "https://uosoku.com/home/kyuu/kumamoto/kuma/"],
      sourceNote: "立入禁止は釣りサイト2つの記述（橋の入口の看板の写真つき、日付なし）。二輪車の通行止めは熊本県警の案内（2024年4月1日から）。",
      confirmedAt: CONFIRMED,
    },
    description: "※熊本港の南側の岸壁へ渡る橋は、17時30分から翌朝7時まで立入禁止との情報があります。夜は中に残らず、堤防も現地の看板で確かめてください。熊本市の有明海玄関口。干満差が大きいため潮位の確認が必須。入れる場所でも、作業中の人や船を優先してください。",
  },
  // 芦北・御立岬
  "ashikita-otachimisaki-s8": {
    fishingBan: {
      scope: "partial",
      reason: "御立岬公園の公式サイトは、御立岬海水浴場の禁止事項に釣りを挙げています。園内の海釣りランドは専用の入口からだけ入れ、利用は8時から17時まで、水曜と木曜は休みです。",
      sourceUrls: ["https://otachimisaki.com/play/beach/", "https://otachimisaki.com/play/fishing/"],
      confirmedAt: CONFIRMED,
    },
    description: "※御立岬海水浴場では釣りが禁止されています。海釣りランドは8時から17時まで（水曜・木曜休み）で、専用の入口から入る有料の施設です。芦北町の不知火海に突き出た御立岬。展望台からの不知火海の眺望も素晴らしい。",
  },
  // 天草下田温泉港
  "amakusa-shimoda-onsen-a13": {
    fishingBan: {
      scope: "partial",
      reason: "下田漁港は、外側の赤灯の波止が立入禁止・魚釣り禁止で、内側の2本の波止が釣り場になっているとの情報があります。別の釣りサイトにも、片側の波止が釣り禁止と書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba4/kumamotosimodagyokou.html", "https://uosoku.com/home/kyuu/kumamoto/shimodk/"],
      sourceNote: "釣りサイト2つの記述（1つは現地の写真つき、もう1つは2025年12月に更新）。漁港の管理者の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※下田漁港の赤灯の波止は、立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵や看板の先には入らないでください。天草市の西海岸にある温泉地の港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 水俣・湯の児フィッシングパーク
  "kumamoto-minamata-yunoko-fishingpark-bulk": {
    fishingLimit: {
      label: "営業時間内だけ・月曜休み（夜釣り不可）",
      forbidden: ["night"],
      reason: "湯の児フィッシングパークは、営業時間の中だけ使える海釣り施設です。営業は8時から17時まで（6〜8月は7時から19時まで）で、月曜（祝日のときは翌日）と年末年始は休みです。夜は釣りができません。",
      sourceUrls: ["https://minamata-ashikita-kanko.jp/spot/539/"],
      confirmedAt: CONFIRMED,
    },
  },
};
