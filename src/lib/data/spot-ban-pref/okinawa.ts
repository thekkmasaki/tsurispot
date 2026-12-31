import type { PrefBanEntry } from "./types";

/** 沖縄県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/okinawa.md */
const CONFIRMED = "2026-12-31";

export const OKINAWA_ENTRIES: Record<string, PrefBanEntry> = {
  // 北谷フィッシャリーナ
  "chatan-fisherina-port": {
    fishingBan: {
      scope: "full",
      reason: "北谷フィッシャリーナは、施設の公式サイトが「遊泳や魚釣り」を禁止事項に挙げています。北谷町の条例も、フィッシャリーナで魚介類を捕ることを禁じています。桟橋や岸壁を含め、施設の中で釣りはできません。",
      sourceUrls: ["https://chatan-fisharena.com/about/", "https://www.chatan.jp/reiki/reiki_honbun/q925RG00000919.html"],
      confirmedAt: CONFIRMED,
    },
    description: "北谷町美浜にある、町のフィッシャリーナ（プレジャーボートなどの係留施設）です。施設の公式サイトで魚釣りが禁止事項とされ、町の条例でも魚介類を捕ることが禁じられているため、ここで釣りはできません。散策や食事で訪れるときも竿は出さず、釣りはほかの場所を選んで、現地の表示に従ってください。",
  },
  // 西原きらきらビーチ
  "nishihara-kirakira-beach": {
    fishingBan: {
      scope: "full",
      reason: "西原きらきらビーチのある西原・与那原マリンパークは、公式サイトで「釣りはできません」と案内しています。ビーチだけでなく、マリンパークの中での釣りが禁止とされています。",
      sourceUrls: ["https://xn--pck7csb8b4b1c.com/%E8%A5%BF%E5%8E%9F%E3%82%AD%E3%83%A9%E3%82%AD%E3%83%A9%E3%83%93%E3%83%BC%E3%83%81/", "http://xn--pck7csb8b4b1c.com/en/important-points/"],
      confirmedAt: CONFIRMED,
    },
    description: "沖縄本島の東海岸、西原町にある人工ビーチです。ビーチを含むマリンパークの公式サイトが、園内での釣りを禁止しているため、ここで釣りはできません。海水浴や散策で利用するときも竿は出さず、釣りはほかの場所を選んで、現地の表示や管理者の案内に従ってください。",
  },
  // 宜野湾マリーナ
  "ginowan-marina": {
    fishingBan: {
      scope: "partial",
      reason: "宜野湾港マリーナのうち、船が停泊しているマリーナの中は釣り禁止だと、釣りサイトが伝えています。海浜公園の側や灯台のある堤防は、釣り場として紹介されています。沖縄県の公式の案内では、釣りの決まりを確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turido.net/ginowanmarina/"],
      sourceNote: "釣りサイト1件（2024年7月公開、2026年4月更新）。沖縄県・マリーナの公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※船が停泊しているマリーナの中は釣り禁止との情報があります。桟橋や係留場所では竿を出さず、釣ってよい範囲は現地の看板とマリーナの案内で確かめてください。沖縄本島中部の宜野湾市にあるマリーナ。防波堤ではアジやイワシのサビキ釣りが楽しめ、マリーナ内のテトラ帯ではミーバイの根魚釣りも可能。",
    limitedAccess: true,
  },
  // 糸満漁港
  "itoman-port": {
    fishingBan: {
      scope: "partial",
      reason: "糸満漁港の一角にある糸満フィッシャリーナは、公式の利用案内で施設内の魚釣りを禁止しています。このほか、釣り禁止の表示がある突堤もあると釣りブログが伝えています。漁港の全体を禁止する公式の案内は見つかっていません。",
      sourceUrls: ["https://www.fisharena.net/itoman_wp/download/00_users-guide.pdf", "https://fukase-fishing-info.com/fishing-point-06/"],
      sourceNote: "突堤の釣り禁止は釣りブログ1件（2024年12月ごろの訪問、2026年12月更新）。漁港管理者の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※港内の糸満フィッシャリーナでは魚釣りが禁止されています。釣り禁止の表示が出ている突堤もあるとの情報があります。竿を出す前に、現地の看板を確かめてください。沖縄本島最南端の漁港。ウミンチュ（漁師）の街で、セリの見学もできる。タマンやガーラの実績が高い。",
    limitedAccess: true,
  },
  // 本部港
  "motobu-port": {
    fishingBan: {
      scope: "partial",
      reason: "本部港（本部新港）のフェリーが発着する場所は釣り禁止だと、沖縄の釣り具レンタル店のサイトが伝えています。南側の岸壁や防波堤は釣り場として紹介されています。沖縄県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://angler-rent.com/article-1017/"],
      sourceNote: "釣り具レンタル店のサイト1件（2024年7月公開、2026年1月10日更新）。港湾管理者の沖縄県の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※本部港のフェリー発着場所は、釣り禁止との情報があります。乗り場とその付近では竿を出さず、釣ってよい範囲は現地の看板と係員の案内で確かめてください。沖縄美ら海水族館に近い本部港。離島（伊江島・水納島）行きのフェリーが発着する港で、防波堤からアジ類やミーバイが狙える。",
    limitedAccess: true,
  },
  // 石垣港
  "ishigaki-port": {
    fishingBan: {
      scope: "partial",
      reason: "石垣港のうち、南ぬ浜町の海浜緑地（人工ビーチ）では、石垣市が釣りを原則禁止としています。八島町のフェリー乗り場にも、釣り禁止の看板があると地元の釣り船のサイトが伝えています。石垣港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.city.ishigaki.okinawa.jp/soshiki/kowan/isigakisipainuhamatyoukaihinnryokutijinnkoubiti/3337.html", "https://miyagimarine-ishigaki.com/no-fishing-allowed/"],
      sourceNote: "八島町のフェリー乗り場の看板は、石垣島の釣り船のサイト（2026年6月更新）の情報。石垣市の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南ぬ浜町の海浜緑地（人工ビーチ）は、石垣市が釣りを原則禁止としています。八島町のフェリー乗り場も釣り禁止との情報があります。港内では現地の看板を確かめてください。八重山諸島の中心・石垣島の港湾。南国の透明な海に囲まれ、カーエー（フエフキダイ）・ミーバイ・GT（ロウニンアジ）などの南国固有魚が狙える。",
    limitedAccess: true,
  },
  // 具志川漁港
  "gushikawa-port": {
    fishingBan: {
      scope: "partial",
      reason: "具志川漁港（通称・赤野漁港）では、漁港内での釣りが禁止とされ、港内の岸壁に「関係者以外立入禁止」の表示があると、釣りサイト2件が伝えています。隣を流れる天願川は、この情報の対象ではありません。",
      basis: "unofficial",
      sourceUrls: ["https://okinawa-fishing.xyz/okinawa/chubu/uruma/akanogyoko/", "https://uosoku.com/home/okinawa/akanogyo/"],
      sourceNote: "釣りサイト2件（1件は2022年1月更新、1件は日付なし・2026年12月に確認）。うるま市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※具志川漁港（赤野漁港）の港内は、釣り禁止・関係者以外立入禁止との情報があります。港の中には入らず、範囲は現地の表示とうるま市の案内で確かめてください。うるま市具志川の漁港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 読谷村都屋漁港
  "yomitan-toya-port": {
    fishingBan: {
      scope: "partial",
      reason: "都屋漁港の入り口のゲートに、読谷村漁協の「釣り禁止」の大きな看板が立っていると、琉球新報が伝えています。ごみや盗難の被害が理由とされ、釣りサイトも漁港内の釣りは禁止と案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://ryukyushimpo.jp/news/entry-945273.html", "https://turido.net/toyafishingport/"],
      sourceNote: "琉球新報（2019年6月29日）と釣りサイト1件（2024年8月公開、2026年4月更新）。漁協・読谷村の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※都屋漁港は、入り口に漁協の「釣り禁止」の看板があり、漁港内での釣りは禁止との情報があります。港内では竿を出さず、現地の看板と漁協の案内に従ってください。読谷村の西海岸に位置する都屋漁港。残波岬に近い好立地。",
    limitedAccess: true,
  },
  // 豊見城市与根漁港
  "tomigusuku-yone-port": {
    fishingBan: {
      scope: "partial",
      reason: "与根漁港は、糸満漁協の与根支部が釣り禁止にしていると、支部長の挨拶として釣りブログが2017年に伝えています。釣りサイトも「漁港内釣り禁止」の看板があるとしています。豊見城市の公式の案内では、与根漁港の扱いを確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurico.com/2017/12/17/yone/", "https://okinawa-fishing.xyz/okinawa/nanbu/tomisirosi/yonegyoko/"],
      sourceNote: "釣りブログ（2017年12月、漁協支部長の挨拶を紹介）と釣りサイト（2022年1月更新）。漁協・豊見城市の公式ページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※与根漁港には釣り禁止の看板があり、漁港内での釣りは禁止との情報があります。港内では竿を出さず、範囲は現地の看板と豊見城市の案内で確かめてください。沖縄県豊見城市与根にある場所です。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 那覇市三重城港
  "naha-miegusuku-port": {
    fishingBan: {
      scope: "partial",
      reason: "三重城の漁港内（小型船だまり）は釣り禁止で、釣りができるのは外海側に限られると、複数の釣りサイトが伝えています。駐車場のフェンスの裏も立入禁止になったという情報があります。那覇港管理組合や那覇市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukase-fishing-info.com/fishing-point-01/", "https://turido.net/migusuku/"],
      sourceNote: "釣りサイト2件（2026年7月、2026年12月更新）。那覇港管理組合・那覇市の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三重城の漁港内（小型船だまり）は釣り禁止との情報があります。駐車場のフェンスの裏も立入禁止になった可能性があります。範囲は現地の看板で確かめてください。琉球王国時代の三重城（みえぐすく）跡に隣接する防波堤。ゆいレール旭橋駅から車で約5分と那覇市中心部から近く、周辺に有料駐車場（500円〜）とトイレ、コンビニも揃うので観光の合間の短時間釣行にも向く。",
    limitedAccess: true,
  },
  // 佐良浜港
  "sarahama-port": {
    fishingBan: {
      scope: "partial",
      reason: "佐良浜港は、北と南の防波堤がどちらも立入禁止になっていると、釣りサイトが現地の写真つきで伝えています。宮古島市や沖縄県の公式の案内は確認できていません。港の全体を釣り禁止とする情報は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishingnavi-kansai.com/miyakoisland-fishingnavi-sarahamaport/"],
      sourceNote: "釣りサイト1件（2023年2月公開、2025年4月更新、現地の写真つき）。宮古島市・沖縄県の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※佐良浜港の北と南の防波堤は、どちらも立入禁止との情報があります。防波堤には入らないでください。ほかの場所でも、現地の看板を確かめてください。伊良部島の北東部に位置する歴史ある漁港。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 宜野湾漁港
  "ginowan-gyokou-okinawa": {
    fishingBan: {
      scope: "partial",
      reason: "宜野湾新漁港では、入り口から見て左側の船着き場のまわりが釣り禁止だと、釣り具レンタル店のサイトなどが伝えています。左側の公園の先の防波堤もフェンスで入れないとされます。右側では、2022年に禁止の看板が無かったとの記述があります。",
      basis: "unofficial",
      sourceUrls: ["https://angler-rent.com/article-1011/", "https://fukase-fishing-info.com/fishing-point-27/"],
      sourceNote: "釣り具レンタル店のサイト（2026年1月）と釣りブログ（ほかのサイトの情報を紹介）。宜野湾市・漁協の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※宜野湾新漁港の左側の船着き場のまわりは釣り禁止、左側の防波堤は立入禁止との情報があります。漁船のまわりでは竿を出さず、範囲は現地の看板で確かめてください。コンベンションセンターに近くアクセスが良い。無料駐車場やトイレも完備。",
    limitedAccess: true,
  },
  // うるま・平敷屋漁港
  "heshikiya-gyokou-uruma-w6": {
    fishingBan: {
      scope: "partial",
      reason: "平敷屋漁港には古くからの釣り禁止の看板があり、2024年2月の時点で釣り禁止になっていると、釣りサイトが伝えています。別の釣りサイトも同じ看板の情報を載せています。うるま市や漁協の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turido.net/heshikiyakou/", "https://uosoku.com/home/okinawa/heshikiyag/"],
      sourceNote: "釣りサイト2件（1件は2024年2月に現地の看板を確認）。うるま市・漁協の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※平敷屋漁港には釣り禁止の看板があり、港での釣りは禁止との情報があります（2024年2月時点）。竿を出さず、範囲は現地の看板と管理者の案内で確かめてください。うるま市の平敷屋漁港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 国頭・辺土名漁港
  "hentona-gyokou-kunigami-w6": {
    fishingBan: {
      scope: "partial",
      reason: "辺土名漁港の中央にある堤防は立入禁止だと、沖縄の釣り具レンタル店のサイトが伝えています。漁港の全体が釣り禁止という情報は見つからず、沖縄県や国頭村の公式の案内も確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://angler-rent.com/article-1017/"],
      sourceNote: "釣り具レンタル店のサイト1件（2024年7月公開、2026年1月10日更新）。漁港管理者の沖縄県の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※辺土名漁港の中央の堤防は、立入禁止との情報があります。この堤防には入らないでください。ほかの場所でも、現地の看板と漁業者の作業を確かめてください。国頭郡国頭村の辺土名漁港。沖縄本島最北端に近い漁港で、やんばるの森に囲まれた自然豊かなエリア。",
    limitedAccess: true,
  },
  // 金武・金武漁港
  "kin-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "金武町の漁港（浜田漁港）では、港の中での釣りが禁止されていると、釣りサイト3件が伝えています。釣り禁止の看板に加えて監視カメラも設けられたとされています。港の外側は禁止とされていませんが、公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turido.net/hamadagyokou/", "https://uosoku.com/home/okinawa/hamadag/", "https://tsurico.com/2019/04/30/hamada/"],
      sourceNote: "釣りサイト3件（2019年4月、2025年3月更新ほか）。金武町・漁協の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※金武町の浜田漁港は、港の中での釣りが禁止との情報があります。港内では竿を出さず、釣ってよい範囲は現地の看板と金武町の案内で確かめてください。国頭郡金武町の金武漁港。金武湾に面した漁港で、米軍基地に隣接するエリア。",
    limitedAccess: true,
  },
  // 今帰仁・運天港
  "unten-kou-nakijin-w6": {
    fishingBan: {
      scope: "partial",
      reason: "運天港のフェリーが発着する場所とその付近は釣り禁止だと、沖縄の釣り具レンタル店のサイトが伝えています。乗り場の奥の護岸は釣り場として紹介されています。沖縄県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://angler-rent.com/article-1017/"],
      sourceNote: "釣り具レンタル店のサイト1件（2024年7月公開、2026年1月10日更新）。港湾管理者の沖縄県の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※運天港のフェリー発着場所は、釣り禁止との情報があります。乗り場とその付近では竿を出さず、釣ってよい範囲は現地の看板と係員の案内で確かめてください。国頭郡今帰仁村の運天港。世界遺産今帰仁城跡の近くにある港で、沖縄本島北部の良港。",
    limitedAccess: true,
  },
  // 石垣島・石垣港
  "ishigaki-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "石垣港のうち、南ぬ浜町の海浜緑地（人工ビーチ）では、石垣市が釣りを原則禁止としています。八島町のフェリー乗り場にも、釣り禁止の看板があると地元の釣り船のサイトが伝えています。石垣港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.city.ishigaki.okinawa.jp/soshiki/kowan/isigakisipainuhamatyoukaihinnryokutijinnkoubiti/3337.html", "https://miyagimarine-ishigaki.com/no-fishing-allowed/"],
      sourceNote: "八島町のフェリー乗り場の看板は、石垣島の釣り船のサイト（2026年6月更新）の情報。石垣市の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南ぬ浜町の海浜緑地（人工ビーチ）は、石垣市が釣りを原則禁止としています。八島町のフェリー乗り場も釣り禁止との情報があります。港内では現地の看板を確かめてください。石垣市の石垣港。八重山諸島の玄関口で、離島ターミナルがある。",
    limitedAccess: true,
  },
  // 北中城・中城湾港
  "nakagusukuwan-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "中城湾港の新港地区について、沖縄県は沖防波堤への立ち入りを認めておらず、渡し船で渡すことも禁止しています。主な防波堤の立入禁止区域や、保安のための制限区域、荷さばき地などの立入制限も地図で示しています。",
      sourceUrls: ["https://www.pref.okinawa.lg.jp/_res/projects/default_project/_page_/001/013/153/tachiirikinshi.pdf", "https://www.pref.okinawa.lg.jp/machizukuri/kowankuko/1013146/1022455/1013153.html", "https://uosoku.com/home/okinawa/nakagusukuwk/"],
      confirmedAt: CONFIRMED,
    },
    description: "※中城湾港の新港地区では、沖防波堤などの主な防波堤が立入禁止です。岸壁や荷さばき地にも立入制限の区域があります。フェンスや看板の先には入らないでください。中頭郡北中城村の中城湾港。中城湾に面した港で、世界遺産中城城跡の近く。",
    limitedAccess: true,
  },
  // 大宜味・塩屋漁港
  "shioya-gyokou-ogimi-w6": {
    fishingBan: {
      scope: "partial",
      reason: "大宜味村の塩屋漁港は、現在釣り禁止になっていると釣りサイトが伝えています。別の釣りサイトも、禁止の情報があるため漁港を避けてほかの場所を紹介しています。大宜味村の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/okinawa/shioyag/", "https://angler-rent.com/article-1017/"],
      sourceNote: "釣りサイト2件（1件は日付なし、1件は2026年1月10日更新）。大宜味村・漁協の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※塩屋漁港は、現在釣り禁止との情報があります。漁港の中では竿を出さず、範囲と最新の状況は現地の看板や大宜味村の案内で確かめてください。国頭郡大宜味村の塩屋漁港。やんばるの森に囲まれた静かな漁港で、塩屋湾に面する。タマンやアカハタの実績があり、自然豊かな環境での釣りが楽しめる。",
    limitedAccess: true,
  },
  // 北谷・浜川漁港
  "okinawa-chatan-hamagawa-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "浜川漁港には、漁船の安全のため、航路と防波堤のまわりで釣りの仕掛けを投げ込まないよう求める北谷町の看板があると、釣りサイトが2024年11月の訪問で伝えています。門が開くのは7時から19時とされています。",
      basis: "unofficial",
      sourceUrls: ["https://turido.net/hamakawagyoko/", "https://okinawa-fishing.xyz/okinawa/chubu/chatan-town/hamakawagyoko/"],
      sourceNote: "釣りサイト2件（2024年11月の現地訪問、2022年更新）。看板の内容は北谷町の公式ページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※浜川漁港では、航路と防波堤のまわりで仕掛けを投げることが禁止されているとの情報があります（町の看板）。門が開くのは7〜19時です。現地の看板で確かめてください。中頭郡北谷町、北谷の市街地に近い小規模漁港。観光地アメリカンビレッジ近くで、旅行ついでに竿が出しやすい立地。",
  },
  // 三重城漁港
  "miegusuku-gyokou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "三重城の漁港内（小型船だまり）は釣り禁止で、釣りができるのは外海側に限られると、複数の釣りサイトが伝えています。駐車場のフェンスの裏も立入禁止になったという情報があります。那覇港管理組合や那覇市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukase-fishing-info.com/fishing-point-01/", "https://turido.net/migusuku/"],
      sourceNote: "釣りサイト2件（2026年7月、2026年12月更新）。那覇港管理組合・那覇市の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三重城の漁港内（小型船だまり）は釣り禁止との情報があります。駐車場のフェンスの裏も立入禁止になった可能性があります。範囲は現地の看板で確かめてください。那覇市の都市型漁港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 金武漁港
  "kin-gyokou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "金武町の漁港（浜田漁港）では、港の中での釣りが禁止されていると、釣りサイト3件が伝えています。釣り禁止の看板に加えて監視カメラも設けられたとされています。港の外側は禁止とされていませんが、公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://turido.net/hamadagyokou/", "https://uosoku.com/home/okinawa/hamadag/", "https://tsurico.com/2019/04/30/hamada/"],
      sourceNote: "釣りサイト3件（2019年4月、2025年3月更新ほか）。金武町・漁協の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※金武町の浜田漁港は、港の中での釣りが禁止との情報があります。港内では竿を出さず、釣ってよい範囲は現地の看板と金武町の案内で確かめてください。沖縄県金武町の金武湾に面した漁港。マングローブが近くリーフフィッシングも楽しめる。",
    limitedAccess: true,
  },
  // 石垣島川平湾
  "ishigaki-kabira-bay": {
    fishingLimit: {
      label: "貝・エビ・カニなどの採捕禁止（区域あり）",
      reason: "沖縄県は川平湾の一部を「川平保護水面」に指定し、魚類、タコ、イカ、ヒトエグサ以外の生き物をとることを一年じゅう禁止しています。貝やエビ、カニなどは、エサ用でもとれません。魚やイカを釣ることは、この禁止の対象外です。",
      sourceUrls: ["https://www.pref.okinawa.lg.jp/_res/projects/default_project/_page_/001/011/225/kabira_keikaku.pdf", "https://www.pref.okinawa.jp/shigoto/suisangyo/1011050/1011225.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 石垣島・川平湾周辺
  "ishigaki-kabira-wan-s8": {
    fishingLimit: {
      label: "貝・エビ・カニなどの採捕禁止（区域あり）",
      reason: "沖縄県は川平湾の一部を「川平保護水面」に指定し、魚類、タコ、イカ、ヒトエグサ以外の生き物をとることを一年じゅう禁止しています。貝やエビ、カニなどは、エサ用でもとれません。魚やイカを釣ることは、この禁止の対象外です。",
      sourceUrls: ["https://www.pref.okinawa.lg.jp/_res/projects/default_project/_page_/001/011/225/kabira_keikaku.pdf", "https://www.pref.okinawa.jp/shigoto/suisangyo/1011050/1011225.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
