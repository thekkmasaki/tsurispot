import type { InlandFisheryCoop, InlandFisheryFee, InlandFisherySpotLink } from "./types";

/**
 * 栃木県の内水面漁協（2026-12-31 確認）。
 * 出典: 栃木県「栃木県内の漁業権について」（2026-12-25 更新）に並ぶ各漁協の遊漁規則と、
 *       県の「漁業権免許状況一覧」（漁業権ごとの川の名前と境）。
 * 解禁日を「組合が公示する日」とだけ決めている漁協が多い。2026年の日付を一次情報で読めたもの
 * （鬼怒川のアユ、湯川）だけ日付を入れ、ほかは規則の書き方のまま出す。
 */

const VERIFIED = "2026-12-31";
/** 漁協ごとの遊漁規則が並ぶ県のページ。公式サイトを確認していない漁協の案内先にする */
const RULES_LIST = "https://www.pref.tochigi.lg.jp/g02/suisan/r6gyogyouken.html";
const DOC = "https://www.pref.tochigi.lg.jp/g02/suisan/documents/";
const RIGHTS = `${DOC}r604gyogyouken.pdf`;

const NAKAGAWA_RULES = `${DOC}20261014105936.pdf`;
const KINUGAWA_RULES = `${DOC}kinugawa56715_20241119.pdf`;
const KINUGAWA_ARAKAWA_RULES = `${DOC}kinugawa323_20241119.pdf`;
const KINUGAWA_AYU_2026 = "https://www.pref.tochigi.lg.jp/g65/documents/r8ayu6.pdf";
const SHIOBARA_RULES = `${DOC}shiobara240101.pdf`;
const CHUZENJI_RULES = `${DOC}chuzenji2025.pdf`;
const OJIKA_RULES = `${DOC}ojikinu250829.pdf`;
const YUNISHIGAWA_RULES = `${DOC}20240311101848.pdf`;
const KURIYAMA_RULES = `${DOC}20231227141747.pdf`;
const KAWAMATA_RULES = `${DOC}20231227141805.pdf`;
const SHIMOTSUGA_RULES = `${DOC}shimotuga250829.pdf`;
const NAGANOGAWA_RULES = `${DOC}20231227141850.pdf`;
const NISHIOASHI_RULES = `${DOC}20261225143031.pdf`;
const KUROKAWA_RULES = `${DOC}20261225143120.pdf`;
const WATARASE_RULES = `${DOC}20261014105651.pdf`;

// 全国内水面漁業協同組合連合会 日光支所（湯ノ湖・湯川の釣り場）
const NIKKO_SITE = "https://www.naisuimen.or.jp/nikko/";
const NIKKO_RULES = `${NIKKO_SITE}fishing/regulations.html`;
const NIKKO_AREA = `${NIKKO_SITE}fishing/area.html`;

const ALL_YEAR = "1/1〜12/31";
const DAYLIGHT = "釣りができるのは日の出から日没まで（漁協が別に公示したときを除く）";
const sharedTicket = (source: string): InlandFisheryFee => ({
  label: "県漁連の共通券（ヤマメ・ニジマス・イワナの竿釣り） 年券",
  price: "25,000円",
  note: "特別漁場・特設釣場は対象外",
  source,
});

