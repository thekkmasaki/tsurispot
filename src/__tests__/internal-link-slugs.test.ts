import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fishingSpots, dedupRedirects } from "@/lib/data/spots";
import { getEligiblePrefFishCombos } from "@/lib/data";
import { fishSpecies } from "@/lib/data/fish";
import { FISHING_METHODS } from "@/lib/data/fishing-methods";
import { prefectures } from "@/lib/data/prefectures";
import spotRedirects from "@/lib/data/spot-redirects.json";

/**
 * 文字で書いた内部リンクの slug が実在することの検証。
 *
 * internal-links.audit.test.ts は「ルートの形」だけを見るので、/fishing/ukizuri や /fish/aori-ika のような
 * 存在しない slug を見のがす。2027-01-02、ホームの「人気の釣り方」3本、全ページの下の1本、ブログの8本が切れていた。
 */
const ROOT = process.cwd();
const DIRS = ["src/app", "src/components", "src/lib/data"].map((d) => path.join(ROOT, d));

/** next.config.ts で別の slug へ送っている魚 */
const FISH_REDIRECTS = new Set(["seabass"]);

const spots = new Set<string>([
  ...fishingSpots.map((s) => s.slug),
  ...Object.keys(spotRedirects),
  ...dedupRedirects.keys(),
]);
const fish = new Set<string>([...fishSpecies.map((f) => f.slug), ...FISH_REDIRECTS]);
const methods = new Set<string>(FISHING_METHODS.map((m) => m.slug));
const prefs = new Set<string>(prefectures.map((p) => p.slug));
const prefFish = new Set(getEligiblePrefFishCombos(1).map((c) => `${c.prefSlug}/${c.fishSlug}`));

function sources(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === "__tests__" ? [] : sources(full);
    return /\.tsx?$/.test(e.name) && !e.name.includes(".test.") ? [full] : [];
  });
}

function exists(href: string): boolean {
  if (fs.existsSync(path.join(ROOT, "src/app", href, "page.tsx"))) return true;
  const [section, a, b, c] = href.split("/").filter(Boolean);
  if (section === "spots") return spots.has(a);
  if (section === "fish") return fish.has(a);
  if (section === "fishing") return methods.has(a);
  if (section === "guide") return false;
  if (section === "prefecture") return prefs.has(a) && (b !== "fish" || prefFish.has(`${a}/${c}`));
  return true;
}

describe("文字で書いた内部リンクの行き先が実在する", () => {
  const found: { href: string; file: string }[] = [];
  for (const file of DIRS.flatMap(sources)) {
    const text = fs.readFileSync(file, "utf8");
    // href="/..."、href: "/..."、["/...", "文言"] のどれも拾う
    for (const m of text.matchAll(/(?:href=\\?["']|href:\s*["']|\[\s*["'])(\/(?:spots|fish|fishing|guide|prefecture)\/[a-z0-9\/-]+)\\?["']/g)) {
      found.push({ href: m[1], file: path.relative(ROOT, file) });
    }
  }

  it("リンクを集められている", () => {
    expect(found.length).toBeGreaterThan(300);
    expect(found.some((f) => f.file === "src/app/page.tsx" && f.href.startsWith("/fishing/"))).toBe(true);
  });

  it("存在しない slug を指すリンクが無い", () => {
    const dead = found.filter((f) => !exists(f.href)).map((f) => `${f.href} (${f.file})`);
    expect([...new Set(dead)]).toEqual([]);
  });
});
