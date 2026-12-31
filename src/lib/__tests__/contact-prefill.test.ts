import { describe, expect, it } from "vitest";
import { getContactPrefill } from "@/lib/contact-prefill";

const get = (q: string) => getContactPrefill(new URLSearchParams(q));

describe("getContactPrefill", () => {
  it("釣り場ページの「誤りを報告する」から来たら、種別とページのURLを入れる", () => {
    const r = get("category=spot-correction&spot=hayama-kou");
    expect(r.category).toBe("spot-correction");
    expect(r.message).toContain("https://tsurispot.com/spots/hayama-kou");
  });
  it("施設の方の窓口から来たら、専用の種別と記入欄を入れる", () => {
    const r = get("from=facility&spot=hayama-kou");
    expect(r.category).toBe("facility-update");
    expect(r.message).toContain("/spots/hayama-kou");
    expect(r.message).toContain("ご担当者名");
  });
  it("slug の形をしていない値は本文に入れない", () => {
    expect(get("category=spot-correction&spot=https://evil.example/").message).toBeUndefined();
    expect(get("from=facility&spot=%3Cscript%3E").message).not.toContain("script");
  });
  it("今までの導線はそのまま動く", () => {
    expect(get("from=partner")).toEqual({ category: "partner" });
    expect(get("from=spot-request&q=真名瀬").message).toContain("真名瀬");
    expect(get("")).toEqual({});
  });
});
