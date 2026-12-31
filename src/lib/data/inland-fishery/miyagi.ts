import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 宮城県の内水面漁協（2026-12-31 確認）。
 * 出典: 宮城県の「遊漁料一覧表」（2026-03-30）と「河川や湖沼で遊漁を行う皆様へ」（2026-03-30）、
 *       遊漁規則（2023年9月施行、県公報）、内水面漁場計画（漁場の区域）、内水面漁協の一覧。
 * 規則の料金より後に上がった漁協があるので、料金は一覧表の額だけを使う。
 */

const VERIFIED = "2026-12-31";
const FEES = "https://www.pref.miyagi.jp/soshiki/suishin/yugyoryo.html";
const GUIDE = "https://www.pref.miyagi.jp/soshiki/suishin/naisuikisoku.html";
const RULES = "https://www.pref.miyagi.jp/documents/48397/433b.pdf";
const PLAN = "https://www.pref.miyagi.jp/documents/46038/407b3.pdf";
const COOP_LIST = "https://www.pref.miyagi.jp/documents/25078/naisuimenngyokyou.pdf";

const ALL_YEAR = "1/1〜12/31";
const TROUT = { fish: "ヤマメ・イワナ", period: "3/1〜9/30", source: RULES };

const rule = (text: string) => ({ text, source: RULES });
const guide = (text: string) => ({ text, source: GUIDE });
const season = (fish: string, period: string) => ({ fish, period, source: RULES });
const fee = (label: string, price: string, note?: string) => ({ label, price, ...(note ? { note } : {}), source: FEES });
const NO_RELEASE = guide("ブラックバス・コクチバス・ブルーギルは、釣ったら川や湖に戻してはいけない");
const NO_SALMON = guide("川でサケをとることは、1年中、禁止");

function coop(
  c: Pick<InlandFisheryCoop, "id" | "name" | "shortName" | "fees" | "seasons" | "rules"> & { area: string },
): InlandFisheryCoop {
  const { area, ...rest } = c;
  return {
    ...rest,
    rules: [...c.rules, NO_RELEASE, NO_SALMON],
    prefecture: "宮城県",
    officialUrl: COOP_LIST,
    jurisdiction: { text: area, source: COOP_LIST },
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  };
}

