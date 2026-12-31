/** インスタの成績のまとめ: 朝と夜の分け方・中央値・フォロワーの増減 */
import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { buildReport, median, slotOf } from "../../scripts/sns/insights/report.mjs";

const now = Date.parse("2027-01-14T03:00:00Z");
const reel = (at: string, id: string, extra = {}) => ({ id, at, permalink: `https://www.instagram.com/reel/${id}/`, likes: 10, comments: 0, ...extra });

describe("インスタの成績のまとめ", () => {
  it("中央値と朝夜の判定", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([1, 2])).toBe(1.5);
    expect(median([undefined as unknown as number])).toBeNull();
    expect(slotOf("2027-01-07T22:32:00Z")).toBe("am");
    expect(slotOf("2027-01-08T10:58:00Z")).toBe("pm");
  });

  it("投稿から2日〜9日の分だけを、朝・新しい型・今までの型に分ける", () => {
    const text = buildReport({
      now,
      reels: [
        reel("2027-01-07T22:32:00Z", "am1", { views: 100 }),
        reel("2027-01-08T10:58:00Z", "tip1", { views: 900, saved: 4 }),
        reel("2027-01-09T10:58:00Z", "pm1", { views: 50 }),
        reel("2027-01-13T10:58:00Z", "tooNew", { views: 99999 }),
        reel("2026-12-20T10:58:00Z", "tooOld", { views: 99999 }),
      ],
      tips: { "https://www.instagram.com/reel/tip1/": "mebaru-night" },
      followers: [{ date: "2027-01-07", count: 100 }, { date: "2027-01-14", count: 112 }],
    });
    expect(text).toContain("フォロワー 112人（7日前から +12人）");
    expect(text).toContain("■ 朝（釣り場リール） 1本: 再生 100");
    expect(text).toContain("■ 夜（釣りの「なぜ」） 1本: 再生 900・保存 4");
    expect(text).toContain("台本 mebaru-night");
    expect(text).not.toContain("99999");
  });

  it("対象が無くても落ちない", () => {
    expect(buildReport({ reels: [], now })).toContain("対象のリールがありません");
  });

  it("実行ログに人数や成績を出さない（公開リポジトリ）", () => {
    const run = fs.readFileSync(path.resolve(__dirname, "../../scripts/sns/insights/run.mjs"), "utf8");
    for (const line of run.split("\n").filter((l) => l.includes("console.log"))) expect(line).not.toMatch(/\$\{(me|reels|followers)/);
  });
});
