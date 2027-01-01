import type { FishingSpot } from "@/types";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

/**
 * 釣り禁止の採点表（questions.json の200問）でデータを採点する。
 * 答えは公式資料だけで決めてあり、ツリスポのデータから作っていない。作り方と読み方は README.md。
 */
export type BanAnswer = "banned" | "partial" | "allowed";
export type BanPrediction = "banned" | "partial" | "none";

export interface BanQuestion {
  slug: string;
  name: string;
  pref: string;
  type: string;
  /** banned=全体が禁止 / partial=一部の区域・時期が禁止 / allowed=公式が釣りを認めている */
  answer: BanAnswer;
  /** 禁止の種類。manager=管理者が決めた禁止 / security=国際船の岸壁の立入制限 / fishery=漁業規則の採捕禁止（allowed には無い） */
  reason?: "manager" | "security" | "fishery";
  officialPlace: string;
  authority: string;
  sourceUrl: string;
  quote: string;
  sourceDate: string | null;
  checkedAt: string;
  /** agreed=答えを伏せた2人目も同じ判定 / adjudicated=割れたので理由を付けて決めた / second-read=2人目が答えを見て確認 / single=1人だけ */
  review: "agreed" | "adjudicated" | "second-read" | "single";
  note?: string;
}

export interface BanScore {
  /** 採点できた数（掲載が無くなった問題は除く） */
  graded: number;
  unresolved: string[];
  restricted: number;
  allowed: number;
  /** 見逃し: 公式に禁止・一部禁止なのに、禁止の情報が何も出ない */
  missed: BanQuestion[];
  /** 軽すぎ: 全面禁止なのに一部禁止としか出ない（見逃しには数えない） */
  understated: BanQuestion[];
  /** 誤禁止: 公式に釣りができる場所を、全面禁止と出している */
  falseBan: BanQuestion[];
  missRate: number;
  falseBanRate: number;
}

const RESTRICTED = (q: BanQuestion) => q.answer !== "allowed";

/** 釣り場ページと check_fishing_rules が出す禁止情報を、採点用の3値にする（釣り方だけの制限は禁止に数えない） */
export function predictFromSpot(spot: Pick<FishingSpot, "fishingBan" | "rules">): BanPrediction {
  switch (getSpotRestrictionSummary(spot)?.level) {
    case "ban-full":
      return "banned";
    case "ban-partial":
    case "area":
      return "partial";
    default:
      return "none";
  }
}

/** predict は掲載が無い（slug が解決できない）とき undefined を返す */
export function scoreBanBenchmark(
  questions: BanQuestion[],
  predict: (slug: string) => BanPrediction | undefined,
): BanScore {
  const s: BanScore = {
    graded: 0, unresolved: [], restricted: 0, allowed: 0,
    missed: [], understated: [], falseBan: [], missRate: 0, falseBanRate: 0,
  };
  for (const q of questions) {
    const p = predict(q.slug);
    if (p === undefined) {
      s.unresolved.push(q.slug);
      continue;
    }
    s.graded++;
    if (RESTRICTED(q)) {
      s.restricted++;
      if (p === "none") s.missed.push(q);
      else if (q.answer === "banned" && p === "partial") s.understated.push(q);
    } else {
      s.allowed++;
      if (p === "banned") s.falseBan.push(q);
    }
  }
  s.missRate = s.restricted ? s.missed.length / s.restricted : 0;
  s.falseBanRate = s.allowed ? s.falseBan.length / s.allowed : 0;
  return s;
}

/** 割合の95%信頼区間（Wilson）。問題数が少ないので、点の上下が誤差かどうかを見るために使う */
export function wilson95(k: number, n: number): [number, number] {
  if (n === 0) return [0, 1];
  const z = 1.96;
  const p = k / n;
  const d = 1 + (z * z) / n;
  const c = p + (z * z) / (2 * n);
  const h = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return [Math.max(0, (c - h) / d), Math.min(1, (c + h) / d)];
}

/** 点数の要約（CI の結果画面・ログ・スクリプトで共通） */
export function formatBanScore(title: string, questions: BanQuestion[], s: BanScore): string {
  const gone = new Set(s.unresolved);
  const missed = new Set(s.missed);
  const row = (label: string, pick: (q: BanQuestion) => boolean) => {
    const target = questions.filter((q) => RESTRICTED(q) && !gone.has(q.slug) && pick(q));
    return line(label, target.filter((q) => missed.has(q)).length, target.length);
  };
  const line = (label: string, k: number, n: number) => {
    const [lo, hi] = wilson95(k, n);
    const pct = (x: number) => (x * 100).toFixed(0);
    return `| ${label} | ${k}/${n} | ${n ? ((k / n) * 100).toFixed(1) : "-"}% | ${pct(lo)}〜${pct(hi)}% |`;
  };
  return [
    `### ${title}`,
    "",
    "| 項目 | 件数 | 割合 | 95%の幅 |",
    "|---|---|---|---|",
    row("禁止の見逃し（全体）", () => true),
    row("　うち全面禁止", (q) => q.answer === "banned"),
    row("　うち一部禁止", (q) => q.answer === "partial"),
    row("　うち管理者が決めた禁止", (q) => q.reason === "manager"),
    row("　うち保安の立入制限（国際船の岸壁）", (q) => q.reason === "security"),
    row("　うち漁業規則の採捕禁止", (q) => q.reason === "fishery"),
    line("釣れる場所を誤って全面禁止", s.falseBan.length, s.allowed),
    "",
    `採点 ${s.graded}問（掲載なし ${s.unresolved.length}問）、全面禁止を一部禁止と表示 ${s.understated.length}問`,
  ].join("\n");
}
