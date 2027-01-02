import { describe, it, expect } from "vitest";
import type { FishingSpot } from "@/types";
import { fishingSpots } from "@/lib/data/spots";
import { toListSpot } from "@/lib/data/list-spot";
import { spreadTop, toMethodSpotRows } from "@/lib/data/method-spot-rows";

const at = (slug: string, latitude: number, longitude: number) =>
  ({ spot: { slug, name: slug, latitude, longitude } as FishingSpot });

describe("spreadTop（最初に見せる釣り場の選び方）", () => {
  it("同じ港の別の登録は先頭に並べず、後ろへ回す", () => {
    const items = [at("port", 34.58, 137.02), at("port-pier", 34.581, 137.021), at("island", 34.68, 137.0), at("far", 34.9, 136.9)];
    expect(spreadTop(items).map((i) => i.spot.slug)).toEqual(["port", "island", "far", "port-pier"]);
  });

  it("座標が離れていても、名前がもう片方を含めば同じ場所とみなす", () => {
    const items = [at("伊良湖港", 34.58, 137.02), at("渥美半島伊良湖港", 34.7, 137.2), at("篠島", 34.68, 137.0)];
    expect(spreadTop(items).map((i) => i.spot.slug)).toEqual(["伊良湖港", "篠島", "渥美半島伊良湖港"]);
  });

  it("離れた釣り場が足りなければ元の順のまま。1件も落とさない", () => {
    const items = [at("a", 35, 139), at("b", 35.001, 139), at("c", 35.002, 139)];
    expect(spreadTop(items).map((i) => i.spot.slug)).toEqual(["a", "b", "c"]);
  });
});

describe("一覧の釣り禁止の印", () => {
  const partial = fishingSpots.filter((s) => s.fishingBan?.scope === "partial");

  it("一部禁止の釣り場には、どの一覧でも短いラベルが付く", () => {
    expect(partial.length).toBeGreaterThan(1000);
    for (const s of partial) {
      expect(toListSpot(s).banLabel, s.slug).toBeTruthy();
      expect(toMethodSpotRows([{ spot: s, matchingFishNames: [] }])[0].banLabel, s.slug).toBeTruthy();
    }
  });

  it("禁止の登録が無い釣り場には付かない", () => {
    for (const s of fishingSpots.filter((x) => !x.fishingBan)) expect(toListSpot(s).banLabel, s.slug).toBeUndefined();
  });
});
