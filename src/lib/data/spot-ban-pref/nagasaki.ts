import type { PrefBanEntry } from "./types";

/** 長崎県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/nagasaki.md */
const CONFIRMED = "2026-12-31";

export const NAGASAKI_ENTRIES: Record<string, PrefBanEntry> = {
  // 長崎港
  "nagasaki-port": {
    fishingBan: {
      scope: "partial",
      reason: "長崎県は、国際航海船舶が使う長崎港の松が枝・出島・小ヶ倉柳の岸壁を制限区域に定め、フェンスやゲートを置いて関係者以外の立入りを禁止しています。",
      sourceUrls: ["https://www.pref.nagasaki.jp/doc/39451.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※長崎港の松が枝岸壁・出島岸壁・小ヶ倉の柳ふ頭の一部は、関係者以外立入禁止です。フェンスやゲートの中には入らず、ほかの場所でも現地の表示を確かめてください。歴史ある長崎市の港湾。女神大橋の下や長崎港周辺の防波堤ではアジやサバのサビキ釣りが楽しめる。",
    limitedAccess: true,
  },
  // 壱岐島郷ノ浦港
  "iki-gonoura-port": {
    fishingBan: {
      scope: "partial",
      reason: "長崎県は、国際航海船舶が使う壱岐の郷ノ浦港の水深7.5mの岸壁を制限区域に定め、フェンスやゲートを置いて関係者以外の立入りを禁止しています。郷ノ浦町では、4〜6月にアオリイカの自主禁漁もあります。",
      sourceUrls: ["https://www.pref.nagasaki.jp/doc/39451.html", "https://www.pref.nagasaki.jp/fs/4/2/1/0/5/_/gounoura1.pdf", "https://www.city.iki.nagasaki.jp/soshiki/suisanka/6850.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※郷ノ浦港の大型船用の岸壁（水深7.5m）は、関係者以外立入禁止の制限区域です。フェンスの中には入らないでください。壱岐では4〜6月、アオリイカ釣りを控えるよう市が呼びかけています。玄界灘に浮かぶ壱岐島の中心港。",
    limitedAccess: true,
  },
  // 対馬・厳原港
  "tsushima-izuhara-w6": {
    fishingBan: {
      scope: "partial",
      reason: "長崎県は、国際航海船舶が使う対馬の厳原港の厳原1号・3号・4号岸壁を制限区域に定め、フェンスやゲートを置いて関係者以外の立入りを禁止しています。",
      sourceUrls: ["https://www.pref.nagasaki.jp/doc/39451.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※厳原港の1号・3号・4号岸壁は、関係者以外立入禁止の制限区域です。フェンスやゲートの中には入らず、ほかの岸壁や防波堤でも現地の表示を確かめてください。対馬市厳原の主要港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 長崎港・水辺の森公園
  "nagasaki-mizubenomori-w6": {
    fishingBan: {
      scope: "partial",
      reason: "長崎県は、国際航海船舶が使う長崎港の出島岸壁を制限区域に定め、フェンスやゲートを置いて関係者以外の立入りを禁止しています。出島岸壁は水辺の森公園のすぐ海側にあります。",
      sourceUrls: ["https://www.pref.nagasaki.jp/doc/39451.html", "https://www.pref.nagasaki.jp/fs/8/1/2/_/________.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※水辺の森公園の隣にある出島岸壁は、関係者以外立入禁止の制限区域です。公園の岸で釣りができるかは公式ページに記載がないので、竿を出す前に公園の管理事務所か現地の表示で確かめてください。長崎港に隣接する水辺の森公園。",
    limitedAccess: true,
  },
  // 壱岐・郷ノ浦港
  "iki-gounoura-w6": {
    fishingBan: {
      scope: "partial",
      reason: "長崎県は、国際航海船舶が使う壱岐の郷ノ浦港の水深7.5mの岸壁を制限区域に定め、フェンスやゲートを置いて関係者以外の立入りを禁止しています。郷ノ浦町では、4〜6月にアオリイカの自主禁漁もあります。",
      sourceUrls: ["https://www.pref.nagasaki.jp/doc/39451.html", "https://www.pref.nagasaki.jp/fs/4/2/1/0/5/_/gounoura1.pdf", "https://www.city.iki.nagasaki.jp/soshiki/suisanka/6850.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※郷ノ浦港の大型船用の岸壁（水深7.5m）は、関係者以外立入禁止の制限区域です。フェンスの中には入らないでください。壱岐では4〜6月、アオリイカ釣りを控えるよう市が呼びかけています。壱岐市郷ノ浦の主要港。玄界灘の島で豊かな漁場に恵まれている。",
    limitedAccess: true,
  },
  // 三重漁港
  "mie-gyokou-nagasaki": {
    fishingBan: {
      scope: "partial",
      reason: "三重地区の新長崎漁港では魚市場の周辺が立入禁止だと、2つの釣りサイトが伝えています。うち1つは、三重漁港の南側の波止も関係者以外立入禁止としています。長崎県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba4/nagasakisi.html", "https://uosoku.com/nagasakishi/"],
      sourceNote: "釣りサイト2件（1件は2024年9月更新、もう1件は日付なし）の情報。漁港を管理する長崎県の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※新長崎漁港の魚市場の周辺と、三重漁港の南側の波止は、立入禁止と釣りサイトが伝えています。看板や柵の先には入らず、竿を出す前に現地の表示を確かめてください。長崎市西海岸の三重地区にあり外海に面して魚種が豊富。",
    limitedAccess: true,
  },
  // 五島・福江港
  "fukue-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "長崎県は、国際航海船舶が使う五島の福江港の大波止岸壁の一部を制限区域に定め、フェンスやゲートを置いて関係者以外の立入りを禁止しています。",
      sourceUrls: ["https://www.pref.nagasaki.jp/doc/39451.html", "https://www.pref.nagasaki.jp/fs/1/2/5/5/2/_/____________________________.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※福江港の大波止岸壁には、関係者以外立入禁止の制限区域があります。フェリーターミナルの先にある大型船用の岸壁です。ゲートの中には入らず、ほかの場所でも現地の表示を確かめてください。五島市福江の主要港。五島列島最大の島の玄関口。",
    limitedAccess: true,
  },
  // 長崎・神の島
  "kaminoshima-nagasaki-w6": {
    fishingBan: {
      scope: "partial",
      reason: "神ノ島の沖に延びる通称「1キロ堤防」は釣り禁止の区域だと、長崎市の釣具店が2024年1月時点の情報として案内しています。神ノ島のほかの波止には、禁止の記載はありません。県や市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.fishing-ogawa.com/tenpo/turiba.php?area=42"],
      sourceNote: "長崎市の釣具店1件（2024年1月時点）の情報。堤防を管理する長崎県の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※神ノ島の通称「1キロ堤防」は釣り禁止と、地元の釣具店が案内しています。この堤防には入らず、ほかの波止や護岸でも、竿を出す前に現地の看板を確かめてください。長崎市神ノ島の護岸。長崎港の入口に位置し、潮通しが良い。",
  },
  // 平戸・宮ノ浦漁港
  "miyanoura-hirado-w6": {
    fishingBan: {
      scope: "partial",
      reason: "平戸島の南端にある宮ノ浦漁港は、稚魚の放流のため港内での魚釣りが禁止で、東の防波堤も立入禁止だと、複数の釣りサイトが伝えています。長崎県や平戸市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/nagasakihiradojimanannbu.html", "https://fukuoka-fishing.com/entry/hirado-eging", "https://tsuriyoho.com/port/hirado-kou"],
      sourceNote: "釣りサイト3件（2026年4月更新の記事を含む）の情報。長崎県・平戸市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※宮ノ浦漁港は、稚魚の放流のため港内での釣りが禁止で、東の防波堤も立入禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。平戸島の南部にある漁港です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 平戸・春日港
  "hirado-kasuga-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "平戸市春日町の港（新獅子漁港の春日地区）は釣り禁止になっていると、平戸の釣りを紹介する2つのサイトが伝えています。一つは2026年4月に更新された記事です。長崎県や平戸市、漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-fishing.com/entry/hirado-eging", "https://tsuriyoho.com/port/hirado-kou"],
      sourceNote: "釣りサイト2件（2026年4月更新の記事と、SNSの情報をまとめたページ）の情報。長崎県・平戸市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※春日の漁港は釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。平戸島の西側、春日の集落に近い小さな漁港です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 佐世保・俵ヶ浦
  "sasebo-tawaraga-ura-s8": {
    fishingBan: {
      scope: "partial",
      reason: "佐世保市は、市の港湾部が管理する岸壁や防波堤などの一部で、釣りや関係者以外の立入りを禁止しています。禁止場所の位置図（2025年6月30日付）に、俵ヶ浦地区が載っています。",
      sourceUrls: ["https://www.city.sasebo.lg.jp/kouwan/koukanri/turi.html", "https://www.city.sasebo.lg.jp/documents/30154/tsurikinshir70630.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※俵ヶ浦の港は、立入り・釣り禁止の場所として佐世保市の位置図に載っています。港の岸壁や防波堤には入らず、出かける前に市の位置図と現地の表示を確かめてください。佐世保港の入口にある俵ヶ浦半島。周辺の磯場ではクロダイの実績も高い。",
  },
  // 平戸・白浜港
  "hirado-shirahama-kou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "平戸市の白浜港は、西の波止の途中にフェンスがあり、先端側は立入禁止だと釣りサイトが伝えています。2026年4月更新の別の記事は、白浜港を釣り禁止の場所に挙げています。公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/nagasakihiradojimahokubu.html", "https://fukuoka-fishing.com/entry/hirado-eging", "http://www-nagata-note.ldblog.jp/archives/6815532.html"],
      sourceNote: "釣りサイト2件（1件は2026年4月更新）とブログ1件（2013年9月）の情報。範囲は記事で食い違い、公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※白浜港の西の波止は、途中のフェンスから先が立入禁止と釣りサイトが伝えています。港全体を釣り禁止とする記事もあります。フェンスの先には入らず、竿を出す前に現地の看板を確かめてください。平戸島西岸の白浜港。平戸の夕日が美しいロケーション。",
    limitedAccess: true,
  },
  // 福江港ターミナル周辺
  "fukue-kou-terminal-s8": {
    fishingBan: {
      scope: "partial",
      reason: "長崎県は、国際航海船舶が使う五島の福江港の大波止岸壁の一部を制限区域に定め、フェンスやゲートを置いて関係者以外の立入りを禁止しています。ターミナルに続く大型船用の岸壁が対象です。",
      sourceUrls: ["https://www.pref.nagasaki.jp/doc/39451.html", "https://www.pref.nagasaki.jp/fs/1/2/5/5/2/_/____________________________.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※福江港ターミナルの隣にある大波止岸壁の一部は、関係者以外立入禁止の制限区域です。岸壁で竿を出す前に、制限区域の外かどうかを現地の表示で確かめてください。五島列島・福江島の玄関口。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 佐世保・相浦港
  "sasebo-ainoura-kou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "佐世保市は、市の港湾部が管理する岸壁や防波堤などの一部で、釣りや関係者以外の立入りを禁止しています。禁止場所の位置図（2025年6月30日付）に、相浦市営桟橋の待合所周辺と浄土ヶ浦が載っています。",
      sourceUrls: ["https://www.city.sasebo.lg.jp/kouwan/koukanri/turi.html", "https://www.city.sasebo.lg.jp/documents/30154/tsurikinshir70630.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※相浦港では、市営桟橋の待合所の周辺と浄土ヶ浦が、立入り・釣り禁止の場所として市の位置図に載っています。この2か所を避け、出かける前に佐世保市の位置図を確かめてください。佐世保市相浦の港。周辺は小型だが根魚も豊富で探り釣りが面白い。",
  },
  // 対馬・比田勝港
  "tsushima-hitakatsu-kou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "長崎県は、国際航海船舶が使う対馬の比田勝港の国際ふ頭の岸壁（B）を制限区域に定め、フェンスやゲートを置いて関係者以外の立入りを禁止しています。",
      sourceUrls: ["https://www.pref.nagasaki.jp/doc/39451.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※比田勝港の国際ふ頭の岸壁（B）は、関係者以外立入禁止の制限区域です。フェンスやゲートの中には入らず、ほかの岸壁や防波堤でも現地の表示を確かめてください。対馬北端の比田勝港。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 平戸・前津吉港
  "nagasaki-hirado-maetsuyoshi-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "前津吉港は釣り禁止になっていると、平戸の釣りを紹介する2つのサイトが伝えています。一つは2026年4月に更新された記事です。長崎県や平戸市、漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-fishing.com/entry/hirado-eging", "https://tsuriyoho.com/port/hirado-kou"],
      sourceNote: "釣りサイト2件（2026年4月更新の記事と、SNSの情報をまとめたページ）の情報。長崎県・平戸市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※前津吉港は釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。平戸島の南部にある、フェリーも発着する港です。入れる場所でも、作業中の人や船を優先してください。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 平戸・根獅子漁港
  "nagasaki-hirado-neshiko-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "根獅子の漁港（新獅子漁港の根獅子地区）は釣り禁止になっていると、平戸の釣りを紹介する2つのサイトが伝えています。一つは2026年4月に更新された記事です。長崎県や平戸市、漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-fishing.com/entry/hirado-eging", "https://tsuriyoho.com/port/hirado-kou"],
      sourceNote: "釣りサイト2件（2026年4月更新の記事と、SNSの情報をまとめたページ）の情報。長崎県・平戸市・漁協の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※根獅子の漁港は釣り禁止との情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。平戸島の西海岸、根獅子の砂浜の隣にある漁港です。隣の砂浜は含まれないとされます。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 鹿町漁港
  "shikamachi-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "佐世保市は、鹿町漁港を含む市管理の漁港で、魚釣りを遠慮するよう案内しています。釣りサイトは、鹿町漁港の南北の波止がどちらも釣り禁止になったと伝えています（2022年5月時点）。",
      basis: "unofficial",
      sourceUrls: ["https://www.city.sasebo.lg.jp/nourinsuisan/suisank/gyokou-turi-korona.html", "https://k.turihiroba.com/turiba5/nagasakisasebosi.html", "https://www.bakatsuri.com/entry/2021/05/09/%E4%BD%90%E4%B8%96%E4%BF%9D%E5%8C%97%E9%83%A8%E5%9C%B0%E5%8C%BA%E3%80%82%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E5%A0%B4%E6%89%80%E3%81%8C%E6%80%A5%E9%80%9F%E3%81%AB%E5%A2%97%E5%8A%A0"],
      sourceNote: "波止が釣り禁止という点は、釣りサイト1件（2022年5月）とブログ1件（2021年5月）の情報。佐世保市の公式ページで確認できたのは「魚釣りの遠慮のお願い」まで",
      confirmedAt: CONFIRMED,
    },
    description: "※鹿町漁港の南北の波止は釣り禁止と、釣りサイトが伝えています。佐世保市も、市管理の漁港での魚釣りを遠慮するよう案内しています。漁港の中では竿を出さず、ほかの場所を選んでください。佐世保市鹿町町の九十九島エリアの漁港。リアス式海岸の入り組んだ地形でチヌやメバルが年中釣れる穏やかなポイント。",
    limitedAccess: true,
  },
  // 俵ヶ浦漁港
  "tawaregaura-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "佐世保市は、市の港湾部が管理する岸壁や防波堤などの一部で、釣りや関係者以外の立入りを禁止しています。禁止場所の位置図（2025年6月30日付）に、俵ヶ浦地区が載っています。",
      sourceUrls: ["https://www.city.sasebo.lg.jp/kouwan/koukanri/turi.html", "https://www.city.sasebo.lg.jp/documents/30154/tsurikinshir70630.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※俵ヶ浦の港は、立入り・釣り禁止の場所として佐世保市の位置図に載っています。港の岸壁や防波堤には入らず、出かける前に市の位置図と現地の表示を確かめてください。佐世保市の九十九島南端に位置する漁港。潮当たりが良く根魚が豊富。",
  },
  // 生月大橋下
  "ikitsuki-bridge-w6": {
    fishingLimit: {
      label: "アオリイカは5〜9月禁漁（生月島全域）",
      reason: "生月島では、5月から9月までアオリイカが禁漁だと、九州の釣具店の2026年のお知らせと釣りサイトが伝えています。島の全域が対象です。ほかの魚の釣りを禁じるものではありません。漁協や平戸市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/", "https://fukuoka-fishing.com/entry/hirado-eging", "https://uosoku.com/home/kyuu/nagasaki/ikituki/"],
      sourceNote: "釣具店のお知らせ1件（2026年5月）と釣りサイト2件（2026年4月更新）の情報。漁協・平戸市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 西海・大瀬戸港
  "saikai-oseto-kou-w6": {
    fishingLimit: {
      label: "アオリイカは4月下旬〜8月禁漁",
      reason: "大瀬戸町漁協の管内では、4月下旬から8月末までアオリイカが禁漁だと、九州の釣具店が2026年のお知らせで案内しています。ほかの魚の釣りを禁じるものではありません。漁協や西海市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/"],
      sourceNote: "釣具店のお知らせ1件（2026年5月4日）の情報。漁協・西海市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 生月・舘浦漁港
  "ikitsuki-tateura-w6": {
    fishingLimit: {
      label: "アオリイカは5〜9月禁漁（生月島全域）",
      reason: "生月島では、5月から9月までアオリイカが禁漁だと、九州の釣具店の2026年のお知らせと釣りサイトが伝えています。島の全域が対象です。ほかの魚の釣りを禁じるものではありません。漁協や平戸市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/", "https://fukuoka-fishing.com/entry/hirado-eging", "https://uosoku.com/home/kyuu/nagasaki/ikituki/"],
      sourceNote: "釣具店のお知らせ1件（2026年5月）と釣りサイト2件（2026年4月更新）の情報。漁協・平戸市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 壱岐・勝本港
  "iki-katsumoto-kou-w6": {
    fishingLimit: {
      label: "アオリイカは4〜6月は控える（市のお願い）",
      reason: "壱岐市によると、勝本町の全域では漁業者が産卵期のアオリイカ（水イカ）を自主禁漁にしていて、2026年は4月1日から6月30日までです。市は、漁業者以外の釣り人にもこの期間はアオリイカを釣らないよう協力を求めています。",
      sourceUrls: ["https://www.city.iki.nagasaki.jp/soshiki/suisanka/6850.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 壱岐・芦辺港
  "iki-ashibe-kou-s8": {
    fishingLimit: {
      label: "アオリイカは4〜6月は控える（市のお願い）",
      reason: "壱岐市によると、芦辺町の谷江川より南では漁業者が産卵期のアオリイカ（水イカ）を自主禁漁にしていて、2026年は4月1日から6月30日までです。市は、漁業者以外の釣り人にもこの期間はアオリイカを釣らないよう協力を求めています。",
      sourceUrls: ["https://www.city.iki.nagasaki.jp/soshiki/suisanka/6850.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 生月・壱部港
  "nagasaki-ikitsuki-ichibu-bulk": {
    fishingLimit: {
      label: "アオリイカは5〜9月禁漁（生月島全域）",
      reason: "生月島では、5月から9月までアオリイカが禁漁だと、九州の釣具店の2026年のお知らせと釣りサイトが伝えています。島の全域が対象です。ほかの魚の釣りを禁じるものではありません。漁協や平戸市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/", "https://fukuoka-fishing.com/entry/hirado-eging", "https://uosoku.com/home/kyuu/nagasaki/ikituki/"],
      sourceNote: "釣具店のお知らせ1件（2026年5月）と釣りサイト2件（2026年4月更新）の情報。漁協・平戸市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 生月・山田免港
  "nagasaki-ikitsuki-yamada-bulk": {
    fishingLimit: {
      label: "アオリイカは5〜9月禁漁（生月島全域）",
      reason: "生月島では、5月から9月までアオリイカが禁漁だと、九州の釣具店の2026年のお知らせと釣りサイトが伝えています。島の全域が対象です。ほかの魚の釣りを禁じるものではありません。漁協や平戸市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/", "https://fukuoka-fishing.com/entry/hirado-eging", "https://uosoku.com/home/kyuu/nagasaki/ikituki/"],
      sourceNote: "釣具店のお知らせ1件（2026年5月）と釣りサイト2件（2026年4月更新）の情報。漁協・平戸市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 生月・御崎地磯
  "nagasaki-ikitsuki-misaki-bulk": {
    fishingLimit: {
      label: "アオリイカは5〜9月禁漁（生月島全域）",
      reason: "生月島では、5月から9月までアオリイカが禁漁だと、九州の釣具店の2026年のお知らせと釣りサイトが伝えています。島の全域が対象です。ほかの魚の釣りを禁じるものではありません。漁協や平戸市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/", "https://fukuoka-fishing.com/entry/hirado-eging", "https://uosoku.com/home/kyuu/nagasaki/ikituki/"],
      sourceNote: "釣具店のお知らせ1件（2026年5月）と釣りサイト2件（2026年4月更新）の情報。漁協・平戸市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 西海・雪浦港
  "nagasaki-saikai-yukinoura-bulk": {
    fishingLimit: {
      label: "アオリイカは4月下旬〜8月禁漁",
      reason: "大瀬戸町漁協の管内では、4月下旬から8月末までアオリイカが禁漁だと、九州の釣具店が2026年のお知らせで案内しています。ほかの魚の釣りを禁じるものではありません。漁協や西海市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/"],
      sourceNote: "釣具店のお知らせ1件（2026年5月4日）の情報。漁協・西海市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 西海・大瀬戸漁港
  "saikai-oseto-gyokou-a9": {
    fishingLimit: {
      label: "アオリイカは4月下旬〜8月禁漁",
      reason: "大瀬戸町漁協の管内では、4月下旬から8月末までアオリイカが禁漁だと、九州の釣具店が2026年のお知らせで案内しています。ほかの魚の釣りを禁じるものではありません。漁協や西海市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/"],
      sourceNote: "釣具店のお知らせ1件（2026年5月4日）の情報。漁協・西海市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 生月島・舘浦港
  "ikitsukijima-tateura-a10": {
    fishingLimit: {
      label: "アオリイカは5〜9月禁漁（生月島全域）",
      reason: "生月島では、5月から9月までアオリイカが禁漁だと、九州の釣具店の2026年のお知らせと釣りサイトが伝えています。島の全域が対象です。ほかの魚の釣りを禁じるものではありません。漁協や平戸市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://marukin-net.co.jp/%E3%82%A4%E3%82%AB%E9%87%A3%E3%82%8A%E7%A6%81%E6%BC%81%E6%9C%9F%E9%96%93%E3%81%A8%E3%83%9E%E3%83%8A%E3%83%BC%E9%81%B5%E5%AE%88%E3%81%AE%E3%81%8A%E9%A1%98%E3%81%84%EF%BC%882026%E5%B9%B4%E5%BA%A6/", "https://fukuoka-fishing.com/entry/hirado-eging", "https://uosoku.com/home/kyuu/nagasaki/ikituki/"],
      sourceNote: "釣具店のお知らせ1件（2026年5月）と釣りサイト2件（2026年4月更新）の情報。漁協・平戸市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 芦辺漁港
  "ashibe-gyokou-a12": {
    fishingLimit: {
      label: "アオリイカは4〜7月は控える（市のお願い）",
      reason: "壱岐市によると、芦辺町では漁業者が産卵期のアオリイカ（水イカ）を自主禁漁にしていて、2026年は地区により4月から7月までです。市は、漁業者以外の釣り人にもこの期間はアオリイカを釣らないよう協力を求めています。",
      sourceUrls: ["https://www.city.iki.nagasaki.jp/soshiki/suisanka/6850.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 勝本漁港
  "katsumoto-gyokou-a13": {
    fishingLimit: {
      label: "アオリイカは4〜6月は控える（市のお願い）",
      reason: "壱岐市によると、勝本町の全域では漁業者が産卵期のアオリイカ（水イカ）を自主禁漁にしていて、2026年は4月1日から6月30日までです。市は、漁業者以外の釣り人にもこの期間はアオリイカを釣らないよう協力を求めています。",
      sourceUrls: ["https://www.city.iki.nagasaki.jp/soshiki/suisanka/6850.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
