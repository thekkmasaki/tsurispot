import { describe, it, expect } from "vitest";
import { FISHING_METHODS } from "../fishing-methods";
import { METHOD_GEAR_IDS, getMethodGear } from "../method-gear";

describe("釣り方ごとの道具", () => {
  it.each(FISHING_METHODS.map((m) => [m.name, m] as const))("%s に、重複のない4つの道具が出る", (_name, method) => {
    const gear = getMethodGear(method.slug);
    expect(gear).toHaveLength(4);
    expect(new Set(gear.map((p) => p.id)).size).toBe(4);
  });

  it("登録した釣り方は、すべて実在する釣り方", () => {
    const slugs = FISHING_METHODS.map((m) => m.slug);
    Object.keys(METHOD_GEAR_IDS).forEach((slug) => expect(slugs).toContain(slug));
  });

  it("別の釣り方の専用品や、季節限定・地域限定の商品が混ざらない", () => {
    FISHING_METHODS.forEach((method) => {
      getMethodGear(method.slug).forEach((p) => {
        const label = `${method.name}: ${p.name}`;
        const fits =
          p.methodKeywords.length === 0 ||
          p.methodKeywords.some((k) => method.methods.some((m) => m.includes(k)));
        expect(fits, label).toBe(true);
        expect(p.seasons, label).toContain("all");
        expect(p.prefectures, label).toBeUndefined();
      });
    });
  });

  it("大きさの合わない竿・リール・おもりを、その釣り方に出さない", () => {
    const ids = (slug: string) => getMethodGear(slug).map((p) => p.id);
    ["jigging", "entou-kago"].forEach((slug) => {
      expect(ids(slug)).not.toContain("af-reel-shimano");
      expect(ids(slug)).not.toContain("af-rod-shimano");
    });
    ["float-fishing", "anazuri", "ajing"].forEach((slug) => expect(ids(slug)).not.toContain("af-sinker"));
  });

  it("登録のない釣り方では何も出ない", () => {
    expect(getMethodGear("unknown")).toEqual([]);
  });
});
