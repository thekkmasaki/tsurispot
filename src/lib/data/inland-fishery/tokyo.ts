import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 東京都の内水面漁協（2026-12-31 確認）。
 * 出典: 東京都産業労働局「内水面遊漁レクリエーション」に並ぶ各漁協の遊漁規則と、東京都の内水面漁場計画
 *       （2023年9月〜2033年8月の15件。第2号までは決定版の PDF、残りは素案の PDF で区域を読んだ）、漁協の公式サイト。
 * 江戸川（内共第11号）と荒川の笹目橋〜芝川水門（埼玉県共第8号）は saitama.ts にある。
 * 隅田川・荒川下流・新中川・多摩川のガス橋より下流などには、コイ・フナ・ウナギなど魚の漁業権がない。
 */

const VERIFIED = "2026-12-31";
/** 漁協の連絡先と遊漁規則が並ぶ都のページ */
const TOKYO_GUIDE = "https://www.sangyo-rodo.metro.tokyo.lg.jp/nourin/suisan/yuugyo/yuugyorec";
const DOC = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/";
const PLAN = `${DOC}r5keikaku_2`;
const PLAN_DRAFT = `${DOC}125faa69049361e2912b1149a110f8f9_4`;

const RULES_1 = `${DOC}1-yugyo_2`;
const RULES_2 = `${DOC}akigawa02-2_4`;
const RULES_3 = `${DOC}2025-09-17-093648-205`;
const RULES_12 = `${DOC}2025-05-02-173323-806`;
const GROUND_KYO8 = "https://www.pref.saitama.lg.jp/documents/20283/fishing_ground_no_8.pdf";

const AKIGAWA_AYU_2026 = "https://akigawagyokyo.or.jp/ayu/";
const AKIGAWA_YAMAME_2026 = "https://akigawagyokyo.or.jp/yamame/";

const ALL_YEAR = "1/1〜12/31";
const NIGHT = "日没から日の出までは釣り禁止";

