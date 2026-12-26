import type { FishingLimit } from "@/types";

/**
 * 釣りはできるが、釣り方・時間・魚種などに制限がある釣り場（重複統合後の slug → 制限）。
 * spots.ts の applyFishingLimits で適用する。
 *
 * 「釣り禁止」とは別の表示にするための表。立入禁止・釣り禁止の区域があるものは
 * spot-ban-overrides.ts（fishingBan）に書き、あわせて釣り方も制限されるときだけ両方に書く。
 * - label: 要約（県別ルール表・基本データ表・MCP に出る。20字前後）
 * - forbidden: 場所全体で一年中できない釣り方だけ。おすすめの釣り方からも外れる。
 *   区域や期間が限られるものは書かない（合法な釣りまで消してしまうため）
 */
const CONFIRMED = "2026-12-25";

export const spotFishingLimits: Record<string, FishingLimit> = {
  // 佐賀県
  // 肥前町・仮屋湾
  "hizen-kariya-wan-w6": {
    label: "まき餌釣り禁止（三島神社前の岸壁）",
    reason: "松浦海区漁業調整委員会の指示（第90号）により、仮屋湾内の三島神社前周辺の岸壁では、遊びの釣りでまき餌を使うことが禁止されています。期間は2023年9月1日から2028年8月31日までです。湾のほかの場所や、まき餌を使わない釣りは対象ではありません。",
    sourceUrls: ["https://www.pref.saga.lg.jp/kiji00398572/index.html", "https://www.pref.saga.lg.jp/kiji003119760/index.html"],
    confirmedAt: CONFIRMED,
  },

  // 兵庫県
  // 神戸空港親水護岸
  "kobe-airport-gogan": {
    label: "通路での釣りと航路近くへの遠投は禁止",
    reason: "神戸市は、神戸空港島の親水護岸を魚釣りができる場所として24時間開放しています。ただし護岸の通路部分での魚釣り、航路近くへの遠投、立入禁止エリアへの侵入、手すりを越える行為は禁止しています。",
    sourceUrls: ["https://www.city.kobe.lg.jp/a42810/business/kowanjigyo/kobekukonishiryokuchi-tsuri.html"],
    confirmedAt: CONFIRMED,
  },
  // 芦屋浜
  "ashiyahama-k8": {
    label: "夜釣りは不可（8時から20時まで）",
    forbidden: ["night"],
    reason: "南護岸に入れるのは8時から20時までで、夜間は閉鎖されます（兵庫県・芦屋市）。夜釣りはできません。",
    sourceUrls: ["https://web.pref.hyogo.lg.jp/org/amagasakikokanri/documents/keiisaisyuu.pdf", "https://www.city.ashiya.lg.jp/gairoju/minamniryokuchi.html"],
    confirmedAt: CONFIRMED,
  },

  // 大分県
  // 佐伯・鶴見半島
  "tsurumi-hantou-saiki-w6": {
    label: "まき餌釣り禁止（区域あり）",
    reason: "大分海区漁業調整委員会は、佐伯市鶴見の梶寄大碆から米水津との境界までと、梶寄浦の地蔵埼から丹賀浦の女郎埼までの磯（沖磯を含む）で、アミやオキアミのまき餌を使う磯釣りを禁止しています。先ノ瀬灯台の周辺は、県の規則でまき餌釣り自体が禁止です。まき餌を使わない釣りは対象外です。",
    sourceUrls: ["https://www.pref.oita.jp/uploaded/attachment/2265596.pdf", "https://www.pref.oita.jp/soshiki/26000/04.html", "https://pref.oita.jp/uploaded/life/2279718_4367470_misc.pdf"],
    confirmedAt: CONFIRMED,
  },

  // 大阪府
  // シーサイドコスモ（魚釣り開放区域）
  "seaside-cosmo": {
    label: "投げ釣り・まき餌は禁止",
    forbidden: ["casting", "chum"],
    reason: "釣りは表示された開放区域内だけで、投げ釣りとまき餌は禁止とされています。",
    sourceUrls: ["https://www.city.osaka.lg.jp/seisakukikakushitsu/page/0000666979.html", "https://www.city.osaka.lg.jp/hodoshiryo/cmsfiles/contents/0000629/629455/06-6.pdf", "https://summer.walkerplus.com/odekake/detail/ar0727s77161/"],
    confirmedAt: CONFIRMED,
  },

  // 富山県
  // 岩瀬浜
  "iwasehama-toyama": {
    label: "テトラに登るのは禁止",
    reason: "岩瀬浜海水浴場では、テトラポットに登ることが禁止事項に挙げられていると、観光サイトのるるぶが伝えています。砂浜での釣りを禁止するという記載はありません。遊泳期間の目安は7月から8月下旬です。富山市や富山県の公式な案内では確かめられていません。",
    basis: "unofficial",
    sourceUrls: ["https://rurubu.jp/andmore/spot/80015732/beach"],
    sourceNote: "観光サイト（るるぶ）の海水浴場案内による情報です。富山市や富山県の公式の公表は未確認です",
    confirmedAt: CONFIRMED,
  },

  // 広島県
  // 広島観音マリーナ
  "hiroshima-kannon-marina": {
    label: "投げ釣り・まき餌・夜釣りは禁止",
    forbidden: ["casting", "chum", "night"],
    reason: "観音東防波堤では投げ釣り、撒き餌釣り、だんご釣りが禁止で、開放は4月から9月が10時から18時、10月から3月が10時から16時です。",
    sourceUrls: ["https://www.pref.hiroshima.lg.jp/soshiki/221/park-park03.html"],
    confirmedAt: CONFIRMED,
  },
  // 竹原市忠海港
  "takehara-tadanoumi-port": {
    label: "まき餌釣り禁止（7月10日から9月30日）",
    reason: "広島海区漁業調整委員会の指示で、忠海港の防波堤の突端と対岸を結んだ線の内側では、7月10日から9月30日まで、陸や防波堤からまきえを使う釣りが禁止されています。こませ籠やだんご釣りも対象です。まきえを使わない釣りは、この指示では禁止されていません。",
    sourceUrls: ["https://www.pref.hiroshima.lg.jp/soumu/kenpo-pdf/2026/t067/2026-t067-038.pdf", "https://www.pref.hiroshima.lg.jp/soshiki/142/1173414038660.html"],
    confirmedAt: CONFIRMED,
  },

  // 徳島県
  // 吉野川河口
  "yoshinogawa-kakou-w6": {
    label: "橋の上からの釣りは禁止",
    reason: "国土交通省徳島河川国道事務所の資料によると、吉野川の橋の上からの魚釣りは禁止されています。第十堰などの堰の上流側50m以内と下流側150m以内も釣り禁止ですが、第十堰は河口よりかなり上流にあります。河口の護岸での釣りを禁止する記載はありません。",
    sourceUrls: ["https://www.skr.mlit.go.jp/tokushima/river/event/yoshikouza/no15/text15-7-2.pdf", "https://www.pref.tokushima.lg.jp/file/attachment/1056722.pdf"],
    confirmedAt: CONFIRMED,
  },

  // 新潟県
  // 新潟・日和山浜（突堤）
  "niigata-hiyoriyama-hama-a13": {
    label: "突堤は夜間立入禁止",
    forbidden: ["night"],
    reason: "開放期間中も夜間は突堤への立入が禁止されています。",
    sourceUrls: ["https://www.pref.niigata.lg.jp/site/niigata-kouwan/westbeach-2024open.html", "https://www.niigata.pa.hrr.mlit.go.jp/file/content/7214afdc.pdf", "https://www.hrr.mlit.go.jp/press/2019/04/190426niigatakouwan.pdf"],
    confirmedAt: CONFIRMED,
  },

  // 東京都
  // 大井ふ頭中央海浜公園
  "ooi-futo-chuo6": {
    label: "投げ釣り・まき餌は禁止",
    forbidden: ["casting", "chum"],
    reason: "環境保護と安全のため、投げ釣りとまき餌は禁止されています。",
    sourceUrls: ["https://seaside-park.jp/park_nagisa/", "https://seaside-park.jp/park_nagisa/question_nagisa/", "https://kids.rurubu.jp/article/68824/"],
    confirmedAt: CONFIRMED,
  },

  // 沖縄県
  // 石垣島・川平湾周辺磯
  "ishigaki-kabira-iso": {
    label: "貝・エビ・カニなどの採捕禁止（区域あり）",
    reason: "沖縄県は川平湾の一部を「川平保護水面」に指定し、魚類、タコ、イカ、ヒトエグサ以外の生き物をとることを一年じゅう禁止しています。貝やエビ、カニなどは、エサ用でもとれません。魚やイカを釣ることは、この禁止の対象外です。",
    sourceUrls: ["https://www.pref.okinawa.lg.jp/_res/projects/default_project/_page_/001/011/225/kabira_keikaku.pdf", "https://www.pref.okinawa.jp/shigoto/suisangyo/1011050/1011225.html", "https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/011/225/hogosuimennituite.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 川平湾周辺護岸
  "kabira-shuhen-gogan-a10": {
    label: "貝・エビ・カニなどの採捕禁止（区域あり）",
    reason: "沖縄県は川平湾の一部を「川平保護水面」に指定し、魚類、タコ、イカ、ヒトエグサ以外の生き物をとることを一年じゅう禁止しています。貝やエビ、カニなどは、エサ用でもとれません。魚やイカを釣ることは、この禁止の対象外です。",
    sourceUrls: ["https://www.pref.okinawa.lg.jp/_res/projects/default_project/_page_/001/011/225/kabira_keikaku.pdf", "https://www.pref.okinawa.jp/shigoto/suisangyo/1011050/1011225.html", "https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/011/225/hogosuimennituite.pdf"],
    confirmedAt: CONFIRMED,
  },

  // 神奈川県
  // ふれーゆ裏護岸
  "fureyu-ura-gogan": {
    label: "危険な投げ釣りは禁止",
    forbidden: ["casting"],
    reason: "ふれーゆ裏の末広水際線プロムナードでは、横浜市港湾局が、竿を振りかぶるなど周りの人に危険が及ぶ投げ釣りを禁止しています。釣りそのものを禁じる記述はありません。バーベキューや花火などの火の使用も禁止です。",
    sourceUrls: ["https://www.city.yokohama.lg.jp/kanko-bunka/minato/taikan/asobu/spot/promenade/suehiro.html"],
    confirmedAt: CONFIRMED,
  },
  // 平塚新港（ひらつかタマ三郎漁港）
  "hiratsuka-shinko": {
    label: "夜釣りは不可（7時から17時まで）",
    forbidden: ["night"],
    reason: "釣りができるのは開放時間の7時から17時までです。17時に東岸壁の門が閉まります。",
    sourceUrls: ["https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00725.html", "https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00573.html"],
    confirmedAt: CONFIRMED,
  },
  // 平塚新港
  "hiratsuka-shinko6": {
    label: "夜釣りは不可（7時から17時まで）",
    forbidden: ["night"],
    reason: "釣りができるのは開放時間の7時から17時までです。17時に東岸壁の門が閉まります。",
    sourceUrls: ["https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00725.html", "https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00573.html"],
    confirmedAt: CONFIRMED,
  },

  // 福井県
  // 三国港（サンセットビーチ前）
  "mikuni-ko-sunset-beach": {
    label: "隣の砂浜からの投げ釣りは禁止",
    reason: "三国港のとなりの三国サンセットビーチでは、ビーチからの投げ釣りが禁止事項に入っていると、観光サイトのるるぶとウォーカープラスが2026年版で伝えています。港側の堤防や護岸の釣り規制は、今回の確認では見つかっていません。現地の看板を確認してください。",
    basis: "unofficial",
    sourceUrls: ["https://rurubu.jp/andmore/spot/80017544/beach", "https://summer.walkerplus.com/odekake/detail/ar0518s53736/data.html"],
    sourceNote: "観光サイト（るるぶ・ウォーカープラス）の2026年版の海水浴場情報です。坂井市や管理者の公式の公表は確認できていません。投げ釣りの禁止が海水浴の期間だけか一年中かも書かれていません",
    confirmedAt: CONFIRMED,
  },
  // 三国サンセットビーチ
  "mikuni-sunset-beach-a10": {
    label: "砂浜からの投げ釣りは禁止",
    reason: "三国サンセットビーチでは、ビーチからの投げ釣りが禁止事項に入っていると、観光サイトのるるぶとウォーカープラスが2026年版で伝えています。海水浴の期間（7月10日から8月下旬）だけの決まりか一年中かは書かれていないため、出かける前に現地の案内を確認してください。",
    basis: "unofficial",
    sourceUrls: ["https://rurubu.jp/andmore/spot/80017544/beach", "https://summer.walkerplus.com/odekake/detail/ar0518s53736/data.html"],
    sourceNote: "観光サイト（るるぶ・ウォーカープラス）の2026年版の海水浴場情報です。坂井市や管理者の公式の公表は確認できていません。投げ釣りの禁止が海水浴の期間だけか一年中かも書かれていません",
    confirmedAt: CONFIRMED,
  },
  // 三国サンセットビーチ周辺
  "mikuni-sunset-beach": {
    label: "砂浜からの投げ釣りは禁止",
    reason: "三国サンセットビーチでは、ビーチからの投げ釣りが禁止事項に入っていると、観光サイトのるるぶとウォーカープラスが2026年版で伝えています。海水浴の期間だけの決まりかは書かれていません。近くの堤防での釣りについては、禁止の情報は見つかっていません。",
    basis: "unofficial",
    sourceUrls: ["https://rurubu.jp/andmore/spot/80017544/beach", "https://summer.walkerplus.com/odekake/detail/ar0518s53736/data.html"],
    sourceNote: "観光サイト（るるぶ・ウォーカープラス）の2026年版の海水浴場情報です。坂井市や管理者の公式の公表は確認できていません。投げ釣りの禁止が海水浴の期間だけか一年中かも書かれていません",
    confirmedAt: CONFIRMED,
  },

  // 福岡県
  // 芦屋漁港堤防
  "ashiya-gyoko-teibo-fukuoka": {
    label: "夜釣りは不可（魚釣施設は9時から17時）",
    forbidden: ["night"],
    reason: "釣りができるのは新しい波除堤の魚釣施設で、午前9時から午後5時まで（火曜日と年末年始は休み）です。",
    sourceUrls: ["https://www.pref.fukuoka.lg.jp/contents/ashiyaboatpark.html", "https://www.town.ashiya.lg.jp/uploaded/attachment/8170.pdf", "https://www.town.ashiya.lg.jp/uploaded/attachment/5935.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 芦屋漁港
  "ashiya-gyokou-fukuoka-w6": {
    label: "夜釣りは不可（魚釣施設は9時から17時）",
    forbidden: ["night"],
    reason: "釣りができるのは新しい波除堤の魚釣施設で、午前9時から午後5時まで（火曜日と年末年始は休み）です。",
    sourceUrls: ["https://www.pref.fukuoka.lg.jp/contents/ashiyaboatpark.html", "https://www.town.ashiya.lg.jp/uploaded/attachment/8170.pdf", "https://www.town.ashiya.lg.jp/uploaded/attachment/5935.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 柳川・沖端水天宮周辺
  "yanagawa-okibata-suitengu-s8": {
    label: "コイ・アユなどの採捕禁止（区間・期間あり）",
    reason: "福岡県有明海区漁業調整委員会の指示で、沖端川の出ノ橋より下流の一定区間では、コイは4月から7月、アユは10月から12月、テナガエビは4月から9月、モクズガニは9月と10月を除く期間、とることが禁止されています。ハゼやスズキは対象に入っていません。",
    sourceUrls: ["https://www.pref.fukuoka.lg.jp/uploaded/attachment/252558.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 芦屋港
  "ashiya-kou-fukuoka": {
    label: "夜釣りは不可（魚釣施設は9時から17時）",
    forbidden: ["night"],
    reason: "釣りができるのは新しい波除堤の魚釣施設で、午前9時から午後5時まで（火曜日と年末年始は休み）です。",
    sourceUrls: ["https://www.pref.fukuoka.lg.jp/contents/ashiyaboatpark.html", "https://www.town.ashiya.lg.jp/uploaded/attachment/8170.pdf", "https://www.town.ashiya.lg.jp/uploaded/attachment/5935.pdf"],
    confirmedAt: CONFIRMED,
  },

  // 福島県
  // いわきサンマリーナ
  "iwaki-sunmarina": {
    label: "夜釣りは不可（開放時間内のみ）",
    forbidden: ["night"],
    reason: "釣りは釣り桟橋だけで、開放時間内に限られます。20m以上の投げ釣りは禁止です。",
    sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html", "https://www.pref.fukushima.lg.jp/sec/41400a/facilities-tsurugi.html", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
    confirmedAt: CONFIRMED,
  },
  // 相馬港5号埠頭
  "soma-kou-5gou-futou": {
    label: "夜釣りは不可（海釣り公園の開園時間内のみ）",
    forbidden: ["night"],
    reason: "釣りは新地町海釣り公園の開園時間内だけです。公園内では投げ釣りとルアー釣りができると案内されています。",
    sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://iko-yo.net/facilities/52881"],
    confirmedAt: CONFIRMED,
  },

  // 秋田県
  // 子吉川河口
  "koyoshigawa-river-a11": {
    label: "サケ・マスの採捕禁止（河口付近・期間あり）",
    reason: "秋田県の漁業調整規則で、子吉川の河口中央から半径1,000m以内の海では、「ます」が3月1日から5月31日まで、「さけ」が一年を通して採捕禁止です。シーバスやハゼなど、ほかの魚の釣りを禁じる内容ではありません。",
    sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/秋田川釣りガイド.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 雄物川河口
  "omonogawa-kakou6": {
    label: "サケ・マスの採捕禁止（河口付近・期間あり）",
    reason: "秋田県の漁業調整規則で、雄物川の河口中央から半径1,000m以内の海では、「ます」が3月1日から5月31日まで、「さけ」が一年を通して採捕禁止です。シーバスやハゼなど、ほかの魚の釣りを禁じる内容ではありません。",
    sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/秋田川釣りガイド.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 秋田市雄物川河口右岸
  "akita-omono-right-a13": {
    label: "サケ・マスの採捕禁止（河口付近・期間あり）",
    reason: "秋田県の漁業調整規則で、雄物川の河口中央から半径1,000m以内の海では、「ます」が3月1日から5月31日まで、「さけ」が一年を通して採捕禁止です。シーバスやハゼなど、ほかの魚の釣りを禁じる内容ではありません。",
    sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/秋田川釣りガイド.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 能代市米代川河口右岸
  "noshiro-yoneshiro-right-a12": {
    label: "サケ・マスの採捕禁止（河口付近・期間あり）",
    reason: "秋田県の漁業調整規則で、米代川の河口中央から半径1,000m以内の海では、「ます」が3月1日から5月31日まで、「さけ」が一年を通して採捕禁止です。シーバスやハゼなど、ほかの魚の釣りを禁じる内容ではありません。",
    sourceUrls: ["https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/秋田川釣りガイド.pdf"],
    confirmedAt: CONFIRMED,
  },

  // 茨城県
  // 那珂川河口
  "nakagawa-kakou-ibaraki6": {
    label: "サケ・マスの採捕禁止（河口付近・期間あり）",
    reason: "茨城県が、大洗町祝町の砲台跡にある標柱から半径1,000m以内の海で、サケとマスの採捕を5月1日から12月31日まで禁止しています。シーバスやハゼなど、ほかの魚の釣りを禁じる内容ではありません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/leasure/sake.html"],
    confirmedAt: CONFIRMED,
  },

  // 青森県
  // 奥入瀬川河口
  "oirasegawa-kakou": {
    label: "サケ・サクラマスなどの採捕禁止（区域・期間あり）",
    reason: "青森県東部海区漁業調整委員会の指示で、奥入瀬川の河口付近の海では、2026年10月1日から12月31日まで竿釣りと手釣りでサケを捕ることが禁止されています。川の中も、河口から上流1,000mの開運橋までは、サクラマスやウグイなど漁協の対象魚の釣りが一年中禁止です。",
    sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf", "https://www.pref.aomori.lg.jp/soshiki/kaiku/r8-kaiku-iinnkaisiji00.html", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20260520kouji.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 鰺ヶ沢町赤石川河口
  "ajigasawa-akaishigawa-river-a12": {
    label: "サケ釣り禁止（河口付近・秋の期間）",
    reason: "青森県西部海区漁業調整委員会の指示で、赤石川の河口付近の海では毎年秋にサケの採捕が制限されています。2026年は9月20日から12月20日まで、さお釣りと手釣りでサケを釣ることが禁止です。ほかの魚の釣りを禁じる内容ではありません。",
    sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf", "https://www.pref.aomori.lg.jp/soshiki/kaiku/files/kiseizuseibu.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 八戸港沖堤防（新井田川河口）
  "hachinohe-niida-river-a13": {
    label: "サケ釣り禁止（河口付近・秋の期間）",
    reason: "青森県東部海区漁業調整委員会の指示で、新井田川と馬淵川の河口付近の八戸港内では、2026年10月1日から12月31日まで、さお釣りと手釣りでサケを釣ることが禁止されています。ほかの魚の釣りを禁じる内容ではありません。",
    sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf", "https://www.pref.aomori.lg.jp/soshiki/kaiku/files/kiseizutoubu.pdf"],
    confirmedAt: CONFIRMED,
  },
  // 今別漁港
  "imabetsu-gyokou6": {
    label: "まき餌釣り禁止",
    forbidden: ["chum"],
    reason: "青森県西部海区漁業調整委員会の指示で、今別漁港の今別地区と浜名地区の港内などでは、遊漁者のまき餌釣りが禁止されています。今の指示の期間は2027年3月31日までです。まき餌を使わない釣りを禁じる内容ではありません。",
    sourceUrls: ["https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
    confirmedAt: CONFIRMED,
  },

  // 鳥取県
  // 浦富海岸
  "uradome-kaigan-w5": {
    label: "指定された動植物の捕獲禁止（区域あり）",
    reason: "山陰海岸国立公園の浦富海岸海域公園地区では、環境省がゴンズイやスズメダイの仲間、海藻、イソギンチャクなど、指定した動植物の捕獲や採取を規制しています。同省の公園計画書に、釣りそのものを禁じる記述は見当たりません。",
    sourceUrls: ["https://www.env.go.jp/park/content/000305055.pdf", "https://www.env.go.jp/press/files/jp/23853.pdf"],
    confirmedAt: CONFIRMED,
  },
};
