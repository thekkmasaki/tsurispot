import type { PrefBanEntry } from "./types";

/** 和歌山県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/wakayama.md */
const CONFIRMED = "2026-12-31";

export const WAKAYAMA_ENTRIES: Record<string, PrefBanEntry> = {
  // 串本漁港
  "kushimoto-fishing-port": {
    fishingBan: {
      scope: "partial",
      reason: "串本町観光協会のサイトにあるエギング大会の資料では、串本新港の赤い灯台がある左側の突堤と、港内のすべての浮桟橋が立入禁止とされています。港全体を釣り禁止とする案内は見つかっていません。漁港を管理する県の公表は未確認です。",
      basis: "unofficial",
      sourceUrls: ["https://kankou-kushimoto.jp/wp-content/uploads/2023/10/3de1f30ac45330154e27f22fed1a6f6a.pdf", "https://tsuriyoho.com/port/kushimoto-gyokou"],
      sourceNote: "観光協会のサイトにある釣り大会の資料（2023年10月）と釣りサイト。漁港を管理する県の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※赤灯台のある左側の突堤と、港内の浮桟橋は立入禁止とされています（観光協会の大会資料）。養殖の船が出入りする場所も避け、範囲は現地の看板で確かめてください。本州最南端の港。黒潮の恩恵で魚種が非常に豊富。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 和歌山マリーナシティ大波止
  "wakayama-marina-ohanato": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、大波止で釣りができるのは外向きの中央付近だけで、内向きの全体と、北側・南側は釣り禁止とされています。夜は23時から4時まで入口が閉じるとの記述もあります。県や施設の公式の告知は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://cat-land-fishing.jp/question/1719/", "https://fishingmax.co.jp/fishingpost/801358", "https://cat-land-fishing.jp/wakayama_ohato/"],
      sourceNote: "釣具店の記事（2020年8月）と釣りサイト（2025年2月の書き込み、2026年10月更新）。県と施設の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※釣れるのは外向きの中央付近だけで、内向きと北側・南側は釣り禁止との情報があります（公式の公表は未確認）。夜は入口が閉まることがあるので、現地の看板で確かめてください。和歌山マリーナシティの大波止。有料釣り場と無料の外側が選べる。",
    limitedAccess: true,
  },
  // 御坊・日高港
  "gobo-hidaka-port": {
    fishingBan: {
      scope: "partial",
      reason: "日高港では、第1岸壁に保安のための制限区域があり、県が立ち入りを制限していると地元紙が2025年に伝えています。2016年には塩屋の岸壁に柵を越えて入った釣り人が検挙されました。釣りサイトでは、北岸壁の半分ほどと南の防波堤も立入禁止とされます。",
      basis: "unofficial",
      sourceUrls: ["https://kisyushimbun.hatenablog.jp/entry/2025/09/08/083000", "https://hidakashimpo.co.jp/?p=27373", "https://ameblo.jp/salt-angler1990/entry-12554683070.html", "https://uosoku.com/home/kinki/kii/hidaka/"],
      sourceNote: "地元紙2紙（2025年9月、2016年11月）と釣りサイト2件。県の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※第1岸壁の保安区域は立入禁止と、地元紙が伝えています。北岸壁のフェンスの奥と南の防波堤も立入禁止との情報があります。フェンスは越えず、範囲は現地の看板で確かめてください。和歌山県中部の日高港。近くに温泉施設もある。",
    limitedAccess: true,
  },
  // 太地港
  "taiji-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、太地港では、北側の岬から外海へ伸びる赤い灯台の大きな防波堤が立入禁止です。私有地のためとする記事もあります。港の南側にある漁港の岸壁や堤防では釣りができるとされています。町や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kinki/kii/taijik/", "https://tsuriba.info/spot/1686", "https://fishing-walker.com/wakayama/wakayama-taijikou/", "https://ameblo.jp/salt-angler1990/entry-12618629644.html"],
      sourceNote: "釣りサイト4件（1件は2026年12月更新、ほかは2020年の記述）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※北側の岬から伸びる赤灯の大きな防波堤は立入禁止との情報があります（公式の公表は未確認）。釣りは南側の入れる場所だけにして、範囲は現地の看板で確かめてください。和歌山県太地町太地にある場所です。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 和歌浦漁港
  "wakaura-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、和歌浦漁港では、外側のテトラと堤防の先端にある消波ブロックが立入禁止で、ヨットハーバーの中は釣り禁止とされています。釣りは堤防の内側からになります。漁港を管理する県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurerun.com/spots/wakaura-gyoko", "https://jpcmap.com/fishing/map/wakayama/wakayamawan/wakaura"],
      sourceNote: "釣りサイト2件（うち1件は2026年11月に確認した記述）。県の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※外側のテトラと先端の消波ブロックは立入禁止、ヨットハーバー内は釣り禁止との情報があります（公式の公表は未確認）。釣りは堤防の内側だけにして、範囲は現地の看板で確かめてください。和歌山市南部に位置する歴史ある漁港。",
    limitedAccess: true,
  },
  // 御坊港日高港
  "gobo-hidaka-ko": {
    fishingBan: {
      scope: "partial",
      reason: "日高港では、第1岸壁に保安のための制限区域があり、県が立ち入りを制限していると地元紙が2025年に伝えています。2016年には塩屋の岸壁に柵を越えて入った釣り人が検挙されました。釣りサイトでは、北岸壁の半分ほどと南の防波堤も立入禁止とされます。",
      basis: "unofficial",
      sourceUrls: ["https://kisyushimbun.hatenablog.jp/entry/2025/09/08/083000", "https://hidakashimpo.co.jp/?p=27373", "https://ameblo.jp/salt-angler1990/entry-12554683070.html", "https://uosoku.com/home/kinki/kii/hidaka/"],
      sourceNote: "地元紙2紙（2025年9月、2016年11月）と釣りサイト2件。県の公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※第1岸壁の保安区域は立入禁止と、地元紙が伝えています。北岸壁のフェンスの奥と南の防波堤も立入禁止との情報があります。フェンスは越えず、範囲は現地の看板で確かめてください。日高川河口に位置する港。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 那智勝浦港
  "nachikatsuura-ko-add3": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、勝浦港では、フェリー発着場の跡、東波止、市場と水揚げの作業場所で釣りができず、東波止は立入禁止とされています。渡の島の周辺などでは釣りができるとされます。県や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurigood.com/wakayama-fishing-ban-2026/", "https://xn--nbk170jyl2b.net/wakayama/rules/"],
      sourceNote: "釣りサイト2件（2026年6月時点と10月時点のまとめ）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※東波止は立入禁止、フェリー発着場の跡と市場・水揚げの場所も釣り禁止との情報があります（公式の公表は未確認）。作業中の岸壁を避け、範囲は現地の看板で確かめてください。黒潮の恩恵を受け魚種が豊富。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 新宮港
  "shingu-ko-add3": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、新宮港の南防波堤は付け根の付近にフェンスがあり、その先は立入禁止とされています。西側の護岸などでは釣りができるとされます。大きな船が着く岸壁もあります。県や市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kinki/kii/shinguuk/", "https://tsurigood.com/wakayama-fishing-ban-2026/"],
      sourceNote: "釣りサイト2件（2026年12月更新と2026年6月時点）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※南防波堤は付け根のフェンスから先が立入禁止との情報があります（公式の公表は未確認）。船の荷役をしている岸壁も避け、範囲は現地の看板で確かめてください。熊野川河口近くに位置する新宮市の港。アクセスはJR新宮駅から車で約5分、紀勢道那智勝浦ICから約15分と良好。世界遺産・熊野速玉大社にも近く、観光と組み合わせた釣行がしやすい。",
  },
  // 勝浦港・築地
  "katsuura-kou-tsukiji": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、勝浦港では、フェリー発着場の跡、東波止、市場と水揚げの作業場所で釣りができず、東波止は立入禁止とされています。渡の島の周辺などでは釣りができるとされます。県や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurigood.com/wakayama-fishing-ban-2026/", "https://xn--nbk170jyl2b.net/wakayama/rules/"],
      sourceNote: "釣りサイト2件（2026年6月時点と10月時点のまとめ）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※東波止は立入禁止、フェリー発着場の跡と市場・水揚げの場所も釣り禁止との情報があります（公式の公表は未確認）。作業中の岸壁を避け、範囲は現地の看板で確かめてください。和歌山県東牟婁郡那智勝浦町築地にある場所です。",
    limitedAccess: true,
  },
  // 那智勝浦 勝浦港
  "nachikatsuura-ko-wakayama": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、勝浦港では、フェリー発着場の跡、東波止、市場と水揚げの作業場所で釣りができず、東波止は立入禁止とされています。渡の島の周辺などでは釣りができるとされます。県や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsurigood.com/wakayama-fishing-ban-2026/", "https://xn--nbk170jyl2b.net/wakayama/rules/"],
      sourceNote: "釣りサイト2件（2026年6月時点と10月時点のまとめ）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※東波止は立入禁止、フェリー発着場の跡と市場・水揚げの場所も釣り禁止との情報があります（公式の公表は未確認）。作業中の岸壁を避け、範囲は現地の看板で確かめてください。まぐろの水揚げで知られる勝浦港。工事や行事で入れる範囲が変わることもあります。",
    limitedAccess: true,
  },
  // 太地くじら浜
  "taiji-kujirahama-k8": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、太地港では、北側の岬から外海へ伸びる赤い灯台の大きな防波堤が立入禁止です。私有地のためとする記事もあります。港の南側にある漁港の岸壁や堤防では釣りができるとされています。町や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kinki/kii/taijik/", "https://tsuriba.info/spot/1686", "https://fishing-walker.com/wakayama/wakayama-taijikou/", "https://ameblo.jp/salt-angler1990/entry-12618629644.html"],
      sourceNote: "釣りサイト4件（1件は2026年12月更新、ほかは2020年の記述）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※北側の岬から伸びる赤灯の大きな防波堤は立入禁止との情報があります（公式の公表は未確認）。釣りは南側の入れる場所だけにして、範囲は現地の看板で確かめてください。くじらの町、太地町にある港です。禁止の範囲は変わることがあるので、最新の掲示に従ってください。",
    limitedAccess: true,
  },
  // 和歌山港
  "wakayama-kou-k8": {
    fishingBan: {
      scope: "partial",
      reason: "和歌山市は、和歌山下津港にはSOLAS条約にもとづき関係者以外の立ち入りを制限している区域があると案内しています。クルーズ客船が着く西浜岸壁と中ふ頭岸壁も、通常、一般の人は入れません。一般開放の日だけ例外があります。",
      sourceUrls: ["https://www.city.wakayama.wakayama.jp/kurashi/douro_kouen_machi/1007741/1033773/1033799/1033805.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※西浜岸壁と中ふ頭岸壁など、船が着く保安区域は関係者以外立入禁止です（和歌山市）。フェンスの先には入らないでください。範囲は和歌山下津港湾事務所か現地の看板で確かめられます。和歌山市湊にある、和歌山港の岸壁です。",
  },
  // 太地漁港
  "taiji-gyokou-a11": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、太地港では、北側の岬から外海へ伸びる赤い灯台の大きな防波堤が立入禁止です。私有地のためとする記事もあります。港の南側にある漁港の岸壁や堤防では釣りができるとされています。町や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kinki/kii/taijik/", "https://tsuriba.info/spot/1686", "https://fishing-walker.com/wakayama/wakayama-taijikou/", "https://ameblo.jp/salt-angler1990/entry-12618629644.html"],
      sourceNote: "釣りサイト4件（1件は2026年12月更新、ほかは2020年の記述）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※北側の岬から伸びる赤灯の大きな防波堤は立入禁止との情報があります（公式の公表は未確認）。釣りは南側の入れる場所だけにして、範囲は現地の看板で確かめてください。くじらの町・太地の漁港。黒潮の恩恵で魚種が豊富なエリア。",
    limitedAccess: true,
  },
  // 青岸（紀の川河口）
  "wakayama-aogishi": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、青岸では、白い灯台のある北防波堤へ続く先の部分が、工事のためゲートと看板で立入禁止になっています。手前の護岸や紀の川の河口側では釣りができるとされます。県や国の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://ms-fishing-style.com/topics/wakayama-aogishi/", "https://tsurigood.com/wakayama-fishing-ban-2026/"],
      sourceNote: "釣りサイト2件（2023年8月更新の現地確認と、2026年6月時点のまとめ）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※白灯台のある北防波堤へ続く部分は、工事のため立入禁止との情報があります（公式の公表は未確認）。ゲートの先には入らず、今の範囲は現地の看板で確かめてください。和歌山市の青岸にある護岸です。柵のない場所が多いので足元に注意してください。",
    limitedAccess: true,
  },
  // 加太港
  "kada-port-detail": {
    fishingLimit: {
      label: "港の内側への投げ釣りは禁止との情報",
      reason: "釣りサイトによると、加太の大波止では、船が通る港の内側へ向けた投げ釣りが禁止されています。清掃協力金と有料の駐車場もあります。立入禁止や釣り禁止の区画もあり、標識に従うよう案内されています。漁協や県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba.info/spot/501", "https://nekonko2.com/kada-ohato/", "https://outdoorlifelog.com/kada-fishingrules/"],
      sourceNote: "釣りサイト3件（2024年11月、2025年10月更新、2026年10月）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
  },
  // 加太大波止
  "kada-ohanato": {
    fishingLimit: {
      label: "港の内側への投げ釣りは禁止との情報",
      reason: "釣りサイトによると、加太の大波止では、船が通る港の内側へ向けた投げ釣りが禁止されています。清掃協力金と有料の駐車場もあります。立入禁止や釣り禁止の区画もあり、標識に従うよう案内されています。漁協や県の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuriba.info/spot/501", "https://nekonko2.com/kada-ohato/", "https://outdoorlifelog.com/kada-fishingrules/"],
      sourceNote: "釣りサイト3件（2024年11月、2025年10月更新、2026年10月）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
  },
  // 和歌山マリーナシティ海釣り公園
  "wakayama-marina-tsuuri-k8": {
    fishingLimit: {
      label: "午前7時〜午後5時の営業（夜釣り不可）",
      forbidden: ["night"],
      reason: "和歌山マリーナシティ釣り公園の案内では、営業は午前7時から午後5時までで、火曜日は休みです。決められた場所以外での釣りと、園内で火を使うことは禁止されています。混雑時は、場所を広く取る釣り方も控えるよう求めています。",
      sourceUrls: ["https://www.marinacity.com/tsuri/"],
      confirmedAt: CONFIRMED,
    },
    description: "和歌山市の有料海釣り公園。桟橋から安全に釣りが楽しめ、真鯛・アジ・タチウオと魚種が豊富。レンタル竿もあり手ぶらでOK。午前7時〜午後5時の営業（夜釣り不可）。決まりの範囲は、上の表示の出典と現地の看板で確かめてください。",
  },
  // 釣堀紀州
  "wakayama-hirogawa-tsuribori-kishu": {
    fishingLimit: {
      label: "まき餌は禁止",
      forbidden: ["chum"],
      reason: "釣堀紀州の公式の案内では、まき餌の使用が固く禁止され、使えるのは基本的に付けエサだけとされています。4.5メートル以上の長い竿や、いけすの中央を越える投げ込みも制限され、いけすの外や港内での釣りは禁止です。",
      sourceUrls: ["https://www.tsuribori-kishu.com/kaijyou-tsuribori-rule/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 雑賀崎シーパーク
  "wakayama-wakayama-saikazaki-seapark": {
    fishingLimit: {
      label: "ルアー釣り・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "雑賀崎シーパークの公式の案内では、まき餌、2本針、ルアー、サビキの使用が禁止されています。ワームを付けたジグヘッドも使えません。",
      sourceUrls: ["https://saikazaki-seapark.com/%E3%81%BE%E3%81%8D%E3%82%A8%E3%82%B5%E3%83%BB%EF%BC%92%E6%9C%AC%E9%87%9D%E3%83%BB%E3%83%AB%E3%82%A2%E3%83%BC%E3%83%BB%E3%82%B5%E3%83%93%E3%82%AD%E3%81%AF%E4%BD%BF%E7%94%A8%E7%A6%81%E6%AD%A2%E3%81%A7/"],
      confirmedAt: CONFIRMED,
    },
    methods: { madai: "エサ釣り(活アジなど)" },
  },
  // 海上釣堀湯浅
  "wakayama-yuasa-kaijo-tsuribori-yuasa": {
    fishingLimit: {
      label: "ルアー釣り・まき餌は禁止との情報",
      forbidden: ["lure", "chum"],
      reason: "釣り堀の紹介サイトによると、海上釣堀湯浅では、まき餌とルアー、いけすの外での釣りが禁止で、竿は一人一本とされています。施設の公式サイトでは、この決まりの文章は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://tsuribori.net/introduce/yuasa/", "https://yuasa-tsuribori.com/"],
      sourceNote: "釣り堀の紹介サイト1件（2025年8月更新、禁止事項の一覧）。施設の公式サイトでは確認できていない",
      confirmedAt: CONFIRMED,
    },
  },
};
