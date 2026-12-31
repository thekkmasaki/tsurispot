import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 滋賀県の内水面漁協と、琵琶湖の扱い（2026-12-31 確認）。
 * 出典: 滋賀県「共同漁業権（滋賀県内水面の部）」（2023年9月1日免許。漁業権ごとの区間）、
 *       「有料河川漁場・対象魚種・組合一覧」、「遊漁の手帖」令和8年版、滋賀県漁業調整規則、
 *       滋賀県河川漁業協同組合連合会のサイト（漁協ごとの料金・2026年の解禁日）。
 *
 * 琵琶湖は川の漁協とは別に扱う。滋賀県漁業調整規則 別表第1は、琵琶湖、南郷洗堰から上流の瀬田川、
 * 西の湖などの内湖、流れ込む川の河口部を「内水面」から外している。遊漁券のいる漁場（第5種共同漁業権）は
 * 県の一覧にある川の上・中流と余呉湖だけなので、一覧にない水面は outside にし、代わりに守るきまりを書く。
 * 愛知川漁協のアユと、朽木漁協のアユの年券は、手帖の表で料金の対応が読み取れなかったので書いていない。
 */

const VERIFIED = "2026-12-31";
const HANDBOOK = "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf";
const PAID_LIST = "https://www.pref.shiga.lg.jp/documents/7214/5516861.pdf";
const RIGHTS = "https://www.pref.shiga.lg.jp/documents/7198/5443260.pdf";
const PROTECTED = "https://www.pref.shiga.lg.jp/gf00/7207.html";

// 滋賀県河川漁業協同組合連合会
const FED = "https://shigakasen.com/";
const AYU_2026 = `${FED}R3.ayu-kaikinn.html`;
const TROUT_2026 = `${FED}keiryuu-kaikinn.html`;
const YOGOKO_PAGE = `${FED}yogoko13.html`;
const TSUCHIYAMA_PAGE = `${FED}tsuchiyama4.html`;
const OKUEIGENJI_PAGE = `${FED}echigawajixyourixyuu7.html`;
const HIROSE_PAGE = `${FED}hirose17.html`;

const SIZE_LIMIT = "全長制限（県のきまり）: アマゴ・イワナ12cm、コイ15cm（以下は採捕禁止）";

