import type { PrefBanEntry } from "./types";

/** 福岡県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/fukuoka.md */
const CONFIRMED = "2026-12-31";

export const FUKUOKA_ENTRIES: Record<string, PrefBanEntry> = {
  // 北九州・門司港
  "kitakyushu-moji-port": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、日明海峡海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。門司11号岸壁も、名前を挙げて釣り禁止と答えています。一方で、大里地区の物揚場は国の「釣り文化振興モデル港」の対象施設に入っており、港のすべてで禁止とは言い切れません。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf", "https://kitaqport.jp/jap/ct/safety.html", "https://www.mlit.go.jp/kowan/content/001363455.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※北九州市は、海釣り公園など一部の施設を除き、岸壁や防波堤での釣りを禁止しています。門司の1号から13号岸壁の多くは立入りも制限されています。釣りは、認められた場所だけでしてください。関門海峡に面した港で、門司港レトロの近くです。",
    limitedAccess: true,
  },
  // 門司港
  "moji-kou-w5": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、日明海峡海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。門司11号岸壁も、名前を挙げて釣り禁止と答えています。一方で、大里地区の物揚場は国の「釣り文化振興モデル港」の対象施設に入っており、港のすべてで禁止とは言い切れません。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf", "https://kitaqport.jp/jap/ct/safety.html", "https://www.mlit.go.jp/kowan/content/001363455.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※北九州市は、海釣り公園など一部の施設を除き、岸壁や防波堤での釣りを禁止しています。門司の1号から13号岸壁の多くは立入りも制限されています。釣りは、認められた場所だけでしてください。関門海峡に面した港で、門司港レトロの近くです。",
    limitedAccess: true,
  },
  // 小倉港日明護岸
  "kokura-hiagari-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、日明海峡海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。日明東2号から7号岸壁は保安上の立入制限区域で、関係者以外は入れません。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf", "https://kitaqport.jp/jap/ct/safety.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※日明の岸壁や防波堤は釣り禁止です（北九州市）。日明で釣りができるのは、日明・海峡釣り公園など市が認めた施設だけです。護岸で竿を出す前に、現地の表示を確認してください。北九州市小倉北区の、関門海峡に近い護岸です。釣りをするときは、日明・海峡釣り公園の開いている時間と料金を確かめてください。",
    limitedAccess: true,
  },
  // 門司港大里護岸
  "moji-dairi-gogan-a13": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。大里の港の岸壁もこの対象です。大里の海岸の緑地まで含むかどうかは、市の資料に書かれていません。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※北九州市は、岸壁や防波堤などの港湾施設での釣りを禁止しています。大里の海岸の緑地が対象かは確認できていません。現地の看板を見て、分からないときは市の港湾空港局に確かめてください。北九州市門司区の、関門海峡に面した護岸です。潮の流れが速い場所です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 若松運河
  "wakamatsu-unga": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。若松の岸壁もこの対象です。釣りサイトの2019年の現地調査では、運河の埋立地側に釣り禁止や立入禁止の場所があるとされています。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf", "https://kitaqport.jp/jap/ct/safety.html", "https://www.turi-search.jp/2019/02/01/%E5%8C%97%E4%B9%9D%E5%B7%9E%E5%B8%82-%E8%8B%A5%E6%9D%BE%E9%81%8B%E6%B2%B3/"],
      confirmedAt: CONFIRMED,
    },
    description: "※北九州市は、岸壁や防波堤などの港湾施設での釣りを禁止しています。運河の護岸のどこまでが対象かは公表されていません。釣り禁止や立入禁止の表示がある場所には入らないでください。北九州市若松区にある運河です。運河ではチヌやハゼなどが狙えます。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 若松運河護岸
  "wakamatsu-canal-bank": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。若松の岸壁もこの対象です。釣りサイトの2019年の現地調査では、運河の埋立地側に釣り禁止や立入禁止の場所があるとされています。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf", "https://kitaqport.jp/jap/ct/safety.html", "https://www.turi-search.jp/2019/02/01/%E5%8C%97%E4%B9%9D%E5%B7%9E%E5%B8%82-%E8%8B%A5%E6%9D%BE%E9%81%8B%E6%B2%B3/"],
      confirmedAt: CONFIRMED,
    },
    description: "※北九州市は、岸壁や防波堤などの港湾施設での釣りを禁止しています。運河の護岸のどこまでが対象かは公表されていません。釣り禁止や立入禁止の表示がある場所には入らないでください。北九州市若松区にある運河の護岸です。波が静かな場所で、ハゼやセイゴなどが狙えます。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 若松運河・洞海湾
  "wakamatsu-unga-dokai-wan": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。若松の岸壁もこの対象です。釣りサイトの2019年の現地調査では、運河の埋立地側に釣り禁止や立入禁止の場所があるとされています。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf", "https://kitaqport.jp/jap/ct/safety.html", "https://www.turi-search.jp/2019/02/01/%E5%8C%97%E4%B9%9D%E5%B7%9E%E5%B8%82-%E8%8B%A5%E6%9D%BE%E9%81%8B%E6%B2%B3/"],
      confirmedAt: CONFIRMED,
    },
    description: "※北九州市は、岸壁や防波堤などの港湾施設での釣りを禁止しています。運河の護岸のどこまでが対象かは公表されていません。釣り禁止や立入禁止の表示がある場所には入らないでください。若松運河・洞海湾は北九州の運河で、シーバスやクロダイが狙える。かつての工業地帯だが水質改善が進み、周年狙えるシーバスのルアーと春・秋のクロダイのウキフカセが本命。",
  },
  // 若松港
  "wakamatsu-port": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。若松港は北九州港の一部です。響灘南や安瀬などのふ頭には、関係者以外が入れない立入制限区域もあります。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf", "https://kitaqport.jp/jap/ct/safety.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※若松港の岸壁や防波堤は、北九州市が釣りを禁止している港湾施設に当たります。海沿いの緑地や護岸が対象かは公表されていないため、現地の表示を確認してください。北九州市若松区にある、洞海湾に面した港です。若戸大橋の近くにあります。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 田野浦海岸
  "tanoura-kaigan-fukuoka-w6": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市は、田野浦2号から7号岸壁を保安上の立入制限区域にしており、関係者以外の立入りを断っています。また、海釣り公園などを除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。",
      sourceUrls: ["https://kitaqport.jp/jap/ct/safety.html", "https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※田野浦の岸壁（2号から7号）は立入制限区域で、釣りもできません（北九州市）。フェンスやゲートの中には入らず、海岸で釣るときも現地の表示を確認してください。北九州市門司区田野浦の海岸。関門海峡の東側に位置し、潮流が速く魚影が濃い。メバリングやアジングの夜釣りが特に盛ん。",
  },
  // 脇田漁港
  "wakita-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市は、脇田漁港のそばにある「ひびき海の公園」について、脇田海釣り桟橋以外で釣りをしないよう定めています。漁港の中については、市の公式ページに釣りの決まりは見つかっていません。",
      sourceUrls: ["https://www.city.kitakyushu.lg.jp/contents/924_11370.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※漁港のそばの「ひびき海の公園」では、脇田海釣り桟橋以外の釣りが禁止です（北九州市）。漁港内にも釣り禁止の場所があるとの情報があるため、現地の表示を確認してください。若松区の響灘に面した漁港。潮流が速くアジやサバの回遊が安定。",
    limitedAccess: true,
  },
  // 博多港中央ふ頭護岸
  "hakata-chuou-futo-gogan": {
    fishingBan: {
      scope: "partial",
      reason: "福岡市は、中央ふ頭の沖浜町3番地先の岸壁などを、国際船舶・港湾保安法に基づく制限区域にしています。正当な理由なく立ち入ることはできず、本人確認や警告が行われます。",
      sourceUrls: ["https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/hoan.html", "https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/04.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※中央ふ頭の一部の岸壁（沖浜町3番地先など）は保安上の制限区域で、立入りできません（福岡市）。フェンスやゲートの中には入らず、ほかの岸壁でも現地の表示を確認してください。福岡市の博多港にあるふ頭の護岸です。入れる場所では、アジやイワシのサビキ釣り、夜はタチウオやシーバスが狙えます。",
    limitedAccess: true,
  },
  // 博多湾中央ふ頭
  "hakata-chuo-futo": {
    fishingBan: {
      scope: "partial",
      reason: "福岡市は、中央ふ頭の沖浜町3番地先の岸壁などを、国際船舶・港湾保安法に基づく制限区域にしています。正当な理由なく立ち入ることはできず、本人確認や警告が行われます。",
      sourceUrls: ["https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/hoan.html", "https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/04.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※中央ふ頭の一部の岸壁（沖浜町3番地先など）は保安上の制限区域で、立入りできません（福岡市）。フェンスやゲートの中には入らず、ほかの岸壁でも現地の表示を確認してください。福岡市の博多湾中央ふ頭は都心からアクセス抜群の釣りスポット。",
  },
  // 博多港中央ふ頭
  "hakata-chuou-futo-w6": {
    fishingBan: {
      scope: "partial",
      reason: "福岡市は、中央ふ頭の沖浜町3番地先の岸壁などを、国際船舶・港湾保安法に基づく制限区域にしています。正当な理由なく立ち入ることはできず、本人確認や警告が行われます。",
      sourceUrls: ["https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/hoan.html", "https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/04.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※中央ふ頭の一部の岸壁（沖浜町3番地先など）は保安上の制限区域で、立入りできません（福岡市）。フェンスやゲートの中には入らず、ほかの岸壁でも現地の表示を確認してください。博多港の中央ふ頭エリア。天神や中洲から近くアクセス抜群。",
  },
  // 福岡市中央ふ頭
  "fukuoka-chuo-futo-w5": {
    fishingBan: {
      scope: "partial",
      reason: "福岡市は、中央ふ頭の沖浜町3番地先の岸壁などを、国際船舶・港湾保安法に基づく制限区域にしています。正当な理由なく立ち入ることはできず、本人確認や警告が行われます。",
      sourceUrls: ["https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/hoan.html", "https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/04.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※中央ふ頭の一部の岸壁（沖浜町3番地先など）は保安上の制限区域で、立入りできません（福岡市）。フェンスやゲートの中には入らず、ほかの岸壁でも現地の表示を確認してください。博多港の中心部にある大型ふ頭。夜の常夜灯周りでのアジングが特に好調。",
  },
  // 箱崎埠頭
  "hakozaki-futou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "福岡市は、箱崎ふ頭4丁目地先、6丁目5番地先、1丁目27番・28番地先の岸壁を、国際船舶・港湾保安法に基づく制限区域にしています。正当な理由なく立ち入ることはできません。",
      sourceUrls: ["https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/hoan.html", "https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/05.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※箱崎ふ頭では、4丁目・6丁目5番・1丁目27番と28番の地先の岸壁が保安上の制限区域で、立入りできません（福岡市）。フェンスの中には入らず、荷役の妨げにならないようにしてください。福岡市東区の都市港。",
  },
  // 箱崎ふ頭護岸
  "hakozaki-futo-gogan": {
    fishingBan: {
      scope: "partial",
      reason: "福岡市は、箱崎ふ頭4丁目地先、6丁目5番地先、1丁目27番・28番地先の岸壁を、国際船舶・港湾保安法に基づく制限区域にしています。正当な理由なく立ち入ることはできません。",
      sourceUrls: ["https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/hoan.html", "https://www.city.fukuoka.lg.jp/kowan/koei/hakata-port/05.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※箱崎ふ頭では、4丁目・6丁目5番・1丁目27番と28番の地先の岸壁が保安上の制限区域で、立入りできません（福岡市）。フェンスの中には入らず、荷役の妨げにならないようにしてください。福岡市東区の、博多湾の奥にあるふ頭の護岸です。入れる場所では、アジやサバ、クロダイが狙えます。",
  },
  // 福間漁港
  "fukuma-gyokou-w5": {
    fishingBan: {
      scope: "partial",
      reason: "福津市は、福間漁港の南防波堤（長さ280m）について、港内側を釣り禁止としています。南防波堤は釣りが楽しめる場所として市が紹介していますが、釣りができるのは港の外側です。",
      sourceUrls: ["https://www.city.fukutsu.lg.jp/soshiki/nourin/suisan/sisei/sisetu/fukumagyokoukaihinnkouenn.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※福間漁港の南防波堤は、港内側が釣り禁止です（福津市）。釣りは海側で行い、ほかの波止や岸壁では現地の看板を確認してください。福津市にある玄界灘に面した漁港。エギングやサビキ釣りが盛んなポイント。",
    limitedAccess: true,
  },
  // 福間漁港堤防
  "fukuma-port-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "福津市は、福間漁港の南防波堤（長さ280m）について、港内側を釣り禁止としています。南防波堤は釣りが楽しめる場所として市が紹介していますが、釣りができるのは港の外側です。",
      sourceUrls: ["https://www.city.fukutsu.lg.jp/soshiki/nourin/suisan/sisei/sisetu/fukumagyokoukaihinnkouenn.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※福間漁港の南防波堤は、港内側が釣り禁止です（福津市）。釣りは海側で行い、ほかの波止や岸壁では現地の看板を確認してください。春から秋はクロダイのウキフカセ、9〜12月はアオリイカのエギングが本命で、夏から晩秋にかけてはイナダをショアジギングで狙える回遊魚の実績も高い。足元のサビキではアジ、夜はメバルやカサゴの穴釣り、投げではマダイやサヨリと五目釣りも楽しめる。JR福間駅から車で約5分。",
    limitedAccess: true,
  },
  // 三池港護岸
  "miike-kou-gogan-a12": {
    fishingBan: {
      scope: "partial",
      reason: "福岡県は、三池港の一部の岸壁と水域を立入制限区域に指定しています。許可を受けた人以外は出入りできず、県は釣りなどの目的で陸上・海上から立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.fukuoka.lg.jp/contents/kouwanka.html", "https://www.pref.fukuoka.lg.jp/uploaded/attachment/159819.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※三池港では、内港北岸壁、北岸壁8号、渠内4号岸壁、三井化学第二桟橋が立入制限の対象です。フェンスやゲートの中には入らず、護岸でも現地の表示を確認してください（福岡県）。大牟田市の有明海に面した護岸。世界遺産の三池港に隣接し、ハゼやチヌの釣りが干満差の大きい有明海で楽しめる。",
  },
  // 新門司マリーナ
  "shin-moji-marina-s8": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。釣りサイトによると、新門司マリーナでは波止の内側（船を係留している側）が釣り禁止で、敷地への無断の立入りもできません。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf", "https://fukuokaturi.net/archives/359", "https://www.turi-search.jp/2018/11/21/%E5%8C%97%E4%B9%9D%E5%B7%9E%E5%B8%82-%E6%96%B0%E9%96%80%E5%8F%B8%E3%83%9E%E3%83%AA%E3%83%BC%E3%83%8A/"],
      confirmedAt: CONFIRMED,
    },
    description: "※北九州市は、岸壁や防波堤などの港湾施設での釣りを禁止しています。マリーナの内側と敷地内も釣りや立入りはできません。波止の外側の扱いは、市の港湾空港局に確かめてください。北九州市門司区の、新門司港フェリーターミナルに近いマリーナです。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 新門司マリーナ堤防
  "shinmoji-marina-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "北九州市港湾空港局は、海釣り公園など一部の施設を除き、岸壁や防波堤などの港湾施設での釣りを禁止しています。釣りサイトによると、新門司マリーナでは波止の内側（船を係留している側）が釣り禁止で、敷地への無断の立入りもできません。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf", "https://fukuokaturi.net/archives/359", "https://www.turi-search.jp/2018/11/21/%E5%8C%97%E4%B9%9D%E5%B7%9E%E5%B8%82-%E6%96%B0%E9%96%80%E5%8F%B8%E3%83%9E%E3%83%AA%E3%83%BC%E3%83%8A/"],
      confirmedAt: CONFIRMED,
    },
    description: "※北九州市は、岸壁や防波堤などの港湾施設での釣りを禁止しています。マリーナの内側と敷地内も釣りや立入りはできません。波止の外側の扱いは、市の港湾空港局に確かめてください。北九州市門司区にある新門司マリーナの堤防です。外側は消波ブロックで囲まれ、足場が高い場所です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 博多埠頭護岸
  "hakata-futou-gogan-a13": {
    fishingBan: {
      scope: "partial",
      reason: "2026年9月の釣りブログによると、博多ふ頭で釣りができるのは、サンセットパークの海に面した部分など限られた場所です。福岡市の港湾管理課は、条例で釣り禁止にはしていないが、積極的に認めているわけでもないと説明しているそうです。",
      basis: "unofficial",
      sourceUrls: ["https://yumuya-brog.com/hakatahutou20260914/", "https://fukuoka-leapup.jp/city/202407.34117"],
      sourceNote: "釣りブログ（2026年9月）と地域情報サイト（2024年7月）の2つ。市の見解は記事での引用で、公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※博多ふ頭で釣りができるのはサンセットパーク内の限られた場所だけで、ほかは釣り禁止との情報があります（公式の公表は未確認）。船の乗り場や表示のある岸壁では釣りをしないでください。福岡市博多区のベイサイドエリアにある海沿いの護岸です。釣りができる場所では、シーバスやチヌが狙えます。",
    limitedAccess: true,
  },
  // 志賀島弘漁港堤防
  "shikanoshima-hiroshi-port": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトと釣りブログによると、志賀島の弘漁港は、漁港の中が釣り禁止です。釣りができるのは漁港の外側とされていますが、波が高く危険な場所です。福岡市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202407.35096", "https://fukuoka-fishing.com/entry/2025/04/15/114342"],
      sourceNote: "地域情報サイト（2024年7月、2026年2月更新）と釣りブログ（2025年4月）の2つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※弘漁港は、漁港の中が釣り禁止との情報があります（公式の公表は未確認）。港内や漁船のそばでは釣らず、外側でも現地の看板と波の状況を確認してください。福岡市東区の志賀島にある漁港の堤防です。玄界灘と博多湾の境目にあり、波をかぶることがあります。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 志賀島漁港
  "shikanoshima-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りブログの2025年4月のまとめでは、志賀島漁港はほぼ全域が釣り禁止とされています。別の釣りサイトも、立入禁止になっているようだと伝えています。漁船が停泊している付近の釣り禁止は、地域情報サイトも伝えています。福岡市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-fishing.com/entry/2025/04/15/114342", "https://fukuoka-leapup.jp/city/202407.35096", "https://uosoku.com/home/kyuu/fukuoka/sukano/"],
      sourceNote: "釣りブログ（2025年4月）、地域情報サイト（2026年2月更新）、釣りサイト（2026年11月更新）の3つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※志賀島漁港は、ほぼ全域が釣り禁止との情報があります（公式の公表は未確認）。看板や柵がある場所には入らず、漁船のそばでは釣りをしないでください。福岡市東区の志賀島にある、玄界灘に面した漁港です。志賀島は砂州で本土とつながっています。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 志賀島赤灯台波止
  "shikanoshima-akatohdai": {
    fishingBan: {
      scope: "partial",
      reason: "釣りブログの2025年4月のまとめでは、志賀島漁港はほぼ全域が釣り禁止とされています。釣具店から赤灯台も禁止になったと聞いた、という投稿もあります。漁船が停泊している付近の釣り禁止は、地域情報サイトも伝えています。福岡市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-fishing.com/entry/2025/04/15/114342", "https://fukuoka-leapup.jp/city/202407.35096"],
      sourceNote: "釣りブログ（2025年4月）、地域情報サイト（2026年2月更新）、質問サイトの投稿の3つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※志賀島漁港はほぼ全域、赤灯台の波止も釣り禁止との情報があります（公式の公表は未確認）。看板や柵がある場所には入らず、漁船のそばでは釣りをしないでください。福岡市東区の志賀島漁港にある、赤い灯台の波止です。博多湾の入口にあり、潮の流れが速い場所です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 志賀島
  "shikanoshima": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトによると、志賀島には漁船が停泊している付近などに釣り禁止の区域があり、弘漁港は港の中が釣り禁止です。釣りブログは、志賀島漁港もほぼ全域が禁止と伝えています。福岡市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202407.35096", "https://fukuoka-fishing.com/entry/2025/04/15/114342"],
      sourceNote: "地域情報サイト（2024年7月、2026年2月更新）と釣りブログ（2025年4月）の2つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※志賀島漁港と弘漁港は、港の中などが釣り禁止との情報があります（公式の公表は未確認）。砂浜の禁止は見つかっていません。漁港の岸壁では現地の看板を確認してください。志賀島は福岡市の砂浜でキス釣りやアジのサビキが楽しめる釣り場。海の中道を通るドライブも楽しめる。",
    limitedAccess: true,
  },
  // 奈多漁港堤防
  "nata-port-breakwater": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトの2025年2月の記事によると、奈多漁港の東側の高い堤防は立入禁止で、その先の堤防にはフェンスが設けられ、完全に釣り禁止となっています。福岡市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202502.47825", "https://fukuoka-fishing.com/entry/2025/04/15/114342"],
      sourceNote: "地域情報サイト（2025年2月）と釣りブログ（2025年4月）の2つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※東側の高い堤防と、フェンスの先の堤防は立入禁止・釣り禁止との情報があります（公式の公表は未確認）。フェンスの中には入らず、ほかの場所でも現地の看板に従ってください。奈多漁港はアジ・イワシ・キスが狙える、福岡市東区の玄界灘に面した釣り場。5〜11月はサビキ釣りで夕マヅメのアジ、初夏から秋はイワシやキスのちょい投げが安定して楽しめます。",
    limitedAccess: true,
  },
  // 姪浜漁港
  "meinohama-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "地元情報サイトの2025年11月の記事によると、姪浜漁港は、河口に面した港内付近が釣り禁止です。釣りブログの2025年4月のまとめでは、漁港全体が禁止とされています。福岡市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://gokant-go.sawarise.co.jp/meinohama-fishing/", "https://fukuoka-fishing.com/entry/2025/04/15/114342"],
      sourceNote: "地元情報サイト（2025年11月）と釣りブログ（2025年4月）の2つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※姪浜漁港は、港の中が釣り禁止との情報があります（公式の公表は未確認）。全体が禁止とする情報もあるため、漁港の岸壁では釣らず、周辺でも現地の看板を確認してください。福岡市西区の漁港で、能古島へのフェリーが出ています。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 姪浜漁港堤防
  "meinohama-gyoko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "地元情報サイトの2025年11月の記事によると、姪浜漁港は、河口に面した港内付近が釣り禁止です。釣りブログの2025年4月のまとめでは、漁港全体が禁止とされています。福岡市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://gokant-go.sawarise.co.jp/meinohama-fishing/", "https://fukuoka-fishing.com/entry/2025/04/15/114342"],
      sourceNote: "地元情報サイト（2025年11月）と釣りブログ（2025年4月）の2つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※姪浜漁港は、港の中が釣り禁止との情報があります（公式の公表は未確認）。全体が禁止とする情報もあるため、漁港の岸壁では釣らず、周辺でも現地の看板を確認してください。福岡市西区の漁港にある堤防で、能古島が見えます。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 唐泊漁港堤防
  "karadomari-gyoko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトによると、唐泊漁港の防波堤の先端にある赤い灯台は立入禁止です。釣りブログの2025年4月のまとめも、フェンスが設けられ一部が釣り禁止としています。福岡市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202405.29800", "https://fukuoka-fishing.com/entry/2025/04/15/114342"],
      sourceNote: "地域情報サイト（2024年5月、2026年10月更新）と釣りブログ（2025年4月）の2つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※防波堤の先端の赤灯台は立入禁止で、フェンスもあるとの情報があります（公式の公表は未確認）。フェンスの先には入らず、手前でも現地の看板を確認してください。唐泊漁港堤防（福岡市西区）の釣果と釣り方ガイド。玄界灘に面した漁港で、冬（11〜3月）の投げ釣りカレイが看板ターゲット。秋はエギングでアオリイカ、春はウキフカセでクロダイやカゴ釣りでマダイも狙える。近くの活魚料理店で食事も楽しめる。",
    limitedAccess: true,
  },
  // 神湊漁港
  "konominato-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトの2026年8月の記事によると、神湊港には釣り禁止・立入禁止の区域があります。2020年の釣りサイトの現地調査では、定期船の乗り場が釣り禁止とされていました。宗像市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202608.85803", "https://fukuoka-fishing.com/entry/2025/04/15/114342", "https://www.turi-search.jp/2020/01/30/%E5%AE%97%E5%83%8F%E5%B8%82-%E7%A5%9E%E6%B9%8A%E6%BC%81%E6%B8%AF/"],
      sourceNote: "地域情報サイト（2026年8月）、釣りブログ（2025年4月）、釣りサイト（2020年1月）の3つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※神湊港の一部に釣り禁止・立入禁止の区域があるとの情報があります（公式の公表は未確認）。渡船の乗り場や漁船のそばでは釣らず、フェンスや看板の表示に従ってください。宗像市、玄界灘に面した神湊漁港の釣り場。大島への渡船基地でもある港で、9〜12月は夕マヅメのエギングでアオリイカ、5〜11月は同じ時間帯のサビキでアジ、4〜11月は朝マヅメのフカセでクロダイが狙える。九州自動車道古賀ICから車で約25分、漁港には有料駐車場とトイレが整い、近くにコンビニもあるため長時間の釣行にも対応しやすい。渡船の発着があるので、船の通り道と係留設備の周辺では竿を出さないこと。",
  },
  // 神湊港護岸
  "konominato-kou-gogan-a13": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトの2026年8月の記事によると、神湊港には釣り禁止・立入禁止の区域があります。2020年の釣りサイトの現地調査では、定期船の乗り場が釣り禁止とされていました。宗像市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202608.85803", "https://fukuoka-fishing.com/entry/2025/04/15/114342", "https://www.turi-search.jp/2020/01/30/%E5%AE%97%E5%83%8F%E5%B8%82-%E7%A5%9E%E6%B9%8A%E6%BC%81%E6%B8%AF/"],
      sourceNote: "地域情報サイト（2026年8月）、釣りブログ（2025年4月）、釣りサイト（2020年1月）の3つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※神湊港の一部に釣り禁止・立入禁止の区域があるとの情報があります（公式の公表は未確認）。渡船の乗り場や漁船のそばでは釣らず、フェンスや看板の表示に従ってください。宗像市の神湊港は大島へのフェリー発着港。",
  },
  // 神湊漁港堤防
  "konominato-gyoko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトの2026年8月の記事によると、神湊港には釣り禁止・立入禁止の区域があります。2020年の釣りサイトの現地調査では、定期船の乗り場が釣り禁止とされていました。宗像市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202608.85803", "https://fukuoka-fishing.com/entry/2025/04/15/114342", "https://www.turi-search.jp/2020/01/30/%E5%AE%97%E5%83%8F%E5%B8%82-%E7%A5%9E%E6%B9%8A%E6%BC%81%E6%B8%AF/"],
      sourceNote: "地域情報サイト（2026年8月）、釣りブログ（2025年4月）、釣りサイト（2020年1月）の3つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※神湊港の一部に釣り禁止・立入禁止の区域があるとの情報があります（公式の公表は未確認）。渡船の乗り場や漁船のそばでは釣らず、フェンスや看板の表示に従ってください。宗像市の神湊漁港は宗像大島への定期船が発着する港。大波止からのカゴ釣りでアジが好調、内波止では投げ釣りでカレイやキスの実績が高い。世界遺産・宗像大社に近く観光と合わせた釣行が可能。",
  },
  // 鐘崎漁港堤防
  "kanezaki-gyoko-teibo": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイト（2026年11月更新）によると、鐘崎漁港には釣り禁止の部分があります。別の釣りサイトは南側の波止を釣り禁止とし、2020年の現地調査では外波止の先端付近の航路で投げ釣りが禁止とされていました。宗像市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/fukuoka/kanesaki/", "https://reiwachiken.com/10430", "https://www.turi-search.jp/2020/01/27/%E5%AE%97%E5%83%8F%E5%B8%82-%E9%90%98%E5%B4%8E%E6%BC%81%E6%B8%AF/"],
      sourceNote: "釣りサイト3つ（2026年11月更新、日付なし、2020年1月）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※鐘崎漁港の一部に釣り禁止の場所があるとの情報があります（公式の公表は未確認）。南側の波止や、漁船が通る航路に向けた釣りは避け、現地の看板を確認してください。宗像市の鐘崎漁港は玄界灘に面した大規模漁港。秋のアオリイカシーズンは県内外から多くのアングラーが集結する。",
  },
  // 鐘崎漁港
  "kanezaki-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイト（2026年11月更新）によると、鐘崎漁港には釣り禁止の部分があります。別の釣りサイトは南側の波止を釣り禁止とし、2020年の現地調査では外波止の先端付近の航路で投げ釣りが禁止とされていました。宗像市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/fukuoka/kanesaki/", "https://reiwachiken.com/10430", "https://www.turi-search.jp/2020/01/27/%E5%AE%97%E5%83%8F%E5%B8%82-%E9%90%98%E5%B4%8E%E6%BC%81%E6%B8%AF/"],
      sourceNote: "釣りサイト3つ（2026年11月更新、日付なし、2020年1月）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※鐘崎漁港の一部に釣り禁止の場所があるとの情報があります（公式の公表は未確認）。南側の波止や、漁船が通る航路に向けた釣りは避け、現地の看板を確認してください。鐘崎漁港は大型ヒラマサやマダイが狙える宗像・玄界灘の漁港。エギングのアオリイカやサビキ・ウキ釣りのアジ・マダイも楽しめます。中級者向け。",
  },
  // 鐘崎漁港西波止
  "kanezaki-gyokou-nishi-hato": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイト（2026年11月更新）によると、鐘崎漁港には釣り禁止の部分があります。別の釣りサイトは南側の波止を釣り禁止とし、2020年の現地調査では外波止の先端付近の航路で投げ釣りが禁止とされていました。宗像市の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/kyuu/fukuoka/kanesaki/", "https://reiwachiken.com/10430", "https://www.turi-search.jp/2020/01/27/%E5%AE%97%E5%83%8F%E5%B8%82-%E9%90%98%E5%B4%8E%E6%BC%81%E6%B8%AF/"],
      sourceNote: "釣りサイト3つ（2026年11月更新、日付なし、2020年1月）の記述。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※鐘崎漁港の一部に釣り禁止の場所があるとの情報があります（公式の公表は未確認）。南側の波止や、漁船が通る航路に向けた釣りは避け、現地の看板を確認してください。宗像市の鐘崎は玄界灘に突き出た好立地の漁港。西波止からはカゴ釣りでマダイが狙え、堤防周りではアオリイカの実績も高い。",
  },
  // 岡垣・波津漁港
  "hatsu-gyokou-okagaki-w6": {
    fishingBan: {
      scope: "partial",
      reason: "岡垣町は、波津漁港で困っている例として、立入禁止区域に入ることや、船が近づいても釣りをやめないことを挙げています。釣りサイトの2019年の調査では、右側の外波止や旧波止の一部がフェンスで立入禁止とされていました。",
      sourceUrls: ["http://www.town.okagaki.lg.jp/s026/060/120/20200529124756.html", "https://www.turi-search.jp/2019/11/19/%E5%B2%A1%E5%9E%A3%E7%94%BA-%E6%B3%A2%E6%B4%A5%E6%BC%81%E6%B8%AF/", "https://fukuoka-fishing.com/entry/2025/04/15/114342"],
      confirmedAt: CONFIRMED,
    },
    description: "※波津漁港には立入禁止区域があります（岡垣町）。範囲は公表されていないため、フェンスや看板のある波止には入らず、漁船が近づいたら竿を上げてください。岡垣町の波津漁港。三里松原の松林を背景にした美しい釣り場。",
  },
  // 糸島・芥屋漁港
  "itoshima-keya-port": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトの2026年2月の記事によると、芥屋漁港は、漁港の中（内海側）が全面釣り禁止です。釣りができるのは、北側の防波堤の外海側とされています。糸島市や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202602.73786", "https://fukuoka-fishing.com/entry/2025/04/15/114342"],
      sourceNote: "地域情報サイト（2026年2月）と釣りブログ（2025年4月）の2つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※芥屋漁港は、漁港の中が全面釣り禁止との情報があります（公式の公表は未確認）。釣りができるのは北側の防波堤の外海側とされています。現地の看板を確認してください。糸島市志摩芥屋の、玄界灘に面した漁港です。近くに芥屋の大門があります。外海側では、秋のアオリイカなどが狙えます。波の高い日は入らないでください。",
    limitedAccess: true,
  },
  // 岐志漁港
  "kishi-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトの2025年1月の記事によると、岐志漁港では、漁協の建物がある一帯が漁業関係者以外は立入禁止です。漁港の中での釣りも控えるよう書かれています。糸島市や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202501.45718"],
      sourceNote: "地域情報サイト1つ（2025年1月）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※漁協の建物がある一帯は、漁業関係者以外は立入禁止との情報があります（公式の公表は未確認）。漁港の中では釣らず、東側の堤防でも現地の看板を確認してください。カキ小屋が並ぶ糸島市の漁港です。冬は観光客で混み合います。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 糸島・野北漁港
  "nogi-gyokou-itoshima-w6": {
    fishingBan: {
      scope: "partial",
      reason: "地域情報サイトによると、野北漁港では、防波堤から北側の一帯が、危険なため釣り禁止とされています。別の釣りサイトも、釣り禁止の表示があると伝えています。糸島市や漁協の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuoka-leapup.jp/city/202405.30064", "https://fukuokaturi.net/%E9%87%8E%E5%8C%97%E6%BC%81%E6%B8%AF%EF%BC%88%E7%B3%B8%E5%B3%B6%E5%B8%82%EF%BC%89%E9%87%A3%E3%82%8A%E5%A0%B4%E6%83%85%E5%A0%B1/"],
      sourceNote: "地域情報サイト（2024年5月）と釣りサイト（日付なし）の2つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※防波堤の北側の一帯は、危険なため釣り禁止との情報があります（公式の公表は未確認）。正確な範囲は分からないため、現地の看板を確認し、表示のある場所では釣らないでください。野北漁港（糸島）はアジ・アオリイカが狙える釣り場。堤防外側は回遊魚の通り道で、サビキ釣りのアジ、ショアジギングでサワラやイナダが狙える。",
  },
  // 長井漁港
  "nagai-gyokou-yukuhashi-a12": {
    fishingBan: {
      scope: "partial",
      reason: "釣りブログの2023年3月の記事によると、長井漁港は大堤防に全面釣り禁止の表示があり、小堤防も途中にバリケードが置かれて立入禁止です。張り紙には、防波堤が崩れる心配があると書かれているそうです。行橋市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishingactionz.com/nagai-fishing-port-no-entry-no-fishing/"],
      sourceNote: "現地の張り紙の内容を伝える釣りブログ1つ（2023年3月）。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※長井漁港は、大堤防が全面釣り禁止、小堤防もバリケードで立入禁止との情報があります（公式の公表は未確認）。崩れるおそれがあるとされるため、堤防には近づかないでください。行橋市の、周防灘に面した漁港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 行橋・蓑島漁港
  "minoshima-gyokou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、蓑島の沖へ伸びる長い波止はマリーナの施設で、全面立入禁止です。別の釣りブログの2025年4月のまとめでも、蓑島漁港は一部が釣り禁止とされています。行橋市の公式の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fukuokaturi.net/%E8%93%91%E5%B3%B6%E6%B8%AF%EF%BC%88%E8%A1%8C%E6%A9%8B%E5%B8%82%EF%BC%89/", "https://fukuoka-fishing.com/entry/2025/04/15/114342"],
      sourceNote: "釣りサイト（日付なし）と釣りブログ（2025年4月）の2つ。公式の公表は確認できていない",
      confirmedAt: CONFIRMED,
    },
    description: "※沖へ伸びる長い波止は立入禁止との情報があります（公式の公表は未確認）。波止には入らず、ほかの岸壁でも現地の看板を確認し、漁の作業のじゃまにならないようにしてください。行橋市蓑島の、周防灘に面した漁港です。入れる岸壁では、カレイやキスが狙えます。",
    limitedAccess: true,
  },
  // 小倉・日明海峡釣り公園
  "hiagari-tsuri-kouen-w6": {
    fishingLimit: {
      label: "防潮堤は夜間閉鎖・水曜休み",
      reason: "北九州市の日明・海峡釣り公園は、防潮堤の部分が4月から10月は午前6時から午後6時、11月から3月は午前7時から午後5時までで、夜は利用できません。水曜日と年末年始は休みです。遊歩道は年中開いています。",
      sourceUrls: ["https://kitaqport.jp/jap/umibe/enjoy/leisure.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // うみんぐ大島 海上釣堀
  "fukuoka-munakata-umiing-oshima-kaijo-tsuribori": {
    fishingLimit: {
      label: "ルアー・サビキ・まき餌は禁止",
      forbidden: ["lure", "chum"],
      reason: "うみんぐ大島の案内では、海上釣堀で、まき餌、ばらけるダンゴ、サビキ、2本針、ルアーを使うことが禁止されています。釣堀の外側に向けた釣りもできません。",
      sourceUrls: ["https://umi-ing.com/attention.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 柳川・沖端港
  "okibata-kou-yanagawa-w6": {
    fishingLimit: {
      label: "コイ・アユなどの採捕禁止（区間・期間あり）",
      reason: "福岡県有明海区漁業調整委員会の指示で、沖端川の出ノ橋より下流の一定の区間では、コイは4月から7月、アユは10月から12月、テナガエビは4月から9月、モクズガニは9月と10月を除く期間、とることが禁止されています。",
      sourceUrls: ["https://www.pref.fukuoka.lg.jp/uploaded/attachment/252558.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
};
