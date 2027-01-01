import { describe, expect, it } from "vitest";
import { AREA_GUIDE_REDIRECTS, AREA_NAME_DEFS, MUNICIPALITY_NICKNAMES } from "../area-name-defs";
import {
  AREA_LIMITS,
  areaDisplayName,
  getAreaChildren,
  getAreaNamesForSpot,
  getAreaPicks,
  getAreaRegion,
  getExtraPrefectureRegions,
  getHubOverlaps,
  getNearbyAreas,
  getParentAreas,
  isInMunicipality,
} from "../area-regions";
import { areaGuides } from "../area-guides";
import { getAllAreaGroups, getAreaMunicipalityName, getAreaRepSlug, getSpotsForArea } from "../area-groups";
import { prefectures } from "../prefectures";
import { fishingSpots } from "../spots";
import { isFullyBanned } from "@/lib/full-ban";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

const LEAVES = AREA_NAME_DEFS.filter((d) => d.kind !== "hub");
const HUBS = AREA_NAME_DEFS.filter((d) => d.kind === "hub");
const slugsOf = (slug: string) => new Set(getAreaRegion(slug)!.spots.map((s) => s.slug));

function jaccard(a: Set<string>, b: Set<string>): number {
  const inter = [...a].filter((x) => b.has(x)).length;
  return inter / (a.size + b.size - inter || 1);
}

/** これより少ない呼び名はページにしない */
const MIN_SPOTS = 8;

