import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SpotFishSections } from "@/components/spots/spot-fish-sections";
import { SubSpotsSection } from "@/components/spots/sub-spots-section";
import { fishingSpots, getSpotBySlug } from "@/lib/data/spots";
import { buildFishEntries } from "@/lib/spot-fish-entries";
import { findSubSpots } from "@/lib/sub-spots";

const text = (html: string) => html.replace(/<[^>]+>/g, "");
const fishHtml = (slug: string) => {
  const s = getSpotBySlug(slug)!;
  return renderToStaticMarkup(createElement(SpotFishSections, { spotSlug: slug, spotName: s.name, entries: buildFishEntries(s.catchableFish, []), lastConfirmed: null }));
};

describe("魚ごとの欄の表示", () => {
  it("「沼津港のアジ」の見出しと、直接開ける id がある", () => {
    const html = fishHtml("numazu-port");
    expect(html).toContain('id="fish-aji"');
    expect(text(html)).toContain("沼津港のアジ");
    expect(text(html)).toMatch(/時期は[^。]+、釣り方は[^。]+です。/);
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
    const html = renderToStaticMarkup(createElement(SubSpotsSection, { spotName: parent.name, subSpots: subs }));
    const banned = subs.find((s) => s.fishingBan?.scope === "full")!;
    const row = text(html.split("<li").find((r) => r.includes(`/spots/${banned.slug}"`))!);
    expect(row).toMatch(/禁止/);
    expect(row).not.toContain("釣れる魚");
  });
});
