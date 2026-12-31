import { describe, it, expect } from "vitest";
import { getParkingAmenityDescription, getParkingBadgeText, getParkingFaqAnswer } from "../parking-guide-card";
import { fishingSpots } from "@/lib/data/spots";

describe("駐車場の料金がわからないとき", () => {
  const unknown = [
    "駐車場あり（料金は公式サイトに記載なし）",
    "須磨浦公園駐車場（223台）を利用（料金は公式サイトに記載なし）",
    "200台（福祉車両専用5台）。料金は公式サイトに記載なし。現地で確認してください",
    "港内に駐車場あり",
    "港周辺に駐車スペースあり（夏季は混雑）",
    undefined,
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

  it("時期で変わる料金を条件付きと出す（有料から始まる書き方は有料）", () => {
    expect(getParkingBadgeText(true, "有料駐車場あり（夏季1,000円、他季無料）")).toBe("駐車場（有料）");
    expect(getParkingBadgeText(true, "浜辺近くに有料駐車場（夏季1,000円、他季無料）")).toBe("駐車場（条件付き無料）");
    expect(getParkingBadgeText(true, "町営駐車場あり（無料〜500円）")).toBe("駐車場（条件付き無料）");
    expect(getParkingBadgeText(true, "御社下無料駐車場（海水浴シーズンは有料）")).toBe("駐車場（条件付き無料）");
  });

  it("掲載データで、料金に触れていない駐車場を1か所も「無料」と出さない", () => {
    const wrong = fishingSpots.filter(
      (s) =>
        s.hasParking &&
        !s.parkingGuide &&
        !/無料/.test(s.parkingDetail ?? "") &&
        /無料/.test(getParkingBadgeText(true, s.parkingDetail)),
    );
    expect(wrong.map((s) => s.slug)).toEqual([]);
  });
});