export const SHIGA_COOPS: InlandFisheryCoop[] = [
  {
    id: "yogoko",
    name: "余呉湖漁業協同組合",
    shortName: "余呉湖漁協",
    prefecture: "滋賀県",
    officialUrl: YOGOKO_PAGE,
    jurisdiction: {
      text: "長浜市余呉町の余呉湖の全域と、湖から第一堰堤までの導水路など。",
      source: RIGHTS,
    },
    fees: [
      { label: "ワカサギ 日券", price: "1,600円", note: "小人は800円", source: YOGOKO_PAGE },
      { label: "コイ・フナ・モロコ 年券", price: "5,000円", source: YOGOKO_PAGE },
      { label: "コイ・フナ・モロコ 日券", price: "1,300円", source: YOGOKO_PAGE },
    ],
    seasons: [
      { fish: "ワカサギ", period: "2026年は11/1解禁（川並桟橋）。翌3/31まで", source: FED },
      { fish: "コイ・フナ・モロコ", period: "1/1〜12/31", source: YOGOKO_PAGE },
      { fish: "ウナギ", period: "4/1〜12/31", source: YOGOKO_PAGE },
    ],
    rules: [
      { text: "ワカサギ釣りができるのは、釣り桟橋だけ", source: YOGOKO_PAGE },
      { text: "余呉湖緑地公園の西側（川並）から新羅崎までの岸と、庭戸の産卵ふ化施設の近くは、ワカサギ以外の釣りも禁止（釣り桟橋のまわりは除く）", source: YOGOKO_PAGE },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "tsuchiyama",
    name: "土山漁業協同組合",
    shortName: "土山漁協",
    prefecture: "滋賀県",
    officialUrl: "https://tsuchiyama-gyokyou.jimdofree.com/",
    jurisdiction: {
      text: "甲賀市水口町今郷の稲川との合流点から上流の野洲川（野洲川ダムを含む）と、田村川・山中川・笹路川などの支流。土山町青土と鮎河の字の境から下流1,100mは除く。",
      source: RIGHTS,
    },
    fees: [
      { label: "アユ（友釣） 年券", price: "9,000円", source: AYU_2026 },
      { label: "アユ（友釣） 日券", price: "2,500円", source: AYU_2026 },
      { label: "アマゴ・イワナ・ニジマス 年券", price: "9,000円", source: TSUCHIYAMA_PAGE },
      { label: "アマゴ・イワナ・ニジマス 日券", price: "2,500円", source: TSUCHIYAMA_PAGE },
      { label: "コイ・フナ 日券", price: "1,200円", note: "年券は8,000円", source: TSUCHIYAMA_PAGE },
      { label: "ワカサギ 日券", price: "1,200円", note: "年券は8,000円", source: TSUCHIYAMA_PAGE },
    ],
    seasons: [
      { fish: "アユ", period: "2026年の友釣は6/27（予定）解禁。9/30まで", source: AYU_2026 },
      { fish: "アマゴ・イワナ・ニジマス", period: "田村川の上流は12月の解禁日〜翌7/31、野洲川ダムより上流は4/1〜7/31", source: TROUT_2026 },
      { fish: "ワカサギ", period: "11/1〜翌3/31", source: TSUCHIYAMA_PAGE },
      { fish: "コイ・フナ", period: "1年中", source: TSUCHIYAMA_PAGE },
    ],
    rules: [
      { text: "白倉谷川と元越谷川は、流域の全部が1年中禁止", source: TSUCHIYAMA_PAGE },
      { text: "野洲川ダムの堰堤〜田村川の合流点は、友釣の解禁日〜9/10がアユの友釣専用区", source: TSUCHIYAMA_PAGE },
      { text: "松尾川橋〜青土ダムは、解禁日〜5/31がルアー・フライ専用区", source: TSUCHIYAMA_PAGE },
      { text: "青土ダムと野洲川ダムのヘラブナは、1年中、釣った場所で放流", source: TSUCHIYAMA_PAGE },
      { text: SIZE_LIMIT, source: HANDBOOK },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "echigawa",
    name: "愛知川漁業協同組合",
    shortName: "愛知川漁協",
    prefecture: "滋賀県",
    officialUrl: PAID_LIST,
    jurisdiction: {
      text: "御河辺橋（東近江市神田町）から政所町の旧発電所堰堤までの愛知川（永源寺ダムを含む）と、和南川・渋川・佐目子谷川などの支流。",
      source: RIGHTS,
    },
    fees: [
      { label: "アマゴ・イワナなど 年券", price: "6,000円", source: HANDBOOK },
      { label: "アマゴ・イワナなど 日券", price: "1,500円", note: "甲津畑町の濃密放流区は4,000円", source: HANDBOOK },
    ],
    seasons: [
      { fish: "アユ・アマゴ・イワナ・ニジマス", period: "漁協が決める解禁日〜9/30", source: HANDBOOK },
    ],
    rules: [
      { text: "アユの遊漁券は別の料金。金額は漁協（電話 050-5801-7897）で確認", source: PAID_LIST },
      { text: "ニジマスの区域は、永源寺ダムの堤体より上流だけ", source: RIGHTS },
      { text: SIZE_LIMIT, source: HANDBOOK },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "okueigenji",
    name: "奥永源寺漁業協同組合",
    shortName: "奥永源寺漁協",
    prefecture: "滋賀県",
    officialUrl: "https://1727097.wixsite.com/okueigenji",
    jurisdiction: {
      text: "東近江市政所町の旧発電所堰堤から上流の愛知川と、御池川・神崎川・茶屋川・藤川谷の支流。",
      source: RIGHTS,
    },
    fees: [
      { label: "アユ 年券", price: "8,000円", source: OKUEIGENJI_PAGE },
      { label: "アユ 日券", price: "2,500円", source: OKUEIGENJI_PAGE },
      { label: "アマゴ・イワナ・ニジマス 年券", price: "6,000円", source: OKUEIGENJI_PAGE },
      { label: "アマゴ・イワナ・ニジマス 日券", price: "2,000円", note: "須谷川の濃密放流区は4,000円", source: OKUEIGENJI_PAGE },
    ],
    seasons: [
      { fish: "アユ", period: "2026年の友釣は6/27解禁。9/30まで", source: AYU_2026 },
      { fish: "アマゴ・イワナ・ニジマス", period: "2026年は3/28解禁。9/30まで", source: TROUT_2026 },
    ],
    rules: [
      { text: "神崎川の発電所の取水口の堰堤〜大湯の堰堤は、フライ・テンカラ専用区（アマゴ・イワナ）", source: OKUEIGENJI_PAGE },
      { text: "須谷川の濃密放流区は、場所でフライ専用区と、餌釣・テンカラ専用区に分かれる", source: OKUEIGENJI_PAGE },
      { text: "アユのルアー釣りは禁止", source: AYU_2026 },
      { text: SIZE_LIMIT, source: HANDBOOK },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hirose",
    name: "廣瀬漁業協同組合",
    shortName: "廣瀬漁協",
    prefecture: "滋賀県",
    officialUrl: HIROSE_PAGE,
    jurisdiction: {
      text: "新安曇川大橋（高島市安曇川町青柳）から長尾の合同井堰までの安曇川と、鳴谷川。対象はアユ。",
      source: RIGHTS,
    },
    fees: [
      { label: "アユ 年券", price: "8,800円", source: HIROSE_PAGE },
      { label: "アユ 日券", price: "2,200円", source: HIROSE_PAGE },
    ],
    seasons: [
      { fish: "アユ", period: "2026年の友釣・毛針釣は6/6解禁。9/30まで（常安橋から下流は8/31まで）", source: AYU_2026 },
    ],
    rules: [
      { text: "常安橋から河口の沖合200mまではアユの保護水面で、9/1〜11/30はすべての魚の釣りが禁止", source: PROTECTED },
      { text: SIZE_LIMIT, source: HANDBOOK },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kutsuki",
    name: "朽木漁業協同組合",
    shortName: "朽木漁協",
    prefecture: "滋賀県",
    officialUrl: PAID_LIST,
    jurisdiction: {
      text: "高島市安曇川町長尾の合同井堰から大津市葛川貫井町の栃生発電所の取水堰堤までの安曇川と、北川・麻生川などの支流。滋賀県側の針畑川も含む。",
      source: RIGHTS,
    },
    fees: [
      { label: "アユ（友釣） 日券", price: "3,000円", source: HANDBOOK },
      { label: "アマゴ・イワナ 年券", price: "8,500円", source: HANDBOOK },
      { label: "アマゴ・イワナ 日券", price: "2,200円", source: HANDBOOK },
    ],
    seasons: [
      { fish: "アユ・アマゴ・イワナ", period: "漁協が決める解禁日〜9/30", source: HANDBOOK },
    ],
    rules: [
      { text: "アユのルアー釣りは禁止", source: HANDBOOK },
      { text: SIZE_LIMIT, source: HANDBOOK },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

/** 琵琶湖・内湖・瀬田川で釣りをするときに、遊漁券の代わりに守るきまり（県の「遊漁の手帖」令和8年版） */
const LAKE_RULES =
  "釣ったブラックバスとブルーギルは、湖や川に戻してはいけません。アユは8/21〜11/20が禁止です（8/31までは竿釣りなどはできます）。ビワマスは10/1〜11/30が禁止で、30cm以下はとれません。船でのビワマス釣りは、琵琶湖海区漁業調整委員会の承認が必要です。";
const NOT_LISTED = "は、滋賀県の「有料河川漁場」（漁協の遊漁券がいる漁場）の一覧に入っていません。";

function outside(text: string): InlandFisherySpotLink {
  return { outside: true, reason: { text, source: HANDBOOK } };
}

const BIWAKO = outside(`琵琶湖${NOT_LISTED}${LAKE_RULES}`);
const SETAGAWA = outside(`瀬田川${NOT_LISTED}${LAKE_RULES}`);
const NAIKO = outside(`琵琶湖とつながる内湖${NOT_LISTED}${LAKE_RULES}`);
/** 河口がアユの保護水面にかかる場所。範囲は spot-ban-rivers-gifu-shiga.ts と同じ */
const protectedMouth = (river: string) =>
  outside(`琵琶湖と${river}の河口${NOT_LISTED}ただし、${river}の河口から沖合200mまではアユの保護水面で、9/1〜11/30はすべての魚の釣りが禁止です。${LAKE_RULES}`);

/** 琵琶湖の岸・港・南湖の掲載。湖の本体なので、どこでもきまりは同じ */
const BIWAKO_SLUGS = [
  "biwako-nanko-shore", "biwako-otsu-port", "biwako-kitako-nagahama", "biwako-east-shore", "biwako-west-shore",
  "biwako-nionohama", "biwako-hamaotsu", "biwako-imazu", "biwako-kusatsu-karasuma", "biwako-katata-ukimido",
  "biwako-maibara-iso", "biwako-moriyama-nagisa", "biwako-katata", "biwako-nagahama", "biwako-hikone",
  "biwako-omihachiman", "biwako-kusatsu", "moriyama-akanoiwan", "konohama-karasuma",
  "biwako-otsu-nionohama", "biwako-hikone-matsubara", "biwako-nanko-otsu", "biwako-hokuko-nagahama", "biwako-nagahama-ko",
  "biwako-hikone-ko", "biwako-omihachiman-mizugahama", "biwako-yabase-kihanto", "biwako-kaizu-osaki", "biwako-ohashi-east-k8",
  "nanko-boat-area-k8", "biwako-hikone-kyukou-a9", "biwako-chomeijigawa-kakou-a9", "biwako-omizo-kou-a9",
  "nagahama-kou-shuhen-a10", "otsu-kou-michigan-a10", "hikone-kyuukou-gogan-a10",
];

export const SHIGA_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  ...Object.fromEntries(BIWAKO_SLUGS.map((slug) => [slug, BIWAKO])),
  // 瀬田川（琵琶湖の出口〜南郷洗堰と、その下流）
  "biwako-setagawa-kakou": SETAGAWA,
  "biwako-setagawa-arai-detail": SETAGAWA,
  "setagawa-nangoarai": SETAGAWA,
  "setagawa-k8": SETAGAWA,
  "setagawa-araizeki-a11": SETAGAWA,
  // 内湖（西の湖と水郷、近江舞子内湖）
  "nishinoko-raigyo": NAIKO,
  "nishinoko-k8": NAIKO,
  "biwako-omihachiman-suigo": NAIKO,
  "biwako-omimaiko-naiko-a9": NAIKO,
  // アユの保護水面にかかる河口
  "biwako-adogawa-kakou": protectedMouth("安曇川"),
  "biwako-makino-chinaihama": protectedMouth("知内川"),
  "biwako-makino": protectedMouth("知内川"),
  "takashima-chinaihama": protectedMouth("知内川"),
  "anegawa-kakou-k8": protectedMouth("姉川"),
  "inukamigawa-kakou-k8": protectedMouth("犬上川"),
  // 川の下流・河口。遊漁券がいるのは上・中流の区間だけ
  "hinogawa-kakou-a12": {
    outside: true,
    reason: {
      text: `日野川で遊漁券がいるのは、日野川ダム（日野町）から上流の区間（日野町漁協）だけです。河口のあたりは、その区域に入りません。${LAKE_RULES}`,
      source: RIGHTS,
    },
  },
  "echigawa-kakou-shiga": {
    outside: true,
    reason: {
      text: `愛知川で遊漁券がいるのは、御河辺橋（東近江市神田町）から上流の区間（愛知川漁協・奥永源寺漁協）です。河口のあたりは、その区域に入りません。${LAKE_RULES}`,
      source: RIGHTS,
    },
  },
  "yasugawa-kakou-k8": {
    outside: true,
    reason: {
      text: `野洲川で遊漁券がいるのは、甲賀市水口町今郷の稲川との合流点から上流の区間（土山漁協）です。河口のあたりは、その区域に入りません。${LAKE_RULES}`,
      source: RIGHTS,
    },
  },
  "yasugawa-konan-koka": {
    outside: true,
    reason: {
      text: "野洲川で遊漁券がいるのは、甲賀市水口町今郷の稲川との合流点から上流の区間（土山漁協）です。湖南市岩根のあたりは、その区域に入りません。湖南市の石部頭首工の上流70mから下流200mまでは、2/1〜6/30がすべての魚の釣り禁止です。アユは8/21〜11/20が禁止です（8/31までは竿釣りなどはできます）。",
      source: RIGHTS,
    },
  },
  // 漁協の区域
  "yogoko-lake": {
    coopId: "yogoko",
    evidence: { text: "余呉湖の全域は余呉湖漁協の区域（内共第14号）", source: RIGHTS },
  },
  "yasugawa-upper-tsuchiyama": {
    coopId: "tsuchiyama",
    evidence: { text: "甲賀市土山町の野洲川は、水口町今郷の稲川との合流点から上流を管轄する土山漁協の区域（内共第4号）", source: RIGHTS },
  },
  "echigawa-higashiomi": {
    coopId: "echigawa",
    evidence: { text: "東近江市永源寺高野町の愛知川は、御河辺橋〜政所町の旧発電所堰堤を管轄する愛知川漁協の区域（内共第6号）", source: RIGHTS },
    note: "御河辺橋（東近江市神田町）から下流は、愛知川漁協の区域の外です。",
  },
  "echigawa-upper-eigenji": {
    coopId: "okueigenji",
    evidence: { text: "東近江市政所町の旧発電所堰堤から上流の愛知川と、茶屋川・神崎川・御池川は、奥永源寺漁協の区域（内共第7号）", source: RIGHTS },
    note: "永源寺ダムの湖から下流は、愛知川漁協の区域です。",
  },
  "adogawa-river": {
    coopId: "hirose",
    evidence: { text: "安曇川の新安曇川大橋（高島市安曇川町青柳）〜長尾の合同井堰は、廣瀬漁協の区域（内共第16号）", source: RIGHTS },
    note: "新安曇川大橋から下流は、廣瀬漁協の区域の外です。常安橋のあたりから河口の沖合200mまでは、9/1〜11/30がすべての魚の釣り禁止です（アユの保護水面）。",
  },
  "adogawa-upper-kutsuki": {
    coopId: "kutsuki",
    evidence: { text: "高島市朽木の安曇川と針畑川は、朽木漁協の区域（内共第17号・第18号）", source: RIGHTS },
  },
  "kutsuki-keiryu-a13": {
    coopId: "kutsuki",
    evidence: { text: "高島市朽木の安曇川は、長尾の合同井堰〜大津市葛川貫井町を管轄する朽木漁協の区域（内共第17号）", source: RIGHTS },
  },
};
