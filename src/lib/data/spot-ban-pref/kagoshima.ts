import type { PrefBanEntry } from "./types";

/** 鹿児島県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/kagoshima.md */
const CONFIRMED = "2026-12-31";

export const KAGOSHIMA_ENTRIES: Record<string, PrefBanEntry> = {
  // 指宿港
  "ibusuki-port": {
    fishingBan: {
      scope: "partial",
      reason: "指宿港の防波堤に立入禁止の看板があると、釣りサイトが2026年11月の更新で伝えています。港の全体を釣り禁止とする情報は見つからず、鹿児島県や指宿市の公式の案内も確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/kagoshima/ibusuki/"],
      sourceNote: "釣りサイト1件（2026年11月26日更新）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※指宿港の防波堤には、立入禁止の看板があるとの情報があります。防波堤には入らず、岸壁などほかの場所でも、現地の看板を確かめてください。薩摩半島南端に位置し、錦江湾の入口で魚種が豊富。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 垂水フェリー乗り場
  "tarumizu-ferry": {
    fishingBan: {
      scope: "partial",
      reason: "垂水港（垂水新港）では、港を囲む南北2本の波止がどちらも釣り禁止・立入禁止になっていると、釣りサイトが伝えています。別の釣りサイトも、下側の堤防が立入禁止としています。県や垂水市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/kagosimatarumizusinnkou.html", "https://k.turihiroba.com/turiba5/kagosimatarumizusi.html", "https://uosoku.com/home/kyuu/kagoshima/taru/"],
      sourceNote: "釣りサイト2件（日付なし、2026年12月に確認）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※垂水港（垂水新港）の南北2本の波止は、どちらも釣り禁止・立入禁止との情報があります。波止には入らず、岸壁でも港の作業を避け、現地の看板に従ってください。鹿児島県垂水市、桜島を正面に望む垂水港のフェリー乗り場周辺。鹿児島港からフェリーで約40分、東九州道国分ICから約40分。フェリー駐車場・トイレ・コンビニが揃い利便性が高い。料金は無料。",
    limitedAccess: true,
  },
  // 枕崎港
  "makurazaki-port": {
    fishingBan: {
      scope: "partial",
      reason: "枕崎漁港の東波止（一番外側の堤防）は立入禁止になっていると、釣りサイト2件が伝えています。西波止は釣りができる場所として紹介されています。枕崎市の漁港の案内には、釣りや立入禁止の説明はありません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/kagosimamakurazakisiminamikyuusyuusi.html", "https://uosoku.com/home/kyuu/kagoshima/makura/"],
      sourceNote: "釣りサイト2件（1件は2025年12月更新）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※枕崎漁港の東波止（一番外側の堤防）は、立入禁止との情報があります。この堤防には入らず、岸壁でも水揚げや漁船の作業を避け、現地の看板に従ってください。枕崎鰹節も名物。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 志布志港
  "shibushi-port": {
    fishingBan: {
      scope: "partial",
      reason: "志布志港の防波堤（南）と護岸は、国の事務所が「普段は立ち入ることのできない場所」としており、釣りができるのは申し込み制の開放日だけです。国際船の岸壁にも県の制限区域があります。沖堤防は2022年3月から立入禁止と、渡船の船長が伝えています。",
      sourceUrls: ["https://www.pa.qsr.mlit.go.jp/shibushi/shinchaku/250909_1nititurikaihouday.pdf", "https://www.pa.qsr.mlit.go.jp/shibushi/fishing/", "https://www.pref.kagoshima.jp/ah09/20130305.html", "https://ameblo.jp/masaumemaru/entry-12729105978.html", "https://books-nekoya.jp/FLD_KGSM/SBS/shibushi/shibushi-port-fishing.html"],
      sourceNote: "沖堤防は渡船の船長のブログ（2022年2月）と釣りサイト1件。港公園で釣りができるという話も釣りサイトの情報",
      confirmedAt: CONFIRMED,
    },
    description: "※志布志港の防波堤（南）と護岸は、開放日のほかは立入禁止です。沖堤防と、国際船の岸壁の制限区域にも入れません。港公園の護岸などは釣り場とされていますが、現地の看板を確かめてください。トイレ・駐車場・コンビニ完備。",
    limitedAccess: true,
  },
  // 垂水フェリー港
  "tarumizu-ferry-port": {
    fishingBan: {
      scope: "partial",
      reason: "垂水港（垂水新港）では、港を囲む南北2本の波止がどちらも釣り禁止・立入禁止になっていると、釣りサイトが伝えています。別の釣りサイトも、下側の堤防が立入禁止としています。県や垂水市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/kagosimatarumizusinnkou.html", "https://k.turihiroba.com/turiba5/kagosimatarumizusi.html", "https://uosoku.com/home/kyuu/kagoshima/taru/"],
      sourceNote: "釣りサイト2件（日付なし、2026年12月に確認）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※垂水港（垂水新港）の南北2本の波止は、どちらも釣り禁止・立入禁止との情報があります。波止には入らず、岸壁でも港の作業を避け、現地の看板に従ってください。錦江湾を挟んで桜島の対岸に位置する垂水市のフェリー港。",
    limitedAccess: true,
  },
  // 桜島フェリー港（桜島側）
  "sakurajima-ferry-port": {
    fishingBan: {
      scope: "partial",
      reason: "桜島港のフェリー発着場は鹿児島県の管理です。県は、事故防止のため港の岸壁を原則として関係者以外立入禁止にしています。港の入り口に「立入禁止・釣り禁止」の看板があるとも伝えられています。鹿児島市が管理する桜島の避難港も、釣りはできません。",
      sourceUrls: ["https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html", "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/kasenkowan/q2.html", "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/kasenkowan/q3.html", "https://k.turihiroba.com/turiba5/kagosimasakurajimakou.html"],
      sourceNote: "港の入り口の看板は釣りサイト1件（日付なし、2026年12月に確認）",
      confirmedAt: CONFIRMED,
    },
    description: "※港の岸壁は原則として関係者以外立入禁止です。桜島港の入り口に「立入禁止・釣り禁止」の看板があるとの情報もあります。釣りは近くの桜島海づり公園を利用してください。溶岩地帯が形成する複雑な海底地形に根魚が豊富。",
    limitedAccess: true,
  },
  // 奄美大島名瀬港
  "amami-naze-port": {
    fishingBan: {
      scope: "partial",
      reason: "名瀬港のフェリーの岸壁について、関係者以外の立ち入りは認められず、見送りも2020年から県が禁止していると、南海日日新聞が2023年3月に伝えています。鹿児島県も、港の岸壁は原則として関係者以外立入禁止と案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://www.nankainn.com/news/p-economy/%E3%82%82%E3%81%86%E8%A6%8B%E3%82%89%E3%82%8C%E3%81%AA%E3%81%84%E9%A2%A8%E6%99%AF%E3%81%AB%EF%BC%9F%E3%80%80%E5%B2%B8%E5%A3%81%E3%81%AE%E8%A6%8B%E9%80%81%E3%82%8A%E3%80%81%E7%B4%99%E3%83%86%E3%83%BC", "https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html"],
      sourceNote: "南海日日新聞（2023年3月26日）。名瀬港の釣りについての県の公表は確認できていない。県の案内は鹿児島港のページにある一般的な文",
      confirmedAt: CONFIRMED,
    },
    description: "※名瀬港のフェリーの岸壁は、関係者以外立入禁止との情報があります。岸壁には入らず、港のほかの場所でも、柵や看板のある所は避けて、現地の案内に従ってください。奄美群島の中心・奄美大島の名瀬港。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 谷山港
  "taniyama-port": {
    fishingBan: {
      scope: "partial",
      reason: "谷山港は鹿児島県が管理する鹿児島港の一部です。県は、事故防止のため港の岸壁を原則として関係者以外立入禁止にしており、防波堤などにも立入禁止の看板や柵を設けています。釣りサイトは、赤灯波止の手前と600m堤防に看板があると伝えています。",
      sourceUrls: ["https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html", "http://www.pref.kagoshima.jp/aa02/chiji/tayori/r01/202002.html", "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/kasenkowan/q2.html", "https://373news.com/_news/storyid/181991/", "https://k.turihiroba.com/turiba5/kagosimataniyamakou.html"],
      sourceNote: "赤灯波止・600m堤防の看板は釣りサイト1件（日付なし、2026年10月の控えで確認）",
      confirmedAt: CONFIRMED,
    },
    description: "※鹿児島港の岸壁は、原則として関係者以外立入禁止です。谷山港の赤灯波止の手前と600m堤防にも立入禁止の看板があるとの情報があります。看板や柵の先には入らないでください。鹿児島市内最大級の大規模港湾。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 加治木港
  "kajiki-port": {
    fishingBan: {
      scope: "partial",
      reason: "加治木港には「港湾関係者以外立入禁止」の看板があると、釣りサイトが伝えています。2021年には港の一部が閉鎖されたとするブログもあります。鹿児島県は、防波堤などに立入禁止の看板や柵を設けていますが、加治木港の範囲は示していません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/kagosimakajikikou.html", "https://ameblo.jp/meiri0/entry-12702541565.html", "http://www.pref.kagoshima.jp/aa02/chiji/tayori/r01/202002.html"],
      sourceNote: "釣りサイト1件（看板の写真つき、日付なし）とブログ1件（2021年10月ごろ）。加治木港についての県の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※加治木港には「港湾関係者以外立入禁止」の看板があるとの情報があります。看板や柵の先には入らず、釣ってよい場所があるかは現地の表示と県の案内で確かめてください。錦江湾の最奥部に位置する、姶良市の港湾です。",
  },
  // 長島蔵之元港
  "nagashima-kuranomoto-port": {
    fishingBan: {
      scope: "partial",
      reason: "蔵之元港の赤灯波止は立入禁止になっていると、釣りサイトが伝えています。長島では多くの漁港が原則として釣り禁止だとも書かれています。長島町や鹿児島県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba4/kagosimanagasima.html"],
      sourceNote: "釣りサイト1件（日付なし、2026年10月の控えで確認）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※蔵之元港の赤灯波止は、立入禁止との情報があります。長島の多くの漁港は原則釣り禁止ともされています。波止には入らず、現地の看板と長島町の案内を確かめてください。鹿児島県最北端の長島町にある港。天草と鹿児島を結ぶフェリーが発着する港で、黒之瀬戸の急潮が良好な漁場を形成。",
    limitedAccess: true,
  },
  // 垂水港
  "tarumizu-port": {
    fishingBan: {
      scope: "partial",
      reason: "垂水港（垂水新港）では、港を囲む南北2本の波止がどちらも釣り禁止・立入禁止になっていると、釣りサイトが伝えています。別の釣りサイトも、下側の堤防が立入禁止としています。県や垂水市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/kagosimatarumizusinnkou.html", "https://k.turihiroba.com/turiba5/kagosimatarumizusi.html", "https://uosoku.com/home/kyuu/kagoshima/taru/"],
      sourceNote: "釣りサイト2件（日付なし、2026年12月に確認）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※垂水港（垂水新港）の南北2本の波止は、どちらも釣り禁止・立入禁止との情報があります。波止には入らず、岸壁でも港の作業を避け、現地の看板に従ってください。垂水市の垂水港は桜島の対岸に位置するフェリー港。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 錦江湾・鴨池港
  "kamoike-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "鹿児島県は、事故防止などのため、港の岸壁を原則として関係者以外立入禁止にしています。鴨池港も立入禁止になっていると、釣りサイトも伝えています。近くの市営の鴨池海づり公園では、決められた場所で釣りができます。",
      sourceUrls: ["https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html", "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/kasenkowan/q2.html", "https://www.city.kagoshima.lg.jp/seisanryutu/shisetsu/kanko/017.html", "https://k.turihiroba.com/turiba5/kagosimasi.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※鹿児島港の岸壁は原則として関係者以外立入禁止です。鴨池港の岸壁や堤防には看板に従って入らず、釣りは近くの鴨池海づり公園の決められた場所でしてください。鹿児島市鴨池の港。錦江湾に面した港で、垂水行きフェリーの発着港。",
    limitedAccess: true,
  },
  // 霧島・国分港
  "kokubu-kou-kirishima-w6": {
    fishingBan: {
      scope: "partial",
      reason: "霧島市国分の国分漁港は、入り口に関係者以外立入禁止の看板があると、釣りサイトが伝えています。別の釣りサイトも、漁協が管理していて立入制限があるため、現地の掲示を確かめるよう案内しています。霧島市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/kagoshima/kokubung/", "https://books-nekoya.jp/FLD_KGSM/KRSM/kirishima-fishing.html"],
      sourceNote: "釣りサイト2件（日付なし、2026年12月に確認）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※国分漁港の入り口には、関係者以外立入禁止の看板があるとの情報があります。看板の先には入らず、釣ってよい場所があるかは現地の掲示と漁協の案内で確かめてください。霧島市国分にある、錦江湾奥の港です。湾奥のため波は比較的穏やかです。",
  },
  // 薩摩川内・川内港
  "sendai-kou-satsumasendai-w6": {
    fishingBan: {
      scope: "partial",
      reason: "川内港の国際船の岸壁には、鹿児島県が保安のため立入を制限している区域があります。このほか、南側の導流堤と、京泊埠頭の南側の岸壁の一部が立入禁止になっていると、釣りサイトが伝えています。港の全体を禁止するものではありません。",
      sourceUrls: ["https://www.pref.kagoshima.jp/ah09/20130305.html", "https://k.turihiroba.com/turiba5/kagosimasatumasenndaisi.html", "https://books-nekoya.jp/Fishing/hato/sendai_kou.html"],
      sourceNote: "導流堤と京泊埠頭は釣りサイト2件（日付なし、2026年12月に確認）",
      confirmedAt: CONFIRMED,
    },
    description: "※川内港の国際船の岸壁には、関係者以外立入禁止の制限区域があります。南側の導流堤と京泊埠頭の一部も立入禁止との情報があります。フェンスや看板の先には入らないでください。薩摩川内市の港。甑島行きフェリーの発着港でもある。",
    limitedAccess: true,
  },
  // 阿久根・阿久根港
  "akune-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "阿久根旧港の波止は立入禁止になっていると、釣りサイトが現地の写真つきで伝えています。となりの阿久根新港には、立入禁止の記述はありません。阿久根市や鹿児島県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba4/kagosimaakunesinnkou.html"],
      sourceNote: "釣りサイト1件（写真つき、日付なし、2026年12月に確認）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※阿久根旧港の波止は、立入禁止との情報があります。この波止には入らず、ほかの場所でも、現地の看板や漁船の作業を確かめてください。阿久根市の港。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 桜島・袴腰港
  "hakamakoshi-kou-sakurajima-w6": {
    fishingBan: {
      scope: "partial",
      reason: "桜島港のフェリー発着場は鹿児島県の管理です。県は、事故防止のため港の岸壁を原則として関係者以外立入禁止にしています。港の入り口に「立入禁止・釣り禁止」の看板があるとも伝えられています。鹿児島市が管理する桜島の避難港も、釣りはできません。",
      sourceUrls: ["https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html", "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/kasenkowan/q2.html", "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/kasenkowan/q3.html", "https://k.turihiroba.com/turiba5/kagosimasakurajimakou.html"],
      sourceNote: "港の入り口の看板は釣りサイト1件（日付なし、2026年12月に確認）",
      confirmedAt: CONFIRMED,
    },
    description: "※港の岸壁は原則として関係者以外立入禁止です。桜島港の入り口に「立入禁止・釣り禁止」の看板があるとの情報もあります。釣りは近くの桜島海づり公園を利用してください。鹿児島市桜島の袴腰港。活火山桜島の港で、溶岩が作り出した独特の地形。",
    limitedAccess: true,
  },
  // 南大隅・根占港
  "nejime-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "根占港（雄川の河口）の波止は、中ほどから先が立入禁止になっていると、釣りサイトが伝えています。手前や港のほかの場所を禁止する情報は見つからず、南大隅町や鹿児島県の公式の案内も確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/kagosimaminamioosumicyou.html"],
      sourceNote: "釣りサイト1件（日付なし、2026年12月の控えで確認）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※根占港の波止は、中ほどから先が立入禁止との情報があります。先端へは入らず、ほかの場所でも、現地の看板を確かめてください。肝属郡南大隅町の根占港。大隅半島南部の港で、錦江湾の入口に位置。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 大根占港
  "onejime-kou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "大根占港の波止は、東の城ヶ崎地区と西の堂之元地区のどちらも関係者以外立入禁止になっていると、釣りサイトが伝えています。錦江町や鹿児島県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/kagosimakanoyasi.html"],
      sourceNote: "釣りサイト1件（日付なし、2026年12月に確認）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※大根占港の波止は、関係者以外立入禁止との情報があります。波止には入らず、ほかの場所でも、現地の看板と錦江町・県の案内を確かめてください。錦江町の大根占港。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 枕崎港（松之尾岸壁）
  "kagoshima-makurazaki-port-bulk": {
    fishingBan: {
      scope: "partial",
      reason: "枕崎漁港の東波止（一番外側の堤防）は立入禁止になっていると、釣りサイト2件が伝えています。西波止は釣りができる場所として紹介されています。枕崎市の漁港の案内には、釣りや立入禁止の説明はありません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/kagosimamakurazakisiminamikyuusyuusi.html", "https://uosoku.com/home/kyuu/kagoshima/makura/"],
      sourceNote: "釣りサイト2件（1件は2025年12月更新）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※枕崎漁港の東波止（一番外側の堤防）は、立入禁止との情報があります。この堤防には入らず、岸壁でも水揚げや漁船の作業を避け、現地の看板に従ってください。枕崎市、カツオの水揚げで知られる南薩の大規模漁港。外洋に面し潮通しが良く魚種が豊富。",
    limitedAccess: true,
  },
  // 枕崎漁港
  "makurazaki-gyokou-a9": {
    fishingBan: {
      scope: "partial",
      reason: "枕崎漁港の東波止（一番外側の堤防）は立入禁止になっていると、釣りサイト2件が伝えています。西波止は釣りができる場所として紹介されています。枕崎市の漁港の案内には、釣りや立入禁止の説明はありません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba5/kagosimamakurazakisiminamikyuusyuusi.html", "https://uosoku.com/home/kyuu/kagoshima/makura/"],
      sourceNote: "釣りサイト2件（1件は2025年12月更新）。県・市の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※枕崎漁港の東波止（一番外側の堤防）は、立入禁止との情報があります。この堤防には入らず、岸壁でも水揚げや漁船の作業を避け、現地の看板に従ってください。カツオ水揚げ日本有数の港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 名瀬港
  "naze-kou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "名瀬港のフェリーの岸壁について、関係者以外の立ち入りは認められず、見送りも2020年から県が禁止していると、南海日日新聞が2023年3月に伝えています。鹿児島県も、港の岸壁は原則として関係者以外立入禁止と案内しています。",
      basis: "unofficial",
      sourceUrls: ["https://www.nankainn.com/news/p-economy/%E3%82%82%E3%81%86%E8%A6%8B%E3%82%89%E3%82%8C%E3%81%AA%E3%81%84%E9%A2%A8%E6%99%AF%E3%81%AB%EF%BC%9F%E3%80%80%E5%B2%B8%E5%A3%81%E3%81%AE%E8%A6%8B%E9%80%81%E3%82%8A%E3%80%81%E7%B4%99%E3%83%86%E3%83%BC", "https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html"],
      sourceNote: "南海日日新聞（2023年3月26日）。名瀬港の釣りについての県の公表は確認できていない。県の案内は鹿児島港のページにある一般的な文",
      confirmedAt: CONFIRMED,
    },
    description: "※名瀬港のフェリーの岸壁は、関係者以外立入禁止との情報があります。岸壁には入らず、港のほかの場所でも、柵や看板のある所は避けて、現地の案内に従ってください。奄美大島の中心地にある港。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 桜島フェリーターミナル護岸
  "sakurajima-ferry-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "桜島港のフェリー発着場は鹿児島県の管理です。県は、事故防止のため港の岸壁を原則として関係者以外立入禁止にしています。港の入り口に「立入禁止・釣り禁止」の看板があるとも伝えられています。鹿児島市が管理する桜島の避難港も、釣りはできません。",
      sourceUrls: ["https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html", "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/kasenkowan/q2.html", "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/kasenkowan/q3.html", "https://k.turihiroba.com/turiba5/kagosimasakurajimakou.html"],
      sourceNote: "港の入り口の看板は釣りサイト1件（日付なし、2026年12月に確認）",
      confirmedAt: CONFIRMED,
    },
    description: "※港の岸壁は原則として関係者以外立入禁止です。桜島港の入り口に「立入禁止・釣り禁止」の看板があるとの情報もあります。釣りは近くの桜島海づり公園を利用してください。桜島の玄関口にある護岸。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
};
