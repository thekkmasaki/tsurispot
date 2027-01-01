import { describe, expect, it } from "vitest";
import seed from "@/lib/data/spot-public-catches.json";
import { getSpotBySlug } from "@/lib/data/spots";
import { buildPublicCatchTitle } from "@/lib/seo/striking-spot-heading";
import { buildSpotMetaDescription } from "@/lib/seo/meta-description";
import { buildSpotCatchSummary } from "@/lib/spot-catch-summary";
import {
  canShowPublicCatches,
  formatPublicCatchDate,
  normalizePublicCatches,
  pickNewerPublicCatches,
  validatePublicCatches,
  type PublicCatchRow,
  type SpotPublicCatches,
} from "@/lib/spot-public-catches";
import { TITLE_MAX } from "@/lib/utils/seo";

const NOW = new Date("2027-01-08T12:00:00+09:00");
const row = (over: Partial<PublicCatchRow> = {}): PublicCatchRow => ({
  date: "2027-01-05",
  place: "敦賀新港",
  fish: "サゴシ",
  sourceName: "上州屋 新敦賀店の釣り情報",
  sourceUrl: "https://www.johshuya.co.jp/",
  ...over,
});
const data = (rows: PublicCatchRow[], checkedAt = "2027-01-08"): SpotPublicCatches => ({ checkedAt, rows });

describe("リポジトリの控え", () => {
  it.each(Object.entries(seed as Record<string, SpotPublicCatches>))("%s は点検を通り、全面禁止でない実在の釣り場", (slug, value) => {
    expect(validatePublicCatches(value, NOW)).toEqual([]);
    const spot = getSpotBySlug(slug);
    expect(spot).toBeDefined();
    expect(canShowPublicCatches(spot!)).toBe(true);
  });
});

describe("validatePublicCatches", () => {
  it("正しい形と、釣果が無い週を通す", () => {
    expect(validatePublicCatches(data([row()]), NOW)).toEqual([]);
    expect(validatePublicCatches(data([]), NOW)).toEqual([]);
  });

  it.each<[string, unknown]>([
    ["形が違う", { rows: [] }],
    ["未来の確認日", data([], "2027-01-09")],
    ["実在しない日付", data([row({ date: "2027-02-30" })])],
    ["確認日より後の釣果", data([row({ date: "2027-01-08" })], "2027-01-07")],
    ["出典の名前が無い", data([row({ sourceName: "" })])],
    ["http の出典", data([row({ sourceUrl: "http://example.com/" })])],
    ["規約で断っている出典", data([row({ sourceUrl: "https://www.ishiguro-gr.com/enjoy/" })])],
    ["競合の出典", data([row({ sourceUrl: "https://fishcast.jp/spots/x" })])],
    ["船の釣果", data([row({ method: "船釣り" })])],
    ["重複", data([row(), row()])],
    ["件数が多すぎる", data(Array.from({ length: 13 }, (_, i) => row({ fish: `魚${i}` })))],
  ])("%sものは止める", (_, value) => {
    expect(validatePublicCatches(value, NOW).length).toBeGreaterThan(0);
  });

  it("「船」の付く地名は止めない", () => {
    expect(validatePublicCatches(data([row({ place: "船橋港親水公園" })]), NOW)).toEqual([]);
  });
});

describe("保存と表示", () => {
  it("新しい順に並べ、知らない項目は捨てる", () => {
    const messy = { ...row({ date: "2027-01-01" }), memo: "x" } as PublicCatchRow;
    const out = normalizePublicCatches(data([messy, row()]));
    expect(out.rows.map((r) => r.date)).toEqual(["2027-01-05", "2027-01-01"]);
    expect(out.rows[1]).not.toHaveProperty("memo");
  });

  it("控えと保存分は、確認日の新しいほうを使う", () => {
    const old = data([], "2027-01-01");
    const next = data([row()], "2027-01-08");
    expect(pickNewerPublicCatches(old, next)).toBe(next);
    expect(pickNewerPublicCatches(next, old)).toBe(next);
    expect(pickNewerPublicCatches(old, null)).toBe(old);
  });

  it("古い釣果には年を付ける", () => {
    expect(formatPublicCatchDate("2026-12-31", "2027-01-08")).toBe("12/31");
    expect(formatPublicCatchDate("2026-08-17", "2027-01-08")).toBe("2026/8/17");
  });
});

describe("題名と説明文", () => {
  const spot = getSpotBySlug("tsuruga-shinko-fukui")!;

  it("直近の釣果と一部禁止の両方を題名と説明文に出す", () => {
    const latest = buildSpotCatchSummary({ ugc: [], weekly: [], publicRows: [row(), row({ date: "2026-10-01" })] }, NOW);
    expect(latest).toMatchObject({ count: 1, publicCount: 1, latestDate: "2027-01-05" });
    const title = buildPublicCatchTitle(spot, latest)!;
    expect(title).toBe("敦賀新港の最新釣果【1/5・1件】サゴシ｜一部区域が釣り禁止");
    expect(title.length).toBeLessThanOrEqual(TITLE_MAX);
    expect(buildSpotMetaDescription(spot, { latestCatch: latest })).toContain("禁止");
  });

  it("古い釣果だけなら「最新釣果」とうたわない", () => {
    const latest = buildSpotCatchSummary({ ugc: [], weekly: [], publicRows: [row({ date: "2026-10-01" })] }, NOW);
    expect(latest).toBeNull();
    expect(buildPublicCatchTitle(spot, null)).toBeNull();
  });
});
