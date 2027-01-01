import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { publishAt, youtubePlan } from "../../scripts/sns/fact-reel/youtube-plan.mjs";

const plan = youtubePlan();
const voice = path.resolve(__dirname, "../../scripts/sns/fact-reel/voice");

describe("YouTube ショート（魚の意外な事実）の予定", () => {
  it("14本が1日1本、JST 20時に並ぶ", () => {
    expect(plan).toHaveLength(14);
    expect(new Set(plan.map((p) => p.slug)).size).toBe(14);
    expect(plan[0].publishAt).toBe("2027-01-02T11:00:00.000Z");
    expect(plan[13].publishAt).toBe("2027-01-15T11:00:00.000Z");
    expect(() => publishAt(0, "あした")).toThrow();
  });
  it.each(plan)("$slug は YouTube の上限に収まり、出典と注意書きが入る", (p) => {
    expect(p.title.length).toBeLessThanOrEqual(100);
    expect(p.description.length).toBeLessThanOrEqual(5000);
    expect(p.tags.join(",").length).toBeLessThanOrEqual(500);
    expect(p.title + p.description).not.toMatch(/[<>]/);
    expect(p.description).toContain("▼出典");
    expect(p.description).toContain("声は合成音声です");
    expect(p.description).toContain("立入禁止");
    expect(p.description).not.toContain("プロフィールのリンク");
    expect(fs.existsSync(path.join(voice, `${p.slug}.ogg`))).toBe(true);
    expect(JSON.parse(fs.readFileSync(path.join(voice, `${p.slug}.json`), "utf8")).dur).toBeLessThan(60);
  });
});