describe("地域の呼び名の定義（area-name-defs）", () => {
  it("slug と名前に重複が無く、県名・出典・範囲の説明がそろっている", () => {
    expect(new Set(AREA_NAME_DEFS.map((d) => d.slug)).size).toBe(AREA_NAME_DEFS.length);
    expect(new Set(AREA_NAME_DEFS.map((d) => d.name)).size).toBe(AREA_NAME_DEFS.length);
    const prefNames = new Set(prefectures.map((p) => p.name));
    for (const d of AREA_NAME_DEFS) {
      expect(d.slug).toMatch(/^[a-z-]+$/);
      expect(d.range.length, d.name).toBeGreaterThan(20);
      expect(d.source.url, d.name).toMatch(/^https:\/\//);
      expect(d.source.title, d.name).not.toBe("");
      for (const p of Object.keys(d.members ?? {})) expect(prefNames.has(p), `${d.name} ${p}`).toBe(true);
      for (const f of d.facts) expect(f.url, d.name).toMatch(/^https:\/\//);
    }
  });

  it("出典にほかの釣り場サイトを使わない", () => {
    for (const d of AREA_NAME_DEFS) {
      for (const url of [d.source.url, ...d.facts.map((f) => f.url)]) {
        expect(url, d.name).not.toMatch(/fishcast|tsurihack|anglers|uosoku|tsuri/i);
      }
    }
  });

  it("hub の children は実在する呼び名で、2つ以上ある", () => {
    const leafSlugs = new Set(LEAVES.map((d) => d.slug));
    expect(HUBS.length).toBeGreaterThan(0);
    for (const h of HUBS) {
      expect(h.children!.length, h.name).toBeGreaterThanOrEqual(2);
      for (const c of h.children!) expect(leafSlugs.has(c), `${h.name} → ${c}`).toBe(true);
    }
  });

  it("絞り込みの対象は実在する呼び名", () => {
    const slugs = new Set(LEAVES.map((d) => d.slug));
    for (const s of Object.keys(AREA_LIMITS)) expect(slugs.has(s), s).toBe(true);
  });
});

describe("地域の呼び名の釣り場（area-regions）", () => {
  it("どの呼び名にも下限以上の釣り場と、2つ以上の市町村がある", () => {
    for (const d of LEAVES) {
      const r = getAreaRegion(d.slug)!;
      expect(r.spots.length, d.name).toBeGreaterThanOrEqual(MIN_SPOTS);
      expect(r.municipalities.length, d.name).toBeGreaterThanOrEqual(2);
      expect(r.municipalities.reduce((n, m) => n + m.spots.length, 0), d.name).toBe(r.spots.length);
    }
  });

  it("どの2つの呼び名も中身の重なりが半分以下（似たページの量産を防ぐ）", () => {
    const sets = LEAVES.map((d) => ({ name: d.name, set: slugsOf(d.slug) }));
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        expect(jaccard(sets[i].set, sets[j].set), `${sets[i].name} と ${sets[j].name}`).toBeLessThanOrEqual(0.5);
      }
    }
  });

  it("県ページ・市区町村ページと中身がほぼ同じ呼び名は作らない", () => {
    const seaByPref = new Map<string, Set<string>>();
    for (const s of fishingSpots) {
      if (isFullyBanned(s) || s.isManagedPond) continue;
      const set = seaByPref.get(s.region.prefecture) ?? new Set<string>();
      set.add(s.slug);
      seaByPref.set(s.region.prefecture, set);
    }
    const municipalitySets = getAllAreaGroups().map((g) => ({
      name: g.municipalityName,
      set: new Set(getSpotsForArea(g.slug).map((s) => s.slug)),
    }));
    for (const d of LEAVES) {
      const own = slugsOf(d.slug);
      for (const [pref, set] of seaByPref) {
        // 琵琶湖は滋賀県の釣り場の大半を占めるが、湖の名前そのものなので認める
        if (d.slug === "biwako") continue;
        expect(jaccard(own, set), `${d.name} と ${pref}`).toBeLessThan(0.8);
      }
      for (const m of municipalitySets) expect(jaccard(own, m.set), `${d.name} と ${m.name}`).toBeLessThan(0.75);
    }
  });

  it("湘南に箱根・横浜・三浦市の釣り場が混ざらない（作り直しの理由）", () => {
    for (const s of getAreaRegion("shonan")!.spots) {
      expect(s.address, s.name).not.toMatch(/箱根町|横浜市|三浦市|小田原市/);
    }
    expect(slugsOf("shonan").has("enoshima-breakwater")).toBe(true);
  });

  it("東北に北海道が混ざらず、6県がそろう", () => {
    const r = getAreaRegion("tohoku")!;
    expect([...r.prefectures].sort()).toEqual(["青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県"].sort());
    expect(new Set(r.spots.map((s) => s.region.prefecture)).size).toBe(6);
  });

  it("半島の内と外、湾の表と裏を取り違えない", () => {
    const has = (area: string, name: string) => getAreaRegion(area)!.spots.some((s) => s.name.includes(name));
    expect(has("sotobo", "布良漁港")).toBe(true);
    expect(has("uchibo", "布良漁港")).toBe(false);
    expect(has("uchibo", "館山港")).toBe(true);
    expect(has("sotobo", "館山港")).toBe(false);
    expect(has("enshu-nada", "赤羽根港")).toBe(true);
    expect(has("mikawa-bay", "赤羽根港")).toBe(false);
    expect(has("ariake-sea", "小浜")).toBe(false);
    expect(has("ariake-sea", "加津佐")).toBe(false);
    expect(has("shimabara", "加津佐")).toBe(true);
    expect(has("biwako", "余呉湖")).toBe(false);
  });

  it("全面釣り禁止の釣り場は件数・一覧・おすすめに出ず、禁止の一覧には出る", () => {
    for (const d of AREA_NAME_DEFS) {
      const r = getAreaRegion(d.slug)!;
      const shown = [...r.spots, ...r.others, ...getAreaPicks(r).flatMap((p) => p.items.map((i) => i.spot))];
      for (const s of shown) expect(isFullyBanned(s), `${d.name} ${s.name}`).toBe(false);
      expect(r.restricted.filter((x) => isFullyBanned(x.spot)).length, d.name).toBe(r.bannedCount);
    }
  });

  it("目的別のおすすめに、一部禁止の釣り場と危険の記載がある家族向けを出さない", () => {
    for (const d of AREA_NAME_DEFS) {
      for (const p of getAreaPicks(getAreaRegion(d.slug)!)) {
        for (const { spot } of p.items) {
          expect(spot.fishingBan, `${d.name} ${spot.name}`).toBeUndefined();
          if (p.key === "easy") expect(spot.safetyLevel, spot.name).not.toBe("danger");
          if (p.key === "sand" || p.key === "rock") expect(getSpotRestrictionSummary(spot), spot.name).toBeNull();
        }
      }
    }
  });

  it("魚のカレンダーの月ごとの数は、その魚の釣り場の数を超えない", () => {
    for (const d of AREA_NAME_DEFS) {
      const r = getAreaRegion(d.slug)!;
      expect(r.fishCalendar.length, d.name).toBeGreaterThan(0);
      expect(r.bestMonths, d.name).not.toBe("");
      for (const f of r.fishCalendar) {
        expect(f.months).toHaveLength(12);
        expect(Math.max(...f.months), `${d.name} ${f.name}`).toBeLessThanOrEqual(f.spotCount);
      }
    }
  });

  it("名前に郡・市の字を含む市（蒲郡市・四日市市・廿日市市）も住所から拾える", () => {
    const count = (area: string, m: string) =>
      getAreaRegion(area)!.municipalities.find((x) => x.name === m)?.spots.length ?? 0;
    expect(count("mikawa-bay", "蒲郡市")).toBeGreaterThan(0);
    expect(count("ise-bay", "四日市市")).toBeGreaterThan(0);
    expect(count("hiroshima-bay", "廿日市市")).toBeGreaterThan(0);
    // 別の市の一部には反応しない
    const spot = fishingSpots.find((s) => s.address.includes("東伊豆町"))!;
    expect(isInMunicipality(spot, "伊豆市")).toBe(false);
  });

  it("釣り場から、含まれる呼び名を引ける", () => {
    const names = getAreaNamesForSpot("enoshima-breakwater").map((d) => d.slug);
    expect(names).toContain("shonan");
    expect(getParentAreas("shonan").map((d) => d.slug)).toContain("sagami-bay");
    expect(getNearbyAreas("shonan").map((d) => d.slug)).toContain("miura");
  });
});

