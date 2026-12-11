#!/usr/bin/env node
/**
 * 釣果週報（microCMS の blogs）の「釣果速報（一覧）」表を全期間ぶん読み、行のまま書き出す。
 *
 *   node scripts/catch-evidence/fetch-weekly-reports.mjs            # data/weekly-raw.json を更新
 *   node scripts/catch-evidence/fetch-weekly-reports.mjs --stdout   # 書き込まずに件数だけ表示
 *
 * 目的: 週報は「日付・出典つきの、釣り場ごとの釣果」なのに、サイトでは直近4週間の「最新釣果」表示にしか
 * 使っていない。全期間ぶんを集めて、スポット×魚種の根拠（build-evidence.mjs）にする。
 *
 * 取得元（scripts/sns/weekly-carousel/data.mjs と同じ二段構え）:
 *   - MICROCMS_API_KEY があれば microCMS API（環境変数、無ければ .env.local）
 *   - 無ければ公開サイト（sitemap.xml → 各記事のHTML）
 *
 * ここでは「CMSにある表の写し」だけを作る。魚名の正規化・スポットの照合はしない（build-evidence.mjs の役割）。
 * 表は 2026-03 の初期が4列（スポット・魚種・釣り方・好調度）、以降が5列（＋サイズ）。見出し行で列を判定する。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "scripts/catch-evidence/data/weekly-raw.json");
const SITE = "https://tsurispot.com";
const STDOUT_ONLY = process.argv.includes("--stdout");

// ── 取得 ────────────────────────────────────────────────

function envValue(name) {
  if (process.env[name]) return process.env[name].trim();
  const envPath = path.join(ROOT, ".env.local");
  if (!existsSync(envPath)) return "";
  const line = readFileSync(envPath, "utf-8").split("\n").find((l) => l.trim().startsWith(`${name}=`));
  return line ? line.split("=").slice(1).join("=").trim().replace(/^["']|["']$/g, "") : "";
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchRetry(url, init, attempts = 4) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, init);
      if (res.status !== 429 && res.status < 500) return res;
      lastErr = new Error(`HTTP ${res.status}`);
    } catch (e) {
      lastErr = e;
    }
    await sleep(1000 * 2 ** i);
  }
  throw lastErr;
}

/** microCMS から週報記事をすべて取る（slug が chouka-shuho、またはタイトルが週報・釣果速報） */
async function fetchFromCms(key, domain) {
  const base = `https://${domain}.microcms.io/api/v1/blogs`;
  const headers = { "X-MICROCMS-API-KEY": key };
  const filters = "slug[contains]chouka-shuho[or]title[contains]釣果週報[or]title[contains]釣果速報";
  const LIMIT = 40; // 本文つき。1件 15〜25KB なのでレスポンスを 1MB 前後に抑える
  const out = [];
  for (let offset = 0; ; offset += LIMIT) {
    const q = new URLSearchParams({
      limit: String(LIMIT),
      offset: String(offset),
      orders: "publishedAt",
      fields: "slug,title,publishedAt,content",
      filters,
    });
    const res = await fetchRetry(`${base}?${q}`, { headers });
    if (!res.ok) throw new Error(`microCMS HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
    const json = await res.json();
    for (const c of json.contents ?? []) {
      out.push({ slug: c.slug, title: c.title ?? "", publishedAt: c.publishedAt ?? null, html: c.content ?? "" });
    }
    if (offset + LIMIT >= (json.totalCount ?? 0)) break;
  }
  return out;
}

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, "&");

/** 公開サイトから読む（認証情報が無いとき）。同時接続は4本まで */
async function fetchFromSite() {
  const xml = await (await fetchRetry(`${SITE}/sitemap.xml`)).text();
  const slugs = [...new Set([...xml.matchAll(/\/blog\/(chouka-shuho-[a-z0-9-]+)</g)].map((m) => m[1]))].sort();
  const out = new Array(slugs.length);
  let next = 0;
  async function worker() {
    for (;;) {
      const i = next++;
      if (i >= slugs.length) return;
      const res = await fetchRetry(`${SITE}/blog/${slugs[i]}`);
      if (!res.ok) {
        console.warn(`  取得失敗 ${slugs[i]}: HTTP ${res.status}`);
        continue;
      }
      const html = await res.text();
      const title = decode(/<title>([^<]*)/.exec(html)?.[1] ?? "").replace(/\s*\|\s*ツリスポ.*$/, "");
      const published = /"datePublished":"(\d{4}-\d{2}-\d{2}[^"]*)"/.exec(html)?.[1] ?? null;
      out[i] = { slug: slugs[i], title, publishedAt: published, html };
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  return out.filter(Boolean);
}

// ── 表の読み取り ─────────────────────────────────────────

const text = (s) => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

const COLUMN_OF = [
  [/スポット|釣り場|ポイント|場所/, "spot"],
  [/魚種|魚/, "fish"],
  [/サイズ|型|大きさ/, "size"],
  [/釣り方|仕掛|釣法/, "method"],
  [/好調度|調子|状況/, "heat"],
];

/** 見出しセルの並びから列の位置を決める。見出しが無い表は列数から推定（5列=サイズあり、4列=なし） */
function columnIndex(headerCells, width) {
  const idx = {};
  headerCells.forEach((h, i) => {
    for (const [re, name] of COLUMN_OF) {
      if (idx[name] === undefined && re.test(h)) {
        idx[name] = i;
        break;
      }
    }
  });
  if (idx.spot !== undefined && idx.fish !== undefined) return idx;
  return width >= 5 ? { spot: 0, fish: 1, size: 2, method: 3, heat: 4 } : { spot: 0, fish: 1, method: 2, heat: 3 };
}

/** 記事HTML → 「釣果速報（一覧）」表の行 */
export function parseReportRows(html) {
  const src = html ?? "";
  const at = src.search(/釣果速報/);
  const from = at >= 0 ? src.slice(at) : src;
  const table = /<table[\s\S]*?<\/table>/i.exec(from)?.[0] ?? "";
  if (!table) return [];
  const header = [...(/<thead[\s\S]*?<\/thead>/i.exec(table)?.[0] ?? "").matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => text(m[1]));
  const rows = [];
  for (const tr of table.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => c[1]);
    if (cells.length < 3) continue;
    const col = columnIndex(header, cells.length);
    const spotCell = cells[col.spot] ?? "";
    const spotSlug = /href="(?:https?:\/\/(?:www\.)?tsurispot\.com)?\/spots\/([a-z0-9-]+)\/?"/i.exec(spotCell)?.[1] ?? null;
    const heatCell = col.heat !== undefined ? cells[col.heat] ?? "" : "";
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
function reportPeriod(title, html) {
  const head = `${title} ${text((html ?? "").slice(0, 1500))}`;
  const m = /(\d{1,2})\/(\d{1,2})\s*[〜～~-]\s*(\d{1,2})\/(\d{1,2})/.exec(head);
  return m ? `${+m[1]}/${+m[2]}〜${+m[3]}/${+m[4]}` : null;
}

function toRecord(post) {
  const week = /(\d{4})-(\d{2})-week(\d)/.exec(post.slug);
  const area = /^chouka-shuho-(.+?)-\d{4}-\d{2}-week\d$/.exec(post.slug)?.[1] ?? null;
  return {
    slug: post.slug,
    title: post.title,
    publishedAt: post.publishedAt ? String(post.publishedAt).slice(0, 10) : null,
    week: week ? week[0] : null,
    area,
    period: reportPeriod(post.title, post.html),
    rows: parseReportRows(post.html),
  };
}

// ── 実行 ────────────────────────────────────────────────

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const key = envValue("MICROCMS_API_KEY");
  const domain = envValue("MICROCMS_SERVICE_DOMAIN") || "tsurispot";
  const via = key ? "microcms" : "site";
  const posts = key ? await fetchFromCms(key, domain) : await fetchFromSite();
  const records = posts.map(toRecord).sort((a, b) => a.slug.localeCompare(b.slug));

  const withRows = records.filter((r) => r.rows.length > 0);
  const rowCount = records.reduce((n, r) => n + r.rows.length, 0);
  const linked = records.reduce((n, r) => n + r.rows.filter((x) => x.spotSlug).length, 0);
  console.log(`取得元: ${via} / 記事 ${records.length}本（表あり ${withRows.length}本）/ 行 ${rowCount}（スポットにリンク ${linked}）`);
  const noTable = records.filter((r) => r.rows.length === 0).map((r) => r.slug);
  if (noTable.length) console.log(`表が読めなかった記事 ${noTable.length}本: ${noTable.slice(0, 20).join(", ")}${noTable.length > 20 ? " …" : ""}`);

  if (!STDOUT_ONLY) {
    mkdirSync(path.dirname(OUT), { recursive: true });
    // 1記事1行。週が増えても差分が追記だけになるようにする
    const body = records.map((r) => JSON.stringify(r)).join(",\n");
    const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
    writeFileSync(OUT, `{"fetchedAt":"${today}","via":"${via}","reports":[\n${body}\n]}\n`);
    console.log(`書き出し: ${path.relative(ROOT, OUT)}`);
  }
}
