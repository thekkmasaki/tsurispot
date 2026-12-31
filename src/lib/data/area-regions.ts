/**
 * サーバー専用: 地域の呼び名（area-name-defs.ts）に入る釣り場を決め、比較・一覧・カレンダーを計算する。
 *
 * - 釣り場は住所の市町村で決める。region.areaName は付与のゆれがあるため使わない。
 * - 市の一部だけが範囲に入る場合は AREA_LIMITS で座標か住所の語で絞る。
 * - 全面釣り禁止の釣り場は件数・おすすめ・一覧に入れず、「釣り禁止・制限のある場所」にだけ出す。
 * - 釣れる魚・時期・設備の数はすべて掲載データの集計。ここで推測の文は作らない。
 *
 * fishingSpots を import するため **クライアントコンポーネントから import 禁止**（list-spot.ts と同じ運用規約）。
 */
import type { FishingSpot } from "@/types";
import { AREA_NAME_DEFS, type AreaNameDef } from "./area-name-defs";
import { fishingSpots } from "./spots";
import { getAreaMunicipalityName, getAreaRepSlug } from "./area-groups";
import { parseStationWalk, TRAIN_WALK_MAX_MINUTES } from "./station-access";
import { isFullyBanned } from "@/lib/full-ban";
import { haversineKm } from "@/lib/geo/distance";
import { getSpotCategory } from "@/lib/spot-category";
import {
  formatMonthRanges,
  getSpotRestrictionSummary,
  isMonthInRange,
  RESTRICTION_LEVEL_ORDER,
  type SpotRestrictionSummary,
} from "@/lib/spot-restrictions";

type Limit = (s: FishingSpot, municipality: string) => boolean;

/** 牡鹿半島（石巻市の半島部と女川町）。仙台湾・三陸海岸との切り分けにも使う */
const isOshika = (s: FishingSpot) => s.longitude > 141.38 && s.latitude < 38.48;
/** 渥美半島の三河湾側か（半島の背骨をおおまかな線で分ける。伊良湖岬の先端は遠州灘側） */
const isAtsumiBaySide = (s: FishingSpot) =>
  s.longitude > 137.04 && s.latitude > 34.6 + (s.longitude - 137.1) * 0.35;

