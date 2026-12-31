import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 新潟県の内水面漁協（2026-12-31 確認）。
 * 出典: 新潟県が載せている漁協ごとの遊漁規則、内水面の漁場計画（漁場の区域）、県漁業調整規則の禁止区域の一覧。
 *
 * - 阿賀野川（内共第8号）は4漁協が同じ区域・同じ料金で持つので、1つにまとめた。
 * - 信濃川（内共第10号）は6漁協で持ち、長岡市のあたりをどの漁協が受け持つか、一次情報で確かめられなかった。そこは登録していない。
 */

const VERIFIED = "2026-12-31";
const PDF = "https://www.pref.niigata.lg.jp/uploaded/attachment/";
const LIST = "https://www.pref.niigata.lg.jp/site/suisan/inlandwater-yuugyokisoku.html";
const PLAN = `${PDF}391962.pdf`;
const CLOSED = "https://www.pref.niigata.lg.jp/sec/suisan/1229889672774.html";
const RIGHTS = "https://www.pref.niigata.lg.jp/sec/suisan/1229889672775.html";

const MIOMOTE = `${PDF}476060.pdf`;
const ARAKAWA = `${PDF}476061.pdf`;
const KAJIKAWA = `${PDF}444864.pdf`;
const FUKUSHIMAGATA = `${PDF}387254.pdf`;
const AGANO = `${PDF}476065.pdf`;
const TOYANOGATA = `${PDF}387259.pdf`;
const IKARASHI = `${PDF}464131.pdf`;
const UONUMA = `${PDF}474595.pdf`;
const OKUTADAMI = `${PDF}387266.pdf`;

const ALL_YEAR = "1/1〜12/31";
const TROUT = "3/1〜9/30";
const onSite = (yen: string) => `現場で払うと${yen}加算`;

type Entry = Pick<InlandFisheryCoop, "id" | "name" | "shortName" | "fees" | "seasons" | "rules"> & { area: string };

const coop = ({ area, ...rest }: Entry): InlandFisheryCoop => ({
  ...rest,
  prefecture: "新潟県",
  officialUrl: LIST,
  jurisdiction: { text: area, source: PLAN },
  seasonYear: "2026",
  verifiedAt: VERIFIED,
});

