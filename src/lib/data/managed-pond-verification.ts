import type { FishingSpot, ManagementInfo } from "@/types";

/**
 * 管理釣り場・釣り堀の料金・営業時間・定休日を、公式の案内で1件ずつ確かめた記録（2026-12-31 開始）。
 * 重複統合後の slug → 確認日・見たページ・確かめた項目と、食い違っていた値の直し。
 * spots.ts の applyPondVerifications で当てる。
 *
 * - items に書いた項目だけが「公式で確認」と表示される。読めなかった項目は書かない（確認済みと言い切らない）
 * - 値（feeDetail など）は、掲載と食い違っていたもの・載っていなかったものだけ書く。書いていない値は掲載どおりで合っていた
 * - verifiedAt は公式ページの内容の日付。取得できたのが過去の控えのときは、その控えの日付にする
 * - notes を書くと備考を置き換える。書かなければ、全項目を確かめた施設の古い「確認日 …」の行だけ外す
 */
export interface PondVerification {
  verifiedAt: string;
  sourceUrl: string;
  verifiedBy?: ManagementInfo["verifiedBy"];
  items: NonNullable<ManagementInfo["verifiedItems"]>;
  feeDetail?: string;
  /** 一覧・タイトルに出す代表の1区分 */
  fishingFee?: string;
  openingHours?: string;
  closedDays?: string;
  parkingDetail?: string;
  contactPhone?: string;
  description?: string;
  notes?: string[];
}