/** 市町村の一部だけが範囲に入る呼び名の絞り込み。ここに無い呼び名は市町村の全域 */
export const AREA_LIMITS: Record<string, Limit> = {
  okhotsk: (s, m) => m !== "稚内市" || s.longitude >= 141.93,
  "tsugaru-strait": (s, m) => {
    if (m === "むつ市") return s.latitude > 41.35;
    if (m === "東通村") return s.latitude > 41.36;
    if (m === "外ヶ浜町") return s.latitude > 41.15;
    return true;
  },
  "mutsu-bay": (s, m) => {
    if (m === "むつ市") return s.latitude <= 41.35;
    if (m === "外ヶ浜町") return s.latitude <= 41.15;
    return true;
  },
  sanriku: (s, m) => {
    if (m === "八戸市") return s.latitude < 40.545 && s.longitude > 141.55;
    if (m === "石巻市") return isOshika(s) || s.latitude > 38.5;
    return true;
  },
  oshika: (s) => isOshika(s),
  "sendai-bay": (s, m) => m !== "石巻市" || (!isOshika(s) && s.latitude <= 38.5),
  uchibo: (s, m) => {
    if (m === "富津市") return s.latitude < 35.32;
    if (m === "南房総市") return s.latitude > 34.98 && s.longitude < 139.87;
    if (m === "館山市") return s.latitude >= 34.972;
    return true;
  },
  sotobo: (s, m) => {
    if (m === "南房総市") return !(s.latitude > 34.98 && s.longitude < 139.87);
    if (m === "館山市") return s.latitude < 34.972;
    if (m === "いすみ市") return s.latitude <= 35.31;
    return true;
  },
  kujukuri: (s, m) => m !== "いすみ市" || s.latitude > 35.31,
  "tokyo-bay": (s, m) => {
    if (m === "富津市") return s.latitude >= 35.3;
    if (m === "横須賀市") return s.longitude > 139.6 && s.latitude >= 35.25;
    return true;
  },
  "higashi-izu": (s, m) => m !== "下田市" || (s.latitude >= 34.655 && s.longitude > 138.96),
  "nishi-izu": (s, m) => m !== "沼津市" || (s.latitude < 35.035 && s.longitude < 138.8),
  "suruga-bay": (s, m) => {
    if (m === "南伊豆町") return s.longitude < 138.845;
    if (m === "御前崎市") return s.longitude > 138.2;
    return true;
  },
  "enshu-nada": (s, m) => {
    if (m === "御前崎市") return s.longitude <= 138.226;
    if (m === "浜松市" || m === "湖西市") return s.latitude < 34.685;
    if (m === "豊橋市") return s.latitude < 34.7;
    if (m === "田原市") return !isAtsumiBaySide(s);
    return true;
  },
  hamanako: (s) => s.latitude >= 34.67 && s.longitude < 137.68,
  "mikawa-bay": (s, m) => {
    if (m === "豊橋市") return s.latitude >= 34.7;
    if (m === "田原市") return isAtsumiBaySide(s);
    return true;
  },
  "ise-bay": (s, m) => (m === "南知多町" || m === "美浜町" ? s.longitude < 136.94 : true),
  "kii-channel": (s, m) => m !== "鳴門市" || s.latitude < 34.235,
  "shimane-peninsula": (s) => s.latitude > 35.39,
  kanmon: (s) =>
    s.latitude > 33.86 &&
    s.latitude < 34.0 &&
    s.longitude > 130.84 &&
    s.longitude < 131.03 &&
    !s.name.includes("新門司"),
  shimanami: (s) => /向島|因島|瀬戸田|上浦|大三島|伯方|宮窪|吉海/.test(s.address),
  "ariake-sea": (s, m) => {
    // 橘湾に面した側（雲仙市小浜・諫早市有喜など）は有明海ではない
    if (m === "雲仙市") return s.latitude > 32.79;
    if (m === "南島原市") return s.longitude > 130.18;
    if (m === "諫早市") return s.latitude > 32.85;
    return true;
  },
  goto: (s, m) => m !== "佐世保市" || s.address.includes("宇久"),
  "nippo-coast": (s, m) => m !== "大分市" || s.address.includes("佐賀関"),
  "nichinan-coast": (s, m) => m !== "宮崎市" || s.latitude < 31.83,
  biwako: (s) => !/余呉湖|朽木|上流|愛知川（東近江）/.test(s.name),
  kasumigaura: (s) => /霞ヶ浦|霞ケ浦|北浦|浮島|外浪逆浦|鰐川|常陸利根/.test(s.name + s.description),
  "fuji-goko": (s) => /山中湖|河口湖|西湖|精進湖|本栖湖/.test(s.name + s.address),
};

/** 住所から都道府県・郵便番号を落とす */
function localAddress(s: FishingSpot): string {
  const a = s.address.replace(/〒?\s*\d{3}-?\d{4}/, "").trim();
  const p = s.region.prefecture;
  return a.startsWith(p) ? a.slice(p.length) : a;
}

/**
 * 住所がその市町村のものか。「蒲郡市」「四日市市」のように名前に郡・市を含む市があるため、
 * 先頭一致か「◯◯郡」の直後だけを認める。
 */
export function isInMunicipality(s: FishingSpot, municipality: string): boolean {
  const a = localAddress(s);
  const i = a.indexOf(municipality);
  return i === 0 || (i > 0 && /(郡|支庁|八丈島|\s)$/.test(a.slice(0, i)));
}

export interface MunicipalityGroup {
  prefecture: string;
  name: string;
  /** 市区町村のエリアページ。無ければ null */
  areaSlug: string | null;
  /** 釣りができる海（湖のページでは湖）の釣り場。全面禁止は含まない */
  spots: FishingSpot[];
  topFish: string[];
  /** 「堤防4、砂浜3」のような地形の内訳 */
  terrain: string;
  easyCount: number;
  restrictedCount: number;
}

export interface AreaRegion {
  def: AreaNameDef;
  prefectures: string[];
  /** 釣りができる釣り場（川・池・管理釣り場を除く。湖のページは川も含む） */
  spots: FishingSpot[];
  /** 川・池・管理釣り場など、海や湖の釣り場以外 */
  others: FishingSpot[];
  municipalities: MunicipalityGroup[];
  restricted: { spot: FishingSpot; summary: SpotRestrictionSummary }[];
  bannedCount: number;
  fishCalendar: { name: string; slug: string; spotCount: number; months: number[] }[];
  /** 掲載データで釣れる魚が多い月（「5〜11月」） */
  bestMonths: string;
}

