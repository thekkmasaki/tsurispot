import { describe, expect, it } from "vitest";
import depthData from "../spot-depth-contour.json";
import { spotFacilityOverrides } from "../spot-facility-overrides";
import { spotLocationFixes } from "../spot-location-fixes";
import { fishingSpots } from "../spots";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

function km(a: { latitude: number; longitude: number }, lat: number, lng: number): number {
  const rad = Math.PI / 180;
  const x = (a.longitude - lng) * rad * Math.cos(((a.latitude + lat) / 2) * rad);
  return Math.hypot(x, (a.latitude - lat) * rad) * 6371;
}

describe("座標の直し（spot-location-fixes）", () => {
  it("すべて公開中のスポットに効いている（統合で消えた slug や、後の上書きに負けた値が無い）", () => {
    for (const [slug, fix] of Object.entries(spotLocationFixes)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い（統合後の slug を指定する）`).toBeDefined();
      expect([spot!.latitude, spot!.longitude], slug).toEqual([fix.latitude, fix.longitude]);
      expect(spotFacilityOverrides[slug]?.latitude, `${slug}: 施設の上書きと二重`).toBeUndefined();
    }
  });

  it("座標は日本の範囲で、国土地理院の地図か住所検索を根拠にしている", () => {
    for (const [slug, fix] of Object.entries(spotLocationFixes)) {
      expect(fix.latitude, slug).toBeGreaterThan(24);
      expect(fix.latitude, slug).toBeLessThan(46);
      expect(fix.longitude, slug).toBeGreaterThan(122);
      expect(fix.longitude, slug).toBeLessThan(146);
      expect(fix.sourceUrl, slug).toMatch(/^https:\/\/(maps|msearch)\.gsi\.go\.jp\//);
      expect(fix.basis.length, slug).toBeGreaterThan(0);
    }
  });

  it("位置を読んだ地図の中心から5km以内にある（別の場所の地図を見て書いた値を止める）", () => {
    for (const [slug, fix] of Object.entries(spotLocationFixes)) {
      const m = /maps\.gsi\.go\.jp\/#\d+\/([\d.]+)\/([\d.]+)/.exec(fix.sourceUrl);
      if (!m) continue;
      expect(km(fix, Number(m[1]), Number(m[2])), slug).toBeLessThan(5);
    }
  });

  it("同じ施設の2ページ目が別の場所を指さない", () => {
    const pairs = [
      ["marina-city-fishing", "wakayama-marina-tsuuri-k8"],
      ["marina-city-fishing", "wakayama-marina-city"],
      ["tsuruga-mariyama-park-a10", "tsuruga-shinkou-mariyama-e8"],
      ["kokura-hiagari-tsuri-kouen", "hiagari-tsuri-kouen-w6"],
    ];
    for (const [a, b] of pairs) {
      const other = bySlug.get(b)!;
      expect(km(bySlug.get(a)!, other.latitude, other.longitude), `${a} / ${b}`).toBeLessThan(0.5);
    }
  });

  it("古い座標で測った等深線までの距離を、約1km以上動かした釣り場に出さない", () => {
    const depth = depthData.spots as Record<string, number | null>;
    expect(Object.hasOwn(depth, "shiranuka-gyoko-aomori")).toBe(false);
    expect(Object.hasOwn(depth, "marina-city-fishing")).toBe(false);
  });
});

describe("同じ施設の料金がページごとに食い違わない", () => {
  it.each([
    ["marina-city-fishing", "wakayama-marina-city"],
    ["marina-city-fishing", "wakayama-marina-tsuuri-k8"],
    ["kokura-hiagari-tsuri-kouen", "hiagari-tsuri-kouen-w6"],
  ])("%s と %s", (a, b) => {
    const [x, y] = [bySlug.get(a)!, bySlug.get(b)!];
    expect([x.isFree, x.feeDetail, x.parkingDetail]).toEqual([y.isFree, y.feeDetail, y.parkingDetail]);
  });

  it("日明・海峡釣り公園は無料で、「施設利用料が必要」と出さない", () => {
    const spot = bySlug.get("kokura-hiagari-tsuri-kouen")!;
    expect(spot.isFree).toBe(true);
    expect(spot.rules?.otherRules?.join() ?? "").not.toContain("施設利用料が必要");
  });
});
