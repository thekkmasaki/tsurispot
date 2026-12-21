// 釣果週報（2026-03〜12、近畿4エリア）の記録で「釣れる魚」を足す・時期を広げる（2026-12 近畿の見直し）。
//
// 根拠: 週報の「釣果速報（一覧）」表でスポットにリンクされた行（PR #777 の weekly-catch-evidence と同じ読み方、
// 船・沖の行は除く）。2週以上出た魚だけを使う。
// - add: 掲載が無い魚。釣り方は週報の行の「釣り方」からその魚に合うものだけを選んだ
//   （行に複数の魚が並び、どの釣り方か判断できないものは入れていない）。時期は出た月をつないだ範囲。
// - widen: 掲載はあるが、週報に出た月が掲載の時期から外れていた魚。掲載の時期と出た月をつないだ範囲に広げる（狭めない）。
// 週報は 2026-03 からなので、1〜2月に出ないことは「釣れない」根拠にしていない。
// 魚が既にあるスポットでは add も widen として扱う（重複させない）。
import type { CatchableFish } from "@/types";

export interface WeeklyEvidenceFix {
  fish: string;
  /** 週報に出た月 */
  months: number[];
  /** add のときだけ使う */
  add?: Pick<CatchableFish, "method" | "catchDifficulty" | "source">;
}

