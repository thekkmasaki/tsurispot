import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SatelliteAnalysisSection } from "@/components/patent/satellite-analysis-section";
import { SpotEeatFooter } from "@/components/spots/spot-eeat-footer";

/**
 * 2026-12-25: 解析したのは数か所なのに、3,800ページ超の「情報の根拠」に「衛星画像による解析」と出ていた。
 * structureTypes（釣り場の種類から当てはめた値）の有無で判定していたのが原因。
 */
const base = {
  spotName: "テスト港",
  spotSlug: "test-port",
  prefecture: "兵庫県",
  hasPublicRules: false,
  catchReportCount: 0,
};

describe("SpotEeatFooter（情報の根拠）", () => {
  it("解析していない釣り場では、衛星・航空写真の解析を根拠に挙げない", () => {
    const { container } = render(<SpotEeatFooter {...base} hasAerialAnalysis={false} />);
    expect(container.textContent).not.toMatch(/衛星|航空写真|解析/);
  });

  it("実際に解析した釣り場では、推定であることを添えて挙げる", () => {
    render(<SpotEeatFooter {...base} hasAerialAnalysis />);
    expect(screen.getByText("航空写真のAI解析による構造物の推定")).toBeTruthy();
  });

  it("座標を現地で測ったとは書かない", () => {
    const { container } = render(<SpotEeatFooter {...base} hasAerialAnalysis={false} />);
    expect(container.textContent).not.toMatch(/GPS|実測/);
    expect(container.textContent).toContain("実際の場所とずれることがあります");
  });
});

describe("SatelliteAnalysisSection の見出し", () => {
  const props = { structureTypes: ["seawall" as const], spotName: "テスト港", spotType: "port" };

  it("解析していない釣り場には衛星の絵文字を出さない", () => {
    const { container } = render(<SatelliteAnalysisSection {...props} />);
    expect(container.textContent).not.toContain("\u{1F6F0}");
    expect(container.textContent).toContain("この釣り場個別の画像解析は行っていません");
  });

  it("解析した釣り場には出す", () => {
    const { container } = render(<SatelliteAnalysisSection {...props} isAnalyzed />);
    expect(container.textContent).toContain("\u{1F6F0}");
  });
});