const defBySlug = new Map(AREA_NAME_DEFS.map((d) => [d.slug, d]));

export function getAreaNameDef(slug: string): AreaNameDef | undefined {
  return defBySlug.get(slug);
}

/** 「噴火湾（内浦湾）」 */
export function areaDisplayName(def: Pick<AreaNameDef, "name" | "alias">): string {
  return def.alias ? `${def.name}（${def.alias}）` : def.name;
}

const spotsByPref = new Map<string, FishingSpot[]>();
for (const s of fishingSpots) {
  const l = spotsByPref.get(s.region.prefecture);
  if (l) l.push(s);
  else spotsByPref.set(s.region.prefecture, [s]);
}

function isMainSpot(def: AreaNameDef, s: FishingSpot): boolean {
  const c = getSpotCategory(s);
  if (def.kind === "lake") return !s.isManagedPond && (c === "lake" || c === "river" || c === "sea");
  return c === "sea" || s.facilityKind === "kaijo";
}

/** 一覧の並び: 制限の無い釣り場 → 制限あり → 評価順 */
function byPreference(a: FishingSpot, b: FishingSpot): number {
  const ra = getSpotRestrictionSummary(a) ? 1 : 0;
  const rb = getSpotRestrictionSummary(b) ? 1 : 0;
  return ra - rb || b.rating - a.rating || a.slug.localeCompare(b.slug);
}

/** 初めて・家族でも行きやすい: 初心者向け・トイレと駐車場あり・釣り禁止や危険の記載なし */
export function isEasySpot(s: FishingSpot): boolean {
  return (
    s.difficulty === "beginner" &&
    s.hasToilet &&
    s.hasParking &&
    !s.fishingBan &&
    s.safetyLevel !== "danger" &&
    s.safetyLevel !== "caution" &&
    s.spotType !== "rocky"
  );
}

const TERRAIN_LABEL: Partial<Record<FishingSpot["spotType"], string>> = {
  port: "港",
  breakwater: "堤防",
  pier: "桟橋・海釣り施設",
  beach: "砂浜",
  surf: "砂浜",
  rocky: "磯",
  river: "川",
  lake: "湖",
  pond: "池",
};

export function terrainLabel(s: FishingSpot): string {
  if (s.facilityKind === "kaijo") return "海上釣り堀";
  return TERRAIN_LABEL[s.spotType] ?? "釣り場";
}

function countTerrain(spots: FishingSpot[]): string {
  const m = new Map<string, number>();
  for (const s of spots) m.set(terrainLabel(s), (m.get(terrainLabel(s)) ?? 0) + 1);
  return [...m.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([k, n]) => `${k}${n}`)
    .join("、");
}

function countFish(spots: FishingSpot[]): { name: string; slug: string; count: number }[] {
  const m = new Map<string, { name: string; slug: string; count: number }>();
  for (const s of spots) {
    const seen = new Set<string>();
    for (const cf of s.catchableFish) {
      if (seen.has(cf.fish.slug)) continue;
      seen.add(cf.fish.slug);
      const cur = m.get(cf.fish.slug);
      if (cur) cur.count++;
      else m.set(cf.fish.slug, { name: cf.fish.name, slug: cf.fish.slug, count: 1 });
    }
  }
  return [...m.values()].sort((a, b) => b.count - a.count || a.slug.localeCompare(b.slug));
}

const CALENDAR_FISH = 10;

function buildCalendar(spots: FishingSpot[]): Pick<AreaRegion, "fishCalendar" | "bestMonths"> {
  const total = Array<number>(12).fill(0);
  const perFish = new Map<string, Set<string>[]>();
  for (const s of spots) {
    for (const cf of s.catchableFish) {
      let row = perFish.get(cf.fish.slug);
      if (!row) perFish.set(cf.fish.slug, (row = Array.from({ length: 12 }, () => new Set<string>())));
      for (let m = 1; m <= 12; m++) {
        if (isMonthInRange(m, cf.monthStart, cf.monthEnd)) row[m - 1].add(s.slug);
      }
    }
  }
  for (const row of perFish.values()) row.forEach((set, i) => (total[i] += set.size));
  const max = Math.max(...total);
  const best = total.flatMap((n, i) => (max > 0 && n >= max * 0.85 ? [i + 1] : []));
  const fishCalendar = countFish(spots)
    .slice(0, CALENDAR_FISH)
    .map((f) => ({
      name: f.name,
      slug: f.slug,
      spotCount: f.count,
      months: (perFish.get(f.slug) ?? []).map((set) => set.size),
    }));
  return { fishCalendar, bestMonths: formatMonthRanges(best) };
}

