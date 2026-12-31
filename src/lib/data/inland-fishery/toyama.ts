import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 富山県の内水面漁協（2026-12-31 確認）。
 * 出典: 富山県告示第251号（2026年4月24日。2026年9月1日からの第5種共同漁業権14件の川と区間）、
 *       県が公開する漁協ごとの遊漁規則（2026年9月1日施行）。
 * 神通川・庄川・小矢部川の遊漁料は、2027年1月1日から上がる。これからの釣りで使う額なので、新しい額だけを書いて年度を2027にした。
 * 常願寺川と早月川、有峰湖は14件に入っていないので outside。有峰湖のボート禁止は、県の有峰の案内図（documents/6531/arimineannaizu.pdf）で確かめた。
 */

const VERIFIED = "2026-12-31";
const RIGHTS = "https://www.pref.toyama.jp/documents/53972/080424-t5511.pdf";
const LIST = "https://www.pref.toyama.jp/1615/kurashi/sportsleisure/leisure/kj00014690.html";
const RULE = "https://www.pref.toyama.jp/documents/7062/";
const KUROBE_RULES = `${RULE}3_kurobe_kurobegawa.pdf`;
const JINZU_RULES = `${RULE}8_jinzu_toyama.pdf`;
const SHO_RULES = `${RULE}12_sho_shogawa.pdf`;
const SHO_UPPER_RULES = `${RULE}13_shojyoryu_shogawa.pdf`;
const OYABE_RULES = `${RULE}14_oyabe_oyabegawa.pdf`;

const ALL_YEAR = "1/1〜12/31";
const k = (text: string) => ({ text, source: KUROBE_RULES });
const j = (text: string) => ({ text, source: JINZU_RULES });
const s = (text: string) => ({ text, source: SHO_RULES });
const u = (text: string) => ({ text, source: SHO_UPPER_RULES });
const o = (text: string) => ({ text, source: OYABE_RULES });

