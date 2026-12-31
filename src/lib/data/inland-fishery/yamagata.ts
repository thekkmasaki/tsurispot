import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 山形県の内水面漁協（2026-12-31 確認）。
 * 出典: 山形県の冊子「釣りのルールとマナー」（2026年版。免許の区域・漁協ごとの期間・禁止区域・ルールの変更）と、山形県漁業調整規則、
 *       県内水面漁連の漁協一覧と遊漁料金一覧（2025年4月現在）。
 *
 * - 料金は漁連の一覧の額。県の冊子が「2026年4月から変更」と書いた小国川漁協の日券だけ、新しい額に直した。
 * - ヤマメ・イワナは、県の規則の禁止期間（10/1〜翌3/31）から書いた。漁協がもっと短く決めていることがある。
 */

const VERIFIED = "2026-12-31";
const BOOK = "https://www.pref.yamagata.jp/documents/20398/r8fishingrule.pdf";
const COOP_LIST = "https://www.yamagata-naisuiren.com/gyokyo-list";
const FEES = "https://www.yamagata-naisuiren.com/_files/ugd/030e1a_cf0deffc7f20442b8df4fca232807fb4.pdf";
const PREF_RULE = "https://www.pref.yamagata.jp/documents/18413/kisoku.pdf";

const AYU_FRIEND = "友釣りは、漁協が決める日〜10/31";
const TROUT = { fish: "ヤマメ・イワナ", period: "4/1〜9/30（県の規則。漁協がもっと短く決めていることもある）", source: PREF_RULE };
const SIZE = { text: "全長制限: ヤマメ・イワナ・ニジマス15cm、ウナギ30cm（以下は採捕禁止）", source: BOOK };
const SALMON = { text: "川でサケをとることは、法律で禁止", source: BOOK };
const FEE_NOTE = { text: "料金は、魚や釣り方で変わることがある。釣りの前に漁協に確かめてください", source: FEES };

const book = (text: string) => ({ text, source: BOOK });

function coop(id: string, short: string, jurisdiction: string, fees: InlandFisheryCoop["fees"], seasons: InlandFisheryCoop["seasons"], rules: InlandFisheryCoop["rules"]): InlandFisheryCoop {
  return {
    id,
    name: `${short}漁業協同組合`,
    shortName: `${short}漁協`,
    prefecture: "山形県",
    officialUrl: COOP_LIST,
    jurisdiction: book(jurisdiction),
    fees,
    seasons,
    rules: [...rules, SIZE, SALMON, FEE_NOTE],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  };
}

const fee = (label: string, price: string, onSite?: string, source = FEES) => ({ label, price, ...(onSite ? { note: `現場で払うと${onSite}加算` } : {}), source });
const FREE_KIDS = { text: "小中学生は無料", source: FEES };

const ayu = (period: string) => ({ fish: "アユ", period, source: BOOK });
const sakuramasu = (period: string) => ({ fish: "サクラマス", period, source: BOOK });

