import { describe, it, expect } from "vitest";
import { getParkingAmenityDescription, getParkingBadgeText, getParkingFaqAnswer } from "../parking-guide-card";

describe("駐車場の料金がわからないとき", () => {
  const unknown = [
    "駐車場あり（料金は公式サイトに記載なし）",
    "須磨浦公園駐車場（223台）を利用（料金は公式サイトに記載なし）",
    "200台（福祉車両専用5台）。料金は公式サイトに記載なし。現地で確認してください",
  ];

  it.each(unknown)("「無料」と言い切らない: %s", (detail) => {
    for (const text of [
      getParkingBadgeText(true, detail),
      getParkingAmenityDescription(true, detail),
      getParkingFaqAnswer("テスト釣り場", true, detail),
    ]) {
      expect(text).not.toContain("無料");
    }
    expect(getParkingBadgeText(true, detail)).toContain("料金は要確認");
  });

  it("料金がわかっている書き方は今までどおり", () => {
    expect(getParkingBadgeText(true, "無料（30台）")).toBe("駐車場（無料・30台）");
    expect(getParkingBadgeText(true, "有料（1日500円）")).toBe("駐車場（有料）");
    expect(getParkingBadgeText(true, "海開きの期間中と土日祝は1,000円")).toBe("駐車場（有料）");
  });
});