function buildRestricted(spots: FishingSpot[]): AreaRegion["restricted"] {
  return spots
    .flatMap((spot) => {
      const summary = getSpotRestrictionSummary(spot);
      return summary ? [{ spot, summary }] : [];
    })
    .sort(
      (a, b) =>
        RESTRICTION_LEVEL_ORDER[a.summary.level] - RESTRICTION_LEVEL_ORDER[b.summary.level] ||
        a.spot.slug.localeCompare(b.spot.slug),
    );
}

function summarize(
  def: AreaNameDef,
  prefectures: string[],
  all: FishingSpot[],
  municipalities: MunicipalityGroup[],
): AreaRegion {
  const main = all.filter((s) => isMainSpot(def, s));
  const spots = main.filter((s) => !isFullyBanned(s)).sort(byPreference);
  return {
    def,
    prefectures,
    spots,
    others: all.filter((s) => !isMainSpot(def, s) && !isFullyBanned(s)).sort(byPreference),
    municipalities,
    restricted: buildRestricted(main),
    bannedCount: main.length - spots.length,
    ...buildCalendar(spots),
  };
}

/** 市区町村名からエリアページの slug を引く（その市区町村のページである場合だけ） */
function areaSlugOf(municipality: string, spots: FishingSpot[]): string | null {
  for (const s of spots) {
    const rep = getAreaRepSlug(s.region.slug);
    if (getAreaMunicipalityName(rep) === municipality) return rep;
  }
  return null;
}

const cache = new Map<string, AreaRegion>();

export function getAreaRegion(slug: string): AreaRegion | undefined {
  const hit = cache.get(slug);
  if (hit) return hit;
  const def = defBySlug.get(slug);
  if (!def) return undefined;

  let region: AreaRegion;
  if (def.kind === "hub") {
    const children = getAreaChildren(def);
    const seen = new Map<string, FishingSpot>();
    for (const c of children) {
      for (const s of [...c.spots, ...c.others, ...c.restricted.map((r) => r.spot)]) seen.set(s.slug, s);
    }
    for (const p of def.extraPrefectures ?? []) for (const s of spotsByPref.get(p) ?? []) seen.set(s.slug, s);
    const prefectures = [...new Set([...children.flatMap((c) => c.prefectures), ...(def.extraPrefectures ?? [])])];
    region = summarize(def, prefectures, [...seen.values()], []);
  } else {
    const limit = AREA_LIMITS[slug];
    const all: FishingSpot[] = [];
    const municipalities: MunicipalityGroup[] = [];
    for (const [prefecture, names] of Object.entries(def.members ?? {})) {
      for (const name of names) {
        const inside = (spotsByPref.get(prefecture) ?? []).filter(
          (s) => isInMunicipality(s, name) && (!limit || limit(s, name)),
        );
        all.push(...inside);
        const spots = inside.filter((s) => isMainSpot(def, s) && !isFullyBanned(s)).sort(byPreference);
        if (spots.length === 0) continue;
        municipalities.push({
          prefecture,
          name,
          areaSlug: areaSlugOf(name, inside),
          spots,
          topFish: countFish(spots).slice(0, 3).map((f) => f.name),
          terrain: countTerrain(spots),
          easyCount: spots.filter(isEasySpot).length,
          restrictedCount: spots.filter((s) => getSpotRestrictionSummary(s)).length,
        });
      }
    }
    region = summarize(def, Object.keys(def.members ?? {}), all, municipalities);
  }
  cache.set(slug, region);
  return region;
}

/** hub に含まれる呼び名 */
export function getAreaChildren(def: AreaNameDef): AreaRegion[] {
  return (def.children ?? []).flatMap((c) => getAreaRegion(c) ?? []);
}