export const NIIGATA_COOPS: InlandFisheryCoop[] = [
  coop({
    id: "miomotegawa",
    name: "三面川鮭産漁業協同組合",
    shortName: "三面川鮭産漁協",
    area: "河口の突堤の先から上流の三面川と、その支流。",
    fees: [
      { label: "アユ 日券", price: "2,000円（税抜）", note: onSite("2,000円"), source: MIOMOTE },
      { label: "アユ 年券", price: "10,000円（税抜）", source: MIOMOTE },
      { label: "イワナ・ヤマメ・コイ・フナ・ワカサギ 日券", price: "1,500円（税抜）", note: onSite("2,000円"), source: MIOMOTE },
      { label: "イワナ・ヤマメ・コイ・フナ・ワカサギ 年券", price: "5,000円（税抜）", source: MIOMOTE },
      { label: "サクラマス 年券", price: "19,000円（税抜）", note: "年200人まで。漁協の承認が必要", source: MIOMOTE },
    ],
    seasons: [
      { fish: "アユ", period: "6/16〜11/30のうち漁協が決める期間（10/1〜10/7を除く）", source: MIOMOTE },
      { fish: "イワナ・ヤマメ", period: "三面ダムの上流と支流などは3/1〜9/30。ダムより下流の本流などは6/16〜9/30", source: MIOMOTE },
      { fish: "サクラマス", period: "3/1〜6/15（三面ダムより下流の本流など）", source: MIOMOTE },
      { fish: "コイ・フナ・ワカサギ", period: ALL_YEAR, source: MIOMOTE },
    ],
    rules: [
      { text: "釣り禁止の区域: 村上市街の種川と、滝矢川（保護区域）、三面ダムの放水路の下流300m、下野堰堤の下流200m、鈴ヶ滝の下流500m、奥三面ダムと猿田ダムの上下200mなど", source: MIOMOTE },
      { text: "サケは、1年中とれない。種川は、すべての魚がとれない", source: CLOSED },
      { text: "アユのえさ釣りは禁止", source: MIOMOTE },
      { text: "全長制限: アユ12cm、イワナ・ヤマメ15cm（以下は採捕禁止）", source: MIOMOTE },
    ],
  }),
  coop({
    id: "arakawa-niigata",
    name: "荒川漁業協同組合",
    shortName: "荒川漁協",
    area: "村上市と関川村の荒川と、その支流（河口から山形県境まで）。",
    fees: [
      { label: "アユ 日券", price: "2,000円", note: onSite("2,000円"), source: ARAKAWA },
      { label: "アユ 年券", price: "8,000円", source: ARAKAWA },
      { label: "アユ以外 日券", price: "1,000円", note: onSite("2,000円"), source: ARAKAWA },
      { label: "アユ以外 年券", price: "5,000円", source: ARAKAWA },
      { label: "サクラマス 年券", price: "20,000円", note: "年200人まで。現場では買えない", source: ARAKAWA },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が決める日〜9/30と、10/8〜11/30のうち漁協が決める期間", source: ARAKAWA },
      { fish: "イワナ・ヤマメ", period: "4/1〜9/30（荒川の本流は6/16〜9/30）", source: ARAKAWA },
      { fish: "サクラマス", period: "3/1〜6/15（丸山大橋〜高速道路の橋の本流。荒川頭首工の上流50m〜下流600mを除く）", source: ARAKAWA },
      { fish: "コイ・フナ・ウグイ", period: "1/1〜12/31（丸山大橋から下流の本流は6/16〜12/31）", source: ARAKAWA },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 荒川頭首工の上流50m〜下流300m、岩船発電所のダムの上流50m〜下流200m、鷹ノ巣発電所のダムの上流50m〜下流300m、大石ダムの上流150m〜黒岩頭首工", source: ARAKAWA },
      { text: "アユ・イワナ・ヤマメの竿は1本（長さ10mまで）", source: ARAKAWA },
      { text: "全長制限: アユ12cm、イワナ・ヤマメ・コイ15cm、ウグイ10cm（以下は採捕禁止）", source: ARAKAWA },
      { text: "小学生以下は無料。中学生は半額", source: ARAKAWA },
    ],
  }),
  coop({
    id: "kajikawa",
    name: "加治川漁業協同組合",
    shortName: "加治川漁協",
    area: "河口から上流の加治川と、その支流。",
    fees: [
      { label: "アユ・イワナ・ヤマメ 日券", price: "2,000円", note: onSite("500円"), source: KAJIKAWA },
      { label: "アユ・イワナ・ヤマメ 年券", price: "8,000円", source: KAJIKAWA },
      { label: "イワナ・ヤマメ 日券", price: "1,000円", note: onSite("500円"), source: KAJIKAWA },
      { label: "イワナ・ヤマメ 年券", price: "5,000円", source: KAJIKAWA },
      { label: "サクラマス 期間券", price: "20,000円", note: "年100人まで", source: KAJIKAWA },
    ],
    seasons: [
      { fish: "アユ", period: "6/16〜9/30と10/8〜11/30のうち漁協が決める期間", source: KAJIKAWA },
      { fish: "イワナ・ヤマメ", period: "3/1〜9/30（第一頭首工から下流の本流は5/1〜9/30）", source: KAJIKAWA },
      { fish: "サクラマス", period: "3/16〜5/31（第二頭首工より下流）", source: KAJIKAWA },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 加治川右岸頭首工（上流50m・下流100m）、第一頭首工（上流50m・下流150m）、第二頭首工（上流150m・下流300m）、飯豊川第二発電所の堰堤（上流100m・下流150m）", source: KAJIKAWA },
      { text: "全長制限: イワナ・ヤマメ15cm（以下は採捕禁止）", source: KAJIKAWA },
      { text: "中学生以下は無料", source: KAJIKAWA },
    ],
  }),
  coop({
    id: "fukushimagata",
    name: "福島潟・新井郷川漁業協同組合",
    shortName: "福島潟・新井郷川漁協",
    area: "福島潟と、新井郷川・新井郷川分水路など。",
    fees: [
      { label: "コイ・フナ 日券", price: "300円", source: FUKUSHIMAGATA },
      { label: "コイ・フナ 年券", price: "1,500円", source: FUKUSHIMAGATA },
    ],
    seasons: [
      { fish: "コイ", period: ALL_YEAR, source: FUKUSHIMAGATA },
      { fish: "フナ", period: "9/1〜翌4/30", source: FUKUSHIMAGATA },
    ],
    rules: [
      { text: "釣り禁止の区域: 福島潟の第二排水機場の量水計から半径200mと、そこから正面堤防沿いに60m上流の地点から半径200m", source: FUKUSHIMAGATA },
      { text: "竿は1人3本まで", source: FUKUSHIMAGATA },
      { text: "全長制限: コイ15cm、フナ5cm（以下は採捕禁止）", source: FUKUSHIMAGATA },
      { text: "小学生以下は無料。中学生は半額", source: FUKUSHIMAGATA },
    ],
  }),
  coop({
    id: "aganogawa",
    name: "阿賀野川漁業協同組合（ほか3漁協と共有）",
    shortName: "阿賀野川漁協",
    area: "河口から福島県境までの阿賀野川と、早出川などの支流。松浜内水面・新潟市大形地区・東蒲原郡の3漁協も、同じ区域と料金です。",
    fees: [
      { label: "日券", price: "2,000円", note: onSite("2,000円"), source: AGANO },
      { label: "年券", price: "8,000円", source: AGANO },
    ],
    seasons: [
      { fish: "アユ", period: "7月第1日曜〜10/31（10/1〜10/7を除く）", source: AGANO },
      { fish: "イワナ・ヤマメ・ニジマス", period: TROUT, source: AGANO },
      { fish: "コイ", period: "6/21〜翌5/31", source: AGANO },
      { fish: "フナ・ウグイ", period: ALL_YEAR, source: AGANO },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 阿賀野川頭首工（小松）の上流60m〜下流200m、早出川の田川内発電所の堰の上流100m〜下流200m、合川用水ダム〜常浪川の合流点（阿賀町）、小阿賀樋門のそばの護岸の突き出し部（秋葉区満願寺）など", source: AGANO },
      { text: "安田橋の下流1,000mは、10/8〜10/31が釣り禁止", source: AGANO },
      { text: "全長制限: イワナ・ヤマメ・ニジマス・コイ15cm、フナ・ウグイ7cm（以下は採捕禁止）", source: AGANO },
      { text: "高校生と18歳以下は無料", source: AGANO },
    ],
  }),
  coop({
    id: "toyanogata",
    name: "鳥屋野潟漁業協同組合",
    shortName: "鳥屋野潟漁協",
    area: "鳥屋野潟・清五郎潟と、栗ノ木川の一部。",
    fees: [
      { label: "コイ・フナ 日券", price: "100円", source: TOYANOGATA },
      { label: "コイ・フナ 年券", price: "1,000円", source: TOYANOGATA },
    ],
    seasons: [{ fish: "コイ・フナ", period: ALL_YEAR, source: TOYANOGATA }],
    rules: [
      { text: "全長制限: コイ15cm、フナ7cm（以下は採捕禁止）", source: TOYANOGATA },
      { text: "未就学児は無料。小中学生は半額", source: TOYANOGATA },
    ],
  }),
  coop({
    id: "ikarashigawa",
    name: "五十嵐川漁業協同組合",
    shortName: "五十嵐川漁協",
    area: "三条市の五十嵐川と、守門川などの支流（信濃川水系の漁業権の一部）。",
    fees: [
      { label: "アユ 日券", price: "2,000円", note: onSite("1,000円"), source: IKARASHI },
      { label: "アユ 年券", price: "10,000円", source: IKARASHI },
    ],
    seasons: [
      { fish: "アユ", period: "友釣りは7/1〜11/30（清流大橋から下流は10/1〜11/30が禁漁）", source: IKARASHI },
      { fish: "イワナ・ヤマメ", period: TROUT, source: IKARASHI },
      { fish: "ニジマス", period: "1/1〜12/31（10/1〜2月末は、守門川の合流点から下流の本流だけ）", source: IKARASHI },
      { fish: "コイ・ウグイ", period: ALL_YEAR, source: IKARASHI },
    ],
    rules: [
      { text: "1年中、釣り禁止の区域: 八木橋の上流200m〜下流400m、籠場頭首工の上流50m〜下流100m、笠堀ダムとその下流500m、大谷川の源流部など", source: IKARASHI },
      { text: "田島橋から信濃川の合流点までは、アユとニジマスのほかは無料で釣りができる（決まりは同じ）", source: IKARASHI },
      { text: "竿は1人1本（コイ釣りは3本まで）", source: IKARASHI },
      { text: "全長制限: アユ12cm、イワナ・ヤマメ・ニジマス・コイ15cm、ウグイ10cm（以下は採捕禁止）", source: IKARASHI },
      { text: "中学生以下は無料", source: IKARASHI },
    ],
  }),
  coop({
    id: "uonuma",
    name: "魚沼漁業協同組合",
    shortName: "魚沼漁協",
    area: "魚野川と、その支流など（信濃川水系の漁業権の一部）。",
    fees: [
      { label: "アユの友釣り 日券", price: "3,000円", note: onSite("2,000円"), source: UONUMA },
      { label: "アユの友釣り 年券", price: "13,000円", source: UONUMA },
      { label: "アユのコロガケ・ルアーなど 日券", price: "2,500円", note: onSite("2,000円"), source: UONUMA },
      { label: "イワナ・ヤマメ・コイなど 日券", price: "2,500円", note: onSite("2,000円"), source: UONUMA },
      { label: "イワナ・ヤマメ・コイなど 年券", price: "10,000円", source: UONUMA },
      { label: "コイ・フナ・ウグイ・ウナギ・カジカ 日券", price: "1,000円", note: onSite("1,000円"), source: UONUMA },
      { label: "コイ・フナ・ウグイ・ウナギ・カジカ 年券", price: "3,500円", source: UONUMA },
    ],
    seasons: [
      { fish: "アユ", period: "6/16〜11/30（10/1〜10/7を除く）。解禁日は漁協に確かめる", source: UONUMA },
      { fish: "イワナ・ヤマメ・ニジマス", period: TROUT, source: UONUMA },
      { fish: "コイ・フナ", period: "1/1〜12/31（6/10〜6/20を除く）", source: UONUMA },
      { fish: "ウグイ", period: "1/1〜12/31（5/11〜5/20を除く）", source: UONUMA },
    ],
    rules: [
      { text: "釣り禁止の区域: 湯沢町の石打発電所の堰堤、藪神発電所と上条発電所の堰堤、三国川ダムのまわりなど、多くの場所がある。釣りの前に漁協に確かめる", source: UONUMA },
      { text: "南魚沼市石打の五十嵐橋から上流1,600mの魚野川は、イワナ・ヤマメ・ニジマスを釣ったらその場で放す区間（3/1〜9/30）", source: UONUMA },
      { text: "竿は、アユ釣りは1本、ほかは3本まで", source: UONUMA },
      { text: "全長制限: イワナ・ヤマメ・ニジマス・コイ15cm、フナ・ウグイ7cm、ウナギ25cm（以下は採捕禁止）", source: UONUMA },
      { text: "小中学生は無料。女性は半額", source: UONUMA },
    ],
  }),
  coop({
    id: "uonuma-okutadami",
    name: "魚沼漁業協同組合",
    shortName: "魚沼漁協",
    area: "奥只見湖（銀山湖）の新潟県側と、北ノ又川・恋ノ岐川など。",
    fees: [
      { label: "日券", price: "1,050円", note: onSite("525円"), source: OKUTADAMI },
      { label: "年券", price: "4,800円", source: OKUTADAMI },
    ],
    seasons: [
      { fish: "イワナ・ヤマメ・ニジマス", period: "4/21〜9/30", source: OKUTADAMI },
      { fish: "ワカサギ", period: ALL_YEAR, source: OKUTADAMI },
      { fish: "ウグイ", period: "1/1〜12/31（5/25〜5/31を除く）", source: OKUTADAMI },
      { fish: "コイ・フナ", period: "1/1〜12/31（6/10〜6/20を除く）", source: OKUTADAMI },
    ],
    rules: [
      { text: "北ノ又川と支流の保護水面は、釣り禁止", source: OKUTADAMI },
      { text: "湖では、イワナ・ヤマメ・ニジマスは1人1日5尾まで。それより多く釣ったら、その場で放す", source: OKUTADAMI },
      { text: "竿は1人3本まで", source: OKUTADAMI },
      { text: "全長制限: イワナ・ヤマメ・ニジマス・コイ15cm、フナ・ウグイ7cm（以下は採捕禁止）", source: OKUTADAMI },
      { text: "中学生以下は無料", source: OKUTADAMI },
    ],
  }),
];

