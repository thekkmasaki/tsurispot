import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contactHref, getContactPrefill, readContactParams } from "@/lib/contact-prefill";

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

describe("contactHref / readContactParams", () => {
  const open = (href: string) => {
    const u = new URL(href, "https://tsurispot.com");
    return { url: u, prefill: getContactPrefill(readContactParams(u.search, u.hash)) };
  };
  it("どの釣り場から来ても、# より前は /contact の1つだけになる", () => {
    for (const href of [
      contactHref({ category: "spot-correction", spot: "hayama-kou" }),
      contactHref({ from: "facility", spot: "misaki-kou" }),
    ]) {
      const { url } = open(href);
      expect(url.pathname + url.search).toBe("/contact");
    }
  });
  it("# の後ろから、種別と釣り場と検索語を引き継ぐ", () => {
    const spot = open(contactHref({ category: "spot-correction", spot: "hayama-kou" })).prefill;
    expect(spot.category).toBe("spot-correction");
    expect(spot.message).toContain("/spots/hayama-kou");
    expect(open(contactHref({ from: "facility", spot: "hayama-kou" })).prefill.category).toBe("facility-update");
    expect(open(contactHref({ from: "spot-request", q: "真名瀬 & 芝崎#1" })).prefill.message).toContain("真名瀬 & 芝崎#1");
  });
  it("? の形の古いリンクも動く。ほかの # が付いていても邪魔されない", () => {
    expect(open("/contact?category=spot-correction&spot=hayama-kou").prefill.message).toContain("hayama-kou");
    expect(open("/contact?from=partner#top").prefill).toEqual({ category: "partner" });
    expect(open("/contact").prefill).toEqual({});
  });
  it("釣り場ごとの /contact?… を張るリンクが、コードに残っていない", () => {
    const files = (readdirSync("src", { recursive: true }) as string[]).filter(
      (f) => /\.tsx?$/.test(f) && !f.includes("__tests__"),
    );
    const hits = files.filter((f) => /href=.*\/contact\?/.test(readFileSync(join("src", f), "utf8")));
    expect(hits).toEqual([]);
  });
});
