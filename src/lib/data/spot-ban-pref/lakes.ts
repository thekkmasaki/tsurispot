import type { PrefBanEntry } from "./types";

/**
 * 湖・ダム・池と、その近くの川。禁止の案内が出ていなかった212か所を、管理者と漁協の決まりで確かめ直した結果（2027-01-01 確認）。
 * 新しい100問の採点で、見逃しが湖とダムに集まっていたため、まとめて調べた。
 * 調べた先と、見つからなかった場所は docs/fishing-ban-pref/lakes.md
 */
const CONFIRMED = "2027-01-01";

export const LAKE_ENTRIES: Record<string, PrefBanEntry> = {
  // 大門ダム（清里湖）（山梨県）
  "daimon-dam6": {
    fishingBan: {
      scope: "full",
      reason: "山梨県の大門・塩川ダム管理事務所は、大門ダムの湖面での魚釣りを、水質を守るためと、管理のうえで危険なため禁止しています。",
      sourceUrls: ["https://www.pref.yamanashi.jp/dam-dmskkn/64961721239.html"],
      confirmedAt: CONFIRMED,
    },
    description: "山梨県北杜市の大門ダムの湖で、清里湖とも呼ばれます。ダムを管理する山梨県が、湖面での魚釣りを禁止しています。釣りをするなら、峡北漁協が決めた川の区域で、遊漁券を買って楽しんでください。",
  },
  // 朱鞠内湖（北海道）
  "shumarinai-trout": {
    fishingBan: {
      scope: "partial",
      reason: "朱鞠内湖淡水漁協は、湖に禁漁区域と立入禁止の地区を決めています。場所は漁協の地図で示されています。夏に釣りができるのは、日の出の1時間前から日の入りの1時間後までです。",
      sourceUrls: ["https://www.shumarinai.jp/lakeshumarinai/fisherycooperative/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※湖には禁漁区域と立入禁止の地区があります。漁協の地図で場所を確かめ、決められた時間内に釣ってください。",
  },
  // 三島湖（千葉県）
  "mishimako-herabuna": {
    fishingBan: {
      scope: "partial",
      reason: "千葉県は、三島ダムのダムサイト周辺で、フェンスの内側と工事をしている範囲を立入禁止にしています。釣りそのものを禁じる案内ではありません。",
      sourceUrls: ["https://www.pref.chiba.lg.jp/ap-kimitsu/misimadamucard.html", "https://www.city.kimitsu.lg.jp/site/kanko/515.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※三島ダムのまわりは、フェンスの内側と工事の範囲が立入禁止です。",
  },
  // 高滝湖（千葉県）
  "takatakiko-bass": {
    fishingBan: {
      scope: "partial",
      reason: "千葉県高滝ダム管理事務所は、ダム本体の上流側と下流側を立入禁止にしています。放流と水位の変動があるためです。",
      sourceUrls: ["https://www.pref.chiba.lg.jp/d-takataki/oshirase.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※高滝ダムの本体の上流側と下流側は立入禁止です。",
  },
  // 君津・亀山湖（千葉県）
  "kimitsu-kameyamako-a13": {
    fishingBan: {
      scope: "partial",
      reason: "千葉県亀山・片倉ダム管理事務所は、亀山ダムの本体から上流側と下流側それぞれ200mを、人も船も立入禁止にしています。",
      sourceUrls: ["https://www.pref.chiba.lg.jp/d-kameyama/jimusyokaronoonegai.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※亀山ダムの本体から上流側と下流側それぞれ200mは、立入禁止です。",
  },
  // 合角ダム（西秩父桃湖）（埼玉県）
  "kakkaku-dam": {
    fishingBan: {
      scope: "partial",
      reason: "秩父漁協の遊漁規則は、合角ダムの上流200mから下流300mまでの吉田川を、1年中、釣り禁止にしています。",
      sourceUrls: ["https://www.pref.saitama.lg.jp/documents/3345/01chichibu_recreational_fishing_rules.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※合角ダムの上流200mから下流300mまでは、1年中、釣り禁止です。",
  },
  // 合角ダム湖（秩父・吉田地区）（埼玉県）
  "kakkaku-dam-chichibu-yoshida-a12": {
    fishingBan: {
      scope: "partial",
      reason: "秩父漁協の遊漁規則は、合角ダムの上流200mから下流300mまでの吉田川を、1年中、釣り禁止にしています。",
      sourceUrls: ["https://www.pref.saitama.lg.jp/documents/3345/01chichibu_recreational_fishing_rules.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※合角ダムの上流200mから下流300mまでは、1年中、釣り禁止です。",
  },
  // 神流湖（埼玉県）
  "kannako-lake-a11": {
    fishingBan: {
      scope: "partial",
      reason: "水資源機構下久保ダム管理所の神流湖利用ルールで、夜釣りと、立入禁止区域での釣りは禁止です。釣り竿は1人3本までです。",
      sourceUrls: ["https://www.water.go.jp/kanto/simokubo/guide/pdf/kannakoriyokomenruru.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※夜釣りと、立入禁止区域での釣りは禁止です。",
  },
  // 神流湖（下久保ダム）（群馬県）
  "kannako-shimokubo-dam": {
    fishingBan: {
      scope: "partial",
      reason: "神流川漁協の遊漁規則は、下久保ダムの上流400mから下流600mまでを、1年中、釣り禁止にしています。水資源機構の神流湖利用ルールでは、夜釣りも禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/602160.pdf", "https://www.water.go.jp/kanto/simokubo/guide/pdf/kannakoriyokomenruru.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※下久保ダムの上流400mから下流600mまでは釣り禁止です。夜釣りもできません。",
  },
  // 権現堂調節池（幸手市）（埼玉県）
  "gongendo-chouseichi-satte-a12": {
    fishingBan: {
      scope: "partial",
      reason: "埼玉東部漁協の遊漁規則は、幸手市権現堂の権現堂川のうち、中川との合流点から上流200mまでを釣り禁止にしています。",
      sourceUrls: ["https://www.pref.saitama.lg.jp/documents/3345/r8tobugyokyou.pdf", "https://www.pref.saitama.lg.jp/b1012/gongendoukanri.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※中川との合流点から上流200mまでは釣り禁止です。",
  },
  // 西湖（山梨県）
  "saiko6": {
    fishingBan: {
      scope: "partial",
      reason: "西湖漁協が決めた保護区は、9月から12月まで禁漁です。場所は西湖駒形の人工河川の左右25m、沖合30mまでです。3月20日から5月31日までは、岸からのヒメマス釣りも禁止です。夜釣り、ワーム、まき餌は1年中できません。",
      sourceUrls: ["https://www.pref.yamanashi.jp/documents/57627/saikoyuugyokisoku.pdf", "https://www.pref.yamanashi.jp/documents/2016/yuugyonoseigen250401.pdf", "https://lakesaiko.com/manner"],
      confirmedAt: CONFIRMED,
    },
    notice: "※9月から12月まで釣り禁止になる保護区があります。標識で場所を確かめてください。",
  },
  // 西湖・根場浜（山梨県）
  "saiko-nenba-hama-a13": {
    fishingBan: {
      scope: "partial",
      reason: "西湖漁協が決めた保護区は、9月から12月まで禁漁です。場所は西湖駒形の人工河川の左右25m、沖合30mまでです。3月20日から5月31日までは、岸からのヒメマス釣りも禁止です。夜釣り、ワーム、まき餌は1年中できません。",
      sourceUrls: ["https://www.pref.yamanashi.jp/documents/57627/saikoyuugyokisoku.pdf", "https://www.pref.yamanashi.jp/documents/2016/yuugyonoseigen250401.pdf", "https://lakesaiko.com/manner"],
      confirmedAt: CONFIRMED,
    },
    notice: "※9月から12月まで釣り禁止になる保護区があります。標識で場所を確かめてください。",
  },
  // 河口湖・大石公園前（山梨県）
  "kawaguchiko-oishi-park-a12": {
    fishingBan: {
      scope: "partial",
      reason: "山梨県の遊漁の制限一覧では、河口湖の大石にある久保井ワンドの岸側が、4月1日から6月30日まで禁漁です。船津浜と浅川浜には、1年中禁漁の区域もあります。夜釣り、ワーム、トローリングは禁止です。",
      sourceUrls: ["https://www.pref.yamanashi.jp/documents/2016/yuugyonoseigen250401.pdf", "https://www.pref.yamanashi.jp/documents/57627/naikyou14yuugyokisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※大石の久保井ワンドの岸側は、4月1日から6月30日まで釣り禁止です。",
  },
  // 河口湖・小海公園前（山梨県）
  "kawaguchiko-koumi-park-a12": {
    fishingBan: {
      scope: "partial",
      reason: "山梨県の遊漁の制限一覧では、河口湖の船津浜と浅川浜に、標柱で示された1年中禁漁の区域があります。小海公園の前が入るかは、現地の標柱で確かめてください。夜釣り、ワーム、トローリングは禁止です。",
      sourceUrls: ["https://www.pref.yamanashi.jp/documents/2016/yuugyonoseigen250401.pdf", "https://www.pref.yamanashi.jp/documents/57627/naikyou14yuugyokisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※船津浜と浅川浜には、標柱で示された1年中釣り禁止の区域があります。",
  },
  // 岩洞湖（岩手県）
  "iwate-gandoko-lake": {
    fishingBan: {
      scope: "partial",
      reason: "岩洞湖漁協の遊漁規則は、えん堤から50mまでと、注水口、取水口の近くを、1年中、釣り禁止にしています。日没から日の出までの釣りと、船を使った釣りも禁止です。",
      sourceUrls: ["https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901gandoukokisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※えん堤から50mまでと、注水口、取水口の近くは、1年中、釣り禁止です。夜釣りもできません。",
  },
  // 奥多摩・白丸湖（東京都）
  "okutama-shiromaruko-a13": {
    fishingBan: {
      scope: "partial",
      reason: "奥多摩漁協と氷川漁協の遊漁規則は、多摩川第3発電所の取水口から上流50mと、白丸ダムの堤体から下流30mを釣り禁止にしています。日没から日の出までの釣りもできません。",
      sourceUrls: ["https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/1-yugyo_2"],
      confirmedAt: CONFIRMED,
    },
    notice: "※発電所の取水口から上流50mと、白丸ダムの堤体から下流30mは釣り禁止です。釣りができるのは日の出から日没までです。",
  },
  // 川治ダム湖（栃木県）
  "kawaji-damuko": {
    fishingBan: {
      scope: "partial",
      reason: "栃木県の渓流釣りの案内によると、川治ダムのダムサイトの先に、国土交通省が決めた立入禁止区域があります。栗山漁協の遊漁規則で、釣りができるのは日の出から日没までです。",
      sourceUrls: ["https://www.pref.tochigi.lg.jp/g02/work/nougyou/seisan-ryuutsuu/documents/2025keiryu.pdf", "https://www.pref.tochigi.lg.jp/g02/suisan/documents/20231227141747.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※ダムサイト付近の立入禁止区域に入らず、日没までに終えてください。",
  },
  // 鹿沼市黒川渓流（栃木県）
  "kanuma-kurokawa6": {
    fishingBan: {
      scope: "partial",
      reason: "黒川漁協の遊漁規則は、大原ダムの下流320mからダムまでを、1年中、釣り禁止にしています。釣りができるのは日の出から日没までです。",
      sourceUrls: ["https://www.pref.tochigi.lg.jp/g02/suisan/documents/20261225143120.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※大原ダムの下流320mからダムまでは、1年中、釣り禁止です。",
  },
  // 大芦川・鹿沼市（栃木県）
  "oashigawa-kanuma-a9": {
    fishingBan: {
      scope: "partial",
      reason: "西大芦漁協の遊漁規則は、鹿沼市草久の藤倉ダムから上流の大芦川と、支流の焼山沢川、棚入沢川、藤倉沢川を、1年中、釣り禁止にしています。",
      sourceUrls: ["https://www.pref.tochigi.lg.jp/g02/suisan/documents/20261225143031.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※藤倉ダムより上流と、その支流は、1年中、釣り禁止です。",
  },
  // 大芦川（鹿沼地区）（栃木県）
  "oashigawa-kanuma-upper-a10": {
    fishingBan: {
      scope: "partial",
      reason: "西大芦漁協の遊漁規則は、鹿沼市草久の藤倉ダムから上流の大芦川と、支流の焼山沢川、棚入沢川、藤倉沢川を、1年中、釣り禁止にしています。",
      sourceUrls: ["https://www.pref.tochigi.lg.jp/g02/suisan/documents/20261225143031.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※藤倉ダムより上流と、その支流は、1年中、釣り禁止です。",
  },
  // 琵琶湖北湖（長浜エリア）（滋賀県）
  "biwako-kitako-nagahama": {
    fishingBan: {
      scope: "partial",
      reason: "滋賀県は、長浜港の突堤を立入禁止にしています。湖北町尾上の浮産卵床から20m以内では、4月1日から7月31日まで、フナとモロコもとれません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/ha35/1093.html", "https://www.pref.shiga.lg.jp/gf00/7207.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※長浜港の突堤は立入禁止です。",
  },
  // 琵琶湖長浜（滋賀県）
  "biwako-nagahama": {
    fishingBan: {
      scope: "partial",
      reason: "滋賀県は、長浜港の突堤を立入禁止にしています。湖北町尾上の浮産卵床から20m以内では、4月1日から7月31日まで、フナとモロコもとれません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/ha35/1093.html", "https://www.pref.shiga.lg.jp/gf00/7207.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※長浜港の突堤は立入禁止です。",
  },
  // 琵琶湖西岸（志賀〜高島）（滋賀県）
  "biwako-west-shore": {
    fishingBan: {
      scope: "partial",
      reason: "滋賀県の規則で、高島市安曇川町四津川の金丸橋から堀川橋までの沖は、4月1日から7月31日まで、魚などをとることが禁止です。大津市小野の浮産卵床から20m以内では、同じ期間、フナとモロコがとれません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※安曇川町四津川の沖の一部は、4月1日から7月31日まで、魚をとることが禁止です。",
  },
  // 余呉湖（滋賀県）
  "yogoko-lake": {
    fishingBan: {
      scope: "partial",
      reason: "余呉湖漁協は、フナ釣りは湖のまわりのどこでもできるものの、一部に禁止区域があると案内しています。場所は漁協のページに書かれていないので、現地の看板で確かめてください。",
      sourceUrls: ["https://www.zc.ztv.ne.jp/yogoko-g/newpage4.html", "https://www.zc.ztv.ne.jp/yogoko-g/newpage2.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※禁止区域の場所を、漁協か現地の看板で確かめてください。",
  },
  // 野洲川（湖南・甲賀）（滋賀県）
  "yasugawa-konan-koka": {
    fishingBan: {
      scope: "partial",
      reason: "滋賀県の規則で、湖南市石部北にある石部頭首工の上流70mから下流200mまでは、2月1日から6月30日まで、魚などをとることが禁止です。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/ippan/shigotosangyou/suisan/18699.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※石部頭首工の上流70mから下流200mまでは、2月1日から6月30日まで、魚をとることが禁止です。",
  },
  // 丹沢湖（神奈川県）
  "tanzawa-ko6": {
    fishingBan: {
      scope: "partial",
      reason: "神奈川県は、条例で、丹沢湖のダムの管理に必要な場所などを立入禁止にしています。湖岸の急な斜面にも、柵や看板で立入禁止にしている場所があります。",
      sourceUrls: ["https://www.pref.kanagawa.jp/docs/x2b/cnt/tanzawako-rule.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※柵や看板で立入禁止にしている場所があります。先には入らないでください。",
  },
  // 芦ノ湖（神奈川県）
  "ashinoko-lake": {
    fishingBan: {
      scope: "partial",
      reason: "芦之湖漁協の遊漁規則は、百貫の鼻と立岩を結ぶ線より西の湖面を、1年中、釣り禁止にしています。釣りができるのは、日の出の1時間前から日没の1時間後までです。2月から5月は、エサ釣りが禁止になる時期もあります。",
      sourceUrls: ["https://www.pref.kanagawa.jp/documents/31525/r5_5_yugyo.pdf", "https://www.pref.kanagawa.jp/docs/kb2/cnt/f790/p504690.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※百貫の鼻と立岩を結ぶ線より西の湖面は、1年中、釣り禁止です。",
  },
  // 猪苗代湖（福島県）
  "inawashiroko-tsuri6": {
    fishingBan: {
      scope: "partial",
      reason: "猪苗代・秋元漁協の遊漁規則は、浜路浜にある郡山市水道の取水口のまわり（左右200m、沖280mまで）を、1年中、釣り禁止にしています。新前浜の湿地帯にも禁止区域があります。まき餌は、決められた5つの浜で4月から11月だけ使えます。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/593043.pdf", "https://www.pref.fukushima.lg.jp/uploaded/attachment/575297.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※浜路浜の取水口のまわりと、新前浜の湿地帯に、釣り禁止の区域があります。",
  },
  // 赤城大沼（群馬県）
  "akagi-oonuma6": {
    fishingBan: {
      scope: "partial",
      reason: "赤城大沼漁協の遊漁規則は、啄木鳥橋から北の入り江と橋の南の一部、小鳥ヶ島の岸から10m以内を、1年中、釣り禁止にしています。ルアー、フライ、テンカラ、まき餌、照明を使う釣りは、沼の全体で禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/602166.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※啄木鳥橋の北の入り江と、小鳥ヶ島の岸から10m以内などは、1年中、釣り禁止です。ルアーやフライも使えません。",
    // ルアー釣りが湖の全体で禁止なので、ルアーの釣り方を外す
    methods: { blackbass: null },
  },
  // 榛名湖（群馬県）
  "harunako-tsuri6": {
    fishingBan: {
      scope: "partial",
      reason: "榛名湖漁協の遊漁規則は、キャンプ場の西にある水道施設から半径100mを、1年中、釣り禁止にしています。ホタル保護地区の岸から50mも、氷上釣りの時期を除いて禁止です。夜間と早朝の釣りもできません。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/602167.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※水道施設から半径100mと、ホタル保護地区の岸から50mに、釣り禁止の区域があります。夜間と早朝の釣りもできません。",
  },
  // ならまた湖（奥利根）（群馬県）
  "gunma-naramatako": {
    fishingBan: {
      scope: "partial",
      reason: "水資源機構は、奈良俣ダムの堤体の近くや道路のまわりなど、陸からの釣りを禁止し、釣りには船が必要だと案内しています。利根漁協の遊漁規則では、ダム寄りの航行禁止区域が1年中、湖の全体が9月21日から翌年2月末まで釣り禁止です。",
      sourceUrls: ["https://www.water.go.jp/kanto/numata/08_qa/qa.html", "https://www.pref.gunma.jp/uploaded/attachment/618358.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※陸からの釣りは禁止で、釣りには船が必要です。ダム寄りの航行禁止区域は、船でも釣りができません。",
  },
  // 草木湖（群馬県）
  "kusakiko-tsuri6": {
    fishingBan: {
      scope: "partial",
      reason: "草木湖面利用懇談会のルールで、ダムの堤体から網場までは釣り禁止です。湖面を使えるのは日の出から日没までです。両毛漁協の遊漁規則で、まき餌は1年中禁止です。",
      sourceUrls: ["https://16106midori.jp/wp/wp-content/uploads/2024/06/草木湖面利用ルール-.pdf", "https://www.pref.gunma.jp/uploaded/attachment/691285.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※ダムの堤体から網場までは釣り禁止です。湖面を使えるのは日の出から日没までです。",
  },
  // 梅田湖（群馬県）
  "umedako-tsuri6": {
    fishingBan: {
      scope: "partial",
      reason: "両毛漁協の遊漁規則は、桐生川ダムの上流にある網場から下流400mまでを、1年中、釣り禁止にしています。夜間と早朝の釣り、まき餌とねり餌も禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/691285.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※ダムの上流の網場から下流400mまでは、1年中、釣り禁止です。夜間と早朝の釣りもできません。",
  },
  // みなかみ・藤原湖（群馬県）
  "minakami-fujiwarako-a13": {
    fishingBan: {
      scope: "partial",
      reason: "利根漁協の遊漁規則は、藤原ダムから航路標柱までの湖面を、1年中、釣り禁止にしています。まき餌を使う釣りも1年中禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/618358.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※藤原ダムから航路標柱までの湖面は、1年中、釣り禁止です。",
  },
  // 野尻湖（長野県）
  "nojiriko-nagano": {
    fishingBan: {
      scope: "partial",
      reason: "野尻湖漁協は、1年中と夏だけの禁漁区を決めていて、大型遊覧船の通り道も釣り禁止です。場所は漁協の遊漁マップで示されています。夜釣りはできません。",
      sourceUrls: ["https://nojiriko-gyokyo.com/rule", "https://nojiriko-gyokyo.com/fishinginfo"],
      confirmedAt: CONFIRMED,
    },
    notice: "※漁協が決めた禁漁区と、大型遊覧船の通り道は釣り禁止です。夜釣りもできません。",
  },
  // 諏訪湖（長野県）
  "suwako-nagano-add5": {
    fishingBan: {
      scope: "partial",
      reason: "諏訪湖漁協の遊漁規則で、湖の南側の保護水面は、1月1日から5月31日まで禁漁です。ルアー釣りと、重りを付けた投げ釣りは湖の全体で禁止です。長野県は、釜口水門の管理橋の上での釣りも、工事のため2027年3月末までの予定で禁止しています。",
      sourceUrls: ["https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/documents/15suwako.pdf", "https://www.pref.nagano.lg.jp/suwaken/jimusho/kamaguchi/kamaguchi.html"],
      confirmedAt: CONFIRMED,
    },
    notice: "※湖の南側の保護水面は1月から5月まで禁漁で、釜口水門の管理橋の上も釣り禁止です。ルアー釣りと、重りを付けた投げ釣りは、湖の全体で禁止です。",
    // ルアー釣りが湖の全体で禁止なので、ルアーの釣り方を外す
    methods: { blackbass: null, nijimasu: "毛ばり釣り" },
  },
  // 十和田湖（青森県）
  "towadako-trout": {
    fishingBan: {
      scope: "partial",
      reason: "十和田湖増殖漁協の遊漁規則で、釣りができるのは、宇樽部キャンプ場から北まわりで御前ヶ浜までの岸と、沖300mまでだけです。ほかの場所では釣りができません。釣りは日の出から日没までです。",
      sourceUrls: ["https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/towadakoyugyokisoku.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20240101kouji.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※釣りができるのは、宇樽部キャンプ場から北まわりで御前ヶ浜までの岸と、沖300mまでだけです。ほかの場所では釣りができません。",
  },
  // 田貫湖（静岡県）
  "tanukiko6": {
    fishingBan: {
      scope: "partial",
      reason: "田貫湖キャンプ場は、田貫湖神社の前の桟橋を、老朽化のため2025年4月25日から立入禁止にしています。釣りは日の出から日没までで、ボートの釣りも禁止です。",
      sourceUrls: ["https://tanukiko.com/2025/04/25/9109/", "https://tanukiko.com/faq/"],
      confirmedAt: CONFIRMED,
    },
    notice: "※田貫湖神社の前の桟橋は立入禁止です。",
  },
  // あわら・北潟湖（福井県）
  "awara-kitagata-ko": {
    fishingBan: {
      scope: "partial",
      reason: "北潟漁協の遊漁規則は、塩尻橋から上流を、1年中、釣り禁止にしています。日没から日の出までの竿釣りは湖の全体で禁止です。牛ヶ鼻の標柱の上流200mから下流200mまでは、投げ釣りも禁止です。",
      sourceUrls: ["https://www.pref.fukui.lg.jp/doc/suisan/yugyokisoku/yugyokisoku_d/fil/kitagata_r70508kaisei.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※塩尻橋から上流は、1年中、釣り禁止です。日没から日の出までの竿釣りもできません。",
  },
  // 犀川 安曇野エリア（長野県）
  "saigawa-azumino": {
    fishingBan: {
      scope: "partial",
      reason: "犀川漁協の遊漁規則は、安曇野市豊科光にある犀川発電所の堰堤の上流110mから下流110mまでを、1年中、釣り禁止にしています。",
      sourceUrls: ["https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/documents/10saigawa.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※犀川発電所の堰堤の上流110mから下流110mまでは、1年中、釣り禁止です。",
  },
  // 千曲川 上田エリア（長野県）
  "chikumagawa-ueda": {
    fishingBan: {
      scope: "partial",
      reason: "上小漁協の遊漁規則は、上田市下半過の六ヶ郷堰堤から下流30m、小牧の上田農水の堰堤の上流（右岸30m、左岸80m）、東御市羽毛山の塩川発電所の堰堤の上流と下流90mを、1年中、釣り禁止にしています。",
      sourceUrls: ["https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/documents/03josyo.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※六ヶ郷堰堤、上田農水の堰堤、塩川発電所の堰堤の近くは、1年中、釣り禁止です。",
  },
  // 梓川 松本エリア（長野県）
  "azusagawa-matsumoto": {
    fishingBan: {
      scope: "partial",
      reason: "波田漁協の遊漁規則は、梓川頭首工の上流と下流150mと、中部電力梓発電所の排水路の東の端から本流との合流点までを、1年中、釣り禁止にしています。",
      sourceUrls: ["https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/documents/11hata.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※梓川頭首工の上流と下流150mなどは、1年中、釣り禁止です。",
  },
  // 木曽川 木曽福島エリア（長野県）
  "kisogawa-kiso-fukushima": {
    fishingBan: {
      scope: "partial",
      reason: "木曽川漁協の遊漁規則は、木曽町にある寝覚発電所の堰堤と新開発電所の堰堤の上流と下流110m、黒川渡ダムから木曽川との合流点までの黒川を、1年中、釣り禁止にしています。福島の八沢川の一部は、中学生以下だけの区間です。",
      sourceUrls: ["https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/documents/20kisogawa.pdf"],
      confirmedAt: CONFIRMED,
    },
    notice: "※寝覚発電所と新開発電所の堰堤の上流と下流110mなどは、1年中、釣り禁止です。",
  },
  // 琵琶湖草津（滋賀県）
  "biwako-kusatsu": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "近くの草津市の山田町と喜合では、浮産卵床から20m以内で、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 琵琶湖・草津烏丸半島（滋賀県）
  "biwako-kusatsu-karasuma": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "近くの草津市の山田町と喜合では、浮産卵床から20m以内で、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 琵琶湖 南湖 矢橋帰帆島（滋賀県）
  "biwako-yabase-kihanto": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "近くの草津市の山田町と喜合では、浮産卵床から20m以内で、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 琵琶湖近江八幡（滋賀県）
  "biwako-omihachiman": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "近江八幡市南津田町の離岸堤より岸側では、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 琵琶湖東岸（長命寺〜彦根）（滋賀県）
  "biwako-east-shore": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "近江八幡市南津田町の離岸堤より岸側では、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 琵琶湖・長命寺川河口（滋賀県）
  "biwako-chomeijigawa-kakou-a9": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "近江八幡市南津田町の離岸堤より岸側では、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 琵琶湖南湖おかっぱり（滋賀県）
  "biwako-nanko-shore": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "大津市の衣川、小野、比叡辻などでは、浮産卵床から20m以内で、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 南湖ボートエリア（滋賀県）
  "nanko-boat-area-k8": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "大津市の衣川、小野、比叡辻などでは、浮産卵床から20m以内で、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 琵琶湖堅田（滋賀県）
  "biwako-katata": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "大津市の衣川、小野、比叡辻などでは、浮産卵床から20m以内で、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 琵琶湖・堅田浮御堂（滋賀県）
  "biwako-katata-ukimido": {
    fishingLimit: {
      label: "4〜7月はフナ・モロコの禁漁区域あり",
      reason: "大津市の衣川、小野、比叡辻などでは、浮産卵床から20m以内で、4月1日から7月31日まで、フナとモロコをとることが滋賀県の規則で禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
      sourceUrls: ["https://www.pref.shiga.lg.jp/gf00/7207.html", "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 琵琶湖・彦根旧港（滋賀県）
  "biwako-hikone-kyukou-a9": {
    fishingLimit: {
      label: "彦根城の堀は釣り禁止",
      reason: "彦根市は条例で、特別史跡の彦根城跡の堀での釣りを禁止しています。違反すると罰則があります。旧港のどこまでが入るかは、市の図で確かめてください。",
      sourceUrls: ["https://www.city.hikone.lg.jp/kakuka/kanko_bunka/8/2_1/3/4691.html", "https://www.city.hikone.lg.jp/material/files/group/4/houdou_turi.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 有峰湖（富山県）
  "toyama-arimine-lake": {
    fishingLimit: {
      label: "ボートや立ち込みで湖に入れない",
      reason: "富山県の有峰案内図で、有峰湖は、泳いだりボートを出したりして湖面に入ることが禁止されています。岸からの釣りについての記載はありません。",
      sourceUrls: ["https://www.pref.toyama.jp/documents/48230/arimineannaizu.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 津久井湖（神奈川県）
  "tsukuiko-lake": {
    fishingLimit: {
      label: "3/1〜4/15はワカサギが禁漁",
      reason: "神奈川県の規則で、津久井湖のワカサギは3月1日から4月15日までとることが禁止です。",
      sourceUrls: ["https://www.pref.kanagawa.jp/docs/kb2/cnt/f790/p504690.html"],
      confirmedAt: CONFIRMED,
    },
  },
  // 猪苗代湖（天神浜）（福島県）
  "inawashiroko-wakasagi": {
    fishingLimit: {
      label: "まき餌は使えない場所",
      reason: "猪苗代・秋元漁協の遊漁規則で、まき餌を使えるのは、決められた5つの浜で4月から11月だけです。この場所は5つの浜に入っていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/593043.pdf", "https://www.pref.fukushima.lg.jp/uploaded/attachment/575297.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 翁島ワンド（猪苗代湖）（福島県）
  "okinashima-wand6": {
    fishingLimit: {
      label: "まき餌は使えない場所",
      reason: "猪苗代・秋元漁協の遊漁規則で、まき餌を使えるのは、決められた5つの浜で4月から11月だけです。この場所は5つの浜に入っていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/593043.pdf", "https://www.pref.fukushima.lg.jp/uploaded/attachment/575297.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 猪苗代湖長浜（福島県）
  "inawashiroko-nagahama-a12": {
    fishingLimit: {
      label: "まき餌は使えない場所",
      reason: "猪苗代・秋元漁協の遊漁規則で、まき餌を使えるのは、決められた5つの浜で4月から11月だけです。この場所は5つの浜に入っていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/593043.pdf", "https://www.pref.fukushima.lg.jp/uploaded/attachment/575297.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 猪苗代湖志田浜（福島県）
  "inawashiroko-shidahama-a13": {
    fishingLimit: {
      label: "まき餌は使えない場所",
      reason: "猪苗代・秋元漁協の遊漁規則で、まき餌を使えるのは、決められた5つの浜で4月から11月だけです。この場所は5つの浜に入っていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/593043.pdf", "https://www.pref.fukushima.lg.jp/uploaded/attachment/575297.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 早戸川（宮ヶ瀬湖上流）（神奈川県）
  "hayatogawa-miyagase": {
    fishingLimit: {
      label: "日没1時間後〜日の出1時間前は釣り禁止",
      forbidden: ["night"],
      reason: "相模川漁連の遊漁規則で、日没1時間後から日の出1時間前までは釣り禁止です（ウナギを除く）。上流にはヤマメ・イワナ・ニジマスを放す区間もあります。",
      sourceUrls: ["https://www.pref.kanagawa.jp/documents/31525/20260601sagamikisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 利根川（沼田エリア）（群馬県）
  "tonegawa-numata": {
    fishingLimit: {
      label: "まき餌を使う釣りは1年中禁止",
      reason: "利根漁協の遊漁規則で、まき餌を使う釣りは漁場の全体で1年中禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/618358.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 利根川沼田地区（群馬県）
  "tonegawa-numata6": {
    fishingLimit: {
      label: "まき餌を使う釣りは1年中禁止",
      reason: "利根漁協の遊漁規則で、まき餌を使う釣りは漁場の全体で1年中禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/618358.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 桐生川（梅田湖上流）（群馬県）
  "kiryugawa-umeda": {
    fishingLimit: {
      label: "9/21〜翌年2月末は全面禁漁",
      reason: "両毛漁協の遊漁規則で、観音橋から上流の桐生川と支流は、9月21日から翌年2月末まで全面禁漁です。下流の桐生川ダムの前後は、1年中、釣り禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/691285.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 薄根川（沼田市・利根地区）（群馬県）
  "usunegawa-numata-a11": {
    fishingLimit: {
      label: "9/21〜翌年2月末はアユの友釣りだけ",
      reason: "利根漁協の遊漁規則で、薄根川は9月21日から翌年2月末まで、アユの友釣りのほかは釣りができません。まき餌を使う釣りは1年中禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/618358.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 沼田・薄根川（関越道沿い）（群馬県）
  "numata-usunegawa-kanetsu-a13": {
    fishingLimit: {
      label: "9/21〜翌年2月末はアユの友釣りだけ",
      reason: "利根漁協の遊漁規則で、薄根川は9月21日から翌年2月末まで、アユの友釣りのほかは釣りができません。まき餌を使う釣りは1年中禁止です。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/618358.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 道平川ダム湖（群馬県）
  "michidairagawa-dam6": {
    fishingLimit: {
      label: "9/21〜翌年2月末はワカサギ以外禁漁",
      reason: "上州漁協の遊漁規則で、荒船湖（道平川ダムの湖）は、9月21日から翌年2月末まで、ワカサギ釣りのほかは禁漁です。9月30日までのアユの友釣りは除きます。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/654050.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 安中・碓氷湖（群馬県）
  "annaka-usui-ko-a13": {
    fishingLimit: {
      label: "9/21〜翌年2月末はワカサギ以外禁漁",
      reason: "上州漁協の遊漁規則で、碓氷湖は、9月21日から翌年2月末まで、ワカサギ釣りのほかは禁漁です。9月30日までのアユの友釣りは除きます。",
      sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/654050.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 湖山池（鳥取県）
  "koyama-ike-w7": {
    fishingLimit: {
      label: "コイとフナは5/15〜7/15が禁漁",
      reason: "鳥取県の規則で、湖山池のコイとフナは5月15日から7月15日まで禁漁です。全長15cm以下のコイは、1年中とれません。",
      sourceUrls: ["https://www.pref.tottori.lg.jp/305507.htm", "https://www.pref.tottori.lg.jp/305500.htm"],
      confirmedAt: CONFIRMED,
    },
  },
  // 加賀・柴山潟（石川県）
  "kaga-shibayamagata-a13": {
    fishingLimit: {
      label: "コイとフナは5月が禁漁",
      reason: "柴山潟漁協の遊漁規則で、コイとフナを釣れるのは6月1日から翌年4月30日まで、ウナギは4月1日から11月30日までです。",
      sourceUrls: ["https://www.pref.ishikawa.lg.jp/suisanka/gyogyouken/documents/02sibayamagata.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 美浜・久々子湖（福井県）
  "mihama-kugushi-ko-a13": {
    fishingLimit: {
      label: "ウナギの夜釣りは禁止",
      reason: "南西郷漁協の遊漁規則で、久々子湖のウナギは日没から日の出まで釣り禁止です。竿は1人3本まで、長さは8m以内です。",
      sourceUrls: ["https://info.pref.fukui.lg.jp/suisan/rlmn/umi/kenri/yugyokisoku/yugyokisoku_18_1_20230901.pdf", "https://info.pref.fukui.lg.jp/suisan/rlmn/umi/kenri/naisuikisoku.pdf"],
      confirmedAt: CONFIRMED,
    },
  },
  // 鶴田町津軽富士見湖（青森県）
  "tsuruta-fujimiko-lake-a12": {
    fishingLimit: {
      label: "釣りは岸から。カヌーは禁止",
      reason: "鶴田町の案内（2021年1月現在）で、津軽富士見湖は、岸からの釣りはできますが、内水面漁協の遊漁券を買う必要があります。カヌーは全面禁止です。町の観光サイトには、釣りも全面禁止と書いた2018年のページが残っているので、行く前に廻堰大溜池土地改良区に確かめてください。",
      sourceUrls: ["https://www.town.tsuruta.lg.jp/info/qa.html", "https://www.medetai-tsuruta.jp/16515.html"],
      confirmedAt: CONFIRMED,
    },
  },
};
