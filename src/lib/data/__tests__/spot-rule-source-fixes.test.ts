import { describe, expect, it } from "vitest";
import { fishingSpots } from "../spots";
import { spotRuleSourceFixes } from "../spot-rule-source-fixes";
import { getForbiddenMethods } from "../../utils/spot-rule-consistency";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));
const STATES_BAN = /禁止|できません|できない|不可/;

describe("禁止の登録と本文・釣り方の食い違い（spot-rule-source-fixes）", () => {
  it("公開中の釣り場に効き、出典と確認日がある", () => {
    for (const [slug, fix] of Object.entries(spotRuleSourceFixes)) {
      expect(bySlug.has(slug), slug).toBe(true);
      expect(fix.confirmedAt, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(fix.sourceUrls.length, slug).toBeGreaterThan(0);
      // 公式で確かめていないものを「公式情報で確認」と表示しない
      if (fix.basis === "unofficial") expect(fix.rules?.verifiedAt, slug).toBeUndefined();
    }
  });

  it("直した釣り場で、釣れる魚の釣り方が禁止と食い違わない", () => {
    for (const slug of Object.keys(spotRuleSourceFixes)) {
      const spot = bySlug.get(slug)!;
      const forbidden = getForbiddenMethods(spot);
      for (const cf of spot.catchableFish) expect(forbidden.has(cf.method), `${slug}: ${cf.fish.name} ${cf.method}`).toBe(false);
    }
  });

  it("直した釣り場で、本文が禁止の釣り方を勧めない", () => {
    for (const slug of Object.keys(spotRuleSourceFixes)) {
      const spot = bySlug.get(slug)!;
      const forbidden = getForbiddenMethods(spot);
      const words = [
        ...(forbidden.has("投げ釣り") ? [/(?<!ちょい)投げ釣り/] : []),
        ...(forbidden.has("ちょい投げ") ? [/ちょい投げ/] : []),
        ...(forbidden.has("ルアー") ? [/ルアー|メバリング|エギング/] : []),
      ];
      for (const t of spot.description.split("。")) {
        if (STATES_BAN.test(t)) continue;
        for (const w of words) expect(t, slug).not.toMatch(w);
      }
    }
  });

  it("本文の置き換えが元の文に当たっている", () => {
    for (const [slug, fix] of Object.entries(spotRuleSourceFixes)) {
      for (const [from] of fix.description ?? []) expect(bySlug.get(slug)!.description, slug).not.toContain(from);
    }
  });
});
