import type { PrefBanEntry } from "./types";

/** 愛媛県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/ehime.md */
const CONFIRMED = "2026-12-31";

export const EHIME_ENTRIES: Record<string, PrefBanEntry> = {
  // 三崎港
  "misaki-kou-ehime-w6": {
    fishingBan: {
      scope: "partial",
      reason: "三崎港では、フェリー乗り場のまわりの波止や岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止だと、複数の釣りサイトやブログが伝えています。伊方町も、一部の漁港と施設への立入りを禁止しています。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba3/ehimemisakikou.html", "https://john08blog.com/archives/39864665.html", "https://uosoku.com/home/sikoku/ehime/misakik/", "https://www.town.ikata.ehime.jp/soshiki/6/26108.html"],
      sourceNote: "釣りサイト2件と個人のブログ1件（2025年3月）。伊方町の公式ページは「一部漁港と施設への関係者以外の立入りを禁止」とするが、港の名前は書かれていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三崎港は、フェリー乗り場のまわりの波止・岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止との情報があります。伊方町は一部の漁港への立入りを禁止しています。釣りができる場所は現地の看板で確かめてください。九州への国道九四フェリーの発着地。",
  },
  // 松山港
  "matsuyama-port": {
    fishingBan: {
      scope: "partial",
      reason: "愛媛県は、外国船が使う松山港の国際埠頭に保安のための制限区域を設け、出入りする人の身元や目的を確認しています。港の全体を禁止するものではなく、釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.ehime.jp/page/1092.html", "https://note.com/syuu1089/n/neb9ddadce9fa", "https://s.turihiroba.com/turiba2/ehimetakahamakannkoukou.html"],
      sourceNote: "国際埠頭の制限区域は愛媛県の公式。松山観光港の岸壁は個人の記事1件（2025年1月）と釣りサイト1件で、公式の案内は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※松山港の国際埠頭には、許可のない人の立入が禁止された制限区域があります（愛媛県）。松山観光港のフェリーの岸壁も釣り禁止との情報があります。柵や看板のある岸壁には入らないでください。範囲は現地の表示で確かめてください。道後温泉で有名な松山市の港。温泉旅行と釣りの両方を楽しめるスポット。",
  },
  // 宇和島港
  "uwajima-port": {
    fishingBan: {
      scope: "partial",
      reason: "愛媛県は、外国船が使う宇和島港の国際埠頭に保安のための制限区域を設け、出入りする人の身元や目的を確認しています。港の全体を禁止するものではなく、釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.ehime.jp/page/1092.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※宇和島港の国際埠頭には、許可のない人の立入が禁止された制限区域があります（愛媛県）。柵や看板のある岸壁には入らないでください。範囲は現地の表示で確かめてください。愛媛県南部の港。真珠養殖やタイ養殖で有名。天然のマダイやアジが狙え、宇和島鯛めしも絶品。",
  },
  // 松山外港
  "matsuyama-gaiko": {
    fishingBan: {
      scope: "partial",
      reason: "愛媛県は、外国船が使う松山港の国際埠頭に保安のための制限区域を設け、出入りする人の身元や目的を確認しています。港の全体を禁止するものではなく、釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.ehime.jp/page/1092.html", "https://www.pref.ehime.jp/uploaded/attachment/151980.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※松山港の国際埠頭には、許可のない人の立入が禁止された制限区域があります（愛媛県）。柵や看板のある岸壁には入らないでください。範囲は現地の表示で確かめてください。道後温泉の街・松山の外港。アジやイワシのサビキ釣りが中心で、秋はタチウオも。",
  },
  // 佐田岬半島三崎港
  "sadamisaki-misaki-port": {
    fishingBan: {
      scope: "partial",
      reason: "三崎港では、フェリー乗り場のまわりの波止や岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止だと、複数の釣りサイトやブログが伝えています。伊方町も、一部の漁港と施設への立入りを禁止しています。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba3/ehimemisakikou.html", "https://john08blog.com/archives/39864665.html", "https://uosoku.com/home/sikoku/ehime/misakik/", "https://www.town.ikata.ehime.jp/soshiki/6/26108.html"],
      sourceNote: "釣りサイト2件と個人のブログ1件（2025年3月）。伊方町の公式ページは「一部漁港と施設への関係者以外の立入りを禁止」とするが、港の名前は書かれていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三崎港は、フェリー乗り場のまわりの波止・岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止との情報があります。伊方町は一部の漁港への立入りを禁止しています。釣りができる場所は現地の看板で確かめてください。九州に最も近い四国の地で、潮通し抜群。アジやブリなどの青物が期待できる。",
  },
  // 西条市東予港
  "saijo-toyo-port": {
    fishingBan: {
      scope: "partial",
      reason: "愛媛県は、外国船が使う東予港の国際埠頭に保安のための制限区域を設け、出入りする人の身元や目的を確認しています。港の全体を禁止するものではなく、釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.ehime.jp/page/1092.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※東予港の国際埠頭には、許可のない人の立入が禁止された制限区域があります（愛媛県）。柵や看板のある岸壁には入らないでください。範囲は現地の表示で確かめてください。瀬戸内海に面した愛媛県東部の港。石鎚山を望む絶景の釣り場で、アジやキスが安定して釣れる。西条祭りの街としても有名。",
  },
  // 長浜港
  "nagahama-kou-ehime-w6": {
    fishingBan: {
      scope: "partial",
      reason: "長浜の港のうち、長浜新港の外側にある赤灯台の波止は、先端が関係者以外立入禁止だと、釣りサイト2件が伝えています。愛媛県や大洲市の公式の案内は確認できていません。港の全体を禁止するものではありません。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba2/ehimenagahamasinnkou.html", "https://uosoku.com/home/sikoku/ehime/nagahamask/"],
      sourceNote: "釣りサイト2件（日付の記載なし、2026年12月に確認）。愛媛県・大洲市の公式の案内は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※長浜新港の外側の赤灯台の波止は、先端付近が立入禁止との情報があります。先端へは入らず、手前の岸壁などで釣りをしてください。範囲は現地の看板で確かめてください。大洲市長浜の港。肱川あらしで有名な港で、肱川河口に位置する。シーバスやチヌの汽水域の釣りが楽しめ、冬の幻想的な朝霧の中での釣りは格別。",
  },
  // 西条港・東予港
  "saijo-toyo-kou": {
    fishingBan: {
      scope: "partial",
      reason: "愛媛県は、外国船が使う東予港の国際埠頭に保安のための制限区域を設け、出入りする人の身元や目的を確認しています。港の全体を禁止するものではなく、釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.ehime.jp/page/1092.html", "https://uosoku.com/home/sikoku/ehime/saijyouko/"],
      sourceNote: "国際埠頭の制限区域は愛媛県の公式。東波止の柵は釣りサイト1件で、公式の案内は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※東予港の国際埠頭には、許可のない人の立入が禁止された制限区域があります（愛媛県）。西条の港の東波止は途中に柵があるとの情報があります。柵や看板のある岸壁には入らないでください。範囲は現地の表示で確かめてください。燧灘に面した西条市の東予港。名水百選「うちぬき」で知られる西条の海側。アジ・キスのほか、秋にはタチウオの回遊が盛ん。石鎚山を望みながらの釣りが楽しめる。",
  },
  // 佐田岬・三崎港外堤防
  "sadamisaki-misaki-kou-soto": {
    fishingBan: {
      scope: "partial",
      reason: "三崎港では、フェリー乗り場のまわりの波止や岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止だと、複数の釣りサイトやブログが伝えています。伊方町も、一部の漁港と施設への立入りを禁止しています。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba3/ehimemisakikou.html", "https://john08blog.com/archives/39864665.html", "https://uosoku.com/home/sikoku/ehime/misakik/", "https://www.town.ikata.ehime.jp/soshiki/6/26108.html"],
      sourceNote: "釣りサイト2件と個人のブログ1件（2025年3月）。伊方町の公式ページは「一部漁港と施設への関係者以外の立入りを禁止」とするが、港の名前は書かれていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三崎港の外側の白灯台の波止は、関係者以外立入禁止との情報があります。フェリー乗り場のまわりも釣り禁止とされています。外側の堤防には入らず、釣りができる場所は現地の看板で確かめてください。豊後水道の激流が生む好漁場で、マダイやブリの大物実績が豊富な釣り人憧れのポイント。",
  },
  // 佐田岬半島 三崎漁港
  "misaki-gyokou-sadamisaki": {
    fishingBan: {
      scope: "partial",
      reason: "三崎港では、フェリー乗り場のまわりの波止や岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止だと、複数の釣りサイトやブログが伝えています。伊方町も、一部の漁港と施設への立入りを禁止しています。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba3/ehimemisakikou.html", "https://john08blog.com/archives/39864665.html", "https://uosoku.com/home/sikoku/ehime/misakik/", "https://www.town.ikata.ehime.jp/soshiki/6/26108.html"],
      sourceNote: "釣りサイト2件と個人のブログ1件（2025年3月）。伊方町の公式ページは「一部漁港と施設への関係者以外の立入りを禁止」とするが、港の名前は書かれていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三崎港は、フェリー乗り場のまわりの波止・岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止との情報があります。伊方町は一部の漁港への立入りを禁止しています。釣りができる場所は現地の看板で確かめてください。四国最西端の佐田岬半島にある漁港。豊後水道の激流に育まれた魚は身が締まり、「岬アジ」「岬サバ」としてブランド化されている。",
  },
  // 四国中央市・三島港
  "mishima-kou-shikokuchuo-w6": {
    fishingBan: {
      scope: "partial",
      reason: "四国中央市は、三島川之江港の金子岸壁と村松岸壁の一部に、SOLAS条約に基づくテロ対策のフェンスを設け、フェンスの中は関係者以外立入禁止だと案内しています。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.city.shikokuchuo.ehime.jp/soshiki/28/3753.html", "https://www.pref.ehime.jp/page/1092.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※三島川之江港の金子岸壁と村松岸壁の一部は、フェンスの中が関係者以外立入禁止です（四国中央市）。フェンスの中には入らず、ほかの岸壁でも現地の看板を確かめてください。四国中央市の港。製紙の街として知られ、瀬戸内海の穏やかな海に面する。",
  },
  // 岩城島
  "iwagijima-ehime-w6": {
    fishingBan: {
      scope: "partial",
      reason: "愛媛海区漁業調整委員会の指示で、岩城島の孤隠崎の地先（岬の沖の点から半径100mの区域）では、岸や防波堤からまき餌を使う釣りが禁止されています。島のほかの場所は、この指示の対象ではありません。",
      sourceUrls: ["https://www.pref.ehime.jp/uploaded/attachment/176623.pdf", "https://www.pref.ehime.jp/uploaded/attachment/111941.pdf", "https://www.pref.ehime.jp/page/4120.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※岩城島のうち孤隠崎の地先は、陸からのまき餌釣りが禁止です（委員会指示、2028年3月末まで）。ほかの場所は対象外ですが、現地の看板も確かめてください。上島町の岩城島。ゆめしま海道で繋がる島。レモンの島として知られ、護岸や磯場からのチヌ・メバル釣りが楽しめる。離島の静かな環境が魅力。",
  },
  // 佐田岬・三崎港
  "sadamisaki-misaki-kou-c8": {
    fishingBan: {
      scope: "partial",
      reason: "三崎港では、フェリー乗り場のまわりの波止や岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止だと、複数の釣りサイトやブログが伝えています。伊方町も、一部の漁港と施設への立入りを禁止しています。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba3/ehimemisakikou.html", "https://john08blog.com/archives/39864665.html", "https://uosoku.com/home/sikoku/ehime/misakik/", "https://www.town.ikata.ehime.jp/soshiki/6/26108.html"],
      sourceNote: "釣りサイト2件と個人のブログ1件（2025年3月）。伊方町の公式ページは「一部漁港と施設への関係者以外の立入りを禁止」とするが、港の名前は書かれていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三崎港は、フェリー乗り場のまわりの波止・岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止との情報があります。伊方町は一部の漁港への立入りを禁止しています。釣りができる場所は現地の看板で確かめてください。豊予海峡に面し、潮流が速く大型魚が狙える。ブリのショアジギングやマダイのカゴ釣りで知られる。",
  },
  // 新居浜・マリンパーク
  "niihama-marine-park-c8": {
    fishingBan: {
      scope: "partial",
      reason: "マリンパーク新居浜の中にある新居浜マリーナは、マリーナ内での魚釣りを禁止し、許可なくポンツーンに出入りすることも禁じています。新居浜市は、親水護岸を釣りや散策を楽しめる場所として案内しています。",
      sourceUrls: ["https://www.niihama-marina.com/info/riyou", "https://www.city.niihama.lg.jp/soshiki/kouwan/4536.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※マリンパーク新居浜のうち、新居浜マリーナの中は魚釣りが禁止です。釣りは、新居浜市が案内している親水護岸でしてください。範囲は現地の看板で確かめてください。新居浜市の整備された海浜公園。",
  },
  // 伊方町・三崎漁港
  "ehime-ikata-misaki-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "三崎港では、フェリー乗り場のまわりの波止や岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止だと、複数の釣りサイトやブログが伝えています。伊方町も、一部の漁港と施設への立入りを禁止しています。",
      basis: "unofficial",
      sourceUrls: ["https://s.turihiroba.com/turiba3/ehimemisakikou.html", "https://john08blog.com/archives/39864665.html", "https://uosoku.com/home/sikoku/ehime/misakik/", "https://www.town.ikata.ehime.jp/soshiki/6/26108.html"],
      sourceNote: "釣りサイト2件と個人のブログ1件（2025年3月）。伊方町の公式ページは「一部漁港と施設への関係者以外の立入りを禁止」とするが、港の名前は書かれていない",
      confirmedAt: CONFIRMED,
    },
    description: "※三崎港は、フェリー乗り場のまわりの波止・岸壁が釣り禁止、白灯台の波止が関係者以外立入禁止との情報があります。伊方町は一部の漁港への立入りを禁止しています。釣りができる場所は現地の看板で確かめてください。豊予海峡を挟んで九州・佐賀関と向き合い、関アジ・関サバと同じ潮が流れる屈指の好漁場。速い潮に乗って青物やヒラマサ、潮通しの良い磯場ではメジナやイシダイも狙える。",
  },
  // 御五神島
  "ogogami-jima": {
    fishingBan: {
      scope: "partial",
      reason: "愛媛海区漁業調整委員会の指示で、御五神島の地先に定めた区域では、岸からまき餌を使う釣りが禁止されています。区域は島をほぼ囲む形で、こませかごやだんご釣りも含みます。釣りそのものは禁止されていません。",
      sourceUrls: ["https://www.pref.ehime.jp/uploaded/attachment/176623.pdf", "https://www.pref.ehime.jp/uploaded/attachment/111941.pdf", "https://www.pref.ehime.jp/page/4120.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※御五神島の海岸の大部分は、陸からのまき餌釣りが禁止されています（委員会指示、2028年3月末まで）。フカセ釣りなどができる磯かどうかは、県の区域図と渡船店で確かめてください。宇和海に浮かぶ日振島の南約5kmに位置する周囲約5kmの無人島（読みは「おいつかみじま」）。「水バエ」「高ゲタ」など名前の付いた磯が島を取り囲み、冬の寒グレは40cm超の良型が数釣れることもあり、ハマチ級の青物やアオリイカも回る。渡船は宇和島・津島方面の各渡船が早朝に出港し日帰りが基本。無人島ゆえ売店もトイレもなく、食料・水・装備をすべて持参する完全自己完結の釣りになるため、経験を積んだ磯釣り師向けのフィールドである。",
    limitedAccess: true,
  },
  // 佐田岬
  "sadamisaki-ehime-w6": {
    fishingLimit: {
      label: "陸からのまき餌釣りは禁止",
      forbidden: ["chum"],
      reason: "愛媛海区漁業調整委員会の指示で、佐田岬の先端（伊方町正野）の地先に定めた区域では、岸や防波堤からまき餌を使う釣りが禁止されています。こませかごやだんご釣りも含みます。釣りそのものは禁止されていません。",
      sourceUrls: ["https://www.pref.ehime.jp/uploaded/attachment/176623.pdf", "https://www.pref.ehime.jp/uploaded/attachment/111941.pdf", "https://www.pref.ehime.jp/page/4120.html"],
      confirmedAt: CONFIRMED,
    },
    description: "四国最西端の佐田岬。豊後水道に突き出た細長い半島の先端で、磯釣りの超一級ポイント。グレ・イシダイ・ヒラマサの大物実績があり、上級者に人気。陸からのまき餌釣りは禁止です。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
    methods: { mejina: "", kurodai: "", madai: "" },
  },
};
