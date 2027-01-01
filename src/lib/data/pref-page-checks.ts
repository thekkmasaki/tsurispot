/**
 * クリックの多い「県＋魚」「県＋釣り方」のページで、釣れる時期を釣果の記録と照らして確かめた結果。
 *
 * 魚のページはふだん全国共通の時期を、釣り方のページは掲載スポットの件数から決めた時期を出している。
 * どちらも県の実際とずれることがあるので、確かめたページだけここの月を使う。
 * ここにあるページでは、おすすめの並びも「釣果の出典がある釣り場」を先にする（recommend-order.ts）。
 *
 * 毎月の確かめ方は docs/monthly-pref-page-check.md。根拠の URL は basis に残す。
 */
export interface PrefPageCheck {
  /** 確かめた日（YYYY-MM-DD） */
  checkedAt: string;
  /** 釣れる月。魚のページだけで使う */
  seasonMonths?: number[];
  /** よく釣れる月。続いている順に書く（年またぎは 11, 12, 1…） */
  peakMonths: number[];
  /** 時期の補足。1文、「。」まで */
  note?: string;
  basis: string[];
}

const CHECKED = "2027-01-01";

/** キーは「県のslug/fish/魚のslug」「県のslug/fishing/釣り方のslug」「地方のslug/fishing/釣り方のslug」 */
const prefPageChecks: Readonly<Record<string, PrefPageCheck>> = {
  // ===== 県＋魚 =====
  "aichi/fish/aji": {
    checkedAt: CHECKED,
    seasonMonths: [5, 6, 7, 8, 9, 10, 11, 12],
    peakMonths: [9, 10, 11],
    note: "6月は豆アジの数釣りも楽しめます。",
    basis: ["https://uosoku.com/home/tokai/aichi/nagoyakou/", "https://www.ishiguro-gr.com/enjoy/fishing/detail.php?id=32940"],
  },
  "hiroshima/fish/aoriika": {
    checkedAt: CHECKED,
    seasonMonths: [5, 6, 8, 9, 10, 11, 12],
    peakMonths: [9, 10, 11],
    note: "5〜6月は数は少ないものの、大型の親イカが狙えます。",
    basis: ["https://uosoku.com/home/cyuu/hiro/sunami/", "https://sbs614.hateblo.jp/entry/20251008/1759873330"],
  },
  "kagoshima/fish/aoriika": {
    checkedAt: CHECKED,
    seasonMonths: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12],
    peakMonths: [4, 5, 10, 11],
    note: "春は大型、秋は数が出やすい時期です。",
    basis: ["https://rainbowsky2020.com/eging/egingminamikyushu", "https://kameya-choka.com/m-kyu/archives/460890"],
  },
  "miyagi/fish/haze": {
    checkedAt: CHECKED,
    seasonMonths: [6, 7, 8, 9, 10, 11, 12],
    peakMonths: [9, 10, 11],
    note: "12月は落ちハゼで、数は少なめです。",
    basis: ["https://uosoku.com/home/touhoku/miyagi/mangokuura/", "https://tsuri-tohoku.com/34746/"],
  },
  // ===== 県＋穴釣り =====
  "aichi/fishing/anazuri": {
    checkedAt: CHECKED,
    peakMonths: [1, 2, 3, 4],
    note: "カサゴは一年を通して狙えます。",
    basis: ["https://www.ishiguro-gr.com/fishingspot_season/chitapeninsula/", "https://www.ishiguro-gr.com/fishing/detail.php?id=34042"],
  },
  "osaka/fishing/anazuri": {
    checkedAt: CHECKED,
    peakMonths: [11, 12, 1, 2, 3],
    note: "カサゴは一年を通して狙え、初夏はテトラの穴でキジハタも出ます。",
    basis: ["https://uosoku.com/oosaka-gashira/", "https://fishingmax.co.jp/fishingpost/1712128"],
  },
  "ibaraki/fishing/anazuri": {
    checkedAt: CHECKED,
    peakMonths: [11, 12, 1, 2, 3, 4],
    note: "カサゴは一年を通して、アイナメは10〜4月に狙えます。",
    basis: ["https://plus.uosoku.com/search?me=%E7%A9%B4%E9%87%A3%E3%82%8A&er=16.0", "https://ameblo.jp/oaraii/theme-10097841822.html"],
  },
  "chiba/fishing/anazuri": {
    checkedAt: CHECKED,
    peakMonths: [11, 12, 1, 2, 3, 4],
    note: "カサゴは一年を通して狙えます。",
    basis: ["https://tsurinews.jp/300358/"],
  },
  "kanagawa/fishing/anazuri": {
    checkedAt: CHECKED,
    peakMonths: [11, 12, 1, 2, 3, 4],
    note: "カサゴは一年を通して狙えます。",
    basis: ["https://plus.uosoku.com/search?er=10.5&lo=%E6%B1%9F%E3%83%8E%E5%B3%B6&fn=%E3%82%AB%E3%82%B5%E3%82%B4"],
  },
  // ===== 県＋ショアジギング =====
  "wakayama/fishing/jigging": {
    checkedAt: CHECKED,
    peakMonths: [9, 10, 11],
    note: "3〜4月は紀北でサゴシ（サワラの若魚）も狙えます。",
    basis: ["https://uosoku.com/home/kinki/kii/marina/", "https://fishingmax.co.jp/fishingpost/1616934"],
  },
  "mie/fishing/jigging": {
    checkedAt: CHECKED,
    peakMonths: [9, 10, 11, 12],
    basis: ["https://plus.uosoku.com/search?er=20.0&me=%E3%82%B7%E3%83%A7%E3%82%A2%E3%82%B8%E3%82%AE%E3%83%B3%E3%82%B0", "https://uosoku.com/home/tokai/mie/shichirimihama/"],
  },
  "fukui/fishing/jigging": {
    checkedAt: CHECKED,
    peakMonths: [10, 11],
    note: "4月ごろはサゴシ（サワラの若魚）も狙えます。",
    basis: ["https://uosoku.com/home/hokuriku/fukui/san/", "https://plus.uosoku.com/search?er=24.0&me=%E3%82%B7%E3%83%A7%E3%82%A2%E3%82%B8%E3%82%AE%E3%83%B3%E3%82%B0"],
  },
  "kochi/fishing/jigging": {
    checkedAt: CHECKED,
    peakMonths: [8, 9, 10],
    basis: ["https://uosoku.com/kouchi-aomono/", "https://uosoku.com/home/sikoku/kochi/ashizuri/"],
  },
  // ===== 地方＋釣り方 =====
  "kanto/fishing/anazuri": {
    checkedAt: CHECKED,
    peakMonths: [11, 12, 1, 2, 3, 4],
    basis: ["https://plus.uosoku.com/search?me=%E7%A9%B4%E9%87%A3%E3%82%8A&er=16.0"],
  },
  "kanto/fishing/jigging": {
    checkedAt: CHECKED,
    peakMonths: [8, 9, 10],
    basis: ["https://uosoku.com/kantoshorejigi/", "https://uosoku.com/kanagawa-inada/"],
  },
};

