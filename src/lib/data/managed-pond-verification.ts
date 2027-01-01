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
    feeDetail: "一般(3匹券)1人2,420円、ファミリープラン7,260円、追加1尾600円",
    fishingFee: "一般(3匹券) 2,420円",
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
  // Y's garden(ワイズガーデン)
  "chiba-ichihara-ys-garden": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sites.google.com/view/yg-ichihara/時間料金",
    items: ["fee", "hours", "closedDays"],
  },
  // 手賀沼フィッシングセンター
  "chiba-kashiwa-teganuma-fishing-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://teganumafishing.com/fishing_pond",
    items: ["fee", "hours", "closedDays"],
    closedDays: "月・火曜(月曜が祝日のときは翌日以降の平日)",
    parkingDetail: "無料、140台",
    notes: ["2026-12-29〜2027-01-05は年末年始の休み", "竿の持ち込み不可", "釣った魚は全て買い取り。焼かない場合は持ち帰り可", "金魚釣りは小学生以下のみ(1匹持ち帰り可)", "夏はニジマス・アユのつかみどりあり", "トイレの有無は未確認"],
  },
  // 道の駅くりもと 紅小町の郷 ニジマス釣り
  "chiba-katori-benikomachi-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.benikomachi.jp/park",
    items: ["fee", "closedDays"],
    closedDays: "4〜10月の土日祝のみ営業(雨天中止)、11〜3月は休業",
  },
  // ウォルトンガーデン
  "chiba-narita-walton-garden": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.waltongarden.net/",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
    notes: ["前季は2026-05-08で終了。2026-10末〜11月に今季の投稿あり(今季の開始日は未確認)", "トイレあり(女性用もある)"],
  },
  // 養老渓谷釣り堀センター
  "chiba-otaki-yoro-keikoku-tsuribori-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://yorokeikoku-tsuribori-yura.com/fishing.php",
    items: ["fee", "hours", "closedDays"],
  },
  // 釣パラダイス
  "chiba-sammu-tsuri-paradise": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.tsuripara.com/priceinformation",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "トラウト 1日 男性5,500円・女性と中学生4,000円・小学生以下3,000円、半日(5時間)3,500円・2,500円・2,000円、1時間 2,000円(全員同じ)。延長1時間500円、レンタルロッド1,000円。現金のみ",
    fishingFee: "トラウト 1日 男性 5,500円",
    closedDays: "年中無休(貸切日あり。公式で告知)",
    description: "山武市大木にある複合の釣り場で、エリアトラウトのポンドに加え、コイ池・ヘラ池・バスポンド・タナゴ池を持つ。年中無休で朝6時半から営業し、トラウトはルアーで、コイやヘラはエサで狙う。トラウトは11月から5月ごろまでで、釣った魚は持ち帰れないが、同じ券でコイ釣りもできる。台風の被害でバスポンドとタナゴ池が休止中、ヘラ池は一部開放となっており、八街駅からの無料送迎もある。",
    notes: ["台風被害でバスポンドは休業中、ヘラ池は釣り座の整備なしで1日1,000円、タナゴ池はクローズ", "トラウトは11〜5月ごろの営業で、持ち帰り不可", "トラウトの券でコイ釣りもできる", "コイだけの料金は公式の画像で確認", "予約不要", "トイレ・駐車場の有無は未確認"],
  },
  // フィッシュオン鹿留
  "fishon-shishidome": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.sisidome.jp/information/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー・フライ 1日券 一般5,800円・小学生以下3,600円、6時間券4,700円、3時間券3,600円。エサ釣り 1日券は公式の中で一般3,500円と4,600円の2通りの表示があり要確認",
    fishingFee: "ルアー・フライ 1日券 5,800円",
    closedDays: "年中無休",
    contactPhone: "0554-43-0082",
    description: "山梨県都留市にある人気の管理釣り場フィッシュオン鹿留。ポンドとストリームの2エリアを備え、ニジマスを中心にイワナも放流されるため、通年でトラウトのルアーフィッシングが楽しめる。放流直後の開場〜午前10時が最も釣れる時間帯で、スプーンのカラーをこまめに変えるのがコツ。初心者スタッフの対応やルアー・フライタックルのレンタルもあり、手ぶらでも安心。料金はルアー・フライの1日券が一般5,800円で、6時間券と3時間券もある。約100台分の無料駐車場・トイレ・売店を完備する。中央自動車道都留ICから約15分、富士急行線都留市駅から車で約10分と、都心からの日帰り釣行にも向く。",
    notes: ["パインレイクだけ営業時間が違う(3〜11月 6:00〜19:00、12〜2月 6:00〜18:00)", "前売券・会員料金あり"],
  },
  // 北沢ニジマスセンター
  "ibaraki-hitachiota-kitazawa-nijimasu-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.zawamasu.net/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(土日祝のみ営業)、12〜2月は休業(3月のお彼岸から再開)",
  },
  // フィッシングパーク つくば園
  "ibaraki-ishioka-fishing-park-tsukubaen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tsukuba-en.jp/free/fishing",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜(祝日は営業)",
  },
  // ミッドクリークフィッシングエリア
  "ibaraki-ishioka-midcreek-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://midcreek.jp/about.html",
    items: ["fee", "hours", "closedDays"],
  },
  // レジャーパークかさま
  "ibaraki-kasama-leisure-park-kasama": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.leisure-park-kasama.jp/sales-info.html",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "最大100台",
    notes: ["2026年10月31日シーズンスタート", "営業期間の終了月は未確認(夏季はトラウトエリア閉鎖)", "放流魚種は公式に「トラウト」とのみ記載", "ルール・持ち帰り・トイレは未確認", "オートキャンプ場併設"],
  },
  // 増渕魚園
  "ibaraki-kitaibaraki-masubuchi-gyoen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kitaibarakishi-kankokyokai.gr.jp/page/page000041.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "普通車20台",
    notes: ["営業期間は未確認", "釣った魚は食事処で調理", "ヤマメ・イワナは観光いばらきに養殖魚として記載(釣り堀に放流されているかは未確認)", "レンタル・持ち帰り・トイレは未確認"],
  },
  // 高萩ふれあいの里フィッシングエリア
  "ibaraki-takahagi-fureainosato-fishing-area": {
    verifiedAt: "2026-10-18",
    sourceUrl: "https://takahagifureainosato.web.fc2.com/kanturi.html",
    items: ["fee"],
    feeDetail: "1日券(9時間まで)6,000円、半日券(5時間)5,500円、女性・小学生以下は1日5,500円・半日4,500円。午後受付の3時間券3,800円・4時間券4,500円、ペア券1日10,000円、親子小学生券1日9,000円",
    fishingFee: "1日券 6,000円",
    description: "高萩市上君田の山あいにある「ふれあいの里」の管理釣り場で、ルアー・フライ用の池が4つと、初心者向けのエサ釣り池がある。券は1日券と半日券のほか、午後から使える3時間券・4時間券、ペア券や親子券もある。釣った魚はその場で焼いて食べられる。バーベキュー場やキャンプ場も併設され、家族で一日過ごせる。駐車場は80台分あり、観光協会の案内では無休。",
    notes: ["料金表は2024年11月30日からのもの", "エサ釣り池にヤマメ、ルアー・フライの池にイトウやブラウントラウトもいる(公式)", "営業期間は未確認", "BBQ場(持込1人300円、セット2,100円〜)、キャンプ場(1張3,000円税別)", "トイレの有無は未確認"],
  },
  // TABIMASU BASE
  "ibaraki-takahagi-tabimasu-base": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://select-type.com/s/tabimasu_base_yanagisawa",
    items: ["fee", "hours", "closedDays"],
    description: "高萩市下君田にある、キャンプ場を併設したエリアトラウト(旧 柳沢ルアーポンド)。土日祝はルアーのみ、平日はフライもできる。メーカー製のエリアトラウト用ルアーとシングルバーブレスフックだけが使え、ラバーネットは必須。料金は1日・午前・午後の3種類で、親子やカップル向けのペア券もある。釣りはキャッチ&リリースで、持ち帰りは場内の別の池で有料。ルアータックル一式を1,000円で借りられる。6〜9月は不定期営業で、開場時刻は公式カレンダーで案内している。",
  },
  // フィッシングエリアJ
  "ibaraki-tsuchiura-fishing-area-j": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sites.google.com/view/fishing-area-j/",
    items: ["fee", "closedDays"],
  },
  // 中津川マス釣場
  "kanagawa-aikawa-nakatsugawa-masu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.nakatugawa-gyokyou.jp/pdf/turibaryoukinR6.pdf",
    items: ["fee", "hours", "closedDays"],
  },
  // はこね宮城野国際ます釣場
  "kanagawa-hakone-miyagino-kokusai-masu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.hakonemiyaginomasutsurijo.jp/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "釣り堀 1名1,000円(竿1本・エサ付き)+買い取り100gあたり300円。焼き代1匹250円(2026年12月改定)",
    fishingFee: "釣り堀 1名 1,000円",
    closedDays: "水・木曜(祝日は営業)、年末年始(今季は12/28〜1/3)",
  },
  // 日向渓谷マス釣り場(クアハウス山小屋)
  "kanagawa-isehara-hinata-keikoku-masu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kurhaus-yamagoya.com/fishing/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "渓流釣り 1人1日 ニジマス3,700円、イワナかヤマメ4,300円。池釣り 1匹500円(3匹1,500円から)、つかみ取り 1匹500円(5匹2,500円から)",
    fishingFee: "渓流 ニジマス 1日 3,700円",
    openingHours: "8:00〜17:00、冬期は16:30まで(最終受付 渓流15:00・池16:00)",
    closedDays: "11〜3月は平日が休み(土日祝のみ営業)、4〜10月は無休",
    parkingDetail: "無料",
    contactPhone: "0463-94-7220",
    description: "伊勢原市日向の渓谷沿いにあるクアハウス山小屋のマス釣り場。渓流でニジマスやイワナ・ヤマメを狙えるほか、1匹ごとの料金の池釣りと、夏のつかみ取りもある。釣った魚は持ち帰れる。4〜10月は無休、11〜3月は土日祝だけの営業になる。無料の駐車場がある。大山の東側、日向地区にはマス釣り場がいくつか並んでいるので、別の施設と間違えないよう名前を確かめて向かいたい。",
    notes: ["つかみ取りはゴールデンウィーク〜9/30", "釣った魚は持ち帰り可", "子ども料金・レンタル・トイレの有無は未確認", "日向山荘(日向1753)・伊勢原マス釣場(日向1582)とは別施設"],
  },
  // 日向山荘(マス釣り場)
  "kanagawa-isehara-hinata-sansou-masu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hinata-sansou.com",
    items: ["fee", "hours", "closedDays"],
    closedDays: "年中無休(年末年始も営業)",
    parkingDetail: "80台ほど、1日700円(山荘の利用客のみ)",
    description: "伊勢原市日向の日向川沿いにある日向山荘のマス釣り場で、川を区画に分けてニジマスを放流している。渓流釣りの料金は1人3,500円で、5匹以上は1匹ごとの買い取りになる。エサ釣りだけで、疑似餌は使えない。キャンプ場も営み、2025年11月にはトイレを洋式にした。営業は9時から16時までで、年末年始も休まない。日向地区のほかのマス釣り場とは住所も電話も別の施設だ。",
    notes: ["5匹以上は1匹550円で買い取り。リリース不可", "疑似餌は使えない。竿レンタル250円、イクラ250円(持ち込み可)。現金のみ", "トイレあり(2025-11-23 洋式化)", "子ども料金は未確認", "日向渓谷マス釣り場(クアハウス山小屋、日向1770)とは別施設"],
  },
  // 開成水辺フォレストスプリングス
  "kanagawa-kaisei-forest-springs": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kaisei.forest-springs.com/",
    items: ["closedDays"],
    closedDays: "休業中(リニューアル準備のため。再開日は未定)",
    description: "開成町吉田島にある池型のエリアトラウト。リニューアルの準備で休業中で、再開日は決まっていない。2027年1月から福島の林養魚場の直営に変わると公式が告知している。休業前は、レインボートラウトやブラウントラウト、イワナ、ヤマメなどを放し、ルアー・フライのほか、セカンドポンドではエサ釣りもできた。料金や営業時間は再開後に変わる可能性があるので、公式の告知を待って出かけたい。",
    notes: ["2027年1月から林養魚場の直営に変わり、再開日は公式で告知予定", "料金・営業時間は休業前のもの。再開後に変わる可能性あり", "トイレの有無は未確認"],
  },
  // 谷太郎川ます釣場
  "kanagawa-kiyokawa-yatarogawa-masu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kiyokawa-shoukou.net/yataro/",
    items: ["fee", "hours", "closedDays"],
  },
  // 丹沢ヤドリキY.G.L.スポーツフィッシングエリア
  "kanagawa-matsuda-tanzawa-yadoriki-ygl": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ygl.jp/regulations.html",
    items: ["closedDays"],
  },
  // 寄自然休養村 清流マス釣り場
  "kanagawa-matsuda-yadoriki-seiryu-masu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://yadoriki.jp/fee/",
    items: ["fee"],
  },
  // 足柄キャスティングエリア
  "kanagawa-minamiashigara-ashigara-casting-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ashigara-ca.com/aca/business-info",
    items: ["fee", "hours", "closedDays"],
  },
  // 狩川渓谷ます釣り場
  "kanagawa-minamiashigara-karikawa-keikoku-masu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ashigara-ca.com/kkm/fishing",
    items: ["fee", "hours"],
  },
  // 白糸マス釣りセンター
  "kanagawa-odawara-shiraito-masu-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://nebukawa.net/tsuri/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "池釣り 1セット(貸し竿・エサ)500円+釣った魚1kg 3,000円、川釣り 1セット(貸し竿・エサ・放流5匹)3,000円。塩焼き1匹210円(いずれも2027年1月4日から)",
    fishingFee: "池釣り 500円+魚1kg 3,000円",
    closedDays: "木曜(1〜2月は水・木曜)、季節により変動",
    description: "小田原市根府川の山あいにあるマス釣り場で、川釣りと池釣りの両方でニジマスを気軽に狙える。池釣りは釣った分を重さで買い取り、川釣りは区画に5匹を放流してもらう時間制。道具はすべて借りられ、予約はいらない。受付は川釣りが15時、池釣りが16時まで。木曜が定休で、1〜2月は水曜も休む。食べ物の持ち込みはできないが、釣ったマスは売店で塩焼きにしてもらえる。",
    notes: ["池釣りはリリース禁止で全て買い取り", "川釣りは1セット1時間まで、2セット以上で2時間まで", "生魚の持ち帰り可。道具は全て借りられる", "予約不要。食べ物の持ち込み不可", "電話・トイレ・駐車場の有無は未確認"],
  },
  // リヴァスポット早戸
  "kanagawa-revaspot-hayato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.hayatogawa.com/charge.php",
    items: ["fee", "hours"],
  },
  // 神之川キャンプ・マス釣り場
  "kanagawa-sagamihara-kannogawa-camp-masu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kannogawa.jp/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "釣り 6:00〜17:00",
    notes: ["2027-01-05〜07は休業", "通年営業(臨時休業あり)", "釣った魚はリリース禁止", "釣り方・子ども料金は未確認", "トイレ・駐車場の有無、レンタルは未確認", "座標は相模原市緑区青根の大字中心(番地不明)"],
  },
  // うらたんざわ渓流釣場
  "kanagawa-sagamihara-uratanzawa-keiryu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://uratanzawa.com/%e5%85%a5%e6%bc%81%e6%96%99%e5%a4%89%e6%9b%b4%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日券 大人5,500円・女性と高校生以下4,500円、半日券(12:00〜)大人4,300円・女性と高校生以下3,500円(2026年11月改定)",
    fishingFee: "1日券 大人 5,500円",
    openingHours: "3〜10月 6:00〜18:00、11〜2月 7:00〜18:00",
    closedDays: "年中無休(災害時は休業あり)",
    parkingDetail: "無料、150台",
    description: "相模原市緑区青根、神之川の最上流にある渓流型の管理釣り場。ヤマメとイワナが対象で、フライ専用の区間と、ルアー・フライ・テンカラで釣れる区間に分かれている。2026年11月に料金が改定され、1日券は大人5,500円、12時からの半日券は4,300円。朝は6時、11〜2月は7時に開く。150台分の無料駐車場がある。山あいの源流で、渓流ルアーやフライの腕を試したい人に向く。",
    notes: ["営業時間・定休日・駐車場は公式の案内ページ(2022年更新)の値", "トイレの有無は未確認", "座標は相模原市緑区青根の大字中心(番地不明)"],
  },
  // やまめの里みつの(玉本屋)
  "shizuoka-fujieda-yamamenosato-mitsuno": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tamamotoya.com/mitsuno.php",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(土日祝のみ営業)",
    description: "藤枝市岡部町玉取の玉本屋が営むヤマメの釣り池。1竿1時間の料金で5尾まで釣れ、3尾は保証される。つかみ取りのコースもあり、釣った魚は塩焼きにできる。営業は土日祝日の10時から15時までと短めなので、時間に余裕をもって出かけたい。",
    notes: ["電話はほかに 090-4850-9399", "年間の営業期間は未確認", "釣り方(ルアーの可否)・貸竿は未確認", "駐車場・トイレの有無は未確認"],
  },
  // 富士養鱒漁業協同組合 直営釣り場(猪之頭)
  "shizuoka-fujinomiya-fuji-yoson-inokashira": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fujiyoson.com/fishingarea",
    items: ["fee", "hours"],
    feeDetail: "1竿 2,000円(竿・エサ・仕掛け付き、内臓処理込み)、1kg超は100gごと150円。別に富士養鱒場の観覧料 大人300円・中学生以下100円",
    fishingFee: "1竿 2,000円",
    parkingDetail: "水口屋の向かい側の駐車場",
    notes: ["定休日・年間の営業期間は未確認", "トイレの有無は未確認"],
  },
  // 杵塚養鱒場(つりぼりつかみどりの郷)
  "shizuoka-fujinomiya-kinezuka-yosonjo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fujinomiya.gr.jp/guide/206/",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
  },
  // 浜名湖フィッシングリゾート
  "shizuoka-hamamatsu-hamanako-fishing-resort": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.hamanako-fr.com/information/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "トラウト池 1日 男性5,800円・女性と子ども4,700円・ペア9,300円、午前・午後券 4,700円・3,600円、3時間 4,000円。バス池 1時間2,000円、コロソマ池 2時間3,500円・3時間4,000円、イズミ鯛のエサ釣り 1時間2,000円、ニジマスのエサ釣り(3月中旬〜5月中旬の土日祝)2,000円",
    fishingFee: "トラウト池 1日 男性 5,800円",
    parkingDetail: "会場西側に駐車場あり",
    notes: ["イズミ鯛とニジマスのエサ釣りは、公式の中で時期や金額の表示に違いがある(料金ページの値を掲載)", "トラウトの持ち帰りは1日券で7匹・総重量2.0kgまで", "2026-11-16 にトラウト池オープン", "レンタル・トイレ・予約の要否は未確認"],
  },
  // 米沢池(天竜川漁協 ニジマス釣り池)
  "shizuoka-hamamatsu-tenryu-yonezawa-ike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tenryu-r-shizuoka.blogspot.com/2026/10/open.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "営業期間 10/24〜5/10(年末年始も営業)",
  },
  // 天竜川 ルアー・フライ・テンカラ専用区(冬季)
  "shizuoka-hamamatsu-tenryugawa-winter-lure-fly-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tenryu-r-shizuoka.blogspot.com/2026/10/blog-post.html",
    items: ["fee", "hours"],
    feeDetail: "シーズン券 6,000円(写真必要、現場売りなし)、1日券 2,000円(現場売りは+1,000円)",
    fishingFee: "1日券 2,000円",
    description: "天竜川漁協(静岡)が冬の間だけ設ける、船明ダムから秋葉ダムまでの天竜川本流のルアー・フライ・テンカラ専用区。2026年の今季は11月1日から2027年2月28日までで、中島・鮎釣・雲名の各所にニジマスが放流され、年明けも2月まで2週おきに予定がある。通常の遊漁券とは別に専用のシーズン券か1日券が要る。1日券は現場で買うと1,000円高く、シーズン券は現場では買えない。フィッシュグリップは使えない。",
    notes: ["年明けの放流予定は1/8・1/22・2/5・2/19(公式)", "1/9正午〜1/10正午は釣り大会のため、大会の区域は一般の釣りができない", "釣った魚はすぐリリース。テンカラ竿は5m以内", "駐車場・トイレの有無は未確認"],
  },
  // 東山湖フィッシングエリア
  "shizuoka-higashiyamako-fa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.higashiyamako.com/info/",
    items: ["fee", "hours", "closedDays"],
  },
  // 中伊豆フィッシュファーム マス釣り場(ひふみ総合水産)
  "shizuoka-izu-nakaizu-fish-farm": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://izu123.net/fishing",
    items: ["fee", "hours", "closedDays"],
  },
  // 大河内清流やまめの里
  "shizuoka-mori-okochi-yamamenosato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.mori-kanko.jp/touristdetail/yamamenosato.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "大人 2,000円(竿・エサ付き。5匹以上は追加料金)、場内美化協力費 150円(小学生以上)",
    fishingFee: "大人 2,000円(竿・エサ付き)",
    closedDays: "木曜(3月・10〜12月は木・金曜、1〜2月は月〜金曜)",
    parkingDetail: "駐車場あり",
    description: "森町三倉の大河内地区、太田川の上流にある渓流魚の釣り池で、ヤマメ・イワナ・ニジマスが放されている。森町観光協会の案内では、大人2,000円で竿とエサが付き、5匹以上釣る場合は追加料金になる。営業は9時から16時。定休は木曜で、3月と10〜12月は金曜も、1〜2月は平日がすべて休みになる。臨時休業もあるので、出かける前に電話で確認したい。",
    notes: ["臨時休業があるため、事前に電話で確認を(観光協会)", "子ども料金・釣り方(ルアーの可否)・トイレは未確認"],
  },
  // 鮎沢川 冬季キャッチ&リリース区間(鮎沢川漁協)
  "shizuoka-oyama-ayuzawagawa-winter-catch-and-release": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ayuzawagawa.com/",
    items: ["fee", "hours"],
    feeDetail: "冬季C&R シーズン券 5,000円、高校生のシーズン券 2,000円、日釣券 2,000円(当日と翌日の2日間有効、現場売りは+1,000円)、中学生以下無料",
    fishingFee: "シーズン券 5,000円、日釣券 2,000円(2日間有効)",
    description: "小山町を流れる鮎沢川で、鮎沢川漁協が冬に設けるキャッチ&リリース区間。足柄向田橋の上の一の堰堤から金太郎橋の下の堰堤までが範囲で、2026年の今季は11月8日に解禁し、2027年2月20日まで。60cmを超えるドナルドソンも放流すると漁協が告知している。ルアー・フライ・テンカラでシングルバーブレスフックのみ。券はシーズン券と、当日と翌日の2日間使える日釣券。中学生以下は無料。",
    notes: ["シーズン中に4回の追加放流を予定(公式)", "漁協所在地は御殿場市深沢1413", "駐車場・トイレの有無は未確認"],
  },
  // 須川フィッシングパーク(金太郎おさかな本舗)
  "shizuoka-oyama-sukawa-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.sukawa.ne.jp/",
    items: ["hours", "closedDays"],
    parkingDetail: "22台(満車時は臨時駐車場)",
    notes: ["2026-07-01 に料金改定。改定後の金額は公式の文章では確認できず", "季節によりヤマメ・アマゴも放流", "受付終了はルアー15:00・エサ14:00", "レンタルロッドあり(数に限り)", "トイレ・予約の要否は未確認"],
  },
  // 秋川国際マス釣場
  "tokyo-akiruno-akigawa-kokusai-masu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://akigawagyokyo.or.jp/fish/fee/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "エサ釣り 1日3,600円(10尾まで)、ルアー・フライ・テンカラ 1日3,600円(10尾まで)、ヤマメ 1日4,300円(10尾まで、期間限定)。貸し竿200円(2026年4月改定)",
    fishingFee: "エサ釣り 1日 3,600円",
    openingHours: "8:00〜16:00(受付 7:45〜14:00)",
    parkingDetail: "約200台、普通車500円・バイク200円",
    description: "秋川漁協があきる野市養沢で運営するマス釣り場で、通年営業している。エサ釣りの区間に加えて、ルアー専用の区画と、渓流の中でヤマメを狙う期間限定の釣り場がある。1日の料金で10尾まで釣れ、超えた分は1尾ごとの追加になる。受付は14時まで、火を使う場合は13時まで。駐車場は約200台と広く、普通車は500円。冬の11〜3月は木曜が休みになる。",
    notes: ["入漁券は総人数(乳幼児を除く)の50%以上、火を使う場合は70%以上の枚数が必要", "10尾を超えた分はニジマス1尾350円・ヤマメ1尾450円", "釣ったニジマスは川へ戻せない", "火を使う場合の受付は13:00まで", "トイレの有無は未確認"],
  },
  // 浅川国際鱒釣場
  "tokyo-hachioji-asakawa-kokusai-masu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.asakoku-fishing.com/ルアー-フライ",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "エサ釣り 竿1本4,100円(大人1名の入場料込み・5匹まで)、超過1匹600円、入場料 大人500円・子供(4歳以上)300円。ルアー・フライ 1日5,200円・半日4,100円・4時間3,900円・3時間3,600円、子供 3,700円・2,600円・2,400円・2,100円",
    fishingFee: "ルアー・フライ 1日 5,200円",
    notes: ["エサ釣りは冬の間、最終受付15:00。釣った魚はリリース不可", "ルアー・フライのレンタルなし。現金のみ", "持ち帰り 1日・半日・4時間券5匹、3時間券3匹", "土日祝は朝9時と昼13時ごろに放流、炭火焼きは土日祝のみ", "トイレの有無・予約の要否は未確認"],
  },
  // 北浅川恩方ます釣場
  "tokyo-hachioji-kitaasakawa-ongata-masu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ongatamasuturiba.com/",
    items: ["fee", "hours", "closedDays"],
  },
  // 恩方国際釣堀場
  "tokyo-hachioji-ongata-kokusai-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ongatakokusai-obfp.com",
    items: ["fee", "closedDays"],
    feeDetail: "ブラックバス 第1エリア 1時間900円・2時間1,700円・3時間2,500円、第2エリア 30分1,000円・1時間1,500円(子供1時間1,000円)。タナゴ 1時間1,000円(竿・エサ込み)、持ち込みは半日(4時間)1,500円・1日2,500円",
    fishingFee: "バス第1エリア 1時間 900円",
    closedDays: "火曜(祝日は営業)",
    contactPhone: "042-651-3218",
    notes: ["公式のお知らせは2022年で止まっており、料金が変わっている可能性あり", "営業は2025-12の現地確認ブログと2026-02の釣果で確認", "公式ではニジマスの釣り堀は「当面の間休止」のまま", "ルアーのレンタルなし。現金のみ(ブログ)", "営業時間・トイレの有無・持ち帰りの可否は未確認"],
  },
  // 大丹波川国際虹ます釣場
  "tokyo-okutama-ohtaba-kokusai-nijimasu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ohtabaturiba.com/guide/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "入漁料 1人1日3,600円(20匹まで。超えた分は1匹400円)。貸し竿1本400円",
    fishingFee: "1人 1日 3,600円",
    parkingDetail: "200台",
    notes: ["来場人数の6割以上(小学生以上)の入漁券購入が必要(公式)", "番地114は公式トップで確認(座標は大字中心)", "貸し竿あり(公式)。トイレの有無は未確認"],
  },
  // 高水山源流の釣り堀
  "tokyo-ome-takamizusan-genryu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://takamizu-fishing.jimdofree.com/釣り堀/",
    items: ["fee", "hours"],
    openingHours: "午前 10:00〜12:00、午後 13:00〜15:00(各3組の予約制)",
    description: "青梅市二俣尾、高水山のふもとの源流を使ったヤマメの釣り堀。料金は釣ったヤマメ1匹あたり500円からで、入場料と竿・エサは無料という分かりやすい仕組み。2026年9月からは予約制になり、午前(10〜12時)と午後(13〜15時)にそれぞれ3組まで。予約はメールだけで受け付けているので、行く日が決まったら早めに連絡しておきたい。",
    notes: ["2026-09-12 から予約制。予約はメールのみ", "営業期間は未確認", "持ち帰りの条件は未確認", "駐車場・トイレの有無は未確認"],
  },
  // 道志川渓流フィッシングセンター
  "yamanashi-doshi-doshigawa-fishing-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://doshi-kanko.com/doushi-fish/riyouannnai.htm",
    items: ["fee", "hours", "closedDays"],
  },
  // 笛吹川冬季ニジマス釣り場(峡東漁協)
  "yamanashi-fuefuki-fuefukigawa-winter-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kyoutou-gyokyou.com/お知らせ/r8～r9-冬季ニジマス釣り場-start/",
    items: ["fee", "hours"],
    parkingDetail: "河川沿いに各5〜6台(鵜飼橋の上流側・石和橋の下流側)、土日祝は笛吹市役所も可",
  },
  // 富士見つりぼり(松葉バーベキュー)
  "yamanashi-fujiyoshida-fujimi-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fujimi-tsuribori.com/ja",
    items: ["hours"],
    parkingDetail: "駐車場あり",
    notes: ["公式に料金表なし(料金はじゃらんの掲載値)", "公式は旧住所「上吉田2259」で表記", "営業期間は未確認", "トイレ・レンタルは未確認"],
  },
  // 早川リバーサイドパーク やまめぴあ
  "yamanashi-hayakawa-yamamepia": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.town.hayakawa.yamanashi.jp/tour/spot/natural/yamamepia.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "渓流ゾーン 4時間3,500円",
    fishingFee: "渓流ゾーン 4時間 3,500円",
    openingHours: "9:00〜16:00",
    closedDays: "平日(土日祝のみ営業)",
    contactPhone: "080-3718-8086",
    description: "早川町西之宮の保川を使った渓流の釣り場で、山梨県漁連の一覧ではニジマスとヤマメが対象。町の案内では、渓流ゾーンが4時間3,500円で、営業は土日祝だけ。併設の釣り堀は休止している。釣り道具とエサは自分で用意する。冬の営業については書かれていないので、出かける前に電話で確認したい。",
    notes: ["釣り堀は休止中(早川町の案内)", "料金・営業日は早川町、時間は山梨県観光の案内", "道具とエサは各自で用意", "冬の営業は未確認", "釣り方・魚種は山梨県漁連一覧の値", "駐車場・トイレの有無は未確認"],
  },
  // ジョイ・フィールド in Tsugane
  "yamanashi-hokuto-joy-field-tsugane": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www6.nns.ne.jp/~joy-field/service.html",
    items: ["fee", "hours", "closedDays"],
  },
  // フィッシングパーク竜華池
  "yamanashi-kofu-ryugaike-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fishingmarketbear.wixsite.com/ryugaike/blank",
    items: ["fee", "hours", "closedDays"],
  },
  // 寺川グリーン公園 釣り池
  "yamanashi-kofu-terakawa-green-park-tsuriike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.kofu.lg.jp/k071/p003045.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    openingHours: "5〜10月の土日祝 9:00〜17:00(予約が入った日だけ開園)",
    parkingDetail: "10台",
    description: "甲府市南部、古関町の寺川グリーン公園にある市営の釣り池とつかみ取り池で、公園から歩いて2分ほど。ニジマスをエサで狙え、貸竿もある。営業は5〜10月の土・日・祝日で、市の案内では予約が入った日だけ開くため、出かける前に電話で申し込みたい。11〜4月は休み。料金は大人と小中学生で分かれ、駐車場とトイレがある。",
    notes: ["市のページにより予約の書き方が違う(期間を通じて予約制/夏休みは予約営業のみ)。行く前に電話を", "520円が入場料か魚代込みかは未確認"],
  },
  // 右左口の里 市営つり堀
  "yamanashi-kofu-ubaguchi-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kofu-sato.jp/",
    items: ["fee", "hours", "closedDays"],
  },
  // 日川渓谷レジャーセンター
  "yamanashi-koshu-nikkawa-keikoku-leisure": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://daibosatsu-kankou.com/leisure/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火・水曜(7〜9月は火曜も営業、祝日営業)、12〜3月は休業",
    description: "甲州市大和町田野の日川渓谷にあるレジャー施設のニジマス釣り堀。半日の料金に持ち帰りの尾数が含まれ、子どもは割安になる。エサはイクラやぶどう虫で、ルアーなどの疑似餌とキャッチ&リリースは禁止。マスを放流して堀を1つ借り切ることもでき、つかみ取りやバーベキュー、バンガローもある。火・水曜が休みで、7〜9月は火曜も営業する。12月から3月までは冬季休業。",
    notes: ["2026年の営業は11/30で終了。冬季休業は2027-03-31まで", "電話はほかに 080-2208-1478", "BBQ・バンガローあり", "駐車場・トイレの有無は未確認"],
  },
  // ウエストリバーオートキャンプ場 管理釣り場
  "yamanashi-minamialps-west-river-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://westriver-camp.com/fishing-2/",
    items: ["fee", "hours"],
  },
  // 忍野フィッシングエリア
  "yamanashi-oshino-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.mfi.or.jp/~bass/oshino_info.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー・フライ 4,000円(営業時間内)、エサ釣り体験 3,000円(2時間以内、竿・エサ付き)、へらぶな 2,500円。貸し竿(ルアー)1,000円",
    fishingFee: "ルアー・フライ 1日 4,000円",
    closedDays: "年中無休",
    description: "山梨県忍野村、富士山の湧水を引き込んだクリアウォーターの管理釣り場。忍野八海の近くに位置し、透明度の高い水面でのサイトフィッシングが楽しめる。ニジマスは通年ルアー・フライで狙え、10〜5月はブラウントラウト、3〜11月はイワナも交じる。魚の警戒心が強いため極細ラインと小型ルアーが有効だ。料金はルアー・フライが4,000円で、竿とエサが付く2時間のエサ釣り体験や、へらぶな釣りもある。約30台分の無料駐車場・トイレ・釣具販売を備える。初〜中級者向けで、富士山の眺望とともに一日じっくり竿を出せる。",
    notes: ["公式の料金は2023年4月に改定したもの"],
  },
  // 奈良子釣りセンター
  "yamanashi-otsuki-narago-tsuri-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.narago.jp/lurefly.html",
    items: ["fee", "hours", "closedDays"],
  },
  // おさかなつり とと(Casting Area Toto)
  "yamanashi-showa-osakanatsuri-toto": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.toto-yamanashi.com/ryokin/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "エサ釣り(竿・エサ付き)1時間 おとな1名1,400円、子ども1名+つきそい1名1,600円、子ども2名+つきそい2名2,900円。ルアー 1時間2,600円(放流込み)、ルアー体験パック 1時間3,600円(付き添い・レンタル・放流込み)",
    fishingFee: "エサ釣り 1時間 おとな 1,400円",
    openingHours: "9:00〜(受付終了16:00)",
    closedDays: "不定休(公式の営業カレンダーで告知)",
    description: "昭和町紙漉阿原にある屋外の釣り池で、ニジマスを中心に鯉もいる。エサ釣りは竿とエサが付いた1時間単位の料金で、子どもと付き添いのセットや家族セットがある。ルアーの体験パックはレンタルと放流まで含まれるので、初めての人でも始めやすい。釣った魚は持ち帰れず、数に応じたポイントになる。山梨県漁連の一覧ではニジマス・トラウト・鯉・金魚が対象魚に挙がっている。",
    notes: ["魚の持ち帰りはできない(釣った数がポイントになる)", "付き添いは20才以上", "家族セットあり", "トイレ・駐車場は未確認"],
  },
  // 上野原市営マス釣場(秋山)
  "yamanashi-uenohara-akiyama-masu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.uenohara-fishing.jp/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "8:30〜17:00",
    closedDays: "水曜(8月を除く)、12/1〜3/12は休業",
    parkingDetail: "約100台",
    description: "上野原市秋山の秋山川、約1kmの自然の渓流を区切った市営のマス釣場。入場料を払い、放流するマスを1杯(8匹)単位で買って区画を1日使う。釣り方はエサで、貸竿やエサ、びく、コンロも借りられ、釣った魚は塩焼きにできる。水曜が休みで、8月は無休。2026年12月1日から2027年3月12日までは冬期休業で、3月13日に再開する。山梨県漁連の一覧ではニジマス・イワナ・ヤマメが対象魚。",
    notes: ["冬期休業は2026-12-01〜2027-03-12。3/13(土)から再開と公式が告知", "釣った魚は塩焼きにできる", "持ち帰りの決まりは公式に明記なし", "トイレの有無は未確認"],
  },
  // 平野田休養村 川釣り(上野原市特設釣場)
  "yamanashi-uenohara-hiranoda-kawazuri": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.uenohara.yamanashi.jp/site/kankou/1018585.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "1台200円",
    description: "上野原市西原の鶴川に設けられた特設の川釣り場で、キャンプ場を併設する。当日券で入り、釣ったマスは重さか1匹単位で買い取る。イクラや仕掛け、貸竿もあり、エサ釣りを気軽に楽しめる。4〜10月は毎日、11月は土日祝だけ開き、12〜3月は休み。駐車は1台200円。",
    notes: ["12〜3月は休業", "魚種は「マス」(ニジマスとして記載)とヤマメ", "入村料(中学生以上500円・3歳以上300円)の記載があり、釣りだけでも要るかは未確認", "トイレの有無は未確認"],
  },
  // 桂川フライ・ルアー釣場(桂川漁協)
  "yamanashi-uenohara-katsuragawa-fly-lure": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.katsuragawa-gyokyo.net/cont1/20.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "12/31〜1/2は休業(2026年度の年末年始。ほかの定休日は公式に記載なし)",
  },
  // 八丁堀(釣堀八丁掘)
  "yamanashi-yamanashi-hatchobori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hatchobori.net/%e3%81%94%e6%a1%88%e5%86%85/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火・水曜、夏季休業 7/20〜8/31、年末年始(今季は12/28〜1/8)",
  },
  // 藤倉つり堀センター
  "akita-akita-fujikura-tsuribori-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fujikura-tc.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(夏休みなどは営業)、12〜3月は休業(4月・11月は積雪しだい)",
    parkingDetail: "無料、約20台",
    description: "秋田市山内にある池の釣り堀で、竿・バケツ・エサのセットを借りてニジマスやイワナを釣る。釣った魚は重さで買い取り、持ち帰るほか炭火焼きにもしてもらえる。釣具の持ち込みはできず、釣った魚は池に戻せない。4月から11月の土日祝が中心で、夏休みなどは平日も開く。冬は休みで、2026年は12月上旬の週末まで営業した。",
    notes: ["2026年は12/6までの営業。来季の再開日は未発表", "釣具の持ち込み禁止、釣った魚は池に戻せない", "予約不要(団体は連絡)", "銀ザケも入荷(サイトの魚種データに無いため魚種一覧には載せていない)", "トイレの有無は未確認"],
  },
  // イワナの里(秋ノ宮)
  "akita-yuzawa-akinomiya-iwana-no-sato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://akitayuzawa.jp/activity-01-21",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(土日祝のみ営業)、11〜3月は休業(4月は下旬から)",
    description: "湯沢市秋ノ宮の養魚場が開く釣り堀で、イワナとヤマメをエサで釣る。竿とエサのセットは安く、釣った魚は重さで買い取る。エラや内臓の処理と氷はサービスで、炭火焼きや唐揚げ、刺身にしてその場で食べることもできる。4月下旬から10月末頃までの土日祝の営業で、冬は休み。",
  },
  // フォレストパークひらかわ
  "aomori-hirakawa-forest-park-hirakawa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://nijimasuya.jp/fishing",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
    notes: ["子ども料金・予約の要否は未確認", "トイレの有無は未確認", "運営者ブログ https://fishingareauk.naturum.ne.jp/c20288529.html に2026年のイベント告知あり"],
  },
  // フィッシングエリア ウキウキランド
  "aomori-shingo-ukiukiland": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://ukiukiland.g2.xrea.com/",
    items: ["fee", "hours", "closedDays"],
  },
  // 新庄渓流の里
  "fukui-mihama-shinjo-keiryu-no-sato": {
    verifiedAt: "2026-11-17",
    sourceUrl: "https://keiryunosato.jimdofree.com/料金/",
    items: ["fee", "hours", "closedDays"],
  },
  // 八ヶ峰家族旅行村
  "fukui-ooi-hachigamine-kazoku-ryokomura": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://hachigamine.jp/information/",
    items: ["hours"],
  },
  // 会津大川C&R区間
  "fukushima-aizuwakamatsu-aizu-okawa-cr": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.jf-aizu.com/?page_id=28",
    items: ["fee", "hours"],
  },
  // 流しそうめん吾妻庵 渓流釣り堀
  "fukushima-fukushima-azumaan-keiryu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://azumaan.jp/",
    items: ["hours", "closedDays"],
    parkingDetail: "100台",
    notes: ["2026年の営業は10月30日で終了", "釣り単独の予約要否は未確認(流しそうめんは前日までのオンライン予約制)", "レンタル・トイレの有無は未確認"],
  },
  // 渓流味処 鱒の家
  "fukushima-fukushima-masunoie": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://masunoie.amebaownd.com/pages/7268072/page_201603151456",
    items: ["fee", "hours", "closedDays"],
  },
  // Fishing Bums WaDoNa
  "fukushima-hanawa-fishing-bums-wadona": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.wadonanikko.com/about",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日券 一般5,000円・中学生4,000円、6時間券 4,000円・3,000円、3時間券 3,000円・2,000円、小学生は1,000円(2024年9月改定)",
    fishingFee: "1日券 一般 5,000円",
  },
  // ウェルカムオーパ
  "fukushima-koriyama-welcome-ohpa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://welcomeohpa.com/?page_id=1828",
    items: ["fee", "hours", "closedDays"],
  },
  // ロストルアーズ
  "fukushima-minamiaizu-lost-lures": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.lost-lures.com/tickets.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "デイ 4〜10月 男性5,000円・女性と18歳未満4,000円・小中学生3,000円、11〜3月 4,500円・3,500円・2,500円。4〜10月は半日券・ナイト券もあり男性3,500円",
    fishingFee: "デイ 男性 4〜10月 5,000円",
    openingHours: "4〜10月 6:00〜19:00(受付14:00まで)、11〜3月 8:00〜18:00(受付13:00まで)",
    description: "南会津町滝原にあるルアー・フライ専門のエリアトラウト。約4,000㎡と約2,000㎡の池が2面あり、大きい池は最深約3.5mある。通年営業で、原則、4〜10月は第1・第3金土曜、11〜3月は第1・第3土曜に夜のナイターも開く。定休は水・木曜で、結氷期は電話予約制になることがある。放流はニジマスが中心で、ブラウンも入る。",
    notes: ["小学生未満は付き添いがあれば無料", "持ち帰り・レンタルは未確認", "結氷期は電話予約制の場合あり", "駐車場・トイレの有無は未確認"],
  },
  // 林養魚場 ますつり公園
  "fukushima-nishigo-hayashi-masutsuri-koen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://masutsuri.hayashitrout.com/fishing.html",
    items: ["fee", "closedDays"],
    closedDays: "水曜(夏休み・祝日に臨時営業あり)、年末年始(今季は12/30〜1/1)",
    notes: ["料金はすべて税込", "営業期間・営業時間は公式に記載なし(未確認)", "貸し竿のみで竿の持ち込み不可、引っかけ釣り禁止。釣った魚は逃がさない", "那須白河フォレストスプリングスと同じグループ", "トイレの有無は未確認"],
  },
  // 那須白河フォレストスプリングス
  "fukushima-nishigo-nasu-shirakawa-forest-springs": {
    verifiedAt: "2026-12-21",
    sourceUrl: "https://shirakawa.forest-springs.com/hour.html",
    items: ["fee", "hours"],
  },
  // 鶴沼川フィッシングパーク
  "fukushima-shimogo-tsurunumagawa-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://aizuiwanacenter.com/menu.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 養鱒公園いこいの広場 釣り堀
  "fukushima-shimogo-yoson-koen-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://shimogo.or.jp/?page_id=12",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "貸し竿(エサ付き)1本110円+ニジマス1kg 2,376円、塩焼き加工1尾165円(下処理無料)。鱒釣り体験 1尾・加工込み660円",
    fishingFee: "貸し竿110円+魚1kg 2,376円",
    openingHours: "受付 9:00〜16:00",
    closedDays: "水曜",
    contactPhone: "0241-67-2416",
    description: "下郷町落合の養鱒公園にある、町の観光公社が営むニジマス・イワナの釣り堀。会津鉄道の養鱒公園駅の近くにあり、受付は9時から16時まで、水曜が休み。釣った魚は下処理を無料でしてもらえ、無料の休憩所で塩焼きにして食べられる。2026年11月1日の感謝祭では釣り放題も行われた。エサ付きの竿を借り、釣った魚を重さで買い取る。",
    notes: ["冬も営業するかは公式に記載なし", "駐車場・トイレの有無は未確認", "持ち帰り可(下処理無料)、無料休憩所で塩焼き可", "東北釣堀苑とは別住所・別運営の独立施設"],
  },
  // フィッシングエリアほのぼの
  "fukushima-yamatsuri-fishing-area-honobono": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sites.google.com/view/fa-honobono/ホーム",
    items: ["fee", "hours", "closedDays"],
    closedDays: "元日、7〜9月は休業(営業期間は10月下旬から翌6月下旬、臨時休業あり)",
    description: "矢祭町下関河内にある、3つの池とストリームを持つルアー・フライ専用の管理釣り場。営業は10月下旬から翌年6月下旬までの秋冬春シーズンで、期間中の休みは元日だけ。ルアーは時間券や親子券など券種が多く、フライは年齢共通の料金。持ち帰りは釣り券とは別に重さで払う。食堂は無く、管理棟は現在閉じている。",
  },
  // 網走湖ワカサギ釣り会場(呼人浦)
  "hokkaido-abashiri-yobitoura-wakasagi": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://visit-abashiri.jp/play/f862280e62c9e298c6a293df59a7202507fa8fb3.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "セット 大人2,200円・子ども1,800円(遊漁料・竿・仕掛け・エサ・穴あけ・椅子込み)",
    fishingFee: "セット 大人 2,200円",
    closedDays: "季節営業(2027年は1/30〜3/9)、4〜12月は休業",
    description: "網走湖の呼人浦の氷上に、網走市観光協会が西網走漁協から受託して毎冬開くワカサギ釣りの会場。遊漁料・竿・仕掛け・エサ・穴あけ・椅子がそろったセットで、手ぶらで穴釣りを楽しめる。天ぷらセットもあり、第1・第2駐車場を備える。今季は期間を短くして、2027年1月30日から3月9日まで開く予定。氷の状態で変わることがあるので、公式の告知を確かめたい。",
    notes: ["2027年は1/30(土)〜3/9(火)の予定。営業期間を短縮(公式)", "10名以下は予約不要、10名以上は1週間前までに予約", "トイレ・持ち帰り条件は未確認"],
  },
  // BIGFIGHT松本
  "hokkaido-date-bigfight-matsumoto": {
    verifiedAt: "2026-12-26",
    sourceUrl: "https://matsumoto-base.com/snow-season/",
    items: ["fee", "hours"],
    feeDetail: "冬のアイスフィッシング体験 1人19,800円(6歳以上・最少2名、釣具込み)。グリーンシーズンの料金は未確認",
    fishingFee: "アイスフィッシング 19,800円",
    openingHours: "冬のアイスフィッシング体験 10:15〜12:15、14:00〜16:00",
    description: "伊達市大滝区にある、天然の湖と川を使ったフライとルアーのトラウト釣り場。自然繁殖したニジマスが育ち、90cmを超える魚もいるという。春から秋のグリーンシーズンはキャッチ&リリースで、持ち帰りたい人は別の釣り場へと案内している。冬は12月下旬から3月中旬にアイスフィッシングの体験を行い、釣具とライフジャケットは料金に含まれる。キャンプ場「松本BASE」を併設。",
    notes: ["グリーンシーズンは2026年は11/23で終了、2027年は4月上旬に開始予定", "アイスフィッシングは12月下旬〜3月中旬。今季の開始日は未確認", "グリーンシーズンの料金・エリアごとのルールは未確認", "トイレ・駐車場の有無は未確認"],
  },
  // じゅんさい沼ワカサギ釣り場
  "hokkaido-nanae-junsainuma-wakasagi": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://junsainuma318.jimdofree.com/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "遊漁料 大人800円・子ども400円(幼児無料)。貸し竿セット1,000円、釣り小屋 土日祝 2時間500円",
    fishingFee: "遊漁料 大人 800円",
    notes: ["今季の開催は運営元の告知で確認(2026年シーズンは終了、2027年の開始日は未発表、2026-12-31 時点)", "予約不要(釣り小屋は現地のビニールハウス受付のみ)", "唐揚げ 200gまで500円"],
  },
  // 大沼遊船 桟橋・氷上わかさぎ釣り
  "hokkaido-nanae-onuma-yusen-wakasagi": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.onuma-parks.com/winter",
    items: ["fee", "hours", "closedDays"],
    openingHours: "9:00〜16:00(受付は14:30まで)",
    closedDays: "年末年始(12/30〜1/1)、4〜11月は休業(桟橋は12/29まで、氷上は1/2開始予定で3月初旬まで)",
    description: "大沼公園広場のボート乗り場で、大沼合同遊船が冬に開くワカサギ釣り。12月は桟橋から、湖が凍る年明けからは氷上で釣り、氷に乗れない日は桟橋やビニールハウスで行う。竿・エサ・仕掛け・遊漁料込みの90分制で、防寒具の無料貸し出しや天ぷらの試食もある。2026-27季は桟橋が12月6日、氷上が1月2日開始の予定で、12月30日から1月1日は休み。氷の状態で変わるので、当日の営業は公式の告知で確認したい。",
    notes: ["2026-27季の氷上は 2027-01-02 開始予定(公式 2026-12-01)。氷の状態で変わる", "予約は公式の予約サイト経由。桟橋は前日15時まで", "天ぷら試食付き、追加の天ぷら1皿700円", "持ち帰り・トイレは未確認"],
  },
  // 荒川釣堀(荒川農園 虹マス釣り)
  "hokkaido-obihiro-arakawa-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.arakawa-nouen.com/experience.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 女満別湖畔 氷上わかさぎ釣り
  "hokkaido-ozora-memanbetsu-wakasagi": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.town.ozora.hokkaido.jp/soshiki/1005/4/2/118.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "入場料 大人900円・小学生450円。竿(仕掛け付)700円、椅子300円、テント(4人用)4,000円",
    fishingFee: "入場料 大人 900円",
    closedDays: "季節営業(2027年は1/30〜3/7)、4〜12月は休業",
    description: "大空町の女満別湖畔、網走湖の氷上で大空町観光協会が毎冬主催するワカサギ釣りの会場。入場料を払い、竿・椅子・4人用テントを借りて穴釣りをする。手動ドリルは無料で貸し出され、竿や仕掛け、エサの販売もある。会場には仮設トイレが置かれる。今季は2027年1月30日から3月7日までの予定で、工事のため会場は野営場の前になる。氷の状態で変わるので、出かける前に告知を確かめたい。",
    notes: ["今季は2027/1/30(土)〜3/7(日)の予定。氷や天候で変わる(大空町 2026-12-10)", "今季は工事のため、会場は例年と違い野営場前", "会場に仮設トイレ(観光協会 Facebook)", "駐車場・持ち帰り条件は未確認"],
  },
  // ばんけいのつり堀
  "hokkaido-sapporo-bankei-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.bankei.co.jp/summer/turibori/",
    items: ["fee", "hours", "closedDays"],
  },
  // 林中つりぼり
  "hokkaido-sapporo-rinchu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://h-tsuri.com/price/",
    items: ["fee", "hours", "closedDays"],
  },
  // 士幌フィッシングパーク
  "hokkaido-shihoro-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.shihoro-kankou.jp/guide/fishingpark/",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
  },
  // 鹿追やまべ園
  "hokkaido-shikaoi-yamabeen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.yamabe-en.com/",
    items: ["fee", "hours", "closedDays"],
  },
  // しのつ湖 わかさぎ釣り(たっぷ釣場・北釣場)
  "hokkaido-shinshinotsu-shinotsuko-wakasagi": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tappunoyuonsen.com/activity/",
    items: ["fee", "hours"],
    feeDetail: "ワカサギ釣り体験 大人(中学生以上)2,200円、小学生1,100円、未就学児無料。ガイド付き 大人8,000円、小学生4,000円。天ぷら調理500円",
    fishingFee: "大人 2,200円",
    openingHours: "8:00〜12:00、12:00〜15:00の2部制(予約制)",
    description: "新篠津村のしのつ湖で、村の温泉施設「たっぷの湯」が冬に開く有料のワカサギ釣り場。暖房の入ったテントの中で、ほかの組と相席にならずに釣れる。午前と午後の2部に分かれた予約制で、天ぷらの試食が付く。電動リール付きのガイドコースもある。夏はウグイやフナを釣る貸し竿もある。2027年の予約は公式サイトで受け付けている。開始日は氷の状態しだいなので、予約の画面で確かめたい。",
    notes: ["公式サイトで2027年の予約を受付中。開始日は公式ページに記載なし(2026-12-31 時点)", "釣ったワカサギは持ち帰るか、500円で天ぷらにしてもらえる", "受付はしのつ湖の特設釣り場(ニューしのつゴルフ場 旧クラブハウス アイリス横)", "外釣り・入浴券の案内は今の公式ページに記載がないため要確認", "予約はたっぷの湯の予約ページ・じゃらん。前日19時以降のキャンセルは100%", "夏はウグイ・フナ釣りの貸し竿 500円(エサ付)", "トイレの有無は未確認(温泉施設に隣接)"],
  },
  // 大津釣り公園
  "hokkaido-tsurui-otsu-tsuri-koen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://otsu-fishingpark.jimdofree.com/釣り堀-夏/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "夏 大人 30分1,200円・60分2,000円、小学生以上 30分700円・60分1,200円(竿・エサ込み)。冬の氷上穴釣り 40分3,000円(道具一式込み、完全予約制)",
    fishingFee: "夏 大人 60分 2,000円",
    description: "鶴居村の活魚料理店が営むヤマメの釣り堀で、夏は手ぶらでエサ釣りができ、時期によってはギンザケも放流される。釣ったヤマメをその場で天ぷらにしてもらえるのが人気で、ランチも営業している。夏の釣りは4月下旬から11月上旬までで、2026年はすでに終了。冬は1月から完全予約制の氷上穴釣りを行い、10cm前後のギンザケが釣れる。料金は時間制で、夏は竿とエサ、冬は道具一式が付く。",
    notes: ["冬の氷上穴釣りはワカサギではなく10cm前後のギンザケ(公式)。11〜14時の1日4回、1回40分", "同伴の入場は無料", "2026年夏は4/25〜11/3予定、11/8まで延長して終了。冬(2026-27)は1月上旬開始予定", "時期によりギンザケを放流", "ランチ 11:30〜14:00、夜は予約制", "トイレ・駐車場の有無は未確認"],
  },
  // 湧口倶楽部
  "iwate-karumai-wakkutsu-club": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://wakkutsuclub.com/guidance/",
    items: ["hours", "closedDays"],
    closedDays: "5〜10月の日曜・GW・お盆(8/14〜16)のみ営業、11〜4月は休業",
    notes: ["予約不要(10人以上の団体は事前連絡)", "番地・2026年4月に予告された値上げ後の料金は未確認", "トイレ・駐車場の有無は未確認", "ドッグランあり"],
  },
  // フィッシングパーク江釣子
  "iwate-kitakami-fishing-park-ezuriko": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.fp-ezuriko.jp/",
    items: ["fee", "hours", "closedDays"],
  },
  // まほら岩手(池のフィッシュハント)
  "iwate-morioka-mahora-iwate": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.mahora-iwate.com/price",
    items: ["fee"],
    feeDetail: "入場券 大人(中学生以上)1,900円、小学生1,200円、未就学児700円、3歳未満無料。北東北在住・リピートの割引あり",
    fishingFee: "入場券 大人 1,900円",
    description: "盛岡市薮川に2026年9月に開いた自然体験施設「まほら岩手」の中にある釣り池。釣り専門の施設ではなく、体験クエストの一つとして池でイワナを釣る。釣ったイワナは自分で焼いて食べられる。入場券を買うと場内のさまざまなクエストに挑戦できる。キャンプ場やビュッフェも併設されている。冬に池の釣りができるかは分からないので、公式サイトで確かめたい。",
    notes: ["入場料でクエストに挑戦できる。池の釣りが入場料に含まれるかと、釣った魚の料金は要確認", "冬の催しの期間は営業時間が変わることがある(池の釣りの冬の実施は未確認)", "2026-09-17 グランドオープン。営業期間は未確認(冬季の営業は不明)", "釣りは体験クエスト「池のフィッシュハント」として行う", "魚種は公式ページに記載がなく、紹介サイトの記載(イワナ)による", "トイレ・駐車場・貸竿の有無は未確認"],
  },
  // 岩姫フィッシング
  "iwate-takizawa-iwahime-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://iwahimefishing.wixsite.com/mysite/blank",
    items: ["fee", "hours", "closedDays"],
  },
  // フィッシングポンド神次郎
  "miyagi-kakuda-fishing-pond-jinjiro": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://jinjiro-bass-pond.jimdofree.com/利用料金/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "大人 1日4,000円・5時間3,300円・3時間2,800円・2時間2,200円・1時間1,200円、女性と中学生以下 1日3,000円、学生と60歳以上 1日3,300円。家族3人以上の割引あり(2025年3月現在)",
    fishingFee: "大人 1日 4,000円",
    closedDays: "平日(土日祝のみ営業。月1回の指定平日営業あり、大人5人以上は予約で平日も可)",
    notes: ["レンタルロッド 1日800円", "トイレ・駐車場の有無は未確認"],
  },
  // オニコウベスキー場 釣り堀
  "miyagi-osaki-onikoube-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.onikoube.com/green/2025/03/475/",
    items: ["fee"],
  },
  // 秋保フィッシングエリア
  "miyagi-sendai-akiu-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://akiu-fa.com/price.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日券 大人5,800円・小中学生3,800円、午前券・午後券 4,800円・2,800円、2.5時間券 3,800円・2,000円、エサ釣り 竿1本500円+魚100g 300円。未就学児無料",
    fishingFee: "1日券 大人 5,800円",
    openingHours: "平日 8:00〜17:30、土日 7:00〜17:30(最終受付15:00)",
    closedDays: "月・火曜(祝日は営業し水・木曜に振替)",
    description: "仙台市太白区の秋保にある、3つのポンドを持つエリアトラウトの管理釣り場。2026年11月1日にリニューアルオープンした。ニジマスを中心にルアーとフライで狙え、1日券、午前券、午後券、2.5時間券を選べる。竿の貸し出しがあり手ぶらでも始められ、小・中学生料金があり未就学児は無料。夏はニジマスのつかみ取りも行う。持ち帰りは1日券で5尾まで。",
    notes: ["2026-11-01 リニューアルオープン。エサ釣りプランも新設", "持ち帰りは1日券5尾、午前・午後券3尾、2.5時間券2尾まで。40cm以上は2尾分に数える", "持ち帰りは生かし魚籠を持参", "ニジマスつかみ取りは夏のみ・要電話予約(5尾3,000円)", "BBQ小屋あり(釣り券が必要)", "予約はWEB予約ページまたは電話", "トイレの有無は未確認"],
  },
  // グリーンパーク不忘
  "miyagi-shiroishi-greenpark-fubou": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.greenpark-fubou.com/?page_id=8",
    items: ["fee"],
    notes: ["今季の年末年始は12/31・1/1が休み", "フライ可のポンドが公式の料金ページ(第1)とフィッシングページ(第2)で食い違うため来場前に確認", "つかみどりは土日祝のみ", "キャンプ・BBQ併設", "トイレ・駐車場の有無は未確認"],
  },
  // 釣り堀カフェ クローバー
  "miyagi-shiroishi-tsuribori-cafe-clover": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://outdoor-cafeclover.jp/shopinfo/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "5:00〜18:00(釣り最終受付17:00、冬期は16:00。早朝と、冬期の15時以降は前日までに公式LINEで連絡)",
    notes: ["冬期の営業は2026/11/24〜2027/3/19。約7cm以上の積雪で休むことがある", "食べてく・釣りだけプランは持ち帰り可(追加費用なし)", "早朝来店・BBQ・貸切は公式LINEで要連絡", "キッズルームあり", "トイレの有無は未確認"],
  },
  // 北宮城フィッシングエリア(トラウトらんど)
  "miyagi-tome-kitamiyagi-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://troutland.work/entry/2026/11/30/162240",
    items: ["fee"],
    feeDetail: "1日券 大人4,300円、女性・中学生まで3,800円。半日券(4時間)3,300円・2,800円(2026年12月から)",
    fishingFee: "1日券 大人 4,300円",
    description: "登米市東和町米川にある通年営業のエリアトラウト。現在は上池のみで、小型から大型まで混ざったニジマス中心のポンドをルアーとフライで狙う。平日は無人営業で、自動券売機で券を買う方式。券は1日券と半日券(4時間)の2種類で、2時間券は2026年12月に廃止された。エサ釣りと下池は休止中。",
    notes: ["2時間券は2026年12月に廃止。1日券・半日券の値上げは取りやめ(公式 2026-11-30)", "持ち帰りは1日券2匹、半日券1匹まで", "今季の年末年始は12/31・1/1が休み、1/2から営業(1/5火曜も営業)", "エサ釣りは2026-05-10から当分休止、下池も休止中", "平日は無人営業、自動券売機。予約不要", "トイレ・駐車場の有無は未確認"],
  },
  // 蔵王フォレストスプリングス
  "miyagi-zao-forest-springs": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://zao.forest-springs.com/hour.html",
    items: ["fee", "hours", "closedDays"],
  },
  // つり堀澤庄
  "nagano-iida-tsuribori-sawasho": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sawasho.web.fc2.com/",
    items: ["hours", "closedDays"],
  },
  // ハーブの里フィッシングエリア(松田養鱒場)
  "nagano-ikeda-herb-no-sato-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://herbfa1995.kikirara.jp/top.html",
    items: ["fee"],
    feeDetail: "1日券 5,500円、午前・午後の半日券 4,800円、ペア・ファミリー券 8,000円、小中学生・女性券 4,800円、2時間券 2,600円、1時間券 1,500円(2027年1月1日改定)。超過は3,000円/kg",
    fishingFee: "1日券 5,500円",
    description: "池田町会染の養鱒場が営むルアーのトラウト釣り場。ニジマスやブラウン、イワナ、ヤマメ、イトウに加え、富士の介やシナノユキマス、ドナスチなど珍しい魚も放流される。半日・1日などの券では大型魚を1尾まで持ち帰れ、時間券では持ち帰れない。トイレが新しくなり、塩焼きも頼める。2027年1月1日に料金が改められ、1日券は5,500円。支払いは現金のみで、フィッシュグリップは使えない。",
    notes: ["営業時間・定休日は未確認", "2027年の元日は12:00から営業", "営業期間は未確認", "フライ・エサの可否は公式トップに明記なし", "駐車場の有無は未確認"],
  },
  // 小黒川渓谷キャンプ場 釣り堀
  "nagano-ina-ogurogawa-camp-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ogurogawakeikokucamp.com/activity",
    items: ["fee", "hours"],
  },
  // ながわフィッシングエリア
  "nagano-matsumoto-nagawa-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.nagawafishing-area.com/blank-2",
    items: ["fee", "hours", "closedDays"],
    closedDays: "12〜2月は休業(2026年は11/23で終了、来春の雪解け後に再開)",
    description: "松本市奈川、標高1300mの高原にある釣り池で、山荘が営む。放流されたイワナとニジマスをフライとルアーで狙い、夜明けから日没まで釣りができる。料金は1日券と半日券で男女同額、中学生以下は半額。支払いはバーベキュー小屋の料金ポストに先に入れる方式で、池のそばまで車で入れる。冬は休みで、2026年は11月23日に営業を終えた。来春、雪が解けてから再開する予定。",
    notes: ["再開日は公式ブログで告知される(2026-12-25)", "持ち帰りの決まりは未確認", "トイレの有無は未確認"],
  },
  // 桜清水 釣り堀(桜清水ロックフィッシュパーク)
  "nagano-matsumoto-sakurashimizu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.sakurashimizu.jp/andmore",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1名 500円(竿・エサ付き)+イワナ1匹 450円。調理(捌き・串打ち)1匹200円、炭火コンロ1台500円",
    fishingFee: "1名500円+イワナ1匹450円",
    openingHours: "9:00〜日没",
    parkingDetail: "無料",
    description: "松本市入山辺の山あいにある施設の釣り堀で、自家養殖のイワナを釣る。釣った魚は池に戻せず、持ち帰るか場内のバーベキューで食べる決まり。施設は火・水曜が休み。2026年のシーズンはすでに終わったと公式Xで告知されているので、次の営業開始の案内を待ちたい。料金は竿とエサ付きで1名500円、釣ったイワナは1匹450円。",
    notes: ["2026シーズンは終了", "営業期間は未確認", "リリース不可(持ち帰りか場内BBQ)", "トイレの有無は未確認"],
  },
  // フィッシングランド 鹿島槍ガーデン
  "nagano-omachi-kashimayari-garden": {
    verifiedAt: "2026-11-17",
    sourceUrl: "https://kashimayari-garden.com/pages/7/",
    items: ["fee", "hours"],
    parkingDetail: "駐車場あり",
    notes: ["営業期間・定休日は未確認", "BBQ場は一時休業中", "トイレの有無は未確認"],
  },
  // 千曲川冬期ニジマス釣り場(佐久漁協)
  "nagano-saku-chikumagawa-winter-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sakugyo.com/2026/09/01/%e6%96%99%e9%87%91%e6%94%b9%e5%ae%9a%e3%81%ae%e3%81%8a%e3%81%97%e3%82%89%e3%81%9b%e3%80%80%ef%bc%91%ef%bc%90%e6%9c%88%ef%bc%91%ef%bc%90%e6%97%a5%e3%82%88%e3%82%8a/",
    items: ["fee"],
    feeDetail: "冬期ニジマスのシーズン券 4,000円、日釣券 2,000円(現場売り3,000円)、1か月券 3,500円(2026年10月10日改定)。年券では釣れない",
    fishingFee: "日釣券 2,000円",
    description: "佐久漁協が冬のあいだ千曲川の佐久大橋から東電今井堰堤までに設けるニジマスの釣り場。毎年10月第2土曜から翌年2月15日までで、2026年度は10月10日に解禁した。ルアー・フライ・エサのどれでも釣れ、日の出から日の入りまで。2026年10月に料金が改められ、日釣券は2,000円、冬期のシーズン券は4,000円になった。1か月券もあるが、年券では冬のニジマスは釣れない。場所取りやころがし、リールを使った浮き釣りは禁止。",
    notes: ["持ち帰りの決まりは未確認", "駐車場・トイレは未確認"],
  },
  // フィッシングランドはなおか
  "nagano-shinano-fishing-land-hanaoka": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fishinglandhanaoka.jimdofree.com/",
    items: ["hours"],
    parkingDetail: "50台ほど",
    notes: ["2026年は4月29日再開。今季の終了日は未確認", "料金・持ち帰りは未確認", "トイレ・レンタルの有無は未確認"],
  },
  // 北川遊魚(フィッシングセンター北川遊魚)
  "nagano-shinano-kitagawa-yugyo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.fc-kitagawa.com/price.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "えさ釣り 30分2,500円(3匹まで)・1時間3,000円(6匹まで)、ルアー・フライ 1時間2,500円(1匹まで)・1日(8時間)6,000円(5匹まで)。釣りをしない入場 大人200円・小中学生100円",
    fishingFee: "えさ釣り 1時間 3,000円",
    description: "信濃町平岡にある通年営業の釣り場で、ファミリー向けのエサ釣り池と室内池、ルアー・フライ用の「遊楽の池」がある。ニジマスが中心で、ときどきイワナも混じる。道具を借りられるので手ぶらで行け、食堂もある。ルアーとフライは冬は使えない。火曜が定休で、祝日は開いている。料金は時間制で、券ごとに持ち帰れる匹数が決まっている。",
    notes: ["駐車場・トイレの有無は未確認"],
  },
  // たのめの森フィッシングパーク
  "nagano-shiojiri-tanome-forest-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tanome.jp/24-2/",
    items: ["hours", "closedDays"],
    openingHours: "3〜11月 10:00〜16:00(最終入場15:00)、12〜2月 平日10:00〜14:30・土日祝10:00〜15:00",
    closedDays: "水・木曜(10月からは平日予約制)",
    description: "塩尻市北小野の森の中にある釣り堀で、ニジマスとイワナを釣る。道具がなくても手ぶらで楽しめ、釣った魚はすべて買い取りで、炭火のバーベキューで焼いて食べられる。時間は3〜11月が10時から16時まで、12〜2月は短くなる。水・木曜が休みで、10月からは平日が予約制になり、土日祝は通常どおり。料金表は画像で公開されているので、公式サイトで確かめたい。",
    notes: ["料金の金額は未確認(画像のみ)", "釣った魚は全量買い取り(リリース禁止)", "駐車場・トイレの有無は未確認"],
  },
  // 北志賀フィッシングパーク 清流の里
  "nagano-yamanouchi-kitashiga-seiryu-no-sato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://seiryu-no-sato.com/1-enjoy.htm",
    items: ["fee", "closedDays"],
    feeDetail: "ニジマス 100g 300円、イワナ 100g 350円(調理代込み)。竿・エサ・バケツは無料、つかみ取り 1匹600円",
    fishingFee: "ニジマス 100g 300円",
    closedDays: "12〜3月は休業、ほかの休業日は公式カレンダーで告知",
    parkingDetail: "普通車100台、バス10台",
    description: "山ノ内町夜間瀬にある釣り堀で、倉下川の水を使った池でイワナとニジマスを釣る。エサ釣りのほか、つかみ取りやバーベキューもできる。2026年8月にも利用者の釣果が投稿されているが、公式サイトによると竿とエサは無料で、釣った魚を重さで買い取る。営業は4月から11月まで。サイトの更新日が分からないので、出かける前に電話で料金と営業を確認したい。",
    notes: ["公式サイトの更新日は不明で、料金は古い可能性あり", "営業時間は未確認", "釣った魚は必ず持ち帰る(リリース不可)", "営業の根拠は利用者の釣果投稿のみ", "トイレ・レンタルの有無は未確認"],
  },
  // 五頭フィッシングパーク
  "niigata-agano-gozu-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.gozu-fp.jp/fee/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "午前券 土日祝・放流日 大人3,500円・高校生以下と女性2,500円、平日 3,000円・2,000円。午後券 3,000円・2,000円。イブニング券 冬2,500円・夏3,000円。エサ釣り(土日祝)2,000円(竿・エサ・魚5匹込み)",
    fishingFee: "午前券 平日 大人 3,000円",
    openingHours: "10〜3月 7:00〜17:00、4〜9月 7:00〜18:00",
    notes: ["持ち帰りは10尾まで(高校生以下・女性は5尾)、大物は1尾まで。超過は1kg 1,500円", "レンタル 1セット1,500円", "2026年10月31日から料金改定", "焼き場あり", "番地は公式に記載なし", "駐車場・トイレの有無は未確認"],
  },
  // Fishing Spot Pastime(フィッシングスポット パスタイム)
  "niigata-kashiwazaki-fishing-spot-pastime": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://pastime-areatrout.jp/index.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー 一般 1時間1,800円・2時間2,500円・4時間3,600円・1日4,800円、女性・中学生まで 1時間1,300円〜1日4,300円。フライ 一般 1時間2,800円〜1日5,800円。未就学児無料",
    fishingFee: "ルアー 一般 1日 4,800円",
  },
  // 八海フィッシングスペース
  "niigata-minamiuonuma-hakkai-fishing-space": {
    verifiedAt: "2026-11-18",
    sourceUrl: "https://hfs.la.coocan.jp",
    items: ["fee", "hours", "closedDays"],
  },
  // GunGun Fishing Field(グングンフィッシングフィールド)
  "niigata-tagami-gungun-fishing-field": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://gungun-ff.com/",
    items: ["fee"],
    feeDetail: "ルアー半日券 大人3,500円・女性と60歳以上と高校生2,500円・中学生以下2,000円(平日は500円引き)、時間券もあり。エサ釣りセット 2,000円(竿・エサ・魚2匹)+入場料200円(中学生以下無料)、追加1匹500円",
    fishingFee: "ルアー半日 大人 3,500円",
    description: "田上町にあるトラウトの釣り場で、ルアー用の大池と練り餌で釣るエサ用の小池がある。ニジマスとヤマメを中心に、時期によってサクラマスなども入る。ルアーは秋から春、エサ釣りは春から秋が中心。ルアータックル一式やサングラスを借りられ、水洗トイレと27台分の駐車場がある。釣った魚は1尾ずつ調理も頼める。ルアーは半日券と時間券、エサ釣りは竿とエサに魚2匹が付くセットがある。",
    notes: ["エサ釣りは3月中旬〜11月(最終受付16:00)", "ルアーの持ち帰り規定は未確認", "調理 1尾300円"],
  },
  // 中魚沼漁協 釣り堀(清津川)
  "niigata-tokamachi-nakauonuma-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.tokamachishikankou.jp/spot/tsuribori/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "竿400円、エサ無料(持ち込み可)、魚1匹500円、串焼き1串100円(炭無料)",
    fishingFee: "竿400円+魚1匹500円",
    notes: ["リリース禁止", "釣り堀が池か川の仕切りかは未確認", "持ち帰りの可否・トイレは未確認"],
  },
  // ニュー・グリーンピア津南 釣り堀
  "niigata-tsunan-new-greenpia-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://new-greenpia.com/ryoukin_yuugi/",
    items: ["fee"],
  },
  // いわなの里 太谷川
  "toyama-nanto-iwana-no-sato-otanigawa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.e-muchtoyama.com/play/0763551028/",
    items: ["fee", "hours", "closedDays"],
  },
  // 割山森林公園 天湖森
  "toyama-toyama-wariyama-tenkomori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tenkomori.info/price",
    items: ["fee", "closedDays"],
    closedDays: "12/31〜1/3は休園(曜日の定休日は公式に記載なし)",
  },
  // 神室フィッシャーマンズロッジ
  "yamagata-kaneyama-kamuro-fishermans-lodge": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kamuro-fishermans.com/guide/index.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "不定休(営業日は公式の月別スケジュールで告知)",
    notes: ["通年営業。2027年1月の休みは8・12・15・19・22・26・29日の予定で、4日は12:00まで。雪で変わることがある", "利用案内では水曜が定休日だが、2027年1月は水曜も営業の予定", "持ち帰りは計量購入(ニジマス類 180円/100g、その他 250円/100g)。締めてから持ち帰る", "予約不要(貸切は問い合わせ)。電話番号は公式に記載なし(問い合わせフォーム)", "トイレの有無は未確認", "番地の位置は未確認(座標は大字の中心)"],
  },
  // 笹谷高原荘 ニジマス釣り堀
  "yamagata-yamagata-sasaya-kogenso-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sasayakougensou.jimdofree.com/釣り堀のシステム/",
    items: ["fee", "hours", "closedDays"],
  },
  // 蔵王釣堀
  "yamagata-yamagata-zao-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.zao-minsyuku.com/tsuribori/",
    items: ["fee", "hours"],
    parkingDetail: "駐車場あり",
    notes: ["12月下旬〜3月下旬は宿泊のみで釣りなし。今季の終了日は未確認", "釣った魚はすべて買い取り(キャッチ&リリース不可)", "調理 塩焼き150円・田楽200円・刺身400円・フライ150円(1尾、目安)", "上山市蔵王の蔵王猿倉つり堀とは別施設", "トイレの有無は未確認"],
  },
  // 小町の湯 やまぼうし ニジマス釣堀
  "yamagata-yonezawa-komachinoyu-yamaboshi-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://komachinoyu.net/plan/%e3%83%8b%e3%82%b8%e3%83%9e%e3%82%b9%e9%87%a3%e5%a0%80/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(ゴールデンウィーク〜10月末の土日祝のみ営業)、11〜4月は休業",
  },
  // くらがり渓谷 マス釣り・マスつかみ
  "aichi-okazaki-kuragari-keikoku-masu-tsuri": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://okazaki-kanko.jp/mizutomidori/program/2312",
    verifiedBy: "municipal",
    items: ["fee", "hours"],
    parkingDetail: "300台(時期により有料)",
    notes: ["2026年の営業は終了(4/25〜10月頃)", "有料エリア以外での釣り・竿の持ち込みは禁止", "マスつかみもある", "定休日・トイレは未確認"],
  },
  // 岡崎トラウトポンド
  "aichi-okazaki-trout-pond": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.okazakitroutpond.com/営業時間-ライセンス料金-1",
    items: ["fee", "hours", "closedDays"],
    closedDays: "6〜9月は休業(10〜5月のシーズン中は無休)",
    notes: ["レンタルはフライタックル一式2,200円のみ(水・木曜は不可、3日前までに問い合わせ)", "公式の住所(岡崎市真伝町鐘鋳1-326)は運営者のもので、釣り場は池金町の北山湿地付近", "トイレ・駐車場の有無は未確認"],
  },
  // ウッドデザインパーク岡崎 ニジマス釣り
  "aichi-okazaki-wood-design-park-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://wood-designpark.jp/okazaki/dayuse/fishing",
    items: ["fee", "hours", "closedDays"],
    closedDays: "7〜9月は休業(10〜6月の期間中は毎日)",
    notes: ["トイレの有無は未確認"],
  },
  // 上川養鱒場
  "aichi-seto-kamikawa-yosonjo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://masuike60.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火曜、不定休の水曜(第2・第4が目安)、年末年始(12/30〜1/1)",
    description: "瀬戸市の山あいにある上川漁業生産組合のマス釣り池。竿は無料で借りられ、エサを1個100円で買って釣る手軽な仕組みで、釣った魚は計量して買い取り、その場で塩焼きや刺身にして食べられる。通年営業だが、火曜と一部の水曜が休み。支払いは現金のみ。",
    notes: ["2027/1/2〜1/11は火・水曜も休まず営業", "支払いは現金のみ", "釣った魚は全量買い取りで場内調理", "子ども料金・持ち帰りの扱いは未確認", "公式の魚種表記は「鱒」のみ"],
  },
  // 花の木公園 釣り堀
  "aichi-shinshiro-hananoki-koen-tsuribori": {
    verifiedAt: "2026-12-13",
    sourceUrl: "https://hananokikouen.com/fishing.html",
    items: ["fee"],
    description: "新城市出沢の花の木公園にあるニジマスの釣り堀で、レストランが併設されている。竿1本の料金に0.5kg分の魚が含まれ、1kgを超えた分は重さで支払う。釣ったニジマスはその場で調理してもらうことも、下処理をして持ち帰ることもできる。釣り堀の営業時間は公式で確かめられなかったため、出かける前に電話で確かめたい。",
  },
  // リバーベース塩瀬
  "aichi-shinshiro-river-base-shioze": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://www.riverbase-shioze.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "不定休、1/1",
    parkingDetail: "駐車場あり(釣りのみの利用は第2駐車場)",
    notes: ["休みは公式のお知らせで毎月案内される", "トイレ・レンタルの有無は未確認"],
  },
  // F&L FISHING AREA 戸神の池
  "aichi-shitara-togami-no-ike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://togami-ike.sakura.ne.jp/wp/?page_id=73",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水・木曜(祝日は営業)、高温・低温による休みあり",
    description: "設楽町川向にあるルアー・フライ専用のトラウト管理釣り場で、2026年11月14日にリニューアルして営業を再開した。料金は男性・女性と中学生・小学生で分かれ、1日・午前・午後の券がある。バーブレスで、プラグやスプーンの大きさにも決まりがある。持ち帰りは1日券で4尾までで60cm以上は放流。水・木曜が定休で、夏の高温や冬の低温で休むことがある。",
    notes: ["持ち帰りは1日券4匹・午前券3匹・午後券2匹まで", "2026年の営業は12/29まで。年始の再開日は公式で確認を", "2026-11-14 リニューアル再開", "公式にはニジマスのほか「トラウト」の表記あり", "トイレの有無は未確認"],
  },
  // つぐ高原グリーンパーク 釣り堀
  "aichi-shitara-tsugu-kogen-green-park-tsuribori": {
    verifiedAt: "2026-12-23",
    sourceUrl: "https://www.green-park.net/activity/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "貸し竿(入場料込) エサ付き1,000円・エサ無し900円、竿を持ち込む入場 500円。魚は1kg 約3,200円、焼き場は1匹200円",
    fishingFee: "貸し竿1,000円+魚1kg約3,200円",
    closedDays: "水・木曜、12〜3月は休業(営業は4月中旬から11月中旬まで)",
    description: "設楽町津具の高原にあるつぐ高原グリーンパークのニジマス釣り堀。貸し竿の料金に入場料が含まれ、釣った魚は別に重さで支払う。塩焼きも頼める。釣った魚はリリースできない。営業は4月中旬から11月中旬までで、冬は休み。水・木曜が休み。",
  },
  // 神越渓谷ます釣り場
  "aichi-toyota-kamikoshi-keikoku-masu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kamikoshi.ina-ka.com/ryoukin/ryoukin.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "年中無休",
    notes: ["エサ釣りの料金は公式のページ間で食い違う(3,000円/2,500円)", "トイレ・駐車場の有無は未確認"],
  },
  // 三河高原キャンプ村 朝霧池
  "aichi-toyota-mikawa-kogen-asagiri-ike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.aichinow.pref.aichi.jp/spots/detail/3237/",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
    closedDays: "木曜(大型連休・祝日は営業)、12〜2月は水曜も休み",
    notes: ["駐車場は無料、50台(愛知県観光のページ)", "子ども料金・レンタルは未確認"],
  },
  // あまごの里(大洲・河辺)
  "ehime-ozu-kawabe-amagonosato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://amagonosato.web.fc2.com/fishing.htm",
    items: ["fee", "hours"],
    notes: ["公式サイトに「当分の間、予約限定(1日5組)にて営業」とある。今も続いているかは電話で確認を", "公式サイトは2023年更新で一部文字化け", "2026-11-14 に臨時休業の告知あり", "予約・問い合わせは電話(メール不可)。食事・宿泊は予約", "食事で使う場合の料金は別体系(未確認)", "子ども料金・トイレの有無・釣りのルールは未確認"],
  },
  // フィッシングパークひらの
  "fishing-park-hirano": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fishingparkhirano.com/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "男性 2時間2,000円・3時間3,000円・半日(5時間)4,000円・1日5,000円、女性 1,000円・2,000円・3,000円・4,000円、中学生までは一律1,000円。延長1時間1,000円。持ち帰りは別に1,000円",
    fishingFee: "2時間 男性 2,000円",
    openingHours: "7:00〜17:00",
    closedDays: "年中無休(臨時休業あり)",
    contactPhone: "050-3562-8178",
    notes: ["持ち帰りは1,000円の追加で、半日3匹・1日5匹まで(30cm以下、第2ポンドのみ)"],
  },
  // 山のガーデン(糸島キャンプ&BBQ&ヤマメ釣り)
  "fukuoka-itoshima-yamano-garden": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://itoshima-shiraito.com/",
    items: ["hours", "closedDays"],
    openingHours: "10:00〜17:00",
    parkingDetail: "駐車場あり(BBQの利用者は林道沿いのBBQ駐車場)",
    notes: ["営業期間は未確認(通年か季節営業か不明)", "バーベキュー以外は予約不要", "電話は運営のBBQ予約窓口", "料金・持ち帰り・レンタル・ルールは未確認", "トイレの有無は未確認"],
  },
  // せせらぎ ヤマメ釣り堀場
  "fukuoka-ukiha-seseragi-yamame": {
    verifiedAt: "2026-11-17",
    sourceUrl: "https://seseragi.jp/",
    items: ["fee", "hours", "closedDays"],
  },
  // リバーパークかみやはぎ
  "gifu-ena-river-park-kamiyahagi": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://riverparkkamiyahagi.com/service/fishing_lure/",
    items: ["fee", "hours", "closedDays"],
  },
  // 久野川キャッチ＆リリース釣り場
  "gifu-gero-kunogawa-catch-and-release": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.mashitagawa.jp/遊漁ルール",
    items: ["fee"],
    notes: ["公式の今の案内は「12月31日まで」とだけあり、年の記載がない。年明けに行くときは漁協の案内で確認を", "放流日程は未確認", "トイレ・駐車場の有無は未確認"],
  },
  // フィッシング母袋
  "gifu-gujo-fishing-motai": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://motai.info/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日券 一般4,000円・女性/中学生3,000円・小学生2,000円、半日券 3,500円・2,500円・1,500円(2027/1/1から、税込)。小学生未満無料。貸切ナイター 5名まで10,000円(6名以上は1人1,000円)",
    fishingFee: "1日券 一般 4,000円",
    parkingDetail: "駐車場あり",
    description: "郡上市大和町にある約2,500㎡のポンドを持つエリアトラウトの管理釣り場。ニジマス・アマゴ・イワナが放流され、釣り方はルアー・フライ・テンカラに限られる(エサ釣りは不可)。年中無休で、10〜3月は営業時間が短くなる。放流は第2・第4土曜の前日夕方。持ち帰りは30cm以下のニジマス3匹までが有料で、1組貸切のナイター営業もある。",
    notes: ["イブニング券は新しい料金表に載っていない", "貸切ナイターは4〜9月 18〜21時、10〜3月 17〜20時", "放流は第2・第4土曜(前日夕方)", "ブラウンは今後放流しない方針", "クーラー・氷・ナイフは持参", "トイレ(男女兼用)・休憩所・売店あり", "予約不要(貸切ナイターは要予約)"],
  },
  // NEOGAWA 根尾川管理釣り場
  "gifu-ibigawa-neogawa-kanri-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://neogawa.com",
    items: ["hours", "closedDays"],
  },
  // フィッシングキャンプエリア瑞浪
  "gifu-mizunami-fishing-camp-area-mizunami": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.fishing-autocamp-mizunami.com/fishing",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "平日 1日券4,500円・午前券/午後券3,500円、土日祝 1日券5,000円・午前券4,000円・午後券3,500円。女性・シルバー・中学生は各1,000円引き、小学生 1日 平日2,200円・土日祝2,500円",
    fishingFee: "平日 1日 4,500円",
    notes: ["料金表は2025年10月の更新。今季の改定があるかは公式で確認を", "ルアーはシングルのバーブレスフックのみ。フライ・テンカラは不可", "持ち帰りは1日券10尾、半日券5尾まで", "ルアータックルのレンタル 1,500円+補償金1,000円", "トイレの有無は未確認", "釣り座は赤い杭の前・1人1釣り座", "クーラーは釣り場に持ち込む。スカリ・ビクは禁止", "支払いは現金のみ", "1号池はニジマス+他魚種、2号池はニジマス中心(他魚種の名前は未確認)"],
  },
  // 釣りランド つりり瑞浪
  "gifu-mizunami-tsuriland-tsuriri": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tsuriri-mizunami.com/usage-guide/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日券 6,000円(持ち帰り10匹付き7,000円)、午前券・午後券 4,000円(5匹付き5,000円)、ナイター券 3,000円(3匹付き4,000円)。高校生以下2,000円引き、65歳以上1,000円引き。税込",
    fishingFee: "1日券 6,000円",
    closedDays: "営業期間中は無休(臨時休業あり)",
    notes: ["料金は2026-10-28に改定", "ナイターは1〜2月は休み", "持ち帰りは30cm以下。30cm以上は単品購入", "エサ釣りは1日券300円で、釣った魚は全部買い取り", "レンタル 竿+ラバーネット1,000円", "トイレ・駐車場の有無は未確認", "予約は現在受け付けていない", "併設の食事処で釣った魚を焼ける。ベビールームあり"],
  },
  // さかなのさと すぎしま
  "gifu-seki-sakananosato-sugishima": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sakananosato.com/lure.html",
    items: ["fee", "hours"],
  },
  // クオーレふれあいの里 マス釣り場「アクア・パルコ」
  "gifu-shirakawa-quore-aqua-parco": {
    verifiedAt: "2026-11-17",
    sourceUrl: "https://e-900.com/fish/index.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜ほか不定休(当日朝に電話で確認)、10/13〜4/3は休業(2026年の営業期間から)",
  },
  // 飛騨高山 釣り＆キャンプ 鱒蔵
  "gifu-takayama-masukura": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://www.hidatakayama.or.jp/plan/detail_4781.html",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
    feeDetail: "えさ釣り 1人980円(道具込)+魚代(持ち帰り1匹550円、塩焼き1匹770円)。ルアー・フライ 男性1,800円〜、レンタル竿1,100円",
    fishingFee: "えさ釣り 1人 980円",
    parkingDetail: "無料、普通車 約35台",
    notes: ["料金は飛騨高山観光公式の体験ページの額。同じ観光公式の別ページには えさ釣り700円・持ち帰り350円・塩焼き600円の古い額も残っているため、行く前に電話で確認を", "電話は 090-4465-8101、080-4843-7799 の2つ", "予約不要(じゃらんでの予約も可)", "トイレの有無は未確認", "魚種は公式サイトに記載がなく、運営の公式Instagram の「#ニジマス釣り堀」で確認"],
  },
  // フィッシングレイクたかみや
  "hiroshima-akitakata-fishing-lake-takamiya": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.artfishing.co.jp/takamiya/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "男性 1日5,000円(持ち帰り8匹)・半日4,000円(6匹)・3時間3,000円(4匹)、60歳以上 1日4,000円(6匹)、女性 1日3,000円(4匹)、18歳以下 1,200円(2匹)。小学生未満は保護者が券を買えば無料",
    fishingFee: "男性 1日 5,000円",
    description: "安芸高田市高宮町の湖をまるごと使ったルアー・フライ専用のトラウト釣り場。ニジマスやブラウン、ヤマメ、イワナ、イトウなどが放流される。渇水で休んでいた放流は2026年12月に再開した。持ち帰りできる匹数は券ごとに決まっていて、40cmを超える魚は1人1匹まで。ボートの貸し出しは当面休んでいる。",
    notes: ["渇水で止めていた放流は12月に再開。12/26〜1/3は9日続けて放流の予定", "40cm超の持ち帰りは1人1匹", "ボートの貸し出しは当面休止", "ギンザケも放流魚に含まれる", "トイレは併設キャンプ場に水洗あり(釣り場のトイレは未確認)", "駐車場の有無は未確認"],
  },
  // J-FLY
  "hiroshima-akitakata-j-fly": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://j-fly.sakura.ne.jp/information.htm",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(土日のみ営業)、4〜9月は休業",
    notes: ["2027/1/2・3・9・10は臨時休業(公式)", "2026年秋の部は11/14から", "予約は前日までにフォームかメールで", "広島サーモンも放流魚に含まれる", "住所は同経営のヘラ池の公式(https://j-flyfishing.jimdofree.com/)の表記。電話番号は未確認", "持ち帰りの可否・トイレ・駐車場は未確認"],
  },
  // 滝ヶ谷養魚場
  "hiroshima-akitakata-takigatani-yogyojo": {
    verifiedAt: "2026-10-12",
    sourceUrl: "https://shop.takigatani-yamame.com/p/00002",
    items: ["fee", "hours", "closedDays"],
    openingHours: "土日祝 10:00〜16:00(予約優先)、平日 11:00〜15:00(予約のみ)。季節で前後する",
  },
  // 上野養魚場
  "hiroshima-akitakata-ueno-yogyojo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://akitakata-kankou.jp/touristspot/424/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // 右平養魚場 ECO360
  "hiroshima-asakita-eco360-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://eco360.jimdofree.com/%E9%87%A3%E3%82%8A%E5%A0%80%E6%83%85%E5%A0%B1-%E6%96%99%E9%87%91%E7%AD%89/",
    items: ["fee", "hours", "closedDays"],
  },
  // 南原峡国際釣り場
  "hiroshima-asakita-nanbarakyo-kokusai-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.tsuriba.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(土日祝のみ営業)、12〜2月は休業",
    description: "広島市安佐北区可部町の南原峡にあるヤマメとアマゴの釣り堀で、夏はニジマスも入る。土日祝だけの営業で、6匹分の料金に竿2本とエサが付き、追加は1匹単位で頼める。釣った魚は持ち帰ることができ、内臓の処理と氷袋の用意もしてくれる。冬は休みで、2026年の営業は終わっている。営業日カレンダーを確かめて出かけたい。",
    notes: ["2026年の営業は終了(公式)。2027年の開始日は公式で確認を", "釣った魚は持ち帰り可(内臓処理・氷袋あり)", "ニジマスは公式に「夏」とあり、月は6〜8月で置いた", "子ども料金・トイレ・駐車場は未確認"],
  },
  // 万古渓養魚観光センター
  "hiroshima-hatsukaichi-bankokei-yogyo-kanko-center": {
    verifiedAt: "2026-11-28",
    sourceUrl: "https://kawausonouta.wixsite.com/bankokeiyougyo/contact",
    items: ["fee", "hours", "closedDays"],
  },
  // 七瀬川渓流釣り場(あまご屋)
  "hiroshima-hatsukaichi-nanasegawa-keiryu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kawausonouta.wixsite.com/nanase/about",
    items: ["fee", "hours", "closedDays"],
    description: "廿日市市虫所山の七瀬川を使った渓流の釣り場に、エサ釣り池とフライ・ルアー池を併せ持つ施設。アマゴやニジマス、サツキマス、広島サーモンが放流される。渓流は3月から8月末までで今季は終わっており、エサ釣り池は通年営業。フライ・ルアー池は2026年12月時点で休んでいるので、行く前に確かめたい。",
    notes: ["渓流のフライ・ルアー専用区は2026年9月で終了", "区域で期間が違う: 渓流 3/1〜8月末、渓流釣り堀 4/1〜8/31、餌釣り池・フライルアー池は周年", "2026年12月時点でフライ・ルアー池は臨時休業中(エサ池は営業)", "サツキマス・広島サーモンも放流魚に含まれる", "電話はほかに 080-6315-9874", "トイレ・駐車場の有無は未確認"],
  },
  // つり堀亭にしむら
  "hiroshima-hatsukaichi-yoshiwa-tsuboritei-nishimura": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://members.fch.ne.jp/turibori-tei/",
    items: ["fee", "hours", "closedDays"],
  },
  // 帝釈峡水辺公園
  "hiroshima-jinsekikogen-taishakukyo-mizube-koen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kids-trial.jp/",
    items: ["fee"],
    feeDetail: "貸し竿(餌付)200円/本、ニジマス600円/尾、つかみ取り600円/尾、塩焼き100円/尾。川遊びは大人200円・小人100円",
    fishingFee: "貸し竿200円+1尾600円",
    description: "神石高原町の帝釈峡にある水辺公園で、ニジマス釣りとつかみ取りができる。エサ付きの貸し竿を借り、釣れたニジマスは1匹ごとに払う。塩焼きにもしてもらえる。営業日は予約カレンダーで決まり、夏が中心。約200台の無料駐車場があり、家族の行楽に向く。",
  },
  // 大暮養魚場
  "hiroshima-kitahiroshima-ogure-yogyojo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ogure-amago.com/ご利用案内/",
    items: ["fee", "hours", "closedDays"],
  },
  // 湯来つり堀
  "hiroshima-saeki-yuki-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://morishitakashi.wixsite.com/mysite-3/blank-7",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "竿代 マス・ヤマメ500円(エサ付)、アユ400円。魚代 マス260円/100g、ヤマメ370円/100g、アユ410円/匹。調理代込みはマス420円/100g、ヤマメ530円/100g、アユ570円/匹",
    fishingFee: "竿代500円+マス100g 260円",
  },
  // フィッシャーリゾート庄原
  "hiroshima-shobara-fisher-resort": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fishing-shobara.com/charge/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "7〜9月は休業(6月下旬〜10月上旬)",
    notes: ["持ち帰りのキープ券は500円(2匹まで)。18歳以下は1匹目2,000円、2匹目500円", "12/29〜1/4は休まず営業(料金は土日祝と同じ)", "営業期間は10月中旬〜6月下旬。2026年は10/17にリフレッシュオープン", "予約不要", "ドナルドソン・スチールヘッド・ギンザケ・ブルック・チョウザメも放流魚に含まれる", "トイレの有無は未確認"],
  },
  // 北田原マス釣り場
  "hyogo-inagawa-kitatawara-masu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.masu.jp/fees.html",
    items: ["fee", "hours"],
    feeDetail: "大人 1日5,500円・午前5,000円・午後4,000円、小学生以下 1日4,000円・午前3,500円・午後3,000円(中学生は大人料金)",
    fishingFee: "大人 1日 5,500円",
    parkingDetail: "駐車場あり(1日券・午前券は料金に込み)",
    notes: ["持ち帰りの上限 大人は1日1.6kg・午前1.5kg・午後1.0kg、小学生以下は1.2kg・1.0kg・0.8kg", "竿とエサが付く初心者向けのコースもある", "2026-27シーズンは2026/11/13〜2027/5/9", "定休日・トイレの有無は未確認", "公式の一部が文字化けで判読不能(リリース規定は要再確認)"],
  },
  // 矢田川フィッシングセンター
  "hyogo-kami-yatagawa-fishing-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kitakinki.gr.jp/spot/351",
    verifiedBy: "municipal",
    items: ["fee", "closedDays"],
    closedDays: "12〜2月は休業(営業期間 3/1〜11/30)",
    description: "香美町村岡区の矢田川沿いにある、渓流を活かした釣り場。アマゴやアユ、ニジマスが釣れ、当日の予約でも受け付け、道具も貸し出している。そうめん流しやあまご定食、BBQも楽しめる。料金は男女と子どもで分かれている。営業は3月から11月までで、営業時間は確かめられていないため、出かける前に電話で確認したい。",
    notes: ["営業時間・曜日の定休日は未確認", "池か川かの型は公式に明記なし", "トイレ・駐車場の有無は未確認", "ルアー可否は未確認", "当日予約可"],
  },
  // トラウトリバー市川 神河C&Rエリア
  "hyogo-kamikawa-trout-river-ichikawa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.npohtf.com/",
    items: ["fee"],
  },
  // 有馬ます池
  "hyogo-kobe-arima-masuike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.arima-masuike.jp/service/",
    items: ["fee", "hours", "closedDays"],
  },
  // OPEN SPACE(オープンスペース)
  "hyogo-miki-open-space": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.o-space.jp/service/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜",
    parkingDetail: "無料、約90台",
    description: "三木市吉川町大畑の旧中吉川小学校の体育館を改装し、2025年4月に開いた全天候型の屋内釣り堀。ニジマス釣りは竿と餌込みで2匹までの料金で、追加は1匹ずつ払う。短時間の金魚つりや川魚つりのコースもあり、雨の日でも子どもと気軽に楽しめる。定休日は水曜で、約90台の無料駐車場がある。",
    notes: ["番地は公式で大畑543(旧 中吉川小学校)", "トイレの有無は未確認"],
  },
  // しい茸園 有馬富士(イワナ・ニジマス釣り)
  "hyogo-sanda-arimafuji-shiitakeen": {
    verifiedAt: "2026-10-03",
    sourceUrl: "https://arima-fuji.com/course/03.html",
    items: ["fee", "hours"],
    feeDetail: "イワナ・ニジマス釣り+BBQのセット(税込・1人) 若鶏コース4,300円、まんぷくコース6,900円、お子様コース(4才〜小学生)2,350円。魚1尾付き、追加1尾450円",
    fishingFee: "釣り+BBQ 1人 4,300円〜",
    notes: ["貸し竿・エサ付き", "トイレ・駐車場の有無は未確認", "釣りは10/3〜5/28頃。夏は鮎のつかみ取り", "釣りはBBQとのセットのみ(釣りだけの利用不可)"],
  },
  // 小柿渓谷放流釣り場
  "hyogo-sanda-kogaki-keikoku": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.eonet.ne.jp/~kogaki-fishing/ryokin.htm",
    items: ["fee", "hours", "closedDays"],
  },
  // 繁盛ルアーフライエリア
  "hyogo-shiso-hanse-lure-fly-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hanselurefly.wixsite.com/hanse-lurefly/料金-ご予約",
    items: ["fee", "hours", "closedDays"],
  },
  // 楽水フィッシングセンター
  "hyogo-shiso-rakusui-fishing-center": {
    verifiedAt: "2026-12-26",
    sourceUrl: "https://rakusui1116.com/facility/",
    items: ["fee", "hours", "closedDays"],
  },
  // 十戸虹鱒川釣り場
  "hyogo-toyooka-jugo-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hidaka.kannabe.info/play_experience/zyugo/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
  },
  // 渓谷苑 ニジマス釣り
  "kagoshima-aira-keikokuen-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://keikokuen888.com/menu",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "無料、50台",
    notes: ["クーラーボックス等の持ち込み禁止。釣れた魚はすべて買い取りで、必要な分だけ釣る", "焼き・はらわた抜きは14:30まで対応", "季節営業の記載はなく通年営業とみられるが、営業期間は未確認", "トイレは公式に記載がなく未確認"],
  },
  // 十曽釣り堀センター
  "kagoshima-isa-jisso-tsuribori-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://isa-kanko.com/tour/jisso-tsuribori-2026/",
    verifiedBy: "municipal",
    items: ["closedDays"],
  },
  // 矢立農村公園「せせらぎの里」ニジマス釣り
  "kagoshima-satsumasendai-yatate-seseraginosato-nijimasu": {
    verifiedAt: "2026-11-29",
    sourceUrl: "https://www.city.satsumasendai.lg.jp/soshiki/1038/2/2/2695.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // 中野川指定管理釣場
  "kochi-ino-nakanokawa-shitei-kanri-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.snowpeak.co.jp/fishing-area/nakanokawa/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "不定休、12/1〜2/15は休業(2026年は4/1に開業。通常の期間は2/16〜11/30)",
    notes: ["2027年の開始日は公式で確認を", "完全予約制(FISH PASS アプリ、2か月先まで)。空きがあれば当日可", "電話受付は平日9:00〜17:00", "持ち帰り不可(全リリース)", "駐車場・トイレ・レンタルの有無は未確認", "子ども料金の記載なし"],
  },
  // 土佐アメゴ養殖 ニジマス釣り
  "kochi-tosa-higashiishihara-amego-yoshoku-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kochi-tabi.jp/search_spot_inn.html?id=7613",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "無料、10台",
    notes: ["kg単価は情報源で1,800円と2,000円の食い違い", "電話 0887-83-0231(9:00〜15:30)、0887-83-0432(17:00〜18:00)", "土佐れいほく観光は前日18時までの予約を案内(当日も可の場合あり)", "アメゴのつかみ取りは夏のみ・要予約(実施月の正確な範囲は未確認)", "小学生以上", "貸し竿・トイレの有無、ルールは未確認"],
  },
  // くまもと水の迎賓館 お手水の森
  "kumamoto-kumamoto-otemizu-no-mori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://nijimasu.jp/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ニジマス 貸し竿500円+魚100g 430円の買い取り(1匹500円ほど)",
    fishingFee: "貸し竿500円+魚100g 430円",
    openingHours: "釣り堀 11:00〜16:00",
    closedDays: "平日(2027年1月2日から当面、土日祝に釣り堀のみ営業の予定)",
    parkingDetail: "20台",
    description: "熊本市西区花園にある施設で、ニジマスの釣り堀がある。竿を借りて釣り、釣った魚は重さで買い取る。釣り堀は11時から16時まで。これまでの運営会社の営業は2026年12月27日で終わり、2027年1月2日からは当面、土日祝に釣り堀だけを開く予定と案内されている。その先は決まっていないので、出かける前に電話で確かめたい。",
    notes: ["運営していた熊本タクシーの営業は2026-12-27で終了。その後は当面、土日祝に釣り堀だけを開く予定(公式)。行く前に電話で確認を", "貸し竿は2026-07-01に400円から500円へ改定", "鯉の釣り堀は2026年8月の再開時点で休み。その後は公式に記載なし", "持ち帰り・トイレは未確認", "2026-08-01 営業再開", "予約不要", "トイレ・貸竿の有無は未確認"],
  },
  // 優峰園フルーツランド ニジマスの釣り堀
  "kumamoto-kumamoto-yuuhouen-nijimasu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.yuuhouen.com/tsuribori/",
    items: ["fee", "hours", "closedDays"],
  },
  // 木郷滝自然つりセンター
  "kumamoto-takamori-kigodaki-shizen-tsuri-center": {
    verifiedAt: "2026-11-17",
    sourceUrl: "https://www.kigo.co.jp/tsuri_center/",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
    notes: ["料金は2024-01-01改定", "調理は100gあたり370円", "持ち帰りの扱いは公式に明記なし", "トイレ・貸竿の有無は未確認"],
  },
  // 舟の口養魚場
  "kumamoto-yamato-funanokuchi-yougyojou": {
    verifiedAt: "2026-12-06",
    sourceUrl: "https://www.funanokuchiyougyojou.com/",
    items: ["fee", "hours"],
  },
  // リバーランズ山都
  "kumamoto-yamato-river-runs-yamato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.river-runs-yamato.com/information/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "半日券 男性4,500円、女性・小学生3,500円。1日券 大人6,500円・小学生5,500円。別に預り金1,000円(返金あり)",
    fishingFee: "半日券 男性 4,500円",
    notes: ["予約は平家の湯へ電話(予約順に入場)", "放流魚種と持ち帰りの可否は2025-02時点。サクラマス・ブルックトラウトの持ち帰りはイベント時のみ", "ブルックトラウトも放流(魚種データ未登録)", "バーブレス等のフックルールは未確認", "営業期間は未確認", "トイレ・駐車場の有無は未確認"],
  },
  // 質志鐘乳洞公園(ニジマス釣り)
  "kyoto-kyotamba-shizushi-shonyudo-koen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.town.kyotamba.kyoto.jp/kakukakarasagasu/mizuhoshisho/gyomuannai/1/1/1/1710.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "4〜11月は毎日、3月は土日祝のみ営業、12/1〜3/14は休業(今季は修繕もあり、2027年3月中旬に再開予定)",
    description: "京丹波町質志にある町営の公園で、府内で唯一の鐘乳洞の見学と合わせてニジマス釣りができる。エサ代に道具の貸し出しが含まれ、釣ったニジマスは1匹ずつ料金を払う。公園は4〜11月が毎日、3月は土日祝のみ開く。冬は休みで、今季は修繕もあって12月1日から閉まり、2027年3月中旬に再開する予定。釣りの営業期間が開園期間と同じかは町の案内に書かれていない。",
    notes: ["今季は施設の修繕と冬季休業で12/1から休み。再開は2027年3月中旬の予定(京丹波町 2026-09-03)", "釣りの営業期間が公園の開園期間と同じかは未記載", "トイレ・駐車場の有無は未確認", "持ち帰り条件は未確認", "釣ったニジマスは1匹350円"],
  },
  // ハミングバード通天湖
  "kyoto-nantan-hummingbird-tsutenko": {
    verifiedAt: "2026-10-12",
    sourceUrl: "https://tu-tenko.skr.jp/%e5%96%b6%e6%a5%ad%e6%97%a5%e3%83%bb%e3%81%94%e5%88%a9%e7%94%a8%e6%96%99%e9%87%91%e3%83%bb%e3%83%9d%e3%82%a4%e3%83%b3%e3%83%88%e3%82%ab%e3%83%bc%e3%83%89%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "桟橋 1日 男性4,500円、女性3,500円、小学生以下2,700円。5時間券 3,500円・3,000円・2,200円",
    fishingFee: "桟橋 1日 男性 4,500円",
    openingHours: "秋〜冬 7:00〜17:00、春〜夏 7:00〜18:00",
    closedDays: "木曜(祝日は営業)、8・9月は休業",
    contactPhone: "0771-65-5022",
    description: "南丹市園部町大河内の小さなダム湖を使った管理釣り場で、ニジマスを相手にルアーとフライで釣りをする。1日券と5時間券があり、男性・女性・小学生以下で料金が分かれる。桟橋のほかレンタルボートからも釣れる。8・9月は高水温で休み、2026年は10月17日に再開した。営業は朝7時からで、木曜が定休日(祝日は営業)。釣具の貸し出しの有無は公式で確かめられなかった。",
    notes: ["2026-10-17 シーズン開始", "この年末年始は12/31〜1/2が休み、1/3から営業の予定", "レンタルボートもある", "トイレ・駐車場の有無は未確認", "釣具レンタル・予約の要否は未確認"],
  },
  // 嵐山フィッシングエリア
  "kyoto-ukyo-arashiyama-fishing-area": {
    verifiedAt: "2026-12-18",
    sourceUrl: "https://ameblo.jp/arashiyamafa/",
    items: ["fee"],
  },
  // 大安トラウトレイク
  "mie-inabe-daian-trout-lake": {
    verifiedAt: "2026-12-29",
    sourceUrl: "https://daiantrout.com/business/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "ルアー・フライは夜明け〜暗くなるまで。事務所 土日祝 9:00〜16:00(エサ釣り受付14:30まで)、平日 9:00〜14:00頃(同13:00まで)",
    notes: ["年末年始も無休(公式 2026-12-13)", "2026年シーズンは10月31日開始", "代表電話 050-1722-6411 が通じないと公式が案内(2026-11-07)。携帯かメールで問い合わせ", "土日祝は予約不要。平日のエサ釣りと団体は要予約", "池の南側は別運営のヘラブナエリア(大安池へら鮒管理釣り場)", "エサ釣りではコイ・フナも釣れる。イトウ・イワナがいる時もある", "BBQの持ち込み可。駐車台数は未確認"],
  },
  // フィッシングサンクチュアリ
  "mie-inabe-fujiwara-fishing-sanctuary": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://go-sanctuary.com/images/pdf/ryokin2027.pdf",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "大人 1日6,000円・半日4,500円、女性・中学生以下 1日5,000円・半日4,000円、ファミリー 1日6,500円(竿1本)、平日の時間券 1時間1,800円(延長1時間1,200円)。税込、2027/1/2から。エサ池は竿300円・寄せエサ100円+全部買い取り",
    fishingFee: "大人 1日 6,000円",
    closedDays: "第3木曜",
    notes: ["2027/1/1までの1日券は大人5,500円、女性・中学生以下4,500円、ファミリー6,000円", "定休日は公式の中で「第1・3木曜」と書くページもある", "エサ池は冬の間休み", "通年営業。池ごとの期間: 第1 9月末〜7月上旬、第2 10月第2日曜〜5月中旬、第3 5月中旬〜9月末、第4 3月中旬〜11月末", "平日の時間券は持ち帰り不可、エサ池は全部買い取り。ほかの持ち帰り規定は未確認", "トイレ・駐車場の有無は未確認", "ほかにブルックトラウト・コーホーサーモン・カットスロートも", "カフェ併設(毎週木曜休み)"],
  },
  // バーベキュー鈴鹿峠
  "mie-kameyama-sekicho-suzukatouge": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.suzukatouge.com/fishing",
    items: ["fee", "hours", "closedDays"],
    openingHours: "9:00〜日没",
    notes: ["一年中釣れる(公式のFAQ)", "マス釣りは予約不可(当日受付)", "釣った魚は全部買い取り、リリース不可。まき餌禁止", "目安は大人2名で1kg前後", "トイレの有無は未確認", "公式は魚種を「マス」とだけ表記(鈴鹿市観光協会の紹介ではニジマス)"],
  },
  // 魚末あまごセンター
  "mie-tsu-misugi-uosue-amago": {
    verifiedAt: "2026-11-18",
    sourceUrl: "https://www.zb.ztv.ne.jp/uosue/sub3.html",
    items: ["hours", "closedDays"],
  },
  // しゃくなげの森 リバーパーク(ヤマメ釣り)
  "miyazaki-mimata-shakunage-no-mori-river-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.syakunage.org/?page_id=40",
    items: ["hours", "closedDays"],
    openingHours: "春の花まつり 9:00〜16:00(17:00閉園)、夏のヤマメ祭り 9:00〜17:00(受付16:00まで)",
    closedDays: "祭り期間のみ営業(3月下旬〜GW、7月中旬〜8月)、9〜2月は休業",
    parkingDetail: "無料、100台",
    notes: ["2027年の祭りの日程は公式で確認を", "祭り期間のみ・年により変更。2026年は春4/29〜5/6、夏7/18〜7/28(ヤマメ不足で終了)", "釣った魚は全量購入"],
  },
  // 皇子原公園 マス釣り堀
  "miyazaki-takaharu-oujibaru-park-masu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://oujibaru-koen.com/free/fishing",
    items: ["fee", "hours"],
  },
  // 和佐又渓流釣り場
  "nara-kamikitayama-wasamata-keiryu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://r.goope.jp/wasamatakeiryu/about",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
    notes: ["完全予約制", "2026年の営業は9月で終了。次は3月から", "トイレの有無は未確認"],
  },
  // 天川村ニジマス管理釣場(冬季)
  "nara-tenkawa-nijimasu-kanri-tsuriba": {
    verifiedAt: "2026-11-16",
    sourceUrl: "https://tenkawagyokyou.jimdofree.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "年末年始は受付なし、2/26〜9/30は休業",
    contactPhone: "0747-63-0666",
  },
  // 上津江フィッシングパーク
  "oita-hita-kamitsue-fishing-park": {
    verifiedAt: "2026-11-29",
    sourceUrl: "https://kamitsue-fishingpark.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜(GW・夏休みは営業)、年末年始(12/29〜1/3)",
  },
  // フィッシングてらとこ
  "oita-kokonoe-fishing-teratoko": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://teratoko.com/price/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "8:00〜18:00",
    notes: ["釣り場の形(池か渓流か)は公式に明記なし", "トイレ・駐車場・貸竿の有無は未確認"],
  },
  // 地蔵原釣り堀センター
  "oita-kokonoe-jizobaru-tsuribori-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.enoha.jp/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "4〜10月 9:00〜17:00(受付16:00まで)、11〜3月 10:00〜16:00(受付15:00まで)",
    closedDays: "水曜(祝日は営業)、12/21〜1/8は休業(年末年始)。12〜2月は土日祝だけ開く",
    description: "玖珠郡九重町の湯坪にあるヤマメ(エノハ)の釣り堀。エサ付きの貸竿で釣り、持ち帰りは1尾ごとの料金で、塩焼きや唐揚げにしてもらうこともできる。3〜11月は水曜を除いて毎日、12〜2月は土日祝だけ営業し、11〜3月は時間が短くなる。10名以上で行くときは電話で混雑を確かめたい。年末年始は休みが長いので、公式の告知を確かめたい。",
    notes: ["この年末年始は2026/12/21〜2027/1/8が休み", "釣りをせず持ち帰りや食事だけのときは各100円増し", "10名以上は電話で混雑確認", "トイレ・駐車場の有無は未確認"],
  },
  // 日名倉養魚場
  "okayama-mimasaka-hinakura-yogyojo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hinakura.com/fishing/",
    items: ["fee"],
  },
  // 右手養魚センター(源流の郷うて)
  "okayama-mimasaka-ute-yogyo-center": {
    verifiedAt: "2026-12-05",
    sourceUrl: "https://genryunosato-ute.com",
    items: ["fee", "hours", "closedDays"],
  },
  // 花見養魚センター
  "okayama-niimi-hanami-yogyo-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://niimi.gr.jp/member/member_detail/index/68.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // 釣り堀 穂里山
  "okayama-soja-shimokura-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://r.goope.jp/sr-33-3320820002/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(1月は土日のみ営業)、8〜10月は休業(夏の休みは7月下旬から)",
    notes: ["この年末年始は12/26・27・29・31、1/2に営業。1/4からは土日のみ", "2026年は11/1に営業再開", "竿の持ち込み不可、全買取。支払いは現金のみ", "電話はほかに 090-1186-2131", "トイレの有無は未確認"],
  },
  // 阿波森林公園 渓流釣り場(渓流茶屋)
  "okayama-tsuyama-awa-shinrin-koen-keiryu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://abamura.com/recommendation/6479/",
    verifiedBy: "municipal",
    items: ["fee", "closedDays"],
    closedDays: "火曜(あば村観光の案内。無休とする案内もある)",
    parkingDetail: "駐車場あり",
    notes: ["定休日の案内は2024年のもの。火曜に行くときは電話で確認を", "営業時間は情報源で食い違う: つやま小旅は 8:00〜17:00、じゃらんは 7:00〜16:00", "森林公園の開園期間は 4/1〜3/31(通年)。釣りの期間は未確認(営業期間は未確認)", "電話は渓流茶屋の番号", "エサ(イクラ)の釣りはブログ記事による。ルアーの可否は未確認", "持ち帰り条件・レンタル・トイレは未確認"],
  },
  // 千早川マス釣り場
  "osaka-chihayaakasaka-chihayagawa-masu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://chihayagawa.jp/post-792/",
    items: ["fee", "hours"],
    feeDetail: "エサ釣り(釣り取り) 1日4,800円・半日3,400円、ルアーフライ 1日5,100円・半日3,800円・15時券2,800円、目方釣り 1kg 2,950円(2027/1/2から)",
    fishingFee: "エサ釣り 1日 4,800円",
    contactPhone: "0721-74-0116",
    notes: ["2027/1/1までは釣り取り1日4,500円・半日3,200円、ルアーフライ1日4,800円・半日3,600円・15時券2,700円", "トイレ・駐車場の有無は未確認", "一般は予約不要、団体は要予約", "券保持者の同伴者は無料"],
  },
  // 安威川上流漁協 マス・アマゴ釣り場
  "osaka-ibaraki-aigawa-masu-amago": {
    verifiedAt: "2026-12-21",
    sourceUrl: "https://aigawagyokumi.jp/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(秋は土日祝のみ営業、平日は3名以上の予約で可)、12/14〜3/5は休業、5/6〜9/30は休業",
    description: "茨木市車作の安威川上流漁業協同組合が営むマス・アマゴの釣り場。下音羽川と事務所前の安威川に放流し、アマゴとニジマスを狙える。秋と春のシーズン制で、秋は土日祝の営業(平日は3名以上の予約で可)。2026年の秋は終わり、次は2027年3月6日から5月5日までの予定。エサは事務所で販売し、事務所前の安威川ではルアーも使える。トイレと約20台の駐車場がある。",
    notes: ["2026年秋は12/13で終了。2027年春は3/6〜5/5の予定(公式)", "持ち帰り条件は未確認"],
  },
  // 奥水間アスレチックスポーツ(ニジマス釣り)
  "osaka-kaizuka-okumizuma-athletic": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://ath-e.com/",
    items: ["closedDays"],
    contactPhone: "072-446-1133",
    notes: ["釣り具(竿・エサ・用品)の持ち込みは禁止", "ニジマス釣りセットの今の料金は公式の文では確認できなかった", "営業時間は未確認", "トイレ・駐車場の有無は未確認", "ニジマス釣りセットを購入して釣る"],
  },
  // FISHING LAND 浜寺公園
  "osaka-sakai-fishing-land-hamadera": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hamadera.fishing-land.net",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー・フライ 1日券 大人4,900円・子供3,700円(5匹まで)、午後券 3,700円・2,900円(3匹)、2時間券 2,700円・2,200円(2匹)。エサ釣り 2時間3,000円(竿・エサ付、4匹)。見学500円(小学生未満無料)",
    fishingFee: "1日券 大人 4,900円",
    closedDays: "木曜(祝日なら前日水曜)・年末年始、5〜10月は休業",
    parkingDetail: "浜寺公園の有料駐車場",
    notes: ["持ち帰りの超過は1匹500円。延長30分600円、レンタルロッド1,500円", "例年11/1〜4/30。2026-27は11/7開始、50mプールは11/21開始予定", "トイレの有無は未確認"],
  },
  // 金岡フィッシングパーク&BBQ
  "osaka-sakai-kanaoka-fishing-park": {
    verifiedAt: "2026-11-22",
    sourceUrl: "https://kfp-bbq.net/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "竿エサセット 1,500円+ニジマス1匹500円の買い取り。ルアー専用 1日3,500円・午前2,500円・2時間1,500円(中学生以下 2,000円・1,500円・1,000円)",
    fishingFee: "竿エサ1,500円+1匹500円",
    closedDays: "月・火(祝日は営業)、12/28〜1/8は休業(今季の年末年始)。木・金は前日16時までの予約制",
    notes: ["ニジマス1匹は400円から500円に改定(公式トップの告知)", "堺市の事業期間は令和9年3月31日まで", "駐車場の有無は未確認", "予約はLINE"],
  },
  // 水無瀬川渓流釣り場
  "osaka-shimamoto-minasegawa-keiryu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://syakudaigyokyou.wixsite.com/home/ryoukin",
    items: ["fee", "closedDays"],
  },
  // 池田養魚場(須谷川イワナ釣場)
  "shiga-higashiomi-ikeda-yogyojo-sudanigawa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://iwanaya.jp/fishing/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "渓流釣り 7:00〜日没、アマゴ釣り堀 10:00〜16:00",
    closedDays: "通年営業(定休日の記載なし)",
    description: "東近江市の奥永源寺、須谷川にイワナを放流して営む管理渓流釣場で、放流ありの釣りと放流なしの自然釣りを選べる。ルアーは使えないがテンカラは可。別に竿とエサが付くアマゴの釣り堀もある。通年営業で、2026年は夏の猛暑で休んだあと、公式の案内が「営業中」に戻っている。",
    notes: ["夏の猛暑休業の表示は公式の釣りページから消え、「営業中」になっている(12/31)。再開日の告知は見当たらない", "釣り堀のファミリーパックは休業中", "住所は一覧サイト2件で一致(公式本文では未確認)", "トイレ・駐車場の有無は未確認", "奥永源寺漁協の濃密放流区(別料金・別運営)と区間が重なる可能性あり"],
  },
  // 岩魚の里 永源寺グリーンランド
  "shiga-higashiomi-iwananosato-eigenji-greenland": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://eigenjigreenland.com/keiryu/",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "約50台",
    contactPhone: "0748-27-2072",
    notes: ["貸し竿400円", "2026-09-09 公式Instagramで自然渓流エリアはしばらく利用不可", "トイレの有無は未確認"],
  },
  // 黒滝遊漁場(土山漁協)
  "shiga-koka-tsuchiyama-kurotaki-yugyojo": {
    verifiedAt: "2026-11-16",
    sourceUrl: "https://tsuchiyama-gyokyou.jimdofree.com/サービスのご案内/",
    items: ["fee"],
  },
  // 滋賀県醒井養鱒場
  "shiga-maibara-samegai-yosonjo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://samegai.siga.jp/",
    items: ["fee", "hours"],
    openingHours: "2〜6月・9〜11月 8:30〜17:00、7・8月 8:30〜18:00、12・1月 8:30〜16:00(平日はいずれも9:30開場)",
    notes: ["この年末年始は12/28〜1/4が休み。1/5(火)から営業し、1/6(水)は休場", "釣り料金・ルール・持ち帰り・レンタルは未確認", "トイレの有無は未確認", "住所の番地は公式暫定ページに記載なし"],
  },
  // 釣堀りアクア.ヘヴン
  "shiga-otsu-aqua-heaven": {
    verifiedAt: "2026-12-29",
    sourceUrl: "https://www.aqua-heaven.net/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "一般 1日5,000円・6時間4,000円・1時間1,000円・延長30分500円、女性・小学生以下 1日4,500円・6時間3,500円。エサ釣り(小学生以下)1時間以内1,500円(竿・エサ付、釣った魚は100g 400円で買い取り)",
    fishingFee: "一般 1日 5,000円",
    parkingDetail: "駐車場あり",
    contactPhone: "077-574-2299",
    notes: ["6時間券は、公式の別の表では5時間券と書かれている(金額は同じ)。行く前に確認を", "トイレの有無は未確認", "BBQエリアあり"],
  },
  // 葛川漁協 釣り堀
  "shiga-otsu-katsuragawa-gyokyo-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://katsuragawa-gyokyou.com/pages/22/detail=1/b_id=389/r_id=1427/#block389-1427",
    items: ["closedDays"],
    closedDays: "季節営業(2026年は5/3〜11/3)、11/4〜4/30は休業",
    contactPhone: "077-599-2120",
  },
  // 滋賀県南郷水産センター
  "shiga-otsu-nango-suisan-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.suisan-center.com/04parkguide_syousai.html",
    items: ["fee", "hours", "closedDays"],
    openingHours: "9:30〜16:30(入場16:00まで)。マス釣りとルアー・フライは15:00まで、コイ・フナは16:00まで",
    parkingDetail: "有料駐車場あり",
    contactPhone: "077-546-1153",
    notes: ["この年末年始は12/24〜1/2が休み。1/3は営業、1/5(火)は定休日", "マス釣り場は10月中旬〜7月頃、ルアー・フライ釣り場は11月下旬〜初夏頃、コイ・フナ釣り場は通年", "トイレの有無は未確認", "ルアー・フライ池の放流魚種は未確認"],
  },
  // 勢多川ベース(勢多川漁協)
  "shiga-otsu-setagawa-base": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sites.google.com/view/setagawabase/fishing",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火〜金曜(祝日は営業)、6/1〜12/4は休業(終わりは水温で前後する)",
    parkingDetail: "無料",
    contactPhone: "077-546-4746",
    notes: ["トイレあり", "2026-27シーズンは12/5(土)8:00解禁(県河川漁連)"],
  },
  // フィッシングパーク高島の泉
  "shiga-takashima-fishing-park-takashimanoizumi": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://www.takashimanoizumi.com/",
    items: ["hours", "closedDays"],
  },
  // ガリバーフィッシングガーデン
  "shiga-takashima-gulliver-fishing-garden": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://r.goope.jp/gulliverfishing/free/price",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー・フライ 1日券 男性5,000円・女性4,000円・子供1,500円、持ち帰りなしは男性4,500円・女性3,500円。半日券(5時間) 4,000円・3,000円、持ち帰りなし3,500円・2,500円・子供1,000円。エサ釣り 1時間1,000円(竿・エサ・ネット付)+魚100g 350円",
    fishingFee: "1日券 男性 5,000円",
    closedDays: "なし(年中無休)",
    contactPhone: "090-1448-0609",
    description: "高島市鹿ケ瀬にある池型の管理釣り場で、イワナを放流している。ルアー・フライに加えてテンカラも楽しめ、別にエサ釣りコースも用意されているので、トラウト初心者や子ども連れでも遊び方を選びやすい。定休日はなく毎日7時半から17時まで営業し、受付は7時15分から始まる。券は持ち帰りありとなしで値段が分かれている。",
    notes: ["持ち帰りは1日券2本・半日券1本まで、超過は1kg 3,500円", "エサ釣りの魚はリリースできない", "レンタル ルアーロッド1,500円", "トイレ・駐車場の有無は未確認", "放流魚の全種は未確認"],
  },
  // 朽木こがわ渓流センター
  "shiga-takashima-kutsuki-kogawa-keiryu-center": {
    verifiedAt: "2026-10-19",
    sourceUrl: "https://www.senlucas.com/kutsuki-fees",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火曜(春休み・GW・夏休み・祝日は営業)",
    contactPhone: "0740-38-5050",
  },
  // 近江あまごの里
  "shiga-takashima-omi-amagonosato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://oumiamago.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火・水・木曜(夏季・GWは営業)、月・金曜は不定休、12〜3月は休業(再開は公式で告知)",
    contactPhone: "0740-37-0717",
    description: "高島市鹿ケ瀬の池型の釣り場で、ニジマス・アマゴ・イワナを放流している。入場料に貸し竿とエサを足せば手ぶらでも始められ、釣った魚は重さで全量を買い取る方式。営業は土日祝が中心で、平日は火〜木曜が休み、月・金曜は不定休。12月から3月までは冬季休業になるので、出かける前に公式の営業カレンダーを見ておくと安心。",
    notes: ["今季の冬季休業は12月から3月まで(公式 2026-12-01)", "つかみ取りは中止中(公式 2025-08-08)", "トイレ・駐車場の有無は未確認", "ルアー可否は公式に記載なし", "釣った魚は全買い取り"],
  },
  // リバーランズ角川
  "shiga-takashima-riverruns-tsunokawa": {
    verifiedAt: "2026-11-29",
    sourceUrl: "https://www.riverruns-tunokawa.net/charges.html",
    items: ["fee", "closedDays"],
    feeDetail: "フライ・ルアー 大人1日3,500円・半日2,500円、小学生1日2,500円・半日2,000円 / マス釣り 竿1本1,000円(エサ付)+ニジマス1匹300円。現金のみ",
    closedDays: "不定休、12/15〜3/14は休業(2027年は3月中旬に開始予定)",
    parkingDetail: "無料",
    contactPhone: "0740-24-0911",
    description: "高島市今津町角川のキャンプ場に併設された釣り場で、フライ・ルアー用の池とエサ釣り用の止水ポンドがある。フライ・ルアー池は完全キャッチ&リリースで、バーブレスのシングルフックを使う。エサのマス釣りは竿1本にエサが付き、釣ったニジマスを1匹単位で買い取るので子ども連れでも気軽。冬は休みで、2027年は3月中旬に始まる予定。営業中は不定休で支払いは現金のみ、釣りの予約は要らない。",
    notes: ["2026年は12/14で営業終了。次は2027年3月中旬の予定(公式)", "トイレの有無は未確認", "キャンプ場併設"],
  },
  // マスの家(神山スキーランド)
  "tokushima-kamiyama-masu-no-ie": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.town.kamiyama.lg.jp/enjoy/map/docs/2026022500029/",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
    parkingDetail: "10台",
    notes: ["要予約", "営業期間は未確認", "料金・ルール・貸し竿・トイレの有無は未確認", "番地は町公式の231を採用(一覧サイトでは三ツ木32とするものあり)"],
  },
  // 東大山養魚場 にじます釣り堀(渓流料理いわなや)
  "tottori-kurayoshi-higashidaisen-nijimasu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://koizumigawa.com/tsuriba.html",
    items: ["fee"],
    feeDetail: "ニジマス 1kg 2,000円(釣った魚の重さで計算、2027/1/1から)。調理は別料金",
    fishingFee: "ニジマス 1kg 2,000円",
    notes: ["2026年までは1kg 1,600円", "営業期間は未確認(料理店は4〜11月営業)", "日祝は釣り堀の魚がない場合があるため事前に問い合わせ(公式)", "釣り方・子ども料金・貸し竿・持ち帰り条件は未確認", "トイレの有無は未確認"],
  },
  // MOUNTQ のアマゴ釣り
  "wakayama-gobo-mountq-amago": {
    verifiedAt: "2026-11-16",
    sourceUrl: "https://mount-q.net/activity/",
    items: ["fee", "closedDays"],
    contactPhone: "050-8887-2620",
  },
  // 美祢市養鱒場釣り堀
  "yamaguchi-mine-yosonjo-tsuribori": {
    verifiedAt: "2026-10-12",
    sourceUrl: "https://karusuto.com/spot/tsuribori/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "竿(エサ付)1本 300円、ニジマス 1kg 1,800円(1匹 約500円前後)。隣の食事処での加工料 1尾500円",
    fishingFee: "竿300円+1kg 1,800円",
    notes: ["炭火焼き体験のコンロ 2,000円/台。隣接の弁天会館で調理可", "持ち帰り・レンタル・トイレ・駐車場・予約は未確認"],
  },
  // つり堀 太公望
  "yamaguchi-yamaguchi-tokuji-tsuribori-taikobo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.tokuji-shokokai.jp/kigyou/taikoubou/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(土日祝のみ営業、8/13〜15も営業)、12〜2月は休業(例年3月下旬から営業)",
  },
  // つり堀 遊
  "aichi-ichinomiya-tsuribori-you": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fishingpond-you.com/way/",
    items: ["fee", "hours", "closedDays"],
  },
  // 爆釣美浜フィッシングパーク
  "aichi-mihama-bakucho-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://bakuchoumihama.jimdofree.com/料金と注意事項/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日 大人12,000円・女性/子供(小学生以下)8,800円、午前(7〜12時) 8,000円・6,000円、午後(12〜16時) 6,000円・5,000円。「イケスでポン」真鯛2匹 3,800円。貸切池 平日50,000円〜",
    fishingFee: "大人 1日 12,000円",
    description: "美浜町古布にある陸上の海水池の釣り堀で、海上いけすではなく陸の池でマダイや青物を狙える。マダイ、イシダイ、カンパチ、シマアジ、ワラサが入り、冬はクロソイも加わる。1日・午前・午後のコースがあり、貸切池もある。海の生きエサを使う決まりで撒き餌は使えず、ルアーは1月から3月中旬の期間だけ使える。釣れなくてもマダイ1匹のお土産が付く。",
    notes: ["ルアーは2027/1/3〜3月中旬だけ使える(公式)", "この年末年始は12/31〜1/2が休み", "一般は予約不要、貸切は要予約", "釣った魚は持ち帰り可。釣れなくてもマダイ1匹のお土産", "クロソイは冬季(公式の「冬」表記。月は未確認)", "トイレの有無は未確認"],
  },
  // 有松フィッシュガーデン
  "aichi-nagoya-midori-arimatsu-fish-garden": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.arimatsu-fishgarden.com/",
    items: ["fee", "hours", "closedDays"],
  },
  // フィッシュオン岡崎
  "aichi-okazaki-fish-on": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fishon-okazaki.com/price/",
    items: ["fee", "hours", "closedDays"],
  },
  // マルタ園 釣り堀
  "aichi-okazaki-marutaen-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://marutaen.net/leisure",
    items: ["fee", "hours", "closedDays"],
  },
  // ひだ池
  "aichi-toyota-hidaike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hidaike.net/%e5%96%b6%e6%a5%ad-%e6%96%99%e9%87%91%e6%a1%88%e5%86%85/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "平日 1,000円(無人)。土日祝・長期連休 一般2,000円・午後1,700円、女性1,700円・午後1,200円、高校生以下1,500円・午後1,000円(2027年1月から)",
    fishingFee: "土日祝 一般 2,000円",
    closedDays: "年中無休(臨時休業あり)",
    parkingDetail: "約50台",
    description: "豊田市勘八町にあるへらぶな専門の釣り池。朝6時から夕方4時まで通年で開いており、平日は無人営業で料金も安く、土日祝は一般・女性・高校生以下で料金が分かれ、午後からの料金もある。竿などをまとめて借りられるレンタルセットがあるので、へら釣りを試してみたい人も始めやすい。公式サイトでお知らせを更新している。",
    notes: ["2027年1月に土日祝の一般と女性の料金を値上げ。平日と高校生以下は据え置き", "平日は無人営業", "トイレの有無は未確認"],
  },
  // ザ・遊魚池
  "akita-katagami-the-yugyoike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.yugyo.jp/ike.php",
    items: ["fee", "hours", "closedDays"],
    notes: ["竿は13尺くらいまで(一部15尺可)", "42席。飲み物の自販機あり", "子ども料金・トイレの有無は未確認"],
  },
  // チェンジ The フィッシュ
  "aomori-hirosaki-change-the-fish": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.hiroro.co.jp/shop_details.html?id=changethefish",
    items: ["hours", "closedDays"],
    openingHours: "平日 11:00〜20:00、土日祝 10:00〜20:00(LO 18:50)",
    closedDays: "月・水曜(祝日の場合は翌日)。魚や水槽の状態で変わることあり",
    parkingDetail: "ヒロロ駐車場 409台、有料(60分200円。最初の1時間は無料)",
    notes: ["釣るのは稚魚で、魚種は季節で入れ替え", "料金の金額、持ち帰りの可否は未確認", "トイレの有無は未確認"],
  },
  // オニテナガエビのつりぼり(相馬えび等養殖組合)
  "aomori-hirosaki-soma-onitenagaebi-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.hirosaki.aomori.jp/soma/amuse/",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
    closedDays: "GW〜9月頃の土日祝のみ営業(お盆は原則毎日)、11〜3月は休業",
  },
  // 長熊釣堀センター
  "chiba-asahi-nagakuma-tsuribori-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.asahi.lg.jp/soshiki/14/2367.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日 大人1,300円(旭市民1,000円)、小学生650円(旭市民500円)",
    fishingFee: "大人 1日 1,300円",
    parkingDetail: "無料、69台",
    notes: ["トイレ・レンタルの有無は未確認", "座標は大字中心(番地不明)"],
  },
  // 浜野へら鮒センター
  "chiba-ichihara-hamano-herabuna-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www2.hp-ez.com/hp/hamanohc/",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
  },
  // 千葉こどもの国キッズダム つりぼり
  "chiba-ichihara-kidsdom-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kidsdom.jp/attraction/57",
    items: ["fee", "hours", "closedDays"],
    closedDays: "木曜(祝日・長期休みは営業)",
    contactPhone: "0436-74-3174",
    notes: ["入園料はおとな900円など(釣り堀だけの免除は記載なし)", "駐車場は普通車1日1,000円", "釣ったコイはリリース", "トイレは園内", "座標は園の住所(釣り堀の位置ではない)"],
  },
  // 太海フラワー磯釣りセンター
  "chiba-kamogawa-futomi-flower-iso-tsuri-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kamotabi.jp/news/detail/19",
    items: ["fee", "hours", "closedDays"],
  },
  // 逆井へら鮒センター
  "chiba-kashiwa-sakasai-herabuna-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://heranosato.com/%e6%96%99%e9%87%91/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日 大人2,000円・女性と高校生以下1,000円、半日 大人1,500円・高校生以下1,000円、1時間 大人500円・高校生以下300円",
    fishingFee: "大人 1日 2,000円",
    parkingDetail: "無料(第一・第二駐車場)",
    notes: ["貸し竿は料金ページに1本500円とあるが、一時休止の告知が出ていた(現状は未確認)", "トイレの有無は未確認"],
  },
  // 清遊湖
  "chiba-kashiwa-seiyuko": {
    verifiedAt: "2026-11-04",
    sourceUrl: "https://seiyuko.com/about",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "男性 月〜土曜・祝日 1日2,000円・半日(11時から)1,600円、日曜 1日2,500円・半日2,100円。女性1,600円、高校生以下1,000円",
    fishingFee: "男性 平日 1日 2,000円",
    parkingDetail: "400台",
    description: "柏市金山にあるヘラブナ専用の釣り池。季節で開場時刻が変わり、3〜9月は朝6時、10〜2月は朝6時半から15時半まで釣りができる。休みは元日のみで、ほぼ通年でへら釣りを楽しめる。料金は曜日で変わり、日曜は少し高い。11時からの半日料金もある。",
    notes: ["料金は2023年に更新された公式ページの額", "この年末年始は1/2〜5が15時まで、1/6から通常営業", "へら専用", "トイレ・レンタルの有無は未確認"],
  },
  // フィッシュランド丸宮
  "chiba-kimitsu-fishland-marumiya": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.fish-land.jp/price/index.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 横浜釣り堀王国 ホテル三日月店
  "chiba-kisarazu-tsuribori-okoku-mikazuki": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://www.tsuribori-okoku.jp/mikaduki/",
    items: ["fee", "hours", "closedDays"],
  },
  // 九十九里海釣りセンター
  "chiba-kujukuri-umitsuri-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www2.hp-ez.com/hp/hashimotomisaki/page9",
    items: ["fee", "hours", "closedDays"],
  },
  // 釣堀 三村園
  "chiba-matsudo-mimuraen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://turibori-mimuraen.com",
    items: ["fee", "hours", "closedDays"],
  },
  // 野田幸手園
  "chiba-noda-satteen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://satte-en.wakuwakufield.jp/ryoukina",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "へら鮒 平日(月〜土)・祝日 1日2,000円・半日(11時から)1,600円、日曜 2,500円・2,100円、女性1,600円、高校生以下1,000円。タナゴ 1日1,000円・日曜1,200円",
    fishingFee: "へら鮒 平日 1日 2,000円",
    parkingDetail: "駐車場あり",
  },
  // THE BONDS FISHING PARK
  "chiba-tomisato-bonds-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.bondsfishing.com/",
    items: ["fee", "hours", "closedDays"],
    notes: ["公式の予約ページの電話は 0476-85-6192", "2026-09-17 グランドオープン", "通常コースは予約不要。3時間コースのみ予約(Web 9名まで、10名以上は電話)", "リリースするとポイントが付く", "「タイ」をマダイとして掲載", "子ども料金・淡水イケスの魚種・トイレは未確認"],
  },
  // つり堀太郎 八千代店
  "chiba-yachiyo-tsuribori-taro": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://turibori-yachiyo.com/system",
    items: ["fee", "hours"],
  },
  // フィッシングランド日向
  "fukui-mihama-fishing-land-hiruga": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fl-hiruga.com/price_information/",
    items: ["fee", "hours"],
  },
  // 海上釣堀フィッシングレインボー
  "fukui-mihama-fishing-rainbow": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.fishing-r.com/time.html",
    items: ["fee", "hours", "closedDays"],
    openingHours: "1部 3月中旬〜4月中旬・11月 6:30〜12:00、4月中旬〜10月 6:00〜11:30、12・1月 7:00〜12:30(受付は30分前)。2部 4月中旬〜10月 12:00〜17:30、11月 12:30〜17:00",
    closedDays: "木曜、8/15〜16、12/31〜1/3、2/1〜3/18は休業(2027年は3/19から再開)",
    description: "日向湖にある海上釣り堀で、陸から桟橋を渡ってイケスへ行けるので船に乗る必要がない。マダイ、ワラサ、ヒラマサ、カンパチ、シマアジ、マハタ、イシガキダイが入り、放流は1日2回。午前の1部に加え、4月中旬から11月は午後の2部もある。乗合のほか小割・大割の貸切や団体コースがあり、釣った魚はすべて持ち帰れる。子ども用ライフジャケットと車いすは無料で借りられる。",
    notes: ["今季は2027/1/31まで。来季は3/19(金)から営業(公式)", "予約は予約カレンダーまたは電話(事務所 0770-45-2841)", "活きアジの販売なし", "施設ルールの詳細は公式のルールとマナーのページで確認を", "番地は未確認(公式は「美浜町日向」まで)"],
  },
  // ひるが海上釣堀
  "fukui-mihama-hiruga-kaijo-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ameblo.jp/hiruga-turibori/",
    items: ["hours", "closedDays"],
    closedDays: "休業中(2026/12/21から冬季休業。再開日は未発表)",
    description: "美浜町漁業協同組合が日向湖で営む海上釣り堀。狙いはマダイが中心で、シマアジも入る。予約はできず当日受付のみ、支払いは現金のみ。竿やエサ、クーラーボックス、氷を借りられるので手ぶらでも行ける。シマアジは重さで買い取る形になっている。冬は休みで、2026年は12月21日から休業している。再開日は公式ブログで確かめたい。",
    notes: ["再開日は公式ブログで確認を", "予約不可・当日受付のみ、現金のみ", "電話番号はブログ 0770-32-1127、観光協会ページ 0770-32-1146 と食い違いあり", "入場料・子ども料金・施設ルール・トイレの有無は未確認"],
  },
  // シーパーク丹生
  "fukui-mihama-sea-park-nyu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://www1.kl.mmnet-ai.ne.jp/~nyu/price.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "木曜(祝日の場合は翌平日)、12〜3月は休業(2026年は4/25〜11/29に営業)",
    notes: ["2027年の開始日と料金は公式で確認を", "リリース禁止(釣った魚は全部持ち帰り)、竿は1人1本", "予約の要否・トイレ・駐車場の有無は未確認。番地は未確認", "公式サイトは http のみで開ける"],
  },
  // ブルーパーク阿納
  "fukui-obama-blue-park-ano": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://bluepark-ano.com/guide/",
    items: ["fee", "hours", "closedDays"],
    notes: ["料金は2026年5〜11月の額。2027年は公式で確認を", "まき餌禁止、引っ掛け禁止", "釣った魚は全部持ち帰り(リリース禁止)", "子ども料金の区分なし", "さばき体験 4,000円は学校・団体のみ(要予約)", "予約は電話またはフォーム(団体 0770-54-3610)", "トイレ・駐車場の有無は未確認。番地は未確認"],
  },
  // 釣り堀CAFE NOEL
  "fukuoka-fukuchi-tsuribori-cafe-noel": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://noel-cafe.jp/price/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "コイ・ヘラ 1時間800円・2時間1,500円・1日3,500円(エサ200円・貸し竿200円は別)、ルアー 1時間1,200円・1日4,500円、ニジマス 1時間1,500円・1日4,000円",
    fishingFee: "コイ・ヘラ 1時間 800円",
    parkingDetail: "駐車場あり",
    notes: ["持ち帰りの条件は未確認", "ニジマスは季節限定の開催日のみ(開催月は未確認)", "公式はニジマス開催日に「ルアーを使用した釣り等」と案内。ルアーが開催日に限るかは未確認", "トイレの有無は未確認"],
  },
  // うみんぐ大島 海上釣堀
  "fukuoka-munakata-umiing-oshima-kaijo-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://umi-ing.com/mt.html",
    items: ["fee", "hours", "closedDays"],
    notes: ["年始は2027/1/6(水)から", "完全予約制", "魚は季節で放流(マダイ・ヤズ/ブリ・シマアジ)", "内臓・ウロコ取り 1匹250円(青物400円)", "持ち帰り尾数・ルアーの可否は未確認", "駐車場は未確認(島内。神湊港からフェリー)", "トイレあり(車椅子対応)", "同施設に釣り防波堤(入場料 大人620円)あり"],
  },
  // アミューズパーク福島 スーパーフィッシング
  "fukushima-fukushima-amusepark-super-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.amipa-fukushima.com/item/item02.html",
    items: ["fee"],
    feeDetail: "ファミリー 30分700円・1時間1,100円、すわり池 1時間1,100円・2時間1,650円・フリータイム2,200円、ミニ池 1時間1,100円。延長15分200円",
    fishingFee: "すわり池 1時間 1,100円",
    notes: ["釣り堀の営業時間・定休日は公式に記載なし", "チョウザメ・金魚・錦鯉も対象(魚の種類データに無いため一覧には出さない)", "駐車場・トイレの有無は未確認"],
  },
  // アミューズパークいわき 釣り堀
  "fukushima-iwaki-amusepark-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.gurutto-iwaki.com/detail/1535/freepage-1.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "すわり(鯉)池 1時間1,000円・2時間1,500円・フリータイム2,000円(土日祝は16時から)、五目(金魚)池 1時間1,000円・2時間1,500円",
    fishingFee: "すわり池 1時間 1,000円",
    description: "いわき市常磐関船町のアミューズパークいわきにある屋内の釣り堀。目玉は大物マゴイ池で、マゴイのほかチョウザメ、ナマズ、アオウオといった大型魚が入っている。施設は年中無休で、平日は昼から、土日祝は朝10時から夜まで営業する。鯉の池と金魚の池は1時間1,000円から。",
    notes: ["大物マゴイ池の料金は未確認", "チョウザメ・アオウオも対象(魚の種類データに無いため一覧には出さない)", "駐車場・トイレの有無は未確認"],
  },
  // アミューズパーク郡山 スーパーフィッシング
  "fukushima-koriyama-amusepark-super-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.amipa-koriyama.com/item/item03.html",
    items: ["fee", "hours"],
  },
  // アミューズパーク須賀川 スーパーフィッシング
  "fukushima-sukagawa-amusepark-super-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.amipa-sukagawa.com/item/item02.html",
    items: ["fee"],
    feeDetail: "すわり池 1時間1,000円・2時間1,500円・フリータイム2,000円、ミニ池(金魚) 1時間1,000円(竿1本)。貸切プランあり",
    fishingFee: "すわり池 1時間 1,000円",
    description: "須賀川市大黒町のアミューズパーク須賀川にある屋内の釣り堀。金魚釣りは1時間単位の料金で、座って釣るすわり池もある。貸切プランも用意されていて、雨の日でも遊べる。すわり池も1時間1,000円からで、2時間やフリータイムも選べる。",
    notes: ["営業時間・定休日は公式トップに記載なし", "金魚も対象(魚の種類データに無いため一覧には出さない)", "駐車場・トイレの有無は未確認"],
  },
  // 川の家おさか
  "gifu-gero-kawanoie-osaka": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.suzu-osaka.com/fishing",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "入場500円、渓流釣り道具3,500円/セット、池釣り道具2,500円/セット、魚1匹300円、調理1匹300円",
    fishingFee: "入場料 500円",
    notes: ["下呂市の案内(2021年)には冬季休業とあるが、2026-12-25時点でじゃらんは12月25〜27日と1月7日以降の予約を受付中。冬に行くときは予約時に確認", "事前予約(オンライン予約あり)", "トイレ・駐車場の有無は未確認"],
  },
  // あくだ渓流苑
  "gifu-gujo-akuda-keiryuen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://www.gujo-tv.ne.jp/~keiryuen/html/ryoukin.html",
    items: ["fee", "hours", "closedDays"],
    description: "郡上市八幡町安久田にある、自然の岩を生かした庭園釣り堀。釣った魚を重さで買い取る仕組みで、ますのほかイワナ・アマゴも釣れる。下処理やから揚げも頼めるので、その場で味わうこともできる。イワナ・アマゴのつかみ取りやデイキャンプもある。火曜・金曜と雨の日は休み。",
    notes: ["「ます」は種名の記載がないので魚種に入れていない", "駐車場・トイレの有無は未確認"],
  },
  // ひるがのマス園
  "gifu-gujo-hirugano-masuen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://gujotakasu.com/play/play-1137.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "無料、普通車約15〜20台",
  },
  // つりぼりや
  "gifu-gujo-meiho-tsuriboriya": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://m-i-service.net/tsuriboriya/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "休業中(2026/11/30で今季の営業を終了。再開日は未発表)。営業中は火曜休み",
    description: "郡上市明宝気良にあるニジマスの庭園釣り堀。竿・エサ・バケツの釣りセットを借りて釣り、釣った魚はすべて買い取る。自分で焼くセルフ調理と持ち帰りを選べる。店の竿以外は使えず、リリースもできない。ドッグランを併設していて、犬連れでも立ち寄れる。11月は営業時間が短くなり、冬は休業で、2026年は11月30日に終わった。火曜定休(繁忙期は無休)。",
    notes: ["2026年の営業は11/30で終了(公式)。再開日は公式で確認を", "釣った魚はすべて買い取り(リリース禁止)、店の竿以外は使えない", "電話は地図表示の番号", "予約不要。ドッグラン併設", "トイレ・駐車場の有無は未確認"],
  },
  // 大滝鍾乳洞の釣り堀
  "gifu-gujo-ootaki-cave-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kankou-gifu.jp/spot/detail_1161.html",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
  },
  // 七宗遊園マス池
  "gifu-hichiso-yuen-masuike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hitisou-yuen.com/fishing",
    items: ["fee"],
  },
  // 月夜谷ふれあいの里 釣堀
  "gifu-ibigawa-tsukiyodani-fureai-no-sato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kankou-gifu.jp/spot/detail_891.html",
    verifiedBy: "municipal",
    items: ["fee"],
  },
  // つつじ池(ヘラブナ釣り管理池)
  "gifu-kaizu-tsutsujiike": {
    verifiedAt: "2026-11-17",
    sourceUrl: "https://tutuji-ike.com/?page_id=25",
    items: ["fee", "hours"],
    contactPhone: "0584-53-7091",
    notes: ["竿8〜24尺、エサ「おかめ・一発」禁止", "フラシは例会以外禁止(1フラシ10kg以内)", "ブラックバス釣り禁止", "トイレ・駐車場の有無は未確認"],
  },
  // かみいしづ緑の村公園 釣り堀
  "gifu-ogaki-kamiishizu-midorinomura-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kamiishizu-midorinomura-park.com/遊ぶ/アスレチック-釣り堀/",
    items: ["fee", "hours", "closedDays"],
  },
  // 釣り堀&つかみ取り&BBQ やったね!
  "gifu-ogaki-yattane-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hwju3.hp.peraichi.com/",
    items: ["fee", "hours", "closedDays"],
  },
  // 三名湖
  "gunma-fujioka-sannako": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://park7.wakwak.com/~sannako/s-t-ifms.html",
    items: ["fee", "hours", "closedDays"],
    description: "藤岡市三本木の三名湖は、光月が湖全体のボートと桟橋を受付・料金・定休つきで運営する、へらぶなの有料釣り場。例年は冬にワカサギも釣れたが、今は当分の間中止になっている。陸からの釣りはできず、ボートか桟橋で釣る。料金はボート3,000円・桟橋2,200円で、中学生以下と11時以降は500円引き。リールやたぐり釣りは禁止で、例会や大会以外はフラシを使わない。へら釣りの釣果が数多く投稿される人気の釣り場で、食堂や弁当の配達もある。",
    notes: ["ワカサギ釣りは当分の間、中止(公式)", "陸釣り禁止、リール・たぐり釣り禁止", "例会・大会以外ノーフラシ(使用時は30枚または10kg以下)", "トイレ・駐車場は未確認"],
  },
  // 金山湖へら鮒センター
  "gunma-ota-kinzanko-herabuna-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kinzanko.jp/",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
    notes: ["公式サイトの更新は2019年が最後で、料金は古い可能性あり", "オカメ禁止", "竿は桟橋8〜13尺・陸釣り8〜21尺", "トイレは未確認"],
  },
  // シーパーク大浜 Fish Land
  "hiroshima-fukuyama-seapark-ohama-fish-land": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://seapark-ohama.net/concept/fish-land/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水・木曜、12/1〜3/19は休業(2027年は3/20から)",
    notes: ["2026年度の営業は終了。次は2027/3/20から(公式)", "予約の要否は未確認", "入園料の金額は未確認", "道具の持ち込み不可。支払いは現金のみ", "トイレ・駐車場の有無は未確認"],
  },
  // しまなみ海道つり堀公園
  "hiroshima-onomichi-shimanami-kaido-tsuribori-koen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://shimanami.main.jp/%e6%96%99%e9%87%91%e5%96%b6%e6%a5%ad%e6%a1%88%e5%86%85/",
    items: ["fee", "hours", "closedDays"],
  },
  // AQUAROOM SKYMARINE
  "hiroshima-osakikamijima-aquaroom-skymarine": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ar-skymarine.com/fishing/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "買取プラン 大人30分1,000円〜終日5,000円(小学生まで500円〜4,000円)、釣り放題 30分4,000円〜終日12,000円(小学生まで3,500円〜10,000円)。魚の買取例 マダイ3,500円、アジ500円",
    fishingFee: "買取プラン 大人 30分 1,000円",
    openingHours: "屋内釣り堀 11:00〜13:30・18:00〜21:00。レストラン 11:00〜14:00・18:00〜22:00",
    parkingDetail: "駐車場あり",
    notes: ["終日プラン(9:30〜21:00)も案内があるので、時間は予約のときに確認を", "予約が必要(空きがあれば当日可)", "竿の持ち込みは不可。買取プランではリリース禁止", "トイレは店内(レストラン)", "伊勢海老も釣れる"],
  },
  // 海上釣堀 大漁丸
  "hiroshima-otake-kaijo-tsuribori-tairyomaru": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tairyoumaru.jp/price",
    items: ["fee", "hours", "closedDays"],
  },
  // ワンダーランドサッポロ 鯉釣り堀
  "hokkaido-sapporo-wonderland-koi-tsuribori": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://wonderlandsapporo.com/activity",
    items: ["fee", "hours", "closedDays"],
    closedDays: "季節営業(4月下旬〜10月末か11月中旬)、12〜3月は休業",
    notes: ["営業の終わりは公式の中で「10月末」と「11月中旬」の2通りある", "団体向け コイ釣堀&炭火焼BBQ 4,900円", "旧称・別名「リゾート・サッポロ」", "トイレ・駐車場の有無は未確認"],
  },
  // 明石 海上釣り堀 あっとしぃー
  "hyogo-akashi-kaijo-tsuribori-at-sea": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://at-sea-akashi.com/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "一般コース 男性13,200円・女性/子ども8,800円、サンセットコース 一律6,600円(開催日は公式で発表)、貸切 小筏(最大6名)52,800円・中筏(最大12名)79,200円(税込)",
    fishingFee: "男性 1日 13,200円",
    parkingDetail: "駐車場あり",
    description: "明石市中崎の海上釣り堀で、マダイ・シマアジ・ハマチ・カンパチ・マハタなどを狙える。完全予約制で、朝は釣り座を抽選で決めてから午前中いっぱい釣る。一般コースは男性と、女性・子どもで料金が分かれ、6名までの小筏などの貸切もある。竿やエサの用意があり、トイレ・駐車場も整っている。",
  },
  // 家島 釣り堀 水宝
  "hyogo-himeji-ieshima-tsuribori-suiho": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.suihoh.com/fee.html",
    items: ["fee", "hours"],
  },
  // 天神釣り池
  "hyogo-inagawa-tenjin-tsuriike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tenjin-fishing.com",
    items: ["fee", "hours", "closedDays"],
  },
  // 淡路じゃのひれアウトドアリゾート フィッシングパーク
  "hyogo-minamiawaji-janohire-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://janohire.co.jp/play/fishing-park",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "無料",
    notes: ["トイレの有無は未確認", "チャレンジ・レギュラー・貸切は要予約(WEB/電話)", "締め無料、下処理有料"],
  },
  // 長谷大池釣り池センター
  "hyogo-tamba-nagatani-oike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://nagataniooike.com/herabuna-fishing/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜(祝日は営業)",
    contactPhone: "0795-70-7400",
  },
  // ユニトピアささやま つり堀
  "hyogo-tambasasayama-unitopia": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://unitopia-sasayama.pgu.or.jp/outdoor",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(土日祝のみ営業。夏休みの一部は平日も営業)",
    notes: ["入場料は大人300円・小人200円", "施設入場料が別途必要", "持ち帰り・ルールは未確認", "トイレ・駐車場の有無は未確認"],
  },
  // ネーブルパーク 釣り堀
  "ibaraki-koga-navel-park-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://navelpark.com/public-price/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日 大人500円、中学生以下300円(税込、道具のレンタルとエサ代込み)",
    fishingFee: "1日 大人 500円",
    openingHours: "5〜8月 8:00〜17:00、3・4・9月 8:30〜17:00、10・11月 8:30〜16:00、12〜2月 9:00〜16:00",
    closedDays: "月曜(祝日の場合は翌日。春休み・夏休みは営業)。12〜2月は土日祝と冬休みだけ開く",
    description: "古河市駒羽根の公園「ネーブルパーク」の中にある鯉の釣り堀。古河市地域振興公社が指定管理で運営しており、公式サイトに「釣り堀本日の営業」のページを設けて営業の有無を知らせている。料金は大人500円、中学生以下300円で、道具とエサが含まれる。営業時間は季節で変わり、月曜が休み。12月から2月は土日祝と冬休みが中心の営業になる。",
    notes: ["持ち込みの竿は12尺まで、エサは練り餌のみ", "持ち帰り・トイレ・駐車場は未確認", "電話は管理事務所", "魚種は公式の告知のハッシュタグ(鯉)のみで確認"],
  },
  // 三和新池
  "ibaraki-koga-sanwa-shinike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sanwashinike.studio.site/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "一般 平日 1日1,800円・11時から1,300円、土日祝 1日2,400円・11時から1,900円、女性・高校生1,200円、中学生以下無料(税込)",
    fishingFee: "一般 平日 1日 1,800円",
  },
  // 管理釣場さくら湖
  "ibaraki-toride-sakurako-herabuna": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sakurako-hera.sakura.ne.jp/custom.html",
    items: ["fee", "hours"],
    notes: ["2月は平日だけ16:00まで(公式)。年末年始も休まず営業、正月3日間は休日料金", "竿21尺まで、タナ自由、生エサのみ禁止。例会フラシは10kgカット", "弁当配達あり", "2026年11月19日に1t放流予定", "定休日・レンタル・トイレ・駐車場・持ち帰りは未確認"],
  },
  // つりぼり62
  "ibaraki-tsukuba-tsuribori-62": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.dayztown.com/shop/1F/tsuribori62.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 手取フィッシュランド(つりぼり)
  "ishikawa-nomi-tedori-fish-land-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tedori.jp/fishing.html",
    items: ["fee", "hours", "closedDays"],
    openingHours: "10:00〜17:00(12〜2月は16:00まで)",
    closedDays: "水曜(春・夏・冬休み中は営業)、元日。12〜2月は土日祝だけ開く",
    parkingDetail: "無料",
    description: "能美市のレジャーランド手取フィッシュランドの中にある釣り堀コーナー。鯉釣りのほか、金魚釣り、いわな釣り、川魚釣り、子ども向けのわくわく大漁コーナーがあり、それぞれ30分や1時間単位で遊べる。金魚すくいもある。遊園地と一緒に楽しめる施設で、2026年は9〜11月の営業案内が出ている。営業は10時から17時まで。水曜が休みで、12月から2月は土日祝だけの営業になる。",
    notes: ["金魚・川魚も釣れる(金魚は魚種データ未登録)", "施設ルール・持ち帰り・レンタル・トイレの有無は未確認"],
  },
  // 田瀬釣り公園
  "iwate-hanamaki-tase-tsuri-koen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://iwatetabi.jp/spots/91585/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // ソルトレイクひけた 安戸池(フィッシュフック)
  "kagawa-higashikagawa-hiketa-yasudoike-fishhook": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://saltlake-hiketa.co.jp/fishhook",
    items: ["fee", "hours", "closedDays"],
  },
  // 中津川漁協ヘラブナ釣場
  "kanagawa-aikawa-nakatsugawa-herabuna-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.nakatugawa-gyokyou.jp/pdf/turibaryoukinR6.pdf",
    items: ["fee", "hours", "closedDays"],
    notes: ["公式ページの組合代表の電話は 046-281-0822", "竿3.9m以上、ウキ下1m以上、おかめ禁止", "トイレ・駐車場の有無、レンタルは未確認", "座標は愛川町田代の大字中心(番地不明。池の正確な位置は未確認)"],
  },
  // 厚木へら鮒センター
  "kanagawa-atsugi-herabuna-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://atugi-hc.net/eigyou.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "へら池 一般 1日2,400円・半日1,800円、女性・子ども 1日1,800円・半日1,300円。コイ・金魚釣り 1時間600円(エサ・貸し竿込み)",
    fishingFee: "へら池 一般 1日 2,400円",
    parkingDetail: "50台",
    notes: ["貸し竿は無料。トイレの有無は未確認", "所在地は公式の表記(関口1070-3)に修正。座標は従来の値のまま(要再確認)"],
  },
  // 等々力緑地釣池
  "kanagawa-kawasaki-todoroki-tsuriike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kawasaki-todoroki-park.co.jp/guide/fishing-pond/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日・祝日(土日と重なる祝日は営業)、年末年始。2026年3月から土日のみの暫定運用",
    parkingDetail: "等々力緑地の有料駐車場(60分240〜300円)",
    notes: ["15歳未満は保護者同伴でも利用不可", "予約不要(券売機)", "魚種(ヘラブナ)は等々力緑地の公式Instagram による。公式サイト本文には記載なし", "電話・ルール・持ち帰りは未確認。トイレの有無は未確認", "座標は緑地の代表点で、釣池の位置とは少しずれる"],
  },
  // 清川つくしフィッシングセンター
  "kanagawa-kiyokawa-tsukushi-fishing-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tsukusifc.p-kit.com/page0004.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "へら鮒 1日2,000円・半日(11時以降)1,500円、回数券11枚 20,000円。ファミリー釣り場 1時間700円、貸し竿・エサ付き300円",
    fishingFee: "へら鮒 1日 2,000円",
    notes: ["トイレ・駐車場の有無は未確認", "2026-04-24 に金魚釣りコーナー開設", "座標は清川村煤ヶ谷の大字中心(番地不明)"],
  },
  // 城ケ島海上釣り堀 J'sフィッシング
  "kanagawa-miura-jogashima-kaijo-js-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://js-fishing.com/price-open/",
    items: ["fee", "hours", "closedDays"],
  },
  // みうら海王
  "kanagawa-miura-miura-kaiou": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.miura-kaiou.com/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "受付 6:30〜7:00、7:15 出船",
    description: "三浦市三崎から船で沖の釣り堀に渡る海上釣り堀。真鯛や天然ヒラメ、シマアジ、青物を狙い、受付は朝6時30分から7時まで、7時15分に船が出る。料金は男性・女性・小学生以下で分かれ、平日と土日で同じ。見学だけの渡船もある。予約は電話で、支払いは現金のみ。火曜定休で、受付の近くに有料駐車場がある。",
  },
  // 草柳園フィッシングセンター
  "kanagawa-yamato-souyagien-fishing-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.souyagien.com/%e3%81%a4%e3%82%8a%e6%b1%a0/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水・木曜(祝日は営業)、元日",
  },
  // 寺家ふるさと村 熊の池
  "kanagawa-yokohama-jike-kumanoike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kumanoike.jp/ike_map.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "大人(高校生以上) 1日2,200円・半日1,700円、女性・中学生 1日1,700円・半日1,200円。半日は11時から",
    fishingFee: "大人 1日 2,200円",
  },
  // 横浜釣り堀王国
  "kanagawa-yokohama-tsuribori-okoku": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.tsuribori-okoku.jp/price/",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "無料、13台",
    notes: ["予約制あり(キャンセル料規定あり)", "魚種は横浜市カナスタ特集の記載(施設公式での明記は未確認)。ギンザケ・クルマエビ・ロブスターもいる(対応する魚の登録なし)", "釣った魚は無料で捌くサービスあり。持ち帰りの条件は未確認", "トイレの有無は未確認", "千葉県木更津市のホテル三日月店とは別店舗"],
  },
  // 海上釣堀 幸丸
  "kochi-susaki-kaijo-tsuribori-sachimaru": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sachimarusuisan.com/",
    items: ["hours"],
  },
  // 天草釣堀レジャーランド
  "kumamoto-kamiamakusa-amakusa-tsuribori-leisureland": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://turiland.jp/fishpond.shtml",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
    description: "上天草市大矢野町の乗船所から船で1分ほど渡った無人島・権兵島にある海の釣り堀。真鯛やチヌ、ブリ・ハマチ、カンパチ、シマアジ、石鯛、ヒラメなどがウキ釣りで狙える。入場料に加えて1時間から6時間までの時間制で(4時間までは30分刻み)、釣った魚はすべて無料で持ち帰れる。マキ餌や胴付・サビキなどの2本以上の針、ルアー、ウキなしの仕掛けは禁止。貸竿があり手ぶらでも参加できる。休業日は公式カレンダーで確かめたい。",
    notes: ["予約不要(荒天時は問い合わせ)", "釣った魚はすべて無料で持ち帰り可", "トイレの有無は未確認", "釣堀分の子ども料金は未確認"],
  },
  // 阿蘇ファームランド おもしろ釣りランド
  "kumamoto-minamiaso-aso-farmland-omoshiro-tsuri-land": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://asofarmland.co.jp/price#dayuse02",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "小魚釣り 大人(中学生以上) 20分770円(貸し竿付)。持ち帰り 金魚1匹300円・錦鯉500円・大物1,500円(税別)",
    fishingFee: "小魚釣り 大人 20分 770円",
    openingHours: "10:00〜16:00(受付終了15:40)",
    closedDays: "火・水・木曜",
    description: "南阿蘇村の阿蘇ファームランドにある屋内の釣り堀で、店内の水槽で金魚や錦鯉を釣る。釣った魚は水槽に戻すキャッチ&リリースが基本で、釣りの後には福引がある。気に入った魚は有料で持ち帰ることができ、金魚・錦鯉・大物で値段が分かれる。屋内なので天気を気にせず子どもと遊べる。小魚釣りは20分ごとの料金で、貸し竿が付く。火・水・木曜は休み。",
    notes: ["子どもの料金は未確認", "金魚も釣れる(魚種データ未登録)", "キャッチ&リリース。持ち帰りは有料(金魚300円・錦鯉500円・大物1,500円、税別)", "営業期間は未確認", "トイレ・駐車場の有無は未確認(施設内)"],
  },
  // つり池 弁慶(弁慶池)
  "kyoto-ukyo-tsuriike-benkei": {
    verifiedAt: "2026-11-16",
    sourceUrl: "https://ameblo.jp/benkeiike/entry-12846809991.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 大安池へら鮒管理釣り場
  "mie-inabe-daian-herabuna": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://j-hpa.jp/",
    items: ["fee", "hours"],
  },
  // 海上釣り堀 貞丸
  "mie-kihoku-hikimoto-sadamaru": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sadamaru.net/price/price.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 松名瀬フィッシングパーク
  "mie-matsusaka-matsunase-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fishing-park.jp/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "不定休",
    parkingDetail: "100台",
    notes: ["トイレ・休憩室あり", "公式サイトは不定休、公式Instagramの定型文は年中無休。行く日は電話で確認を", "予約は前日20:00までに電話(0598-59-0233 / 080-8261-3292)", "釣った魚は全部持ち帰り可", "営業時間は資料により 8:00〜15:00/17:00、7:00〜16:00 と食い違うので電話で確かめたい", "海上釣り堀ではなく陸上の海水池"],
  },
  // あなたに逢い鯛。釣り堀
  "mie-minamiise-hasamaura-anataniaitai": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://anataniaitai-tsuribori.com/",
    items: ["fee"],
  },
  // つり掘 傳八屋
  "mie-minamiise-hasamaura-denpachiya": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://denpachiya.net/",
    items: ["fee", "hours"],
    feeDetail: "男性(中学生以上)14,500円、女性12,500円、子ども6,000円(2027/1/4から。税込)。GW・年末年始は特別料金。ニコニコデー男女7,000円。貸切は要問合せ",
    fishingFee: "男性 1日 14,500円",
    parkingDetail: "大駐車場あり",
    contactPhone: "0599-64-3232",
    notes: ["2027/1/3までの一般料金は男性14,000円・女性12,000円・子ども5,000円", "営業期間は未確認(通年として掲載)", "定休日は未確認(公式カレンダーに休みの日あり)", "予約は電話 9:00〜16:00(公式カレンダーで募集状況)", "乗合は竿1本のみ、貸切は2本可"],
  },
  // 海上釣り堀 福寿丸
  "mie-minamiise-hasamaura-fukujyumaru": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fukujyumaru.com/guide",
    items: ["fee", "hours"],
    parkingDetail: "無料",
    contactPhone: "0599-64-3122",
    notes: ["定休日は公式に記載が無く未確認", "予約は公式の予約状況ページから(要予約と読める)", "釣った魚はすべて持ち帰り可", "ほかにトラウトサーモン・ハタマス・クエマスも放流"],
  },
  // ハルキチ屋
  "mie-minamiise-hasamaura-harukichiya": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tsuri-harukichiya.com/?page_id=53",
    items: ["fee", "hours"],
  },
  // 釣り公園 佐助屋
  "mie-minamiise-hasamaura-sasukeya": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fishing-sasukeya.com/turibori.php",
    items: ["fee", "hours", "closedDays"],
    openingHours: "釣堀1部 4〜9月 Aコース 6:30〜11:10・Bコース 7:00〜10:00、10〜3月 A 7:00〜11:10・B 7:30〜10:30(平日は変わることあり)",
    closedDays: "平日は不定休(要電話)、1/1",
    parkingDetail: "駐車場あり(大型駐車場)",
    description: "迫間浦の神縄にある釣り公園で、マダイを中心にワラサ・カンパチ・シマアジを放流する海上釣り堀(大物エリアと鯛yaエリア)と、メガフロートから釣る外釣り、海上BBQを備える。外釣りは大人2,000円・子ども1,000円と手ごろで、アオリイカやチヌの釣果も出ている。平日は不定休なので電話で確かめたい。Web予約に対応し水洗トイレもある。",
    notes: ["2部の時間、女性・子どもの釣堀料金、貸し竿の有無は未確認", "電話 釣堀・ショートコース 090-1620-9457、外釣り・BBQ 090-2261-3071", "Web予約あり", "ほかにハタマスも放流。外釣りではアオリイカ・チヌの釣果もある"],
  },
  // はさま浦釣り堀センター
  "mie-minamiise-hasamaura-tsuribori-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.hasamaura.com/syokai/syokai.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "定休日なし、1/1は休業",
    notes: ["2027年からボウズ保証は廃止(公式 2026-12-25)", "予約が必要(電話・メール)", "電話番号は公式で画像のみのため未掲載", "釣った魚はすべて持ち帰り可", "サクラマス・サーモンは期間限定の放流", "姉妹店「あなたに逢い鯛。釣り堀」と同じ番地"],
  },
  // 海上釣り堀 和光
  "mie-minamiise-hasamaura-wako": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fishing-wako.com/%E6%A1%88%E5%86%85%E3%83%BB%E6%96%99%E9%87%91/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "年中無休",
  },
  // 海上釣堀 辨屋
  "mie-minamiise-kureura-benya": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.benya.tv/system/",
    items: ["fee"],
  },
  // 賢島フィッシングパーク 海遊苑
  "mie-shima-ago-kaiyuuen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kaiyuuen.com/marine-fishing-pond/",
    items: ["fee", "hours"],
  },
  // フィッシングパーク トリトン
  "mie-toba-senga-triton": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://toba-triton.com/fishing.html",
    items: ["fee", "hours"],
  },
  // アミューズパーク石巻店(スーパーフィッシング)
  "miyagi-ishinomaki-amusepark-super-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.amipa-ishinomaki.com/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "平日 11:00〜23:00、土日祝 10:00〜23:00",
    closedDays: "年中無休",
    contactPhone: "0225-20-9005",
    notes: ["冬や年末年始は時間が変わることがある", "持ち帰りの可否は未確認", "トイレ・駐車場の有無は未確認"],
  },
  // 花山湖 ワカサギ釣り(花山漁協ドーム船)
  "miyagi-kurihara-hanayamako-wakasagi-dome": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.hanayamagyokyo.com/wakasagi",
    items: ["fee", "hours", "closedDays"],
  },
  // アミューズパーク名取りんくう店(スーパーフィッシング)
  "miyagi-natori-amusepark-rinku-super-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.amipa-natori.com/item/item02.html",
    items: ["fee"],
    feeDetail: "すわり池(コイ) 1時間1,100円・2時間1,650円・フリータイム 平日2,200円、土日祝2,700円(17時以降は2,200円)、延長10分200円。ミニ池(金魚) 1時間1,100円(竿・エサ込み)",
    fishingFee: "すわり池 1時間 1,100円",
    notes: ["ミニ池は金魚・ミニナマズ。ミニ池の金魚は持ち帰り可", "予約不要", "トイレ・駐車場の有無は未確認"],
  },
  // アミューズパーク仙台港店(スーパーフィッシング)
  "miyagi-sendai-amusepark-sendaiko-super-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://amipa-sendai.com/item/item02.html",
    items: ["fee", "hours"],
    feeDetail: "すわり池(コイ) 1時間1,100円・2時間1,650円・フリータイム2,200円(土日祝は17時から)、延長10分200円。ミニ池(金魚) 1時間1,100円(竿・エサ込み)",
    fishingFee: "すわり池 1時間 1,100円",
    openingHours: "平日 12:00〜24:00、土日祝 10:00〜24:00",
    notes: ["ミニ池は金魚・大和金・ミニナマズ", "火水レディースデーあり", "予約不要", "持ち帰りの可否、定休日は未確認", "トイレ・駐車場の有無は未確認"],
  },
  // 志布志湾大黒イルカランド 天然釣堀
  "miyazaki-kushima-irukaland-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://irukaland.com/information",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "入園料 大人(高校生以上)1,500円・小中学生1,000円・未就学児700円。釣り堀は別に竿代と釣った魚の買い取り(金額は未確認)",
    fishingFee: "入園料 大人 1,500円",
    contactPhone: "0987-27-3939",
    description: "串間市高松のテーマパーク「志布志湾大黒イルカランド」の中にある海の魚の釣り堀で、シマアジやマダイが釣れる。入園料と竿代がかかり、釣った魚はすべて買い取る方式。釣り堀が海面のいけすか陸上の池かは未確認。営業は10時から17時(最終入場16時)で、休館日は公式の営業カレンダーで確かめられる。入園料は大人1,500円で、竿代と魚の値段は公式に載っていない。",
    notes: ["入園料は2023年に更新された公式ページの額。竿代と買い取りの金額は未確認", "釣り堀が海面のいけすか陸上の池かは未確認", "営業期間は未確認", "トイレ・駐車場の有無は未確認"],
  },
  // 釣り堀 浜活(ハマカツ)
  "nagasaki-matsuura-mikuriya-hamakatsu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.hamakatu.com/price/",
    items: ["fee", "hours"],
    parkingDetail: "無料",
    notes: ["予約制(電話のみ、受付 月〜土 9〜15時)", "釣り放題・全数持ち帰り可", "アラ(クエ)は2026-07-18から放流", "定休日は未確認", "トイレの有無は未確認"],
  },
  // 海洋釣堀 ジャンボフィッシング村
  "nagasaki-sasebo-shikamachi-jumbo-fishing-mura": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://jumbofishing.jimdofree.com/料金表-1/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "Aコース2時間未満 大人2,200円・小人1,500円(全リリース、持ち帰りは計量買取)、Bコース4時間未満 大人5,500円・小人4,000円、Cコース8時間未満 大人10,000円・小人5,000円。同伴 大人700円・小人400円",
    fishingFee: "大人 4時間未満 5,500円",
  },
  // いやしの郷 釣り堀
  "niigata-nagaoka-iyashinosato-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://iyashinosato8580.web.fc2.com/iyashi_business_hours.html",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "第一70台、第二 約86台",
    notes: ["金魚(玉サバ・鮒金)は対象魚に未掲載。玉サバはサイズにより2〜3匹持ち帰り可", "屋外の鯉池の現状は未確認", "番地は記事の値(地図サイトは寺泊五分一表記)", "電話番号は事業者情報の値", "トイレの有無は未確認"],
  },
  // 新潟ひょうたん池フィッシングコミュニティー
  "niigata-seiro-hyotanike-herabuna": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://niigatahyotanike.wixsite.com/4047",
    items: ["fee", "hours", "closedDays"],
    notes: ["番地は公式で聖籠町蓮潟五百間土居下4047", "例会以外はノーフラシ", "支払いは現金のみ", "トイレの有無は未確認(食堂休憩室あり)", "電話番号は事業者情報の値"],
  },
  // 東大阪釣堀センター
  "osaka-higashiosaka-tsuribori-center": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://www.k1tkd.com/turibori/price.html",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
    notes: ["2027/1/11〜16は大掃除で休業、1/17から通常営業", "トイレの有無は未確認", "前日までのメール予約で300円引き", "金魚もいるが魚種データなし", "持ち帰りは5匹まで", "釣果に応じて金券進呈"],
  },
  // 京阪錦鯉センター ファミリーフィッシング
  "osaka-hirakata-keihan-nishikigoi-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://koibest.com/fishing",
    items: ["fee", "hours", "closedDays"],
    contactPhone: "072-896-1151",
  },
  // 王仁公園新池釣センター
  "osaka-hirakata-wani-shinike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://wanitsuri.wixsite.com/wani-tsuri",
    items: ["fee", "closedDays"],
  },
  // 水藻フィッシングセンター
  "osaka-kaizuka-mizumo-fishing-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.mizumofc.com/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ブラックバス(2027/1/1から) 1日4,000円・午前券3,500円・午後券3,500円・小学生1日2,000円、6〜9月は1日2,500円・午後券2,000円。ヘラブナ 平日1,800円、土日祝1日2,000円・11〜16時1,500円",
    fishingFee: "ブラックバス 1日 4,000円",
    openingHours: "ブラックバス 7:00〜17:00、ヘラブナ 5〜10月 6:00〜16:00・11〜4月 7:00〜16:00",
    notes: ["ブラックバスは2027/1/1に料金を改定。営業時間も同じ日から17:00までに延長", "トイレ・駐車場の有無は未確認"],
  },
  // 小さな釣り堀屋
  "osaka-konohana-chiisana-tsuriboriya": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tiisanaturibori.jimdofree.com/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "月・金曜 12:00〜17:00、土日祝 11:00〜18:00",
    closedDays: "火・水・木曜(貸切のみ・要予約)",
    contactPhone: "080-9600-7215",
    description: "此花区伝法の千鳥橋団地1階のテナントにある屋内の鯉釣り堀。錦鯉も放流され、1時間の鯉釣りには景品が付き、30分のお試しもある。金魚やメダカのすくいもでき、貸切にも対応する。一般営業は月・金曜の昼からと、土日祝の午前11時から。火・水・木曜は貸切だけになる。天気を気にせず子どもと立ち寄れる。",
    notes: ["専用の駐車場はなく、西へ約100mに有料駐車場がある", "この年末年始(12/28〜1/8)は12〜17時", "鯉の持ち帰りは未確認", "UR記事では平日13時からの表記"],
  },
  // 海上釣堀・岬
  "osaka-misaki-fuke-kaijo-tsuribori-misaki": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://www.osaka-misaki.com/guide/",
    items: ["fee", "hours", "closedDays"],
  },
  // 海上釣り堀オーパ!!
  "osaka-misaki-kaijo-tsuribori-opa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tsuribori-opa.com/system.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 観光農園 南楽園(魚釣り)
  "osaka-sakai-nanrakuen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://nanrakuen.jp/",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "約200台、普通車500円",
    contactPhone: "072-298-5037",
    notes: ["農園の付帯施設", "トイレの有無は未確認", "金魚もいるが魚種データなし"],
  },
  // 泉南フィッシング・パーク SAZAN
  "osaka-sennan-sazan-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.sazanfisher.com/price/",
    items: ["fee", "hours"],
    feeDetail: "男性(中学生以上)12,100円、女性・小学生7,700円(税込)。貸切 1筏12名まで121,000円(税込)。ナイター(6〜9月の土日祝)1名6,600円(税別)",
    fishingFee: "男性 1日 12,100円",
    notes: ["定休日・営業期間・トイレの有無は未確認", "ネット予約は一時停止中、電話予約。空きがあれば当日可", "締め無料、下処理は有料", "竿は二本まで", "撒き餌禁止", "見学のみの入場は不可", "入場は小学生以上"],
  },
  // 海上釣堀・田尻
  "osaka-tajiri-kaijo-tsuribori-tajiri": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://www.osaka-tajiri.com/guide/",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "無料、80台(6:00〜14:00)",
    notes: ["トイレあり(女性用もあり)", "住所の番地なし(公式は田尻スカイブリッジ付近を案内)", "〆無料、さばき有料"],
  },
  // 花咲くじっちゃま 釣り堀コーナー
  "saga-miyaki-hanasaku-jitchama-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hanasakuland.jp/pages/27/",
    items: ["fee"],
    feeDetail: "1竿(竿・エサ込み、税込) 1時間1,100円・2時間1,980円・3時間2,860円、延長1時間1,100円",
    fishingFee: "1竿 1時間 1,100円",
    parkingDetail: "約15台",
    notes: ["営業期間は未確認。営業時間・定休日も未確認", "金魚も釣れる(魚データに金魚が無いため鯉のみ掲載)", "釣った鯉・金魚は持ち帰り可。鯉は金魚1匹かメダカ2匹と交換も可", "トイレの有無は未確認"],
  },
  // 自然の森フィッシングリゾート
  "saga-tosu-shizen-no-mori-fishing-resort": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://retreat-place.jp/",
    items: ["fee", "hours", "closedDays"],
  },
  // 釣り堀 南畑R463
  "saitama-fujimi-tsuribori-minamihata-r463": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://turibori463.jimdofree.com",
    items: ["fee"],
    feeDetail: "竿1本(税込) 60分1,000円・90分1,500円・120分2,000円・150分2,500円・180分3,000円。30分体験700円。竿・エサ・付き添い入場は無料",
    fishingFee: "竿1本 60分 1,000円",
    parkingDetail: "無料",
    notes: ["営業時間と定休日は季節で変わる。公式で確認を", "金魚(5〜15cm)・緋鯉も釣れる", "持ち帰り・その場で食べることは不可", "金魚池は3歳〜、大鯉池は6歳〜", "現金のみ", "団体の案内ページあり"],
  },
  // 平松へら鮒センター
  "saitama-hanno-hiramatsu-herabuna-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://www7b.biglobe.ne.jp/~hiramatu/top.html",
    items: ["fee"],
  },
  // つり処 椎の木湖
  "saitama-hanyu-shiinokiko": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://www.shiinokiko.jp/general/eigyo.htm",
    items: ["fee", "hours"],
    openingHours: "5〜8月 5:15〜16:00、3・4・9・10月 5:45〜16:00(9・10月の土日祝は15:30まで)、11〜2月 6:15〜15:30(12・1月の土日祝は15:00まで)",
  },
  // 室内釣り堀 つり大陸
  "saitama-hidaka-tsuritairiku": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tsuritairiku.com/menu/",
    items: ["fee", "hours", "closedDays"],
  },
  // 川島釣り堀
  "saitama-kawajima-kawajima-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kawajimatsuribori.com/qa/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1時間1,300円から。貸し竿200円。土日祝は3歳以上に別途入場料。65歳以上・障がい者は平日割引あり",
    fishingFee: "1時間 1,300円〜",
    parkingDetail: "店の前と第一・第二駐車場",
    description: "川島町伊草にある釣り堀で、屋外と室内の両方の池がある。錦鯉と金魚が中心で、屋外ではヘラブナも釣れ、11月ごろから4月ごろまでは季節限定でニジマスも入る。鯉と金魚は一部有料・数の制限つきで持ち帰れる。キッズスペースやカフェ(K's Cafe)もあり、家族で過ごしやすい。年中無休(年末年始と悪天候を除く)で、平日は11時、土日祝は9時から。料金は1時間1,300円からで、貸し竿は200円。",
    notes: ["料金は公式の「よくある質問」(2024年12月)の額。古い可能性あり", "持ち帰りは1匹100円、20cm以上の鯉は500円", "金魚・ホンモロコ(季節)も釣れる", "鯉・金魚は持ち帰り可(一部有料・数に制限)", "キッズスペース・カフェ(K's Cafe)あり"],
  },
  // つりぼり屋 越谷店
  "saitama-koshigaya-tsuriboriya-koshigaya": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.yunohana.co.jp/turiboriya/pricelist.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 武蔵の池
  "saitama-saitama-nishi-musashi-no-ike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://musasi1703.wixsite.com/musasinoike",
    items: ["fee", "hours", "closedDays"],
  },
  // 智光山公園 前山の池
  "saitama-sayama-chikozan-maeyama-no-ike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.parks.or.jp/chikozan/guide/001/001019.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 戸田市道満へら鮒釣場
  "saitama-toda-doman-herabuna-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.toda-kousha.com/park/saikodoman/fishing/herabuna/",
    items: ["fee", "hours", "closedDays"],
  },
  // 清風池
  "shiga-koka-seifuike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ameblo.jp/seihuike/",
    items: ["fee", "hours", "closedDays"],
    notes: ["年明けは2027/1/2から営業", "公式jimdoサイトは「定休 水曜、会員1,500円・一般2,000円、5〜9月 6:30〜」と記載。2026-11-16のブログ(定休 金曜、会員1,600円・一般2,100円)を採用", "トイレ・駐車場の有無は未確認", "底釣り専門", "竿8尺以上", "エサはウドン・ダンゴ・グルテンのみ", "スレ針のみ、タモ必須、フラシ禁止"],
  },
  // へらぶな釣り水茎
  "shiga-omihachiman-herabuna-tsuri-suikei": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hera-crucian-suikei.wixsite.com/website",
    items: ["fee", "hours", "closedDays"],
  },
  // 筏釣りの東海
  "shizuoka-atami-ajiro-ikadatsuri-tokai": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tokai-ikadatsuri.com/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "釣り放題 竿1本 30分3,600円、1時間5,600円。見学500円(中学生以下無料)。発泡クーラー700円、氷400円、BBQコンロ5,000円",
    fishingFee: "竿1本 30分 3,600円",
    parkingDetail: "30台ほど",
    description: "熱海市の網代港の中に浮かぶ筏で釣る海上釣り堀。生け簀にはマダイ・イサキ・アジ・イシダイ・シマアジ・メジナが入っている。ライフジャケットとエサ、筏までの渡船は無料で、発泡クーラーや氷、BBQコンロも借りられる。営業は7時から15時で不定休、ゴールデンウィークは予約が勧められている。料金は竿1本ごとの時間制。",
    notes: ["ライフジャケット・エサ・渡船は無料", "GW は予約推奨", "年間の営業期間は未確認", "持ち帰り制限・トイレ・貸竿は未確認"],
  },
  // 富士フィッシュセンター 蓼原釣り堀
  "shizuoka-fuji-fuji-fish-center-tadehara": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fujifc.blog.fc2.com/",
    items: ["hours", "closedDays"],
  },
  // 早霧湖(早霧荘)
  "shizuoka-izu-sagiriko": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ameblo.jp/sagiri-hera/",
    verifiedBy: "sns",
    items: ["hours"],
    openingHours: "12〜2月 7:00〜15:30(ほかの月は公式に記載なし)",
    notes: ["定休日と、12〜2月以外の営業時間は未確認", "年末年始も休まず営業", "現在の料金は未確認", "駐車場・トイレの有無は未確認"],
  },
  // 海上つり堀まるや
  "shizuoka-numazu-kaijo-tsuribori-maruya": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://maruya-maruya.com/price",
    items: ["fee", "hours"],
    feeDetail: "通常便 大人13,700円・子ども(小学生以下)6,000円・渡船のみ3,000円、午後便(土日祝) 大人11,200円・子ども6,000円、貸切 1筏111,000円",
    fishingFee: "大人 1日 13,700円",
    openingHours: "受付7:00、出船8:00、釣り8:15〜13:30。午後便(土日祝) 13:30〜16:00",
  },
  // 名草釣堀
  "tochigi-ashikaga-nagusa-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hinata21.com/nagusatsuribori/pond/",
    items: ["fee", "hours", "closedDays"],
  },
  // 古戸中養魚場
  "tochigi-kanuma-kotochu-yougyojo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kotochu.com/tsuri2.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 那須渓流パーク
  "tochigi-nasu-keiryu-park": {
    verifiedAt: "2026-11-17",
    sourceUrl: "https://www.e-nkp.com/fishing/",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "無料",
    notes: ["釣った魚は池に戻せない(全部買い取り)。炭火焼き・唐揚げは加工代別", "キャンプなどの利用者は持ち帰り可", "トイレの有無は未確認"],
  },
  // 那須高原 清流の里
  "tochigi-nasu-seiryu-no-sato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.seiryunosato.com/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "釣った魚 約450円前後(大きさで変わる)。氷1kg 400円、氷付きの箱600円",
    fishingFee: "魚 約450円前後",
    openingHours: "釣り堀 9:00〜15:00",
    description: "那須町高久にある滝のある池の釣り堀で、そば・うどんの店を併設している。ニジマスとイワナを釣り、釣った魚はその場で炭火焼きにして食べる方式。イワナは入荷待ちのことがあるが、ニジマスはふだんどおり釣れる。木曜と元日が定休で、祝日は営業する。釣り堀は9時から15時まで。魚は大きさで値段が変わり、およそ450円前後。家族で気軽にマス釣りを楽しめる場所。",
    notes: ["貸し竿などの料金と営業期間は未確認", "エサは練り餌。竿の持ち込みとリリースは禁止", "公式の料金は更新日の記載がなく、古い可能性あり", "釣り方はエサとみられるが公式に明記なし", "イワナは入荷待ちのことがある", "レンタル・トイレ・駐車場の有無は未確認"],
  },
  // 大滝(お食事処・釣り堀)
  "tochigi-nikko-otaki-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.otaki.co.jp/fishing",
    items: ["hours", "closedDays"],
    closedDays: "水・木曜(営業日は問い合わせ)、12/14〜3/14は休業",
    description: "日光市土呂部にある手打ちそばと川魚料理の食事処に併設した釣り堀で、旧名は栗山つりセンター。自社で育てたブランド鱒「日光紅鱒」を釣り、場内で料理して食べられる。営業は3月15日から12月第2日曜までで、冬は休み。水・木曜が休みで、営業日は問い合わせになる。釣りの料金は公式に載っていないので、出かける前に電話で確かめたい。",
    notes: ["営業は3/15から12月の第2日曜まで。今季は終了", "料金は施設に確認(公式に釣りの料金なし)", "釣り方・ルールは未確認", "日光紅鱒はニジマス系のブランド鱒とされる(公式に種の明記なし)", "レンタル・トイレ・駐車場の有無は未確認"],
  },
  // フィッシングスペース爆釣
  "tochigi-utsunomiya-fishing-space-bakucho": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://www.maroon.dti.ne.jp/bakucho/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "入場料 3時間以内 大人1,000円、同伴の子ども500円。貸竿(エサ付)1,000円",
    fishingFee: "大人 3時間 1,000円",
    openingHours: "9:00〜17:00(土・日曜は12:00から、水曜は13:00まで)",
    closedDays: "土・日曜の午前と水曜の午後は休み。営業は春から初冬まで",
    notes: ["営業は春〜初冬。月ごとの営業期間は未確認", "鯉はキャッチ&リリース。持ち帰りは小魚だけ", "トラウトのルアー・フライは休業中", "トイレ・駐車場の有無は未確認", "電話は公式サイトに記載(問い合わせ 9:00〜18:00)"],
  },
  // 金精川のます池
  "tochigi-yaita-konseigawa-masu-ike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://www.konseigawa.com/%E9%87%A3%E3%82%8A%E5%A0%80/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "9:00〜17:00(11〜3月は16:00まで)",
    notes: ["竿の持ち込みは禁止で、店の竿を無料で使う。釣った魚は全部買い取り(リリース禁止)", "エサ・バケツは受付で無料", "トイレ・駐車場の有無は未確認", "食堂あり"],
  },
  // 海賊の家 海上釣り堀(浜部渡船)
  "tokushima-kaiyo-shishikui-kaizoku-no-ie-kaijo-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.mitoko-hamabe.com/fishing",
    items: ["fee", "hours", "closedDays"],
  },
  // アオアヲビーチランド 釣り堀
  "tokushima-naruto-aoawo-beachland-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.aoawo-naruto.com/pages/48/",
    items: ["fee", "hours", "closedDays"],
  },
  // 釣ってみんでフィッシング(徳島新鮮なっとく市)
  "tokushima-tokushima-tsutte-minde-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.tokushimashinsennattokuichi.com/about-3",
    items: ["fee", "hours", "closedDays"],
  },
  // 森屋荘(鯉と金魚の釣り堀)
  "tokyo-hachioji-moriyaso-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://turibori-moriyaso.com/price.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "コイ 貸し竿セット(エサ付) 1時間1,200円・2時間1,550円・3時間1,900円・4時間2,200円・1日2,900円、竿とエサ持参は各200円引き。延長30分200円。金魚 1時間1,000円(竿・エサ付、3匹まで持ち帰り)",
    fishingFee: "コイ 1時間 1,200円",
    parkingDetail: "25台",
    notes: ["トイレの有無は未確認", "対象魚は鯉と金魚(金魚は魚データ未登録のため一覧に出ない)", "2026-08-24 に臨時休業の告知あり"],
  },
  // 市ヶ谷フィッシュセンター
  "tokyo-shinjuku-ichigaya-fish-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ichigaya-fc.com",
    items: ["fee", "hours"],
    openingHours: "平日 11:00〜18:00、土日祝 9:00〜19:00",
    parkingDetail: "8台",
    description: "市ケ谷駅のそばの外濠沿いにある釣り堀で、鯉の池と、ニジマス・イワナの池、金魚釣りがある。鯉は時間制で持ち帰れない。マスは70分の竿代に釣った魚の買い取りが加わり、釣った魚は全部買い取る。マスは焼いてもらうことも、持ち帰り用に処理してもらうこともできる。竿とエサは料金に含まれ、平日は11時から18時まで、土日祝は9時から19時まで開いている。",
    notes: ["2026年12月から平日は18:00まで(公式)。最終入場は店に確認を", "この年末年始は1/2〜6が9〜16時", "トイレの有無は未確認", "鯉は持ち帰り不可。マスは全数買い取りで、焼き・持ち帰り処理のサービスあり", "金魚釣りあり(金魚は魚データ未登録のため一覧に出ない)", "予約不要", "定休日は未確認"],
  },
  // 寿々木園
  "tokyo-suginami-suzukien": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.suginamigaku.org/2014/10/suzukien.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    openingHours: "8:00〜18:00(冬は日没まで)",
    contactPhone: "03-3398-0607",
    notes: ["子ども料金は未確認", "金魚は3匹まで持ち帰り可、鯉は不可", "金魚釣りが中心(金魚は魚データ未登録のため一覧に出ない)", "現金のみ", "トイレの有無は未確認"],
  },
  // ファミリー釣堀 つりぼり〜の(成田養魚園)
  "toyama-takaoka-tsuribori-no-narita": {
    verifiedAt: "2026-12-30",
    sourceUrl: "http://toyama-narita.net/turibori-no",
    items: ["fee", "hours", "closedDays"],
    openingHours: "屋外ファミリー・アドバンス 9:30〜17:30(土日祝のみ、冬は休業)、ミニ釣り堀 9:30〜17:00(通年)",
    notes: ["屋外は2026/11/3で終了。2027年は4/17(土)に始まる予定", "持ち帰り・トイレ・駐車場の有無は未確認", "金魚・錦鯉も釣れる(金魚は魚種データ未登録)", "ファミリー・ミニは釣具・エサの持ち込み不可。アドバンスは竿持参、スレ針のみ、陸揚げ禁止", "撒き餌禁止", "2026年シーズンに料金改定の告知あり(上の額は公式掲載値)"],
  },
  // 円良田湖
  "tsurutako-herabuna": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://yorii-kanko.jp/tuburatako.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // 隠れ谷池
  "wakayama-hashimoto-kakuredaniike": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.hashimoto.lg.jp/hashimototaikan/taberukau/kisyuherazao/kakuredaniike.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "無料、75台",
    notes: ["2027年3月中旬まで土砂対策の工事中。3/14(日)は貸切で使えない", "持ち帰りは不可と読める(県の観光資料ではキャッチ&リリース)", "施設の旧サイト(2020年まで)のルール: オカメ・生き餌禁止、竿7尺以上、タナ1m以上、例会以外フラシ禁止。現行かは未確認", "施設の旧サイトは住所を清水672とする"],
  },
  // 釣堀紀州
  "wakayama-hirogawa-tsuribori-kishu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.tsuribori-kishu.com/fee/",
    items: ["fee", "hours", "closedDays"],
    contactPhone: "080-6128-9432",
    notes: ["貸し竿は2026/12/1から2,000円", "2027年1月の休みは1・2・5・6・12・19・25・26日", "完全予約制(WEB予約は前日17:00まで、電話受付は15:00〜17:00)。3日前からキャンセル料", "締め・血抜き無料、ウロコ取り有料", "トイレの有無は未確認", "竿数・ルアーの可否などのルールは未確認"],
  },
  // 根来桜台つりセンター
  "wakayama-iwade-negoro-sakuradai": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://negoro-sakuradai.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火曜(祝日は営業)。2027/2/26までは土日祝だけ開く",
    description: "岩出市桜台にある鯉釣り専門の釣り堀。料金は1時間単位の後払いで、つり料金にエサ1個が含まれる。貸竿やたま網、イスは無料で、子ども用の救命胴衣も無料で借りられる。のべ竿とスレ針のみで、リールやルアー、生き餌、パンの浮かし釣りは禁止。土日祝は朝7時、平日は9時から夜7時まで。2027年2月26日までの冬の間は、土日祝だけの営業になる。",
  },
  // 釣堀センター菊水
  "wakayama-kinokawa-tsuribori-kikusui": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://koi3849.wixsite.com/kikusui/blank-cx3a",
    items: ["fee", "hours"],
  },
  // カタタの釣堀
  "wakayama-shirahama-katata-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://toretore.com/tsuri/price.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "年中無休(荒天時は休み)",
  },
  // 雑賀崎シーパーク
  "wakayama-wakayama-saikazaki-seapark": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://saikazaki-seapark.com/about/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "予約制釣堀 受付7:30・釣り8:00〜13:00。ちょい釣り 平日と祝日 受付9:00〜12:00(13:30終了)、土日 受付9:00〜14:00(15:00終了)",
    contactPhone: "090-2068-9311",
    notes: ["貸し竿は2026/12/1から2,000円", "2027年1月の休みは1・2・5・6・12・19・25・26日", "予約制イケスは完全予約制(WEB)。ちょい釣りは予約不要。キャンセル料 3〜2日前50%・前日70%・当日100%", "トイレは店舗とは別管理の公衆トイレ(店舗事務所のトイレは短時間のみ可)", "釣堀以外での釣りは不可。竿数・ルアーの可否は未確認"],
  },
  // 海上釣堀湯浅
  "wakayama-yuasa-kaijo-tsuribori-yuasa": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://yuasa-tsuribori.com/?page_id=44",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日コース 男性11,000円、女性7,500円、子ども(幼児〜小学生)5,500円。渡船料は別に1人500円。貸切 平日44,000円〜、土日祝66,000円〜",
    fishingFee: "男性 1日 11,000円",
    closedDays: "1・2月は休業(2027年)、1/1",
    description: "湯浅港にある海上釣り堀で、1日コースのみの営業。真鯛やヒラマサ、ブリ、シマアジ、カンパチ、石鯛、マハタ、トラフグなど、季節に合わせて多彩な魚が放流される。冷凍エサや活けアジは現地で買え、レンタル竿やタモ・スカリの無料貸出もある。乗船時はライフジャケットを着用し、女性用トイレも備える。料金のほかに渡船料が1人500円かかる。2027年は1月と2月を休み、3月から営業する。",
    notes: ["2027年1月と2月は休業。3月の予約は2/1から受付(公式 2026-11-20)", "電話の受付は平日のみ", "予約は電話・LINE。店からの返信で予約確定", "乗船名簿を全員記入", "放流魚は季節で異なる"],
  },
  // 釣宿場 長者屋敷
  "yamagata-nanyo-choja-yashiki": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://chouja.fishing/day",
    items: ["fee", "hours", "closedDays"],
    closedDays: "木曜(公式の別ページでは不定休)",
    parkingDetail: "無料、30台",
    notes: ["釣りは要予約(電話 9:00〜20:00)", "ニジマスは内臓取り・塩焼きで持ち帰り可(クーラーボックスは持参)", "屋外の冬季営業・子ども料金・レンタルは未確認", "トイレの有無は未確認"],
  },
  // リオスフィッシュパーク
  "yamanashi-fuefuki-rios-fish-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.riosfishpark.com/施設紹介/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火〜金曜(祝日は特別営業の日あり)",
    notes: ["この年末年始は12/28〜1/2が休み", "餌・仕掛けの持ち込み不可", "ミニ池の金魚は持ち帰り可(金魚は対象魚に未掲載)", "錦鯉の持ち帰りは未確認"],
  },
  // フィッシュランド イシハラ(ファミリー釣り堀)
  "yamanashi-kofu-fishland-ishihara": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://fish-pet.com/contents/209.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "年中無休(研修のため年2〜3日の臨時休業あり)",
    parkingDetail: "70台",
    notes: ["持ち込み・撒き餌・手釣りは不可、リリース禁止", "1時間あたり錦鯉(15cm以下)2匹・金魚2匹まで無料で持ち帰り、超過は有料", "釣れないときは1時間200円分の買物券", "室内の金魚釣りもある(金魚は対象魚に未掲載)", "トイレの有無は未確認"],
  },
  // 日進市総合運動公園 プールフィッシング
  "aichi-nisshin-sogo-undokoen-pool-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.nissin-assist.co.jp/sougou/facility/pool-fishing",
    items: ["fee", "hours", "closedDays"],
    closedDays: "期間中、ルアー・フライは毎日営業。エサ釣りは土日祝と冬休み・春休みだけ。4〜11月は休業",
  },
  // 段戸湖ルアー・フライ管理釣り場
  "aichi-shitara-dandoko-lure-fly": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.kankoshitara.jp/experience/detail/9/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    openingHours: "8:00〜16:00",
    closedDays: "休業中(2027/1/1から2028年秋ごろまで工事)",
    description: "設楽町田峯の段戸湖にあるルアー・フライ専用の管理釣り場。2027年1月1日から2028年秋ごろまでは、工事のため休業する。例年は3月中旬から12月中旬まで開かれる。ニジマスのほかイワナやアマゴも狙える。料金は2025年3月に改定され、中学生以下は割安、正午以降は1,000円引きになる。ソフトルアーや生き餌、集魚剤は使えず、持ち帰りは大物2尾・小物3尾まで。問い合わせ先は設楽町観光協会。",
    notes: ["2027/1/1〜2028年秋ごろ(予定)は、施設の工事で釣り場を使えない(設楽町観光協会)", "トイレ・駐車場・レンタルの有無は未確認"],
  },
  // とよねランドオートキャンプ村 にじます釣り堀
  "aichi-toyone-toyoneland-nijimasu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://toyoneland.com/?p=1512",
    items: ["closedDays"],
    closedDays: "休業中(2026/9/1で終了。2027年4月の再開を目指しているが未確定)",
    description: "豊根村坂宇場のとよねランドオートキャンプ村にあるニジマスの釣り堀。キャンプ場の施設で、季節を限って営業している。2026年は水温が上がったため9月1日で営業を終えており、今季はもう釣れない。2027年4月の再開を目指しているが、まだ決まっていない。料金も公式に載っていないので、出かける前に問い合わせたい。",
    notes: ["水温の上昇でニジマスの育ちが変わり、2027年4月の再開はまだ決まっていない(公式)", "料金・営業時間は未確認", "釣り方(エサ/ルアー)は未確認", "トイレ・駐車場・レンタルの有無は未確認"],
  },
  // 野原川観光センター
  "aichi-toyota-noharagawa-kanko-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://karen-shimoyama.jp/play/detail/724/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "1〜3月は休業(2026年のマス釣りは4/12から)",
    parkingDetail: "駐車場あり(各釣場にもあり)",
  },
  // 天下森ふれあい農園 釣り堀
  "akita-yokote-tengamori-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.yokote.lg.jp/shisetsu/1001528/1002609.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日・土曜(予約のある日は営業)、11〜4月は休業",
  },
  // 相馬川藍内地区特設釣り場(岩木川漁協)
  "aomori-hirosaki-somagawa-aiuchi-tokusetsu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://iwakigawagk.com/cr/",
    items: ["fee", "hours"],
  },
  // つりぼり鈍川VILLAGE
  "ehime-imabari-tsuribori-nibukawa-village": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kondooon.wixsite.com/nibukawavillage",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(夏は不定期に営業)、1・2月は休業(冬季休業中。3月頃に再開予定)",
  },
  // 安森洞そうめん流し ニジマス釣り堀
  "ehime-kihoku-yasumorido-nijimasu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.iyokannet.jp/event/709",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
    closedDays: "季節営業(7月上旬〜8/31)、9〜6月は休業。悪天候時は臨時休業",
  },
  // 久万高原ふるさと旅行村 川魚の釣り堀
  "ehime-kumakogen-furusato-ryokomura-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://furusato-family.com/fee/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "9:00〜16:30",
    notes: ["公式の釣り堀ページだけ16:00までとあり、新しい料金ページは16:30", "予約不可(当日受付のみ)。事務所の電話受付 8:00〜17:00", "リリース不可", "定休日・トイレ・駐車場は未確認(キャンプ場併設)"],
  },
  // 平家谷そうめん流し ニジマス釣り
  "ehime-yawatahama-heikedani-nijimasu-tsuri": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.yawatahama.ehime.jp/doc/2022060100030/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "季節営業(4/29〜8/31。5/7〜6/30は土日のみ)、9〜3月は休業",
    parkingDetail: "無料、50〜60台",
    notes: ["貸し竿・トイレの有無、ルールは未確認", "料金は600円と500円の記載があり食い違い", "2026年に臨時休業の告知あり(市ページ)", "電話は平家谷売店(営業期間中、団体予約)"],
  },
  // フィッシングよこくら
  "fukui-katsuyama-fishing-yokokura": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://katsuyama-navi.jp/spot/6601.html",
    verifiedBy: "municipal",
    items: ["hours"],
  },
  // 白糸の滝 ふれあいの里 やまめ釣り
  "fukuoka-itoshima-shiraitonotaki-yamame": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://shiraitonotaki.jp/fishing/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "11/1〜4/28は休業(期間中は台風などの臨時休業あり)",
    parkingDetail: "無料、約200台(今は工事中で利用不可)",
    notes: ["白糸の滝の駐車場は工事中で利用不可(公式)。終わる日は未発表", "トイレの有無は未確認", "リリース禁止", "釣った魚は1匹200円で塩焼きと交換可", "予約不可(ふれあいの里で直接申込み)", "子ども料金の区別はなし"],
  },
  // やまめの里 エノハ荘
  "fukuoka-yame-hoshino-yamame-no-sato-enohaso": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hoshinomura-enoha.com/tsuri.htm",
    items: ["fee", "hours", "closedDays"],
    openingHours: "11:00〜16:00(5月の連休・お盆・8月末までの土日は10:00から)",
    closedDays: "平日(夏休みは要予約で営業)、11〜2月は休業",
  },
  // 秘境杣の里渓流公園 渓流釣り体験
  "fukuoka-yame-yabe-somanosato-keiryu": {
    verifiedAt: "2026-11-28",
    sourceUrl: "https://www.crossroadfukuoka.jp/spot/12840",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
    closedDays: "平日(夏休みは火曜だけ休み)、11〜3月は休業",
  },
  // 檜枝岐魚苑
  "fukushima-hinoemata-gyoen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.oze-info.jp/ozh_shop/hinoematagyoen/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(夏休みは毎日営業)、10/13〜4/24は休業",
  },
  // アクアマリンいなわしろカワセミ水族館 釣り体験コーナー
  "fukushima-inawashiro-kawasemi-aquarium-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.aquamarine.or.jp/kawasemi/permanent-exhibition/challenge-fishing/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "受付 9:30〜15:30(16:00終了)",
    closedDays: "季節営業(4月下旬〜10/31)、11〜3月は休業",
    contactPhone: "0242-72-1135",
    notes: ["持ち帰りは保冷バッグ200円・保冷剤100円が必要", "定休日・駐車場・トイレの有無は未確認"],
  },
  // 渓流釣り堀 ぼん天
  "fukushima-inawashiro-keiryu-tsuribori-bonten": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.bandaisan.or.jp/fun/bonten/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "定休日の記載なし、12〜3月は休業(11月下旬〜4月上旬は冬季休業)",
  },
  // いわなの郷 釣り堀
  "fukushima-kawauchi-iwananosato-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://a-kawauchi.com/iwana",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜、12〜2月は休業(3月中旬まで冬季休業)",
    parkingDetail: "普通車150台",
    notes: ["トイレの有無は未確認", "釣り堀そのものの今季営業の告知は未確認(釣り堀ページは常設の案内)", "リリース不可。配送も電話で対応(電話 9:00〜15:00、水曜休)"],
  },
  // 裏磐梯フォレストスプリングス
  "fukushima-kitashiobara-urabandai-forest-springs": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://urabandai.forest-springs.com/hour.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜、12/1〜3/31は休業(2027年は4/1から予定)",
    notes: ["フライの可否は未確認", "駐車場・トイレの有無は未確認", "座標は大字の中心で、数kmずれる可能性あり"],
  },
  // あいづフィッシングエリア
  "fukushima-minamiaizu-aizu-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://aizufishing.jp/annai.html",
    items: ["fee", "hours", "closedDays"],
    notes: ["2026年12月末も雪の中で営業(公式ブログ)", "要事前予約(coubic)。電話番号は公式に記載なし(aizufishing@gmail.com)", "40cm未満または1kg以下 1匹無料、40cm以上は目方買い取り(2kg未満 300円/100g、2kg以上 400円/100g)", "公式の住所表記は旧町名「田島町」のまま", "駐車場・トイレの有無は未確認"],
  },
  // 東北釣堀苑
  "fukushima-shimogo-tohoku-tsuribori-en": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.iwana.ne.jp/turi.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "持ち帰り 100g 450円、炭火焼き 100g 500円、素揚げは炭火焼き料金+1尾100円(竿・エサ・入園料込み、時間制限なし)",
    fishingFee: "持ち帰り 100g 450円",
    closedDays: "平日は不定休、12〜2月は休業(3月中旬〜末ごろに再開)",
    parkingDetail: "無料",
    description: "下郷町枝松にある、湧き水で卵から育てたイワナを釣らせる釣り堀で、「幻の岩魚」をうたう。炭火焼きや素揚げを出す食事処もある。12月から3月は休業する。魚は重さで払い、竿とエサ代も含まれる。天候などで営業を調整することがあるので、事前に確認したい。",
    notes: ["料金は更新日の分からない公式ページの額。古い可能性あり", "トイレの有無は未確認", "2026年は11/29まで営業予定(公式X)"],
  },
  // いわなの里
  "fukushima-tadami-iwana-no-sato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://www.iwananosato.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "期間中無休(大雨で臨時休業)、12〜4月は休業(2027年は5/1から)",
    parkingDetail: "無料",
    notes: ["トイレあり", "炭火焼 +250円、唐揚げ +170円、活き造り +1,200円、内臓取り 30円/匹", "生の持ち帰りは内臓取り。発泡箱・氷は持参", "番地の位置は未確認(座標は大字の中心)"],
  },
  // エンゼルレイク・フィッシングエリア
  "fukushima-tenei-angel-lake-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ang-sk.com/pdf/fishingrates.pdf",
    items: ["fee", "hours", "closedDays"],
    closedDays: "定休日の記載なし。冬も営業(凍結などで釣りができない日あり)",
    description: "天栄村羽鳥のリゾート「エンゼルフォレスト白河高原」の中にある、湖のような大池と子ども向けエリアを持つルアー・フライの釣り場。幻の魚とされるイトウがいるのが特徴。リリースの券と、50cm未満を3尾まで持ち帰れる券がある。冬も営業するが、凍ると釣り場が狭くなる。チケットは総合フロントで買う。ちょい釣りセットの貸し出しもある。",
    notes: ["2026/12/4〜2027/2/28は冬季営業(公式ブログ)。凍ると釣り場が狭くなる", "旧名 羽鳥湖高原レジーナの森 → エンゼルフォレスト那須白河。旧公式URL ang-f-ns.com は無関係サイトへ転送されるため使わない", "トイレ・駐車場はリゾート施設(詳細は未確認)"],
  },
  // 清流長良川あゆパーク
  "gifu-gujo-nagaragawa-ayu-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ayupark.jp/?page_id=8813",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "マスの釣り体験 体験料500円(竿・エサ付き、30分)+魚代1匹600円、エサ追加200円。あゆのつかみどり 体験料500円+魚代1匹600円(串・塩・炭代込み)",
    fishingFee: "体験料500円+魚1匹600円",
    closedDays: "平日(夏休みは火曜だけ休み)、11〜3月は休業(2027年は4月末に再開予定)",
  },
  // 白根魚苑
  "gunma-katashina-shirane-gyoen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.shiranegyoen.com/fishing/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "期間中無休、12〜3月は休業(4月下旬〜11月中旬に営業)",
    parkingDetail: "無料、約100台",
    description: "片品村東小川、尾瀬や丸沼へ向かう道沿いにあるマスの釣り堀。4月下旬から11月中旬まで、期間中は休まず営業し、冬は休む。基本料にエサ・バケツ・竿1本と約800g分の魚が含まれ、超えた分は100gごとに払う。ニジマスのほかヤマメやオショロコマもいて、塩焼きにもしてもらえる。ニジマスのつかみ取り体験や団体コースもある。",
    notes: ["ルール・トイレは未確認", "オショロコマもいる(魚の項目には含めていない)", "団体(約20名〜、要予約)コースあり", "今季の正確な開始・終了日は未確認"],
  },
  // 川魚グルメ館くるま
  "gunma-shibukawa-kawazakana-gurumekan-kuruma": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kawazakanagurumekan-kuruma.com/fishing.html",
    items: ["fee", "closedDays"],
    closedDays: "季節営業(3月上旬〜中旬に再開し、12月中旬頃まで)、1・2月は休業",
    description: "渋川市赤城町溝呂木にある湧水の釣り堀で、川魚料理の食事処を併設している。営業は春から12月中旬頃までで、2027年は3月上旬から中旬頃に再開する予定。貸竿とエサで釣った魚を1匹ずつ買う方式と、竿とエサ込みの1時間釣りがある。今季の魚はニジマスだが、育ち具合や販売の状況で種類が変わる。つかみ取りもあり、活魚や塩焼きのテイクアウトも予約できる。",
    notes: ["2027年の営業時間と定休日は2月中旬以降に公式で案内。掲載の時間は2026年秋のもの", "生育や販売の状況で魚の種類が変わる(公式)", "予約は来店3日前まで電話", "団体予約日は時間釣り不可", "トイレ・駐車場の有無は未確認"],
  },
  // バラギ湖フィッシング
  "gunma-tsumagoi-baragiko-fishing": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://camp.muji.com/tsumagoi/activity/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "季節営業(4月下旬〜11月上旬)、12〜3月は休業。氷上わかさぎ釣りは2027/1/23〜2/28の予定",
    description: "嬬恋村のバラギ高原にある無印良品カンパーニャ嬬恋キャンプ場が運営する釣り場。バラギ湖ではフライ・ルアー・エサでレインボートラウトを狙え、竿とエサ付きのえさ釣り専用池もある。湖は小学生以上で保護者同伴、キャッチ&リリースが基本だがキープもできる。釣りは4月下旬から11月上旬までで、冬は氷が張ると氷上わかさぎ釣りが開かれる。受付はボートハウスで、予約はいらない。",
    notes: ["氷上わかさぎ釣り 1人1日990円、釣りセット1,980円(2027/1/23〜2/28の予定。天候と氷で変わる)", "トイレは簡易水洗", "予約不要"],
  },
  // 渓流茶園
  "hiroshima-akiota-keiryu-chaen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tsuribori191.com/?menu=fishing",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "竿・エサセット 平日(月・火)1,000円、土日祝1,500円、GW・お盆・秋の行楽時2,000円。追加エサ200円、釣った魚 1匹400円(全て買い取り)",
    fishingFee: "竿・エサセット 平日 1,000円",
    closedDays: "水・木・金曜(祝日は営業)、12〜3月は休業(2027年は4月中旬に再開予定)",
    parkingDetail: "無料、60台",
    description: "安芸太田町の山あいにあるヤマメの釣り堀。竿とエサのセットを借りて釣り、釣ったヤマメは1匹400円で全て買い取り、塩焼きや唐揚げ、刺身にしてもらえる。営業は4月中旬から11月下旬までで、2026年は11月23日が今季最後の営業日。水・木・金は休み。駐車場は60台と広い。",
    notes: ["予約不要。竿を持ち込んでも料金は同じ", "持ち帰りの可否は未確認。水洗トイレあり", "2026年は11/23が今季最終営業", "住所は公式の表記(安芸太田町観光協会は「柴木1729」と記載)"],
  },
  // しぃちゃんの森
  "hiroshima-higashihiroshima-shiichan-no-mori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.shinseifarm.com/info002.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 仁世宇園(ニセウ園)
  "hokkaido-biratori-niseuen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://niseuen.com/%e3%81%94%e5%88%a9%e7%94%a8%e6%96%99%e9%87%91/",
    items: ["fee", "closedDays"],
    feeDetail: "貸し竿1本100円(時間制限なし)+魚代 100g 380円",
    fishingFee: "貸し竿100円+魚100g 380円",
    notes: ["2027年は4/1から営業(公式)", "2026年は4/1開始、11/30が今季最終", "トイレ・駐車場の有無は未確認", "犬同伴可"],
  },
  // Shimamatsu River Territory 10pound(テンパウンド)
  "hokkaido-eniwa-10pound": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://10pound.c.ooco.jp/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "4月中旬〜9月 平日9:00〜16:00・土日祝6:00〜16:00、10〜12月 9:00〜16:00(10月の土日祝は6:00〜17:00)。最終受付14:00",
  },
  // 大雪つりぼり
  "hokkaido-kamikawa-taisetsu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://taisetsu.jp/turi.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水・木曜(祝日・繁忙期は営業)、12〜3月は休業(11月上旬〜4月中旬は釣りの休み)",
    parkingDetail: "無料、約30台",
  },
  // ニセコサーモン釣場
  "hokkaido-niseko-salmon-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://niseko-fine.com/fishingpond.html",
    items: ["fee", "hours", "closedDays"],
    openingHours: "9:00〜最終受付15:30(天候などで変わる)",
    closedDays: "季節営業(4月下旬〜10月下旬)、12〜3月は休業",
  },
  // 藍鱗(あいりん)
  "hokkaido-sapporo-airin": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://airin-1.jimdosite.com/%E6%96%99%E9%87%91%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "不定休(GW・祝日・夏休みは無休)。エサ釣りは4月中頃まで冬の休み",
    notes: ["営業時間は月ごとに変わる(公式の10月分を掲載)", "2026年の営業は終了。来期は4月中頃から再開予定", "ルアー・フライのC&R池は池が凍結しない限り年中", "C&R池で持ち帰る場合は目方精算。活魚の持ち帰りは酸素パック別料金", "電話 070-7586-9029 もあり", "ザリガニ釣り・エビすくい(夏)、キャンプ場、食事処あり"],
  },
  // ファミリーパークさらべつ
  "hokkaido-sarabetsu-family-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.sarabetsu.jp/sightseeing/shisetsu/family_park/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    openingHours: "4〜10月 8:00〜18:00、11〜3月 8:00〜16:00",
    closedDays: "木曜(祝日は営業)。ルアー・フライ池は4月上旬まで冬の休み",
  },
  // グレートフィッシング然別湖
  "hokkaido-shikaoi-great-fishing-shikaribetsuko": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.shikaribetsu.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "解禁期間だけ営業(2026年は5/27〜6/28と9/18〜10/4)、11〜4月は休業",
    notes: ["2027年の日程は2月上旬に発表予定(公式)", "2026年度は第1期 5/27〜6/28、第2期 9/18〜10/4 で終了。2027年は告知待ち", "1日定員50人、予約制(ネットの予約カレンダー、前日・当日は電話)", "小中学生は保護者同伴で無料", "対象魚にミヤベイワナ(全数リリース)", "トイレ・駐車場の有無は未確認"],
  },
  // 神崎農村公園 ヨーデルの森 つりぼり
  "hyogo-kamikawa-yodel-no-mori": {
    verifiedAt: "2026-12-30",
    sourceUrl: "https://yodel-forest.jp/play",
    items: ["fee", "hours", "closedDays"],
    openingHours: "釣りの最終受付 16:00(12〜2月は15:00)",
    closedDays: "平日(釣りは土日祝だけ。春休みは平日も)、1・2月は休業",
    parkingDetail: "乗用車800台",
    description: "神河町の神崎農村公園ヨーデルの森にある、自然の小川から水を引いた深さ20〜30cmほどの浅い池のつりぼり。竿を借り、ニジマスを1匹ごとの料金で釣る。釣った魚はリリースせず、炭火で焼いて食べるのがこの施設の楽しみ方。入園料は別にかかる。釣りは春と秋の土日祝が中心で、1〜2月は休む。",
    notes: ["釣りは3月上旬〜6月下旬と10月上旬〜12月下旬(公式)。同じ公式の表では3月上旬〜12月下旬とあり、夏は電話で確認を", "園の休みは水曜(12〜2月は平日)", "トイレの有無は未確認", "リリース禁止(釣った魚は炭火で焼いて食べる)"],
  },
  // あゆ公園 釣れマスつり場
  "hyogo-yabu-ayu-park-tsuremasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ayupark.com/fishing",
    items: ["fee", "hours", "closedDays"],
    closedDays: "期間中は不定休(2026年は4/17〜6/21と10/3〜10/25に営業)、11〜3月は休業",
    description: "養父市大屋町のあゆ公園にあるニジマスのつり場。入園は無料で、1竿4匹までの料金で釣り、5匹目からは1匹ずつ追加になる。キャッチ&リリースはできない。営業は春と秋の期間限定で、2026年は4〜6月と10月に開かれ、水温の高い夏は毎年休む。今季の営業は終わっており、次は春の予定。",
  },
  // まきばの釣り堀(安比の森 釣り堀)
  "iwate-hachimantai-appi-makiba-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.appi.co.jp/activity/makiba-fishing-pond/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(夏休みは毎日営業)、10〜3月は休業(2026年は4/29〜9/23に営業)",
  },
  // 奥中山高原つりぼり(西岳養魚場釣り堀)
  "iwate-ichinohe-okunakayama-kogen-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.okunakayamakogen.jp/green-season/fishing/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(土日祝のみ営業)、12〜3月は休業(2026年は4/11〜11/8に営業)",
  },
  // 龍泉洞清水川渓流釣り(小本川漁協)
  "iwate-iwaizumi-ryusendo-shimizugawa-keiryu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://iwaizumi-kankou.jp/news/2026fishing/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "期間中は無休(荒天・増水で中止あり)、10〜3月は休業(2026年は4/29〜9/30に営業)",
    parkingDetail: "町営の龍泉洞駐車場",
    notes: ["持ち帰りは1人1.5kgまで。600gごとに1,000円の追加(令和8年のチラシ)", "竿の持ち込みは禁止(ルアーは可)", "トイレの有無は未確認", "区間は清水川 1,037m", "予約不要", "公式に放流魚種の記載がなく、魚種は報道・来訪記による"],
  },
  // 衣川ふるさと自然塾 イワナ釣り
  "iwate-oshu-koromogawa-shizenjuku-iwana": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.oshu.iwate.jp/kanko/osusume/1/2/212.html",
    verifiedBy: "municipal",
    items: ["closedDays"],
    closedDays: "季節営業(4月下旬〜10/31)、11〜3月は休業",
    parkingDetail: "50台",
    notes: ["来季は2027年4月下旬に再開予定(奥州市)", "人数・匹数が多い場合は事前連絡。つかみ取りは1週間前までに電話予約", "令和8年度の料金は未確認", "キャンプ場の付帯施設(トイレ・駐車場あり)", "貸竿の有無は未確認"],
  },
  // たかむろ水光園 釣り堀(遠野池)
  "iwate-tono-takamuro-suikoen-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.tono-suikouen.jp/fishing/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(GW・お盆は営業)、11〜3月は休業(4月下旬〜10月中旬に営業)",
  },
  // 奥花瀬ニジマス釣場
  "kagoshima-kinkocho-okuhanaze-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://okuhanaze.com/釣場のご案内/営業案内",
    items: ["fee", "hours", "closedDays"],
    closedDays: "期間中は無休(悪天候時は休業)、11/4〜3/31は休業",
    notes: ["予約は不要", "4月〜11月3日の季節営業。2026年の営業は11月3日で終了", "釣竿の持ち込み不可(グループ内での竿の貸し借りは可)。営業時間内は釣りの時間制限なし", "県観光サイトが「渓流釣り場」と記載。池か川区間かの図面は未確認"],
  },
  // みのげマス釣りセンター
  "kanagawa-hadano-minoge-masu-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://minogemasu.sakura.ne.jp/price.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "12〜2月は休業(2027年は3月から)",
    notes: ["予約不可、現金のみ", "持ち帰り用の調理は無料", "定休日・トイレ・駐車場は未確認"],
  },
  // 清川リバーランド(釣り堀)
  "kanagawa-kiyokawa-riverland-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://k-riverland.jp/price/fish/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "土日祝・夏休み 9:00〜17:00、平日と3月 9:00〜16:00(釣りの受付は終了1時間前まで)",
    notes: ["営業は3月上旬〜11月。時間は日帰りBBQの案内による", "別に管理料金 大人600円・子ども(3歳以上)500円", "トイレ・駐車場の有無は未確認", "子ども料金の区別なし。釣りは予約不要、日帰りBBQは電話予約", "座標は清川村煤ヶ谷の大字中心(番地不明)"],
  },
  // 西丹沢渓流釣場
  "kanagawa-yamakita-nishitanzawa-keiryu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ashigara-local.jp/introduce/nishitanzawa",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // 乙味渓流荘
  "kyoto-ayabe-otomi-keiryuso": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ayabe-kankou.net/spot/otomikeiryuso/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    openingHours: "予約制(予約のときに希望時間を伝える)",
    closedDays: "水曜、ほかに不定休、12〜2月は休業(冬は休み)",
    parkingDetail: "駐車場あり",
    notes: ["冬の休みの月は公式に記載なし。11月から休む年もあるため電話で確認を", "2024年3月から予約制", "型(池か川区間か)は公式で不明のため river", "「マス」も釣れるとあるが種名不明", "トイレの有無は未確認", "釣った魚は買い取り"],
  },
  // 佐々里Fly&Lure特別区
  "kyoto-nantan-miyama-sasari-fly-lure-tokubetsuku": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://sasari.net/",
    items: ["closedDays"],
    closedDays: "季節営業(3/15〜9/30)、10/1〜3/14は休業(禁漁)",
    notes: ["料金は公式サイトの文字では確かめられなかった", "連絡先は喫茶スペースウッド内", "フック等の細かいレギュレーションは未確認", "トイレ・駐車場の有無は未確認"],
  },
  // 杉波谷川特別区(美山漁協)
  "kyoto-nantan-miyama-suginamidanigawa-tokubetsuku": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://miyama-gyokyou.jp/?page_id=83",
    items: ["fee", "hours", "closedDays"],
    openingHours: "夜明け〜日没(漁協の規則)",
    closedDays: "季節営業(3月下旬〜5月上旬。2026年は3/22〜5/10)、6〜2月は休業",
  },
  // 奥伊勢フォレストピア 釣り堀
  "mie-odai-okuise-forestpia-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://okuiseforestpia.com/news/1827.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日・土曜(お盆は営業)、12〜2月は3日前までの予約制",
    description: "大台町の宿泊施設、奥伊勢フォレストピアの中にあるニジマスの釣り池。竿・エサ・バケツを300円で借り、釣ったニジマスは1匹500円で必ず買い取る。焼き台も借りられ、その場で焼いて食べられる。営業は3月20日から11月30日までの日曜・祝日が中心で、夏休みとお盆は営業日が増える。12月から3月中旬は3日前までの予約制になる。営業日以外でも3日前までに予約すれば1名から利用できる。",
    notes: ["施設全体は2027/1/13〜28がメンテナンス休館(公式)", "季節営業。2026年は11月30日まで", "営業日以外も3日前までに予約すれば1名から可", "トイレ・駐車場の有無は未確認"],
  },
  // 釜房渓流つり
  "miyagi-kawasaki-kamafusa-keiryu-tsuri": {
    verifiedAt: "2026-12-31",
    sourceUrl: "http://www.kamafusa-tsuri.com/main/2.html",
    items: ["fee", "hours", "closedDays"],
    notes: ["鳥の被害で営業時間が変わっている。行く前に電話で確認を(公式)", "住所は公式サイトに文字情報がなく、テレビ紹介の表記", "えさ釣りの魚を囲炉裏で焼く場合1匹200円。調理・焼き魚は要予約", "エビ釣り 1時間1,200円(竿・エサ込み、3匹まで)", "5月連休・お盆は電話予約優先。芋煮会・BBQ場所は要予約", "トイレ・駐車場の有無は未確認"],
  },
  // Fishing & Farm Haruna 遥菜養鱒場
  "miyagi-kurihara-haruna-yousonjo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://867.my.canva.site/harunayousonjyou-",
    items: ["fee", "hours"],
    feeDetail: "時間釣り 1時間 大人1,800円・小人1,500円、2時間 大人2,800円・小人2,500円。貸し竿200円、練り餌100円、塩焼き1匹300円。釣った魚は無料で持ち帰り",
    fishingFee: "大人 1時間 1,800円",
    description: "栗原市一迫にある養鱒場が2025年4月に始めた釣り堀で、カフェを併設している。養鱒場で育てたニジマス・イワナ・ヤマメが自慢の魚。エサ釣り専門の釣り堀として紹介されており、料金は時間制で、釣った魚は無料で持ち帰れる。釣り場が池か流れかは公式で確かめられていないため、営業日とあわせて来場前に問い合わせたい。",
    notes: ["2025-04-26 釣り堀オープン", "営業期間は未確認(冬季休業・土日中心との二次情報あり)", "定休日は未確認", "エサ釣り専門(個人ブログ)", "型(池か流れか)は公式で確認できず", "トイレ・駐車場の有無は未確認"],
  },
  // 堺養魚場(堺養魚直売つりぼり)
  "miyagi-zao-sakai-yougyojo-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.zao-machi.com/outdoor/126.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // 青木屋(お食事処・釣り堀)
  "nagano-achi-aokiya-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://aokiya.nagano.jp/fishing",
    items: ["fee", "hours", "closedDays"],
    closedDays: "季節営業(3/13〜11/30。臨時休業あり)、12/1〜3/12は休業",
  },
  // リフレッシュパークあおき
  "nagano-aoki-refresh-park-aoki": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://jforest.jp/pages/65/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜(7・8月は無休)、12〜3月は休業(2026年は4/18〜11/3に営業)",
    parkingDetail: "駐車場あり",
    notes: ["渓流釣りは9/30まで。エサ釣りだけで、疑似餌は禁止", "トイレの有無は未確認", "釣った魚は全量買い取り", "釣り堀(池)の料金は未確認", "番地は村公式では1273", "渓流と釣り堀の型は公式で明確でない"],
  },
  // 白馬八方ニレ池フィッシングセンター
  "nagano-hakuba-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.nireike.com/eigyouannai.htm",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー・フライ 一般 1日4,900円・5時間3,800円・3時間3,100円・2時間2,300円、女性・中学生以下 1日4,400円・5時間3,300円・3時間2,600円・2時間1,800円。エサ釣り 竿1本1,500円+魚100g 200円(全て買い取り)",
    fishingFee: "ルアー・フライ 1日 4,900円",
    openingHours: "4〜9月 7:00〜18:00、10月から 7:00〜17:00頃",
    closedDays: "季節営業(4/1頃〜12月中旬頃。エサ釣りは4/25頃〜10/10頃)、1〜3月は休業",
    description: "長野県白馬村北城、八方尾根のふもとにある池の管理釣り場。ルアー・フライのエリアとエサ釣りのエリアがあり、ニジマスやサクラマスを狙える。ルアー・フライは時間券で、券ごとに持ち帰れる尾数が決まっている。エサ釣りの魚はすべて100g単位の買い取り。営業は4月から12月中旬頃までで、冬は休む。北アルプスを望む白馬の観光と合わせて、家族連れでも気軽に立ち寄れる。営業日は公式サイトのスケジュールで確かめたい。",
    notes: ["ルアー・フライは持ち帰り1日券5尾まで(5時間3尾、3時間2尾、2時間1尾)。超えた分は100g 200円", "ルアー・フライのエリアに入れるのは券を買った人だけ", "ルアー・フライのレンタルセット 各1,650円"],
  },
  // 平谷湖フィッシングスポット
  "nagano-hirayako-fishing-spot": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hirayako.com/price.php",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー等 大人 平日1日5,000円・半日4,300円、土日祝1日5,500円・半日4,800円(シニア・女性・中高生・小学生の割引あり)。エサ釣り 入場300円+釣具300円+魚1匹500円",
    fishingFee: "大人 平日 1日 5,000円",
    openingHours: "7:00〜17:00(エサ釣りは9:00〜15:00、最終受付14:00)",
    closedDays: "水曜(GW・お盆は営業)、12/24〜3/31は休業(4月上旬に再開)",
  },
  // 釣り堀 やまめ荘
  "nagano-kiso-tsuribori-yamameso": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://yamameso-kiso.com/concept.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "入場料(竿) 1本200円、エサ(いくら)300円、魚は重さで変動(1匹80〜120gくらい。税込)",
    fishingFee: "入場料(竿) 1本 200円",
    closedDays: "水曜、12〜3月は休業(2026年は11/23で終了)",
    description: "木曽町開田高原西野の宿が営む釣り堀で、西野川から水を引いた流れの中でイワナを釣る。竿とエサを別々に買い、魚は重さで払う。2026年9月の水害で釣り堀の橋が通れなくなった時期があり、イクラが品切れでエサの持参を呼びかけた告知もあった。今季は11月23日が最終営業日で、その後は冬の休みに入る。",
    notes: ["開田高原の公式サイトでは第2・第4水曜が休み", "2026年は11月23日が最終営業", "2026年9月9日の水害で釣り堀の橋が通行止め(9/20告知)", "営業開始月は未確認", "駐車場・トイレの有無は未確認"],
  },
  // 松井農園 つりぼり
  "nagano-komoro-matsui-farm-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.matsui-farm.co.jp/tsuri.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "季節営業(4月下旬〜12月上旬)、1〜3月は休業",
    parkingDetail: "無料、100台",
    description: "小諸市の果樹園が営む釣り堀で、ニジマス池4面と鯉の池がある。料金は30分か1時間の時間制で、エサは別に買う。釣ったニジマスは持ち帰れ、下処理や炭火焼もしてもらえる。釣り堀の営業は4月下旬から12月上旬までで、2026年度は4月1日から園が開いている。",
    notes: ["子ども料金・トイレは未確認。竿とバケツは無料で借りられる", "ニジマスは持ち帰り可、下処理200円"],
  },
  // かどや自然園
  "nagano-nagawa-kadoya-shizenen": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kakuryu.jp/activity/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "不定休、11〜3月は休業(4月下旬〜10月末に営業)",
    parkingDetail: "20台",
    notes: ["子ども料金・トイレは未確認", "全量買い取り(リリース不可)"],
  },
  // つりぼり&BBQガーデン 清流
  "nagano-nagawa-tsuribori-bbq-seiryu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://seiryu.biz/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火・木曜(8月は無休)、12〜3月は休業(11月上旬〜4月下旬は冬季休業)",
  },
  // 巣栗渓谷 緑の広場 武石観光センター 釣堀
  "nagano-ueda-sugurikeikoku-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ueda-rpc.or.jp/facility/sugurikeikoku.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "月曜(7月下旬〜8月下旬は無休)、12〜3月は休業(11月中旬〜4月中旬は冬季休業)",
    parkingDetail: "無料、30台",
    description: "上田市武石の巣栗渓谷にある観光センターの釣り堀で、イワナとニジマスを釣る。入場料を払い、釣った魚は重さで精算する。塩焼きにもしてもらえる。月曜が定休で、11月中旬から4月中旬までは冬の休み。上田市地域振興事業団が管理している。",
    notes: ["トイレの有無は未確認", "目方の単価・持ち帰りは未確認"],
  },
  // 中井渓谷自然塾
  "nara-kawakami-nakai-keikoku-shizenjuku": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://g-tourism.jp/kanko/nakaikeikoku/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
    contactPhone: "0746-53-2441",
  },
  // 北今西あまご放流釣り場
  "nara-nosegawa-kitaimanishi-amago": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kawarabisou.com/page-158/",
    items: ["fee"],
  },
  // ヒスイ峡フィッシングパーク
  "niigata-itoigawa-hisuikyo-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.itoigawa-kanko.net/spot/hisuikyo_fishingpark_campsite/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日・土曜(8月は土曜とお盆も営業)、11〜3月は休業",
    notes: ["観光協会の案内は2025年のもの。来季の日程は公式で確認を", "2026年の料金・期間の本文は未確認", "電話は冬季はつながらない", "持ち帰り・トイレは未確認"],
  },
  // 谷根にじます釣堀
  "niigata-kashiwazaki-yane-nijimasu-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.uwatt.com/detail/317/index.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "竿1本 1,500円(入場料・貸し竿・エサ込み、3匹まで。税込)、炭代100円",
    fishingFee: "竿1本 1,500円(3匹まで)",
    openingHours: "10:00〜16:00",
    closedDays: "平日(7月下旬〜8月下旬は毎日営業)、11/1〜4/28は休業",
    parkingDetail: "駐車場あり",
    description: "柏崎市谷根の谷根川沿いにある釣り堀で、きれいな流れのそばでニジマスを釣り、その場で焼いて食べられると柏崎観光協会が紹介している。2026年7月にも公式Facebookで営業の様子が投稿された。竿1本1,500円で3匹まで釣れ、貸し竿とエサが付く。営業は4月29日から10月31日までの土日祝が中心で、夏休みは毎日開く。冬は休む。",
    notes: ["平日に行くときは前もって連絡を", "料金は更新日の分からないページの額。古い可能性あり", "トイレの有無は未確認", "電話は柏崎観光協会掲載の値(事業者情報は 0257-47-7701)"],
  },
  // 栃尾フィッシングパーク(刈谷田川漁協)
  "niigata-nagaoka-tochio-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://tochiokankou.jp/fishing",
    items: ["fee", "hours", "closedDays"],
    closedDays: "期間中は無休、12〜3月は休業(漁協に連絡すればルアーなどの釣りだけ可)",
    notes: ["今の冬は、漁協(0258-86-7224)に連絡すれば疑似餌の釣りだけできる(公式)", "電話はほかに 080-5431-6135", "炭火焼 小150円・中200円", "駐車場・トイレの有無は未確認"],
  },
  // 吉ヶ平フィッシングパーク(五十嵐川漁協)
  "niigata-sanjo-yoshigahira-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.ikarashigawa.com/fishing_park/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "期間中は無休、12〜5月は休業(11月上旬に終了)",
    parkingDetail: "吉ヶ平山荘の駐車場",
    notes: ["トイレの有無は未確認", "2026年は11月2日で今季営業終了", "漁協所在地 三条市高岡651"],
  },
  // 胎内フィッシングパーク
  "niigata-tainai-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.tainairesort.jp/fishing/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "入場 高校生以上400円・中学生以下250円・未就学児無料、竿250円、エサ追加50円、魚100g 450円",
    fishingFee: "入場400円+魚100g 450円",
    closedDays: "火・水・木曜(祝日・繁忙期は営業)、11〜3月は休業",
  },
  // 無印良品津南キャンプ場 フィッシングエリア
  "niigata-tsunan-muji-camp-fishing-area": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://camp.muji.com/tsunan/activity/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "季節営業(5月下旬〜11月上旬)、12〜4月は休業",
  },
  // 湯沢フィッシングパーク
  "niigata-yuzawa-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://yuzawa-fishingpark.com/price.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜(GW・祝日・夏休みは営業)、12〜3月は休業(11月上旬に終了)",
  },
  // イワナつりぼり 岩ノ沢養魚
  "niigata-yuzawa-iwanosawa-iwana-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://ss506955.stars.ne.jp/iwanosawa/contents/shop.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "営業日は公式カレンダー、12〜3月は休業(11月上旬〜4月下旬は冬季休業)",
    parkingDetail: "駐車場あり",
  },
  // 大血川渓流観光釣場
  "ochigawa-keiryuu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://oochigawa-fishing.jp/wp-content/uploads/2026/02/3c7fb62447d5317a4b62827cd5c674d4.pdf",
    items: ["fee", "hours", "closedDays"],
    notes: ["2027年は3/1(月)から営業(公式)", "ルアー・フライ・テンカラはイワナ・ヤマメ釣場のみ要相談、バーブレス・シングルフック"],
  },
  // やまめの郷 つり堀
  "oita-hita-yamame-no-sato-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.yamamenosato.com/index.htm",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "竿・エサ500円+やまめ100g 500円(100g未満は300円)、追加エサ100円(税抜。焼き代・氷代込み)",
    fishingFee: "竿・エサ500円+100g 500円(税抜)",
    openingHours: "受付 11:00〜16:00(持ち帰りの人は16:30まで釣り可)",
    closedDays: "火曜(祝日は営業)、10〜2月は休業(3月下旬〜9月下旬に営業)",
    description: "日田市前津江町の大野にある民宿・食事処「やまめの郷」のヤマメ(エノハ)の釣り堀。釣り堀の営業は3月下旬から9月下旬までで、冬の間は休む。受付は11時から16時までで、火曜が定休(祝日は営業)。竿とエサの料金に、釣った魚を重さで払う形。",
    notes: ["竿とエサの持ち込みは不可", "トイレ・駐車場の有無は未確認", "2026年は3/20から営業。9月中旬で今季の釣り堀営業は終了", "民宿・食事処併設"],
  },
  // 白賀渓流釣り場(白賀渓谷管理釣場)
  "okayama-kagamino-shiraga-keiryu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://r.goope.jp/srk2525/menu",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "川釣り 1人1日4,000円(1竿・放流付き)、家族券(大人2名・子ども3名まで)1日6,000円。釣り堀 100g 400円(竿・エサ込み)。貸し竿1,000円(返却時に500円返金)、エサ800円",
    fishingFee: "川釣り 1人 1日 4,000円",
    openingHours: "川釣り 3月第1日曜〜9月末はエサ釣り可、10月はルアー・フライ・テンカラのリリースのみ。時刻の記載なし",
    closedDays: "季節営業(3月第1日曜〜10月末)、11〜2月は休業",
    description: "鏡野町富西谷の白賀渓谷にある管理釣り場で、渓流と釣り堀の両方がある。アマゴが週に2〜3回放流され、エサ・フライ・ルアーのどれでも釣れる。川釣りは3月第1日曜から9月末までで、10月はルアー・フライ・テンカラのリリースだけになる。釣り堀はゴールデンウィークから9月ごろまで。冬は休む。引っ掛けや網は禁止。",
    notes: ["2026年の営業は終了", "トイレあり", "持ち帰り・レンタル・駐車場は未確認"],
  },
  // 蒜山塩釜養魚センター
  "okayama-maniwa-hiruzen-shiogama-yogyo-center": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://siogama.sakura.ne.jp/02hanging/index.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火・水・木曜(8月の木曜は営業)、12〜2月は休業(11/24〜3月下旬は冬季休業)",
  },
  // 奥秩父源流中津川渓流釣場
  "saitama-chichibu-okuchichibu-nakatsugawa-keiryu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://nakatsu-tsuri.com/price/",
    items: ["fee", "closedDays"],
  },
  // 矢納フィッシングパーク
  "saitama-kamikawa-yanou-fishing-park": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://yanou.wakuwakufield.jp/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火・水・木曜(祝日・GW・お盆は営業)、11/30〜3/14は休業(2027年の開始日は未発表)",
    description: "神川町矢納、鳥羽川の右岸にあるニジマスの釣り堀。貸し竿とエサが付いたセット料金で、1時間4匹まで釣れ、それを超えた分は1匹ずつ買い取る。釣った魚は持ち帰れるので、保冷用品を持っていくとよい。夏はつかみ取りやバーベキューも予約で受け付けている。2026年の夏季営業は3月15日から11月29日までで、12月から3月中旬は冬季休業となる。営業は火・水・木曜を除く日で、祝日やお盆は開いている。",
  },
  // あしがくぼ渓谷国際釣場
  "saitama-yokoze-ashigakubo-keikoku-kokusai-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.yokoze.org/shisetsu/ashigakubo_keikoku_tsuriba/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // 志都の里 やまめの渓
  "shimane-iinan-shizunosato-yamame-no-tani": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://flowervalley.jp/%e3%82%84%e3%81%be%e3%82%81%e3%81%ae%e6%b8%93%ef%bc%88%e9%87%a3%e3%82%8a%e5%a0%80%ef%bc%89/",
    items: ["fee", "hours", "closedDays"],
  },
  // 芦谷峡やまめの里
  "shimane-unnan-ashidanikyo-yamame-no-sato": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://yamamenosato.net/fishing/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火曜(7・8月は無休)、12〜3月は休業(11月は土日だけ営業)",
  },
  // やまめ平
  "shizuoka-shimada-yamamedaira": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://yamamedaira.jp/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "木・金曜(祝日・学校休みは営業)、1・2月は休業(12月中旬〜3月初旬は冬季休業)",
    parkingDetail: "無料、80台",
    notes: ["竿とエサの持ち込みは不可(貸し竿付き)", "ルアーの可否とトイレの有無は未確認", "3尾保証"],
  },
  // 三依渓流つり場
  "tochigi-nikko-miyori-keiryu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://miyorikeiryutsuriba.rezio.shop/ja-JP/product/MCVLHX",
    items: ["fee", "hours", "closedDays"],
    openingHours: "7:00〜16:00(受付13:00まで)",
    closedDays: "期間中無休、12/1〜3/20は休業",
    description: "日光市中三依にある渓流型の釣り場で、イワナ、ヤマメ、ニジマスがいる。公式の予約サイトで渓流釣り体験やテンカラのレンタルセットを申し込める。営業は3月21日から11月30日まで休みなしで、冬は休む。公式ではテンカラ・フライの釣りとして案内されている。",
    notes: ["番地と電話は地域情報サイトの値", "受付の終わりは公式の中で13時と14時の2通りある", "ルール・持ち帰りは未確認", "トイレ・駐車場の有無は未確認"],
  },
  // ナラ入沢渓流釣りキャンプ場
  "tochigi-nikko-narairisawa-keiryu-camp": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.narairisawa.jp/fee/fishing/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "8:30〜17:00",
    closedDays: "不定休、12〜3月は休業(営業は4/1〜11月末)",
    parkingDetail: "駐車場あり",
    notes: ["子ども料金・トイレの有無は未確認"],
  },
  // 木魚屋アメゴ釣り堀
  "tokushima-mima-koyadaira-mokugyoya-amego-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://nishi-awa.jp/contents/683/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
  },
  // 氷川国際ます釣場
  "tokyo-okutama-hikawa-kokusai-masu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.okutamas.co.jp/kokusai/price/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日券 3,800円(10匹まで)、午前券・午後券 各2,500円(5匹まで)、1時間券 1,000円(2匹まで)、入場券300円(小学生以上)、貸し竿400円、イクラ400円",
    fishingFee: "1日券 3,800円",
    openingHours: "4〜11月 8:30〜16:30(受付15:00まで)、12〜3月 8:30〜16:00(受付14:30まで)",
    closedDays: "月曜、年末年始(12/31〜1/5)。12〜2月は火曜も休み",
    description: "奥多摩駅に近い日原川の最下流を使ったニジマスの釣り場。エサ釣りが中心で、1日・半日・1時間の券がある。釣ったマスを塩焼きにしてもらえ、無料駐車場は50台ある。冬も営業し、12月から2月は月・火曜が休み。",
    notes: ["冬も営業。12〜2月は区画の一部がルアー専用になるとの案内もある。行く前に確認を", "テンカラ・フライは不可", "塩焼き1匹400円", "トイレの有無は未確認", "住所の番地は未確認(座標は大字中心)"],
  },
  // 峰谷川渓流釣場
  "tokyo-okutama-minedanigawa-keiryu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://minedani.jp/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火〜金曜(祝日は営業する場合あり)、12〜2月は休業",
    notes: ["再開は3月の第1土曜の予定。凍結で第2週になる年が多い(公式)", "ヤマメ・イワナは9月末まで、ニジマスは11月まで", "予約は reserva.be/minedaniriver", "塩焼き1匹100円(奥多摩町ページ)", "子ども料金、持ち帰りの条件は未確認", "駐車場・トイレの有無は未確認", "住所の番地は未確認(座標は大字中心)"],
  },
  // 清流遊YOU村フィッシングセンター(小泉川養魚場)
  "tottori-kurayoshi-seiryu-youyoumura": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://koizumigawa.com/tsuriba.html",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "エサ釣り1日 大人5,000円・小学生以下2,000円、竿・仕掛け・エサ 各600円(2027/1/1から)。つかみどり ニジマス1kg 1,800円、ヤマメ・イワナ1kg 2,800円、池使用料500円",
    fishingFee: "エサ釣り 大人 1日 5,000円",
    notes: ["2027/1/1に料金を改定(大人は4,000円から5,000円に)", "エサ釣り専用(公式に明記)", "24区画に分かれ、一人一区画を使う", "2025-10-19 に GFG ファミリー渓流釣り大会の会場", "持ち帰り条件・予約の要否は未確認", "トイレの有無は未確認"],
  },
  // 鷲の川渓流アマゴ釣り
  "wakayama-hidakagawa-washinokawa-amago": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://hidakagawa-kanko.jp/asobu/wasinogawaamagoturi/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "季節営業(4/1〜8月中旬。5/7〜7/20は土日祝のみ)、9〜3月は休業",
  },
  // 蔵王猿倉つり堀
  "yamagata-kaminoyama-zao-sarukura-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.zao-sarukura.co.jp/sumtsuribori/index.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "季節営業(4/21〜11月上旬)、12〜3月は休業",
    description: "上山市の蔵王猿倉レストハウスが春から秋に開くニジマスの釣り堀。冬はスキー場として営業するため、釣り堀は4月21日から11月上旬までで、2026年の営業はすでに終わり、次は来年4月からの予定。竿とバケツを借りて釣り、持ち帰りは目方で買い取る。塩焼きや田楽にもしてもらえる。",
  },
  // 鳥海高原家族旅行村 渓流釣り場
  "yamagata-sakata-chokai-kogen-keiryu-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://choukai.jp/ryokomura/charge.html",
    items: ["fee", "closedDays"],
    closedDays: "月・火曜、11/1〜4/24は休業",
    notes: ["レンタル・時間制限は未確認", "釣り場の型(川を区切った渓流か水路か)は公式に記載なし", "魚種は公式に記載なし(Walkerplus・なっぷの紹介ではニジマス、なっぷはヤマメも)", "予約不要(Walkerplus)", "トイレ・駐車場はキャンプ場併設だが詳細は未確認"],
  },
  // タキタロウ館 釣り堀
  "yamagata-tsuruoka-takitaro-kan-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.city.tsuruoka.lg.jp/shisei/shiyakusyo/infomation/asahi/kanko/assangyo0120160428.html",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    openingHours: "9:00〜17:00",
    closedDays: "月曜(祝日の場合は火曜)、ほかに不定休、11/15〜4/30は休業",
    parkingDetail: "50台",
    notes: ["トイレの有無は未確認", "大鳥てんごのサイトでは平日10:00〜16:00と案内", "2026年は11/15から冬季閉館、来春5/1オープン予定", "新料金での1竿の匹数上限は未確認(旧料金時は1竿5匹まで)", "持ち帰りの可否は未確認(館内で塩焼き可)", "座標は大字の中心で、館の位置とは数kmずれる可能性あり"],
  },
  // 嵐山釣堀(嵐山つり堀)
  "yamanashi-fuefuki-arashiyama-tsuribori": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://r.goope.jp/sr-19-192111s0167/about",
    items: ["fee", "hours", "closedDays"],
    openingHours: "8:00〜17:00",
    closedDays: "不定休、12〜3月は休業(11月中旬から冬季休業)",
    notes: ["公式Instagramでは第1・第3火曜が休み", "釣った魚は持ち帰り可・BBQ可", "住所はふえふき観光ナビでは6648", "子ども料金・駐車場・トイレは未確認"],
  },
  // 八ヶ岳川俣川渓流釣場(峡北漁協)
  "yamanashi-hokuto-kawamatagawa-keiryu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kyohoku-gyokyo.com/kawamata/",
    items: ["hours", "closedDays"],
    closedDays: "火曜(変動あり)、11〜3月は休業",
  },
  // 津金フィッシングランド
  "yamanashi-hokuto-tsugane-fishing-land": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.hokuto-kanko.jp/spot/tsugane_fishingland/",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    closedDays: "水曜(祝日は営業)、12〜3月は休業",
    parkingDetail: "駐車場あり",
    notes: ["施設の公式サイトにつながらない。来季の営業は電話で確認を", "ニジマスは全部持ち帰り可、鯉はキャッチ&リリース", "キャンプ場併設", "トイレの有無は未確認"],
  },
  // 小菅フィッシングヴィレッジ(小菅村村営第1釣場)
  "yamanashi-kosuge-fishing-village": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.fishingvillage.jp/餌釣り",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "エサ釣り ニジマス 大人4,000円・中学生以下2,000円、ヤマメ・イワナ 大人4,800円・中学生以下2,500円、ちょい釣り2,000円。ルアー・フライ 大人5,000円・中学生以下2,000円、リリース専用券 1日3,000円・4時間2,000円",
    fishingFee: "ニジマス エサ釣り 大人 4,000円",
    notes: ["ルアー等の持ち帰りは大人20匹・中学生以下10匹まで。超えた分は1kg 3,500円", "冬は土日祝の塩焼きも休み", "トイレの有無は未確認", "土日祝は予約メニューあり", "電話番号は山梨県漁連一覧の値"],
  },
  // 山水徳間の里 ニジマス釣り
  "yamanashi-nanbu-sansui-tokuma-nijimasu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.sansui-tokuma.com/cont3/4.html",
    items: ["fee", "closedDays"],
    closedDays: "平日(10名以上の予約制で利用可)、12〜2月は休業",
    notes: ["営業日は公式の中で「土曜と特定日」と「土日祝」の2通りある。日曜・祝日は電話で確認を", "持ち帰りは公式に記載なし", "番地は山梨県漁連一覧の値(事業者情報では18164)", "駐車場・トイレの有無は未確認"],
  },
  // 金の森山荘(真木川渓流釣場)
  "yamanashi-otsuki-kananomori-maki-keiryu": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://kananomori.com/price.html",
    items: ["fee", "hours"],
  },
  // 丹波山村営つり場
  "yamanashi-tabayama-sonei-tsuriba": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.vill.tabayama.yamanashi.jp/kanko/tsuri.html",
    items: ["fee", "hours", "closedDays"],
    closedDays: "火曜(祝日は翌日。GW・夏・紅葉期は無休の場合あり)、12/1〜3/14は休業",
  },
  // Mt.Kentoku Fish & Lodge
  "yamanashi-yamanashi-mt-kentoku-fish-lodge": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://www.mt-kentoku-fandl.com/釣り堀bbq",
    items: ["fee", "hours", "closedDays"],
    closedDays: "12〜3月は休業(2027年は4月から)",
    notes: ["釣り堀とBBQはセットで予約。2027年分の予約は1月から(公式)", "定休日・子ども料金・駐車場は未確認"],
  },
  // 養沢毛鉤専用釣場
  "yozawa-kebari-senyo": {
    verifiedAt: "2026-12-31",
    sourceUrl: "https://yozawafly.com/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日券 大人5,000円(3・10月は4,500円)・中学生以下2,500円、午後券(12:00から) 大人3,500円(3・10月は3,000円)・中学生以下1,500円。冬季営業 1日2,000円",
    fishingFee: "大人 1日 5,000円",
    openingHours: "3〜10月 7:00〜日没、11/4〜12/4 8:00〜16:15",
    closedDays: "12/5〜2月末は休業。3〜10月は無休、11/4〜12/4は月・火曜休み",
    contactPhone: "042-596-5108",
    description: "東京都あきる野市にある日本でも珍しい毛鉤（フライ・テンカラ）専用の釣り場。豊かな自然の中でヤマメとニジマスを狙え、決まった数まで持ち帰れる。フライフィッシャー憧れの地。放流された魚を狙える。フライ・テンカラやフライが人気の釣り方。ベストシーズンは3月・4月・5月頃。アクセスはJR五日市線武蔵五日市駅からバスで約20分。圏央道あきる野ICから約30分。駐車場・トイレ・釣具店近く・レンタル竿など設備が整い、釣行前後の利便性も良好。管理釣り場には明確なルールあり。釣行前に公式サイトでレギュレーションを確認すること。",
    notes: ["持ち帰りは1日券8匹・午後券4匹まで。ヤマメは10月からリリース", "11/4〜12/4の冬季営業はリリースだけ", "料金は2026年の額。2027年分は未発表"],
  },
  // 互いの森PARK 釣り堀
  "aichi-toyota-tagainomori-park-tsuribori": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://tagainomori.com/pricelist/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "平日 10:00〜15:30(受付15:00まで)、土日祝 10:00〜17:00(受付16:30まで)",
    closedDays: "水曜(祝日や大型連休などは営業する場合あり)",
    description: "豊田市足助地区の大多賀町に2025年に開業した互いの森PARKの釣り堀。「ゆずマス」として育てたニジマスを、エサ付きの貸し竿で釣る。釣った魚はリリースできず1尾ずつ買い取りで、調理や内臓処理も頼める。予約制のつかみ取りもある。平日は午後3時半まで、土日祝は夕方5時まで開いていて、水曜が休み。",
  },
  // 篠崎川魚店 釣り堀
  "fukuoka-soeda-shinozaki-kawauoten-tsuribori": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://www.crossroadfukuoka.jp/spot/17049",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    parkingDetail: "駐車場あり",
    notes: ["トイレの有無は未確認", "7月中旬〜9月中旬は水温のためつかみ取りのみ(釣り不可)", "持ち込み竿禁止", "釣った魚は全数買い取り。持ち帰り可(氷無料)", "予約不可。炭火焼き・焼肉セットは前日15時まで予約"],
  },
  // 朝日池
  "gifu-kaizu-asahiike": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://asahi-ike.jimdofree.com/%E6%96%99%E9%87%91-%E3%83%AB%E3%83%BC%E3%83%AB",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日1,800円、半日(正午から)1,100円、女性・中学生以下は無料",
    fishingFee: "1日 1,800円",
    openingHours: "4〜10月 6:00〜16:30、11〜3月 6:30〜16:00",
    closedDays: "年中無休(大会の貸切や悪天候で休む場合あり)",
    parkingDetail: "駐車場あり(3か所)",
    description: "海津市海津町本阿弥新田にある、257席の木桟橋を持つヘラブナの管理池。竿は8〜21尺で、オカメは禁止、フラシは例会のときだけ使える。貸し竿は無いので道具は持参する。朝は4〜10月が6時、11〜3月が6時30分から。基本は年中無休だが、大会の貸切や悪天候で休むことがあるので、出かける前に確かめたい。",
    notes: ["男女別のトイレあり", "公式ページに更新日の記載が無く、内容が古い可能性あり", "竿8〜21尺、オカメ禁止、フラシは例会のみ"],
  },
  // 川場キングダムフィッシング
  "gunma-kawaba-kingdom-fishing": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://kanko.vill.kawaba.gunma.jp/enjoy/000539.html",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
    openingHours: "6:00〜17:00(冬期は7:00〜17:00)",
    closedDays: "年中無休",
    contactPhone: "0278-52-2002",
    notes: ["ルールの詳細は未確認", "料金は施設に確認(料金表ページの値は未取得)", "住所の番地は一覧サイト・地図の表記", "ルアー・ライン等の販売あり"],
  },
  // アカイガワTOMOフィッシングポンド
  "hokkaido-akaigawa-tomo-fishing-pond": {
    verifiedAt: "2026-11-17",
    sourceUrl: "https://akaigawatomofishingpond.hp.peraichi.com/",
    items: ["fee", "hours", "closedDays"],
    closedDays: "平日(団体貸切日あり)、12〜3月は休業(2026年は11/3で一般営業を終了)",
  },
  // ひがしもこと芝桜公園 釣堀
  "hokkaido-ozora-higashimokoto-shibazakura-tsuribori": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://shibazakura.net/wp/wp-content/uploads/2026/04/japanese-20260410.pdf",
    items: ["fee"],
    feeDetail: "中学生以上 1,800円/1時間、小学生以下 1,200円/1時間",
    fishingFee: "中学生以上 1時間 1,800円",
    parkingDetail: "無料、1,000台(公園全体)",
    notes: ["釣り方・レンタル・トイレは未確認", "料金は公園の2026年の案内による", "2026年の釣堀は8/16で終了", "釣った魚は基本は持ち帰り(大空町公式X)"],
  },
  // 山の神釣堀センター
  "kumamoto-yamaga-yamanokami-tsuribori-center": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://yamaga-tanbou.jp/spot/4455/",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
    closedDays: "不定休(悪天候は休業)、9/16〜4/19は休業",
    parkingDetail: "駐車場あり",
    notes: ["竿・エサセット100円は市の観光サイトで確認。魚100gあたり400円は地図サイトの値で、公式では未確認", "トイレの有無は未確認", "現金のみ・予約不可", "2026年の営業は終了(9/15まで)"],
  },
  // 釣り堀 正徳丸
  "mie-kihoku-higashinagashima-syoutokumaru": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://syoutokumaru.com/syoukai/syoukai.html",
    items: ["fee", "hours", "closedDays"],
  },
  // 朝明渓魚苑キャンプ場 イワナ釣り堀
  "mie-komono-asake-keigyoen-iwana": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://k-gyoen-camp.com/facilities/activity",
    items: ["fee", "hours", "closedDays"],
  },
  // 作並渓流つり場
  "miyagi-sendai-sakunami-keiryu-tsuriba": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://sakunamikeiryuturiba.com/menu",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ニジマス エサ釣り 2時間 大人2,800円・子供1,900円、4時間 大人5,200円。ニジマス ルアー・フライ 2時間 大人2,900円・子供1,900円、4時間 大人4,200円・子供2,800円。イワナ釣り 2時間3,200円、6時間5,900円。イワナ・ニジマス兼用 ルアー・フライ 2時間3,700円、4時間5,200円。貸し竿300円(エサ釣り用だけ)",
    fishingFee: "エサ釣り 大人 2時間 2,800円",
    openingHours: "8:00〜17:00(時期により変更あり)",
    closedDays: "期間中は無休(増水時は臨時休業)、12〜2月は休業(2027年は3月に再開予定)",
    notes: ["2026年は11/29で営業を終了。2027年は3月に再開予定(公式)", "持ち帰りの可否は未確認", "10名以上とBBQは要予約、10名以下の釣りは当日受付のみ", "釣った魚は炭火焼きにできる", "トイレ・駐車場の有無は未確認"],
  },
  // 岩魚の里
  "nagano-hiraya-iwana-no-sato": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://iwananosato.hp.peraichi.com/",
    items: ["fee", "hours", "closedDays"],
    openingHours: "9:00〜16:00",
    closedDays: "水・金曜、12/1〜4/24は休業",
    description: "平谷村の川沿いにあるイワナの釣り堀で、エサ込みの竿を借り、釣ったイワナを重さで払う。串焼きにしてもらえ、予約制のバーベキューコースもある。道具一式を借りられるので手ぶらで行け、7月からはつかみ取りもできる。営業は4月下旬から11月末までで、水・金曜が休み。",
  },
  // トラポン開田高原
  "nagano-kiso-trapon-kaida-kogen": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://troutcampthoreau.com/TROPONDKAIDAKOGEN",
    items: ["fee", "hours"],
    feeDetail: "ルアー・フライ 1日券 一般4,500円・女性とシニア4,000円・高校生3,500円・中学生以下2,500円、午後券 一般3,500円・女性とシニア3,000円、午後2時間券 一般2,500円・女性とシニア2,000円。見学300円、持ち帰りは1kgまで1,000円(現金のみ)",
    fishingFee: "1日券 一般 4,500円",
    openingHours: "5〜9月 8:00〜18:00、10〜4月 8:00〜17:00(午後券は12:00から、10〜4月は11:30から)",
    parkingDetail: "駐車場あり(7:00から)",
    description: "木曽町の開田高原にある約40メートル四方の釣り池で、ルアーとフライで釣る。テンカラは使えない。ドナルドソントラウトを中心に、アメマス、アマゴ、イワナ、大きなイトウもいる。1日8人ほどまでの少人数制で、予約してから出かけたい。冬は休業する。",
    notes: ["定休日・冬の休みの期間は公式サイトに記載なし", "フライはドライフライだけ。バーブレスのシングルフックに限る", "トイレの有無は未確認", "料金表に更新日の記載が無く、古い可能性あり", "冬期休業あり", "番地は管理釣り場ポータル・事業者情報の値"],
  },
  // 黒姫ガーデン 釣り堀
  "nagano-shinano-kurohime-garden-tsuribori": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://kurohimegarden.jimdoweb.com/%E9%87%A3%E3%82%8A%E5%A0%80/",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "エサ釣り 竿1本(エサ付き)300円+釣った魚 1尾320円(腹出し350円、塩焼き600円、刺身800円)。ルアー・フライ 1時間1,000円(魚1尾込み)、2時間1,800円(2尾込み)、3時間2,600円(3尾込み)。いずれも税別",
    fishingFee: "竿1本 300円+魚1尾 320円(税別)",
    openingHours: "エサ釣り 9:00〜17:00(受付16:00まで)、ルアー・フライ 9:00〜16:00(受付15:00まで)",
    closedDays: "水曜",
    description: "信濃町野尻の養魚場に併設された釣り堀で、自家養殖のニジマスとイワナを釣る。2024年8月に釣り堀を再開し、魚の大きさにかかわらず同じ料金としている。釣った魚は持ち帰れ、下処理や塩焼きも頼める。予約は公式LINE・Instagram・電話で受け付ける。エサ釣りのほか、時間制でルアーとフライの釣りもできる。水曜が休み。",
    notes: ["釣った魚は全て買い取り。リリース不可", "ルアー・フライは定員5名ほど。レンタルタックル500円", "料金表に更新日の記載が無い。冬の営業は未確認", "駐車場・トイレの有無は未確認"],
  },
  // TocoTocoの森
  "nara-kawakami-tocotoco-no-mori": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://tocotoconomori.studio.site/fishing",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "魚(アマゴ・ニジマス)1kg 5,000円(1kgごとに2名まで釣りができ、その人数は入場料が不要)。入場料 大人(高校生以上)1,000円・子ども(4歳以上)500円。レンタル竿 1,200円、エサ 700〜1,000円。つかみ取りは魚1kg 5,000円と区画料2,500円",
    fishingFee: "魚1kg 5,000円(2名まで)",
    closedDays: "年末年始(12/28〜1/6)、12〜2月は水曜(天候不良時は臨時休業)",
    notes: ["2027年1月に料金を改定(公式)", "冬はニジマスだけ", "予約は不要。電話予約(電話のみ)で区画を優先確保できる", "トイレの有無は未確認"],
  },
  // 湯原ニジマス自然釣場(湯原漁協 特別区)
  "okayama-maniwa-yubara-nijimasu-shizen-tsuriba": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://www.okayama-kanko.jp/spot/detail_11284.html",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
    openingHours: "9:30〜16:00(平日は15:00で閉める場合あり)",
    closedDays: "火曜、12〜2月は休業(3月中旬まで冬季休業)",
  },
  // 小松沢レジャー農園 マス釣り
  "saitama-yokoze-komatsuzawa-leisure-noen": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://komatsuzawa.co.jp/exp_menu/exp_menu.html",
    items: ["fee", "hours"],
    feeDetail: "1匹900円(税込・焼き代込み。エサと貸し竿は無料)",
    openingHours: "9:45〜16:00(農園の開園時間)",
    closedDays: "農園の休園日(公式の営業カレンダーで案内)。マス釣りは通年",
    description: "横瀬町の小松沢レジャー農園で楽しめるマス釣り。対象はニジマスで、エサと貸し竿が用意されており、料金は1匹900円で、エサと竿、焼き代も含まれる。釣った魚は自分で塩焼きにして食べられる。農園では季節ごとにいちご狩りやニジマスのつかみ取りなどの体験も行っている。マス釣りは通年楽しめるが、農園の休園日や臨時休業があるので、営業カレンダーを確かめてから出かけたい。",
    notes: ["マス釣りは通年(臨時休業あり)", "セルフで塩焼き可", "池の型・持ち帰りの扱い・トイレ・駐車場は未確認"],
  },
  // 寄居フィッシング
  "saitama-yorii-yorii-fishing": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://ameblo.jp/minmin0507/entry-12989066587.html",
    verifiedBy: "sns",
    items: ["fee"],
    feeDetail: "ルアー 2時間 2,000円(午後のみ)、3時間 2,500円、5時間 3,500円、1日 4,500円。フライ(平日のみ)も同じ額。女性・小学生以下 500円引き",
    fishingFee: "ルアー 1日 4,500円",
    openingHours: "7:00〜16:00(2027年1/1〜1/3は16:30まで)",
    notes: ["営業期間は未確認(トラウトは秋〜冬、夏はライギョ・ナマズ池と案内)", "2027年は1/11まで休まず営業の予定(1/8は休みになる可能性あり)", "番地・電話は公式ブログに記載なし(問い合わせは LINE)", "定休日は未確認", "トラウトの持ち帰り条件は未確認。ライギョ・ナマズは持ち帰り不可", "予約不要", "トイレ・駐車場は未確認"],
  },
  // 魚魚の里
  "shizuoka-shizuoka-umegashima-totonosato": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://call.city.shizuoka.jp/20620",
    verifiedBy: "municipal",
    items: ["fee", "hours", "closedDays"],
    openingHours: "7〜9月 10:00〜17:00、10〜6月 10:00〜16:00",
    closedDays: "月曜(祝日の場合は翌日)",
    parkingDetail: "駐車場あり(約50台)",
    description: "静岡市葵区の梅ヶ島にある、アマゴを釣る3つの池を持つ施設。1竿で3尾まで釣れて1尾は保証され、4尾目からは1尾ごとの追加料金になる。持ち帰り用の氷も買える。営業は10時からで、7〜9月は17時、ほかの月は16時まで。月曜が定休。安倍川の最上流の山あいにあり、お知らせは公式Instagramで案内される。",
    notes: ["公式ホームページは2026年7月に閉じ、お知らせは公式Instagramに移った。施設の営業は続いている", "料金・時間・休みは静岡市の案内(2025年5月)による", "トイレの有無は未確認", "釣り方(ルアーの可否)・貸竿は未確認"],
  },
  // 神流川 冬季ハコスチ釣り場
  "uenomura-kannagawa-winter-hakosuchi": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://www.ueno-fc.com/winter",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "1日 男性3,000円・女性2,000円・中学生500円・小学生無料(年券を持つ人は男性2,000円・女性1,500円)",
    fishingFee: "1日 男性 3,000円",
    openingHours: "10月 9:00〜17:00、11月 9:00〜16:30、12〜2月 9:00〜16:00",
    closedDays: "火曜(祝日は営業)、2/24〜10/10は休業",
    parkingDetail: "川の駅や河川駐車場に駐車可(Pマークの場所だけ)",
    description: "上野村漁業協同組合が神流川の村内区間で開く冬季限定の釣り場で、群馬県のブランドニジマス「ハコスチ」を狙う。2026年度は10月11日から2027年2月23日まで、火曜は休み(祝日は営業)。受付をしてから川に入る仕組みで、全区間キャッチ&リリース。エサ釣りはワームも含めて禁止で、ルアー・フライ・テンカラで釣る。バーブレスで、トリプルフックや引っ掛け、ドロッパーは使えない。釣りは9時からで、12月から2月は16時に終わる。",
    notes: ["2026年度は2026/10/11〜2027/2/23", "区間は黒川堰堤・坂下堰堤の下から、中正寺のしだれ桜の近くの漁協の指定地点まで", "トイレの有無は未確認"],
  },
  // 白州トラウトフィッシングエリア シルフ
  "yamanashi-hokuto-hakushu-trout-sylph": {
    verifiedAt: "2027-01-01",
    sourceUrl: "http://ameblo.jp/shylph114/",
    verifiedBy: "sns",
    items: ["fee", "hours", "closedDays"],
    feeDetail: "ルアー 土日祝 1日5,800円・半日4,100円(2026年12月1日から)。平日は別料金で、金額は要確認",
    fishingFee: "土日祝 1日 5,800円",
    openingHours: "8:00〜17:00",
    closedDays: "木曜(年末年始は営業)",
    description: "北杜市白州町の篠沢大滝キャンプ場のすぐそばにある池のトラウト釣り場。山梨県漁連の一覧ではニジマスなどのトラウトが対象で、エサ釣りとルアーで釣れる。フライは使えない。夏はつかみ取りもあり、食堂を兼ねた休憩所と駐車場がある。木曜が休みで、土日祝の料金は2026年12月に改定された。平日の料金は公式ブログに金額が載っていないため、電話で確かめてから出かけたい。",
    notes: ["平日の料金は据え置きとの案内だけで、金額は公式ブログに載っていない", "持ち帰りは未確認", "食堂兼休憩所あり", "トイレの有無は未確認", "住所・電話は山梨県漁連一覧の値"],
  },
  // 清川釣堀(清川釣り堀)
  "yamanashi-kai-kiyokawa-tsuribori": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://www.japan47go.travel/ja/detail/bff21251-1e4e-4775-8d01-a3e20b9c0b64",
    verifiedBy: "municipal",
    items: ["fee"],
    notes: ["日本観光振興協会の案内(2026年3月)では、1時間1,300円にエサが付くとある", "施設自身の公式サイト・SNSなし", "営業期間は未確認", "貸切可(詳細は未確認)", "子ども料金の区分は記載なし"],
  },
  // 太田フィッシングクラブ
  "gunma-ota-ota-fishing-club": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://www.ota-kanko.jp/member/list/太田フィッシングクラブ",
    verifiedBy: "municipal",
    items: ["hours"],
  },
  // つりぼり本舗(室内つりぼり)
  "gifu-toki-tsuribori-honpo": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://ameblo.jp/turiborihonpo20170701/entry-12771289051.html",
    verifiedBy: "sns",
    items: ["fee"],
  },
  // 橋本つり堀ガーデン
  "fukushima-koriyama-hashimoto-tsuribori-garden": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://www.bandaiatami.or.jp/spot/hashimoto_tsuribori/",
    verifiedBy: "municipal",
    items: ["hours", "closedDays"],
  },
  // 小田養魚場
  "fukushima-inawashiro-oda-yogyojo": {
    verifiedAt: "2027-01-01",
    sourceUrl: "https://tsuribori.bandaisan.jp/ryoukin.html",
    items: ["fee", "hours", "closedDays"],
  },
  // VILLAGE FISHING
  "gifu-gujo-village-fishing": {
    verifiedAt: "2026-11-21",
    sourceUrl: "https://www.instagram.com/villagefishing373/",
    verifiedBy: "sns",
    items: ["hours", "closedDays"],
  },
  // みどりフィッシングエリア
  "tochigi-otawara-midori-fishing-area": {
    verifiedAt: "2026-11-21",
    sourceUrl: "http://ms3103.blog.fc2.com/blog-category-3.html",
    verifiedBy: "sns",
    items: ["fee", "hours", "closedDays"],
  },
  // すそのフィッシングパーク
  "shizuoka-susono-fishing-park": {
    verifiedAt: "2026-11-20",
    sourceUrl: "http://www.susono-f-park.com/",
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
