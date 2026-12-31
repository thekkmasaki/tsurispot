import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 愛知県の内水面漁協（2026-12-31 確認）。
 * 出典: 愛知県「愛知県内の遊漁規則」（https://www.pref.aichi.jp/soshiki/suisan/yugyokisoku.html）に並ぶ各漁協の規則、愛知県の内水面漁場計画（漁業権ごとの区域）、
 *       愛知県のアユ・アマゴの解禁情報（令和8年）、「内水面における禁止区域及び禁止期間」。
 * 木曽川（岐阜県内共第48号）は gifu.ts にある。
 */

const VERIFIED = "2026-12-31";
const DOC = "https://www.pref.aichi.jp/uploaded/life/";
const PLAN = `${DOC}500174_2288214_misc.pdf`;
/** 解禁日と、漁協の電話番号 */
const AYU_2026 = "https://www.pref.aichi.jp/soshiki/suisan/0000061068.html";
const AMAGO_2026 = "https://www.pref.aichi.jp/soshiki/suisan/0000048265.html";
const CLOSED_AREAS = "https://www.pref.aichi.jp/soshiki/suisan/0000003352.html";
const SHIMOTOYOKAWA_RULES = `${DOC}651361_3005230_misc.pdf`;
const MIWAGAWA_RULES = `${DOC}651361_3005232_misc.pdf`;
const UREGAWA_RULES = `${DOC}651361_3005233_misc.pdf`;
const KANSAGAWA_RULES = `${DOC}651361_3005236_misc.pdf`;
const NAGURAGAWA_RULES = `${DOC}651361_3005237_misc.pdf`;
const YAHAGI_RULES = `${DOC}651361_3005238_misc.pdf`;
const TOMOE_RULES = `${DOC}651361_3005239_misc.pdf`;

/** 木曽川の区域（岐阜県の漁場計画。gifu.ts と同じ資料） */
const GIFU_PLAN = "https://www.pref.gifu.lg.jp/uploaded/attachment/367981.pdf";

const ALL_YEAR = "1/1〜12/31";