export const spotWeeklyEvidenceFixes: Readonly<Record<string, readonly WeeklyEvidenceFix[]>> = {
  "akashi-okura-coast": [
    { fish: "kensaki-ika", months: [7, 8], add: { method: "エギング", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-08-week3）" } },
    { fish: "aji", months: [4, 6, 7] }, // 掲載 5-11月、週報4週
  ],
  "akashi-port-detail": [
    { fish: "madako", months: [5, 7], add: { method: "タコエギ", catchDifficulty: "easy", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-07-week4）" } },
  ],
  "amagasaki-fishing-park": [
    { fish: "buri", months: [11, 12], add: { method: "のませ釣り", catchDifficulty: "hard", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "konoshiro", months: [11, 12], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "kurodai", months: [11, 12], add: { method: "エビ撒き釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "sawara", months: [11, 12], add: { method: "のませ釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "saba", months: [7, 11] }, // 掲載 6-10月、週報2週
  ],
  "azure-maiko": [
    { fish: "hata", months: [11, 12], add: { method: "エビ撒き釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "iwashi", months: [6, 7], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-akashi-kobe-2026-07-week3）" } },
    { fish: "kensaki-ika", months: [6, 7, 8], add: { method: "エギング", catchDifficulty: "medium", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-akashi-kobe-2026-08-week2）" } },
    { fish: "kurodai", months: [3, 4], add: { method: "フカセ釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（4週、最新 chouka-shuho-akashi-kobe-2026-04-week2）" } },
    { fish: "aji", months: [5, 6, 7, 8, 9, 11] }, // 掲載 6-11月、週報13週
    { fish: "buri", months: [6, 10, 12] }, // 掲載 9-12月、週報3週
    { fish: "kasago", months: [5, 11] }, // 掲載 10-4月、週報2週
    { fish: "madai", months: [4, 5, 7, 9, 10, 11, 12] }, // 掲載 3-6月、週報10週
    { fish: "mebaru", months: [3, 4, 5, 11] }, // 掲載 11-4月、週報4週
    { fish: "saba", months: [5, 6, 7] }, // 掲載 6-10月、週報5週
  ],
  "hayashisaki-gyoko": [
    { fish: "kasago", months: [5] }, // 掲載 10-4月、週報2週
  ],
  "higashi-futami-jinkoto": [
    { fish: "kurodai", months: [3, 6], add: { method: "エビ撒き釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-06-week3）" } },
    { fish: "suzuki", months: [3, 5], add: { method: "ルアー", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-05-week2）" } },
  ],
  "hiraiso-fishing-park": [
    { fish: "hata", months: [6, 7, 8, 9, 10, 11, 12], add: { method: "エビ撒き釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（14週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "kobudai", months: [4, 5, 11, 12], add: { method: "エビ撒き釣り", catchDifficulty: "hard", source: "ツリスポ釣果週報（5週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "mejina", months: [7, 8, 9, 10, 11, 12], add: { method: "エビ撒き釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（11週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "buri", months: [7, 8, 9, 10, 11], add: { method: "のませ釣り", catchDifficulty: "hard", source: "ツリスポ釣果週報（9週、最新 chouka-shuho-akashi-kobe-2026-11-week2）" } },
    { fish: "karei", months: [3, 4, 5, 6, 12] }, // 掲載 10-3月、週報8週
    { fish: "kawahagi", months: [5, 9, 11, 12] }, // 掲載 8-12月、週報4週
    { fish: "kurodai", months: [3, 6, 7, 10] }, // 掲載 4-11月、週報7週
    { fish: "madai", months: [5, 6, 8, 9, 10, 11] }, // 掲載 6-12月、週報11週
    { fish: "mebaru", months: [3, 5, 6, 7, 10, 11, 12] }, // 掲載 11-4月、週報14週
    { fish: "saba", months: [6, 7, 8, 9, 11] }, // 掲載 6-10月、週報6週
  ],
  "izumiotsu-shiomi": [
    { fish: "aji", months: [8, 9, 11, 12] }, // 掲載 6-10月、週報4週
    { fish: "saba", months: [9, 11, 12] }, // 掲載 6-10月、週報3週
  ],
  "izumisano-combinat": [
    { fish: "saba", months: [5, 6], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-osaka-sennan-2026-06-week2）" } },
  ],
  "kaizuka-artificial-island": [
    { fish: "buri", months: [9, 10, 11, 12], add: { method: "のませ釣り", catchDifficulty: "hard", source: "ツリスポ釣果週報（7週、最新 chouka-shuho-osaka-sennan-2026-12-week2）" } },
    { fish: "hirame", months: [11, 12], add: { method: "のませ釣り", catchDifficulty: "hard", source: "ツリスポ釣果週報（4週、最新 chouka-shuho-osaka-sennan-2026-12-week2）" } },
    { fish: "sawara", months: [9, 10, 11, 12], add: { method: "ショアジギング", catchDifficulty: "medium", source: "ツリスポ釣果週報（6週、最新 chouka-shuho-osaka-sennan-2026-12-week2）" } },
    { fish: "hata", months: [11, 12], add: { method: "ジグヘッド（ワーム）", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-osaka-sennan-2026-12-week2）" } },
    { fish: "suzuki", months: [3, 11, 12], add: { method: "ルアー", catchDifficulty: "medium", source: "ツリスポ釣果週報（4週、最新 chouka-shuho-osaka-sennan-2026-12-week2）" } },
    { fish: "kawahagi", months: [8, 9, 10], add: { method: "胴突き仕掛け", catchDifficulty: "medium", source: "ツリスポ釣果週報（5週、最新 chouka-shuho-osaka-sennan-2026-11-week1）" } },
    { fish: "madako", months: [5, 7], add: { method: "タコエギ", catchDifficulty: "easy", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-osaka-sennan-2026-07-week4）" } },
    { fish: "aji", months: [4, 5, 7, 8, 9, 10, 11, 12] }, // 掲載 5-11月、週報17週
    { fish: "kurodai", months: [3, 5, 12] }, // 掲載 4-11月、週報3週
    { fish: "saba", months: [4, 5, 7, 8, 9, 11, 12] }, // 掲載 7-10月、週報11週
  ],
  "kishiwada-oki-ichimonji-k8": [
    { fish: "hata", months: [7, 9, 10], add: { method: "エビ撒き釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-osaka-sennan-2026-10-week2）" } },
    { fish: "sawara", months: [9, 10], add: { method: "ショアジギング", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-osaka-sennan-2026-10-week2）" } },
    { fish: "madako", months: [6, 7, 8, 9], add: { method: "タコエギ", catchDifficulty: "easy", source: "ツリスポ釣果週報（6週、最新 chouka-shuho-osaka-sennan-2026-09-week1）" } },
    { fish: "saba", months: [8, 9], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-osaka-sennan-2026-09-week4）" } },
  ],
  "kishiwada-old-port": [
    { fish: "kurodai", months: [3, 4, 5] }, // 掲載 4-11月、週報3週
  ],
  "kobe-airport-gogan": [
    { fish: "buri", months: [10, 11], add: { method: "のませ釣り", catchDifficulty: "hard", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-akashi-kobe-2026-12-week1）" } },
    { fish: "sawara", months: [10, 11], add: { method: "ショアジギング", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-11-week4）" } },
    { fish: "aji", months: [10, 11, 12] }, // 掲載 5-11月、週報4週
  ],
  "kojima-port-osaka": [
    { fish: "mejina", months: [5, 8], add: { method: "ウキ釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-osaka-sennan-2026-08-week2）" } },
    { fish: "tachiuo", months: [8, 11], add: { method: "テンヤ", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-osaka-sennan-2026-11-week2）" } },
  ],
  "kushimoto-fishing-port": [
    { fish: "aoriika", months: [6, 12] }, // 掲載 3-6月、週報2週
  ],
  "kushimoto-ko-add5": [
    { fish: "aoriika", months: [3, 5, 9] }, // 掲載 9-12月、週報4週
  ],
  "minabe-sakai-gyokou": [
    { fish: "kamasu", months: [11, 12], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-nanki-shirahama-2026-12-week2）" } },
    { fish: "mejina", months: [7, 8, 10], add: { method: "フカセ釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-nanki-shirahama-2026-10-week3）" } },
    { fish: "aji", months: [5, 8, 11, 12] }, // 掲載 5-11月、週報4週
    { fish: "aoriika", months: [5, 9, 10, 11, 12] }, // 掲載 3-6月、週報5週
  ],
  "minami-ashiyahama": [
    { fish: "buri", months: [11, 12], add: { method: "のませ釣り", catchDifficulty: "hard", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "mejina", months: [11, 12], add: { method: "フカセ釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "sawara", months: [11, 12], add: { method: "のませ釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-12-week2）" } },
    { fish: "kurodai", months: [11, 12] }, // 掲載 3-11月、週報3週
  ],
  "nanki-shirahama-port": [
    { fish: "aoriika", months: [4, 6] }, // 掲載 9-12月、週報3週
  ],
  "osaka-nanko-fishing-park": [
    { fish: "sawara", months: [10], add: { method: "ショアジギング", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-osaka-sennan-2026-10-week3）" } },
    { fish: "kasago", months: [6, 8, 9] }, // 掲載 10-4月、週報3週
    { fish: "mejina", months: [6, 8] }, // 掲載 10-5月、週報2週
    { fish: "saba", months: [6, 8, 9, 10] }, // 掲載 7-10月、週報6週
  ],
  "sennan-rinku-fishing": [
    { fish: "aji", months: [4, 7, 8] }, // 掲載 5-11月、週報4週
  ],
  "sennan-tarui": [
    { fish: "kisu", months: [6, 7], add: { method: "投げ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-osaka-sennan-2026-07-week4）" } },
  ],
  "shiomi-wharf": [
    { fish: "saba", months: [3, 5, 10], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-osaka-sennan-2026-11-week1）" } },
  ],
  "shirahama-seto-gyoko": [
    { fish: "aoriika", months: [3, 5] }, // 掲載 9-11月、週報2週
  ],
  "shirasugi-gyoko": [
    { fish: "sawara", months: [3], add: { method: "ショアジギング", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-tango-maizuru-2026-03-week2）" } },
    { fish: "tachiuo", months: [3], add: { method: "ワインド", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-tango-maizuru-2026-03-week2）" } },
  ],
  "sukematsu-wharf": [
    { fish: "aji", months: [11, 12] }, // 掲載 5-11月、週報2週
    { fish: "saba", months: [3, 11, 12] }, // 掲載 6-10月、週報4週
  ],
  "suma-kaigan-k8": [
    { fish: "kobudai", months: [11], add: { method: "カブセ釣り", catchDifficulty: "hard", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-12-week1）" } },
    { fish: "kurodai", months: [10, 11], add: { method: "カブセ釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-12-week1）" } },
    { fish: "aji", months: [5, 6, 8, 11], add: { method: "遠投サビキ", catchDifficulty: "easy", source: "ツリスポ釣果週報（4週、最新 chouka-shuho-akashi-kobe-2026-11-week4）" } },
    { fish: "kisu", months: [6, 11] }, // 掲載 5-10月、週報2週
  ],
  "suma-umizuri-koen-ato": [
    { fish: "aji", months: [4, 7, 8], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（5週、最新 chouka-shuho-akashi-kobe-2026-08-week3）" } },
    { fish: "saba", months: [4, 7, 8], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（4週、最新 chouka-shuho-akashi-kobe-2026-08-week3）" } },
    { fish: "kobudai", months: [3], add: { method: "落とし込み", catchDifficulty: "hard", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-03-week4）" } },
    { fish: "madai", months: [3], add: { method: "落とし込み", catchDifficulty: "hard", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-akashi-kobe-2026-03-week4）" } },
    { fish: "sayori", months: [3, 4], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-akashi-kobe-2026-04-week4）" } },
    { fish: "kurodai", months: [3, 4, 7] }, // 掲載 4-11月、週報5週
  ],
  "susami-gyoko-detail": [
    { fish: "aoriika", months: [5, 9, 11] }, // 掲載 4-6月、週報3週
  ],
  "susami-port": [
    { fish: "isaki", months: [3, 5], add: { method: "電気ウキ釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-nanki-shirahama-2026-06-week1）" } },
    { fish: "mejina", months: [3, 5] }, // 掲載 10-4月、週報2週
  ],
  "tanabe-gyoko": [
    { fish: "aoriika", months: [3, 11] }, // 掲載 9-12月、週報2週
  ],
  "tanabe-tenjinzaki": [
    { fish: "aji", months: [5, 12], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-nanki-shirahama-2026-12-week2）" } },
    { fish: "aoriika", months: [5, 9, 10, 11, 12] }, // 掲載 3-6月、週報8週
    { fish: "mejina", months: [6, 7, 11, 12] }, // 掲載 10-5月、週報4週
  ],
  "tarumi-gyoko": [
    { fish: "kasago", months: [4, 9] }, // 掲載 10-4月、週報2週
  ],
  "tottopark-kojima": [
    { fish: "kawahagi", months: [9, 11, 12], add: { method: "胴突き仕掛け", catchDifficulty: "medium", source: "ツリスポ釣果週報（3週、最新 chouka-shuho-osaka-sennan-2026-12-week2）" } },
    { fish: "hirame", months: [3, 7], add: { method: "のませ釣り", catchDifficulty: "hard", source: "ツリスポ釣果週報（2週、最新 chouka-shuho-osaka-sennan-2026-07-week3）" } },
    { fish: "saba", months: [3, 4, 6, 7, 8, 10, 11], add: { method: "サビキ釣り", catchDifficulty: "easy", source: "ツリスポ釣果週報（10週、最新 chouka-shuho-osaka-sennan-2026-12-week1）" } },
    { fish: "tachiuo", months: [7, 8, 9, 10, 11], add: { method: "ウキ釣り", catchDifficulty: "medium", source: "ツリスポ釣果週報（9週、最新 chouka-shuho-osaka-sennan-2026-12-week1）" } },
    { fish: "aji", months: [3, 4, 6, 7, 8, 9, 10, 11, 12] }, // 掲載 6-11月、週報15週
    { fish: "aoriika", months: [7, 9, 10, 11] }, // 掲載 4-6月、週報6週
    { fish: "buri", months: [3, 7, 8, 9, 10, 11] }, // 掲載 9-1月、週報8週
    { fish: "kurodai", months: [11, 12] }, // 掲載 4-11月、週報2週
    { fish: "mejina", months: [7, 10, 11, 12] }, // 掲載 10-5月、週報8週
  ],
};
