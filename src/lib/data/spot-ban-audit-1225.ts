import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 2026-11-25 の監査で禁止・制限の指摘があったのに表示していなかった208か所を、
 * 2026-12-25 に元の情報で1か所ずつ確かめ直した結果（釣り禁止・一部禁止の分）。
 *
 * - 釣り方・魚種だけの制限は spot-fishing-limits.ts に分けた（「釣り禁止」と出すと誤りになるため）
 * - 外した場所とその理由は docs/fishing-ban-audit-2026-12-25.md
 * - basis: "unofficial" は公式の公表を確認できていないもの（画面に「未確認情報」と出る）
 */
const CONFIRMED = "2026-12-25";

/**
 * 夏井川河口（福島県いわき市）。県の原文を2026-12-31に確かめた。
 * - 漁業調整規則 第39条第1項: 磐城舞子橋の橋脚上流端から下流部全域で、何人も水産動植物を採捕してはならない（期間・魚種の限定も例外も無い）
 * - 同 第41条第1項: 河口中央から半径550m以内の海は、9月1日から翌年5月31日まで採捕禁止（漁業権に基づく採捕だけが例外）
 * - 県立自然公園条例: 橋から海までの浜（両岸、約12ha）は、5月1日から8月31日まで立入禁止（区域は県のページの地図）
 * 6月から8月の、立入禁止の浜の外から出す海釣りだけは対象の外。河口のページの話ではないので、新舞子海岸のページ（一部禁止）に書いてある。
 */
const NATSUI_MOUTH_REASON =
  "福島県の漁業調整規則で、夏井川は磐城舞子橋の橋脚の上流端から下流の全域が、1年中、魚などの採捕禁止です。魚の種類や釣り方による例外はありません。橋から海までの浜は、コアジサシの保護のため、両岸とも毎年5月1日から8月31日まで立入禁止です。河口中央から半径550m以内の海も、9月1日から翌年5月31日まで採捕禁止です。3つの決まりが重なり、河口では1年を通して釣りができません。";

