/**
 * 都道府県別の「タコ釣りの決まり」。
 *
 * Search Console（2026-09-30〜12-29）で「岡山 タコ釣り禁止」「広島 タコ釣り禁止」のような
 * 県名＋タコの検索が /fishing-rules に多く来ていたが、それまでの記載は12道府県だけで出典がなく、
 * 岡山（漁業権の対象ではない）と広島（同じ）は誤っていた。2026-12-31 に海のある39都道府県を
 * 都道府県・水産庁・漁協などの公式資料だけで調べ直した。
 *
 * 書き方の決まり:
 * - 「竿で釣ってよいか」を公式が書いていないときは、書いていないと示す（可とも不可とも推測しない）
 * - 期限のある決まり（委員会指示）は、いつまでかを書く。切れたら調べ直す
 * - 調べた内容の控え: /mnt/project-files/tsurispot-tako-rules-2026-12-31/
 */
export type TakoVerdict = "no" | "area" | "limit" | "boat" | "unclear" | "none";

export interface TakoRule {
  verdict: TakoVerdict;
  /** 公式が言っていることの要約（1〜3文） */
  answer: string;
  /** 例外・期限・確かめられなかった点 */
  note?: string;
  sources: { url: string; org: string }[];
}

export const TAKO_RULES_CONFIRMED_AT = "2026-12-31";

/** 一覧表に出す短い区分 */
export const TAKO_VERDICT_LABELS: Record<TakoVerdict, string> = {
  no: "ほとんどの海でとれない",
  area: "とれない区域がある",
  limit: "時期と大きさの制限がある",
  boat: "船からは禁止",
  unclear: "漁業権の対象の区域がある（竿釣りの可否は公式に記載なし）",
  none: "県の一覧に禁止は見当たらない",
};

/** 「○○県でタコ釣りは禁止？」への最初の一言 */
const LEAD: Record<TakoVerdict, string> = {
  no: "はい、ほとんどの海でとれません。",
  area: "場所によります。",
  limit: "全面禁止ではありませんが、時期と大きさの決まりがあります。",
  boat: "船からは禁止です。",
  unclear: "公式にはっきり書かれていないので、釣る前に県や地元の漁協に確かめてください。",
  none: "県の公式の一覧には、禁止は見当たりません。",
};

