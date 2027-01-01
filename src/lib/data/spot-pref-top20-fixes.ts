// クリックの多い「県＋魚」20ページの確かめ直し（2027-01）で見つけた、釣れる魚の間違いの直し。
//
// - 釣果の記録（日付と場所がそろったもの）か、別の書き手2つ以上の案内で確かめた所だけを直す。見つからなかった魚（未確認）は変えない。
// - months を書くと時期を入れ替える（週報や全スポット見直しの直しは広げるだけなので、逆になっていた時期が残っていた）。
// - 投げ釣り禁止などの直し（spot-casting-ban-fixes.ts）より前に当てる。
import type { CatchableFish, FishingSpot } from "@/types";
import { getFishBySlug } from "./fish";

export interface PrefTop20Fix {
  fish: string;
  /** なぜ直すか・根拠の URL */
  why: string;
  /** 釣れる魚から外す */
  remove?: true;
  /** 同じ魚が2行あるとき、1行だけ残す */
  dedupe?: true;
  /** [始まりの月, 終わりの月]。今の時期を入れ替える */
  months?: readonly [number, number];
  method?: string;
  peak?: boolean;
  /** 出典。今の出典より新しく確かめたものに替える */
  source?: string;
  /** 同じ魚の2つ目の時期などを足す。足す行は months・method・source が要る */
  add?: CatchableFish["catchDifficulty"];
}

