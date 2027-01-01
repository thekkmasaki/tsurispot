import type { MetadataRoute } from "next";
import { GEAR_COMPARE_CATEGORIES } from "@/lib/data/gear-compare/categories";
import { unstable_cache } from "next/cache";
import { fishingSpots } from "@/lib/data/spots";
import { fishSpecies } from "@/lib/data/fish";
import { isFishListedAtSpot } from "@/lib/data/fish-aptitude";
import { regions } from "@/lib/data/regions";
import { getAllAreaGroups } from "@/lib/data/area-groups";
import { prefectures } from "@/lib/data/prefectures";
import { AREA_NAME_DEFS } from "@/lib/data/area-name-defs";
import { getAreaRegion } from "@/lib/data/area-regions";
import { monthlyGuides } from "@/lib/data/monthly-guides";
import { getAllBlogPosts } from "@/lib/data/blog";
import { MAIN_WEEKLY_AREA_SLUGS, listWeeklyPostsForArea } from "@/lib/weekly-report-areas";
import { getFishWithLatestCatches } from "@/lib/data/weekly-fish-latest";
import { seasonalGuides } from "@/lib/data/seasonal-guides";
import { seasons as seasonCategories } from "@/lib/data/seasonal-data";
import { tackleShops, isSampleShopSlug } from "@/lib/data/shops";
import { FISHING_METHODS, MONTHS, isMonthInRange, catchMatchesMethod } from "@/lib/data/fishing-methods";
import { REGION_GROUPS } from "@/lib/data/regions-group";
import {
  getEligiblePrefFishCombos,
  getIndexablePrefMonthFishCombos,
} from "@/lib/data";
import { redis } from "@/lib/redis";
import { getUserById } from "@/lib/user-store";
import { isSitemapEligible } from "@/lib/seo-quality";
import { getSpotFieldGuide } from "@/lib/spot-field-guide";
import { getManagedByPrefecture, MIN_MANAGED_PER_PREF } from "@/lib/managed-pond-hub";
import { monthLastModified } from "@/lib/sitemap-dates";
import { STATION_SLUGS } from "@/lib/tide/station-slugs";
import { SPOT_FEATURES, getFeaturePrefCombos, MIN_SPOTS_PER_PREF } from "@/lib/data/spot-features";
import { getSpotsForArea } from "@/lib/data/area-groups";
import { getIndexableCities } from "@/lib/data/city-origins";
import { getTrainRegions } from "@/lib/data/train-spots";
import { getPublishableAccommodations } from "@/lib/data/accommodations";
import {
  LATEST_CONTENT_DATE,
  fileYmd,
  filesLatestYmd,
  fishYmd,
  latestYmd,
  routeYmd,
  spotYmd,
  spotsLatestYmd,
} from "@/lib/content-dates";

const baseUrl = "https://tsurispot.com";

// ISR化: 旧版は getSitemapUsers の Redis SCAN を毎リクエスト実行しƒ(動的)・低速(~25s)だった。
// getSitemapUsers を unstable_cache 化し、ルートもISRにして配信を高速化する。
// revalidate=86400(24h): 旧3600(毎時)は全7,600件反復＋マトリクス組合せ生成＋Redis SCAN を毎時
// 再実行し、クローラ巡回と重なって昼のCPUスパイクに寄与していた。sitemapは日次更新で十分（新規
// spot/ページはデプロイ時の再生成で反映）なので、この重い生成の頻度を 1/24 に下げる。
export const revalidate = 86400;

// force-static: revalidate / unstable_cache だけでは auto 判定で ƒ(毎回XML再生成・28s) のまま
// だったため、静的(○)を強制してビルド時1回生成＋1hごとISRにする。Redis SCAN は getSitemapUsers の
// try/catch 内なので、万一 force-static 下で失敗してもユーザーURLが空になるだけでビルドは壊れない。
export const dynamic = "force-static";