export const MIYAGI_COOPS: InlandFisheryCoop[] = [
  coop({
    id: "hirose-natori",
    name: "広瀬名取川漁業協同組合",
    shortName: "広瀬名取川漁協",
    area: "名取川と広瀬川、碁石川・大倉川などの支流、釜房ダムと大倉ダムの湖。",
    fees: [
      fee("川 日券", "1,500円"),
      fee("川 年券", "6,000円"),
      fee("釜房湖・大倉湖 日券", "500円"),
      fee("釜房湖・大倉湖 年券", "6,000円"),
    ],
    seasons: [
      season("アユ", "7/1〜12/31"),
      season("ヤマメ・イワナ・ニジマス", "3/1〜9/30"),
      season("サクラマス", "3/1〜6/20"),
      season("ワカサギ", "10/15〜翌3/31"),
      season("コイ・フナ・ウグイ・オイカワ・ウナギ", ALL_YEAR),
    ],
    rules: [
      rule("釣り禁止の区域（名取川）: 名取川頭首工・人来田の堰・茂庭の堰の上下200m、秋保大滝の上下100m、釜房ダムの下流200m"),
      rule("釣り禁止の区域（広瀬川）: 郡山堰・愛宕堰・三居沢の北堰の上下200m、鳳鳴四十八滝の上下100m、大倉ダムの下流200m"),
      rule("漁協が決めた再放流の区間では、釣ったヤマメ・イワナ・ニジマスをその場で放す"),
      rule("全長制限: ヤマメ・イワナ・ニジマス・コイ18cm、サクラマス40cm、ウナギ30cm（以下は採捕禁止）"),
      { text: "小中学生は年800円。未就学児は無料", source: FEES },
    ],
  }),
  coop({
    id: "naruse-yoshida",
    name: "鳴瀬吉田川漁業協同組合",
    shortName: "鳴瀬吉田川漁協",
    area: "鳴瀬川と吉田川、大滝川・花川などの支流、漆沢ダムや南川ダムの湖。",
    fees: [fee("全魚種 日券", "2,000円"), fee("全魚種 年券", "7,000円")],
    seasons: [
      season("アユ", "7/1〜10/31のうち漁協が決める期間"),
      TROUT,
      season("コイ・フナ・ウグイ・オイカワ・ウナギ・ニジマス", ALL_YEAR),
    ],
    rules: [
      rule("1年中、釣り禁止の区域: 鳴瀬川の上川原堰（上流200m・下流100m）と八ケ村堰（上流100m・下流300m）、田川の谷地森堰と大滝川の小山堰（上流100m・下流200m）"),
      guide("鳴瀬川の鳴瀬堰の上下200mも、1年中、採捕禁止（県の内水面漁場管理委員会の指示）"),
      rule("全長制限: ヤマメ・イワナ15cm、ニジマス・ウナギ20cm、コイ25cm（以下は採捕禁止）"),
      { text: "小中学生は半額。未就学児は無料", source: FEES },
    ],
  }),
  coop({
    id: "naruko",
    name: "鳴子漁業協同組合",
    shortName: "鳴子漁協",
    area: "鳴子ダムから上流の荒雄川（江合川）と、田代川・軍沢川などの支流。",
    fees: [
      fee("アユを含む 日券", "2,000円"),
      fee("アユを含む シーズン券", "8,000円"),
      fee("アユ以外 日券", "1,500円"),
      fee("アユ以外 シーズン券", "6,500円"),
      fee("再放流の区間 日券（3/1〜9/30）", "1,500円", "現場では倍の額"),
      fee("再放流の区間 日券（10/1〜11/30）", "2,000円", "現場では倍の額"),
    ],
    seasons: [
      season("アユ", "7/1〜12/31のうち漁協が決める期間"),
      season("ヤマメ・イワナ・ニジマス・ウグイ・コイ・フナ・カジカ", "3/1〜9/30"),
      season("ニジマス・ウグイ（再放流の区間だけ）", "10/1〜11/30も"),
    ],
    rules: [
      rule("漁協が決めた再放流（キャッチアンドリリース）の区間では、釣った魚を持ち帰れない"),
      guide("全長制限: ヤマメ・イワナ15cm（以下は採捕禁止）"),
      { text: "小中学生は無料", source: FEES },
    ],
  }),
  coop({
    id: "shiroishigawa",
    name: "白石川漁業協同組合",
    shortName: "白石川漁協",
    area: "白石川と、斉川・児捨川・荒川などの支流、七ヶ宿ダムの湖。柴田町の阿武隈川。",
    fees: [
      fee("アユを含む 日券", "2,000円"),
      fee("アユを含む 年券", "6,000円"),
      fee("アユ以外 日券", "1,000円"),
      fee("アユ以外 年券", "5,000円"),
    ],
    seasons: [
      season("アユ", "7/1〜12/31のうち漁協が決める期間"),
      TROUT,
      season("コイ・フナ・ウグイ・ワカサギ", ALL_YEAR),
    ],
    rules: [
      rule("1年中、釣り禁止の区域: 七ヶ宿ダムの上流1,000m〜下流500m、内親堰堤と保科堰堤の上下50m"),
      guide("白石川の稲荷山堰の上下100mと、白石川砂防堰の上流200m〜下流100mは、県の規則で1年中、採捕禁止"),
      rule("白川橋から上流は、アユのころがし釣りが7/1〜9/15禁止"),
      rule("全長制限: ヤマメ・イワナ15cm（以下は採捕禁止）"),
      { text: "中学生以下は無料", source: FEES },
    ],
  }),
  coop({
    id: "kitakami-oppa",
    name: "北上追波漁業協同組合",
    shortName: "北上追波漁協",
    area: "石巻市の北上川（追波川）・皿貝川など。上流の登米市などは北上川漁協で、料金と決まりは同じ。",
    fees: [fee("全魚種 日券", "1,000円"), fee("全魚種 年券", "5,000円")],
    seasons: [
      season("アユ", "7/1〜12/31のうち漁協が決める期間"),
      TROUT,
      season("コイ・フナ・ウグイ・オイカワ・ウナギ", ALL_YEAR),
    ],
    rules: [
      rule("1年中、釣り禁止の区域: 北上大堰の上下200m、旧北上川の脇谷洗堰と鴇波洗堰（上流100m・下流200m）、各河川の堰堤の上下200mなど"),
      rule("全長制限: ヤマメ・イワナ15cm、ニジマス・ウナギ20cm、コイ・フナ10cm（以下は採捕禁止）"),
      { text: "小学生以下は無料。中学生は半額", source: FEES },
    ],
  }),
];

function link(coopId: string, text: string, note?: string): InlandFisherySpotLink {
  return { coopId, evidence: { text, source: PLAN }, ...(note ? { note } : {}) };
}

const outside = (text: string): InlandFisherySpotLink => ({ outside: true, reason: { text, source: PLAN } });

