/** リールの「確かめた釣り場だけで作る」形（--only-spots / 承認の spots）: 3件から出せるが、確認や除外は緩めない */
import { describe, it, expect } from "vitest";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { fishingSpots } from "@/lib/data/spots";
import banAudit from "../../scripts/sns/ranking-reel/ban-audit.json";

const dir = path.resolve(__dirname, "../../scripts/sns/ranking-reel");
const read = (f: string) => fs.readFileSync(path.join(dir, f), "utf8");
const tsx = path.resolve(__dirname, "../../node_modules/.bin/tsx");
const runner = fs.existsSync(tsx) ? [tsx] : typeof (globalThis as { Bun?: unknown }).Bun !== "undefined" ? ["bun"] : ["npx", "--yes", "tsx@4.23.15"];
function select(...args: string[]) {
  const r = spawnSync(runner[0], [...runner.slice(1), path.join(dir, "select-topic.ts"), "--date", "2027-01-03", ...args], { encoding: "utf8", maxBuffer: 1e8 });
  return { status: r.status, err: r.stderr, topic: r.status === 0 ? JSON.parse(r.stdout) : null };
}
const KINKI = ["hyogo-kobe-arima-masuike", "hyogo-sanda-kogaki-keikoku", "shiga-higashiomi-iwananosato-eigenji-greenland"];
const TIMEOUT = 120_000;

describe("確かめた釣り場だけで作るリール", () => {
  it("県をまたいで3件から作れ、指定した釣り場だけが載る", () => {
    const { topic } = select("--pref", "region-kinki", "--fish", "managed", "--only-spots", KINKI.join(","));
    expect(topic.spots.map((s: { slug: string }) => s.slug).sort()).toEqual([...KINKI].sort());
    expect(topic.confirmed).toBe(true);
    expect(topic.pref.scope).toBe("region");
  }, TIMEOUT);

  it("2件しか残らないときは作らない", () => {
    expect(select("--pref", "region-kinki", "--fish", "managed", "--only-spots", KINKI.slice(0, 2).join(",")).status).toBe(2);
  }, TIMEOUT);

  it("釣り禁止・禁止の指摘がある所、別の県や別の種類の釣り場は、指定しても載らない", () => {
    const banned = fishingSpots.find((s) => s.fishingBan && s.region.prefecture === "兵庫県")!.slug;
    const audited = Object.entries((banAudit as { entries: Record<string, { verdict: string }> }).entries).find(([, e]) => e.verdict !== "lifted")![0];
    const other = fishingSpots.find((s) => s.isManagedPond && s.region.prefecture === "栃木県")!.slug;
    const { topic, err } = select("--pref", "region-kinki", "--fish", "managed", "--only-spots", [...KINKI, banned, audited, other].join(","));
    expect(topic.spots).toHaveLength(3);
    for (const x of [banned, audited, other]) expect(err).toContain(x);
  }, TIMEOUT);

  it("海釣り施設をお題にでき、閉園した跡地は入らない", () => {
    const { topic } = select("--pref", "japan", "--fish", "umizuri");
    expect(topic.spots.length).toBeGreaterThanOrEqual(6);
    expect(topic.pool.some((s: { name: string }) => s.name.includes("跡"))).toBe(false);
  }, TIMEOUT);

  it("承認の spots と lead が、保存と投稿の両方で使われる", () => {
    // 保存・投稿・点検は同じ selectApproved を通る（中身の動きは sns-approved-recheck.test.ts で確かめる）
    expect(read("plan-week.mjs")).toContain("selectApproved(");
    expect(read("run.mjs")).toContain("selectApproved(");
    expect(read("lib.mjs")).toContain("--only-spots");
    expect(read("lib.mjs")).toContain("topic.lead = approval.lead");
  });
});