// ビルド時の日付を固定（毎回 new Date() にしない）
const BUILD_DATE = new Date().toISOString().split("T")[0]; // YYYY-MM-DD形式

// コンテンツ種別ごとのlastmod日付（以下3つは「後で実更新日に置換する」ための目印）
// 2026-11: 旧実装はビルド日をそのまま lastmod にしており、デプロイのたびに全URLが
// 「今日更新」になっていた（lastmod の信頼性を失う）。sitemap() の最後で
// resolveLastmod() が git 由来の実データ更新日（src/lib/content-dates.ts）に置き換える。
// dynamicDate: データ連動ページ（スポット・都道府県等）
// contentDate: 静的コンテンツページ（ページファイル or データファイルの更新日）
// legalDate: 法務ページ（ページファイルの更新日）
const dynamicDate = new Date(BUILD_DATE);
const contentDate = new Date(BUILD_DATE);
const legalDate = new Date(BUILD_DATE);
const SENTINEL_DATES = new Set<unknown>([dynamicDate, contentDate, legalDate]);

// ---- 実更新日の事前集計（スポットのデータファイル更新日を県・タイプ・エリア単位で最大化） ----
const ALL_SPOTS_YMD = spotsLatestYmd(fishingSpots);
const prefNameToSlug = new Map(prefectures.map((p) => [p.name, p.slug]));
const prefYmd = new Map<string, string>();
const typeYmd = new Map<string, string>();
const typePrefYmd = new Map<string, string>();
const typePrefCount = new Map<string, number>();
function bump(map: Map<string, string>, key: string, ymd: string | undefined) {
  if (!ymd) return;
  const cur = map.get(key);
  if (!cur || ymd > cur) map.set(key, ymd);
}
for (const s of fishingSpots) {
  const prefSlug = prefNameToSlug.get(s.region.prefecture);
  const ymd = spotYmd(s.slug);
  bump(typeYmd, s.spotType, ymd);
  if (!prefSlug) continue;
  bump(prefYmd, prefSlug, ymd);
  const tp = `${s.spotType}|${prefSlug}`;
  bump(typePrefYmd, tp, ymd);
  typePrefCount.set(tp, (typePrefCount.get(tp) ?? 0) + 1);
}
const SHOPS_YMD = filesLatestYmd(/^src\/lib\/data\/shops[^/]*\.ts$/);
const FISHING_METHODS_YMD = fileYmd("src/lib/data/fishing-methods.ts");

/**
 * 目印日付（dynamicDate/contentDate/legalDate）のエントリを実更新日へ解決する。
 * 1) 静的ルート: そのページファイルの更新日（データ連動ページは全スポットの最新更新日とも比較）
 * 2) 動的ルート: パスから対応するデータ（スポット・魚種・県・データファイル）の更新日
 * どれにも当たらなければ LATEST_CONTENT_DATE（= 生成時点の最新データ更新日。ビルド日ではない）
 */
