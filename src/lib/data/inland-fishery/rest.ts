import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 漁協の区域が決まらず残っていた川・湖・河口のうち、もう一度調べて一次資料で決まったもの（2027-01-01 確認）。
 * 県をまたぐので1ファイルにまとめた。料金は、文字で読める公式のページで確かめたものだけを書く（PDFの料金表は載せない）。
 * 決まらなかったものと、登録しなかった理由は docs/fishing-ban-pref/inland.md
 */
export const REST_COOPS: InlandFisheryCoop[] = [
  {
    id: "ogurakawa",
    name: "小倉川漁業協同組合",
    shortName: "小倉川漁協",
    prefecture: "栃木県",
    officialUrl: "https://www.pref.tochigi.lg.jp/g02/suisan/r6gyogyouken.html",
    jurisdiction: { text: "壬生町の桑原用水堰から鹿沼市柏木の柏木養蚕場堰までの思川と、その支流。大芦川は、鹿沼市下大久保の下大久保堰から下流。", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/r604gyogyouken.pdf" },
    fees: [],
    seasons: [
      { fish: "アユ", period: "漁協が公示する解禁日〜翌年2月末", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
      { fish: "ヤマメ・サクラマス・イワナ", period: "漁協が公示する解禁日〜9/19", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
      { fish: "ニジマス", period: "4/1〜翌3/31", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
      { fish: "コイ", period: "6/1〜翌4/30", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
    ],
    rules: [
      { text: "思川の小倉堰（栃木市西方町本城）の上下流100mは、4/15〜6/30が釣り禁止", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
      { text: "粟野川（鹿沼市入粟野）の上五月不動滝から上流は1年中、宮内堰〜上五月不動滝は9/20〜翌年3月の第1土曜日が釣り禁止", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
      { text: "大芦川（思川の合流点〜下大久保堰）は、竿釣り以外は1年中禁止", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
      { text: "アユの餌釣りは禁止", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
      { text: "釣りができるのは日の出から日没まで（漁協が別に公示したときを除く）", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
      { text: "全長制限: ヤマメ・イワナ・サクラマス15cm、ウナギ25cm、コイ20cm（以下は採捕禁止）", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
      { text: "中学生以下は無料", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/oguragawa260324.pdf" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "sugenuma-camp",
    name: "菅沼キャンプ村（菅沼の釣り場）",
    shortName: "菅沼キャンプ村",
    prefecture: "群馬県",
    alsoPrefectures: [
      "栃木県",
    ],
    withoutFisheryRight: true,
    officialUrl: "https://www.sugenuma.com/fishing",
    jurisdiction: { text: "片品村東小川の菅沼。釣りができるのは、清水沼と弁天沼の手前だけ。", source: "https://www.sugenuma.com/fishing" },
    fees: [
      { label: "1人 日券", price: "2,500円", source: "https://www.sugenuma.com/fishing" },
      { label: "ボート 1そう", price: "3,850円", source: "https://www.sugenuma.com/fishing", note: "40そう限定で予約が必要" },
    ],
    seasons: [
      { fish: "マス類", period: "2026年は6/20〜10/18のうち、菅沼キャンプ村が決めた日だけ", source: "https://www.sugenuma.com/camp/1972.html" },
    ],
    rules: [
      { text: "岸からの釣りと、えさ釣りは禁止。ルアーかフライのボート釣りだけ", source: "https://www.sugenuma.com/fishing" },
      { text: "釣りの時間は8時〜17時", source: "https://www.sugenuma.com/fishing" },
      { text: "釣った魚はすべて放流。返しのない1本針を使う", source: "https://www.sugenuma.com/fishing" },
      { text: "ボートの持ち込みは禁止", source: "https://www.sugenuma.com/fishing" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "narusawako",
    name: "高崎市（鳴沢湖釣場管理事務所）",
    shortName: "高崎市",
    prefecture: "群馬県",
    withoutFisheryRight: true,
    officialUrl: "https://www.city.takasaki.gunma.jp/page/6469.html",
    jurisdiction: { text: "鳴沢湖。県の区画漁業権（わかさぎ養殖）を高崎市が受けていて、釣り場も市が開いている。", source: "https://www.pref.gunma.jp/uploaded/attachment/619742.pdf" },
    fees: [
      { label: "大人 日券", price: "520円", source: "https://www.city.takasaki.gunma.jp/page/6469.html", note: "中学生以下は無料" },
      { label: "貸しボート 1日", price: "2,090円", source: "https://www.city.takasaki.gunma.jp/page/6469.html", note: "半日は1,570円。1そう2人まで" },
      { label: "浮桟橋 1日 大人", price: "1,570円", source: "https://www.city.takasaki.gunma.jp/page/6469.html", note: "半日は1,040円" },
    ],
    seasons: [
      { fish: "ワカサギ", period: "2026年10/1〜2027年2/28", source: "https://www.city.takasaki.gunma.jp/page/6469.html" },
    ],
    rules: [
      { text: "釣り場の時間は6時30分〜16時", source: "https://www.city.takasaki.gunma.jp/page/6469.html" },
      { text: "休みは火曜日（祝日なら翌日）と12/29〜1/3", source: "https://www.city.takasaki.gunma.jp/page/6469.html" },
      { text: "2027年度は、県が堤体を調べるため、ワカサギ釣りは中止の見込み", source: "https://www.city.takasaki.gunma.jp/page/6469.html" },
      { text: "小学生以下は保護者といっしょに", source: "https://www.city.takasaki.gunma.jp/page/6469.html" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "marunuma-kankoso",
    name: "丸沼温泉 環湖荘（丸沼の釣り場）",
    shortName: "環湖荘",
    prefecture: "群馬県",
    withoutFisheryRight: true,
    officialUrl: "https://www.marunuma.com/fishing/",
    jurisdiction: { text: "片品村東小川の丸沼。環湖荘が釣り場を管理し、入漁券を出している。", source: "https://www.marunuma.com/fishing/" },
    fees: [
      { label: "大人 日券", price: "2,500円", source: "https://www.marunuma.com/fishing/", note: "小・中学生は1,200円。半日券はない" },
      { label: "貸しボート 1日", price: "2,900円", source: "https://www.marunuma.com/fishing/", note: "土日祝と特別解禁日・解禁日は3,300円" },
      { label: "貸しボート 半日（12時から）", price: "2,000円", source: "https://www.marunuma.com/fishing/" },
    ],
    seasons: [
      { fish: "ニジマスなど", period: "4月下旬〜11月末（解禁日は金精峠の開通日で決まる）", source: "https://www.marunuma.com/fishing/" },
    ],
    rules: [
      { text: "日没から朝（時期により6時か6時30分。特別解禁日は4時30分）までは釣りができない", source: "https://www.marunuma.com/fishing/" },
      { text: "サビキ・枝針・まき餌・パワーエッグ・リールのぶっこみ釣りは禁止", source: "https://www.marunuma.com/fishing/" },
      { text: "竿は2本以内。自分の舟の持ち込みとエンジンは禁止。舟釣りはライフジャケットを着る", source: "https://www.marunuma.com/fishing/" },
      { text: "持ち帰りは1人5尾まで。20cm以下は放流", source: "https://www.marunuma.com/fishing/" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "kondonuma",
    name: "近藤沼漁業協同組合",
    shortName: "近藤沼漁協",
    prefecture: "群馬県",
    officialUrl: "https://www.pref.gunma.jp/uploaded/attachment/602163.pdf",
    jurisdiction: { text: "館林市の近藤沼と、近苗橋から下流の近藤川。", source: "https://www.pref.gunma.jp/uploaded/attachment/162164.pdf" },
    fees: [],
    seasons: [
      { fish: "コイ・フナ・ウナギ", period: "1/1〜12/31", source: "https://www.pref.gunma.jp/uploaded/attachment/602163.pdf" },
      { fish: "ワカサギ", period: "10/1〜翌3/31", source: "https://www.pref.gunma.jp/uploaded/attachment/602163.pdf" },
    ],
    rules: [
      { text: "日の入りから日の出までは、沼の全体で釣り禁止", source: "https://www.pref.gunma.jp/uploaded/attachment/602163.pdf" },
      { text: "舟からの釣りは1年中禁止", source: "https://www.pref.gunma.jp/uploaded/attachment/602163.pdf" },
      { text: "竿は2本以内（手釣りは1本）", source: "https://www.pref.gunma.jp/uploaded/attachment/602163.pdf" },
      { text: "全長制限: コイ20cm、フナ10cm、ウナギ30cm（以下は採捕禁止）", source: "https://www.pref.gunma.jp/uploaded/attachment/602163.pdf" },
      { text: "小学生以下は遊漁券なしで釣りができる。中学生の日券は無料", source: "https://www.pref.gunma.jp/uploaded/attachment/602163.pdf" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "makitagawa",
    name: "牧田川漁業協同組合",
    shortName: "牧田川漁協",
    prefecture: "岐阜県",
    officialUrl: "https://www.pref.gifu.lg.jp/page/11131.html",
    jurisdiction: { text: "高田橋（養老町高田・直江）の下流端から上流の牧田川と、その支派川。", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/367981.pdf" },
    fees: [],
    seasons: [
      { fish: "アユ", period: "漁協が公表する日（5/11以降）〜12/31", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/503003.pdf" },
      { fish: "アマゴ", period: "漁協が公表する日（2/1以降）〜9/30", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/503003.pdf" },
      { fish: "ニジマス・オイカワ・ウナギ・ウグイ", period: "1/1〜12/31", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/503003.pdf" },
    ],
    rules: [
      { text: "1年中禁止の区域: 時発電所の堰堤の上下流20mと放水口の上下流50m、小倉・一之瀬・岩崎の各堰堤の上下流20m、三重用水の取水口の上下流20m、東谷川と赤尾川の合流点から上流", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/503003.pdf" },
      { text: "全長制限: アマゴ15cm、ウナギ30cm、ウグイ10cm（以下は採捕禁止）", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/503003.pdf" },
      { text: "小学生以下は無料。中学生は半額", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/503003.pdf" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "ijirako",
    name: "伊自良湖の釣り場（山県市が案内）",
    shortName: "伊自良湖",
    prefecture: "岐阜県",
    withoutFisheryRight: true,
    officialUrl: "https://www.city.yamagata.gifu.jp/site/yamanavi/8020.html",
    jurisdiction: { text: "山県市長滝の伊自良湖。", source: "https://www.city.yamagata.gifu.jp/site/yamanavi/8020.html" },
    fees: [
      { label: "ワカサギ（大人） 日券", price: "1,000円", source: "https://www.city.yamagata.gifu.jp/site/yamanavi/8020.html" },
      { label: "ワカサギ（子供） 日券", price: "500円", source: "https://www.city.yamagata.gifu.jp/site/yamanavi/8020.html" },
    ],
    seasons: [
      { fish: "ワカサギ", period: "9月中旬〜翌年の大型連休", source: "https://www.city.yamagata.gifu.jp/site/yamanavi/8020.html" },
    ],
    rules: [
      { text: "ワカサギ釣りの時間は、9月中旬〜11月末が6時〜17時、12月〜大型連休が6時30分〜16時30分", source: "https://www.city.yamagata.gifu.jp/site/yamanavi/8020.html" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "misuzuko",
    name: "美鈴湖ウテナ荘",
    shortName: "美鈴湖ウテナ荘",
    prefecture: "長野県",
    withoutFisheryRight: true,
    officialUrl: "https://misuzuko-tsuri.jp/herabuna",
    jurisdiction: { text: "松本市の美鈴湖。", source: "https://misuzuko-tsuri.jp/herabuna" },
    fees: [
      { label: "ヘラブナ 日券", price: "1,200円", source: "https://misuzuko-tsuri.jp/herabuna" },
      { label: "ヘラブナ 午後だけの券", price: "800円", source: "https://misuzuko-tsuri.jp/herabuna" },
    ],
    seasons: [],
    rules: [
      { text: "まき餌は禁止。残ったエサを湖に捨てない", source: "https://misuzuko-tsuri.jp/herabuna" },
      { text: "釣ったヘラブナは放す（例会・大会のほかは、フラシも禁止）", source: "https://misuzuko-tsuri.jp/herabuna" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "hijiriko",
    name: "麻績村（聖湖へら鮒釣り場）",
    shortName: "聖湖の釣り場",
    prefecture: "長野県",
    withoutFisheryRight: true,
    officialUrl: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html",
    jurisdiction: { text: "麻績村の聖湖にある、決められた5つの桟橋。", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" },
    fees: [
      { label: "一般 日券", price: "1,500円", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" },
      { label: "午後券（一般）", price: "800円", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" },
      { label: "中学生以下 日券", price: "800円", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" },
      { label: "ルアー 1回", price: "500円", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" },
    ],
    seasons: [
      { fish: "ヘラブナなど", period: "氷がとける4月上旬〜凍る12月中旬", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" },
    ],
    rules: [
      { text: "決められた桟橋のほかは、釣り禁止", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" },
      { text: "生エサは禁止。竿は21尺まで", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" },
      { text: "フラシ（魚を入れておく網）は禁止（大会などで許可があるときを除く）", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "tateshinako",
    name: "蓼科湖レジャーランド",
    shortName: "蓼科湖レジャーランド",
    prefecture: "長野県",
    withoutFisheryRight: true,
    officialUrl: "https://tateshina-kogen.com/",
    jurisdiction: { text: "茅野市の蓼科湖。", source: "https://tateshina-kogen.com/" },
    fees: [
      { label: "大人 日券", price: "1,000円", source: "https://tateshina-kogen.com/" },
    ],
    seasons: [],
    rules: [
      { text: "早朝に釣りをする人は、9時以降に精算に行く", source: "https://tateshina-kogen.com/" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "unosumaigawa",
    name: "鵜住居川漁業協同組合",
    shortName: "鵜住居川漁協",
    prefecture: "岩手県",
    officialUrl: "https://www.pref.iwate.jp/sangyoukoyou/suisan/naisuimen/1008532.html",
    jurisdiction: { text: "釜石市の鵜住居川水門の下流端から上流の鵜住居川と、その支流。", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumai.pdf" },
    fees: [],
    seasons: [
      { fish: "アユ（友釣・どぶ釣）", period: "7/1〜12/31のうち、漁協が決める期間", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumaikisoku.pdf" },
      { fish: "ヤマメ・イワナ", period: "3/1〜9/30", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumaikisoku.pdf" },
      { fish: "サクラマス", period: "3/1〜6/30", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumaikisoku.pdf" },
      { fish: "ウグイ", period: "1/1〜12/31", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumaikisoku.pdf" },
    ],
    rules: [
      { text: "鵜住居川の日ノ神橋から下流と、長内川の長内橋から下流は、9/1〜12/31が釣り禁止", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumaikisoku.pdf" },
      { text: "全長制限: ヤマメ・イワナ13cm、ウグイ10cm（以下は採捕禁止）", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumaikisoku.pdf" },
      { text: "小学生以下は無料。中学生と75歳以上は半額", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumaikisoku.pdf" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "iwamigawa",
    name: "岩見川漁業協同組合",
    shortName: "岩見川漁協",
    prefecture: "秋田県",
    officialUrl: "https://www.pref.akita.lg.jp/pages/archive/78926",
    jurisdiction: { text: "秋田市雄和の黒瀬橋から新屋の河口までの雄物川と、岩見川などの支流。雄物川水門から河口までの旧雄物川は除く。", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000074601_00/%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%86%85%E6%B0%B4%E9%9D%A2%E6%BC%81%E5%A0%B4%E8%A8%88%E7%94%BB.pdf" },
    fees: [],
    seasons: [
      { fish: "アユ", period: "7/1〜10/31のうち、漁協が決める期間", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000078926_00/12%E5%8F%B7%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf" },
      { fish: "イワナ・ヤマメ", period: "4/1〜9/20", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000078926_00/12%E5%8F%B7%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf" },
      { fish: "ウグイ", period: "1/1〜12/31", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000078926_00/12%E5%8F%B7%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf" },
      { fish: "カジカ", period: "1/1〜2月末、5/1〜12/31", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000078926_00/12%E5%8F%B7%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf" },
    ],
    rules: [
      { text: "全長制限: イワナ・ヤマメ15cm、ウグイ7cm、カジカ4cm（以下は採捕禁止）", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000078926_00/12%E5%8F%B7%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf" },
      { text: "小・中学生は無料。高校生は半額", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000078926_00/12%E5%8F%B7%E9%81%8A%E6%BC%81%E8%A6%8F%E5%89%87.pdf" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "niidagawa-aomori",
    name: "新井田川漁業協同組合・島守漁業協同組合",
    shortName: "新井田川漁協",
    prefecture: "青森県",
    officialUrl: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_kisoku_5yugyok.html",
    jurisdiction: { text: "川口神社と対岸を結ぶ線から上流の新井田川と、その支流。2つの漁協が一緒に管理している。", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/naisuimenkeikaku.pdf" },
    fees: [],
    seasons: [
      { fish: "コイ・ウグイ・フナ", period: "1/1〜12/31", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20230901kouji.pdf" },
      { fish: "アユ", period: "7/1〜10/31", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20230901kouji.pdf" },
      { fish: "ヤマメ・イワナ", period: "4/1〜9/30", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20230901kouji.pdf" },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 世増ダムの上流200m〜下流250m、巻の下頭首工の上流60m〜下流50m、長館橋の下流端から上流300m", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20230901kouji.pdf" },
      { text: "全長制限: コイ20cm、ウグイ・フナ・アユ・ヤマメ・イワナ15cm（以下は採捕禁止）", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20230901kouji.pdf" },
      { text: "未就学児は無料。小・中学生は半額", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20230901kouji.pdf" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "shinjogawa",
    name: "新荘川漁業協同組合",
    shortName: "新荘川漁協",
    prefecture: "高知県",
    officialUrl: "https://www.pref.kochi.lg.jp/doc/2024043000054/",
    jurisdiction: { text: "須崎市西町の鐘撞き堂から対岸を結ぶ線から上流の新荘川と、その支流。", source: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-226.pdf" },
    fees: [],
    seasons: [
      { fish: "ウナギ", period: "4/1〜9/30", source: "https://www.pref.kochi.lg.jp/doc/2023083100144/file_contents/g2353.pdf" },
      { fish: "コイ", period: "1年中", source: "https://www.pref.kochi.lg.jp/doc/2023083100144/file_contents/g2353.pdf" },
    ],
    rules: [
      { text: "漁業権がある魚は、アユ・ウナギ・コイ・モクズガニ。料金とアユの期間は漁協に確かめる", source: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-226.pdf" },
      { text: "高保木ぜきからJRの鉄橋までは、12月のアユ釣りが禁止", source: "https://www.pref.kochi.lg.jp/doc/2023083100144/file_contents/g2353.pdf" },
      { text: "中学生以下は無料", source: "https://www.pref.kochi.lg.jp/doc/2023083100144/file_contents/g2353.pdf" },
    ],
    seasonYear: "2026",
    verifiedAt: "2027-01-01",
  },
  {
    id: "tenjingawa",
    name: "天神川漁業協同組合",
    shortName: "天神川漁協",
    prefecture: "鳥取県",
    officialUrl: "https://www.pref.tottori.lg.jp/308836.htm",
    jurisdiction: { text: "天神川と、小鴨川・三徳川・加茂川などの支流（内共第2号）。", source: "https://www.pref.tottori.lg.jp/308836.htm" },
    fees: [],
    seasons: [
      { fish: "アユ", period: "6/1〜9/25と11/1〜翌1/31のうち、漁協が決める期間", source: "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf" },
      { fish: "ヤマメ・イワナ・アマゴ・ニジマス", period: "3/1〜9/30", source: "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf" },
      { fish: "サクラマス", period: "3/1〜5/31", source: "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf" },
      { fish: "コイ", period: "1/1〜5/14、6/15〜12/31", source: "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf" },
    ],
    rules: [
      { text: "郡山えん堤（倉吉市下田中）から下流の天神川と、三明寺橋から下流の小鴨川は、11/1〜翌1/31が釣り禁止", source: "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf" },
      { text: "三朝町大柿のえん堤（上流18m・下流180m）など、堰のまわりに1年中禁止の区域がある", source: "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf" },
      { text: "全長制限: ヤマメ・イワナ・アマゴ・ニジマス・コイ15cm（以下は採捕禁止）", source: "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf" },
      { text: "中学生以下は無料", source: "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf" },
    ],
    seasonYear: "2027",
    verifiedAt: "2027-01-01",
  },
];

export const REST_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  // 荒川温排水（埼玉県）
  "arakawa-onpaisui": { coopId: "saitama-nanbu", evidence: { text: "戸田市下笹目の荒川。埼玉南部漁協が太郎右衛門橋〜笹目橋の荒川を管轄（埼玉県共第2号）", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_no_2.pdf" }, note: "笹目橋から下流の荒川は、埼玉南部漁協と東京東部漁協が共同で管理する区域で、規則と料金が別です。となりの彩湖は釣り禁止です。" },
  // 見沼代用水（さいたま市）（埼玉県）
  "minumadai-tanago": { outside: true, reason: { text: "埼玉県が公表している川の漁業権の一覧に、見沼代用水は入っていません。用水路は、管理者の見沼代用水土地改良区が、近づくのを控えるように求めている場所です。", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_no_5.pdf" } },
  // 見沼田んぼ水路（さいたま市）（埼玉県）
  "minuma-tanbo-dojou": { outside: true, reason: { text: "埼玉県が公表している川の漁業権の一覧に、見沼田んぼの農業用水路と見沼代用水は入っていません。見沼代用水は、管理者の土地改良区が、近づくのを控えるように求めている場所です。", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_no_5.pdf" } },
  // 荒川岩淵水門（埼玉県）
  "arakawa-iwabuchi-suimon6": { coopId: "saitama-nanbu-tokyo-tobu", evidence: { text: "岩淵水門のそばの荒川は、笹目橋〜芝川水門の共同管理の区域（埼玉県共第8号）", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_no_8.pdf" }, note: "荒川の本流で釣る場合の案内です。岩淵水門から先の隅田川は、この区域に書かれていません。" },
  // 利根川（加須・北川辺地区）（埼玉県）
  "tonegawa-kazo-kitagawabe-a11": { coopId: "tonegawa-chiba-kyo14", evidence: { text: "北川辺側の利根川は、上流の端にあたる加須市飯積から茨城県境までの千葉県内共第14号の区域", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_other_prefecture.pdf" }, note: "飯積より上流と、対岸の加須市大越側の一部は、利根川中流の5漁協の区域で、規則と料金が別です。" },
  // 荒川（北本・桶川地区）（埼玉県）
  "arakawa-kitamoto-okegawa-a11": { coopId: "musashi", evidence: { text: "北本市の荒川は、大芦橋〜市野川の合流点を管轄する武蔵漁協の区域（埼玉県共第2号）", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_no_2.pdf" }, note: "市野川の合流点（川島町三保谷宿）から太郎右衛門橋（桶川市）までは、武蔵漁協と埼玉南部漁協の共同管理です。太郎右衛門橋より下流は、埼玉南部漁協の区域です。" },
  // 川越・入間川（初雁橋付近）（埼玉県）
  "kawagoe-irumagawa-hatsukari-a13": { coopId: "iruma", evidence: { text: "初雁橋（川越市的場）の入間川。入間漁協は東武東上線の鉄橋（川越市小ヶ谷）から上流を管轄（埼玉県共第3号）", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_no_3.pdf" }, note: "東武東上線の鉄橋より下流の入間川は、武蔵漁協などの区域で、券が別です。" },
  // 荒川・大芦橋付近（吉見町）（埼玉県）
  "arakawa-oashibashi-yoshimi-a13": { coopId: "musashi", evidence: { text: "大芦橋から下流の荒川は、武蔵漁協の区域（埼玉県共第2号）。吉見町は全部がこの区間", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_no_2.pdf" }, note: "大芦橋より上流の荒川は、埼玉中央漁協の区域で、券が別です。下流の鴻巣市糠田、武蔵水路の合流点の上下流100mは、1年中、釣り禁止です。" },
  // さいたま・見沼代用水（七里付近）（埼玉県）
  "saitama-minuma-nanasato-a13": { outside: true, reason: { text: "埼玉県が公表している川の漁業権の一覧に、見沼代用水は入っていません。用水路は、管理者の見沼代用水土地改良区が、近づくのを控えるように求めている場所です。", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_no_5.pdf" } },
  // 加須・利根川（加須未来館付近）（埼玉県）
  "kazo-tonegawa-miraikan-a13": { coopId: "tonegawa-chiba-kyo14", evidence: { text: "加須未来館は、飯積の境の線より下流の利根川右岸にあり、千葉県内共第14号の区域", source: "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_other_prefecture.pdf" }, note: "少し上流の大越のあたりから上は、利根川中流の5漁協の区域で、規則と料金が別です。" },
  // 大芦川（栃木県）
  "oashigawa-kanuma": { coopId: "ogurakawa", evidence: { text: "鹿沼市下沢の大芦川は、下大久保堰から下流を管轄する小倉川漁協の区域（内共第18号）", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/r604gyogyouken.pdf" }, note: "下大久保堰（鹿沼市下大久保）より上流の大芦川は、西大芦漁協の区域で、券が別です。" },
  // 塩原ダム湖（栃木県）
  "shiobara-dam-ko6": { coopId: "nakagawa-tochigi", evidence: { text: "塩原ダム湖は、箒川発電所の取水堰堤のすぐ下流にあり、栃木県那珂川漁連の区域（内共第1号）", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/r604gyogyouken.pdf" }, note: "取水堰堤（那須塩原市塩原）より上流の箒川は、塩原漁協の区域で、券が別です。" },
  // 菅沼（栃木県）
  "suganuma-lake-a11": { coopId: "sugenuma-camp", evidence: { text: "菅沼は漁協の漁業権の区域ではなく、菅沼キャンプ村が入漁料を集めて管理する釣り場", source: "https://www.sugenuma.com/fishing" }, note: "釣りには、入漁料とボートの予約が必要です。菅沼キャンプ村に申し込んでください。" },
  // 矢板・塩田調整池（栃木県）
  "yaita-shioda-chouseichi-a13": { coopId: "nakagawa-tochigi", evidence: { text: "塩田ダムは簗目川のダム。簗目川は那珂川の支流で、栃木県那珂川漁連の区域（内共第1号）", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/r604gyogyouken.pdf" }, note: "漁業権の一覧に、ダム湖の名前はのっていません。釣りの前に、管理者の矢板市か漁協に確認してください。" },
  // 利根川渡良瀬遊水地（群馬県）
  "tone-watarase-yusuchi": { coopId: "shimotsuga", evidence: { text: "渡良瀬遊水地は、下都賀漁協の区域（栃木県内共第16号）", source: "https://www.pref.tochigi.lg.jp/g02/suisan/documents/r604gyogyouken.pdf" }, note: "板倉町の谷田川橋より上流の谷田川は、邑楽漁協の区域で、券が別です。" },
  // 鳴沢湖（群馬県）
  "narusawako-tsuri6": { coopId: "narusawako", evidence: { text: "鳴沢湖は漁協の遊漁券の区域ではなく、高崎市が遊漁料を集めて管理する釣り場", source: "https://www.city.takasaki.gunma.jp/page/6469.html" }, note: "2027年度のワカサギ釣りは、県の堤体の調査のため中止の見込みです。" },
  // 丸沼（群馬県）
  "marunuma-tsuri6": { coopId: "marunuma-kankoso", evidence: { text: "丸沼は漁協の漁業権の区域ではなく、環湖荘が入漁料を集めて管理する釣り場", source: "https://www.marunuma.com/fishing/" }, note: "入漁券は環湖荘で買います。1日券だけです。" },
  // 近藤沼（群馬県）
  "kondounuma6": { coopId: "kondonuma", evidence: { text: "近藤沼は、近苗橋から下流の近藤川とあわせて、近藤沼漁協の区域（群馬県共第12号）", source: "https://www.pref.gunma.jp/uploaded/attachment/162164.pdf" }, note: "沼があるのは、太田市ではなく館林市です。" },
  // 大沢川渓流（群馬県）
  "oosawagawa-keiryu6": { coopId: "tone-gunma", evidence: { text: "みなかみ町藤原の大沢は、利根漁協の区域の川の一覧に入っている（群馬県共第1号）", source: "https://www.pref.gunma.jp/uploaded/attachment/162164.pdf" }, note: "9/21〜翌2月末は禁漁です。まき餌釣りは禁止です。" },
  // 丸沼・ボート釣り（群馬県）
  "marunuma-boat-a9": { coopId: "marunuma-kankoso", evidence: { text: "丸沼は漁協の漁業権の区域ではなく、環湖荘が入漁料を集めて管理する釣り場", source: "https://www.marunuma.com/fishing/" }, note: "入漁券とボートは環湖荘で申し込みます。自分の舟は持ち込めません。" },
  // 有田川河口（和歌山県）
  "aridagawa-kakou-k8": { outside: true, reason: { text: "有田川漁協の区域は、有田市新堂の関西電力の鉄塔跡を通る線から上流です。宮崎町の河口は、区域に入りません。新堂の線から上流は有田川漁協の区域です。漁業権の対象は、アユとモクズガニです。", source: "https://www.pref.wakayama.lg.jp/prefg/071500/keikaku/d00217037_d/fil/naisuimengyojyoukeikaku.pdf" } },
  // 四尾連湖（山梨県）
  "shibirenoko6": { outside: true, reason: { text: "山梨県の内水面漁場計画の漁業権（内共第1号〜第18号）に、四尾連湖は入っていません。漁協の遊漁券とは別に、湖畔の山荘が協力金や駐車料金を集めているとの情報があります。釣りの前に山荘に確かめてください。", source: "https://www.pref.yamanashi.jp/documents/2016/gyojyoukeikaku.pdf" } },
  // 牧田川・養老エリア（岐阜県）
  "makitagawa-yoro-gifu": { coopId: "makitagawa", evidence: { text: "養老町の牧田川のうち、高田橋の下流端から上流は、牧田川漁協の区域（内共第7号）", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/367981.pdf" }, note: "高田橋（養老町高田）から下流の牧田川は、西濃水産漁協の区域で、遊漁券も違います。" },
  // 飛騨川・金山付近（岐阜県）
  "hidagawa-kanayama-a9": { coopId: "masudagawa", evidence: { text: "金山橋から上流の飛騨川は益田川漁協の区域（内共第29号）。橋から下流は3漁協の共有（第28号）で、第29号の遊漁証でも釣りができる", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/503013.pdf" }, note: "金山橋から下流の区間は、期間や禁止区域が別の規則です。金山橋の下流端から下流50mにも、ウグイとオイカワの禁止区域があります。" },
  // 揖斐川（揖斐川町地区）（岐阜県）
  "ibigawa-ibigawa-machi-a10": { coopId: "ibigawa-kuze", evidence: { text: "掲載の位置は西平えん堤より上流で、そこは揖斐川久瀬漁協の区域（内共第10号）", source: "https://www.pref.gifu.lg.jp/uploaded/attachment/367981.pdf" }, note: "西平えん堤（西平ダム）の上流90mから下流150mまでは、1年中、釣り禁止です。えん堤から下流は揖斐川中部漁協、西津汲から上流は揖斐川上流漁協の区域で、遊漁券も違います。" },
  // 伊自良湖（岐阜県）
  "ijirako-fishing-a11": { coopId: "ijirako", evidence: { text: "伊自良湖は、県の漁業権（伊自良えん堤から下流の伊自良川）の区域の外だが、釣りには湖の遊漁料がかかる", source: "https://www.city.yamagata.gifu.jp/site/yamanavi/8020.html" }, note: "市が案内しているのは、ワカサギ釣り（9月中旬〜大型連休）の料金です。ほかの魚の料金は、現地で確かめてください。" },
  // 新左近川親水公園（東京都）
  "shinsakongawa-tenaga": { outside: true, reason: { text: "東京都の内水面の漁業権は15件で、新左近川は入っていません。", source: "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4" } },
  // 奥多摩湖（東京都）
  "okutama-ko6": { outside: true, reason: { text: "東京都の内水面の漁業権は15件で、奥多摩湖（小河内貯水池）は入っていません。湖に流れ込む峰谷川・岫沢・小袖川は、小河内漁協の区域で、遊漁券がいります。小河内ダムの下流500mから下の多摩川は、奥多摩漁協・氷川漁協の区域です。", source: "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4" } },
  // 中川（東京都）
  "nakagawa-tokyo6": { outside: true, reason: { text: "中川のコイ・フナ・ウナギの漁業権は、平和橋の下流端から上流だけです。東四つ木のあたりは、その下流です。しじみとえむしには漁協の漁業権があるので、とらないでください。平和橋から上流の中川には、コイ・フナ・ウナギの漁業権があります。", source: "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4" } },
  // 水元公園（東京都）
  "mizumoto-koen6": { outside: true, reason: { text: "東京都の内水面の漁業権は15件で、小合溜や水元公園の池は入っていません。", source: "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4" } },
  // 善福寺川（東京都）
  "zenpukujigawa6": { outside: true, reason: { text: "東京都の内水面の漁業権は15件で、善福寺川は入っていません。", source: "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4" } },
  // 荒川・砂町運河（東京都）
  "arakawa-sunamachi-e8": { outside: true, reason: { text: "東京都の内水面の漁業権は15件で、砂町運河は入っていません。北砂のあたりの荒川にも、魚の漁業権はありません。しじみとえむしには漁協の漁業権があるので、とらないでください。", source: "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4" } },
  // 浮間公園（荒川）（東京都）
  "ukima-park-arakawa-a11": { outside: true, reason: { text: "東京都の内水面の漁業権は15件で、浮間ヶ池は入っていません。", source: "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/125faa69049361e2912b1149a110f8f9_4" } },
  // 酒匂川河口（神奈川県）
  "sakawagawa-kakko6": { outside: true, reason: { text: "酒匂川漁協の区域は、小田原市東町四丁目と西酒匂一丁目の標柱を結ぶ線から上流です。河口は区域に入りません。標柱より上流の酒匂川でアユやコイなどを釣るときは、酒匂川漁協の遊漁券がいります。", source: "https://www.pref.kanagawa.jp/documents/102156/r5naisuimen_gyojoukeikaku.pdf" } },
  // 美鈴湖（長野県）
  "misuzuko-nagano": { coopId: "misuzuko", evidence: { text: "美鈴湖は、長野県の漁業権の一覧に出てこない湖。湖畔のウテナ荘が、釣りの料金と決まりを出している", source: "https://misuzuko-tsuri.jp/herabuna" } },
  // 聖湖（長野県）
  "hijiriko-nagano": { coopId: "hijiriko", evidence: { text: "聖湖は、長野県の漁業権の一覧に出てこない湖。麻績村が、桟橋の釣り券と決まりを出している", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" } },
  // 聖湖（麻績村）（長野県）
  "hijirilake-omi-a11": { coopId: "hijiriko", evidence: { text: "聖湖は、長野県の漁業権の一覧に出てこない湖。麻績村が、桟橋の釣り券と決まりを出している", source: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko249.html" } },
  // 蓼科湖（長野県）
  "tateshinako-fishing-a12": { coopId: "tateshinako", evidence: { text: "蓼科湖は、長野県の漁業権の一覧に名前が出てこない湖。湖畔の蓼科湖レジャーランドが釣り券を売っている", source: "https://tateshina-kogen.com/" } },
  // 大町・農具川（長野県）
  "omachi-nougukawa-a12": { coopId: "hokuan-chubu", evidence: { text: "大町市の市街を流れる農具川は、北安中部漁協が管理している漁場", source: "https://nagano-angler-navi.jp/wp-content/uploads/2025/04/01c409374f554fbf85399d70ae13de2c.pdf" }, note: "上流の大町市平（藤渡）から木崎湖までの農具川は、木崎湖・青木湖の側の別の漁業権の区域です。木崎湖の近くには釣り禁止の区間があります。" },
  // 茅野・蓼科湖（蓼科高原）（長野県）
  "chino-tateshinako-kogen-a13": { coopId: "tateshinako", evidence: { text: "蓼科湖は、長野県の漁業権の一覧に名前が出てこない湖。湖畔の蓼科湖レジャーランドが釣り券を売っている", source: "https://tateshina-kogen.com/" } },
  // 石狩放水路（北海道）
  "ishikari-housui-ro": { outside: true, reason: { text: "石狩川の漁業権の区域は、石狩市と札幌市の石狩川・茨戸川・真勲別川と、茨戸川と石狩川をつなぐ運河です。石狩放水路は、その区域に書かれていません。道の規則で、サケ・サクラマス・カラフトマスは、川と湖では1年中とれません。石狩川の河口では、左右の海岸それぞれ約1,000m、沖へ2,000mまでの海で、5月1日から11月30日までサケとマスをとれません。", source: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-388.pdf" } },
  // 万石浦（宮城県）
  "mangoku-ura6": { outside: true, reason: { text: "万石浦は海の内湾で、宮城県の内水面の漁場計画（川と湖の漁業権の一覧）に入っていません。川の漁協の遊漁券はいりません。カキなどの養殖の施設があります。いかだやロープには近づかないでください。", source: "https://www.pref.miyagi.jp/documents/46038/407b3.pdf" } },
  // 亘理町鳥の海（宮城県）
  "watari-torinoumi-a11": { outside: true, reason: { text: "鳥の海は海とつながる入り江で、宮城県の内水面の漁場計画（川と湖の漁業権の一覧）に入っていません。川の漁協の遊漁券はいりません。", source: "https://www.pref.miyagi.jp/documents/46038/407b3.pdf" } },
  // 宮崎・一ツ瀬川河口（宮崎県）
  "miyazaki-hitotsusegawa-kakou-bulk": { coopId: "hitotsusegawa", riverFishOnly: true, evidence: { text: "一ツ瀬川は、新富町下富田の漁港と対岸の堤防を結ぶ線から上流が、一ツ瀬川の4つの漁協の区域（内共第12号）", source: "https://www.miyazaki-ngr.jp/map/index2.html" }, note: "この線から海の側は、区域の外です。遊漁券がいる魚は、アユ・ウナギ・オイカワ・ヤマメ・モクズガニなどです。スズキやハゼだけをねらうときの扱いは、漁協に確認してください。上流の一ツ瀬橋（県道44号）の上流900mから下流300mは、10月1日から12月15日まで釣り禁止です。" },
  // 庄川河口（射水）（富山県）
  "shogawa-kakou-imizu-a12": { coopId: "shogawa", riverFishOnly: true, evidence: { text: "河口から小牧ダムまでの庄川は、庄川沿岸漁連の区域（内共第12号）", source: "https://www.pref.toyama.jp/documents/53972/080424-t5511.pdf" }, note: "遊漁券がいる魚は、アユ・サクラマス・ヤマメ・コイ・ウグイ・ウナギなどです。シーバスやクロダイは対象に入っていません。" },
  // 柳井市柳井港護岸（山口県）
  "yanai-port-gokan": { outside: true, reason: { text: "柳井港は海の港で、山口県の内水面の漁業権の一覧（錦川・島田川・佐波川など）に入っていません。川の漁協の遊漁券はいりません。", source: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-392.pdf" } },
  // 宮古港閉伊川河口（岩手県）
  "miyako-heigawa-mouth": { outside: true, reason: { text: "閉伊川で遊漁券がいるのは、宮古橋の上流端から上流です。光岸地のある河口の側は、閉伊川漁協の漁業権の区域に入りません。宮古橋から上流でアユ・ヤマメ・イワナ・ウグイなどを釣るときは、閉伊川漁協の遊漁券がいります。", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901heigawa.pdf" } },
  // 宮古市津軽石川河口（岩手県）
  "miyako-tsugaruishigawa-kakou": { coopId: "miyako-tsugaruishigawa", riverFishOnly: true, evidence: { text: "津軽石川は、河口のあたりから上流が宮古漁協の区域（内共第9号）", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901tugaruishigawa.pdf" }, note: "遊漁券がいる魚は、アユとウグイです。シーバスやハゼは対象に入っていません。" },
  // 宮古閉伊川河口（岩手県）
  "miyako-heigawa-kakou-e8": { coopId: "heigawa", riverFishOnly: true, evidence: { text: "閉伊川は、宮古橋の上流端から上流が閉伊川漁協の区域（内共第8号）", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901heigawa.pdf" }, note: "宮古橋から海の側は、区域の外です。遊漁券がいる魚は、アユ・ヤマメ・サクラマス・イワナ・ウナギ・ウグイ・カジカです。シーバスやハゼ、カレイは対象に入っていません。" },
  // 釜石市鵜住居川河口（岩手県）
  "kamaishi-unosumai-river-a12": { coopId: "unosumaigawa", riverFishOnly: true, evidence: { text: "鵜住居川は、河口の水門の下流端から上流が鵜住居川漁協の区域（内共第12号）", source: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumai.pdf" }, note: "水門から海の側は、区域の外です。日ノ神橋から下流は、9月1日から12月31日まで、遊漁券があっても釣れません。" },
  // 久慈市長内川河口（岩手県）
  "kuji-osanai-river-a13": { outside: true, reason: { text: "久慈川漁協は2025年3月31日に解散し、久慈川の水系の漁業権はなくなりました。長内川を含めて、漁協の遊漁券はありません。川ではサケを1年中とれません。", source: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-455.pdf" } },
  // 亀田郷用水路（新潟市）（新潟県）
  "kamedagou-dojou": { outside: true, reason: { text: "亀田郷の用水路は、新潟県の漁場計画の区域（信濃川と支流、鳥屋野潟・清五郎潟・栗ノ木川など）に書かれていません。となりの鳥屋野潟と栗ノ木川でコイやフナを釣るときは、鳥屋野潟漁協の遊漁券がいります。用水路は農業のための施設です。水門やポンプ場、柵のある所には入らないでください。", source: "https://www.pref.niigata.lg.jp/uploaded/attachment/391962.pdf" } },
  // 信濃川中流（長岡〜小千谷）（新潟県）
  "shinanogawa-nagaoka": { coopId: "uonuma", evidence: { text: "長岡市と小千谷市の信濃川は、信濃川水系の漁業権の区域（内共第10号）。魚沼漁協の規則は、小千谷市の妙見堰から三条市の蒲原大堰までの信濃川の禁止区域を決めている", source: "https://www.pref.niigata.lg.jp/uploaded/attachment/474595.pdf" }, note: "信濃川の漁業権は6つの漁協が一緒に持っています。小須戸橋から下流は信濃川漁協の区域です。川でサケは1年中とれません。" },
  // 大宜味村塩屋湾（沖縄県）
  "ogimi-shioya-bay": { outside: true, reason: { text: "塩屋湾は海です。沖縄県が公表している漁業権の一覧と図は、すべて海の漁業権で、川の漁協の遊漁券はありません。漁協の漁業権がある貝・ウニ・海そうなどは、とってはいけません。", source: "https://www.pref.okinawa.jp/shigoto/suisangyo/1010995/1011045.html" } },
  // 緑川河口（熊本県）
  "midorikawa-kakou-w6": { coopId: "midorikawa", riverFishOnly: true, evidence: { text: "緑川は、河口の宇土市網津と熊本市南区川口町の海岸を結ぶ線から上流が、緑川漁協の区域（内共第4号）", source: "https://www.pref.kumamoto.jp/uploaded/attachment/231214.pdf" }, note: "遊漁券がいる魚は、アユ・コイ・フナ・ウナギ・ヤマメなどです。スズキ・ハゼ・クロダイだけをねらうときの扱いは、漁協に確認してください。南区富合町の杉島堰は、上流100mから下流100mまでが1年中、釣り禁止です。" },
  // 菊池川河口（熊本県）
  "kikuchigawa-kakou-w6": { coopId: "kikuchigawa", riverFishOnly: true, evidence: { text: "菊池川は、玉名市大浜町の河口の線から上流が菊池川漁協の区域（内共第1号）", source: "https://www.pref.kumamoto.jp/uploaded/attachment/231214.pdf" }, note: "漁業権があるのは川の魚です。スズキ・ハゼ・クロダイだけをねらうときの扱いは、漁協に確認してください。玉名市と和水町の境の白石ぜきは、上流120mから下流100mまでが1月1日から5月31日まで、釣り禁止です。" },
  // 球磨川河口（熊本県）
  "kumagawa-kakou-w6": { coopId: "kumagawa", riverFishOnly: true, evidence: { text: "球磨川は、八代市植柳下町の海との境の線から上流が球磨川漁協の区域（内共第6号）", source: "https://www.pref.kumamoto.jp/uploaded/attachment/231214.pdf" }, note: "境の線から海の側は、区域の外です。漁業権がある魚は、アユ・ウナギ・ヤマメ・モクズガニです。スズキやクロダイは入っていません。麦島東町の球磨川堰と新前川堰は、上流30mから下流80mまでが1年中、釣り禁止です。" },
  // 球磨川河口・八代市（熊本県）
  "kumagawa-kakou-yatsushiro-a9": { coopId: "kumagawa", riverFishOnly: true, evidence: { text: "球磨川は、八代市植柳下町の海との境の線から上流が球磨川漁協の区域（内共第6号）", source: "https://www.pref.kumamoto.jp/uploaded/attachment/231214.pdf" }, note: "境の線から海の側は、区域の外です。漁業権がある魚は、アユ・ウナギ・ヤマメ・モクズガニです。スズキやクロダイは入っていません。麦島東町の球磨川堰と新前川堰は、上流30mから下流80mまでが1年中、釣り禁止です。" },
  // 芦屋港（福岡県）
  "ashiya-kou-fukuoka": { outside: true, reason: { text: "芦屋港は海の港です。となりの遠賀川の本流も、福岡県の川の漁協の漁業権の一覧に入っていません。川の漁協の遊漁券はいりません。", source: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-227.pdf" } },
  // 柳川・沖端水天宮周辺（福岡県）
  "yanagawa-okibata-suitengu-s8": { outside: true, reason: { text: "矢部川漁協の漁業権の区域は、沖端川では柳川市の出の橋から上流です。沖端町のある下流は、区域に入りません。出の橋から下流の決められた区間では、コイ・アユ・ウナギなどに、県の委員会の指示で採捕禁止の時期があります。", source: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-227.pdf" } },
  // 松川浦（福島県）
  "matsukawa-ura6": { outside: true, reason: { text: "松川浦は海の入り江で、福島県の内水面の漁場計画（川と湖の漁業権の一覧、第1〜28号）に入っていません。川の漁協の遊漁券はいりません。ノリやアサリの養殖の場所があります。支柱や網には近づかないでください。", source: "https://www.pref.fukushima.lg.jp/uploaded/attachment/575297.pdf" } },
  // 田沢湖（秋田県）
  "tazawako-tsuri6": { outside: true, reason: { text: "田沢湖の湖面は、秋田県の内水面漁場計画（漁協の遊漁券がいる川と湖の一覧）に入っていません。湖の近くの玉川・生保内川・先達川などは田沢湖漁協の区域で、イワナやヤマメを釣るには遊漁券がいります。", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000074601_00/%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%86%85%E6%B0%B4%E9%9D%A2%E6%BC%81%E5%A0%B4%E8%A8%88%E7%94%BB.pdf" } },
  // 太平湖（秋田県）
  "akita-taiheiko-lake": { coopId: "anigawa", evidence: { text: "太平湖は、ダムサイトまでの湖と、流れ込むノロ川・粒様沢・土川沢などが阿仁川漁協の区域（内共第19号）", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000074601_00/%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%86%85%E6%B0%B4%E9%9D%A2%E6%BC%81%E5%A0%B4%E8%A8%88%E7%94%BB.pdf" }, note: "ノロ川の、立川の合流点から上流（桃洞沢と赤水沢の起点まで）は、阿仁川漁協の規則の禁止区域に入っています。期間は漁協に確かめてください。" },
  // 米代川河口（秋田県）
  "yoneshirogawa-kakou6": { coopId: "yoneshirogawa-sakuramasu", riverFishOnly: true, evidence: { text: "常盤川の合流点から河口までの米代川は、サクラマスの漁業権の区域（内共第22号）", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000074601_00/%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%86%85%E6%B0%B4%E9%9D%A2%E6%BC%81%E5%A0%B4%E8%A8%88%E7%94%BB.pdf" }, note: "この券がいるのは、川でサクラマスを釣るときです。シーバスやハゼは対象に入っていません。" },
  // 子吉川河口（秋田県）
  "koyoshigawa-river-a11": { coopId: "koyoshigawa", riverFishOnly: true, evidence: { text: "子吉川の本流は、上流から河口まで子吉川水系漁協の区域（内共第23号）", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000074601_00/%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%86%85%E6%B0%B4%E9%9D%A2%E6%BC%81%E5%A0%B4%E8%A8%88%E7%94%BB.pdf" }, note: "遊漁券がいる魚は、アユ・イワナ・ヤマメ・コイ・フナ・ウグイ・サクラマスなどです。シーバスやハゼは対象に入っていません。" },
  // 秋田市雄物川河口左岸（秋田県）
  "akita-omonogawa-left-a12": { coopId: "iwamigawa", riverFishOnly: true, evidence: { text: "雄物川は、黒瀬橋から新屋の河口までが岩見川漁協の区域（内共第12号）", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000074601_00/%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%86%85%E6%B0%B4%E9%9D%A2%E6%BC%81%E5%A0%B4%E8%A8%88%E7%94%BB.pdf" }, note: "遊漁券がいる魚は、アユ・イワナ・ヤマメ・ウグイ・ヤツメ・カジカです。サクラマスには別の券がいります。シーバスやハゼは対象に入っていません。" },
  // 秋田市雄物川河口右岸（秋田県）
  "akita-omono-right-a13": { coopId: "iwamigawa", riverFishOnly: true, evidence: { text: "雄物川は、黒瀬橋から新屋の河口までが岩見川漁協の区域（内共第12号）", source: "https://www.pref.akita.lg.jp/uploads/public/archive_0000074601_00/%E7%A7%8B%E7%94%B0%E7%9C%8C%E5%86%85%E6%B0%B4%E9%9D%A2%E6%BC%81%E5%A0%B4%E8%A8%88%E7%94%BB.pdf" }, note: "遊漁券がいる魚は、アユ・イワナ・ヤマメ・ウグイ・ヤツメ・カジカです。サクラマスには別の券がいります。シーバスやハゼは対象に入っていません。" },
  // 十三湖（青森県）
  "jusanko-fishing": { coopId: "jusan", riverFishOnly: true, evidence: { text: "十三湖の全域は、十三漁協と車力漁協の区域（内共第11号）", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/naisuimenkeikaku.pdf" }, note: "遊漁券がいる魚は、フナ・ウグイ・ワカサギ・エビです。ハゼやスズキ、カレイは対象に入っていません。湖の海への出口（水戸口）の近くでは、まき餌を使った釣りが禁止です。" },
  // 八戸新井田川河口（青森県）
  "hachinohe-niidagawa-kakou": { coopId: "niidagawa-aomori", riverFishOnly: true, evidence: { text: "新井田川は、川口神社と対岸を結ぶ線から上流が、新井田川漁協と島守漁協の区域（内共第40号）", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/naisuimenkeikaku.pdf" }, note: "遊漁券がいる魚は、アユ・ヤマメ・コイ・フナ・イワナ・ウグイです。スズキ・ハゼ・カレイは対象に入っていません。長館橋の下流端から上流300mは、1年中、釣り禁止です。" },
  // 十三湖河口（青森県）
  "jusanko-kakou6": { coopId: "jusan", riverFishOnly: true, evidence: { text: "十三湖の全域は、十三漁協と車力漁協の区域（内共第11号）", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/naisuimenkeikaku.pdf" }, note: "遊漁券がいる魚は、フナ・ウグイ・ワカサギ・エビです。ハゼ・スズキ・クロダイは対象に入っていません。" },
  // 岩木川河口（青森県）
  "iwakigawa-river-a11": { coopId: "iwakigawa", riverFishOnly: true, evidence: { text: "岩木川は、河口から平川の合流点までの本流が岩木川漁協の区域（内共第13号）", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/naisuimenkeikaku.pdf" }, note: "遊漁券がいる魚は、アユ・ヤマメ・イワナ・コイ・フナ・ウグイ・サクラマスなどです。これらの魚を釣れるのは、日の出から日没までです。スズキやハゼは対象に入っていません。" },
  // 鰺ヶ沢町赤石川河口（青森県）
  "ajigasawa-akaishigawa-river-a12": { coopId: "akaishigawa", riverFishOnly: true, evidence: { text: "赤石川は、河口から上流が赤石地区漁協と鰺ヶ沢町漁協の区域（内共第5号）", source: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/naisuimenkeikaku.pdf" }, note: "遊漁券がいる魚は、アユ・ヤマメ・イワナ・ウグイ・カジカです。シーバスやヒラメは対象に入っていません。" },
  // 須崎港新荘川河口（高知県）
  "susaki-shinjo-river": { coopId: "shinjogawa", riverFishOnly: true, evidence: { text: "新荘川は、須崎市西町の河口の線から上流が新荘川漁協の区域（内共第514号）", source: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-226.pdf" }, note: "遊漁券がいる魚は、アユ・ウナギ・コイ・モクズガニです。シーバス・クロダイ・ハゼは対象に入っていません。西町一丁目の鐘撞き堂の線から海の側は、区域の外です。" },
  // 天神川河口（鳥取県）
  "tenjingawa-kakou": { coopId: "tenjingawa", riverFishOnly: true, evidence: { text: "天神川は天神川漁協の区域（内共第2号）。規則は、郡山えん堤から下流の区域の禁止期間も決めている", source: "https://www.pref.tottori.lg.jp/secure/1333357/tenjinyuugyoR90101.pdf" }, note: "遊漁券がいる魚は、アユ・ヤマメ・イワナ・アマゴ・ニジマス・コイです。シーバスやキスは対象に入っていません。" },
};
