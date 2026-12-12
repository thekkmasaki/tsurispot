import { describe, it, expect } from "vitest";
import { buildFishNameIndex } from "../fish-names";
import { buildWeeklyEvidence, evidenceMonth, isBoatRow, type WeeklyRawReport, type WeeklyRawRow } from "../weekly-evidence";
import { fishSpecies } from "../../data/fish";

const fishIndex = buildFishNameIndex(fishSpecies);
const category = new Map(fishSpecies.map((f) => [f.slug, f.category]));

const row = (over: Partial<WeeklyRawRow>): WeeklyRawRow => ({
  spot: "テスト港",
  spotSlug: "test-port",
  fish: "アジ",
  size: "",
  method: "サビキ",
  heat: 3,
  ...over,
});
const report = (week: string, publishedAt: string, rows: WeeklyRawRow[]): WeeklyRawReport => ({
  slug: `chouka-shuho-test-${week}`,
  title: "",
  publishedAt,
  week,
  area: "test",
  period: null,
  rows,
});
const build = (reports: WeeklyRawReport[]) =>
  buildWeeklyEvidence(reports, {
    fishIndex,
    resolveSpot: (slug) =>
      slug === "test-port" || slug === "old-port"
        ? { slug: "test-port", isSea: true }
        : slug === "test-lake"
          ? { slug: "test-lake", isSea: false }
          : null,
    fishCategory: (slug) => category.get(slug),
  });

describe("isBoatRow（船・沖の釣果の行）", () => {
  it("釣り方で判定する", () => {
    for (const method of ["船釣り", "ジギング・タイラバ", "カセ釣り", "かかり釣り", "ティップランエギング", "ライトジギング", "ゼロテン直結・イカメタル（船）"]) {
      expect(isBoatRow({ spot: "テスト港", method }), method).toBe(true);
    }
  });

  it("岸からの釣り方は船にしない", () => {
    for (const method of ["フカセ", "ウキフカセ・サビキ", "ショアジギング", "ライトショアジギング＋ジグサビキ", "タイラバの足元落とし込み", "テンヤ・ワインド"]) {
      expect(isBoatRow({ spot: "テスト港", method }), method).toBe(false);
    }
  });

  it("スポット表記で判定する", () => {
    for (const spot of ["明石港（ボート）", "すさみ・磯（岩元渡船）", "石巻沖（牡鹿半島小網倉漁港発・おおとく丸）", "みなべ・堺の沖磯", "日置漁港周辺の沖（遊漁船・補足）"]) {
      expect(isBoatRow({ spot, method: "" }), spot).toBe(true);
    }
    for (const spot of ["岸和田一文字（沖の北）", "初島（熱海沖・離島）", "豊浜釣り桟橋（豊浜漁港）"]) {
      expect(isBoatRow({ spot, method: "" }), spot).toBe(false);
    }
  });
});

describe("evidenceMonth", () => {
  it("公開日の3日前の月にする", () => {
    expect(evidenceMonth("2026-12-02")).toBe(11);
    expect(evidenceMonth("2026-12-09")).toBe(12);
    expect(evidenceMonth("2026-01-02")).toBe(12);
    expect(evidenceMonth(null)).toBeNull();
  });
});

describe("buildWeeklyEvidence", () => {
  it("スポット×魚種ごとに、月・週報の本数・最新の週報をまとめる", () => {
    const e = build([
      report("2026-06-week2", "2026-06-10", [row({ fish: "豆アジ・サバ" })]),
      report("2026-07-week1", "2026-07-08", [row({ fish: "アジ" }), row({ fish: "アジ（良型）" })]),
    ]);
    expect(e.spots["test-port"]).toEqual({
      aji: { months: [6, 7], weeks: 2, last: "chouka-shuho-test-2026-07-week1" },
      saba: { months: [6], weeks: 1, last: "chouka-shuho-test-2026-06-week2" },
    });
    expect(e.stats).toMatchObject({ reports: 2, rows: 3, linkedRows: 3, usedRows: 3, spots: 1, pairs: 2, from: "2026-06-week2", to: "2026-07-week1" });
  });

  it("リンクの無い行・船の行・公開されていないスポットの行は使わない", () => {
    const e = build([
      report("2026-06-week2", "2026-06-10", [
        row({ spotSlug: null, spot: "テスト沖" }),
        row({ method: "船釣り", fish: "マダイ" }),
        row({ spotSlug: "gone-port", fish: "キス" }),
      ]),
    ]);
    expect(e.spots).toEqual({});
    expect(e.stats).toMatchObject({ linkedRows: 2, boatRows: 1, unknownSpotRows: 1, usedRows: 0 });
  });

  it("統合前の slug は統合先のスポットにまとめる", () => {
    const e = build([report("2026-06-week2", "2026-06-10", [row({ spotSlug: "old-port", fish: "キス" })])]);
    expect(Object.keys(e.spots)).toEqual(["test-port"]);
  });

  it("海の釣り場の行の淡水魚は除く（タナゴはウミタナゴに読み替える）", () => {
    const e = build([
      report("2026-06-week2", "2026-06-10", [row({ fish: "ウナギ・タナゴ" }), row({ spotSlug: "test-lake", fish: "ワカサギ" })]),
    ]);
    expect(Object.keys(e.spots["test-port"])).toEqual(["umitanago"]);
    expect(Object.keys(e.spots["test-lake"])).toEqual(["wakasagi"]);
  });

  it("マスタに無い魚は unmatched に数える", () => {
    const e = build([report("2026-06-week2", "2026-06-10", [row({ fish: "サッパ・アジ" }), row({ fish: "サッパ" })])]);
    expect(e.unmatched).toEqual({ サッパ: 2 });
  });
});