export const pondVerifications: Readonly<Record<string, PondVerification>> = {
  // 管理釣り場フィッシュオン王禅寺
  "fish-on-ozenji": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.fishon-oz.jp/information/",
    items: ["fee", "hours", "closedDays"],
    contactPhone: "044-959-0037",
    notes: ["公式トップには別の金額(男性 3時間3,800円など)も出ているため、行く前に確認を", "持ち帰り 3時間券4匹・6時間券10匹(または40cm以上1匹)・ナイター2匹。超過分は1kg 1,600円", "前売券・会員料金あり"],
  },
  // アルピナフィッシングロッジ
  "fukushima-inawashiro-alpina-fishing-lodge": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://bandai-fishing.com/plan/",
    items: ["fee", "hours", "closedDays"],
    description: "猪苗代町磐里にあるルアー・フライ専用の池の釣り場で、以前は磐梯フィッシングロッジの名前だった。営業は土日のみで、釣った魚はすべてリリースするキャッチ&リリース専用。ニジマスのほかスチールヘッド、ブラウン、ヤマメ、イワナなどが入る。12月中旬から3月上旬は冬季休業で、2026年の営業は終了し、2027年は3月上旬ごろに再開する予定。温泉ロッジとの宿泊パックもある。",
    notes: ["2026年シーズンの営業は終了。2027年は3月上旬ごろ(雪解け後)に再開予定と公式が告知", "旧名「磐梯フィッシングロッジ」(同じ住所・同じドメイン)", "予約不要(宿泊パックは電話予約)", "トイレは温泉ロッジ・アルピナのラウンジ(車で約2分)", "駐車場の有無は未確認"],
  },
  // 赤久縄（あかぐな）
  "gunma-akaguna-fa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.akaguna.net/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "渓流 7:30〜17:00、ルアー・フライ・時間釣り 8:30〜17:00、目方釣り 8:30〜18:00",
    closedDays: "木曜(祝日は営業し前日の水曜休)、12/28〜1/2、2月は休業",
  },
  // 鮎川魚苑
  "gunma-fujioka-ayukawa-gyoen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ayukawa-gyoen.com/fishing/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ニジマス 100〜500g 2,100円、500gを超えた分は100gごとに400円加算。貸し竿(エサ付)400円",
    fishingFee: "100〜500g 2,100円",
  },
  // あづま養魚場
  "gunma-higashiagatsuma-azuma-yougyojo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fish-azuma.com/pages/fishing",
    items: ["hours", "closedDays"],
  },
  // 柳生フィッシングパーク
  "gunma-itakura-yagyu-fishing-park": {
    verifiedAt: "2026-12-25",
    sourceUrl: "https://www.yagyu-fp.com/info",
    items: ["fee", "hours", "closedDays"],
  },
  // 渓流釣り場ようらく
  "gunma-kanna-keiryu-tsuriba-youraku": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://youraku-kannagawa.com/%e3%82%b5%e3%83%bc%e3%83%93%e3%82%b9%e5%86%85%e5%ae%b9/%e6%b8%93%e6%b5%81%e9%87%a3%e3%82%8a%e5%a0%b4/%e6%96%99%e9%87%91%e8%a1%a8/",
    items: ["fee", "hours", "closedDays"],
  },
  // 川場フィッシングプラザ
  "gunma-kawaba-fishing-plaza": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://www.kawaba-fp.jp/price/",
    items: ["fee", "hours"],
    feeDetail: "1日券 5,500円(持ち帰り15匹)、午前券・午後券 各4,000円、ペア券 8,000円、女性・子供(中学生以下)券 4,500円、時間券 1時間1,500円",
    fishingFee: "1日券 5,500円",
    openingHours: "6:00〜17:00(1日券の利用時間。4〜10月は夜までの券もある)",
    closedDays: "公式サイトに記載なし",
    contactPhone: "0278-52-3633",
    notes: ["ルアー・フライ用の大小2池、エサ釣り用の5池", "4〜10月はスーパー1日券 7,000円(〜19:00)などもある。ナイターは6〜9月の金・土曜", "エサ釣りの料金は券売の表に無く、施設に確認"],
  },
  // 黒保根フィッシング
  "gunma-kiryu-kurohone-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kurohone-fishing.com/料金表",
    items: ["fee", "hours"],
    feeDetail: "11〜3月 1日券 男性7,700円・女性と高校生5,500円・中学生3,300円・小学生1,100円、2時間券2,750円・3時間券3,300円(税込。時間券は12:00から)",
    fishingFee: "1日券 男性 7,700円",
  },
  // 釣り場 恵比寿
  "gunma-kiryu-tsuriba-ebisu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tsuriba-ebisu.jp",
    items: ["fee", "hours", "closedDays"],
  },
  // 西楽園 釣り堀
  "gunma-kusatsu-seirakuen-tsuribori": {
    verifiedAt: "2026-11-22",
    sourceUrl: "https://seirakuen.jp/fishing",
    items: ["fee", "hours", "closedDays"],
    openingHours: "グリーンシーズン 10:00〜(店の営業時間)",
    closedDays: "不定休",
    parkingDetail: "約10台",
    description: "草津町にある食堂を併設したイワナとマスの釣り堀。竿の数と匹数で料金が決まり、一竿なら3匹、二竿なら5匹まで釣れ、追加は1匹900円。釣った魚は内臓を取って塩を入れて持ち帰れるほか、食堂で料理してもらうこともできる。冬はスキー場前の食堂やレンタルの営業になり、釣り堀はグリーンシーズンの営業。店は10時に開き不定休なので、行く前に確かめたい。",
    notes: ["営業期間の日付は公式に記載なし(グリーンシーズンの営業)", "公式の魚の表記は「イワナ・ます」", "釣り方の詳細・レンタル・トイレは未確認"],
  },
  // アングラーズエリア フック
  "gunma-maebashi-anglers-area-hook": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://aa-hook.jp/guidance/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "4〜9月 6:00〜18:00(5〜8月の金〜日曜は19:00まで)、10〜3月 7:00〜17:00",
    closedDays: "年中無休",
    parkingDetail: "約60台",
    notes: ["通年営業", "超過分はニジマス400円/尾、イロモノ500円、大型2,000円", "レンタル・トイレの有無は未確認"],
  },
  // アングラーズベース赤城山
  "gunma-maebashi-anglers-base-akagiyama": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://anglers-base.com/釣り場：料金案内/",
    items: ["fee", "hours"],
    openingHours: "6:00〜17:00(2026年12月から。季節で変わる)",
    description: "前橋市柏倉町の大崎つりぼりの中にある、会員制のルアー専用の釣り場。会員登録は釣り場の受付で行い、来店の2日前までにメールでの連絡が必要。料金は1日券がキープ6,600円・リリース5,500円、半日券がキープ4,000円・リリース3,800円で、3時間券や2時間券もある。釣りの開始時刻は季節で変わり、2026年12月からは6時に始まり17時まで。フックはシングルのバーブレスに限られ、エサやフライは使えない。2026年7月には群馬県のブランドニジマス「ハコスチ」の放流が告知された。",
  },
  // 群馬フィッシングセンター中之沢
  "gunma-maebashi-gunma-fishing-center-nakanosawa": {
    verifiedAt: "2026-12-28",
    sourceUrl: "https://gfc.sakura.ne.jp/fishing_price.htm",
    items: ["fee", "hours", "closedDays"],
    openingHours: "7:00〜17:00(冬は7:00〜16:30)",
    closedDays: "木曜(祝日は営業し前日の水曜休)",
    notes: ["エサの「めかた釣り」・塩焼き・BBQ場は2026年12月時点で休止中", "トイレ・駐車場の有無は未確認"],
  },
  // 宮城アングラーズヴィレッジ
  "gunma-maebashi-miyagi-anglers-village": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://anglers-village.com/wp/?page_id=396",
    items: ["fee", "hours"],
    feeDetail: "1日券(7:00〜17:30)5,500円、午前券・午後券 各4,000円、女性券 4,000円、男女ペア 8,000円、3時間券 3,000円、小・中学生 2,500円。夜までの券は2,500〜7,000円。付き添い入場550円",
    fishingFee: "1日券 5,500円",
    description: "前橋市苗ヶ島町にある通年営業の釣り場で、トラウトエリアとバスエリアを1枚の券で行き来できる。朝7時から夜21時まで開き、ブランドトラウトのほかブラックバスやナマズも狙える。券は1日券・午前券・午後券・3時間券のほか、夕方や夜まで釣れるものもある。釣り方はルアー・フライで、期間限定のエサ釣りコースもある。トラウト池ではワームとラバージグが使えない。手ぶらプランやレンタルあり。",
    notes: ["公式サイトに「価格改定が決まり次第、お知らせいたします」とある", "定休日・電話は未確認", "トイレ・駐車場の有無は未確認", "譲渡・スレ掛かり魚の持ち帰りは禁止"],
  },
  // 大崎つりぼり(大崎養魚場)
  "gunma-maebashi-osaki-tsuribori": {
    verifiedAt: "2026-11-30",
    sourceUrl: "https://nijimasu.com/demo-14-2/17789-2/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火曜",
  },
  // 清流の里
  "gunma-maebashi-seiryu-no-sato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.seiryunosato.jp/price/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー・フライ池 1日4,000円・午前・午後 各3,000円、男女ペア・親子ペア 1日6,000円。ファミリー釣り堀(竿・エサ付き)大人3,000円・小学生以下2,000円(いずれも税別)",
    fishingFee: "ルアー・フライ 1日 4,000円(税別)",
    description: "前橋市三夜沢町にあるマスとイワナの釣り場で、ルアー・フライの池と、竿とエサが付くファミリー向けの釣り堀がある。営業は朝8時から夕方17時までで、水・木曜が休み。12〜2月は予約があるときだけ受け付け、2027年3月からは平日も開く予定。男女ペアや親子ペアの料金がある。BBQ場は炭と食材を持ち込む形で、駐車場は無料。団体や貸切は電話かフォームで予約できる。",
    notes: ["ファミリー釣り堀は大人3匹・子ども2匹まで持ち帰り込み", "利用規約は未確認", "公式は「川や池」と表記", "トイレの有無は未確認"],
  },
  // 利根川 冬季ニジマス釣場
  "gunma-maebashi-tonegawa-winter-nijimasu-tsuriba": {
    verifiedAt: "2026-11-17",
    sourceUrl: "https://gunmagyokyo.com/trout/rainbow_trout_fishing_area_in_winter2026.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 恋越親水公園 釣り体験
  "gunma-minakami-koigoshi-shinsui-koen-tsuri": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.town.minakami.gunma.jp/politics/13sisetu/taikenshisetsu/2016-1013-1837-16.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // 北軽井沢 人間牧場 源流釣り
  "gunma-naganohara-kitakaruizawa-ningen-bokujo-genryu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kitakaruizawafarmstay.com/fishing",
    items: ["fee", "hours", "closedDays"],
  },
  // フィッシングポイント ベリーズ迦葉山
  "gunma-numata-fishing-point-berrys-kashozan": {
    verifiedAt: "2026-12-23",
    sourceUrl: "https://www.fp-berrys.net/",
    items: ["fee", "hours"],
    feeDetail: "1日6,700円(15匹)、半日4,800円、男女ペア9,400円、女性5,200円、子供(小学生まで)3,800円、午後の2時間3,000円。超過2,800円/kg",
    fishingFee: "1日 6,700円",
  },
  // 発知渓流つりセンター
  "gunma-numata-hotchi-keiryu-tsuri-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://tsuri-center.com/charge/index.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 片品川国際マス釣場
  "gunma-numata-katashinagawa-kokusai-masu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://okutonekankou.com/katashinakokusai/",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
  },
  // 東山道公園フィッシングエリア
  "gunma-ota-tosando-koen-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://emrp-fishing.com/price/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "なし(年末年始などを除く)",
    parkingDetail: "無料、30台",
    notes: ["今季の正式な開始日・終了時期は未確認(公式サイトの告知は2024年春のまま)", "魚種は公式に明記なし(トラウト)", "レギュレーション詳細・トイレは未確認"],
  },
  // 阪東・子持冬期釣り場
  "gunma-shibukawa-bando-komochi-toki-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://bando-fc.com/冬期釣り場/",
    items: ["fee", "hours"],
    notes: ["2026年度は11/30で終了", "電話は冬期釣り場管理棟", "12/1から全区間の禁漁解除後は通常の遊漁券", "トイレ・駐車場は未確認"],
  },
  // 榛名高原つり堀センター
  "gunma-takasaki-haruna-kogen-tsuribori-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://haruna-turibori.com/price.html",
    items: ["hours"],
  },
  // KRBC Fishing and Camping
  "gunma-takasaki-krbc-fishing-and-camping": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.krbc-fishing-camping.fun/price-opening-hours-days/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "大人 1時間1,500円・2時間2,500円・3時間3,000円・4時間3,500円・1日5,000円、小学生以下 1時間1,200円・1日3,800円(税込。2024年8月更新の料金ページ)",
    fishingFee: "大人 1日 5,000円",
    openingHours: "4〜10月 8:30〜17:30、11〜3月 8:30〜16:30",
    closedDays: "木曜(7/19〜8月末は無休)、11〜12月は土日祝の貸切営業",
    description: "高崎市倉渕町川浦にある釣り堀とキャンプの施設で、2024年3月に開業した。ニジマス、ヤマメ、イワナを自分たちで養殖し、採卵もしている。料金は時間券と1日券で、小学生以下は割安。11〜12月は土日祝に釣り堀を開き、1日1組の貸切で、5日前までにメールで予約する。予約のない日は当日でも使えることがある。貸切のときの料金は書かれていないので、予約のときに確かめたい。",
    notes: ["11〜12月は1日1組の貸切制、5日前までにメール予約(貸切時の料金は公式に記載なし)", "釣り方・電話は未確認(問い合わせフォームあり)", "座標はわらび平森林公園キャンプ場と同じ点(要調整)"],
  },
  // わらび平森林公園キャンプ場 釣り池
  "gunma-takasaki-warabidaira-shinrin-koen-tsuriike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://warabidaira.com/%e3%81%94%e5%88%a9%e7%94%a8%e6%96%99%e9%87%91/",
    items: ["fee", "closedDays"],
    feeDetail: "貸し竿1本200円、マス1匹400円(串・焼き代は別)、入山料 中学生以上330円・4歳〜小学生220円(2025年4月からの料金)",
    fishingFee: "マス 1匹 400円",
    openingHours: "公式サイトに釣り池の時間の記載なし",
    closedDays: "営業期間は4月下旬〜11月中旬(キャンプ場の開設期間)",
    parkingDetail: "駐車場あり",
    description: "高崎市倉渕町川浦の森林公園キャンプ場にあるマスの釣り池。釣り道具が一式そろっていて、初めての人でもエサ釣りを楽しめる。料金は貸し竿と釣ったマスの匹数で決まり、ほかに入山料がある。釣ったマスはマス焼き場で塩焼きにできる。キャンプ場が開くのは4月下旬から11月中旬まで。釣り池だけの利用時間は書かれていないので、出かける前に電話で確かめたい。",
    notes: ["問い合わせ・予約の受付は9:00〜16:00", "入山料が釣りだけの利用にもかかるかは公式に明記なし", "公式の魚の表記は「マス」", "持ち帰り・トイレは未確認", "座標は KRBC Fishing and Camping と同じ点(要調整)"],
  },
  // 下仁田フィッシングパーク
  "gunma-tomioka-shimonita-fishing-park": {
    verifiedAt: "2026-11-19",
    sourceUrl: "https://qqyr4ta9k.wixsite.com/sfishingpark",
    items: ["fee"],
  },
  // 中野川指定管理釣場
  "kochi-ino-nakanokawa-shitei-kanri-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.snowpeak.co.jp/fishing-area/nakanokawa/",
    items: ["fee", "hours", "closedDays"],
  },
  // 荒川 冬季にじます釣場(秩父漁協)
  "saitama-chichibu-arakawa-winter-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://gyokyou.com/tuhan",
    items: ["fee", "hours"],
    feeDetail: "冬季にじます券 5,500円(税込。10〜2月の間使える券。漁協の通販ページの価格)",
    fishingFee: "冬季にじます券 5,500円",
  },
  // 秩父フライフィールド
  "saitama-chichibu-fly-field": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://gyokyou.com/cff",
    items: ["fee", "hours"],
  },
  // トラウトオン!入川
  "saitama-chichibu-trout-on-irikawa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.trout-irikawa.jp/charge/",
    items: ["fee", "hours", "closedDays"],
  },
  // 浦山渓流フィッシングセンター
  "saitama-chichibu-urayama-keiryu-fishing-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.chichibu.lg.jp/1486.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "25台",
    notes: ["所管は秩父市 農業政策課", "番地は公式に記載なし", "ルアー・フライの可否は未確認", "トイレは未確認(管理棟に休憩所あり)"],
  },
  // 有間渓谷観光つり場
  "saitama-hanno-arima-keikoku-kanko-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.arimakeikoku.jp/釣-り/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "1〜2月は休業、11〜12月は土日祝のみ営業、増水時は休業",
    description: "飯能市名栗の有間川沿いにある渓流型の釣り場。ニジマスのエサ釣りが中心で、ヤマメ・イワナの券や、ルアー・フライ・テンカラの1日券もある。エサと仕掛け付きの竿、ビクがそろう手ぶらセットがあり、釣った魚は無料でさばいてもらえる。ルアー・フライ・テンカラはバーブレスで原則リリース、持ち帰りは3匹まで。営業は3月から12月までで、1〜2月は休業。11〜12月は土日祝だけ開く。増水時は休む。",
  },
  // 水輪フィッシングセンター
  "saitama-higashichichibu-suirin-fishing-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.suirin.sai-navi.com/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "10:00〜16:00(受付は15:00まで)",
    closedDays: "水・木曜、12/30〜1/3",
    notes: ["釣った魚は全量買い取り(リリース禁止)。生かしての持ち帰りは梱包代別", "電話予約は受けない(来店順)", "夏季は水温で休業(2026年は8/3〜9月下旬)。冬は池の凍結で休むことがある", "番地・電話は公式に記載なし", "トイレの有無は未確認"],
  },
  // 元田養鱒場
  "saitama-honjo-genda-yosonjo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://genda.sakura.ne.jp/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー 2時間2,800円、3時間4,000円、4時間4,500円、8時間7,000円、延長1時間1,000円。エサ釣り ニジマス100g 300円(その他魚種100g 360円)+エサ500円・貸竿300円",
    fishingFee: "ルアー 3時間 4,000円",
    openingHours: "ルアー 4〜9月 8:00〜18:00・10〜3月 8:00〜16:30、エサ 9:00〜14:00",
  },
  // フィッシングステージ彩の国
  "saitama-kawajima-fishing-stage-sainokuni": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fs-sainokuni.jp/",
    items: ["fee", "hours", "closedDays"],
  },
  // 加須はなさき水上公園 マス釣り
  "saitama-kazo-hanasaki-suijo-koen-masu-tsuri": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.parks.or.jp/kazohanasaki/guide/000/000031.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー・フライ・テンカラ 1日券2,900円(7匹)・3時間券2,300円(5匹)・延長600円。エサ釣り(土日祝のみ)1時間1,900円(4匹、竿・エサ付き)。超過1匹400円",
    fishingFee: "1日券 2,900円",
    openingHours: "9:00〜16:00",
    closedDays: "12/31〜1/1。営業期間 11/1〜3/31",
    description: "加須市の県営加須はなさき水上公園で、夏のプールを使って冬に開くマス釣り。180gと300gのニジマスを放流し、ルアー・フライ・テンカラは1日券か3時間券で釣る。流れるプールの一画のエサ釣りコーナーは土日祝だけで、竿とエサが付いた1時間券。釣った魚は必ず持ち帰る。令和8年度は11月1日から翌年3月31日までで、大晦日と元日だけ休む。混雑時は入場制限と3時間券のみの販売になる。",
    notes: ["予約不要", "レンタル竿500円(ルアーの購入が必要)、1kg級以上の魚は持ち帰り禁止", "トイレの有無は未確認"],
  },
  // しらこばと水上公園 冬季プールフィッシング
  "saitama-koshigaya-shirakobato-pool-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.parks.or.jp/shirakobatosuijo/guide/003/003811.html",
    items: ["fee", "hours", "closedDays"],
  },
  // ウォーターパーク長瀞 フィッシングエリア
  "saitama-minano-waterpark-nagatoro-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://waterpark.jp/fishing/",
    items: ["fee", "hours", "closedDays"],
  },
  // 伊古の里フイッシングパーク
  "saitama-namegawa-ikonosato-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ikonosato.jp/pg132.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 多摩湖駅前フィッシングエリア
  "saitama-tokorozawa-tamako-ekimae-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.s-fishingarea.com/price/",
    items: ["fee", "hours", "closedDays"],
  },
  // 刈米マス釣り場
  "saitama-yokoze-karugome-masu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.yokoze.org/shisetsu/karugome_masutsuriba/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "普通車10台",
    notes: ["2026年の営業は11月1日で終了、来年3月中旬再開予定(2026-11-02 のお知らせ)", "予約は団体のみ", "池か川かの型は公式で不明", "トイレは未確認"],
  },
  // 風布にじます釣り堀センター
  "saitama-yorii-fuppu-nijimasu-tsuribori-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://nijimasuya.com/",
    items: ["fee", "hours", "closedDays"],
  },
  // 加賀フィッシングエリア
  "tochigi-kaga-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kaga-fishingarea.jp/guide/",
    items: ["fee", "hours", "closedDays"],
  },
  // アウトドアヴィレッジ発光路の森フィッシングエリア
  "tochigi-kanuma-hokkoji-no-mori-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ov-hokkojinomori-fa.jimdosite.com/%E6%96%99%E9%87%91/",
    items: ["fee", "hours", "closedDays"],
  },
  // 上永野フィッシングリゾート
  "tochigi-kanuma-kaminagano-fishing-resort": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kaminagano-fishing.com/2039/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日券 男性4,500円(15匹まで)・女性3,500円(10匹まで)、午前券・午後券 男性3,500円・女性2,500円、子供券(小・中学生)2,500円(2027年1月2日から)",
    fishingFee: "1日券 男性 4,500円",
    description: "鹿沼市上永野にあるトラウトの管理釣り場で、ニジマス、イワナ、ヤマメ、ヤシオマスが狙える。持ち帰りは男性の1日券で15匹まで、午前券・午後券で10匹までで、女性と子供は少なめ。料金は2027年1月2日に改定される。開場は4〜10月が朝6時、11〜3月が朝7時で、木曜が定休。BBQハウスもあり、昼食は朝10時までに予約する。",
  },
  // レイクウッドリゾート
  "tochigi-kanuma-lakewood-resort": {
    verifiedAt: "2026-11-19",
    sourceUrl: "https://lakewoodresort.info/fishing",
    items: ["fee", "hours", "closedDays"],
  },
  // キングフィッシャー
  "tochigi-kingfisher": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kingfisher-tochigi.com/price/",
    items: ["fee", "hours", "closedDays"],
  },
  // 片平フィッシングエリア
  "tochigi-nakagawa-katahira-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.katahirafishingarea.com/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "放流週 大人1日5,300円・午前4,800円・午後4,500円・午後2時間3,000円、放流2週目以降 大人1日5,000円・午前4,500円・午後4,200円(2026年10月改定)。中学生までは割安、小学生は1名まで無料。キープは別料金",
    fishingFee: "大人 1日 5,300円",
    openingHours: "金〜日曜 7:30〜16:45、月曜 7:30〜16:30(冬は短縮。日ごとの時間は営業カレンダーで告知)",
    closedDays: "火〜木曜",
  },
  // 那須高原ルアー・フィールド
  "tochigi-nasu-kogen-lure-field": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://lure-f.jp/ryokin2/",
    items: ["fee", "hours", "closedDays"],
  },
  // 那須フィッシュランド
  "tochigi-nasushiobara-nasu-fishland": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://nasufish.com/eigyou_cal/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "季節で変わる。11〜1月は9:00〜16:20",
    closedDays: "2026年12月〜2027年1月は水・木曜(ほかの月は公式の営業カレンダー)",
    description: "那須塩原市板室にある釣り場で、ニジマスのエサ釣り場、イワナ・ヤマメの渓流釣場、透明な水のルアー・フライ専用ポンドがそろう。時間券には追加放流と持ち帰り代が含まれ、1尾ずつ払う尾数釣場もある。入場は無料で、予約なし・手ぶらでも遊べる。貸竿やエサを買えるほか、道具の持ち込みもできる。駐車場は普通車120台でバスも停められる。営業時間は季節で変わり、冬は9時から16時20分まで。",
    notes: ["ルアー・フライ釣場は1/4〜3/5まで休み", "釣りの最終受付は終了の1時間前", "予約不要", "トイレの有無は未確認"],
  },
  // 蛇尾川フィッシングパーク
  "tochigi-nasushiobara-sabigawa-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sabigawafishingpark.com/price/",
    items: ["fee", "hours", "closedDays"],
    description: "那須塩原市蟇沼にある、源流の水を使ったルアー・フライ専用の釣り場。イトウを含むトラウトが放流され、大物を狙える。小学生以下は全日券が半額。40cm以上は1尾、40cm未満は10尾まで持ち帰れ、50cm以上とイトウの持ち帰りは大きさに応じた追加料金がかかる(2026年12月から)。ルアーは10cm未満で、ワームとラバージグは禁止。トイレと駐車場があり、入口が狭いので運転に注意。木曜定休。",
  },
  // ならやま沼漁場
  "tochigi-oyama-narayamanuma-gyojo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.shimotsuga-fc.org/narayamanuma.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 赤見温泉フィッシングセンター
  "tochigi-sano-akami-onsen-fishing-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.akami-fishing.co.jp/",
    items: ["hours", "closedDays"],
    parkingDetail: "100台",
    notes: ["釣りの料金・釣り方・持ち帰りは未確認", "貸しボートあり", "レンタル・トイレの有無は未確認"],
  },
  // 東古屋湖
  "tochigi-shioya-higashigoyako": {
    verifiedAt: "2026-12-09",
    sourceUrl: "https://www.kinugawa-gyokyou.com/higasigoyako/ryoukin/index.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 尚仁沢アウトドアフィールド
  "tochigi-shioya-shojinzawa-outdoor-field": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://shojinzawa.com/fishing.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 柏倉フィッシングパーク
  "tochigi-tochigishi-kashiwagura-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kashiwagurafishingpk.g3.xrea.com/question.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 栃木市総合運動公園 フィッシングフィールド
  "tochigi-tochigishi-sogo-undokoen-fishing-field": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tochigi-park.com/content/fishingfield_2026/",
    items: ["fee", "hours", "closedDays"],
  },
  // 鬼怒川フィッシングエリア
  "tochigi-utsunomiya-kinugawa-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kinugawa-gyokyou.com/fa/ryoukin/index.html",
    items: ["fee", "hours"],
  },
  // 熊本養魚場
  "tochigi-utsunomiya-kumamoto-fish-farm": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kumamoto-fish-farm.com/fee-information-and-rules/",
    items: ["fee", "hours", "closedDays"],
  },
  // 308Club
  "tochigi-yaita-308club": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://408club.com/308/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "大人キープ 1日5,800円・半日4,800円・3時間3,800円、大人リリース 4,800円・3,800円・3,000円、女性 4,000円・3,000円・2,500円。小・中学生 1日2,000円・半日2,000円・3時間1,500円。リリース1時間券1,000円",
    fishingFee: "大人キープ 1日 5,800円",
    notes: ["持ち帰り 大人キープ券 1日・半日5匹・3時間3匹。超過分は2,000円/kg で買取", "トイレ・駐車場の有無は未確認", "座標は大字中心で菊地養魚場と同じ点(要調整)"],
  },
  // 菊地養魚場(宮川清流)
  "tochigi-yaita-kikuchi-yougyojo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kikuchiyo-goyjo.com/menu_price.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 釣り堀カフェ キャッチ&イート 練馬店
  "tokyo-nerima-catch-and-eat-nerima": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.catch-eat.com",
    items: ["fee", "hours", "closedDays"],
  },
  // 湯ノ湖
  "yunoko-tsuri6": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.naisuimen.or.jp/nikko/fishing/fee.html",
    items: ["fee", "hours", "closedDays"],
  },
};

