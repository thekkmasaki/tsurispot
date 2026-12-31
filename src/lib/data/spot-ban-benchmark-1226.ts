import type { FishingLimit } from "@/types";
import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 釣り禁止の採点表（src/lib/ban-benchmark）で見つかった見逃し56か所を、2026-12-26 に公式の情報で
 * 1か所ずつ確かめ直した結果。採点表の答えは写さず、管理者のページと図面を開いて判断した。
 *
 * - 判断の理由・採点表の答えと違った場所・載せなかった1か所は docs/fishing-ban-benchmark-fixes-2026-12-26.md
 * - 国際船の岸壁の制限区域や、川・ダムの禁止区間は partial。釣り場の全体が対象のときだけ full
 */
const CONFIRMED = "2026-12-26";

export const BENCHMARK_1226_OVERRIDES: Record<string, SpotBanOverride> = {
  // 北海道
  // 網走港防波堤
  "abashiri-kou-bouhatei": {
    fishingBan: {
      scope: "full",
      reason: "網走市は、防波堤の上部や方塊ブロックは落水事故などの危険が非常に高いとして、釣り目的を含め立ち入らないよう求めています。立入禁止区域への無断侵入などには、条例に基づき5万円以下の過料が科されることがあります。",
      sourceUrls: ["https://www.city.abashiri.hokkaido.jp/soshiki/22/2472.html"],
      confirmedAt: CONFIRMED,
    },
    description: "オホーツク海に面した網走港の防波堤です。網走市は、防波堤の上部や方塊ブロックは落水事故などの危険が非常に高いとして、釣り目的を含め立ち入らないよう求めています。防波堤には立ち入らないでください。港内の立入禁止区域は、網走市のホームページの位置図で確認できます。",
  },
  // 石狩湾新港東埠頭
  "ishikari-east-wharf": {
    fishingBan: {
      scope: "full",
      reason: "石狩湾新港管理組合は、東埠頭などにフェンスやゲートを設け、関係者以外の立ち入りを制限しています。組合の図でも、東側の埠頭のほとんどが立入制限区域です。石狩湾新港に、釣り用として開放している施設はないと案内しています。",
      sourceUrls: ["https://www.ishikari-bay-newport.jp/topics/restrictedaccess/", "https://www.ishikari-bay-newport.jp/syswp/wp-content/uploads/2025/05/b55da864b28663cfc03c68607ab48d73.pdf", "https://www.ishikari-bay-newport.jp/syswp/wp-content/uploads/2025/05/4b5271a6643e25c19597210dec0bbbe4.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "石狩湾新港の東側にある、貨物の荷役に使われる埠頭です。石狩湾新港管理組合は、東埠頭などにフェンスやゲートを設け、関係者以外の埠頭内への立ち入りを制限しています。荷役を行う場所は関係者以外立入禁止です。東埠頭での釣りは控えてください。",
  },
  // 小樽南防波堤
  "otaru-south-breakwater": {
    fishingBan: {
      scope: "full",
      reason: "小樽市は、小樽港の北防波堤・南防波堤・島防波堤からなる「小樽港防波堤施設」について、越波などの危険があるため立入禁止と案内しています。市長も記者会見で、南防波堤は立入禁止だと述べています。",
      sourceUrls: ["https://www.city.otaru.lg.jp/docs/2026011900021/", "https://www.city.otaru.lg.jp/docs/2025102900025/"],
      confirmedAt: CONFIRMED,
    },
    description: "小樽港の南側にある防波堤です。明治から大正にかけて造られた「小樽港防波堤施設」の一つで、国の重要文化財に指定されています。小樽市は、防波堤は越波などの危険があるため立入禁止と案内しています。防波堤には立ち入らないでください。",
  },
  // 白老港
  "shiraoi-kou6": {
    fishingBan: {
      scope: "full",
      reason: "白老町は、船舶の保安や荷役作業の安全を確保するため、白老港の港湾施設を、釣りをはじめ関係者以外立入禁止としています。車の転落や遭難事故にもつながるとして、港湾内での釣りは絶対にやめるよう呼びかけています。",
      sourceUrls: ["https://www.town.shiraoi.hokkaido.jp/docs/page2018110600018.html", "https://www.town.shiraoi.hokkaido.jp/docs/page2021111100012.html"],
      confirmedAt: CONFIRMED,
    },
    description: "太平洋に面した、白老町が管理する港です。漁船の水揚げや商船の荷役に使われています。白老町は、船舶の保安や荷役作業の安全を確保するため、港湾施設を釣りをはじめ関係者以外立入禁止としています。港内での釣りはしないでください。",
  },
  // 網走港
  "abashiri-ko": {
    fishingBan: {
      scope: "partial",
      reason: "網走市は、網走港内に立入禁止区域や立入制限区域を設けています。防波堤の上部や方塊ブロックは、釣り目的を含め立ち入らないよう求めています。港の周辺には、さけ・ますの採捕禁止区域もあります。",
      sourceUrls: ["https://www.city.abashiri.hokkaido.jp/soshiki/22/2472.html", "https://www.city.abashiri.hokkaido.jp/soshiki/16/2460.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※網走港には立入禁止区域と立入制限区域があります。防波堤の上部や方塊ブロックには、釣り目的でも立ち入らないでください。網走川河口の採捕禁止区域では、6月1日から12月10日まで、さけ・ますの採捕が禁止されています。区域は網走市のホームページの図で確認してください。オホーツク海に面した道東の主要港です。港内ではチカ、カレイ、コマイが狙えます。流氷の来る1月から3月は、釣りができない期間があります。",
    safetyNotes: ["流氷シーズンは釣り不可", "ヒグマ出没情報に注意"],
  },
  // 石狩湾新港
  "ishikari-shinko": {
    fishingBan: {
      scope: "partial",
      reason: "石狩湾新港管理組合は、立入制限区域や荷役を行う場所、防波堤・防砂堤と消波ブロックを、関係者以外立入禁止としています。釣り用として開放している施設はなく、一般に開放しているのは樽川プロムナードなどの施設です。",
      sourceUrls: ["https://www.ishikari-bay-newport.jp/syswp/wp-content/uploads/2025/05/b55da864b28663cfc03c68607ab48d73.pdf", "https://www.ishikari-bay-newport.jp/topics/restrictedaccess/", "https://www.ishikari-bay-newport.jp/syswp/wp-content/uploads/2025/05/4b5271a6643e25c19597210dec0bbbe4.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※石狩湾新港では、立入制限区域や荷役を行う場所、防波堤・防砂堤と消波ブロックは、関係者以外立入禁止です。釣り用として開放されている施設はありません。一般に開放されているのは樽川プロムナード、中央西海浜、花畔ふ頭駐車場で、荷役や工事のときは立ち入れません。ゲートが開いていても、立入制限区域には入らないでください。札幌から車で約40分、石狩市と小樽市にまたがる港です。荷役に使われる埠頭が多く、組合の図では、埠頭の多くと防波堤・防砂堤が立入制限の対象になっています。",
    limitedAccess: true,
    safetyNotes: ["風が強い日は波しぶきに注意"],
  },
  // 苫小牧東港
  "tomakomai-higashi-ko": {
    fishingBan: {
      scope: "partial",
      reason: "苫小牧港管理組合は、ふ頭や防波堤などを関係者以外立入禁止としています。東港区で「釣り可能」箇所に挙げているのは、苫小牧市弁天の「一本防波堤」だけです。4月から10月の土・日・祝日に、有料で開放される施設です。",
      sourceUrls: ["https://www.jptmk.com/040citizens/05keepoff.html", "https://www.jptmk.com/040citizens/07fishing.html", "https://ippon-b.com/"],
      confirmedAt: CONFIRMED,
    },
    description: "※苫小牧東港では、ふ頭や防波堤などは関係者以外立入禁止です。苫小牧港管理組合が東港区で「釣り可能」としているのは、苫小牧市弁天の海釣り施設「一本防波堤」だけです。フェリーターミナルとは別の場所で、4月から10月の土・日・祝日に有料で開放されます。開放日は公式サイトで確認してください。苫小牧港のうち、東側の港区です。フェリーや貨物船が使う埠頭が中心で、埠頭の岸壁では釣りをしないでください。",
    limitedAccess: true,
    safetyNotes: ["冬季は防寒対策必須"],
  },
  // 秋田県
  // 秋田港北堤防
  "akita-north-breakwater-a13": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省秋田港湾事務所は、秋田港外港地区北防波堤の釣り開放を、4月から11月の土日と祝祭日に限って案内しています。入場は有料で、令和8年度の時間は5月から9月が6時から18時、4月・10月・11月が7時から16時です。",
      sourceUrls: ["https://www.pa.thr.mlit.go.jp/akita/100/20200101002000.html", "https://www.akibo-ayk.com/"],
      confirmedAt: CONFIRMED,
    },
    description: "※秋田港の北防波堤で釣りができるのは、4月から11月の土日・祝日の開放時間だけです。それ以外の日や時間は釣りができません。入場は有料で、ライフジャケットの着用が必要です。2026年度の開放は11月23日で終了し、来年度は4月のゴールデンウイークから開放予定と案内されています。荒天などで閉鎖される日もあるため、公式サイトで確認してください。秋田港の外港地区にある防波堤で、開放日は秋田港有効利活用協会が運営しています。サビキ釣りやワームで、アジ、イワシ、クロソイが狙えます。JR土崎駅から車で約5分です。",
    limitedAccess: true,
  },
  // 茨城県
  // 常陸那珂港区南防波堤
  "hitachinaka-minami-bohatei-a12": {
    fishingBan: {
      scope: "full",
      reason: "茨城県は、常陸那珂港区の港湾施設と水域への許可のない立入を禁止し、魚釣りなども禁止しています。関係者以外の立入りは、荷役作業の支障や事故を招くおそれがあり、大変危険な行為だと案内しています。",
      sourceUrls: ["https://www.pref.ibaraki.jp/doboku/ibako/documents/tatiirikinnshi.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "茨城港常陸那珂港区にある防波堤です。茨城県は、常陸那珂港区の港湾施設と水域への許可のない立入を禁止し、魚釣りなども禁止しています。防波堤には立ち入らず、釣りは控えてください。",
  },
  // 水戸・千波湖
  "mito-senbako-a13": {
    fishingBan: {
      scope: "partial",
      reason: "水戸市は、千波湖では市が指定した区域に限って釣りを認め、指定区域以外での釣りを禁止しています。他の公園利用者への危険や、水鳥が傷つくなどの被害を防ぐためと説明しています。",
      sourceUrls: ["https://www.city.mito.lg.jp/page/4710.html", "https://www.city.mito.lg.jp/site/park/76844.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※千波湖で釣りができるのは、水戸市が指定した区域だけです。それ以外の場所での釣りは禁止されています。指定区域は、水戸市の「釣りが可能な公園」のページの図で確かめてください。",
    limitedAccess: true,
  },
  // 栃木県
  // 五十里湖
  "ikari-lake-a12": {
    fishingBan: {
      scope: "partial",
      reason: "五十里湖の水面利用ルールは、五十里ダムの堤体から上流側の網場までの水面利用を通年禁止しています。漁協の遊漁規則では、五十里湖を含む男鹿川の五十里ダム上流全域で、9月20日から翌年3月20日まで、わかさぎ以外の遊漁が禁止されています。",
      sourceUrls: ["https://www.ktr.mlit.go.jp/ktr_content/content/000769843.pdf", "https://www.pref.tochigi.lg.jp/g02/suisan/documents/ojikinu250829.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※五十里湖では、五十里ダムの堤体から上流側の網場までの水面利用が通年禁止です。また、おじか・きぬ漁業協同組合の規則により、9月20日から翌年3月20日まで、わかさぎ以外の遊漁は禁止されています。水面を利用できるのは日の出から日没までです。栃木県日光市、会津西街道沿いに広がるダム湖で、ワカサギ釣りの名所です。10月から翌3月が盛期のワカサギは、日中のボート釣りが中心です。朝マヅメのルアー釣りでニジマスを狙うなら、禁止期間が明ける3月下旬から9月中旬までにしてください。野岩鉄道の中三依温泉駅から車で約10分です。遊漁券や受付方法の最新情報を確認してから訪れてください。",
  },
  // 渡良瀬遊水地
  "watarase-yusuichi": {
    fishingBan: {
      scope: "partial",
      reason: "渡良瀬遊水地アクリメーション振興財団は、谷中湖の北ブロックと橋の上での釣りを禁止しています。谷中ブロックは餌釣りだけ、南ブロックは餌釣りのほかルアーと毛ばりもできます。遊水地で釣りをするには釣り券が必要です。",
      sourceUrls: ["https://watarase.or.jp/qa/", "https://watarase.or.jp/guide/", "https://www.pref.tochigi.lg.jp/g02/suisan/documents/shimotuga250829.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※谷中湖の北ブロックと、北橋・西橋・東橋の上は釣り禁止です。谷中ブロックは餌釣りだけが認められ、ルアーと毛ばりを使えるのは南ブロックです。遊水地で釣りをするには、下都賀漁業協同組合の釣り券が必要です。",
  },
  // 埼玉県
  // 大宮公園白鳥の池
  "omiya-park-hakucho6": {
    fishingBan: {
      scope: "full",
      reason: "埼玉県は、大宮公園（第一公園）内での釣りを禁止しています。公園の「よくある質問」でも、釣りをしてもよいかという問いに「禁止しています」と答えています。白鳥池も公園内の池です。",
      sourceUrls: ["https://www.pref.saitama.lg.jp/omiya-park/yokuaru-sitsumon.html", "https://www.pref.saitama.lg.jp/omiya-park/oshirase/omiya-onegai.html"],
      confirmedAt: CONFIRMED,
    },
    description: "さいたま市大宮区の大宮公園内にある池です。埼玉県は、大宮公園（第一公園）内での釣りを禁止しています。白鳥池での釣りは控えてください。",
  },
  // 彩湖（荒川調節池）
  "saiko-arakawa": {
    fishingBan: {
      scope: "full",
      reason: "国土交通省 荒川上流河川事務所は、彩湖では釣りはできないと案内し、「さかな釣り」を禁止事項に挙げています。戸田市のガイドブックも、釣りを禁止事項としています。",
      sourceUrls: ["https://www.ktr.mlit.go.jp/arajo/arajo00275.html", "https://www.city.toda.saitama.jp/uploaded/attachment/30086.pdf", "https://www.toda-kousha.com/park/saikodoman/fishing/herabuna/"],
      confirmedAt: CONFIRMED,
    },
    description: "荒川第一調節池の中にある貯水池です。国土交通省 荒川上流河川事務所は、彩湖では釣りはできないと案内しています。戸田市のガイドブックも、釣りを禁止事項に挙げています。彩湖での釣りは控えてください。隣の彩湖・道満グリーンパークには、有料の「へら鮒つり場」と「金魚つり場」があります。",
  },
  // 神奈川県
  // 茅ヶ崎漁港
  "chigasaki-port": {
    fishingBan: {
      scope: "full",
      reason: "茅ヶ崎市は、茅ヶ崎漁港は漁業関係者以外、原則立入禁止だと案内しています。漁港には一般の方の立入を想定した転落防止柵や手すりが無く、防波堤の入口には立入を禁止するチェーンゲートを設けています。",
      sourceUrls: ["https://www.city.chigasaki.kanagawa.jp/faq/1000012/1000571/1014985.html"],
      confirmedAt: CONFIRMED,
    },
    description: "えぼし岩を望む、茅ヶ崎市の漁港です。茅ヶ崎市は、漁業関係者以外は原則立入禁止だと案内しています。防波堤の入口には、立入を禁止するチェーンゲートがあります。漁港の中での釣りは控えてください。",
  },
  // 葉山港
  "hayama-port": {
    fishingBan: {
      scope: "partial",
      reason: "葉山港管理事務所は、港内で釣りができる場所をA防波堤だけとし、先端から35mと港内側での釣りを禁止しています。投げ釣りとまきえ・コマセも禁止です。A防波堤は工事のため、2026年11月17日から2027年2月下旬ごろまで閉鎖しています。",
      sourceUrls: ["https://www.hayama-port.jp/news/2026/12/09/%E3%80%90%E6%9B%B4%E6%96%B0%E3%80%91%E9%98%B2%E6%B3%A2%E5%A0%A4%E5%B7%A5%E4%BA%8B%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B%EF%BC%8811%E6%9C%8817%E6%97%A5%EF%BD%9E2%E6%9C%88%E4%B8%8B%E6%97%AC/", "https://www.hayama-port.jp/facilities/", "https://www.pref.kanagawa.jp/docs/wk7/cnt/f11988/p36331.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※葉山港のA防波堤は、工事のため2026年11月17日から2027年2月下旬ごろまで閉鎖されています。港内で釣りができる場所はA防波堤だけで、先端から35mと港内側は釣り禁止です。投げ釣りとまきえ・コマセも禁止されています。神奈川県葉山町にあるヨットハーバー併設の港で、あぶずり港とも呼ばれます。釣りができるときも、場所はA防波堤の沖側だけで、時間は8時30分から閉門まで（10月から3月は17時まで）です。",
    limitedAccess: true,
    safetyNotes: ["柵を越えての釣りは禁止"],
  },
  // 新潟県
  // 巻漁港
  "maki-gyokou-e8": {
    fishingBan: {
      scope: "full",
      reason: "新潟市は、市が管理する松浜漁港・新川漁港・巻漁港で、原則釣りを禁止しています。漁港区域内の防波堤は高波などの危険が極めて高いため、岸壁は漁業の妨げになるため、どちらも立入を禁止しています。",
      sourceUrls: ["https://www.city.niigata.lg.jp/business/norinsuisan/noson/suisan/2026shinkawa_trial.html", "https://www.city.niigata.lg.jp/business/norinsuisan/noson/suisan/gyokou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟市西蒲区にある、新潟市が管理する漁港です。新潟市は巻漁港での釣りを原則禁止しています。漁港区域内の防波堤は高波などの危険があるため、岸壁は漁業の妨げになるため、立入が禁止されています。許可なく立入禁止区域に入ると、処罰の対象になる可能性があると市は案内しています。巻漁港での釣りは控えてください。",
  },
  // 松浜漁港
  "matsuhama-gyokou-a11": {
    fishingBan: {
      scope: "full",
      reason: "新潟市は、市が管理する松浜漁港・新川漁港・巻漁港で、原則釣りを禁止しています。漁港区域内の防波堤は高波などの危険が極めて高いため、岸壁は漁業の妨げになるため、どちらも立入を禁止しています。",
      sourceUrls: ["https://www.city.niigata.lg.jp/business/norinsuisan/noson/suisan/2026shinkawa_trial.html", "https://www.city.niigata.lg.jp/business/norinsuisan/noson/suisan/gyokou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟市北区松浜にある、新潟市が管理する漁港です。新潟市は松浜漁港での釣りを原則禁止しています。漁港区域内の防波堤は高波などの危険があるため、岸壁は漁業の妨げになるため、立入が禁止されています。許可なく立入禁止区域に入ると、処罰の対象になる可能性があると市は案内しています。松浜漁港での釣りは控えてください。",
  },
  // 富山県
  // 富山新港 東堤防
  "toyama-shinko-higashi-bohatei": {
    fishingBan: {
      scope: "full",
      reason: "富山県富山新港管理局の図「富山新港で魚釣りができる場所」では、東側の防波堤は釣り禁止区域に入っています。釣りができる場所として示されている5か所には含まれません。県は、立入制限柵や看板のある所に絶対に立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.toyama.jp/documents/6155/tsuribasho2025.pdf", "https://www.pref.toyama.jp/1545/kendodukuri/dourokouwan/toyamashinkou/kj00019993.html", "https://www.pref.toyama.jp/1545/kendodukuri/dourokouwan/toyamashinkou/kj00006356.html"],
      confirmedAt: CONFIRMED,
    },
    description: "富山新港の港口の東側にのびる防波堤です。富山県富山新港管理局の図では釣り禁止区域に入っていて、県は立入制限柵や看板のある所に絶対に立ち入らないよう求めています。東堤防には入らないでください。県が釣りのできる場所として案内しているのは、南水路緑地、東水路先端緑地、開港記念碑緑地広場、東港口護岸、西波除堤（3月から10月の土日祝の決まった時間）の5か所です。",
  },
  // 富山新港
  "toyama-shinko": {
    fishingBan: {
      scope: "partial",
      reason: "富山県富山新港管理局は、富山新港で魚釣りができる場所を5か所に限って案内しています。中央・北・東の各ふ頭は、SOLAS条約に基づく保安対策として関係者以外の立入を禁止し、立入制限柵や看板のある所にも立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.toyama.jp/1545/kendodukuri/dourokouwan/toyamashinkou/kj00019993.html", "https://www.pref.toyama.jp/documents/6155/tsuribasho2025.pdf", "https://www.pref.toyama.jp/1545/kendodukuri/dourokouwan/toyamashinkou/kj00006356.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※富山新港で釣りができるのは、富山県が案内する南水路緑地・東水路先端緑地・開港記念碑緑地広場・東港口護岸・西波除堤（3〜10月の土日祝の決まった時間）の5か所です。中央・北・東の各ふ頭は関係者以外立入禁止で、立入制限柵や看板のある所にも入れません。富山県射水市にある、伏木富山港の新湊地区の港です。アジ、イワシ、キス、カレイのほか、秋にはサゴシも狙えます。あいの風とやま鉄道の越中大門駅から車で約15分です。",
    limitedAccess: true,
    safetyNotes: ["立入禁止区域あり"],
  },
  // 福井県
  // 鷹巣漁港
  "takasu-gyoko-fukui": {
    fishingBan: {
      scope: "partial",
      reason: "福井県は、高波による転落などの危険があるとして、鷹巣漁港の防波堤等への立入を禁止しています。県の図で赤色に示された施設には立ち入れません。漁業活動が行われる黄色の施設の周辺で釣りをするときは、一層の配慮を求めています。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/etizen/tachiirikinshi.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※鷹巣漁港では、福井県の図で赤色に示された防波堤等が立入禁止です。防波堤には入らないでください。黄色に示された施設の周辺は漁業者や車の往来が多く、県が釣りをする人に一層の配慮を求めています。",
  },
  // 敦賀港
  "tsuruga-ko": {
    fishingBan: {
      scope: "partial",
      reason: "福井県敦賀港湾事務所は、敦賀港の防波堤、岸壁、親水護岸での釣りをやめるよう呼びかけています。立入禁止の看板があるのに柵や鍵を壊して入る人がいるとして、立ち入らないよう求めています。県が釣り場として案内しているのは、鞠山北魚釣り護岸（つり公園）です。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/tu-kouwan/", "https://www.tsuruga.pa.hrr.mlit.go.jp/file/topic/2024/88ee89f9.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※福井県敦賀港湾事務所は、敦賀港の防波堤・岸壁・親水護岸で釣りをしないよう呼びかけています。立入禁止の看板や柵のある所には入れません。県が釣り場として案内しているのは鞠山北魚釣り護岸（つり公園）です。敦賀湾の奥にある港です。敦賀湾では、アジ、サバ、クロダイ、アオリイカなどが狙えます。北陸自動車道の敦賀ICから約10分です。",
    limitedAccess: true,
    safetyNotes: ["夜釣りはヘッドライト必携"],
  },
  // 山梨県
  // 甲斐・昇仙峡・荒川
  "kai-shosenkyo-arakawa-a11": {
    fishingBan: {
      scope: "partial",
      reason: "山梨中央漁業協同組合の遊漁規則は、昇仙峡の仙峨滝から石門までの荒川と、甲府市平瀬町の平瀬取水口から万年橋下流50mの堰堤までの荒川を、一年を通して遊漁禁止としています。",
      sourceUrls: ["https://www.pref.yamanashi.jp/documents/57627/naikyou2yuugyokisoku260401.pdf", "https://www.pref.yamanashi.jp/shokusui/gyojyouzuyuugyokisoku.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※荒川のうち、昇仙峡の仙峨滝から石門までと、甲府市平瀬町の平瀬取水口から万年橋の下流50mの堰堤までは、一年を通して釣りが禁止されています。山梨中央漁業協同組合の遊漁規則による決まりです。甲府市の北にある渓谷、昇仙峡を流れる荒川です。禁止区間の外では、漁協の遊漁規則に従ってニジマスやヤマメを狙えます。遊漁券が必要です。増水時はとても危険なので、雨の日や上流のダムの放流情報を必ず確認してください。",
    limitedAccess: true,
  },
  // 長野県
  // 伊那・三峰川（高遠ダム下流）
  "ina-mibugawa-takato-dam-a13": {
    fishingBan: {
      scope: "partial",
      reason: "長野県は、漁業調整規則により、三峰川の高遠ダムから上流100メートル・下流100メートルの区域で、魚などの水産動植物を採ることを一年を通して禁止しています。ダムのすぐ下も禁止区域に入ります。",
      sourceUrls: ["https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/2020tyouseikisoku/documents/201130tyouseikisoku.pdf", "https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/2020tyouseikisoku/2020tyouseikisoku.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※三峰川の高遠ダムから上流100メートル・下流100メートルの区域は、長野県漁業調整規則により、一年を通して魚などを採ることが禁止されています。ダムの直下では釣りをしないでください。伊那市高遠町を流れる三峰川の、高遠ダムより下流の区間です。ニジマスやヤマメなどの渓流魚が狙えます。増水時はとても危険なので、雨の日や上流のダムの放流情報を必ず確認してください。",
  },
  // 岐阜県
  // 恵那・阿木川ダム湖
  "ena-agigawa-damuko-a13": {
    fishingBan: {
      scope: "partial",
      reason: "水資源機構は、阿木川大橋付近の網場からダムまでと、上流の一部を立入禁止とし、それ以外の場所での釣りは可能と案内しています。恵那漁業協同組合の遊漁規則は、網場からダムまでと、阿木川・岩村川のえん堤付近を、一年を通して全魚種の禁止区域としています。",
      sourceUrls: ["https://www.water.go.jp/chubu/agigawa/damriyou/damriyou.html", "https://www.pref.gifu.lg.jp/uploaded/attachment/456259.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※阿木川ダム湖では、阿木川大橋付近の網場からダムまでと上流の一部が立入禁止です。恵那漁業協同組合は、阿木川えん堤の上流20m・下流60m、岩村川えん堤の上流40m・下流200mも通年禁止としています。エンジン付きボートは使えません。",
  },
  // 愛知県
  // 衣浦港
  "kinuura-ko": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、衣浦港の武豊北・中央西・亀崎・高浜・中央東の各ふ頭にある制限区域に、許可を受けた人以外は立ち入れないとしています。制限区域の外でも、岸壁や荷さばき地、野積場などの港湾施設には立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※衣浦港では、武豊北・中央西・亀崎・高浜・中央東の各ふ頭に制限区域があり、許可を受けた人以外は立入禁止です。愛知県は、それ以外の岸壁や荷さばき地、野積場にも立ち入らないよう求めています。岸壁には入らないでください。知多半島の東側、衣浦湾に面した港です。湾内にはハゼ、セイゴ、クロダイがいます。釣りをする場所は、立ち入ってよい所かどうかを、現地の看板や管理者の案内で先に確かめてください。",
    limitedAccess: true,
    safetyNotes: ["岸壁には立ち入らない"],
  },
  // 豊橋三河港神野埠頭
  "toyohashi-mikawa-kamino": {
    fishingBan: {
      scope: "partial",
      reason: "愛知県は、三河港の神野西ふ頭7・8号岸壁と神野東ふ頭3・4号岸壁を制限区域とし、許可を受けた人以外は立ち入れないとしています。制限区域の外でも、岸壁や荷さばき地、野積場などの港湾施設には立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html", "https://www.pref.aichi.jp/soshiki/kowan/kowan-kisei.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※神野埠頭では、神野西ふ頭7・8号岸壁と神野東ふ頭3・4号岸壁が制限区域で、許可を受けた人以外は立入禁止です。愛知県は、それ以外の岸壁や荷さばき地、野積場にも立ち入らないよう求めています。岸壁には入らないでください。豊橋市にある、三河港の中心の埠頭です。三河湾にはクロダイ、シーバス、タチウオなどがいます。釣りをする場所は、立ち入ってよい所かどうかを、現地の看板や管理者の案内で先に確かめてください。",
  },
  // 三重県
  // 青蓮寺湖
  "shorenji-lake": {
    fishingBan: {
      scope: "partial",
      reason: "水資源機構は、青蓮寺ダムの湖面利用ルールで、ダム堰堤から網場までの範囲を通航・遊漁禁止区域としています。釣り禁止区域は湖の周りの看板でも示されています。",
      sourceUrls: ["https://www.water.go.jp/kansai/kizugawa/syourenji/vision/pdf/20231225_dam_komenriyo.pdf", "https://www.water.go.jp/kansai/kizugawa/attention/index.htm"],
      confirmedAt: CONFIRMED,
    },
    notice: "※青蓮寺湖では、ダム堰堤から網場までの範囲が釣り（遊漁）も船の通航も禁止です。禁止区域は湖の周りの看板でも示されているので、確認してから釣りをしてください。",
  },
  // 滋賀県
  // 長浜港
  "nagahama-kou-k8": {
    fishingBan: {
      scope: "partial",
      reason: "滋賀県は、長浜港の突堤への立入を禁止しています。突堤以外の危険な場所にも立ち入らず、釣った魚や釣具を港に放置しないよう求めています。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/ippan/kendoseibi/machizukuri/19446.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※長浜港では、突堤が立入禁止です。突堤には入らないでください。釣った魚や釣具を放置すること、スロープに駐車することも禁止されています。",
  },
  // 同じ長浜港の別の掲載（2026-12-31 に追加）
  "biwako-nagahama-ko": {
    fishingBan: {
      scope: "partial",
      reason: "滋賀県は、長浜港の突堤への立入を禁止しています。突堤以外の危険な場所にも立ち入らず、釣った魚や釣具を港に放置しないよう求めています。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/ippan/kendoseibi/machizukuri/19446.html"],
      confirmedAt: "2026-12-31",
    },
    notice: "※長浜港では、突堤が立入禁止です。突堤には入らないでください。釣った魚や釣具を放置すること、スロープに駐車することも禁止されています。",
  },
  "nagahama-kou-shuhen-a10": {
    fishingBan: {
      scope: "partial",
      reason: "滋賀県は、長浜港の突堤への立入を禁止しています。突堤以外の危険な場所にも立ち入らず、釣った魚や釣具を港に放置しないよう求めています。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/ippan/kendoseibi/machizukuri/19446.html"],
      confirmedAt: "2026-12-31",
    },
    notice: "※長浜港では、突堤が立入禁止です。突堤には入らないでください。釣った魚や釣具を放置すること、スロープに駐車することも禁止されています。",
  },
  "biwako-hokuko-nagahama": {
    fishingBan: {
      scope: "partial",
      reason: "滋賀県は、長浜港の突堤への立入を禁止しています。突堤以外の危険な場所にも立ち入らず、釣った魚や釣具を港に放置しないよう求めています。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/ippan/kendoseibi/machizukuri/19446.html"],
      confirmedAt: "2026-12-31",
    },
    notice: "※長浜港では、突堤が立入禁止です。突堤には入らないでください。釣った魚や釣具を放置すること、スロープに駐車することも禁止されています。",
  },
  // 安曇川
  "adogawa-river": {
    fishingBan: {
      scope: "partial",
      reason: "滋賀県は、安曇川の常安橋の70m上流から川尻の沖合半径200mまでをアユの保護水面とし、9月1日から11月30日まで、アユを含むすべての水産動物の採捕を禁止しています。この期間、この区間では釣りもできません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/file/attachment/5594643.pdf", "https://www.pref.shiga.lg.jp/ippan/shigotosangyou/suisan/18699.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※安曇川の下流部（常安橋の70m上流から河口の沖合200mまで）は、アユの保護水面です。9月1日〜11月30日は、アユに限らず、すべての魚の採捕が禁止されています。この期間は区間内で釣りをしないでください。",
  },
  // 京都府
  // 宇治川
  "ujigawa-river-kyoto": {
    fishingBan: {
      scope: "partial",
      reason: "京都府は漁業調整規則で、宇治川の天ケ瀬ダムの上流端から上流500m、下流300mまでの区域で、水産動植物の採捕を年間を通して禁止しています。宇治橋周辺はこの区域の外です。",
      sourceUrls: ["https://www.pref.kyoto.jp/suisan/documents/gyogyotyoseikisoku1.pdf", "https://www.pref.kyoto.jp/suisan/documents/06ujigawa.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※宇治川では、天ケ瀬ダムの上流500mから下流300mまでが、年間を通して採捕禁止です。関西電力の宇治発電所（放水路を除く）と天ケ瀬発電所の所有地も、漁協の遊漁規則で釣りが禁止されています。宇治橋周辺はダムから約2km下流で、この区域には入りません。",
  },
  // 兵庫県
  // 西宮ケーソン
  "nishinomiya-caisson": {
    fishingBan: {
      scope: "full",
      reason: "兵庫県尼崎港管理事務所は、西宮内防波堤（西宮ケーソン）への立入を禁止しています。手すりや救命具などの安全設備がなく、高波や地震の揺れで海に転落するおそれがあるためです。",
      sourceUrls: ["https://web.pref.hyogo.lg.jp/org/amagasakikokanri/documents/nishinomiya.pdf", "https://web.pref.hyogo.lg.jp/org/amagasakikokanri/index.html", "https://web.pref.hyogo.lg.jp/org/amagasakikokanri/documents/ichizu.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "西宮市にある、「西宮ケーソン」と呼ばれる防波堤です。正式には西宮内防波堤といい、港を波や高潮から守るための施設です。手すりや救命具などの安全設備がなく、海に転落するおそれがあるため、港を管理する兵庫県尼崎港管理事務所が立入を禁止しています。防波堤には入らず、ここでの釣りは控えてください。",
  },
  // 炬口漁港
  "takiguchi-gyoko": {
    fishingBan: {
      scope: "partial",
      reason: "洲本市は、炬口漁港の防波堤で、内側（船が係留されている側）に向けた釣りを禁止しています。フィッシャリーナの中と、その桟橋につながる陸側の岸壁は全面釣り禁止です。桟橋には契約者と関係者以外入れません。",
      sourceUrls: ["https://www.city.sumoto.lg.jp/soshiki/18/10186.html", "https://www.city.sumoto.lg.jp/uploaded/attachment/14415.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※炬口漁港の防波堤では、内側（船が係留されている側）に向けた釣りが禁止です。フィッシャリーナの中と、その桟橋につながる陸側の岸壁は全面釣り禁止です（洲本市）。場所は市の「釣り禁止箇所図」で確認してください。",
  },
  // 奈良県
  // 室生ダム
  "murou-dam": {
    fishingBan: {
      scope: "partial",
      reason: "水資源機構は、室生ダム湖のうち、ダム堰堤から下山橋まで、龍鎮橋の下流30m、赤人橋の下流500m、水質保全ダムの上下流200mを遊漁禁止区間としています。湖内への船の乗り入れも禁止しています。",
      sourceUrls: ["https://www.water.go.jp/kansai/kizugawa/muro/pdf/komen.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※室生ダム湖では、ダム堰堤から下山橋まで、龍鎮橋の下流30m、赤人橋の下流500m、水質保全ダムの上下流200mが釣り（遊漁）禁止です。初瀬取水塔の上下流200mなどは立入禁止で、湖内へのボートの乗り入れも禁止されています。",
  },
  // 布目ダム
  "nunomedam-bass": {
    fishingBan: {
      scope: "partial",
      reason: "水資源機構は、布目ダム湖のうち、ダムより上流の網場設置区間、副ダム上流の網場設置区間、副ダムの下流80mを遊漁禁止区間としています。ダム上流の網場設置区間は、立入も禁止しています。",
      sourceUrls: ["https://www.water.go.jp/kansai/kizugawa/nunome/komen/komenrule.pdf", "https://www.water.go.jp/kansai/kizugawa/nunome/komen/index.htm"],
      confirmedAt: CONFIRMED,
    },
    notice: "※布目ダム湖では、ダムより上流の網場設置区間、副ダム上流の網場設置区間、副ダムの下流80mが釣り（遊漁）禁止です。ダム上流の網場設置区間は立入も禁止されています。布目川漁業協同組合の遊漁ルールも守ってください。",
  },
  // 和歌山県
  // 紀ノ川・橋本市付近
  "kinokawa-hashimoto-a9": {
    fishingBan: {
      scope: "partial",
      reason: "和歌山県は、橋本市高野口町小田の小田頭首工の上流50mから下流100mまでで、水産動植物の採捕を年間を通して禁止しています。紀ノ川漁協も、南海高野線の鉄橋から橋本高野橋までのアユ釣りを、夏は友釣りに限っています。",
      sourceUrls: ["https://www.pref.wakayama.lg.jp/prefg/010100/reiki/reiki_honbun/k501RG00001556.html", "https://www.fishpass.co.jp/shop/user_data/gyokyo/30_wakayamaken/02_kinokawa/yugyokisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※橋本市内の紀の川では、小田頭首工（高野口町小田）の上流50mから下流100mまでが、年間を通して採捕禁止です。南海高野線の鉄橋から橋本高野橋までは、5月第3土曜日から9月にかけての漁協が公表する期間、友釣り以外のアユ釣りが禁止されています。",
  },
  // 鳥取県
  // 境港公共マリーナ護岸
  "sakaiminato-marina-gokan": {
    fishingBan: {
      scope: "full",
      reason: "境港公共マリーナの指定管理者は、利用ルールで「マリーナ内における花火・釣り及び遊泳、飲酒は禁止します」と定めています。マリーナ内の護岸での釣りはできません。",
      sourceUrls: ["https://sakai-m.com/wp-content/uploads/2025/07/marinarule.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "美保湾に面した境港市新屋町の公共マリーナです。境港公共マリーナの指定管理者は、利用ルールでマリーナ内での釣りを禁止しています。マリーナの護岸での釣りは控えてください。",
  },
  // 岡山県
  // 玉野市・宇野港
  "uno-kou-tamano-w6": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は、保安対策のため、宇野港の外航船が使う岸壁などへの立入を制限しています。宇野地区では第3突堤の水深10m岸壁が対象です。釣りを目的とした立入はできません。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/page/detail-43514.html", "https://www.pref.okayama.lg.jp/page/detail-2855.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※宇野港では、第3突堤の水深10m岸壁が保安上の制限区域で、釣りを目的とした立入はできません。田井地区と日比地区にも立入できない岸壁があります。フェンスや表示のある区域には入らないでください。",
  },
  // 旭川下流（岡山市）
  "asahikawa-lower-unagi": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は、内水面漁業調整規則で、旭川の三野浄水場取水塔付近から下流の鶴見橋・蓬莱橋までの区間を、10月1日から10月31日まで全魚種の採捕禁止としています。岡山城のすぐ上流にあたる区間です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/814459_9422106_misc.pdf", "https://www.pref.okayama.lg.jp/page/detail-51717.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※旭川では、三野浄水場の取水塔付近から後楽園の鶴見橋・蓬莱橋までの区間で、10月1日から10月31日まで、すべての魚の採捕が禁止されています。この期間は、鶴見橋・蓬莱橋より上流のこの区間では釣りをしないでください。",
  },
  // 総社市高梁川中流域
  "soja-takahashigawa": {
    fishingBan: {
      scope: "partial",
      reason: "岡山県は、内水面漁業調整規則で、総社市の湛井堰の上流100メートルから下流100メートルまでの区域を、3月1日から10月31日まで全魚種の採捕禁止としています。アユやオイカワも対象です。",
      sourceUrls: ["https://www.pref.okayama.lg.jp/uploaded/life/814459_9422106_misc.pdf", "https://www.pref.okayama.lg.jp/page/detail-51717.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※総社市の湛井堰の上流100メートル・下流100メートルの区域では、3月1日から10月31日まで、アユを含むすべての魚の採捕が禁止されています。この期間は堰の近くで釣りをしないでください。",
  },
  // 徳島県
  // 小松島港
  "komatsushima-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "徳島県は、徳島小松島港の本港・金磯・赤石などの地区の岸壁と荷さばき地で、国際航海船舶が利用するとき、正当な理由のない人や車の立入を制限しています。",
      sourceUrls: ["https://www.pref.tokushima.lg.jp/FAQ/docs/00031189"],
      confirmedAt: CONFIRMED,
    },
    notice: "※小松島港では、本港・金磯・赤石地区の岸壁と荷さばき地が、国際航海船舶の利用時に立入制限となります。このときは岸壁に入らないでください。現地のゲートや表示、警備員の案内に従ってください。",
  },
  // 香川県
  // サンポート高松
  "sunport-takamatsu-kagawa": {
    fishingBan: {
      scope: "partial",
      reason: "香川県高松港管理事務所は、サンポート高松に、船舶の安全確保などのため魚釣りを禁止する区域を設けています。区域は県のページの地図で示されています。玉藻防波堤は、強風などの注意報や警報が出ると閉鎖されます。",
      sourceUrls: ["https://www.pref.kagawa.lg.jp/takamatsukokanri/port_takamatsu/kisou2nd3rd.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※サンポート高松には、船舶の安全確保などのため魚釣り禁止の区域があります。釣りの前に、香川県高松港管理事務所のページの地図と現地の表示を確認してください。赤灯台へ向かう玉藻防波堤は、強風・波浪・濃霧などの注意報や警報が出ているとゲートが閉まり、入れません。",
  },
  // 坂出港
  "sakaide-port": {
    fishingBan: {
      scope: "partial",
      reason: "坂出市は、坂出港の国際航海船舶が利用する埠頭や岸壁で、船の接岸中、港湾関係者などあらかじめ認められた人や車以外の立入を制限しています。",
      sourceUrls: ["https://www.city.sakaide.lg.jp/soshiki/kouwanka/sea-zone-security.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※坂出港では、国際航海船舶が利用する埠頭や岸壁が、船の接岸中は立入制限となります。フェンスやゲートのある岸壁には入らず、現地の表示に従ってください。",
  },
  // 愛媛県
  // 伊予市・五色姫海浜公園護岸
  "iyo-goshikihime-kaihin-koen": {
    fishingBan: {
      scope: "full",
      reason: "伊予市は、五色姫海浜公園について「園内釣り禁止です」と案内しています。禁止は公園の園内全体で、公園の護岸も含みます。園内での釣りは控えてください。",
      sourceUrls: ["https://www.city.iyo.lg.jp/shisetsu/shisetsu/koen/gosikihime.html"],
      confirmedAt: CONFIRMED,
    },
    description: "伊予市尾崎にある、伊予灘に面した海浜公園です。伊予市は、五色姫海浜公園の園内での釣りを禁止しています。護岸を含め、園内での釣りは控えてください。",
  },
  // 新居浜マリーナ
  "niihama-marina": {
    fishingBan: {
      scope: "partial",
      reason: "新居浜マリーナは、ご利用案内でマリーナ内での魚釣りを禁止しています。一方、新居浜市は、マリーナと同じマリンパーク新居浜にある親水護岸を、釣りや散策を楽しめる場所として案内しています。",
      sourceUrls: ["https://www.niihama-marina.com/info/riyou", "https://www.city.niihama.lg.jp/soshiki/kouwan/4536.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※新居浜マリーナの中では魚釣りが禁止されています。マリーナの桟橋や防波堤では釣りをしないでください。新居浜市が釣りや散策のできる場所として案内しているのは、マリンパーク新居浜の親水護岸です。現地の表示に従ってください。新居浜市の燧灘に面したマリーナで、マリンパーク新居浜の中にあります。アジ、キス、クロダイなどが狙える海域です。JR予讃線の新居浜駅から車で約15分です。",
    limitedAccess: true,
    safetyNotes: ["マリーナ利用のルールを守る"],
  },
  // 今治港
  "imabari-port": {
    fishingBan: {
      scope: "partial",
      reason: "今治市は、今治港の富田地区以外の防波堤や護岸は一般の人の立入を想定した構造ではなく危険だとして、立ち入らないよう求めています。釣りができる場所として案内しているのは、富田地区の親水防波堤と魚釣護岸です。",
      sourceUrls: ["https://www.city.imabari.ehime.jp/kouwan/kouwan_ryokuchi/", "https://www.city.imabari.ehime.jp/kouwan/hoan/", "https://www.city.imabari.ehime.jp/kouwan/hoan/seigenkuiki.pdf?2"],
      confirmedAt: CONFIRMED,
    },
    description: "※今治市は、今治港のうち富田地区以外の防波堤や護岸などには、危険なため立ち入らないよう求めています。今治地区の大型フェリー岸壁と第一桟橋は、クルーズ船の寄港時は立入禁止です。市が釣りのできる場所として案内しているのは、富田地区の親水防波堤と魚釣護岸です。しまなみ海道の四国側の玄関口にある港です。瀬戸内海の潮流が速く、アジ、マダイ、メバルなどが狙えます。JR予讃線の今治駅から今治地区の港まで、徒歩約15分です。",
    limitedAccess: true,
  },
  // 四国中央市・三島川之江港
  "shikokuchuo-mishima-c8": {
    fishingBan: {
      scope: "partial",
      reason: "四国中央市は、三島川之江港の金子岸壁と村松岸壁の一部について、SOLAS条約に基づくテロ対策のフェンスを設けた区域とし、フェンス内は関係者以外立入禁止と案内しています。",
      sourceUrls: ["https://www.city.shikokuchuo.ehime.jp/soshiki/28/3753.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※三島川之江港では、金子岸壁と村松岸壁の一部がテロ対策のフェンスで囲まれ、フェンス内は関係者以外立入禁止です。フェンスの内側には入らず、現地の表示に従ってください。瀬戸内海の燧灘に面した工業港です。秋はハゼのちょい投げ、冬はカレイの投げ釣り、初夏から秋はサビキ釣りでアジが狙えます。",
  },
  // 高知県
  // 早明浦ダム
  "sameura-dam": {
    fishingBan: {
      scope: "partial",
      reason: "水資源機構の早明浦ダム管理所は、ダム堤体から網場までの間での釣りを禁止しています。また、ダム再生事業の工事のため、ダム管理所の周辺には立ち入れないと案内しています。",
      sourceUrls: ["https://www.water.go.jp/yoshino/ikeda/sameura/custom11.html", "https://www.water.go.jp/yoshino/ikeda/sameura/komen_riyou.html", "https://www.water.go.jp/yoshino/ikeda/saisei/custom29.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※早明浦ダムでは、ダム堤体から網場までの間は釣り禁止です。工事のため、ダム管理所の周辺にも立ち入れません。船で湖面を利用するには事前の登録が必要です。",
  },
  // 福岡県
  // 小倉港赤灯台堤防
  "kokura-port-red-breakwater": {
    fishingBan: {
      scope: "full",
      reason: "北九州市は、岸壁や防波堤などの港湾施設での釣りを、日明海峡海釣り公園などの一部の施設を除いて禁止していると回答しています。小倉港は北九州港の一部で、この堤防を例外とする案内は見つかっていません。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "北九州市小倉北区の小倉港にある、赤い灯台の立つ堤防です。北九州市は、岸壁や防波堤などの港湾施設での釣りを、日明海峡海釣り公園などの一部の施設を除いて禁止しています。この堤防での釣りは控えてください。",
  },
  // 門司港レトロ岸壁
  "moji-retro-ganpeki-s8": {
    fishingBan: {
      scope: "full",
      reason: "北九州市は、岸壁や防波堤などの港湾施設での釣りを、日明海峡海釣り公園などの一部の施設を除いて禁止していると回答しています。門司港レトロ地区にある門司11号岸壁も、名前を挙げて釣り禁止としています。",
      sourceUrls: ["https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "門司港レトロ地区の、関門海峡に面した岸壁です。北九州市は、岸壁や防波堤などの港湾施設での釣りを、日明海峡海釣り公園などの一部の施設を除いて禁止しています。この地区の門司11号岸壁についても、釣りは禁止だと回答しています。ここでの釣りは控えてください。",
  },
  // 福間漁港海浜公園
  "fukuma-kaihin-kouen-w6": {
    fishingBan: {
      scope: "partial",
      reason: "福津市は、福間漁港海浜公園の南防波堤について、港内側を釣り禁止としています。南防波堤は釣りが楽しめる場所として紹介されていますが、港内側では釣りをしないよう注意を呼びかけています。",
      sourceUrls: ["https://www.city.fukutsu.lg.jp/soshiki/nourin/suisan/sisei/sisetu/fukumagyokoukaihinnkouenn.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※福間漁港海浜公園では、南防波堤の港内側が釣り禁止です。港内側では釣りをしないでください。",
  },
  // 苅田港
  "kanda-kou-s8": {
    fishingBan: {
      scope: "partial",
      reason: "福岡県は、国際条約に基づき、苅田港の一部の岸壁と前面の水域を立入制限区域に指定しています。許可を受けた人以外は区域内に出入りできず、県は釣りなどの目的で陸上・海上から立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.fukuoka.lg.jp/contents/kouwanka.html", "https://www.pref.fukuoka.lg.jp/uploaded/attachment/184516.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※苅田港では、本港地区7号・10号・13号岸壁、南港地区10号・7号C岸壁、松山木材岸壁、新松山13号岸壁などが立入制限区域です。福岡県は、釣りなどの目的で立ち入らないよう求めています。フェンスやゲートの中には入らないでください。",
  },
  // 大牟田・三池港
  "miike-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "福岡県は、国際条約に基づき、三池港の一部の岸壁と水域を立入制限区域に指定しています。許可を受けた人以外は区域内に出入りできず、県は釣りなどの目的で陸上・海上から立ち入らないよう求めています。",
      sourceUrls: ["https://www.pref.fukuoka.lg.jp/contents/kouwanka.html", "https://www.pref.fukuoka.lg.jp/uploaded/attachment/159819.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※三池港では、内港北岸壁と荷捌き地、北岸壁8号岸壁、渠内4号岸壁、三井化学第二桟橋が立入制限区域です。福岡県は、釣りなどの目的で立ち入らないよう求めています。フェンスやゲートの中には入らないでください。",
  },
  // 長崎県
  // 佐世保港
  "sasebo-port": {
    fishingBan: {
      scope: "partial",
      reason: "佐世保市は、市港湾部が所管する岸壁や防波堤などの一部で、釣りや関係者以外の立入を禁止しています。禁止場所の位置図には、三浦地区の鯨瀬ターミナル、五番街周辺、国際ターミナルなどが載っています。",
      sourceUrls: ["https://www.city.sasebo.lg.jp/kouwan/koukanri/turi.html", "https://www.city.sasebo.lg.jp/documents/30154/tsurikinshir70630.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※佐世保港では、三浦地区の鯨瀬ターミナル・五番街周辺・国際ターミナルのほか、干尽・前畑・下船越などの各地区に、立入や釣りが禁止の場所があります。出かける前に佐世保市の位置図で確かめ、禁止の場所には入らないでください。長崎県北部の主要な港です。佐世保湾に囲まれた内湾で、アジ、イワシ、シーバス、クロダイなどがいます。港には米軍や自衛隊の施設もあるので、フェンスや看板のある場所には近づかないでください。",
    limitedAccess: true,
  },
  // 大分県
  // 別府北浜岸壁
  "beppu-kitahama-ganpeki": {
    fishingBan: {
      scope: "full",
      reason: "大分県は、港湾区域内で釣りができる場所は別府港餅ヶ浜地区の「オリアナ桟橋」のみだと案内しています。北浜地区は別府港の一部で、北浜ヨットハーバーも管理規程で魚釣りを禁止しています。",
      sourceUrls: ["https://www.pref.oita.jp/soshiki/17300/anatanojinseitaisetuni.html", "https://www.pref.oita.jp/uploaded/life/2274893_4334262_misc.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "別府市中心部の海沿い、別府港北浜地区にある岸壁です。大分県は、港湾区域内で釣りができる場所は餅ヶ浜地区の「オリアナ桟橋」のみだと案内しています。北浜の岸壁での釣りは控えてください。オリアナ桟橋は現在の餅ケ浜桟橋で、別府市は開場時間内の釣りを認めていますが、投げ釣りは条例で禁止しています。",
  },
};

/**
 * 上の釣り場のうち、釣り方や時間も場所全体で決まっているもの（spot-fishing-limits.ts と同じ形）。
 * 出典は fishingBan と同じ管理者のページ。
 */
export const BENCHMARK_1226_LIMITS: Record<string, FishingLimit> = {
  "tomakomai-higashi-ko": {
    label: "釣りは一本防波堤の開放時間だけ（夜は不可）",
    forbidden: ["night"],
    reason: "東港区で釣りができる一本防波堤は、4月から10月の土・日・祝日の日中だけ開放されます（9月は6時から17時、10月は6時から16時）。夜釣りはできません。",
    sourceUrls: ["https://ippon-b.com/"],
    confirmedAt: CONFIRMED,
  },
  "akita-north-breakwater-a13": {
    label: "釣りは開放日の日中だけ（夜は不可）",
    forbidden: ["night"],
    reason: "北防波堤に入れるのは開放日の決まった時間だけです。令和8年度は、5月から9月が6時から18時、4月・10月・11月が7時から16時でした。夜釣りはできません。",
    sourceUrls: ["https://www.pa.thr.mlit.go.jp/akita/100/20200101002000.html"],
    confirmedAt: CONFIRMED,
  },
  "ikari-lake-a12": {
    label: "水面の利用は日の出から日没まで",
    forbidden: ["night"],
    reason: "五十里湖の水面利用ルールで、水面を利用できるのは日の出から日没までと決められています。",
    sourceUrls: ["https://www.ktr.mlit.go.jp/ktr_content/content/000769843.pdf"],
    confirmedAt: CONFIRMED,
  },
  "hayama-port": {
    label: "投げ釣り・まき餌は禁止、夜は閉門",
    forbidden: ["casting", "chum", "night"],
    reason: "葉山港では、投げ釣りと、まきえ・コマセの使用が禁止されています。釣りができるのは8時30分から閉門までで、閉門は10月から3月が17時、4月から6月と9月が18時、7月と8月が19時です。",
    sourceUrls: ["https://www.hayama-port.jp/facilities/", "https://www.pref.kanagawa.jp/docs/wk7/cnt/f11988/p36331.html"],
    confirmedAt: CONFIRMED,
  },
  "kai-shosenkyo-arakawa-a11": {
    label: "遊漁は日の出1時間前から日没1時間後まで",
    forbidden: ["night"],
    reason: "山梨中央漁業協同組合の遊漁規則で、釣りができる時間は日の出の1時間前から日没の1時間後までと決められています。",
    sourceUrls: ["https://www.pref.yamanashi.jp/documents/57627/naikyou2yuugyokisoku260401.pdf"],
    confirmedAt: CONFIRMED,
  },
};
