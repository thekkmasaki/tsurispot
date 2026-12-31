import type { PrefBanEntry } from "./types";

/** 愛知県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/aichi.md */
const CONFIRMED = "2026-12-31";

export const AICHI_ENTRIES: Record<string, PrefBanEntry> = {
  // 師崎漁港
  "morozaki-port": {
    fishingBan: {
      scope: "partial",
      reason: "南知多町の調査報告書（2021年3月）は、師崎港での釣りは漁協が禁止していると、観光協会の話として載せています。南防波堤や高速船の乗り場は立入禁止・釣り禁止で、師崎新港も釣り禁止だと、釣りサイトが伝えています（2026年）。",
      basis: "unofficial",
      sourceUrls: ["https://www.town.minamichita.lg.jp/_res/projects/default_project/_page_/001/004/232/gyoumuitaku2.pdf", "https://uosoku.com/home/tokai/aichi/moro/", "https://tsuricast.jp/aichi/mikawa-bay/minamichita/shin-morozaki-ko"],
      sourceNote: "町が公表した調査の報告書（2021年3月）に載った観光協会の話と、釣りサイトの情報です。漁協や県が自分で出した案内は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※師崎港での釣りは漁協が禁止しているとの記載が、町の報告書にあります。堤防・船の乗り場・師崎新港も立入禁止や釣り禁止とされるので、行く前に必ず確かめてください。愛知県南知多町師崎林崎にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 三河湾蒲郡港
  "mikawa-gamagori-port": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、三河港の蒲郡ふ頭3〜11号岸壁と浜町ふ頭1・2号岸壁（蒲郡市浜町）を制限区域とし、許可を受けた人以外は立ち入れないとしています。ほかの岸壁にも、荷役のじゃまになり危険なため、立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/mikawa-komu/0000036199.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※蒲郡ふ頭3〜11号と浜町ふ頭1・2号の岸壁は、関係者以外立入禁止です。愛知県はほかの岸壁にも入らないよう求めています。釣ってよい場所か、看板で確かめてください。三河湾に面した蒲郡の港。竹島水族館やラグーナテンボスが近い。",
    limitedAccess: true,
  },
  // 名古屋港9号地堤防
  "nagoya-9gochi-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "名古屋港の9号地（潮見ふ頭）では、南と東の堤防が立入禁止で、東の入口は2023年度に入れないよう強化されたと、釣りサイトが伝えています。9号地の全体を立入禁止とする釣りサイトもあります。名古屋港管理組合の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/nagoya9/", "https://tomisatonoseki.com/nagoya-port-9gouchi/", "https://tsurigood.com/meiko9/"],
      sourceNote: "釣りサイト3件（2023年11月、2026年9月更新、2026年10月）。名古屋港管理組合の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南と東の堤防は立入禁止、9号地の全体が立入禁止との情報もあります。岸壁の多くは企業の敷地です。看板やフェンスの先には入らず、ほかの釣り場を選んでください。愛知県名古屋市港区潮見町にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 名古屋港ガーデンふ頭護岸
  "nagoya-garden-futo": {
    fishingBan: {
      scope: "partial",
      reason: "名古屋港管理組合は、ガーデンふ頭のW3岸壁を制限区域とし、正当な理由なく立ち入ることはできないとしています。水族館の周りの広場や護岸で釣りができるかどうかは、管理組合のページに書かれていません。",
      sourceUrls: ["https://www.port-of-nagoya.jp/shokai/hoan/hoantaisaku/index.html", "https://www.port-of-nagoya.jp/_res/projects/default_project/_page_/001/001/140/nagoyako-seigenkuiki202504.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※ガーデンふ頭のW3岸壁は制限区域で、関係者以外立入禁止です。ほかの護岸で釣りをしてよいかは公式に書かれていないので、現地の看板を必ず確かめてください。愛知県名古屋市港区港町1 ガーデンふ頭にある場所です。",
    limitedAccess: true,
  },
  // 師崎港堤防
  "morozaki-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "南知多町の調査報告書（2021年3月）は、師崎港での釣りは漁協が禁止していると、観光協会の話として載せています。南防波堤などの堤防も立入禁止になっていると、釣りサイト2件が伝えています（2026年）。",
      basis: "unofficial",
      sourceUrls: ["https://www.town.minamichita.lg.jp/_res/projects/default_project/_page_/001/004/232/gyoumuitaku2.pdf", "https://uosoku.com/home/tokai/aichi/moro/", "https://tsuriyoho.com/port/morozaki-kou"],
      sourceNote: "町が公表した調査の報告書（2021年3月）に載った観光協会の話と、釣りサイトの情報です。漁協や県が自分で出した案内は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※師崎港での釣りは漁協が禁止しているとの記載が、町の報告書にあります。堤防も立入禁止との情報があります。漁協や県の公表は確認できていないので、現地の看板で確かめてください。知多半島の先端、篠島や日間賀島への船が出る港の堤防です。",
    limitedAccess: true,
  },
  // 河和港堤防
  "kowa-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "河和港では、南側の堤防に立入禁止になっている場所があると、釣りサイトが伝えています（2026年11月更新）。2024年8月には、改修工事のため灯台と港内の一部が立入禁止だとする情報もありました。愛知県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/kouwa/", "https://tsurigood.com/aichi-2024-embankment/"],
      sourceNote: "釣りサイト2件（2024年8月、2026年11月更新）。愛知県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南側の堤防に立入禁止の場所があり、2024年には工事で灯台の周りと港内の一部も立入禁止との情報がありました。今の範囲を、現地の看板で確かめてください。知多半島東岸の河和港。名鉄河和線の終着駅から近く、電車釣行も可能な利便性抜群のスポット。",
    limitedAccess: true,
  },
  // 常滑りんくう護岸
  "tokoname-rinku-gokan": {
    fishingBan: {
      scope: "partial",
      reason: "常滑りんくうビーチの公式の利用ルールは、海水浴場の中での魚釣りを禁止しています。りんくうで釣りができるのは釣り護岸だけで、空港の連絡橋に向けた投げ釣りも禁止だと、釣具店や釣りサイトが伝えています。",
      sourceUrls: ["https://rinku-beach.jp/rules", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=195", "https://hama-angler.com/archives/34638"],
      confirmedAt: CONFIRMED,
    },
    description: "※りんくうビーチの海水浴場の中は魚釣り禁止です。釣りは釣り護岸だけでし、空港の連絡橋に向けて投げないでください。柵や立入禁止の表示の先には入らないでください。中部国際空港に隣接したりんくう港の護岸。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 武豊緑地護岸
  "taketoyo-ryokuchi-gokan": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、武豊緑地と同じ武豊町5号地にある武豊北ふ頭1〜3号岸壁を制限区域とし、許可を受けた人以外は立ち入れないとしています。緑地の南の端もフェンスがあり立入禁止だと、釣りサイトが伝えています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html", "https://fishing-you.com/point-map/pointmap-aichi/taketoyo"],
      confirmedAt: CONFIRMED,
    },
    description: "※となりの武豊北ふ頭の岸壁は関係者以外立入禁止です。緑地の南の端も、フェンスの先は立入禁止との情報があります。釣りは緑地の開放された護岸に限ってください。愛知県武豊町五号地にある場所です。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 衣浦港堤防
  "kinuura-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、衣浦港の中央西ふ頭2〜6号岸壁（半田市11号地）などを制限区域とし、許可を受けた人以外は立ち入れないとしています。ほかの岸壁にも、荷役のじゃまになり危険なため、立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※半田市11号地の中央西ふ頭などの岸壁は、関係者以外立入禁止です。愛知県はほかの岸壁にも入らないよう求めています。釣りは、開放された緑地や護岸に限ってください。碧南市と半田市の境に位置する衣浦港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 吉良サンライズパーク護岸
  "kira-sunrise-park": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県の子育て施設の案内は、吉良サンライズパークの堤防では一年中釣りができる一方、となりの宮崎漁港の施設は関係者以外立入禁止だとしています。宮崎海水浴場の中も、7月から8月は遊泳以外が禁止です。",
      sourceUrls: ["https://hagumin-net.pref.aichi.jp/facility/playground_search_detail/159", "https://aichinow.pref.aichi.jp/spots/detail/1373/"],
      confirmedAt: CONFIRMED,
    },
    description: "※釣りはフェンスのある堤防でできます。となりの漁港施設は関係者以外立入禁止、宮崎海水浴場の中は7月から8月は遊泳以外禁止なので、入らないでください。西尾市吉良町の矢作古川河口近くに位置する護岸。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
  },
  // 半田港堤防
  "handa-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、衣浦港の半田側にある中央西ふ頭（半田市11号地）と亀崎ふ頭（潮干町）の岸壁を制限区域とし、許可を受けた人以外は立ち入れないとしています。ほかの岸壁にも立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※中央西ふ頭と亀崎ふ頭の岸壁は、関係者以外立入禁止です。愛知県はほかの岸壁にも入らないよう求めています。釣りは、開放された場所か看板で確かめてからにしてください。知多半島東岸の半田港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 一色漁港堤防
  "isshiki-gyoko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "一色漁港では、西側の一色さかな広場のまわりに立入禁止・釣り禁止の区域が多いと、釣具店のイシグロが伝えています。漁協の建物側の岸壁と、佐久島行きの船乗り場の近くにも禁止の場所があるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=118", "https://aichi-turi.com/nishioshi-issikigyokou-point/"],
      sourceNote: "釣具店のイシグロと釣りサイトの2件（日付なし、イシグロの地図は2024年11月ごろ）。愛知県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※一色さかな広場のまわり、漁協の建物側、佐久島行きの船乗り場の近くには、立入禁止・釣り禁止の場所があるとの情報があります。看板のない場所だけで釣ってください。西尾市の一色漁港は三河湾に面した大規模漁港。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 東幡豆港堤防
  "higashihazu-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "東幡豆の港では、中央の埠頭が関係者以外立入禁止だと、釣りサイトが伝えています（2026年11月更新）。港を釣り禁止の場所の一覧に入れている釣りサイトもあります。愛知県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/hazu/", "https://tsurigood.com/kinshi/", "https://ameblo.jp/turuturu2013/entry-12949765133.html"],
      sourceNote: "釣りサイト2件と釣り人のブログ1件（2025年12月、2026年11月更新ほか）。愛知県・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※中央の埠頭は関係者以外立入禁止で、港が釣り禁止とする情報もあります。埠頭には入らず、ほかの場所も、現地の看板で釣ってよいか確かめてください。西尾市幡豆地区の小さな漁港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 潮見埠頭護岸
  "shiomi-futo-nagoya": {
    fishingBan: {
      scope: "partial",
      reason: "名古屋港の9号地（潮見ふ頭）では、南と東の堤防が立入禁止で、東の入口は2023年度に入れないよう強化されたと、釣りサイトが伝えています。9号地の全体を立入禁止とする釣りサイトもあります。名古屋港管理組合の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/nagoya9/", "https://tomisatonoseki.com/nagoya-port-9gouchi/", "https://tsurigood.com/meiko9/"],
      sourceNote: "釣りサイト3件（2023年11月、2026年9月更新、2026年10月）。名古屋港管理組合の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南と東の堤防は立入禁止、9号地の全体が立入禁止との情報もあります。岸壁の多くは企業の敷地です。看板やフェンスの先には入らず、ほかの釣り場を選んでください。夜が最も有望な時間帯で、地下鉄名港線築地口駅から徒歩約15分、名古屋高速港明ICから約5分と市街地から通いやすい立地。コンビニと釣具店は近いもののトイレはなく、駐車は周辺の路肩スペースになるためマナーを守る必要があります。",
    limitedAccess: true,
  },
  // 赤羽根港堤防
  "akabane-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "赤羽根漁港では、トラブルやごみ、事故が続いたため、西と東の堤防がどちらも立入禁止になり、2025年12月にフェンスができたと、釣具店の知らせを引くブログなど2件が伝えています。県の三河港務所も立入禁止と答えたとされています。",
      basis: "unofficial",
      sourceUrls: ["https://turimont1.hatenablog.com/entry/2025/12/10/084023", "https://fishhook-line.com/2025/12/16/%e6%84%9b%e7%9f%a5%e7%9c%8c%e7%94%b0%e5%8e%9f%e5%b8%82%e8%b5%a4%e7%be%bd%e6%a0%b9%e7%94%ba%e3%80%80%e8%b5%a4%e7%be%bd%e6%a0%b9%e6%9d%b1%e9%98%b2%e6%b3%a2%e5%a0%a4%e3%80%80%ef%bc%91%ef%bc%92%e6%9c%88/", "https://tsurerun.com/spots/akabane-gyoko"],
      sourceNote: "現地のフェンスを伝えるブログ2件（2025年12月、釣具店2店の知らせの引用を含む）と釣りサイト1件。愛知県のページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※赤羽根漁港の西と東の堤防は立入禁止で、2025年12月にフェンスができたとの情報があります。管理者の公表は確認できていないので、現地の看板で確かめてください。渥美半島の太平洋側にある漁港の堤防です。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // セントレア常滑港前島
  "centrair-tokoname-maejima": {
    fishingBan: {
      scope: "partial",
      reason: "空港島では、セントレア東ICの近くがすべて立入禁止だと、釣りサイトが伝えています。対岸の前島（りんくう町）でも、釣り護岸のほかでの釣りは禁止だと、釣具店のイシグロが伝えています。空港会社や常滑市の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurigood.com/kinshi/", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=195", "https://hama-angler.com/archives/34638"],
      sourceNote: "釣りサイト2件と釣具店のイシグロ（2026年時点）。空港会社・常滑市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※空港島の東IC付近は立入禁止、前島でも釣り護岸のほかは釣り禁止との情報があります。竿を出すなら、対岸の常滑りんくう釣り護岸を選んでください。中部国際空港に近い常滑港の前島埋立地。夜の常夜灯周りはメバリングが好調で、秋（9〜12月）はエギングでアオリイカ、夏〜秋はタコエギでマダコやショアジギングでサワラなど青物も狙える。コンビニが近く（トイレなし）、空港の離着陸を間近に見られるユニークな釣り場。",
  },
  // 豊浜漁港
  "toyohama-gyokou-add5": {
    fishingBan: {
      scope: "partial",
      reason: "豊浜漁港では、魚市場の前の堤防が立入禁止で、投げ釣りとダンゴ釣りも禁止だと、釣りサイト2件が伝えています（2026年）。港内で投げるのは下投げだけとされています。愛知県・漁協の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/toyohama/", "https://sabiki.tsurigood.com/toyohama-gyokou-sabiki/"],
      sourceNote: "釣りサイト2件（2026年9月更新、2026年12月更新）。愛知県・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "港内は投げ釣りとダンゴ釣りが禁止",
      forbidden: ["casting"],
      reason: "豊浜漁港では、投げ釣りとダンゴ釣りが禁止だと、釣りサイト2件が伝えています（2026年）。愛知県や漁協の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/toyohama/", "https://sabiki.tsurigood.com/toyohama-gyokou-sabiki/"],
      sourceNote: "釣りサイト2件（2026年9月更新、2026年12月更新）。愛知県・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※魚市場の前の堤防は立入禁止、投げ釣りとダンゴ釣りも禁止との情報があります。船が近づいたら竿を上げ、作業の場所を避けて、足元を釣ってください。南知多町の豊浜漁港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
    methods: { kisu: "" },
  },
  // 常滑りんくう
  "tokoname-rinku-tsuri": {
    fishingBan: {
      scope: "partial",
      reason: "常滑りんくうビーチの公式の利用ルールは、海水浴場の中での魚釣りを禁止しています。りんくうで釣りができるのは釣り護岸だけで、空港の連絡橋に向けた投げ釣りも禁止だと、釣具店や釣りサイトが伝えています。",
      sourceUrls: ["https://rinku-beach.jp/rules", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=195", "https://hama-angler.com/archives/34638"],
      confirmedAt: CONFIRMED,
    },
    description: "※りんくうビーチの海水浴場の中は魚釣り禁止です。釣りは釣り護岸だけでし、空港の連絡橋に向けて投げないでください。柵や立入禁止の表示の先には入らないでください。中部国際空港セントレア対岸のりんくうエリア。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 半田港
  "handa-kou": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、衣浦港の半田側にある中央西ふ頭（半田市11号地）と亀崎ふ頭（潮干町）の岸壁を制限区域とし、許可を受けた人以外は立ち入れないとしています。ほかの岸壁にも立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※中央西ふ頭と亀崎ふ頭の岸壁は、関係者以外立入禁止です。愛知県はほかの岸壁にも入らないよう求めています。釣りは、開放された場所か看板で確かめてからにしてください。知多半島東岸に位置する穏やかな港。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 名古屋港9号地
  "nagoyako-9gouchi": {
    fishingBan: {
      scope: "partial",
      reason: "名古屋港の9号地（潮見ふ頭）では、南と東の堤防が立入禁止で、東の入口は2023年度に入れないよう強化されたと、釣りサイトが伝えています。9号地の全体を立入禁止とする釣りサイトもあります。名古屋港管理組合の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/nagoya9/", "https://tomisatonoseki.com/nagoya-port-9gouchi/", "https://tsurigood.com/meiko9/"],
      sourceNote: "釣りサイト3件（2023年11月、2026年9月更新、2026年10月）。名古屋港管理組合の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南と東の堤防は立入禁止、9号地の全体が立入禁止との情報もあります。岸壁の多くは企業の敷地です。看板やフェンスの先には入らず、ほかの釣り場を選んでください。周辺に無料の駐車スペースとコンビニがありますがトイレはありません。あおなみ線稲永駅から徒歩約15分です。",
    limitedAccess: true,
  },
  // 亀崎港
  "kamezaki-kou": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、衣浦港の亀崎ふ頭1〜3号岸壁（半田市潮干町）を制限区域とし、許可を受けた人以外は立ち入れないとしています。ほかの岸壁にも、荷役のじゃまになり危険なため、立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※亀崎ふ頭1〜3号岸壁（潮干町）は、関係者以外立入禁止です。ふ頭には入らず、釣りは亀崎海浜緑地のまわりなど、開放された場所に限ってください。愛知県半田市亀崎町にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 武豊港緑地
  "taketoyo-kou-ryokuchi": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、武豊緑地と同じ武豊町5号地にある武豊北ふ頭1〜3号岸壁を制限区域とし、許可を受けた人以外は立ち入れないとしています。緑地の南の端もフェンスがあり立入禁止だと、釣りサイトが伝えています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html", "https://fishing-you.com/point-map/pointmap-aichi/taketoyo"],
      confirmedAt: CONFIRMED,
    },
    description: "※となりの武豊北ふ頭の岸壁は関係者以外立入禁止です。緑地の南の端も、フェンスの先は立入禁止との情報があります。釣りは緑地の開放された護岸に限ってください。無料の駐車場も完備。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 西浦港
  "nishiura-kou": {
    fishingBan: {
      scope: "partial",
      reason: "西浦漁港では、長い波止の途中から先へ入れないようにするフェンスの工事が始まったと、2026年8月に釣り人のブログが伝えています。乗船場の周りには立入禁止の看板があると、釣具店のイシグロも伝えています。",
      basis: "unofficial",
      sourceUrls: ["https://plaza.rakuten.co.jp/uchounotawagoto/diary/202608120000/", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=128"],
      sourceNote: "釣り人のブログ1件（2026年8月12日）と釣具店のイシグロ。蒲郡市・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※長い波止は途中のフェンスから先が、乗船場の周りとともに立入禁止との情報があります（2026年8月）。釣りの前に、現地の看板とフェンスの位置を確かめてください。蒲郡市の温泉街に近い小港。工事や行事で入れる範囲が変わることもあります。",
  },
  // 田原港
  "tahara-kou": {
    fishingBan: {
      scope: "partial",
      reason: "田原港のとなりにある白谷・片浜の埋立地は立入禁止だと、釣りサイト2件が伝えています。田原港を釣り禁止の場所の一覧に入れる釣りサイトもありますが、理由は書かれていません。愛知県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/tani/", "https://turihiroba.com/taharasi.html"],
      sourceNote: "釣りサイト2件（2026年11月更新ほか）。愛知県・田原市の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※となりの白谷・片浜の埋立地は立入禁止との情報があります。埋立地には入らず、港の岸壁も、荷役の場所を避けて現地の看板を確かめてください。渥美半島の付け根に位置する広い港。投げ釣りでキスやカレイ、ルアーでシーバスと多彩な釣りが楽しめる。",
  },
  // 赤羽根港
  "akabane-kou": {
    fishingBan: {
      scope: "partial",
      reason: "赤羽根漁港では、西と東の堤防がどちらも立入禁止になり、2025年12月にフェンスができたと、ブログなど2件が伝えています。県の三河港務所が、港内も関係者以外立入禁止だと答えたとする釣りサイトもあります。",
      basis: "unofficial",
      sourceUrls: ["https://turimont1.hatenablog.com/entry/2025/12/10/084023", "https://fishhook-line.com/2025/12/16/%e6%84%9b%e7%9f%a5%e7%9c%8c%e7%94%b0%e5%8e%9f%e5%b8%82%e8%b5%a4%e7%be%bd%e6%a0%b9%e7%94%ba%e3%80%80%e8%b5%a4%e7%be%bd%e6%a0%b9%e6%9d%b1%e9%98%b2%e6%b3%a2%e5%a0%a4%e3%80%80%ef%bc%91%ef%bc%92%e6%9c%88/", "https://tsurerun.com/spots/akabane-gyoko"],
      sourceNote: "現地のフェンスを伝えるブログ2件（2025年12月）と釣りサイト1件（2026年11月確認）。愛知県のページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※西と東の堤防は立入禁止で、2025年12月にフェンスができたとの情報があります。港内も関係者以外立入禁止とされるので、釣りの場所は港の外の海岸にしてください。太平洋に直面する渥美半島南岸の港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 名古屋港潮見埠頭
  "nagoyakou-shiomi-futou": {
    fishingBan: {
      scope: "partial",
      reason: "名古屋港の9号地（潮見ふ頭）では、南と東の堤防が立入禁止で、東の入口は2023年度に入れないよう強化されたと、釣りサイトが伝えています。9号地の全体を立入禁止とする釣りサイトもあります。名古屋港管理組合の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/nagoya9/", "https://tomisatonoseki.com/nagoya-port-9gouchi/", "https://tsurigood.com/meiko9/"],
      sourceNote: "釣りサイト3件（2023年11月、2026年9月更新、2026年10月）。名古屋港管理組合の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南と東の堤防は立入禁止、9号地の全体が立入禁止との情報もあります。岸壁の多くは企業の敷地です。看板やフェンスの先には入らず、ほかの釣り場を選んでください。愛知県名古屋市港区潮見町にある場所です。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 東幡豆港
  "higashihazu-kou": {
    fishingBan: {
      scope: "partial",
      reason: "東幡豆の港では、中央の埠頭が関係者以外立入禁止だと、釣りサイトが伝えています（2026年11月更新）。港を釣り禁止の場所の一覧に入れている釣りサイトもあります。愛知県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/hazu/", "https://tsurigood.com/kinshi/", "https://ameblo.jp/turuturu2013/entry-12949765133.html"],
      sourceNote: "釣りサイト2件と釣り人のブログ1件（2025年12月、2026年11月更新ほか）。愛知県・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※中央の埠頭は関係者以外立入禁止で、港が釣り禁止とする情報もあります。埠頭には入らず、ほかの場所も、現地の看板で釣ってよいか確かめてください。愛知県西尾市東幡豆町にある場所です。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 西尾 一色漁港
  "nishio-isshiki-gyokou-add5": {
    fishingBan: {
      scope: "partial",
      reason: "一色漁港では、西側の一色さかな広場のまわりに立入禁止・釣り禁止の区域が多いと、釣具店のイシグロが伝えています。漁協の建物側の岸壁と、佐久島行きの船乗り場の近くにも禁止の場所があるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=118", "https://aichi-turi.com/nishioshi-issikigyokou-point/"],
      sourceNote: "釣具店のイシグロと釣りサイトの2件（日付なし、イシグロの地図は2024年11月ごろ）。愛知県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※一色さかな広場のまわり、漁協の建物側、佐久島行きの船乗り場の近くには、立入禁止・釣り禁止の場所があるとの情報があります。看板のない場所だけで釣ってください。西尾市にある一色漁港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 田原 赤羽根漁港
  "tahara-akabane-gyokou-add5": {
    fishingBan: {
      scope: "partial",
      reason: "赤羽根漁港では、西と東の堤防がどちらも立入禁止になり、2025年12月にフェンスができたと、ブログなど2件が伝えています。県の三河港務所が、港内も関係者以外立入禁止だと答えたとする釣りサイトもあります。",
      basis: "unofficial",
      sourceUrls: ["https://turimont1.hatenablog.com/entry/2025/12/10/084023", "https://fishhook-line.com/2025/12/16/%e6%84%9b%e7%9f%a5%e7%9c%8c%e7%94%b0%e5%8e%9f%e5%b8%82%e8%b5%a4%e7%be%bd%e6%a0%b9%e7%94%ba%e3%80%80%e8%b5%a4%e7%be%bd%e6%a0%b9%e6%9d%b1%e9%98%b2%e6%b3%a2%e5%a0%a4%e3%80%80%ef%bc%91%ef%bc%92%e6%9c%88/", "https://tsurerun.com/spots/akabane-gyoko"],
      sourceNote: "現地のフェンスを伝えるブログ2件（2025年12月）と釣りサイト1件（2026年11月確認）。愛知県のページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※西と東の堤防は立入禁止で、2025年12月にフェンスができたとの情報があります。港内も関係者以外立入禁止とされるので、釣りの場所は港の外の海岸にしてください。渥美半島の太平洋側にある赤羽根漁港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 名古屋港・ガーデンふ頭
  "nagoya-garden-futou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "名古屋港管理組合は、ガーデンふ頭のW3岸壁を制限区域とし、正当な理由なく立ち入ることはできないとしています。水族館の周りの広場や護岸で釣りができるかどうかは、管理組合のページに書かれていません。",
      sourceUrls: ["https://www.port-of-nagoya.jp/shokai/hoan/hoantaisaku/index.html", "https://www.port-of-nagoya.jp/_res/projects/default_project/_page_/001/001/140/nagoyako-seigenkuiki202504.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※ガーデンふ頭のW3岸壁は制限区域で、関係者以外立入禁止です。ほかの護岸で釣りをしてよいかは公式に書かれていないので、現地の看板を必ず確かめてください。愛知県名古屋市港区港町にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 西尾市・一色さかな広場
  "nishio-isshiki-sakana-e8": {
    fishingBan: {
      scope: "partial",
      reason: "一色漁港では、西側の一色さかな広場のまわりに立入禁止・釣り禁止の区域が多いと、釣具店のイシグロが伝えています。漁協の建物側の岸壁と、佐久島行きの船乗り場の近くにも禁止の場所があるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=118", "https://aichi-turi.com/nishioshi-issikigyokou-point/"],
      sourceNote: "釣具店のイシグロと釣りサイトの2件（日付なし、イシグロの地図は2024年11月ごろ）。愛知県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※一色さかな広場のまわり、漁協の建物側、佐久島行きの船乗り場の近くには、立入禁止・釣り禁止の場所があるとの情報があります。看板のない場所だけで釣ってください。一色漁港に隣接する釣りスポットで、三河湾の穏やかな海が広がる。",
    limitedAccess: true,
  },
  // 師崎港・外側堤防
  "morozaki-soto-teihou-a9": {
    fishingBan: {
      scope: "partial",
      reason: "南知多町の調査報告書（2021年3月）は、師崎港での釣りは漁協が禁止していると、観光協会の話として載せています。南防波堤などの堤防も立入禁止になっていると、釣りサイト2件が伝えています（2026年）。",
      basis: "unofficial",
      sourceUrls: ["https://www.town.minamichita.lg.jp/_res/projects/default_project/_page_/001/004/232/gyoumuitaku2.pdf", "https://uosoku.com/home/tokai/aichi/moro/", "https://tsuriyoho.com/port/morozaki-kou"],
      sourceNote: "町が公表した調査の報告書（2021年3月）に載った観光協会の話と、釣りサイトの情報です。漁協や県が自分で出した案内は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※師崎港での釣りは漁協が禁止しているとの記載が、町の報告書にあります。堤防も立入禁止との情報があります。漁協や県の公表は確認できていないので、現地の看板で確かめてください。知多半島の先端、篠島や日間賀島への船が出る港の堤防です。",
    limitedAccess: true,
  },
  // 衣浦トンネル付近護岸
  "kinuura-tunnel-gogan-a9": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、衣浦トンネルの半田側に近い中央西ふ頭の岸壁（半田市11号地）を制限区域とし、関係者以外は立ち入れないとしています。近くのボードウォークでは投げ釣りとひっかけ釣りが禁止だと、釣具店のイシグロが伝えています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=117"],
      confirmedAt: CONFIRMED,
    },
    description: "※中央西ふ頭の岸壁は関係者以外立入禁止です。ボードウォークでは投げ釣りとひっかけ釣りが禁止とされています。釣りは開放された護岸に限り、看板を確かめてください。半田市亀崎北浦町の衣浦港に面した護岸。料金は無料で周辺に駐車スペースがあり、コンビニも近い。トイレは無いので事前に済ませておきたい。知多半島道路半田ICから車で約10分。",
    limitedAccess: true,
  },
  // 東幡豆漁港
  "higashihazu-gyokou-nishio-a9": {
    fishingBan: {
      scope: "partial",
      reason: "東幡豆の港では、中央の埠頭が関係者以外立入禁止だと、釣りサイトが伝えています（2026年11月更新）。港を釣り禁止の場所の一覧に入れている釣りサイトもあります。愛知県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/hazu/", "https://tsurigood.com/kinshi/", "https://ameblo.jp/turuturu2013/entry-12949765133.html"],
      sourceNote: "釣りサイト2件と釣り人のブログ1件（2025年12月、2026年11月更新ほか）。愛知県・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※中央の埠頭は関係者以外立入禁止で、港が釣り禁止とする情報もあります。埠頭には入らず、ほかの場所も、現地の看板で釣ってよいか確かめてください。愛知県西尾市、三河湾に面した小さな漁港です。湾内は波が穏やかで、7〜12月は日中のちょい投げでハゼ、5〜10月は朝マヅメの投げ釣りでキス、11〜3月は同じく投げ釣りでカレイと、投げ物中心に一年を通して楽しめます。名鉄蒲郡線・東幡豆駅から徒歩約10分、漁港付近に無料の駐車スペースがあり、料金も無料。",
    limitedAccess: true,
  },
  // 衣浦トンネル前
  "kinuura-tunnel-mae-a10": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、衣浦トンネルの半田側に近い中央西ふ頭の岸壁（半田市11号地）を制限区域とし、関係者以外は立ち入れないとしています。近くのボードウォークでは投げ釣りとひっかけ釣りが禁止だと、釣具店のイシグロが伝えています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=117"],
      confirmedAt: CONFIRMED,
    },
    description: "※中央西ふ頭の岸壁は関係者以外立入禁止です。ボードウォークでは投げ釣りとひっかけ釣りが禁止とされています。釣りは開放された護岸に限り、看板を確かめてください。愛知県半田市亀崎町にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 三河湾・吉良サンライズパーク
  "mikawawan-kira-sunrise-a10": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県の子育て施設の案内は、吉良サンライズパークの堤防では一年中釣りができる一方、となりの宮崎漁港の施設は関係者以外立入禁止だとしています。宮崎海水浴場の中も、7月から8月は遊泳以外が禁止です。",
      sourceUrls: ["https://hagumin-net.pref.aichi.jp/facility/playground_search_detail/159", "https://aichinow.pref.aichi.jp/spots/detail/1373/"],
      confirmedAt: CONFIRMED,
    },
    description: "※釣りはフェンスのある堤防でできます。となりの漁港施設は関係者以外立入禁止、宮崎海水浴場の中は7月から8月は遊泳以外禁止なので、入らないでください。公園として整備されており駐車場・トイレが利用でき料金は無料。東名高速岡崎ICから車で約40分。",
  },
  // 西浦漁港（蒲郡市）
  "nishiura-gyokou-gamagori-a11": {
    fishingBan: {
      scope: "partial",
      reason: "西浦漁港では、長い波止の途中から先へ入れないようにするフェンスの工事が始まったと、2026年8月に釣り人のブログが伝えています。乗船場の周りには立入禁止の看板があると、釣具店のイシグロも伝えています。",
      basis: "unofficial",
      sourceUrls: ["https://plaza.rakuten.co.jp/uchounotawagoto/diary/202608120000/", "https://www.ishiguro-gr.com/enjoy/fishing-post/detail.php?id=128"],
      sourceNote: "釣り人のブログ1件（2026年8月12日）と釣具店のイシグロ。蒲郡市・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※長い波止は途中のフェンスから先が、乗船場の周りとともに立入禁止との情報があります（2026年8月）。釣りの前に、現地の看板とフェンスの位置を確かめてください。蒲郡市西浦温泉の近くにある漁港。三河湾の穏やかな海でメバルやカサゴの根魚が狙え、温泉帰りに立ち寄れる。",
  },
  // 武豊緑地
  "taketoyo-ryokuchi-a11": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、武豊緑地と同じ武豊町5号地にある武豊北ふ頭1〜3号岸壁を制限区域とし、許可を受けた人以外は立ち入れないとしています。緑地の南の端もフェンスがあり立入禁止だと、釣りサイトが伝えています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html", "https://fishing-you.com/point-map/pointmap-aichi/taketoyo"],
      confirmedAt: CONFIRMED,
    },
    description: "※となりの武豊北ふ頭の岸壁は関係者以外立入禁止です。緑地の南の端も、フェンスの先は立入禁止との情報があります。釣りは緑地の開放された護岸に限ってください。愛知県知多郡武豊町、衣浦港の工業エリアに面した緑地公園。知多半島道路武豊ICから車で約10分とアクセスも良好。",
    limitedAccess: true,
  },
  // 三河湾・三谷漁港
  "mikawawan-miya-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "三谷漁港では、港の入口の西側から延びる西防波堤が、付け根のフェンスで完全に立入禁止になっていると、釣りサイトが伝えています（2026年11月更新）。愛知県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/miya/", "https://tsurerun.com/spots/miya-gyoko-gamagori"],
      sourceNote: "釣りサイト2件（2026年11月更新・確認）。愛知県の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※西防波堤は付け根にフェンスがあり、立入禁止との情報があります。釣りは東防波堤や港内の岸壁で行われているとされますが、現地の看板を確かめてください。愛知県蒲郡市三谷町にある場所です。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 名古屋港・稲永公園
  "nagoya-kou-inaei-park-a12": {
    fishingBan: {
      scope: "partial",
      reason: "名古屋港管理組合は、稲永公園のとなりにある稲永ふ頭のW17・W18・W22〜25岸壁を制限区域とし、正当な理由なく立ち入ることはできないとしています。公園の護岸での釣りについての公式の記載は見つかっていません。",
      sourceUrls: ["https://www.port-of-nagoya.jp/shokai/hoan/hoantaisaku/index.html", "https://www.port-of-nagoya.jp/_res/projects/default_project/_page_/001/001/140/nagoyako-seigenkuiki202504.pdf", "https://www.turi-portal.com/teibo/1601"],
      confirmedAt: CONFIRMED,
    },
    description: "※となりの稲永ふ頭の岸壁は制限区域で、関係者以外立入禁止です。公園の護岸で釣りをしてよいかは、現地の看板か管理者の案内で確かめてください。愛知県名古屋市港区野跡にある場所です。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 衣浦湾・高浜港
  "kinuurawan-takahama-kou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、衣浦港の高浜ふ頭2号岸壁（高浜市碧海町）を制限区域とし、許可を受けた人以外は立ち入れないとしています。ほかの岸壁にも立ち入らないよう求めています。高浜市側の岸の全体を釣り禁止とするものではありません。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※高浜ふ頭2号岸壁などは、国際港の保安のため関係者以外は立入禁止です。フェンスの中には入らず、釣りは開放された護岸に限ってください。愛知県高浜市青木町にある場所です。入れる場所でも、作業中の人や船を優先してください。",
  },
  // 名古屋港・潮見ふ頭
  "nagoyakou-shiomi-futou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "名古屋港の9号地（潮見ふ頭）では、南と東の堤防が立入禁止で、東の入口は2023年度に入れないよう強化されたと、釣りサイトが伝えています。9号地の全体を立入禁止とする釣りサイトもあります。名古屋港管理組合の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/nagoya9/", "https://tomisatonoseki.com/nagoya-port-9gouchi/", "https://tsurigood.com/meiko9/"],
      sourceNote: "釣りサイト3件（2023年11月、2026年9月更新、2026年10月）。名古屋港管理組合の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南と東の堤防は立入禁止、9号地の全体が立入禁止との情報もあります。岸壁の多くは企業の敷地です。看板やフェンスの先には入らず、ほかの釣り場を選んでください。愛知県名古屋市港区潮見町にある場所です。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 幡豆・東幡豆漁港
  "hazu-higashihazu-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "東幡豆の港では、中央の埠頭が関係者以外立入禁止だと、釣りサイトが伝えています（2026年11月更新）。港を釣り禁止の場所の一覧に入れている釣りサイトもあります。愛知県の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/tokai/aichi/hazu/", "https://tsurigood.com/kinshi/", "https://ameblo.jp/turuturu2013/entry-12949765133.html"],
      sourceNote: "釣りサイト2件と釣り人のブログ1件（2025年12月、2026年11月更新ほか）。愛知県・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※中央の埠頭は関係者以外立入禁止で、港が釣り禁止とする情報もあります。埠頭には入らず、ほかの場所も、現地の看板で釣ってよいか確かめてください。愛知県西尾市東幡豆町にある場所です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 内海港堤防
  "utumi-ko-teibo": {
    fishingLimit: {
      label: "港内は投げ釣りとダンゴ釣りが禁止",
      forbidden: ["casting"],
      reason: "内海新港には、航路の安全と水質を守るため投げ釣りとダンゴ釣りを禁止する、南知多町建設課と豊浜漁協の名前の看板があると、2026年9月に現地を見た記事が伝えています。堤防に登る石段には立入禁止の看板もあるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://www.gon.tokyo/utsumi-port-shinko-guide/", "https://tokyo360photo.com/utumi-new-port-fishing"],
      sourceNote: "現地の看板を見た記事（2026年9月30日確認）と釣りサイト1件（2021年8月）。南知多町の公式ページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "知多半島南部・内海の漁港。透明度の高い海でアオリイカのエギングが特に人気。小型ながらも魚影が濃く、メバルやカサゴなどの根魚も多い。夏は海水浴と釣りを兼ねた家族連れにも人気の観光地に隣接。港内は投げ釣りとダンゴ釣りが禁止との情報があります。",
  },
  // 新舞子マリンパーク釣り施設
  "shinmaiko-marine-park": {
    fishingLimit: {
      label: "夜釣り・ダンゴ釣り・フカセ釣りは禁止",
      forbidden: ["night"],
      reason: "新舞子マリンパークの魚釣り施設は、利用が朝5時15分から20時までで、夜釣りはできません。まき餌を多く使うダンゴ釣りやウキフカセ釣りも禁止だと、公式の決まりを紹介する釣りサイトと釣具店が伝えています。",
      basis: "unofficial",
      sourceUrls: ["https://hama-angler.com/archives/36791", "https://f-ito.co.jp/marinpark.html", "https://www3.port-of-nagoya.jp/reiki_int/reiki_honbun/u023RG00000160.html"],
      sourceNote: "釣りサイト1件（2026年7月時点の公式の要約）と地元の釣具店1件。施設の公式サイトは開けず、直接は確認できていない",
      confirmedAt: CONFIRMED,
    },
  },
  // 福江港
  "fukue-kou-aichi": {
    fishingLimit: {
      label: "投げ釣りは禁止（未確認情報）",
      forbidden: ["casting"],
      reason: "福江漁港では投げ釣りが禁止だと、釣りのニュースサイト（2024年11月）と釣りサイト（2026年11月更新）が伝えています。足元の護岸に沿って仕掛けを落とす釣り方が紹介されています。田原市の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurinews.jp/323658/", "https://uosoku.com/home/tokai/aichi/fukue/"],
      sourceNote: "釣りのニュースサイト（2024年11月）と釣りサイト（2026年11月更新）の2件。田原市・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "渥美半島先端部に位置する田原市福江町の漁港で、潮通しの良さが持ち味。5〜11月は夕方のサビキ釣りでアジ、3〜11月はウキフカセでクロダイの実績があり、カサゴは一年を通して夜の穴釣りで拾える。釣り場は無料で港周辺に無料駐車場があるが、トイレやコンビニは近くにないため、装備と食料は事前に準備しておきたい。アクセスは豊橋鉄道渥美線三河田原駅からバス約25分。回遊待ちの青物からファミリー向けのサビキまで楽しみ方の幅が広く、半島先端まで足を延ばす価値のある釣り場。投げ釣りは禁止との情報があります。",
    methods: { inada: "" },
  },
  // 内海新港
  "utsumi-shinkou": {
    fishingLimit: {
      label: "港内は投げ釣りとダンゴ釣りが禁止",
      forbidden: ["casting"],
      reason: "内海新港には、航路の安全と水質を守るため投げ釣りとダンゴ釣りを禁止する、南知多町建設課と豊浜漁協の名前の看板があると、2026年9月に現地を見た記事が伝えています。堤防に登る石段には立入禁止の看板もあるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://www.gon.tokyo/utsumi-port-shinko-guide/", "https://tokyo360photo.com/utumi-new-port-fishing"],
      sourceNote: "現地の看板を見た記事（2026年9月30日確認）と釣りサイト1件（2021年8月）。南知多町の公式ページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "南知多の海水浴場近くにある港。夏はサビキでアジ・イワシ、冬はメバリングが楽しめる四季を通じた釣り場。港内は投げ釣りとダンゴ釣りが禁止との情報があります。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
    methods: { kisu: "", kasago: "", karei: "" },
  },
  // 南知多・山海港
  "yamami-kou": {
    fishingLimit: {
      label: "投げ釣りとダンゴ釣りは禁止（未確認情報）",
      forbidden: ["casting"],
      reason: "山海漁港では、航路の安全と水質を守るため、投げ釣りとダンゴ釣りが禁止だと、釣りサイト2件が伝えています。立入禁止の場所もあるとされています。南知多町・漁協の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishing-walker.com/aichi-yamamigyokou/", "https://uosoku.com/chitaturi/"],
      sourceNote: "釣りサイト2件（2021年2月更新、2026年12月時点）。南知多町・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
  },
  // 豊橋 福江漁港
  "toyohashi-fukue-gyokou": {
    fishingLimit: {
      label: "投げ釣りは禁止（未確認情報）",
      forbidden: ["casting"],
      reason: "福江漁港では投げ釣りが禁止だと、釣りのニュースサイト（2024年11月）と釣りサイト（2026年11月更新）が伝えています。足元の護岸に沿って仕掛けを落とす釣り方が紹介されています。田原市の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurinews.jp/323658/", "https://uosoku.com/home/tokai/aichi/fukue/"],
      sourceNote: "釣りのニュースサイト（2024年11月）と釣りサイト（2026年11月更新）の2件。田原市・漁協の公式の告知は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "渥美半島の三河湾側にある福江漁港。穏やかな湾内でハゼやキスが手軽に釣れる。冬場はカレイの実績もある穴場の漁港。投げ釣りは禁止との情報があります。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。漁の作業と船の出入りを優先し、立入禁止の場所には入らないでください。",
    methods: { haze: "", kisu: "", karei: "" },
  },
  // 知多・内海港
  "chita-utsumi-kou-a12": {
    fishingLimit: {
      label: "港内は投げ釣りとダンゴ釣りが禁止",
      forbidden: ["casting"],
      reason: "内海新港には、航路の安全と水質を守るため投げ釣りとダンゴ釣りを禁止する、南知多町建設課と豊浜漁協の名前の看板があると、2026年9月に現地を見た記事が伝えています。堤防に登る石段には立入禁止の看板もあるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://www.gon.tokyo/utsumi-port-shinko-guide/", "https://tokyo360photo.com/utumi-new-port-fishing"],
      sourceNote: "現地の看板を見た記事（2026年9月30日確認）と釣りサイト1件（2021年8月）。南知多町の公式ページでは確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "南知多の内海は海水浴でも有名な港で、堤防からのサビキ釣りでアジやイワシが手軽に楽しめる。ファミリーに人気の定番。港内は投げ釣りとダンゴ釣りが禁止との情報があります。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
    methods: { kisu: "" },
  },
  // 三河湾・佐久島
  "mikawawan-sakushima-a12": {
    fishingLimit: {
      label: "港の周りは投げ釣り禁止・大島の桟橋は使用中止",
      reason: "佐久島の公式サイトは、船が行き来して危ないため、港の周りでの投げ釣りを禁止しています。大島にある海釣りセンターの桟橋も、老朽化のため使用中止です。堤防ではライフジャケットを着るよう求めています。",
      sourceUrls: ["https://sakushima.com/guide-top/sakushima-fishing/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 知多・新舞子マリンパーク
  "chita-shinmaiko-marine-a13": {
    fishingLimit: {
      label: "夜釣り・ダンゴ釣り・フカセ釣りは禁止",
      forbidden: ["night"],
      reason: "新舞子マリンパークの魚釣り施設は、利用が朝5時15分から20時までで、夜釣りはできません。まき餌を多く使うダンゴ釣りやウキフカセ釣りも禁止だと、公式の決まりを紹介する釣りサイトと釣具店が伝えています。",
      basis: "unofficial",
      sourceUrls: ["https://hama-angler.com/archives/36791", "https://f-ito.co.jp/marinpark.html", "https://www3.port-of-nagoya.jp/reiki_int/reiki_honbun/u023RG00000160.html"],
      sourceNote: "釣りサイト1件（2026年7月時点の公式の要約）と地元の釣具店1件。施設の公式サイトは開けず、直接は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "新舞子マリンパークの護岸はハゼやシーバスが安定して釣れる都市近郊の釣り場。バーベキューエリアも併設され家族で楽しめる。夜釣り・ダンゴ釣り・フカセ釣りは禁止との情報があります。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
};
