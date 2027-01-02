/** リールに載せる「一部だけ禁止」の釣り場: 釣りができる場所が公式で分かっている所だけを、説明つきで載せる */
import { describe, it, expect } from "vitest";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { fishingSpots } from "@/lib/data/spots";
import { LIMITED_SLUGS, reelBan } from "../../scripts/sns/ranking-reel/partial-ban-open";

const dir = path.resolve(__dirname, "../../scripts/sns/ranking-reel");
const tsx = path.resolve(__dirname, "../../node_modules/.bin/tsx");
const runner = fs.existsSync(tsx) ? [tsx] : typeof (globalThis as { Bun?: unknown }).Bun !== "undefined" ? ["bun"] : ["npx", "--yes", "tsx@4.23.15"];
function select(...args: string[]) {
  const r = spawnSync(runner[0], [...runner.slice(1), path.join(dir, "select-topic.ts"), "--date", "2027-01-08", ...args], { encoding: "utf8", maxBuffer: 1e8 });
  return { status: r.status, err: r.stderr, topic: r.status === 0 ? JSON.parse(r.stdout) : null };
}
const spot = (slug: string) => fishingSpots.find((s) => s.slug === slug)!;
const OK = ["azure-maiko", "hiraiso-fishing-park", "eigashima-ko"];

describe("一部だけ禁止の釣り場をリールに載せる条件", () => {
  it("アジュール舞子は、釣れる場所と禁止の場所の説明つきで載る", () => {
    const { topic } = select("--pref", "hyogo", "--fish", "mebaru", "--only-spots", OK.join(","));
    expect(topic.spots.map((s: { slug: string }) => s.slug).sort()).toEqual([...OK].sort());
    const maiko = topic.spots.find((s: { slug: string }) => s.slug === "azure-maiko");
    expect(maiko.ban.label).toContain("釣り可");
    expect(maiko.ban.label).toContain("禁止");
    expect(maiko.ban.text).toContain("立入禁止");
    expect(topic.spots.find((s: { slug: string }) => s.slug === "eigashima-ko").ban).toBeNull();
  }, 120_000);

  it("全面禁止の所と、釣れる場所が分からない一部禁止の所は、指定しても載らない", () => {
    const full = fishingSpots.find((s) => s.region.prefecture === "兵庫県" && s.fishingBan?.scope === "full")!.slug;
    const unknown = fishingSpots.find((s) => s.region.prefecture === "兵庫県" && s.fishingBan?.scope === "partial" && !reelBan(s))!.slug;
    const { topic, err } = select("--pref", "hyogo", "--fish", "mebaru", "--only-spots", [...OK, full, unknown].join(","));
    expect(topic.spots).toHaveLength(OK.length);
    expect(err).toContain(full);
    expect(err).toContain(unknown);
  }, 120_000);

  it("説明が付くのは、公式で確かめた一部禁止だけ", () => {
    const shown = fishingSpots.filter((s) => reelBan(s));
    expect(shown.length).toBeGreaterThan(50);
    for (const s of shown) {
      expect(s.fishingBan!.scope, s.slug).toBe("partial");
      expect(s.fishingBan!.basis, s.slug).not.toBe("unofficial");
      const { label, text } = reelBan(s)!;
      expect(label, s.slug).toMatch(/可/);
      expect([...label].length, s.slug).toBeLessThanOrEqual(22);
      expect(text.length, s.slug).toBeGreaterThan(5);
    }
  });

  it("季節や開放日だけの所、閉鎖中の所には説明を付けない", () => {
    for (const slug of ["kanazawa-ohama-fishing", "hayama-port", "izumozaki-gyoko", "tomakomai-higashi-ko", "shimizu-port", "ajiro-port"]) {
      expect(spot(slug).fishingBan, slug).toBeTruthy();
      expect(reelBan(spot(slug)), slug).toBeNull();
    }
  });

  it("場所が限られる所の説明は、禁止の本文が書き換わったら使わない", () => {
    for (const slug of LIMITED_SLUGS) expect(reelBan(spot(slug)), slug).not.toBeNull();
    const s = spot(LIMITED_SLUGS[0]);
    expect(reelBan({ slug: s.slug, fishingBan: { ...s.fishingBan!, reason: s.fishingBan!.reason + "（変更）" } })).toBeNull();
  });

  it("画像と3つの投稿文のすべてに説明が入る", () => {
    const src = fs.readFileSync(path.join(dir, "render.mjs"), "utf8");
    expect(src).toContain("s.ban.text"); // Instagram
    expect(src.match(/map\(shortLine\)/g)).toHaveLength(2); // Threads・X
    expect(src).toContain('class="ban"');
    expect(src).toContain("banCut");
  });
});
