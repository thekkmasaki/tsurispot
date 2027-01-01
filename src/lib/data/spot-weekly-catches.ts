/**
 * サーバー専用: 釣果週報（microCMS）の「釣果速報（一覧）」表から、スポットにリンクされた行を
 * スポット slug ごとにまとめる。スポット詳細の「最新釣果」（title/description/冒頭）と
 * /chouka の「最近釣果があった釣り場」で使う。
 *
 * - 対象: 全15エリアの週報のうち公開から SPOT_CATCH_FRESH_DAYS 以内、各エリア最新 3 本まで。
 * - 表のスポットセルに /spots/{slug} リンクがある行だけを採用（名前の推測マッチはしない＝誤帰属防止）。
 * - 結果全体を unstable_cache（1時間・tag "blog-posts"）に載せ、microCMS 本文取得は 1時間に最大45本。
 *   スポットページ 1 リクエストあたりの追加 I/O はキャッシュ読み 1 回のみ。
 * - 取得失敗時は空（呼び出し側は釣果文言を出さない）。
 *
 * fishingSpots を import しない（依存を増やさない）。クライアントから import 禁止。
 */
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { getAllBlogPosts, getBlogPostBySlugAsync } from "./blog";
import { getCatchReportsBySpotAsync } from "./catch-reports";
import { getSpotPublicCatches } from "./spot-public-catches";
import {
  listWeeklyPostsForArea,
  parseWeeklyCatchRows,
  WEEKLY_REPORT_AREAS,
} from "@/lib/weekly-report-areas";
import {
  SPOT_CATCH_FRESH_DAYS,
  buildSpotCatchSummary,
  type SpotCatchSummary,
  type SpotWeeklyCatchRow,
} from "@/lib/spot-catch-summary";

const POSTS_PER_AREA = 3;

/** 週報表のスポット表記が船の釣果か（「（船」「沖（」「〜港発」）。「船橋」などの地名は当たらない */
export function isBoatCatchLabel(label: string): boolean {
  return /[（(][^）)]*船|沖[（(]|港発/.test(label);
}

type SlugPoint = { slug: string; region: { prefecture: string }; latitude: number; longitude: number };

/**
 * 統合リダイレクトのうち、同じ都道府県で 10km 以内のものだけを返す。
 * 名前だけで統合された別の港（例: 大阪の田尻漁港 → 茨城の田尻漁港）に他県の釣果を付けないため。
 */
export function nearbyRedirects(
  redirects: ReadonlyMap<string, string>,
  rawSpots: readonly SlugPoint[],
  liveSpots: readonly SlugPoint[],
): Map<string, string> {
  const raw = new Map(rawSpots.map((s) => [s.slug, s]));
  const live = new Map(liveSpots.map((s) => [s.slug, s]));
  const out = new Map<string, string>();
  for (const [loser, first] of redirects) {
    let winner = first;
    for (let i = 0; i < 5 && redirects.has(winner); i++) winner = redirects.get(winner)!;
    const a = raw.get(loser);
    const b = live.get(winner);
    if (!a || !b || a.region.prefecture !== b.region.prefecture) continue;
    const dLat = (b.latitude - a.latitude) * 111;
    const dLng = (b.longitude - a.longitude) * 111 * Math.cos((a.latitude * Math.PI) / 180);
    if (Math.hypot(dLat, dLng) > 10) continue;
    out.set(loser, winner);
  }
  return out;
}

/**
 * 週報のリンク先が重複統合で消えた slug（例: hiraiso-umizuri-park-k8 → hiraiso-fishing-park）のとき、
 * 勝者 slug の行に寄せる。寄せないと勝者のページにも MCP にも出ない。
 */
export function mergeRowsToCanonical(
  bySpot: Record<string, SpotWeeklyCatchRow[]>,
  redirects: ReadonlyMap<string, string>,
): Record<string, SpotWeeklyCatchRow[]> {
  const out: Record<string, SpotWeeklyCatchRow[]> = {};
  for (const [slug, rows] of Object.entries(bySpot)) {
    let target = slug;
    for (let i = 0; i < 5 && redirects.has(target); i++) target = redirects.get(target)!;
    (out[target] ??= []).push(...rows);
  }
  for (const rows of Object.values(out)) rows.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return out;
}

const fetchWeeklyCatchesBySpot = unstable_cache(
  async (): Promise<Record<string, SpotWeeklyCatchRow[]>> => {
    const posts = await getAllBlogPosts();
    const now = Date.now();
    const out: Record<string, SpotWeeklyCatchRow[]> = {};
    for (const area of WEEKLY_REPORT_AREAS) {
      const recent = listWeeklyPostsForArea(posts, area.slug)
        .filter((p) => {
          const t = Date.parse(`${p.publishedAt.slice(0, 10)}T00:00:00+09:00`);
          return !Number.isNaN(t) && (now - t) / 86_400_000 <= SPOT_CATCH_FRESH_DAYS;
        })
        .slice(0, POSTS_PER_AREA);
      for (const p of recent) {
        const post = await getBlogPostBySlugAsync(p.slug);
        if (!post) continue;
        for (const row of parseWeeklyCatchRows(post.content)) {
          if (!row.spotHref) continue;
          // 船の釣果（「小島沖（船・小島漁港発）」など）は陸の釣り場の釣果ではないので紐づけない
          if (isBoatCatchLabel(row.spot)) continue;
          const slug = row.spotHref.replace(/^\/spots\//, "");
          (out[slug] ??= []).push({
            publishedAt: p.publishedAt.slice(0, 10),
            fish: row.fish,
            size: row.size,
            method: row.method,
            heat: row.heat,
            articleHref: `/blog/${p.slug}`,
            areaSlug: area.slug,
            areaLabel: area.label,
            spotLabel: row.spot,
          });
        }
      }
    }
    for (const rows of Object.values(out)) rows.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    return out;
  },
  ["spot-weekly-catches-v1"],
  { revalidate: 3600, tags: ["blog-posts"] },
);

/** スポット slug → 週報の釣果行（新しい順）。失敗時は空オブジェクト */
export const getWeeklyCatchesBySpot = cache(async (): Promise<Record<string, SpotWeeklyCatchRow[]>> => {
  try {
    const raw = await fetchWeeklyCatchesBySpot();
    // spots は重いので静的 import しない（このモジュールの依存を増やさない方針）。呼び出し側はどれも spots を読み込み済み
    const [{ dedupRedirects, fishingSpots }, { allRawSpots }] = await Promise.all([
      import("./spots"),
      import("./spots-registry"),
    ]);
    return mergeRowsToCanonical(raw, nearbyRedirects(dedupRedirects, allRawSpots, fishingSpots));
  } catch (err) {
    console.error("[spot-weekly-catches] 週報釣果の取得に失敗:", err);
    return {};
  }
});

/** generateMetadata とページ本体で DynamoDB 取得を 1 回に揃えるためのリクエスト内メモ化 */
export const getCatchReportsBySpotCached = cache(getCatchReportsBySpotAsync);

/** スポットの最新釣果サマリー（UGC＋週報＋公開情報で確かめた釣果）。実データが無ければ null */
export const getSpotCatchSummary = cache(async (slug: string): Promise<SpotCatchSummary | null> => {
  const [ugc, bySpot, pub] = await Promise.all([
    getCatchReportsBySpotCached(slug),
    getWeeklyCatchesBySpot(),
    getSpotPublicCatches(slug),
  ]);
  return buildSpotCatchSummary({ ugc, weekly: bySpot[slug] ?? [], publicRows: pub?.rows });
});
