import { describe, expect, it } from "vitest";
import {
  bannedSpots,
  buildPrefectureBanCsv,
  getLatestConfirmedAt,
  getPrefectureBanCounts,
  getRecentlyConfirmedBans,
} from "@/lib/data/national-bans";
import { fishingSpots } from "@/lib/data/spots";

describe("全国の釣り禁止の集計", () => {
  const counts = getPrefectureBanCounts();
  const sum = (f: (c: (typeof counts)[number]) => number) => counts.reduce((n, c) => n + f(c), 0);

  it("県別の合計が、禁止の登録がある釣り場の数と一致する", () => {
    expect(counts).toHaveLength(47);
    expect(sum((c) => c.full + c.partial)).toBe(fishingSpots.filter((s) => s.fishingBan).length);
    expect(sum((c) => c.spots)).toBe(fishingSpots.length);
    expect(sum((c) => c.unofficial)).toBe(bannedSpots.filter((s) => s.unofficial).length);
  });

  it("最近確認した順に並ぶ", () => {
    const recent = getRecentlyConfirmedBans(30);
    expect(recent).toHaveLength(30);
    expect(recent[0].confirmedAt).toBe(getLatestConfirmedAt());
    for (let i = 1; i < recent.length; i++) {
      expect(recent[i].confirmedAt <= recent[i - 1].confirmedAt).toBe(true);
    }
  });

  it("CSV は47都道府県と見出しだけで、釣り場ごとの中身を含まない", () => {
    const lines = buildPrefectureBanCsv().trim().split("\r\n");
    expect(lines).toHaveLength(48);
    for (const line of lines) expect(line.split(",")).toHaveLength(5);
  });
});
