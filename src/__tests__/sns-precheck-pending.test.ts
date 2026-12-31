import { describe, it, expect } from "vitest";
import { hashRows, pendingApprovals } from "../../scripts/sns/ranking-reel/lib.mjs";

const a = (date: string, slot: string, extra = {}) => ({ date, slot, pref: "kanagawa", fish: "mejina", ...extra });

describe("リールの事前チェック: 承認済みで未投稿の枠", () => {
  it("HGETALL の並びを読み、壊れた行は捨てる", () => {
    expect(hashRows(["2026-12-30-pm", '{"date":"2026-12-30"}', "x", "{壊れた"])).toEqual({ "2026-12-30-pm": { date: "2026-12-30" } });
    expect(hashRows(null)).toEqual({});
  });

  it("今日の夜の未投稿だけを数え、投稿済み・過去・予定の範囲は数えない", () => {
    const approved = [a("2026-12-31", "am"), a("2026-12-30", "pm"), a("2026-12-30", "am"), a("2026-12-28", "pm")];
    const ledger = [{ date: "2026-12-30", slot: "am", ok: true }];
    expect(pendingApprovals(approved, ledger, "2026-12-30", "2026-12-31")).toEqual([a("2026-12-30", "pm")]);
  });

  it("投稿しない枠も返し、古い順に並べる", () => {
    const approved = [a("2026-12-30", "pm"), a("2026-12-30", "am", { skip: true })];
    expect(pendingApprovals(approved, [], "2026-12-30", "2026-12-31").map((e: { slot: string }) => e.slot)).toEqual(["am", "pm"]);
  });
});