function resolveLastmod(url: string, sentinel: unknown): string {
  const path = url.slice(baseUrl.length) || "/";
  const seg = path.split("/").filter(Boolean);
  const dataDriven = sentinel === dynamicDate;

  const route = routeYmd(path === "/" ? "" : path);
  if (route) return dataDriven ? latestYmd(route, ALL_SPOTS_YMD) : route;

  switch (seg[0]) {
    case "spots":
      return latestYmd(spotYmd(seg[1]));
    case "fish":
      return latestYmd(fishYmd(seg[1]));
    case "prefecture":
      return latestYmd(prefYmd.get(seg[1]), seg[2] === "fish" ? fishYmd(seg[3]) : undefined);
    case "area":
      return spotsLatestYmd(getSpotsForArea(seg[1]));
    case "spot-type":
      return latestYmd(seg[2] ? typePrefYmd.get(`${seg[1]}|${seg[2]}`) : typeYmd.get(seg[1]));
    case "spot-feature":
      return latestYmd(seg[2] ? prefYmd.get(seg[2]) : ALL_SPOTS_YMD, fileYmd("src/lib/data/spot-features.ts"));
    case "shops":
      return latestYmd(SHOPS_YMD);
    case "fishing-rules":
      return latestYmd(fileYmd("src/lib/data/fishing-rules-data.ts"));
    case "fishing":
      return latestYmd(FISHING_METHODS_YMD);
    case "area-guide":
      return latestYmd(
        fileYmd("src/lib/data/area-name-defs.ts"),
        fileYmd("src/app/area-guide/[slug]/page.tsx"),
        seg[1] ? spotsLatestYmd(getAreaRegion(seg[1])?.spots ?? []) : undefined,
      );
    case "seasonal":
      return latestYmd(fileYmd("src/lib/data/seasonal-guides.ts"), fileYmd("src/lib/data/seasonal-data.ts"));
    case "accommodations":
      return latestYmd(fileYmd("src/lib/data/accommodations.ts"));
    // 潮見表（満干時刻は日替わり）・魚別最新釣果（週次）は内容が日付で変わるのでビルド日を維持
    case "tides":
    case "chouka":
      return BUILD_DATE;
    default:
      return LATEST_CONTENT_DATE;
  }
}

// 月ごとの lastModified（マトリクス・県×月・月×地域・釣り方×月ページ用）。
// 「直近の過去のその月1日」＋ INDEX_POLICY_DATE(2026-06-23) 下限クランプ。
// 旧実装（ビルド年のその月1日固定）は過去月が「変更なし」判定で再クロールされず、
// 未来月は未来日付で無視される問題があった → src/lib/sitemap-dates.ts 参照。
const monthDate = (num: number) => monthLastModified(num, new Date(BUILD_DATE));

// 釣果1件以上 & isPublic!=false のユーザーを sitemap に含める
// (Redis SCAN は数百ユーザー規模なら問題ないが、将来規模拡大時は別途インデックス化検討)
// 釣果1件以上 & isPublic!=false のユーザーを sitemap に含める。
// unstable_cache でキャッシュ境界を作り、毎リクエストの Redis SCAN + N回 getUserById を回避。
// updatedAt はキャッシュ境界をまたぐため Date ではなく ISO文字列で返す（Date復元のブレを避ける）。
const getSitemapUsers = unstable_cache(
  async (): Promise<{ tsuriId: string; updatedAt: string }[]> => {
    try {
      const userIds: string[] = [];
      let cursor: string | number = 0;
      let iterations = 0;
      do {
        const result = (await redis.scan(cursor, {
          match: "auth:user:*",
          count: 200,
        })) as [string | number, string[]];
        cursor = result[0];
        for (const key of result[1] || []) {
          const id = key.replace(/^auth:user:/, "");
          if (id) userIds.push(id);
        }
        iterations++;
        if (iterations > 50) break; // 安全弁: 1万ユーザー上限
      } while (cursor !== "0" && cursor !== 0);

      const users = await Promise.all(
        userIds.map(async (id) => {
          const u = await getUserById(id);
          if (!u) return null;
          if (u.isPublic === false) return null;
          if ((u.reportCount || 0) < 1) return null;
          return { tsuriId: id, updatedAt: new Date(u.createdAt).toISOString() };
        }),
      );
      return users.filter((u): u is { tsuriId: string; updatedAt: string } => Boolean(u));
    } catch (err) {
      console.error("[sitemap] getSitemapUsers failed:", err);
      return [];
    }
  },
  ["sitemap-users"],
  { revalidate: 86400, tags: ["sitemap-users"] }
);

