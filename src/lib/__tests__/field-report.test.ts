import { describe, expect, it } from "vitest";
import { acceptedFieldReportKinds, allowedFieldReportKinds, summarizeFieldReports, summarizeTrips, type FieldReport } from "@/lib/field-report";
import type { FishingBan } from "@/types";

const ban = (scope: FishingBan["scope"]): FishingBan => ({
  scope,
  reason: "テスト",
  sourceUrls: [],
  confirmedAt: "2026-12-01",
});

describe("allowedFieldReportKinds", () => {
  it("全面釣り禁止では、釣行と駐車の報告を受け付けない", () => {
    expect(acceptedFieldReportKinds({ fishingBan: ban("full") })).toEqual(["ban_sign"]);
    expect(allowedFieldReportKinds({ fishingBan: ban("full") })).toEqual(["ban_sign"]);
  });
  it("一部禁止と通常の釣り場は4つとも受け付ける", () => {
    expect(allowedFieldReportKinds({ fishingBan: ban("partial") })).toHaveLength(4);
    expect(allowedFieldReportKinds({})).toEqual(["caught", "no_catch", "ban_sign", "parking_ok"]);
  });
  it("管理釣り場では禁止の看板の報告を受け付けない", () => {
    expect(allowedFieldReportKinds({ isManagedPond: true })).toEqual(["caught", "no_catch", "parking_ok"]);
  });
  it("控えに残った古いページの「釣りができた」は、ボタンには出さず受け付ける", () => {
    expect(allowedFieldReportKinds({})).not.toContain("fishable");
    expect(acceptedFieldReportKinds({})).toContain("fishable");
  });
});

describe("summarizeFieldReports", () => {
  const all = acceptedFieldReportKinds({});
  const r = (kind: FieldReport["kind"], date: string): FieldReport => ({ kind, date });

  it("件数と最新日を種類ごとに出す", () => {
    expect(summarizeFieldReports([r("fishable", "2026-12-01"), r("fishable", "2026-12-30")], "2026-12-31", all)).toEqual([
      { kind: "fishable", count: 2, latest: "2026-12-30" },
    ]);
  });
  it("禁止の看板は2件そろうまで出さない", () => {
    expect(summarizeFieldReports([r("ban_sign", "2026-12-30")], "2026-12-31", all)).toEqual([]);
    expect(
      summarizeFieldReports([r("ban_sign", "2026-12-30"), r("ban_sign", "2026-12-29")], "2026-12-31", all),
    ).toEqual([{ kind: "ban_sign", count: 2, latest: "2026-12-30" }]);
  });
  it("90日より古い報告は数えない", () => {
    expect(summarizeFieldReports([r("fishable", "2026-10-02")], "2026-12-31", all)).toHaveLength(1);
    expect(summarizeFieldReports([r("fishable", "2026-10-01")], "2026-12-31", all)).toEqual([]);
  });
  it("あとから全面禁止になった釣り場では、前の「釣りができた」を出さない", () => {
    const kinds = allowedFieldReportKinds({ fishingBan: ban("full") });
    expect(summarizeFieldReports([r("fishable", "2026-12-30")], "2026-12-31", kinds)).toEqual([]);
  });
});

describe("summarizeTrips", () => {
  const all = acceptedFieldReportKinds({});
  const r = (kind: FieldReport["kind"], date: string): FieldReport => ({ kind, date });

  it("釣れなかった日も、古い「釣りができた」も1回の釣行として数える", () => {
    expect(
      summarizeTrips([r("caught", "2026-12-30"), r("no_catch", "2027-01-01"), r("fishable", "2026-12-31"), r("parking_ok", "2027-01-01")], "2027-01-01", all),
    ).toEqual({ total: 3, caught: 1, noCatch: 1, latest: "2027-01-01" });
  });
  it("釣行の報告がなければ何も出さない", () => {
    expect(summarizeTrips([r("parking_ok", "2027-01-01")], "2027-01-01", all)).toBeNull();
  });
  it("全面釣り禁止になった釣り場では、前の釣行を出さない", () => {
    expect(summarizeTrips([r("caught", "2026-12-30")], "2027-01-01", acceptedFieldReportKinds({ fishingBan: ban("full") }))).toBeNull();
  });
});
