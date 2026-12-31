import { describe, expect, it } from "vitest";
import { strikingSpots } from "@/lib/data/striking-spots";
import { fishingSpots, getSpotBySlug } from "@/lib/data/spots";
import { buildSpotTitle, TITLE_MAX } from "@/lib/utils/seo";
import { buildStrikingSpotHeading, buildStrikingSpotTitle, getStrikingSpotLabel } from "../striking-spot-heading";

const spots = strikingSpots.map((s) => ({ entry: s, spot: getSpotBySlug(s.slug)! }));

describe("「あと一歩」の釣り場の title と H1", () => {
  it("対象は、全面禁止を除き検索される名前から始まる", () => {
    let applied = 0;
    for (const { entry, spot } of spots) {
      const title = buildStrikingSpotTitle(spot, null);
      const heading = buildStrikingSpotHeading(spot);
      // 全面禁止と、すでに1位の明石新波止は従来のまま
      if (spot.fishingBan?.scope === "full" || entry.slug === "akashi-shinhato") {
        expect([title, heading], entry.slug).toEqual([null, null]);
        continue;
      }
      applied++;
      const label = entry.searchName ?? spot.name;
      expect(title!.startsWith(`${label}の釣り・釣果`), title!).toBe(true);
      expect(title!.length, entry.slug).toBeLessThanOrEqual(TITLE_MAX);
      expect(title, entry.slug).toContain(`釣れる魚${spot.catchableFish.length}種`);
      if (spot.fishingBan) expect(title, entry.slug).toMatch(/禁止/);
      expect(`${heading!.main}${heading!.sub}`, entry.slug).not.toMatch(/\s/);
    }
    expect(applied).toBeGreaterThan(30);
  });

  it("ほかの釣り場と同じ title にならない", () => {
    const others = new Set(
      fishingSpots.filter((s) => !getStrikingSpotLabel(s)).map((s) => s.name.trim()),
    );
    const labels = spots.map(({ spot }) => getStrikingSpotLabel(spot)).filter((l): l is string => l !== null);
    expect(new Set(labels).size).toBe(labels.length);
    expect(labels.filter((l) => others.has(l))).toEqual([]);
  });

  it("最新釣果があるときは日付・件数の title を保ち、対象外の釣り場は変えない", () => {
    const latest = { latestDate: "2026-12-10", count: 3, fishNames: ["アジ"] };
    const target = getSpotBySlug("daisen-mikuriya-port")!;
    expect(buildStrikingSpotTitle(target, latest)).toBe(buildSpotTitle({ ...target, name: "御来屋漁港" }, latest));
    const other = fishingSpots.find((s) => !strikingSpots.some((x) => x.slug === s.slug))!;
    expect(buildStrikingSpotTitle(other, null)).toBeNull();
  });
});