const SEA_FISH = "シーバス（スズキ）やハゼは、遊漁券の対象の魚に入っていません。コイやウナギなどをねらうときは遊漁券が必要です。";
const KITAKAMI = link("kitakami-oppa", "石巻市北上町の北上川は、北上川漁協と北上追波漁協の区域（内共第17号）", `${SEA_FISH}十三浜の標柱より海の側は、区域の外です。`);
const SHIROISHI = link("shiroishigawa", "白石市の白石川は白石川漁協の区域（内共第22号）");
const TEIZAN = outside(
  "名取川から七北田川までの貞山運河にある魚の漁業権は、ウナギだけです。ハゼやスズキの漁業権はありません。ウナギ釣りには、宮城県漁協仙台支所の遊漁券が必要です。漁協の規則は、この区間を2/20〜4/30の遊漁禁止の区域にしています。",
);

export const MIYAGI_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "hirosegawa-keiryu": link("hirose-natori", "広瀬川は広瀬名取川漁協の区域（内共第19号）", "三居沢の北堰と愛宕堰の上下200mなど、市街地の堰の近くは釣り禁止です。"),
  "hirosegawa-kakou6": link("hirose-natori", "名取川との合流点までの広瀬川は広瀬名取川漁協の区域（内共第19号）", "郡山堰と愛宕堰の上下200mは、釣り禁止です。"),
  "natorigawa-keiryu": link("hirose-natori", "名取川は広瀬名取川漁協の区域（内共第18号）", "太白区山田の名取川頭首工の上下200mは、釣り禁止です。"),
  "natorigawa-sendai-akiu": link("hirose-natori", "名取川は広瀬名取川漁協の区域（内共第18号）", "秋保大滝の上下100mと、茂庭の堰の上下200mは、釣り禁止です。"),
  "natorigawa-kakou6": link("hirose-natori", "名取川は、閖上の貞山運河との合流点から上流が広瀬名取川漁協の区域（内共第18号）", `${SEA_FISH}合流点より海の側は、区域の外です。`),
  "miyagi-kamafusa-dam-lake": link("hirose-natori", "釜房湖は広瀬名取川漁協の区域（内共第18号）", "釜房ダムの下流200mは、釣り禁止です。釣ったブラックバスは、湖に戻してはいけません。"),
  "narusegawa-ayu": link("naruse-yoshida", "大崎市の鳴瀬川は鳴瀬吉田川漁協の区域（内共第15号）"),
  "miyagi-narusegawa-kami-stream": link("naruse-yoshida", "加美町の鳴瀬川と支流は鳴瀬吉田川漁協の区域（内共第15号）"),
  "narusegawa-kakou6": link("naruse-yoshida", "鳴瀬川は、東松島市野蒜の堤防の下流端から上流が鳴瀬吉田川漁協の区域（内共第15号）", SEA_FISH),
  "araogawa-keiryu": link("naruko", "鳴子温泉の荒雄川（江合川）は鳴子漁協の区域（内共第12号）"),
  "shiroishigawa-keiryu": SHIROISHI,
  "shiroishigawa-zao": SHIROISHI,
  "abukumagawa-miyagi-bass": link(
    "shiroishigawa",
    "柴田町の阿武隈川は白石川漁協の区域（内共第22号）",
    "角田市と丸森町の阿武隈川は、宮城県阿武隈川漁協の区域です。遊漁券は販売休止中です（2026年3月）。釣ったコクチバス（スモールマウスバス）は、川に戻してはいけません。",
  ),
  "kitakami-kakou-iwate6": KITAKAMI,
  "ishinomaki-kitakamigawa-e8": KITAKAMI,
  "ishinomaki-kitakami-river-a11": KITAKAMI,
  "ishinomaki-kitakamigawa-old-river-a12": outside("旧北上川の漁業権の区域は、石巻市住吉町の巻石の前から上流です。中央から下流の河口は、区域の外です。"),
  "abukumagawa-kakou-miyagi6": outside("岩沼市と亘理町の阿武隈川の下流にあるのは、シジミの漁業権だけです。魚の漁業権はありません。阿武隈大堰の上流100mから下流200mまでは、県の規則で1年中、すべての魚の採捕が禁止です。"),
  "nanakitagawa-river-a11": outside("宮城県の内水面の漁場計画に、七北田川の魚の漁業権はありません。"),
  "sendai-teizanunga-e8": TEIZAN,
  "sendai-teizanbori-a13": TEIZAN,
  "tagajo-teizanunga-a12": outside("宮城県の漁場計画で、貞山運河の漁業権があるのは仙台市の名取川から七北田川までです。多賀城市の貞山運河は入っていません。"),
  "tagajo-sunoshikawa-a11": outside("宮城県の内水面の漁場計画に、砂押川は入っていません。"),
};
