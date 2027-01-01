import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SpotFishSections } from "@/components/spots/spot-fish-sections";
import { SubSpotsSection } from "@/components/spots/sub-spots-section";
import { fishingSpots, getSpotBySlug } from "@/lib/data/spots";
import { splitFishByRecord } from "@/lib/spot-fish-records";
import { findSubSpots } from "@/lib/sub-spots";

const text = (html: string) => html.replace(/<[^>]+>/g, "");
const fishHtml = (slug: string) => {
  const s = getSpotBySlug(slug)!;
  return renderToStaticMarkup(createElement(SpotFishSections, { spotSlug: slug, spotName: s.name, entries: splitFishByRecord(s).entries }));
};

describe("魚ごとの欄の表示", () => {
  it("「沼津港のアジ」の見出しと、直接開ける id がある", () => {
    const html = fishHtml("numazu-port");
    expect(html).toContain('id="fish-aji"');
    expect(text(html)).toContain("沼津港のアジ");
    expect(text(html)).toMatch(/時期の目安は[^。]+、釣り方は[^。]+です。/);
    expect(text(html)).toMatch(/この釣り場で釣果の記録があるのは[0-9月・]+で、いちばん新しい記録は20\d{2}年\d{1,2}月です。/);
  });

  it("釣果の記録がない魚と、全面釣り禁止・管理釣り場には欄を付けない", () => {
    let withEntries = 0;
    for (const s of fishingSpots) {
      const { entries, rest } = splitFishByRecord(s);
      expect(entries.flatMap((e) => e.rows).length + rest.length, s.slug).toBe(s.catchableFish.length);
      if (s.isManagedPond || s.fishingBan?.scope === "full") expect(entries, s.slug).toEqual([]);
      for (const e of entries) {
        expect(e.latestMonth, `${s.slug} ${e.slug}`).toMatch(/^20\d{2}-(0[1-9]|1[0-2])$/);
        expect(e.recordedMonths, `${s.slug} ${e.slug}`).toContain(Number(e.latestMonth.slice(5)));
      }
      if (entries.length > 0) withEntries++;
    }
    expect(withEntries).toBeGreaterThan(1000);
    expect(withEntries).toBeLessThan(2500);
  });

  it("釣り方が空の釣り場で、文が途切れない", () => {
    const blank = fishingSpots.filter((s) => s.catchableFish.some((cf) => !cf.method));
    expect(blank.length).toBeGreaterThan(0);
    for (const s of blank) expect(text(fishHtml(s.slug)), s.slug).not.toContain("釣り方はです");
  });
});

describe("港の中の堤防・岸壁の一覧の表示", () => {
  it("立入禁止の堤防には禁止と書き、釣れる魚を出さない", () => {
    const parent = fishingSpots.find((s) => s.name === "小樽港")!;
    const subs = findSubSpots(parent, fishingSpots);
    const html = renderToStaticMarkup(createElement(SubSpotsSection, { spotName: parent.name, subSpots: subs, recordedFish: new Map(subs.map((s) => [s.slug, ["アジ"]])) }));
    const banned = subs.find((s) => s.fishingBan?.scope === "full")!;
    const row = text(html.split("<li").find((r) => r.includes(`/spots/${banned.slug}"`))!);
    expect(row).toMatch(/禁止/);
    expect(row).not.toContain("釣果の記録がある魚");
  });
});