/** hub に県まるごとで加える県。比較表に県の行として出す */
export function getExtraPrefectureRegions(def: AreaNameDef): { prefecture: string; region: AreaRegion }[] {
  return (def.extraPrefectures ?? []).map((prefecture) => ({
    prefecture,
    region: summarize(def, [prefecture], spotsByPref.get(prefecture) ?? [], []),
  }));
}

/** hub の比較表に出す1行分 */
export function summarizeForHub(r: AreaRegion) {
  return {
    topFish: countFish(r.spots).slice(0, 3).map((f) => f.name),
    terrain: countTerrain(r.spots),
    easyCount: r.spots.filter(isEasySpot).length,
    restrictedCount: r.restricted.length,
  };
}

/**
 * hub の比較表で、2つ以上の地域に入っている釣り場の数（「東伊豆と南伊豆に3か所」）。
 * 表の数を足すと hub 全体の数より多くなる理由を、ページで説明するために使う。
 */
export function getHubOverlaps(def: AreaNameDef): { names: string[]; count: number }[] {
  const namesBySpot = new Map<string, string[]>();
  for (const c of getAreaChildren(def)) {
    for (const s of c.spots) namesBySpot.set(s.slug, [...(namesBySpot.get(s.slug) ?? []), c.def.name]);
  }
  const groups = new Map<string, { names: string[]; count: number }>();
  for (const names of namesBySpot.values()) {
    if (names.length < 2) continue;
    const key = names.join("|");
    const g = groups.get(key) ?? { names, count: 0 };
    g.count++;
    groups.set(key, g);
  }
  return [...groups.values()].sort((a, b) => b.count - a.count);
}

/** この呼び名を含む hub */
export function getParentAreas(slug: string): AreaNameDef[] {
  return AREA_NAME_DEFS.filter((d) => d.children?.includes(slug));
}

export interface AreaPick {
  key: "easy" | "station" | "sand" | "rock";
  title: string;
  lead: string;
  items: { spot: FishingSpot; reason: string }[];
}

const PICK_LIMIT = 5;

function facilityText(s: FishingSpot): string {
  return [
    s.hasParking && "駐車場",
    s.hasToilet && "トイレ",
    s.hasConvenienceStore && "近くにコンビニ",
    s.hasRentalRod && "貸し竿",
  ]
    .filter(Boolean)
    .join("・");
}

function fishText(s: FishingSpot, match?: RegExp): string {
  const names = [
    ...new Set(s.catchableFish.filter((cf) => !match || match.test(cf.method)).map((cf) => cf.fish.name)),
  ];
  return names.slice(0, 3).join("・");
}

/** これより近い釣り場は同じ場所の別名とみなし、おすすめに並べない（片瀬漁港が2つの名前で載っているなど） */
const SAME_PLACE_KM = 0.7;

function pickSpread<T>(items: T[], spotOf: (x: T) => FishingSpot): T[] {
  const out: T[] = [];
  for (const x of items) {
    const s = spotOf(x);
    const near = out.some((o) => {
      const t = spotOf(o);
      return haversineKm(s.latitude, s.longitude, t.latitude, t.longitude) < SAME_PLACE_KM;
    });
    if (!near) out.push(x);
    if (out.length >= PICK_LIMIT) break;
  }
  return out;
}

/** 渡船でしか行けない場所か（思い立って行ける場所ではないので、おすすめに出さない） */
const needsBoat = (s: FishingSpot) => /渡船|渡し船|瀬渡し|船で渡/.test(s.accessInfo);