export const takoRules: Record<string, TakoRule> = {
  hokkaido: {
    verdict: "unclear",
    answer: "道内の多くの沿岸で、タコは漁協などが持つ共同漁業権の対象です。釧路と十勝の海区では、対象の一覧にタコが見当たりません。",
    note: "竿で釣ってよいかを直接書いた道の案内は見つかりませんでした。",
    sources: [
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-236.pdf", org: "水産庁" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-239.pdf", org: "水産庁" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-242.pdf", org: "水産庁" },
    ],
  },
  aomori: {
    verdict: "unclear",
    answer: "沿岸の大半で、タコは共同漁業権の対象です。県は、対象の生き物を許可なくとると漁業権の侵害にあたり、100万円以下の罰金になることがあると案内しています。",
    note: "竿で釣ってよいかを直接書いた県の案内は見つかりませんでした。",
    sources: [
      { url: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/kyodo-gyogyoken-kaimen.pdf", org: "青森県" },
      { url: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_umituri.html", org: "青森県" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-265.pdf", org: "水産庁" },
    ],
  },
  iwate: {
    verdict: "no",
    answer: "県は遊漁者向けの案内でタコを共同漁業権の対象に挙げ、無断でとらないよう求めています。漁業権は沿岸のほとんどの海域にあります。",
    note: "「竿釣り」と名指しした文は見当たりません。",
    sources: [
      { url: "https://www.pref.iwate.jp/sangyoukoyou/suisan/kaimen/1008522/1008479.html", org: "岩手県" },
      { url: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/057/974/kaimenn_unnyou.pdf", org: "岩手県" },
      { url: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/057/974/h25_itikyou_nikyou_gyojoukeikaku.pdf", org: "岩手県" },
    ],
  },
  miyagi: {
    verdict: "area",
    answer: "気仙沼市から七ヶ浜町にかけての多くの海域で、マダコは漁業権の対象です。県は、とると漁業権の侵害に問われることがあると案内しています。",
    note: "県の規則（2026年1月9日改正の版）には、4月1日から8月31日まで海面全域でマダコをとることを禁じる決まりもあります。県は解除する改正案を示しているので、いまの規則は県に確かめてください。",
    sources: [
      { url: "https://www.pref.miyagi.jp/soshiki/suishin/umiduri.html", org: "宮城県" },
      { url: "https://www.pref.miyagi.jp/documents/25065/gyogyochoseikisoku_260109.pdf", org: "宮城県" },
      { url: "https://www.pref.miyagi.jp/documents/37871/3_gyozyokeikaku_kyoudou_kaimen.pdf", org: "宮城県" },
    ],
  },
  akita: {
    verdict: "unclear",
    answer: "県の漁場計画では、第1種共同漁業権の7件すべてでタコが対象です。県は、漁業権のある場所で対象の生き物をとることは禁止で、100万円以下の罰金になることがあると案内しています。",
    note: "竿で釣ってよいかを直接書いた県の案内は見つかりませんでした。",
    sources: [
      { url: "https://www.pref.akita.lg.jp/uploads/public/archive_0000076177_00/01%EF%BC%88%E5%88%A5%E7%B4%99%EF%BC%89%E6%B5%B7%E5%8C%BA%E6%BC%81%E5%A0%B4%E8%A8%88%E7%94%BB.pdf", org: "秋田県" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-274.pdf", org: "水産庁" },
      { url: "https://www.pref.akita.lg.jp/pages/archive/66119", org: "秋田県" },
    ],
  },
  yamagata: {
    verdict: "no",
    answer: "県の遊漁ルールの資料は、タコを共同漁業権の対象に挙げ、遊漁者はとれないとしています。漁業権は沿岸のほとんどにあります。",
    note: "酒田港や鼠ヶ関港の一部など、漁業権のない区域では漁業権の侵害にはあたりません。",
    sources: [
      { url: "https://www.pref.yamagata.jp/documents/4892/yuugyonoru-rutomana-.pdf", org: "山形県" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-277.pdf", org: "水産庁" },
    ],
  },
  fukushima: {
    verdict: "none",
    answer: "県の共同漁業権27件のどれにもタコは入っておらず、遊漁のルールにもタコの制限は見当たりません。",
    note: "港や漁協が独自に決めたルールまでは確かめられていません。",
    sources: [
      { url: "https://www.pref.fukushima.lg.jp/uploaded/attachment/574887.pdf", org: "福島県" },
      { url: "https://www.pref.fukushima.lg.jp/uploaded/attachment/592546.pdf", org: "福島県" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-279.pdf", org: "水産庁" },
    ],
  },
  ibaraki: {
    verdict: "unclear",
    answer: "タコが漁業権の対象になっているのは、大洗町から神栖市の沖の1件です。県は対象の生き物をとらないよう求めています。",
    note: "竿で釣ってよいかを直接書いた県の案内は見つかりませんでした。",
    sources: [
      { url: "https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/documents/ibarakikaikugyojyoukeikaku.pdf", org: "茨城県" },
      { url: "https://www.pref.ibaraki.jp/koho/kurashi-qanda/kyoiku-bunka/yoka-recreation/documents/r5kaimennkyoudougyogyounosyurui2.pdf", org: "茨城県" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-281.pdf", org: "水産庁" },
    ],
  },
  chiba: {
    verdict: "area",
    answer: "県は、タコが共同漁業権の対象の区域ではとれず、対象でない区域や漁業権のない区域ならとれると答えています。対象は富津市から館山市の一部、勝浦市、銚子市などです。",
    sources: [
      { url: "https://www.pref.chiba.lg.jp/suisan/documents/yugyoqa.pdf", org: "千葉県" },
      { url: "https://www.pref.chiba.lg.jp/suisan/documents/gyogyoukengaiyou2-r6.pdf", org: "千葉県" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-285.pdf", org: "水産庁" },
    ],
  },
  tokyo: {
    verdict: "none",
    answer: "都の漁場計画では、伊豆諸島と小笠原諸島のどの共同漁業権にもタコは入っていません。東京の内湾には漁業権の漁業がなく、都の規則にもタコの制限は見当たりません。",
    note: "港や公園ごとの釣りのルールは別にあります。",
    sources: [
      { url: "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/gyojoukeikaku", org: "東京都" },
      { url: "https://www.sangyo-rodo.metro.tokyo.lg.jp/nourin/suisan/recreation/sea", org: "東京都" },
      { url: "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/38293353/100088444/%E6%9D%B1%E4%BA%AC%E9%83%BD%E3%81%AE%E6%B0%B4%E7%94%A3%EF%BC%88%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E7%89%88%EF%BC%89.pdf", org: "東京都" },
    ],
  },
  kanagawa: {
    verdict: "area",
    answer: "県は、共同漁業権がある区域のほぼ全域でタコが対象で、そこでは遊漁者はとれないと答えています。漁業権がない区域や、タコが対象でない区域ではとれるとしています。",
    note: "漁業権の侵害は100万円以下の罰金になることがあります。",
    sources: [
      { url: "https://www.pref.kanagawa.jp/documents/42043/260727_yuugyo_shitsumon.pdf", org: "神奈川県" },
      { url: "https://www.pref.kanagawa.jp/documents/42080/0715re_rule.pdf", org: "神奈川県" },
      { url: "https://www.pref.kanagawa.jp/docs/kb2/docs/yugyo/isoasobi.html", org: "神奈川県" },
    ],
  },
  niigata: {
    verdict: "area",
    answer: "県は漁業権ごとの一覧で、タコが対象の区域では一般の人はとれないと示しています。対象は本土側の25件中21件、佐渡側の28件中27件です。",
    note: "粟島浦村や村上市の山北などは対象に入っていません。",
    sources: [
      { url: "https://www.pref.niigata.lg.jp/uploaded/attachment/380685.pdf", org: "新潟県" },
      { url: "https://www.pref.niigata.lg.jp/uploaded/attachment/380689.pdf", org: "新潟県" },
      { url: "https://www.pref.niigata.lg.jp/sec/suisan/1229457690527.html", org: "新潟県" },
    ],
  },
  toyama: {
    verdict: "unclear",
    answer: "県の共同漁業権10件すべてで、タコが対象に入っています。県は、漁業権の対象をとると、認められた釣り方でも侵害として罰せられることがあるとしています。",
    note: "タコの竿釣りを名指しした記載は見つかりませんでした。",
    sources: [
      { url: "https://www.pref.toyama.jp/documents/14960/r5yuugyomap.pdf", org: "富山県" },
      { url: "https://www.pref.toyama.jp/400/sangyou/nourinsuisan/suisan/kj00002416/kj00002416-001-01.html", org: "富山県" },
    ],
  },
  ishikawa: {
    verdict: "no",
    answer: "県の遊漁のルールブックは、タコを漁業権の対象に挙げ、素手でとる場合でも侵害になるとしています。共同漁業権34件のうち33件でタコが対象です。",
    note: "漁業権の侵害は100万円以下の罰金になることがあります。",
    sources: [
      { url: "https://www.pref.ishikawa.lg.jp/suisanka/gyogyousya/documents/yuugyorulebook.pdf", org: "石川県" },
      { url: "https://www.pref.ishikawa.lg.jp/suisanka/mituryou/documents/gyogyoukengyosyuitiranhyo.pdf", org: "石川県" },
      { url: "https://www.pref.ishikawa.lg.jp/suisanka/mituryou/mituryoutaisaku.html", org: "石川県" },
    ],
  },
  fukui: {
    verdict: "no",
    answer: "県は、一般の人がタコをとると漁業権の侵害の対象になると案内しています。沿岸のほぼ全域に共同漁業権があり、大半の区域でタコが対象です。",
    note: "漁協の告訴で100万円以下の罰金になることがあります。",
    sources: [
      { url: "https://info.pref.fukui.lg.jp/suisan/rlmn/umi/rule/ryou.html", org: "福井県" },
      { url: "https://info.pref.fukui.lg.jp/suisan/rlmn/umi/rule/faq.html", org: "福井県" },
      { url: "https://info.pref.fukui.lg.jp/suisan/rlmn/umi/area/sakai/index.html", org: "福井県" },
    ],
  },
  shizuoka: {
    verdict: "unclear",
    answer: "共同漁業権20件のうち12件で、タコが対象です。浜名湖や焼津などの区域は対象に入っていません。県は、対象の生き物をとると侵害として罰せられることがあるとしています。",
    note: "竿で釣ってよいかを直接書いた県の案内は見つかりませんでした。",
    sources: [
      { url: "https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisanshigen/1047550/1028113.html", org: "静岡県" },
      { url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/056/808/koushingo_gyogyoukentaishoushu.pdf", org: "静岡県" },
      { url: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/113/umiwotanosimu_2023verkai.pdf", org: "静岡県" },
    ],
  },
  aichi: {
    verdict: "area",
    answer: "県は「タコ釣り」に注意を促すチラシを出し、タコが対象の共同漁業権の区域でとると、侵害として罰せられる場合があるとしています。対象は知多半島、篠島、日間賀島、佐久島などです。",
    note: "罰則は100万円以下の罰金です。",
    sources: [
      { url: "https://www.pref.aichi.jp/uploaded/life/652912_3011935_misc.pdf", org: "愛知県" },
      { url: "https://www.pref.aichi.jp/soshiki/suisan/takoturi.html", org: "愛知県" },
      { url: "https://www.pref.aichi.jp/uploaded/attachment/519684.pdf", org: "愛知県" },
    ],
  },
  mie: {
    verdict: "unclear",
    answer: "鳥羽市、志摩市から大紀町、紀北町から紀宝町で、共同漁業権の漁業の例にタコが挙がっています。県は、対象をとると100万円以下の罰金になることがあるとしています。",
    note: "竿で釣ってよいかと、伊勢湾の奥で対象になるかは確かめられていません。",
    sources: [
      { url: "https://www.pref.mie.lg.jp/SUISAN/HP/38888033684.htm", org: "三重県" },
      { url: "https://www.pref.mie.lg.jp/SUISAN/HP/38883033678.htm", org: "三重県" },
      { url: "https://www.pref.mie.lg.jp/SUISAN/HP/38876033671.htm", org: "三重県" },
    ],
  },
  kyoto: {
    verdict: "no",
    answer: "府は、漁業権の侵害になる例として、タコを竿で釣ることを挙げています。タコはほとんどの海域で漁業権の対象です。",
    note: "漁業権の侵害は100万円以下の罰金になることがあります。",
    sources: [
      { url: "https://www.pref.kyoto.jp/suiji/isoasobirule.html", org: "京都府" },
      { url: "https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf", org: "京都府" },
      { url: "https://www.pref.kyoto.jp/suiji/documents/kyoudougyoshumaizuru.pdf", org: "京都府" },
    ],
  },
  osaka: {
    verdict: "area",
    answer: "府は、泉佐野市から和歌山県境までの海岸から1〜2kmに漁業権があり、その中でのタコ釣りは違法だと案内しています。",
    note: "漁業権の侵害は100万円以下の罰金になることがあります。",
    sources: [
      { url: "https://www.pref.osaka.lg.jp/o120130/suisan/mitsuryou/index.html", org: "大阪府" },
      { url: "https://www.pref.osaka.lg.jp/documents/7970/chirashi_tako.pdf", org: "大阪府" },
      { url: "https://www.pref.osaka.lg.jp/o120130/suisan/gyogyoken/index.html", org: "大阪府" },
    ],
  },
  hyogo: {
    verdict: "no",
    answer: "県のほとんどの沿岸でタコは漁業権の対象で、とると侵害として罰せられることがあります。明石市の沿岸だけは、決まりを守る人に限って釣りが認められています。",
    note: "明石市の沿岸で釣れるのは12月1日から3月31日の午前5時から正午まで、1人10匹まで、タコエギは2個までです。体重100g以下のマダコは、県の規則でとれません。",
    sources: [
      { url: "https://www.hyogo-suigi.jp/fishing/manners/", org: "兵庫県立水産技術センター" },
      { url: "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2026/06/8767addf0689916918e023a9937bc6f4-4.pdf", org: "明石市漁業組合連合会" },
      { url: "https://www.hyogo-suigi.jp/fishing/wp-content/uploads/sites/4/2025/04/19e77d5339b5909ea86ba657a0e3f281.pdf", org: "明石市漁業組合連合会" },
    ],
  },
  wakayama: {
    verdict: "area",
    answer: "県は釣り人向けのチラシで、漁業権の区域ではタコなどを釣ってはいけないと案内しています。加太から新宮まで、県内の大半の漁業権でタコが対象です。",
    note: "すさみ町と白浜町の日置・塩野の漁業権には、タコの記載がありません。",
    sources: [
      { url: "https://www.pref.wakayama.lg.jp/prefg/071500/yuugyo/sensuiki/ru-ru_d/fil/panhu3.pdf", org: "和歌山県" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-323.pdf", org: "水産庁" },
    ],
  },
  tottori: {
    verdict: "no",
    answer: "県は、沿岸一帯に漁業権があり、一般の人がタコ（マダコ、イイダコなど）をとることは禁止だと案内しています。",
    note: "漁業権の侵害は100万円以下の罰金です。",
    sources: [
      { url: "https://www.pref.tottori.lg.jp/305750.htm", org: "鳥取県" },
      { url: "https://www.pref.tottori.lg.jp/305753.htm", org: "鳥取県" },
      { url: "https://www.pref.tottori.lg.jp/318709.htm", org: "鳥取県" },
    ],
  },
  shimane: {
    verdict: "no",
    answer: "県は、タコはほとんどの海域で漁業権の対象なのでとってはいけないとし、釣れたときもすぐ逃がすよう求めています。",
    note: "漁業権のない中海は、とっても問題ないとしています。",
    sources: [
      { url: "https://www.pref.shimane.lg.jp/industry/suisan/kanri/iji/awabi_sazae.html", org: "島根県" },
      { url: "https://www.pref.shimane.lg.jp/industry/suisan/kanri/iji/awabi_sazae.data/kaimennisshuitirann20250724.pdf", org: "島根県" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-329.pdf", org: "水産庁" },
    ],
  },
  okayama: {
    verdict: "limit",
    answer: "タコは岡山県の共同漁業権の対象に入っていません。ただし、倉敷市の児島・下津井の周辺では9月1日から30日までマダコをとれません。県の海の全域で、体重150g以下のマダコもとれません。",
    note: "9月の禁止は2028年12月31日まで、150g以下の禁止は2027年12月31日までの決まりです。",
    sources: [
      { url: "https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408726_misc.pdf", org: "岡山海区漁業調整委員会" },
      { url: "https://www.pref.okayama.lg.jp/uploaded/life/1073631_10408723_misc.pdf", org: "岡山海区漁業調整委員会" },
      { url: "https://www.pref.okayama.lg.jp/uploaded/life/1016478_9815371_misc.pdf", org: "岡山県ほか（海の手帳2026）" },
    ],
  },
  hiroshima: {
    verdict: "none",
    answer: "県の共同漁業権の一覧に、タコを対象にしたものはありません。県の大きさと禁止期間の一覧にもタコは入っていません。",
    note: "たこつぼやかごは許可が要る漁業で、遊漁者は使えません。つきいそなどの漁業権がある区域では、魚の種類にかかわらず釣りが侵害になるおそれがあります。漁協が独自に決めたルールまでは確かめられていません。",
    sources: [
      { url: "https://www.pref.hiroshima.lg.jp/uploaded/life/1102203_9559849_misc.pdf", org: "広島県" },
      { url: "https://www.pref.hiroshima.lg.jp/soshiki/88/1237480266748.html", org: "広島県" },
      { url: "https://www.pref.hiroshima.lg.jp/soshiki/88/1170384237453.html", org: "広島県" },
    ],
  },
  yamaguchi: {
    verdict: "no",
    answer: "県の「遊漁のしおり」は、タコは共同漁業権の対象で、漁協の了解がなければ釣りでもとれないとしています。イイダコやミズダコも含みます。",
    note: "漁業権の侵害は100万円以下の罰金になることがあります。",
    sources: [
      { url: "https://www.pref.yamaguchi.lg.jp/uploaded/attachment/215671.pdf", org: "山口県ほか（遊漁のしおり）" },
      { url: "https://www.pref.yamaguchi.lg.jp/uploaded/attachment/246410.pdf", org: "山口県" },
      { url: "https://www.pref.yamaguchi.lg.jp/uploaded/attachment/169024.pdf", org: "山口県" },
    ],
  },
  tokushima: {
    verdict: "no",
    answer: "県は、漁業権の区域で対象のタコなどをとるのは密漁だと遊漁者に案内しています。タコは沿岸の大部分で対象です。",
    note: "漁業権の侵害は、最高100万円の罰金です。",
    sources: [
      { url: "https://www.pref.tokushima.lg.jp/file/attachment/910619.pdf", org: "徳島県" },
      { url: "https://www.pref.tokushima.lg.jp/ippannokata/sangyo/suisangyo/7302551/", org: "徳島県" },
      { url: "https://www.pref.tokushima.lg.jp/file/attachment/857436.pdf", org: "徳島県" },
    ],
  },
  kagawa: {
    verdict: "boat",
    answer: "船を使ったマダコ釣りは、県の漁業調整規則で禁止されています。陸からの竿釣りは、この禁止の対象ではありません。",
    note: "船のイイダコ釣りは、9月1日から10月15日の午前中だけできます（2027年7月31日までの決まりで、毎年見直し）。",
    sources: [
      { url: "https://www.pref.kagawa.lg.jp/suisan/yugyo/rule/yuuryou.html", org: "香川県" },
      { url: "https://www.pref.kagawa.lg.jp/documents/6743/chirashi.pdf", org: "香川県" },
      { url: "https://www.pref.kagawa.lg.jp/documents/17366/tyouseikisoku.pdf", org: "香川県" },
    ],
  },
  ehime: {
    verdict: "unclear",
    answer: "燧灘、伊予灘、宇和海のほとんどで、タコは第1種共同漁業権の対象です。県は、対象を権限なくとると漁業権の侵害で、100万円以下の罰金になるとしています。",
    note: "竿で釣ってよいかを直接書いた県の案内は見つかりませんでした。",
    sources: [
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-345.pdf", org: "水産庁" },
      { url: "https://www.pref.ehime.jp/uploaded/attachment/111015.pdf", org: "愛媛県" },
      { url: "https://www.pref.ehime.jp/uploaded/attachment/100199.pdf", org: "愛媛県" },
    ],
  },
  kochi: {
    verdict: "none",
    answer: "県の第1種共同漁業権97件の対象に、タコは見当たりません。禁止期間や大きさの一覧にもタコはありません。",
    note: "港や漁協が独自に決めたルールまでは確かめられていません。",
    sources: [
      { url: "https://www.pref.kochi.lg.jp/doc/2024050800203/file_contents/file_2024583153225_1.pdf", org: "高知県" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-347.pdf", org: "水産庁" },
      { url: "https://www.pref.kochi.lg.jp/doc/2020092800072/", org: "高知県" },
    ],
  },
  fukuoka: {
    verdict: "no",
    answer: "県は、沿岸のほぼ全域ですべてのタコが漁業権の対象で、一般の人はとれないと案内しています。関門海域の一部は、この対象から除かれています。",
    note: "関門海域の指定された範囲では、400g未満のマダコをとれません（2028年5月31日まで）。漁業権の侵害は100万円以下の罰金になることがあります。",
    sources: [
      { url: "https://www.pref.fukuoka.lg.jp/contents/yugyo-qanda.html", org: "福岡県" },
      { url: "https://www.pref.fukuoka.lg.jp/contents/madako24.html", org: "福岡県" },
      { url: "https://www.pref.fukuoka.lg.jp/contents/yugyo-rule.html", org: "福岡県" },
    ],
  },
  saga: {
    verdict: "unclear",
    answer: "玄海側の共同漁業権22件すべてと、有明海側の一部で、タコが対象です。",
    note: "竿で釣ってよいかを直接書いた県の案内は見つかりませんでした。",
    sources: [
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-357.pdf", org: "水産庁" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-360.pdf", org: "水産庁" },
      { url: "https://www.pref.saga.lg.jp/kiji00368900/3_68900_279860_up_5p5z8k4u.pdf", org: "佐賀県" },
    ],
  },
  nagasaki: {
    verdict: "unclear",
    answer: "多くの共同漁業権でタコが対象ですが、島原市の沿岸など対象に入らない区域もあります。県は、対象の生き物をとると漁業権の侵害で告訴されることがあるとしています。",
    note: "竿で釣ってよいかを直接書いた県の案内は見つかりませんでした。体重100g以下のマダコは、県の規則でとれません。",
    sources: [
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-401.pdf", org: "水産庁" },
      { url: "https://www.pref.nagasaki.jp/uploads/2025/05/1748556183.pdf", org: "長崎県" },
      { url: "https://www.pref.nagasaki.jp/shared/uploads/2025/05/1748555962.pdf", org: "長崎県" },
    ],
  },
  kumamoto: {
    verdict: "no",
    answer: "県は「タコ釣りはできるか」という質問に、沿岸の共同漁業権すべてでタコが対象で、無断でとると侵害のおそれがあると答えています。釣れてしまったときは、その場で放すよう案内しています。",
    note: "漁業権の区域の外でも、体重100g以下のマダコは県の規則でとれません。",
    sources: [
      { url: "https://www.pref.kumamoto.jp/soshiki/94/244769.html", org: "熊本県" },
      { url: "https://www.pref.kumamoto.jp/soshiki/94/122478.html", org: "熊本県" },
      { url: "https://www.pref.kumamoto.jp/uploaded/attachment/221289.pdf", org: "熊本県" },
    ],
  },
  oita: {
    verdict: "area",
    answer: "県は、漁業権の対象の生き物は釣りでとっても侵害になることがあるとし、対象の例にタコを挙げています。対象は漁業権ごとに違いますが、中津市から佐伯市までの多くでタコが入っています。",
    note: "体重200g以下のマダコは、県の海の全域で一年中とれません。",
    sources: [
      { url: "https://www.pref.oita.jp/soshiki/16350/yugyo.html", org: "大分県" },
      { url: "https://www.pref.oita.jp/soshiki/16350/02.html", org: "大分県" },
      { url: "https://www.pref.oita.jp/uploaded/attachment/2210642.pdf", org: "大分県" },
    ],
  },
  miyazaki: {
    verdict: "area",
    answer: "県は、第1種共同漁業権の区域では対象の生き物をとれないと案内していて、県内の大半の漁業権でタコが対象です。日向市も、遊漁者がとれないものにタコを挙げています。",
    note: "漁業権の侵害は100万円以下の罰金になることがあります。",
    sources: [
      { url: "https://www.pref.miyazaki.lg.jp/gyogyo-kanri/shigoto/suisangyo/20201221153542.html", org: "宮崎県" },
      { url: "https://www.hyugacity.jp/tempimg/20230414103708.pdf", org: "日向市" },
      { url: "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-373.pdf", org: "水産庁" },
    ],
  },
  kagoshima: {
    verdict: "unclear",
    answer: "錦江湾、北薩、種子島、奄美群島の多くで、タコは共同漁業権の対象です。枕崎市、三島村、十島村、屋久島町などは対象に入っていません。",
    note: "竿で釣ってよいかを直接書いた県の案内は見つかりませんでした。",
    sources: [
      { url: "https://www.pref.kagoshima.jp/af05/documents/105976_20230605193849-1.pdf", org: "鹿児島県" },
      { url: "https://www.pref.kagoshima.jp/af05/documents/105976_20230622085118-1.pdf", org: "鹿児島県" },
      { url: "https://www.pref.kagoshima.jp/af05/documents/105976_20230622133719-1.pdf", org: "鹿児島県" },
    ],
  },
  okinawa: {
    verdict: "area",
    answer: "県は、ワモンダコ（島ダコ）、シマダコ、サメハダテナガダコの3種を漁業権の対象とし、原則として漁協の組合員以外はとれないと案内しています。",
    note: "久米島や与那国島などでは、タコが対象に入っていません。漁業権の侵害は100万円以下の罰金です。",
    sources: [
      { url: "https://www.pref.okinawa.lg.jp/_res/projects/default_project/_page_/001/017/687/rule2.pdf", org: "沖縄県" },
      { url: "https://www.pref.okinawa.jp/shigoto/suisangyo/1010995/1011045.html", org: "沖縄県" },
      { url: "https://www.pref.okinawa.lg.jp/_res/projects/default_project/_page_/001/011/045/ichiran_kyodo.pdf", org: "沖縄県" },
    ],
  },
};

export function getTakoRule(prefSlug: string): TakoRule | undefined {
  return takoRules[prefSlug];
}

/** 最初の一言＋要約。ページの本文とFAQで同じ文を使う */
export function takoAnswer(rule: TakoRule): string {
  return `${LEAD[rule.verdict]}${rule.answer}`;
}
