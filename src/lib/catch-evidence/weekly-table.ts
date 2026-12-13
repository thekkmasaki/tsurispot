/**
 * 釣果週報の記事HTMLから「釣果速報（一覧）」表の行を取り出す。
 *
 * 表のかたちは時期で違う:
 *   - 2026-03 の初期は4列（スポット・魚種・釣り方・好調度）、以降は5列（＋サイズ）
 *   - 見出しセル（th）は <thead> ではなく、<tbody> の1行目に入っている記事が多い
 *   - 見出しの言い回しも揺れる（スポット／釣り場／エリア、魚種／釣果 など）
 *   - 「釣果速報」という見出しが無い記事もある（その場合は見出し行に魚種の列がある最初の表を使う）
 *
 * ここは「CMSにある表の写し」を作るだけ。魚名の正規化・スポットの照合は weekly-evidence.ts の役割。
 */

export interface WeeklyReportRow {
  /** スポット欄の文字（リンクの有無に関係なく） */
  spot: string;
  /** スポット欄が /spots/<slug> へのリンクなら、その slug */
  spotSlug: string | null;
  fish: string;
  size: string;
  method: string;
  /** 好調度（🔥の数） */
  heat: number;
}

type ColumnName = "spot" | "fish" | "size" | "method" | "heat";
type ColumnIndex = Partial<Record<ColumnName, number>> & { spot: number; fish: number };

const COLUMN_OF: [RegExp, ColumnName][] = [
  [/スポット|釣り場|ポイント|場所|エリア/, "spot"],
  [/魚種|魚|釣果/, "fish"],
  [/サイズ|型|大きさ/, "size"],
  [/釣り方|仕掛|釣法/, "method"],
  [/好調度|調子|状況/, "heat"],
];

const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, "&");

const text = (s: string) => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

const tablesOf = (html: string) => [...html.matchAll(/<table[\s\S]*?<\/table>/gi)].map((m) => m[0]);

/** 表の1行目にある見出しセル（th）。thead でも tbody でも同じように読む */
function headerCells(table: string): string[] {
  const firstRow = /<tr[^>]*>([\s\S]*?)<\/tr>/i.exec(table)?.[1] ?? "";
  return [...firstRow.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => text(m[1]));
}

/** 見出しセルの並びから列の位置を決める。見出しが読めない表は列数から推定（5列=サイズあり、4列=なし） */
function columnIndex(header: string[], width: number): ColumnIndex {
  const idx: Partial<Record<ColumnName, number>> = {};
  header.forEach((h, i) => {
    for (const [re, name] of COLUMN_OF) {
      if (idx[name] === undefined && re.test(h)) {
        idx[name] = i;
        break;
      }
    }
  });
  if (idx.spot !== undefined && idx.fish !== undefined) return idx as ColumnIndex;
  return width >= 5 ? { spot: 0, fish: 1, size: 2, method: 3, heat: 4 } : { spot: 0, fish: 1, method: 2, heat: 3 };
}

const hasFishColumn = (table: string) => headerCells(table).some((h) => COLUMN_OF[1][0].test(h));

/** 「釣果速報」の見出しの後ろにある最初の表。無ければ、見出し行に魚種の列がある最初の表 */
function pickTable(html: string): string {
  const at = html.search(/釣果速報/);
  if (at >= 0) {
    const after = tablesOf(html.slice(at))[0];
    if (after) return after;
  }
  const all = tablesOf(html);
  return all.find(hasFishColumn) ?? "";
}

/** 記事HTML → 「釣果速報（一覧）」表の行 */
export function parseReportRows(html: string | null | undefined): WeeklyReportRow[] {
  const table = pickTable(html ?? "");
  if (!table) return [];
  const header = headerCells(table);
  const rows: WeeklyReportRow[] = [];
  for (const tr of table.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => c[1]);
    if (cells.length < 3) continue;
    const col = columnIndex(header, cells.length);
    const spotCell = cells[col.spot] ?? "";
    const spotSlug =
      /href="(?:https?:\/\/(?:www\.)?tsurispot\.com)?\/spots\/([a-z0-9-]+)\/?"/i.exec(spotCell)?.[1] ?? null;
    const heatCell = col.heat !== undefined ? (cells[col.heat] ?? "") : "";
    rows.push({
      spot: text(spotCell),
      spotSlug,
      fish: text(cells[col.fish] ?? ""),
      size: col.size !== undefined ? text(cells[col.size] ?? "") : "",
      method: col.method !== undefined ? text(cells[col.method] ?? "") : "",
      heat: (heatCell.match(/🔥/g) ?? []).length,
    });
  }
  return rows;
}

/** 冒頭やタイトルにある対象期間（例 "3/14〜3/20"）。無ければ null */
export function reportPeriod(title: string, html: string | null | undefined): string | null {
  const head = `${title} ${text((html ?? "").slice(0, 1500))}`;
  const m = /(\d{1,2})\/(\d{1,2})\s*[〜～~-]\s*(\d{1,2})\/(\d{1,2})/.exec(head);
  return m ? `${+m[1]}/${+m[2]}〜${+m[3]}/${+m[4]}` : null;
}