/** 月のページで、釣果の記録と照らして確かめた県 */
const checkedMonthPages: readonly string[] = ["miyagi/12", "miyagi/1", "chiba/12", "chiba/1"];

export const prefPageCheckKeys: readonly string[] = Object.keys(prefPageChecks);

export function getPrefFishCheck(prefSlug: string, fishSlug: string): PrefPageCheck | undefined {
  return prefPageChecks[`${prefSlug}/fish/${fishSlug}`];
}

/** area には県か地方の slug を渡す */
export function getMethodPageCheck(area: string, methodSlug: string): PrefPageCheck | undefined {
  return prefPageChecks[`${area}/fishing/${methodSlug}`];
}

export function isMonthPageChecked(prefSlug: string, monthNum: number): boolean {
  return checkedMonthPages.includes(`${prefSlug}/${monthNum}`);
}

/** [11, 12, 1, 2] → 「11月〜2月」、[4, 5, 10, 11] → 「4月〜5月・10月〜11月」 */
export function formatMonthRuns(months: readonly number[]): string {
  const runs: [number, number][] = [];
  for (const m of months) {
    const last = runs[runs.length - 1];
    if (last && (last[1] % 12) + 1 === m) last[1] = m;
    else runs.push([m, m]);
  }
  return runs.map(([a, b]) => (a === b ? `${a}月` : `${a}月〜${b}月`)).join("・");
}

/** 「2027-01-01」→「2027年1月」 */
export function formatCheckedMonth(checkedAt: string): string {
  const [y, m] = checkedAt.split("-");
  return `${y}年${Number(m)}月`;
}
