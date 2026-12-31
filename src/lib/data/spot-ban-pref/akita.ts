import type { PrefBanEntry } from "./types";

/** 秋田県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/akita.md */
const CONFIRMED = "2026-12-31";

export const AKITA_ENTRIES: Record<string, PrefBanEntry> = {
  // 由利本荘市西目漁港南堤防
  "yurihonjo-nishime-south-breakwater-a13": {
    fishingBan: {
      scope: "full",
      reason: "由利本荘市は西目漁港の立入禁止区域を図で示しています。港を囲む外側の防波堤は、南側・北側とも根元から先端までが立入禁止です。防波堤は波をかぶることが多く、とても危険だと説明しています。",
      sourceUrls: ["https://www.city.yurihonjo.lg.jp/1001504/1002138/1002150/1003407.html"],
      confirmedAt: CONFIRMED,
    },
    description: "由利本荘市の西目漁港の南側にある防波堤です。市が防波堤の根元から先端までを立入禁止にしているため、ここでは釣りができません。波をかぶることが多く危険な場所です。柵や看板の先には入らないでください。近くで釣りをするなら、市が釣りのできる漁港として案内している道川漁港の、立入禁止になっていない区域を使ってください。",
  },
  // 男鹿マリーナ
  "oga-marina": {
    fishingBan: {
      scope: "partial",
      reason: "船川港は、釣りができるのはOGAマリンパークの周辺で、それ以外の岸壁や堤防の多くは立入禁止・釣り禁止になっていると、複数の釣りサイトが伝えています。男鹿市の観光案内サイトもマリンパークを釣りの場所として紹介しています。県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/akita/funa/", "https://t.turihiroba.com/turiba1/akitafunakawakou.html", "https://oganavi.com/spot/60/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月28日更新、もう1つは日付なし）。秋田県・男鹿市の公式の禁止の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※船川港は、OGAマリンパークの周辺以外の多くの岸壁・堤防が立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵の先や隣の堤防には入らず、マリンパークの中で釣ってください。男鹿半島の入り口にあるマリーナ。夕日も美しい。",
    limitedAccess: true,
  },
  // 秋田港
  "akita-port": {
    fishingBan: {
      scope: "partial",
      reason: "秋田港の北防波堤は、釣り場として開放される日（4月から11月の土日祝、有料）以外は立入禁止です。中島埠頭・大浜・向浜・外港・飯島埠頭の一部の岸壁は、国の保安対策で制限区域を設ける国際埠頭施設になっています。",
      sourceUrls: ["https://www.pa.thr.mlit.go.jp/akita/100/20200101002000.html", "https://www.mlit.go.jp/common/001441863.pdf", "https://www.pa.thr.mlit.go.jp/akita/090/210701_01.pdf", "https://www.mlit.go.jp/report/press/content/001409507.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※秋田港の北防波堤は、開放日（4〜11月の土日祝、有料）以外は立入禁止です。中島・大浜・向浜・外港・飯島の岸壁には関係者以外入れない区域があります。ゲートや柵、看板の先には入らないでください。秋田市の主要港。セリオンタワー周辺の岸壁でサビキ釣りが楽しめる。アジやハタハタなど日本海の魚種が豊富。",
  },
  // 能代港
  "noshiro-port": {
    fishingBan: {
      scope: "partial",
      reason: "能代港は、北防波堤にフェンスが置かれて立入禁止で、4万トン岸壁も関係者以外立入禁止だと、釣りサイトが伝えています。別の釣りサイトも、港に立入禁止の部分があるとしています。釣りは5千トン岸壁や中島釣り公園が中心とされ、公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitanosirokou.html", "https://uosoku.com/home/touhoku/akita/noshiro/"],
      sourceNote: "釣りサイト2つの記述です（場所を名指しするのは1つで日付なし、もう1つは2025年12月更新）。秋田県・能代市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※能代港は、北防波堤と4万トン岸壁が立入禁止との情報があります（公式の公表は未確認）。フェンスやゲートの先には入らず、開いている岸壁でも現地の看板で確かめてください。米代川河口に位置する能代港。河口ならではの多彩な魚種が魅力。",
    limitedAccess: true,
  },
  // 船川港
  "funakawa-port": {
    fishingBan: {
      scope: "partial",
      reason: "船川港は、釣りができるのはOGAマリンパークの周辺で、それ以外の岸壁や堤防の多くは立入禁止・釣り禁止になっていると、複数の釣りサイトが伝えています。男鹿市の観光案内サイトもマリンパークを釣りの場所として紹介しています。県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/akita/funa/", "https://t.turihiroba.com/turiba1/akitafunakawakou.html", "https://oganavi.com/spot/60/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月28日更新、もう1つは日付なし）。秋田県・男鹿市の公式の禁止の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※船川港は、OGAマリンパークの周辺以外の多くの岸壁・堤防が立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵の先や隣の堤防には入らず、マリンパークの中で釣ってください。男鹿半島の玄関口・船川港。男鹿水族館GAOにも近く、アジやメバルが安定して釣れる。冬場のハタハタ接岸は風物詩。",
    limitedAccess: true,
  },
  // 秋田本荘港
  "akita-honjoko": {
    fishingBan: {
      scope: "partial",
      reason: "本荘マリーナの西側の堤防と、子吉川の河口沿いの南防波堤は立入禁止と、複数の釣りサイトが伝えています。2022年には立入禁止の防波堤で釣り人の事故も報じられました。県の規則では、子吉川の河口から1,000m以内の海でサケは一年中、ますは3〜5月が採捕禁止です。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitahonnjyoumari-na.html", "https://uosoku.com/home/touhoku/akita/honzyou/", "https://www.pref.akita.lg.jp/pages/archive/1914"],
      sourceNote: "堤防の立入禁止は釣りサイト2つと2022年6月の事故を伝える記事によるものです。市・県の公式の公表は確認できていません。サケ・ますの採捕禁止は秋田県の公式です",
      confirmedAt: CONFIRMED,
    },
    description: "※子吉川の河口から1,000m以内の海では、サケは一年中、ますは3〜5月が採捕禁止です（秋田県）。マリーナの堤防と河口沿いの南防波堤は立入禁止との情報があり、入らないでください。由利本荘市の子吉川河口に位置する港。",
    limitedAccess: true,
  },
  // 金浦漁港
  "konoura-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "金浦漁港は、北側（外側）の防波堤が立入禁止になっていると、複数の釣りサイトが伝えています。2022年12月には、ハタハタの時期に漁協の支所付近が関係者以外立入禁止になりました。防波堤について、県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitakonouragyokou.html", "https://uosoku.com/nikaho/", "https://www.umikaisei.jp/news/surflegend/68240"],
      sourceNote: "防波堤は釣りサイト2つの記述です（日付なし、2026年12月に確認）。2022年12月の立入禁止は、県のお知らせを伝える海の情報サイトの記事によるもので、県のページは開けませんでした",
      confirmedAt: CONFIRMED,
    },
    description: "※金浦漁港の外側（北側）の防波堤は、立入禁止との情報があります。12月のハタハタの時期は、漁協の支所付近も立入禁止になった年があります。現地の柵と看板で確かめてください。6〜11月はサビキでアジ、4〜11月は夜のワームでメバルやクロソイ、8〜11月の朝マヅメはショアジギングでイナダ、夏はキスの投げ釣りと5魚種を狙える。港内に無料の駐車場とトイレがありコンビニも近い。JR金浦駅から徒歩約10分。",
    limitedAccess: true,
  },
  // 男鹿港椿漁港
  "oga-tsubaki-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "男鹿市の観光案内サイト『男鹿なび』は、椿漁港の防波堤に立入禁止の区域があると案内しています。複数の釣りサイトは、立入禁止なのは西側（外側）の防波堤で、東側の防波堤が主な釣り場だと伝えています。漁網を踏むことや漁船に乗ることも禁じられています。",
      sourceUrls: ["https://oganavi.com/spot/53/", "https://t.turihiroba.com/turiba1/akitatubakigyokou.html", "https://uosoku.com/ogahanto/"],
      confirmedAt: CONFIRMED,
    },
    description: "※椿漁港の防波堤には立入禁止の区域があります（男鹿なび）。西側（外側）の防波堤が立入禁止との情報があります。看板の先には入らず、漁網を踏んだり漁船に乗ったりしないでください。男鹿半島南側の漁港。なまはげで有名な男鹿半島の岩礁帯に囲まれ、クロダイやメジナのウキフカセ釣りが盛ん。磯場へのアクセス拠点としても利用される。",
    limitedAccess: true,
  },
  // 本荘マリーナ
  "honjo-marina": {
    fishingBan: {
      scope: "partial",
      reason: "本荘マリーナの西側の堤防と、子吉川の河口沿いの南防波堤は立入禁止と、複数の釣りサイトが伝えています。2022年には立入禁止の防波堤で釣り人の事故も報じられました。県の規則では、子吉川の河口から1,000m以内の海でサケは一年中、ますは3〜5月が採捕禁止です。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitahonnjyoumari-na.html", "https://uosoku.com/home/touhoku/akita/honzyou/", "https://www.pref.akita.lg.jp/pages/archive/1914"],
      sourceNote: "堤防の立入禁止は釣りサイト2つと2022年6月の事故を伝える記事によるものです。市・県の公式の公表は確認できていません。サケ・ますの採捕禁止は秋田県の公式です",
      confirmedAt: CONFIRMED,
    },
    description: "※子吉川の河口から1,000m以内の海では、サケは一年中、ますは3〜5月が採捕禁止です（秋田県）。マリーナの堤防と河口沿いの南防波堤は立入禁止との情報があり、入らないでください。由利本荘市の子吉川河口に位置するマリーナ。",
    limitedAccess: true,
  },
  // 椿漁港
  "tsubaki-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "男鹿市の観光案内サイト『男鹿なび』は、椿漁港の防波堤に立入禁止の区域があると案内しています。複数の釣りサイトは、立入禁止なのは西側（外側）の防波堤で、東側の防波堤が主な釣り場だと伝えています。漁網を踏むことや漁船に乗ることも禁じられています。",
      sourceUrls: ["https://oganavi.com/spot/53/", "https://t.turihiroba.com/turiba1/akitatubakigyokou.html", "https://uosoku.com/ogahanto/"],
      confirmedAt: CONFIRMED,
    },
    description: "※椿漁港の防波堤には立入禁止の区域があります（男鹿なび）。西側（外側）の防波堤が立入禁止との情報があります。看板の先には入らず、漁網を踏んだり漁船に乗ったりしないでください。男鹿半島南側の漁港。男鹿水道に面し潮通しが良い。",
    limitedAccess: true,
  },
  // 男鹿港
  "oga-kou6": {
    fishingBan: {
      scope: "partial",
      reason: "船川港は、釣りができるのはOGAマリンパークの周辺で、それ以外の岸壁や堤防の多くは立入禁止・釣り禁止になっていると、複数の釣りサイトが伝えています。男鹿市の観光案内サイトもマリンパークを釣りの場所として紹介しています。県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/akita/funa/", "https://t.turihiroba.com/turiba1/akitafunakawakou.html", "https://oganavi.com/spot/60/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月28日更新、もう1つは日付なし）。秋田県・男鹿市の公式の禁止の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※船川港は、OGAマリンパークの周辺以外の多くの岸壁・堤防が立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵の先や隣の堤防には入らず、マリンパークの中で釣ってください。なまはげで有名な男鹿半島の主要港。日本海の豊かな漁場に恵まれアジやメバルが年間を通じて狙える。",
    limitedAccess: true,
  },
  // 船川港南防波堤
  "funakawa-kou-minami-bouhatei": {
    fishingBan: {
      scope: "partial",
      reason: "船川港は、釣りができるのはOGAマリンパークの周辺で、それ以外の岸壁や堤防の多くは立入禁止・釣り禁止になっていると、複数の釣りサイトが伝えています。男鹿市の観光案内サイトもマリンパークを釣りの場所として紹介しています。県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/akita/funa/", "https://t.turihiroba.com/turiba1/akitafunakawakou.html", "https://oganavi.com/spot/60/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月28日更新、もう1つは日付なし）。秋田県・男鹿市の公式の禁止の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※船川港は、OGAマリンパークの周辺以外の多くの岸壁・堤防が立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵の先や隣の堤防には入らず、マリンパークの中で釣ってください。男鹿半島の入口にある船川港の南防波堤。秋のイナダ回遊時はショアジギングで大いに盛り上がる。",
    limitedAccess: true,
  },
  // 道川漁港
  "michikawa-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "由利本荘市は道川漁港の立入禁止区域を図で示しています。沖側と南側の防波堤は一年中、北側の護岸は11月から3月まで立入禁止です。市は一方で、この港を釣りのできる『ふれあい漁港』として案内しています。",
      sourceUrls: ["https://www.city.yurihonjo.lg.jp/1001504/1002138/1002150/1003407.html", "https://www.city.yurihonjo.lg.jp/1001506/1001553/1001595/1005249.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※道川漁港は、沖側と南側の防波堤が一年中、北側の護岸が11月から3月まで立入禁止です（由利本荘市）。それ以外の区域では釣りができます。現地の柵と看板で区域を確かめてください。秋田県由利本荘市岩城道川にある日本海に面した小さな漁港。春（3〜6月）はワームでメバル、夏から秋（7〜10月）はサビキでアジが狙え、初冬（11〜1月）のハタハタ接岸期は特に注目を集める。クロダイのウキフカセやカサゴの穴釣りも年間を通じて楽しめる。港周辺に駐車スペースがあり無料で釣りができるが、トイレはないため事前準備を。JR道川駅から徒歩約10分、日本海東北自動車道岩城ICから約5分とアクセス良好。",
  },
  // 岩城港
  "iwaki-kou-akita6": {
    fishingBan: {
      scope: "partial",
      reason: "由利本荘市は道川漁港の立入禁止区域を図で示しています。沖側と南側の防波堤は一年中、北側の護岸は11月から3月まで立入禁止です。市は一方で、この港を釣りのできる『ふれあい漁港』として案内しています。",
      sourceUrls: ["https://www.city.yurihonjo.lg.jp/1001504/1002138/1002150/1003407.html", "https://www.city.yurihonjo.lg.jp/1001506/1001553/1001595/1005249.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※道川漁港は、沖側と南側の防波堤が一年中、北側の護岸が11月から3月まで立入禁止です（由利本荘市）。それ以外の区域では釣りができます。現地の柵と看板で区域を確かめてください。由利本荘市岩城地区の港。道の駅岩城に隣接しアクセスが良い。アジやキスのほかマダイも回遊する好漁場。日本海に沈む夕日が美しい。",
  },
  // 西目漁港
  "nishime-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "由利本荘市は西目漁港の立入禁止区域を図で示しています。港を囲む外側の防波堤は、左右の2本とも根元から先端までが立入禁止です。市は、区域の外でも波や風が強いときは立ち入らないよう求めています。",
      sourceUrls: ["https://www.city.yurihonjo.lg.jp/1001504/1002138/1002150/1003407.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※西目漁港の外側の防波堤は、2本とも全体が立入禁止です（由利本荘市）。防波堤では釣りができません。港の内側でも看板を確かめ、波や風が強い日は入らないでください。由利本荘市西目町の日本海に面した漁港。鳥海山と日本海の絶景を望みながら釣りができる。",
    limitedAccess: true,
  },
  // 八森岩館漁港
  "hachimori-iwadate6": {
    fishingBan: {
      scope: "partial",
      reason: "岩館漁港は、灯台のある西側（外側）の防波堤にフェンスが置かれ立入禁止になっていると、複数の釣りサイトが伝えています。東側の波止も関係者以外立入禁止とされています。釣りは港内の岸壁が中心で、秋田県や八峰町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitaiwadategyokou.html", "https://uosoku.com/home/touhoku/akita/iwadate/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月28日更新、もう1つは日付なし）。秋田県・八峰町の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※岩館漁港の外側（西側）の防波堤は、フェンスがあり立入禁止との情報があります。東側の波止も立入禁止との情報があります。堤防には入らず、開いている港内の岸壁で看板を確かめてください。八峰町の日本海に面した小さな漁港。白神山地が海に迫る地形で磯場が近く根魚が豊富。ハタハタの接岸ポイントとしても知られる。",
    limitedAccess: true,
  },
  // 秋田マリーナ
  "akita-marina-e8": {
    fishingBan: {
      scope: "partial",
      reason: "秋田マリーナは、防波堤が立入禁止と複数の釣りサイトが伝えています。近くの飯島埠頭も立入禁止とされ、2026年7月に国の保安対策の対象の埠頭になりました。釣りは駐車場の南側の岸壁が中心とされています。防波堤の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitaakitamari-na.html", "https://uosoku.com/akitashi/", "https://www.mlit.go.jp/common/001441863.pdf"],
      sourceNote: "防波堤の立入禁止は釣りサイト2つの記述です（日付なし、2026年12月に確認）。飯島埠頭が国際埠頭施設であることは国土交通省の資料で確認しました",
      confirmedAt: CONFIRMED,
    },
    description: "※秋田マリーナの防波堤と近くの飯島埠頭は、立入禁止との情報があります。柵や看板の先には入らず、開いている岸壁だけを使い、船の出入りとマリーナの指示を優先してください。秋田港の南側に位置するヨットハーバー。",
    limitedAccess: true,
  },
  // 八峰町岩館漁港
  "happo-iwadate-gyokou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "岩館漁港は、灯台のある西側（外側）の防波堤にフェンスが置かれ立入禁止になっていると、複数の釣りサイトが伝えています。東側の波止も関係者以外立入禁止とされています。釣りは港内の岸壁が中心で、秋田県や八峰町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitaiwadategyokou.html", "https://uosoku.com/home/touhoku/akita/iwadate/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月28日更新、もう1つは日付なし）。秋田県・八峰町の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※岩館漁港の外側（西側）の防波堤は、フェンスがあり立入禁止との情報があります。東側の波止も立入禁止との情報があります。堤防には入らず、開いている港内の岸壁で看板を確かめてください。八峰町の北部にある日本海の漁港。冬のハタハタ接岸時は地元の人々で大賑わい。",
    limitedAccess: true,
  },
  // 秋田港外港防波堤
  "akita-gaikou-bouhatei-e8": {
    fishingBan: {
      scope: "partial",
      reason: "国の秋田港湾事務所によると、秋田港の外港地区にある北防波堤は、転落事故のあと柵が設けられ立入禁止になりました。釣りができるのは、4月から11月の土日祝を中心とした有料の開放日だけです。釣りサイトは、ほかの外側の防波堤も多くが立入禁止だと伝えています。",
      sourceUrls: ["https://www.pa.thr.mlit.go.jp/akita/100/20200101002000.html", "https://www.pa.thr.mlit.go.jp/akita/090/210701_01.pdf", "https://t.turihiroba.com/turiba1/akitasi.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※秋田港の外港の北防波堤は、有料の開放日（4〜11月の土日祝が中心）以外は立入禁止です。ほかの外側の防波堤も立入禁止との情報があります。開放日は公式サイトで確かめてください。秋田港の外海側に伸びる防波堤。潮通しが良く、アジやサバの回遊が安定。秋にはイナダやワラサの青物も期待できる中上級者向けのスポット。",
    limitedAccess: true,
  },
  // 秋田港南防波堤
  "akita-south-breakwater-a10": {
    fishingBan: {
      scope: "partial",
      reason: "秋田港の南防波堤は、北防波堤と同じく立入禁止になっていると、釣りサイトが伝えています。別の釣りサイトも、秋田港の防波堤には立入禁止・釣り禁止の場所が多いとしています。開放されているのは北防波堤だけで、南防波堤の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitasi.html", "https://uosoku.com/home/touhoku/akita/akitako/"],
      sourceNote: "釣りサイト2つの記述です（南防波堤と名指しするのは1つ、日付なし。2026年12月に確認）。県・国の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※秋田港の南防波堤は立入禁止との情報があります（公式の公表は未確認）。防波堤には入らないでください。防波堤で釣るなら、4〜11月の土日祝に有料で開放される北防波堤があります。秋田港の南側に長く伸びる防波堤。潮通しが良く、7〜10月はアジ・サバの回遊が安定して届き、朝夕のマヅメ時のサビキ釣りで数を伸ばせる。秋が深まるとハタハタのシーズンを迎え、接岸のタイミングには多くの釣り人が並ぶ。外海に面した中級者向けの釣り場のため、風波の強い日は無理をせず、ライフジャケットを着用して安全第一で楽しみたい。防波堤付近に駐車スペースあり。トイレはないので事前に済ませておくこと。秋田市内から車で約20分。",
    limitedAccess: true,
  },
  // 男鹿半島椿漁港
  "oga-tsubaki-port-a10": {
    fishingBan: {
      scope: "partial",
      reason: "男鹿市の観光案内サイト『男鹿なび』は、椿漁港の防波堤に立入禁止の区域があると案内しています。複数の釣りサイトは、立入禁止なのは西側（外側）の防波堤で、東側の防波堤が主な釣り場だと伝えています。漁網を踏むことや漁船に乗ることも禁じられています。",
      sourceUrls: ["https://oganavi.com/spot/53/", "https://t.turihiroba.com/turiba1/akitatubakigyokou.html", "https://uosoku.com/ogahanto/"],
      confirmedAt: CONFIRMED,
    },
    description: "※椿漁港の防波堤には立入禁止の区域があります（男鹿なび）。西側（外側）の防波堤が立入禁止との情報があります。看板の先には入らず、漁網を踏んだり漁船に乗ったりしないでください。男鹿半島の東側に位置する漁港。椿の群生地が近く風光明媚。メバルやアイナメの穴釣りが楽しめる。",
    limitedAccess: true,
  },
  // 能代港北堤防
  "noshiro-north-breakwater-a11": {
    fishingBan: {
      scope: "partial",
      reason: "能代港は、北防波堤にフェンスが置かれて立入禁止で、4万トン岸壁も関係者以外立入禁止だと、釣りサイトが伝えています。別の釣りサイトも、港に立入禁止の部分があるとしています。釣りは5千トン岸壁や中島釣り公園が中心とされ、公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitanosirokou.html", "https://uosoku.com/home/touhoku/akita/noshiro/"],
      sourceNote: "釣りサイト2つの記述です（場所を名指しするのは1つで日付なし、もう1つは2025年12月更新）。秋田県・能代市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※能代港は、北防波堤と4万トン岸壁が立入禁止との情報があります（公式の公表は未確認）。フェンスやゲートの先には入らず、開いている岸壁でも現地の看板で確かめてください。能代市の日本海に面した主要港の北側堤防。秋のハタハタ接岸時は大混雑するが、それ以外はゆったり釣りができる。",
    limitedAccess: true,
  },
  // 由利本荘市松ヶ崎漁港
  "yurihonjo-matsugasaki-port-a11": {
    fishingBan: {
      scope: "partial",
      reason: "由利本荘市は松ヶ崎漁港の立入禁止区域を図で示しています。港を囲む外側の防波堤は、左右の2本ともほぼ全体が立入禁止です。市は、区域の外でも波や風が強いときは立ち入らないよう求めています。",
      sourceUrls: ["https://www.city.yurihonjo.lg.jp/1001504/1002138/1002150/1003407.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※松ヶ崎漁港の外側の防波堤は、2本ともほぼ全体が立入禁止です（由利本荘市）。防波堤では釣りができません。港の内側でも看板を確かめ、波や風が強い日は入らないでください。由利本荘市北部の日本海沿いの港。",
    limitedAccess: true,
  },
  // にかほ市平沢漁港堤防
  "nikaho-hirasawa-breakwater-a12": {
    fishingBan: {
      scope: "partial",
      reason: "平沢漁港の堤防は、東側が立入禁止と複数の釣りサイトが伝えています。そのうち1つは、東西どちらの波止も立入禁止で、手前に表示があるとしています。秋田県やにかほ市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitahirasawagyokou.html", "https://uosoku.com/home/touhoku/akita/hirasawag/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月28日更新、もう1つは日付なし）。秋田県・にかほ市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※平沢漁港の東側の堤防は立入禁止との情報があります。西側の波止も立入禁止との情報があります。堤防には入らず、岸壁でも現地の看板を確かめ、漁の作業を優先してください。秋田県にかほ市、日本海に面した平沢漁港の堤防です。いずれも夕マヅメが好機です。JR仁賀保駅から車で約10分、港の近くに駐車場があります。冬の日本海は波が高くなりやすいので、天候と海況を確認のうえ、防寒と安全装備を整えて釣行してください。",
    limitedAccess: true,
  },
  // 八峰町岩館港外堤防
  "happo-iwadate-outer-a12": {
    fishingBan: {
      scope: "partial",
      reason: "岩館漁港は、灯台のある西側（外側）の防波堤にフェンスが置かれ立入禁止になっていると、複数の釣りサイトが伝えています。東側の波止も関係者以外立入禁止とされています。釣りは港内の岸壁が中心で、秋田県や八峰町の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitaiwadategyokou.html", "https://uosoku.com/home/touhoku/akita/iwadate/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月28日更新、もう1つは日付なし）。秋田県・八峰町の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※岩館漁港の外側（西側）の防波堤は、フェンスがあり立入禁止との情報があります。東側の波止も立入禁止との情報があります。堤防には入らず、開いている港内の岸壁で看板を確かめてください。白神山地と日本海が出会う場所にある港。外堤防は潮当たりが良く、メバルやソイの魚影が濃い。",
    limitedAccess: true,
  },
  // にかほ市金浦漁港外堤防
  "nikaho-konoura-outer-a12": {
    fishingBan: {
      scope: "partial",
      reason: "金浦漁港は、北側（外側）の防波堤が立入禁止になっていると、複数の釣りサイトが伝えています。2022年12月には、ハタハタの時期に漁協の支所付近が関係者以外立入禁止になりました。防波堤について、県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://t.turihiroba.com/turiba1/akitakonouragyokou.html", "https://uosoku.com/nikaho/", "https://www.umikaisei.jp/news/surflegend/68240"],
      sourceNote: "防波堤は釣りサイト2つの記述です（日付なし、2026年12月に確認）。2022年12月の立入禁止は、県のお知らせを伝える海の情報サイトの記事によるもので、県のページは開けませんでした",
      confirmedAt: CONFIRMED,
    },
    description: "※金浦漁港の外側（北側）の防波堤は、立入禁止との情報があります。12月のハタハタの時期は、漁協の支所付近も立入禁止になった年があります。現地の柵と看板で確かめてください。秋田県にかほ市の金浦漁港、外海に面した外側堤防の釣り場。JR金浦駅から徒歩約15分で、港の近くに駐車できる。3〜6月はワームで狙うメバルが盛期で、夕マヅメ以降に反応が出やすい。5〜11月はクロソイが夜釣りの本命となり、テトラ周りの穴や堤防の際をワームで丁寧に探ると型物に出会える。7〜10月は夕マヅメのサビキ釣りでアジの回遊も見込める。夜釣りが中心になるためライフジャケットとヘッドライトは必携。トイレはないので事前に済ませておきたい。",
    limitedAccess: true,
  },
  // 由利本荘市道川港堤防
  "yurihonjo-michikawa-breakwater-a13": {
    fishingBan: {
      scope: "partial",
      reason: "由利本荘市は道川漁港の立入禁止区域を図で示しています。沖側と南側の防波堤は一年中、北側の護岸は11月から3月まで立入禁止です。市は一方で、この港を釣りのできる『ふれあい漁港』として案内しています。",
      sourceUrls: ["https://www.city.yurihonjo.lg.jp/1001504/1002138/1002150/1003407.html", "https://www.city.yurihonjo.lg.jp/1001506/1001553/1001595/1005249.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※道川漁港は、沖側と南側の防波堤が一年中、北側の護岸が11月から3月まで立入禁止です（由利本荘市）。それ以外の区域では釣りができます。現地の柵と看板で区域を確かめてください。道川港の堤防は投げ釣りのカレイとキスが好調。冬のハタハタ接岸も名物。",
  },
  // 男鹿半島船川港南堤防
  "oga-funakawa-south-breakwater-a13": {
    fishingBan: {
      scope: "partial",
      reason: "船川港は、釣りができるのはOGAマリンパークの周辺で、それ以外の岸壁や堤防の多くは立入禁止・釣り禁止になっていると、複数の釣りサイトが伝えています。男鹿市の観光案内サイトもマリンパークを釣りの場所として紹介しています。県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/touhoku/akita/funa/", "https://t.turihiroba.com/turiba1/akitafunakawakou.html", "https://oganavi.com/spot/60/"],
      sourceNote: "釣りサイト2つの記述です（1つは2026年12月28日更新、もう1つは日付なし）。秋田県・男鹿市の公式の禁止の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※船川港は、OGAマリンパークの周辺以外の多くの岸壁・堤防が立入禁止・釣り禁止との情報があります。範囲は現地の看板で確かめ、柵の先や隣の堤防には入らず、マリンパークの中で釣ってください。船川港の南堤防はアクセスが良く釣りやすい。",
    limitedAccess: true,
  },
  // 男鹿半島加茂磯
  "oga-kamo-iso": {
    fishingLimit: {
      label: "8月はまき餌使用禁止",
      reason: "秋田海区漁業調整委員会の指示で、男鹿の戸賀から加茂青砂までの海（本山門前との境まで）では、毎年8月1日から31日まで、遊漁者がまき餌を使うことが禁止されています。今の指示は2028年6月19日までです。ほかの時期や、まき餌を使わない釣りは対象外です。",
      sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000001914_00/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%EF%BC%96%E6%9C%88%EF%BC%92%EF%BC%90%E6%97%A5%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%85%AC%E5%A0%B1%E7%AC%AC%EF%BC%96%EF%BC%90%EF%BC%99%E5%8F%B7.pdf", "https://www.pref.akita.lg.jp/pages/archive/1914"],
      confirmedAt: CONFIRMED,
    },
  },
  // 男鹿半島入道崎
  "oga-nyudozaki": {
    fishingLimit: {
      label: "7〜8月はまき餌使用禁止",
      reason: "秋田海区漁業調整委員会の指示で、男鹿の西黒沢から入道崎までの海（戸賀との境まで）では、毎年7月1日から8月31日まで、遊漁者がまき餌を使うことが禁止されています。今の指示は2028年6月19日までです。ほかの時期や、まき餌を使わない釣りは対象外です。",
      sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000001914_00/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%EF%BC%96%E6%9C%88%EF%BC%92%EF%BC%90%E6%97%A5%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%85%AC%E5%A0%B1%E7%AC%AC%EF%BC%96%EF%BC%90%EF%BC%99%E5%8F%B7.pdf", "https://www.pref.akita.lg.jp/pages/archive/1914"],
      confirmedAt: CONFIRMED,
    },
  },
  // 男鹿入道崎
  "oga-nyudouzaki6": {
    fishingLimit: {
      label: "7〜8月はまき餌使用禁止",
      reason: "秋田海区漁業調整委員会の指示で、男鹿の西黒沢から入道崎までの海（戸賀との境まで）では、毎年7月1日から8月31日まで、遊漁者がまき餌を使うことが禁止されています。今の指示は2028年6月19日までです。ほかの時期や、まき餌を使わない釣りは対象外です。",
      sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000001914_00/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%EF%BC%96%E6%9C%88%EF%BC%92%EF%BC%90%E6%97%A5%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%85%AC%E5%A0%B1%E7%AC%AC%EF%BC%96%EF%BC%90%EF%BC%99%E5%8F%B7.pdf", "https://www.pref.akita.lg.jp/pages/archive/1914"],
      confirmedAt: CONFIRMED,
    },
  },
  // 男鹿半島塩浜磯
  "oga-shiohama-rocky-a11": {
    fishingLimit: {
      label: "8月はまき餌使用禁止",
      reason: "秋田海区漁業調整委員会の指示で、男鹿の戸賀から加茂青砂までの海（本山門前との境まで）では、毎年8月1日から31日まで、遊漁者がまき餌を使うことが禁止されています。今の指示は2028年6月19日までです。ほかの時期や、まき餌を使わない釣りは対象外です。",
      sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000001914_00/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%EF%BC%96%E6%9C%88%EF%BC%92%EF%BC%90%E6%97%A5%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%85%AC%E5%A0%B1%E7%AC%AC%EF%BC%96%EF%BC%90%EF%BC%99%E5%8F%B7.pdf", "https://www.pref.akita.lg.jp/pages/archive/1914"],
      confirmedAt: CONFIRMED,
    },
  },
  // 男鹿半島戸賀崎磯
  "oga-togasaki-rocky-a12": {
    fishingLimit: {
      label: "8月はまき餌使用禁止",
      reason: "秋田海区漁業調整委員会の指示で、男鹿の戸賀から加茂青砂までの海（本山門前との境まで）では、毎年8月1日から31日まで、遊漁者がまき餌を使うことが禁止されています。今の指示は2028年6月19日までです。ほかの時期や、まき餌を使わない釣りは対象外です。",
      sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000001914_00/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%EF%BC%96%E6%9C%88%EF%BC%92%EF%BC%90%E6%97%A5%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%85%AC%E5%A0%B1%E7%AC%AC%EF%BC%96%EF%BC%90%EF%BC%99%E5%8F%B7.pdf", "https://www.pref.akita.lg.jp/pages/archive/1914"],
      confirmedAt: CONFIRMED,
    },
  },
  // 男鹿市男鹿水族館GAO裏磯
  "oga-gao-rocky-a12": {
    fishingLimit: {
      label: "8月はまき餌使用禁止",
      reason: "秋田海区漁業調整委員会の指示で、男鹿の戸賀から加茂青砂までの海（本山門前との境まで）では、毎年8月1日から31日まで、遊漁者がまき餌を使うことが禁止されています。今の指示は2028年6月19日までです。ほかの時期や、まき餌を使わない釣りは対象外です。",
      sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000001914_00/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%EF%BC%96%E6%9C%88%EF%BC%92%EF%BC%90%E6%97%A5%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%85%AC%E5%A0%B1%E7%AC%AC%EF%BC%96%EF%BC%90%EF%BC%99%E5%8F%B7.pdf", "https://www.pref.akita.lg.jp/pages/archive/1914"],
      confirmedAt: CONFIRMED,
    },
  },
  // 男鹿半島西海岸帆掛島
  "oga-hokakeijima-rocky-a13": {
    fishingLimit: {
      label: "8月はまき餌使用禁止",
      reason: "秋田海区漁業調整委員会の指示で、男鹿の戸賀から加茂青砂までの海（本山門前との境まで）では、毎年8月1日から31日まで、遊漁者がまき餌を使うことが禁止されています。今の指示は2028年6月19日までです。ほかの時期や、まき餌を使わない釣りは対象外です。",
      sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000001914_00/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%EF%BC%96%E6%9C%88%EF%BC%92%EF%BC%90%E6%97%A5%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%85%AC%E5%A0%B1%E7%AC%AC%EF%BC%96%EF%BC%90%EF%BC%99%E5%8F%B7.pdf", "https://www.pref.akita.lg.jp/pages/archive/1914"],
      confirmedAt: CONFIRMED,
    },
  },
};
