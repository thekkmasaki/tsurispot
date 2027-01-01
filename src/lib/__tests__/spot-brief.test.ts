import { describe, expect, it } from "vitest";
import { toSpotBrief } from "@/lib/spot-brief";
import type { AreaWeather, WeatherBlock } from "@/lib/weather/area-weather";

const spot = { slug: "a", name: "A港", region: { prefecture: "兵庫県" } };
const block = (hour: number, windMin: number): WeatherBlock => ({ hour, weather: "晴れ", windDirection: "北西", windMin, windMax: windMin + 3, temp: 8 });
const day = (date: string, blocks: WeatherBlock[]) => ({ date, weather: "晴れ 時々 くもり", wind: null, wave: null, pop: null, tempMin: null, tempMax: null, blocks });
const weather: AreaWeather = {
  areaName: "兵庫県南部", tempPoint: null, publisher: "神戸地方気象台", reportedAt: "2027-01-01T17:00:00+09:00",
  days: [day("2026-12-31", [block(21, 9)]), day("2027-01-01", [block(18, 3), block(21, 6)]), day("2027-01-02", [block(0, 0)]), day("2027-01-03", [])],
};

describe("toSpotBrief", () => {
  it("今日と明日の、一番強い時間帯の風だけを載せる", () => {
    const b = toSpotBrief(spot, null, null, weather, "2027-01-01");
    expect(b.forecast).toEqual({
      areaName: "兵庫県南部",
      days: [
        { date: "2027-01-01", weather: "晴れ 時々 くもり", wind: "21〜24時 北西 6〜9m/s" },
        { date: "2027-01-02", weather: "晴れ 時々 くもり", wind: "0〜3時 北西 0〜3m/s" },
      ],
    });
  });

  it("読めなかったもの・登録の無いものは null のまま返す", () => {
    expect(toSpotBrief(spot, null, null, null, "2027-01-01")).toEqual({
      slug: "a", name: "A港", prefecture: "兵庫県", catches: null, restriction: null, forecast: null,
    });
  });

  it("釣りができることを先に伝える見出しは、その印ごと渡す", () => {
    const b = toSpotBrief(spot, null, { level: "ban-partial", label: "釣り可・柵の中は立入禁止", open: true, sourceUrls: [] }, null, "2027-01-01");
    expect(b.restriction).toEqual({ label: "釣り可・柵の中は立入禁止", full: false, open: true });
  });

  it("全面禁止かどうかと確認日を渡す", () => {
    const b = toSpotBrief(spot, null, { level: "ban-full", label: "釣り禁止", sourceUrls: [], confirmedAt: "2026-12-31" }, null, "2027-01-01");
    expect(b.restriction).toEqual({ label: "釣り禁止", full: true, confirmedAt: "2026-12-31" });
  });
});
