import { appendFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { banQuestions, banQuestions2701, predictLive, resolveBenchmarkSpot } from "@/lib/ban-benchmark/live";
import { formatBanScore, scoreBanBenchmark, type BanQuestion } from "@/lib/ban-benchmark/score";
import knownMisses from "@/lib/ban-benchmark/known-misses.json";
import { checkFishingRules } from "@/lib/mcp/tools/rules";

/**
 * 釣り禁止の採点表（公式資料で答えを決めた200問）。データを変えるたびに点を出し、悪くなったら止める。
 * master では deploy.yml もこのテストを走らせるので、落ちると本番への反映も止まる。
 *
 * 止める条件は「前より悪くなったこと」だけにしてある（改善では落ちない）。
 * 見逃しが最初から5%を大きく超えているため、いきなり5%で止めると何も公開できなくなる。
 */
const score = scoreBanBenchmark(banQuestions, predictLive);
const label = (q: BanQuestion) => `${q.slug}（${q.pref} ${q.name}）: ${q.quote} ${q.sourceUrl}`;

describe("釣り禁止の採点表", () => {
  it("点数を出す", () => {
    const report = formatBanScore("釣り禁止の採点表（サイトのデータ）", banQuestions, score);
    console.log(report);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${report}\n`);
    expect(score.graded + score.unresolved.length).toBe(banQuestions.length);
  });

  it("前は出ていた禁止情報が消えていない", () => {
    const known = new Set<string>(knownMisses);
    const fresh = score.missed.filter((q) => !known.has(q.slug)).map(label);
    expect(
      fresh,
      "公式に禁止・一部禁止の釣り場から禁止情報が消えた。解除されたのなら出典を確かめて questions.json の答えを直す",
    ).toEqual([]);
  });

  it("公式に釣りができる場所を全面禁止にしていない", () => {
    expect(
      score.falseBan.map(label),
      "本当に禁止に変わったのなら、出典を確かめて questions.json の答えを直す",
    ).toEqual([]);
  });

  it("問題の釣り場が大きく減っていない（減ると点数が当てにならない）", () => {
    expect(score.unresolved.length, score.unresolved.join(", ")).toBeLessThanOrEqual(10);
  });

  it("AI向けの check_fishing_rules は、サイトで禁止と出る問題を「登録なし」と答えない", () => {
    const missed = new Set(score.missed);
    for (const q of banQuestions) {
      if (q.answer === "allowed" || missed.has(q)) continue;
      const slug = resolveBenchmarkSpot(q.slug)?.slug;
      if (!slug) continue;
      let r: ReturnType<typeof checkFishingRules>;
      try {
        r = checkFishingRules({ slug });
      } catch {
        continue; // 転送表の不整合で引けない釣り場（README「見つかった別の問題」）
      }
      if (!("spot" in r)) throw new Error("spot mode expected");
      expect(r.restriction?.summary, label(q)).not.toMatch(/登録された禁止・制限情報はありません/);
    }
  });
});

describe("釣り禁止の採点表（2027年1月の99問）", () => {
  const s = scoreBanBenchmark(banQuestions2701, predictLive);

  it("禁止情報が消えていない・釣れる場所を全面禁止にしていない", () => {
    const report = formatBanScore("釣り禁止の採点表（2027年1月の99問）", banQuestions2701, s);
    console.log(report);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${report}\n`);
    expect(s.missed.map(label), "解除されたのなら、出典を確かめて questions-2027-01.json の答えを直す").toEqual([]);
    expect(s.falseBan.map(label), "本当に禁止に変わったのなら、出典を確かめて答えを直す").toEqual([]);
    expect(s.unresolved.length, s.unresolved.join(", ")).toBeLessThanOrEqual(5);
  });

  it("前の200問と重ならず、出典・原文・確認日がそろっている", () => {
    const old = new Set(banQuestions.map((q) => q.slug));
    expect(new Set(banQuestions2701.map((q) => q.slug)).size).toBe(banQuestions2701.length);
    for (const q of banQuestions2701) {
      expect(old.has(q.slug), q.slug).toBe(false);
      expect(q.sourceUrl, q.slug).toMatch(/^https?:\/\//);
      expect(q.quote.length, q.slug).toBeGreaterThan(3);
      expect(q.checkedAt, q.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

describe("採点表そのもの", () => {
  it("200問あり、slug の重複がなく、出典・原文・確認日がそろっている", () => {
    expect(banQuestions.length).toBeGreaterThanOrEqual(200);
    expect(new Set(banQuestions.map((q) => q.slug)).size).toBe(banQuestions.length);
    for (const q of banQuestions) {
      expect(q.sourceUrl, q.slug).toMatch(/^https?:\/\//);
      expect(q.quote.length, q.slug).toBeGreaterThan(3);
      expect(q.quote.length, `${q.slug}: 引用は120字まで`).toBeLessThanOrEqual(120);
      expect(q.checkedAt, q.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(q.reason !== undefined, `${q.slug}: 禁止の問題だけ reason を付ける`).toBe(q.answer !== "allowed");
    }
  });

  it("採点の計算: 見逃し・軽すぎ・誤禁止・掲載なしを分けて数える", () => {
    const q = (slug: string, answer: BanQuestion["answer"]) => ({ ...banQuestions[0], slug, answer });
    const s = scoreBanBenchmark(
      [q("a", "banned"), q("b", "banned"), q("c", "partial"), q("d", "allowed"), q("e", "allowed"), q("f", "banned")],
      (slug) => ({ a: "none", b: "partial", c: "banned", d: "banned", e: "partial" } as const)[slug as "a"],
    );
    expect(s.missed.map((x) => x.slug)).toEqual(["a"]);
    expect(s.understated.map((x) => x.slug)).toEqual(["b"]);
    expect(s.falseBan.map((x) => x.slug)).toEqual(["d"]);
    expect(s.unresolved).toEqual(["f"]);
    expect(s.missRate).toBeCloseTo(1 / 3);
    expect(s.falseBanRate).toBeCloseTo(1 / 2);
  });
});
