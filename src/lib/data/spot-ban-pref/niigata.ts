import type { PrefBanEntry } from "./types";

/** 新潟県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/niigata.md */
const CONFIRMED = "2026-12-31";

export const NIIGATA_ENTRIES: Record<string, PrefBanEntry> = {
  // 柏崎港
  "kashiwazaki-port": {
    fishingBan: {
      scope: "full",
      reason: "柏崎港を管理する新潟県は、突然の高波や天候の急変、荷役作業などの危険があるとして、港内への関係者以外の立入りを禁止しています。釣りを目的に入らないよう求めており、柵や看板を置いて見回っています（2026年6月18日更新）。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/kashiwazaki_seibi/kouwantatiiri.html", "https://www.pref.niigata.lg.jp/sec/kashiwazaki_seibi/1356887931777.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟県柏崎市の市街地に近い港で、長い防波堤と貨物のふ頭があります。港を管理する新潟県が港内への関係者以外の立入りを禁止しているため、防波堤でも岸壁でも釣りはできません。柵や看板の先へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 佐渡・両津港東埠頭
  "sado-ryotsu-higashi-futo": {
    fishingBan: {
      scope: "full",
      reason: "両津港を受け持つ新潟県佐渡地域振興局は、高波や天候の急変、荷役作業などの危険があるとして、港湾と漁港の中への関係者以外の立入りを禁止しています（2026年2月13日更新）。柵や看板を置き、見回りもしています。ふ頭や防波堤で釣りはできません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/site/sado-seibi-kouwan/", "https://www.pref.niigata.lg.jp/sec/sado_seibi/1200934848851.html"],
      confirmedAt: CONFIRMED,
    },
    description: "佐渡の玄関口、両津港にあるふ頭です。港を受け持つ新潟県が、港湾の中への関係者以外の立入りを禁止しているため、ここで釣りはできません。フェリーや貨物船が出入りし、荷役の作業もあります。柵や看板の先へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 柏崎港中央ふ頭
  "kashiwazaki-ko-chuo-futo": {
    fishingBan: {
      scope: "full",
      reason: "柏崎港を管理する新潟県は、突然の高波や天候の急変、荷役作業などの危険があるとして、港内への関係者以外の立入りを禁止しています。釣りを目的に入らないよう求めており、柵や看板を置いて見回っています（2026年6月18日更新）。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/kashiwazaki_seibi/kouwantatiiri.html", "https://www.pref.niigata.lg.jp/sec/kashiwazaki_seibi/kouwanjigyo2.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟県柏崎市の柏崎港にある、貨物船が使うふ頭です。港を管理する新潟県が港内への関係者以外の立入りを禁止しているため、ここで釣りはできません。荷役の作業や船の出入りがあります。柵や看板の先へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 佐渡・両津港
  "sado-ryotsu-kou": {
    fishingBan: {
      scope: "full",
      reason: "両津港を受け持つ新潟県佐渡地域振興局は、高波や天候の急変、荷役作業などの危険があるとして、港湾と漁港の中への関係者以外の立入りを禁止しています（2026年2月13日更新）。柵や看板を置き、見回りもしています。両津港の港内で釣りはできません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/site/sado-seibi-kouwan/", "https://www.pref.niigata.lg.jp/sec/sado_seibi/1200934848851.html"],
      confirmedAt: CONFIRMED,
    },
    description: "佐渡の玄関口で、本土からのフェリーが着く港です。港を受け持つ新潟県が、港湾の中への関係者以外の立入りを禁止しているため、岸壁でも防波堤でも釣りはできません。フェリーや漁船が出入りします。柵や看板の先へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 岩船漁港
  "iwafune-gyokou-a9": {
    fishingBan: {
      scope: "full",
      reason: "新潟県の村上地域振興局は、県が管理する岩船港・寝屋漁港・粟島漁港について、港内と漁港内での魚釣りは立入禁止だと案内しています（2024年7月26日更新）。粟島への船が出る岩船の港は、この岩船港です。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/murakami_seibi/12003300503571.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟県村上市にある、粟島への連絡船が出る港です。港を管理する新潟県が、港内での魚釣りを立入禁止と案内しているため、防波堤でも岸壁でも釣りはできません。柵や看板の先へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 角田浜漁港
  "kakuda-hama-gyokou": {
    fishingBan: {
      scope: "full",
      reason: "新潟市は、角田浜にある巻漁港など市が管理する漁港で、釣りを原則禁止しています。漁港の区域内の防波堤は高波などの危険が極めて高いため、岸壁は漁業の妨げになるため、どちらも立入りを禁止しています。",
      sourceUrls: ["https://www.city.niigata.lg.jp/business/norinsuisan/noson/suisan/gyokou.html", "https://www.city.niigata.lg.jp/business/norinsuisan/noson/suisan/2026shinkawa_trial.html", "https://www1.kaiho.mlit.go.jp/KAN9/tori-naru/niigata_east/15__maki.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟市西蒲区の角田浜にある漁港で、正式な名前は巻漁港です。漁港を管理する新潟市が釣りを原則禁止しており、防波堤と岸壁は立入禁止です。漁港の中で釣りはできません。許可なく入ると処罰の対象になることがあると市は案内しています。隣の砂浜を訪れるときも、漁港には入らないでください。",
  },
  // 柏崎港西防波堤
  "kashiwazaki-nishi-bohatei-a10": {
    fishingBan: {
      scope: "full",
      reason: "柏崎港を管理する新潟県は、事故の危険があるとして港内への関係者以外の立入りを禁止しています（2026年6月18日更新）。西防波堤は以前、有料の管理釣り場として開放されていましたが、運営者が撤退したため休止したままで、再開の案内は見つかっていません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/kashiwazaki_seibi/kouwantatiiri.html", "https://www.pref.niigata.lg.jp/sec/kashiwazaki_seibi/1356887931777.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟県柏崎市の柏崎港から沖へ延びる、長さ2kmを超える防波堤です。以前は有料の管理釣り場でしたが、運営者が撤退して休止したままです。港を管理する新潟県が港内への関係者以外の立入りを禁止しているため、ここで釣りはできません。柵や看板の先へは入らないでください。",
  },
  // 粟島・内浦港
  "awashima-uchiura-kou-a12": {
    fishingBan: {
      scope: "full",
      reason: "新潟県の村上地域振興局は、県が管理する岩船港・寝屋漁港・粟島漁港について、港内と漁港内での魚釣りは立入禁止だと案内しています（2024年7月26日更新）。粟島の内浦にある港は粟島漁港です。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/murakami_seibi/12003300503571.html", "https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html"],
      confirmedAt: CONFIRMED,
    },
    description: "日本海に浮かぶ粟島の東側にある、連絡船が着く港です。漁港を管理する新潟県が、漁港内での魚釣りを立入禁止と案内しているため、ここで釣りはできません。防波堤だけでなく漁港の中全体が対象です。島で釣りをしたいときは、できる場所を村の観光案内所や宿で確かめてください。",
  },
  // 鼠ヶ関港（村上）
  "nezugaseki-kou-murakami-a12": {
    fishingBan: {
      scope: "full",
      reason: "港湾を管理する山形県は、鼠ヶ関港について、船や貨物を扱う場所での事故を防ぎ利用者の安全を守るため、港内での釣りを禁止しています（2026年7月10日更新の案内）。堤防や岸壁も港の中にあります。",
      sourceUrls: ["https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/index.html", "https://www.pref.yamagata.jp/180042/kurashi/kendo/kouwan/yamagataport/nezugaiyou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新潟との県境に近い、山形県鶴岡市の鼠ヶ関港です。港湾を管理する山形県が港内での釣りを禁止しているため、堤防でも岸壁でも釣りはできません。漁船やプレジャーボートが出入りする港です。柵や看板の先へは入らないでください。釣りをするときは、立入禁止や釣り禁止になっていない別の場所を選んでください。",
  },
  // 桑川漁港（笹川流れ）
  "kuwagawa-gyoko-sasagawanagare": {
    fishingBan: {
      scope: "partial",
      reason: "村上市の桑川漁港は、沖へ延びる東堤防が立入禁止になっていると、釣りサイトが伝えています。立入禁止の看板があるとする別のサイトの記述もあります（2026年9月更新）。漁港を管理する村上市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishingmania.jp/kuwakawagyokou/", "https://niigata-angler-navi.com/?p=755"],
      sourceNote: "釣りサイト2つの記述（1つは2026年9月更新で場所の説明なし、1つは日付なしで東堤防を名指し）。管理者の村上市の公式の案内は見つからず、確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※桑川漁港の東堤防は立入禁止との情報があります（村上市の公表は未確認）。現地に看板があるとの記述もあるので、看板のある堤防には入らず、漁の作業場所を避け、分からないときは竿を出さないでください。村上市の、笹川流れの海岸にある漁港です。",
    limitedAccess: true,
  },
  // 笠島漁港
  "kasashima-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "柏崎市は、市内の漁港などの防波堤、消波ブロック、漁船の出入口を立入禁止区域とし、海に落ちる重大な事故につながるため入らないよう求めています。笠島漁港は柏崎市が管理する漁港です。釣りサイトも、堤防の一部が立入禁止だと伝えています。",
      sourceUrls: ["https://www.city.kashiwazaki.lg.jp/sangyo_business/suisangyo/info/10722.html", "https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※笠島漁港では、防波堤・消波ブロック・漁船の出入口が立入禁止です（柏崎市）。そのほかの場所の扱いは公表されていないので、現地の看板を確かめ、漁の作業のじゃまにならないようにしてください。柏崎市にある、日本海に面した漁港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 笹川流れ 桑川漁港
  "sasagawa-nagare-kuwagawa": {
    fishingBan: {
      scope: "partial",
      reason: "村上市の桑川漁港は、沖へ延びる東堤防が立入禁止になっていると、釣りサイトが伝えています。立入禁止の看板があるとする別のサイトの記述もあります（2026年9月更新）。漁港を管理する村上市の公式の案内は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://fishingmania.jp/kuwakawagyokou/", "https://niigata-angler-navi.com/?p=755"],
      sourceNote: "釣りサイト2つの記述（1つは2026年9月更新で場所の説明なし、1つは日付なしで東堤防を名指し）。管理者の村上市の公式の案内は見つからず、確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※桑川漁港の東堤防は立入禁止との情報があります（村上市の公表は未確認）。現地に看板があるとの記述もあるので、看板のある堤防には入らず、漁の作業場所を避け、分からないときは竿を出さないでください。村上市の、笹川流れの海岸にある漁港です。",
    limitedAccess: true,
  },
  // 関屋浜 信濃川河口
  "sekiya-hama-shinano-kakou": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県の漁業調整規則で、関屋分水路の河口部（下流側の決まった線から海まで）は、一年中、魚などをとることが禁止されています。河口の沖600m以内の海でも、サケは10月から12月、マスは3月から6月15日まで禁漁です。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/uploaded/attachment/431888.pdf", "https://www.pref.niigata.lg.jp/sec/suisan/1229889672774.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※関屋浜の隣にある関屋分水路の河口部は一年中禁漁です（新潟県の規則）。水路の側へは竿を出さないでください。信濃川の河口にある新潟西港も、防波堤などは釣り目的で入ることが禁止されています。新潟市中央区にある砂浜の周りです。砂浜では、キスやヒラメなどが狙えます。",
    limitedAccess: true,
  },
  // 寺泊港 中央埠頭
  "teradomari-ko-chuo-futo": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県は、寺泊港の防波堤や護岸などを、事故防止のため関係者以外立入禁止にしています（2023年10月25日更新）。釣りを目的に立入禁止の区域へ入らないよう求めています。中央埠頭が区域に入るかどうかは、文章では示されていません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/nagaoka_seibi/1292792526480.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※寺泊港の防波堤や護岸などは、関係者以外立入禁止です（新潟県）。中央埠頭で釣りができるかは文章では示されていないので、県の区域図と現地の看板を確かめ、分からないときは竿を出さないでください。長岡市寺泊にある港のふ頭です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 番神堤防
  "banjin-teihou-niigata": {
    fishingBan: {
      scope: "partial",
      reason: "番神のすぐ隣にある柏崎港は、管理する新潟県が港内への関係者以外の立入りを禁止しています（2026年6月18日更新）。釣りを目的に入らないよう求めており、西防波堤も対象です。番神の海水浴場側の堤防が港の区域に入るかどうかは、公開の資料では確かめられていません。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/kashiwazaki_seibi/kouwantatiiri.html", "https://www.pref.niigata.lg.jp/sec/kashiwazaki_seibi/1356887931777.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※番神の隣の柏崎港は、西防波堤を含めて港内への立入りが禁止され、釣りはできません（新潟県）。海水浴場側の堤防も、柵や看板がある所には入らず、分からないときは竿を出さないでください。柏崎市の番神の海辺にある堤防です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 上越市港町突堤
  "joetsu-minatomachi-tottei": {
    fishingBan: {
      scope: "partial",
      reason: "直江津港を管理する新潟県は、開放している釣り場を除き、釣りを目的とした港内への立入りを禁止しています。岸壁や防波堤には柵と看板があり、関係者以外は入れません。港の西側の船見公園の沖にある離岸堤も立入禁止です。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/sec/jouetsu_naoetsu/1356811949543.html", "https://www.pref.niigata.lg.jp/site/jouetsu-naoetsu/hunamipark4.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※直江津港は、開放中の第3東防波堤を除き、釣り目的で港内へ入ることが禁止されています（新潟県）。隣の海岸の離岸堤も立入禁止です。港町の突堤は、柵や看板があれば入らないでください。上越市港町の海辺です。第3東防波堤は、開放している日と時間、料金を確かめてから出かけてください。",
    limitedAccess: true,
  },
  // 関屋浜・関屋分水路
  "sekiya-hama-bunsui-a11": {
    fishingBan: {
      scope: "partial",
      reason: "新潟県の漁業調整規則で、関屋分水路の河口部（下流側の決まった線から海まで）は、一年中、魚などをとることが禁止されています。河口の沖600m以内の海でも、サケは10月から12月、マスは3月から6月15日まで禁漁です。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/uploaded/attachment/431888.pdf", "https://www.pref.niigata.lg.jp/sec/suisan/1229889672774.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※関屋分水路の河口部は一年中禁漁で、水路の側では釣りができません（新潟県の規則）。釣りをするなら関屋浜の砂浜側で、柵や立入禁止の看板がある突堤には入らず、サケ・マスの禁漁期にも気をつけてください。新潟市中央区にある砂浜と、信濃川の水を海へ流す水路の周りです。",
    limitedAccess: true,
  },
  // 椎谷漁港（柏崎）
  "shiiya-gyokou-kashiwazaki-a12": {
    fishingBan: {
      scope: "partial",
      reason: "柏崎市は、市内の漁港などの防波堤、消波ブロック、漁船の出入口を立入禁止区域とし、海に落ちる重大な事故につながるため入らないよう求めています。椎谷にある漁港（高浜漁港）は柏崎市が管理しています。釣りサイトにも、椎谷の港は釣り禁止とする記述があります。",
      sourceUrls: ["https://www.city.kashiwazaki.lg.jp/sangyo_business/suisangyo/info/10722.html", "https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※椎谷の漁港（高浜漁港）では、防波堤・消波ブロック・漁船の出入口が立入禁止です（柏崎市）。そのほかの場所の扱いは公表されていないので、現地の看板を確かめ、漁の作業のじゃまにならないようにしてください。柏崎市の椎谷にある、日本海に面した漁港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 柏崎・荒浜漁港
  "kashiwazaki-arahama-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "柏崎市は、市内の漁港などの防波堤、消波ブロック、漁船の出入口を立入禁止区域とし、海に落ちる重大な事故につながるため入らないよう求めています。荒浜漁港も柏崎市が管理する漁港です。立入禁止の区域に入ったり柵を壊したりすると、処罰の対象になると案内しています。",
      sourceUrls: ["https://www.city.kashiwazaki.lg.jp/sangyo_business/suisangyo/info/10722.html", "https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※荒浜漁港では、防波堤・消波ブロック・漁船の出入口が立入禁止です（柏崎市）。そのほかの場所の扱いは公表されていないので、現地の看板を確かめ、漁の作業のじゃまにならないようにしてください。柏崎市の荒浜にある、日本海に面した漁港です。出かける前に別の釣り場も考えておいてください。",
    limitedAccess: true,
  },
  // 関屋浜
  "sekiya-hama-niigata": {
    fishingLimit: {
      label: "河口近くはサケ・マスの禁漁期あり",
      reason: "新潟県の漁業調整規則で、関屋浜の隣にある関屋分水路は、河口の沖600m以内の海で、サケは10月から12月、マスは3月1日から6月15日まで禁漁です。水路の河口部そのものは一年中、魚などをとることが禁止されています。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/uploaded/attachment/431888.pdf", "https://www.pref.niigata.lg.jp/sec/suisan/1229889672774.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 村上港
  "murakami-kou-niigata": {
    fishingLimit: {
      label: "河口近くはサケ・マスの禁漁期あり",
      reason: "新潟県の漁業調整規則で、三面川の河口の沖600m以内の海では、サケは10月1日から12月31日まで、マスは3月1日から6月15日まで、とることが禁止されています。シーバスなどをねらうときにかかっても、すぐに放してください。",
      sourceUrls: ["https://www.pref.niigata.lg.jp/uploaded/attachment/431888.pdf", "https://www.pref.niigata.lg.jp/sec/suisan/1229889672774.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
