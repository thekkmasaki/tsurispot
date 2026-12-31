import type { PrefBanEntry } from "./types";

/** 大分県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/oita.md */
const CONFIRMED = "2026-12-31";

export const OITA_ENTRIES: Record<string, PrefBanEntry> = {
  // 別府・北浜海岸
  "kitahama-kaigan-beppu-w6": {
    fishingBan: {
      scope: "full",
      reason: "大分県は、港湾区域の中で釣りができる場所は、別府港餅ヶ浜地区の「オリアナ桟橋」だけだと案内しています。北浜は別府港海岸の地区の一つです。防波堤や護岸は、一般の人が入る前提の安全性を確保していないとしています。",
      sourceUrls: ["https://www.pref.oita.jp/soshiki/17300/anatanojinseitaisetuni.html", "https://www.pa.qsr.mlit.go.jp/beppu/port/beppuwan/", "https://www.city.beppu.oita.jp/seikatu/sumai_tosi/tosi_keikan/detail44.html"],
      confirmedAt: CONFIRMED,
    },
    description: "別府の温泉街の前にある、別府港の北浜地区の海辺です。大分県は、港湾区域の中で釣りができるのは餅ヶ浜地区の「オリアナ桟橋」だけだと案内しているため、北浜では釣りをしないでください。この桟橋は今の餅ケ浜桟橋で、開場時間の中なら釣りができますが、投げ釣りは条例で禁止されています。",
  },
  // 別府北浜護岸
  "beppu-kitahama-gogan-a10": {
    fishingBan: {
      scope: "full",
      reason: "大分県は、港湾区域の中で釣りができる場所は、別府港餅ヶ浜地区の「オリアナ桟橋」だけだと案内しています。北浜は別府港海岸の地区の一つです。防波堤や護岸は、一般の人が入る前提の安全性を確保していないとしています。",
      sourceUrls: ["https://www.pref.oita.jp/soshiki/17300/anatanojinseitaisetuni.html", "https://www.pa.qsr.mlit.go.jp/beppu/port/beppuwan/", "https://www.city.beppu.oita.jp/seikatu/sumai_tosi/tosi_keikan/detail44.html"],
      confirmedAt: CONFIRMED,
    },
    description: "別府の温泉街の前にある、別府港の北浜地区の海辺です。大分県は、港湾区域の中で釣りができるのは餅ヶ浜地区の「オリアナ桟橋」だけだと案内しているため、北浜では釣りをしないでください。この桟橋は今の餅ケ浜桟橋で、開場時間の中なら釣りができますが、投げ釣りは条例で禁止されています。",
  },
  // 別府港
  "beppu-port": {
    fishingBan: {
      scope: "partial",
      reason: "大分県は、港湾区域の中で釣りができる場所は、別府港餅ヶ浜地区の「オリアナ桟橋」（今の餅ケ浜桟橋）だけだと案内しています。防波堤や護岸は、一般の人が入る前提の安全性を確保していないとしています。",
      sourceUrls: ["https://www.pref.oita.jp/soshiki/17300/anatanojinseitaisetuni.html", "https://www.city.beppu.oita.jp/seikatu/sumai_tosi/tosi_keikan/detail44.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※別府港で釣りができるのは餅ケ浜桟橋（旧オリアナ桟橋）だけと、大分県が案内しています。ほかの岸壁や防波堤では釣りをしないでください。桟橋は開場時間が決まっていて、投げ釣りは禁止です。別府港は大分県別府市の海に面した釣り場です。豊後水道の潮通しが良く、4〜12月は朝マヅメのサビキでアジ、8〜12月は夕マヅメのテンヤでタチウオが狙えます。4〜11月はウキフカセでクロダイも本命。駐車場は1日500円の有料、トイレとコンビニあり。JR別府駅から車で約10分です。",
    limitedAccess: true,
  },
  // 別府国際観光港
  "beppu-kokusai-port": {
    fishingBan: {
      scope: "partial",
      reason: "大分県は、港湾区域の中で釣りができる場所は、別府港餅ヶ浜地区の「オリアナ桟橋」（今の餅ケ浜桟橋）だけだと案内しています。フェリーや貨物の岸壁は、港の関係者以外には大変危険だとしています。",
      sourceUrls: ["https://www.pref.oita.jp/soshiki/17300/anatanojinseitaisetuni.html", "https://www.city.beppu.oita.jp/seikatu/sumai_tosi/tosi_keikan/detail44.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※別府港で釣りができるのは餅ケ浜桟橋（旧オリアナ桟橋）だけと、大分県が案内しています。ほかの岸壁や防波堤では釣りをしないでください。桟橋は開場時間が決まっていて、投げ釣りは禁止です。春〜秋はアジやサバのサビキ釣りが好調で、夜は太刀魚狙いのアングラーも多い。",
    limitedAccess: true,
  },
  // 佐伯港
  "saiki-port": {
    fishingBan: {
      scope: "partial",
      reason: "佐伯市は、佐伯港の女島岸壁を、国際条約（SOLAS条約）に基づく立入制限エリアだと案内しています。ふだんから関係者以外は立入禁止で、車だけでなく自転車や徒歩でも入れません。",
      sourceUrls: ["https://www.city.saiki.oita.jp/kiji00310875/3_10875_49189_up_61s0qgqz.pdf", "https://www.city.saiki.oita.jp/kiji00310875/index.html", "https://uosoku.com/saiki/"],
      confirmedAt: CONFIRMED,
    },
    description: "※佐伯港の女島岸壁は、ふだんから関係者以外立入禁止です。徒歩でも入れません。港内には釣り禁止の場所もあると釣りサイトが伝えています。竿を出す前に現地の表示を確かめてください。大分県南部の港。リアス式海岸で魚種が豊富。",
    limitedAccess: true,
  },
  // 大分・西大分港
  "nishi-oita-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "西大分港では、白灯台側の堤防がホーバークラフトの運航に関わって立入禁止になっていると、大分の釣りサイトが伝えています。別のサイトも、かんたん港園から白灯台の根元までに釣り・立入禁止の場所があるとしています。",
      basis: "unofficial",
      sourceUrls: ["https://oitaturi.net/archives/288", "https://enoha-tei.com/oitakou-umituri-point/"],
      sourceNote: "釣りサイト2件（1件は日付なし、もう1件は2021年3月更新）の情報。大分県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※西大分港の白灯台側の堤防は立入禁止と、釣りサイトが伝えています。ホーバークラフトやフェリーの乗り場の周辺では竿を出さず、柵や看板の先には入らないでください。大分市の西大分港。別府湾に面した港で、JR西大分駅から徒歩圏内。",
    limitedAccess: true,
  },
  // 大分港5号地
  "oita-kou-5gouchi": {
    fishingBan: {
      scope: "partial",
      reason: "大分港5号地の西側の岸壁は関係者以外立入禁止だと、大分の釣りサイトが伝えています。国の一覧では、5号地にあたる住吉地区の1〜3号岸壁が国際ふ頭施設として承認されています。夜間は駐停車禁止の場所もあります。",
      basis: "unofficial",
      sourceUrls: ["https://oitaturi.net/archives/3175", "https://k.turihiroba.com/turiba1/ooitaooitasi.html", "https://www.mlit.go.jp/common/001370882.pdf"],
      sourceNote: "立入禁止は釣りサイト1件、夜間の駐停車禁止は釣りサイト2件（いずれも日付なし）の情報。大分県が公表した範囲の図は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※大分港5号地の西側の岸壁は、関係者以外立入禁止と伝えられています。柵や看板の先には入らないでください。夜9時半から朝4時までは駐停車禁止の場所もあります。大分市の工業地帯に隣接する港湾エリア。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 大入島漁港
  "onyujima-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "大入島の守後地区にある波止は、港の関係者以外立入禁止・釣り禁止で、2025年に大分県佐伯土木事務所の看板も置かれたと、地元の釣り団体のブログが伝えています。島のほかの場所が全面禁止という情報はありません。",
      basis: "unofficial",
      sourceUrls: ["https://ameblo.jp/exit0615/entry-12904765646.html", "https://ameblo.jp/exit0615/entry-12925794907.html"],
      sourceNote: "同じ団体のブログ2件（2025年5月ごろと8月ごろ、日付は画像の名前からの推定）の情報。大分県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※大入島の守後地区の波止は、関係者以外立入禁止・釣り禁止と伝えられています。看板のある波止には入らず、ほかの場所でも駐車や騒音に気をつけ、現地の表示に従ってください。大分県佐伯市、佐伯港の沖に浮かぶ大入島の漁港。マダイは朝マヅメが勝負どころで難易度は高めの中級者向け。港にはトイレあり。コンビニや釣具店は島内にないため、エサ・仕掛け・食料は本土側で調達しておきたい。",
    limitedAccess: true,
  },
  // 佐伯・蒲江漁港
  "kamae-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "蒲江の港では、赤灯のある防波堤の先端側が立入禁止になっていると、2つの釣りサイトが伝えています。手前にドラム缶やコーンが置かれているとされます。港全体が釣り禁止という情報や、大分県の公式の案内は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://k.turihiroba.com/turiba1/ooitasaikisikamae.html", "https://tsuriyoho.com/regulations/oita"],
      sourceNote: "釣りサイト2件（1件は2020年5月、もう1件はSNSの情報のまとめで日付なし）の情報。漁港を管理する大分県の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※蒲江の港の赤灯の防波堤は、先端側が立入禁止と釣りサイトが伝えています。コーンや看板の先には入らず、漁の作業の場所も避けてください。佐伯市蒲江の漁港。豊後水道に面した好漁場で、リアス式海岸の入り江にある。",
    limitedAccess: true,
  },
  // 臼杵・風成港
  "kazenari-kou-usuki-w6": {
    fishingBan: {
      scope: "partial",
      reason: "風成港の北側の波止は、漁業関係者以外立入禁止で釣りもできないと、2つの釣りサイトが伝えています。フェンスがあり、釣りができるのは南側の波止だけとされています。臼杵市や大分県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/ooita/kazenashi/", "https://oitaturi.net/archives/593"],
      sourceNote: "釣りサイト2件（1件は2026年11月更新、もう1件は2022年5月の口コミあり）の情報。臼杵市・大分県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※風成港の北側の波止は、漁業関係者以外立入禁止・釣り禁止と釣りサイトが伝えています。フェンスの先には入らず、南側の波止でも現地の看板を確かめてください。臼杵市の風成港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 大分・大在公共ふ頭
  "ozai-futo-w6": {
    fishingBan: {
      scope: "partial",
      reason: "大在の公共ふ頭には立入禁止の区域があると、3つの釣りサイトが伝えています。西側の岸壁や東の先端、北向きに延びるふ頭が挙がっています。国の一覧では、大在の岸壁の一部が国際ふ頭施設として承認されています。",
      basis: "unofficial",
      sourceUrls: ["https://oitaturi.net/archives/332", "https://uosoku.com/home/kyuu/ooita/oozai/", "https://k.turihiroba.com/turiba1/ooitaooitasi.html", "https://www.mlit.go.jp/common/001370882.pdf"],
      sourceNote: "立入禁止の範囲は釣りサイト3件（1件は2026年11月更新、2件は日付なし）の情報。大分県が公表した範囲の図は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※大在公共ふ頭には、西側の岸壁や東の先端など立入禁止の区域があると伝えられています。フェンスの中には入らないでください。北側は夜に門が閉まることもあるので、現地の表示を確かめてください。大分市の大在公共ふ頭。",
    limitedAccess: true,
  },
  // 津久見・落ノ浦漁港
  "ochinoura-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "落ノ浦の外側の波止は、先端部が立入禁止になっていると、2つの釣りサイトが伝えています。波止の全体や港の中まで禁止という記載はありません。津久見市や大分県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/yourah/", "https://k.turihiroba.com/turiba1/ooitatukumisi.html"],
      sourceNote: "釣りサイト2件（1件は2024年9月更新、もう1件は日付なし）の情報。津久見市・大分県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※落ノ浦の外側の波止は、先端部が立入禁止と釣りサイトが伝えています。先端には入らず、竿を出す前に現地の看板を確かめてください。津久見市の落ノ浦漁港。豊後水道に面した小さな漁港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 大分・田ノ浦ビーチ
  "tanoura-beach-oita-w6": {
    fishingBan: {
      scope: "partial",
      reason: "田ノ浦ビーチでは、中央にある人工島と、波止に囲まれた湾内での釣りが禁止だと、2つの釣りサイトが伝えています。外側の波止からは釣りができるとされています。大分市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://oitaturi.net/archives/281", "https://k.turihiroba.com/turiba1/ooitatanourabi-ti.html"],
      sourceNote: "釣りサイト2件（日付なし）の情報。大分市の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※田ノ浦ビーチの人工島と湾内（公園内）は釣り禁止と、釣りサイトが伝えています。釣りができるとされるのは外側の波止です。海水浴の時期は特に、現地の看板に従ってください。大分市の田ノ浦ビーチ。別府湾に面した人工ビーチで、整備された護岸から投げ釣りが楽しめる。キスやハゼの実績が良く、駐車場やトイレ完備。",
  },
  // 大分港・大在ふ頭
  "oita-ozai-futo-s8": {
    fishingBan: {
      scope: "partial",
      reason: "大在の公共ふ頭には立入禁止の区域があると、3つの釣りサイトが伝えています。西側の岸壁や東の先端、北向きに延びるふ頭が挙がっています。国の一覧では、大在の岸壁の一部が国際ふ頭施設として承認されています。",
      basis: "unofficial",
      sourceUrls: ["https://oitaturi.net/archives/332", "https://uosoku.com/home/kyuu/ooita/oozai/", "https://k.turihiroba.com/turiba1/ooitaooitasi.html", "https://www.mlit.go.jp/common/001370882.pdf"],
      sourceNote: "立入禁止の範囲は釣りサイト3件（1件は2026年11月更新、2件は日付なし）の情報。大分県が公表した範囲の図は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※大在公共ふ頭には、西側の岸壁や東の先端など立入禁止の区域があると伝えられています。フェンスの中には入らないでください。北側は夜に門が閉まることもあるので、現地の表示を確かめてください。大分市大在の工業ふ頭。",
    limitedAccess: true,
  },
  // 佐伯・大入島
  "saiki-oonyujima-s8": {
    fishingBan: {
      scope: "partial",
      reason: "大入島の守後地区にある波止は、港の関係者以外立入禁止・釣り禁止で、2025年に大分県佐伯土木事務所の看板も置かれたと、地元の釣り団体のブログが伝えています。島のほかの場所が全面禁止という情報はありません。",
      basis: "unofficial",
      sourceUrls: ["https://ameblo.jp/exit0615/entry-12904765646.html", "https://ameblo.jp/exit0615/entry-12925794907.html"],
      sourceNote: "同じ団体のブログ2件（2025年5月ごろと8月ごろ、日付は画像の名前からの推定）の情報。大分県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※大入島の守後地区の波止は、関係者以外立入禁止・釣り禁止と伝えられています。看板のある波止には入らず、ほかの場所でも駐車や騒音に気をつけ、現地の表示に従ってください。佐伯湾に浮かぶ大入島。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 別府・上人ヶ浜
  "beppu-shonin-ga-hama-s8": {
    fishingBan: {
      scope: "partial",
      reason: "大分県は、港湾区域の中で釣りができる場所は、別府港餅ヶ浜地区の「オリアナ桟橋」だけだと案内しています。上人ヶ浜は、国の資料で別府港海岸の地区の一つとされています。",
      sourceUrls: ["https://www.pref.oita.jp/soshiki/17300/anatanojinseitaisetuni.html", "https://www.pa.qsr.mlit.go.jp/beppu/port/beppuwan/"],
      confirmedAt: CONFIRMED,
    },
    description: "※別府港の港湾区域で釣りができるのは餅ケ浜桟橋だけと、大分県が案内しています。上人ヶ浜も別府港海岸の一部で、釣り禁止に当たる可能性があります。竿を出す前に県の港湾課か現地の表示で確かめてください。別府市の上人ヶ浜。温泉地帯の砂浜で、砂蒸し温泉の近くにある。",
    limitedAccess: true,
  },
  // 津久見・落ノ浦
  "tsukumi-ochinoura-s8": {
    fishingBan: {
      scope: "partial",
      reason: "落ノ浦の外側の波止は、先端部が立入禁止になっていると、2つの釣りサイトが伝えています。波止の全体や港の中まで禁止という記載はありません。津久見市や大分県の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/yourah/", "https://k.turihiroba.com/turiba1/ooitatukumisi.html"],
      sourceNote: "釣りサイト2件（1件は2024年9月更新、もう1件は日付なし）の情報。津久見市・大分県の公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※落ノ浦の外側の波止は、先端部が立入禁止と釣りサイトが伝えています。先端には入らず、竿を出す前に現地の看板を確かめてください。津久見市の豊後水道に面した落ノ浦。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 鶴見半島梶寄港
  "tsurumi-kajiyose-port": {
    fishingLimit: {
      label: "周辺の磯はまき餌禁止（区域あり）",
      reason: "大分海区漁業調整委員会は、佐伯市鶴見の梶寄大碆から米水津との境までと、梶寄浦の地蔵埼から丹賀浦の女郎埼までの磯で、アミやオキアミのまき餌を使う磯釣りを禁止しています。今の指示は2027年3月31日までです。",
      sourceUrls: ["https://www.pref.oita.jp/uploaded/attachment/2265596.pdf", "https://www.pref.oita.jp/soshiki/26000/04.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 津久見・四浦半島
  "tsukumi-yonoura-hanto-s8": {
    fishingLimit: {
      label: "磯のまき餌釣り禁止（区域あり）",
      reason: "大分海区漁業調整委員会は、保戸島との境から四浦の高浜の護岸の北端までの磯（沖磯を含む）で、アミやオキアミのまき餌を使う磯釣りを禁止しています。今の指示は2027年3月31日までです。まき餌を使わない釣りは対象外です。",
      sourceUrls: ["https://www.pref.oita.jp/uploaded/attachment/2265596.pdf", "https://www.pref.oita.jp/soshiki/26000/04.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 保戸島漁港
  "hotojima-gyokou-a12": {
    fishingLimit: {
      label: "まき餌は禁止、毎月第2金曜夜から1日は禁漁",
      forbidden: ["chum"],
      reason: "大分県漁協の保戸島支店は、島の周りでのまき餌釣りをすべて禁止と案内しています。毎月第2金曜の18時から土曜の18時までは禁漁で、遊びの釣りもできません。アオリイカを釣れるのは10月から1月までです。",
      sourceUrls: ["https://www.hotojima.com/single-post/%E4%BF%9D%E6%88%B8%E5%B3%B6%E3%81%A7%E9%87%A3%E3%82%8A%E3%82%92%E3%81%99%E3%82%8B%E5%89%8D%E3%81%AB%E7%9F%A5%E3%81%A3%E3%81%A6%E3%81%8A%E3%81%8F%E3%81%B9%E3%81%8D%E4%BA%8B", "https://www.pref.oita.jp/uploaded/attachment/2265596.pdf", "https://www.pref.oita.jp/soshiki/26000/04.html"],
      confirmedAt: CONFIRMED,
    },
    description: "津久見市沖の保戸島にある漁港。マグロ漁の島として名高いが、岸からもアジやメバルの良型が楽しめる離島の穴場。まき餌は禁止、毎月第2金曜夜から1日は禁漁。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
};