export const TOCHIGI_COOPS: InlandFisheryCoop[] = [
  {
    id: "nakagawa-tochigi",
    name: "栃木県那珂川漁業協同組合連合会",
    shortName: "那珂川漁連",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: {
      text: "茨城県境から上流の那珂川と、その支流（余笹川・黒川・蛇尾川・武茂川・内川、箒川発電所の取水堰堤から下流の箒川、矢板市大槻の黒岩堰から下流の荒川など）。",
      source: RIGHTS,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "14,000円", source: NAKAGAWA_RULES },
      { label: "全魚種（アユ含む） 日券", price: "3,000円", note: "現場で払うと6,000円", source: NAKAGAWA_RULES },
      { label: "渓流魚 年券", price: "10,000円", source: NAKAGAWA_RULES },
      { label: "渓流魚 日券", price: "2,000円", note: "現場で払うと4,000円", source: NAKAGAWA_RULES },
      { label: "雑魚（アユ・コイ・ウナギ・ヤマメ・イワナなど以外） 年券", price: "7,000円", source: NAKAGAWA_RULES },
      { label: "雑魚 日券", price: "1,500円", note: "現場で払うと3,000円", source: NAKAGAWA_RULES },
      sharedTicket(NAKAGAWA_RULES),
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜11/20", source: NAKAGAWA_RULES },
      { fish: "ヤマメ・イワナ・サクラマス", period: "3/1〜9/19", source: NAKAGAWA_RULES },
      { fish: "カジカ", period: "6/1〜10/31", source: NAKAGAWA_RULES },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域あり: 三川又用水頭首工の上流50m〜下流100m（那珂川町）、板室ダム堰堤の上下流100m・板室発電所放水口から下流100m・深山ダム湖など（那須塩原市）、荒川の森田頭首工の上下流100m（那須烏山市）、小蛇尾川の下部ダム下流400m〜調整池、武茂川の一部など", source: NAKAGAWA_RULES },
      { text: "友釣りにリールは使えない。竿などの道具は1人3組以内", source: NAKAGAWA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス15cm、ウナギ25cm、コイ20cm（以下は採捕禁止）", source: NAKAGAWA_RULES },
      { text: "中学生以下は無料（投網を除く）。女性・18歳以下は半額", source: NAKAGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kinugawa",
    name: "栃木県鬼怒川漁業協同組合",
    shortName: "鬼怒川漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: {
      text: "茨城県境から道谷原発電所の取水堰堤（日光市高徳）までの鬼怒川とその支流（大谷川・西鬼怒川など）、小貝川、五行川、田川、壬生町安塚の淀橋から上流の姿川（赤川を含む）、黒岩堰（矢板市大槻）から上流の荒川。",
      source: RIGHTS,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "14,000円", source: KINUGAWA_RULES },
      { label: "全魚種（アユ含む） 日券", price: "3,200円", note: "現場で払うと9,600円", source: KINUGAWA_RULES },
      { label: "アユ以外 年券", price: "7,500円", source: KINUGAWA_RULES },
      { label: "アユ以外 日券", price: "1,700円", note: "現場で払うと5,100円", source: KINUGAWA_RULES },
      { label: "雑魚 年券", price: "5,500円", source: KINUGAWA_RULES },
      { label: "雑魚 日券", price: "1,000円", note: "現場で払うと3,000円", source: KINUGAWA_RULES },
      sharedTicket(KINUGAWA_RULES),
    ],
    seasons: [
      { fish: "アユ", period: "川ごとに漁協が公示する日〜翌年2月末（2026年の鬼怒川は5/24解禁）", source: KINUGAWA_AYU_2026 },
      { fish: "ヤマメ・イワナ・サクラマス・ニジマス", period: "漁協が公示する渓流魚の解禁日〜9/19", source: KINUGAWA_RULES },
      { fish: "カジカ", period: "5/1〜11/30", source: KINUGAWA_RULES },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域あり: 勝瓜頭首工の堰から下流400m（真岡市）、岡本頭首工の堰から下流100m（宇都宮市）、行屋川の女体堰〜泉橋（真岡市）、釜川の田川合流点〜兜橋（宇都宮市）、江川の一部、大谷川の華厳の滝〜馬道発電所の下流300mと、神橋の上下流50m（日光市）", source: KINUGAWA_RULES },
      { text: "大谷川とその支流は、9/20から翌年の解禁日の前日まで禁漁。西鬼怒川の一部も同じ", source: KINUGAWA_RULES },
      { text: "大谷川の日光霧降大橋の下流〜ふれあい橋（約500m）は、漁協が公示する期間、釣った魚をその場で放流。毛ばりとルアーだけで、返しのない1本針を使う", source: KINUGAWA_RULES },
      { text: "アユの餌釣りとまき餌は禁止", source: KINUGAWA_RULES },
      { text: DAYLIGHT, source: KINUGAWA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス・ニジマス15cm、ウナギ25cm、コイ20cm（以下は採捕禁止）", source: KINUGAWA_RULES },
      { text: "竿は1人3組以内。中学生以下は無料", source: KINUGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shiobara",
    name: "塩原漁業協同組合",
    shortName: "塩原漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: {
      text: "箒川発電所の取水堰堤（那須塩原市塩原）から上流の箒川と、その支流。",
      source: RIGHTS,
    },
    fees: [
      { label: "全魚種 期間券", price: "11,000円", note: "現場で払うと12,000円", source: SHIOBARA_RULES },
      { label: "渓流魚 期間券", price: "8,000円", note: "現場で払うと9,000円", source: SHIOBARA_RULES },
      { label: "全魚種 日券（解禁日から3日間）", price: "4,000円", note: "現場で払うと8,000円", source: SHIOBARA_RULES },
      { label: "アユ 日券", price: "2,500円", note: "現場で払うと5,000円", source: SHIOBARA_RULES },
      { label: "渓流魚 日券", price: "2,500円", note: "現場で払うと5,000円", source: SHIOBARA_RULES },
      sharedTicket(SHIOBARA_RULES),
    ],
    seasons: [
      { fish: "アユ", period: "6/15〜7/31のうち漁協が公示する日〜10/31", source: SHIOBARA_RULES },
      { fish: "ヤマメ・イワナ・サクラマス・ウグイ・カジカ", period: "4/1〜4/10のうち漁協が公示する日〜9/19", source: SHIOBARA_RULES },
      { fish: "ニジマス", period: "漁協が公示する期間", source: SHIOBARA_RULES },
    ],
    rules: [
      { text: "箒川発電所の取水堰堤〜八幡橋のうち漁協が公示する区域は、釣った魚をその場で放流。毛ばりとルアーだけで、返しのない1本針を使う", source: SHIOBARA_RULES },
      { text: "竿は1人1組。アユは友釣りか蚊ばり釣りだけ", source: SHIOBARA_RULES },
      { text: DAYLIGHT, source: SHIOBARA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス・ニジマス15cm（以下は採捕禁止）", source: SHIOBARA_RULES },
      { text: "中学生以下は無料", source: SHIOBARA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "chuzenjiko",
    name: "中禅寺湖漁業協同組合",
    shortName: "中禅寺湖漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: {
      text: "中禅寺湖と、華厳の滝の落口から上流の大谷川（大尻川）、外山沢川、柳沢川、西ノ湖など。",
      source: RIGHTS,
    },
    fees: [
      { label: "全魚種 日券（解禁日〜9/19）", price: "2,700円", note: "現場で払うと8,100円", source: CHUZENJI_RULES },
      { label: "全魚種 6回回数券", price: "13,500円", source: CHUZENJI_RULES },
      { label: "雑魚 日券", price: "1,500円", note: "現場で払うと4,500円", source: CHUZENJI_RULES },
    ],
    seasons: [
      { fish: "ヒメマス・サクラマス・ニジマス・イワナ・ブラウントラウト・レイクトラウトなど", period: "4/1以降で漁協が公示する日〜9/19", source: CHUZENJI_RULES },
      { fish: "ワカサギ・ウグイ・カジカ", period: "漁協が公示する解禁日〜10/31", source: CHUZENJI_RULES },
    ],
    rules: [
      { text: "岸ヶ淵と松ヶ崎を結んだ線から西側の中禅寺湖は、1年中、釣り禁止（漁協が公示する特例の区域と期間を除く）", source: CHUZENJI_RULES },
      { text: "湖に流れ込む川と、湖から華厳の滝までの大谷川は、1年中、釣り禁止", source: CHUZENJI_RULES },
      { text: "多くの魚は、解禁日から漁協が公示する日まで、釣った場所で放流する決まり。毛ばりとルアーだけで、返しのない針を使う", source: CHUZENJI_RULES },
      { text: "岸釣りの竿は1人2本以内。船を使うには事前の申し込みと承認が必要。中学生以下は船で釣りができない", source: CHUZENJI_RULES },
      { text: DAYLIGHT, source: CHUZENJI_RULES },
      { text: "全長制限: マス類・コイ20cm、ウナギ25cm（以下は採捕禁止）", source: CHUZENJI_RULES },
      { text: "18歳以下は無料（身分証が必要）", source: CHUZENJI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ojika-kinu",
    name: "おじか・きぬ漁業協同組合",
    shortName: "おじか・きぬ漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: {
      text: "道谷原発電所の取水堰堤（日光市高徳）から川治ダムまでの鬼怒川と、その支流（男鹿川・五十里湖、野岩鉄道の鉄橋から下流の湯西川など）。",
      source: RIGHTS,
    },
    fees: [
      { label: "全魚種 年券", price: "10,000円", source: OJIKA_RULES },
      { label: "全魚種 日券", price: "3,000円", note: "現場で払うと6,000円", source: OJIKA_RULES },
      { label: "渓流魚 年券", price: "8,000円", source: OJIKA_RULES },
      { label: "渓流魚 日券", price: "2,000円", note: "現場で払うと4,000円", source: OJIKA_RULES },
      sharedTicket(OJIKA_RULES),
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公示する期間", source: OJIKA_RULES },
      { fish: "ヤマメ・イワナ・サクラマス", period: "3/21〜9/19", source: OJIKA_RULES },
      { fish: "ニジマス・コイ・フナ", period: "3/21〜10/31（五十里ダムから上流は9/19まで）", source: OJIKA_RULES },
      { fish: "ワカサギ", period: ALL_YEAR, source: OJIKA_RULES },
    ],
    rules: [
      { text: "五十里ダムから上流の男鹿川（五十里湖を含む）は、9/20〜翌3/20が禁漁（ワカサギを除く）", source: OJIKA_RULES },
      { text: "鬼怒川の小網ダム堰堤の上下流100mは、1年中、釣り禁止", source: OJIKA_RULES },
      { text: "川治地区（小網ダムの上流100m〜川治ダムの鬼怒川と、五十里ダムまでの男鹿川の一部）と三依地区の一部は、釣った魚をその場で放流する区間。毛ばりとルアーだけで、返しのない1本針を使う（三依地区はリールを使わないテンカラ釣りだけ）", source: OJIKA_RULES },
      { text: DAYLIGHT, source: OJIKA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス15cm、コイ20cm（以下は採捕禁止）", source: OJIKA_RULES },
      { text: "中学生以下は無料。高校生は半額", source: OJIKA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "yunishigawa",
    name: "湯西川漁業協同組合",
    shortName: "湯西川漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: { text: "野岩鉄道の鉄橋から上流の湯西川と、その支流（湯西川湖を含む）。", source: RIGHTS },
    fees: [
      { label: "川・湖の岸釣り 年券", price: "3,000円", note: "川と湖は別の券。現場で払うと3,500円", source: YUNISHIGAWA_RULES },
      { label: "川・湖の岸釣り 日券", price: "1,000円", note: "川と湖は別の券。現場で払うと1,500円", source: YUNISHIGAWA_RULES },
      { label: "湖の船釣り 日券", price: "2,000円", note: "現場で払うと2,500円", source: YUNISHIGAWA_RULES },
      sharedTicket(YUNISHIGAWA_RULES),
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・サクラマス・ニジマス・ワカサギ・ウグイ・カジカ", period: "4月の第1日曜日〜9/19", source: YUNISHIGAWA_RULES },
      { fish: "コイ・フナ", period: "6/1〜9/19", source: YUNISHIGAWA_RULES },
    ],
    rules: [
      { text: "竿釣りとひき縄釣り以外は禁止", source: YUNISHIGAWA_RULES },
      { text: "漁協が区域と期間を決めて釣りを止めることがある（事前に公示）", source: YUNISHIGAWA_RULES },
      { text: DAYLIGHT, source: YUNISHIGAWA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス・ニジマス15cm、コイ20cm（以下は採捕禁止）", source: YUNISHIGAWA_RULES },
      { text: "中学生以下は無料", source: YUNISHIGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kuriyama",
    name: "栗山漁業協同組合",
    shortName: "栗山漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: { text: "川治ダムから川俣ダムまでの鬼怒川と、その支流（川治ダムの湖を含む）。", source: RIGHTS },
    fees: [
      { label: "全魚種 年券", price: "3,000円", note: "現場で払うと3,500円", source: KURIYAMA_RULES },
      { label: "全魚種 日券", price: "1,000円", note: "現場で払うと1,200円", source: KURIYAMA_RULES },
      sharedTicket(KURIYAMA_RULES),
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・サクラマス・ニジマス・カジカ", period: "4月の第1日曜日〜9/19", source: KURIYAMA_RULES },
      { fish: "ワカサギ・コイ・フナ", period: "6/1〜10/31と、2/16〜4/30", source: KURIYAMA_RULES },
    ],
    rules: [
      { text: "竿釣りとひき縄釣り以外は禁止", source: KURIYAMA_RULES },
      { text: DAYLIGHT, source: KURIYAMA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス15cm、コイ20cm（以下は採捕禁止）", source: KURIYAMA_RULES },
      { text: "中学生以下は無料", source: KURIYAMA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kawamatako",
    name: "川俣湖漁業協同組合",
    shortName: "川俣湖漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: { text: "川俣ダムから上流の鬼怒川と、その支流（川俣湖を含む）。", source: RIGHTS },
    fees: [
      { label: "全魚種（竿釣り） 年券", price: "3,000円", note: "現場で払うと3,200円", source: KAWAMATA_RULES },
      { label: "全魚種（竿釣り） 日券", price: "1,000円", note: "現場で払うと1,200円", source: KAWAMATA_RULES },
      { label: "全魚種（ひき縄釣り） 日券", price: "1,500円", note: "現場で払うと1,700円", source: KAWAMATA_RULES },
      sharedTicket(KAWAMATA_RULES),
    ],
    seasons: [
      { fish: "ヤマメ・イワナ・サクラマス・ニジマス・ヒメマス・カジカ", period: "4月の第1日曜日〜9/19", source: KAWAMATA_RULES },
      { fish: "ワカサギ", period: "4月の第1日曜日〜10/31", source: KAWAMATA_RULES },
      { fish: "コイ・フナ", period: "6/1〜10/31", source: KAWAMATA_RULES },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域あり: 川俣ダムから上流350m、鬼怒川本流の下ノ沢合流点〜川俣湖の流入点、奥鬼怒第5砂防ダム（オロオソロシ沢合流点のすぐ下）から上流の鬼怒川本流の全域、熊野沢・無砂谷沢・馬坂沢の第1砂防ダム〜川俣湖の流入点など（漁協が公示する区域と期間を除く）", source: KAWAMATA_RULES },
      { text: "使える竿は1人1組", source: KAWAMATA_RULES },
      { text: DAYLIGHT, source: KAWAMATA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス・ニジマス・ヒメマス15cm、コイ20cm（以下は採捕禁止）", source: KAWAMATA_RULES },
      { text: "中学生以下は無料", source: KAWAMATA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shimotsuga",
    name: "栃木県下都賀漁業協同組合",
    shortName: "下都賀漁協",
    prefecture: "栃木県",
    // 遊水地の群馬県板倉町の側の掲載にも当てはまる
    alsoPrefectures: ["群馬県"],
    officialUrl: RULES_LIST,
    jurisdiction: {
      text: "埼玉県境から三杉川の合流点までの渡良瀬川（渡良瀬遊水地を含む）と、その支流（巴波川、壬生町の桑原用水堰から下流の思川、上都賀郡境から下流の黒川、鹿沼市下永野の倉本橋から下流の永野川など）。",
      source: RIGHTS,
    },
    fees: [
      { label: "全魚種（竿釣りなど。アユ含む） 年券", price: "11,000円", source: SHIMOTSUGA_RULES },
      { label: "全魚種（竿釣りなど。アユ含む） 日券", price: "2,500円", note: "現場で払うと5,000円", source: SHIMOTSUGA_RULES },
      { label: "アユ以外 年券", price: "6,000円", note: "高校生は2,000円", source: SHIMOTSUGA_RULES },
      { label: "アユ以外 日券", price: "500円", note: "現場で払うと1,000円", source: SHIMOTSUGA_RULES },
      sharedTicket(SHIMOTSUGA_RULES),
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公示する解禁日〜翌年2月末", source: SHIMOTSUGA_RULES },
      { fish: "ヤマメ・イワナ・サクラマス", period: "3/1〜9/19", source: SHIMOTSUGA_RULES },
      { fish: "カジカ", period: "4/1〜11/30", source: SHIMOTSUGA_RULES },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域あり: 巴波川の両毛線鉄橋〜原の橋（栃木市の市街地）、思川の美田東部頭首工の上流100m〜大光寺橋（栃木市）、谷中湖の北湖", source: SHIMOTSUGA_RULES },
      { text: "谷中湖の谷中区域は餌釣りだけ", source: SHIMOTSUGA_RULES },
      { text: "さで網・たも網で魚をとることは、渡良瀬遊水地・巴波川・赤津川・思川の網戸橋から下流などで1年中禁止", source: SHIMOTSUGA_RULES },
      { text: "毛ばり釣りは、アユの解禁日〜翌3/15だけ", source: SHIMOTSUGA_RULES },
      { text: "ウグイ・オイカワ釣りに、アミ・エビ類の餌とまき餌は使えない", source: SHIMOTSUGA_RULES },
      { text: DAYLIGHT, source: SHIMOTSUGA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス・ニジマス15cm、コイ20cm、ウナギ25cm（以下は採捕禁止）", source: SHIMOTSUGA_RULES },
      { text: "リール竿は1人2本以内。中学生以下は無料", source: SHIMOTSUGA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shimotsuga-naganogawa",
    name: "栃木県下都賀漁業協同組合（永野川の上流・内共第17号）",
    shortName: "下都賀漁協（永野川上流）",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: { text: "鹿沼市下永野の倉本橋から上流の永野川と、その支流。下流側とは料金と規則が違う。", source: RIGHTS },
    fees: [
      { label: "全魚種 年券", price: "8,000円", note: "現場で払うと8,500円", source: NAGANOGAWA_RULES },
      { label: "アユ・雑魚 年券", price: "6,000円", note: "現場で払うと6,500円", source: NAGANOGAWA_RULES },
      { label: "アユ・雑魚 日券", price: "2,000円", note: "現場で払うと3,000円", source: NAGANOGAWA_RULES },
      { label: "渓流魚 日券", price: "2,000円", note: "現場で払うと3,000円", source: NAGANOGAWA_RULES },
      { label: "雑魚 日券", price: "1,000円", note: "現場で払うと1,500円", source: NAGANOGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公示する解禁日〜10/31", source: NAGANOGAWA_RULES },
      { fish: "ヤマメ・イワナ・サクラマス", period: "漁協が公示する解禁日〜9/19", source: NAGANOGAWA_RULES },
      { fish: "カジカ", period: "4/1〜11/30", source: NAGANOGAWA_RULES },
    ],
    rules: [
      { text: DAYLIGHT, source: NAGANOGAWA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス・ニジマス15cm、ウナギ25cm（以下は採捕禁止）", source: NAGANOGAWA_RULES },
      { text: "中学生以下は無料", source: NAGANOGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nishi-oashi",
    name: "西大芦漁業協同組合",
    shortName: "西大芦漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: { text: "下大久保堰（鹿沼市下大久保）から上流の大芦川と、その支流。", source: RIGHTS },
    fees: [
      { label: "全魚種 年券", price: "14,000円", source: NISHIOASHI_RULES },
      { label: "全魚種 日券", price: "3,000円", note: "現場で払うと9,000円", source: NISHIOASHI_RULES },
      { label: "アユ 年券", price: "12,000円", source: NISHIOASHI_RULES },
      { label: "アユ 日券", price: "3,000円", note: "現場で払うと9,000円", source: NISHIOASHI_RULES },
      { label: "雑魚 年券", price: "10,000円", source: NISHIOASHI_RULES },
      { label: "雑魚 日券", price: "2,500円", note: "現場で払うと7,500円", source: NISHIOASHI_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公示する解禁日〜11/30", source: NISHIOASHI_RULES },
      { fish: "ヤマメ・イワナ・サクラマス・カジカ・ウナギ", period: "漁協が公示する解禁日〜9/19", source: NISHIOASHI_RULES },
      { fish: "ニジマス", period: ALL_YEAR, source: NISHIOASHI_RULES },
    ],
    rules: [
      { text: "鹿沼市草久の藤倉ダムから上流の大芦川と、焼山沢川・棚入沢川・藤倉沢川は、1年中、釣り禁止", source: NISHIOASHI_RULES },
      { text: "下大久保堰〜小川橋のうち漁協が公示する区域は、釣った魚をその場で放流（アユを除く）。毛ばりとルアーだけで、返しのない1本針を使う", source: NISHIOASHI_RULES },
      { text: "竿釣り以外は禁止", source: NISHIOASHI_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス・ニジマス15cm、ウナギ25cm（以下は採捕禁止）", source: NISHIOASHI_RULES },
      { text: "中学生以下は無料。高校生と女性は半額", source: NISHIOASHI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kurokawa-kanuma",
    name: "黒川漁業協同組合",
    shortName: "黒川漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: { text: "下都賀郡境から上流の黒川（鹿沼市・日光市）と、その支流（行川・西黒川など）。", source: RIGHTS },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "14,000円", source: KUROKAWA_RULES },
      { label: "全魚種（アユ含む） 日券", price: "3,000円", note: "現場で払うと9,000円", source: KUROKAWA_RULES },
      { label: "アユ以外 年券", price: "8,000円", source: KUROKAWA_RULES },
      { label: "アユ以外 日券", price: "2,000円", note: "現場で払うと6,000円", source: KUROKAWA_RULES },
      sharedTicket(KUROKAWA_RULES),
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公示する解禁日〜10/31", source: KUROKAWA_RULES },
      { fish: "ヤマメ・イワナ・サクラマス・コイ・フナ・カジカ", period: "漁協が公示する期間", source: KUROKAWA_RULES },
    ],
    rules: [
      { text: "黒川の大原ダムから下流320mまでと、大原ダムから上流の黒川・西黒川・行川の上流などに禁漁の区域がある。1年中禁止の区域と、9/20〜翌年2月末が禁止の区域に分かれるので、漁協に確認", source: KUROKAWA_RULES },
      { text: "手釣りと竿釣り以外は禁止。アユの餌釣りは禁止", source: KUROKAWA_RULES },
      { text: DAYLIGHT, source: KUROKAWA_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス15cm、ウナギ25cm、コイ20cm（以下は採捕禁止）", source: KUROKAWA_RULES },
      { text: "中学生以下は無料。女性は半額", source: KUROKAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "watarase-tochigi",
    name: "渡良瀬漁業協同組合",
    shortName: "渡良瀬漁協",
    prefecture: "栃木県",
    officialUrl: RULES_LIST,
    jurisdiction: {
      text: "三杉川の合流点から桐生川の合流点までの渡良瀬川と、その支流（秋山川・旗川・彦間川・名草川など）。足利市と佐野市が主な流域。",
      source: RIGHTS,
    },
    fees: [
      { label: "全魚種（竿釣り） 年券", price: "12,000円", note: "冬のニジマスも釣るなら14,000円", source: WATARASE_RULES },
      { label: "全魚種（竿釣り） 日券", price: "3,000円", note: "現場で払うと4,000円", source: WATARASE_RULES },
      { label: "渓流魚 年券", price: "9,000円", note: "冬のニジマスも釣るなら11,000円", source: WATARASE_RULES },
      { label: "渓流魚 日券", price: "1,800円", note: "現場で払うと3,600円", source: WATARASE_RULES },
      { label: "雑魚 年券", price: "7,000円", source: WATARASE_RULES },
      { label: "雑魚 日券", price: "1,000円", note: "現場で払うと1,400円", source: WATARASE_RULES },
      sharedTicket(WATARASE_RULES),
    ],
    seasons: [
      { fish: "アユ", period: "5/15〜11/30のうち漁協が公示する期間", source: WATARASE_RULES },
      { fish: "ヤマメ・イワナ・サクラマス", period: "3/1〜9/19のうち漁協が公示する期間", source: WATARASE_RULES },
      { fish: "カジカ", period: "4/1〜11/30", source: WATARASE_RULES },
    ],
    rules: [
      { text: "漁協が公示する期間は、すべての釣りが禁止になる区域あり: 渡良瀬川大橋（佐野市高橋町）〜桐生川合流点の渡良瀬川、不動橋（佐野市牧町）から上流の秋山川、木戸橋（佐野市長谷場町）から上流の旗川、保良橋（佐野市飛駒町）から上流の彦間川、まつだ湖", source: WATARASE_RULES },
      { text: "前沢川・栃橋沢川・栃木沢川・大倉沢川・足倉沢川は、1年中、釣り禁止", source: WATARASE_RULES },
      { text: "アユの餌釣りは禁止。竿は1人3本以内", source: WATARASE_RULES },
      { text: DAYLIGHT, source: WATARASE_RULES },
      { text: "全長制限: ヤマメ・イワナ・サクラマス15cm、ウナギ25cm、コイ20cm（以下は採捕禁止）", source: WATARASE_RULES },
      { text: "18歳以下は無料。女性は半額", source: WATARASE_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "okunikko-yukawa",
    name: "全国内水面漁業協同組合連合会 日光支所",
    shortName: "全内漁連 日光支所",
    prefecture: "栃木県",
    withoutFisheryRight: true,
    officialUrl: NIKKO_SITE,
    jurisdiction: { text: "湯滝の下から竜頭の滝の上までの湯川と、湯ノ湖の釣り場を管理。", source: NIKKO_AREA },
    // 2026年度に料金が改定されたと公式サイトにあるが、料金ページに年度が書かれていないため、金額は載せない
    fees: [],
    seasons: [{ fish: "マス類", period: "5/1〜9/30", source: NIKKO_SITE }],
    rules: [
      { text: "湯川で釣った魚は、すべてその場で放流。ビクやクーラーボックスの持ち込みも禁止", source: NIKKO_RULES },
      { text: "竜頭の滝の上から中禅寺湖までの湯川は、1年中、釣り禁止", source: NIKKO_AREA },
      { text: "遊歩道・木道・橋の上からの釣りと、湿原の立入禁止の区域に入ることは禁止", source: NIKKO_RULES },
      { text: "湯川の竿は1人1本。サビキ・枝針・まき餌は使えない", source: NIKKO_RULES },
      { text: "2026年度から料金が変わっています。金額は公式サイトで確認してください", source: NIKKO_SITE },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const link = (coopId: string, text: string, note?: string): InlandFisherySpotLink => ({
  coopId,
  evidence: { text, source: RIGHTS },
  ...(note ? { note } : {}),
});

const NAKAGAWA = "那珂川は、茨城県境から上流が栃木県那珂川漁連の区域（内共第1号）";
const KINUGAWA = "茨城県境〜日光市高徳の鬼怒川は、鬼怒川漁協の区域（内共第7号）";
const OJIKA_KINUGAWA = "日光市高徳の道谷原発電所の取水堰堤〜川治ダムの鬼怒川は、おじか・きぬ漁協の区域（内共第10号）";
const OJIKA = "男鹿川は、おじか・きぬ漁協の区域（内共第10号）";
const OJIKA_CLOSED = "五十里ダムから上流の男鹿川は、9月20日から翌年3月20日まで禁漁です（ワカサギを除く）。";
const KAWAJI_CR = "川治地区には、釣った魚をその場で放流する区間があります。小網ダム堰堤の上下流100mは、1年中、釣り禁止です。";
const YOSASA = "余笹川は那珂川の支流で、栃木県那珂川漁連の区域（内共第1号）";
const HOKIGAWA_LOWER = "箒川発電所の取水堰堤から下流の箒川は、栃木県那珂川漁連の区域（内共第1号）";
const SHIOBARA = "那須塩原市塩原の箒川発電所の取水堰堤から上流の箒川は、塩原漁協の区域（内共第4号）";
const SHIOBARA_NOTE = "箒川発電所の取水堰堤（那須塩原市塩原）より下流は、那珂川漁連の区域で、券が別です。";
const OMOIGAWA = "壬生町の桑原用水堰から下流の思川は、下都賀漁協の区域（内共第16号）";
const OMOIGAWA_NOTE = "栃木市大光寺町の美田東部頭首工の上流100mから大光寺橋までの思川は、1年中、釣り禁止です。";
const WATARASE = "三杉川〜桐生川の合流点の渡良瀬川は、渡良瀬漁協の区域（内共第24号）";
const DAIYAGAWA = "華厳の滝から下流の大谷川は鬼怒川の支流で、鬼怒川漁協の区域（内共第7号）";
const DAIYAGAWA_NOTE =
  "華厳の滝から馬道発電所の下流300mまでと、神橋の上下流50mの大谷川は、1年中、釣り禁止です。9月20日から翌年の解禁日の前日までは、大谷川の全体が禁漁です。";
const KOKAIGAWA = "茨城県境から上流の小貝川は、鬼怒川漁協の区域（内共第5号）";
const NISHIOASHI_NOTE = "草久の藤倉ダムから上流の大芦川は、1年中、釣り禁止です。";
const YUKAWA: InlandFisherySpotLink = {
  coopId: "okunikko-yukawa",
  evidence: { text: "湯滝の下〜竜頭の滝の上の湯川は、全内漁連 日光支所の釣り場。県の漁業権の区域には入っていない", source: NIKKO_AREA },
};

export const TOCHIGI_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "nakagawa-ayu": link("nakagawa-tochigi", NAKAGAWA),
  "nakagawa-karasuyama": link("nakagawa-tochigi", NAKAGAWA),
  "nakagawa-nasukarasuyama": link("nakagawa-tochigi", NAKAGAWA),
  "nakagawa-karasuyama6": link("nakagawa-tochigi", NAKAGAWA),
  "nakagawa-karasuyama-a9": link("nakagawa-tochigi", NAKAGAWA),
  "nakagawa-kurobairi": link("nakagawa-tochigi", NAKAGAWA),
  "nakagawa-kurobaney": link("nakagawa-tochigi", NAKAGAWA),
  "nakagawa-kuroiso6": link("nakagawa-tochigi", NAKAGAWA, "上流の板室ダム・板室発電所・深山ダムのまわりには、1年中、釣り禁止の区域があります。"),
  "nakagawa-batou6": link("nakagawa-tochigi", NAKAGAWA, "三川又用水頭首工の上流50mから下流100mまでは、1年中、釣り禁止です。"),
  "nakagawa-tochigi-e8": link("nakagawa-tochigi", NAKAGAWA, "三川又用水頭首工の上流50mから下流100mまでは、1年中、釣り禁止です。"),
  "nakagawa-ootawara6": link("nakagawa-tochigi", NAKAGAWA),
  "nakagawa-motegi-oose-a13": link("nakagawa-tochigi", NAKAGAWA),
  "yosasagawa-e8": link("nakagawa-tochigi", YOSASA),
  "yozasagawa-nasu-iouno-a12": link("nakagawa-tochigi", YOSASA),
  "nasu-yozasagawa-jouryu-a13": link("nakagawa-tochigi", YOSASA),
  "kurokawa-nasu-kogen-a11": link("nakagawa-tochigi", "那須町の黒川は那珂川の支流で、栃木県那珂川漁連の区域（内共第1号）"),
  "sabigawa-nasushiobara-a12": link(
    "nakagawa-tochigi",
    "蛇尾川は那珂川の支流で、栃木県那珂川漁連の区域（内共第1号）",
    "支流の小蛇尾川のうち、下部ダムの下流400mから上流の調整池までは、1年中、釣り禁止です。",
  ),
  "hokigawa-yaita-a10": link("nakagawa-tochigi", HOKIGAWA_LOWER),
  "otawara-hokigawa-kurobane-a12": link("nakagawa-tochigi", HOKIGAWA_LOWER),
  "arakawa-sakura-ujiie-a12": link("nakagawa-tochigi", "矢板市大槻の黒岩堰から下流の荒川は、栃木県那珂川漁連の区域（内共第1号）"),

  "houkigawa": link("shiobara", SHIOBARA, SHIOBARA_NOTE),
  "shiobara-houkigawa6": link("shiobara", SHIOBARA, SHIOBARA_NOTE),
  "hokigawa-yaita-shiobara": link("shiobara", SHIOBARA, `塩原温泉のあたりで釣る場合の案内です。${SHIOBARA_NOTE}`),
  "houkigawa-nasushiobara-a9": link("shiobara", SHIOBARA, SHIOBARA_NOTE),

  "kinugawa-utsunomiya": link("kinugawa", KINUGAWA, "宇都宮市中岡本町の岡本頭首工の堰から下流100mは、1年中、釣り禁止です。"),
  "kinugawa-utsunomiya-yanagida-a10": link("kinugawa", KINUGAWA, "宇都宮市中岡本町の岡本頭首工の堰から下流100mは、1年中、釣り禁止です。"),
  "kinugawa-sanuki": link("kinugawa", KINUGAWA),
  "kinugawa-sanuki6": link("kinugawa", KINUGAWA),
  "kinugawa-shioya-nikko": link("kinugawa", KINUGAWA, "日光市高徳の道谷原発電所の取水堰堤より上流は、おじか・きぬ漁協の区域で、券が別です。"),
  "kinugawa-shionoya-senba-a11": link("kinugawa", KINUGAWA),
  "kinugawa-ujiie": link("kinugawa", KINUGAWA),
  "kinugawa-mooka-gogyougawa-a13": link(
    "kinugawa",
    "真岡市の鬼怒川と五行川は、どちらも鬼怒川漁協の区域（内共第7号・第6号）",
    "真岡市勝瓜の勝瓜頭首工の堰から下流400mの鬼怒川と、行屋川の女体堰から泉橋までは、1年中、釣り禁止です。",
  ),
  "kokaigawa-tsuri6": link("kinugawa", KOKAIGAWA),
  "kokaigawa-mooka-a12": link("kinugawa", KOKAIGAWA),
  "tagawa-tsuri6": link(
    "kinugawa",
    "茨城県境から上流の田川は、鬼怒川漁協の区域（内共第15号）",
    "支流の釜川は、田川との合流点（宇都宮市天神）から兜橋まで、1年中、釣り禁止です。",
  ),
  "daiyagawa-nikko": link("kinugawa", DAIYAGAWA, DAIYAGAWA_NOTE),
  "daiyagawa-nikko-kirifuri-a12": link("kinugawa", DAIYAGAWA, DAIYAGAWA_NOTE),
  "nikko-daiyagawa-kanmangafuchi-a13": link("kinugawa", DAIYAGAWA, DAIYAGAWA_NOTE),
  "akagawa-dam-yaita-a12": {
    coopId: "kinugawa",
    evidence: { text: "宇都宮市福岡町の赤川ダムから上流の赤川は、鬼怒川漁協の「赤川ダム特別漁場」（内共第23号）", source: KINUGAWA_ARAKAWA_RULES },
    note: "赤川ダムでは、竿釣りか手釣りだけで、竿は1人1組です。漁協の設備と、漁協が指定した船のほかは使えません。料金と釣れる期間は、漁協に確認してください。",
  },

  "kinugawa-keiryu": link("ojika-kinu", OJIKA_KINUGAWA),
  "kinugawa-nikko-fujiwara": link("ojika-kinu", OJIKA_KINUGAWA),
  "kinugawa-onsen-keiryu6": link("ojika-kinu", OJIKA_KINUGAWA),
  "kinugawa-tochigi-e8": link("ojika-kinu", OJIKA_KINUGAWA, "日光市藤原のあたりで釣る場合の案内です。高徳より下流は鬼怒川漁協の区域で、券が別です。"),
  "kinugawa-jouryuu6": link("ojika-kinu", OJIKA_KINUGAWA, KAWAJI_CR),
  "ojikagawa-kawaji": link("ojika-kinu", OJIKA, KAWAJI_CR),
  "ojikagawa-yunishigawa-kawaji-a12": link("ojika-kinu", OJIKA, `${KAWAJI_CR}${OJIKA_CLOSED}`),
  "tochigi-ojikagawa-stream": link("ojika-kinu", OJIKA, OJIKA_CLOSED),
  "ojikagawa-keiryu6": link("ojika-kinu", OJIKA, `${OJIKA_CLOSED}野岩鉄道の鉄橋から上流の湯西川は、湯西川漁協の区域で、券が別です。`),
  "ikari-lake-a12": link("ojika-kinu", "五十里湖は、おじか・きぬ漁協の区域（内共第10号）", OJIKA_CLOSED),
  "kinugawa-kamimiyori-a12": link("ojika-kinu", OJIKA, `上三依を流れているのは、鬼怒川の支流の男鹿川です。${OJIKA_CLOSED}`),

  "yunishigawa": link("yunishigawa", "日光市湯西川は、野岩鉄道の鉄橋から上流を管轄する湯西川漁協の区域（内共第12号）"),
  "yunishigawa-onsen": link("yunishigawa", "日光市湯西川は、野岩鉄道の鉄橋から上流を管轄する湯西川漁協の区域（内共第12号）"),
  "kawaji-damuko": link("kuriyama", "川治ダムから上流の鬼怒川（ダムの湖）は、栗山漁協の区域（内共第13号）"),
  "kawamata-ko6": link("kawamatako", "川俣ダムから上流の鬼怒川と支流（川俣湖）は、川俣湖漁協の区域（内共第14号）"),
  "oku-kinugawa-keiryu6": link("kawamatako", "川俣ダムから上流の鬼怒川と支流は、川俣湖漁協の区域（内共第14号）"),
  "chuzenji-lake-fishing": link("chuzenjiko", "中禅寺湖は、中禅寺湖漁協の区域（内共第8号）"),
  "yukawa-nikko6": YUKAWA,
  "yukawa-senjogahara-a11": YUKAWA,

  "watarase-yusuichi": link("shimotsuga", "渡良瀬遊水地は、下都賀漁協の区域（内共第16号）"),
  "watarase-canal-dojou": link(
    "shimotsuga",
    "渡良瀬遊水地は、下都賀漁協の区域（内共第16号）",
    "遊水地では、さで網・たも網で魚をとることが1年中禁止です。谷中湖の北湖は、釣りもできません。",
  ),
  "omoigawa-river": link("shimotsuga", OMOIGAWA),
  "omoigawa-oyama": link("shimotsuga", OMOIGAWA),
  "oyama-omoigawa-otome-a13": link("shimotsuga", OMOIGAWA),
  "omoigawa-tochigi": link("shimotsuga", OMOIGAWA, OMOIGAWA_NOTE),
  "mibu-kurokawa-omocha-a13": link("shimotsuga", "壬生町の黒川は、上都賀郡境から下流を管轄する下都賀漁協の区域（内共第16号）"),
  "naganogawa-kanuma-awano-a11": link(
    "shimotsuga-naganogawa",
    "鹿沼市の永野川は、下永野の倉本橋から上流が内共第17号の区域",
    "永野川で釣る場合の案内です。口粟野を流れる思川は、小倉川漁協の区域で、券が別です。",
  ),

  "oashigawa-keiryu6": link("nishi-oashi", "鹿沼市草久の大芦川は、下大久保堰から上流を管轄する西大芦漁協の区域（内共第19号）", NISHIOASHI_NOTE),
  "oashigawa-kanuma-upper-a10": link("nishi-oashi", "鹿沼市草久の大芦川は、下大久保堰から上流を管轄する西大芦漁協の区域（内共第19号）", NISHIOASHI_NOTE),
  "kanuma-kurokawa6": link(
    "kurokawa-kanuma",
    "鹿沼市の黒川は、黒川漁協の区域（内共第22号）",
    "上流の大原ダムのまわりと、大原ダムから上流には、禁漁の区域と期間があります。行く前に漁協に確認してください。",
  ),

  "watarasegawa-ashikaga": link("watarase-tochigi", WATARASE),
  "watarasegawa-ashikaga-a9": link("watarase-tochigi", WATARASE),
  "watarasegawa-ashikaga-tanaka-a11": link("watarase-tochigi", WATARASE),
  "akiyamagawa-keiryu6": link(
    "watarase-tochigi",
    "秋山川は渡良瀬川の支流で、渡良瀬漁協の区域（内共第24号）",
    "佐野市牧町の不動橋から上流は、漁協が公示する期間、すべての釣りが禁止です。",
  ),
  "akiyamagawa-sano-kuzuu-a11": link(
    "watarase-tochigi",
    "秋山川は渡良瀬川の支流で、渡良瀬漁協の区域（内共第24号）",
    "佐野市牧町の不動橋から上流は、漁協が公示する期間、すべての釣りが禁止です。",
  ),
  "sano-hatagawa-izuruhara-a13": link(
    "watarase-tochigi",
    "旗川は渡良瀬川の支流で、渡良瀬漁協の区域（内共第24号）",
    "佐野市長谷場町の木戸橋から上流は、漁協が公示する期間、すべての釣りが禁止です。",
  ),
};