export const spotPrefTop20Fixes: Readonly<Record<string, readonly PrefTop20Fix[]>> = {
  // ===== 愛知県 =====
  "hekinan-fishing-park": [
    { fish: "aji", source: "釣果報告（ishiguro-gr.com 2023-07-27）", why: "出典なしに裏付け https://www.ishiguro-gr.com/enjoy/fishing/detail.php?id=36009" },
  ],
  "atsumi-karyoku-mae-gokan": [
    { fish: "aji", months: [8, 11], peak: false, why: "一年中・旬の根拠が無い。西ノ浜の岸のアジは8月と11月だけ https://plus.uosoku.com/search?lo=%E8%A5%BF%E3%83%8E%E6%B5%9C" },
  ],
  "irago-ko-add3": [
    { fish: "ainame", months: [5, 5], method: "穴釣り", add: "medium", source: "釣果報告（ishiguro-gr.com 2023-05-02）", why: "https://www.ishiguro-gr.com/enjoy/fishing/detail.php?id=34765" },
    { fish: "mebaru", method: "メバリング・穴釣り", why: "同じ日の穴釣りでメバルも出ている" },
  ],
  "irago-ko-teibo": [
    { fish: "kasago", months: [10, 5], source: "釣果報告（ishiguro-gr.com 2023-05-02）", why: "5月の記録を足す https://www.ishiguro-gr.com/enjoy/fishing/detail.php?id=34765" },
  ],
  "taketoyo-ryokuchi-gokan": [
    { fish: "kasago", method: "胴突き仕掛け（足元）", source: "釣果報告（ishiguro-gr.com 2022-03-29）", why: "穴の少ない岸壁で、釣れているのは足元の胴突き https://www.ishiguro-gr.com/enjoy/fishing/detail.php?id=29780" },
  ],
  "tokoname-rinku-gogan": [
    { fish: "kasago", months: [1, 12], method: "穴釣り（ブラクリ）", why: "よい時期の12〜2月が抜けていた https://www.ishiguro-gr.com/fishing/detail.php?id=34042" },
  ],
  // ===== 大阪府 =====
  "tottopark-kojima": [
    { fish: "kasago", months: [1, 12], method: "胴突き仕掛け（足元）", source: "釣果報告（fishingmax.co.jp 2026-12-26）", why: "桟橋の釣り場でテトラの穴は無い https://fishingmax.co.jp/fishingpost/1729589" },
    { fish: "hata", months: [8, 12], method: "胴突き仕掛け（足元）・サビキ釣り", add: "hard", source: "釣果報告（fishingmax.co.jp 2026-12-27 ほか1件）", why: "https://fishingmax.co.jp/fishingpost/1672859" },
  ],
  "kaizuka-artificial-island": [
    { fish: "kasago", source: "釣果報告（fishingmax.co.jp 2026-11-12 ほか2件）", why: "出典「現地情報」を日付のある記録に替える https://fishingmax.co.jp/fishingpost/1712128" },
    { fish: "hata", months: [5, 12], method: "穴釣り・ジグヘッド（ワーム）", source: "釣果報告（fishingmax.co.jp 2026-07-04 ほか2件）", why: "穴釣りでよく出る初夏が抜けていた https://fishingmax.co.jp/fishingpost/1650462" },
    { fish: "mebaru", months: [12, 7], method: "メバリング・穴釣り", source: "釣果報告（fishingmax.co.jp 2026-07-04）", why: "https://fishingmax.co.jp/fishingpost/1652937" },
    { fish: "kawahagi", months: [8, 11], why: "11月の記録を足す https://fishingmax.co.jp/fishingpost/1712128" },
  ],
  "rinku-park": [
    { fish: "kasago", source: "フィッシングマックス（りんくう公園の先のテトラ）", why: "出典「現地情報」を案内に替える https://fishingmax.co.jp/fishingpost/887014" },
  ],
  // ===== 茨城県 =====
  "hitachinaka-tetra6": [
    { fish: "ainame", months: [10, 4], why: "4〜11月は逆。県の岸の記録は10〜4月に集中し、夏は無い https://plus.uosoku.com/search?er=16.0&fn=%E3%82%A2%E3%82%A4%E3%83%8A%E3%83%A1" },
    { fish: "kasago", months: [1, 12], why: "近くの平磯港・大洗海岸で冬も釣れている https://ameblo.jp/oaraii/entry-12787972063.html" },
  ],
  "kitaibaraki-hirakata6": [
    { fish: "ainame", months: [10, 4], why: "4〜11月は逆（同上） https://ameblo.jp/oaraii/theme-10097841822.html" },
  ],
  "ootsu-gyokou-ibaraki6": [
    { fish: "ainame", months: [10, 4], source: "釣果報告（uosoku.com 2024-02-25 ほか2件）", why: "4〜11月は逆 https://plus.uosoku.com/usersfav?id=754951" },
  ],
  "otsu-kou-ibaraki": [
    { fish: "ainame", source: "釣果報告（uosoku.com 2024-02-25 ほか1件）", why: "https://plus.uosoku.com/usersfav?id=754325" },
  ],
  "kashima-port-fishing-park": [
    { fish: "kasago", months: [1, 12], why: "記録の多い5〜9月が抜けていた https://plus.uosoku.com/search?er=16.0&lo=%E9%B9%BF%E5%B3%B6%E6%B8%AF%E9%AD%9A%E9%87%A3%E5%9C%92&fn=%E3%82%AB%E3%82%B5%E3%82%B4" },
  ],
  "hiraiso-kou-ibaraki": [
    { fish: "ainame", months: [11, 2], method: "投げ釣り", add: "medium", source: "釣果報告（ameblo.jp 2023-02-21 ほか2件）", why: "https://ameblo.jp/oaraii/entry-12790221924.html" },
  ],
  // ===== 千葉県 =====
  "ubara-gyokou": [{ fish: "kasago", dedupe: true, why: "同じ行が2つあり、1種を2種と数えていた" }],
  "tateyama-okinoshima-gogan-a13": [
    { fish: "kasago", method: "穴釣り", why: "釣り方が空だった https://tsurinews.jp/300358/" },
  ],
  "kamogawa-port": [
    { fish: "hatahata", remove: true, why: "日本海側などの魚で、鴨川の記録60件に1件も無い https://plus.uosoku.com/search?er=14.5&lo=%E9%B4%A8%E5%B7%9D%E6%BC%81%E6%B8%AF" },
  ],
  "kominato-port-chiba": [
    { fish: "aji", months: [5, 2], why: "2月の記録（2022-02-21・02-26）を足す https://ameblo.jp/icourse001/entry-12786665921.html" },
  ],
  "amatsu-kou": [
    { fish: "aji", months: [6, 3], source: "釣果報告（uosoku.com 2024-02-24 ほか1件）", why: "2・3月の記録を足す https://plus.uosoku.com/search?er=14.5&lo=%E5%A4%A9%E6%B4%A5%E6%B8%AF" },
  ],
  // ===== 和歌山県 =====
  "wakayama-marina-ohanato": [
    { fish: "sawara", months: [3, 4], method: "ショアジギング", add: "medium", source: "釣果報告（fishingmax.co.jp 2026-04-20 ほか2件）", why: "春のサゴシが抜けていた https://fishingmax.co.jp/fishingpost/1616934" },
  ],
  "shirahama-hiki": [
    { fish: "inada", months: [6, 10], method: "ショアジギング", add: "medium", source: "釣果報告（uosoku.com 2026-10-05 ほか2件）", why: "村島磯の岸の記録 https://uosoku.com/nshirahama/" },
  ],
  // ===== 福井県 =====
  "tsuruga-shinko-fukui": [
    { fish: "sawara", months: [4, 5], method: "ショアジギング", add: "medium", source: "釣果報告（uosoku.com 2026-05-15 ほか2件）", why: "春の2つ目の時期が抜けていた https://plus.uosoku.com/search?er=24.0&fn=%E3%82%B5%E3%82%B4%E3%82%B7" },
    { fish: "inada", months: [10, 12], method: "ショアジギング", add: "medium", source: "釣果報告（uosoku.com 2026-11-25 ほか3件）", why: "実際に多いのはツバス〜ハマチ級 https://plus.uosoku.com/search?er=24.0&me=%E3%82%B7%E3%83%A7%E3%82%A2%E3%82%B8%E3%82%AE%E3%83%B3%E3%82%B0" },
  ],
  // ===== 広島県 =====
  "etajima-ogaki-port": [
    { fish: "aoriika", months: [9, 12], source: "釣果報告（point-i.jp 2022-09-24）", why: "3〜6月は逆。この港の記録は9月で、県の記録も9〜11月に集中 https://www.point-i.jp/fishing_spots/14268" },
    { fish: "aoriika", months: [5, 6], method: "エギング", add: "hard", why: "春の親イカは県の記録では5〜6月（3〜4月はほぼ無い）。元の3〜6月の登録のうち、この2か月だけ残す https://uosoku.com/home/cyuu/hiro/sunami/" },
  ],
  "mihara-sunami-port": [
    { fish: "aoriika", method: "エギング", why: "ジグサビキは別の魚と混ざった報告の釣り方 https://uosoku.com/home/cyuu/hiro/sunami/" },
  ],
  // ===== 鹿児島県 =====
  "yamagawa-kou-ibusuki-w6": [
    { fish: "aoriika", months: [2, 6], method: "エギング", add: "medium", source: "南九州のエギング案内（rainbowsky2020.com）", why: "春の大型の時期が抜けていた。秋の行は残す https://rainbowsky2020.com/eging/egingminamikyushu" },
  ],
  "taniyama-port": [
    { fish: "aoriika", months: [9, 5], source: "釣果報告（kameya-choka.com 2022-05-12 ほか1件）", why: "5月の記録を足す https://kameya-choka.com/m-kyu/archives/460890" },
  ],
  // ===== 宮城県 =====
  "natorigawa-kakou6": [
    { fish: "haze", months: [7, 1], source: "釣果報告（tsuri-tohoku.com 2026-01-07 ほか1件）", why: "1月も岸のちょい投げで釣れている https://tsuri-tohoku.com/36474/" },
    { fish: "hirame", months: [11, 1], method: "ルアー", add: "hard", source: "釣果報告（tsuri-tohoku.com 2025-12-03 ほか1件）", why: "https://tsuri-tohoku.com/35199/" },
    { fish: "kasago", months: [1, 1], method: "ブラクリ", add: "medium", source: "釣果報告（tsuri-tohoku.com 2026-01-28）", why: "https://tsuri-tohoku.com/37198/" },
  ],
  "ishinomaki-kitakamigawa-old-river-a12": [
    { fish: "haze", months: [7, 12], source: "釣果報告（tsuri-tohoku.com 2025-12-03）", why: "https://tsuri-tohoku.com/35199/" },
  ],
  "ooya-kaigan6": [
    { fish: "haze", remove: true, why: "外海の砂浜で、地元の釣行記の魚にハゼは無い" },
  ],
  "onagawa-port": [
    { fish: "karei", months: [10, 4], source: "釣果報告（uosoku.com 2026-04-22 ほか1件）", why: "釣果の多い4月が抜けていた https://plus.uosoku.com/search?er=7.0&lo=%E5%A5%B3%E5%B7%9D%E6%B8%AF" },
  ],
  "ishinomaki-gyoko": [
    { fish: "karei", months: [10, 5], why: "最盛期の4〜5月が抜けていた https://uosoku.com/home/touhoku/miyagi/ishi/" },
  ],
  "watanoha-gyokou6": [
    { fish: "karei", months: [10, 5], source: "釣果報告（tsuri-tohoku.com 2025-11-19 ほか1件）", why: "夏を中心にした時期は逆で、岸の記録は11〜1月に続く https://tsuri-tohoku.com/34746/" },
    { fish: "ainame", months: [4, 1], source: "釣果報告（tsuri-tohoku.com 2026-01-07 ほか1件）", why: "1月の記録を足す https://tsuri-tohoku.com/36474/" },
  ],
  "ogatsu-kou": [
    { fish: "kasago", months: [1, 1], method: "ワーム", add: "medium", source: "釣果報告（tsuri-tohoku.com 2026-01-07）", why: "https://tsuri-tohoku.com/36474/" },
  ],
};

