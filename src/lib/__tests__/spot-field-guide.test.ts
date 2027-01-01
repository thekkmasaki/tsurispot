import { describe, expect, it } from "vitest";
import { spotFieldGuides } from "@/lib/data/spot-field-guides";
import { getSpotBySlug } from "@/lib/data/spots";
import { buildGuideTitle, fieldPointLabel, getSpotFieldGuide, mergeGuideFaqs } from "@/lib/spot-field-guide";
import { generateImprovedFAQs } from "@/lib/utils/spot-content-generator";

const guides = Object.entries(spotFieldGuides);

describe("現地ガイドのデータ", () => {
  it.each(guides)("%s: 釣り場が実在し、出典・確認日・場所ごとの可否がそろっている", (slug, g) => {
    expect(getSpotBySlug(slug)).toBeDefined();
    expect(g.confirmedAt).toMatch(/^20\d{2}-\d{2}-\d{2}$/);
    expect(g.summary.length).toBeGreaterThan(50);
    expect(g.points.length).toBeGreaterThanOrEqual(3);
    expect(g.sourceUrls.length).toBeGreaterThanOrEqual(3);
    expect(new Set(g.sourceUrls).size).toBe(g.sourceUrls.length);
    for (const url of g.sourceUrls) {
      expect(url).toMatch(/^https?:\/\//);
      expect(url).not.toMatch(/fishcast|tsurispot/);
    }
    for (const f of g.faqs) expect(f.question).toMatch(/？$/);
  });

  it.each(guides)("%s: 釣果は日付の分かるものだけで、新しい順に並ぶ", (_slug, g) => {
    const months = g.catches.map((c) => c.month);
    for (const m of months) {
      expect(m).toMatch(/^20\d{2}-(0[1-9]|1[0-2])$/);
      expect(m <= g.confirmedAt.slice(0, 7)).toBe(true);
    }
    expect([...months].sort().reverse()).toEqual(months);
  });

  it("「釣り場の案内あり」は、管理者や自治体の案内で確かめた場所だけに付ける", () => {
    for (const [slug, g] of guides) {
      for (const p of g.points) if (p.status === "ok") expect(p.official, `${slug} ${p.name}`).toBe(true);
    }
  });

  it("禁止の場所があるガイドの釣り場には、禁止の登録か、近くの同じ名前の釣り場の案内がある", () => {
    for (const [slug, g] of guides) {
      if (slug === "jogashima6") continue; // 城ヶ島岸壁の登録を same-name-bans.ts が案内する
      if (g.points.some((p) => p.status === "banned")) expect(getSpotBySlug(slug)!.fishingBan, slug).toBeDefined();
    }
  });
});

describe("題名", () => {
  it("名前から始まり、確かめた月が入り、60文字に収まる", () => {
    expect(buildGuideTitle(getSpotBySlug("numazu-port")!)).toBe("沼津港の釣り・釣果｜釣りができる場所と禁止の場所【2027年1月確認】");
    expect(buildGuideTitle(getSpotBySlug("manase-gyoko")!)).toBe("真名瀬漁港で釣りはできる？立入禁止の場所と駐車場【2027年1月確認】");
    for (const [slug] of guides) {
      const spot = getSpotBySlug(slug)!;
      const title = buildGuideTitle(spot)!;
      expect(title.startsWith(spot.name), slug).toBe(true);
      expect(title.length, slug).toBeLessThanOrEqual(60);
    }
    expect(buildGuideTitle({ slug: "no-such-spot", name: "x", catchableFish: [] })).toBeNull();
  });
});

describe("可否の札", () => {
  it("公式で確かめていない禁止・制限には「未確認情報」と付ける", () => {
    expect(fieldPointLabel({ status: "banned", official: true })).toBe("立入・釣り禁止");
    expect(fieldPointLabel({ status: "banned", official: false })).toBe("立入・釣り禁止（未確認情報）");
    expect(fieldPointLabel({ status: "unknown", official: true })).toBe("公式の案内は未確認");
  });
});

describe("よくある質問への合流", () => {
  it("ガイドのない釣り場は変えない", () => {
    const auto = [{ question: "A？", answer: "a" }];
    expect(mergeGuideFaqs({ slug: "no-such-spot", catchableFish: [] }, auto)).toBe(auto);
  });

  it("「釣り禁止ですか？」が2つ並ばず、質問が重ならない", () => {
    for (const [slug] of guides) {
      const spot = getSpotBySlug(slug)!;
      const faqs = mergeGuideFaqs(spot, generateImprovedFAQs(spot));
      const qs = faqs.map((f) => f.question);
      expect(qs.filter((q) => q.includes("は釣り禁止ですか")).length, slug).toBeLessThanOrEqual(1);
      expect(new Set(qs).size, slug).toBe(qs.length);
    }
  });

  it("真名瀬漁港: 釣れる魚を登録せず、立入禁止を先に伝える", () => {
    const spot = getSpotBySlug("manase-gyoko")!;
    expect(spot.catchableFish).toEqual([]);
    expect(spot.fishingBan?.scope).toBe("partial");
    expect(getSpotFieldGuide("manase-gyoko")?.summary).toContain("立入禁止");
    expect(mergeGuideFaqs(spot, generateImprovedFAQs(spot)).some((f) => f.question.includes("初心者"))).toBe(false);
  });
});