export const TOYAMA_COOPS: InlandFisheryCoop[] = [
  {
    id: "kurobegawa",
    name: "黒部川内水面漁業協同組合",
    shortName: "黒部川内水面漁協",
    prefecture: "富山県",
    officialUrl: LIST,
    jurisdiction: { text: "河口から小屋平ダムまでの黒部川と、黒薙川・弥太蔵谷川。", source: RIGHTS },
    fees: [
      { label: "アユ（友釣・ルアー） 日券", price: "2,000円", note: "現場で払うと500円加算", source: KUROBE_RULES },
      { label: "アユ（友釣・ルアー） 年券", price: "2,500円", source: KUROBE_RULES },
      { label: "アユ（毛針釣） 日券", price: "1,500円", note: "年券は2,000円", source: KUROBE_RULES },
      { label: "ヤマメ・イワナ 日券", price: "1,500円", source: KUROBE_RULES },
      { label: "ヤマメ・イワナ 年券", price: "4,000円", source: KUROBE_RULES },
      { label: "サクラマス 年券", price: "25,000円", source: KUROBE_RULES },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: "3/1〜9/30（一部の区間は6/1から）", source: KUROBE_RULES },
      { fish: "アユ・カジカ", period: "6/1〜11/30のうち、漁協が決める期間（10/1〜10/7は禁止）", source: KUROBE_RULES },
      { fish: "サクラマス", period: "3/1〜5/31", source: KUROBE_RULES },
    ],
    rules: [
      k("河口〜四十八ケ瀬大橋は1/1〜6/15、河口〜下黒部橋の上流700mは10/1〜10/31が釣り禁止"),
      k("1年中、釣り禁止の区域: 愛本えん堤の上下200m、山彦橋〜宇奈月ダム、黒東合口用水の福島排水路"),
      k("宇奈月ダムの堤体から猫又谷の合流点までは、舟やボートを使えない"),
      k("サクラマスは1日3尾まで。ヤマメ・イワナは15cm以下をとってはいけない"),
      k("高校生以下は無料（サクラマスを除く）。75歳以上は半額"),
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "toyama-jinzugawa",
    name: "富山漁業協同組合",
    shortName: "富山漁協",
    prefecture: "富山県",
    officialUrl: LIST,
    jurisdiction: { text: "河口から新国境橋のあたりまでの神通川と、熊野川・黒川などの支流。", source: RIGHTS },
    fees: [
      { label: "アユ（友釣） 日券", price: "4,000円", note: "現場で払うと2倍", source: JINZU_RULES },
      { label: "アユ（友釣） 年券", price: "15,000円", source: JINZU_RULES },
      { label: "アユ（毛針釣） 日券", price: "1,500円", note: "年券は5,000円", source: JINZU_RULES },
      { label: "ヤマメ・イワナ 日券", price: "1,500円", source: JINZU_RULES },
      { label: "ヤマメ・イワナ 年券", price: "4,000円", source: JINZU_RULES },
      { label: "サクラマス（6/1〜7/31） 日券", price: "3,000円", note: "4・5月からの年券は32,000円で、80人まで", source: JINZU_RULES },
      { label: "コイ・フナ・ウグイ 年券", price: "1,000円", source: JINZU_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜11/15のうち、漁協が決める期間（10/1〜10/15は禁止）", source: JINZU_RULES },
      { fish: "ヤマメ・イワナ", period: "4/1〜9/30", source: JINZU_RULES },
      { fish: "サクラマス", period: "4/1〜7/31のうち、漁協が決める期間", source: JINZU_RULES },
      { fish: "コイ・フナ・ウグイ", period: "4/1〜6/15を除く1年中", source: JINZU_RULES },
    ],
    rules: [
      j("河口〜油送橋は、1年中、釣り禁止"),
      j("西派川の一部は6/1〜9/30、北陸道の神通川橋の下流720mは9/20〜10/31が釣り禁止。有沢橋の下流1,000mの産卵場は、表示の期間が禁止"),
      j("サクラマスを釣れるのは、油送橋〜富山大橋と新成子橋〜大沢野大橋。6・7月は油送橋〜富山大橋だけ。1日2尾まで"),
      j("舟やボートを使った釣りは禁止"),
      j("ヤマメ・イワナ・コイは15cm以下をとってはいけない"),
      j("中学生以下は無料"),
    ],
    seasonYear: "2027",
    verifiedAt: VERIFIED,
  },
  {
    id: "shogawa",
    name: "庄川沿岸漁業協同組合連合会",
    shortName: "庄川沿岸漁連",
    prefecture: "富山県",
    officialUrl: LIST,
    jurisdiction: { text: "河口から小牧ダムまでの庄川と、和田川。", source: RIGHTS },
    fees: [
      { label: "アユ（友釣） 日券", price: "3,000円", note: "現場で払うと2,000円加算", source: SHO_RULES },
      { label: "アユ（友釣） 年券", price: "7,000円", source: SHO_RULES },
      { label: "アユ（毛針釣） 日券", price: "2,000円", note: "年券は4,000円", source: SHO_RULES },
      { label: "ヤマメ・コイ・ウグイ・ウナギ 年券", price: "4,000円", source: SHO_RULES },
      { label: "サクラマス 年券", price: "22,000円", source: SHO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜11/30のうち、漁連が決める期間（10/1〜10/10は禁止。南郷大橋の上下1,000mは9/30まで）", source: SHO_RULES },
      { fish: "サクラマス", period: "3/1〜5/31", source: SHO_RULES },
      { fish: "ヤマメ", period: "4/1〜9/30", source: SHO_RULES },
      { fish: "コイ", period: "5月を除く1年中", source: SHO_RULES },
      { fish: "ウグイ・ウナギ", period: ALL_YEAR, source: SHO_RULES },
    ],
    rules: [
      s("1年中、釣り禁止の区域: 小牧ダムの下流300m、小牧発電所の放水路の下流70m、合口えん堤の下流20m、雄神発電所の放水口の下流50m、和田川の十一ケ堰の下流200m"),
      s("舟やボートを使った釣りは禁止"),
      s("全長制限: ヤマメ・コイ15cm、ウナギ30cm（以下は採捕禁止）"),
      s("高校生以下は100円"),
    ],
    seasonYear: "2027",
    verifiedAt: VERIFIED,
  },
  {
    id: "shogawa-joryu",
    name: "庄川沿岸漁業協同組合連合会（庄川上流）",
    shortName: "庄川沿岸漁連（庄川上流）",
    prefecture: "富山県",
    officialUrl: LIST,
    jurisdiction: { text: "小牧ダムから境川の合流点までの庄川と、利賀川などの支流。", source: RIGHTS },
    fees: [
      { label: "ヤマメ・イワナ・コイ・ウグイ・ウナギ 日券", price: "1,500円", note: "現場で払うと2,000円加算", source: SHO_UPPER_RULES },
      { label: "ヤマメ・イワナ・コイ・ウグイ・ウナギ 年券", price: "4,000円", source: SHO_UPPER_RULES },
    ],
    seasons: [
      { fish: "ヤマメ・イワナ", period: "3/1〜9/30", source: SHO_UPPER_RULES },
      { fish: "コイ", period: "5月を除く1年中", source: SHO_UPPER_RULES },
      { fish: "ウグイ・ウナギ", period: ALL_YEAR, source: SHO_UPPER_RULES },
    ],
    rules: [
      u("利賀川の阿別当えん堤・千束ダムの下流50mと、利賀ダムの下流2,000m〜岩渕頭首工の上流100mは、1年中、釣り禁止"),
      u("舟やボートを使った釣りは禁止"),
      u("全長制限: ヤマメ・イワナ・コイ15cm、ウナギ30cm（以下は採捕禁止）"),
      u("高校生以下は100円"),
    ],
    seasonYear: "2027",
    verifiedAt: VERIFIED,
  },
  {
    id: "oyabegawa",
    name: "小矢部川漁業協同組合",
    shortName: "小矢部川漁協",
    prefecture: "富山県",
    officialUrl: LIST,
    jurisdiction: { text: "二上橋から下小屋の砂防堰堤までの小矢部川と、山田川などの支流。", source: RIGHTS },
    fees: [
      { label: "アユ（友釣） 日券", price: "1,500円", note: "現場で払うと1,000円加算", source: OYABE_RULES },
      { label: "アユ（友釣） 年券", price: "6,000円", source: OYABE_RULES },
      { label: "アユ（毛針釣） 日券", price: "1,000円", note: "年券は3,000円", source: OYABE_RULES },
      { label: "アユ（ルアー） 日券", price: "1,000円", note: "年券は4,000円", source: OYABE_RULES },
      { label: "ヤマメ・イワナ・コイ・フナ・ウグイ 日券", price: "1,000円", source: OYABE_RULES },
      { label: "ヤマメ・イワナ・コイ・フナ・ウグイ 年券", price: "3,000円", source: OYABE_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "6/1〜11/30のうち、漁協が決める期間（10/1〜10/7は禁止）", source: OYABE_RULES },
      { fish: "ヤマメ・イワナ", period: "3/1〜9/30", source: OYABE_RULES },
      { fish: "コイ", period: "5月を除く1年中", source: OYABE_RULES },
      { fish: "フナ", period: "5/15〜5/31を除く1年中", source: OYABE_RULES },
      { fish: "ウグイ", period: ALL_YEAR, source: OYABE_RULES },
    ],
    rules: [
      o("小矢部大堰・五位庄えん堤・三日市頭首工の、それぞれ上流50m〜下流200mは、1年中、釣り禁止"),
      o("アユのルアー釣りができるのは、小矢部大堰より上流の本流と、旅川・山田川・大井川・明神川"),
      o("ヤマメ・イワナ・コイ・ウグイは15cm以下をとってはいけない"),
      o("高校生以下は無料"),
    ],
    seasonYear: "2027",
    verifiedAt: VERIFIED,
  },
];

const JINZU_EVIDENCE = { text: "河口〜新国境橋のあたりの神通川は富山漁協の区域（内共第8号）", source: RIGHTS };
const SHO_EVIDENCE = { text: "河口〜小牧ダムの庄川は庄川沿岸漁連の区域（内共第12号）", source: RIGHTS };
const SEA_FISH = "シーバスやハゼなど海の魚は、遊漁規則の対象に入っていません。";

function noRight(river: string): InlandFisherySpotLink {
  return {
    outside: true,
    reason: {
      text: `${river}は、富山県が漁業権の区域に決めた14の川（2026年9月1日から）に入っていません。漁協の遊漁券はありませんが、県の規則で決まった禁漁期間や大きさの制限は守ってください。`,
      source: RIGHTS,
    },
  };
}

export const TOYAMA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "kurobegawa-river": { coopId: "kurobegawa", evidence: { text: "河口〜小屋平ダムの黒部川は黒部川内水面漁協の区域（内共第3号）", source: RIGHTS } },
  "kurobegawa-upper": {
    coopId: "kurobegawa",
    evidence: { text: "河口〜小屋平ダムの黒部川は黒部川内水面漁協の区域（内共第3号）", source: RIGHTS },
    note: "小屋平ダムから上流は、この漁協の区域の外です。",
  },
  "kurobegawa-kakou-toyama": {
    coopId: "kurobegawa",
    evidence: { text: "黒部川は、河口から黒部川内水面漁協の区域（内共第3号）", source: RIGHTS },
    note: `四十八ケ瀬大橋から河口までは、1/1〜6/15がアユ・ヤマメ・イワナ・サクラマス・カジカの釣り禁止です。${SEA_FISH}`,
  },
  "jintsugawa-toyama": { coopId: "toyama-jinzugawa", evidence: JINZU_EVIDENCE },
  "jinzugawa-tsuri": { coopId: "toyama-jinzugawa", evidence: JINZU_EVIDENCE },
  "jinzugawa-kakou-toyama": {
    coopId: "toyama-jinzugawa",
    evidence: { text: "神通川は、河口から富山漁協の区域（内共第8号）", source: RIGHTS },
    note: `河口から油送橋までは、1年中、アユ・サクラマス・ヤマメ・コイなどの釣り禁止です。${SEA_FISH}`,
  },
  "shogawa-upper": { coopId: "shogawa", evidence: SHO_EVIDENCE, note: "小牧ダムから上流は、別の遊漁規則（庄川上流）の区域です。" },
  "shogawa-tsuri": { coopId: "shogawa", evidence: SHO_EVIDENCE, note: "小牧ダムの下流300mは、1年中、釣り禁止です。ダムから上流は、別の遊漁規則（庄川上流）の区域です。" },
  "shogawa-kakou-toyama": { coopId: "shogawa", evidence: SHO_EVIDENCE, note: `遊漁規則の対象は、アユ・サクラマス・ヤマメ・コイ・ウグイ・ウナギなどです。${SEA_FISH}` },
  "takaoka-shogawa-kakou-a13": { coopId: "shogawa", evidence: SHO_EVIDENCE, note: `遊漁規則の対象は、アユ・サクラマス・ヤマメ・コイ・ウグイ・ウナギなどです。${SEA_FISH}` },
  "shogawa-upper-gokayama": { coopId: "shogawa-joryu", evidence: { text: "小牧ダム〜境川の合流点の庄川は庄川沿岸漁連の区域（内共第13号）", source: RIGHTS } },
  "tonami-shogawa-shogawakyo-a13": {
    coopId: "shogawa-joryu",
    evidence: { text: "遊覧船の通る庄川峡は小牧ダムの上流で、庄川沿岸漁連の区域（内共第13号）", source: RIGHTS },
    note: "小牧ダムから下流は、別の遊漁規則（庄川）の区域です。",
  },
  "nanto-oyabegawa-fukumitsu-a13": { coopId: "oyabegawa", evidence: { text: "二上橋〜下小屋の砂防堰堤の小矢部川は小矢部川漁協の区域（内共第14号）", source: RIGHTS } },
  "oyabegawa-kakou-toyama": {
    outside: true,
    reason: { text: "小矢部川で漁協の遊漁券がいるのは、二上橋（高岡市）から上流です。河口のあたりは、その区域に入りません。", source: RIGHTS },
  },
  "joganji-river": noRight("常願寺川"),
  "jouganji-kakou-toyama": noRight("常願寺川"),
  "hayatsukigawa-river": noRight("早月川"),
  "toyama-arimine-lake": {
    outside: true,
    reason: {
      text: "有峰湖は、富山県が漁業権の区域に決めた14の川（2026年9月1日から）に入っていません。ボートなどで湖に出ることは禁止です。岸で釣りができる場所と禁漁期間は、有峰ビジターセンターか現地の看板で確かめてください。",
      source: RIGHTS,
    },
  },
};