/** 目的別の選び方。釣り禁止（一部を含む）の釣り場はどの目的にも出さない */
export function getAreaPicks(r: AreaRegion): AreaPick[] {
  const open = r.spots.filter((s) => !s.fishingBan && !needsBoat(s));
  const free = open.filter((s) => !getSpotRestrictionSummary(s));
  const picks: AreaPick[] = [];

  const easy = pickSpread(open.filter(isEasySpot), (s) => s);
  picks.push({
    key: "easy",
    title: "初めて・家族で行くなら",
    lead: "初心者向けで、駐車場とトイレの両方がある釣り場です。",
    items: easy.map((spot) => ({ spot, reason: [facilityText(spot), fishText(spot)].filter(Boolean).join("／") })),
  });

  const station = pickSpread(
    open
      .flatMap((spot) => {
        const w = parseStationWalk(spot.accessInfo);
        return w && w.minutes <= TRAIN_WALK_MAX_MINUTES ? [{ spot, w }] : [];
      })
      .sort((a, b) => a.w.minutes - b.w.minutes),
    (x) => x.spot,
  );
  picks.push({
    key: "station",
    title: "電車で行くなら",
    lead: `駅から歩いて${TRAIN_WALK_MAX_MINUTES}分以内と案内のある釣り場です。`,
    items: station.map(({ spot, w }) => ({ spot, reason: `${w.station}から徒歩${w.minutes}分` })),
  });

  const sand = pickSpread(
    free.filter((s) => s.spotType === "beach" || s.spotType === "surf"),
    (s) => s,
  );
  picks.push({
    key: "sand",
    title: "砂浜から投げるなら",
    lead: "釣り方の制限の登録がない砂浜です。海水浴の時期は浜ごとの決まりを確かめてください。",
    items: sand.map((spot) => ({ spot, reason: [fishText(spot), facilityText(spot)].filter(Boolean).join("／") })),
  });

  const rock = pickSpread(
    free.filter((s) => s.spotType === "rocky"),
    (s) => s,
  );
  picks.push({
    key: "rock",
    title: "磯に立つなら（経験者向け）",
    lead: "足場が悪く波をかぶる場所があります。ライフジャケットと磯靴を着け、1人では行かないでください。",
    items: rock.map((spot) => ({ spot, reason: fishText(spot) })),
  });

  return picks.filter((p) => p.items.length >= 2);
}

/** 釣り場が入っている呼び名（hub を除く。範囲の狭い順） */
let bySpot: Map<string, AreaNameDef[]> | null = null;
export function getAreaNamesForSpot(spotSlug: string): AreaNameDef[] {
  if (!bySpot) {
    bySpot = new Map();
    const leaves = AREA_NAME_DEFS.filter((d) => d.kind !== "hub")
      .map((d) => getAreaRegion(d.slug)!)
      .sort((a, b) => a.spots.length - b.spots.length);
    for (const r of leaves) {
      for (const s of [...r.spots, ...r.others, ...r.restricted.map((x) => x.spot)]) {
        const l = bySpot.get(s.slug) ?? [];
        if (!l.includes(r.def)) l.push(r.def);
        bySpot.set(s.slug, l);
      }
    }
  }
  return bySpot.get(spotSlug) ?? [];
}

/** 釣り場の集まり（市区町村ページなど）の過半が入っている呼び名 */
export function getAreaNamesForSpots(spots: FishingSpot[]): AreaNameDef[] {
  const n = new Map<AreaNameDef, number>();
  for (const s of spots) for (const d of getAreaNamesForSpot(s.slug)) n.set(d, (n.get(d) ?? 0) + 1);
  return [...n.entries()]
    .filter(([, c]) => c * 2 >= spots.length)
    .sort((a, b) => b[1] - a[1])
    .map(([d]) => d);
}

function centroid(r: AreaRegion): { lat: number; lng: number } {
  const n = r.spots.length || 1;
  return {
    lat: r.spots.reduce((a, s) => a + s.latitude, 0) / n,
    lng: r.spots.reduce((a, s) => a + s.longitude, 0) / n,
  };
}

/** これより遠い呼び名は「近く」に出さない（沖縄に薩摩半島が並ぶのを防ぐ） */
const NEARBY_MAX_KM = 250;

/** 近い呼び名（中心どうしの直線距離順。hub と、自分の親子は除く） */
export function getNearbyAreas(slug: string, limit = 5): AreaNameDef[] {
  const self = getAreaRegion(slug);
  if (!self) return [];
  const c = centroid(self);
  return AREA_NAME_DEFS.filter((d) => d.kind !== "hub" && d.slug !== slug && !self.def.children?.includes(d.slug))
    .map((d) => {
      const o = centroid(getAreaRegion(d.slug)!);
      return { d, km: haversineKm(c.lat, c.lng, o.lat, o.lng) };
    })
    .filter((x) => x.km <= NEARBY_MAX_KM)
    .sort((a, b) => a.km - b.km)
    .slice(0, limit)
    .map((x) => x.d);
}
