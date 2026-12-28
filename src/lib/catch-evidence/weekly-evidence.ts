/**
 * 釣果週報の表（全期間）から、スポット×魚種の根拠をまとめる（純関数）。
 *
 * 週報は「日付・出典つきの、釣り場ごとの釣果」。サイトでは直近4週間の「最新釣果」表示にしか
 * 使っていないが、全期間ぶんを集めると「その釣り場で、どの月に、何週ぶん釣果が出たか」になる。
 *
 * 根拠にする行:
 *  - 表のスポットのセルが /spots/{slug} にリンクされている行だけ（名前の推測では結び付けない）
 *  - 統合で非公開になった slug は、統合先のスポットに付け替える
 *  - 船・沖・渡船の釣果は除く（その釣り場の岸から釣れた根拠にならない）
 *  - 淡水魚として登録されている魚が海の釣り場の行に出てきたら除く（タナゴ→ウミタナゴ だけ読み替える）
 *
 * データは import しない（スポットと魚種は引数で受け取る）。
 */
import { normalizeFishCell, type FishNameIndex } from "./fish-names";

export interface WeeklyRawRow {
  /** 表のスポット表記 */
  spot: string;
  /** /spots/{slug} にリンクされていればその slug */
  spotSlug: string | null;
  fish: string;
  size: string;
  method: string;
  heat: number;
}

export interface WeeklyRawReport {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  publishedAt: string | null;
  /** 例 "2026-11-week2" */
  week: string | null;
  area: string | null;
  period: string | null;
  rows: WeeklyRawRow[];
}

export interface WeeklyFishEvidence {
  /** 釣果が出た月（1〜12・昇順） */
  months: number[];
  /** 釣果が出た週報の本数 */
  weeks: number;
  /** いちばん新しい週報の slug */
  last: string;
}

export interface WeeklyEvidence {
  /** スポット slug → 魚種 slug → 根拠 */
  spots: Record<string, Record<string, WeeklyFishEvidence>>;
  stats: {
    reports: number;
    rows: number;
    linkedRows: number;
    boatRows: number;
    unknownSpotRows: number;
    usedRows: number;
    spots: number;
    pairs: number;
    from: string | null;
    to: string | null;
  };
  /** マスタに対応づけられなかった表記 → 出現行数 */
  unmatched: Record<string, number>;
}

const METHOD_BOAT_RE =
  /船|ボート|筏|ドーム|(?<!フ)カセ|かかり釣り|イカメタル|バチコン|ティップラン|タイラバ(?!の足元)|一つテンヤ|ひとつテンヤ|(?<!ショア)ジギング/;
const SPOT_BOAT_RE = /船|ボート|カセ|遊漁|乗合|渡船|沖磯|港発|丸(?=[）)・＝/／]|$)/;

/**
 * 船・沖・渡船の釣果の行か。釣り方（「船釣り」「タイラバ」「カセ釣り」）か、スポット表記
 * （「明石港（ボート）」「すさみ・磯（岩元渡船）」「石巻沖（…おおとく丸）」）で判定する。
 * 「フカセ」「ショアジギング」「タイラバの足元落とし込み」は岸からの釣りなので含めない。
 */
export function isBoatRow(row: Pick<WeeklyRawRow, "spot" | "method">): boolean {
  return METHOD_BOAT_RE.test(row.method ?? "") || SPOT_BOAT_RE.test(row.spot ?? "");
}

/**
 * 週報が扱っている月。週報は公開日の前の1週間の釣果をまとめるので、公開日の3日前の月にする
 * （12/2 公開の週報は 11月の釣果）。
 */
export function evidenceMonth(publishedAt: string | null): number | null {
  if (!publishedAt) return null;
  const t = Date.parse(`${publishedAt.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(t)) return null;
  return new Date(t - 3 * 86_400_000).getUTCMonth() + 1;
}

export interface WeeklyEvidenceOptions {
  fishIndex: FishNameIndex;
  /** slug（統合前のものを含む）→ 公開中のスポット。無ければ null */
  resolveSpot: (slug: string) => { slug: string; isSea: boolean } | null;
  /** 魚種 slug → 分類 */
  fishCategory: (slug: string) => "sea" | "freshwater" | "brackish" | undefined;
}

/** 海の釣り場の行に出てきた淡水魚の読み替え（週報の「タナゴ」は海ではウミタナゴ） */
const SEA_READING: Readonly<Record<string, string>> = { tanago: "umitanago" };

export function buildWeeklyEvidence(reports: readonly WeeklyRawReport[], opts: WeeklyEvidenceOptions): WeeklyEvidence {
  const acc = new Map<string, Map<string, { months: Set<number>; reports: Set<string>; last: string; lastAt: string }>>();
  const unmatched: Record<string, number> = {};
  const stats = { reports: 0, rows: 0, linkedRows: 0, boatRows: 0, unknownSpotRows: 0, usedRows: 0 };
  const weeks: string[] = [];

  for (const report of reports) {
    stats.reports++;
    if (report.week) weeks.push(report.week);
    const month = evidenceMonth(report.publishedAt);
    for (const row of report.rows) {
      stats.rows++;
      if (!row.spotSlug) continue;
      stats.linkedRows++;
      if (isBoatRow(row)) {
        stats.boatRows++;
        continue;
      }
      const spot = opts.resolveSpot(row.spotSlug);
      if (!spot) {
        stats.unknownSpotRows++;
        continue;
      }
      const cell = normalizeFishCell(row.fish, opts.fishIndex);
      for (const u of cell.unmatched) unmatched[u] = (unmatched[u] ?? 0) + 1;
      let used = false;
      for (const raw of cell.slugs) {
        let fish = raw;
        if (spot.isSea && opts.fishCategory(fish) === "freshwater") {
          if (!SEA_READING[fish]) continue;
          fish = SEA_READING[fish];
        }
        used = true;
        let byFish = acc.get(spot.slug);
        if (!byFish) acc.set(spot.slug, (byFish = new Map()));
        let e = byFish.get(fish);
        if (!e) byFish.set(fish, (e = { months: new Set(), reports: new Set(), last: report.slug, lastAt: "" }));
        if (month) e.months.add(month);
        e.reports.add(report.slug);
        const at = report.publishedAt ?? "";
        if (at >= e.lastAt) {
          e.lastAt = at;
          e.last = report.slug;
        }
      }
      if (used) stats.usedRows++;
    }
  }

  const spots: WeeklyEvidence["spots"] = {};
  let pairs = 0;
  for (const spotSlug of [...acc.keys()].sort()) {
    const byFish = acc.get(spotSlug)!;
    spots[spotSlug] = {};
    for (const fish of [...byFish.keys()].sort()) {
      const e = byFish.get(fish)!;
      spots[spotSlug][fish] = { months: [...e.months].sort((a, b) => a - b), weeks: e.reports.size, last: e.last };
      pairs++;
    }
  }
  weeks.sort();
  return {
    spots,
    stats: { ...stats, spots: Object.keys(spots).length, pairs, from: weeks[0] ?? null, to: weeks.at(-1) ?? null },
    unmatched,
  };
}
