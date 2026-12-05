import { describe, it, expect } from "vitest";
import {
  classifyQueryIntent,
  fitCtrModel,
  predictCtr,
  pageExpectedCtr,
  positionBucket,
  DEFAULT_CTR_MODEL,
  PRIOR_INTENT_RATIO,
} from "../../../../scripts/metrics/lib/expected-ctr.mjs";
import { expectedCtr } from "../../../../scripts/metrics/lib/classify-url.mjs";

describe("classifyQueryIntent", () => {
  it.each([
    ["上州屋 横浜", "shop"],
    ["釣具店 近く", "shop"],
    ["若洲海浜公園 釣り禁止", "rule"],
    ["大黒海づり施設 釣果", "catch"],
    ["12月 釣り 関東", "month"],
    ["千葉 釣り 穴場", "ranking"],
    ["福岡 アジング", "method"],
    ["サビキ 仕掛け", "method"],
    ["アオリイカ 時期", "research"],
    ["城ヶ島", "place"],
    ["潮岬 釣り", "place"],
  ])("%s → %s", (query, intent) => {
    expect(classifyQueryIntent(query)).toBe(intent);
  });

  it("全角・半角の違いを吸収する", () => {
    expect(classifyQueryIntent("１２月 釣り")).toBe("month");
  });
});

describe("positionBucket", () => {
  it("順位帯の境界で切り替わる", () => {
    expect(positionBucket(1)).toBe(0);
    expect(positionBucket(1.6)).toBe(1);
    expect(positionBucket(10.4)).toBe(5);
    expect(positionBucket(10.6)).toBe(6);
    expect(positionBucket(25)).toBe(8);
  });
});

describe("fitCtrModel / predictCtr", () => {
  it("データがなければ事前比で予測する", () => {
    expect(predictCtr(DEFAULT_CTR_MODEL, 5, "shop")).toBeCloseTo(expectedCtr(5) * PRIOR_INTENT_RATIO.shop, 5);
    expect(predictCtr(null, 5, "福岡 アジング")).toBeCloseTo(expectedCtr(5) * PRIOR_INTENT_RATIO.method, 5);
  });

  it("同じ順位でも釣具店の検索は釣り方の検索より期待CTRが低い", () => {
    expect(predictCtr(DEFAULT_CTR_MODEL, 8, "上州屋 横浜")).toBeLessThan(predictCtr(DEFAULT_CTR_MODEL, 8, "横浜 サビキ") / 5);
  });

  it("データが多い組み合わせは実績に寄り、少ない組み合わせは事前比に残る", () => {
    // 地名のみ・5位で、固定カーブ6.5%に対して実績3.25%（比0.5）のデータを大量に与える
    const rows = Array.from({ length: 200 }, () => ({ query: "城ヶ島", position: 5, impressions: 1000, clicks: 32.5 }));
    const model = fitCtrModel(rows);
    expect(model.intents.place.buckets[positionBucket(5)]).toBeCloseTo(0.5, 2);
    expect(model.intents.method.ratio).toBeCloseTo(PRIOR_INTENT_RATIO.method, 5);
  });

  it("表示回数や順位が欠けた行は無視する", () => {
    const model = fitCtrModel([
      { query: "城ヶ島", position: 0, impressions: 100, clicks: 50 },
      { query: "城ヶ島", position: 3, impressions: 0, clicks: 0 },
    ]);
    expect(model.clicks).toBe(0);
  });
});

describe("pageExpectedCtr", () => {
  it("見えているクエリを表示回数で加重し、伏せられた残りは全体比で見積もる", () => {
    const page = { position: 6, impressions: 1000 };
    const rows = [{ query: "上州屋 横浜", position: 6, impressions: 600 }];
    const expected =
      (600 * predictCtr(DEFAULT_CTR_MODEL, 6, "shop") + 400 * expectedCtr(6) * DEFAULT_CTR_MODEL.global) / 1000;
    expect(pageExpectedCtr(DEFAULT_CTR_MODEL, page, rows)).toBeCloseTo(expected, 5);
  });

  it("クエリ行がなければページ順位×全体比", () => {
    expect(pageExpectedCtr(DEFAULT_CTR_MODEL, { position: 10, impressions: 300 })).toBeCloseTo(
      expectedCtr(10) * DEFAULT_CTR_MODEL.global,
      5,
    );
  });
});
