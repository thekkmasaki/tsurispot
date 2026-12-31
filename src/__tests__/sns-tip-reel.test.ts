/** 夜のリール（釣りの「なぜ」）: 台本の決まりと、描画・投稿文の形 */
import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { TIPS, findTip } from "../../scripts/sns/tip-reel/tips.mjs";
import { frame, track } from "../../scripts/sns/tip-reel/draw.mjs";
import { captions } from "../../scripts/sns/tip-reel/render.mjs";
import { xLen } from "../../scripts/sns/ranking-reel/platforms.mjs";

type Tip = {
  slug: string; type: string; dur: number; end: number; hook: string[]; take: string[]; tags: string[]; caption: string;
  beats: { at: number; to: number; text: string[] }[]; cards?: { start: number; step: number }; items?: { title: string; draw?: string; detail: string[] }[];
  sources: string[]; checked: string; expires?: string;
};
const tips = TIPS as unknown as Tip[];
const root = path.resolve(__dirname, "../..");

describe("夜のリールの台本", () => {
  it("slug が重ならず、無い slug は null", () => {
    expect(new Set(tips.map((t) => t.slug)).size).toBe(tips.length);
    expect(findTip("no-such-tip")).toBeNull();
  });

  it.each(tips.map((t) => [t.slug, t] as const))("%s: 出典・長さ・タグ・時間割の決まりを守る", (_, t) => {
    expect(t.sources.length).toBeGreaterThan(0);
    expect(t.sources.every((u) => u.startsWith("https://"))).toBe(true);
    expect(t.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(t.tags.length).toBeLessThanOrEqual(5);
    expect(t.hook).toHaveLength(2);
    expect(t.dur).toBeLessThanOrEqual(30);
    expect(t.end).toBeLessThan(t.dur);
    for (const [i, b] of t.beats.entries()) {
      expect(b.to).toBeGreaterThan(b.at);
      expect(b.to).toBeLessThanOrEqual(t.end);
      expect(b.text.length).toBeLessThanOrEqual(2);
      if (i) expect(b.at).toBeGreaterThanOrEqual(t.beats[i - 1].to);
    }
    if (t.items) {
      expect(t.cards!.start + t.cards!.step * t.items.length).toBeLessThanOrEqual(t.end + 0.5);
      for (const it of t.items) expect(it).not.toHaveProperty("photo"); // 魚は絵で描く（写真の条件に縛られない）
    }
  });

  it("釣りできない港の台本には期限と公式の出典がある", () => {
    const t = tips.find((x) => x.slug === "no-fishing-ports")!;
    expect(t.expires).toMatch(/^2027-01-/);
    expect(t.sources).toHaveLength(t.items!.length);
  });

  it.each(tips.map((t) => [t.slug, t] as const))("%s: 投稿文が各SNSの上限に収まる", (_, t) => {
    const c = captions(t);
    expect(c.instagram.length).toBeLessThanOrEqual(2200);
    expect((c.instagram.match(/#/g) ?? []).length).toBeLessThanOrEqual(5);
    expect(c.threads.length).toBeLessThanOrEqual(500);
    expect(xLen(c.x)).toBeLessThanOrEqual(280);
  });
});

describe("夜のリールの描画", () => {
  it("動きを補間し、範囲の外は端の値になる", () => {
    expect(track([[1, 0], [3, 10]], 0)).toEqual([0]);
    expect(track([[1, 0], [3, 10]], 2)).toEqual([5]);
    expect(track([[1, 0], [3, 10]], 9)).toEqual([10]);
  });

  it.each(tips.map((t) => [t.slug, t] as const))("%s: どの秒でも壊れた値が入らず、正しい SVG になる", (_, t) => {
    for (let s = 0; s < t.dur; s += 0.5) {
      const svg = frame(t, s, { mascot: "", mascotWow: "" });
      expect(svg).not.toMatch(/NaN|undefined|Infinity/);
      expect(new DOMParser().parseFromString(svg, "image/svg+xml").querySelector("parsererror")).toBeNull();
    }
    expect(frame(t, 1)).toContain(t.hook[0]);
  });
});

describe("投稿の仕組みとのつながり", () => {
  const read = (f: string) => fs.readFileSync(path.join(root, "scripts/sns/ranking-reel", f), "utf8");
  it("承認の tip を保存と投稿の両方で使い、期限切れは止める", () => {
    expect(read("plan-week.mjs")).toContain("findTip(d.tip)");
    expect(read("run.mjs")).toContain("approval?.tip");
    expect(read("run.mjs")).toContain("date > tip.expires");
  });
  it("X には曲の入っていない動画を出す", () => {
    expect(read("run.mjs")).toContain('tip ? "reel-x.mp4" : "reel.mp4"');
    expect(read("../tip-reel/render.mjs")).toMatch(/"-map", "0:v", "-c", "copy".*reel-x\.mp4/);
  });
  it("夜のリールは県×魚の重複回避に数えない", () => {
    expect(read("run.mjs")).toContain("ledger.filter((e) => !e.tip)");
    expect(read("plan-week.mjs")).toContain(".filter((e) => !e.tip)");
  });
});