export const AICHI_COOPS: InlandFisheryCoop[] = [
  {
    id: "shimotoyokawa",
    name: "下豊川漁業協同組合",
    shortName: "下豊川漁協",
    prefecture: "愛知県",
    officialUrl: AYU_2026,
    jurisdiction: { text: "豊橋市賀茂町と豊川市三上町の境のあたりから、吉田大橋（豊橋市）までの豊川と、間川・神田川の下流側。", source: SHIMOTOYOKAWA_RULES },
    fees: [
      { label: "アユ 年券", price: "13,000円", source: SHIMOTOYOKAWA_RULES },
      { label: "アユ 日券", price: "2,000円", note: "現場で払うと1,000円の追加", source: SHIMOTOYOKAWA_RULES },
      { label: "雑魚（コイ・フナ・ウナギなど） 年券", price: "3,000円", source: SHIMOTOYOKAWA_RULES },
      { label: "雑魚（コイ・フナ・ウナギなど） 日券", price: "500円", note: "現場で払うと500円の追加", source: SHIMOTOYOKAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は5/24解禁。12/31まで", source: AYU_2026 },
      { fish: "コイ・フナ・オイカワ・ウグイ・ウナギ・テナガエビ", period: ALL_YEAR, source: SHIMOTOYOKAWA_RULES },
    ],
    rules: [
      { text: "当古橋（豊川市）の上流800m〜下流1,100mは、9/1〜11/30が、すべての魚で禁止", source: SHIMOTOYOKAWA_RULES },
      { text: "テナガエビは、三上橋から下流で8/1〜8/31が禁止", source: SHIMOTOYOKAWA_RULES },
      { text: "三上橋と豊橋市の水道取入口（牛川町）の上下流500mは、6/1〜7/31のオイカワ釣りが禁止", source: SHIMOTOYOKAWA_RULES },
      { text: "全長制限: コイ20cm、フナ6cm、オイカワ5cm、ウナギ20cm（以下は採捕禁止）", source: SHIMOTOYOKAWA_RULES },
      { text: "小学生以下は、雑魚の釣りが無料", source: SHIMOTOYOKAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "uregawa",
    name: "宇連川漁業協同組合・三輪川下漁業協同組合（宇連川・内共第7号）",
    shortName: "宇連川漁協・三輪川下漁協",
    prefecture: "愛知県",
    officialUrl: AYU_2026,
    jurisdiction: {
      text: "大野頭首工（新城市大野）から上流の宇連川と鳳来湖、大島川・阿寺川などの支流。湯谷小滝の下から大野頭首工までは三輪川下漁協、それより上流は宇連川漁協が受け持つ。",
      source: MIWAGAWA_RULES,
    },
    fees: [
      { label: "宇連川漁協 アユ 日券", price: "2,000円", note: "年券は12,000円。現場で払うと1,000円の追加", source: UREGAWA_RULES },
      { label: "宇連川漁協 アマゴ 日券", price: "1,500円", note: "年券は4,000円。現場で払うと500円の追加", source: UREGAWA_RULES },
      { label: "宇連川漁協 雑魚 日券", price: "1,000円", note: "年券は3,000円。現場で払うと400円の追加", source: UREGAWA_RULES },
      { label: "三輪川下漁協 アユ 日券", price: "2,000円", note: "解禁から15日目は1,500円、29日目からは1,000円。年券は10,000円", source: MIWAGAWA_RULES },
      { label: "三輪川下漁協 雑魚 日券", price: "200円", note: "年券は1,500円", source: MIWAGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は宇連川漁協が8/1解禁、三輪川下漁協は8月（日は未定）。12/31まで", source: AYU_2026 },
      { fish: "アマゴ（宇連川漁協）", period: "規則では2/1以降の解禁日〜9/9。県の2026年の案内は2/1〜9/30。漁協に確認", source: UREGAWA_RULES },
      { fish: "コイ・フナ・ウナギ・オイカワ", period: ALL_YEAR, source: UREGAWA_RULES },
    ],
    rules: [
      { text: "1年中禁止の区域: 宇連えん堤の上流400m〜下流150m、大野頭首工の上流150m〜下流250m、天橋から下流の阿寺川", source: CLOSED_AREAS },
      { text: "大島ダムのすぐ上流も禁止", source: UREGAWA_RULES },
      { text: "全長制限（宇連川漁協）: アユ10cm、アマゴ15cm、コイ・ウナギ20cm、フナ6cm（以下は採捕禁止）", source: UREGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kansagawa-joryu",
    name: "寒狭川上流漁業協同組合",
    shortName: "寒狭川上流漁協",
    prefecture: "愛知県",
    officialUrl: AYU_2026,
    jurisdiction: { text: "設楽町の澄川と本谷川の合流点から新城市との境のあたりまでの寒狭川（豊川の上流）と、当貝津川・野々瀬川・境川などの支流。", source: PLAN },
    fees: [
      { label: "アユ 年券", price: "15,000円", source: KANSAGAWA_RULES },
      { label: "アユ 日券", price: "3,000円", note: "現場で払うと1,500円の追加", source: KANSAGAWA_RULES },
      { label: "アマゴ 年券", price: "7,500円", source: KANSAGAWA_RULES },
      { label: "アマゴ 日券", price: "1,500円", note: "現場で払うと1,500円の追加", source: KANSAGAWA_RULES },
      { label: "雑魚（ニジマス・オイカワ・ウナギ） 日券", price: "1,500円", note: "年券は7,500円", source: KANSAGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は6/14解禁。12/31まで", source: AYU_2026 },
      { fish: "アマゴ", period: "2026年は2/8〜9/30", source: AMAGO_2026 },
      { fish: "ニジマス・オイカワ", period: "2/1〜9/30", source: KANSAGAWA_RULES },
      { fish: "ウナギ", period: "7/1〜9/30", source: KANSAGAWA_RULES },
    ],
    rules: [
      { text: "松戸のキヒウ橋から下流の呼間川は、アユ以外が1年中禁止", source: KANSAGAWA_RULES },
      { text: "国土交通省が発表する区間と期間は、すべての魚が禁止", source: KANSAGAWA_RULES },
      { text: "当貝津川の決められた区間では、釣ったアマゴとニジマスはその場で放流する", source: KANSAGAWA_RULES },
      { text: "全長制限: アマゴ・ニジマス15cm、ウナギ20cm（以下は採捕禁止）", source: KANSAGAWA_RULES },
      { text: "小学生以下は無料。中学生は半額（雑魚は無料）", source: KANSAGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "naguragawa",
    name: "名倉川漁業協同組合",
    shortName: "名倉川漁協",
    prefecture: "愛知県",
    officialUrl: AYU_2026,
    jurisdiction: { text: "市場口橋から矢作川までの名倉川、黒田川、長野県境からの矢作川の上流、坂下橋から旭大橋（豊田市小滝野町）までの段戸川など。", source: PLAN },
    fees: [
      { label: "アユ 年券", price: "10,000円", source: NAGURAGAWA_RULES },
      { label: "アユ 日券", price: "2,000円", note: "現場で払うと1,000円の追加", source: NAGURAGAWA_RULES },
      { label: "アマゴ・雑魚 年券", price: "5,000円", source: NAGURAGAWA_RULES },
      { label: "アマゴ・雑魚 日券", price: "1,000円", note: "現場で払うと500円の追加", source: NAGURAGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は7/4解禁。12/31まで", source: AYU_2026 },
      { fish: "アマゴ", period: "2026年は3/1〜9/30", source: AMAGO_2026 },
      { fish: "ニジマス・コイ・フナ・ウグイ・ウナギ", period: "2/1〜9/30", source: NAGURAGAWA_RULES },
    ],
    rules: [
      { text: "段戸川の、田津原町の渓流荘の前から坪崎町と連谷町の境までは、釣った魚をその場で放流する。ルアー釣りと毛鉤釣りだけができる", source: NAGURAGAWA_RULES },
      { text: "全長制限: アマゴ・ニジマス15cm、コイ・ウナギ20cm、フナ6cm（以下は採捕禁止）", source: NAGURAGAWA_RULES },
      { text: "小学生になる前の子どもは無料。小中学生は半額", source: NAGURAGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "yahagigawa",
    name: "矢作川漁業協同組合",
    shortName: "矢作川漁協",
    prefecture: "愛知県",
    officialUrl: AYU_2026,
    jurisdiction: { text: "寿橋から天神橋（岡崎市岩津町）までの矢作川と、籠川・犬伏川・木瀬川・阿摺川・介木川などの支流。", source: PLAN },
    fees: [
      { label: "アユ 年券", price: "12,000円", source: YAHAGI_RULES },
      { label: "アユ 日券", price: "2,500円", note: "現場で払うと1,000円の追加。20歳以下は無料", source: YAHAGI_RULES },
      { label: "アマゴ 日券", price: "1,000円", note: "現場で払うと500円の追加", source: YAHAGI_RULES },
      { label: "ウナギ 日券", price: "1,000円", note: "現場で払うと500円の追加", source: YAHAGI_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "2026年は寿橋〜百月ダムが5/11、百月ダム〜水源頭首工が6/15、水源頭首工〜天神橋が6/1に解禁。12/31まで", source: AYU_2026 },
      { fish: "アマゴ", period: "2026年は3/1〜8/31", source: AMAGO_2026 },
      { fish: "ウナギ", period: "1/1〜10/31", source: YAHAGI_RULES },
    ],
    rules: [
      { text: "1年中、すべての魚が禁止の区域: 明治用水頭首工の上流100m〜下流300m、越戸ダムと阿摺ダムの上流100m〜下流200m、笹戸ダムの上流100m〜下流50m、百月ダムの上流100m〜下流500m", source: YAHAGI_RULES },
      { text: "明治用水頭首工の下流300m〜葵大橋は、10/16〜12/31のアユ釣りが禁止", source: YAHAGI_RULES },
      { text: "魚道の中と、入り口のまわり10m以内は禁止", source: YAHAGI_RULES },
      { text: "全長制限: アユ10cm（8/15まで）、アマゴ15cm、ウナギ20cm（以下は採捕禁止）", source: YAHAGI_RULES },
      { text: "対象の魚は、アユ・アマゴ・ウナギ", source: PLAN },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tomoegawa-aichi",
    name: "巴川漁業協同組合",
    shortName: "巴川漁協",
    prefecture: "愛知県",
    officialUrl: AYU_2026,
    jurisdiction: { text: "羽布ダムから矢作川までの巴川と、足助川・神越川・野原川・郡界川などの支流。新城市作手の巴川の一部も含む。", source: PLAN },
    // 規則の料金は2027年1月1日から変わった（令和8年5月28日の変更認可）
    fees: [
      { label: "アユ 年券", price: "12,000円", note: "女性は8,000円", source: TOMOE_RULES },
      { label: "アユ 日券", price: "2,500円", note: "現場で払うと2,500円の追加", source: TOMOE_RULES },
      { label: "アマゴ 日券", price: "1,000円", note: "年券は5,000円。現場で払うと1,000円の追加", source: TOMOE_RULES },
      { label: "雑魚（コイ・フナ・オイカワなど） 日券", price: "1,000円", note: "年券は5,000円", source: TOMOE_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "5/11以降で漁協が公表する日〜12/31（2026年は6/6解禁）。9/30までの区域がある", source: TOMOE_RULES },
      { fish: "アマゴ", period: "2/1以降で漁協が公表する日〜8/31（2026年は3/1解禁）", source: TOMOE_RULES },
      { fish: "ニジマス・コイ・フナ・オイカワ・ウグイ・ウナギ", period: ALL_YEAR, source: TOMOE_RULES },
    ],
    rules: [
      { text: "細川頭首工えん堤（岡崎市）の上流100m〜下流300mは、1年中禁止", source: CLOSED_AREAS },
      { text: "足助発電所の川端取水口えん堤から下流200mは、1年中禁止", source: TOMOE_RULES },
      { text: "白瀬発電所えん堤（則定町）から下流600mは、2/1〜8/24が、すべての魚で禁止", source: TOMOE_RULES },
      { text: "全長制限: アマゴ・ニジマス15cm、コイ・ウナギ20cm、フナ6cm（以下は採捕禁止）", source: TOMOE_RULES },
      { text: "中学生以下は無料", source: TOMOE_RULES },
    ],
    seasonYear: "2027",
    verifiedAt: VERIFIED,
  },
];

const link = (coopId: string, text: string, note?: string, source = PLAN): InlandFisherySpotLink => ({
  coopId,
  evidence: { text, source },
  ...(note ? { note } : {}),
});
const outside = (text: string): InlandFisherySpotLink => ({ outside: true, reason: { text, source: PLAN } });

const YAHAGI_MOUTH = outside("矢作川漁協の区域は、岡崎市岩津町の天神橋から上流です。河口は入っていません。");
const SHONAI_MOUTH = outside("愛知県の内水面の漁業権21件に、庄内川は入っていません。");

export const AICHI_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "yahagigawa-river": link(
    "yahagigawa",
    "豊田市の矢作川は、岡崎市岩津町の天神橋から上流が矢作川漁協の区域（内共第14号）",
    "天神橋より下流（岡崎市の市街地など）は、区域に入りません。対象の魚はアユ・アマゴ・ウナギです。ブラックバスやコイだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "yahagigawa-upper-odo": link("yahagigawa", "豊田市小渡町の矢作川は、寿橋〜天神橋を受け持つ矢作川漁協の区域（内共第14号）"),
  "tomoegawa-river": link("tomoegawa-aichi", "豊田市足助町の巴川は、巴川漁協の区域（内共第15号）"),
  "aichi-yahagigawa-asuke-stream": link(
    "tomoegawa-aichi",
    "豊田市足助町を流れる巴川と足助川は、巴川漁協の区域（内共第15号）",
    "足助町の川は、矢作川の本流ではなく支流の巴川です。矢作川の本流で釣るときは、矢作川漁協の遊漁券が必要です。",
  ),
  "dandogawa-river": link("naguragawa", "段戸川は、坂下橋から旭大橋までが名倉川漁協の区域（内共第13号）", "坂下橋より上流は、区域に入りません。"),
  "kansagawa-river": link("kansagawa-joryu", "設楽町の寒狭川（豊川の上流）は、寒狭川上流漁協の区域（内共第10号）"),
  "toyogawa-upper-horai": link(
    "uregawa",
    "鳳来峡を流れる宇連川は、宇連川漁協と三輪川下漁協の区域（内共第7号）",
    "湯谷小滝の下から大野頭首工までが三輪川下漁協、それより上流が宇連川漁協です。釣る場所で、買う遊漁券が違います。",
    MIWAGAWA_RULES,
  ),
  "toyogawa-river": link(
    "shimotoyokawa",
    "豊橋市の豊川は、吉田大橋から上流が下豊川漁協の区域（内共第6号）",
    "吉田大橋より下流は、区域に入りません。アユやアマゴのいる上流は、別の漁協の区域です。",
  ),
  "toyokawa-lower-unagi": link("shimotoyokawa", "豊橋市牛川町の豊川は、吉田大橋から上流を受け持つ下豊川漁協の区域（内共第6号）", "豊川市の当古橋の上流800mから下流1,100mまでは、毎年9/1〜11/30、すべての魚が禁止です。"),
  "kisogawa-middle-river": link(
    "kisogawa-gifu-aichi",
    "犬山市の木曽川は、今渡えん堤〜東海大橋を受け持つ4漁協の区域（岐阜県内共第48号）",
    "犬山頭首工の上流100mから下流120mまでは、1年中、釣り禁止です。",
    GIFU_PLAN,
  ),

  "yahagigawa-kakou-teibo": YAHAGI_MOUTH,
  "yahagigawa-kakou-e8": YAHAGI_MOUTH,
  "yahagigawa-kakou-hekinan-nishio-a12": YAHAGI_MOUTH,
  "shonai-kakou-gokan": SHONAI_MOUTH,
  "shonai-gawa-kakou-e8": SHONAI_MOUTH,
};
