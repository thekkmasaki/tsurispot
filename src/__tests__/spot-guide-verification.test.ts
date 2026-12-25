import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fishingSpots, spotsBeforeFullBanFilter } from "@/lib/data/spots";
import { spotCatchVerificationFixes } from "@/lib/data/spot-catch-verification";
import { applyGuideVerification, spotFishRemovals, spotGuideSources } from "@/lib/data/spot-guide-verification";

interface FishRecord { fish?: string; slug?: string; status?: string; sources: { url: string; date: string }[] }
interface SpotRecord { slug: string; listed: FishRecord[]; missing: FishRecord[] }
const records = JSON.parse(readFileSync("scripts/output/spot-verification/guide-01.json", "utf8")) as SpotRecord[];
const recordOf = new Map(records.map((r) => [r.slug, r]));
const bySlug = new Map(spotsBeforeFullBanFilter.map((s) => [s.slug, s]));

describe("釣り場案内による裏付け（spot-guide-verification）", () => {
  it("対象の釣り場と魚が載っていて、出典が付いている", () => {
    for (const [slug, sources] of Object.entries(spotGuideSources)) {
      for (const [fish, source] of Object.entries(sources)) {
        const cf = bySlug.get(slug)?.catchableFish.find((c) => c.fish.slug === fish);
        expect(cf?.source, `${slug} ${fish}`).toBe(source);
      }
    }
  });

  it("案内だけの裏付けを「釣果報告」と書かず、記録に別々のサイトが2つ以上ある", () => {
    const site = (url: string) => new URL(url).hostname.replace(/^(?:www|plus)\./, "").replace(/^.*\.(turihiroba\.com)$/, "$1");
    for (const [slug, sources] of Object.entries(spotGuideSources)) {
      for (const [fish, source] of Object.entries(sources)) {
        expect(source, `${slug} ${fish}`).toMatch(/^釣り場案内（/);
        const rec = recordOf.get(slug)?.listed.find((l) => l.fish === fish);
        expect(rec?.status, `${slug} ${fish}`).toBe("guide");
        expect(new Set(rec!.sources.map((s) => site(s.url))).size, `${slug} ${fish}`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("記録が confirmed の魚には日付があり、釣果の表に入っている", () => {
    for (const r of records) {
      for (const l of r.listed.filter((x) => x.status === "confirmed")) {
        expect(l.sources.some((s) => /^20\d{2}-\d{2}/.test(s.date)), `${r.slug} ${l.fish}`).toBe(true);
        expect(spotCatchVerificationFixes[r.slug]?.some((f) => f.fish === l.fish && f.source), `${r.slug} ${l.fish}`).toBe(true);
      }
      for (const m of r.missing) {
        expect(m.sources.filter((s) => /^20\d{2}-\d{2}/.test(s.date)).length, `${r.slug} ${m.slug}`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("既にある出典は変えない", () => {
    const spot = bySlug.get("shimizu-miho-uchihama")!;
    const withSource = { ...spot, catchableFish: spot.catchableFish.map((c) => ({ ...c, source: "元の出典" })) };
    expect(applyGuideVerification([withSource])[0].catchableFish.every((c) => c.source === "元の出典")).toBe(true);
  });

  it("採ってはいけない魚は掲載から外れる", () => {
    for (const [slug, removals] of Object.entries(spotFishRemovals)) {
      expect(bySlug.has(slug), slug).toBe(true);
      for (const fish of Object.keys(removals)) {
        expect(bySlug.get(slug)!.catchableFish.some((c) => c.fish.slug === fish), `${slug} ${fish}`).toBe(false);
      }
    }
  });

  it("立入禁止の小樽北防波堤では魚を勧めない", () => {
    const spot = fishingSpots.find((s) => s.slug === "otaru-kita-bouhatei")!;
    expect(spot.fishingBan?.scope).toBe("full");
    expect(spot.catchableFish).toEqual([]);
  });
});
