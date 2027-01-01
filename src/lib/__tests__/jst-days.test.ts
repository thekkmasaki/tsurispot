import { describe, expect, it } from "vitest";
import { next14Days, nowHourJST, weekdayOf } from "@/lib/weather/jst-days";

describe("日本時間の日付", () => {
  it("時刻は日本時間で数える", () => {
    expect(nowHourJST(new Date("2026-12-31T15:00:00Z"))).toBe(0);
    expect(nowHourJST(new Date("2026-12-31T23:59:00Z"))).toBe(8);
  });

  it("月と年をまたいで14日分を並べる", () => {
    const days = next14Days("2026-12-25");
    expect(days).toHaveLength(14);
    expect(days[6]).toBe("2026-12-31");
    expect(days[7]).toBe("2027-01-01");
    expect(days[13]).toBe("2027-01-07");
    expect(weekdayOf("2027-01-01")).toBe(5);
  });
});
