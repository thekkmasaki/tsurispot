import type { PrefBanEntry } from "./types";

/** 富山県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/toyama.md */
const CONFIRMED = "2026-12-31";

export const TOYAMA_ENTRIES: Record<string, PrefBanEntry> = {
  // 新湊漁港
  "shinminato-port": {
    fishingBan: {
      scope: "partial",
      reason: "新湊漁港の西防波堤の灯台付近は釣り禁止との情報が、複数の釣りサイトにあります。漁業関係者と釣り人のもめごとが理由とも伝えられていますが、管理者の公式な発表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurigood.com/toyama-prohibited/", "https://fishing-toyama.com/toyama-fishing-banned-spots/", "https://tsuriyoho.com/port/shinminato-gyokou"],
      sourceNote: "釣りサイト3つ（釣りGOOD、2026年8月更新／富山の釣りブログ、2022年10月の投稿を紹介／釣り予報、2026年版）の記述です。同じ情報をもとにしている可能性があり、射水市や富山県、漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※新湊漁港の西防波堤の灯台付近は、釣り禁止との情報があります（公式の公表は未確認）。範囲は現地の看板で確かめ、漁の作業をしている場所には入らないでください。富山県射水市の漁港。内川の街並みも美しい。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
  },
  // 魚津漁港
  "uozu-port": {
    fishingBan: {
      scope: "partial",
      reason: "富山県と魚津市などは魚津港の北地区に「釣り可能エリア」を設けました。防波堤や消波ブロックの上は立入禁止で、入ると法令違反になる場合があると案内しています。県議会の答弁では、消波ブロックから転落して亡くなった事故も挙げられています。",
      sourceUrls: ["https://www.city.uozu.toyama.jp/attach/EDIT/082/082500.pdf", "https://www.pref.toyama.jp/documents/49583/sawasaki.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※魚津港の北地区では、防波堤や消波ブロックの上は立入禁止です。釣りは、展望広場の港側の護岸に設けられた「釣り可能エリア」でお願いします（魚津市の案内）。富山県魚津市村木定坊割2500にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 魚津補助港
  "uozu-hojo-port": {
    fishingBan: {
      scope: "partial",
      reason: "富山県と魚津市などは魚津港の北地区に「釣り可能エリア」を設けました。防波堤や消波ブロックの上は立入禁止で、入ると法令違反になる場合があると案内しています。県議会の答弁では、消波ブロックから転落して亡くなった事故も挙げられています。",
      sourceUrls: ["https://www.city.uozu.toyama.jp/attach/EDIT/082/082500.pdf", "https://www.pref.toyama.jp/documents/49583/sawasaki.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※魚津港の北地区では、防波堤や消波ブロックの上は立入禁止です。釣りは、展望広場の港側の護岸に設けられた「釣り可能エリア」でお願いします（魚津市の案内）。蜃気楼の街・魚津の補助港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 新湊漁港東堤防
  "shinminato-east-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "富山県は、富山新港で魚釣りができる場所を5か所に限っており、射水市海竜町側の東防波堤や海側の護岸は、県の地図で釣り禁止区域とされています。新湊漁港の堤防は、この地図の対象に入っていません。",
      sourceUrls: ["https://www.pref.toyama.jp/documents/6155/tsuribasho2025.pdf", "https://www.pref.toyama.jp/1545/kendodukuri/dourokouwan/toyamashinkou/kj00006356.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※住所の海竜町にある富山新港の東防波堤と護岸は釣り禁止です（富山県）。新湊漁港の堤防とは別の場所です。釣りは県が指定した東港口護岸などでお願いします。富山湾の奥に位置する新湊漁港。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
  },
  // 滑川漁港
  "namerikawa-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "滑川漁港では、灯台の付近の一部が2021年ごろから釣り禁止になったとの情報が、複数の釣りサイトにあります。管理者の富山県や漁協の公式な発表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurigood.com/toyama-prohibited/", "https://fishing-toyama.com/toyama-fishing-banned-spots/"],
      sourceNote: "釣りサイト2つ（2022年ごろと2026年8月更新）の記述です。片方がもう片方をもとにしている可能性があり、公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※滑川漁港の灯台付近の一部は、釣り禁止との情報があります（公式の公表は未確認）。範囲は現地の看板で確かめてください。春はホタルイカの漁船や観光船の邪魔にならないようお願いします。富山湾の深い海が育む豊かな漁場。",
  },
  // 岩瀬漁港
  "iwase-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "岩瀬漁港では、白灯台のある堤防と沖側（外側）の堤防が立入禁止になっているとの情報が、複数の釣りサイトにあります。港の中の岸からは釣りができるとされています。管理者の公式な発表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokuriku/toyama/iwae/", "https://tsuribaannai.com/toyamaprefecture/", "https://tsurigood.com/toyama-prohibited/"],
      sourceNote: "釣りサイト4つ（2021年11月から2026年8月までの記述）の情報です。富山県・富山市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※岩瀬漁港の白灯台の堤防と外側の堤防は、立入禁止との情報があります（公式の公表は未確認）。堤防には入らず、範囲は現地の看板で確かめてください。富山市内から富山港に隣接しライトレール終点からすぐの好アクセス。港周辺に無料駐車場もある。",
    limitedAccess: true,
  },
  // 伏木港
  "fushiki-port": {
    fishingBan: {
      scope: "partial",
      reason: "富山県は、伏木港の左岸1〜3号、右岸3号、万葉ふ頭1〜3号の岸壁などを、国際港の保安のため関係者以外立入禁止としています。荷役の支障になり危険なので、絶対に立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.toyama.jp/1540/tatiirikinsi.html", "https://www.pref.toyama.jp/documents/57128/besshi.pdf", "https://www.pref.toyama.jp/1504/kendodukuri/dourokouwan/kouwan/kj00000353.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※伏木港の左岸・右岸・万葉ふ頭の主な岸壁は、関係者以外立入禁止です（富山県）。岸壁には入らず、立入禁止の表示がない場所を選んでください。高岡市の伏木港は万葉集の歌人・大伴家持ゆかりの地。古くからの交易港で、アジやカマスの釣果が安定。",
    limitedAccess: true,
  },
  // 魚津港
  "uozu-ko-toyama": {
    fishingBan: {
      scope: "partial",
      reason: "富山県と魚津市などは魚津港の北地区に「釣り可能エリア」を設けました。防波堤や消波ブロックの上は立入禁止で、入ると法令違反になる場合があると案内しています。県議会の答弁では、消波ブロックから転落して亡くなった事故も挙げられています。",
      sourceUrls: ["https://www.city.uozu.toyama.jp/attach/EDIT/082/082500.pdf", "https://www.pref.toyama.jp/documents/49583/sawasaki.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※魚津港の北地区では、防波堤や消波ブロックの上は立入禁止です。釣りは、展望広場の港側の護岸に設けられた「釣り可能エリア」でお願いします（魚津市の案内）。富山県魚津市港町にある場所です。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 四方漁港
  "yokata-gyokou-toyama": {
    fishingBan: {
      scope: "partial",
      reason: "四方漁港では、防波堤を支える鋼製のくいが腐食して倒れるおそれがあり、管理者の富山市が立入禁止にして、入口にコンクリートの壁と看板を設けたと地元の新聞が伝えています。市のサイトの発表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.y-ichikawa.net/yokatagyokou-bouhatei-kinshibasho"],
      sourceNote: "北國新聞・富山新聞の報道（2025年ごろ）と、それを紹介したブログの情報です。新聞の記事は見出しだけを確認し、本文は読めていません。富山市の公式の公表も確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※四方漁港の長い防波堤は、倒れる危険があり富山市が立入禁止にしたとの情報があります（新聞の報道による）。防波堤には絶対に入らず、範囲は現地の看板で確かめてください。富山県富山市四方にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
  },
  // 伏木富山港（伏木外港）
  "fushiki-toyama-kou": {
    fishingBan: {
      scope: "partial",
      reason: "富山県は、伏木の万葉ふ頭の岸壁と東防波堤を、国際港の保安のため常に立入禁止としています。ふ頭緑地も能登半島地震の被害で一部が立入禁止で、工事が終わった所だけが2026年8月から部分的に開放されています。",
      sourceUrls: ["https://www.pref.toyama.jp/1540/tatiirikinsi.html", "https://www.pref.toyama.jp/documents/57128/besshi.pdf", "https://www.pref.toyama.jp/1504/kendodukuri/dourokouwan/kouwan/kj00000353.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※伏木外港の万葉ふ頭の岸壁と東防波堤は立入禁止です（富山県、2026年10月更新）。小矢部川左岸の岸壁や国分の岸壁も立入禁止です。立入禁止の区域に入らない場所を選んでください。富山県高岡市伏木錦町にある場所です。",
    limitedAccess: true,
  },
  // 伏木万葉埠頭
  "fushiki-manyou-futo": {
    fishingBan: {
      scope: "partial",
      reason: "富山県は、伏木の万葉ふ頭の岸壁と東防波堤を、国際港の保安のため常に立入禁止としています。ふ頭緑地も能登半島地震の被害で一部が立入禁止で、工事が終わった所だけが2026年8月から部分的に開放されています。",
      sourceUrls: ["https://www.pref.toyama.jp/1540/tatiirikinsi.html", "https://www.pref.toyama.jp/documents/57128/besshi.pdf", "https://www.pref.toyama.jp/1504/kendodukuri/dourokouwan/kouwan/kj00000353.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※万葉ふ頭の岸壁と東防波堤は立入禁止です（富山県、2026年10月更新）。緑地も地震の被害で一部しか開いていません。開いた区域で釣りができるかは案内に書かれていないため、伏木港事務所に確かめてください。高岡市の伏木港にある万葉埠頭。",
    limitedAccess: true,
  },
  // 富山港
  "toyama-kou": {
    fishingBan: {
      scope: "partial",
      reason: "富山県は、伏木富山港の富山地区にある1〜5号、6〜8号、10号の岸壁を、国際港の保安のための制限区域とし、関係者以外の立ち入りを禁止しています。荷役の支障になり危険なので、絶対に入らないよう求めています。",
      sourceUrls: ["https://www.pref.toyama.jp/1504/kendodukuri/dourokouwan/kouwan/kj00000353.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※富山港の1〜8号と10号の岸壁は、関係者以外立入禁止です（富山県）。柵や看板のある岸壁には入らず、立入禁止の表示がない場所を選んでください。富山市の中心港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 石田フィッシャリーナ
  "ishida-fisherina-toyama": {
    fishingBan: {
      scope: "partial",
      reason: "黒部市の石田フィッシャリーナ（石田漁港）で釣りができるのは釣り桟橋だけで、桟橋以外での釣りは危険なため禁止されています。桟橋は開いている時間が季節で変わり、年末年始と、1〜2月の水曜日は休みです。",
      sourceUrls: ["https://fisyarina.webes.jp/sanbashi_jyouhou.php", "https://www.jfa.maff.go.jp/j/keikaku/attach/pdf/230718-22.pdf"],
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "釣りは桟橋だけ・夜は閉まる",
      forbidden: ["night"],
      reason: "石田フィッシャリーナの釣り桟橋は開いている時間が決まっていて、夜間は閉まります。年末年始と、1〜2月の水曜日は休みです。",
      sourceUrls: ["https://fisyarina.webes.jp/sanbashi_jyouhou.php", "https://www.jfa.maff.go.jp/j/keikaku/attach/pdf/230718-22.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※釣りができるのは釣り桟橋だけで、桟橋以外は釣り禁止です（黒部市の利用心得）。桟橋は無料で、夜間は閉まります。開く時間と休みの日を施設の案内で確かめてください。富山県富山市石田にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 高岡万葉埠頭
  "takaoka-manyo-futou-toyama": {
    fishingBan: {
      scope: "partial",
      reason: "富山県は、伏木の万葉ふ頭の岸壁と東防波堤を、国際港の保安のため常に立入禁止としています。ふ頭緑地も能登半島地震の被害で一部が立入禁止で、工事が終わった所だけが2026年8月から部分的に開放されています。",
      sourceUrls: ["https://www.pref.toyama.jp/1540/tatiirikinsi.html", "https://www.pref.toyama.jp/documents/57128/besshi.pdf", "https://www.pref.toyama.jp/1504/kendodukuri/dourokouwan/kouwan/kj00000353.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※万葉ふ頭の岸壁と東防波堤は立入禁止です（富山県、2026年10月更新）。緑地も地震の被害で一部しか開いていません。開いた区域で釣りができるかは案内に書かれていないため、伏木港事務所に確かめてください。富山県高岡市吉久にある場所です。",
    limitedAccess: true,
  },
  // 水橋漁港
  "mizuhashi-gyokou-toyama": {
    fishingBan: {
      scope: "partial",
      reason: "水橋漁港にある水橋フィッシャリーナの堤防は釣り場として紹介されていますが、立入禁止の区域があり、近年増えていると富山県の観光サイトが注意しています。どこが禁止かは書かれていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.info-toyama.com/stories/tsuri_mizuhashi", "https://www.pref.toyama.jp/1615/sangyou/nourinsuisan/nousangyoson/kj00015736/kj00015736-004-01.html"],
      sourceNote: "富山県の観光サイト「とやま観光ナビ」の記事（2023年3月ごろの内容）です。区域を示した管理者の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※水橋漁港の堤防には立入禁止の区域があり、増えているとの情報があります（富山の観光サイト）。範囲は現地の看板で確かめ、柵や表示の先には入らないでください。富山市水橋地区の漁港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 射水市・新湊漁港
  "shinminato-gyokou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "新湊漁港の西防波堤の灯台付近は釣り禁止との情報が、複数の釣りサイトにあります。漁業関係者と釣り人のもめごとが理由とも伝えられていますが、管理者の公式な発表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurigood.com/toyama-prohibited/", "https://fishing-toyama.com/toyama-fishing-banned-spots/", "https://tsuriyoho.com/port/shinminato-gyokou"],
      sourceNote: "釣りサイト3つ（釣りGOOD、2026年8月更新／富山の釣りブログ、2022年10月の投稿を紹介／釣り予報、2026年版）の記述です。同じ情報をもとにしている可能性があり、射水市や富山県、漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※新湊漁港の西防波堤の灯台付近は、釣り禁止との情報があります（公式の公表は未確認）。範囲は現地の看板で確かめ、漁の作業をしている場所には入らないでください。内川沿いに広がる漁港で、「日本のベニス」と呼ばれる風情ある港町。",
  },
  // 高岡市・伏木港
  "fushiki-kou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "富山県は、伏木港の左岸1〜3号、右岸3号、万葉ふ頭1〜3号の岸壁などを、国際港の保安のため関係者以外立入禁止としています。万葉ふ頭の東防波堤や国分の岸壁も、県の図で常時立入禁止の区域です。",
      sourceUrls: ["https://www.pref.toyama.jp/1540/tatiirikinsi.html", "https://www.pref.toyama.jp/documents/57128/besshi.pdf", "https://www.pref.toyama.jp/1504/kendodukuri/dourokouwan/kouwan/kj00000353.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※伏木港の左岸・右岸・万葉ふ頭の主な岸壁は、関係者以外立入禁止です（富山県）。岸壁には入らず、立入禁止の表示がない場所を選んでください。富山県高岡市伏木湊町にある場所です。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 富山港（東岩瀬）
  "toyama-kou-higashi-iwase-a11": {
    fishingBan: {
      scope: "partial",
      reason: "富山県は、伏木富山港の富山地区にある1〜5号、6〜8号、10号の岸壁を、国際港の保安のための制限区域とし、関係者以外の立ち入りを禁止しています。荷役の支障になり危険なので、絶対に入らないよう求めています。",
      sourceUrls: ["https://www.pref.toyama.jp/1504/kendodukuri/dourokouwan/kouwan/kj00000353.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※富山港の1〜8号と10号の岸壁は、関係者以外立入禁止です（富山県）。柵や看板のある岸壁には入らず、立入禁止の表示がない場所を選んでください。富山市の主要港で旧北前船の港町。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 海王丸パーク護岸（射水）
  "kaiomaru-park-gogan-imizu-a12": {
    fishingBan: {
      scope: "partial",
      reason: "富山県は、富山新港で魚釣りができる場所を5か所に限っています。海王丸パークのまわりで釣れるのは西波除堤だけで、公園の海側と港側の護岸は、県の地図で釣り禁止区域とされています。",
      sourceUrls: ["https://www.pref.toyama.jp/documents/6155/tsuribasho2025.pdf", "https://www.pref.toyama.jp/1545/kendodukuri/dourokouwan/toyamashinkou/kj00006356.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※海王丸パークの護岸は釣り禁止です（富山県）。すぐ隣の西波除堤だけは、3〜10月の土日祝日の日中に開放されます。それ以外の日や場所では竿を出さないでください。富山県射水市海王町にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 六渡寺海岸
  "rokudonji-kaigan-toyama": {
    fishingLimit: {
      label: "10〜12月はサケをとるのが禁止",
      reason: "富山県の規則で、庄川と小矢部川の河口付近の海では、10月1日から12月31日までサケをとることが禁止されています。二つの河口にはさまれた六渡寺海岸は、県の図でこの区域に入っています。ほかの魚の釣りは対象ではありません。",
      sourceUrls: ["https://www.pref.toyama.jp/1615/kurashi/sportsleisure/leisure/kj00005838.html", "https://www.pref.toyama.jp/documents/7049/01498172.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
};