// 単一サイトマップ（generateSitemapsを削除 → Google が確実に取得できる1ファイル構成）
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapUsers = await getSitemapUsers();
  // 都道府県×魚種の組み合わせを事前計算 (品質フィルタ: その都道府県でその魚が3スポット以上)
  // generateStaticParams (prefecture/[slug]/fish/[fishSlug]) と共有ヘルパで統一し、
  // 「インデックス対象 = 事前生成対象」を保証する。
  const prefFishCombos = getEligiblePrefFishCombos(3);

  const MONTHS_SLUGS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
  const REGION_SLUGS = ["hokkaido","tohoku","kanto","chubu","kinki","chugoku","shikoku","kyushu-okinawa"];

  const blogPosts = await getAllBlogPosts();
  // 魚別の最新釣果（今週報告のある魚だけ。報告が無い魚のページは noindex なので載せない）
  const latestFishes = await getFishWithLatestCatches().catch(() => []);

  const entries: MetadataRoute.Sitemap = [
    // ===== 固定ページ・主要ページ =====
    { url: baseUrl, lastModified: dynamicDate, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/spots`, lastModified: dynamicDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/fish`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/map`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/catchable-now`, lastModified: dynamicDate, changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/ranking`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/tides`, lastModified: dynamicDate, changeFrequency: "daily", priority: 0.7 },
    // 地点別潮見表（気象庁239地点。満干時刻は日々変わるため daily）
    ...Object.values(STATION_SLUGS).map((e) => ({
      url: `${baseUrl}/tides/${e.slug}`,
      lastModified: dynamicDate,
      changeFrequency: "daily" as const,
      priority: 0.6,
    })),
    { url: `${baseUrl}/fishing-calendar`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/for-beginners`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/fishing`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.8 },
    // 目的別釣り場ページ
    { url: `${baseUrl}/fishing-spots/breakwater-beginner`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/fishing-spots/best-saltwater`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/fishing-spots/river-beginner`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/fishing-spots/near-me`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/fishing-spots/wind-shelter`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/fishing-spots/official-ok`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.8 },
    // 都市から近い釣り場（件数・重なりの品質ゲートを通った都市だけ。src/lib/data/city-origins.ts）
    ...getIndexableCities().map((c) => ({
      url: `${baseUrl}/fishing-spots/near/${c.slug}`, lastModified: dynamicDate, changeFrequency: "weekly" as const, priority: 0.7,
    })),
    // 電車で行ける釣り場（ハブ＋件数の下限を満たす地域）
    { url: `${baseUrl}/fishing-spots/by-train`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.7 },
    ...getTrainRegions().map(({ region }) => ({
      url: `${baseUrl}/fishing-spots/by-train/${region.slug}`, lastModified: dynamicDate, changeFrequency: "weekly" as const, priority: 0.7,
    })),
    // ガイド（全28ページ）
    { url: `${baseUrl}/guide`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/beginner`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/setup`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/sabiki`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/choinage`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/casting`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/float-fishing`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/anazuri`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/oyogase`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/eging`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/eging/gear`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/guide/jigging`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/tachiuo`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/lure`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/entou-kago`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/knots`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/line`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/sinker`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/rigs`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/tide`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/night-fishing`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/family`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/budget`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/handling`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/fish-handling`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/how-to-fish`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/fishing-tips`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/fishing-for-beginners`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/fishing-gear-guide`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/jet-sinker`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/beginner-setup`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/fish-recipes`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/guide/troubleshooting`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    // 装備ガイド
    { url: `${baseUrl}/gear`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/gear/sabiki`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/gear/rod-beginner`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/gear/tackle-box`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    // 機種データが入ったカテゴリだけ（空のカテゴリは noindex のため載せない）
    ...GEAR_COMPARE_CATEGORIES.filter((c) => c.models.length > 0).map((c) => ({
      url: `${baseUrl}/gear/compare/${c.slug}`,
      lastModified: contentDate,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    // 釣り方別
    { url: `${baseUrl}/methods`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methods/sabiki`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methods/ajing`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methods/eging`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methods/mebaring`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methods/shore-jigging`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methods/choi-nage`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methods/uki-zuri`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methods/ana-zuri`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/methods/tachiuo-zuri`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    // その他固定ページ
    { url: `${baseUrl}/glossary`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/glossary-quiz`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/seasonal`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/beginner-checklist`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/fishing-rules`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/fishing-bans`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/en/fishing-rules`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/zh-cn/fishing-rules`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/zh-tw/fishing-rules`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/faq`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/faq/beginner`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/faq/season`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/faq/spot`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/faq/technique`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/safety`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/recommendation`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/fish-finder`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz/fish-knowledge`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz/seasonal-fish`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz/fishing-methods`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz/spot-detective`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz/danger-fish`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz/glossary`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz/rules-manners`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz/local`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/bouzu-checker`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/shops`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    // 編集部の釣行レポート・釣果投稿ランキング（index可・canonical自己参照）
    { url: `${baseUrl}/catch-reports`, lastModified: contentDate, changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/ranking/reporters`, lastModified: contentDate, changeFrequency: "weekly", priority: 0.5 },
    // 釣り宿（実掲載=楽天/じゃらんの実URLがある宿のみ。県ページも実掲載がある県だけ index のため同条件）
    { url: `${baseUrl}/accommodations`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    ...(() => {
      const publishable = getPublishableAccommodations();
      const prefSlugs = new Set<string>();
      const details: string[] = [];
      for (const a of publishable) {
        const prefSlug = prefNameToSlug.get(a.prefecture);
        if (!prefSlug) continue;
        prefSlugs.add(prefSlug);
        details.push(`${baseUrl}/accommodations/${prefSlug}/${a.slug}`);
      }
      return [...[...prefSlugs].map((s) => `${baseUrl}/accommodations/${s}`), ...details].map((url) => ({
        url,
        lastModified: contentDate,
        changeFrequency: "monthly" as const,
        priority: 0.4,
      }));
    })(),
    { url: `${baseUrl}/sitemap-page`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/partner`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/technology`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/umigyo`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    // 釣りインストラクター試験対策
    { url: `${baseUrl}/instructor-exam`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/law`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/manners`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/tackle`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/law/quiz`, lastModified: contentDate, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/manners/quiz`, lastModified: contentDate, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/tackle/quiz`, lastModified: contentDate, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/safety`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/safety/quiz`, lastModified: contentDate, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/history`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/history/quiz`, lastModified: contentDate, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/technique`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/technique/quiz`, lastModified: contentDate, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/environment`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/environment/quiz`, lastModified: contentDate, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/essay`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/instructor-exam/practical`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/umigyo/for-municipalities`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/about`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/about/editorial-policy`, lastModified: new Date("2026-11-15"), changeFrequency: "monthly", priority: 0.4 },
    // AIアシスタント連携（MCPコネクタ）の案内ページ
    { url: `${baseUrl}/ai`, lastModified: new Date("2026-11-19"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/legal`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/privacy`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.3 },
    // エリア別の最新釣果（毎週更新。lastModified はそのエリアの最新週報の公開日）
    { url: `${baseUrl}/chouka`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    ...MAIN_WEEKLY_AREA_SLUGS.map((slug) => {
      const latest = listWeeklyPostsForArea(blogPosts, slug)[0];
      return {
        url: `${baseUrl}/chouka/${slug}`,
        lastModified: latest?.publishedAt ? new Date(latest.publishedAt) : dynamicDate,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    }),
    ...latestFishes.map((f) => ({
      url: `${baseUrl}/chouka/fish/${f.slug}`,
      lastModified: dynamicDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // ブログ
    { url: `${baseUrl}/blog`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.7 },
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt
        ? new Date(post.updatedAt)
        : post.publishedAt
          ? new Date(post.publishedAt)
          : contentDate,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // 地域の呼び名（湘南・房総など）。lastmod は定義・ページ・釣り場データのうち新しい日付
    { url: `${baseUrl}/area-guide`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    ...AREA_NAME_DEFS.map((guide) => ({
      url: `${baseUrl}/area-guide/${guide.slug}`,
      lastModified: contentDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // 月別ガイド（日次ISRで年号・今月判定が更新されるため、月×地域ページと同じ月別lastmodを使う）
    { url: `${baseUrl}/monthly`, lastModified: contentDate, changeFrequency: "monthly", priority: 0.5 },
    ...monthlyGuides.map((guide) => ({
      url: `${baseUrl}/monthly/${guide.slug}`,
      lastModified: monthDate(guide.month),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    // ===== スポット詳細ページ（画像サイトマップ付き）=====
    // 品質フィルタ厳格化: description >= 100 AND catchableFish >= 2
    // （判定基準は src/lib/seo-quality.ts に一元化）
    ...fishingSpots
      .filter((spot) => isSitemapEligible(spot) || getSpotFieldGuide(spot.slug) !== undefined)
      .map((spot) => {
        const spotUpdatedAt = (spot as unknown as { updatedAt?: string }).updatedAt;
        return {
          url: `${baseUrl}/spots/${spot.slug}`,
          lastModified: spotUpdatedAt ? new Date(spotUpdatedAt) : dynamicDate,
          changeFrequency: "weekly" as const,
          priority: 0.7,
          images: spot.mainImageUrl?.startsWith("http") ? [spot.mainImageUrl] : [],
        };
      }),

    // ===== 魚種詳細ページ =====
    ...fishSpecies.map((fish) => ({
      url: `${baseUrl}/fish/${fish.slug}`,
      lastModified: contentDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),

    // ===== 都道府県・エリアページ =====
    { url: `${baseUrl}/prefecture`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.9 },
    ...prefectures.map((pref) => ({
      url: `${baseUrl}/prefecture/${pref.slug}`,
      lastModified: dynamicDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    // 都道府県別 全スポット一覧ページ（マイナースポットへの内部リンク経路）
    ...prefectures
      .filter((pref) => fishingSpots.some((s) => s.region.prefecture === pref.name))
      .map((pref) => ({
        url: `${baseUrl}/prefecture/${pref.slug}/all`,
        lastModified: dynamicDate,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
    { url: `${baseUrl}/area`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.9 },
    // エリアページは市区町村単位で1URL（代表slug）に集約。area/[slug] が canonical を
    // 代表slugへ寄せるため、sitemap も代表slugのみ掲載して「canonical=sitemap掲載=index」を一致させる。
    // これで薄い分割ページの重複掲載を無くし、各URLが市区町村の全スポットを持つ厚いページになる。
    ...getAllAreaGroups().map((g) => ({
      url: `${baseUrl}/area/${g.slug}`,
      lastModified: dynamicDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),

    // ===== 釣り方×月マトリクス + 季節ガイド + 釣具店 =====
    ...FISHING_METHODS.flatMap((method) => [
      {
        url: `${baseUrl}/fishing/${method.slug}`,
        lastModified: contentDate,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      },
      ...MONTHS.map((month) => ({
        url: `${baseUrl}/fishing/${method.slug}/${month.slug}`,
        lastModified: monthDate(month.num),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
    ]),
    // 季節カテゴリページ（春夏秋冬）
    ...seasonCategories.map((season) => ({
      url: `${baseUrl}/seasonal/${season.slug}`,
      lastModified: contentDate,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    // 季節ガイド詳細ページ
    ...seasonalGuides.map((guide) => ({
      url: `${baseUrl}/seasonal/${guide.slug}`,
      lastModified: contentDate,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...tackleShops.filter((shop) => !isSampleShopSlug(shop.slug)).map((shop) => ({
      url: `${baseUrl}/shops/${shop.slug}`,
      lastModified: contentDate,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    // ===== 都道府県別釣具店ページ（掲載 MIN_SPOTS_PER_PREF 店未満の県はページ側で noindex のため除外） =====
    ...prefectures
      .filter(
        (pref) =>
          tackleShops.filter(
            (s) => s.region.prefecture === pref.name && !isSampleShopSlug(s.slug),
          ).length >= MIN_SPOTS_PER_PREF,
      )
      .map((pref) => ({
      url: `${baseUrl}/shops/area/${pref.slug}`,
      lastModified: contentDate,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    // ===== 都道府県×魚種ページ =====
    ...prefFishCombos.map(c => ({
      url: `${baseUrl}/prefecture/${c.prefSlug}/fish/${c.fishSlug}`,
      lastModified: dynamicDate,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),

    // ===== 月×地域ページ =====
    ...MONTHS_SLUGS.flatMap((month, idx) =>
      REGION_SLUGS.map(region => ({
        url: `${baseUrl}/seasonal/${month}/${region}`,
        lastModified: monthDate(idx + 1),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }))
    ),

    // ===== 釣り方×地域ページ + 都道府県別釣りルールページ =====
    ...FISHING_METHODS.flatMap((method) =>
      REGION_GROUPS.map((region) => ({
        url: `${baseUrl}/fishing/${method.slug}/area/${region.slug}`,
        lastModified: contentDate,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }))
    ),
    ...prefectures.map((pref) => ({
      url: `${baseUrl}/fishing-rules/${pref.slug}`,
      lastModified: contentDate,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    // ===== 都道府県×月ページ（品質フィルタ: catchableFish in monthRange が 3 種以上） =====
    ...(() => {
      const prefMonthCombos: { prefSlug: string; monthSlug: string; monthNum: number }[] = [];
      for (const pref of prefectures) {
        const prefSpots = fishingSpots.filter(s => s.region.prefecture === pref.name);
        for (const month of MONTHS) {
          const fishSet = new Set<string>();
          for (const spot of prefSpots) {
            for (const cf of spot.catchableFish) {
              // 釣れる度ゲート（fish-aptitude）: ページ側の集計と同一基準
              if (!isFishListedAtSpot(spot, cf.fish.slug)) continue;
              if (isMonthInRange(month.num, cf.monthStart, cf.monthEnd)) {
                fishSet.add(cf.fish.slug);
              }
            }
          }
          if (fishSet.size >= 3) {
            prefMonthCombos.push({ prefSlug: pref.slug, monthSlug: month.slug, monthNum: month.num });
          }
        }
      }
      return prefMonthCombos;
    })().map(c => ({
      url: `${baseUrl}/prefecture/${c.prefSlug}/${c.monthSlug}`,
      lastModified: monthDate(c.monthNum),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    // ===== 都道府県×月×魚種ページ（配信される count>=2 のうち需要ありだけを index/sitemap） =====
    // matrix の generateMetadata は isDemandPrefMonthFish() で index/noindex を分ける。
    // sitemap も同じ判定を内包する getIndexablePrefMonthFishCombos() を共有し
    // 「index対象 = sitemap掲載」を一致させる（需要ゼロの組合せは noindex,follow で配信のみ）。
    // 事前生成(SSG)の範囲は別＝容量対策で高価値のみ。残りは ISR でオンデマンド生成される。
    ...getIndexablePrefMonthFishCombos().map(c => ({
      url: `${baseUrl}/prefecture/${c.prefSlug}/${c.monthSlug}/${c.fishSlug}`,
      lastModified: monthDate(
        MONTHS.find(m => m.slug === c.monthSlug)?.num ?? 1
      ),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    // ===== 魚×釣り方ページ =====
    ...(() => {
      const fishMethodCombos: { fishSlug: string; methodSlug: string }[] = [];
      const seenFM = new Set<string>();
      for (const fish of fishSpecies) {
        if (!fish.fishingMethods || fish.fishingMethods.length === 0) continue;
        for (const fm of fish.fishingMethods) {
          for (const method of FISHING_METHODS) {
            if (method.methods.includes(fm.methodName)) {
              const key = `${fish.slug}|${method.slug}`;
              if (!seenFM.has(key)) {
                seenFM.add(key);
                fishMethodCombos.push({ fishSlug: fish.slug, methodSlug: method.slug });
              }
            }
          }
        }
      }
      return fishMethodCombos;
    })().map(c => ({
      url: `${baseUrl}/fish/${c.fishSlug}/method/${c.methodSlug}`,
      lastModified: contentDate,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    // ===== 都道府県×釣り方ページ（品質フィルタ: 3スポット以上） =====
    ...(() => {
      const prefMethodCombos: { prefSlug: string; methodSlug: string }[] = [];
      for (const pref of prefectures) {
        for (const method of FISHING_METHODS) {
          const count = fishingSpots.filter(
            (s) =>
              s.region.prefecture === pref.name &&
              s.catchableFish.some(
                (cf) =>
                  catchMatchesMethod(method, cf) &&
                  // 釣れる度ゲート: 生息域外の魚のエントリを釣法カウントに含めない
                  isFishListedAtSpot(s, cf.fish.slug)
              )
          ).length;
          if (count >= 3) {
            prefMethodCombos.push({ prefSlug: pref.slug, methodSlug: method.slug });
          }
        }
      }
      return prefMethodCombos;
    })().map(c => ({
      url: `${baseUrl}/prefecture/${c.prefSlug}/fishing/${c.methodSlug}`,
      lastModified: dynamicDate,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),

    // ===== 釣り場タイプページ =====
    { url: `${baseUrl}/spot-type`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    ...["port", "beach", "rocky", "river", "pier", "breakwater"].map(type => ({
      url: `${baseUrl}/spot-type/${type}`,
      lastModified: dynamicDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),

    // ===== 管理釣り場・釣り堀ハブ（全国＋件数が閾値以上の都道府県。県ページ側の noindex 条件と一致） =====
    { url: `${baseUrl}/managed-ponds`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.8 },
    ...getManagedByPrefecture()
      .filter((g) => g.spots.length >= MIN_MANAGED_PER_PREF)
      .map((g) => ({
        url: `${baseUrl}/managed-ponds/${g.pref.slug}`,
        lastModified: dynamicDate,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),

    // ===== 釣り場タイプ×都道府県ページ =====
    ...(() => {
      const spotTypePrefCombos: { type: string; prefSlug: string }[] = [];
      const seenSTP = new Set<string>();
      for (const spot of fishingSpots) {
        const pref = prefectures.find(p => p.name === spot.region.prefecture);
        if (!pref) continue;
        const key = `${spot.spotType}|${pref.slug}`;
        // 掲載 MIN_SPOTS_PER_PREF 件未満の組み合わせはページ側で noindex のため除外
        if ((typePrefCount.get(key) ?? 0) < MIN_SPOTS_PER_PREF) continue;
        if (!seenSTP.has(key)) {
          seenSTP.add(key);
          spotTypePrefCombos.push({ type: spot.spotType, prefSlug: pref.slug });
        }
      }
      return spotTypePrefCombos;
    })().map(c => ({
      url: `${baseUrl}/spot-type/${c.type}/${c.prefSlug}`,
      lastModified: dynamicDate,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),

    // ===== 特徴から探す（設備・ルール × 都道府県） =====
    { url: `${baseUrl}/spot-feature`, lastModified: dynamicDate, changeFrequency: "weekly", priority: 0.7 },
    ...SPOT_FEATURES.map((f) => ({
      url: `${baseUrl}/spot-feature/${f.slug}`,
      lastModified: dynamicDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...getFeaturePrefCombos().map((c) => ({
      url: `${baseUrl}/spot-feature/${c.feature}/${c.prefecture}`,
      lastModified: dynamicDate,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),

    // ===== ユーザープロフィール（釣果1件以上の公開ユーザー） =====
    ...sitemapUsers.map((u) => ({
      url: `${baseUrl}/users/${u.tsuriId}`,
      lastModified: new Date(u.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  ];

  // 目印日付（ビルド日）のままのエントリを実更新日に置換
  return entries.map((e) =>
    SENTINEL_DATES.has(e.lastModified)
      ? { ...e, lastModified: new Date(resolveLastmod(e.url, e.lastModified)) }
      : e,
  );
}
