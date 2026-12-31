import type { PrefBanEntry } from "./types";

/** 北海道。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/hokkaido.md */
const CONFIRMED = "2026-12-31";

export const HOKKAIDO_ENTRIES: Record<string, PrefBanEntry> = {
  // 小樽港南防波堤
  "otaru-minami-bouchatei6": {
    fishingBan: {
      scope: "full",
      reason: "小樽市は、北防波堤・南防波堤・島防波堤からなる小樽港の防波堤について、波が越えるなど危険なため立入禁止としています（2026年2月10日更新のページ）。南防波堤に入って釣りをすることはできません。",
      sourceUrls: ["https://www.city.otaru.lg.jp/docs/2026011900021/"],
      confirmedAt: CONFIRMED,
    },
    description: "小樽港の南側に延びる防波堤です。小樽市は、波が越えるなど危険なため、南防波堤を含む小樽港の防波堤を立入禁止としています。ここで釣りはできません。小樽港の周辺で釣りをするときは、立入禁止になっていない場所を選び、現地の掲示に従ってください。",
  },
  // 枝幸港
  "esashi-port": {
    fishingBan: {
      scope: "full",
      reason: "枝幸町は、枝幸港に釣り禁止区域を設けており、「枝幸港では、釣りを行う場所はありません」と案内しています。2026年4月1日から2027年3月31日まで、一年を通した制限です。",
      sourceUrls: ["https://www.esashi.jp/life/public_property/suisan.html", "https://www.esashi.jp/files/00003600/00003637/20260304152533.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "オホーツク海に面した枝幸町の港です。枝幸町は、ごみや漁船の被害、釣り客の海中転落などが増えたため、港内に釣り禁止区域を設け、枝幸港に釣りを行う場所はないと案内しています。船溜まりには一般の車も入れません。枝幸港で釣りはできませんので、ほかの場所を選んでください。",
  },
  // 留萌港南防波堤
  "rumoi-south-breakwater-a10": {
    fishingBan: {
      scope: "full",
      reason: "留萌市は、留萌港内のすべての防波堤を立入禁止としています（令和7年4月30日更新のページ）。南防波堤もこれに含まれるため、防波堤に入って釣りをすることはできません。",
      sourceUrls: ["https://www.e-rumoi.jp/keizai/kei_00017.html"],
      confirmedAt: CONFIRMED,
    },
    description: "留萌港の南側に延びる防波堤です。留萌市は、保安と安全のため、留萌港内のすべての防波堤を立入禁止としています。南防波堤で釣りはできません。留萌港の古丹浜・北岸・三泊の各ふ頭にも、港湾関係者以外は入れません。釣りをするときは、立入禁止になっていない場所を選んでください。",
  },
  // 白老漁港
  "shiraoi-gyokou-e8": {
    fishingBan: {
      scope: "full",
      reason: "白老町は、白老港の港湾区域を、釣り人に限らず関係者以外立入禁止としています。防波堤や護岸、ふ頭内の岸壁も対象で、町の条例により1万円以下の過料となることがあります。",
      sourceUrls: ["https://www.town.shiraoi.hokkaido.jp/docs/page2021111100012.html", "https://www.town.shiraoi.hokkaido.jp/docs/page2018110600018.html"],
      confirmedAt: CONFIRMED,
    },
    description: "白老町の漁船や貨物船が使う港です。白老町は、保安と荷役の安全のため、港湾区域を関係者以外立入禁止としており、岸壁も含めて釣りはできません。違反すると町の条例で過料となることがあります。釣りをするときは、港の外で立入禁止になっていない場所を選んでください。",
  },
  // 網走港帽子岩
  "abashiri-boushiiwa6": {
    fishingBan: {
      scope: "full",
      reason: "網走市は、網走港の立入禁止区域図で、帽子岩と、岩につながる防波堤を立入禁止区域に指定しています（2026年9月15日更新）。無断で入ると、市の条例により5万円以下の過料となることがあります。",
      sourceUrls: ["https://www.city.abashiri.hokkaido.jp/soshiki/22/2472.html", "https://www.city.abashiri.hokkaido.jp/uploaded/attachment/15926.jpg"],
      confirmedAt: CONFIRMED,
    },
    description: "網走港の防波堤の途中にある岩礁です。網走市は、帽子岩と前後の防波堤を立入禁止区域に指定しており、釣りの目的でも入れません。違反すると5万円以下の過料となることがあります。網走港の周りで釣りをするときは、市の区域図で立入禁止の場所を確かめてください。",
  },
  // 瀬棚漁港
  "setana-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "せたな町は、サケ釣りの人や車で荷揚げに支障が出るため、瀬棚港の防波堤と漁協前の岸壁に、関係者以外は立ち入らないよう求めています。2026年の制限期間は9月8日から11月20日でした。",
      sourceUrls: ["https://www.town.setana.lg.jp/industry/suisanrinmu/post_1880.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※瀬棚港では、秋のサケの時期に、防波堤と漁協前の岸壁への立ち入りが制限（関係者以外は立入不可）されます（2026年は9月8日から11月20日）。この時期は、せたな町の区域図と現地の掲示を確かめてください。日本海に面したせたな町の港です。港の中ではホッケやソイ、アブラコが狙えます。近くに三本杉岩があり、眺めのよい場所です。",
  },
  // 瀬棚港
  "setana-kou6": {
    fishingBan: {
      scope: "partial",
      reason: "せたな町は、サケ釣りの人や車で荷揚げに支障が出るため、瀬棚港の防波堤と漁協前の岸壁に、関係者以外は立ち入らないよう求めています。2026年の制限期間は9月8日から11月20日でした。",
      sourceUrls: ["https://www.town.setana.lg.jp/industry/suisanrinmu/post_1880.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※瀬棚港では、秋のサケの時期に、防波堤と漁協前の岸壁への立ち入りが制限（関係者以外は立入不可）されます（2026年は9月8日から11月20日）。この時期は、せたな町の区域図と現地の掲示を確かめてください。檜山地方にある、日本海に面した港です。春はサクラマス、夏はヒラメやカレイが狙えます。制限の時期でなくても、荷揚げの作業のじゃまにならないようにしてください。",
  },
  // 余市港
  "yoichi-port": {
    fishingBan: {
      scope: "partial",
      reason: "余市港では、一番外側の北防波堤などが立入禁止になっていると、複数の釣りサイトが伝えています。北防波堤の付け根から内側に延びる防波堤も、立入禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokai/dounan/yoichi/", "https://tsuriba.info/spot/1262"],
      sourceNote: "釣り情報サイト2つ（2026年7月更新、2022年5月更新）の記述です。余市町の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※余市港では、北防波堤などの防波堤が立入禁止との情報があります。南側の防波堤にも制限の看板があるとされます。防波堤には入らず、余市町の案内と現地の看板で確かめてください。ニッカウヰスキーの工場で知られる余市町の港です。入れる岸壁では、カレイやホッケが狙えます。余市川の河口付近では、さけ・ます釣りが禁止される時期があります。",
    limitedAccess: true,
  },
  // 函館港
  "hakodate-kou": {
    fishingBan: {
      scope: "partial",
      reason: "函館市は、函館港の港町ふ頭について、船の安全のため、岸壁の一部を立入禁止にしたと説明しています。船の係留中は、ふ頭全体を関係者以外立入禁止にしたこともあります（2025年1月）。",
      sourceUrls: ["https://www.city.hakodate.hokkaido.jp/citizensvoice/docs/2025012200017/", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※函館港の港町ふ頭には立入禁止の岸壁があります。万代ふ頭などにも、保安のため入れない場所があるとの情報があります。フェンスや看板の先には入らず、函館市の案内で確かめてください。函館山を背にした美しい港。ロックフィッシュも好調。",
  },
  // 函館港万代ふ頭
  "hakodate-bandai-futo-e8": {
    fishingBan: {
      scope: "partial",
      reason: "函館港の万代ふ頭は、先端付近がフェンスで閉鎖され立入禁止になっていると、釣りサイトが伝えています。別の釣りサイトも、ふ頭の西側一帯などに立入禁止の区域があるとしています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokai/dounan/hakodatekou/", "https://tsuriba.info/spot/1234", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      sourceNote: "釣り情報サイト2つ（1つは2026年7月更新、もう1つは更新日なし）の記述です。国の一覧で国際埠頭施設とは確認できましたが、立入禁止の範囲は函館市の公式ページで確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※万代ふ頭は、先端付近などが立入禁止との情報があります。国際船舶用の岸壁があるふ頭です。フェンスや看板の先には入らず、入れる場所は函館市の案内と現地の表示で確かめてください。函館港の商業エリアに近い岸壁で、アクセス抜群の釣り場。日中はサビキでイワシやアジも。",
  },
  // 常呂漁港
  "tokoro-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "北海道オホーツク総合振興局は、海への転落を防ぐため、常呂漁港の北防波堤の先端部、第2北防波堤の一部、東防波堤の規制線より先を立入禁止としています。2022年9月16日からの措置です。",
      sourceUrls: ["https://www.okhotsk.pref.hokkaido.lg.jp/ss/sis/127458.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※常呂漁港の北防波堤・第2北防波堤・東防波堤は、規制線より先が立入禁止です。消波ブロックや胸壁の上にも登れません。釣りは規制線の手前までにし、現地の表示に従ってください。カーリングの町として知られる北見市常呂の漁港。サロマ湖の入口に近く、カレイやチカの魚影が濃い。ホタテ養殖の合間に釣りが楽しめる。",
    limitedAccess: true,
  },
  // 苫小牧東港フェリーターミナル周辺
  "tomakomai-east-ferry": {
    fishingBan: {
      scope: "partial",
      reason: "苫小牧港管理組合は、ふ頭や防波堤を立入禁止とし、岸壁での釣りをやめるよう求めています。東港区で「釣り可能箇所」としているのは、海釣り施設の「一本防波堤」だけです。フェリーターミナル周辺のどこまでが対象かを示す図は見つかっていません。",
      sourceUrls: ["https://www.jptmk.com/040citizens/05keepoff.html", "https://www.jptmk.com/040citizens/07fishing.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※苫小牧港のふ頭と防波堤は立入禁止です。東港で釣りができる場所として案内されているのは「一本防波堤」だけです。苫小牧東港のフェリーターミナル近くです。",
    limitedAccess: true,
  },
  // 古平漁港
  "furubira-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "古平町は、漁の妨げになるため、古平漁港の市場付近や漁船の係留場所付近の、図で示した範囲で、釣りや駐車をしないよう求めています。範囲の外での釣りには触れていません。",
      sourceUrls: ["https://www.town.furubira.lg.jp/info/detail.php?id=372"],
      confirmedAt: CONFIRMED,
    },
    description: "※古平漁港では、市場や漁船の係留場所の付近での釣りと駐車を控えるよう、古平町が求めています。港の大半が釣り禁止との情報もあります。町の図と現地の看板を必ず確かめてください。北海道・積丹半島の東側にある漁港です。春はホッケ、春から秋はカレイ、秋から春はアイナメやクロソイが狙えます。小樽から車で約50分です。",
    limitedAccess: true,
  },
  // 室蘭港
  "muroran-port": {
    fishingBan: {
      scope: "partial",
      reason: "室蘭市は、国際船舶・港湾保安法に基づき、室蘭港の制限区域への立入を禁止しています。国の一覧では、崎守・祝津・中央・西1号から西3号の各ふ頭などに国際船舶用の岸壁があります。",
      sourceUrls: ["https://www.city.muroran.lg.jp/content/?content=933", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※室蘭港の崎守・祝津・中央などのふ頭には、保安のため立入禁止の制限区域があります。ゲートやフェンスの内側には入らず、室蘭市の区域図と現地の看板で確かめてください。春はウキ釣りのホッケ、夏から秋はサビキ釣りのアジ、晩秋から冬は投げ釣りのカレイが本命で、夜はワームのクロソイやメバリングも楽しめる通年型の釣り場。水深があり大型の回遊魚も期待できる。カレイは下げ潮で潮目ができる時間帯が好機。JR室蘭駅から徒歩約15分、無料駐車スペースとトイレがありコンビニも近い。",
  },
  // 室蘭港崎守埠頭
  "muroran-sakimori-futou6": {
    fishingBan: {
      scope: "partial",
      reason: "室蘭市は、国際船舶・港湾保安法に基づき、室蘭港の制限区域への立入を禁止しています。崎守ふ頭の第6・第7バースは、国がSOLAS条約に基づく制限区域として、立ち入らないよう求めています。",
      sourceUrls: ["https://www.city.muroran.lg.jp/content/?content=933", "https://www.hkd.mlit.go.jp/mr/release/a00ihh000000debg-att/a00ihh000000dxg0.pdf", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※崎守ふ頭には、第6・第7バースなど、保安のため立入禁止の制限区域があります。ゲートやフェンスの内側には入らず、開放されている場所でだけ釣りをしてください。カレイやハゼの投げ釣りからクロソイ・アイナメのロックフィッシュまで幅広く楽しめ、夜景も美しい工業港として知られる。",
    limitedAccess: true,
  },
  // 岩内港
  "iwanai-port": {
    fishingBan: {
      scope: "partial",
      reason: "岩内町は、転落などの重大な事故を防ぐため、町内の防波堤などの港湾施設を、原則として関係者以外立入禁止としています。西防波堤などは、ブロックで入れないようにしています。",
      sourceUrls: ["https://www.town.iwanai.hokkaido.jp/%E3%83%88%E3%83%94%E3%83%83%E3%82%AF%E3%82%B9/%E6%B8%AF%E6%B9%BE%E6%96%BD%E8%A8%AD%E3%81%B8%E3%81%AE%E4%BE%B5%E5%85%A5%E7%A6%81%E6%AD%A2%E5%8F%8A%E3%81%B3%E3%83%91%E3%83%88%E3%83%AD%E3%83%BC%E3%83%AB%E5%BC%B7%E5%8C%96%E3%81%AB%E3%81%A4%E3%81%84/"],
      confirmedAt: CONFIRMED,
    },
    description: "※岩内港の西防波堤などの防波堤は、関係者以外立入禁止です。防波堤には入らず、岸壁でも立入禁止の看板や柵、作業中の場所を避けてください。詳しくは岩内町の案内で確かめてください。積丹半島の付け根にある港です。入れる岸壁では、カレイやホッケが狙えます。秋にはサケも回遊しますが、川の河口付近では釣りが禁止される時期があるため、道の規則を確かめてください。",
    limitedAccess: true,
  },
  // 広尾港
  "hiroo-ko-add3": {
    fishingBan: {
      scope: "partial",
      reason: "十勝港の南防波堤と北側の外防波堤は立入禁止だと、2つの釣りサイトが伝えています。また、広尾川の河口の左右500mでは、道の規則で、6月1日から11月30日までさけ・ます釣りが禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokai/douto/tokachi/", "https://tsuriba.info/spot/2020", "https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf"],
      sourceNote: "防波堤の立入禁止は釣り情報サイト2つ（2026年7月更新、2021年3月更新）の記述です。広尾町の公式ページでは確認できていません。さけ・ますの規制は北海道の公式の表で確認しました",
      confirmedAt: CONFIRMED,
    },
    description: "※十勝港の南防波堤と北側の外防波堤は立入禁止との情報があります。広尾川の河口付近では、6月から11月までさけ・ます釣りも禁止です。現地の看板と広尾町の案内を確かめてください。十勝地方で唯一の重要港湾で、太平洋に面しています。入れる岸壁では、カレイやソイが狙えます。",
    limitedAccess: true,
  },
  // 広尾漁港
  "hiroo-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "十勝港の南防波堤と北側の外防波堤は立入禁止だと、2つの釣りサイトが伝えています。また、広尾川の河口の左右500mでは、道の規則で、6月1日から11月30日までさけ・ます釣りが禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokai/douto/tokachi/", "https://tsuriba.info/spot/2020", "https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf"],
      sourceNote: "防波堤の立入禁止は釣り情報サイト2つ（2026年7月更新、2021年3月更新）の記述です。広尾町の公式ページでは確認できていません。さけ・ますの規制は北海道の公式の表で確認しました",
      confirmedAt: CONFIRMED,
    },
    description: "※十勝港の南防波堤と北側の外防波堤は立入禁止との情報があります。広尾川の河口付近では、6月から11月までさけ・ます釣りも禁止です。現地の看板と広尾町の案内を確かめてください。十勝地方にある、太平洋に面した港です。入れる岸壁では、カレイやコマイの投げ釣りができます。",
    limitedAccess: true,
  },
  // 大樹町旭浜海岸
  "taiki-asahihama-surf-a10": {
    fishingBan: {
      scope: "partial",
      reason: "海岸のそばの旭浜漁港では、3つの防波堤が立入禁止で、2023年6月にバリケードが増設されたと、十勝毎日新聞が伝えています。北海道が立入禁止にしたとされます。砂浜での釣りの禁止は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://kachimai.jp/article/index.php?no=587284", "https://kachimai.jp/article/index.php?no=541025", "https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf"],
      sourceNote: "十勝毎日新聞の2021年9月と2023年6月の記事です。北海道の公式ページでは確認できていません。現在も続いているかは未確認です",
      confirmedAt: CONFIRMED,
    },
    description: "※旭浜漁港の3つの防波堤は立入禁止との報道があります。釣りは砂浜からにし、防波堤には入らないでください。歴舟川の河口付近では、6月から11月までさけ・ます釣りも禁止です。十勝沿岸の広い砂浜です。遠投でカレイやコマイが狙えます。",
    limitedAccess: true,
  },
  // 十勝港
  "tokachi-kou6": {
    fishingBan: {
      scope: "partial",
      reason: "十勝港では、長い南防波堤と北側の外防波堤が付け根から立入禁止になっていると、2つの釣りサイトが伝えています。第3・第4ふ頭にも立入禁止の部分があるとの情報があります。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokai/douto/tokachi/", "https://tsuriba.info/spot/2020"],
      sourceNote: "釣り情報サイト2つ（2026年7月更新、2021年3月更新）の記述です。広尾町の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※十勝港の南防波堤と北側の外防波堤は立入禁止との情報があります。第3・第4ふ頭にも入れない部分があるとされます。フェンスや看板の先には入らず、広尾町の案内で確かめてください。カレイとマダラの投げ釣りで知られる十勝唯一の重要港湾。太平洋に面した広尾町の港で、5〜10月は投げ釣りでカレイ、10〜3月はマダラが本命。4〜7月はサビキでホッケ、夜はワームでクロソイ、ブラクリでアイナメも狙える。港内は広くポイントが点在し、無料駐車場とトイレ、コンビニが近いので長時間の釣行にも向く。",
    limitedAccess: true,
  },
  // ウトロ漁港
  "utoro-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "斜里町の2026年の釣りルールでは、ウトロ漁港の南護岸と衛生管理エリアは一年中立入禁止です。西港の中では、8月1日から10月31日まで、さけ・ますを釣ることも禁止されています。",
      sourceUrls: ["http://www.town.shari.hokkaido.jp/material/files/group/17/leafletR8.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※ウトロ漁港は、南護岸と衛生管理エリアが立入禁止です。西港内のさけ・ます釣りは8月1日から10月31日まで禁止で、東港でも控えるよう求められています。斜里町の図で確かめてください。5〜10月は投げ釣りでカレイ、5〜11月はワームでクロソイ、4〜6月はサビキでホッケ、3〜6月はルアーでサクラマス、4〜11月はブラクリでアイナメが狙えます。知床半島西側の観光拠点で、道の駅うとろの駐車場とトイレが使えます。",
    limitedAccess: true,
  },
  // 斜里漁港
  "shari-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "斜里漁港では、北海道が防砂堤の規制線より沖側を、一年中立入禁止としています。斜里川の河口の左右両岸と沖合1,000mでは、5月1日から12月10日まで、さけ・ますを釣ることも禁止です。",
      sourceUrls: ["https://www.okhotsk.pref.hokkaido.lg.jp/ss/sis/119496.html", "http://www.town.shari.hokkaido.jp/material/files/group/17/leafletR8.pdf", "https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※斜里漁港の防砂堤は、柵より沖側が立入禁止です。港は斜里川の河口に近く、5月1日から12月10日はさけ・ます釣りも禁止です。区域は斜里町の釣りルールの図で確かめてください。世界遺産の知床半島の入口にある漁港です。夏のカレイ釣りのほか、港内ではホッケやソイも狙えます。",
    methods: { sakuramasu: null },
  },
  // 花咲港
  "hanasaki-ko": {
    fishingBan: {
      scope: "partial",
      reason: "花咲港の防波堤は先のほうが立入禁止だと、2つの釣りサイトが伝えています。1つは南防波堤の曲がり角より先、もう1つは東側の防波堤の先端寄りとしています。岸壁の一部も入れないとされます。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokai/douto/hana/", "https://tsuriba.info/spot/1990", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      sourceNote: "釣り情報サイト2つ（1つは2026年9月更新、もう1つは日付なし）の記述で、防波堤の呼び方が食い違っています。根室市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※花咲港の防波堤は、先端側が立入禁止との情報があります。港の外側の岸壁にも入れない部分があるとされます。柵や看板の先には入らず、根室市の案内と現地の表示で確かめてください。根室市南部の港で花咲ガニの産地として有名。釣りではカレイやアイナメが狙え、春のホッケシーズンには数釣りが楽しめる。太平洋に面し潮通しが良い。",
    limitedAccess: true,
  },
  // 留萌港南岸壁
  "rumoi-minami-gampeki6": {
    fishingBan: {
      scope: "partial",
      reason: "留萌市は、留萌港のすべての防波堤と、古丹浜・北岸・三泊の3つのふ頭への、港湾関係者以外の立ち入りを禁止しています。外国の船がいないときも入れません。南岸壁は、名前の挙がった区域に入っていません。",
      sourceUrls: ["https://www.e-rumoi.jp/keizai/kei_00017.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※留萌港の防波堤はすべて立入禁止です。古丹浜・北岸・三泊の各ふ頭にも入れません。釣りをする前に、留萌市のページと現地の看板で、立入禁止でない岸壁か確かめてください。日本海に面した留萌市の港にある岸壁です。留萌市が立入禁止とした区域に、南岸壁の名前はありません。春はニシン、夏はヒラメやカレイが狙えます。",
    limitedAccess: true,
  },
  // 留萌港
  "rumoi-port": {
    fishingBan: {
      scope: "partial",
      reason: "留萌市は、留萌港のすべての防波堤と、古丹浜・北岸・三泊の3つのふ頭への、港湾関係者以外の立ち入りを禁止しています。外国の船がいないときも入れません。港全体の釣り禁止は公表されていません。",
      sourceUrls: ["https://www.e-rumoi.jp/keizai/kei_00017.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※留萌港の防波堤はすべて立入禁止です。古丹浜・北岸・三泊の各ふ頭にも入れません。釣りをする前に、留萌市のページと現地の看板で、立入禁止でない岸壁か確かめてください。日本海に面した留萌市の港です。春先のニシン釣りで知られ、カレイやホッケも狙えます。入れる場所は限られています。",
    limitedAccess: true,
  },
  // 石狩湾新港花畔ふ頭
  "ishikari-bannaguro-futo-e8": {
    fishingBan: {
      scope: "partial",
      reason: "石狩湾新港管理組合は、花畔ふ頭の岸壁をフェンスで囲い、関係者以外立入禁止としています。一般に開放しているのは、ふ頭の入口側にある花畔ふ頭駐車場などです。釣り用に開放した施設はないと案内しています。",
      sourceUrls: ["https://www.ishikari-bay-newport.jp/wp-content/uploads/2019/06/1d7f27949215c16ed09d3780b7fe8370-1.pdf", "https://www.ishikari-bay-newport.jp/topics/restrictedaccess/"],
      confirmedAt: CONFIRMED,
    },
    description: "※花畔ふ頭の岸壁は、フェンスで囲まれた立入制限区域で入れません。一般に開放されているのは花畔ふ頭駐車場の部分だけです。石狩湾新港管理組合の区域図で確かめてください。石狩湾新港にあるふ頭です。管理組合は、釣り用に開放した施設はないと案内しています。駐車場の部分より先へは進まず、釣りをするなら別の場所も考えてください。",
    limitedAccess: true,
  },
  // 石狩湾新港西埠頭
  "ishikari-shinko-west-a13": {
    fishingBan: {
      scope: "partial",
      reason: "石狩湾新港管理組合は、西ふ頭の岸壁の大部分と防波堤・消波ブロックを、関係者以外立入禁止としています。釣り用に開放した施設はなく、一般開放の施設にも西ふ頭は入っていません。",
      sourceUrls: ["https://www.ishikari-bay-newport.jp/wp-content/uploads/2019/06/1d7f27949215c16ed09d3780b7fe8370-1.pdf", "https://www.ishikari-bay-newport.jp/topics/restrictedaccess/"],
      confirmedAt: CONFIRMED,
    },
    description: "※石狩湾新港の西ふ頭は、岸壁の大部分と防波堤が立入禁止です。フェンスや看板の先には入らないでください。入れる場所は石狩湾新港管理組合の区域図で確かめてください。石狩湾新港の西側にあるふ頭です。管理組合は、釣り用に開放した施設はないと案内しています。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 稚内港
  "wakkanai-port": {
    fishingBan: {
      scope: "partial",
      reason: "稚内港では、北防波堤が立入禁止だと釣りサイトが伝えています。国の一覧では、末広・天北1号・天北2号・中央の各ふ頭に国際船舶用の岸壁があり、立入制限があるとの情報もあります。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokai/douto/wxtuka/", "https://ama-blog.fun/wakkanai-fishing-spot-introduction/", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      sourceNote: "釣り情報サイト2つ（2026年6月と7月の更新）の記述です。北防波堤そのものを立入禁止とするのは1サイトで、稚内市の公式ページでは確認できていません。国際船舶用の岸壁は国の一覧（2020年4月時点）で確認しました",
      confirmedAt: CONFIRMED,
    },
    description: "※稚内港の北防波堤は立入禁止との情報があります。フェリーターミナルの近くにも、保安のため入れない場所があるとされます。フェンスや看板の先には入らず、稚内市の案内で確かめてください。日本最北端の港町。北海道ならではの大型カレイやホッケが狙える。夏場はサバやイワシのサビキ釣りも楽しめる。",
    limitedAccess: true,
  },
  // 稚内港北防波堤
  "wakkanai-kitabouchatei6": {
    fishingBan: {
      scope: "partial",
      reason: "稚内港の北防波堤は立入禁止で、手前の北ふ頭には入れると、釣りサイトが伝えています。別のサイトも、防波堤ドームの周辺に、保安などのための立入制限区域があるとしています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokai/douto/wxtuka/", "https://ama-blog.fun/wakkanai-fishing-spot-introduction/", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      sourceNote: "釣り情報サイト2つ（2026年6月と7月の更新）の記述です。北防波堤そのものを立入禁止とするのは1サイトで、稚内市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※稚内港の北防波堤は立入禁止との情報があります。フェリーターミナルの近くにも、保安のため入れない場所があるとされます。フェンスや看板の先には入らず、稚内市の案内で確かめてください。稚内港の北側を守る防波堤です。手前の北ふ頭には入れるとの情報もあります。北防波堤には入らず、出かける前に別の釣り場も考えておいてください。冬は荒れる日が多い場所です。",
    limitedAccess: true,
  },
  // 稚内港北防波堤ドーム
  "wakkanai-kita-bouhatei-dome": {
    fishingBan: {
      scope: "partial",
      reason: "北防波堤ドームの周辺には、保安などのための立入制限区域があると、釣りサイトが伝えています。別のサイトは、北防波堤が立入禁止で、手前の北ふ頭には入れるとしています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/hokai/douto/wxtuka/", "https://ama-blog.fun/wakkanai-fishing-spot-introduction/", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      sourceNote: "釣り情報サイト2つ（2026年6月と7月の更新）の記述です。北防波堤そのものを立入禁止とするのは1サイトで、稚内市の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※稚内港の北防波堤は立入禁止との情報があります。フェリーターミナルの近くにも、保安のため入れない場所があるとされます。フェンスや看板の先には入らず、稚内市の案内で確かめてください。日本最北の港だけに風の強い日が多く、波をかぶる荒天時は近づかないこと。冬季は極寒のため長時間の釣りは避け、防寒対策を万全にして臨みたい。",
    limitedAccess: true,
  },
  // 美国漁港
  "bikuni-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "美国漁港では、定置網の漁船が泊まっている付近に立ち入り禁止の看板があり、釣りや駐車をしないよう書かれていると、2024年8月に地元の釣りブログが伝えています。範囲は狭いとされています。",
      basis: "unofficial",
      sourceUrls: ["https://syabero.com/kinshi-0827/"],
      sourceNote: "地元の釣りブログ1つ（2024年8月27日の記事、2026年4月更新）の記述です。看板の文面が書かれています。積丹町や北海道の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※美国漁港では、定置網の漁船が泊まる付近が立入禁止との情報があります。その付近では釣りと駐車をせず、ほかの場所でも、現地の看板と漁業者の案内に従ってください。美国漁港は積丹ブルーの海に面した風光明媚な釣り場。春3月はホッケの接岸をサビキ仕掛けで、秋10〜11月はワームでクロソイ・アブラコと、季節で主役が入れ替わる。夏のヒラメや秋のサケ狙いで訪れる釣り人もいるが、サケ・マスは採捕規制があるため必ず最新のルールを確認したい。札幌から約2時間30分、余市から約40分で、港内に駐車スペースとトイレがあり遠征の拠点にしやすい。黄金岬展望台が近く、観光と合わせた釣行にも向く。船揚場や係留ロープの周辺は避けること。",
  },
  // 積丹美国漁港
  "shakotan-bikuni-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "美国漁港では、定置網の漁船が泊まっている付近に立ち入り禁止の看板があり、釣りや駐車をしないよう書かれていると、2024年8月に地元の釣りブログが伝えています。範囲は狭いとされています。",
      basis: "unofficial",
      sourceUrls: ["https://syabero.com/kinshi-0827/"],
      sourceNote: "地元の釣りブログ1つ（2024年8月27日の記事、2026年4月更新）の記述です。看板の文面が書かれています。積丹町や北海道の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※美国漁港では、定置網の漁船が泊まる付近が立入禁止との情報があります。その付近では釣りと駐車をせず、ほかの場所でも、現地の看板と漁業者の案内に従ってください。積丹ブルーで有名な積丹半島東側の漁港。透明度の高い海でロックフィッシュやカレイが楽しめる。",
  },
  // 紋別港
  "monbetsu-port": {
    fishingBan: {
      scope: "partial",
      reason: "紋別港では、大型船が着く第2ふ頭と第3ふ頭に立入禁止の区域があると、釣りサイトが伝えています。釣り団体の一覧でも、この2つのふ頭は入釣禁止とされています。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba.info/spot/1951", "https://isoturihbc.com/solas/", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      sourceNote: "釣りサイトと釣り団体の一覧（どちらも日付なし）の記述です。国の一覧で国際埠頭施設とは確認できましたが、立入禁止の範囲は紋別市の公式ページで確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※紋別港の第2ふ頭と第3ふ頭には、立入禁止の区域があるとの情報があります。フェンスや看板の先には入らず、入れる場所は紋別市の案内と現地の表示で確かめてください。オホーツク海に面した港。カレイやアイナメの実績が高く、夏はサバも回遊する。流氷シーズン以外が釣りのシーズン。",
  },
  // 紋別港第3ふ頭
  "monbetsu-ko-dai3-futo": {
    fishingBan: {
      scope: "partial",
      reason: "紋別港の第3ふ頭には立入禁止の区域があると、釣りサイトが伝えています。釣り団体の一覧でも、第3ふ頭は入釣禁止とされています。国の一覧では、国際船舶用の岸壁があるふ頭です。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba.info/spot/1951", "https://isoturihbc.com/solas/", "https://www.hkd.mlit.go.jp/ky/kk/kuukou/ud49g7000000oxtl-att/ud49g7000000oywh.pdf"],
      sourceNote: "釣りサイトと釣り団体の一覧（どちらも日付なし）の記述です。国の一覧で国際埠頭施設とは確認できましたが、立入禁止の範囲は紋別市の公式ページで確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※第3ふ頭には立入禁止の区域があるとの情報があります。大型船が着く岸壁のため、フェンスや看板の先、船の作業中の場所には入らず、紋別市の案内と現地の表示で確かめてください。流氷で知られる紋別市の港にあるふ頭です。入れる場所では、カレイやホッケ、夏はイワシが狙えます。",
    limitedAccess: true,
  },
  // 網走港第4ふ頭
  "abashiri-daisi-futo-e8": {
    fishingBan: {
      scope: "partial",
      reason: "網走市の区域図では、網走港の第4ふ頭の岸壁一帯が、SOLAS条約による立入制限区域に指定されています。港の周辺には、6月1日から12月10日まで、さけ・ますを釣ってはいけない区域もあります。",
      sourceUrls: ["https://www.city.abashiri.hokkaido.jp/soshiki/22/2472.html", "https://www.city.abashiri.hokkaido.jp/uploaded/attachment/15926.jpg", "https://www.city.abashiri.hokkaido.jp/soshiki/16/2460.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※第4ふ頭の岸壁一帯は、保安のための立入制限区域です。ゲートや表示で制限されているときは入れません。防波堤の上も立入禁止です。網走市の区域図で確かめてください。網走川の河口に近いふ頭です。入れるときも、係留している船や作業のじゃまにならないようにしてください。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 興部漁港
  "okoppe-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "北海道オホーツク総合振興局は、海への転落などを防ぐため、興部漁港の防砂堤のうち、赤いラインの規制線より沖側を立入禁止としています。2022年7月1日からの措置です。",
      sourceUrls: ["https://www.okhotsk.pref.hokkaido.lg.jp/ss/sis/119496.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※興部漁港の防砂堤は、胸壁に引かれた赤いラインより沖側が立入禁止です。釣りは規制線の手前や港内の開いている場所にし、現地の表示に従ってください。オホーツク海沿いの小さな漁港です。カレイの投げ釣りが中心です。興部川の河口の近くでは、さけ・ます釣りが禁止される時期があります。",
  },
  // 苫小牧勇払マリーナ周辺
  "tomakomai-yufutsu-marina-a13": {
    fishingBan: {
      scope: "partial",
      reason: "苫小牧港管理組合は、勇払マリーナを釣り可能箇所に挙げる一方、マリーナの波消しブロックの上は立入禁止としています。近くの安平川河口では、5月1日から9月30日まで、さけ・ます釣りも禁止です。",
      sourceUrls: ["https://www.jptmk.com/040citizens/05keepoff.html", "https://www.jptmk.com/040citizens/07fishing.html", "https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※勇払マリーナの波消しブロックの上は立入禁止です。釣りは管理組合が釣り可能としている場所でしてください。近くの安平川の河口付近は、5月から9月まで、さけ・ます釣りが禁止です。勇払マリーナの外側で楽しめる釣りスポット。",
  },
  // 苫小牧東港フェンス前
  "tomakomai-higashi-fence-e8": {
    fishingBan: {
      scope: "partial",
      reason: "苫小牧港管理組合は、ふ頭や防波堤を立入禁止とし、岸壁での釣りをやめるよう求めています。東港区で「釣り可能箇所」としているのは、海釣り施設の「一本防波堤」だけです。「フェンス前」は通称で、組合の案内には出てきません。",
      sourceUrls: ["https://www.jptmk.com/040citizens/05keepoff.html", "https://www.jptmk.com/040citizens/07fishing.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※苫小牧港のふ頭と防波堤は立入禁止です。東港で釣りができる場所として案内されているのは「一本防波堤」だけです。フェンスの内側には入らないでください。苫小牧東港の岸壁の手前にある場所の通称です。",
    limitedAccess: true,
  },
  // 余市漁港
  "yoichi-gyokou-e8": {
    fishingLimit: {
      label: "河口付近はさけ・ます釣り禁止の時期あり",
      reason: "北海道の規則により、余市川の河口付近（左右の海岸500m、沖合500m）では、5月1日から6月30日と、8月20日から11月30日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 函館港緑の島
  "hakodate-midorinoshima6": {
    fishingLimit: {
      label: "開放は朝9時から（夜間は閉鎖）",
      forbidden: ["night"],
      reason: "函館市によると、緑の島に入れる時間は、4月から9月が午前9時から午後8時、10月から3月が午前9時から午後5時です。1月1日から3日は閉鎖されます。閉まっている夜間は釣りができません。",
      sourceUrls: ["https://www.city.hakodate.hokkaido.jp/docs/2014010700629/"],
      confirmedAt: CONFIRMED,
    },
    description: "函館港の中にある人工島です。足場が良く、トイレや駐車場もあります。イワシやサバのサビキ釣り、クロソイなどの根魚の釣りができます。入れるのは4月から9月が午前9時から午後8時、10月から3月が午前9時から午後5時で、1月1日から3日は閉鎖されます。JR函館駅から徒歩約15分です。花火大会などで規制される日もあるため、函館市の案内を確かめてください。",
  },
  // 天塩港
  "teshio-kou": {
    fishingLimit: {
      label: "5〜11月は河口付近でさけ・ます釣り禁止",
      reason: "天塩港は天塩川の河口にあり、北海道の規則により、河口の左右の海岸1,000mと沖合2,000mでは、5月1日から11月30日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
    description: "天塩川の河口にある、日本海に面した港です。カレイやホッケのほか、ヒラメの実績もあります。5月1日から11月30日は、港のある河口付近でさけ・ますを釣ることが禁止されています。川の中でも、さけ・ますは釣れません。さけ・ますの禁止は、北海道のフィッシングルールの表で確かめられます。漁船の出入りがあるため、係留ロープや船の航路に気をつけてください。稚内から車で約1時間です。",
  },
  // 静内漁港
  "shizunai-gyoko": {
    fishingLimit: {
      label: "5〜11月は河口付近でさけ・ます釣り禁止",
      reason: "静内漁港は静内川の河口に近く、北海道の規則により、河口の左右の海岸1,000mと沖合1,000mでは、5月1日から11月30日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
    description: "日高地方の中心的な漁港です。春はホッケ、夏はサバやイワシが狙えます。5月1日から11月30日は、静内川の河口に近いこの港の周りでさけ・ますを釣ることが禁止されています。さけ・ますの禁止は、北海道のフィッシングルールの表で確かめられます。漁船の出入りがあるため、係留ロープや船の航路に気をつけてください。札幌から車で約2時間30分です。",
  },
  // 標津漁港
  "shibetsu-gyokou6": {
    fishingLimit: {
      label: "5〜11月は河口付近でさけ・ます釣り禁止",
      reason: "標津漁港は標津川の河口のすぐ南にあり、北海道の規則により、河口の左右の海岸1,000mと沖合1,500mでは、5月1日から11月30日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
    description: "根室海峡に面した標津町の漁港です。カレイやソイ、ホッケが狙えます。5月1日から11月30日は、標津川の河口に近いこの港の周りでさけ・ますを釣ることが禁止されています。さけ・ますの禁止は、北海道のフィッシングルールの表で確かめられます。漁船の出入りがあるため、係留ロープや船の航路に気をつけてください。中標津空港から車で約30分です。",
    methods: { sakuramasu: null },
  },
  // 乙部漁港
  "otobe-port-a11": {
    fishingLimit: {
      label: "姫川河口は4〜8月さけ・ます釣り禁止",
      reason: "乙部漁港の北側は姫川の河口に近く、北海道の規則により、河口の左右の海岸300mと沖合300mでは、4月1日から8月31日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 羅臼港
  "rausu-kou-e8": {
    fishingLimit: {
      label: "6〜11月は河口付近でさけ・ます釣り禁止",
      reason: "羅臼漁港は羅臼川の河口の隣にあり、北海道の規則により、河口の左右の海岸700mと沖合700mでは、6月1日から11月30日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
    description: "知床半島の東側にある羅臼町の港です。カレイやソイ、アイナメが狙えます。6月1日から11月30日は、羅臼川の河口に近いこの港の周りでさけ・ますを釣ることが禁止されています。さけ・ますの禁止は、北海道のフィッシングルールの表で確かめられます。漁船の出入りがあるため、係留ロープや船の航路に気をつけてください。中標津空港から車で約1時間30分です。",
  },
  // 石狩川河口導流堤
  "ishikarigawa-douryutei-a13": {
    fishingLimit: {
      label: "5〜11月は河口付近でさけ・ます釣り禁止",
      reason: "石狩川の河口の左右の海岸1,000mと沖合2,000mでは、北海道の規則により、5月1日から11月30日まで、さけ・ますを釣ることが禁止されています。導流堤もこの範囲に入ります。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
    description: "石狩川の河口から海へ延びる導流堤です。カレイやヒラメ、シーバスが狙えます。5月1日から11月30日は、導流堤を含む河口付近でさけ・ますを釣ることが禁止されています。さけ・ますの禁止は、北海道のフィッシングルールの表で確かめられます。先端は波をかぶることがあるため、天気と波を確かめ、ライフジャケットを着けてください。札幌市の中心部から車で約40分です。",
  },
  // 厚田漁港
  "atsuta-gyokou6": {
    fishingLimit: {
      label: "厚田川河口は5〜8月さけ・ます釣り禁止",
      reason: "北海道の規則により、厚田漁港のすぐ南を流れる厚田川の河口付近（左海岸200m、右海岸100m）では、5月1日から8月31日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 尻別川河口サーフ
  "shiribetsu-river-surf-a11": {
    fishingLimit: {
      label: "4〜11月は河口付近でさけ・ます釣り禁止",
      reason: "尻別川の河口の左右の海岸1,000mと沖合1,000mでは、5月1日から11月30日まで、北海道の規則でさけ・ます釣りが禁止です。2025年は4月も、漁業調整委員会の指示で禁止でした。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
    description: "尻別川の河口に広がる砂浜です。5月1日から11月30日は、河口の左右の海岸1,000mでさけ・ます（サクラマスを含む）を釣ることが禁止されています。2025年は4月も禁止でした。さけ・ますの禁止は、北海道のフィッシングルールの表で確かめられます。カレイの投げ釣りはできます。波と離岸流に気をつけ、水に入るときはライフジャケットを着けてください。倶知安から車で約30分です。",
    methods: { sakuramasu: null },
  },
  // 蘭越町港
  "rankoshi-port-a11": {
    fishingLimit: {
      label: "4〜11月は河口付近でさけ・ます釣り禁止",
      reason: "蘭越町港町は尻別川の河口にあり、左右の海岸1,000mと沖合1,000mでは、5月1日から11月30日まで、さけ・ます釣りが禁止です。2025年は4月も、漁業調整委員会の指示で禁止でした。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
    description: "尻別川の河口に近い蘭越町の小さな港です。港内ではカレイの投げ釣りができます。5月1日から11月30日は、河口の周りでさけ・ます（サクラマスを含む）を釣ることが禁止されています。2025年は4月も禁止でした。さけ・ますの禁止は、北海道のフィッシングルールの表で確かめられます。漁船の出入りがあるため、係留ロープや船の航路に気をつけてください。岩内から車で約20分です。",
    methods: { sakuramasu: null },
  },
  // 神恵内漁港
  "kamoenai-gyoko": {
    fishingLimit: {
      label: "古宇川河口は4〜8月さけ・ます釣り禁止",
      reason: "神恵内漁港の東側は古宇川の河口に近く、河口の左右の海岸300mと沖合300mでは、4月1日から8月31日まで、さけ・ますを釣ることが禁止されています。4月は漁業調整委員会の指示によるものです。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 積丹町余別漁港
  "shakotan-yobetsu-gyoko": {
    fishingLimit: {
      label: "余別川河口は5〜8月さけ・ます釣り禁止",
      reason: "余別漁港は余別川の河口に近く、北海道の規則により、河口の左海岸500m、右海岸200m、沖合150mでは、5月1日から8月31日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 湧別漁港
  "yubetsu-port-a10": {
    fishingLimit: {
      label: "6月〜12月10日はさけ・ます釣り禁止",
      reason: "湧別漁港は湧別川の河口の隣にあり、北海道の規則により、河口の左右の海岸1,000mと沖合1,000mでは、6月1日から12月10日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 羅臼漁港
  "rausu-gyoko": {
    fishingLimit: {
      label: "6〜11月は河口付近でさけ・ます釣り禁止",
      reason: "羅臼漁港は羅臼川の河口の隣にあり、北海道の規則により、河口の左右の海岸700mと沖合700mでは、6月1日から11月30日まで、さけ・ますを釣ることが禁止されています。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
    description: "知床半島の東側にある羅臼町の漁港です。カレイやソイ、アイナメが狙えます。6月1日から11月30日は、羅臼川の河口に近いこの港の周りでさけ・ますを釣ることが禁止されています。さけ・ますの禁止は、北海道のフィッシングルールの表で確かめられます。漁船の出入りがあるため、係留ロープや船の航路に気をつけてください。中標津空港から車で約1時間30分です。",
  },
  // 島牧・江ノ島海岸
  "shimamaki-enoshima-kaigan": {
    fishingLimit: {
      label: "両端の河口付近は春〜秋さけ・ます禁止",
      reason: "江ノ島海岸の両端にある千走川と泊川の河口付近では、さけ・ます釣りが禁止される時期があります。2025年は、千走川の右海岸800mが4月から10月、泊川の左右300mが5月から10月でした。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf", "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
