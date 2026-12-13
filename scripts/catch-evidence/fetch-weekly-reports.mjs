#!/usr/bin/env node
/**
 * 釣果週報（microCMS の blogs）の「釣果速報（一覧）」表を全期間ぶん読み、行のまま書き出す。
 *
 *   node scripts/catch-evidence/fetch-weekly-reports.mjs            # data/weekly-raw.json を更新
 *   node scripts/catch-evidence/fetch-weekly-reports.mjs --stdout   # 書き込まずに件数だけ表示
 *
 * 目的: 週報は「日付・出典つきの、釣り場ごとの釣果」なのに、サイトでは直近4週間の「最新釣果」表示にしか
 * 使っていない。全期間ぶんを集めて、スポット×魚種の根拠（build-weekly-evidence.mjs）にする。
 *
 * 取得元（scripts/sns/weekly-carousel/data.mjs と同じ二段構え）:
 *   - MICROCMS_API_KEY があれば microCMS API（環境変数、無ければ .env.local）
 *   - 無ければ公開サイト（sitemap.xml → 各記事のHTML）
 *
 * ここでは「CMSにある表の写し」だけを作る。魚名の正規化・スポットの照合はしない（build-weekly-evidence.mjs の役割）。
 * 表の読み取り（4列／5列、見出しの揺れ）は src/lib/catch-evidence/weekly-table.ts。
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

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
// 読み取りの本体は src/lib/catch-evidence/weekly-table.ts（テストもそちら）。
// build-weekly-evidence.mjs と同じく esbuild で一時的にまとめて読み込む。

async function loadTableParser() {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "tsurispot-weekly-table-"));
  const outfile = path.join(tmpDir, "weekly-table.mjs");
  try {
    await build({
      entryPoints: [path.join(ROOT, "src/lib/catch-evidence/weekly-table.ts")],
      bundle: true,
      format: "esm",
      platform: "node",
      outfile,
      logLevel: "error",
    });
    return await import(pathToFileURL(outfile).href);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

const { parseReportRows, reportPeriod } = await loadTableParser();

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
