import { describe, expect, it } from "vitest";
import { getTitleYearJst } from "../title-year";

describe("getTitleYearJst", () => {
  it("日本時間の年を返す", () => {
    expect(getTitleYearJst(new Date("2026-12-05T01:00:00Z"))).toBe(2026);
  });

  it("UTC では大晦日でも、日本時間で元日なら翌年を返す", () => {
    // 2026-12-31 15:00 UTC = 2027-01-01 0:00 JST
    expect(getTitleYearJst(new Date("2026-12-31T15:00:00Z"))).toBe(2027);
  });

  it("日本時間で大晦日のうちは当年のまま", () => {
    // 2026-12-31 14:59 UTC = 2026-12-31 23:59 JST
    expect(getTitleYearJst(new Date("2026-12-31T14:59:00Z"))).toBe(2026);
  });
});