function applyFix(catches: CatchableFish[], fix: PrefTop20Fix): CatchableFish[] {
  if (fix.remove) return catches.filter((cf) => cf.fish.slug !== fix.fish);
  if (fix.dedupe) {
    const first = catches.findIndex((cf) => cf.fish.slug === fix.fish);
    return catches.filter((cf, i) => cf.fish.slug !== fix.fish || i === first);
  }
  const range = fix.months ? { monthStart: fix.months[0], monthEnd: fix.months[1] } : {};
  const source = fix.source === undefined ? {} : { source: fix.source || undefined };
  if (fix.add) {
    const fish = getFishBySlug(fix.fish);
    if (!fish || !fix.months || !fix.method) return catches;
    return [
      ...catches,
      {
        fish,
        monthStart: fix.months[0],
        monthEnd: fix.months[1],
        peakSeason: fix.peak ?? false,
        catchDifficulty: fix.add,
        recommendedTime: "",
        method: fix.method,
        ...source,
      },
    ];
  }
  return catches.map((cf) =>
    cf.fish.slug === fix.fish
      ? { ...cf, ...range, ...source, method: fix.method ?? cf.method, peakSeason: fix.peak ?? cf.peakSeason }
      : cf,
  );
}

export function applyPrefTop20Fixes(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const fixes = spotPrefTop20Fixes[spot.slug];
    return fixes ? { ...spot, catchableFish: fixes.reduce(applyFix, spot.catchableFish) } : spot;
  });
}
