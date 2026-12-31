import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fishingSpots } from "@/lib/data/spots";
import { PREF_BAN_ENTRIES } from "@/lib/data/spot-ban-pref";
import { spotBanOverrides } from "@/lib/data/spot-ban-overrides";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
import { isNightFishingAdvisable } from "@/lib/utils/spot-rule-consistency";
import { checkFishingRules } from "@/lib/mcp/tools/rules";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));
const entries = Object.entries(PREF_BAN_ENTRIES);
const dir = join(process.cwd(), "src/lib/data/spot-ban-pref");
const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts" && f !== "types.ts");

describe("県ごとに確かめた禁止・制限（spot-ban-pref）", () => {
  it("県のファイルがすべて一覧に入り、同じ釣り場を2回書いていない", () => {
    const slugs = files.flatMap((f) => [...readFileSync(join(dir, f), "utf8").matchAll(/^ {2}"([a-z0-9-]+)": \{$/gm)].map((m) => m[1]));
    expect(new Set(slugs).size).toBe(slugs.length);
    expect([...slugs].sort()).toEqual(Object.keys(PREF_BAN_ENTRIES).sort());
  });

  it("公開中の釣り場に、決めたとおりの表示が出る", () => {
    for (const [slug, e] of entries) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      const level = e.fishingBan ? (e.fishingBan.scope === "full" ? "ban-full" : "ban-partial") : "method";
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe(level);
      if (e.fishingBan) expect(spotBanOverrides[slug].fishingBan, slug).toBe(e.fishingBan);
      if (e.fishingBan?.scope === "full") expect(spot!.difficulty, slug).toBe("banned");
    }
  });

  it("出典・確認日・本文がそろい、競合サイトを出典にしていない", () => {
    for (const [slug, e] of entries) {
      expect(!!(e.fishingBan ?? e.fishingLimit), slug).toBe(true);
      for (const x of [e.fishingBan, e.fishingLimit]) {
        if (!x) continue;
        expect(x.sourceUrls.length, slug).toBeGreaterThan(0);
        for (const url of x.sourceUrls) {
          expect(url, slug).toMatch(/^https?:\/\//);
          expect(url, slug).not.toMatch(/fishcast\.jp|tsurispot\.com/);
        }
        expect(x.confirmedAt, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(x.reason.length, slug).toBeGreaterThan(30);
        if (x.basis === "unofficial") expect(x.sourceNote, `${slug}: 出どころの説明が要る`).toBeTruthy();
      }
      if (e.fishingBan) {
        const ok = e.fishingBan.scope === "full" ? !!e.description : !!(e.description ?? e.notice);
        expect(ok, `${slug}: 本文か注記が要る`).toBe(true);
      }
      if (e.fishingLimit) expect(e.fishingLimit.label.length, slug).toBeLessThanOrEqual(30);
    }
  });

  it("釣れる場所や時期が限られる釣り場に「初心者向け」「安全」と出さない", () => {
    for (const [slug, e] of entries) {
      if (!e.limitedAccess) continue;
      expect(e.fishingBan?.scope, slug).toBe("partial");
      const spot = bySlug.get(slug)!;
      expect(["beginner", "all"], slug).not.toContain(spot.difficulty);
      expect(spot.safetyLevel, slug).not.toBe("safe");
    }
  });

  it("夜に入れない釣り場で夜釣りを勧めない", () => {
    for (const [slug, e] of entries) {
      if (!e.fishingLimit?.forbidden?.includes("night")) continue;
      expect(isNightFishingAdvisable(bySlug.get(slug)!), slug).toBe(false);
    }
  });

  it("できない釣り方が「釣れる魚」に残っていない", () => {
    const ng = { casting: /投げ|ジギング|遠投/, lure: /ルアー|メバリング|アジング|エギ|ジグ|ワーム/, chum: /(?<!ジグ)サビキ|フカセ|カゴ|コマセ/ };
    for (const [slug, e] of entries) {
      for (const cf of bySlug.get(slug)!.catchableFish) {
        for (const k of ["casting", "lure", "chum"] as const) {
          if (e.fishingLimit?.forbidden?.includes(k)) expect(cf.method, `${slug}: ${cf.fish.name}`).not.toMatch(ng[k]);
        }
      }
    }
  });

  it("AI向けの窓口でも、出典つきで返る", () => {
    for (const [slug] of entries) {
      const res = checkFishingRules({ slug }) as { restriction: { summary: string; sources: string[] } };
      expect(res.restriction.summary.length, slug).toBeGreaterThan(0);
      expect(res.restriction.sources.length, slug).toBeGreaterThan(0);
    }
  });
});
