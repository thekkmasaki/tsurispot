import type { PrefBanEntry } from "./types";

/** 山口県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/yamaguchi.md */
const CONFIRMED = "2026-12-31";

export const YAMAGUCHI_ENTRIES: Record<string, PrefBanEntry> = {
  // 下関あるかぽーと
  "shimonoseki-arukaport": {
    fishingBan: {
      scope: "partial",
      reason: "下関市港湾局は、国際航海船舶が使う岸壁に立入制限区域を設け、警備員が出入りを管理しています。区域の図には、あるかぽーとの大型船用岸壁がある東港地区も入っています。釣りそのものを禁止する記載はありません。",
      sourceUrls: ["https://www.shimonoseki-port.com/6439.html", "https://www.city.shimonoseki.lg.jp/uploaded/attachment/84104.pdf", "https://www.shimonoseki-port.com/6441.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※あるかぽーとがある東港地区には、国際船の保安のため関係者以外立入禁止になる区域があります。フェンスや警備員がいる場所には入らず、現地の案内を確かめてください。関門海峡に面した整備された釣り場。唐戸市場に隣接し新鮮な海鮮も楽しめる。",
  },
  // 周防大島沖家室港
  "suo-oshima-okamuro": {
    fishingBan: {
      scope: "partial",
      reason: "沖家室島では、島の各所に釣り禁止の看板があると2021年の釣りブログが伝えています。別の釣りサイトは、島全体でまき餌釣りが禁止で、ルアーや虫エサの釣りはできるとしています。町や漁協の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriaruku-around.blog.jp/archives/27507616.html", "https://morifuji.me/wp/archives/29672", "https://uosoku.com/home/cyuu/yamaguchi/okikamuros/", "https://mk-freestyle.work/post-6190/"],
      sourceNote: "釣りブログ・釣りサイト4つの記述です（2021年9月の現地、2022〜2023年、2026年4月更新）。全面禁止かまき餌だけかは記述が分かれます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "まき餌釣りは禁止",
      forbidden: ["chum"],
      reason: "沖家室島ではまき餌釣りが禁止だと、釣りサイトが伝えています。周防大島町や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriaruku-around.blog.jp/archives/27507616.html", "https://morifuji.me/wp/archives/29672", "https://uosoku.com/home/cyuu/yamaguchi/okikamuros/", "https://mk-freestyle.work/post-6190/"],
      sourceNote: "釣りブログ・釣りサイト4つの記述です（2021年9月の現地、2022〜2023年、2026年4月更新）。全面禁止かまき餌だけかは記述が分かれます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※沖家室島では、釣り禁止の看板がある場所や、まき餌釣りの禁止があるとの情報があります。釣りをする前に、現地の看板で範囲と釣り方を確かめてください。瀬戸内海の周防大島にある小さな漁港。メバルやカサゴなど根魚の宝庫。",
  },
  // 下関あるかぽーと護岸
  "shimonoseki-arcaport-bank": {
    fishingBan: {
      scope: "partial",
      reason: "下関市港湾局は、国際航海船舶が使う岸壁に立入制限区域を設け、警備員が出入りを管理しています。区域の図には、あるかぽーとの大型船用岸壁がある東港地区も入っています。釣りそのものを禁止する記載はありません。",
      sourceUrls: ["https://www.shimonoseki-port.com/6439.html", "https://www.city.shimonoseki.lg.jp/uploaded/attachment/84104.pdf", "https://www.shimonoseki-port.com/6441.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※あるかぽーとがある東港地区には、国際船の保安のため関係者以外立入禁止になる区域があります。フェンスや警備員がいる場所には入らず、現地の案内を確かめてください。下関港のウォーターフロント施設「あるかぽーと」に整備された護岸。関門海峡の潮流が引き込む豊富なベイトが特徴。",
  },
  // 仙崎港堤防
  "senzaki-port-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、仙崎漁港では、道の駅センザキッチン側の波止が立入禁止とされます。ほかの波止や岸壁では釣りができるとの記述です。長門市や山口県の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/10/23/%E9%95%B7%E9%96%80%E5%B8%82-%E4%BB%99%E5%B4%8E%E6%BC%81%E6%B8%AF/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト2つの記述です（2018年10月の現地調査と、2026年10月のまとめ）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※仙崎漁港では、道の駅センザキッチン側の波止が立入禁止との情報があります。ほかの波止や岸壁も、現地の看板で範囲を確かめてください。長門市仙崎の港。「金子みすゞ」の故郷として知られる仙崎は、日本海に面した漁業の盛んな港町。",
    limitedAccess: true,
  },
  // 光市室積港堤防
  "hikari-murozumi-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、室積港には付け根に立入禁止の看板がある波止があります。光市は、市内の戸仲・八幡・西ノ浜の3つの漁港を、防波堤も含めて関係者以外立入禁止としていますが、室積港は対象に書かれていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.city.hikari.lg.jp/soshiki/7/norin/1/13903.html", "https://www.turi-search.jp/2019/11/23/%E5%85%89%E5%B8%82-%E5%AE%A4%E7%A9%8D%E6%B8%AF/"],
      sourceNote: "室積港の看板は、釣りサイト1つの2019年11月の現地調査です。3つの漁港の立入禁止は光市の公式ページ（2023年6月8日更新）です。",
      confirmedAt: CONFIRMED,
    },
    description: "※室積港には、付け根に立入禁止の看板がある波止があるとの情報があります。光市内の戸仲・八幡・西ノ浜の各漁港は、防波堤も含めて立入禁止です。現地の表示を確かめてください。光市室積の瀬戸内海に面した静穏な港。ほかにサヨリ・マダコなど季節の魚も加わり魚種は多彩。港内に無料駐車スペース（約15台）があり、近くにコンビニもあって補給に便利。トイレはないため注意。JR光駅から車で約10分、熊毛ICから約20分。",
    limitedAccess: true,
  },
  // 周防大島久賀港堤防
  "suou-oshima-kuka-port": {
    fishingBan: {
      scope: "partial",
      reason: "久賀港は、釣り禁止・立入禁止のエリアに入っていると、2024年8月の釣り大会用の周防大島の地図や複数の釣りサイトが伝えています。フェンスやロープがあるとの記述もあります。山口県や町の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://event-sunline.com/wp-content/uploads/2024/08/06b5163afc505d977685e199305cb1c5.pdf", "https://mk-freestyle.work/post-6190/", "https://morifuji.me/wp/archives/29672", "https://xn--nbk170jyl2b.net/yamaguchi/5961/"],
      sourceNote: "釣り大会用の地図（2024年8月、作った人は書かれていない）と、釣りサイト3つ（2022年〜2026年10月）の記述です。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※久賀港は釣り禁止・立入禁止との情報があります。範囲ははっきりしていないため、フェンスや看板のある場所には入らず、現地で確かめてください。「東のハワイ」と呼ばれる周防大島の久賀港。瀬戸内海の豊かな漁場に面した島の港で、真鯛やクロダイが名物。",
  },
  // 下関市安岡漁港
  "shimonoseki-yasuoka-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、安岡漁港では、漁船や遊漁船がとめてある外側の波止の内側の桟橋が立入禁止とされます。波止そのものでは釣りができるとの記述です。下関市の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/10/%E4%B8%8B%E9%96%A2%E5%B8%82-%E5%AE%89%E5%B2%A1%E6%BC%81%E6%B8%AF/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト2つの記述です（2018年9月の現地調査と、2026年10月のまとめ）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※安岡漁港では、船がとめてある桟橋が立入禁止との情報があります。桟橋には入らず、波止でも現地の看板で範囲を確かめてください。安岡漁港（下関市）はアジ・ヒラメが狙える釣り場。下関市安岡の漁港で、響灘に面した好漁場。",
  },
  // 長門市青海島通漁港
  "nagato-omijima-kayoi-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、通漁港では多くの波止が釣り禁止・立入禁止で、とくに南側の波止には釣り禁止の看板があるとされます。釣りができるのは一部の波止と道路沿いに限られるとの記述です。長門市の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/10/18/%E9%95%B7%E9%96%80%E5%B8%82-%E9%80%9A%E6%BC%81%E6%B8%AF/", "https://c.turihiroba.com/turiba3/yamaguchikayoigyokou.html", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト3つの記述です（2018年10月の現地調査は看板の写真つき、まとめは2026年10月）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※通漁港では、南側の波止など多くの波止が釣り禁止・立入禁止との情報があります。看板のある波止には入らず、範囲は現地で確かめてください。長門市青海島の通漁港。北長門海岸国定公園に属する景勝地で、日本海の透明度が高い海が広がる。アジやイカが豊富。",
    limitedAccess: true,
  },
  // 長門市黄波戸漁港
  "nagato-kiwadon-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、黄波戸漁港では外側の堤防の途中から先端までが立入禁止とされます。港の入口のゲートが夕方に閉まるとの2018年の記述もあります。長門市の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/11/01/%E9%95%B7%E9%96%80%E5%B8%82-%E9%BB%84%E6%B3%A2%E6%88%B8%E6%BC%81%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/kiwado/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト3つの記述です（2018年10月の現地調査、2026年10月のまとめなど）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※黄波戸漁港の外側の堤防は、途中から先が立入禁止との情報があります。入口のゲートが夕方に閉まることもあるため、時間と範囲は現地で確かめてください。長門市黄波戸の漁港。油谷湾入口に位置し、アジやメバルが豊富。",
    limitedAccess: true,
  },
  // 下松市笠戸島漁港
  "kudamatsu-kasadojima-port": {
    fishingBan: {
      scope: "partial",
      reason: "下松市観光協会の釣り案内は、笠戸島の本浦漁港では右側の波止が、落漁港ではフェンスの内側が立入禁止だと伝えています。深浦漁港の波止やはなぐり海岸の遊歩道では釣りができると紹介しています。",
      basis: "unofficial",
      sourceUrls: ["https://kudamatsu-kanko.jp/wp/wp-content/uploads/2023/01/%E7%AC%A0%E6%88%B8%E5%B3%B6%E9%AD%9A%E9%87%A3%E3%82%8A.pdf", "https://www.turi-search.jp/2019/12/23/%E4%B8%8B%E6%9D%BE%E5%B8%82-%E8%90%BD%E6%BC%81%E6%B8%AF/"],
      sourceNote: "下松市観光協会の釣り案内チラシ（2022年5月改訂）による情報です。港の管理者（市・県）の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※笠戸島では、本浦漁港の右側の波止と、落漁港のフェンスの内側が立入禁止とされています。ほかの場所も現地の表示を確かめてください。下松市の笠戸島漁港。笠戸大橋で本土と繋がる島で車でアクセス可能。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 周南市徳山港堤防
  "shunan-tokuyama-port-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、徳山下松港の晴海1〜7号岸壁と9号岸壁を、国際船が使う保安対象の埠頭施設として公表しています。こうした埠頭には立入りを制限する区域があり、フェンスなどで区切られた中には関係者以外は入れません。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404148.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://www.shinshunan.co.jp/news/local/shunan/202504/040774.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※徳山港のうち、晴海埠頭の1〜7号・9号岸壁は国際埠頭で、フェンスなどで区切られた中は関係者以外立入禁止です。築港町側の堤防も、現地の表示を確かめてください。周南市徳山の港堤防。工事や行事で入れる範囲が変わることもあります。",
  },
  // 下関市豊浦漁港
  "shimonoseki-toyoura-port": {
    fishingBan: {
      scope: "partial",
      reason: "豊浦町室津下にある室津下漁港について、釣りサイトは、夜間は立入禁止で、関係者以外の車は港の中に入れないと伝えています。下関市や漁協の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/cyuu/yamaguchi/murosimo/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト2つの記述です（もう1つは2026年10月のまとめで『一部禁止』とだけ記載）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "夜間は立入禁止",
      forbidden: ["night"],
      reason: "室津下漁港は夜間の立入が禁止だと、釣りサイトが伝えています。下関市や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/cyuu/yamaguchi/murosimo/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト2つの記述です（もう1つは2026年10月のまとめで『一部禁止』とだけ記載）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※室津下漁港は、夜間は立入禁止、関係者以外の車の乗り入れも禁止との情報があります。時間と範囲は現地の看板で確かめてください。下関市豊浦の漁港。日本海側に面した漁港で、アジやサバの回遊が豊富。入れる場所でも、作業中の人や船を優先してください。",
  },
  // 周防大島・安下庄港
  "akage-kou-suooshima-w6": {
    fishingBan: {
      scope: "partial",
      reason: "周防大島町は、安下庄の漁港について、一部の釣り客のマナーの悪さで苦情が多く寄せられたため、地元の漁協の要望を受けて、漁港の道路から立入りを規制していると説明しています。",
      sourceUrls: ["https://www.town.suo-oshima.lg.jp/uploaded/attachment/11501.pdf", "https://event-sunline.com/wp-content/uploads/2024/08/06b5163afc505d977685e199305cb1c5.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※安下庄の漁港は、漁港の道路から立入禁止の規制があります。釣り禁止とする地図もあります。フェンスや看板のある場所には入らず、範囲は現地で確かめてください。周防大島の南岸にある港。瀬戸内海最大の島で温暖な気候。",
  },
  // 岩国港
  "iwakuni-port": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、岩国港の新港南・新港北2号、室の木1・2号、装束1・2号の各岸壁などを、国際船が使う保安対象の埠頭施設として公表しています。フェンスなどで区切られた中には関係者以外は入れません。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404143.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://uosoku.com/home/cyuu/yamaguchi/iwakuni/"],
      confirmedAt: CONFIRMED,
    },
    description: "※岩国港の新港・室の木・装束の岸壁は国際埠頭で、フェンスなどで区切られた中は関係者以外立入禁止です。新港埠頭の大部分が立入禁止との情報もあります。現地の表示を確かめてください。岩国市の岩国港は瀬戸内海に面した中規模港。",
    limitedAccess: true,
  },
  // 光市・室積港
  "hikari-murozumi-kou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、室積港には付け根に立入禁止の看板がある波止があります。光市は、市内の戸仲・八幡・西ノ浜の3つの漁港を、防波堤も含めて関係者以外立入禁止としていますが、室積港は対象に書かれていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.city.hikari.lg.jp/soshiki/7/norin/1/13903.html", "https://www.turi-search.jp/2019/11/23/%E5%85%89%E5%B8%82-%E5%AE%A4%E7%A9%8D%E6%B8%AF/"],
      sourceNote: "室積港の看板は、釣りサイト1つの2019年11月の現地調査です。3つの漁港の立入禁止は光市の公式ページ（2023年6月8日更新）です。",
      confirmedAt: CONFIRMED,
    },
    description: "※室積港には、付け根に立入禁止の看板がある波止があるとの情報があります。光市内の戸仲・八幡・西ノ浜の各漁港は、防波堤も含めて立入禁止です。現地の表示を確かめてください。室積海岸に近い室積港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 角島大橋・角島港
  "tsunoshima-kou": {
    fishingBan: {
      scope: "partial",
      reason: "角島には元山港と尾山港があります。釣りサイトによると、どちらも港の内側などが釣り禁止で、釣りができる波止は限られます。元山港のほかは夜間の釣りも禁止とされます。公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/27/%E4%B8%8B%E9%96%A2%E5%B8%82-%E8%A7%92%E5%B3%B6-%E5%85%83%E5%B1%B1%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/tuno/", "https://c.turihiroba.com/turiba3/yamaguchitunosima.html"],
      sourceNote: "釣りサイト3つの記述です。2018年9月の現地調査と、2026年4月に更新された記事を含みます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※角島の港では、港の内側や一部の波止が釣り禁止・立入禁止との情報があります。元山港のほかは夜釣りも禁止とされます。範囲は現地の看板で確かめてください。山口県下関市豊北町角島にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 岩国・由宇港
  "yuu-kou-iwakuni-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、由宇港では、北側の赤い灯台の波止と南側の岸壁などが関係者以外立入禁止とされます。沖に突き出た南側の波止が主な釣り場との記述です。山口県や岩国市の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://c.turihiroba.com/turiba2/yamaguchiyuukou.html", "https://uosoku.com/home/cyuu/yamaguchi/yuuko/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト3つの記述です（まとめは2026年10月）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※由宇港の北側の赤い灯台の波止と南側の岸壁などは、関係者以外立入禁止との情報があります。表示のある場所には入らず、範囲は現地で確かめてください。岩国市由宇町の港。錦帯橋観光と合わせて立ち寄れる。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 周南・徳山港
  "tokuyama-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、徳山下松港の晴海1〜7号岸壁と9号岸壁を、国際船が使う保安対象の埠頭施設として公表しています。こうした埠頭には立入りを制限する区域があり、フェンスなどで区切られた中には関係者以外は入れません。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404148.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://www.shinshunan.co.jp/news/local/shunan/202504/040774.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※晴海埠頭の1〜7号・9号岸壁は国際埠頭で、フェンスなどで区切られた中は関係者以外立入禁止です。晴海親水公園の護岸も工事で立入禁止との報道があります。現地の表示に従ってください。周南市の工業港。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 豊北町・特牛港
  "houhoku-kottoi-kou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、特牛港では釣り禁止の場所があるとされ、2026年10月に更新された記事は、現在は釣り禁止になっているようだと伝えています。管理者（山口県・下関市）の公式の発表は見つかっておらず、範囲ははっきりしません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/cyuu/yamaguchi/kottoi/", "https://xn--nbk170jyl2b.net/yamaguchi/", "https://www.turi-search.jp/2018/09/23/%E4%B8%8B%E9%96%A2%E5%B8%82-%E7%89%B9%E7%89%9B%E6%BC%81%E6%B8%AF/"],
      sourceNote: "釣りサイト3つの記述です（2018年の現地調査は魚市場の中だけを釣り禁止とし、2026年10月の記事は港が釣り禁止のようだとしています）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※特牛港では釣り禁止との情報があります。範囲ははっきりしていないため、現地の看板で確かめ、魚市場の中や表示のある場所では竿を出さないでください。日本海に面した特牛港は角島への渡船基地でもある。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 長門市・仙崎漁港
  "nagato-senzaki-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、仙崎漁港では、道の駅センザキッチン側の波止が立入禁止とされます。ほかの波止や岸壁では釣りができるとの記述です。長門市や山口県の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/10/23/%E9%95%B7%E9%96%80%E5%B8%82-%E4%BB%99%E5%B4%8E%E6%BC%81%E6%B8%AF/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト2つの記述です（2018年10月の現地調査と、2026年10月のまとめ）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※仙崎漁港では、道の駅センザキッチン側の波止が立入禁止との情報があります。ほかの波止や岸壁も、現地の看板で範囲を確かめてください。無料駐車場とトイレがあり、コンビニと釣具店も近い。JR仙崎駅から徒歩約10分、中国自動車道美祢ICから約50分でアクセスできる。",
    limitedAccess: true,
  },
  // 防府市・三田尻港
  "mitajiri-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、三田尻中関港の築地2号岸壁と中関1〜3号岸壁を、国際船が使う保安対象の埠頭施設として公表しています。フェンスなどで区切られた中には関係者以外は入れません。釣りサイトは、港の大部分が立入禁止と伝えています。",
      sourceUrls: ["https://www.mlit.go.jp/common/001218405.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://c.turihiroba.com/turiba3/yamaguchimitajirikou.html", "https://uosoku.com/home/cyuu/yamaguchi/mita/"],
      confirmedAt: CONFIRMED,
    },
    description: "※三田尻港の築地2号岸壁などは国際埠頭で、フェンスなどで区切られた中は関係者以外立入禁止です。ほかも大部分が立入禁止との情報があります。現地の表示を確かめてください。防府市の三田尻港。防府天満宮の門前町として栄えた町の港で、穏やかな瀬戸内海に面する。",
    limitedAccess: true,
  },
  // 周南市・徳山港晴海埠頭
  "shunan-tokuyama-harumi-futou": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、徳山下松港の晴海1〜7号岸壁と9号岸壁を、国際船が使う保安対象の埠頭施設として公表しています。こうした埠頭には立入りを制限する区域があり、フェンスなどで区切られた中には関係者以外は入れません。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404148.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://www.shinshunan.co.jp/news/local/shunan/202504/040774.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※晴海埠頭の1〜7号・9号岸壁は国際埠頭で、フェンスなどで区切られた中は関係者以外立入禁止です。晴海親水公園の護岸も工事で立入禁止との報道があります。現地の表示に従ってください。周南コンビナートに隣接する晴海埠頭。",
    limitedAccess: true,
  },
  // 上関港
  "kaminoseki-kou-yamaguchi": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、上関町の室津港では、赤い灯台の波止の先端と北側の波止の途中から先にフェンスがあり、立入禁止とされます。上関大橋のまわりもフェンスやロープがあるとの記述です。公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://c.turihiroba.com/turiba3/yamaguchimurotukou.html", "https://hopeless-fishing.com/murotsuko/", "https://mk-freestyle.work/post-6190/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト4つの記述です（2022年7月・11月、まとめは2026年10月）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※室津港の波止は、フェンスから先が立入禁止、港の内側も釣り禁止との情報があります。上関大橋のまわりも現地の看板で範囲を確かめてください。山口県熊毛郡上関町室津にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 上関・室津港
  "kaminoseki-murotsu-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、上関町の室津港では、赤い灯台の波止の先端と北側の波止の途中から先にフェンスがあり、立入禁止とされます。上関大橋のまわりもフェンスやロープがあるとの記述です。公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://c.turihiroba.com/turiba3/yamaguchimurotukou.html", "https://hopeless-fishing.com/murotsuko/", "https://mk-freestyle.work/post-6190/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト4つの記述です（2022年7月・11月、まとめは2026年10月）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※室津港の波止は、フェンスから先が立入禁止、港の内側も釣り禁止との情報があります。上関大橋のまわりも現地の看板で範囲を確かめてください。上関町の室津港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 下松市・笠戸島
  "kasadojima-kudamatsu-w6": {
    fishingBan: {
      scope: "partial",
      reason: "下松市観光協会の釣り案内は、笠戸島の本浦漁港では右側の波止が、落漁港ではフェンスの内側が立入禁止だと伝えています。深浦漁港の波止やはなぐり海岸の遊歩道では釣りができると紹介しています。",
      basis: "unofficial",
      sourceUrls: ["https://kudamatsu-kanko.jp/wp/wp-content/uploads/2023/01/%E7%AC%A0%E6%88%B8%E5%B3%B6%E9%AD%9A%E9%87%A3%E3%82%8A.pdf", "https://www.turi-search.jp/2019/12/23/%E4%B8%8B%E6%9D%BE%E5%B8%82-%E8%90%BD%E6%BC%81%E6%B8%AF/"],
      sourceNote: "下松市観光協会の釣り案内チラシ（2022年5月改訂）による情報です。港の管理者（市・県）の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※笠戸島では、本浦漁港の右側の波止と、落漁港のフェンスの内側が立入禁止とされています。ほかの場所も現地の表示を確かめてください。下松市沖に浮かぶ笠戸島。笠戸大橋で本土と繋がっておりアクセスが良い。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 下関・吉母漁港
  "yoshimo-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、吉母漁港では、下関市の栽培漁業センターの中とその外側の大きな波止、海水浴場の横の大きな波止が立入禁止とされます。2026年10月更新の記事は、ほぼ釣り禁止・立入禁止と伝えています。公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/05/%E4%B8%8B%E9%96%A2%E5%B8%82-%E5%90%89%E6%AF%8D%E6%BC%81%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/yoshimog/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト3つの記述です（2018年9月の現地調査、2026年10月更新の記事など）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※吉母漁港は、大きな波止など多くの場所が釣り禁止・立入禁止との情報があります。夏の海水浴場も釣り禁止とされます。範囲は現地の看板で確かめてください。本州最西端に近い漁港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 小串漁港
  "kogushi-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、小串漁港では港の内側が全面的に釣り禁止とされます。2018年の現地調査では、キジハタの調査のためとされていました。沖側の堤防では釣りができるとの記述があります。公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/01/%E4%B8%8B%E9%96%A2%E5%B8%82-%E5%B0%8F%E4%B8%B2%E6%BC%81%E6%B8%AF/", "https://uosoku.com/shimonoseki/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト3つの記述です（2018年9月の現地調査と、現在も載っている記事）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※小串漁港の港の内側は釣り禁止、遊漁船の桟橋は立入禁止との情報があります。沖側の堤防も含め、範囲は現地の看板で確かめてください。下関市豊浦町の漁港。のどかな漁村の雰囲気が漂う。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
  },
  // 宇部港
  "ube-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、宇部港の沖の山1・2号、芝中1〜3号、芝中西1・2号、新町1・2号の各岸壁などを、国際船が使う保安対象の埠頭施設として公表しています。フェンスなどで区切られた中には関係者以外は入れません。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404149.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※宇部港の沖の山・芝中・新町の岸壁などは国際埠頭で、フェンスなどで区切られた中は関係者以外立入禁止です。ほかの岸壁も現地の表示を確かめてください。宇部市の主要港。セメント工場に囲まれた工業港だが意外にも魚影が濃い。夜釣りに向いたスポット。",
  },
  // 角島・尾山港
  "tsunoshima-oyama-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、角島の尾山港では、港の内側の波止などが釣り禁止で、外側の波止で釣りができるとされます。角島全体で夜間の釣りも禁止とされています。下関市や漁協の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/27/%E4%B8%8B%E9%96%A2%E5%B8%82-%E8%A7%92%E5%B3%B6-%E5%B0%BE%E5%B1%B1%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/tuno/", "https://c.turihiroba.com/turiba3/yamaguchitunosima.html"],
      sourceNote: "釣りサイト3つの記述です。現地の看板を確認した2018年9月の調査と、2026年4月に更新された記事を含みます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "夜間の釣りは禁止",
      forbidden: ["night"],
      reason: "角島では日没から日の出まで夜間の釣りが禁止されていると、複数の釣りサイトが伝えています。下関市や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/27/%E4%B8%8B%E9%96%A2%E5%B8%82-%E8%A7%92%E5%B3%B6-%E5%B0%BE%E5%B1%B1%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/tuno/", "https://c.turihiroba.com/turiba3/yamaguchitunosima.html"],
      sourceNote: "釣りサイト3つの記述です。現地の看板を確認した2018年9月の調査と、2026年4月に更新された記事を含みます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※尾山港の内側の波止と、日没から日の出までの釣りは禁止との情報があります。範囲は現地の看板で確かめてください。角島の南側に位置する港。アジやイカ、根魚が豊富に釣れる。工事や行事で入れる範囲が変わることもあります。",
  },
  // 特牛港
  "kottoi-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、特牛港では釣り禁止の場所があるとされ、2026年10月に更新された記事は、現在は釣り禁止になっているようだと伝えています。管理者（山口県・下関市）の公式の発表は見つかっておらず、範囲ははっきりしません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/cyuu/yamaguchi/kottoi/", "https://xn--nbk170jyl2b.net/yamaguchi/", "https://www.turi-search.jp/2018/09/23/%E4%B8%8B%E9%96%A2%E5%B8%82-%E7%89%B9%E7%89%9B%E6%BC%81%E6%B8%AF/"],
      sourceNote: "釣りサイト3つの記述です（2018年の現地調査は魚市場の中だけを釣り禁止とし、2026年10月の記事は港が釣り禁止のようだとしています）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※特牛港では釣り禁止との情報があります。範囲ははっきりしていないため、現地の看板で確かめ、魚市場の中や表示のある場所では竿を出さないでください。下関市豊北町の漁港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 長門・通漁港
  "kayoi-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、通漁港では多くの波止が釣り禁止・立入禁止で、とくに南側の波止には釣り禁止の看板があるとされます。釣りができるのは一部の波止と道路沿いに限られるとの記述です。長門市の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/10/18/%E9%95%B7%E9%96%80%E5%B8%82-%E9%80%9A%E6%BC%81%E6%B8%AF/", "https://c.turihiroba.com/turiba3/yamaguchikayoigyokou.html", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト3つの記述です（2018年10月の現地調査は看板の写真つき、まとめは2026年10月）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※通漁港では、南側の波止など多くの波止が釣り禁止・立入禁止との情報があります。看板のある波止には入らず、範囲は現地で確かめてください。長門市通の港。ごみは持ち帰り、車は決められた場所に止めてください。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 周防大島・伊保田港
  "suooshima-ihotada-c8": {
    fishingBan: {
      scope: "partial",
      reason: "伊保田港のとなりの西浦の波止は、立入禁止のフェンスやロープがあると、釣りサイトが伝えています。フェリーが着く伊保田港そのものの禁止は確認できていません。町や県の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://mk-freestyle.work/post-6190/", "https://morifuji.me/wp/archives/29672"],
      sourceNote: "釣りサイト2つの記述です（2022年7月、2022年10月・2023年7月更新）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※伊保田港のとなりの西浦の波止は立入禁止との情報があります。フェンスやロープの先には入らず、港の範囲も現地の看板で確かめてください。周防大島の東端にある漁港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 角島・元山漁港
  "tsunoshima-motoyama-a9": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、角島の元山港では、外側の大きな波止と港の内側が釣り禁止または関係者以外立入禁止で、釣りができるのは手前の波止までとされます。下関市や漁協の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/27/%E4%B8%8B%E9%96%A2%E5%B8%82-%E8%A7%92%E5%B3%B6-%E5%85%83%E5%B1%B1%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/tuno/", "https://c.turihiroba.com/turiba3/yamaguchitunosima.html"],
      sourceNote: "釣りサイト3つの記述です。2018年9月の現地調査と、2026年4月に更新された記事を含みます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※元山港の外側の大きな波止と港の内側は、釣り禁止・立入禁止との情報があります。角島のほかの場所は夜釣りも禁止とされます。範囲は現地の看板で確かめてください。山口県下関市豊北町角島にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 下松漁港
  "kudamatsu-gyokou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "下松市観光協会の釣り案内は、笠戸島の本浦漁港では右側の波止が、落漁港ではフェンスの内側が立入禁止だと伝えています。深浦漁港の波止やはなぐり海岸の遊歩道では釣りができると紹介しています。",
      basis: "unofficial",
      sourceUrls: ["https://kudamatsu-kanko.jp/wp/wp-content/uploads/2023/01/%E7%AC%A0%E6%88%B8%E5%B3%B6%E9%AD%9A%E9%87%A3%E3%82%8A.pdf", "https://www.turi-search.jp/2019/12/23/%E4%B8%8B%E6%9D%BE%E5%B8%82-%E8%90%BD%E6%BC%81%E6%B8%AF/"],
      sourceNote: "下松市観光協会の釣り案内チラシ（2022年5月改訂）による情報です。港の管理者（市・県）の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※笠戸島では、本浦漁港の右側の波止と、落漁港のフェンスの内側が立入禁止とされています。ほかの場所も現地の表示を確かめてください。山口県下松市・笠戸湾に面した漁港。JR下松駅から車で約15分。トイレはないため事前に済ませておきたい。",
    limitedAccess: true,
  },
  // 上関漁港
  "kaminoseki-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、上関町の室津港では、赤い灯台の波止の先端と北側の波止の途中から先にフェンスがあり、立入禁止とされます。上関大橋のまわりもフェンスやロープがあるとの記述です。公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://c.turihiroba.com/turiba3/yamaguchimurotukou.html", "https://hopeless-fishing.com/murotsuko/", "https://mk-freestyle.work/post-6190/", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト4つの記述です（2022年7月・11月、まとめは2026年10月）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※室津港の波止は、フェンスから先が立入禁止、港の内側も釣り禁止との情報があります。上関大橋のまわりも現地の看板で範囲を確かめてください。光市と柳井市の間にある上関町の漁港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 通漁港堤防
  "kayoi-gyokou-teihou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、通漁港では多くの波止が釣り禁止・立入禁止で、とくに南側の波止には釣り禁止の看板があるとされます。釣りができるのは一部の波止と道路沿いに限られるとの記述です。長門市の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/10/18/%E9%95%B7%E9%96%80%E5%B8%82-%E9%80%9A%E6%BC%81%E6%B8%AF/", "https://c.turihiroba.com/turiba3/yamaguchikayoigyokou.html", "https://xn--nbk170jyl2b.net/yamaguchi/"],
      sourceNote: "釣りサイト3つの記述です（2018年10月の現地調査は看板の写真つき、まとめは2026年10月）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※通漁港では、南側の波止など多くの波止が釣り禁止・立入禁止との情報があります。看板のある波止には入らず、範囲は現地で確かめてください。山口県長門市通にある場所です。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 角島大浜海岸
  "tsunoshima-ohama-beach": {
    fishingLimit: {
      label: "夜間の釣りは禁止",
      forbidden: ["night"],
      reason: "角島では、日没から日の出まで夜間の釣りが禁止されていると、複数の釣りサイトが伝えています。元山港だけは例外とする現地の看板の記述もあります。下関市や漁協の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/27/%E4%B8%8B%E9%96%A2%E5%B8%82-%E8%A7%92%E5%B3%B6-%E5%85%83%E5%B1%B1%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/tuno/", "https://c.turihiroba.com/turiba3/yamaguchitunosima.html"],
      sourceNote: "釣りサイト3つの記述です。現地の看板を確認した2018年9月の調査と、2026年4月に更新された記事を含みます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "エメラルドグリーンの海が美しい角島の大浜海岸。日本海の透明な海でキスやヒラメが狙え、岩礁帯ではカサゴやメバルが好調。角島大橋を望む絶景の中での釣りはまさに至福の体験。夜間の釣りは禁止との情報があります。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 角島・大浜（詳細）
  "tsunoshima-ohama-detail": {
    fishingLimit: {
      label: "夜間の釣りは禁止",
      forbidden: ["night"],
      reason: "角島では、日没から日の出まで夜間の釣りが禁止されていると、複数の釣りサイトが伝えています。元山港だけは例外とする現地の看板の記述もあります。下関市や漁協の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/27/%E4%B8%8B%E9%96%A2%E5%B8%82-%E8%A7%92%E5%B3%B6-%E5%85%83%E5%B1%B1%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/tuno/", "https://c.turihiroba.com/turiba3/yamaguchitunosima.html"],
      sourceNote: "釣りサイト3つの記述です。現地の看板を確認した2018年9月の調査と、2026年4月に更新された記事を含みます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
  },
  // 角島大橋下
  "tsunoshima-bridge-w6": {
    fishingLimit: {
      label: "夜間の釣りは禁止",
      forbidden: ["night"],
      reason: "角島では、日没から日の出まで夜間の釣りが禁止されていると、複数の釣りサイトが伝えています。元山港だけは例外とする現地の看板の記述もあります。下関市や漁協の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/27/%E4%B8%8B%E9%96%A2%E5%B8%82-%E8%A7%92%E5%B3%B6-%E5%85%83%E5%B1%B1%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/tuno/", "https://c.turihiroba.com/turiba3/yamaguchitunosima.html"],
      sourceNote: "釣りサイト3つの記述です。現地の看板を確認した2018年9月の調査と、2026年4月に更新された記事を含みます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "下関市豊北町の角島大橋のたもと。コバルトブルーの海に架かる橋の絶景で有名。橋脚周辺は潮流が速く、回遊魚や根魚が豊富。夜間の釣りは禁止との情報があります。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 角島・瀬崎陽の公園護岸
  "tsunoshima-sezaki-hi-koen": {
    fishingLimit: {
      label: "夜間の釣りは禁止",
      forbidden: ["night"],
      reason: "角島では、日没から日の出まで夜間の釣りが禁止されていると、複数の釣りサイトが伝えています。元山港だけは例外とする現地の看板の記述もあります。下関市や漁協の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.turi-search.jp/2018/09/27/%E4%B8%8B%E9%96%A2%E5%B8%82-%E8%A7%92%E5%B3%B6-%E5%85%83%E5%B1%B1%E6%B8%AF/", "https://uosoku.com/home/cyuu/yamaguchi/tuno/", "https://c.turihiroba.com/turiba3/yamaguchitunosima.html"],
      sourceNote: "釣りサイト3つの記述です。現地の看板を確認した2018年9月の調査と、2026年4月に更新された記事を含みます。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "角島大橋を渡った先にある瀬崎陽の公園近くの護岸。コバルトブルーの海を前にエギングやショアジギングが楽しめる絶景ポイント。夜間の釣りは禁止との情報があります。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
};