describe("一覧・転送・市の見出し", () => {
  it("一覧用データは定義と1対1", () => {
    expect(areaGuides.map((a) => a.slug)).toEqual(AREA_NAME_DEFS.map((d) => d.slug));
    expect(areaDisplayName(getAreaRegion("sagami-bay")!.def)).toBe("湘南・三浦（相模湾）");
  });

  it("なくしたページの転送先が生きていて、今あるページを転送しない", () => {
    const alive = new Set(AREA_NAME_DEFS.map((d) => d.slug));
    const prefSlugs = new Set(prefectures.map((p) => p.slug));
    for (const [from, to] of Object.entries(AREA_GUIDE_REDIRECTS)) {
      expect(alive.has(from), from).toBe(false);
      const [, kind, slug] = to.split("/");
      if (kind === "area-guide") expect(alive.has(slug), to).toBe(true);
      else if (kind === "prefecture") expect(prefSlugs.has(slug), to).toBe(true);
      else expect(getAreaRepSlug(slug), to).toBe(slug);
    }
  });

  it("呼び名を足す市町村には、市区町村ページがある", () => {
    const all = getAllAreaGroups();
    for (const key of Object.keys(MUNICIPALITY_NICKNAMES)) {
      const [pref, name] = key.split("|");
      const g = all.find((a) => a.prefecture === pref && a.municipalityName === name);
      expect(g, key).toBeDefined();
      expect(getAreaMunicipalityName(g!.slug)).toBe(name);
    }
  });
});

describe("表の数と全体の数", () => {
  it("市町村の行を足すと、ページ全体の数と同じになる", () => {
    for (const d of LEAVES) {
      const r = getAreaRegion(d.slug)!;
      const sum = r.municipalities.reduce((n, m) => n + m.spots.length, 0);
      expect(sum, d.slug).toBe(r.spots.length);
    }
  });

  it("地域の行を足して全体より多い分は、両方に入ると説明した数と同じになる", () => {
    for (const d of HUBS) {
      const rows = [...getAreaChildren(d), ...getExtraPrefectureRegions(d).map((e) => e.region)];
      const sum = rows.reduce((n, r) => n + r.spots.length, 0);
      const explained = getHubOverlaps(d).reduce((n, o) => n + o.count * (o.names.length - 1), 0);
      expect(sum - explained, d.slug).toBe(getAreaRegion(d.slug)!.spots.length);
    }
  });

  it("どの釣り場も、同じ親ページの中では3つ以上の地域に入らない（説明文が2つの地域と書いているため）", () => {
    for (const d of HUBS) for (const o of getHubOverlaps(d)) expect(o.names.length, d.slug).toBe(2);
  });
});