export const TOKYO_COOPS: InlandFisheryCoop[] = [
  {
    id: "okutama-hikawa",
    name: "奥多摩漁業協同組合・氷川漁業協同組合",
    shortName: "奥多摩漁協・氷川漁協",
    prefecture: "東京都",
    officialUrl: TOKYO_GUIDE,
    jurisdiction: {
      text: "小河内ダムの下流500mから羽村堰の下流端までの多摩川と、その支流（日原川など）。奥多摩湖は入らない。2つの漁協に共通の遊漁規則がある。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種 日券", price: "2,500円", note: "現場で払うと3,500円", source: RULES_1 },
      { label: "アユ 年券", price: "9,000円", source: RULES_1 },
      { label: "ヤマメ・ニジマス・イワナ 年券", price: "8,000円", source: RULES_1 },
      { label: "コイ・フナ・ウグイ・カジカ 年券", price: "3,000円", source: RULES_1 },
      { label: "コイ・フナ・ウグイ・カジカ 日券", price: "700円", note: "現場で払うと1,000円", source: RULES_1 },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公表する解禁日〜10/31", source: RULES_1 },
      { fish: "ヤマメ・イワナ", period: "漁協が公表する解禁日〜9/30", source: RULES_1 },
      { fish: "ニジマス", period: "漁協が公表する解禁日〜12/31", source: RULES_1 },
      { fish: "カジカ", period: "5/1〜12/31", source: RULES_1 },
      { fish: "コイ・フナ・ウグイ", period: ALL_YEAR, source: RULES_1 },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域あり: 羽村堰の上流端から上流100m、小作堰の上下流、白丸ダムの下流30mと多摩川第3発電所の取水口から上流50m、日原川の日原535番地〜626番地、孫惣谷・岩下谷の合流点から上流、海沢の緑橋の上流100m〜下流200m、栃寄沢など", source: RULES_1 },
      { text: NIGHT, source: RULES_1 },
      { text: "竿は1人1本", source: RULES_1 },
      { text: "全長制限: アユ・フナ10cm、ニジマス・ヤマメ12cm、イワナ15cm、コイ18cm（以下は採捕禁止）", source: RULES_1 },
      { text: "氷川国際ます釣場などの特定漁場は料金が別", source: RULES_1 },
      { text: "小学生以下は無料。中学生と77歳以上は半額", source: RULES_1 },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "akigawa",
    name: "秋川漁業協同組合",
    shortName: "秋川漁協",
    prefecture: "東京都",
    officialUrl: "https://akigawagyokyo.or.jp/",
    jurisdiction: {
      text: "羽村堰の下流端から拝島橋までの多摩川と、その支流（秋川・平井川など）。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "10,000円", note: "現場で買うと12,000円", source: RULES_2 },
      { label: "アユ 日券", price: "2,500円", note: "現場で買うと5,000円", source: RULES_2 },
      { label: "ヤマメ・ニジマス 年券", price: "8,000円", note: "現場で買うと10,000円", source: RULES_2 },
      { label: "ヤマメ・ニジマス 日券", price: "2,500円", note: "現場で買うと5,000円", source: RULES_2 },
      { label: "雑魚（コイ・フナ・ウグイなど） 年券", price: "3,000円", source: RULES_2 },
      { label: "雑魚 日券", price: "600円", note: "現場で買うと1,200円", source: RULES_2 },
    ],
    seasons: [
      { fish: "アユ（友釣り）", period: "2026年は6/6解禁（南秋川の檜原地区は7/1）。12/31まで", source: AKIGAWA_AYU_2026 },
      { fish: "ヤマメ", period: "2026年は沢戸橋から上流が3/1、引田橋〜沢戸橋が3/7、引田橋から下流が3/14解禁。9/30まで", source: AKIGAWA_YAMAME_2026 },
      { fish: "ニジマス", period: "ヤマメと同じ日に解禁。12/31まで（沢戸橋から上流は9/30まで）", source: AKIGAWA_YAMAME_2026 },
      { fish: "カジカ", period: "7/1〜8/31", source: RULES_2 },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: `${ALL_YEAR}（沢戸橋から上流は9/30まで）`, source: RULES_2 },
    ],
    rules: [
      { text: "沢戸橋から上流の秋川と支流、盆堀川、深沢川、下新井橋から上流の平井川は、10/1から翌年のマス類の解禁日の前日まで、すべての魚の釣りが禁止（特設釣場を除く）", source: RULES_2 },
      { text: "三頭沢・赤井沢・刈寄川・逆沢は、1年中、釣り禁止", source: RULES_2 },
      { text: NIGHT, source: RULES_2 },
      { text: "アユ・ヤマメとニジマス・雑魚は、それぞれ別の遊漁券が必要", source: AKIGAWA_AYU_2026 },
      { text: "全長制限: アユ10cm、ニジマス・ヤマメ・フナ12cm、コイ18cm、ウナギ26cm、カジカ7cm（以下は採捕禁止）", source: RULES_2 },
      { text: "小学生以下は無料。中学生は半額", source: RULES_2 },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tamagawa",
    name: "多摩川漁業協同組合",
    shortName: "多摩川漁協",
    prefecture: "東京都",
    officialUrl: "https://tamagawafca.com/",
    jurisdiction: {
      text: "拝島橋から多摩川原橋までの多摩川と、その支流（長沼橋から下流の浅川など）。",
      source: PLAN_DRAFT,
    },
    fees: [
      { label: "全魚種（アユ含む） 年券", price: "5,000円", source: RULES_3 },
      { label: "全魚種（アユ含む） 日券", price: "1,000円", source: RULES_3 },
      { label: "フナ・ウグイ・オイカワ 年券", price: "2,500円", source: RULES_3 },
      { label: "フナ・ウグイ・オイカワ 日券", price: "500円", source: RULES_3 },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公示する解禁日〜12/31", source: RULES_3 },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: ALL_YEAR, source: RULES_3 },
    ],
    rules: [
      { text: NIGHT, source: RULES_3 },
      { text: "漁協が標識で示した産卵場では釣り禁止", source: RULES_3 },
      { text: "竿は1人2本以内。引っかけ釣りは禁止（アユのころがしを除く）", source: RULES_3 },
      { text: "全長制限: アユ・フナ10cm、コイ18cm、ウナギ26cm（以下は採捕禁止）", source: RULES_3 },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tamagawa-kawasaki",
    name: "多摩川漁業協同組合・川崎河川漁業協同組合",
    shortName: "多摩川漁協・川崎河川漁協",
    prefecture: "東京都",
    alsoPrefectures: ["神奈川県"],
    officialUrl: "https://tamagawafca.com/",
    jurisdiction: {
      text: "多摩川原橋からガス橋までの多摩川。2つの漁協が共同で管理。ガス橋より下流には、アユ・コイ・ウナギなど魚の漁業権がない。",
      source: PLAN_DRAFT,
    },
    fees: [
      { label: "全魚種（アユ・ウナギ含む） 年券", price: "6,000円", source: RULES_12 },
      { label: "全魚種（アユ・ウナギ含む） 日券", price: "1,500円", source: RULES_12 },
      { label: "コイ・フナ・ウグイ・オイカワ 年券", price: "3,000円", source: RULES_12 },
      { label: "コイ・フナ・ウグイ・オイカワ 日券", price: "500円", source: RULES_12 },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公示する解禁日〜12/31（10/15〜11/30を除く）", source: RULES_12 },
      { fish: "コイ・フナ・ウグイ・オイカワ・ウナギ", period: ALL_YEAR, source: RULES_12 },
    ],
    rules: [
      { text: NIGHT, source: RULES_12 },
      { text: "漁協が標識で示した産卵場では釣り禁止", source: RULES_12 },
      { text: "竿は1人2本以内。引っかけ釣りは禁止（アユのころがしを除く）", source: RULES_12 },
      { text: "全長制限: アユ・フナ10cm、コイ18cm、ウナギ26cm（以下は採捕禁止）", source: RULES_12 },
      { text: "小学生以下は無料", source: RULES_12 },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const link = (coopId: string, text: string, source: string, note?: string): InlandFisherySpotLink => ({
  coopId,
  evidence: { text, source },
  ...(note ? { note } : {}),
});
const outside = (text: string): InlandFisherySpotLink => ({ outside: true, reason: { text, source: PLAN_DRAFT } });

const NIPPARA = link(
  "okutama-hikawa",
  "日原川は多摩川の支流で、奥多摩漁協・氷川漁協の区域（内共第1号）",
  PLAN,
  "日原535番地から626番地までの日原川と、孫惣谷・岩下谷の合流点から上流は、1年中、釣り禁止です。日原渓流釣り場は料金が別です。",
);
const AKIGAWA = "秋川は、秋川漁協の区域（内共第2号）";
const TOKURA = link("akigawa", AKIGAWA, PLAN, "沢戸橋から上流は、10月1日から翌年の解禁日の前日まで、すべての魚の釣りが禁止です。");
const TAMAGAWA_MIDDLE = link("tamagawa", "拝島橋〜多摩川原橋の多摩川は、多摩川漁協の区域（内共第3号）", PLAN_DRAFT);
const TAMAGAWA_LOWER = link("tamagawa-kawasaki", "多摩川原橋〜ガス橋の多摩川は、多摩川漁協と川崎河川漁協の区域（内共第12号）", PLAN_DRAFT);
const TIDAL_NOTE = "漁業権があるのは、アユ・コイ・フナ・ウグイ・オイカワ・ウナギで、日没から日の出まではこれらの魚を釣れません。ハゼやシーバスだけをねらうときの扱いは、漁協に確認してください。";

const SHIJIMI = "しじみとえむしには漁協の漁業権があるので、とらないでください。";
const SUMIDAGAWA = outside("東京都の内水面の漁業権は15件で、隅田川は入っていません。");
const KYU_NAKAGAWA = outside("東京都の内水面の漁業権は15件で、旧中川は入っていません。");
const ARAKAWA_LOWER = outside(`荒川の鹿浜橋から東西線の鉄橋までは、コイ・ウナギなど魚の漁業権がありません。${SHIJIMI}`);
const ARAKAWA_MOUTH = outside("荒川の東西線の鉄橋より下流には、東京都の内水面の漁業権がありません。");
const TAMAGAWA_MOUTH = outside(`多摩川のガス橋より下流には、アユ・コイ・ウナギなど魚の漁業権がありません。${SHIJIMI}`);

export const TOKYO_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "nipparagawa-okutama": NIPPARA,
  "okutama-nipparagawa-e8": NIPPARA,
  "nipparagawa-okutama-nippara-a12": NIPPARA,
  "tamagawa-mitake6": link("okutama-hikawa", "青梅市御岳の多摩川は、奥多摩漁協・氷川漁協の区域（内共第1号）", PLAN),
  "okutama-hikawa-keikoku": link(
    "okutama-hikawa",
    "奥多摩町氷川の多摩川と日原川は、奥多摩漁協・氷川漁協の区域（内共第1号）",
    PLAN,
    "氷川国際ます釣場は料金が別です。",
  ),
  "okutama-shiromaruko-a13": link(
    "okutama-hikawa",
    "白丸湖（白丸調整池）は多摩川の本流で、奥多摩漁協・氷川漁協の区域（内共第1号）",
    PLAN,
    "多摩川第3発電所の取水口から上流50mと、白丸ダムの堤体から下流30mは、1年中、釣り禁止です。",
  ),

  "akigawa-akiruno": link("akigawa", AKIGAWA, PLAN),
  "akigawa-akiruno-e8": link("akigawa", AKIGAWA, PLAN),
  "akigawa-tokura-jurigi": TOKURA,
  "akigawa-keikoku-akiruno": TOKURA,
  "akigawa-keikoku6": TOKURA,
  "akigawa-tokura-keikoku-a13": TOKURA,
  "hamura-seki-shita6": link(
    "akigawa",
    "羽村堰の下流端〜拝島橋の多摩川は、秋川漁協の区域（内共第2号）",
    PLAN,
    "羽村堰の上流端から上流100mの多摩川は、1年中、釣り禁止です。",
  ),

  "asakawa-river": link("tamagawa", "日野市の浅川は、長沼橋から下流を管轄する多摩川漁協の区域（内共第3号）", PLAN_DRAFT, "八王子市の長沼橋から上流の浅川は、別の規則（内共第5号）の区域です。"),
  "tamagawa-fuchu": TAMAGAWA_MIDDLE,
  "tamagawa-fuchu-a10": TAMAGAWA_MIDDLE,
  "okurigawa-goryuten-e8": TAMAGAWA_MIDDLE,
  "tamagawa-chofu-tamagawara-a11": link(
    "tamagawa-kawasaki",
    "調布市多摩川の多摩川は、多摩川原橋から下流が内共第12号の区域",
    PLAN_DRAFT,
    "多摩川原橋から上流は、多摩川漁協だけの区域（内共第3号）で、料金が違います。",
  ),
  "tamagawa-middle-unagi": TAMAGAWA_LOWER,
  "tamagawa-chofu-futakotama": TAMAGAWA_LOWER,
  "tamagawa-futakotamagawa-a12": TAMAGAWA_LOWER,
  "kinuta-tamagawa6": TAMAGAWA_LOWER,
  "kinuta-park-tamagawa-a12": TAMAGAWA_LOWER,
  "tamagawa-maruko-bashi": { ...TAMAGAWA_LOWER, note: TIDAL_NOTE },
  "tamagawa-gas-bashi": {
    ...TAMAGAWA_LOWER,
    note: `ガス橋より上流で釣る場合の案内です。ガス橋より下流には、魚の漁業権がありません。${TIDAL_NOTE}`,
  },
  "tamagawa-estuary-tenaga": TAMAGAWA_MOUTH,
  "tamagawa-rokugo-add2": TAMAGAWA_MOUTH,
  "tamagawa-kakko6": TAMAGAWA_MOUTH,
  "haneda-tamagawa-kakou-a13": TAMAGAWA_MOUTH,

  "arakawa-iwabuchi-tenaga": link(
    "saitama-nanbu-tokyo-tobu",
    "北区志茂の荒川は、笹目橋〜芝川水門の共同管理の区域（埼玉県共第8号）",
    GROUND_KYO8,
    "荒川の本流で釣る場合の案内です。隅田川には、魚の漁業権がありません。",
  ),
  "arakawa-lower-unagi": link(
    "saitama-nanbu-tokyo-tobu",
    "北区志茂の荒川は、笹目橋〜芝川水門の共同管理の区域（埼玉県共第8号）",
    GROUND_KYO8,
    "岩淵水門のまわりなど、芝川水門（川口市領家）より上流で釣る場合の案内です。鹿浜橋より下流には、魚の漁業権がありません。",
  ),
  "arakawa-senjushinbashi-a12": ARAKAWA_LOWER,
  "arakawa-hirai-tenaga": ARAKAWA_LOWER,
  "arakawa-kakou-lockgate": ARAKAWA_LOWER,
  "arakawa-kasai-bashi": ARAKAWA_LOWER,
  "arakawa-kakko6": ARAKAWA_MOUTH,
  "arakawa-kakou-kasai": ARAKAWA_MOUTH,

  "sumidagawa-terrace-tsukuda": SUMIDAGAWA,
  "sumidagawa-terrace-asakusa": SUMIDAGAWA,
  "sumidagawa-terrace": SUMIDAGAWA,
  "sumidagawa-terrace6": SUMIDAGAWA,
  "sumidagawa-terrace-e8": SUMIDAGAWA,
  "sumidagawa-ryogoku-a9": SUMIDAGAWA,
  "sumidagawa-asakusa-a11": SUMIDAGAWA,
  "kyu-nakagawa-koto": KYU_NAKAGAWA,
  "kyu-nakagawa-hirai": KYU_NAKAGAWA,
  "kyu-nakagawa-kakko6": KYU_NAKAGAWA,
  "kyu-nakagawa-shinsui-a10": KYU_NAKAGAWA,
  "shin-nakagawa6": outside(`新中川には、コイ・フナ・ウナギなど魚の漁業権がありません。${SHIJIMI}`),

  "edogawa-lower-unagi": link(
    "edogawa-tokyo-kyo11",
    "葛飾区柴又〜市川の江戸川は、行徳可動堰から上流の江戸川を管轄する4漁協の区域（東京都内共第11号）",
    PLAN_DRAFT,
  ),
  "edogawa-shinozaki-suimon-a13": link(
    "edogawa-tokyo-kyo11",
    "江戸川区篠崎町の江戸川は、行徳可動堰から上流の江戸川を管轄する4漁協の区域（東京都内共第11号）",
    PLAN_DRAFT,
    "漁業権があるのは、コイ・フナ・ウナギで、日没から日の出まではこれらの魚を釣れません。ハゼやシーバスだけをねらうときの扱いは、漁協に確認してください。",
  ),
};
