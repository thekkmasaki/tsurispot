import type { SpotFieldGuide } from "@/lib/spot-field-guide";

/**
 * 主要な釣り場の現地ガイド（2026-12-31〜2027-01-01 に1か所ずつ調べた）。
 *
 * - 公式の案内（国・県・市町・港や公園の管理者・施設）を先に読み、いまも公開されているかをブラウザで開いて確かめた。
 * - 公式で確かめられない禁止・制限は、釣りサイトや釣具店の情報だと分かるように official: false にする。
 * - 釣果は日付のあるものだけ。どこで釣れたか分からないものは、そう書く。
 * - 文章はすべて書き下ろし。競合サイト（fishcast.jp）は出典にもしない。
 * - 釣り場を足すときは、同じ手順で1か所ずつ調べる。自動で増やさない。
 */
export const spotFieldGuides: Record<string, SpotFieldGuide> = {
  // 沼津港
  "numazu-port": {
    confirmedAt: "2027-01-01",
    summary: "沼津港は釣りができる場所がとても少ない港です。赤灯台・白灯台の堤防は立入禁止と、複数の釣りサイトが伝えています。残る場所は港口公園の駐車場前の護岸の一部とされます。県や市の公式な発表は見つかっていないため、現地の看板に従ってください。",
    points: [
      { name: "港口公園の駐車場前の護岸", status: "limited", official: false, note: "2024年更新と2026年10月の釣りサイトが、竿を出せる場所として残るのはここの一部だとしています。公式の案内ではありません。サビキのアジやイワシ、足元のカサゴやメバルが対象とされます。" },
      { name: "赤灯台・白灯台の堤防（外港側）", status: "banned", official: false, note: "立入禁止と、複数の釣りサイトが伝えています。途中に柵があり、2018年に禁止になったという記事もあります。県の公式な発表は見つかっていません。" },
      { name: "びゅうお周辺・狩野川の河口（沼津港側）", status: "limited", official: false, note: "立入禁止のコーンが置かれ、前のようには使えないという記事があります。2022年の記事は釣れる場所としており、食い違います。新しい情報と現地の表示を優先してください。" },
      { name: "冷蔵庫の周辺・タンク裏（港の北側）", status: "unknown", official: false, note: "2022年の記事は竿を出せるとし、平日の17時から翌朝8時はゲートが閉まるとしています。2024年と2026年の記事は、残る場所に挙げていません。タンク裏は穴のある消波ブロックで、足場が悪い場所です。" },
      { name: "内港", status: "unknown", official: false, note: "港の中はほとんど釣り禁止とする釣りサイトがあります。公式の発表は見つかっていません。漁船、観光船、市場の作業がある場所です。" },
      { name: "我入道側（狩野川の左岸の突堤・我入道海岸）", status: "limited", official: false, note: "沼津港とは川をはさんだ向かいです。砂浜は投げ釣りのキスで知られます。左岸の突堤は低く、海が荒れると波をかぶります。先端の消波ブロックは滑りやすいです。釣りの可否の公式な案内は見つかっていません。" },
    ],
    facilities: [
      { label: "駐車場", text: "港口公園は30台、無料、7:00〜18:00。びゅうお専用は40台、無料、10:00〜21:00。どちらも釣り用ではありません。" },
      { label: "料金", text: "ぬまづみなとパーキングは452台、10:00〜22:00。料金は、ぬまづみなと商店街のサイトで最初の1時間300円、以降1時間200円。市の観光サイトでは200円と100円で、食い違います。現地で確かめてください。" },
      { label: "トイレ", text: "港口公園と食堂街の公衆トイレは24時間使えます。" },
      { label: "釣具店・エサ", text: "釣具のタイシ（下香貫、24時間営業）と、釣具屋武士（下香貫、4:00〜19:00、土曜は24時間）があります。2023年の記事の情報です。" },
    ],
    catches: [
      { month: "2026-09", text: "9月21日の投稿。沼津港のライトゲームでアジ。数と大きさは不明（釣り情報サイトの集計）。" },
      { month: "2026-05", text: "5月27日の投稿。沼津港でイシモチ、カサゴ、タカノハダイ。数と釣り方は不明（釣り情報サイトの集計）。" },
      { month: "2024-08", text: "8月9日、向かいの我入道海岸の投げ釣りでキス7匹。" },
    ],
    faqs: [
      { question: "沼津港は釣り禁止ですか？", answer: "港の全体を釣り禁止とする公式の発表は、見つかっていません。ただし、港の中はほとんど禁止とする釣りサイトがあります。現地の看板と柵に従ってください。" },
      { question: "赤灯台と白灯台の堤防で釣りはできますか？", answer: "できないと考えてください。複数の釣りサイトが立入禁止と伝えています。" },
      { question: "釣りの可否はどこに聞けばよいですか？", answer: "静岡県沼津土木事務所の港湾課です。電話は055-920-2208と案内されています。" },
      { question: "港口公園の駐車場は夜も使えますか？", answer: "使えません。利用時間は7:00〜18:00です。" },
    ],
    sourceUrls: [
      "https://tsuribaannai.com/numazuport/",
      "https://fishingoody.com/numazu-port-fishing/",
      "https://ameblo.jp/salt-angler1990/entry-12427661120.html",
      "https://tokyo360photo.com/numadu-port-fishing",
      "https://uosoku.com/home/tokai/shizuoka/suruga/numazu/",
      "https://fish-beginner.com/kanogawakakou",
      "https://turihiroba.com/turiba5/sizuokaganyuudou.html",
      "https://numazukanko.jp/feature/parking-restroom/top",
      "https://numazuminato.com/access/",
      "https://tsurinews.jp/314505/",
      "https://outdoordogcampinglife.com/2026/09/07/numazu-port-tako-byuo-access/",
    ],
  },
  // 城ヶ島
  "jogashima6": {
    confirmedAt: "2027-01-01",
    summary: "城ヶ島の釣り場は、北側の岸壁、南側の磯、有料の釣り堀に分かれます。黒島堤防と水っ垂れは立入禁止と伝えられています。磯のメジナは11月に記録があります。",
    points: [
      { name: "県立城ヶ島公園の下の磯（安房崎の周辺）", status: "ok", official: true, note: "県は、公園から降りた岩場を「磯釣りの好適地」と紹介しています。メジナ、クロダイ、シーバスが狙えます。波の荒い磯なので、磯靴とライフジャケットが要ります。" },
      { name: "長津呂崎の磯（島の西側）", status: "unknown", official: true, note: "メジナ、クロダイ、アジが狙える磯です。公園の公式の案内は、波に気をつけるよう書いています。釣りの可否は公式には書かれていません。" },
      { name: "城ヶ島岸壁（北側）", status: "limited", official: false, note: "漁の作業が優先です。突堤と、岸壁の西側の小さな堤防、東側の観光船の乗り場の周辺は立入禁止とされます（2021年の情報）。海に向かって左側は投げ釣り禁止という記述もあります。" },
      { name: "灘ヶ崎", status: "limited", official: false, note: "ダイビングの区域と、岸壁側の突堤は釣り禁止とされます。公式の案内は見つかっていません。" },
      { name: "黒島堤防（黒島岸壁）", status: "banned", official: false, note: "いまは立入禁止と釣りサイトが書いています。古い記事には釣り場として載っているので注意してください。" },
      { name: "水っ垂れ（水垂）", status: "banned", official: false, note: "立入禁止になったと、釣りサイトが三浦市観光協会の話として書いています。" },
      { name: "J'sフィッシング（海上の釣り堀）", status: "ok", official: true, note: "岸壁から歩いて渡れる有料の釣り堀です。竿は無料で借りられます。マダイ、ワラサ、カンパチなどが釣れます。針とエサの持ち込みはできません。" },
    ],
    facilities: [
      { label: "駐車場", text: "1日券（ワンデーパス）は普通車500円、二輪車100円、大型車1,000円です。島内の指定駐車場で使えます。" },
      { label: "駐車場", text: "公園の第1駐車場は4〜9月が8時〜19時、10〜3月が8時〜17時です。第2駐車場は、公園の案内では通年8時〜19時に入れます。泊まりの駐車はできません。" },
      { label: "駐車場", text: "島の西側の駐車場は24時間で、普通車は1時間200円、以降30分100円、最大500円です。このうち第2駐車場は2026年9月6日で営業を終えました。" },
      { label: "料金", text: "釣り堀は入場料と竿1本の料金の合計です。体験1時間は入場550円＋竿5,500円（午後4,400円）、3時間は2,200円＋12,100円（午後11,000円）。小学生以下は入場無料。エサは別に買います。" },
      { label: "利用時間", text: "釣り堀は9時〜12時と13時〜16時の2部です。火曜（祝日なら翌日の水曜）と年末年始が休みです。2027年は1月2日からです。" },
    ],
    catches: [
      { month: "2026-12", text: "釣り堀のJ'sフィッシングでマダイ、ワラサ、カンパチ、スズキ。マダイ12匹の人もいた。12月31日、施設の記録。" },
      { month: "2026-11", text: "地磯のフカセでメジナ33〜38cmが6匹。エサはオキアミ。11月29日、釣具店の記録。" },
      { month: "2026-11", text: "城ヶ島・三崎港の岸からウキフカセでメジナ。小さめが多い。11月7日、釣具店の記録。" },
      { month: "2026-10", text: "堤防からカワハギ15〜25cmが3匹。10月30日、釣具店の記録。" },
    ],
    faqs: [
      { question: "城ヶ島に釣り禁止の場所はありますか？", answer: "黒島堤防と水っ垂れは立入禁止、灘ヶ崎のダイビングの区域は釣り禁止と釣りサイトが伝えています。岸壁の突堤にも入れない所があります。公式の一覧は見つかっていません。" },
      { question: "駐車場はいくらですか？", answer: "普通車の1日券は500円です。西側の駐車場は1時間200円から使え、最大500円です。" },
      { question: "手ぶらで釣りができますか？", answer: "釣り堀のJ'sフィッシングは竿を無料で借りられ、エサも売っています。料金は1時間の体験で4,950円からです。" },
      { question: "夜や早朝も車を停められますか？", answer: "公園の駐車場は8時からで、泊まりはできません。西側の駐車場は24時間です。" },
    ],
    sourceUrls: [
      "https://www.pref.kanagawa.jp/docs/wk7/cnt/f11539/p35617.html",
      "https://tsurihack.com/1205/2",
      "https://jogashima-park.jp/guide/",
      "https://fishingactionz.com/jogashima-quay-fishing/",
      "https://bonjourphoto.yokohama/jougashima-island.html",
      "https://uosoku.com/home/kanto/kanagawa/miura/zyougashima/",
      "https://jpcmap.com/fishing/map/kanagawa/miura-peninsula/jogashima-water-drop",
      "https://js-fishing.com/price-open/",
      "https://www.pref.kanagawa.jp/docs/d2t/chiki/jyogashimaosusume.html",
      "https://js-fishing.com/catch/43258/",
      "https://www.pref.kanagawa.jp/docs/d2t/chiki/jyogashima1daypass.html",
      "https://jogashima-park.jp/qa/",
      "https://jogashima-park.jp/access/",
      "https://js-fishing.com/catch/43262/",
      "https://www.esano-tsurioh.com/chouka/mejina/43944/?utm_source=uosoku.com",
      "http://www.johshuya.co.jp/shop/choka.php?s=197&no=5354263&utm_source=uosoku.com",
      "http://www.johshuya.co.jp/shop/choka.php?s=197&no=5344898&utm_source=uosoku.com",
      "https://js-fishing.com/",
    ],
  },
  // アジュール舞子
  "azure-maiko": {
    confirmedAt: "2027-01-01",
    summary: "アジュール舞子は、公園の公式の案内で護岸部の釣りが認められています。陸側のコンクリート床版部は空洞対策で立入制限が残り、柵やネットの中には入れません。秋から冬は遠投カゴ釣りのハマチとマダイ、足元のアジが釣れています（2026年10〜12月）。",
    points: [
      { name: "護岸の海側（ケーソン部）", status: "ok", official: true, note: "国の立入制限は2025年5月2日までに解除されました。公園の案内図で赤線の護岸部が釣り場です。海側へは仮設通路を通ります。" },
      { name: "護岸の陸側（コンクリート床版部）", status: "banned", official: true, note: "床版の下に空洞が見つかり、柵で立入制限が続いています。確かめられた国の資料では解除の時期は決まっていません。対策の終わった場所から順に開けることも検討されています。" },
      { name: "ホテルセトレ前の沖向き護岸", status: "limited", official: true, note: "公園の案内図では釣り場です。調査と工事で閉まっていましたが、2026年3月14日に釣具店が開放を伝えました。2026年10月に現地を見た釣りサイトも、海側で釣りができると書いています。陸側のオレンジ色のネットの中には入れません。" },
      { name: "東側の親水広場の護岸", status: "ok", official: true, note: "公園の案内図で、ホテルセトレ前と並ぶもう1つの釣り場です。公園は23時以降も釣りができると案内しています。23時〜6時は入れないと書く釣りサイトもあり、食い違っています。夜は現地の看板に従ってください。" },
      { name: "砂浜", status: "limited", official: true, note: "砂浜の釣りは海水浴の期間外だけできます。期間中は遊泳区域での釣りが禁止です。" },
      { name: "タコ（釣る場所に注意）", status: "unknown", official: true, note: "タコは漁業権の対象です。県の区域図（共第2号）では、ホテルセトレ前の護岸の東の端から東側の護岸までが区域の中で、ホテルの西側は区域の外です。区域の中で無断で獲ると、漁業権の侵害になるおそれがあります。岸からのタコ釣りを漁協がどう扱うかは、公式の案内が見つかっていません。" },
    ],
    facilities: [
      { label: "駐車場", text: "西駐車場296台（入庫5〜23時、出庫は24時間）と東駐車場100台（6〜23時）。乗用車は1時間200円で、上限はありません。バイクは止められず、堤防近くの駐輪場を使います。" },
      { label: "利用時間", text: "公園は6時〜23時で年中無休です。公園の案内では、23時を過ぎても、案内図の赤線の護岸部で釣りができます。夜は東駐車場から車を出せません。" },
      { label: "トイレ", text: "西側と東側にあります。多目的トイレは西側3つ、東側2つです。" },
      { label: "料金", text: "入場料は無料です。" },
      { label: "釣具店・エサ", text: "園内にエサの販売と貸し竿はありません。フィッシングマックス垂水店が車で約10分です。ごみ箱もないので持ち帰ります。" },
    ],
    catches: [
      { month: "2026-12", text: "12月2日の釣具店の記事。遠投カゴ釣りで40cmを超えるマダイとハマチ。エサはシラサエビ。" },
      { month: "2026-11", text: "11月28日の夕方の記事。30cmを超えるアジ。強風で、竿を出せたのは風裏のワンドの一部だけ。" },
      { month: "2026-11", text: "11月18日の記事。朝の遠投カゴ釣りでハマチ。" },
      { month: "2026-10", text: "10月27日。50cmを超えるハマチが8時過ぎに釣れた。遠投カゴ釣りで30cmのマダイも。" },
      { month: "2026-04", text: "4月27日の記事。ホテルの南で60cmを超えるコブダイ、橋の下でカゴ釣りのマダイ。" },
    ],
    faqs: [
      { question: "アジュール舞子はいま釣りができますか？", answer: "できます。海側の護岸が釣り場です。柵やオレンジ色のネットの中は立入制限中なので入れません。" },
      { question: "アジュール舞子で夜釣りはできますか？", answer: "公園は23時に閉まりますが、案内図の赤線の護岸部では23時以降も釣りができます。車は24時間出せる西駐車場に止めます。" },
      { question: "アジュール舞子でタコは釣れますか？", answer: "ホテルセトレ前の護岸の東の端から東側は、タコの漁業権の区域に入っています。無断で獲ると漁業権の侵害になるおそれがあります。ホテルの西側は区域の外です。境目は現地では分かりにくく、漁協の公式の案内も見つかっていません。" },
      { question: "アジュール舞子の駐車場はいくらですか？", answer: "乗用車は1時間200円で、上限はありません。" },
      { question: "夏の海水浴の時期も釣りはできますか？", answer: "護岸ではできます。砂浜と遊泳区域では、海水浴の期間中は釣りができません。" },
    ],
    sourceUrls: [
      "https://www.kobe-park.or.jp/azur/fishing/",
      "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2023/09/R5_kyo_002-1.pdf",
      "https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh00000069ov-att/20250423kisyahappyou.pdf",
      "https://www.kkr.mlit.go.jp/plan/happyou/thesises/rjb68j0000023n43-att/a1786326194718.pdf",
      "https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh000000bdb1-att/251205_kisyahappyou.pdf",
      "https://www.kkr.mlit.go.jp/himeji/kaigan/taisakukentou/d97e9g00000046jl-att/251211_tougoubann.pdf",
      "https://fishingmax.co.jp/fishingpost/1595812",
      "https://fishingmax.co.jp/fishingpost/1619990",
      "https://www.kobe-park.or.jp/azur/information/%e5%9b%bd%e4%ba%a4%e7%9c%81%e6%89%80%e7%ae%a1%e8%ad%b7%e5%b2%b8%e7%a9%ba%e6%b4%9e%e8%aa%bf%e6%9f%bb%e3%81%ae%e5%ae%9f%e6%96%bd/",
      "https://www.city.kobe.lg.jp/a53249/252231381419.html",
      "https://www.kobe-park.or.jp/azur/access/",
      "https://www.kobe-park.or.jp/azur/info/",
      "https://www.kobe-park.or.jp/azur/handicapped/",
      "https://fishingmax.co.jp/fishingpost/1719650",
      "https://fishingmax.co.jp/fishingpost/1718227",
      "https://fishingmax.co.jp/fishingpost/1714230",
      "https://fishingmax.co.jp/fishingpost/1705786",
    ],
  },
  // 葉山港
  "hayama-port": {
    confirmedAt: "2027-01-01",
    summary: "葉山港で釣りができるのはA防波堤だけです。ただし、舗装の補修工事で2026年11月17日から2027年2月下旬ごろまで閉鎖中です。この間、港内に釣りができる場所はありません。再開後も、先端の赤灯台から35mと港内側は釣り禁止で、投げ釣りとまきえ・コマセも使えません。",
    points: [
      { name: "A防波堤（沖側、先端35mを除く）", status: "limited", official: true, note: "2027年2月下旬ごろまで工事で閉鎖中です。ふだんは港内で釣りができるただ一つの場所です。柵を乗り越える釣りは禁止です。釣りサイトでは、カワハギ、カサゴ、メジナ、クロダイなどが挙げられています（2023年8月更新）。" },
      { name: "A防波堤の先端（赤灯台）から35m", status: "banned", official: true, note: "葉山港の決まりで釣り禁止です。" },
      { name: "A防波堤の港内側", status: "banned", official: true, note: "港内側は全区域で釣り禁止です。" },
      { name: "防災護岸・ケーソンの上", status: "banned", official: true, note: "管理事務所が、危険なので釣りをしないよう求めています。" },
      { name: "南物揚場", status: "banned", official: true, note: "神奈川県の案内で立入禁止とされています。" },
    ],
    facilities: [
      { label: "利用時間", text: "防波堤が開くのは8時30分からです。閉門は4〜6月と9月が18時、7〜8月が19時、10〜3月が17時です。荒天のときは閉まることがあります。いまは工事で閉鎖中です。休港日（火曜、祝日なら水曜。7・8月は無休）と12月29日〜1月3日も使えません。" },
      { label: "駐車場", text: "129台。5時〜22時で、時間外は出し入れできません。普通車は1時間310円、1日の上限は1,550円です。二輪車は1時間160円、上限800円です。日曜は朝市で混みます。" },
      { label: "トイレ", text: "釣りサイトによると、駐車場の横の公園と港の入口の2か所にあります（2020〜2023年の記事）。" },
      { label: "釣具店・エサ", text: "釣りサイトに、葉山町堀内の葉山釣具センターが載っています（2020年の記事。営業時間は店に確認を）。" },
      { label: "アクセス", text: "JR逗子駅から京急バスで約12分、逗子・葉山駅から約10分。「鐙摺」で降りて徒歩3分です。" },
    ],
    catches: [
    ],
    faqs: [
      { question: "葉山港はいま釣りができますか？", answer: "できません。釣りができるA防波堤が、2026年11月17日から2027年2月下旬ごろまで工事で閉鎖されています。" },
      { question: "葉山港で投げ釣りやサビキのコマセは使えますか？", answer: "どちらも禁止です。投げ釣りはおもりが漁船に当たった例があります。まきえ・コマセは海を守るために使えません。" },
      { question: "葉山港で夜釣りや朝まずめの釣りはできますか？", answer: "できません。開くのは8時30分で、閉門は季節により17時〜19時です。" },
      { question: "葉山港の駐車場はいくらですか？", answer: "普通車は1時間310円、1日の上限は1,550円です。利用は5時〜22時です。" },
    ],
    sourceUrls: [
      "https://www.hayama-port.jp/news/2026/12/09/%E3%80%90%E6%9B%B4%E6%96%B0%E3%80%91%E9%98%B2%E6%B3%A2%E5%A0%A4%E5%B7%A5%E4%BA%8B%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B%EF%BC%8811%E6%9C%8817%E6%97%A5%EF%BD%9E2%E6%9C%88%E4%B8%8B%E6%97%AC/",
      "https://www.hayama-port.jp/facilities/",
      "https://www.hayama-port.jp/beginner/",
      "https://turiba.tokyo/2022/11/12/hayamakou-fishing/",
      "https://www.pref.kanagawa.jp/docs/wk7/cnt/f11988/p36331.html",
      "https://www.hayama-port.jp/access/",
      "https://tsurimap.net/kanagawa/hayama-abuzurikou",
    ],
  },
  // 真名瀬漁港
  "manase-gyoko": {
    confirmedAt: "2027-01-01",
    summary: "真名瀬漁港の防波堤は、漁業関係者のほかは立入禁止です。消波ブロックにも入れません。葉山町の広報（2009年）が「一般の利用不可」として知らせています。港の内側の岸壁で釣りができるかは、公式の案内で確かめられませんでした。",
    points: [
      { name: "防波堤", status: "banned", official: true, note: "葉山町の広報（2009年5月号とみられる）が、漁業関係者のほかは立入禁止と知らせています。釣りサイトも、外側（西側）の堤防はフェンスで閉じられていると書いています。" },
      { name: "消波ブロック（テトラ）", status: "banned", official: true, note: "葉山町の広報で立入禁止とされています。" },
      { name: "港の内側の岸壁・東側の波止", status: "unknown", official: true, note: "公式の可否は確かめられていません。東側（右側）は昼に竿を出せるとする釣りサイトと、漁港を釣り禁止とするサイトがあります。夜は立入禁止とするサイトもあります。漁船の出入りと作業がある港です。" },
    ],
    facilities: [
      { label: "駐車場", text: "町営の真名瀬駐車場（葉山町一色2516-1）、50台、24時間。7〜8月のほかは、平日20分100円（最初の20分無料、入庫から12時間で上限500円）、土日祝15分100円（最初の15分無料、上限1,000円）。7〜8月は30分500円で、上限は平日2,500円、土日祝はなし。" },
      { label: "トイレ", text: "釣りサイトによると、港の東側の駐車場の近くにあります。" },
      { label: "アクセス", text: "JR逗子駅か逗子・葉山駅から、海岸回りの京急バスで「真名瀬」下車です。" },
    ],
    catches: [
    ],
    faqs: [
      { question: "真名瀬漁港は釣り禁止ですか？", answer: "防波堤と消波ブロックは立入禁止です。港の内側の岸壁の可否は、公式の案内で確かめられていません。現地の掲示に従ってください。" },
      { question: "真名瀬漁港の堤防に入れますか？", answer: "入れません。町の広報で、漁業関係者のほかは立入禁止とされています。" },
      { question: "真名瀬漁港に駐車場はありますか？", answer: "町営の真名瀬駐車場が50台あります。24時間使えます。7〜8月は料金が上がります。" },
    ],
    sourceUrls: [
      "https://www.town.hayama.lg.jp/material/files/group/2/01498088.pdf",
      "https://uosoku.com/home/kanto/kanagawa/miura/manase/",
      "https://tsuriba.info/spot/460",
      "https://higashimaru.net/manase-gyoko/",
      "https://bonjourphoto.yokohama/hayama-aoriika.html",
      "https://www.town.hayama.lg.jp/soshiki/sangyou/1/1337.html",
      "https://www.town.hayama.lg.jp/soshiki/sangyou/1/7935.html",
      "https://www.town.hayama.lg.jp/soshiki/sangyou/1/7406.html",
    ],
  },
  // 石狩湾新港
  "ishikari-shinko": {
    confirmedAt: "2027-01-01",
    summary: "石狩湾新港に、釣り用として開放された施設はありません。一般に開放されているのは、樽川プロムナード、中央西海浜、花畔ふ頭駐車場の3か所です。ふ頭の立入制限区域と防波堤は立入禁止です。2026年は春にニシンとカレイ、初夏にマメイカ、秋にチカの釣果があります。",
    points: [
      { name: "樽川プロムナード", status: "limited", official: true, note: "一般に開放された施設です。釣り用の施設ではありません。荷役や工事のときは立入禁止です。落水に気をつけてください。" },
      { name: "花畔ふ頭駐車場", status: "limited", official: true, note: "一般に開放された施設です。隣の岸壁や荷さばき地が開放されているという意味ではありません。荷役や工事のときは立入禁止です。" },
      { name: "中央西海浜", status: "limited", official: true, note: "一般に開放された施設です。中央地区の海浜地は、がけ崩れや車の転落のおそれがあるため、車の乗り入れが規制されています。解除の見通しはありません。路上駐車もできません。" },
      { name: "東・西・樽川・花畔・中央ふ頭の立入制限区域", status: "banned", official: true, note: "フェンスとゲートの中は、法律により関係者のほかは入れません。ゲートが開いていても同じです。" },
      { name: "防波堤・防砂堤・消波ブロック", status: "banned", official: true, note: "外海に近く大きな波が来るため、立入禁止です。管理組合は、立入禁止の区域に入ると軽犯罪法違反で検挙されるとしています。" },
      { name: "東埠頭の制限区域の外", status: "unknown", official: true, note: "一般開放の3か所に、東埠頭は入っていません。釣り情報サイトも、立入禁止の部分が多いとしています。竿を出せる場所の公式な案内は見つかりませんでした。" },
    ],
    facilities: [
      { label: "駐車場", text: "一般に開放された花畔ふ頭駐車場があります。台数と利用時間は確かめられていません。各ふ頭のゲートの周りと、周辺の道路への駐車は禁止です。" },
      { label: "トイレ", text: "樽川埠頭と東埠頭の付近にあるという案内があります（釣り情報サイト）。" },
    ],
    catches: [
      { month: "2026-11", text: "11月5日の釣具店の記事。夜のサビキでチカ約30匹。埠頭の名前は書かれていません。" },
      { month: "2026-05", text: "5月22日の釣具店の記事。早朝のエギングなどでマメイカ4匹。" },
      { month: "2026-05", text: "5月13日、サビキとジグサビキでニシン。30cm以上が多く、1人で10匹以上の人もいました（釣具店が聞いた話）。" },
      { month: "2026-04", text: "4月27日の釣具店の記事。足元に仕掛けを垂らす釣りで、クロガシラカレイの良型とニシン。" },
    ],
    faqs: [
      { question: "石狩湾新港に釣りができる場所はありますか？", answer: "釣り用に開放された施設はありません。一般に開放されているのは、樽川プロムナード、中央西海浜、花畔ふ頭駐車場です。荷役や工事のときは入れません。" },
      { question: "ゲートが開いていれば入れますか？", answer: "入れません。管理組合は、ゲートが開いていても関係者のほかは立入禁止としています。" },
      { question: "防波堤で釣りはできますか？", answer: "できません。防波堤、防砂堤、消波ブロックは立入禁止です。" },
      { question: "ニシンはいつ釣れますか？", answer: "2026年は4月27日と5月13日の釣果が、釣具店の記事にあります。5月は30cm以上が中心でした。" },
    ],
    sourceUrls: [
      "https://www.ishikari-bay-newport.jp/syswp/wp-content/uploads/2025/05/b55da864b28663cfc03c68607ab48d73.pdf",
      "https://www.ishikari-bay-newport.jp/syswp/wp-content/uploads/2025/05/4b5271a6643e25c19597210dec0bbbe4.pdf",
      "https://hokkaidorockfish.com/2026/04/27/ishikariwan-shinko-fishing-guide/",
      "https://www.ishikari-bay-newport.jp/%e7%ab%8b%e5%85%a5%e5%88%b6%e9%99%90%e3%80%81%e6%b5%b7%e6%b5%9c%e5%9c%b0%e5%88%a9%e7%94%a8%e3%80%81%e6%94%be%e7%bd%ae%e7%ad%89%e7%a6%81%e6%ad%a2%e5%8c%ba%e5%9f%9f/",
      "https://www.ishikari-bay-newport.jp/topics/restrictedaccess/",
      "https://uosoku.com/home/hokai/dounan/ishi/",
      "https://fishland.jp/2026/11/%e2%98%86%e3%82%b5%e3%83%93%e3%82%ad%e9%87%a3%e3%82%8a%e3%81%a7%e3%83%81%e3%82%abget%e2%98%86/",
      "https://fishland.jp/2026/05/%E2%98%86%E7%9F%B3%E7%8B%A9%E6%96%B0%E6%B8%AF%E3%83%9E%E3%83%A1%E3%82%A4%E3%82%AB%E6%83%85%E5%A0%B1%E2%98%86/",
      "https://fishland.jp/2026/05/%E7%9F%B3%E7%8B%A9%E6%96%B0%E6%B8%AF-%E3%83%8B%E3%82%B7%E3%83%B3%E9%87%A3%E6%9E%9C%E6%83%85%E5%A0%B1-%EF%BC%95%E6%9C%88%EF%BC%91%EF%BC%93%E6%97%A5/",
      "https://fishland.jp/2026/04/4-27-%E2%98%86%E7%9F%B3%E7%8B%A9%E6%96%B0%E6%B8%AF%E3%81%AE%E9%87%A3%E6%9E%9C%E6%83%85%E5%A0%B1%E2%98%86/",
    ],
  },
  // 検見川浜突堤
  "kemigawahama-tottei": {
    confirmedAt: "2027-01-01",
    summary: "検見川の浜には突堤が3基あり、沖側や一部は柵で閉じられていると釣りサイトが伝えています。千葉県は2023年10月の案内で、突堤は危険なので絶対に立ち入らないよう求めていました。そのページは2027年1月1日に開けなくなっており、いまの扱いは公式に確かめられていません。出かける前に、千葉県の千葉港湾事務所（043-246-6201）に確かめるのが確実です。",
    points: [
      { name: "東突堤", status: "unknown", official: false, note: "釣りサイトは、沖側が立入禁止で、手前で釣る人がいると書いています。公式の許可は確かめられていません。" },
      { name: "中央突堤", status: "unknown", official: false, note: "釣りサイトは、柵があり先端側は立入禁止と書いています。公式の許可は確かめられていません。" },
      { name: "西突堤", status: "unknown", official: false, note: "釣りサイトは、途中にフェンスがあり、その先は釣り禁止と書いています。公式の許可は確かめられていません。" },
    ],
    facilities: [
      { label: "駐車場", text: "稲毛ヨットハーバー駐車場は普通車1回500円です。7時30分〜22時（7・8月は6時30分から）。" },
      { label: "駐車場", text: "稲毛海浜公園の第1・第2駐車場は6時〜23時。普通車は3時間まで400円、以降30分ごとに100円、1日最大1,000円（プール期間は1回1,000円）。" },
      { label: "トイレ", text: "釣りサイト2件が「あり」としています。場所の公式の案内は確かめられていません。" },
    ],
    catches: [
    ],
    faqs: [
      { question: "検見川浜突堤の駐車場はいくらですか？", answer: "稲毛ヨットハーバー駐車場は普通車1回500円で、7時30分〜22時です（7・8月は6時30分から）。稲毛海浜公園の第1・第2駐車場は3時間まで400円、1日最大1,000円です（プール期間は1回1,000円）。" },
      { question: "検見川浜突堤で夜釣りはできますか？", answer: "夜の釣りを認める公式の案内は見つかっていません。県は2023年10月の案内で突堤に立ち入らないよう求めていました。" },
    ],
    sourceUrls: [
      "https://bonjourphoto.yokohama/kemihawa-tottei.html",
      "https://uosoku.com/home/kanto/chiba/chiba/kemi/",
      "https://www.city.chiba.jp/toshi/koenryokuchi/kanri/chuo-mihama/inagekaihinkoenaccess.html",
      "https://jpcmap.com/fishing/map/chiba/tokyowan/kemigawahama-jetty",
    ],
  },
  // 敦賀新港
  "tsuruga-shinko-fukui": {
    confirmedAt: "2027-01-01",
    summary: "竿を出せるのは、鞠山海遊パークの北側にある「鞠山北魚釣り護岸」です。親水護岸フェリオスは釣り禁止、防波堤は立入禁止です。観光協会は、小アジ、サヨリ、アオリイカ、カサゴなどが釣れると案内しています。2026年は11月にツバス、12月にサワラとサゴシの釣果があります。",
    points: [
      { name: "鞠山北魚釣り護岸", status: "ok", official: true, note: "釣り用の護岸です。高さ約1.2mの柵があります。小アジ、イワシ、サヨリ、アオリイカ、メバル、カサゴなどが釣れると、観光協会が案内しています。改修工事は終わり、入場規制は2025年4月1日に解除されました。強風や波浪の注意報が出た日の釣りは、県が危険だと呼びかけています。" },
      { name: "親水護岸フェリオス", status: "banned", official: true, note: "鞠山海遊パークの中にある、散歩や眺めのための護岸です。釣りは禁止です。" },
      { name: "鞠山の防波堤（柵の外）", status: "banned", official: true, note: "立入禁止です。高波と転落の危険があります。釣り護岸の先端の柵より先にも入れません。" },
      { name: "敦賀港の岸壁", status: "banned", official: true, note: "県の敦賀港湾事務所は、防波堤や岸壁での釣りをやめるよう求めています。柵がなく、海への転落や津波のときの避難に危険があるためです。" },
    ],
    facilities: [
      { label: "駐車場", text: "つり公園の入口に専用の駐車場があります（無料）。約65台と、奥に約20台という案内があります（台数は釣りブログによる）。路上駐車は禁止です。" },
      { label: "トイレ", text: "公園にトイレと自動販売機があります。トイレの手洗い場で魚をさばいたり洗ったりしないよう、県が求めています。" },
      { label: "料金", text: "入場は無料です。" },
    ],
    catches: [
      { month: "2026-12", text: "12月31日、ルアーで50cmのサゴシ1匹。12月10日、ショアジギングで75cmのサワラ1匹。" },
      { month: "2026-11", text: "11月24日、ショアジギングでツバス1匹。" },
    ],
    faqs: [
      { question: "敦賀新港で釣りができる場所はどこですか？", answer: "鞠山海遊パークの北側にある、鞠山北魚釣り護岸です。親水護岸フェリオスは釣り禁止、防波堤は立入禁止です。" },
      { question: "護岸の工事は終わりましたか？", answer: "はい。国の敦賀港湾事務所が、入場規制を2025年4月1日に解除したと知らせています。" },
      { question: "敦賀新港に駐車場とトイレはありますか？", answer: "どちらもあります。駐車場は無料で、つり公園の入口にあります。路上駐車は禁止です。" },
      { question: "冬も釣れますか？", answer: "2026年12月は、ショアジギングのサワラ（10日、75cm）とルアーのサゴシ（31日、50cm）の釣果があります。" },
    ],
    sourceUrls: [
      "https://tsuruga-kanko.jp/spot/nature/mariyama-sea-park/",
      "https://www.tsuruga.pa.hrr.mlit.go.jp/file/topic/2024/88ee89f9.pdf",
      "https://www.pref.fukui.lg.jp/doc/tu-kouwan/index.html",
      "https://akkeysblog.com/turugasinnkou-point/",
      "https://www.johshuya.co.jp/",
    ],
  },
  // 留萌港
  "rumoi-port": {
    confirmedAt: "2027-01-01",
    summary: "留萌港の防波堤はすべて立入禁止です。古丹浜・北岸・三泊の3つのふ頭にも入れません。釣りの記録は南岸壁（大町側）に集まり、春はニシン、夏から秋はハゼ、シャコ、サバ、秋はマメイカが釣れています。",
    points: [
      { name: "南岸壁（大町側）", status: "limited", official: false, note: "留萌市の立入禁止区域の一覧に、名前がない岸壁です。釣ってよいと市が公表しているわけではありません。現地の看板で確かめてください。ニシン、カレイ、ハゼ、シャコ、サバ、マメイカの記録があります。作業の車の通り道をふさがないでください。" },
      { name: "大町地区船溜の防波堤", status: "banned", official: true, note: "留萌市の図で立入禁止の色が付いている防波堤です。南岸壁の近くなので、市の図と看板で範囲を確かめてください。" },
      { name: "南防波堤・西防波堤・北防波堤・北外防波堤", status: "banned", official: true, note: "留萌市は、港内のすべての防波堤を立入禁止にしています。古い記事に釣り場として載っていても入れません。" },
      { name: "三泊ふ頭（三泊地区）", status: "banned", official: true, note: "港湾の関係者のほかは立入禁止です。外国の船がいない日も入れません。三泊地区の一部の区域も立入禁止です。" },
      { name: "古丹浜ふ頭・北岸ふ頭", status: "banned", official: true, note: "フェンスとゲートがあります。船がいない日も、関係者のほかは入れません。" },
    ],
    facilities: [
      { label: "駐車場", text: "道の駅るもいの駐車場を使えるという案内があります。台数は確かめられていません。" },
      { label: "トイレ", text: "港の中に公衆トイレがあり、卸売市場の前から近いという案内があります（釣り情報サイト）。" },
    ],
    catches: [
      { month: "2026-12", text: "12月5日、南岸壁の投げ釣りでハゼ。15〜20cmで、よく釣れた人で3〜4匹。" },
      { month: "2026-10", text: "10月10日の夜、南岸壁でマメイカ。胴長5〜8cmで、よく釣れた人で20匹ほど。シャコ約20cmが8匹、ハゼも10匹ほど釣れました。" },
      { month: "2026-09", text: "9月12日、南岸壁のサビキで小型のサバが50匹。" },
      { month: "2026-07", text: "7月25日、南岸壁の投げ釣りでハゼ。10〜20cmで、よく釣れた人は20匹以上。" },
      { month: "2026-03", text: "3月4日、南岸壁のサビキでニシン。27〜40cmで、平均30〜50匹。3月7日は30cm前後が2人で12匹です。" },
    ],
    faqs: [
      { question: "留萌港の防波堤で釣りはできますか？", answer: "できません。留萌市が、港内のすべての防波堤を立入禁止にしています。" },
      { question: "三泊ふ頭には入れますか？", answer: "入れません。船がいない日も、港湾の関係者のほかは立入禁止です。" },
      { question: "留萌港のニシンはいつ釣れますか？", answer: "2026年は2月下旬から3月中旬に、南岸壁のサビキで釣果の記録があります。3月4日は平均30〜50匹でした。" },
      { question: "留萌港でシャコは釣れますか？", answer: "2026年は7月から10月に、南岸壁の投げ釣りで記録があります。8月22日は15〜20cmが3〜10匹でした。" },
    ],
    sourceUrls: [
      "https://www.e-rumoi.jp/content/000077071.pdf",
      "https://www.e-rumoi.jp/keizai/kei_00017.html",
      "https://tsuriba-hokkaido.hatenablog.com/entry/2026/12/04/102008",
      "https://uosoku.com/home/hokai/douto/rum/",
    ],
  },
  // 本荘人工島（播磨新島）
  "honjo-jinkoutou": {
    confirmedAt: "2027-01-01",
    summary: "兵庫県播磨町新島の人工島です。釣り場として案内されているのは、西端から伸びる赤灯波止と、南側のテトラの護岸です。西側の岸壁などには立入禁止の場所があると釣りサイトや釣具店が伝えています。2026年は6月と12月に、赤灯波止の投げ釣りでキスの釣果があります。釣りの可否についての県や町の公式の案内は見つかりませんでした。",
    points: [
      { name: "赤灯波止（西端の防波堤）", status: "unknown", official: false, note: "釣り雑誌や釣具店が釣り場として紹介しています。長さ約300m、幅が広く平らで、テトラはありません。手すりはなく、潮が速い場所です。波に弱いので、荒れてきたら早めに引き上げます。県の公式の可否は確かめられていません。" },
      { name: "南側の護岸（テトラ帯）", status: "unknown", official: false, note: "赤灯波止の付け根から東へ約1.2km続きます。足場は悪く、滑りにくい靴が要ります。メバル、カサゴ、チヌなどの釣り場として紹介されています。県の公式の可否は確かめられていません。" },
      { name: "西側の岸壁", status: "banned", official: false, note: "フェンスで閉じられ立入禁止だと、釣りサイトが伝えています（2024年11月更新）。公式の公表は見つかっていません。" },
      { name: "北側・橋の近くの岸壁", status: "unknown", official: false, note: "情報が分かれます。車を横付けして釣れるとするサイトと、赤灯波止と南側の護岸のほかは釣り・立入とも禁止とするサイトがあります。現地の表示に従ってください。" },
      { name: "工場の敷地", status: "banned", official: false, note: "島の大部分は工場の敷地です。釣具店の地図も、立入禁止や釣り禁止の区間が多いとしています（2022年11月時点）。" },
    ],
    facilities: [
      { label: "駐車場", text: "南側の護岸の近く、新島南緑地の横に無料の駐車場があります。約30台とする釣りサイトがあります。赤灯波止の近くは道の両側に車が並び、通りにくくなります。" },
      { label: "トイレ", text: "新島南緑地の駐車場の近くに公衆トイレがあります。赤灯波止からは約900m離れています。" },
    ],
    catches: [
      { month: "2026-12", text: "12月1日。波止の先端の投げ釣りで、13〜19cmのキス5匹と16cmのハゼ。" },
      { month: "2026-06", text: "6月19日。波止の先端の投げ釣りで、8〜18cmのキス11匹。" },
      { month: "2026-06", text: "6月11日。赤灯の西側の投げ釣りで、10〜22cmのキス24匹。" },
    ],
    faqs: [
      { question: "本荘人工島は釣り禁止ですか？", answer: "島の全部が禁止という公式の発表は見つかっていません。ただし、西側の岸壁などに立入禁止の場所があるとされています。フェンスと現地の表示に従ってください。" },
      { question: "本荘人工島で足場がよいのはどこですか？", answer: "西端の赤灯波止です。幅が広く平らですが、手すりはありません。ライフジャケットを着けてください。" },
      { question: "本荘人工島に駐車場とトイレはありますか？", answer: "新島南緑地の横に無料の駐車場があり、近くに公衆トイレもあります。" },
    ],
    sourceUrls: [
      "https://www.tsurisoku.com/news/83872/",
      "https://tsuriba-navi.com/honjyo-jinkoutou/",
      "https://www.taikobo.net/place/map/pdf/shinmei_06.pdf",
      "https://rental-boatfishing.com/archives/6703",
      "https://tokyo360photo.com/honjo-artificial-island",
      "https://oidonkisu.livedoor.blog/archives/30968462.html",
      "https://oidonkisu.livedoor.blog/archives/30177402.html",
      "https://oidonkisu.livedoor.blog/archives/30131748.html",
    ],
  },
  // 八戸港館鼻漁港
  "hachinohe-tatehana-gyokou6": {
    confirmedAt: "2027-01-01",
    summary: "館鼻漁港は、日曜の朝市が開かれる岸壁のある大きな漁港です。イワシ、サバ、アジの釣り場として知られますが、釣りを認めるとも禁止とも書いた公式の案内は見つかっていません。漁の作業が優先で、朝市の日は車と人で混みます。",
    points: [
      { name: "館鼻漁港の岸壁", status: "unknown", official: false, note: "釣りサイトは、北側の岸壁が人気で、イワシ、サバ、アナゴ、アイナメなどが釣れるとしています。釣りの可否の公式の案内は見つかっていません。漁の作業のじゃまになる所には入らず、停めないでください。" },
      { name: "港の中のサケ釣り", status: "limited", official: true, note: "サケの資源を守るため、10月1日〜12月31日は手釣りとさお釣りでサケをとることが制限されています。区域は、八太郎北防波堤から蕪島にいたる線と、新井田川・馬淵川の河口に囲まれた範囲です。館鼻はこの内側です。" },
      { name: "八太郎3号ふ頭緑地（別の場所の海釣り施設）", status: "unknown", official: true, note: "県は「八戸港で唯一の海釣り施設」がある緑地と紹介しています。2021年の案内なので、いまの開き方は県の八戸港管理所に確かめてください。" },
    ],
    facilities: [
      { label: "駐車場", text: "朝市の駐車場は約500台です（2023年の雑誌の記事）。朝市の日は満車や渋滞があります。" },
      { label: "トイレ", text: "公衆トイレが1か所あります。朝市の時間は仮設トイレが増えます（2023年の雑誌の記事）。" },
      { label: "利用時間", text: "朝市は3〜12月の日曜、4時〜8時30分ごろです。冬の朝市は第三魚市場A会場で開かれます。" },
    ],
    catches: [
      { month: "2026-11", text: "八戸港のアジングでアジ11〜14cmが17匹、サバ22〜23cmが3匹、メバル2匹。11月14日、釣具店の記録（港内の場所の記載なし）。" },
      { month: "2026-10", text: "八戸港でアジ12〜13cmが4匹、サバ20〜22cmが3匹、メバル20cmが1匹。10月20日、釣具店の記録（場所の記載なし）。" },
      { month: "2026-09", text: "八戸港のアジングでアジ12〜13cmが5匹。9月12日、釣具店の記録（場所の記載なし）。" },
      { month: "2025-12", text: "八戸港のアジングでアジ15〜17cmが20匹。12月24日、釣具店の記録（場所の記載なし）。" },
      { month: "2025-10", text: "舘鼻岸壁の周辺でシャコ、カジカ、ハゼ、メバル、クロソイ、アジ、サバ。青イソメのエサ。10月3日、釣具店の記録。" },
    ],
    faqs: [
      { question: "館鼻漁港は釣り禁止ですか？", answer: "禁止とも認めるとも書いた公式の案内は見つかっていません。看板がないことは許可の印ではないので、現地の掲示と漁港の人の指示に従ってください。" },
      { question: "朝市の日も釣りができますか？", answer: "朝市は3〜12月の日曜、朝4時〜8時30分ごろに岸壁で開かれます。駐車場も混むので、この時間の釣りは向きません。" },
      { question: "サケは釣ってもいいですか？", answer: "港の中では、10月1日〜12月31日に手釣りとさお釣りでサケをとることが制限されています。" },
    ],
    sourceUrls: [
      "https://t.turihiroba.com/turiba3/aomorihatinohekou.html",
      "https://uosoku.com/home/touhoku/aomori/hachino/",
      "https://hama-angler.com/archives/34579",
      "https://www.pref.aomori.lg.jp/soshiki/kaiku/files/kiseizutoubu.pdf",
      "https://www.pref.aomori.lg.jp/soshiki/kendo/ha-kokan/sanpo.html",
      "https://www.bepal.net/archives/324050",
      "http://minatonichiyouasaichikai.com/",
      "http://www.johshuya.co.jp/shop/choka.php?s=88&no=5356445",
      "http://www.johshuya.co.jp/shop/choka.php?s=88&no=5339297",
      "http://www.johshuya.co.jp/shop/choka.php?s=88&no=5314439",
      "https://www.johshuya.co.jp/shop/choka.php?s=88&no=5146841",
      "http://www.johshuya.co.jp/shop/choka.php?s=88&no=5087076",
    ],
  },
  // 小名浜港アクアマリンパーク
  "onahama-aquamarine-park6": {
    confirmedAt: "2027-01-01",
    summary: "小名浜港で釣りができるのは、2号ふ頭の先端部と、いわきサンマリーナの釣り桟橋の2か所だけです。ほかの岸壁での釣りと、20m以上の投げ釣りは禁止です。港ではアジ、サバ、イワシのほか、マコガレイの記録があります。",
    points: [
      { name: "2号ふ頭の先端部（釣り指定区域）", status: "limited", official: true, note: "アクアマリンパークの中で釣りができる場所です。時間の制限はなく、照明は22時に消えます。船が近づいたら場所を空けます。20m以上の投げ釣りは禁止です。" },
      { name: "いわきサンマリーナ釣り桟橋（剣浜緑地）", status: "limited", official: true, note: "時間が決まっています。5〜8月は8時30分〜18時30分、10〜2月は16時30分まで、ほかの月は17時30分まで（国の案内、2023年10月更新）。夜は閉鎖されるので、入口の掲示で確かめてください。20m以上の投げ釣りは禁止です。" },
      { name: "上の2か所以外の岸壁", status: "banned", official: true, note: "指定された場所の外での釣りは禁止です。立入禁止や立入制限の区域もあります。県の釣りマップで確かめられます。" },
    ],
    facilities: [
      { label: "駐車場", text: "県の資料では1,708台です。アクアマリンパーク交流館の北側に乗用車210台、大型バス3台分があり、倉庫の西側にも停められます。" },
      { label: "トイレ", text: "道の駅いわき・ら・ら・ミュウのトイレは24時間使えます。交流館2号にもあり、多目的トイレもあります。" },
      { label: "利用時間", text: "2号ふ頭の釣り指定区域は時間の制限なし（照明は22時まで）。サンマリーナの釣り桟橋は8時30分からで、終わりは月によって16時30分〜18時30分です。" },
    ],
    catches: [
      { month: "2026-12", text: "小名浜港のアジングでアジ20〜25cmが15匹。12月17日、釣具店の記録（港内の場所の記載なし）。" },
      { month: "2026-11", text: "小名浜港のサビキでマイワシ、アジ（20cm超が多い）、サバ。投げでマコガレイ30〜40cm。泳がせでイナダ、ヒラメ、シーバス。11月22日、釣具店の記録（場所の記載なし）。" },
      { month: "2026-10", text: "小名浜港のサビキでアジ、サバ、マイワシ。10月20日、釣具店の記録（場所の記載なし）。" },
      { month: "2026-08", text: "小名浜港のサビキでアジ、サバ、小さいメジナ。数は少なめ。アクアマリン周辺でショゴ、ワカシを釣る人もいた。8月15日、釣具店の記録。" },
    ],
    faqs: [
      { question: "小名浜港で釣りができる場所はどこですか？", answer: "2号ふ頭の先端部と、いわきサンマリーナの釣り桟橋の2か所だけです。ほかの場所での釣りは禁止です。" },
      { question: "投げ釣りはできますか？", answer: "20m以上の投げ釣りは禁止です。" },
      { question: "夜釣りはできますか？", answer: "2号ふ頭の先端部は時間の制限がありませんが、照明は22時に消えます。サンマリーナの釣り桟橋は夜は閉まります。" },
    ],
    sourceUrls: [
      "https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html",
      "https://www.pa.thr.mlit.go.jp/onahama/030/040/20200101022000.html",
      "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html",
      "https://www.pref.fukushima.lg.jp/site/infra/onahama-p.html",
      "https://www.pref.fukushima.lg.jp/sec/41400a/facilities-amp.html",
      "http://www.johshuya.co.jp/shop/choka.php?s=233&no=5377909",
      "http://www.johshuya.co.jp/shop/choka.php?s=233&no=5361392",
      "http://www.johshuya.co.jp/shop/choka.php?s=233&no=5339574",
      "http://www.johshuya.co.jp/shop/choka.php?s=233&no=5297602",
    ],
  },
  // 千葉港中央埠頭
  "chiba-port-chuo-futo": {
    confirmedAt: "2027-01-01",
    summary: "竿を出せるとされるのは、千葉ポートパーク横の柵のある護岸（約500m）です。船が着くA〜H岸壁は国際船の保安の対象で、釣り場ではありません。クロダイやサッパの記録があります。",
    points: [
      { name: "ポートパーク横の柵のある護岸（約500m）", status: "limited", official: false, note: "柵があり、釣りサイト3件が釣りのできる場所としています。先端が立入禁止になる時期があるという記述もあります。県の公式の許可は見つかっていません。現地の表示に従ってください。" },
      { name: "千葉中央ふ頭 A〜H岸壁", status: "banned", official: true, note: "国際船が使う重要国際埠頭施設です。県は岸壁の前の水面を制限区域にしています。釣りサイトも、まわりのふ頭は全面立入禁止としています。" },
      { name: "アクアリンク裏のテトラ帯", status: "banned", official: false, note: "立入禁止の掲示があると釣りサイトが書いています。県の公式の案内は見つかっていません。" },
      { name: "ポートパークの人工の浜", status: "unknown", official: true, note: "釣りサイトの1件は、ふ頭以外は釣り禁止としています。県の公園の案内には、釣りの可否が書かれていません。" },
    ],
    facilities: [
      { label: "駐車場", text: "千葉ポートパークの駐車場は、6〜9月が9時〜21時、10〜5月が9時〜19時です。時間外は施錠され、翌日まで車を出せません。" },
      { label: "料金", text: "釣りサイトによると駐車は無料で、普通車302台（ポートタワー側245台、テニスコート側57台）です。" },
      { label: "トイレ", text: "公園の管理棟の近くにあります。釣り場からは少し離れています。" },
      { label: "釣具店・エサ", text: "すぐ近くに釣具店はないと釣りサイトが書いています。エサは先に用意してください。" },
    ],
    catches: [
      { month: "2026-11", text: "ポートタワー近くのシーガル広場でクロダイのウキフカセ。11月8日はエサを取られたが、釣果なし。釣具店の記録。" },
      { month: "2026-05", text: "ポートパークの釣り場でクロダイ36〜38cmを2匹、スズキ65cmを1匹。5月25日、釣具店の記録。" },
      { month: "2024-07", text: "中央ふ頭のサビキでサッパ20匹（最初の1匹は約12cm、2人の合計）。7月中旬の17〜19時ごろ。" },
      { month: "2024-04", text: "ポートパークの護岸のウキフカセで40cmを超えるクロダイ。4月10日。" },
    ],
    faqs: [
      { question: "千葉港の中央ふ頭は釣り禁止ですか？", answer: "船が着くA〜H岸壁は国際船の保安の対象で、釣り場ではありません。釣りサイトが釣り場としているのは、ポートパーク横の柵のある護岸だけです。" },
      { question: "夜釣りはできますか？", answer: "駐車場は6〜9月が21時、10〜5月が19時に閉まり、翌日まで車を出せません。夜の釣りの可否は公式の案内が見つかりません。" },
      { question: "どんな魚が釣れますか？", answer: "記録があるのはクロダイ、スズキ、サッパです。釣りサイトはアジ、イワシ、ハゼ、カレイ、ヒイカなども挙げています。" },
    ],
    sourceUrls: [
      "https://hama-angler.com/archives/35039",
      "https://uosoku.com/home/kanto/chiba/chiba/port/",
      "https://jpcmap.com/fishing/map/chiba/tokyowan/chiba-port-park",
      "https://www.pref.chiba.lg.jp/kouwan/hoantaisaku/suiiki.html",
      "https://www.pref.chiba.lg.jp/cs-chiba-k/kankou/chiba.html",
      "https://bonjourphoto.yokohama/chiba-port.html",
      "https://castingnet.jp/shop/choka_detail.php?s=20&no=5353028",
      "http://www.johshuya.co.jp/shop/choka.php?s=24&no=5241295",
      "https://tsurinews.jp/311633/",
      "https://tsurinews.jp/298572/",
    ],
  },
  // 奈多漁港
  "nata-port-breakwater": {
    confirmedAt: "2027-01-01",
    summary: "主な釣り場は、長さ約160mの西側の堤防です。東側はフェンスの先が立入禁止と、複数のサイトが伝えています。投げ釣りのキス、ルアーのサゴシ、カゴ釣りのアジの釣果があります。トイレはありません。",
    points: [
      { name: "西側の堤防（西波止）", status: "unknown", official: false, note: "長さ約160mです。港の内側と外側の両方に竿を出せます。内側はサビキのアジ、外側はキスやカレイが対象とされます。先端は漁船がよく通ります。釣りの可否の公式な案内は見つかっていないので、現地の表示に従ってください。" },
      { name: "東側の堤防（フェンスの手前）", status: "limited", official: false, note: "足場は広いとされます。フェンスが途中にあり、手前まで立入禁止とするサイトもあります。現地の看板を必ず確かめてください。" },
      { name: "東側のフェンスの先・高い堤防", status: "banned", official: false, note: "立入禁止、釣り禁止と、複数のサイトが伝えています。水の事故が起きた場所です。市の公式な発表は見つかっていません。" },
      { name: "消波ブロックの上", status: "limited", official: false, note: "東西どちらの消波ブロックの上も、釣りをしないよう地域情報サイトが注意しています。" },
      { name: "奈多海岸の砂浜（港の東西）", status: "unknown", official: false, note: "投げ釣りのキスと、ルアーのヒラメが対象です。サーファーも多いので、周りをよく見て投げてください。" },
    ],
    facilities: [
      { label: "駐車場", text: "港の中にとめられます。夏は有料です。遊漁船の案内では1台500円（2025年に改定、現金、漁港の出入口で支払い）。" },
      { label: "料金", text: "有料の時期は7〜9月で、以前は1台300円でした。いまの金額は遊漁船の案内で500円です。早朝に係の人がいないときは、出るときに払います。" },
      { label: "トイレ", text: "港の中に常設のトイレはありません。先にすませてください。" },
    ],
    catches: [
      { month: "2026-08", text: "8月2日の釣具店の投稿。奈多漁港と新宮漁港の堤防で、早朝の投げ釣りでキス。小型が中心です。" },
      { month: "2023-11", text: "11月21日、漁港の中の投げ釣りで、18〜20cmのキス20匹。" },
      { month: "2023-10", text: "10月4日の釣具店の投稿。奈多漁港など近くの漁港で、ルアーで40〜50cmのサゴシが1〜3匹。" },
      { month: "2021-07", text: "7月28日、早朝のカゴ釣りで、18cm前後のアジ20匹前後。" },
    ],
    faqs: [
      { question: "奈多漁港に立入禁止の場所はありますか？", answer: "東側のフェンスの先と高い堤防は、立入禁止と複数のサイトが伝えています。市の公式な発表は見つかっていません。" },
      { question: "奈多漁港の駐車場は無料ですか？", answer: "夏は有料です。遊漁船の案内では1台500円で、漁港の出入口で現金で払います。" },
      { question: "トイレはありますか？", answer: "ありません。釣り場に入る前にすませてください。" },
      { question: "奈多漁港のキスはいつ釣れますか？", answer: "釣具店の投稿では、2026年8月2日と2023年11月21日に投げ釣りの釣果があります。8月は小型が中心で、11月は18〜20cmでした。" },
    ],
    sourceUrls: [
      "https://fukuoka-leapup.jp/city/202502.47825",
      "https://tsurihack.com/1329",
      "https://fukuokaturi.net/%E5%A5%88%E5%A4%9A%E6%BC%81%E6%B8%AF%EF%BC%88%E7%A6%8F%E5%B2%A1%E5%B8%82%EF%BC%89%E9%87%A3%E3%82%8A%E5%A0%B4%E6%83%85%E5%A0%B1/",
      "https://k.turihiroba.com/turiba2/fukuokanatagyokou.html",
      "https://uosoku.com/home/kyuu/fukuoka/nata/",
      "https://yuuga-fishing.com/chuushajyou/",
      "https://ameblo.jp/hiramasalove/entry-12754213499.html",
      "https://www.e-angle.co.jp/chokaarea/fukuokaarea/",
    ],
  },
};