export const YAMAGATA_COOPS: InlandFisheryCoop[] = [
  coop("yamagata-kennan", "県南", "米沢市の万里橋から川西町の松川橋までの最上川（松川）と、その支流。", [
    fee("アユ 日券", "1,800円", "500円"),
    fee("アユ 年券", "8,600円"),
    fee("雑魚 日券", "1,000円", "500円"),
    fee("ワカサギ 日券", "1,200円"),
    fee("雑魚 年券", "5,000円"),
  ], [ayu(AYU_FRIEND), TROUT, sakuramasu("4/1〜8/31")], [
    book("羽黒川の上流、大樽川の塔ノ原橋から砂防堰堤までなど、魚や時期を決めて釣り禁止の区域がある。釣りの前に漁協に確かめる"),
    FREE_KIDS,
  ]),
  coop("nishiokitama", "西置賜", "川西町の松川橋から、西置賜郡と西村山郡の境までの最上川と、その支流。", [
    fee("アユ 日券", "1,500円", "1,000円"),
    fee("アユ 年券", "7,500円"),
    fee("雑魚 日券", "1,000円", "1,000円"),
    fee("雑魚 年券", "5,500円"),
  ], [ayu(AYU_FRIEND), TROUT, sakuramasu("4/1〜8/31")], [
    book("1年中、釣り禁止の区域: 置賜白川の飯豊橋の上流120m〜下流230m（飯豊町添川）"),
  ]),
  coop("mogamigawa-1", "最上川第一", "西置賜郡と西村山郡の境から、寒河江市の平塩橋の下流500mまでの最上川と、その支流。", [
    fee("アユ 日券", "1,500円", "500円"),
    fee("アユ 年券", "7,000円"),
    fee("雑魚 日券", "1,000円", "500円"),
    fee("雑魚 年券", "7,000円"),
  ], [ayu(AYU_FRIEND), TROUT, sakuramasu("3/1〜8/31")], [
    book("1年中、釣り禁止の区域: 大江町三郷の最上堰と、朝日町四ノ沢の頭首工の上下100m、月布川の一部"),
    { text: "上郷発電所のダムの上流300m〜下流190mは、県の規則で1年中、採捕禁止", source: PREF_RULE },
    FREE_KIDS,
  ]),
  coop("mogamigawa-2", "最上川第二", "寒河江市の平塩橋の下流500mから、村山市と北村山郡の境までの最上川と、寒河江川などの支流。", [
    fee("アユ 日券", "2,000円", "1,000円"),
    fee("アユ 年券", "8,000円"),
    fee("雑魚 日券", "1,500円", "1,000円"),
    fee("雑魚 年券", "8,000円"),
  ], [ayu(AYU_FRIEND), TROUT, sakuramasu("4/1〜8/31")], [
    book("釣り禁止の区域（寒河江川）: 慈恩寺の昭和堰の上下100m、吉川の高松堰の上流100m〜上野大橋、石田堰の下流50m、太郎の原堰の下流50m、沼山の水道の堰の下流100m"),
    book("1年中、釣り禁止の区域（最上川）: 三郷堰頭首工の下流50m、谷地橋の上流500m〜下流200m"),
    { text: "寒河江川が最上川と合流するあたりは、秋から冬に採捕禁止になる（県の規則。寒河江川は上流600mまで、最上川は上下600m）", source: PREF_RULE },
    FREE_KIDS,
  ]),
  coop("ogunigawa", "小国川", "最上小国川と支流、尾花沢市と最上郡の境から、舟形町と大蔵村の境までの最上川。", [
    fee("アユ 日券", "2,000円", "1,000円", BOOK),
    fee("アユ 年券", "9,000円"),
    fee("雑魚 日券", "1,500円", "1,000円", BOOK),
    fee("雑魚 年券", "6,000円"),
  ], [ayu("友釣り・どぶ釣りは7/1〜10/31"), TROUT, sakuramasu("3/1〜8/31")], [
    book("釣り禁止の区域: 最上町富澤の赤倉堰堤の下流200m、最上町法田の大堰堤の魚道など"),
    { text: "最上川との合流点から上流1,000mの最上小国川は、秋から冬に採捕禁止になる（県の規則）", source: PREF_RULE },
  ]),
  coop("mogamigawa-8", "最上川第八", "最上郡との境から、羽越本線の鉄橋の下流までの最上川と、立谷沢川などの支流。", [
    fee("アユ 日券", "5,000円", "1,000円"),
    fee("アユ 年券", "15,000円"),
    fee("雑魚 日券", "3,000円", "1,000円"),
    fee("雑魚 年券", "7,000円"),
    fee("サクラマス 日券", "5,000円", "1,000円"),
    fee("サクラマス 年券", "15,000円"),
  ], [ayu(AYU_FRIEND), TROUT, sakuramasu("3/1〜8/31")], [
    book("1年中、釣り禁止の区域: 立谷沢川の清川河川公園の魚道の上下50m、相沢川の石名坂の落差溝の上下100m、田沢川ダムの湖など"),
  ]),
  coop("ryou", "両羽", "羽越本線の鉄橋の下流から河口までの最上川と、京田川の下流。", [
    fee("雑魚 日券", "1,000円", "1,000円"),
    fee("雑魚 年券", "3,000円"),
    fee("サクラマス 日券", "3,000円", "1,000円"),
    fee("サクラマス 年券", "10,000円"),
  ], [TROUT, sakuramasu("3/1〜8/31（河口から上流500mを除く）")], [
    book("サクラマスは、河口から上流500mまでの最上川で、3/1〜8/31が釣り禁止"),
    book("羽越本線の鉄橋の下流から河口までは、空釣り（えさや毛ばりを付けないで引っかける釣り）が1年中禁止"),
    { text: "京田川の、最上川との合流点から上流500mは、10/1〜翌1/31が採捕禁止（県の規則）", source: PREF_RULE },
  ]),
  coop("akagawa", "赤川", "河口から上流の赤川と、大鳥川・梵字川・大山川などの支流。京田川の上流と藤島川。", [
    fee("アユの友釣り 日券", "2,100円", "1,000円"),
    fee("アユの友釣り 年券", "8,250円"),
    fee("アユのガラ掛け 日券", "2,600円", "1,000円"),
    fee("アユのガラ掛け 年券", "8,800円"),
    fee("雑魚 日券", "1,050円", "1,000円"),
    fee("雑魚 年券", "4,150円"),
    fee("サクラマス 日券", "3,100円", "1,000円"),
    fee("サクラマス 年券", "10,300円"),
  ], [ayu("友釣りは、漁協が決める日〜10/31。掛け釣りは9/1〜10/31"), TROUT, sakuramasu("3/1〜8/31")], [
    book("1年中、釣り禁止の区域: 月山ダムのすぐ上流の標柱から梵字川ダムまでの梵字川、大鳥池に流れ込む東沢・中ノ沢・西ノ沢、八久和川の上流の小国沢など"),
    book("大鳥池は、10/1〜翌5/31が釣り禁止"),
  ]),
  coop("gakkougawa", "月光川養", "遊佐町の月光川と、庄内高瀬川・西通川などの支流。", [
    fee("アユ 日券", "2,000円", "1,000円"),
    fee("アユ 年券", "7,500円"),
    fee("雑魚 日券", "1,000円", "1,000円"),
    fee("雑魚 年券", "4,000円"),
  ], [ayu("7/1〜10/31"), TROUT, sakuramasu("4/1〜8/31")], [
    { text: "月光川は、支流もふくめて全区域が、11/1〜翌2/15は採捕禁止（県の規則）", source: PREF_RULE },
    book("庄内高瀬川の上小台堰〜下小台橋は、4/1〜9/30が釣り禁止"),
    FREE_KIDS,
  ]),
  coop("nikkou-arase", "日向荒瀬", "河口から上流の日向川と、荒瀬川などの支流。", [
    fee("アユの友釣り 日券", "2,300円", "1,000円"),
    fee("アユの友釣り 年券", "10,000円"),
    fee("アユのドブ釣り 日券", "1,500円", "1,000円"),
    fee("アユの掛け釣り 日券", "2,000円", "1,000円"),
    fee("アユのドブ釣り・掛け釣り 年券", "7,000円"),
    fee("雑魚 日券", "1,000円", "1,000円"),
    fee("雑魚 年券", "3,000円"),
  ], [ayu("友釣り・どぶ釣りは7/1〜10/31。掛け釣りは9/1〜10/31"), TROUT, sakuramasu("4/1〜8/31")], [
    { text: "河口から酒田市穂積の日向橋までは、10/1〜翌2/15が採捕禁止（県の規則）", source: PREF_RULE },
    book("日向川と荒瀬川の合流点から六ツ新田の日向橋までは、10/4〜10/10が釣り禁止"),
    book("滝ノ沢の前ノ川合流点から玉簾の滝までは、1年中、釣り禁止"),
  ]),
];

