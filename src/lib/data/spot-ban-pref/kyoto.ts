import type { PrefBanEntry } from "./types";

/** 京都府。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/kyoto.md */
const CONFIRMED = "2026-12-31";

export const KYOTO_ENTRIES: Record<string, PrefBanEntry> = {
  // 舞鶴西港
  "maizuru-nishi-port": {
    fishingBan: {
      scope: "partial",
      reason: "京都府は、舞鶴西港の第2・第3・第4ふ頭と喜多ふ頭で保安対策を行っており、許可を受けていない人や車は制限区域に入れません。着岸している船からおよそ30mの範囲の水域への立ち入りも制限されています。",
      sourceUrls: ["https://www.pref.kyoto.jp/kowanji/1214971968610.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※舞鶴西港の第2〜第4ふ頭と喜多ふ頭の制限区域は立入禁止です（京都府）。柵やゲートの中には入らず、それ以外の岸壁でも立入禁止の表示がないか確かめてください。舞鶴湾西側の港。赤れんが倉庫群の観光と合わせて楽しめる。",
    limitedAccess: true,
  },
  // 宮津港
  "miyazu-port": {
    fishingBan: {
      scope: "partial",
      reason: "宮津港では、「ととまーと」周辺の岸壁の入口に関係者以外立入禁止の表示と鎖があり、近くの防波堤の入口にも立入禁止の看板があるとの情報が、複数の釣りサイトにあります。京都府の公式な発表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://canpblog.com/2026/02/25/%E3%80%90%E5%AE%AE%E6%B4%A5%E6%B8%AF%E3%80%91%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E3%83%BB%E8%BB%8A%E6%A8%AA%E4%BB%98%E3%81%91%E3%81%AE%E7%8F%BE%E7%8A%B6%E3%81%AF%EF%BC%9F%E3%81%AB%E3%81%97%E3%81%8C/", "https://www.fishing-shinnosuke.com/miyakins2022/"],
      sourceNote: "釣りブログ2つ（2022年12月と2026年2月の現地の記述）の情報です。看板の設置者は分からず、京都府や宮津市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※宮津港の「ととまーと」周辺の岸壁と防波堤は、立入禁止の表示があるとの情報があります（公式の公表は未確認）。鎖や看板の先には入らず、範囲は現地で確かめてください。天橋立の玄関口・宮津市の中心港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 湊漁港
  "minato-gyokou-kumihama-a9": {
    fishingBan: {
      scope: "partial",
      reason: "久美浜湾では多くの魚も漁業権の対象で、京都府は、遊漁者がとると密漁にあたると案内しています。日本海につながる湾口は、魚釣りが全面禁止です。地元紙は、湾内での一般の釣りは禁止で、組合員が営む筏などからは釣れると伝えています。",
      sourceUrls: ["https://www.pref.kyoto.jp/suiji/isoasobirule.html", "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf", "https://www.ryoutan.co.jp/fishing/2025/03/97422/"],
      confirmedAt: CONFIRMED,
    },
    description: "※久美浜湾の湾口は魚釣りが全面禁止です（京都府）。湾内も、一般の釣りは禁止との情報があります（地元紙）。岸からは竿を出さず、釣りたいときは筏の営業者や漁協に確かめてください。京丹後市の久美浜湾に面した漁港。",
    limitedAccess: true,
  },
  // 久美浜湾小天橋
  "kumihama-shoutenkyo-a10": {
    fishingBan: {
      scope: "partial",
      reason: "久美浜湾では多くの魚も漁業権の対象で、京都府は、遊漁者がとると密漁にあたると案内しています。日本海につながる湾口は、魚釣りが全面禁止です。地元紙は、湾内での一般の釣りは禁止で、組合員が営む筏などからは釣れると伝えています。",
      sourceUrls: ["https://www.pref.kyoto.jp/suiji/isoasobirule.html", "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf", "https://www.ryoutan.co.jp/fishing/2025/03/97422/"],
      confirmedAt: CONFIRMED,
    },
    description: "※久美浜湾の湾口は魚釣りが全面禁止で（京都府）、湾内も一般の釣りは禁止との情報があります（地元紙）。湾の側では竿を出さず、日本海側でも立入禁止や海水浴場の表示を確かめてください。京丹後市の久美浜湾に架かる砂州。温泉宿も近い。",
    limitedAccess: true,
  },
  // 久美浜港
  "kumihama-kou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "久美浜湾では多くの魚も漁業権の対象で、京都府は、遊漁者がとると密漁にあたると案内しています。日本海につながる湾口は、魚釣りが全面禁止です。地元紙は、湾内での一般の釣りは禁止で、組合員が営む筏などからは釣れると伝えています。",
      sourceUrls: ["https://www.pref.kyoto.jp/suiji/isoasobirule.html", "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf", "https://www.ryoutan.co.jp/fishing/2025/03/97422/"],
      confirmedAt: CONFIRMED,
    },
    description: "※久美浜湾の湾口は魚釣りが全面禁止です（京都府）。湾内も、一般の釣りは禁止との情報があります（地元紙）。岸からは竿を出さず、釣りたいときは筏の営業者や漁協に確かめてください。久美浜湾に面した穏やかな漁港。",
    limitedAccess: true,
  },
  // 島陰漁港
  "shimakage-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "島陰漁港は釣り禁止になっているとの情報が、釣り場案内サイトにあります。集落には駐車禁止の看板が各所にあり、路肩の駐車場所も閉じられているとされています。宮津市や漁協の公式な発表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://kitakinki-turiba-navi.com/miyazu-area/", "https://www.fishing-shinnosuke.com/miyakins2022/"],
      sourceNote: "釣り場案内サイト（2023年8月の記述）と釣りブログ（2023年1月更新）の情報です。ブログは釣り禁止の看板そのものは確かめておらず、宮津市の公式の公表も確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※島陰漁港は釣り禁止との情報があります（公式の公表は未確認）。集落の中は駐車禁止の看板も多いとされています。範囲は現地の看板で確かめ、表示があれば釣りをしないでください。宮津湾の東岸にひっそりとある漁港。",
  },
  // 獅子漁港
  "shishi-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "宮津市の獅子矢原漁港（獅子矢原船揚場）は釣り禁止になっているとの情報が、釣り場案内サイトにあります。入口にフェンスがあり、鎖で施錠されているとの記述もあります。宮津市の公式な発表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://kitakinki-turiba-navi.com/miyazu-area/", "https://www.fishing-shinnosuke.com/miyakins2022/"],
      sourceNote: "釣り場案内サイト（2023年8月の記述）と釣りブログ（2023年1月更新）の情報です。宮津市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※獅子の港（獅子矢原漁港）は釣り禁止で、入口が閉じられているとの情報があります（公式の公表は未確認）。範囲は現地の看板で確かめ、フェンスの中には入らないでください。京都府宮津市獅子にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
  },
  // 新井崎漁港
  "niizaki-gyoko": {
    fishingLimit: {
      label: "関係車両以外は進入禁止との案内",
      reason: "新井崎漁港は、関係車両以外の進入が禁止されていると伊根町観光協会が案内しています（2018年6月）。釣りそのものの禁止は書かれていませんが、釣り客用の駐車場はなく、路上駐車もしないよう求められているとの情報があります。",
      basis: "unofficial",
      sourceUrls: ["https://www.ine-kankou.jp/news/nizaki"],
      sourceNote: "伊根町観光協会のお知らせ（2018年6月7日）です。漁港の管理者である伊根町の公表は確認できておらず、今も続いているかは分かりません",
      confirmedAt: CONFIRMED,
    },
  },
  // 伊根漁港新井崎
  "ine-araizaki-a10": {
    fishingLimit: {
      label: "関係車両以外は進入禁止との案内",
      reason: "新井崎漁港は、関係車両以外の進入が禁止されていると伊根町観光協会が案内しています（2018年6月）。釣りそのものの禁止は書かれていませんが、釣り客用の駐車場はなく、路上駐車もしないよう求められているとの情報があります。",
      basis: "unofficial",
      sourceUrls: ["https://www.ine-kankou.jp/news/nizaki"],
      sourceNote: "伊根町観光協会のお知らせ（2018年6月7日）です。漁港の管理者である伊根町の公表は確認できておらず、今も続いているかは分かりません",
      confirmedAt: CONFIRMED,
    },
  },
};
