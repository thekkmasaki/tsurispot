import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { isPrefectureChumBanned, usesChum, withoutPrefectureChumText } from "@/lib/data/prefecture-chum-ban";
import {
  buildSeasonTable,
  generateImprovedFAQs,
  generateSeasonDetail,
  generateSpotSummary,
  generateSpotTips,
  generateTimeAdvice,
} from "@/lib/utils/spot-content-generator";

// 2026-12-25 点検: 波崎新港などで、県の「まき餌は原則禁止」の警告と並んでサビキ釣りを勧めていた件の再発防止
const banned = fishingSpots.filter((s) => isPrefectureChumBanned(s) && s.fishingBan?.scope !== "full");

describe("県のまき餌規制と釣り方", () => {
  it("茨城県の海の釣り場が対象になる（波崎新港・五浦海岸磯）", () => {
    const slugs = banned.map((s) => s.slug);
    expect(slugs).toContain("hasaki-shinkou");
    expect(slugs).toContain("itsura-kaigan-iso-a11");
    // 県全体の規制で対象になるのは茨城県だけ。ほかは場所全体でまき餌禁止と登録した釣り場
    expect(banned.filter((s) => !s.fishingLimit?.forbidden?.includes("chum")).every((s) => s.region.prefecture === "茨城県")).toBe(true);
  });

  it("県が認めた鹿島港魚釣園と、川・湖は対象にしない", () => {
    const park = fishingSpots.find((s) => s.slug === "kashima-port-fishing-park")!;
    expect(isPrefectureChumBanned(park)).toBe(false);
    expect(park.catchableFish.some((cf) => usesChum(cf.method))).toBe(true);
    expect(banned.some((s) => ["river", "lake", "pond"].includes(s.spotType))).toBe(false);
  });

  it("釣れる魚と装備ガイドに、まき餌を使う釣り方が残っていない", () => {
    const offenders = banned.filter(
      (s) => s.catchableFish.some((cf) => usesChum(cf.method)) || s.gearGuides?.some((g) => usesChum(g.method)),
    );
    expect(offenders.map((s) => s.slug)).toEqual([]);
  });

  it("魚は消さずに釣り方だけを直す", () => {
    const spot = fishingSpots.find((s) => s.slug === "hasaki-shinkou")!;
    const method = (fish: string) => spot.catchableFish.find((cf) => cf.fish.name === fish)?.method;
    expect(method("アジ")).toBe("アジング");
    expect(method("サバ")).toBe("ルアー");
  });

  it("本文・FAQ・コツ・時間帯・季節・まとめの文が、まき餌を使う釣りを勧めない", () => {
    const RECOMMENDS = /サビキ|フカセ|カゴ釣り|コマセ|アミエビ/;
    const offenders = banned.flatMap((s) =>
      [s.description, ...generateImprovedFAQs(s).map((f) => f.answer), ...generateSpotTips(s), generateTimeAdvice(s),
        ...buildSeasonTable(s).map((r) => r.advice), ...generateSeasonDetail(s).map((d) => d.advice), ...Object.values(generateSpotSummary(s))]
        .flatMap((text) => text.split("。"))
        .filter((t) => RECOMMENDS.test(t) && !/ジグサビキ|禁止|できません|行えません/.test(t))
        .map((t) => `${s.slug}: ${t}`),
    );
    expect(offenders).toEqual([]);
  });

  it("規制のない県の文は変えない", () => {
    const other = fishingSpots.find((s) => s.region.prefecture === "千葉県" && s.spotType === "port")!;
    const text = "ハリスは1〜1.5号がよい。コマセは少量ずつ撒いて群れを留める";
    expect(withoutPrefectureChumText(other, text)).toBe(text);
  });
});