function link(coopId: string, text: string, note?: string): InlandFisherySpotLink {
  return { coopId, evidence: { text, source: BOOK }, ...(note ? { note } : {}) };
}

const MOGAMI_MOUTH = link(
  "ryou",
  "羽越本線の鉄橋の下流から河口までの最上川は両羽漁協の区域（内共第1号）",
  "サクラマスは、河口から上流500mまで、3/1〜8/31が釣り禁止です。サケは1年中とれません。",
);
const AKAGAWA = link("akagawa", "赤川は、河口から上流まで赤川漁協の区域（内共第16号）");
const GAKKO = link("gakkougawa", "遊佐町の月光川は月光川養漁協の区域（内共第18号）", "11/1〜翌2/15は、支流もふくめて、すべての魚の釣りが禁止です。");

export const YAMAGATA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "mogamigawa-upper-keiryu": link("yamagata-kennan", "米沢市の最上川（松川）と支流は県南漁協の区域（内共第2号）"),
  "yonezawa-sasanogawa6": link("yamagata-kennan", "米沢市の川は、最上川の支流として県南漁協の区域（内共第2号）"),
  "okitama-shirakawa-keiryu": link("nishiokitama", "飯豊町の置賜白川は西置賜漁協の区域（内共第3号）", "飯豊橋の上流120mから下流230mまでは、1年中、釣り禁止です。"),
  "ooe-mogamigawa6": link("mogamigawa-1", "大江町の最上川は最上川第一漁協の区域（内共第4号）"),
  "sagaegawa-ayu": link("mogamigawa-2", "寒河江川は最上川第二漁協の区域（内共第6号）", "慈恩寺の昭和堰の上下100mは、釣り禁止です。ほかの堰の近くにも禁止区域があります。"),
  "yamagata-gassan-dam": link("mogamigawa-2", "西川町の寒河江川は最上川第二漁協の区域（内共第6号）", "寒河江ダムの湖だけの決まりは、確かめられていません。漁協かダムの管理所に確かめてください。"),
  "ogunigawa-ayu": link("ogunigawa", "舟形町の小国川は小国川漁協の区域（内共第11号）", "最上川との合流点の近くは、秋から冬に採捕禁止になります。"),
  "yamagata-ogunigawa-mogami-stream": link("ogunigawa", "最上町の小国川は小国川漁協の区域（内共第11号）"),
  "tachiyazawagawa6": link("mogamigawa-8", "庄内町の立谷沢川は最上川第八漁協の区域（内共第14号）", "清川河川公園の魚道の上下50mは、1年中、釣り禁止です。"),
  "mogamigawa-kakou-sakata": MOGAMI_MOUTH,
  "mogamigawa-kakou6": MOGAMI_MOUTH,
  "mogamigawa-kakou-sakata-a9": MOGAMI_MOUTH,
  "sakata-mogamigawa-right-a12": MOGAMI_MOUTH,
  "sakata-mogamigawa-left-a13": MOGAMI_MOUTH,
  "akagawa-keiryu": AKAGAWA,
  "akagawa-churyuu-a11": AKAGAWA,
  "akagawa-kakou6": AKAGAWA,
  "yamagata-akagawa-upper-stream": AKAGAWA,
  "tsuruoka-oyamagawa-river-a12": link("akagawa", "大山川は赤川の支流で、赤川漁協の禁止区域の表にも名前がある川"),
  "asahi-ootorigawa6": link("akagawa", "大鳥川は赤川の上流で、赤川漁協の区域（内共第16号）", "上流の大鳥池は、10/1〜翌5/31が釣り禁止です。池に流れ込む沢は、1年中、釣り禁止です。"),
  "gassan-dam-gassanko6": link("akagawa", "月山ダムがある梵字川は赤川の支流で、赤川漁協の区域（内共第16号）", "ダムのすぐ上流の標柱から下流の梵字川ダムまでは、1年中、釣り禁止です。"),
  "chokai-gakkou-gawa6": GAKKO,
  "gakkogawa-river-a11": GAKKO,
  "yuza-gakko-mid-a13": GAKKO,
  "nikagawa-river-a11": link("nikkou-arase", "日向川は、河口から上流まで日向荒瀬漁協の区域（内共第19号）", "河口から酒田市穂積の日向橋までは、10/1〜翌2/15は、すべての魚の釣りが禁止です。"),
};
