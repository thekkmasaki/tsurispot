import { describe, expect, it } from "vitest";
import { dueTripPlan, isReportableTripDate, withoutPlan, withPlan, type TripPlan } from "@/lib/trip-plans";

const plan = (date: string, slug = "a"): TripPlan => ({ slug, name: "テスト港", date });

describe("dueTripPlan", () => {
  it("行く日の当日と、先の予定は聞かない", () => {
    expect(dueTripPlan([plan("2027-01-01"), plan("2027-01-03")], "2027-01-01")).toBeNull();
  });
  it("翌日から7日のあいだだけ聞く", () => {
    expect(dueTripPlan([plan("2026-12-31")], "2027-01-01")).toEqual(plan("2026-12-31"));
    expect(dueTripPlan([plan("2026-12-25")], "2027-01-01")).not.toBeNull();
    expect(dueTripPlan([plan("2026-12-24")], "2027-01-01")).toBeNull();
  });
  it("いくつもあるときは、いちばん新しい日を聞く", () => {
    expect(dueTripPlan([plan("2026-12-28"), plan("2026-12-31", "b"), plan("2026-12-30")], "2027-01-01")?.slug).toBe("b");
  });
});

describe("予定の出し入れ", () => {
  it("同じ釣り場・同じ日は1つだけ持ち、取り消すと消える", () => {
    const one = withPlan(withPlan([], plan("2027-01-02")), plan("2027-01-02"));
    expect(one).toHaveLength(1);
    expect(withoutPlan(one, "a", "2027-01-02")).toEqual([]);
    expect(withoutPlan(one, "a", "2027-01-03")).toHaveLength(1);
  });
});

describe("isReportableTripDate", () => {
  it("今日から7日前までだけ受け取る", () => {
    expect(isReportableTripDate("2027-01-01", "2027-01-01")).toBe(true);
    expect(isReportableTripDate("2026-12-25", "2027-01-01")).toBe(true);
    expect(isReportableTripDate("2026-12-24", "2027-01-01")).toBe(false);
    expect(isReportableTripDate("2027-01-02", "2027-01-01")).toBe(false);
    expect(isReportableTripDate("2027-1-1", "2027-01-01")).toBe(false);
  });
});