export const AUDIT_1225_OVERRIDES: Record<string, SpotBanOverride> = {
  // 三重県
  // 尾鷲港堤防
  "owase-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "尾鷲港の天満浦埠頭は夜釣り禁止と、釣り情報サイトが伝えています。別の釣り場サイトも、港の第一防波堤は夜間立入禁止と紹介しています。昼の釣りまで禁止とする情報は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/1242/2", "https://uosoku.com/home/tokai/mie/owase/"],
      sourceNote: "釣り情報サイト2件の記述です。尾鷲市や三重県による公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※尾鷲港の天満浦埠頭は夜釣り禁止、第一防波堤は夜間立入禁止との情報があります。昼の釣りも、現地の看板を確かめてから始めてください。",
  },
  // 尾鷲港
  "owase-kou-k8": {
    fishingBan: {
      scope: "partial",
      reason: "尾鷲港のうち、天満浦埠頭は夜釣り禁止と、釣り情報サイトが伝えています。別の釣り場サイトは、第一防波堤を夜間立入禁止と紹介しています。港全体を釣り禁止とする情報は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/1242/2", "https://uosoku.com/home/tokai/mie/owase/"],
      sourceNote: "釣り情報サイト2件の記述です。尾鷲市や三重県による公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※尾鷲港では、天満浦埠頭が夜釣り禁止、第一防波堤が夜間立入禁止との情報があります。夜に釣る前に、現地の看板を必ず確かめてください。",
  },

  // 京都府
  // 久美浜湾
  "kumihama-wan-kyoto": {
    fishingBan: {
      scope: "partial",
      reason: "京都府は漁業調整規則で、久美浜湾の湾口での魚釣りなどを全面的に禁止しており、罰則もあります。湾内も多くの魚が漁業権の対象で、遊漁者が獲ると密漁にあたると案内しています。地元紙は、湾内での一般の釣りは禁止で、組合員が営む筏などからは釣れると伝えています。",
      sourceUrls: ["https://www.pref.kyoto.jp/suiji/isoasobirule.html", "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf", "https://www.ryoutan.co.jp/fishing/2025/03/97422/"],
      confirmedAt: CONFIRMED,
    },
    description: "※久美浜湾の湾口（日本海とつながる水戸口の水路）は、京都府の規則で魚釣りが全面禁止です。湾内も一般の釣りは禁止で、釣れるのは漁協の組合員が営む筏などだけだと地元紙が伝えています。京丹後市の久美浜湾は、砂州で日本海と区切られた内湾で、カキの養殖でも知られています。岸からのちょい投げなどはせず、釣りをするなら漁協や筏の営業者に確かめてから出かけてください。",
  },
  // 天橋立文珠側護岸
  "amanohashidate-monju-a11": {
    fishingBan: {
      scope: "partial",
      reason: "天橋立は釣りができるものの、裏側の阿蘇海は釣り禁止と、シマノの釣行記事が伝えています。京都府も、阿蘇海ではアジやクロダイ、キスなど多くの魚が漁業権の対象で、遊漁者が獲ると密漁にあたると案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://fish.shimano.com/ja-JP/content/fishingstyle/article/nagetsuri_world/2026/260507/index.html", "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-414.pdf"],
      sourceNote: "阿蘇海側が釣り禁止という記述はシマノの釣行記事（2026年5月）の情報で、釣り禁止と明記した公式の公表は確認できていません。公式に確認できるのは、阿蘇海では多くの魚も漁業権の対象で、遊漁者が獲ると密漁にあたるという京都府のチラシです",
      confirmedAt: CONFIRMED,
    },
    notice: "※天橋立の西側に広がる阿蘇海は釣り禁止との情報があり、多くの魚が漁業権の対象です。竿を出すなら宮津湾側に限り、現地の看板を確かめてください。",
  },
  // 天橋立西側護岸
  "amanohashidate-nishi-gogan-a9": {
    fishingBan: {
      scope: "full",
      reason: "天橋立の西側は阿蘇海に面しています。阿蘇海は釣り禁止と、シマノの釣行記事が伝えています。京都府も、阿蘇海ではアジやクロダイ、キスなど多くの魚が漁業権の対象で、遊漁者が獲ると密漁にあたると案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://fish.shimano.com/ja-JP/content/fishingstyle/article/nagetsuri_world/2026/260507/index.html", "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-414.pdf"],
      sourceNote: "阿蘇海側が釣り禁止という記述はシマノの釣行記事（2026年5月）の情報で、釣り禁止と明記した公式の公表は確認できていません。公式に確認できるのは、阿蘇海では多くの魚も漁業権の対象で、遊漁者が獲ると密漁にあたるという京都府のチラシです",
      confirmedAt: CONFIRMED,
    },
    description: "日本三景・天橋立の西側、阿蘇海に面した護岸です。阿蘇海は釣り禁止との情報があります。京都府も、阿蘇海ではアジやクロダイ、キスなど多くの魚が漁業権の対象で、遊漁者が獲ると密漁にあたると案内しています。この護岸での釣りは控えてください。",
  },
  // 天橋立阿蘇海
  "amanohashidate-asokai": {
    fishingBan: {
      scope: "partial",
      reason: "阿蘇海は釣り禁止と、シマノの釣行記事が伝えています。京都府も、阿蘇海ではアジやクロダイ、キスなど多くの魚が漁業権の対象で、遊漁者が獲ると密漁にあたると案内しています。一方、京都府の公園のページには、阿蘇海側は魚釣りなどにも利用されているとあります。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.kyoto.jp/koen-annai/ama.html", "https://fish.shimano.com/ja-JP/content/fishingstyle/article/nagetsuri_world/2026/260507/index.html", "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-414.pdf"],
      sourceNote: "阿蘇海側が釣り禁止という記述はシマノの釣行記事（2026年5月）の情報で、釣り禁止と明記した公式の公表は確認できていません。公式に確認できるのは、阿蘇海では多くの魚も漁業権の対象で、遊漁者が獲ると密漁にあたるという京都府のチラシです",
      confirmedAt: "2027-01-01",
    },
    description: "天橋立の砂州で宮津湾と仕切られた内海です。阿蘇海は釣り禁止との情報があります。京都府も、阿蘇海ではアジやクロダイ、キスなど多くの魚が漁業権の対象で、遊漁者が獲ると密漁にあたると案内しています。阿蘇海での釣りは控えてください。",
  },
  // 天橋立
  "amanohashidate-k8": {
    fishingBan: {
      scope: "partial",
      reason: "天橋立は釣りができるものの、裏側の阿蘇海は釣り禁止と、シマノの釣行記事が伝えています。京都府も、阿蘇海ではアジやクロダイ、キスなど多くの魚が漁業権の対象で、遊漁者が獲ると密漁にあたると案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://fish.shimano.com/ja-JP/content/fishingstyle/article/nagetsuri_world/2026/260507/index.html", "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-414.pdf"],
      sourceNote: "阿蘇海側が釣り禁止という記述はシマノの釣行記事（2026年5月）の情報で、釣り禁止と明記した公式の公表は確認できていません。公式に確認できるのは、阿蘇海では多くの魚も漁業権の対象で、遊漁者が獲ると密漁にあたるという京都府のチラシです",
      confirmedAt: CONFIRMED,
    },
    notice: "※天橋立の西側、阿蘇海に面した側は釣り禁止との情報があり、多くの魚が漁業権の対象です。竿を出すなら東の宮津湾側に限り、現地の看板を確かめてください。",
  },

  // 佐賀県
  // 唐津港
  "karatsu-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "佐賀県は、国際港湾施設の保安のため、唐津港に制限区域を設けています。正当な理由なく立ち入ると、警告などの措置の対象になります。釣りそのものを港全体で禁じる公表は見つかっていません。",
      sourceUrls: ["https://www.pref.saga.lg.jp/kiji00327239/3_27239_32_240518-7.pdf", "https://uosoku.com/home/kyuu/saga/myou/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※唐津港には、保安のため一般の人が入れない制限区域があります。フェンスや立入禁止の看板がある岸壁には入らず、入れる場所でだけ釣りをしてください。",
  },

  // 兵庫県
  // アジュール舞子
  "azure-maiko": {
    fishingBan: {
      scope: "partial",
      reason: "公園の案内図では、ホテルセトレの前の護岸と、東側の親水広場の護岸が釣り場です。入れないのは、護岸の陸側で、柵やオレンジ色のネットに囲まれた所です。下に空洞が見つかり、国の姫路河川国道事務所が立入を制限しています。海側のケーソン部の制限は、2025年5月までに解除されました。海水浴の期間中（2026年は7月9日〜8月23日）は、砂浜と遊泳区域で釣りができません。",
      open: {
        headline: "海側の護岸は釣りができます。立入禁止は陸側の柵の中です",
        label: "釣り可・柵の中は立入禁止",
      },
      sourceUrls: ["https://www.kobe-park.or.jp/azur/fishing/", "https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh000000bdb1-att/251205_kisyahappyou.pdf", "https://www.city.kobe.lg.jp/a53249/252231381419.html"],
      confirmedAt: "2027-01-01",
      announcedAt: "2025-12-05",
    },
    notice: "※海側の護岸は釣りができます。護岸の陸側で、柵やネットに囲まれた所は立入禁止です。海水浴の期間中は、砂浜と遊泳区域での釣りも禁止です。",
  },
  // 明石大蔵海岸
  "akashi-okura-coast": {
    fishingBan: {
      scope: "partial",
      reason: "国の姫路河川国道事務所は、大蔵海岸の東西の岸壁で、陸側のコンクリート床版部への立入を制限しています。海側のケーソン部は解除済みで、砂浜は制限の対象外です。海水浴期間中は、公園が遊泳区域での釣りを禁止しています。",
      sourceUrls: ["https://www-2.kkr.mlit.go.jp/himeji/kisya/2024/v2r7vf0000001fz6-att/cekddo0000002p7t.pdf", "https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh000000bdb1-att/251205_kisyahappyou.pdf", "https://www.okura-beach.jp/kaisuiyoku"],
      confirmedAt: CONFIRMED,
    },
    notice: "※大蔵海岸の砂浜は立入制限の対象外ですが、東西の岸壁では陸側のコンクリート床版部が立入制限中です。また、海水浴期間中（2026年は7月18日から8月30日）は遊泳区域での釣りが禁止されます。",
  },
  // 大蔵海岸護岸
  "okura-kaigan-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "国の姫路河川国道事務所は、護岸の空洞対策のため、大蔵海岸の岸壁の陸側にあるコンクリート床版部への立入を制限しています。海側のケーソン部は2025年5月までに解除されました。残りは安全が確かめられるまで続きます。",
      sourceUrls: ["https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh00000069ov-att/20250423kisyahappyou.pdf", "https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh000000bdb1-att/251205_kisyahappyou.pdf", "https://www-2.kkr.mlit.go.jp/himeji/kisya/2024/v2r7vf0000001fz6-att/cekddo0000002p7t.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※大蔵海岸の護岸は、陸側のコンクリート床版部がフェンスで囲われ、立入制限中です。海側のケーソン部は解除されているので、柵の中には入らず、仮設通路を通ってください。",
  },
  // 芦屋浜
  "ashiyahama-k8": {
    fishingBan: {
      scope: "partial",
      reason: "兵庫県と芦屋市は、南芦屋浜の南護岸を、釣りができる東側の約550mと、釣りができない西側の約650mに分けています。南護岸に入れるのは8時から20時までで、夜間は閉鎖されます。2024年に決まった全面禁止は延期されています。",
      sourceUrls: ["https://web.pref.hyogo.lg.jp/org/amagasakikokanri/documents/keiisaisyuu.pdf", "https://www.city.ashiya.lg.jp/gairoju/minamniryokuchi.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※南芦屋浜の南護岸で釣りができるのは東側の約550mだけで、西側の約650mは釣りができません。南護岸は20時から翌8時まで閉鎖されるため、夜釣りはできません。芦屋市海洋町の人工島に面した護岸です。4月から12月はルアーでシーバス、6月から11月は夕マヅメのアジが狙えます。閉鎖前の20時までに退出してください。トイレがあり、コンビニも近く、周辺に有料駐車場があります。JR芦屋駅からバスで約15分です。",
  },
  // 須磨海岸
  "suma-kaigan-k8": {
    fishingBan: {
      scope: "partial",
      reason: "神戸市は港湾管理者として、須磨海岸の防波堤、離岸堤、突堤などへの立入を、転落事故を防ぐために禁止しています。渡船などで人を渡すことも禁止です。砂浜からの釣りを禁止する公表は見つかっていません。",
      sourceUrls: ["https://www.city.kobe.lg.jp/documents/37319/kisei2.pdf", "https://www.city.kobe.lg.jp/a42810/kouwanshisetu/tachiirikinnshi.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※須磨海岸では、須磨港の南防波堤と西波除堤、海浜前の離岸堤や突堤などが立入禁止です。釣りは砂浜からにし、防波堤や突堤には入らないでください。",
  },

  // 北海道
  // 室蘭崎守ふ頭
  "muroran-sakimori-futo": {
    fishingBan: {
      scope: "partial",
      reason: "室蘭市は、国際船舶・港湾保安法に基づき、室蘭港の制限区域への立入を禁止しています。崎守ふ頭の第6・第7バースは、国がSOLAS条約に基づく制限区域として、立ち入らないよう求めています。",
      sourceUrls: ["https://www.city.muroran.lg.jp/content/?content=933", "https://www.hkd.mlit.go.jp/mr/release/a00ihh000000debg-att/a00ihh000000dxg0.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※崎守ふ頭には、第6・第7バースなど、保安のため立入禁止の制限区域があります。ゲートやフェンスの内側には入らず、開放されている場所でだけ釣りをしてください。",
  },
  // 小樽港
  "otaru-port": {
    fishingBan: {
      scope: "partial",
      reason: "小樽市は、小樽港の北防波堤、南防波堤、島防波堤を、波が越えて危険なため立入禁止としています。色内埠頭公園も、ネットフェンスより海側は立入禁止です。港全体の釣り禁止は公表されていません。",
      sourceUrls: ["https://www.city.otaru.lg.jp/docs/2026011900021/", "https://www.city.otaru.lg.jp/docs/2020111600331/file_contents/ironai.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※小樽港の北防波堤、南防波堤、島防波堤は立入禁止です。色内埠頭公園のネットフェンスより海側にも入れません。",
  },
  // 増毛港
  "mashike-port": {
    fishingBan: {
      scope: "partial",
      reason: "増毛町は、増毛港の北防波堤を関係者以外立入禁止としています。2018年6月に、先端付近で釣り人が転落して亡くなる事故があったためです。港全体の釣り禁止は確認できていません。",
      sourceUrls: ["https://www.town.mashike.hokkaido.jp/menu/kakuka/kensetsu/pdf/kitabouhatei_kinshi.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※増毛港の北防波堤は、増毛町が関係者以外立入禁止としています。ほかの場所でも、立入禁止の看板やフェンスがあれば従ってください。",
  },
  // 石狩浜海水浴場周辺サーフ
  "ishikari-hama-surf-a13": {
    fishingBan: {
      scope: "partial",
      reason: "石狩浜海水浴場（あそびーち石狩）の禁止事項に、決められたエリア外での釣りがあると、おでかけ情報サイトが伝えています。2026年の開設期間は7月11日から8月23日です。期間外の砂浜での釣りを禁止する情報は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://summer.walkerplus.com/odekake/detail/ar0101s14430/data.html"],
      sourceNote: "おでかけ情報サイト（ウォーカープラス）の記述で、石狩市や海水浴場の公式ページでは確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※海水浴場の開設期間中（2026年は7月11日から8月23日）は、決められたエリア外での釣りが禁止との情報があります。夏は海水浴場の範囲を避け、現地の案内に従ってください。",
  },
  // 釧路港東港区
  "kushiro-higashi-koku": {
    fishingBan: {
      scope: "full",
      reason: "釧路港は市の条例で釣りが禁止されていると、北海道新聞と釧路新聞が2026年9月に伝えています。釧路市も、釣りの目的で防波堤や荷役をする岸壁に立ち入らないよう求め、千代の浦マリンパークの釣り護岸を使うよう案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://www.hokkaido-np.co.jp/article/1371015/", "https://kushironews.jp/2026/09/16/701925/", "https://www.city.kushiro.lg.jp/sangyou/umisora/1006541/1006542/1006546.html"],
      sourceNote: "港全体の釣りが条例で禁止という点は新聞2紙の情報です。市のページで確認できたのは、中央埠頭の一部の岸壁と北防波堤・南外防波堤の立入制限、釣り目的で立ち入らないようにという呼びかけまでで、条例の本文は開けませんでした",
      confirmedAt: CONFIRMED,
    },
    description: "釧路港の東側にあたる港区です。釧路港は市の条例で釣り禁止との情報があります。釧路市も、釣りの目的で防波堤や荷役作業をする岸壁に立ち入らないよう求めています。市が釣り場として案内しているのは、港の近くにある千代の浦マリンパークの釣り護岸です。",
  },
  // 釧路西港
  "kushiro-nishi-ko": {
    fishingBan: {
      scope: "full",
      reason: "釧路港では、釧路市の条例で港湾施設での釣りが禁止されていると、北海道新聞と釧路新聞が2026年9月に伝えています。市の公式ページも西港区の第1から第4埠頭の岸壁の多くを立ち入り制限区域とし、釣り目的で防波堤や荷役岸壁に入らないよう求めています。市が釣りの場所として案内しているのは千代ノ浦マリンパークの釣り護岸です。",
      basis: "unofficial",
      sourceUrls: ["https://www.city.kushiro.lg.jp/sangyou/umisora/1006541/1006542/1006546.html", "https://kushironews.jp/2026/09/16/701925/", "https://www.hokkaido-np.co.jp/article/1371015/"],
      sourceNote: "釧路港全体の釣り禁止は北海道新聞と釧路新聞の報道によるものです。根拠の釧路市港湾施設管理条例は例規集のページを開けず、条文は確認できていません。市の公式ページでは、制限区域と、釣り目的で防波堤や荷役岸壁に入らないようにという案内を確認しました",
      confirmedAt: CONFIRMED,
    },
    description: "釧路西港は、釧路港の西側に広がる港湾施設です。釧路市の条例により港湾施設での釣りは禁止と、複数の新聞が伝えています。釣り目的での立ち入りは控えてください。第1から第4までの埠頭では、岸壁の多くが市の立ち入り制限区域になっています。",
  },
  // 釧路港西港区
  "kushiro-nishikouku6": {
    fishingBan: {
      scope: "full",
      reason: "釧路港西港区は釧路港の一部で、釧路市の条例で港湾施設での釣りが禁止されていると、北海道新聞と釧路新聞が2026年9月に伝えています。市の公式ページも西港区の第1から第4埠頭の岸壁の多くを立ち入り制限区域とし、釣り目的で防波堤や荷役岸壁に入らないよう求めています。",
      basis: "unofficial",
      sourceUrls: ["https://www.city.kushiro.lg.jp/sangyou/umisora/1006541/1006542/1006546.html", "https://kushironews.jp/2026/09/16/701925/", "https://www.hokkaido-np.co.jp/article/1371015/"],
      sourceNote: "釧路港全体の釣り禁止は北海道新聞と釧路新聞の報道によるものです。根拠の釧路市港湾施設管理条例は例規集のページを開けず、条文は確認できていません。市の公式ページでは、制限区域と、釣り目的で防波堤や荷役岸壁に入らないようにという案内を確認しました",
      confirmedAt: CONFIRMED,
    },
    description: "釧路港西港区は、第1から第4までの埠頭が並ぶ貨物用の港です。釧路市の条例により港湾施設での釣りは禁止と、複数の新聞が伝えています。釣り目的での立ち入りは控えてください。岸壁の多くは、市が定めた立ち入り制限区域になっています。",
  },
  // 釧路港
  "kushiro-port": {
    fishingBan: {
      scope: "full",
      reason: "釧路港では、釧路市の条例で港湾施設での釣りが禁止されていると、北海道新聞と釧路新聞が2026年9月に伝えています。北海道新聞によると、釣り目的の立ち入りも原則禁止です。市の公式ページも、防波堤や荷役岸壁に釣り目的で入らないよう求めています。市が釣りの場所として案内しているのは、千代ノ浦マリンパークの釣り護岸です。",
      basis: "unofficial",
      sourceUrls: ["https://www.city.kushiro.lg.jp/sangyou/umisora/1006541/1006542/1006546.html", "https://kushironews.jp/2026/09/16/701925/", "https://www.hokkaido-np.co.jp/article/1369395/"],
      sourceNote: "釧路港全体の釣り禁止は北海道新聞と釧路新聞の報道によるものです。根拠の釧路市港湾施設管理条例は例規集のページを開けず、条文は確認できていません。市の公式ページでは、制限区域と、釣り目的で防波堤や荷役岸壁に入らないようにという案内を確認しました",
      confirmedAt: CONFIRMED,
    },
    description: "釧路港は、東港区と西港区に分かれた道東の大きな港です。釧路市の条例により港湾施設での釣りは禁止と、複数の新聞が伝えています。釣り目的での立ち入りは控えてください。中央埠頭や西港区の岸壁には、市が定めた立ち入り制限区域があります。",
  },

  // 千葉県
  // 松部漁港
  "matsubu-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "松部漁港の南側の堤防は立入禁止と、釣りサイトのTSURI HACKが伝えています。別の釣りサイトも、南防波堤は釣り禁止、関係者以外の車の進入は禁止としています。港のほかの場所での釣りを禁止する案内は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/653", "https://uosoku.com/home/kanto/chiba/soto/matube/", "https://chiba-tsuri.net/sotobo/matsubeko/"],
      sourceNote: "釣りサイト3件の情報です。千葉県や勝浦市、漁協による公式の公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    notice: "※南側の堤防は立入禁止と、釣りサイトが伝えています。港内でも漁協の作業や係留船の妨げになる場所は避け、現地の表示に従ってください。",
  },
  // 養老川河口
  "yorogawa-kakko6": {
    fishingBan: {
      scope: "partial",
      reason: "養老川河口では、市原市海づり施設の対岸は立入禁止で釣りができないと、釣りサイトのTSURI HACKが伝えています。別の釣りサイトも、対岸の工場用地やフェンスの先は釣り場ではなく、養老川臨海公園の先端へ向かう通路の一部もフェンスで閉鎖されているとしています。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/937/2", "https://bonjourphoto.yokohama/yrg-park.html"],
      sourceNote: "釣りサイト2件の情報です。千葉県や市原市による公式の公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    notice: "※海づり施設の対岸（工場側）は立入禁止で、公園側も先端へ向かう通路の一部がフェンスで閉鎖されていると、釣りサイトが伝えています。フェンスやロープの先には入らないでください。",
  },
  // 旧江戸川河口
  "kyu-edogawa-mouth": {
    fishingBan: {
      scope: "partial",
      reason: "旧江戸川の河口部には立入禁止や釣り禁止の区間があると、釣りサイトのTSURI HACKが伝えています。別の釣りサイトは、舞浜大橋より海側に、自然保護のための立入制限区域や管理区域、整備中の護岸があるとしています。正確な範囲を示した公式の案内は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/1828", "https://bonjourphoto.yokohama/kyu-edogawa-kakou-fishing.html"],
      sourceNote: "釣りサイト2件の情報です。河川や海岸の管理者による公式の公表は未確認で、範囲もはっきりしていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※舞浜大橋より海側などに、立入禁止や釣り禁止の区間があると、釣りサイトが伝えています。フェンスや工事の囲い、立入禁止の表示の先には入らず、現地の表示を確かめてください。",
  },
  // 幕張の浜
  "makuhari-no-hama6": {
    fishingBan: {
      scope: "partial",
      reason: "幕張の浜は、突堤が立入禁止になっていると、東京湾の釣り場を紹介するサイトが伝えています。旅行情報サイトも、砂浜の浸食で立入禁止の場所が増えているとしています。砂浜での釣りを禁止する案内は見つかっていません。遊泳は禁止されています。",
      basis: "unofficial",
      sourceUrls: ["https://tokyoinnerbayfishing.net/chiba-ken/%E5%8D%83%E8%91%89%E5%B8%82%E3%81%AE%E9%87%A3%E3%82%8A%E5%A0%B4/%E5%B9%95%E5%BC%B5%E3%81%AE%E6%B5%9C/", "https://tabi-mag.jp/ch0430/"],
      sourceNote: "釣り場紹介サイトと旅行情報サイトの情報です。千葉県や千葉市のページで確認できたのは遊泳禁止だけで、突堤の立入禁止の公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    notice: "※突堤は立入禁止と、釣り場紹介サイトが伝えています。砂浜にも浸食で立ち入れない場所があるとされているので、柵や看板の先には入らないでください。",
  },

  // 和歌山県
  // 串本港
  "kushimoto-ko-add5": {
    fishingBan: {
      scope: "partial",
      reason: "串本新港では、漁港左側の赤灯台の突堤と、港内のすべての浮桟橋が立入禁止とされていると、串本町観光協会のサイトにあるエギング大会の資料が伝えています。赤灯台は立入禁止とする釣りサイトもあります。港全体を釣り禁止とする案内は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://kankou-kushimoto.jp/wp-content/uploads/2023/10/3de1f30ac45330154e27f22fed1a6f6a.pdf", "https://tsuriyoho.com/port/kushimoto-gyokou"],
      sourceNote: "観光協会のサイトにある釣り大会用の資料と釣りサイトの情報です。漁港を管理する和歌山県のページには、釣りや立入についての記載がありませんでした",
      confirmedAt: CONFIRMED,
    },
    notice: "※赤灯台のある突堤と、港内の浮桟橋は立入禁止とされています。養殖の餌船などが出入りする場所も避け、現地の表示に従ってください。",
  },
  // 磯ノ浦海水浴場
  "isonoura-beach-k8": {
    fishingBan: {
      scope: "partial",
      reason: "和歌山市は、磯の浦海水浴場の案内（2026年は7月1日から8月31日まで開設）で、魚釣りを禁止としています。海水浴の期間中は、投げ釣りもルアー釣りもできません。期間外の釣りについては、市のページに記載がありません。",
      sourceUrls: ["https://www.city.wakayama.wakayama.jp/kankou/nenkangyoji/1006621.html", "https://rurubu.jp/andmore/spot/80031968/beach"],
      confirmedAt: CONFIRMED,
    },
    notice: "※海水浴場が開いている期間（2026年は7月1日から8月31日）は魚釣り禁止です。期間外も、現地の表示とサーフィンなどほかの利用者に注意してください。",
  },

  // 大分県
  // 中津・中津港
  "nakatsu-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "中津港の東側の埋め立て地は立入禁止と、釣りサイトのTSURI HACKが伝えています。別の釣りサイトも、港内に立入禁止区域があるとしています。港の名前を挙げた釣り禁止の告知は見つかっていません。また大分県は、港湾区域の中で釣りができる場所は別府港の「オリアナ桟橋」だけだと案内しています（2020年3月、この港の名指しはありません）。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/1367", "https://uosoku.com/home/kyuu/ooita/nakatu/", "https://www.pref.oita.jp/soshiki/17300/anatanojinseitaisetuni.html"],
      sourceNote: "立入禁止は釣りサイト2件の情報です。大分県の案内にこの港の名前は書かれていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※港の東側の埋め立て地は立入禁止と、釣りサイトが伝えています。柵や看板の先には入らず、荷役作業中の岸壁も避けてください。大分県は、港湾で釣りができる場所として別府港の桟橋だけを挙げています。",
  },

  // 大阪府
  // 堺浜シーサイドステージ
  "sakaihama-seaside-k8": {
    fishingBan: {
      scope: "partial",
      reason: "堺浜では、堺市が場所ごとに釣りを制限しています。堺浜自然再生ふれあいビーチ（築港八幡町）は釣り禁止です。約2キロ離れた海とのふれあい広場では、海釣りテラス以外での釣りはできず、テラスでも投げ釣りとまき餌（サビキを除く）は禁止です。シーサイドステージの前の護岸についての案内は見つかっていません。",
      sourceUrls: ["https://www.city.sakai.lg.jp/shisei/toshi/rinkai/hureaibi-ti.html", "https://www.city.sakai.lg.jp/shisei/toshi/rinkai/umifureai/umizuriterasu.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※近くの堺浜自然再生ふれあいビーチは釣り禁止です。海とのふれあい広場で釣りができるのは、海釣りテラスだけです。",
  },
  // シーサイドコスモ（魚釣り開放区域）
  "seaside-cosmo": {
    fishingBan: {
      scope: "partial",
      reason: "シーサイドコスモ（コスモスクエア海浜緑地）で釣りができるのは、大阪市が看板や路面の表示で示している釣り開放区域だけです。市は、区域の外で釣りをする人には巡回で注意し、区域を広げる予定もないとしています。釣り場は緑地の東端の一部で、投げ釣りとまき餌は禁止と、おでかけ情報サイトが伝えています。",
      sourceUrls: ["https://www.city.osaka.lg.jp/seisakukikakushitsu/page/0000666979.html", "https://www.city.osaka.lg.jp/hodoshiryo/cmsfiles/contents/0000629/629455/06-6.pdf", "https://summer.walkerplus.com/odekake/detail/ar0727s77161/"],
      confirmedAt: CONFIRMED,
    },
    description: "※釣りができるのは、看板や路面の表示で示された緑地東端の開放区域だけです。投げ釣りとまき餌は禁止とされています。大阪南港のATCの前に広がる、柵のある護岸の釣り場です。まき餌を使わない釣り方で、ルアーのシーバスやタチウオなどが狙えます。トイレとコンビニはATCの中にあります。",
  },
  // 南港フェリーターミナル
  "nankou-ferry-terminal-k8": {
    fishingBan: {
      scope: "partial",
      reason: "大阪港湾局は、船の係留や荷役作業をしている港湾施設への、関係者以外の立ち入りを禁止しています。フェリーが着く岸壁もこれに当たります。フェリーターミナル駅の北側の港では、西側の堤防だけは立入禁止ではないものの、ほかは釣り禁止と、釣りニュースサイトが2024年に港湾局の話として伝えています。",
      sourceUrls: ["https://www.city.osaka.lg.jp/port/page/0000062374.html", "https://tsurinews.jp/289518/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※フェリーが着く岸壁など、船の係留や荷役に使う場所は関係者以外立入禁止です。入れる場所でも、現地の看板とフェンスに従ってください。",
  },
  // 貝塚人工島
  "kaizuka-artificial-island": {
    fishingBan: {
      scope: "partial",
      reason: "貝塚人工島では、北側の角から突き出した北波止と、その付け根から東へ続く岸に立入禁止の看板があり、釣りができないと、釣りサイトのFISHING JAPANが伝えています。北波止にはフェンスもあります。テトラ帯やプール側の足場のよい岸は、2026年1月の時点で釣りができると、釣具店が案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://www.excite.co.jp/news/article/FishingJapan_009718/", "https://fishingmax.co.jp/fishingpost/1582248", "https://fishingmax.co.jp/fishingpost/1576484"],
      sourceNote: "釣りサイトと釣具店の情報です。大阪府（大阪港湾局）による公式の公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    notice: "※北側の角から突き出した北波止と、その付け根から東へ続く岸は立入禁止と、釣りサイトが伝えています。看板やフェンスの先には入らないでください。",
  },
  // 助松埠頭
  "sukematsu-wharf": {
    fishingBan: {
      scope: "partial",
      reason: "大阪府は港湾施設条例に基づき、助松埠頭の2号から9号までの岸壁と周りの施設を、保安のための立入制限区域に指定しています。外国航路の船が着く岸壁で、関係者以外は入れないため、この区域では釣りができません。区域の外でも、荷役作業中の岸壁や企業の敷地は避けてください。",
      sourceUrls: ["https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html", "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html", "https://ovlier.com/sukematsu-posco/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※2号から9号までの岸壁と周りの施設は、保安のため関係者以外立入禁止です。フェンスの先や荷役作業中の岸壁、企業の敷地には入らないでください。",
  },
  // 助松埠頭護岸
  "sukenatsu-futou-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "大阪府は港湾施設条例に基づき、助松埠頭の2号から9号までと、隣の汐見埠頭の2号から6号までの岸壁と周りの施設を、保安のための立入制限区域に指定しています。関係者以外は入れないため、この区域では釣りができません。護岸全体を釣り禁止とする案内は見つかっていません。",
      sourceUrls: ["https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html", "https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※助松埠頭の2号から9号、汐見埠頭の2号から6号の岸壁と周りの施設は、保安のため関係者以外立入禁止です。フェンスの先や荷役作業中の場所には入らないでください。",
  },

  // 宮城県
  // 山元磯浜漁港
  "yamamoto-isohama-e8": {
    fishingBan: {
      scope: "full",
      reason: "山元町の磯浜漁港は、漁港内での釣りが禁止されていると、宮城の釣りブログが2024年に伝えています。2021年には、釣り禁止の立て看板が出ていると別のブログが書いています。釣り禁止になっているとの情報を載せる釣りサイトもあります。",
      basis: "unofficial",
      sourceUrls: ["https://miyagi-bassturi.com/archives/4234", "https://suketarou.livedoor.blog/archives/53461719.html", "https://uosoku.com/home/touhoku/miyagi/isohamag/"],
      sourceNote: "釣りブログ2件と釣りサイト1件の情報です。宮城県や山元町、漁協による公式の公表は未確認です。元の調査にあった国の海岸工事の立入禁止は2021年の案内で、2022年の工事だよりには記載がないため、根拠にしていません",
      confirmedAt: CONFIRMED,
    },
    description: "磯浜漁港は、福島県との県境に近い宮城県山元町の漁港です。漁港内は釣り禁止との情報があります。2021年に釣り禁止の立て看板が出ていたと伝えられ、解除されたという情報は見つかっていません。釣り目的での立ち入りは控えてください。",
  },
  // 山元町磯浜漁港堤防
  "yamamoto-isohama-port-a13": {
    fishingBan: {
      scope: "full",
      reason: "磯浜漁港は、漁港内での釣りが禁止されていると、宮城の釣りブログが2024年に伝えています。2021年には、釣り禁止の立て看板が出ていると別のブログが書いています。釣り禁止になっているとの情報を載せる釣りサイトもあります。",
      basis: "unofficial",
      sourceUrls: ["https://miyagi-bassturi.com/archives/4234", "https://suketarou.livedoor.blog/archives/53461719.html", "https://uosoku.com/home/touhoku/miyagi/isohamag/"],
      sourceNote: "釣りブログ2件と釣りサイト1件の情報です。宮城県や山元町、漁協による公式の公表は未確認です。元の調査にあった国の海岸工事の立入禁止は2021年の案内で、2022年の工事だよりには記載がないため、根拠にしていません",
      confirmedAt: CONFIRMED,
    },
    description: "磯浜漁港の堤防は、宮城県山元町の南端に近い漁港の施設です。漁港内は釣り禁止との情報があります。2021年に釣り禁止の立て看板が出ていたと伝えられ、解除されたという情報は見つかっていません。釣り目的での立ち入りは控えてください。",
  },
  // 名取閖上漁港
  "natori-yuriage-gyokou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "宮城県は、転落事故を防ぐため、閖上漁港の防波堤への立ち入りを禁止しています。立入禁止の区域は、南導流堤と南防波堤の侵入防止柵から先です。立入禁止の場所で釣りをしていた人が海に落ちる事故も起きています。港のほかの岸壁を釣り禁止とする記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgsin-sg/suyuriage.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※南導流堤と南防波堤は、侵入防止柵から先が立入禁止です。柵を越えず、ほかの岸壁でも漁船の作業の妨げにならないようにしてください。",
  },
  // 名取川河口
  "natorigawa-kakou6": {
    fishingBan: {
      scope: "partial",
      reason: "名取川の河口にある閖上漁港では、宮城県が転落事故を防ぐため、南導流堤と南防波堤の侵入防止柵から先を立入禁止にしています。河口の岸からの釣りを禁止する記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgsin-sg/suyuriage.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※河口にある閖上漁港の南導流堤と南防波堤は、侵入防止柵から先が立入禁止です。柵の先には入らないでください。",
  },
  // 七ヶ浜漁港
  "shichigahama-gyokou6": {
    fishingBan: {
      scope: "full",
      reason: "宮城県は、仙台塩釜港の中は全面釣り禁止と案内しています。七ヶ浜町では菖蒲田と松ヶ浜を除くすべての漁港が釣り禁止の区間に入ると、県の釣りマップを見た釣りサイトが伝えています。別の釣りサイトも、花渕の港を釣り禁止の場所に挙げています。",
      basis: "unofficial",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html", "https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1", "https://prdse.net/oshika-nofishing/"],
      sourceNote: "仙台塩釜港内が全面釣り禁止であることは県の公式ページで確認しました。花渕浜の港が対象に入ることは釣りサイトの情報で、もとになった県の釣りマップ（PDF）は開けませんでした",
      confirmedAt: CONFIRMED,
    },
    description: "七ヶ浜漁港（花渕浜）は、松島湾の入口に近い七ヶ浜町の港です。宮城県は仙台塩釜港内を全面釣り禁止としていて、花渕浜の港もその区域に含まれ、釣り禁止との情報があります。釣り目的での立ち入りは控えてください。",
  },
  // 閖上港
  "yuriage-port": {
    fishingBan: {
      scope: "partial",
      reason: "閖上港（閖上漁港）では、宮城県が転落事故を防ぐため、防波堤への立ち入りを禁止しています。立入禁止の区域は、南導流堤と南防波堤の侵入防止柵から先です。港のほかの岸壁を釣り禁止とする記載はありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/soshiki/sdsgsin-sg/suyuriage.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※南導流堤と南防波堤は、侵入防止柵から先が立入禁止です。柵を越えず、漁船の出入りや作業の妨げにならないようにしてください。",
  },

  // 宮崎県
  // 宮崎・一ツ葉海岸
  "hitotsuba-kaigan-w6": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省の宮崎河川国道事務所は、宮崎海岸の突堤と、砂を入れて浜を補っている場所を、転倒や崩落のおそれがあるため立入禁止にしています。一ツ葉パーキングエリアの付近では、くいとロープで範囲が示されています。砂浜全体を釣り禁止とする記載はありません。",
      sourceUrls: ["https://www.qsr.mlit.go.jp/miyazaki/newstopics_files/20240426/r6annzennriyou.pdf", "https://www.qsr.mlit.go.jp/miyazaki/site_files/file/87gou.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※突堤と、砂を補っている場所の周りは立入禁止です。くいとロープで囲まれた範囲には入らないでください。",
  },

  // 富山県
  // 射水・海竜マリンパーク
  "imizu-kairyu-marine-toyama": {
    fishingBan: {
      scope: "full",
      reason: "富山県は、富山新港で魚釣りができる場所を5か所だけに指定しています。海竜マリンパーク（新湊マリーナ）はこの5か所に入っておらず、マリーナの岸壁、防波堤と海竜町の北側の護岸は、県の地図で釣り禁止区域とされています。釣りをするなら、県が指定した東港口護岸などを利用してください。",
      sourceUrls: ["https://www.pref.toyama.jp/documents/6155/tsuribasho2025.pdf", "https://visit-toyama-japan.com/en/places-to-go/21070"],
      confirmedAt: CONFIRMED,
    },
    description: "富山県射水市海竜町にある、新湊マリーナと一体の海沿いの公園です。富山県が富山新港で釣りを認めているのは指定の5か所だけで、ここは含まれていません。マリーナの岸壁や防波堤、海竜町の北側の護岸は県の地図で釣り禁止区域とされているため、釣りはできません。",
  },

  // 山口県
  // 周防大島・片添ヶ浜
  "suo-oshima-katazoe": {
    fishingBan: {
      scope: "partial",
      reason: "片添ヶ浜海水浴場では、魚釣りが禁止事項に挙げられていると、観光サイトのウォーカープラスが伝えています。海水浴場の営業期間は2026年は7月1日から8月31日です。一方、山口県の観光サイトは、片添ヶ浜海浜公園で釣りも楽しめると紹介しています。",
      basis: "unofficial",
      sourceUrls: ["https://www.walkerplus.com/spot/ar0835s14502/data.html", "https://yamaguchi-tourism.jp/spot/detail_13264.html"],
      sourceNote: "観光サイト（ウォーカープラス）の海水浴場案内による情報です。周防大島町や公園管理者の公式の公表は未確認です。営業期間の外も禁止かどうかは書かれていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※片添ヶ浜海水浴場では魚釣りが禁止とされています。海水浴場の砂浜では竿を出さず、隣の波止でも現地の案内を確かめてください。",
  },

  // 岡山県
  // 白石島
  "shiraishijima-okayama-w6": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県によると、白石島と高島の間の海は笠岡地区海洋牧場で、岡山海区漁業調整委員会の指示により、白石島の北側にある保護区域1と2では釣りを含むすべての方法で魚などをとることができません。保護区域の外でも、メバルやクロダイなどに持ち帰れる大きさの決まりがあります。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/288779.html", "https://www.pref.okayama.jp/uploaded/life/803754_7545841_misc.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※白石島の北側の海には、釣りを含む採捕がすべて禁止された保護区域があります。釣りをする前に岡山県の地図で範囲を確かめてください。",
  },
  // 笠岡市白石島漁港
  "kasaoka-shiraishijima-port": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県によると、白石島の北側の海には笠岡地区海洋牧場の保護区域が2か所あり、岡山海区漁業調整委員会の指示で、釣りを含むすべての方法で魚などをとることが禁止されています。漁港の全体を禁止するものではありません。保護区域の外でも、メバルやクロダイなどに大きさの決まりがあります。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/288779.html", "https://www.pref.okayama.jp/uploaded/life/803754_7545841_misc.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※白石島の北側の海には、釣りを含む採捕がすべて禁止された保護区域があります。漁港の周りで釣る前に、岡山県の地図で範囲を確かめてください。",
  },

  // 岩手県
  // 久慈市長内川河口
  "kuji-osanai-river-a13": {
    fishingBan: {
      scope: "partial",
      reason: "久慈川漁業協同組合の遊漁規則（岩手県が公開）では、久慈川の湊橋の下流端と夏井川の流出口から久慈川の河口までの区域で、9月1日から翌年2月末日まで釣りなどの遊漁が禁止されています。また岩手県の規則により、同じ期間、久慈川の河口から半径800mの海ではサケをとることができません。久慈川漁協は2025年3月31日に解散して漁業権がなくなったため、川の禁止が今も続いているかは確かめられていません。",
      sourceUrls: ["https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901kujikawakisoku.pdf", "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-455.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※久慈川の湊橋から河口までの区域は、漁協の規則で9月1日から翌年2月末日まで遊漁禁止とされてきました。漁協は2025年に解散しました。長内川の河口周辺で釣る前に、今の決まりを岩手県か現地の標識で確かめてください。",
  },
  // 宮古市津軽石川河口
  "miyako-tsugaruishigawa-kakou": {
    fishingBan: {
      scope: "partial",
      reason: "宮古漁業協同組合の遊漁規則（岩手県が公開）では、津軽石川の河口から稲荷橋の上流230mの地点（旧稲荷橋）までの区域で、11月1日から2月末日まで遊漁が禁止されています。また岩手県の規則により、9月1日から翌年2月末日まで、河口の沖の宮古湾奥の海ではサケをとることができません。",
      sourceUrls: ["https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901tugaruishigawakisoku.pdf", "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※津軽石川の河口から旧稲荷橋までの川の区域は、11月1日から2月末日まで遊漁禁止です。河口の海でも、9月1日から翌年2月末日まではサケをとれません。",
  },
  // 釜石市鵜住居川河口
  "kamaishi-unosumai-river-a12": {
    fishingBan: {
      scope: "partial",
      reason: "鵜住居川漁業協同組合の遊漁規則（岩手県が公開）では、鵜住居川の日ノ神橋の下流端から下流の区域で、9月1日から12月31日まで遊漁が禁止されています。また岩手県の規則により、9月1日から翌年2月末日まで、河口の沖の決められた海ではサケをとることができません。",
      sourceUrls: ["https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumaikisoku.pdf", "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※鵜住居川の日ノ神橋より下流は、9月1日から12月31日まで遊漁禁止です。河口の海でも、9月1日から翌年2月末日まではサケをとれません。",
  },

  // 島根県
  // 日御碕港
  "hinomisaki-kou-c8": {
    fishingBan: {
      scope: "partial",
      reason: "島根県によると、日御碕の港の前にある経島（ふみしま）は日御碕神社の神域で、一般の立入りが禁止されています。ウミネコの繁殖地として国の天然記念物にも指定されています。港や周りの磯での釣りを禁止する記載はありません。",
      sourceUrls: ["https://www.pref.shimane.lg.jp/industry/suisan/gyokou/shiryo/02fumishima.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※港の前にある経島は、神社の神域のため立入禁止です。渡って釣りをすることはできません。",
  },
  // 浜田港
  "hamada-port": {
    fishingBan: {
      scope: "partial",
      reason: "島根県は、国際条約（SOLAS条約）に基づき、浜田港の福井埠頭1号、3号、4号岸壁と長浜埠頭1号、2号岸壁、その前の水域を立入制限区域とし、フェンスやゲートで出入りを管理しています。関係者以外は入れないため、これらの岸壁で釣りはできません。ほかの場所の釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.shimane.lg.jp/infra/port/kikan/hamadakou/solas.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※福井埠頭（1、3、4号岸壁）と長浜埠頭（1、2号岸壁）は、国際港の保安のため立入禁止です。フェンスやゲートの中には入らないでください。",
  },

  // 広島県
  // 広島観音マリーナ
  "hiroshima-kannon-marina": {
    fishingBan: {
      scope: "partial",
      reason: "広島県は、観音マリーナ海浜公園での魚釣りを禁止しています。マリーナ側と、手前のNo.1浮防波堤での釣りもできません。釣りができるのは、マリーナの東端にある観音東防波堤だけです。開放は3月から11月は毎日、12月から2月は土日祝の日中で、投げ釣り、撒き餌釣り、だんご釣りは禁止されています。",
      sourceUrls: ["https://www.pref.hiroshima.lg.jp/soshiki/221/park-park03.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※観音マリーナ海浜公園、マリーナ側、No.1浮防波堤は釣り禁止です。釣りができるのは東端の観音東防波堤だけで、開放日と時間が決まっています。広島市西区にあり、市街地から近い場所です。観音東防波堤ではチヌやシーバスが狙えますが、投げ釣り、撒き餌釣り、だんご釣りは禁止で、開放は日中だけです。出かける前に広島県の案内で開放日を確かめてください。",
  },

  // 徳島県
  // 吉野川河口・板野側
  "yoshinogawa-kakou-itano-a11": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省徳島河川国道事務所の資料によると、吉野川と旧吉野川、今切川では、橋の上からの魚釣りが禁止されています。今切川河口堰や旧吉野川河口堰、第十堰でも、堰の上流側50m以内と下流側150m以内は釣り禁止です。そのほかの護岸や河川敷での釣りを禁止する記載はありません。",
      sourceUrls: ["https://www.skr.mlit.go.jp/tokushima/river/event/yoshikouza/no15/text15-7-2.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※橋の上からの釣りは禁止です。今切川河口堰などの堰も、上流側50m以内と下流側150m以内は釣り禁止です。",
  },
  // 松茂・旧吉野川河口
  "matsushige-kyuyoshinogawa-w6": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省徳島河川国道事務所の資料によると、旧吉野川河口堰と今切川河口堰では、堰の上流側50m以内と下流側150m以内での魚釣りが禁止されています。橋の上からの釣りも禁止です。堰から離れた河口の護岸での釣りを禁止する記載はありません。",
      sourceUrls: ["https://www.skr.mlit.go.jp/tokushima/river/event/yoshikouza/no15/text15-7-2.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※旧吉野川河口堰の上流側50m以内と下流側150m以内、橋の上からの釣りは禁止です。堰と橋を離れた護岸から釣ってください。",
  },

  // 愛知県
  // 渥美半島伊良湖港
  "atsumi-irago-port": {
    fishingBan: {
      scope: "partial",
      reason: "伊良湖港では、赤灯の堤防が立入禁止で、船をつなぐ桟橋での釣りも禁止だと、釣り場を紹介する複数のサイトが伝えています。フェリー乗り場の付近も釣り禁止だとする釣りサイトがあります。白灯台の堤防は釣り場として紹介されています。",
      basis: "unofficial",
      sourceUrls: ["https://tokyo360photo.com/irago-port-fishing", "https://turi-camp.net/2023/04/11/irago-port-fishing/", "https://jpcmap.com/fishing/map/aichi/mikawawan/irago-port"],
      sourceNote: "釣り場を紹介するサイトの情報です（2021年8月更新、2023年4月など）。愛知県など管理者の公式の公表は未確認です",
      confirmedAt: "2027-01-01",
    },
    notice: "※伊良湖港の赤灯の堤防は立入禁止、船をつなぐ桟橋とフェリー乗り場の付近は釣り禁止との情報があります。白灯台側の堤防でも、現地の看板を確かめてください。",
  },
  // 伊良湖港
  "irago-ko-add3": {
    fishingBan: {
      scope: "partial",
      reason: "伊良湖港では、赤灯の堤防が立入禁止で、船をつなぐ桟橋での釣りも禁止だと、釣り場を紹介する複数のサイトが伝えています。フェリー乗り場の付近も釣り禁止だとする釣りサイトがあります。白灯台の堤防は釣り場として紹介されています。",
      basis: "unofficial",
      sourceUrls: ["https://tokyo360photo.com/irago-port-fishing", "https://turi-camp.net/2023/04/11/irago-port-fishing/", "https://jpcmap.com/fishing/map/aichi/mikawawan/irago-port"],
      sourceNote: "釣り場を紹介するサイトの情報です（2021年8月更新、2023年4月など）。愛知県など管理者の公式の公表は未確認です",
      confirmedAt: "2027-01-01",
    },
    notice: "※伊良湖港の赤灯の堤防は立入禁止、船をつなぐ桟橋とフェリー乗り場の付近は釣り禁止との情報があります。白灯台側の堤防でも、現地の看板を確かめてください。",
  },
  // 伊良湖港堤防
  "irago-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "伊良湖港では、赤灯の堤防が立入禁止で、船をつなぐ桟橋での釣りも禁止だと、釣り場を紹介する複数のサイトが伝えています。フェリー乗り場の付近も釣り禁止だとする釣りサイトがあります。白灯台の堤防は釣り場として紹介されています。",
      basis: "unofficial",
      sourceUrls: ["https://tokyo360photo.com/irago-port-fishing", "https://turi-camp.net/2023/04/11/irago-port-fishing/", "https://jpcmap.com/fishing/map/aichi/mikawawan/irago-port"],
      sourceNote: "釣り場を紹介するサイトの情報です（2021年8月更新、2023年4月など）。愛知県など管理者の公式の公表は未確認です",
      confirmedAt: "2027-01-01",
    },
    notice: "※伊良湖港の赤灯の堤防は立入禁止、船をつなぐ桟橋とフェリー乗り場の付近は釣り禁止との情報があります。白灯台側の堤防でも、現地の看板を確かめてください。",
  },
  // 篠島
  "shinojima-tsuri": {
    fishingBan: {
      scope: "partial",
      reason: "篠島の前浜海水浴場では、7月から8月末までの海水浴期間は釣りが禁止だと、観光サイトのるるぶが伝えています。島のほかの場所については、同じページが釣りを楽しめると紹介しています。南知多町などの公式な案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rurubu.jp/andmore/spot/80024360"],
      sourceNote: "観光サイト（るるぶ）による情報です。南知多町や観光協会の公式の公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    notice: "※前浜海水浴場では、7月から8月末の海水浴期間は釣り禁止とされています。この期間は海水浴場の外で釣ってください。",
  },
  // 衣浦港 高浜エリア
  "kinuura-ko-takahama": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県衣浦港務所は、高浜ふ頭2号岸壁（高浜市碧海町）などを国際港の保安のための制限区域とし、港湾関係者など認められた人以外の立ち入りを原則として断っています。高浜市側の岸の全体を釣り禁止とするものではありません。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html", "https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※高浜ふ頭2号岸壁などは、国際港の保安のため関係者以外は立入禁止です。フェンスの中には入らないでください。",
  },
  // 西尾・寺部海岸
  "nishio-terabe-kaigan-a13": {
    fishingBan: {
      scope: "partial",
      reason: "寺部海水浴場では、7月から8月の間、海水浴場内は遊泳以外が禁止だと、愛知県の公式観光サイトが案内しています。釣りを名指しした記載ではありませんが、この期間は海水浴場の中では竿を出さないでください。2026年の遊泳期間は7月17日から8月31日まででした。",
      sourceUrls: ["https://www.aichinow.pref.aichi.jp/spots/detail/1375/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※寺部海水浴場の中は、7月から8月は遊泳以外禁止です。この期間は海水浴場の区域で釣りをしないでください。",
  },

  // 新潟県
  // 名立港
  "nadachi-kou-niigata": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県は、県が管理する漁港の防波堤（離岸堤や沖防波堤を含む）を、高波や転落の危険があるとして立入禁止にしています。名立漁港もその対象で、県が釣り場として開放している漁港には入っていません。釣りサイトも、堤防にフェンスができ、釣りができるのは港内とテトラ帯だけだと伝えています。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html", "https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html", "https://tsurihack.com/856/2"],
      confirmedAt: CONFIRMED,
    },
    notice: "※名立漁港の防波堤は、離岸堤や沖防波堤も含めて立入禁止で、釣りはできません（新潟県）。港内でも、漁業者が作業する場所や漁船の航路では竿を出さないでください。",
  },
  // 名立漁港
  "nadachi-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県は、県が管理する漁港の防波堤（離岸堤や沖防波堤を含む）を、高波や転落の危険があるとして立入禁止にしています。名立漁港もその対象で、県が釣り場として開放している漁港には入っていません。釣りサイトも、堤防にフェンスができ、釣りができるのは港内とテトラ帯だけだと伝えています。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html", "https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html", "https://tsurihack.com/856/2"],
      confirmedAt: CONFIRMED,
    },
    notice: "※名立漁港の防波堤は、離岸堤や沖防波堤も含めて立入禁止で、釣りはできません（新潟県）。港内でも、漁業者が作業する場所や漁船の航路では竿を出さないでください。",
  },
  // 新潟港西突堤
  "niigata-kou-nishi-tottei": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県の新潟港湾事務所は、事故防止や船の安全な出入り、テロ対策のため、釣りを目的に新潟西港の防波堤や護岸などへ立ち入ることを禁止しています。釣りの場所として案内しているのは西海岸地区の突堤で、入れるのは4月下旬から11月末までの日中だけです。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/niigata_kouwan/1356894878931.html", "https://www.pref.niigata.lg.jp/site/niigata-kouwan/westbeach-2024open.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※新潟西港の防波堤や護岸は立入禁止で、釣りはできません（新潟県）。釣りができるのは西海岸地区の突堤だけで、開放は例年4月下旬から11月末まで、夜間と冬は立入禁止です。",
  },
  // 聖籠・新発田東港
  "seiro-shibata-higashi-kou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県の新潟港湾事務所は、釣りを目的に新潟東港の防波堤や護岸などへ立ち入ることを禁止しています。釣りができる場所として案内されているのは、有料の管理釣り場になっている第2東防波堤だけです。2026年の営業は3月1日から11月15日まででした。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/niigata_kouwan/1356894878931.html", "https://www.pref.niigata.lg.jp/sec/niigata_kouwan/1356860445805.html", "https://niigata-kankou.or.jp/experience/11907"],
      confirmedAt: CONFIRMED,
    },
    notice: "※新潟東港の防波堤や護岸は立入禁止で、釣りはできません（新潟県）。釣りができるのは有料の管理釣り場「第2東防波堤」だけで、営業は例年3月から10月末ごろまで、荒天時は休みです。",
  },
  // 佐渡小木港
  "sado-ogi-port": {
    fishingBan: {
      scope: "partial",
      reason: "小木港の長い堤防は、フェンスがあり立入禁止になっていると、釣りサイトのTSURI HACKが伝えています。港のほかの場所の釣りについて、新潟県の案内は見つかっていません。現地の看板に従ってください。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/807"],
      sourceNote: "釣りサイトTSURI HACKの情報です。港を管理する新潟県の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※小木港の長い堤防は、フェンスがあり立入禁止になっていると釣りサイトが伝えています。それ以外の場所でも、現地の看板を確かめてから竿を出してください。",
  },
  // 佐渡・鷲崎漁港
  "sado-washizaki-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県は、県が管理する漁港の防波堤（離岸堤や沖防波堤を含む）を、高波や転落の危険があるとして立入禁止にしています。鷲崎漁港もその対象で、県が釣り場として開放している漁港には入っていません。佐渡で開放されているのは姫津漁港の西防波堤だけです。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html", "https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html", "https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※鷲崎漁港の防波堤は、離岸堤や沖防波堤も含めて立入禁止で、釣りはできません（新潟県）。外向きの堤防には入らず、港内でも漁船の航路や作業場所を避けてください。",
  },
  // 新潟・日和山浜（突堤）
  "niigata-hiyoriyama-hama-a13": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県は、新潟港海岸の西海岸地区にある第1から第5突堤を、4月下旬から11月末までの日中だけ開放しています。2026年は4月22日からの開放でした。冬の間と、開放期間中の夜間は立入禁止で、突堤での釣りはできません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/site/niigata-kouwan/westbeach-2024open.html", "https://www.niigata.pa.hrr.mlit.go.jp/file/content/7214afdc.pdf", "https://www.hrr.mlit.go.jp/press/2019/04/190426niigatakouwan.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※日和山浜などの突堤に入れるのは、例年4月下旬から11月末までの日中だけです（新潟県）。冬の間と夜間は立入禁止で、突堤での釣りはできません。",
  },
  // 間瀬港
  "maze-kou-niigata": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県は、県が管理する漁港の防波堤（離岸堤や沖防波堤を含む）を、高波や転落の危険があるとして立入禁止にしています。間瀬漁港もその対象で、県が釣り場として開放している漁港には入っていません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html", "https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html", "https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※間瀬漁港の防波堤は、離岸堤や沖防波堤も含めて立入禁止で、釣りはできません（新潟県）。港内でも、漁業者が作業する場所や漁船の航路では竿を出さないでください。",
  },
  // 寺泊港
  "teradomari-kou-niigata": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県は、寺泊港の防波堤や護岸などを、事故防止のため関係者以外立入禁止にしています。釣りを目的に立入禁止の区域へ入らないよう呼びかけています。港内のどこで釣りができるかは示されていません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/nagaoka_seibi/1292792526480.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※寺泊港の防波堤や護岸などは、関係者以外立入禁止です（新潟県）。釣りができる場所は公表されていないので、現地の看板で立入禁止でないことを確かめてください。",
  },
  // 岩船港
  "iwafune-port-murakami": {
    fishingBan: {
      scope: "full",
      reason: "新潟県の村上地域振興局は、岩船港と漁港を案内するページで、釣り愛好家に向けて「港内及び漁港内での魚釣りは立入禁止」としています。岩船港の港内で釣りはできません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/murakami_seibi/12003300503571.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟県村上市にある港で、粟島へ渡るフェリーと高速船が発着します。県北で唯一の地方港湾で、物流や地場産業の拠点でもあります。港を管理する新潟県が、釣りのために港内へ立ち入ることを禁止しているため、ここで釣りはできません。防波堤だけでなく、港内全体が対象です。フェリーの利用などで訪れるときも、竿は出さないでください。",
  },
  // 村上市寝屋漁港
  "murakami-neya-port": {
    fishingBan: {
      scope: "full",
      reason: "新潟県の村上地域振興局は、管理する岩船港と寝屋漁港、粟島漁港を案内するページで、釣り愛好家に向けて「港内及び漁港内での魚釣りは立入禁止」としています。寝屋漁港の中で釣りはできません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/murakami_seibi/12003300503571.html", "https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html", "https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟県村上市にある漁港で、底引き網や定置網などの漁が行われる県北の拠点です。荒天のときに船が避難する港としても整備されています。漁港を管理する新潟県が、釣りのために漁港内へ立ち入ることを禁止しているため、ここで釣りはできません。防波堤だけでなく漁港内全体が対象です。近くを訪れるときも、港内で竿を出さないでください。",
  },
  // 出雲崎漁港
  "izumozaki-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県は、県が管理する漁港の防波堤を転落の危険があるとして立入禁止にしています。出雲崎漁港では例外として、出雲崎町が管理する離岸堤だけを釣り場として開放しています。開放は4月1日から11月30日まで、日の出から日没までです。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html", "https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※出雲崎漁港の防波堤は立入禁止です（新潟県）。釣り場として開放されているのは離岸堤だけで、4月1日から11月30日の日の出から日没までに限られ、天候などで閉鎖されることもあります。",
  },
  // 出雲崎港
  "izumozaki-kou-niigata": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県は、県が管理する漁港の防波堤を転落の危険があるとして立入禁止にしています。出雲崎漁港では例外として、出雲崎町が管理する離岸堤だけを釣り場として開放しています。開放は4月1日から11月30日まで、日の出から日没までです。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html", "https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※出雲崎漁港の防波堤は立入禁止です（新潟県）。釣り場として開放されているのは離岸堤だけで、4月1日から11月30日の日の出から日没までに限られ、天候などで閉鎖されることもあります。",
  },

  // 東京都
  // 大井ふ頭中央海浜公園
  "ooi-futo-chuo6": {
    fishingBan: {
      scope: "partial",
      reason: "公園の管理者は、京浜運河沿いでの釣りを認めていますが、「夕やけなぎさ」の柵から北側（管理事務所側）は干潟保全地区のため、立入りも釣りも禁止しています。投げ釣りとまき餌も禁止です。ルアー釣りも禁止だと、2021年の観光サイトが伝えています。",
      sourceUrls: ["https://seaside-park.jp/park_nagisa/", "https://seaside-park.jp/park_nagisa/question_nagisa/", "https://kids.rurubu.jp/article/68824/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※「夕やけなぎさ」の柵から北側（管理事務所側）は、立入りも釣りも禁止です。京浜運河沿いでは釣りができますが、投げ釣りとまき餌は禁止です（公園の案内）。",
  },
  // 城南島海浜公園
  "jonanjima-seaside-park": {
    fishingBan: {
      scope: "partial",
      reason: "公園の管理者は、釣りができる場所をお台場側（第一航路側）の「みなと広場」だけと案内しています。砂浜の「つばさ浜」や、そのほかの区域は釣り禁止です。東京都の海上公園の案内にも、釣りはできないとの注意書きがあります。",
      sourceUrls: ["https://seaside-park.jp/question", "https://seaside-park.jp/park_jonan/attention/", "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/guide25_01"],
      confirmedAt: CONFIRMED,
    },
    notice: "※釣りができるのは、お台場側の「みなと広場」だけです。砂浜の「つばさ浜」と、そのほかの区域は釣り禁止です（公園の案内）。",
  },
  // 東京湾奥（若洲海浜公園周辺）
  "wakasu-kaihin-add2": {
    fishingBan: {
      scope: "partial",
      reason: "東京都の海上公園ガイドは、若洲海浜公園で釣りができる場所を海釣り施設と人工磯に限り、それ以外の場所や東京ゲートブリッジ側での釣りを禁止しています。海釣り施設の利用は6時から21時まで、人工磯は終日です。",
      sourceUrls: ["https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/guide25_01", "https://www.kouwan.metro.tokyo.lg.jp/kanko/11_kaijokouen_kwakasu_202404.pdf", "https://www.excite.co.jp/news/article/FishingJapan_011732/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※釣りができるのは海釣り施設（6時から21時）と人工磯だけです。それ以外の場所と、東京ゲートブリッジ側での釣りは禁止です（東京都）。",
  },
  // 荒川河口（葛西臨海公園付近）
  "arakawa-kakou-kasai": {
    fishingBan: {
      scope: "partial",
      reason: "東京都の海上公園ガイドは、葛西臨海公園のすぐ南にある葛西海浜公園の砂浜と、そこへ渡る葛西渚橋での釣りを禁止しています。沖の「東なぎさ」は、自然を守るため一般の立入りも禁止です。荒川側の護岸を釣り禁止とする公表は見つかっていません。",
      sourceUrls: ["https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/guide25_01", "https://www.kouwan.metro.tokyo.lg.jp/kanko/10_kaijokouen_kasai_202404.pdf", "https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/27276_kasaikaihinkouen"],
      confirmedAt: CONFIRMED,
    },
    notice: "※隣の葛西海浜公園の砂浜と、葛西渚橋では釣りができません。沖の「東なぎさ」は立入禁止です（東京都）。",
  },

  // 沖縄県
  // 名護漁港（城・テラス）
  "okinawa-nago-port-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "名護漁港は釣り禁止を明示していて、釣りができるのは防波堤の外側にある広場「名護テラス」の3か所の釣り場だと、琉球新報が2019年に伝えています。それ以外の禁止区域では竿を出さないでください。",
      basis: "unofficial",
      sourceUrls: ["https://ryukyushimpo.jp/news/entry-945273.html"],
      sourceNote: "琉球新報の記事にもとづく情報です。漁港を管理する沖縄県の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※名護漁港は釣り禁止とされ、釣りができるのは防波堤の外側の「名護テラス」にある3か所の釣り場だけだと、新聞が伝えています（2019年）。最新の区域は現地の看板で確かめてください。",
  },
  // 名護漁港
  "nago-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "名護漁港は釣り禁止を明示していて、釣りができるのは防波堤の外側にある広場「名護テラス」の3か所の釣り場だと、琉球新報が2019年に伝えています。それ以外の禁止区域では竿を出さないでください。",
      basis: "unofficial",
      sourceUrls: ["https://ryukyushimpo.jp/news/entry-945273.html"],
      sourceNote: "琉球新報の記事にもとづく情報です。漁港を管理する沖縄県の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※名護漁港は釣り禁止とされ、釣りができるのは防波堤の外側の「名護テラス」にある3か所の釣り場だけだと、新聞が伝えています（2019年）。最新の区域は現地の看板で確かめてください。",
  },
  // 石垣島名蔵湾
  "ishigaki-nagura-bay": {
    fishingBan: {
      scope: "partial",
      reason: "沖縄県は名蔵湾の北西側、崎枝の屋良部から大崎にかけての海を「名蔵保護水面」に指定し、すべての水産動植物をとることを一年じゅう禁止しています。魚も含まれるため、この区域では釣りもできません。湾のほかの場所は、この指定の区域外です。",
      sourceUrls: ["https://www.pref.okinawa.jp/shigoto/suisangyo/1011050/1011225.html", "https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/011/225/nagura_keikaku.pdf", "https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/011/225/hogosuimennituite.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※名蔵湾の北西側、崎枝の屋良部から大崎にかけての「名蔵保護水面」では、魚を含むすべての水産動植物をとることが一年じゅう禁止で、釣りもできません（沖縄県）。湾内のほかの場所は、この指定の区域外です。",
  },
  // 西崎漁港
  "nishizaki-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "糸満の沖にある西崎一文字（沖の防波堤）は、渡船が禁止になり渡れなくなったと、琉球新報の釣り記事が伝えています。港内の糸満釣り筏は、2025年7月の時点で釣りに使われています。",
      basis: "unofficial",
      sourceUrls: ["https://ryukyushimpo.jp/news/entry-4479916.html", "https://ryukyushimpo.jp/economics/entry-3501322.html"],
      sourceNote: "琉球新報の釣り記事にある、西崎一文字への渡船が禁止になったという記述です。漁港の管理者による公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    notice: "※沖の西崎一文字（沖堤防）は渡船が禁止になり、渡って釣ることはできないとの情報があります。港内でも現地の立入禁止の表示に従ってください。",
  },
  // 読谷漁港
  "yomitan-port": {
    fishingBan: {
      scope: "full",
      reason: "港の入り口のゲートに読谷村漁協の「釣り禁止」の看板が立っていると、琉球新報が伝えています。看板は10年以上前からあり、ごみや盗難の被害が増えたため、2017年ごろに数を増やしたとされています。",
      basis: "unofficial",
      sourceUrls: ["https://ryukyushimpo.jp/news/entry-945273.html"],
      sourceNote: "琉球新報の2019年の記事にある、都屋漁港（読谷漁港）の釣り禁止看板の情報です。漁協や村による公式の公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    description: "沖縄県読谷村の都屋にある漁港で、読谷村漁協の競り市場や直売店、食堂があります。港の入り口のゲートに漁協の「釣り禁止」の看板が立っていると報じられており、この港は釣り禁止との情報があります。竿を出さず、漁協や現地の表示に従ってください。",
  },
  // 那覇一文字
  "naha-ichimonji": {
    fishingBan: {
      scope: "full",
      reason: "那覇一文字は管理者が立入禁止とする沖の防波堤です。法改正で渡船が2024年10月から止まり、渡って釣ることができなくなったと、琉球新報と沖縄タイムスが伝えています。再開を求める動きはありますが、2026年11月の時点で再開の報道はありません。",
      basis: "unofficial",
      sourceUrls: ["https://ryukyushimpo.jp/economics/entry-3501322.html", "https://ryukyushimpo.jp/national/entry-5172768.html", "https://www.okinawatimes.co.jp/articles/-/1454580"],
      sourceNote: "琉球新報と沖縄タイムスの報道です。那覇港管理組合による公式の公表は、ページを開いて確かめられていません",
      confirmedAt: CONFIRMED,
    },
    description: "那覇港の沖にある防波堤で、以前は渡船で渡る釣り場として知られていました。管理者が立入禁止としている場所で、遊漁船のルールが変わったため2024年10月から渡船が止まり、現在は渡って釣りはできません。再開を求める実験や話し合いが続いていますが、再開は決まっていないと報じられています。",
  },
  // 糸満漁港（西崎町）
  "okinawa-itoman-port-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "沖の西崎一文字への渡船は禁止になったと、琉球新報の釣り記事が伝えています。以前のように渡し船で沖堤防へ渡って釣ることはできません。港内の糸満釣り筏は、2025年7月の時点で釣りに使われています。",
      basis: "unofficial",
      sourceUrls: ["https://ryukyushimpo.jp/news/entry-4479916.html", "https://ryukyushimpo.jp/economics/entry-3501322.html"],
      sourceNote: "琉球新報の釣り記事にある、西崎一文字への渡船が禁止になったという記述です。漁港の管理者による公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    notice: "※沖の西崎一文字（沖堤防）への渡し船は禁止になり、渡って釣ることはできないとの情報があります。港内でも現地の立入禁止の表示に従ってください。",
  },

  // 神奈川県
  // 油壷
  "aburatsubo6": {
    fishingBan: {
      scope: "partial",
      reason: "油壺の荒井浜海水浴場では、夏の開設期間中は釣りが禁止事項に入っていると、レジャー情報サイトが伝えています。2026年の開設期間は7月17日から8月31日までと案内されていました。磯全体を釣り禁止とする案内は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://summer.walkerplus.com/odekake/detail/ar0314s12824/data.html"],
      sourceNote: "ウォーカープラスの海水浴場案内の情報です。三浦市の海水浴場ルールには釣りの禁止が見当たらず、公式の公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    notice: "※荒井浜海水浴場は、夏の開設期間中（2026年は7月17日から8月31日）は釣り禁止との情報があります。磯を含むほかの場所でも、現地の表示に従ってください。",
  },
  // 三崎港
  "misaki-fishing-port": {
    fishingBan: {
      scope: "partial",
      reason: "三崎港では、旧魚市場、白灯台堤防の周辺、通り矢堤防が釣り禁止・立入禁止で、北条湾の奥も船の周りは釣り禁止だと、釣りサイトが伝えています。花暮岸壁などは釣り場として紹介されています。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/894/2", "https://tsurihack.com/894"],
      sourceNote: "釣りサイトTSURI HACKの情報です。管理者の神奈川県東部漁港事務所のページには釣りの案内がなく、公式の公表は未確認です",
      confirmedAt: CONFIRMED,
    },
    notice: "※旧魚市場、白灯台堤防の周辺、通り矢堤防と、北条湾の奥の船の周りは、釣り禁止との情報があります。それ以外の岸壁でも、現地の表示と漁業関係者の案内に従ってください。",
  },
  // 天神島
  "tenjin-jima": {
    fishingBan: {
      scope: "full",
      reason: "天神島は横須賀市の天神島臨海自然教育園で、漁業権のない人が釣り竿やモリ、網などを持って入園することを、市が禁止しています。遊泳や無許可の採集も禁止で、沖の笠島には許可なく上陸できません。",
      sourceUrls: ["https://www.city.yokosuka.kanagawa.jp/8161/sisetu/fc00000399.html", "https://www.museum.yokosuka.kanagawa.jp/satellite-facilities/tenjin"],
      confirmedAt: CONFIRMED,
    },
    description: "横須賀市佐島にある天神島臨海自然教育園の磯です。島と周りの海は県の天然記念物などに指定され、ハマユウや磯の生き物を観察できます。園では漁業権のない人が釣り竿や網を持って入ることを禁止しているため、釣りはできません。沖の笠島にも許可なく上陸できません。",
  },
  // 平塚新港（ひらつかタマ三郎漁港）
  "hiratsuka-shinko": {
    fishingBan: {
      scope: "partial",
      reason: "平塚市は新港の中央桟橋と荷捌き所前を、2026年7月1日から釣り禁止にしています。東岸壁と南岸壁では釣りができますが、開放は7時から17時までで、時間外の釣りと立ち入りはできません。防波堤や消波ブロックの上にも入れません。",
      sourceUrls: ["https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00725.html", "https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00573.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※中央桟橋と荷捌き所前は釣り禁止、防波堤と消波ブロックは立入禁止です。東岸壁と南岸壁では、7時から17時まで釣りができます。平塚市の漁港で、8月から12月はタチウオ、春から秋はアジやサバのサビキ釣り、キスの投げ釣りが楽しめます。17時までに釣りを終えて退出してください。駐車場とトイレがあり、近くに釣具店もあります。",
  },
  // 湘南江の島堤防
  "shonan-enoshima-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "江の島ヨットハーバーの公式の利用案内が、ハーバー内での釣りを禁止しています。外側の湘南大堤防は、釣りサイトで釣り場として紹介されています。",
      sourceUrls: ["https://www.riviera.co.jp/area/enoshima/guide/", "https://www.s-n-p.jp/global-data/20220123103633738.pdf", "https://tsurihack.com/1162/2"],
      confirmedAt: CONFIRMED,
    },
    notice: "※江の島ヨットハーバーの中は釣り禁止です。釣りは外側の湘南大堤防で行い、現地の立入禁止の表示に従ってください。",
  },
  // 江の島
  "enoshima6": {
    fishingBan: {
      scope: "partial",
      reason: "江の島の湘南港にあるヨットハーバーの中では、公式の利用案内で釣りが禁止されています。島全体を釣り禁止とする案内は見つかっていません。湘南大堤防や北緑地の岸壁は、釣りサイトで釣り場として紹介されています。",
      sourceUrls: ["https://www.riviera.co.jp/area/enoshima/guide/", "https://www.s-n-p.jp/global-data/20220123103633738.pdf", "https://tsurihack.com/1162/2"],
      confirmedAt: CONFIRMED,
    },
    notice: "※島の東側にある江の島ヨットハーバーの中は釣り禁止です。磯や堤防でも、現地の立入禁止の表示に従ってください。",
  },
  // 平塚新港
  "hiratsuka-shinko6": {
    fishingBan: {
      scope: "partial",
      reason: "平塚市は新港の中央桟橋と荷捌き所前を、2026年7月1日から釣り禁止にしています。東岸壁と南岸壁では釣りができますが、開放は7時から17時までで、時間外の釣りと立ち入りはできません。防波堤や消波ブロックの上にも入れません。",
      sourceUrls: ["https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00725.html", "https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00573.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※中央桟橋と荷捌き所前は釣り禁止、防波堤と消波ブロックは立入禁止です。東岸壁と南岸壁では、7時から17時まで釣りができます。",
  },
  // 鶴見川河口
  "tsurumigawa-kakko6": {
    fishingBan: {
      scope: "partial",
      reason: "横浜市は、市の海づり施設を除き、ふ頭と防波堤での釣りを禁止しています。河口の近くの大黒ふ頭などもふ頭にあたります。鶴見川の河川の護岸を釣り禁止とする案内は見つかっていません。",
      sourceUrls: ["https://www.city.yokohama.lg.jp/kanko-bunka/minato/taikan/asobu/spot/umizuri.html", "https://www.city.yokohama.lg.jp/city-info/yokohamashi/yokohamako/kkihon/kikikanri/seigen.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※横浜港のふ頭と防波堤は、市の海づり施設を除いて釣り禁止です。河口の護岸でも、立入禁止の表示がある場所には入らないでください。",
  },
  // 湘南港（江の島ヨットハーバー）
  "shonan-kou-enoshima-yacht-a12": {
    fishingBan: {
      scope: "partial",
      reason: "江の島ヨットハーバーの公式の利用案内が、ハーバー内での釣りを禁止しています。釣りができるのはハーバーの外で、湘南大堤防や北緑地の岸壁が、釣りサイトで釣り場として紹介されています。",
      sourceUrls: ["https://www.riviera.co.jp/area/enoshima/guide/", "https://www.s-n-p.jp/global-data/20220123103633738.pdf", "https://tsurihack.com/1162/2"],
      confirmedAt: CONFIRMED,
    },
    notice: "※ヨットハーバーの中は釣り禁止です。釣りをするなら、ハーバーの外の湘南大堤防や北緑地の岸壁を選び、現地の表示に従ってください。",
  },
  // 大磯港
  "oiso-fishing-port": {
    fishingBan: {
      scope: "partial",
      reason: "大磯町の案内では、大磯港の東防波堤は立入禁止で、漁業区域内も釣り禁止です。西防波堤の港内側は釣り場として使えますが、利用時間は月ごとに決まっていて、時間外や荒天時は入れません。柵を越えることと、消波ブロックに入ることも禁止です。投げ釣り、ルアー、まき餌を禁止とする2014年の利用ルールもあります。",
      sourceUrls: ["https://www.town.oiso.kanagawa.jp/soshiki/sangyokankoubu/sangyo/tanto/oisoko/1358496911892.html", "https://www.town.oiso.kanagawa.jp/material/files/group/22/yuuhodou.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※東防波堤は立入禁止、漁業区域内は釣り禁止です。釣りは西防波堤の港内側の釣り場で、開放時間内（早い月は8時30分から16時まで）に限られます。",
  },
  // 酒匂川
  "sakawagawa-river": {
    fishingBan: {
      scope: "partial",
      reason: "酒匂川漁協の遊漁規則で、飯泉取水堰の上流120mから東海道本線の鉄橋までと、栢山頭首工の上流10mから下流85mまでなどが禁漁区域です。アユを釣れるのは、おおむね6月1日から10月14日までと12月で、河口部ではその期間もアユをとれません。",
      sourceUrls: ["https://www.pref.kanagawa.jp/docs/m2g/cnt/f417344/p431491.html", "https://www.pref.kanagawa.jp/documents/31525/20260601sakawakisoku.pdf", "https://www.pref.kanagawa.jp/documents/4140/sakawagawashiji.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※飯泉取水堰の上流120mから東海道本線の鉄橋までと、栢山頭首工の上流10mから下流85mまでは一年中釣り禁止（禁漁）です。ほかの区域は、漁協の遊漁期間と遊漁券の決まりを守れば釣りができます。",
  },

  // 福井県
  // 水晶浜海水浴場
  "suisho-hama-e8": {
    fishingBan: {
      scope: "partial",
      reason: "水晶浜海水浴場では、遊泳区域の中で遊泳以外のことをするのは禁止（磯遊びは可）と、観光サイトのるるぶが伝えています。2026年の遊泳期間は7月1日から8月31日で、この間は遊泳区域の中で釣りができません。期間外の釣りの禁止は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://rurubu.jp/andmore/spot/80017646/beach"],
      sourceNote: "観光サイト（るるぶ）の2026年版の海水浴場情報です。美浜町などの公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※海水浴の期間（2026年は7月1日から8月31日）は、遊泳区域の中での釣りはできないと観光サイトが伝えています。期間の外や区域の外は、現地の案内を確認してください。",
  },

  // 福岡県
  // 芦屋漁港堤防
  "ashiya-gyoko-teibo-fukuoka": {
    fishingBan: {
      scope: "partial",
      reason: "芦屋町の2018年の報告書では、福岡県が管理する芦屋港は全域が釣り禁止とされ、漁協が使うエリアへの立ち入りも問題になっていました。県は2026年11月22日に無料の魚釣施設を波除堤に開くと案内しています。釣りはこの施設を使い、漁協のエリアや船揚場には入らないでください。",
      sourceUrls: ["https://www.pref.fukuoka.lg.jp/contents/ashiyaboatpark.html", "https://www.town.ashiya.lg.jp/uploaded/attachment/8170.pdf", "https://www.town.ashiya.lg.jp/uploaded/attachment/5935.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※芦屋港は、町の2018年の報告書で全域が釣り禁止とされていました。釣りは、2026年11月22日開設と案内されている波除堤の魚釣施設（無料、午前9時から午後5時、火曜と年末年始休み）を利用してください。遠賀郡芦屋町の漁港で、遠賀川の河口に位置します。シーバスやヒラメ、秋はサゴシも回る海域ですが、漁港の堤防ではなく魚釣施設を使ってください。漁協が使うエリアや船揚場には入らないでください。",
  },
  // 芦屋漁港
  "ashiya-gyokou-fukuoka-w6": {
    fishingBan: {
      scope: "partial",
      reason: "芦屋町の2018年の報告書では、福岡県が管理する芦屋港は全域が釣り禁止とされ、漁協のエリアや船揚場への無断の立ち入りが問題とされていました。県は2026年11月22日に無料の魚釣施設を波除堤に開くと案内しています。港で釣るときはこの施設を利用してください。",
      sourceUrls: ["https://www.pref.fukuoka.lg.jp/contents/ashiyaboatpark.html", "https://www.town.ashiya.lg.jp/uploaded/attachment/8170.pdf", "https://www.town.ashiya.lg.jp/uploaded/attachment/5935.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※芦屋港は、町の2018年の報告書で全域が釣り禁止とされていました。釣りは、2026年11月22日開設と案内されている波除堤の魚釣施設（無料、午前9時から午後5時、火曜と年末年始休み）を利用してください。遠賀郡芦屋町の、響灘と遠賀川に挟まれた漁港です。秋は回遊魚も回る海域ですが、漁港の岸壁ではなく魚釣施設を使ってください。漁協が使うエリアや船揚場には入らないでください。",
  },
  // 小倉北区日明港
  "hiagari-kou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、岸壁や防波堤などの港湾施設での釣りを、日明海峡海釣り公園など一部の施設を除いて禁止していると答えています。日明のふ頭の岸壁もこの対象になるため、日明で釣るときは釣り公園を利用してください。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※北九州市は、岸壁や防波堤などの港湾施設での釣りを禁止しています。日明で釣りができるのは、日明海峡海釣り公園など市が認めた施設だけです。",
  },
  // 奈多漁港
  "nata-port-fukuoka": {
    fishingBan: {
      scope: "partial",
      reason: "奈多漁港の東側防波堤には釣り禁止のエリアがあり、そこで釣りをしないようにと、釣りサイトのTSURI HACKが伝えています。禁止の範囲は記事に書かれていません。福岡市の公式の案内は見つかっていないため、現地の看板に従ってください。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/1329"],
      sourceNote: "釣りサイト（TSURI HACK）の2022年の情報です。管理者の福岡市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※東側防波堤に釣り禁止のエリアがあると、釣りサイトが伝えています。範囲は分かっていないため、現地の看板を確認し、禁止の表示がある場所では釣りをしないでください。",
  },
  // 新宮漁港
  "shingu-port-fukuoka": {
    fishingBan: {
      scope: "partial",
      reason: "新宮漁港には堤防が3本あり、そのうち北側の堤防は立入禁止になっていると、釣りサイトのTSURI HACKが伝えています。ほかの堤防の禁止は書かれていません。新宮町の公式の案内は見つかっていないため、現地の看板に従ってください。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/1385"],
      sourceNote: "釣りサイト（TSURI HACK）の2022年の情報です。新宮町など管理者の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※3本ある堤防のうち、北側の堤防は立入禁止と釣りサイトが伝えています。ほかの堤防も、現地の看板を確認してから利用してください。",
  },
  // 新宮漁港堤防
  "shingu-port-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "新宮漁港の3本の堤防のうち、北側の堤防は立入禁止になっていると、釣りサイトのTSURI HACKが伝えています。残りの堤防についての禁止は書かれていません。公式の案内は見つかっていないため、立入禁止の柵や看板がある場所には入らないでください。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/1385"],
      sourceNote: "釣りサイト（TSURI HACK）の2022年の情報です。新宮町など管理者の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※3本ある堤防のうち、北側の堤防は立入禁止と釣りサイトが伝えています。ほかの堤防も、現地の看板を確認してから利用してください。",
  },
  // 芦屋港
  "ashiya-kou-fukuoka": {
    fishingBan: {
      scope: "partial",
      reason: "芦屋町の2018年の報告書では、福岡県が管理する芦屋港は全域が釣り禁止とされ、利用エリア以外での釣りを禁じるルール案も示されていました。県は2026年11月22日に、無料の魚釣施設（長さ170m）を新しい波除堤に開くと案内しています。夜間は利用できません。",
      sourceUrls: ["https://www.pref.fukuoka.lg.jp/contents/ashiyaboatpark.html", "https://www.town.ashiya.lg.jp/uploaded/attachment/8170.pdf", "https://www.town.ashiya.lg.jp/uploaded/attachment/5935.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※芦屋港は、町の2018年の報告書で全域が釣り禁止とされていました。釣りは、2026年11月22日開設と案内されている波除堤の魚釣施設（無料、午前9時から午後5時、火曜と年末年始休み）を利用してください。遠賀郡芦屋町の、遠賀川の河口に近い港です。シーバス、クロダイ、ハゼ、ヒラメなどがいる水域ですが、竿を出せるのは魚釣施設の開いている日中だけです。漁協が使うエリアや船揚場には入らないでください。JR遠賀川駅から車で約15分です。",
  },

  // 福島県
  // いわき新舞子海岸
  "iwaki-shinmaiko6": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、新舞子の砂浜につながる夏井川河口の海浜部約12haを、コアジサシの保護のため毎年5月1日から8月31日まで立入禁止にしています。河口中央から半径550m以内の海も、9月1日から翌年5月31日まで採捕が禁止です。河口から離れた砂浜での禁止は見つかっていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/16035b/kisei-natsuigawa.html", "https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※夏井川の河口付近は、5月1日から8月31日は海浜部の一部が立入禁止、9月1日から翌年5月31日は河口中央から半径550m以内の海での採捕が禁止です。釣りは河口から十分離れた砂浜で楽しんでください。",
  },
  // 小名浜港アクアマリンパーク
  "onahama-aquamarine-park6": {
    fishingBan: {
      scope: "partial",
      reason: "福島県小名浜港湾建設事務所は、小名浜港で釣りができる場所を2号ふ頭の先端部といわきサンマリーナ釣り桟橋の2か所に限っています。アクアマリンパークで釣れるのは2号ふ頭先端の開放エリアだけで、ほかの岸壁では禁止です。20m以上の投げ釣りもできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html", "https://www.pref.fukushima.lg.jp/site/infra/onahama-p.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※小名浜港で釣りができるのは、2号ふ頭の先端部といわきサンマリーナ釣り桟橋の2か所だけです。指定区域の外での釣りと、20m以上の投げ釣りは禁止されています。",
  },
  // 鮫川河口
  "samegawa-kakou6": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の漁業調整規則で、鮫川は河口に近い送電線（北茨城線の4号と5号の鉄塔の間）から下流の全域が、1年中、魚などの採捕禁止です。沼部ポンプ場の取水堰から常磐線の鮫川鉄橋までも、4月1日から11月30日まで採捕禁止です。河口中央から半径550m以内の海は、9月1日から翌年5月31日まで採捕禁止です。どれも、釣りを除く決まりはありません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html"],
      confirmedAt: "2026-12-31",
    },
    description: "いわき市の南を流れる鮫川の河口です。河口に近い送電線から下流の川の中は、1年中、釣りができません。その上流の、常磐線の鉄橋から沼部ポンプ場の堰までも、4月1日から11月30日まで禁止です。河口から半径550m以内の海は、9月1日から翌年5月31日まで釣りができません。シーバスやハゼも、この決まりの対象です。",
    limitedAccess: true,
  },
  // いわきサンマリーナ
  "iwaki-sunmarina": {
    fishingBan: {
      scope: "partial",
      reason: "福島県小名浜港湾建設事務所は、いわきサンマリーナ周辺で釣りができる場所を釣り桟橋だけに限っています。桟橋のある剣浜緑地は、10月から2月が8時30分から16時30分、5月から8月が18時30分までなど、季節で開放時間が決まっています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html", "https://www.pref.fukushima.lg.jp/sec/41400a/facilities-tsurugi.html", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※サンマリーナ周辺で釣りができるのは釣り桟橋だけで、それ以外の堤防などでは禁止です。開放は8時30分からで、終わりは季節により16時30分から18時30分です。20m以上の投げ釣りも禁止されています。いわき市のマリーナのそばにある釣り桟橋です。サビキ釣りでアジやイワシ、近くへの投げ釣りでキスやカレイが狙えます。駐車場とトイレがあります。",
  },
  // 夏井川河口
  "natsuigawa-kakou-e8": {
    fishingBan: {
      scope: "full",
      reason: NATSUI_MOUTH_REASON,
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/sec/16035b/kisei-natsuigawa.html", "https://www.pref.fukushima.lg.jp/uploaded/attachment/593039.pdf"],
      confirmedAt: "2026-12-31",
    },
    description: "いわき市を流れる夏井川の河口です。1年を通して、釣りはできません。川の中は、磐城舞子橋から下流が1年中、魚などの採捕禁止です。橋から海までの浜は、両岸とも5月1日から8月31日まで立入禁止です。河口から半径550m以内の海も、9月1日から翌年5月31日まで採捕禁止です。シーバスやハゼも、この決まりの対象です。",
  },
  // 小名浜港アクアマリン前
  "onahama-aquamarine-e8": {
    fishingBan: {
      scope: "partial",
      reason: "福島県小名浜港湾建設事務所は、小名浜港で釣りができる場所を2号ふ頭の先端部といわきサンマリーナ釣り桟橋の2か所に限っています。水族館の前の岸壁でも、先端の指定区域の外では釣りが禁止です。20m以上の投げ釣りもできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html", "https://www.pref.fukushima.lg.jp/site/infra/onahama-p.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※小名浜港で釣りができるのは、2号ふ頭の先端部といわきサンマリーナ釣り桟橋の2か所だけです。指定区域の外での釣りと、20m以上の投げ釣りは禁止されています。",
  },
  // いわき市夏井川河口左岸
  "iwaki-natsuigawa-left-a12": {
    fishingBan: {
      scope: "full",
      reason: NATSUI_MOUTH_REASON,
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/sec/16035b/kisei-natsuigawa.html", "https://www.pref.fukushima.lg.jp/uploaded/attachment/593039.pdf"],
      confirmedAt: "2026-12-31",
    },
    description: "いわき市を流れる夏井川の河口の左岸です。1年を通して、釣りはできません。川の中は、磐城舞子橋から下流が1年中、魚などの採捕禁止です。橋から海までの浜は、両岸とも5月1日から8月31日まで立入禁止です。河口から半径550m以内の海も、9月1日から翌年5月31日まで採捕禁止です。シーバスやハゼも、この決まりの対象です。",
  },
  // いわき市小名浜港2号埠頭
  "onahama-nigo-wharf-a12": {
    fishingBan: {
      scope: "partial",
      reason: "福島県小名浜港湾建設事務所は、2号ふ頭で釣りができる場所を先端部の指定区域に限り、それ以外は釣り禁止としています。2025年12月1日からは2号ふ頭の西側に関係者以外の車が入れなくなったため、釣りをする人は歩いて行く必要があります。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html", "https://www.pref.fukushima.lg.jp/sec/41400a/syaryoutaisaku.html", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※2号ふ頭で釣りができるのは先端部の指定区域だけです。西側は関係者以外の車が入れないので歩いて行ってください。20m以上の投げ釣りは禁止です。",
  },
  // いわき市鮫川河口サーフ
  "iwaki-samegawa-surf-a12": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の漁業調整規則で、鮫川の河口中央から半径550m以内の海では、9月1日から翌年5月31日まで魚などをとることが禁止されています。釣りを除く決まりはないため、この期間は河口の流れ込み周辺で竿を出せません。河口から550mより離れたサーフは、この規則の対象の外です。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※鮫川の河口中央から半径550m以内の海では、9月1日から翌年5月31日まで釣りを含む採捕が禁止です。この期間は、河口から550m以上離れたサーフを利用してください。",
  },
  // いわき市夏井川河口右岸
  "iwaki-natsuigawa-right-a13": {
    fishingBan: {
      scope: "full",
      reason: NATSUI_MOUTH_REASON,
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/sec/16035b/kisei-natsuigawa.html", "https://www.pref.fukushima.lg.jp/uploaded/attachment/593039.pdf"],
      confirmedAt: "2026-12-31",
    },
    description: "いわき市を流れる夏井川の河口の右岸です。1年を通して、釣りはできません。川の中は、磐城舞子橋から下流が1年中、魚などの採捕禁止です。橋から海までの浜は、両岸とも5月1日から8月31日まで立入禁止です。河口から半径550m以内の海も、9月1日から翌年5月31日まで採捕禁止です。シーバスやハゼも、この決まりの対象です。",
  },
  // いわき市小名浜港アクアマリン裏堤防
  "iwaki-onahama-aquamarine-back-a13": {
    fishingBan: {
      scope: "partial",
      reason: "福島県小名浜港湾建設事務所は、小名浜港で釣りができる場所を2号ふ頭の先端部といわきサンマリーナ釣り桟橋の2か所に限っています。水族館の裏手で釣れるのも、2号ふ頭先端の指定区域の中だけです。区域の外の堤防や岸壁では釣りが禁止されています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html", "https://www.pref.fukushima.lg.jp/site/infra/onahama-p.html", "https://jafmate.jp/drive/sp_20240717.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※水族館の裏手で釣りができるのは、2号ふ頭先端の指定区域の中だけです。それ以外の堤防や岸壁では釣りが禁止されているので、現地の表示を確認してください。20m以上の投げ釣りも禁止です。",
  },
  // 新田川河口
  "nittakawa-kakou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の漁業調整規則で、新田川は鮭川橋の橋脚の上流端から下流の全域が、1年中、魚などの採捕禁止です。河口中央から半径550m以内の海も、9月1日から翌年5月31日まで採捕禁止です。サケだけでなく、シーバスやハゼも対象です。漁協の遊漁規則も、新桜井橋から下流を9月20日から12月31日まで釣り禁止にしています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/uploaded/attachment/593030.pdf", "https://www.pref.fukushima.lg.jp/uploaded/attachment/770991.pdf"],
      confirmedAt: "2026-12-31",
    },
    description: "南相馬市を流れる新田川の河口です。鮭川橋から下流の川の中は、1年中、釣りができません。河口から半径550m以内の海も、9月1日から翌年5月31日まで釣りができません。シーバスやハゼも、この決まりの対象です。河口のまわりで釣りができるのは、海の6月から8月だけです。新田川のアユとヤマメは、放射性物質の検査の結果により、国が出荷を制限し、県が採捕の自粛を求めています（2026年11月13日現在）。",
    limitedAccess: true,
  },
  // 浪江町請戸川河口
  "namie-ukedo-river-a11": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の漁業調整規則で、請戸川は請戸橋の橋脚上流端から下流の全域で、魚を含む水産動植物の採捕が禁止され、期間の定めはありません。河口中央から半径550m以内の海も、9月1日から翌年5月31日まで採捕禁止です。サケに限らず、シーバスやハゼも対象です。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※請戸橋から下流の川の中は一年を通して、河口から半径550m以内の海は9月1日から翌年5月31日まで、すべての魚の採捕が禁止されています。対象外なのは、河口周辺の海の6月から8月だけです。",
  },
  // 相馬港
  "soma-port": {
    fishingBan: {
      scope: "partial",
      reason: "福島県相馬港湾建設事務所が、相馬港を関係者以外立入禁止とし、転落防止柵のある釣り用の場所などを除いて釣り禁止区域にしています。釣りができる場所は、県の「相馬港・松川浦漁港周辺釣りマップ」に釣り可能区域として示されています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※相馬港は、ふ頭や防波堤の多くが立入禁止か釣り禁止です。竿を出せるのは、釣り桟橋や海釣り公園など、県の釣りマップに載っている釣り可能区域だけです。",
  },
  // 原釜尾浜漁港
  "harakama-obama-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "福島県相馬港湾建設事務所が、松川浦漁港などで転落防止柵のある区域以外を釣り禁止区域にし、防波堤も立入禁止にしています。県の釣りマップを読んだ釣りサイトは、原釜地区の岸壁は釣り禁止、尾浜地区側の航路護岸は釣り可能と伝えています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://hama-angler.com/archives/38130"],
      confirmedAt: CONFIRMED,
    },
    notice: "※防波堤は立入禁止で、原釜地区の岸壁は釣り禁止との情報があります。釣りができる場所は、尾浜地区側の航路護岸など、県の釣りマップの釣り可能区域で確かめてください。",
  },
  // 松川浦
  "matsukawa-ura6": {
    fishingBan: {
      scope: "partial",
      reason: "福島県相馬港湾建設事務所が、松川浦の出入口にある松川浦漁港で、防波堤を立入禁止とし、転落防止柵のある区域以外を釣り禁止区域にしています。県の釣りマップは漁港の周辺が対象で、浦の内側の岸辺すべての可否は示されていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://www.pref.fukushima.lg.jp/uploaded/attachment/521107.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※松川浦漁港の防波堤は立入禁止で、漁港の岸壁には釣り禁止区域があります。漁港の周辺では県の釣りマップの釣り可能区域を使い、浦の内側では現地の看板に従ってください。",
  },
  // 相馬原釜漁港
  "soma-haranokama-e8": {
    fishingBan: {
      scope: "full",
      reason: "松川浦漁港の原釜地区の岸壁は釣り禁止区域だと、県の釣りマップを読んだ釣りサイトが伝えています。福島県相馬港湾建設事務所も、転落防止柵のある区域以外を釣り禁止区域にし、防波堤への立入りを禁じています。",
      basis: "unofficial",
      sourceUrls: ["https://hama-angler.com/archives/38130", "https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html"],
      sourceNote: "原釜地区の岸壁が禁止区域に入るという点は、県の釣りマップ（画像）を釣りサイトが読み取った情報。県の文章には地区名ごとの記載がなく、マップの色分けは自分では確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "相馬市原釜にある、松川浦漁港の原釜地区の漁港です。岸壁は釣り禁止との情報があり、防波堤にも立ち入れません。漁船の作業が優先される場所です。相馬港の周辺で釣りができる区域は、福島県相馬港湾建設事務所の釣りマップと現地の看板で確かめてください。",
  },
  // 相馬港5号埠頭
  "soma-kou-5gou-futou": {
    fishingBan: {
      scope: "partial",
      reason: "福島県相馬港湾建設事務所が、相馬港を関係者以外立入禁止とし、5号ふ頭では転落防止柵のある海釣り公園以外を釣り禁止区域にしています。新地町海釣り公園は予約制の有料施設で、日中だけ利用できると施設案内サイトが伝えています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://iko-yo.net/facilities/52881"],
      confirmedAt: CONFIRMED,
    },
    notice: "※5号ふ頭で釣りができるのは、有料で予約制の新地町海釣り公園だけです。公園の外の岸壁や防波堤は釣り禁止です。",
  },
  // 相馬港尾浜堤防
  "soma-obama-breakwater-a10": {
    fishingBan: {
      scope: "partial",
      reason: "福島県相馬港湾建設事務所が、相馬港を関係者以外立入禁止とし、防波堤への立入りも禁じています。県の釣りマップを読んだ釣りサイトは、南防波堤は根元側だけ釣り可能で先端側は立入規制、尾浜地区側の航路護岸は釣り可能と伝えています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://hama-angler.com/archives/38130"],
      confirmedAt: CONFIRMED,
    },
    notice: "※堤防の先端側は立入規制の区域で、入れません。竿を出せるのは南防波堤の根元側と尾浜地区側の航路護岸だけとの情報があるので、県の釣りマップと現地の看板で確かめてください。",
  },
  // 相馬港・松川浦
  "soma-ko-matsukawa": {
    fishingBan: {
      scope: "partial",
      reason: "福島県相馬港湾建設事務所が、相馬港を関係者以外立入禁止とし、松川浦漁港などでも転落防止柵のある区域以外を釣り禁止区域にしています。防波堤は立入禁止です。釣り可能区域は、県の釣りマップで公開されています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※防波堤やふ頭の多くは立入禁止で、松川浦漁港の岸壁にも釣り禁止区域があります。釣りができるのは、県の釣りマップにある釣り可能区域です。",
  },
  // 相馬港外堤防
  "soma-outer-breakwater-a11": {
    fishingBan: {
      scope: "full",
      reason: "相馬港の外洋に面した防波堤は、南防波堤の根元側を除いてほぼすべて立入規制区域だと、県の釣りマップを読んだ釣りサイトが伝えています。福島県相馬港湾建設事務所も、相馬港を関係者以外立入禁止としています。",
      basis: "unofficial",
      sourceUrls: ["https://hama-angler.com/archives/38130", "https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html"],
      sourceNote: "この防波堤が立入規制区域に入るという点は、県の釣りマップ（画像）を釣りサイトが読み取った情報。県の文章には防波堤ごとの記載がない",
      confirmedAt: CONFIRMED,
    },
    description: "相馬港の外洋に面した大きな防波堤です。立入規制区域に入っていて釣り禁止との情報があり、福島県も港の防波堤に入らないよう求めています。相馬港の周辺で釣りができる区域は、福島県相馬港湾建設事務所の釣りマップで確かめてください。",
  },
  // 相馬市原釜港北堤防
  "soma-harakama-north-breakwater-a13": {
    fishingBan: {
      scope: "full",
      reason: "相馬港と松川浦漁港の外側の防波堤は立入規制区域だと、県の釣りマップを読んだ釣りサイトが伝えています。福島県も港湾と漁港の防波堤は立入禁止だとし、絶対に入らないよう求めています。2022年には松川浦漁港の防波堤で釣り人の死亡事故が起きています。",
      basis: "unofficial",
      sourceUrls: ["https://hama-angler.com/archives/38130", "https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html", "https://www.pref.fukushima.lg.jp/uploaded/attachment/521107.pdf"],
      sourceNote: "北側と沖の防波堤が立入規制区域に入るという点は、県の釣りマップ（画像）を釣りサイトが読み取った情報。県の文章で北堤防を名指しした記載は未確認",
      confirmedAt: CONFIRMED,
    },
    description: "相馬市原釜の港の、外海に面した北側の堤防です。福島県は港湾と漁港の防波堤を立入禁止としていて、この堤防も釣り禁止との情報があります。過去には釣り人の転落死亡事故も起きています。釣りができる区域は、福島県相馬港湾建設事務所の釣りマップで確かめてください。",
  },
  // 相馬市原釜漁港外堤防
  "soma-harakama-outer-a12": {
    fishingBan: {
      scope: "full",
      reason: "相馬港と松川浦漁港の外側の防波堤は立入規制区域だと、県の釣りマップを読んだ釣りサイトが伝えています。福島県も港湾と漁港の防波堤は立入禁止だとし、絶対に入らないよう求めています。",
      basis: "unofficial",
      sourceUrls: ["https://hama-angler.com/archives/38130", "https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html", "https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf"],
      sourceNote: "外側の防波堤が立入規制区域に入るという点は、県の釣りマップ（画像）を釣りサイトが読み取った情報。県の文章で原釜の外堤防を名指しした記載は未確認",
      confirmedAt: CONFIRMED,
    },
    description: "相馬市原釜の漁港の、外側にある堤防です。福島県は港湾と漁港の防波堤を立入禁止としていて、この堤防も釣り禁止との情報があります。相馬港の周辺で釣りができる区域は、福島県相馬港湾建設事務所の釣りマップと現地の看板で確かめてください。",
  },

  // 秋田県
  // 秋田港土崎港湾
  "akita-tsuchizaki-wharf-a12": {
    fishingBan: {
      scope: "partial",
      reason: "秋田港の北防波堤は、昭和40年代の転落事故のあと柵が設けられ立入禁止になったと、国土交通省の秋田港湾事務所が説明しています。2020年8月からは、土日と祝日を中心に釣り場として開放されています。",
      sourceUrls: ["https://www.pa.thr.mlit.go.jp/akita/090/210701_01.pdf", "https://www.pa.thr.mlit.go.jp/akita/100/CONT000000000000006267.pdf", "https://uosoku.com/home/touhoku/akita/akitako/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※秋田港の北防波堤は、釣り場として開放される日（4月から11月の土日と祝日が中心、有料）以外は立入禁止です。ほかの岸壁でも、柵や立入禁止の看板の先には入らないでください。",
  },

  // 茨城県
  // 常陸那珂港
  "hitachinaka-kou": {
    fishingBan: {
      scope: "full",
      reason: "茨城港の常陸那珂港区では、関係者以外は港湾施設に入れず、魚釣りも禁止されていると、釣りサイトが伝えています。茨城港は原則としてほぼ全域が釣り禁止、立入禁止だとする釣りサイトもあります。",
      basis: "unofficial",
      sourceUrls: ["https://bonjourphoto.yokohama/ibaraki-fishing-prohibited-areas.html", "https://hama-angler.com/archives/34615", "https://www.pref.ibaraki.jp/doboku/ibako/hoanntaisaku.html"],
      sourceNote: "釣りサイトによる情報。県の保安対策のページは、開くと県のトップページの内容しか返らず、常陸那珂港区の釣り禁止についての公式の記述は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "ひたちなか市にある大型の港で、茨城港の常陸那珂港区に当たります。関係者以外は港湾施設に入れず、釣り禁止との情報があります。貨物船が使う岸壁では、保安のための立入制限も行われています。釣りの場所としては利用できません。",
  },
  // 波崎新港
  "hasaki-shinkou": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の鹿島港湾事務所が、波崎漁港で立入禁止の防波堤などに入った釣り人の転落事故が続いているとして、入らないよう求めています。波崎新港では沖へ伸びる東側の防波堤が立入禁止だと、釣りサイトが伝えています。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kako/tsuri.html", "https://bonjourphoto.yokohama/hasaki-gyoko-shinko.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※沖へ伸びる東側の防波堤など、立入禁止の防波堤には入れません。釣りは、柵や看板で規制されていない港内の岸壁に限ってください。",
  },
  // 鹿島灘サーフ
  "kashimanada-surf": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の河川課が、鹿島灘の海岸に並ぶ突堤（ヘッドランド）の周辺を立入禁止、遊泳禁止としています。沖へ向かう強い流れが発生するためです。突堤から離れた砂浜での釣りを禁じる案内は見つかっていません。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html", "https://www.pref.ibaraki.jp/doboku/kasen/kanri/kaiganpato.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※砂浜から沖へ伸びる突堤（ヘッドランド）とその周辺は立入禁止です。釣りは突堤から離れた砂浜でしてください。",
  },
  // 波崎漁港
  "hasaki-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の鹿島港湾事務所が、波崎漁港で立入禁止の防波堤などに入った釣り人の転落事故が続いているとして、入らないよう求めています。規制のない港内の岸壁では釣りができると、釣りサイトが伝えています。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kako/tsuri.html", "https://bonjourphoto.yokohama/hasaki-gyoko-shinko.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※門扉や看板で閉鎖された防波堤は立入禁止です。釣りは、規制されていない港内の岸壁に限り、漁船の作業を優先してください。",
  },
  // 神栖市日川浜
  "kamisu-nikkawahama6": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の河川課が、鹿島灘の海岸に並ぶ突堤（ヘッドランド）の周辺を立入禁止、遊泳禁止としています。沖へ向かう強い流れが発生するためです。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html", "https://www.pref.ibaraki.jp/doboku/kasen/kanri/kaiganpato.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※砂浜から沖へ伸びる突堤（ヘッドランド）とその周辺は立入禁止です。釣りは突堤から離れた砂浜でしてください。",
  },
  // 鹿島サーフ
  "kashima-surf-e8": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県の河川課が、鹿島灘の海岸に並ぶ突堤（ヘッドランド）の周辺を立入禁止、遊泳禁止としています。沖へ向かう強い流れが発生するためです。突堤から離れた砂浜での釣りを禁じる案内は見つかっていません。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html", "https://www.pref.ibaraki.jp/doboku/kasen/kanri/kaiganpato.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※砂浜から沖へ伸びる突堤（ヘッドランド）とその周辺は立入禁止です。釣りは突堤から離れた砂浜でしてください。",
  },

  // 長崎県
  // 男女群島
  "danjo-gunto": {
    fishingBan: {
      scope: "partial",
      reason: "男女群島は全域が国の天然記念物で、許可なく上陸できないと、日本野鳥の会や渡船の業者が案内しています。渡船での磯釣りは続いていて、釣りそのものが全面禁止だという公式の案内は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://mobile.wbsj.org/activity/conservation/habitat-conservation/iba/iba-kyusyu/iba-143_danjyogunto/", "https://www.miraisasebo.com/", "https://www.rinya.maff.go.jp/kyusyu/keikaku/hogorin/shinrin_seibutsu/dannjyogunntou.html"],
      sourceNote: "上陸に許可が必要という点は、日本野鳥の会と渡船業者のページによる情報。釣り人の上陸の可否を定めた文化庁や五島市の公表は未確認",
      confirmedAt: CONFIRMED,
    },
    notice: "※男女群島は全域が国の天然記念物で、許可なく上陸することはできないとされています。釣行は渡船の業者を通し、上陸の許可や入れる場所を必ず先に確かめてください。動植物の採取は禁止されています。",
  },

  // 青森県
  // 高瀬川河口
  "takasegawa-kakou-misawa": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省の高瀬川の河川整備計画によると、河口の右岸側（三沢市側）は米軍の射爆撃場になっているため立ち入りができません。左岸側（六ヶ所村側）は同じ資料に立入禁止の記載がありません。",
      sourceUrls: ["https://www.mlit.go.jp/river/basic_info/jigyo_keikaku/gaiyou/seibi/pdf/takase-4.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※河口の右岸側（南の三沢市側）は米軍の射爆撃場のため立ち入りできません。釣りをする場合は左岸側（北の六ヶ所村側）に限り、現地の柵や看板に従ってください。",
  },
  // 青森港堤川河口
  "aomori-tsutsumigawa-kakou6": {
    fishingBan: {
      scope: "partial",
      reason: "青森県の青森港管理所は、高潮などの危険があるとして青森港での釣りを禁止していると案内しています。岸壁や物揚場は関係者以外立入禁止で、防波堤も出入りを制限しています。堤川河口のどこまでが対象かは県のページに書かれていません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-FAQ.html", "https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-09-riyou.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※青森港の港湾施設では釣りが禁止され、岸壁や物揚場は関係者以外立入禁止です。河口の突堤や岸壁には入らず、川沿いも現地の看板で可否を確かめてください。",
  },

  // 静岡県
  // 初島堤防
  "hatsushima-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "初島の南側にあるフィッシャリーナの周辺は禁漁区間になっていると、釣りサイトのTSURI HACKが伝えています。北側の堤防が釣り禁止だとする別の釣りサイトもあります。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/738", "https://tsuriba.info/spot/76"],
      sourceNote: "釣りサイト2件の情報。熱海市、静岡県、初島の漁協による公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    notice: "※初島では、南側のフィッシャリーナ周辺が禁漁区間、北側の堤防が釣り禁止との情報があります。竿を出す前に、現地の看板や島の方に確かめてください。",
  },
  // 戸田漁港
  "heda-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "戸田港では、漁協前から製氷所前までの堤防が釣り禁止になっていると、釣りサイトのTSURI HACKが伝えています。別の釣りサイトは、漁協の周辺の岸壁は関係者以外立入禁止で、標識とバリケードがあると案内しています。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/2741", "https://fish-beginner.com/heda"],
      sourceNote: "釣りサイト2件の情報（2022年10月更新、2023年7月）。沼津市や静岡県、漁協による公式の公表は確認できていない",
      confirmedAt: "2027-01-01",
    },
    notice: "※戸田港の漁協前から製氷所前までの堤防は釣り禁止との情報があります。港内の工事で入れない場所が出ることもあるため、現地の看板に従ってください。",
  },
  // 松崎漁港
  "matsuzaki-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "松崎新港の沖へ延びる大型堤防は、マナーの悪化を受けて港を管理する静岡県が柵を設け、立入禁止が続いていると、松崎新港の釣り開放の発表資料が伝えています。開放は日時と人数を限った予約制の催しのときだけです。",
      basis: "unofficial",
      sourceUrls: ["https://prtimes.jp/main/html/rd/p/000000001.000190204.html", "https://bunshun.jp/articles/-/83083", "https://fish-beginner.com/nishiizu-matsuzaki"],
      sourceNote: "開放の発表資料、文春オンラインの記事、釣りサイトの情報。静岡県の松崎港のページには立入禁止の記載がなく、県による公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    notice: "※松崎新港の沖へ延びる大型堤防は、予約制の開放日を除いて立入禁止です。旧港の外向きの堤防も立入禁止との情報があります。柵や看板のある場所には入らないでください。",
  },
  // 富士川河口
  "fujikawa-kakou": {
    fishingBan: {
      scope: "partial",
      reason: "静岡県漁業調整規則により、富士川の東海道本線鉄橋の上流端から河口までは、毎年10月11日から11月15日まで魚などを採ることが禁止されています。富士市も、全魚種が対象で違反には罰則があると案内しています。",
      sourceUrls: ["https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/135/r6gyogyoutyousei_kisoku_kaisei.pdf", "https://www.city.fuji.shizuoka.jp/documents/4652/fujikawadeturiwosuruminasamahe.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※毎年10月11日から11月15日までは、東海道本線の鉄橋から富士川河口までの川で、釣りを含めて魚などを採ることが禁止されています。",
  },
  // 戸田港堤防
  "heda-ko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "戸田港では、漁協前から製氷所前までの堤防が釣り禁止になっていると、釣りサイトのTSURI HACKが伝えています。別の釣りサイトは、漁協の周辺の岸壁は関係者以外立入禁止で、標識とバリケードがあると案内しています。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/2741", "https://fish-beginner.com/heda"],
      sourceNote: "釣りサイト2件の情報（2022年10月更新、2023年7月）。沼津市や静岡県、漁協による公式の公表は確認できていない",
      confirmedAt: "2027-01-01",
    },
    notice: "※戸田港の漁協前から製氷所前までの堤防は釣り禁止との情報があります。港内の工事で入れない場所が出ることもあるため、現地の看板に従ってください。",
  },
  // 清水港
  "shimizu-port": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省の資料によると、清水港の日の出岸壁は国際船の保安区域で、催しの日に釣り場として開放されています。静岡市の案内でも、開放は「釣りフェスタ」の開催日です。周辺も大半が立入禁止だと、釣りサイトが伝えています。",
      sourceUrls: ["https://www.mlit.go.jp/kowan/content/002026827.pdf", "https://www.city.shizuoka.lg.jp/s2431/s004730.html", "https://fishingoody.com/shimizu-port-fishing/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※清水港の日の出ふ頭の岸壁で釣りができるのは、釣りフェスタの開催日だけです。ほかの岸壁にも立入禁止の場所があるため、柵や看板のある場所には入らないでください。",
  },
  // 由比漁港
  "yui-gyokou-shizuoka": {
    fishingBan: {
      scope: "partial",
      reason: "由比漁港の新堤防では、外海側の一段高い場所が立入禁止で、釣りができるのは港の内側だけだと、釣りサイトのTSURI HACKなどが伝えています。マナーの悪さで一時は全面禁止になり、ルールを決めて再開した経緯もあるそうです。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/2581", "https://tsurihack.com/2581/2", "https://tokyo360photo.com/yui-port-fishing"],
      sourceNote: "釣りサイト2件の情報。漁協や静岡市による公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    notice: "※新堤防の一段高くなった外海側と先端の高い部分は立入禁止との情報があります。釣りができるのは港の内側だけとされているため、現地の看板に従ってください。",
  },
  // 初島港
  "hatsushima-kou": {
    fishingBan: {
      scope: "partial",
      reason: "初島の南側にあるフィッシャリーナの周辺は禁漁区間になっていると、釣りサイトのTSURI HACKが伝えています。同じ記事では、初島港の沖側の堤防は釣り場として紹介されています。公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurihack.com/738", "https://tsuriba.info/spot/76"],
      sourceNote: "釣りサイト2件の情報。熱海市、静岡県、初島の漁協による公式の公表は確認できていない。県のページに載る初島海域のまき餌・集魚灯のルールは本文を読めなかったため、表示に入れていない",
      confirmedAt: CONFIRMED,
    },
    notice: "※島の南側のフィッシャリーナ周辺は禁漁区間との情報があります。北側の堤防を釣り禁止とする情報もあるため、現地の看板や島の方に確かめてください。",
  },
  // 松崎港
  "matsuzaki-port": {
    fishingBan: {
      scope: "partial",
      reason: "松崎新港の沖へ延びる大型堤防は、マナーの悪化を受けて港を管理する静岡県が柵を設け、立入禁止が続いていると、松崎新港の釣り開放の発表資料が伝えています。開放は日時と人数を限った予約制の催しのときだけです。",
      basis: "unofficial",
      sourceUrls: ["https://prtimes.jp/main/html/rd/p/000000001.000190204.html", "https://bunshun.jp/articles/-/83083", "https://fish-beginner.com/nishiizu-matsuzaki"],
      sourceNote: "開放の発表資料、文春オンラインの記事、釣りサイトの情報。静岡県の松崎港のページには立入禁止の記載がなく、県による公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    notice: "※松崎新港の沖へ延びる大型堤防は、予約制の開放日を除いて立入禁止です。旧港の外向きの堤防も立入禁止との情報があります。柵や看板のある場所には入らないでください。",
  },

  // 香川県
  // 高松港
  "takamatsu-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "香川県の高松港管理事務所は、船の安全確保のため、サンポート高松に魚釣りを禁止する区域を設けています。範囲は県のページの地図に示されています。フェリーなどが発着する港内は釣り禁止だと、釣りサイトも伝えています。",
      sourceUrls: ["https://www.pref.kagawa.lg.jp/takamatsukokanri/port_takamatsu/kisou2nd3rd.html", "https://pukutaku.com/4804/", "https://goofish.jp/spot/kagawa/takamatsu/sunport.php"],
      confirmedAt: CONFIRMED,
    },
    notice: "※サンポート高松には、香川県が決めた釣り禁止区域があります。釣りができるのは玉藻防波堤と階段状の護岸とされています。県のページの地図と現地の表示で範囲を確かめてください。",
  },
  // 高松港玉藻防波堤
  "takamatsu-tamamo-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "香川県の高松港管理事務所によると、赤灯台へ続く玉藻防波堤は、濃霧や強風、波浪などの注意報や警報が出ると入口のゲートが閉まり、利用できません。防波堤のあるサンポート高松には、魚釣りを禁止する区域もあります。",
      sourceUrls: ["https://www.pref.kagawa.lg.jp/takamatsukokanri/port_takamatsu/kisou2nd3rd.html", "https://pukutaku.com/4804/", "https://uosoku.com/home/sikoku/kagawa/takamatu/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※玉藻防波堤は、濃霧、強風、波浪などの注意報や警報が出るとゲートが閉まり入れません。周辺のサンポート高松には釣り禁止区域があるため、防波堤から外れて竿を出す前に県の地図を確かめてください。",
  },

  // 高知県
  // 室戸・室津港
  "murotsu-kou-kochi-w6": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省の高知港湾・空港整備事務所の資料によると、室津港の作業ヤードは普段、工事関係者以外立入禁止です。地元の釣り大会の会場として使われたことがありますが、ふだん釣りができる場所ではありません。",
      sourceUrls: ["https://www.pa.skr.mlit.go.jp/kouchi/C/pdf/r04/mr-tsuri03.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※室津港の作業ヤードの岸壁は、普段は工事関係者以外立入禁止です。ほかの場所でも、柵や立入禁止の表示がある所には入らないでください。",
  },

  // 鳥取県
  // 日野川河口
  "hinogawa-kakou-w7": {
    fishingBan: {
      scope: "partial",
      reason: "鳥取県漁業調整規則により、日野川の河口付近では毎年3月1日から5月31日まで、アユなどの遡上を守るため魚などを採ることが禁止されています。海側は、河口の両岸からそれぞれ100メートル、沖へ80メートルまでが対象です。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/305750.htm", "https://www.pref.tottori.lg.jp/305500.htm"],
      confirmedAt: CONFIRMED,
    },
    notice: "※毎年3月1日から5月31日までは、日野川の河口付近（海側は両岸から100メートル、沖へ80メートルまで）で、釣りを含めて魚などを採ることが禁止されています。川側の範囲は鳥取県の区域図で確かめてください。",
  },
  // 天神川河口
  "tenjingawa-kakou": {
    fishingBan: {
      scope: "partial",
      reason: "鳥取県漁業調整規則により、天神川の河口付近では毎年3月1日から5月31日まで、魚などを採ることが禁止されています。海側は、河口の両岸からそれぞれ100メートル、沖へ80メートルまでが対象です。天神川漁協の規則では、郡山えん堤（倉吉市）から下流の川も、11月1日から翌年1月31日まで、アユ・コイ・マス類など漁協の対象の魚の釣りが禁止です。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/305750.htm", "https://www.pref.tottori.lg.jp/305500.htm", "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf"],
      confirmedAt: "2027-01-01",
    },
    notice: "※天神川の河口付近（海側は両岸から100メートル、沖へ80メートルまで）は、毎年3月1日から5月31日まで、すべての魚の釣りが禁止です。郡山えん堤から下流の川は、11月から1月まで、アユやコイ、マス類の釣りも禁止です。川側の範囲は鳥取県の区域図で確かめてください。",
  },

  // 鹿児島県
  // 鴨池港
  "kamoike-kou": {
    fishingBan: {
      scope: "partial",
      reason: "鹿児島県は、事故防止などのため、港の岸壁を原則として関係者以外立入禁止にしています。鴨池港では堤防の付け根に立入禁止の看板があると、釣りサイトも伝えています。近くの市営の鴨池海づり公園では、決められた場所で釣りができます。",
      sourceUrls: ["https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html", "https://www.city.kagoshima.lg.jp/seisanryutu/shisetsu/kanko/017.html", "https://uosoku.com/home/kyuu/kagoshima/kamoikek/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※鹿児島港の岸壁は原則として関係者以外立入禁止です。鴨池港の岸壁や堤防には看板に従って入らず、釣りは近くの鴨池海づり公園の決められた場所でしてください。",
  },
};
