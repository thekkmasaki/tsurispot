import type { PrefBanEntry } from "./types";

/**
 * 川・湖・河口の残り。漁協の区域が決まらず、確かめ残していた171か所をもう一度調べて見つかった禁止と制限（2027-01-01 確認）。
 * 県をまたぐので1ファイルにまとめた。調べた先と、見つからなかった場所は docs/fishing-ban-pref/inland.md
 */
const CONFIRMED = "2027-01-01";

export const INLAND_ENTRIES: Record<string, PrefBanEntry> = {
  // 荒川岩淵水門（埼玉県）
  "arakawa-iwabuchi-suimon6": {
    fishingBan: {
      scope: "partial",
      reason: "旧岩淵水門（赤水門）には、釣り禁止の場所と立入禁止の場所があると、釣りサイトの東京アングラーズが伝えています。どこまでが禁止かは、同じページの地図で示されています。国の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://www.tokioanglers.com/fishing-spot/tokyo/iwabuchi-suimon/"],
      sourceNote: "釣りサイト1件（2025年5月）の情報です。荒川下流河川事務所の公表は見つかっていません",
      confirmedAt: CONFIRMED,
    },
    description: "※旧岩淵水門（赤水門）には、釣り禁止と立入禁止の場所があると、釣りサイトが伝えています（国の公表は未確認）。水門の上と柵の中には入らず、現地の表示に従ってください。荒川と隅田川が分かれる所で、シーバスやテナガエビ、ハゼが狙えます。JR赤羽駅から歩いて約15分。増水のときや、ダムの放流があるときは近づかないでください。",
  },
  // 塩原ダム湖（栃木県）
  "shiobara-dam-ko6": {
    fishingLimit: {
      label: "舟を使った釣りは1年中禁止",
      reason: "栃木県那珂川漁連の遊漁規則は、箒川の東北本線の鉄橋から上流で、舟を使う釣りを1年中禁止にしています。塩原ダム湖もこの区間に入ります。湖の堤体から上流約200mは、県の決まりで通航も禁止です。",
      sourceUrls: ["https://www.pref.tochigi.lg.jp/g02/suisan/documents/20261014105936.pdf", "https://www.pref.tochigi.lg.jp/h56/hozenkanri/documents/onegai_shiobara.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "栃木県那須塩原市で、箒川をせき止めてできた塩原ダムの湖です。もみじ谷大吊橋がかかっています。舟を使った釣りは、那珂川漁連の遊漁規則で1年中禁止です。ダムの堤体から上流約200mは、通航も禁止されています。岸から釣るときは、那珂川漁連の遊漁券が必要です。",
  },
  // 菅沼（栃木県）
  "suganuma-lake-a11": {
    fishingBan: {
      scope: "partial",
      reason: "菅沼の釣り場を管理する菅沼キャンプ村は、岸からの釣りとえさ釣りはできないと案内しています。釣りができるのは、決められた日の8時から17時に、予約したボートからルアーかフライで釣る場合だけです。",
      sourceUrls: ["https://www.sugenuma.com/fishing", "https://www.sugenuma.com/camp/1972.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※菅沼では、岸からの釣りとえさ釣りは禁止です。菅沼キャンプ村のボートを予約し、釣りができる日に、清水沼と弁天沼の手前でルアーかフライを使うときだけ釣りができます。群馬県片品村の山の上にある、水のきれいな湖です。ニジマスやイワナが対象で、釣った魚は放します。釣りができる日は、出かける前に菅沼キャンプ村の案内で確かめてください。",
    limitedAccess: true,
  },
  // 利根川渡良瀬遊水地（群馬県）
  "tone-watarase-yusuchi": {
    fishingBan: {
      scope: "partial",
      reason: "渡良瀬遊水地アクリメーション振興財団は、谷中湖の北ブロックと橋の上での釣りを禁止しています。谷中ブロックは餌釣りだけ、南ブロックは餌釣りのほかルアーと毛ばりもできると案内しています。",
      sourceUrls: ["https://watarase.or.jp/qa/", "https://www.pref.tochigi.lg.jp/g02/suisan/documents/shimotuga250829.pdf"],
      confirmedAt: CONFIRMED,
    },
    fishingLimit: {
      label: "日没から日の出までは釣り禁止",
      forbidden: ["night"],
      reason: "下都賀漁協の遊漁規則で、釣りができるのは日の出から日没までです。",
      sourceUrls: ["https://www.pref.tochigi.lg.jp/g02/suisan/documents/shimotuga250829.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※谷中湖の北ブロックと、谷中湖の橋の上は釣り禁止です。谷中ブロックは餌釣りだけで、ルアーと毛ばりを使えるのは南ブロックです。遊水地の釣りには、下都賀漁協の釣り券が必要です。群馬・栃木・埼玉・茨城の県境に広がる遊水地です。ブラックバスやヘラブナ、ナマズなどが対象です。利用できる時間と休みの日は、遊水地の案内で確かめてください。",
  },
  // 丹生湖（群馬県）
  "niuko": {
    fishingBan: {
      scope: "partial",
      reason: "丹生湖の管理釣り場は、堤の改修のため2017年9月で営業を終え、水位が大きく下がったままだと、釣りサイト3件が伝えています。岸からの釣りを禁止する看板もあるとされています。",
      basis: "unofficial",
      sourceUrls: ["https://bunbun.hatenablog.com/entry/2012/12/23/124427", "https://www.wakasagi-tsuri.com/nyuuko/", "https://www.wakasagituri.info/spot/nyuuko/"],
      sourceNote: "釣りサイト3件の情報です。富岡市の資料は、サイトを読み込めず本文を確認できていません",
      confirmedAt: CONFIRMED,
    },
    description: "※丹生湖の釣り場は、堤の改修で2017年から休業中で、岸からの釣りも禁止の看板があると、釣りサイトが伝えています。再開しているかを、先に富岡市か丹生湖管理棟に確認してください。富岡市にある農業用のため池です。以前はヘラブナとワカサギの釣り場でした。",
    limitedAccess: true,
  },
  // 鳴沢湖（群馬県）
  "narusawako-tsuri6": {
    fishingLimit: {
      label: "釣り場は10〜2月・16時まで",
      reason: "鳴沢湖は高崎市の釣り場です。市は、釣り場の営業を2026年10月1日から2027年2月28日まで、時間を6時30分から16時まで、休みを火曜日と年末年始と案内しています。営業日のほかに釣りができるという案内はありません。",
      sourceUrls: ["https://www.city.takasaki.gunma.jp/page/6469.html"],
      confirmedAt: CONFIRMED,
    },
    description: "高崎市箕郷町にある農業用のため池で、市が釣り場を開いています。営業は2026年10月1日から2027年2月28日までの6時30分から16時で、火曜日と年末年始は休みです。ワカサギ釣りの浮桟橋と貸しボートがあり、入漁料がかかります。2027年度のワカサギ釣りは、堤の調査のため中止の見込みです。",
  },
  // 丸沼（群馬県）
  "marunuma-tsuri6": {
    fishingLimit: {
      label: "釣りは4月下旬〜11月・日没まで",
      forbidden: ["night"],
      reason: "丸沼の釣り場を管理する環湖荘は、釣りの時期を4月下旬から11月末まで、時間を朝から日没までと決めています。サビキ、枝針、まき餌、リールを使ったぶっこみ釣り、舟の持ち込みは禁止です。",
      sourceUrls: ["https://www.marunuma.com/fishing/"],
      confirmedAt: CONFIRMED,
    },
    description: "群馬県片品村の標高1,430mにある湖です。環湖荘が釣り場を管理していて、入漁料がかかります。釣りができるのは4月下旬から11月末までの、朝から日没までです。ニジマスやイワナが対象です。まき餌とサビキ、リールを使ったぶっこみ釣り、舟の持ち込みは禁止なので、舟釣りは貸しボートを使ってください。",
    methods: { koi: null },
  },
  // 近藤沼（群馬県）
  "kondounuma6": {
    fishingLimit: {
      label: "夜釣りと舟釣りは1年中禁止",
      forbidden: ["night"],
      reason: "近藤沼漁協の遊漁規則は、近藤沼の全体で、日の入りから日の出までの釣りを1年中禁止にしています。舟からの釣りも、1年中禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/602163.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "群馬県館林市にある沼で、近藤沼漁協の遊漁券が必要です。日の入りから日の出までの釣りと、舟からの釣りは、1年中禁止です。岸から、ヘラブナやコイなどを日中に狙います。竿は2本までです。釣りの前に、現地の標識を確かめてください。",
  },
  // 丸沼・ボート釣り（群馬県）
  "marunuma-boat-a9": {
    fishingLimit: {
      label: "釣りは4月下旬〜11月・日没まで",
      forbidden: ["night"],
      reason: "丸沼の釣り場を管理する環湖荘は、釣りの時期を4月下旬から11月末まで、時間を朝から日没までと決めています。サビキ、枝針、まき餌、リールを使ったぶっこみ釣り、舟の持ち込みは禁止です。",
      sourceUrls: ["https://www.marunuma.com/fishing/"],
      confirmedAt: CONFIRMED,
    },
    description: "群馬県片品村の標高約1,400mにある湖、丸沼のボート釣りです。環湖荘の貸しボートを使い、自分の舟は持ち込めません。釣りができるのは4月下旬から11月末までの、朝から日没までです。ルアーでニジマスやヒメマスを狙います。まき餌とサビキは禁止です。入漁料とボート代がかかります。",
  },
  // 神流川（藤岡・鬼石地区）（群馬県）
  "kannagawa-fujioka-onishi-a12": {
    fishingBan: {
      scope: "partial",
      reason: "神流川漁協の遊漁規則は、神水ダムの上流（左岸250m・右岸660m）から下流100mまでと、神泉橋のまわりの神流川を、1年中、釣り禁止にしています。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/602160.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※神水ダムの上流（左岸250m・右岸660m）から下流100mまでと、神泉橋のまわりは、1年中、釣り禁止です。釣りをするなら、この区間を離れて、現地の標識を確かめてください。群馬と埼玉の県境を流れる清流で、鬼石のあたりはアユの友釣りの川として知られます。",
  },
  // 利根川・神栖地区河口域（茨城県）
  "tonegawa-kamisu-kakou-a12": {
    fishingBan: {
      scope: "partial",
      reason: "茨城県と千葉県の漁業調整規則は、神栖市宝山の利根川河口堰の管理橋の上流端から上流110mまでと、下流端から下流110mまでを、1年中、すべての魚の採捕禁止にしています。",
      sourceUrls: ["https://www.pref.ibaraki.jp/koho/kurashi-qanda/kyoiku-bunka/yoka-recreation/kawa_kosyou.html", "https://www.pref.chiba.lg.jp/suisan/gyogyou/kawazuri/documents/20250307kisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※利根川河口堰（神栖市宝山）の管理橋から上流110mまでと下流110mまでは、1年中、すべての魚の釣りが禁止です。釣りをするなら、堰から離れた場所を選んでください。利根川の下流の、海水がまじる所です。シーバスとハゼが対象です。",
  },
  // 久美浜（京都府）
  "kumihama-tsuri": {
    fishingBan: {
      scope: "partial",
      reason: "京都府漁業調整規則は、久美浜湾の湾口で、魚釣りを含めて水産動植物をとることを全面的に禁止し、罰則もあります。湾内も多くの魚が漁業権の対象で、遊漁者がとると密漁にあたると府は案内しています。",
      sourceUrls: ["https://www.pref.kyoto.jp/suiji/isoasobirule.html", "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※久美浜湾の湾口は、京都府の規則で魚釣りが全面的に禁止されています。湾内も多くの魚が漁業権の対象で、遊漁者がとると密漁にあたると府が案内しています。京丹後市の久美浜湾は、砂州で日本海と区切られた内湾です。岸からの釣りはせず、釣りをするなら漁協や筏の営業者に確かめてから出かけてください。",
    limitedAccess: true,
  },
  // 紀ノ川下流（和歌山市）（和歌山県）
  "kinokawa-lower-unagi": {
    fishingBan: {
      scope: "partial",
      reason: "和歌山県漁業調整規則は、和歌山市園部の紀の川大堰のまわり（上流は水管橋の上流端まで、下流は下流量水塔の下流端まで）を、水産動植物の採捕の禁止区域にしています。掲載の有本は、大堰に近い南側の岸です。",
      sourceUrls: ["https://www.pref.wakayama.lg.jp/prefg/010100/reiki/reiki_honbun/k501RG00001556.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※紀の川大堰のまわり（上流の水管橋の上流端から、下流量水塔の下流端まで）は、県の規則で採捕禁止です。ウナギも釣れません。有本のあたりで釣るときは、大堰から離れた下流側で、現地の標識を確かめてください。和歌山市内を流れる紀の川の下流で、ウナギやナマズ、シーバスが対象です。夜はヘッドライトを使い、足元に気をつけてください。",
  },
  // 大和郡山（金魚池周辺用水路）（奈良県）
  "yamatokoriyama-tanago": {
    fishingLimit: {
      label: "ニッポンバラタナゴは捕獲禁止",
      reason: "ニッポンバラタナゴは、奈良県の条例の「特定希少野生動植物」です。生きているものをとったり傷つけたりすることは禁止で、罰則もあります。ほかのタナゴやフナの釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.nara.lg.jp/n094/18070.html", "https://www.pref.nara.lg.jp/n094/14051.html"],
      confirmedAt: CONFIRMED,
    },
    description: "金魚の養殖で知られる奈良県大和郡山市の、田畑のまわりの水路です。小さな竿でタナゴやフナ、オイカワを狙います。ニッポンバラタナゴは、奈良県の条例でとることが禁止され、罰則もあります。似た魚もいるので、見分けがつかない魚はすぐに放してください。金魚の養殖池には入らず、農作業のじゃまにならないようにしてください。",
  },
  // 室生川渓流（奈良県）
  "murogawa-keiryu-a13": {
    fishingBan: {
      scope: "partial",
      reason: "奈良県漁業調整規則は、宇陀市室生の室生寺の正面にかかる参橋（太鼓橋）から、室生川の上流100mと下流100mまでを、水産動植物の採捕の禁止区域にしています。",
      sourceUrls: ["https://www.pref.nara.jp/secure/249582/gyogyoutyouseikisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※室生川は、室生寺の正面の太鼓橋から上流100mと下流100mまでが、県の規則で採捕禁止です。この区間では釣りができません。釣りをするなら、室生寺の前から離れた場所を選んでください。奈良県宇陀市の山あいの川です。釣りの前に、漁協の遊漁券と釣れる期間を確かめてください。",
  },
  // 飛騨川・金山付近（岐阜県）
  "hidagawa-kanayama-a9": {
    fishingBan: {
      scope: "partial",
      reason: "岐阜県は、飛騨川の発電所のえん堤のまわりを、4月1日から8月31日まで、すべての魚の採捕禁止にしています。大船渡発電所は上流60mから下流100m、七宗発電所（下呂市金山町井尻）は上流50mから下流100mです。",
      sourceUrls: ["https://www.pref.gifu.lg.jp/page/421473.html", "https://www.pref.gifu.lg.jp/uploaded/attachment/367981.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※金山のあたりの飛騨川では、大船渡発電所のえん堤の上流60m〜下流100mなど、発電所のえん堤のまわりが、4月1日から8月31日まで釣り禁止です。えん堤から離れた場所を選び、現地の標識を確かめてください。下呂市金山町を流れる飛騨川の中流で、夏はアユの友釣りの川として知られます。遊漁券が必要です。",
  },
  // 海津・長良川河口堰付近（岐阜県）
  "kaizu-nagarakawa-kakouzeki-a13": {
    fishingBan: {
      scope: "partial",
      reason: "長良川河口堰を管理する水資源機構は、堰とぶつかる事故を防ぐため、堰の上流200mから下流250mまでの川を、立入禁止水域にしています。目印は赤い標柱と黄色いブイです。",
      sourceUrls: ["https://www.water.go.jp/chubu/nagara/03_oshirase/150619_sekisyuuhen/tachiirikinshi1.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※長良川河口堰の上流200mから下流250mまでの川は、立入禁止水域です（水資源機構）。ボートや立ち込みで入らないでください。釣りをするなら、赤い標柱と黄色いブイの外側で、堰から離れた場所を選んでください。長良川の河口堰の近くの、海水がまじる所です。シーバスとハゼが対象です。",
  },
  // 羽田空港周辺護岸（東京都）
  "haneda-airport-gogan": {
    fishingLimit: {
      label: "堤防の利用は日の出から日没まで",
      forbidden: ["night"],
      reason: "大田区は、羽田空港一丁目の多摩川の高潮堤防について、現地に表示した立入禁止区域に入らないことと、利用できるのは日の出から日没までであることを案内しています。",
      sourceUrls: ["https://www.city.ota.tokyo.jp/seikatsu/sumaimachinami/haneda_airport/hgw/waterside/takashioteibou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "羽田空港のそばの、多摩川の河口の堤防です。大田区は、羽田空港一丁目の堤防を使えるのは日の出から日没までで、現地に表示した立入禁止区域には入らないよう案内しています。夜の釣りはできません。空港の護岸へは入らないでください。日中はシーバスやハゼ、クロダイが対象です。天空橋駅から歩いて約10分です。",
  },
  // 奥多摩湖（東京都）
  "okutama-ko6": {
    fishingLimit: {
      label: "夜釣りとボートは禁止",
      forbidden: ["night"],
      reason: "小河内漁協の遊漁規則で、日没から日の出までは釣りができません。奥多摩観光協会は、湖面を使ったボート遊びなどもできないと案内しています。釣りをするなら、岸からになります。",
      sourceUrls: ["https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/9-yugyo_2", "https://www.okutama.gr.jp/site/sightseeing/"],
      confirmedAt: CONFIRMED,
    },
    description: "東京都の西の端、奥多摩町にあるダムの湖です。奥多摩観光協会は、湖面を使ったボート遊びなどはできないと案内しています。釣りは岸からになり、ブラックバスやニジマス、コイなどが対象です。流れこむ川には漁協の区域があり、遊漁券がいります。水位が大きく変わるので、足元に気をつけてください。",
    methods: { wakasagi: "岸からのワカサギ釣り" },
  },
  // 水元公園（東京都）
  "mizumoto-koen6": {
    fishingBan: {
      scope: "partial",
      reason: "水元公園の釣りの決まりをまとめた個人のブログによると、小合溜で釣りができるのは、リールの無いのべ竿だけです。ルアーと投げ釣りは禁止で、園内には釣り禁止の池もあります。都立公園条例は、許可なく魚をとることを禁止しています。",
      basis: "unofficial",
      sourceUrls: ["https://mizumoto-koen.blogspot.com/2025/12/fishing-rule-of-mizumoto-park.html", "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/Tokyo-Metropolitan-Park-Ordinance-pdf"],
      sourceNote: "のべ竿だけという決まりは、現地の看板の写真（2019〜2023年）をもとにした個人のブログの情報で、公式の文は確認できていません。公式に確認できるのは、都立公園で許可なく魚をとることを禁止する条例です",
      confirmedAt: CONFIRMED,
    },
    description: "※小合溜では、ルアーや投げ釣りなど、リールを使う釣りは禁止との情報があります。園内には釣り禁止の池もあります。のべ竿だけを使い、現地の看板で釣りができる場所を確かめてください。東京都葛飾区にある、水辺の広い都立公園です。のべ竿のウキ釣りで、ヘラブナやタナゴを狙います。JR金町駅からバスで約10分です。",
    methods: { blackbass: "", haze: "", bluegill: "ウキ釣り", raigyo: "", koi: "ウキ釣り" },
  },
  // 石神井公園三宝寺池（東京都）
  "shakujii-sanpoji6": {
    fishingBan: {
      scope: "partial",
      reason: "釣り情報のサイト2件が、三宝寺池は釣り禁止で、石神井公園で釣りができるのは石神井池の一部だけだと伝えています。都立公園条例も、許可なく魚をとることを禁止しています。",
      basis: "unofficial",
      sourceUrls: ["https://tokyo360photo.com/syakujii-park-fishing", "https://www.dojo.love/entry/2019/05/06/2019%E5%B9%B4%E7%9F%B3%E7%A5%9E%E4%BA%95%E5%85%AC%E5%9C%92%E3%81%AE%E9%87%A3%E3%82%8A%E6%9C%80%E6%96%B0%E6%83%85%E5%A0%B1%28%E4%BA%8B%E5%89%8D%E8%AA%BF%E6%9F%BB%E7%B7%A8%29", "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/Tokyo-Metropolitan-Park-Ordinance-pdf"],
      sourceNote: "三宝寺池が釣り禁止という記述は、釣り情報サイト（2022年7月）と個人のブログ（2019年5月）の情報で、名指しの公式の文は確認できていません。公式に確認できるのは、都立公園で許可なく魚をとることを禁止する条例です",
      confirmedAt: CONFIRMED,
    },
    description: "※三宝寺池は、池の全体が釣り禁止との情報があります。竿を出さないでください。釣りができるとされるのは、となりの石神井池の北側の一部だけで、のべ竿に限られます。現地の看板で必ず確かめてください。練馬区の石神井公園にある池で、水辺の植物は国の天然記念物です。散策や野鳥の観察を楽しむ所です。",
    limitedAccess: true,
  },
  // 浮間公園（荒川）（東京都）
  "ukima-park-arakawa-a11": {
    fishingLimit: {
      label: "投げ釣り・ルアー釣りは禁止",
      forbidden: ["casting", "lure"],
      reason: "東京都公園協会は、浮間公園の浮間ヶ池を無料の釣り場として開放し、投げ釣りとルアー釣りは禁止と案内しています。ヘラブナやコイを、のべ竿のウキ釣りでねらう池です。",
      sourceUrls: ["https://www.tokyo-park.or.jp/park/ukima/index.html"],
      confirmedAt: CONFIRMED,
    },
    description: "東京都北区と板橋区にまたがる浮間公園の、浮間ヶ池です。無料の釣り場として開放されていて、ヘラブナやコイをのべ竿のウキ釣りで狙います。投げ釣りとルアー釣りは禁止です。JR埼京線の浮間舟渡駅から歩いて約1分。園内のバードサンクチュアリには入れません。",
    methods: { koi: "ウキ釣り" },
  },
  // 酒匂川河口（神奈川県）
  "sakawagawa-kakko6": {
    fishingLimit: {
      label: "河口ではアユは1年中とれない",
      reason: "神奈川県の海区漁業調整委員会は、小田原市東町と西酒匂の標識を結ぶ線から酒匂川の河口までで、アユをとることを、6月1日〜10月14日と12月に禁止しています。ほかの時期も禁漁なので、河口ではアユを1年中とれません。",
      sourceUrls: ["https://www.pref.kanagawa.jp/docs/m2g/cnt/f417344/p431491.html", "https://www.pref.kanagawa.jp/documents/4140/sakawagawashiji.pdf"],
      confirmedAt: CONFIRMED,
    },
    methods: { ayu: null },
  },
  // 平塚・相模川河口左岸（神奈川県）
  "hiratsuka-sagamigawa-sagan-a13": {
    fishingBan: {
      scope: "partial",
      reason: "相模川漁連の遊漁規則は、寒川取水えん堤の上流100mから、下流の神川橋までの相模川を、釣りをしてはいけない区域にしています。掲載の住所の平塚市田村は、この神川橋のそばです。",
      sourceUrls: ["https://www.pref.kanagawa.jp/documents/31525/20260601sagamikisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※平塚市田村の近くの相模川は、神川橋から上流が、寒川取水えん堤の上流100mまで、1年中、釣り禁止です（相模川漁連の遊漁規則）。釣りをするなら、神川橋より下流の河口側を選んでください。相模川の河口の左岸で、シーバスとハゼが対象です。",
  },
  // 白樺湖（長野県）
  "shirakabako-nagano": {
    fishingLimit: {
      label: "夜釣りは禁止",
      forbidden: ["night"],
      reason: "釣り情報のサイト2件が、白樺湖では夜釣りが禁止で、ボート店の桟橋とその近くでも釣りができないと伝えています。釣りには1日1,000円ほどの入漁券がいるとしています。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/koushinetu/nagano/shirakabako/", "https://mourasuru.com/sirakabak/"],
      sourceNote: "釣り情報サイト2件の記述です（日付の記載なし）。湖の管理者や茅野市・立科町による公式の公表は確認できていません",
      confirmedAt: CONFIRMED,
    },
  },
  // 美鈴湖（長野県）
  "misuzuko-nagano": {
    fishingLimit: {
      label: "まき餌は禁止・釣った魚は放す",
      reason: "美鈴湖の釣りを案内しているウテナ荘は、ヘラブナ釣りの規定で、まき餌と、残ったエサを湖に捨てることを禁止しています。釣った魚は放す決まりです。",
      sourceUrls: ["https://misuzuko-tsuri.jp/herabuna"],
      confirmedAt: CONFIRMED,
    },
  },
  // 聖湖（長野県）
  "hijiriko-nagano": {
    fishingBan: {
      scope: "partial",
      reason: "麻績村の観光サイトは、聖湖では、決められた桟橋のほかは釣り禁止区域だと案内しています。桟橋は、街道・一本杉・崖・公園下・白樺の5か所です。",
      sourceUrls: ["https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※聖湖で釣りができるのは、決められた5つの桟橋だけです。それ以外の場所は釣り禁止区域です（麻績村）。生エサは使えません。釣りの時期は、氷がとける4月上旬から、凍る12月中旬までです。麻績村の聖高原にある湖で、へら鮒釣りで知られます。桟橋は木製で、全部で約400mあります。料金がかかります。ワカサギは今はいないとの指摘があります。",
    limitedAccess: true,
  },
  // 聖湖（麻績村）（長野県）
  "hijirilake-omi-a11": {
    fishingBan: {
      scope: "partial",
      reason: "麻績村の観光サイトは、聖湖では、決められた桟橋のほかは釣り禁止区域だと案内しています。桟橋は、街道・一本杉・崖・公園下・白樺の5か所です。",
      sourceUrls: ["https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※聖湖で釣りができるのは、決められた5つの桟橋だけです。それ以外の場所は釣り禁止区域です（麻績村）。生エサは使えません。釣りの時期は、氷がとける4月上旬から、凍る12月中旬までです。麻績村の標高約900mにある静かな湖です。ヘラブナが対象で、料金がかかります。",
    limitedAccess: true,
  },
  // 天塩川（北海道）
  "teshiogawa-trout": {
    fishingLimit: {
      label: "河口付近は5〜11月サケ・マス釣り禁止",
      reason: "北海道の規則で、天塩川の河口付近の海では、サケとマスの採捕が禁止されています。範囲は河口の左右の海岸それぞれ約1,000m、沖へ2,000mで、期間は5月1日から11月30日です（令和6年度の実績）。川の中では、サケ・サクラマス・カラフトマスを1年中とれません。",
      sourceUrls: ["https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/8/_/P22-P23.pdf", "https://www.pref.hokkaido.lg.jp/fs/1/3/1/2/9/7/1/7/_/P20-P21.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 北上川追波湾（宮城県）
  "kitakami-oppa-wan6": {
    fishingLimit: {
      label: "河口近くは9〜12月サケ釣り禁止",
      reason: "宮城県漁業調整規則により、追波川（北上川の河口）の河口の中央から半径1,000m以内の海では、9月1日から12月31日までサケをとることが禁止されています。川の中では、サケは1年中とれません。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.miyagi.jp/documents/25065/gyogyochoseikisoku_260109.pdf", "https://www.pref.miyagi.jp/soshiki/suishin/naisuikisoku.html"],
      confirmedAt: CONFIRMED,
    },
    description: "宮城県石巻市で、北上川（追波川）が追波湾に注ぐ河口です。シーバスやハゼ、カレイが対象です。秋にはサケがのぼりますが、河口の中央から半径1,000m以内の海では、9月1日から12月31日までサケをとることが禁止されています。川の中では、サケは1年中とれません。増水のときは近づかないでください。",
  },
  // 亘理町鳥の海（宮城県）
  "watari-torinoumi-a11": {
    fishingBan: {
      scope: "partial",
      reason: "亘理町は、鳥の海に面した荒浜漁港の区域内（陸閘の内側）を関係者以外立入禁止にしています。町の図では、北側と西側の岸壁、フィッシャリーナの一帯が立入禁止です。東側の釣りデッキは区域の外に描かれています。",
      sourceUrls: ["https://www.town.watari.miyagi.jp/work/detail.php?content=1221"],
      confirmedAt: CONFIRMED,
    },
    description: "※鳥の海に面した荒浜漁港の北側・西側の岸壁とフィッシャリーナの一帯は、関係者以外立入禁止です（亘理町）。釣りは、区域の外にある東側の釣りデッキなど、看板で入れると分かる所でお願いします。宮城県亘理町の、海とつながる入り江です。ハゼが多く、シーバスやカレイも対象です。",
    limitedAccess: true,
  },
  // 庄川河口（射水）（富山県）
  "shogawa-kakou-imizu-a12": {
    fishingLimit: {
      label: "河口の海は10〜12月サケ釣り禁止",
      reason: "富山県の規則で、庄川の河口付近の決められた海では、10月1日から12月31日までサケをとることが禁止されています。ほかの魚の釣りを禁じる内容ではありません。シーバスやクロダイは対象の外です。",
      sourceUrls: ["https://www.pref.toyama.jp/1615/kurashi/sportsleisure/leisure/kj00005838.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 魚津・片貝川河口（富山県）
  "uozu-katakaigawa-kakou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "呉東内水面漁協の遊漁規則は、片貝川と布施川のうち、富山地方鉄道の鉄橋の下流端から下流を、9月20日から10月31日まで釣り禁止にしています。対象はアユ・ヤマメ・イワナです。県の規則で、河口付近の海では10月1日から12月31日までサケもとれません。",
      sourceUrls: ["https://www.pref.toyama.jp/documents/7062/4_katakai_goto.pdf", "https://www.pref.toyama.jp/1615/kurashi/sportsleisure/leisure/kj00005838.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※片貝川の富山地方鉄道の鉄橋から下流は、9月20日から10月31日まで、アユ・ヤマメ・イワナの釣りが禁止です。河口の海では、10月から12月までサケもとれません。クロダイやアジは対象に入っていません。富山湾に注ぐ片貝川の河口です。クロダイとアジが対象です。",
  },
  // 美祢市別府弁天池（山口県）
  "mine-beppu-bentenike": {
    fishingBan: {
      scope: "partial",
      reason: "美祢市の観光案内は、別府弁天池の水は地域の飲み水でもあるため、池に手や足を浸けることを禁止しています。釣りの案内があるのは、池のとなりにある美祢市養鱒場の釣り堀だけです。",
      sourceUrls: ["https://karusuto.com/spot/beppubentenike/", "https://yamaguchi-tourism.jp/spot/detail_14482.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※別府弁天池は地域の飲み水の池で、手や足を浸けることは禁止です。釣りの案内があるのは、となりの美祢市養鱒場の釣り堀（9時から16時）だけです。釣りは釣り堀でお願いします。青くすきとおった湧き水の池で、日本名水百選に選ばれています。となりの釣り堀では、ニジマスをエサ釣りで釣れます。中国自動車道の美祢ICから車で約15分です。",
    methods: { amago: null, yamame: null },
  },
  // 高梁川河口護岸（岡山県）
  "takahashigawa-kakou": {
    fishingBan: {
      scope: "partial",
      reason: "高梁川漁協は、倉敷市玉島上成の潮止めの堰（河口から約2.7km）の下流端から上流250mまでを、毎年10月1日から31日まで、すべての魚の釣り禁止にしています。堰より下流の河口は、この禁止の区域に入っていません。",
      sourceUrls: ["https://takahashigawa.jp/about/index4.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※高梁川の玉島上成の潮止めの堰は、下流端から上流250mまで、毎年10月はすべての魚の釣りが禁止です。堰より下流は、この禁止の区域に入っていません。倉敷市を流れる高梁川の河口の護岸です。シーバスやクロダイ、ハゼが対象です。増水のときは近づかないでください。",
  },
  // 宮古港閉伊川河口（岩手県）
  "miyako-heigawa-mouth": {
    fishingLimit: {
      label: "河口の海は9〜2月サケ釣り禁止",
      reason: "岩手県の規則で、閉伊川の河口付近の決められた海では、9月1日から翌年2月末日までサケをとることができません。範囲は、宮古港の出崎防波堤の南端、藤原防波堤の東端、藤原地区の県営3号上屋の北端を順に結んだ線の内側です。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 盛川河口（岩手県）
  "sakarigawa-kakou6": {
    fishingLimit: {
      label: "河口の海は9〜2月サケ釣り禁止",
      reason: "岩手県の規則で、盛川の河口付近の決められた海では、9月1日から翌年2月末日までサケをとることができません。範囲は、大船渡町の永沢と笹崎の境と、赤崎町の弁天崎の北端を結んだ線の内側です。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 宮古閉伊川河口（岩手県）
  "miyako-heigawa-kakou-e8": {
    fishingLimit: {
      label: "河口の海は9〜2月サケ釣り禁止",
      reason: "岩手県の規則で、閉伊川の河口付近の決められた海では、9月1日から翌年2月末日までサケをとることができません。範囲は、宮古港の出崎防波堤の南端、藤原防波堤の東端、藤原地区の県営3号上屋の北端を順に結んだ線の内側です。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 信濃川中流（長岡〜小千谷）（新潟県）
  "shinanogawa-nagaoka": {
    fishingBan: {
      scope: "partial",
      reason: "魚沼漁協の遊漁規則は、小千谷市の信濃川にある妙見堰の上流2,500mから下流500mまでを、魚道と閘門もふくめて釣り禁止にしています。新潟県の規則でも、妙見堰のあたりに採捕禁止の区域があります。小千谷発電所の放水口のまわりも、釣り禁止です。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/uploaded/attachment/474595.pdf", "https://www.pref.niigata.lg.jp/sec/suisan/1229889672774.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※信濃川の妙見堰（小千谷市）は、上流2,500mから下流500mまで、魚道もふくめて釣り禁止です。小千谷発電所の放水口のまわりも釣り禁止です。釣りは、堰から離れた場所でお願いします。長岡から小千谷にかけての信濃川の中流です。コイやフナ、ナマズ、初夏からはアユの友釣りが対象です。遊漁券が必要です。",
  },
  // 米代川河口（秋田県）
  "yoneshirogawa-kakou6": {
    fishingLimit: {
      label: "サケ・マスの採捕禁止（河口付近・期間あり）",
      reason: "秋田県の漁業調整規則で、米代川の河口中央から半径1,000m以内の海では、「ます」が3月1日から5月31日まで、「さけ」が一年を通して採捕禁止です。シーバスやハゼなど、ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/%E7%A7%8B%E7%94%B0%E5%B7%9D%E9%87%A3%E3%82%8A%E3%82%AC%E3%82%A4%E3%83%89.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 秋田市雄物川河口左岸（秋田県）
  "akita-omonogawa-left-a12": {
    fishingLimit: {
      label: "サケ・マスの採捕禁止（河口付近・期間あり）",
      reason: "秋田県の漁業調整規則で、雄物川の河口中央から半径1,000m以内の海では、「ます」が3月1日から5月31日まで、「さけ」が一年を通して採捕禁止です。シーバスやハゼなど、ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/%E7%A7%8B%E7%94%B0%E5%B7%9D%E9%87%A3%E3%82%8A%E3%82%AC%E3%82%A4%E3%83%89.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 八戸新井田川河口（青森県）
  "hachinohe-niidagawa-kakou": {
    fishingLimit: {
      label: "サケ釣り禁止（河口付近・秋の期間）",
      reason: "青森県東部海区漁業調整委員会の指示で、新井田川と馬淵川の河口付近の八戸港内では、2026年10月1日から12月31日まで、さお釣りと手釣りでサケをとることが禁止されています。八戸大橋の下流端から河口までも含みます。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 十三湖河口（青森県）
  "jusanko-kakou6": {
    fishingLimit: {
      label: "十三湖の水戸口周辺はまき餌釣り禁止",
      reason: "青森県西部海区漁業調整委員会の指示で、十三湖の水戸口（海への出口）の中央から半径1,000m以内では、遊漁者のまき餌釣りが禁止されています。今の指示の期間は2027年3月31日までです。まき餌を使わない釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
      confirmedAt: CONFIRMED,
    },
    description: "青森県の津軽半島にある十三湖の、海への出口です。シジミの湖として知られ、ハゼやスズキ、カレイが対象です。海への出口の中央から半径1,000m以内では、遊漁者のまき餌釣りが禁止されています（2027年3月31日まで）。ちょい投げやルアーなど、まき餌を使わない釣りをしてください。",
    methods: { kurodai: "ウキ釣り" },
  },
  // まんのう町琴南ダム（満濃池）（香川県）
  "manno-mannoike": {
    fishingBan: {
      scope: "partial",
      reason: "満濃池は釣り禁止と、複数の釣りサイトや質問サイトが伝えています。香川県の漁業権の一覧では、満濃池に魚の養殖のための区画漁業権があります。池は満濃池土地改良区が管理する農業用のため池です。釣り禁止を書いた公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://basszero.com/mannouike-bass-fishing-ban/", "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-391.pdf"],
      sourceNote: "釣り禁止は釣りサイト（2022年6月更新）の情報です。養殖の漁業権と、池の管理者は公式の資料で確かめました",
      confirmedAt: CONFIRMED,
    },
    description: "※満濃池は、池の全体が釣り禁止との情報があります（公式の案内は未確認）。農業用のため池で、養殖の漁業権もあります。満濃池土地改良区が認めた場合のほかは、釣りを控えてください。香川県まんのう町にある、日本でいちばん大きい農業用のため池です。空海が直した池として、また桜の名所として知られます。",
    limitedAccess: true,
  },
};