const OLD_CHECK_NOTE = /^確認日\s*\d{4}-\d{2}-\d{2}/;

function applyVerification(spot: FishingSpot, v: PondVerification): FishingSpot {
  const mi: ManagementInfo = spot.managementInfo ?? { organizationName: spot.name };
  const openingHours = v.openingHours ?? mi.openingHours;
  const closedDays = v.closedDays ?? mi.closedDays;
  const feeDetail = v.feeDetail ?? spot.feeDetail;
  // 載せている項目を全部確かめたときだけ、前回の確認日の行を外す（残りの項目がいつの情報か分からなくなるため）
  const complete =
    (!(feeDetail || mi.fishingFee) || v.items.includes("fee")) &&
    (!openingHours || v.items.includes("hours")) &&
    (!closedDays || v.items.includes("closedDays"));
  const kept = v.notes ? [...(mi.notes ?? []).filter((n) => OLD_CHECK_NOTE.test(n)), ...v.notes] : mi.notes;
  const notes = complete ? kept?.filter((n) => !OLD_CHECK_NOTE.test(n)) : kept;
  return {
    ...spot,
    ...(v.description ? { description: v.description } : {}),
    ...(feeDetail ? { feeDetail } : {}),
    ...(v.parkingDetail ? { hasParking: true, parkingDetail: v.parkingDetail } : {}),
    managementInfo: {
      ...mi,
      openingHours,
      closedDays,
      fishingFee: v.fishingFee ?? mi.fishingFee,
      contactPhone: v.contactPhone ?? mi.contactPhone,
      notes: notes && notes.length > 0 ? notes : undefined,
      verifiedAt: v.verifiedAt,
      verifiedItems: v.items,
      verifiedBy: v.verifiedBy,
      sourceUrl: v.sourceUrl,
    },
  };
}

/**
 * 管理釣り場・釣り堀の駐車場は、料金の記載がないと表示側の既定で「無料」になってしまう。
 * 無料とも有料とも書かれていない施設は「料金は要確認」と出す。
 */
function markUnknownParkingFee(spot: FishingSpot): FishingSpot {
  if (!spot.isManagedPond || !spot.hasParking || spot.parkingGuide) return spot;
  const detail = spot.parkingDetail?.trim();
  if (detail && /無料|有料|円|込み/.test(detail)) return spot;
  // 「料金は未確認」「料金は公式の案内画像を参照」も、表示側では既定の「無料」に落ちる
  if (detail && /料金は/.test(detail)) {
    return { ...spot, parkingDetail: detail.replace("料金は未確認", "料金は要確認").replace(/料金は(?!要確認)/, "料金は要確認。") };
  }
  return { ...spot, parkingDetail: `${detail || "駐車場あり"}（料金は要確認）` };
}

export function applyPondVerifications(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const v = Object.hasOwn(pondVerifications, spot.slug) ? pondVerifications[spot.slug] : undefined;
    return markUnknownParkingFee(v ? applyVerification(spot, v) : spot);
  });
}
