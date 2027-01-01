import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SpotFieldGuideSection } from "@/components/spots/spot-field-guide-section";
import { spotFieldGuides } from "@/lib/data/spot-field-guides";
import { getSpotBySlug } from "@/lib/data/spots";

const text = (html: string) => html.replace(/<[^>]+>/g, "");
const render = (slug: string) =>
  renderToStaticMarkup(createElement(SpotFieldGuideSection, { spotName: getSpotBySlug(slug)!.name, guide: spotFieldGuides[slug] }));

describe("現地ガイドの表示", () => {
  it.each(Object.keys(spotFieldGuides))("%s: 場所ごとの可否と出典の件数が出る", (slug) => {
    const html = render(slug);
    const t = text(html);
    expect(t).toContain("場所ごとの可否");
    expect(t).toContain(`出典${spotFieldGuides[slug].sourceUrls.length}件を見る`);
    expect(t).toContain("2027年1月1日に確認");
  });

  it("釣果のない釣り場では、釣果の見出しを出さない", () => {
    expect(text(render("manase-gyoko"))).not.toContain("日付つきの釣果");
    expect(text(render("numazu-port"))).toContain("沼津港の日付つきの釣果");
  });
});
