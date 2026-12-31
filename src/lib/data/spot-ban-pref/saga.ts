import type { PrefBanEntry } from "./types";

/** 佐賀県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/saga.md */
const CONFIRMED = "2026-12-31";

export const SAGA_ENTRIES: Record<string, PrefBanEntry> = {
  // 唐津港東波止
  "karatsu-kou-higashi-hato": {
    fishingBan: {
      scope: "partial",
      reason: "佐賀県は、国際港湾施設の保安のため、唐津港の東港の岸壁に制限区域を設けています。正当な理由なく立ち入ると、警告などの措置の対象になります。港全体の釣りを禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00345610/index.html", "https://www.pref.saga.lg.jp/kiji00345610/3_45610_1_2016314153235.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※唐津港の東港の岸壁には、一般の人が立入禁止の制限区域があります。フェンスや看板の中には入らず、入れる場所でだけ釣りをしてください。唐津城下に広がる唐津港の東側波止。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 呼子港
  "yobuko-port": {
    fishingBan: {
      scope: "partial",
      reason: "呼子港では、北東側のまっすぐな堤防が立入禁止で、連絡船の桟橋や係留施設でも釣りができないとの情報があります。2021年には「関係者以外立ち入り禁止」の看板を見たという記述もあります。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba.info/spot/431", "https://seveman.com/fishing/flog/post-8631"],
      sourceNote: "釣りサイト2つの記述（1つは2025年10月に更新、もう1つは2021年9月の投稿）。漁港を管理する佐賀県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※呼子港の北東側のまっすぐな堤防と、連絡船の桟橋・係留施設は、立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめてください。佐賀県唐津市呼子町呼子にある場所です。入れる場所でも、作業中の人や船を優先してください。",
  },
  // 唐津・呼子朝市通り護岸
  "karatsu-yobuko-asaichi": {
    fishingBan: {
      scope: "partial",
      reason: "呼子港では、北東側のまっすぐな堤防が立入禁止で、連絡船の桟橋や係留施設でも釣りができないとの情報があります。2021年には「関係者以外立ち入り禁止」の看板を見たという記述もあります。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba.info/spot/431", "https://seveman.com/fishing/flog/post-8631"],
      sourceNote: "釣りサイト2つの記述（1つは2025年10月に更新、もう1つは2021年9月の投稿）。漁港を管理する佐賀県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※呼子港の北東側のまっすぐな堤防と、連絡船の桟橋・係留施設は、立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめてください。佐賀県唐津市呼子町呼子にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
  },
  // 唐津東港
  "karatsu-higashi-port": {
    fishingBan: {
      scope: "partial",
      reason: "佐賀県は、国際港湾施設の保安のため、唐津港の東港の岸壁に制限区域を設けています。正当な理由なく立ち入ると、警告などの措置の対象になります。港全体の釣りを禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00345610/index.html", "https://www.pref.saga.lg.jp/kiji00345610/3_45610_1_2016314153235.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※唐津港の東港の岸壁には、一般の人が立入禁止の制限区域があります。フェンスや看板の中には入らず、入れる場所でだけ釣りをしてください。唐津城を望む東港。ごみは持ち帰り、車は決められた場所に止めてください。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 馬渡島漁港
  "matarajima-port": {
    fishingBan: {
      scope: "partial",
      reason: "馬渡島では、5月上旬から12月下旬までアオリイカなどの釣りを控える禁漁期間があるとの情報があります。フェリー乗り場の周りも釣り禁止になっているようだと書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/", "https://uosoku.com/home/kyuu/saga/madarashima/", "https://egidan.hatenablog.jp/entry/2016/06/08/204554"],
      sourceNote: "釣り具店の2026年度の案内と、釣りサイト2つの記述（2016年の記事を含む）。唐津市や県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※馬渡島は、5月から12月ごろまでアオリイカなどが禁漁、フェリー乗り場の周りは釣り禁止との情報があります。渡る前に漁協か定期船の案内で確かめてください。唐津市の馬渡島は玄界灘に浮かぶ離島。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
  },
  // 呼子港加部島側
  "yobuko-kou-kabeshima": {
    fishingBan: {
      scope: "partial",
      reason: "加部島では、赤灯の波止の手前にある波止が立入禁止との情報が、複数の釣りサイトにあります。漁業者とのもめごとから、釣りができなくなった漁港があるとも書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba2/sagakabejimaakatouhato.html", "https://hama-angler.com/archives/35066", "https://satoconfish.com/12373/"],
      sourceNote: "釣りサイト3つの記述（2026年7月時点の記事と、2023年1月の記事を含む）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※加部島の赤灯の波止の手前にある波止は、立入禁止との情報があります。ほかの漁港でも、釣り禁止の看板がある場所では竿を出さないでください。イカの活き造りで知られる呼子と加部島の間の水道は潮通しがよく、9〜12月のアオリイカが本命。呼子朝市周辺に駐車場があり、トイレ・コンビニ・釣具店も近い。潮流が速い箇所には注意したい。",
    limitedAccess: true,
  },
  // 加部島漁港
  "kabeshima-gyokou-saga": {
    fishingBan: {
      scope: "partial",
      reason: "加部島では、赤灯の波止の手前にある波止が立入禁止との情報が、複数の釣りサイトにあります。漁業者とのもめごとから、釣りができなくなった漁港があるとも書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba2/sagakabejimaakatouhato.html", "https://hama-angler.com/archives/35066", "https://satoconfish.com/12373/"],
      sourceNote: "釣りサイト3つの記述（2026年7月時点の記事と、2023年1月の記事を含む）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※加部島の赤灯の波止の手前にある波止は、立入禁止との情報があります。ほかの漁港でも、釣り禁止の看板がある場所では竿を出さないでください。呼子大橋で結ばれた加部島にあり、玄界灘の沖合で潮通しが抜群。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 加部島
  "kabeshima-w6": {
    fishingBan: {
      scope: "partial",
      reason: "加部島では、赤灯の波止の手前にある波止が立入禁止との情報が、複数の釣りサイトにあります。漁業者とのもめごとから、釣りができなくなった漁港があるとも書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba2/sagakabejimaakatouhato.html", "https://hama-angler.com/archives/35066", "https://satoconfish.com/12373/"],
      sourceNote: "釣りサイト3つの記述（2026年7月時点の記事と、2023年1月の記事を含む）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※加部島の赤灯の波止の手前にある波止は、立入禁止との情報があります。ほかの漁港でも、釣り禁止の看板がある場所では竿を出さないでください。唐津市呼子の加部島。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 鎮西町・名護屋港
  "chinzei-nagoya-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "名護屋漁港は、北側（外側）の赤灯の波止にフェンスがあり、立入禁止になっているとの情報が2つの釣りサイトにあります。手前の岸壁などでは釣りができるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba2/saganagoyagyokou.html", "https://uosoku.com/home/kyuu/saga/nagoya/"],
      sourceNote: "釣りサイト2つの記述（1つは現地の写真つき、もう1つは2025年12月に更新）。漁港を管理する佐賀県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※名護屋漁港の外側にある赤灯の波止は、フェンスがあり立入禁止との情報があります。竿を出すなら手前の岸壁で、範囲は現地の看板で確かめてください。唐津市鎮西町の名護屋港。豊臣秀吉の朝鮮出兵の拠点名護屋城跡に隣接。",
    limitedAccess: true,
  },
  // 小川島
  "ogawashima-w6": {
    fishingBan: {
      scope: "partial",
      reason: "小川島では、2月から11月ごろまでイカ釣りが禁止と、フェリーの中の注意書きにあるとの情報があります。漁船が泊まっている漁港の一部にも「釣り禁止」の表示があるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://zizitabi.com/entry/ogawajima-turi", "https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/", "https://ikiisland-concierge.com/useful/island-charm/ogawazima/"],
      sourceNote: "釣り具店の2026年度の案内（2月上旬〜11月下旬）と、2025年5月・2024年5月の釣行記事。唐津市や県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※小川島は、2月から11月ごろまでイカ釣り禁止との情報があります。漁船が泊まる付近にも釣り禁止の表示があるので、渡る前に漁協か定期船の案内で確かめてください。唐津市呼子の小川島。玄界灘に浮かぶ捕鯨の島。定期船で約20分で渡れ、磯釣りでグレやチヌの大物が狙える。",
  },
  // 馬渡島
  "madoshima-saga-w6": {
    fishingBan: {
      scope: "partial",
      reason: "馬渡島では、5月上旬から12月下旬までアオリイカなどの釣りを控える禁漁期間があるとの情報があります。フェリー乗り場の周りも釣り禁止になっているようだと書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/", "https://uosoku.com/home/kyuu/saga/madarashima/", "https://egidan.hatenablog.jp/entry/2016/06/08/204554"],
      sourceNote: "釣り具店の2026年度の案内と、釣りサイト2つの記述（2016年の記事を含む）。唐津市や県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※馬渡島は、5月から12月ごろまでアオリイカなどが禁漁、フェリー乗り場の周りは釣り禁止との情報があります。渡る前に漁協か定期船の案内で確かめてください。馬渡島は唐津・玄界灘に浮かぶ離島磯で、メジナやヒラマサが狙える。離島の澄んだ潮でグレの良型が期待でき、駐車場・トイレありで釣行しやすい。",
  },
  // 唐津・相賀漁港
  "ouka-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "相賀漁港は、漁船がつながれている波止の内側（港内側）が釣り禁止との情報が、2つの釣りサイトにあります。港の全体を禁じる情報は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba2/sagaoukagyokou.html", "https://uosoku.com/home/kyuu/saga/ougag/"],
      sourceNote: "釣りサイト2つの記述（掲載日の記載なし）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※相賀漁港は、漁船がつながれている波止の内側（港内側）が釣り禁止との情報があります。範囲は現地の看板で確かめてください。佐賀県唐津市相知町にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 唐津・湊漁港
  "minato-gyokou-karatsu-w6": {
    fishingBan: {
      scope: "partial",
      reason: "湊浜漁港（湊漁港）は、南側の波止の途中から先が立入禁止・釣り禁止との情報があります。神集島への定期船が出る港で、港の全体を禁じる公表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/saga/minatohamag/"],
      sourceNote: "釣りサイト1つの記述（2025年12月以降に更新）と、2020年12月に釣り禁止になったと題した個人のブログ（本文は開けず）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※湊浜漁港の南側の波止は、途中から先が立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵や看板の先には入らないでください。唐津市湊の漁港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 名護屋港
  "nagoya-kou-saga-s8": {
    fishingBan: {
      scope: "partial",
      reason: "名護屋漁港は、北側（外側）の赤灯の波止にフェンスがあり、立入禁止になっているとの情報が2つの釣りサイトにあります。手前の岸壁などでは釣りができるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba2/saganagoyagyokou.html", "https://uosoku.com/home/kyuu/saga/nagoya/"],
      sourceNote: "釣りサイト2つの記述（1つは現地の写真つき、もう1つは2025年12月に更新）。漁港を管理する佐賀県の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※名護屋漁港の外側にある赤灯の波止は、フェンスがあり立入禁止との情報があります。竿を出すなら手前の岸壁で、範囲は現地の看板で確かめてください。佐賀県唐津市鎮西町名護屋にある場所です。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 肥前町・駄竹港
  "hizen-datake-kou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "駄竹漁港は、外側の長い波止（西波止）が立入禁止・釣り禁止になっているとの情報が、2つの釣りサイトにあります。港の全体を禁じる公表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba3/sagagennkaicyouhizenncyou.html", "https://uosoku.com/home/kyuu/saga/dadikug/"],
      sourceNote: "釣りサイト2つの記述（2021年6月の投稿を含む）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※駄竹漁港の外側の長い波止（西波止）は、立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵や看板の先には入らないでください。唐津市肥前町の小さな漁港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 東松浦・湊漁港
  "higashimatsuura-minato-gyokou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "湊浜漁港（湊漁港）は、南側の波止の途中から先が立入禁止・釣り禁止との情報があります。神集島への定期船が出る港で、港の全体を禁じる公表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/saga/minatohamag/"],
      sourceNote: "釣りサイト1つの記述（2025年12月以降に更新）と、2020年12月に釣り禁止になったと題した個人のブログ（本文は開けず）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※湊浜漁港の南側の波止は、途中から先が立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵や看板の先には入らないでください。唐津市湊地区の漁港。唐津湾口にあたり潮通しが良い。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 唐津・湊浜漁港
  "saga-karatsu-minatohama-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "湊浜漁港（湊漁港）は、南側の波止の途中から先が立入禁止・釣り禁止との情報があります。神集島への定期船が出る港で、港の全体を禁じる公表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/saga/minatohamag/"],
      sourceNote: "釣りサイト1つの記述（2025年12月以降に更新）と、2020年12月に釣り禁止になったと題した個人のブログ（本文は開けず）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※湊浜漁港の南側の波止は、途中から先が立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵や看板の先には入らないでください。唐津湾北西部に位置し、神集島への定期船が出る港でもある。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 湊漁港
  "minato-gyokou-karatsu-a12": {
    fishingBan: {
      scope: "partial",
      reason: "湊浜漁港（湊漁港）は、南側の波止の途中から先が立入禁止・釣り禁止との情報があります。神集島への定期船が出る港で、港の全体を禁じる公表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/saga/minatohamag/"],
      sourceNote: "釣りサイト1つの記述（2025年12月以降に更新）と、2020年12月に釣り禁止になったと題した個人のブログ（本文は開けず）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※湊浜漁港の南側の波止は、途中から先が立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵や看板の先には入らないでください。唐津市の玄界灘に面した漁港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 呼子港加部島
  "yobuko-kabeshima-a10": {
    fishingBan: {
      scope: "partial",
      reason: "加部島では、赤灯の波止の手前にある波止が立入禁止との情報が、複数の釣りサイトにあります。漁業者とのもめごとから、釣りができなくなった漁港があるとも書かれています。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba2/sagakabejimaakatouhato.html", "https://hama-angler.com/archives/35066", "https://satoconfish.com/12373/"],
      sourceNote: "釣りサイト3つの記述（2026年7月時点の記事と、2023年1月の記事を含む）。漁港を管理する唐津市の案内では確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※加部島の赤灯の波止の手前にある波止は、立入禁止との情報があります。ほかの漁港でも、釣り禁止の看板がある場所では竿を出さないでください。唐津市呼子の加部島にある漁港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 唐津東の浜海水浴場
  "karatsu-higashinohama": {
    fishingLimit: {
      label: "まき餌釣り禁止（漁港・港湾の中を除く）",
      forbidden: ["chum"],
      reason: "松浦海区漁業調整委員会の指示（第90号）により、佐賀玄海漁協の唐津市統括支所が管轄する共同漁業権の漁場では、遊びの釣りでまき餌を使うことが禁止されています（漁港・港湾の施設の中を除く）。期間は2023年9月1日から2028年8月31日までです。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00398572/index.html", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-357.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "唐津湾に面した美しい砂浜。夏場のキス釣りの名所で、投げ釣りやちょい投げでシロギスが数釣りできる。虹の松原に隣接し、景観も素晴らしい。まき餌釣り禁止（漁港・港湾の中を除く）。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 仮屋湾
  "kariya-wan-saga": {
    fishingLimit: {
      label: "まき餌釣り禁止の区域あり（三島神社前など）",
      reason: "松浦海区漁業調整委員会の指示（第90号）により、仮屋湾内の三島神社前周辺の岸壁では、遊びの釣りでまき餌を使うことが禁止されています。期間は2023年9月1日から2028年8月31日までです。外津漁港の区域も同じ禁止の対象です。湾のほかの場所や、まき餌を使わない釣りは対象ではありません。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00398572/index.html", "https://www.pref.saga.lg.jp/kiji003119760/index.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 七ツ釜
  "nanatsugama-saga-w6": {
    fishingLimit: {
      label: "まき餌釣り禁止の区域あり（漁港の中を除く）",
      reason: "松浦海区漁業調整委員会の指示（第90号）により、佐賀玄海漁協の唐津市統括支所の管内にある共同漁業権の漁場では、漁港・港湾の中を除いて、遊びの釣りのまき餌が禁止です。七ツ釜の周りも唐津市内の漁場なので、フカセ釣りなどの前に漁協か県に確かめてください。期間は2028年8月31日までです。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00398572/index.html", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-357.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 唐津・西ノ浜
  "karatsu-nishinohama-w6": {
    fishingLimit: {
      label: "まき餌釣り禁止（漁港・港湾の中を除く）",
      forbidden: ["chum"],
      reason: "松浦海区漁業調整委員会の指示（第90号）により、佐賀玄海漁協の唐津市統括支所が管轄する共同漁業権の漁場では、遊びの釣りでまき餌を使うことが禁止されています（漁港・港湾の施設の中を除く）。期間は2023年9月1日から2028年8月31日までです。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00398572/index.html", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-357.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "唐津市の西ノ浜海岸。唐津城の西側に広がる砂浜で、キスの投げ釣りやサーフフィッシングが楽しめる。唐津城を背景にした美しい釣り場。まき餌釣り禁止（漁港・港湾の中を除く）。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 神集島
  "kashiwajima-saga-w6": {
    fishingLimit: {
      label: "まき餌釣り禁止の区域あり（漁港の中を除く）",
      reason: "松浦海区漁業調整委員会の指示（第90号）により、佐賀玄海漁協の唐津市統括支所の管内にある共同漁業権の漁場では、漁港・港湾の中を除いて、遊びの釣りのまき餌が禁止です。神集島の周りも唐津市内の漁場なので、フカセ釣りなどの前に漁協か県に確かめてください。期間は2028年8月31日までです。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00398572/index.html", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-357.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 玄海町・仮屋漁港
  "genkai-kariya-gyokou-w6": {
    fishingLimit: {
      label: "まき餌釣り禁止（三島神社前の岸壁）",
      reason: "松浦海区漁業調整委員会の指示（第90号）により、仮屋湾内の三島神社前周辺の岸壁では、遊びの釣りでまき餌を使うことが禁止されています。期間は2023年9月1日から2028年8月31日までです。湾のほかの場所や、まき餌を使わない釣りは対象ではありません。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00398572/index.html", "https://www.pref.saga.lg.jp/kiji003119760/index.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
