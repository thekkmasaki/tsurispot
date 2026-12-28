import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import generated from "@/lib/data/generated/last-confirmed-catch.json";
import { formatConfirmedMonth, getLastConfirmedMonths, weeklyRowFishNames } from "@/lib/data/last-confirmed-catch";
import {
  LAST_CONFIRMED_OFF_PATH_REGEX,
  LAST_CONFIRMED_ON_PATH_REGEX,
  showsLastConfirmed,
} from "@/lib/last-confirmed-ab";
import { isSpotLayoutB } from "@/lib/spot-layout-ab";
import type { CatchableFish } from "@/types";

const fish = (slug: string, name: string) => ({ fish: { slug, name } }) as unknown as CatchableFish;
const row = (cell: string, week: string) => ({ fish: cell, articleHref: `/blog/chouka-shuho-akashi-kobe-${week}` });

describe("getLastConfirmedMonths", () => {
  it("生成データに無い魚は返さない（ページでは「目安」になる）", () => {
    expect(getLastConfirmedMonths("no-such-spot", [fish("aji", "アジ")]).size).toBe(0);
  });
  it("直近の週報にこの釣り場の行があれば、その月に進む", () => {
    const got = getLastConfirmedMonths("no-such-spot", [fish("aji", "アジ"), fish("saba", "サバ")], [
      row("タチウオ・アジ（15cm）", "2027-01-week2"),
      row("アジ", "2026-12-week4"),
    ]);
    expect(got.get("aji")).toBe("2027-01");
    expect(got.has("saba")).toBe(false);
  });
  it("「シマアジ」を「アジ」と数えない", () => {
    expect(weeklyRowFishNames("シマアジ・メジナ")).toEqual(["シマアジ", "メジナ"]);
    expect(getLastConfirmedMonths("x", [fish("aji", "アジ")], [row("シマアジ", "2026-12-week4")]).size).toBe(0);
  });
  it("月の書き方", () => {
    expect(formatConfirmedMonth("2026-07")).toBe("2026年7月");
  });
});

describe("generated/last-confirmed-catch.json", () => {
  it("月は YYYY-MM で、作った日より先の月が無い", () => {
    for (const months of Object.values(generated.months) as Record<string, string>[]) {
      for (const m of Object.values(months)) {
        expect(m).toMatch(/^20\d{2}-(0[1-9]|1[0-2])$/);
        expect(m <= generated.builtOn.slice(0, 7)).toBe(true);
      }
    }
  });
  it("全面釣り禁止の釣り場では、データが残っていても何も出ない", () => {
    for (const spot of fishingSpots.filter((s) => s.fishingBan?.scope === "full")) {
      expect(getLastConfirmedMonths(spot.slug, spot.catchableFish).size).toBe(0);
    }
  });
});

describe("last-confirmed-ab（表示の比較）", () => {
  it("off / all は全ページ同じ、half は GA4 用の正規表現と一致する", () => {
    const on = new RegExp(LAST_CONFIRMED_ON_PATH_REGEX);
    const off = new RegExp(LAST_CONFIRMED_OFF_PATH_REGEX);
    for (const { slug } of fishingSpots) {
      expect(showsLastConfirmed(slug, "off")).toBe(false);
      expect(showsLastConfirmed(slug, "all")).toBe(true);
      expect(on.test(`/spots/${slug}`)).toBe(showsLastConfirmed(slug, "half"));
      expect(off.test(`/spots/${slug}`)).toBe(!showsLastConfirmed(slug, "half"));
    }
  });
  it("レイアウトの比較と重ならない（どちらの群にも新レイアウトが半々に入る）", () => {
    const groups = [true, false].map((v) => fishingSpots.filter((s) => showsLastConfirmed(s.slug, "half") === v));
    for (const g of groups) {
      expect(g.length / fishingSpots.length).toBeGreaterThan(0.45);
      const b = g.filter((s) => isSpotLayoutB(s.slug)).length / g.length;
      expect(b).toBeGreaterThan(0.47);
      expect(b).toBeLessThan(0.55);
    }
  });
});