function link(coopId: string, text: string, note?: string): InlandFisherySpotLink {
  return { coopId, evidence: { text, source: PLAN }, ...(note ? { note } : {}) };
}

const MIOMOTEGAWA = link("miomotegawa", "三面川は、河口から上流まで三面川鮭産漁協の区域（内共第3号）", "村上市街を流れる種川は、すべての魚の釣りが禁止です。本流でも、サケは1年中とれません。");
const GATA = link("fukushimagata", "福島潟は福島潟・新井郷川漁協の区域（内共第7号）", "第二排水機場のまわりは、釣り禁止です。");

export const NIIGATA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "miomotegawa-river": MIOMOTEGAWA,
  "miomote-gawa-murakami": MIOMOTEGAWA,
  "arakawa-murakami": link("arakawa-niigata", "村上市の荒川は荒川漁協の区域（内共第4号）", "荒川頭首工の上流50mから下流300mまでは、1年中、釣り禁止です。サケは1年中とれません。"),
  "kajikawa-shibata": link("kajikawa", "新発田市の加治川は加治川漁協の区域（内共第6号）", "頭首工（堰）の近くは、1年中、釣り禁止です。"),
  "fukushimagata-raigyo": GATA,
  "fukushimagata-wetland": GATA,
  "aganogawa-niigata": link("aganogawa", "五泉市の阿賀野川は、阿賀野川漁協など4漁協の区域（内共第8号）", "阿賀野川頭首工（小松）の上流60mから下流200mまでは、1年中、釣り禁止です。"),
  "aganogawa-niitsu": link("aganogawa", "新潟市の阿賀野川は、阿賀野川漁協など4漁協の区域（内共第8号）", "秋葉区の満願寺閘門と小阿賀樋門の間にある、護岸の突き出し部のまわりは、1年中、釣り禁止です。"),
  "aganogawa-kakou-niigata": link("aganogawa", "阿賀野川は、河口から福島県境まで4漁協の区域（内共第8号）", "シーバス（スズキ）・クロダイ・ハゼは、遊漁券の対象の魚に入っていません。アユやコイなどをねらうときは遊漁券が必要です。"),
  "gosen-hayade-gawa-a12": link("aganogawa", "早出川は阿賀野川の支流で、阿賀野川漁協など4漁協の区域（内共第8号）", "田川内発電所の堰の上流100mから下流200mまでは、1年中、釣り禁止です。"),
  "toyano-gata-niigata": link("toyanogata", "鳥屋野潟は鳥屋野潟漁協の区域（内共第9号）"),
  "sanjo-ikarashigawa-a13": link("ikarashigawa", "三条市の五十嵐川は五十嵐川漁協の区域（内共第10号）"),
  "uonogawa-fishing": link("uonuma", "南魚沼市の魚野川は魚沼漁協の区域（内共第10号）"),
  "niigata-okutadami-lake": link("uonuma-okutadami", "奥只見湖の新潟県側は魚沼漁協の区域（内共第11号）", "湖の福島県側は、別の漁業権の区域です。"),
  "shinanogawa-kakou": {
    outside: true,
    reason: { text: "信濃川の漁業権の区域は、新潟市の昭和大橋から上流です。みなとタワーのある河口は、区域の外です。", source: RIGHTS },
  },
  "nagaoka-ohkozu-bunsuiro-a13": {
    outside: true,
    reason: { text: "大河津分水路は、信濃川の漁業権の区域から除かれています。ただし、分水路の上流側と、河口側から海までは、県の規則で1年中、すべての魚の採捕が禁止です。", source: RIGHTS },
  },
};
