import type { Metadata } from "next";
import type { PublicSpotPhoto, SpotPhotoEntryLike } from "@/lib/spot-photo-public";
import { getShakurhythmSpotContext } from "@/lib/shakurhythm";
import { ShakurhythmSpotNote } from "@/components/promo/shakurhythm-spot-note";
import { ClosedSpotPage, buildClosedSpotMetadata } from "@/components/spots/closed-spot-page";
import { SpotCategoryBadge } from "@/components/spots/spot-category-badge";
import { getSpotCategory, getSpotCategoryDetail } from "@/lib/spot-category";
import Link from "next/link";
import { contactHref } from "@/lib/contact-prefill";
import nextDynamic from "next/dynamic";
import { notFound } from "next/navigation";
import {
  Star,
  MapPin,
  Car,
  ChevronLeft,
  Fish,
  Compass,
  Wrench,
  Play,
  ExternalLink,
  Toilet,
  Store,
  ShoppingBag,
  MessageSquare,
  Shield,
  Navigation2,
  HelpCircle,
  BookOpen,
  Scale,
  FileText,
  Waves,
  Gem,
  Crown,
  Lightbulb,
  CheckCircle2,
  Calendar,
  ChevronRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { trimDescription, buildSpotTitle } from "@/lib/utils/seo";
import { buildPublicCatchTitle, buildStrikingSpotHeading, buildStrikingSpotTitle } from "@/lib/seo/striking-spot-heading";
import { buildSpotMetaDescription } from "@/lib/seo/meta-description";
import { isLowQualitySpot, isSitemapEligible } from "@/lib/seo-quality";
import { getSpotAliasNames, getVisibleSpotAliases } from "@/lib/data/spot-aliases";
import { fishingSpots, getClosedSpotBySlug, getSpotBySlug, getNearbySpots, getSpotsByPrefecture, getSpotsByFish, getSpotsByMethod, getSpotsBySpotType, getSpotsByDifficulty, type NearbySpot } from "@/lib/data/spots";
import { TrackedSpotLink } from "@/components/spots/tracked-spot-link";
import { RelatedSpotsByFish } from "@/components/spots/related-spots-by-fish";
import { RelatedSpotsByMethod } from "@/components/spots/related-spots-by-method";
import { RelatedSpotsGeneric } from "@/components/spots/related-spots-generic";
import { getNearbyShopsWithDistance } from "@/lib/data/shops";
import { NearbyShops, type NearbyShopItem } from "@/components/spots/nearby-shops";
import { getPrefectureByName } from "@/lib/data/prefectures";
import { SeasonCalendar } from "@/components/spots/season-calendar";
import { TackleCard } from "@/components/spots/tackle-card";
import { TideMazumeInfo } from "@/components/spots/tide-mazume-info";
import { FavoriteButton } from "@/components/spots/favorite-button";
import { WishlistButton } from "@/components/spots/wishlist-button";
import { CheckinButton } from "@/components/spots/checkin-button";
import { GoTodayButton } from "@/components/spots/go-today-button";
import { GearGuideList } from "@/components/spots/gear-guide";
import { SafetyWarning } from "@/components/spots/safety-warning";
import { FieldReportSection } from "@/components/spots/field-report-section";
import { AccessNotesNotice } from "@/components/spots/access-notes-notice";
import { FishingBanNotice } from "@/components/spots/fishing-ban-notice";
import { SameNameBanNotice } from "@/components/spots/same-name-ban-notice";
import { findSameNameBans } from "@/lib/same-name-bans";
import { FishingLimitNotice } from "@/components/spots/fishing-limit-notice";
import { banShortLabel } from "@/lib/fishing-ban-label";
import { isFullyBanned } from "@/lib/full-ban";
import { ChumRegulationNotice } from "@/components/spots/chum-regulation-notice";
import { YouTubeVideoList } from "@/components/youtube-video-card";
import {
  SPOT_TYPE_LABELS,
  DIFFICULTY_LABELS,
  CATCH_RATING_LABELS,
} from "@/types";
import { SpotImage } from "@/components/ui/spot-image";
import { isDisplayableSpotImage } from "@/lib/data/spot-image-resolver";
import { SpotBouzuCard } from "@/components/spots/spot-bouzu-card";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ShareButtons } from "@/components/ui/share-buttons";
import { InArticleAd, DisplayAd, LazyAd, StickySidebarAd, NativeAdBreak, HeaderBannerAd } from "@/components/ads/ad-unit";
import { AD_MEDIA_DESKTOP, AD_MEDIA_MOBILE } from "@/lib/ads-config";
import { SpotAccommodations } from "@/components/spots/spot-accommodations";
import { FishLikeButton } from "@/components/spots/fish-like-button";
import { FishingReportSummary } from "@/components/spots/fishing-report-summary";
import { SpotAffiliateRecommend } from "@/components/spots/spot-affiliate-recommend";
import { SpotDetailTabs } from "@/components/spots/spot-detail-tabs";
import { ParkingGuideCard, getParkingBadgeText, getParkingAmenityDescription, getParkingFaqAnswer } from "@/components/spots/parking-guide-card";
import { FamilyInfoCard } from "@/components/spots/family-info";
import { PackingChecklist } from "@/components/spots/packing-checklist";
import { getSpotPioneerAsync } from "@/lib/data/catch-reports";
import { SpotRecentCatch } from "@/components/spots/spot-recent-catch";
import { getLatestWeeklyReportForSpot } from "@/lib/data/weekly-report-latest";
import { getCatchReportsBySpotCached, getSpotCatchSummary, getWeeklyCatchesBySpot } from "@/lib/data/spot-weekly-catches";
import { getSpotPublicCatches } from "@/lib/data/spot-public-catches";
import { pickNearbyRecentCatches, formatCatchMonthDay } from "@/lib/spot-catch-summary";
import { haversineKm } from "@/lib/geo/distance";
import { getCurrentMonthTargets, pickRecentUgcCatches, getJstMonth } from "@/lib/spot-recent-catch";
import { CatchReportList } from "@/components/spots/catch-report-list";
import { CatchReportForm } from "@/components/spots/catch-report-form";
import { CatchlogFormPromo } from "@/components/promo/catchlog-promo";
import { getSpotContributionsAsync } from "@/lib/data/spot-contributions";
import { SpotTweets } from "@/components/spots/spot-tweets";
import { getSpotTweetsAsync } from "@/lib/spot-tweets-store";
import { SpotContributionList } from "@/components/spots/spot-contribution-list";
import { FacilityOwnerNote } from "@/components/spots/facility-owner-note";
import { SpotEeatFooter } from "@/components/spots/spot-eeat-footer";
import { LastConfirmedLabel, LastConfirmedNote } from "@/components/spots/last-confirmed-label";
import { getLastConfirmedMonths } from "@/lib/data/last-confirmed-catch";
import { SpotFishSections } from "@/components/spots/spot-fish-sections";
import { splitFishByRecord } from "@/lib/spot-fish-records";
import { ParentSpotLink, SubSpotsSection } from "@/components/spots/sub-spots-section";
import { findParentSpot, findSubSpots } from "@/lib/sub-spots";
import { showsLastConfirmed } from "@/lib/last-confirmed-ab";
import { SpotFieldGuideSection } from "@/components/spots/spot-field-guide-section";
import { buildGuideTitle, getSpotFieldGuide, mergeGuideFaqs } from "@/lib/spot-field-guide";
import { SpotBasicDataTable } from "@/components/spots/spot-basic-data-table";
import { SpotContributionForm } from "@/components/spots/spot-contribution-form";
import { NearbyAccommodation, RakutenTravelCta } from "@/components/spots/nearby-accommodation";
import { SpotRulesCard } from "@/components/spots/spot-rules";
import { SpotRulesPrefectureFallback } from "@/components/spots/spot-rules-prefecture-fallback";
import { SpotInlandFisheryCard, SpotInlandFisheryUnknown } from "@/components/spots/spot-inland-fishery";
import { getSpotInlandFishery } from "@/lib/data/inland-fishery";
import { getFishingRuleByPrefName } from "@/lib/data/fishing-rules-data";
const SpotPhotoGallery = nextDynamic(
  () => import("@/components/spots/spot-photo-gallery").then(m => ({ default: m.SpotPhotoGallery })),
  // CLS対策: ほぼファーストビュー圏にあるギャラリーの高さを予約（他の遅延importと同様）
  { loading: () => <div className="aspect-video w-full animate-pulse rounded-xl bg-muted" /> },
);
import { areaDisplayName, getAreaNamesForSpot } from "@/lib/data/area-regions";
// エリアリンクは市区町村の代表slugへ直接向ける（非代表slugは canonical で代表へ集約されるため、
// リンクするとGSC「代替ページ」を積み増す＋クロール予算を浪費する）
import { getAreaRepSlug } from "@/lib/data/area-groups";
import { explainTime, explainMethod } from "@/lib/fishing-term-helper";
import { monthSlugs } from "@/lib/data/monthly-guides";
import { getSeasonByMonth } from "@/lib/data/seasonal-data";
import { FISHING_METHODS } from "@/lib/data/fishing-methods";
import { REGION_GROUPS } from "@/lib/data/regions-group";
import { getRelatedBlogPostsForSpot, BLOG_CATEGORIES } from "@/lib/data/blog";

import { RecentlyViewedTracker } from "@/components/spots/recently-viewed-tracker";
import { RecentlyViewedSpots } from "@/components/spots/recently-viewed";
import { CollapsibleSection } from "@/components/ui/collapsible-section";
import { PortMannerSection } from "@/components/spots/port-manner-section";
import { UmigyoBadge } from "@/components/spots/umigyo-badge";
import { umigyoDistricts } from "@/lib/data/umigyo";
import { getDiagramData } from "@/lib/data/fishing-points";
import { enrichSpotWithStructures } from "@/lib/patent/derive-structure-types";
import { isHiddenGem, getPremiumFishForSpot } from "@/lib/hidden-gem";
import { FishingPointDiagram } from "@/components/spots/fishing-point-diagram";
import { getAutoGeneratedDiagram, getAnalysisResult } from "@/lib/patent/load-analysis";
import { isAnalysisLocationConsistent } from "@/lib/patent/normalize-analysis";
import { applyEnvironmentalEstimation, getMonthlyTopFish } from "@/lib/patent/fish-estimation";
import { forecastAreaOf } from "@/lib/weather/forecast-area";
import { getTideDisplayMode, getTideStationForSpot } from "@/lib/tide/nearest-station";
import { aggregateCatchCounts } from "@/lib/patent/catch-feedback";
import { SatelliteAnalysisSection } from "@/components/patent/satellite-analysis-section";
import { isSpotLayoutB } from "@/lib/spot-layout-ab";
import {
  generateSpotTips,
  generateTimeAdvice,
  generateFacilityGuide,
  generateSpotSummary,
  generateContextMethodBrief,
  generateImprovedFAQs,
  generateAreaSeasonTrend,
  buildSeasonTable,
} from "@/lib/utils/spot-content-generator";
import { getCatchAssessment, getCatchTier } from "@/lib/data/fish-aptitude";
import {
  getForbiddenMethods,
  withoutForbiddenMethodText,
  isNightFishingAdvisable,
  getAdvisableCatchableFish,
  getAdvisableGearGuides,
  isNightFishingBanned,
} from "@/lib/utils/spot-rule-consistency";
import { METHOD_GUIDES, guidesForMethods } from "@/lib/data/method-guides";
import { safeJsonLd } from "@/lib/safe-json-ld";
import { feeShortLabel } from "@/lib/fee-label";
import { getHiddenAccessNotes } from "@/lib/spot-access-notes";
import { isPrefectureChumBanned, usesChum, withoutPrefectureChumText } from "@/lib/data/prefecture-chum-ban";
import { getManagedByPrefecture, MIN_MANAGED_PER_PREF } from "@/lib/managed-pond-hub";
import {
  buildManagedTitle,
  buildManagedMetaDescription,
  buildManagedLead,
  managedJsonLdExtras,
  isParkingUnconfirmed,
} from "@/lib/managed-pond";

// Below-the-fold client components loaded lazily
const SpotWeatherTide = nextDynamic(() => import("@/components/spots/spot-weather-tide").then((m) => m.SpotWeatherTide), {
  loading: () => <div className="h-48 w-full animate-pulse rounded-xl bg-muted" />,
});
const CrowdPredictionCard = nextDynamic(() => import("@/components/spots/crowd-prediction").then((m) => m.CrowdPredictionCard), {
  loading: () => <div className="h-40 w-full animate-pulse rounded-xl bg-muted" />,
});
const NearbyGpsSearch = nextDynamic(() => import("@/components/spots/nearby-gps-search").then((m) => m.NearbyGpsSearch), {
  loading: () => <div className="h-32 w-full animate-pulse rounded-xl bg-muted" />,
});
// below-the-fold かつ解析結果ありのスポットのみ表示する地図ラッパー。同期importだと表示しない
// 多数のスポットページにもラッパーコードがバンドルされるため dynamic 化（クライアントチャンクから分離）。
// ※ Server Component では ssr:false 不可のため付けない（"use client" なので SSR は問題なく、
//   Leaflet本体は本コンポーネント内で既に遅延 import 済み）。
const LeafletMapSection = nextDynamic(
  () => import("@/components/map/leaflet-map-section").then((m) => m.LeafletMapSection),
  { loading: () => <div className="h-96 w-full animate-pulse rounded-xl bg-muted" /> },
);

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const closedSpot = getClosedSpotBySlug(slug);
  if (closedSpot) return buildClosedSpotMetadata(closedSpot);
  const spot = getSpotBySlug(slug);
  if (!spot) notFound();

  const fishNames = spot.catchableFish.map((cf) => cf.fish.name).join("・");
  // title: striking-distance の実クエリ（[地名]+釣果/釣り情報）に合わせ「釣果」を前方化＋鮮度トークン。
  // 実在する最新釣果（UGC・釣果週報のスポット行）があるスポットだけ日付・件数・魚を title/description に出す。
  const latestCatch = await getSpotCatchSummary(slug);
  // 管理釣り場・釣り堀は「料金・営業時間」が主な検索意図。実釣果がある場合だけ従来の釣果型 title を使う。
  const fullBan = isFullyBanned(spot);
  // 「あと一歩」の釣り場は、検索される名前から始まる短い title で試す（対象外は null）
  const fieldGuide = getSpotFieldGuide(slug);
  const title =
    buildPublicCatchTitle(spot, latestCatch) ??
    buildStrikingSpotTitle(spot, latestCatch) ??
    (latestCatch || fullBan ? null : buildGuideTitle(spot)) ??
    (spot.isManagedPond && !latestCatch && !fullBan ? buildManagedTitle(spot) : buildSpotTitle(spot, latestCatch));
  // description: 実データ（釣れる魚上位・魚種数・定番釣法・設備・固有の導入文）を織り込み 120-158 字化。
  // 従来の属性列挙（93字）だと Bing「description 短すぎ」に該当したため実データ駆動へ組み立て直す。
  // 週報エリアに属し最新週報が新鮮なスポットだけ「最新釣果週報も掲載」を足す（実在する場合のみ）。
  // 週報一覧は getAllBlogPosts の 1 時間キャッシュ共有で microCMS への追加リクエストは無い。
  const weekly = await getLatestWeeklyReportForSpot(spot);
  const description = spot.isManagedPond && !fullBan
    ? buildManagedMetaDescription(spot, {
        latestSentence: latestCatch
          ? `${spot.name}の最新釣果は${latestCatch.latestDate.replace(/^\d+-0?(\d+)-0?(\d+)$/, "$1月$2日")}（直近${latestCatch.count}件）。`
          : false,
      })
    : fieldGuide && !latestCatch && !fullBan
      ? trimDescription(fieldGuide.summary)
      : buildSpotMetaDescription(spot, { weeklyAreaLabel: weekly?.areaLabel, latestCatch });
  // 釣れる魚を確かめられていない釣り場では「◯◯が狙えます」の文が作れないので、検索用の説明と同じ文にする
  const ogDescription = fullBan || spot.catchableFish.length === 0 ? description : `${spot.name}（${spot.region.prefecture}${spot.region.areaName}）で${fishNames}が狙えます。${spot.description}`;

  // 本当に薄いページのみnoindex（判定基準は src/lib/seo-quality.ts に一元化）
  const isLowQuality = isLowQualitySpot(spot);

  return {
    title,
    description,
    // 別名・旧名（src/lib/data/spot-aliases.ts）も検索語として持たせる
    keywords: [spot.name, ...getSpotAliasNames(spot.slug, spot.name), spot.region.prefecture, spot.region.areaName, "釣り場", "釣りスポット", ...spot.catchableFish.slice(0, 5).map((cf) => cf.fish.name)],
    ...(isLowQuality && {
      robots: { index: false, follow: true },
    }),
    openGraph: {
      title: fullBan ? title : `${spot.name}の釣り情報・釣果・アクセス`,
      description: trimDescription(ogDescription, 120),
      type: "article",
      url: `https://tsurispot.com/spots/${spot.slug}`,
      siteName: "ツリスポ",
      images: [
        {
          url: `https://tsurispot.com/api/og?title=${encodeURIComponent(spot.name)}&emoji=%F0%9F%93%8D`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullBan ? title : `${spot.name}の釣り情報`,
      description: trimDescription(ogDescription, 120),
    },
    alternates: {
      canonical: `https://tsurispot.com/spots/${spot.slug}`,
    },
  };
}

// ISR 化（force-dynamic は使わない）。事前生成外のページは cache-handler.js（DynamoDB）に
// オンデマンド生成結果を永続化する。
// #145 は #144 の全件SSG(4,072p)が App Runner 起動ヘルスチェックを落とした緊急対応で force-dynamic に
// 退避したが、それでは永続キャッシュが活きない。ISR を共有キャッシュに外部化（空HTMLは
// 絶対に焼かず・失敗時はミス扱い再生成）したため「部分SSG + 残りISR」を安全運用できる（本来設計に復帰）。
//
// revalidate=604800(7日): UGC(釣果・投稿)は投稿APIの revalidatePath(`/spots/${slug}`) で即時反映するため、
// 定期再生成は長くてよい。これで重い spot 詳細の再生成頻度をさらに 1/7 に下げ App Runner の CPU を削減する
// （クローラ巡回による ISR オリジン冷生成の同時多発＝昼の CPU100% 飽和の主因を直接抑える）。
// 天気・潮汐は "use client" コンポーネントでブラウザ取得（ISR非依存・常時最新）、月別カレンダーは月粒度のため
// 7日 staleでも実害なし。
export const revalidate = 604800;
export const maxDuration = 60;

// 事前生成する高優先スポット数の上限（部分SSG）。残りは dynamicParams=true（既定）で初回アクセス時に
// オンデマンド生成され、cache-handler.js 経由で Upstash Redis に永続化される。
// 500 は #144 以前から本番デプロイ実績のある安全件数（CLAUDE.md「上位500件SSG」）。全件(4,072p)は
// イメージ肥大で起動ヘルスチェックを落とすため、まず500で安全復帰し、ライブ安定確認後に Phase 4 の
// 容量CIガードを見つつ引き上げる。
const SSG_PRERENDER_LIMIT = 500;

export function generateStaticParams() {
  // 高優先スポットのみ事前生成。index/sitemap適格（description>=100字 かつ 魚種>=2）に限定し、
  // クロール予算を良質ページへ集中させる。
  const prioritized = fishingSpots
    .filter(isSitemapEligible)
    .sort((a, b) => {
      if (b.rating !== a.rating) return b.rating - a.rating; // 評価が高い順
      if (b.catchableFish.length !== a.catchableFish.length)
        return b.catchableFish.length - a.catchableFish.length; // 魚種が多い順
      return a.slug.localeCompare(b.slug); // 同点は slug 昇順で決定的に
    })
    .slice(0, SSG_PRERENDER_LIMIT);
  return prioritized.map((spot) => ({ slug: spot.slug }));
}

async function getInitialCommunityPhotos(slug: string): Promise<PublicSpotPhoto[]> {
  // SSGビルド時はDynamoDBを叩かない（全スポット完全SSG化でビルド時I/Oを排除）。
  // コミュニティ写真はランタイムISR再生成時に取得される。
  if (process.env.NEXT_PHASE === "phase-production-build") return [];
  try {
    const { dbGet } = await import("@/lib/dynamodb");
    const photos = await dbGet<SpotPhotoEntryLike[]>(`SPOT#${slug}`, "PHOTOS");
    if (!photos || photos.length === 0) return [];
    // ISR 中の no-store fetch を避けるためキャッシュ境界内のルックアップを使う（private-author-lookup.ts 参照）
    const [{ getUserVisibilityCached }, { toPublicSpotPhotos }] = await Promise.all([
      import("@/lib/private-author-lookup"),
      import("@/lib/spot-photo-public"),
    ]);
    return await toPublicSpotPhotos(photos, getUserVisibilityCached);
  } catch {
    return [];
  }
}

export default async function SpotDetailPage({ params }: PageProps) {
  const { slug } = await params;
  // 閉店した施設は、料金・釣れる魚・「今日行く」などを出さず、閉店の案内だけのページにする
  const closedSpot = getClosedSpotBySlug(slug);
  if (closedSpot) return <ClosedSpotPage spot={closedSpot} />;
  const rawSpot = getSpotBySlug(slug);
  if (!rawSpot) notFound();
  const spot = enrichSpotWithStructures(rawSpot);
  // 全面釣り禁止: 難易度・釣れる魚などのデータは spots.ts で外れている（lib/full-ban.ts）。
  // ここでは、データが無くても出てしまう「今日行く」「釣果を投稿」「ボウズ確率」などの枠を出さない。
  const fullBan = isFullyBanned(spot);
  // ルールで禁止されている釣り方の装備ガイドは出さない
  const advisableGearGuides = getAdvisableGearGuides(spot);
  const prefectureRule = getFishingRuleByPrefName(spot.region.prefecture);
  // rules未設定スポット向け: 県レベルの公的釣りルールをフォールバック表示する
  const prefRule = spot.rules && !fullBan ? undefined : prefectureRule;
  // 河川・湖（管理釣り場を除く）は管轄漁協の遊漁規則を出す。未確認なら未確認と書く
  const isInlandWater = (spot.spotType === "river" || spot.spotType === "lake") && !spot.isManagedPond;
  const inlandFishery = isInlandWater ? getSpotInlandFishery(spot.slug) : undefined;
  const accessNotes = getHiddenAccessNotes(spot);
  const initialCommunityPhotos = await getInitialCommunityPhotos(slug);
  // 特許パイプライン: 自動生成ダイアグラム優先、なければ手動データにフォールバック
  // 座標整合ガード: 解析座標がスポット実座標と乖離している場合は表示しない（虚偽表示防止）
  const rawAnalysisResult = getAnalysisResult(slug);
  const guardedAnalysisResult =
    !fullBan &&
    rawAnalysisResult &&
    isAnalysisLocationConsistent(rawAnalysisResult, spot.latitude, spot.longitude)
      ? rawAnalysisResult
      : null;
  const autoGeneratedDiagram = guardedAnalysisResult ? getAutoGeneratedDiagram(slug) : null;
  const manualDiagram = getDiagramData(slug);
  const fishingPoints = autoGeneratedDiagram ?? manualDiagram;

  // 釣果報告（地図の推定ブーストと釣果一覧で共用するため1回だけ取得）
  const catchReports = await getCatchReportsBySpotCached(slug);
  // 魚種推定への反映はユーザー投稿（UGC）のみ。サンプルデータ（id: cr-*）は
  // 「実釣果N件」表示に混入させない（虚偽表示防止）
  const ugcCatchReports = catchReports.filter((r) => !r.id.startsWith("cr-"));

  // 「釣果・最近の様子」ブロック用データ（すべて実在データ。架空の釣果は作らない）
  //  (a) 最新UGC釣果（上で取得済みの catchReports を再利用・追加I/Oなし）
  //  (b) エリア最新週報（getAllBlogPosts の1時間キャッシュ共有・microCMS追加リクエストなし・失敗時 null）
  //  (c) 今月の対象魚（catchableFish の月データ × 釣れる度）
  const recentCatches = pickRecentUgcCatches(catchReports, 3);
  const latestWeekly = await getLatestWeeklyReportForSpot(spot);
  //  (d) このスポット自体の最新釣果（UGC＋釣果週報の表でこのスポットにリンクされた行）。title と同じ判定。
  //      無ければ近くの釣り場（直線40km以内）の直近釣果へ誘導する。
  const [spotLatestCatch, weeklyCatchesBySpot] = await Promise.all([getSpotCatchSummary(slug), getWeeklyCatchesBySpot()]);
  // 全面釣り禁止のスポットでは、過去の釣果を「最新釣果」として出さない
  const latestCatch = fullBan ? null : spotLatestCatch;
  const spotWeeklyCatches = (weeklyCatchesBySpot[slug] ?? []).slice(0, 6);
  const publicCatches = await getSpotPublicCatches(slug);
  // 釣れる魚ごとの「最後に釣果が確認された月」。管理釣り場は放流魚が施設の案内で決まるため出さない
  const lastConfirmed =
    showsLastConfirmed(slug) && !spot.isManagedPond && !fullBan
      ? getLastConfirmedMonths(slug, spot.catchableFish, weeklyCatchesBySpot[slug])
      : null;
  // 日付つきの釣果で確かめられた魚と、そうでない魚に分ける（管理釣り場と全面釣り禁止は前者が空になる）
  const { entries: fishEntries, rest: unrecordedFish } = splitFishByRecord(spot, weeklyCatchesBySpot[slug]);
  const nearbyRecentCatches = latestCatch
    ? []
    : pickNearbyRecentCatches(spot, weeklyCatchesBySpot, (s) => {
        const near = getSpotBySlug(s);
        return near && !isFullyBanned(near) ? near : undefined;
      }, haversineKm);
  const jstMonth = getJstMonth();
  const monthTargets = getCurrentMonthTargets(
    spot.catchableFish,
    jstMonth,
    (fishSlug) => getCatchTier(spot, fishSlug),
    5,
  );

  // 魚種推定部130: 環境パラメータ（季節・地域・潮汐・水温）＋釣果フィードバックを適用
  const estimationCtx = guardedAnalysisResult
    ? {
        now: new Date(),
        latitude: spot.latitude,
        longitude: spot.longitude,
        catchableFish: spot.catchableFish.map((cf) => ({
          name: cf.fish.name,
          monthStart: cf.monthStart,
          monthEnd: cf.monthEnd,
          peakSeason: cf.peakSeason,
        })),
        catchCounts: aggregateCatchCounts(ugcCatchReports),
      }
    : null;
  const analysisResult =
    guardedAnalysisResult && estimationCtx
      ? applyEnvironmentalEstimation(guardedAnalysisResult, estimationCtx)
      : null;
  const monthlyTopFish =
    analysisResult && estimationCtx
      ? getMonthlyTopFish(analysisResult, estimationCtx, 5)
      : [];

  const currentMonth = new Date().getMonth() + 1; // 1-12
  const monthNames = ["", "1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];

  // 構造化データの image: 表示可能な実写真があれば優先（/api/og は robots で disallow のため）
  const jsonLdImage = isDisplayableSpotImage(spot.mainImageUrl)
    ? spot.mainImageUrl.startsWith("http")
      ? spot.mainImageUrl
      : `https://tsurispot.com${spot.mainImageUrl}`
    : `https://tsurispot.com/api/og?title=${encodeURIComponent(spot.name)}&emoji=${encodeURIComponent("🎣")}`;

  // TouristAttraction（観光地情報。aggregateRatingはGoogleが非対応なので含めない）
  // 2026-11: 旧「◯月の釣りシーズン」Event（実在しないイベント＝Googleのイベント要件違反）と、
  // 堤防・浜を LocalBusiness として二重定義していたブロック（Google評価転載の aggregateRating 含む）を削除。
  // speakable は WebPage（spotSpeakableJsonLd）側の1箇所に集約。
  const spotAliasNames = getSpotAliasNames(spot.slug, spot.name);
  const strikingHeading = buildStrikingSpotHeading(spot);
  const visibleAliases = getVisibleSpotAliases(spot.slug, spot.name);
  const jsonLd = {
    "@context": "https://schema.org",
    // 管理釣り場・釣り堀は営業時間・電話・料金を持つ施設型も併記（Google の LocalBusiness 系プロパティが使える）
    "@type": spot.isManagedPond ? ["TouristAttraction", "SportsActivityLocation"] : "TouristAttraction",
    name: spot.name,
    // 通称・旧名（実クエリ or 公開データに根拠のあるものだけ。src/lib/data/spot-aliases.ts）
    ...(spotAliasNames.length > 0 && { alternateName: spotAliasNames }),
    description: spot.description,
    url: `https://tsurispot.com/spots/${spot.slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: spot.region.areaName,
      addressRegion: spot.region.prefecture,
      addressCountry: "JP",
      streetAddress: spot.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: spot.latitude,
      longitude: spot.longitude,
    },
    containedInPlace: {
      "@type": "Place",
      name: `${spot.region.prefecture}${spot.region.areaName}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: spot.region.areaName,
        addressRegion: spot.region.prefecture,
        addressCountry: "JP",
      },
    },
    hasMap: `https://www.google.com/maps?q=${spot.latitude},${spot.longitude}`,
    // 遊漁券の案内が要る川・湖は、無料とも有料とも言い切らない
    ...(spot.fishingTicket ? {} : { isAccessibleForFree: spot.isFree }),
    ...(!fullBan && { publicAccess: true }),
    image: jsonLdImage,
    amenityFeature: [
      ...(spot.hasParking ? [{ "@type": "LocationFeatureSpecification", name: "駐車場", value: true, description: getParkingAmenityDescription(spot.hasParking, spot.parkingDetail, spot.parkingGuide) }] : []),
      ...(spot.hasToilet ? [{ "@type": "LocationFeatureSpecification", name: "トイレ", value: true }] : []),
      ...(spot.hasRentalRod ? [{ "@type": "LocationFeatureSpecification", name: "レンタル竿", value: true }] : []),
      ...(spot.hasFishingShop ? [{ "@type": "LocationFeatureSpecification", name: "釣具店", value: true }] : []),
    ],
    ...(!fullBan && { touristType: spot.difficulty === "beginner" ? "初心者" : spot.difficulty === "intermediate" ? "中級者" : "上級者" }),
    ...(spot.officialUrl ? { sameAs: spot.officialUrl } : {}),
    ...(spot.isManagedPond ? managedJsonLdExtras(spot) : {}),
  };

  const prefForBreadcrumb = getPrefectureByName(spot.region.prefecture);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "ホーム",
        item: "https://tsurispot.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "釣りスポット一覧",
        item: "https://tsurispot.com/spots",
      },
      ...(prefForBreadcrumb ? [{
        "@type": "ListItem",
        position: 3,
        name: spot.region.prefecture,
        item: `https://tsurispot.com/prefecture/${prefForBreadcrumb.slug}`,
      }] : []),
      {
        "@type": "ListItem",
        position: prefForBreadcrumb ? 4 : 3,
        name: spot.region.areaName,
        item: `https://tsurispot.com/area/${getAreaRepSlug(spot.region.slug)}`,
      },
      {
        "@type": "ListItem",
        position: prefForBreadcrumb ? 5 : 4,
        name: spot.name,
        item: `https://tsurispot.com/spots/${spot.slug}`,
      },
    ],
  };

  const fishNames = spot.catchableFish.map((cf) => cf.fish.name).join("、");

  // 改善版FAQ（スポット固有の実用的アドバイス付き）
  const sameNameBans = findSameNameBans(spot, fishingSpots);
  const fieldGuide = getSpotFieldGuide(spot.slug);
  const improvedFaqs = mergeGuideFaqs(spot, generateImprovedFAQs(spot));
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: improvedFaqs.map(faq => ({
      "@type": "Question" as const,
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: faq.answer,
      },
    })),
  };

  const spotSpeakableJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${spot.name}の釣り情報`,
    url: `https://tsurispot.com/spots/${spot.slug}`,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".spot-description", ".catchable-fish-summary"],
    },
  };

  const videoJsonLd: object[] = [];

  // 夜釣りを訴求してよいか（recommendedTimeに「夜」があっても、ルールで
  // 夜釣り禁止のスポットでは false。禁止なのに夜推しが出ていた実バグの対策）
  const isNightFishing = isNightFishingAdvisable(spot);
  // シャクリズム（自社エギングアプリ）の案内: アオリイカが釣れてエギング禁止でないスポットのみ
  const shakurhythmCtx = getShakurhythmSpotContext(spot);
  // ルール上禁止されている釣法（おすすめ・ガイドリンクから除外する）
  const forbiddenMethods = getForbiddenMethods(spot);

  // 「○○港」の中の堤防・岸壁の一覧と、その逆向きの案内
  const subSpots = findSubSpots(spot, fishingSpots);
  const parentSpot = findParentSpot(spot, fishingSpots);

  // Single getNearbySpots call for both internal links and GPS search
  const allNearby: NearbySpot[] = getNearbySpots(spot.latitude, spot.longitude, 21)
    .filter((s) => s.id !== spot.id);

  // 内部リンク用（回遊導線）。getNearbySpots の limit(21) は増やさないこと:
  // 候補数 < limit で全スポットを丸ごとコピーするフォールバックに落ちて ISR 生成時の
  // ピークメモリが跳ねる（spots.ts の getNearbySpots 参照）。ここは slice を変えるだけ。
  const nearbySpots = allNearby.slice(0, 6).map((s) => ({
    id: s.id,
    slug: s.slug,
    name: s.name,
    spotType: s.spotType,
    distanceKm: s.distanceKm,
    prefecture: s.region.prefecture,
    fishNames: s.catchableFish.slice(0, 3).map((cf) => cf.fish.name),
  }));

  // 関連スポットモジュール間の連鎖除外（2026-08 UX監査: 各モジュールが
  // rating 降順で同じ顔ぶれを返し、1ページに同一スポットが最大6回重複表示
  // されていた）。周辺スポットで出した分を起点に、各モジュールが表示した
  // slug を追加しながら下のモジュールから除外していく。
  const usedRelatedSlugs = new Set<string>(nearbySpots.map((s) => s.slug));

  // Up to 20 for GPS search (client component) - lightweight data only
  const gpsNearbyData = allNearby.slice(0, 20).map((s) => ({
    slug: s.slug,
    name: s.name,
    spotType: s.spotType,
    latitude: s.latitude,
    longitude: s.longitude,
    prefecture: s.region.prefecture,
    areaName: s.region.areaName,
  }));

  // 海業地区マッチング
  const umigyoMatch = umigyoDistricts.find(
    (d) => d.prefecture === spot.region.prefecture &&
    (spot.name.includes(d.portName.replace(/漁港|港|地区/g, '')) ||
     d.portName.includes(spot.name.replace(/漁港|港/g, '')))
  );

  // 県内スポット数（信頼性指標用）
  const prefSpotCount = fishingSpots.filter((s) => s.region.prefecture === spot.region.prefecture).length;

  // 近くの釣具店（B2B送客）。表示/クリックは GA4 で計測し、掲載店への送客実績の根拠にする。
  const nearbyShops: NearbyShopItem[] = getNearbyShopsWithDistance(
    spot.latitude,
    spot.longitude,
    5,
    50
  ).map(({ shop, distanceKm }) => ({
    slug: shop.slug,
    name: shop.name,
    address: shop.address,
    distanceKm,
    isPremium: shop.isPremium,
    planLevel: shop.planLevel,
    hasLiveBait: shop.hasLiveBait,
    hasFrozenBait: shop.hasFrozenBait,
  }));

  // スポット詳細レイアウトA/B（slug単位）。B=概要を上に寄せた新レイアウト。詳細は spot-layout-ab.ts
  const layoutB = isSpotLayoutB(slug);

  const basicInfoSection = (
    <section>
      <h3 className="mb-4 text-lg font-bold">基本情報</h3>
      <Card className="py-4"><CardContent className="px-4">
        <dl className="space-y-3 text-sm">
          <div className="flex gap-4"><dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">住所</dt><dd><span className="font-medium">{spot.address}</span><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.name)}`} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"><MapPin className="size-3" />地図</a></dd></div>
          {spot.feeDetail && (<div className="flex gap-4"><dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">料金</dt><dd>{spot.feeDetail}</dd></div>)}
          {spot.isFree && (<div className="flex gap-4"><dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">料金</dt><dd className="font-medium text-orange-600">無料</dd></div>)}
          {!fullBan && (<div className="flex gap-4"><dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">難易度</dt><dd>{DIFFICULTY_LABELS[spot.difficulty]}</dd></div>)}
          <div className="flex gap-4"><dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">タイプ</dt><dd>{SPOT_TYPE_LABELS[spot.spotType]}</dd></div>
          {spot.rentalDetail && (<div className="flex gap-4"><dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">レンタル</dt><dd>{spot.rentalDetail}</dd></div>)}
          {spot.officialUrl && (<div className="flex gap-4"><dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">公式サイト</dt><dd><a href={spot.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-600 hover:underline"><ExternalLink className="size-3" />公式サイトを見る</a></dd></div>)}
        </dl>
      </CardContent></Card>
    </section>
  );

  const facilitySection = (
    <section>
      <h3 className="mb-3 text-lg font-bold">設備</h3>
      {/* サウナイキタイ式の ○/− 表。「無い」ことも情報なので全項目を並べる */}
      <dl className="grid grid-cols-1 overflow-hidden rounded-xl border text-sm sm:grid-cols-2">
        {([
          { ok: spot.hasParking, icon: Car, label: "駐車場", detail: spot.hasParking ? getParkingBadgeText(spot.hasParking, spot.parkingDetail, spot.parkingGuide) : undefined },
          { ok: spot.hasToilet, icon: Toilet, label: "トイレ", detail: undefined },
          { ok: spot.hasFishingShop, icon: Store, label: "釣具店", detail: undefined },
          { ok: spot.hasRentalRod, icon: Wrench, label: "レンタル竿", detail: undefined },
          { ok: spot.hasConvenienceStore, icon: ShoppingBag, label: "コンビニ近く", detail: undefined },
        ] as { ok: boolean; icon: typeof Car; label: string; detail?: string }[]).map(({ ok, icon: Icon, label, detail }) => (
          <div key={label} className="flex items-center gap-2 border-b px-3 py-2 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
            <dt className="flex w-28 shrink-0 items-center gap-1.5 text-muted-foreground">
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </dt>
            <dd className="min-w-0">
              <span className={ok ? "font-bold text-primary" : "text-muted-foreground"} aria-label={ok ? "あり" : "情報なし"}>
                {ok ? "○" : "−"}
              </span>
              {detail && detail !== label && <span className="ml-2 text-xs text-muted-foreground">{detail}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-1.5 text-xs text-muted-foreground">○：あり　−：情報なし（現地でご確認ください）</p>
    </section>
  );

  const satelliteSection = !fullBan && spot.catchableFish.length > 0 && spot.structureTypes && spot.structureTypes.length > 0 ? (
    <div className="mt-6">
      <SatelliteAnalysisSection
        structureTypes={spot.structureTypes}
        nightFishingBanned={isNightFishingBanned(spot)}
        isForbiddenMethod={(label) => forbiddenMethods.has(label) || (isPrefectureChumBanned(spot) && usesChum(label))}
        spotName={spot.name}
        spotType={spot.spotType}
        isAnalyzed={!!analysisResult}
        monthlyRecommendation={
          monthlyTopFish.length > 0
            ? {
                month: currentMonth,
                fish: monthlyTopFish.map((f) => ({
                  name: f.name,
                  method: f.method,
                  recommendLevel: f.recommendLevel,
                  catchReportCount: f.catchReportCount,
                  inSeasonNow: f.inSeasonNow,
                })),
              }
            : undefined
        }
      />
    </div>
  ) : null;

  // B の概要ブロック。広告より上に足す高さを、構造物分析の移動分で相殺できる時だけ広告①直後に置く
  const overviewEarly = satelliteSection !== null;
  const overviewBlock = (
    <section className={overviewEarly ? "mb-6 mt-6 space-y-6 sm:mb-8" : "mb-2 space-y-6"}>
      <h2 className="text-xl font-bold">{spot.name}の基本情報・設備</h2>
      {basicInfoSection}
      {facilitySection}
      <ShareButtons
        url={`https://tsurispot.com/spots/${spot.slug}`}
        title={`${spot.name}の釣り情報｜ツリスポ`}
      />
    </section>
  );

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(spotSpeakableJsonLd) }}
      />
      {videoJsonLd.map((vld, i) => (
        <script
          key={`video-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(vld) }}
        />
      ))}
      {/* 最近見たスポット記録 */}
      <RecentlyViewedTracker spot={{ slug: spot.slug, name: spot.name, prefecture: spot.region.prefecture, areaName: spot.region.areaName, spotType: spot.spotType }} />

      {/* パンくず */}
      <Breadcrumb
        items={[
          { label: "ホーム", href: "/" },
          { label: "釣りスポット", href: "/spots" },
          ...((() => {
            const pref = getPrefectureByName(spot.region.prefecture);
            return pref ? [{ label: spot.region.prefecture, href: `/prefecture/${pref.slug}` }] : [];
          })()),
          { label: spot.region.areaName, href: `/area/${getAreaRepSlug(spot.region.slug)}` },
          { label: spot.name },
        ]}
      />

      {/* PC ヘッダー下リーダーボード広告 (above-fold, lg:1024px+ のみ表示。 mobile は MobileStickyAd で対応するためスキップ) */}
      <HeaderBannerAd />

      {/* PR-INV-1 の釣果投稿CTAは、UI/UX刷新Phase4でヘッダーの「行きたい／釣果を投稿」2大ボタンへ統合 */}

      {/* Back link（B: パンくずと重複するため省き、広告より上の高さを要点チップに回す） */}
      {!layoutB && (
        <Link prefetch={false}
          href="/spots"
          className="mb-4 inline-flex items-center gap-1 py-2 text-sm text-muted-foreground hover:text-foreground min-h-[44px]"
        >
          <ChevronLeft className="size-4" />
          スポット一覧に戻る
        </Link>
      )}

      {/* Header section - モバイルファースト設計 */}
      <div className="mb-5 sm:mb-6">
        {/* スポット名 + お気に入り（最上段） */}
        <div className="flex items-start justify-between gap-3">
          <h1 className="min-w-0 font-display text-xl font-bold leading-tight text-pretty sm:text-2xl md:text-3xl">
            {strikingHeading ? (
              <>
                {strikingHeading.main}
                <span className="ml-2 text-sm font-medium text-muted-foreground sm:text-base">{strikingHeading.sub}</span>
              </>
            ) : (
              <>
                {spot.name}<span className="font-medium text-muted-foreground">の釣り場</span>
                {/* SEO-2: H1本体に主要語「釣り場」を明示（対象クエリ「◯◯ 釣り」「◯◯ 釣り場」の
                    キーワードがH1本体に無く「釣れる/穴釣り」等の補足に埋没していたのを是正）。
                    魚種・釣法は下記のmuted補足として残す。 */}
                {spot.catchableFish.length > 0 && (
                  <span className="ml-2 text-sm font-medium text-muted-foreground sm:text-base">
                    — {spot.catchableFish.slice(0, 2).map((cf) => cf.fish.name).join("・")}
                    {spot.catchableFish[0]?.method && ` が ${spot.catchableFish[0].method} で釣れる`}
                    {SPOT_TYPE_LABELS[spot.spotType]}
                  </span>
                )}
              </>
            )}
          </h1>
          <div className="flex shrink-0 items-center gap-2">
            <FavoriteButton spotSlug={spot.slug} />
          </div>
        </div>

        {/* 種別 − エリア（サウナイキタイ式の1行サマリー） */}
        <p className="mt-1 text-sm text-muted-foreground">
          <SpotCategoryBadge category={getSpotCategory(spot)} detail={getSpotCategoryDetail(spot)} className="mr-2 align-[1px] text-xs" />
          {SPOT_TYPE_LABELS[spot.spotType]} − {spot.region.prefecture} {spot.region.areaName}
        </p>
        {/* 実在する最新釣果があるときだけ冒頭に要約（title と同じデータ。詳細は「釣果・最近の様子」へ） */}
        {latestCatch && (
          <p className="mt-1.5 text-sm">
            <a href="#recent-catch" className="inline-flex flex-wrap items-baseline gap-x-1.5 rounded-md bg-sky-50 px-2 py-1 text-sky-900 hover:underline dark:bg-sky-950/40 dark:text-sky-100">
              <span className="font-bold">最新釣果 {formatCatchMonthDay(latestCatch.latestDate)}</span>
              <span>（直近{latestCatch.count}件）</span>
              {latestCatch.fishNames.length > 0 && <span>{latestCatch.fishNames.join("・")}</span>}
            </a>
          </p>
        )}

        {/* 2大アクション: 行きたい ／ 釣果を投稿（旧: ページ上部の投稿CTAバナー） */}
        {/* B: 行きたい／ここに行った を1段に並べ、3段→2段に詰める。
            「ここに行った」を開くと記録フォーム(div)になるので、その時だけ全幅にする */}
        {!fullBan && <div className={layoutB ? "mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center [&>div]:col-span-2" : "mt-3 flex flex-wrap items-center gap-2"}>
          <WishlistButton slug={spot.slug} className={layoutB ? "min-h-[44px] justify-center px-3 text-base" : "min-h-[44px] px-5 text-base"} />
          {layoutB && <CheckinButton slug={spot.slug} className="justify-center" />}
          <a
            href="#catch-report"
            className={`${layoutB ? "col-span-2 justify-center " : ""}inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary px-5 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90`}
          >
            釣果を投稿する
            <span className="text-xs font-normal opacity-80">(ログイン不要)</span>
          </a>
          {!layoutB && <CheckinButton slug={spot.slug} />}
        </div>}

        {/* 評価 + エリア情報 */}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            {/* ツリスポ評価と Google クチコミ評価は別の数字。並べると区別が付かないのでラベルを付ける */}
            <div
              className="flex items-center gap-1"
              title="ツリスポ独自の総合評価（5点満点）。Google マップのクチコミ評価とは別の数字です"
            >
              <span className="text-xs">ツリスポ評価</span>
              <Star className="size-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium text-foreground">
                {spot.rating.toFixed(1)}
              </span>
            </div>
            {spot.googleRating && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground" title="Google マップのクチコミ評価">
                <span className="text-[10px]">|</span>
                <span>Googleクチコミ</span>
                <svg viewBox="0 0 24 24" className="size-3.5" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>{spot.googleRating.toFixed(1)}</span>
                {spot.googleReviewCount && (
                  <span>({spot.googleReviewCount.toLocaleString()}件)</span>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="size-4" />
            {(() => {
              const pref = getPrefectureByName(spot.region.prefecture);
              return (
                <>
                  {pref ? (
                    <Link prefetch={false} href={`/prefecture/${pref.slug}`} className="hover:text-foreground hover:underline">
                      {spot.region.prefecture}
                    </Link>
                  ) : (
                    <span>{spot.region.prefecture}</span>
                  )}
                  {" "}
                  <Link prefetch={false} href={`/area/${getAreaRepSlug(spot.region.slug)}`} className="hover:text-foreground hover:underline">
                    {spot.region.areaName}
                  </Link>
                </>
              );
            })()}
          </div>
        </div>

        {/* バッジ（3段目）: 色を1色（枠線＋アクセント）に統一。5色の塗りバッジをやめる */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {isHiddenGem(spot) && (
            <Badge variant="outline" className="border-primary/40 text-xs text-primary">
              <Gem className="mr-0.5 size-3" />
              穴場スポット
            </Badge>
          )}
          {getPremiumFishForSpot(spot).length > 0 && (
            <Badge variant="outline" className="border-primary/40 text-xs text-primary">
              <Crown className="mr-0.5 size-3" />
              高級魚が狙える
            </Badge>
          )}
          {spot.difficulty === "beginner" && (
            <Badge variant="outline" className="border-primary/40 text-xs text-primary">
              初心者OK
            </Badge>
          )}
          {spot.hasRentalRod && (
            <Badge variant="outline" className="border-primary/40 text-xs text-primary">
              手ぶらOK
            </Badge>
          )}
          {spot.isFree && !fullBan && (
            <Badge variant="outline" className="border-primary/40 text-xs text-primary">無料</Badge>
          )}
          <Badge variant="outline" className="text-xs">
            {SPOT_TYPE_LABELS[spot.spotType]}
          </Badge>
          {umigyoMatch && !fullBan && (
            <UmigyoBadge
              isModelDistrict={umigyoMatch.isModelDistrict}
              portName={umigyoMatch.portName}
            />
          )}
        </div>

        {/* 説明文（スポット固有の導入文）。テンプレ自動文(generateSpotIntro)の重複描画は
            コアアップデート対策で廃止。実データ(下部の魚種カレンダー/施設/潮汐/釣果)を本体とする。 */}
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
          {/* 別名・旧名: 正式名と違う呼び方で検索して来た人に「同じ場所」だと伝える（正式名に含まれる別名は出さない） */}
          {visibleAliases && (
            <p className="text-xs">
              {visibleAliases.kind === "former" ? "旧名" : "別名・通称"}：
              {visibleAliases.names.map((n) => `「${n}」`).join("")}
            </p>
          )}
          <p>{spot.description}</p>
          {/* 管理釣り場・釣り堀: 料金・営業時間・定休日・魚を1段落で言い切る要約（AI検索・音声が引用しやすい形） */}
          {spot.isManagedPond && (
            <p className="rounded-lg border bg-muted/40 p-3 text-foreground">{buildManagedLead(spot)}</p>
          )}
        </div>

        {layoutB ? (
          /* B: 行くか決めるための要点（料金・駐車場・トイレ・難易度・釣り禁止）を1行で */
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs" aria-label={`${spot.name}の要点`}>
            {spot.fishingBan && (
              <li className={spot.fishingBan.open ? "font-bold text-amber-700" : "font-bold text-destructive"}>{banShortLabel(spot.fishingBan)}</li>
            )}
            <li><span className="text-muted-foreground">料金 </span><span className="font-medium">{spot.isFree || spot.fishingTicket ? feeShortLabel(spot) : spot.feeDetail ? "有料" : "要確認"}</span></li>
            <li><span className="text-muted-foreground">駐車場 </span><span className={spot.hasParking ? "font-bold text-primary" : "text-muted-foreground"}>{spot.hasParking ? "○" : "−"}</span></li>
            <li><span className="text-muted-foreground">トイレ </span><span className={spot.hasToilet ? "font-bold text-primary" : "text-muted-foreground"}>{spot.hasToilet ? "○" : "−"}</span></li>
            {!fullBan && (<>
              <li><span className="text-muted-foreground">難易度 </span><span className="font-medium">{DIFFICULTY_LABELS[spot.difficulty]}</span></li>
              <li><span className="text-muted-foreground">釣れる魚 </span><span className="font-medium">{spot.catchableFish.length > 0 ? `${spot.catchableFish.length}種` : "未確認"}</span></li>
            </>)}
          </ul>
        ) : fullBan ? null : (
          /* データ信頼性指標（枠を外して1行に） */
          <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
            <Fish className="size-3.5 text-primary" aria-hidden="true" />
            釣れる魚 {spot.catchableFish.length > 0 ? `${spot.catchableFish.length}種類` : "未確認"}
          </p>
        )}

        {/* 「今日行く」ボタン + ナビゲーション */}
        {!fullBan && <div className="mt-4 rounded-xl border bg-muted/30 p-3 sm:p-4">
          <GoTodayButton slug={spot.slug} spotName={spot.name} />
          <div className="mt-3 flex gap-2">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              <MapPin className="size-4" />
              Google Mapで見る
            </a>
            <a
              href={spot.accessUrl ?? `https://www.google.com/maps/dir/?api=1&destination=${spot.latitude},${spot.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border-2 border-blue-600 px-4 py-2.5 text-sm font-bold text-blue-700 transition-colors hover:bg-blue-50"
            >
              <Navigation2 className="size-4" />
              ナビで行く
            </a>
          </div>
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            地図上の位置へ案内します。入口は現地でご確認ください
          </p>
        </div>}

        {/* シェアボタン（B: 概要の後ろへ移す） */}
        {!layoutB && <div className="mt-3">
          <ShareButtons
            url={`https://tsurispot.com/spots/${spot.slug}`}
            title={`${spot.name}の釣り情報｜ツリスポ`}
          />
        </div>}
      </div>

      {/* 釣り禁止の告知はファーストビューに出す。広告より前に置く。 */}
      {spot.fishingBan && (
        <div className="mt-4">
          <FishingBanNotice ban={spot.fishingBan} spot={spot} />
        </div>
      )}
      {sameNameBans.length > 0 && (
        <div className="mt-4">
          <SameNameBanNotice spotName={spot.name} bans={sameNameBans} />
        </div>
      )}
      {spot.fishingLimit && !fullBan && (
        <div className="mt-4">
          <FishingLimitNotice limit={spot.fishingLimit} />
        </div>
      )}

      {/* ATF広告: ヒーロー直後 */}
      <DisplayAd className="mt-4" />
      <SpotBasicDataTable spot={spot} />

      {/* 現地の1タップ報告（ログイン不要）。A/B どちらのレイアウトでも同じ位置に置く */}
      <FieldReportSection spot={spot} />

      {/* B: 概要（基本情報・設備）を広告①直後に。旧位置は概要タブ内（スマホで約5.8画面目）。
          代わりに構造物分析を「釣れる魚」タブへ移して相殺し、広告③(モバイル広告A)と
          PCサイドバー広告より上の高さを増やさない。構造物分析が無いスポットは相殺できないので
          本文カラムの先頭に置く（下の overviewEarly=false 側） */}
      {layoutB && overviewEarly && overviewBlock}

      {fieldGuide && <SpotFieldGuideSection spotName={spot.name} guide={fieldGuide} />}

      {/* スポット写真ギャラリー（航空写真マップ or ユーザー投稿写真） */}
      <section className="mb-6 sm:mb-8">
        <SpotPhotoGallery photos={spot.spotPhotos} spotType={spot.spotType} spotName={spot.name} spotSlug={spot.slug} latitude={spot.latitude} longitude={spot.longitude} initialCommunityPhotos={initialCommunityPhotos} />
        {/* SVG図: 一旦非表示 */}
        {/* {fishingPoints && (
          <div className="mt-4">
            <h3 className="mb-3 text-lg font-bold">魚礁図・ポイント図</h3>
            {autoGeneratedDiagram && (
              <p className="mb-2 text-xs text-indigo-600 font-medium">
                AI構造物解析により自動生成（特許技術）
              </p>
            )}
            <FishingPointDiagram spotName={spot.name} data={fishingPoints} />
          </div>
        )} */}
        {/* Leaflet地図 */}
        {analysisResult && <LeafletMapSection
          analysisResult={analysisResult}
          catchReportTotal={ugcCatchReports.length}
          spot={{
            name: spot.name,
            address: spot.address,
            spotType: spot.spotType,
            isFree: spot.isFree,
            feeDetail: spot.feeDetail,
            managementInfo: spot.managementInfo ? {
              organizationName: spot.managementInfo.organizationName,
              contactPhone: spot.managementInfo.contactPhone,
              openingHours: spot.managementInfo.openingHours,
              closedDays: spot.managementInfo.closedDays,
              fishingFee: spot.managementInfo.fishingFee,
            } : undefined,
          }}
          spotFacilities={{
            hasParking: spot.hasParking,
            parkingDetail: spot.parkingDetail,
            parkingGuide: spot.parkingGuide ? {
              parkingLatitude: spot.parkingGuide.parkingLatitude,
              parkingLongitude: spot.parkingGuide.parkingLongitude,
            } : undefined,
            hasToilet: spot.hasToilet,
            hasConvenienceStore: spot.hasConvenienceStore,
            hasFishingShop: spot.hasFishingShop,
            hasRentalRod: spot.hasRentalRod,
            rentalDetail: spot.rentalDetail,
          }}
          restrictedAreas={spot.rules?.restrictedAreas}
          nearbySpots={allNearby.slice(0, 5).map((s) => ({
            slug: s.slug,
            name: s.name,
            latitude: s.latitude,
            longitude: s.longitude,
            spotType: s.spotType,
            distanceKm: s.distanceKm,
          }))}
        />}
        {!layoutB && satelliteSection}
      </section>

      {/* 安全警告 */}
      {(spot.safetyLevel === "caution" || spot.safetyLevel === "danger") && (
        <div className="mb-4"><SafetyWarning level={spot.safetyLevel} notes={spot.safetyNotes} isKuchikomi={spot.isKuchikomiSpot} /></div>
      )}
      {spot.isKuchikomiSpot && spot.safetyLevel === "safe" && (
        <div className="mb-4"><SafetyWarning level="safe" notes={spot.safetyNotes} isKuchikomi={true} /></div>
      )}
      {/* 安全レベルが「安全」だと上の欄が出ないため、釣り禁止・立入禁止に触れたメモはここで必ず見せる */}
      {accessNotes.length > 0 && (
        <div className="mb-4"><AccessNotesNotice notes={accessNotes} /></div>
      )}

      {/* モバイル広告A: ギャラリー・安全警告後 */}
      <div className="lg:hidden"><InArticleAd className="my-4" media={AD_MEDIA_MOBILE} /></div>

      {/* セクション区切り */}
      <div className="my-6 flex items-center gap-4" aria-hidden="true">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
        <Waves className="size-5 text-ocean-mid/40" />
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      {/* 2カラムレイアウト */}
      <div className="lg:grid lg:grid-cols-[1fr_320px] lg:gap-8">
      {/* メインコンテンツ */}
      <div className="min-w-0">
      {layoutB && !overviewEarly && overviewBlock}
      {/* スポット画像ギャラリー: mainImageUrl をヘッダー、images 配列をサブ画像で表示 */}
      {(spot.mainImageUrl || (spot.images && spot.images.length > 0)) && (() => {
        const main = isDisplayableSpotImage(spot.mainImageUrl) ? spot.mainImageUrl : undefined;
        const subs = (spot.images ?? []).filter(isDisplayableSpotImage);
        return (
          <section className="mb-6">
            {main && (
              <div className="overflow-hidden rounded-2xl shadow-sm">
                <SpotImage
                  src={main}
                  alt={`${spot.name}のメイン写真`}
                  spotType={spot.spotType}
                  height="h-56 sm:h-72 lg:h-96"
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
              </div>
            )}
            {subs.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {subs.slice(0, 8).map((img, i) => (
                  <div key={img} className="overflow-hidden rounded-lg">
                    <SpotImage
                      src={img}
                      alt={`${spot.name}の写真 ${i + 1}`}
                      spotType={spot.spotType}
                      height="h-24 sm:h-28 lg:h-32"
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })()}

      {/* 天気・潮汐情報（全面釣り禁止の釣り場では潮のよさやおすすめ時間帯を出さないため枠ごと省く） */}
      {!fullBan && <section className="mb-6">
        <SpotWeatherTide
          lat={spot.latitude}
          lng={spot.longitude}
          forecastArea={forecastAreaOf(spot)}
          hideBestTimes={spot.isManagedPond || spot.slug === "fishing-park-hirano"}
          tideMode={getTideDisplayMode(spot)}
          tideStation={getTideStationForSpot(spot)}
          closedDays={spot.managementInfo?.closedDays}
        />
      </section>}

      {/* 釣果・最近の様子（タブ外＝SSR本文に必ず入る。「[地名] 釣果」クエリの意図に先頭で答える） */}
      {!fullBan && <SpotRecentCatch
        spotName={spot.name}
        recentCatches={recentCatches}
        ugcTotal={ugcCatchReports.length}
        weekly={latestWeekly}
        latestCatch={latestCatch}
        spotWeeklyCatches={spotWeeklyCatches}
        publicCatches={publicCatches}
        hasBan={!!spot.fishingBan}
        hasOlderInGuide={!!fieldGuide?.catches.length}
        nearbyRecentCatches={nearbyRecentCatches}
        monthTargets={monthTargets}
        month={jstMonth}
        allowPosting
      />}

      <SubSpotsSection
        spotName={spot.name}
        subSpots={subSpots}
        recordedFish={new Map(subSpots.map((s) => [s.slug, splitFishByRecord(s, weeklyCatchesBySpot[s.slug]).entries.map((e) => e.name)]))}
      />
      {parentSpot && <ParentSpotLink parent={parentSpot} />}

      {/* タブレイアウト */}
      <SpotDetailTabs
        fullBan={fullBan}
        fishCount={new Set(spot.catchableFish.map((cf) => cf.fish.slug)).size}
        overviewTab={<>
          <h2 className="sr-only">{layoutB ? `${spot.name}の管理・ルール情報` : `${spot.name}の基本情報・設備`}</h2>
          {!layoutB && basicInfoSection}
          {shakurhythmCtx?.inSeason && (
            <ShakurhythmSpotNote ctx={shakurhythmCtx} source="spot_overview" className="mt-6" />
          )}
          {/* 管理・問い合わせ情報 */}
          {spot.managementInfo && (
            <section className="mt-6">
              <h3 className="mb-4 text-lg font-bold">管理・問い合わせ</h3>
              <Card className="py-4"><CardContent className="px-4">
                <dl className="space-y-3 text-sm">
                  <div className="flex gap-4">
                    <dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">管理団体</dt>
                    <dd className="font-medium">{spot.managementInfo.organizationName}</dd>
                  </div>
                  {spot.managementInfo.contactPhone && (
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">電話</dt>
                      <dd><a href={`tel:${spot.managementInfo.contactPhone}`} className="text-blue-600 hover:underline">{spot.managementInfo.contactPhone}</a></dd>
                    </div>
                  )}
                  {spot.managementInfo.contactUrl && (
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">公式サイト</dt>
                      <dd><a href={spot.managementInfo.contactUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式サイトを見る</a></dd>
                    </div>
                  )}
                  {spot.managementInfo.openingHours && (
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">営業時間</dt>
                      <dd>{spot.managementInfo.openingHours}</dd>
                    </div>
                  )}
                  {spot.managementInfo.closedDays && (
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">定休日</dt>
                      <dd>{spot.managementInfo.closedDays}</dd>
                    </div>
                  )}
                  {spot.managementInfo.fishingFee && (
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">釣り料金</dt>
                      <dd>{spot.managementInfo.fishingFee}</dd>
                    </div>
                  )}
                  {spot.managementInfo.licensingInfo && (
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">遊漁券</dt>
                      <dd>{spot.managementInfo.licensingInfo}</dd>
                    </div>
                  )}
                  {spot.managementInfo.notes && spot.managementInfo.notes.length > 0 && (
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-medium text-muted-foreground sm:w-24">備考</dt>
                      <dd>
                        <ul className="list-disc pl-4 space-y-1">
                          {spot.managementInfo.notes.map((note, i) => (
                            <li key={i}>{note}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}
                </dl>
              </CardContent></Card>
            </section>
          )}
          {/* 釣りポイント配置図は「釣り場の様子」セクションに統合済み */}
          {!layoutB && facilitySection}
          {/* 釣りルール: 個別データがあれば優先表示。無ければ県レベルの公的ルール（出典付き）をフォールバック。
              推測のスポット固有ルールは誤情報源になるため出さない。 */}
          {(spot.rules || prefRule || prefectureRule?.seaRules?.chumRegulation || isInlandWater) && (
          <section>
            <h3 className="mb-3 flex items-center gap-2 text-lg font-bold"><Shield className="size-5" />釣りルール・禁止事項</h3>
            <div className="space-y-3">
              {inlandFishery ? (
                <SpotInlandFisheryCard fishery={inlandFishery} />
              ) : isInlandWater ? (
                <SpotInlandFisheryUnknown prefecture={spot.region.prefecture} />
              ) : null}
              {/* 全面釣り禁止なら「ルアーOK」等の個別ルールは矛盾するので出さない（県のルールは出す） */}
              {spot.rules && !fullBan ? (
                <SpotRulesCard rules={spot.rules} spotType={spot.spotType} spotName={spot.name} isFree={spot.isFree} feeDetail={spot.feeDetail} isManagedPond={spot.isManagedPond} />
              ) : prefRule ? (
                <SpotRulesPrefectureFallback rule={prefRule} />
              ) : null}
              {/* まき餌規制は県単位で適用されるため、スポット個別rulesの有無に関わらず表示する */}
              {prefectureRule && <ChumRegulationNotice rule={prefectureRule} />}
            </div>
          </section>
          )}
          {spot.spotType === "port" && <PortMannerSection />}
          {/* モバイル広告A: ルール・マナーの後。
              以前はタブ末尾（YouTube動画の後）にあり、タブ直後の InArticleAd と本文を挟まず2枠連続していた。
              広告のない区間（スマホで約3,000px）の途中へ上げ、枠数は変えずに連続を解消する。 */}
          <div className="lg:hidden">
            <LazyAd><DisplayAd media={AD_MEDIA_MOBILE} /></LazyAd>
          </div>
          {/* みんなが教える釣り場情報（共同編集UGC・追記型・実体験でE-E-A-Tを底上げ） */}
          {!fullBan && <section id="spot-tips">
            <h3 className="mb-1 flex items-center gap-2 text-lg font-bold"><Lightbulb className="size-5 text-amber-500" />みんなが教える釣り場情報</h3>
            <p className="mb-3 text-xs text-muted-foreground">実際に訪れた釣り人が共有する、{spot.name}のコツ・足場・駐車・狙い目など。</p>
            <SpotContributionList initialContributions={await getSpotContributionsAsync(slug)} />
            <div className="mt-3">
              <SpotContributionForm spotSlug={slug} spotName={spot.name} />
            </div>
          </section>}
          {!fullBan && <SpotTweets spotName={spot.name} tweets={await getSpotTweetsAsync(slug)} />}
          <section id="catch-report">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-bold"><MessageSquare className="size-5" />みんなの釣果報告</h3>
            <CatchReportList
              spotSlug={slug}
              initialReports={catchReports}
              pioneer={await getSpotPioneerAsync(slug)}
              allowPosting={spot.fishingBan?.scope !== "full"}
            />
            {/* 釣り禁止スポットでは釣果報告を受け付けない（違法行為の記録・助長になるため）。
                既存投稿の一覧は、いつまでの釣果かを示す記録として残す。 */}
            {spot.fishingBan?.scope === "full" ? (
              <p className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                この釣り場は現在釣りが禁止されているため、釣果報告は受け付けていません。
                規制が解除されているなど情報に誤りがある場合は、
                <Link prefetch={false} href={contactHref({ category: "spot-correction", spot: slug })} className="mx-1 underline underline-offset-2 hover:text-red-950">
                  お問い合わせ
                </Link>
                からお知らせください。
              </p>
            ) : (
              <>
                {/* iPhoneアプリ「ツリスポ釣果記録」の案内（アプリの投稿がこの一覧に載る連携を図で示す） */}
                <CatchlogFormPromo className="mt-4" />
                <CatchReportForm spotSlug={slug} spotName={spot.name} catchableFishNames={[...new Set(spot.catchableFish.map((cf) => cf.fish.name))]} />
              </>
            )}
            {/* エリアの釣果傾向（釣果報告の補完情報） */}
            {!fullBan && (() => {
              const areaTrend = generateAreaSeasonTrend(spot, fishingSpots);
              if (areaTrend.length === 0) return null;
              const currentMonthName = new Date().toLocaleDateString("ja-JP", { month: "long" });
              return (
                <div className="mt-4 rounded-lg border bg-muted/30 p-4">
                  <h4 className="mb-2 text-sm font-bold text-muted-foreground">
                    {spot.region.areaName}エリアの{currentMonthName}の釣果傾向
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {areaTrend.map(t => (
                      <span key={t.fishName} className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-1 text-xs">
                        <Fish className="size-3 text-primary" />
                        {t.fishName}（{t.method}）
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    ※ {spot.region.areaName}エリア内の他スポットのデータに基づく傾向です
                  </p>
                </div>
              );
            })()}

            {/* モバイル広告B: エリア釣果傾向後 */}
            <div className="lg:hidden mt-4">
              <LazyAd className="my-4"><DisplayAd media={AD_MEDIA_MOBILE} /></LazyAd>
            </div>
          </section>
          {/* 管理釣り場 (isManagedPond) は営業時間ベースで混雑予想が無意味なので非表示。
              データの isManagedPond が build cache 問題で評価されない可能性に備え、
              ひらの は slug でも明示的に非表示にする保険を入れる。 */}
          {!(spot.isManagedPond || spot.slug === "fishing-park-hirano" || fullBan) && (
          <section>
            <h3 className="mb-3 text-lg font-bold">混雑予想</h3>
            <CrowdPredictionCard rating={spot.rating} isFree={spot.isFree} difficulty={spot.difficulty} prefecture={spot.region.prefecture} hasParking={spot.hasParking} reviewCount={spot.reviewCount} nightFishingAllowed={isNightFishingBanned(spot) ? false : undefined} closedNote={spot.managementInfo?.closedDays} />
          </section>
          )}
          {/* ファミリー向け情報: トイレ・駐車場あり＋初心者向けの場合のみ表示 */}
          {spot.hasToilet && spot.hasParking && spot.difficulty === "beginner" && (
          <section>
            <h3 className="mb-3 text-lg font-bold">ファミリー向け情報</h3>
            <FamilyInfoCard familyInfo={spot.familyInfo} spotType={spot.spotType} hasToilet={spot.hasToilet} hasParking={spot.hasParking} difficulty={spot.difficulty} />
          </section>
          )}
          {/* LINE エリア釣果速報バナー */}
          <a
            href="https://line.me/R/ti/p/@710bvaxa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[#06c755]/30 bg-[#06c755]/5 px-4 py-3 transition-colors hover:bg-[#06c755]/10"
          >
            <svg viewBox="0 0 24 24" fill="#06c755" className="h-8 w-8 flex-shrink-0" aria-hidden="true">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.271.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
            </svg>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#06c755]">{spot.region.areaName}エリアの最新釣果をLINEでお届け</div>
              <div className="text-xs text-muted-foreground">友だち追加で釣果速報・潮汐情報を受け取る</div>
            </div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto h-4 w-4 flex-shrink-0 text-[#06c755]" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </a>
          {/* ボウズ確率: フィッシングパークひらの は確実に釣れるため非表示 (施設様要望) */}
          {spot.slug !== "fishing-park-hirano" && !fullBan && spot.catchableFish.length > 0 && (
          <section>
            <h3 className="mb-3 text-lg font-bold">ボウズ確率</h3>
            <SpotBouzuCard spotType={spot.spotType} difficulty={spot.difficulty} rating={spot.rating} reviewCount={spot.reviewCount} prefecture={spot.region.prefecture} areaName={spot.region.areaName} isFree={spot.isFree} hasRentalRod={spot.hasRentalRod} catchableFishCount={spot.catchableFish.length} catchableFishDetails={spot.catchableFish.map((cf) => ({ fishSlug: cf.fish.slug, fishName: cf.fish.name, method: cf.method, catchDifficulty: cf.catchDifficulty, monthStart: cf.monthStart, monthEnd: cf.monthEnd, peakSeason: cf.peakSeason }))} />
          </section>
          )}
          {!fullBan && <section>
            <h3 className="mb-3 flex items-center gap-2 text-lg font-bold"><Play className="size-5" />{spot.name}の釣り動画</h3>
            <p className="mb-4 text-sm text-muted-foreground">YouTubeで{spot.name}の実際の釣り動画を探せます。</p>
            {spot.youtubeLinks && spot.youtubeLinks.length > 0 && (
              <div className="mb-4">
                <YouTubeVideoList links={spot.youtubeLinks} thumbnailUrl={spot.mainImageUrl} />
              </div>
            )}
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(spot.name + " 釣り")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-100"
            >
              <Play className="size-4 fill-red-600 text-red-600" />
              「{spot.name} 釣り」でYouTube検索
              <ExternalLink className="size-3.5" />
            </a>
          </section>}
        </>}
        fishTab={<>
          <h2 className="sr-only">{spot.name}の釣り情報</h2>
          <section>
            <h3 className="mb-3 flex items-center gap-2 text-lg font-bold"><Fish className="size-5" />{spot.name}で釣れる魚の季節カレンダー</h3>
            {spot.catchableFish.length > 0 ? (
              <Card className="py-3 sm:py-4"><CardContent className="px-3 sm:px-4 overflow-x-auto scrollbar-hide"><div className="min-w-[480px]"><SeasonCalendar catchableFish={spot.catchableFish} /></div></CardContent></Card>
            ) : (<p className="text-sm text-muted-foreground">釣れる魚の情報はまだ登録されていません。</p>)}
          </section>
          {/* B: 構造物分析（推定魚種・推奨釣法）は釣れる魚と内容が近いのでこのタブへ */}
          {layoutB && satelliteSection}
          {spot.catchableFish.length > 0 && (
            <section>
              {/* 日付つきの釣果がこの釣り場で確かめられた魚だけ、「沼津港のアジ」の欄にする。
                  それ以外の魚は時期や釣り方がどの釣り場でもほぼ同じになるので、これまでどおりの短い行のままにする */}
              {fishEntries.length > 0 && (
                <div className="mb-6">
                  <h3 className="mb-3 text-lg font-bold">{spot.name}で釣果の記録がある魚</h3>
                  <SpotFishSections spotSlug={slug} spotName={spot.name} entries={fishEntries} />
                </div>
              )}
              {unrecordedFish.length > 0 && (
                <>
              <h3 className="mb-3 text-lg font-bold">{fishEntries.length > 0 ? "そのほかの魚（目安）" : "魚種別の釣り方"}</h3>
              {lastConfirmed && <LastConfirmedNote confirmedCount={lastConfirmed.size} />}
              <div className="space-y-2">
                {unrecordedFish.map((cf, idx) => {
                  const methodExplanation = explainMethod(cf.method);
                  return (
                    <div key={`${cf.fish.id}-${cf.method}-${idx}`} className="rounded-lg border p-3 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Link prefetch={false} href={`/fish/${cf.fish.slug}`} className="font-medium truncate hover:text-primary hover:underline">{cf.fish.name}</Link>
                          <Badge variant="secondary" className="text-xs shrink-0">{cf.method}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground shrink-0">{explainTime(cf.recommendedTime)}</p>
                      </div>
                      {lastConfirmed && <LastConfirmedLabel month={lastConfirmed.get(cf.fish.slug)} />}
                      {methodExplanation && (<p className="mt-1.5 text-xs text-muted-foreground"><Lightbulb className="mr-1 inline size-3 text-sunset-gold" aria-hidden="true" />{cf.method}とは… {methodExplanation}</p>)}
                      {/* source（出典の文字列）は出さず、確かめられた月だけを上に出す */}
                      <div className="mt-2"><FishLikeButton spotSlug={slug} fishSlug={cf.fish.slug} /></div>
                    </div>
                  );
                })}
              </div>
                </>
              )}
              {shakurhythmCtx && (
                <ShakurhythmSpotNote ctx={shakurhythmCtx} source="spot_fish" className="mt-4" />
              )}
            </section>
          )}
          {/* 県×魚種プログラマティックページへのリンク */}
          {spot.catchableFish.length > 0 && (() => {
            const pref = getPrefectureByName(spot.region.prefecture);
            if (!pref) return null;
            const seen = new Set<string>();
            const uniqueFish = spot.catchableFish.filter(cf => {
              if (seen.has(cf.fish.slug)) return false;
              seen.add(cf.fish.slug);
              return true;
            });
            return (
              <section>
                <h3 className="mb-2 text-sm font-bold">{pref.name}で釣れる魚のスポットをもっと見る</h3>
                <div className="flex flex-wrap gap-1.5">
                  {uniqueFish.map(cf => (
                    <Link prefetch={false} key={cf.fish.slug} href={`/prefecture/${pref.slug}/fish/${cf.fish.slug}`}>
                      <Badge variant="outline" className="text-xs cursor-pointer hover:bg-primary hover:text-white transition-colors">
                        {cf.fish.name}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })()}
          {(spot.mazumeInfo || spot.tideAdvice) && (
            <section>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold"><Compass className="size-5" />マヅメ・潮汐ガイド</h3>
              <TideMazumeInfo tideAdvice={spot.tideAdvice} mazumeInfo={spot.mazumeInfo} />
            </section>
          )}
          {spot.catchableFish.length > 0 && (
            <section><FishingReportSummary spotSlug={slug} fishList={spot.catchableFish.map((cf) => ({ slug: cf.fish.slug, name: cf.fish.name }))} /></section>
          )}
        </>}
        gearTab={<>
          <h2 className="sr-only">おすすめの仕掛け・装備</h2>
          {spot.tackleRecommendations.filter((t) => t.amazonUrl !== "#" && t.rakutenUrl !== "#").length > 0 && (
            <section>
              <h3 className="mb-4 text-lg font-bold">{spot.name}で使える仕掛け・タックル</h3>
              <div className="space-y-4">{spot.tackleRecommendations.filter((t) => t.amazonUrl !== "#" && t.rakutenUrl !== "#").map((tackle) => (<TackleCard key={tackle.id} tackle={tackle} />))}</div>
              <p className="mt-3 text-xs text-muted-foreground">※ 上記リンクはアフィリエイトリンクを含みます。購入による追加費用は発生しません。</p>
            </section>
          )}
          {advisableGearGuides.length > 0 && (
            <section>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold"><Wrench className="size-5" />初心者向け装備ガイド</h3>
              <p className="mb-4 text-sm text-muted-foreground">このスポットでの釣りに必要な道具をわかりやすくまとめました。</p>
              <GearGuideList guides={advisableGearGuides} />
            </section>
          )}
          {/* 「この釣り場でおすすめの装備」は SpotDetailTabs の外（常時表示）へ移設した。
              Radix Tabs は非アクティブな TabsContent を DOM に描画しないため、既定タブが
              overview 固定のこのページでは、タブを押さない訪問者に商品が一度も表示されていなかった。 */}
          {/* 道具選びの特集ガイド（/gear）への高intent内部リンク（アフィリCV＋回遊） */}
          {(() => {
            const methods = spot.catchableFish.map((cf) => cf.method);
            const features: { slug: string; label: string; desc: string }[] = [];
            if (methods.some((m) => m.includes("サビキ") && !forbiddenMethods.has(m))) {
              features.push({ slug: "sabiki", label: "サビキ釣りの道具・仕掛けガイド", desc: "アジ・イワシ・サバを手軽に釣るサビキ仕掛けの選び方" });
            }
            if (spot.difficulty === "beginner") {
              features.push({ slug: "rod-beginner", label: "初心者向けロッドの選び方", desc: "最初の1本に迷わない万能竿の選定ガイド" });
            }
            features.push({ slug: "tackle-box", label: "タックルボックス・収納ガイド", desc: "道具をすっきり持ち運ぶ収納術とおすすめ" });
            return (
              <section>
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold"><ShoppingBag className="size-5" />道具選びの特集ガイド</h3>
                <p className="mb-3 text-sm text-muted-foreground">{spot.name}の釣りに役立つ道具の選び方を、特集ページで詳しく解説しています。</p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {features.map((f) => (
                    <Link prefetch={false} key={f.slug} href={`/gear/${f.slug}`}>
                      <Card className="group h-full gap-0 py-0 transition-shadow hover:shadow-md">
                        <CardContent className="p-4">
                          <h4 className="text-sm font-semibold group-hover:text-primary">{f.label}</h4>
                          <p className="mt-1 text-xs text-muted-foreground">{f.desc}</p>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })()}
          <section>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold"><ShoppingBag className="size-5" />持ち物チェックリスト</h3>
            <PackingChecklist facilitiesUnconfirmed={spot.isManagedPond} spotType={spot.spotType} hasConvenienceStore={spot.hasConvenienceStore} hasToilet={spot.hasToilet} hasFishingShop={spot.hasFishingShop} hasRentalRod={spot.hasRentalRod} difficulty={spot.difficulty} safetyLevel={spot.safetyLevel} isNightFishing={isNightFishing} />
          </section>
        </>}
        accessTab={<>
          <h2 className="sr-only">アクセス・現地情報</h2>
          <section>
            <h3 className="mb-4 text-lg font-bold">アクセス情報</h3>
            <Card className="py-4">
              <CardHeader className="px-4 pb-0 pt-0"><CardTitle className="text-base"><MapPin className="mr-1 inline size-4" />所在地</CardTitle></CardHeader>
              <CardContent className="space-y-4 px-4">
                <div>
                  <p className="text-sm font-medium">{spot.address}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.name)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 min-h-[40px]"><MapPin className="size-4" />Google Mapで場所を確認</a>
                    <a href={spot.accessUrl ?? `https://www.google.com/maps/dir/?api=1&destination=${spot.latitude},${spot.longitude}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100 min-h-[40px]"><Navigation2 className="size-4" />ルート案内</a>
                  </div>
                </div>
                <Separator />
                <div>
                  <h4 className="mb-1 text-sm font-medium"><Car className="mr-1 inline size-4" />アクセス方法</h4>
                  <p className="text-sm text-muted-foreground">{spot.accessInfo}</p>
                </div>
                <Separator />
                <ParkingGuideCard parkingGuide={spot.parkingGuide} hasParking={spot.hasParking} unconfirmed={isParkingUnconfirmed(spot)} parkingDetail={spot.parkingDetail} spotName={spot.name} spotLatitude={spot.latitude} spotLongitude={spot.longitude} />
                <Separator />
                {!fullBan && <div className="rounded-lg border border-sky-200 bg-sky-50 p-3">
                  <h4 className="mb-1 text-sm font-semibold text-sky-800"><Car className="mr-1 inline size-4" />レンタカーで行く</h4>
                  <p className="mb-2 text-xs text-sky-700">{spot.name}は車でのアクセスが便利です。周辺のレンタカーを比較・予約できます。</p>
                  <a
                    href="https://a.r10.to/hFFHZ3"
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-sky-700"
                  >
                    <Navigation2 className="size-3.5" />
                    楽天レンタカーで探す
                    <ExternalLink className="size-3" />
                  </a>
                </div>}
              </CardContent>
            </Card>
          </section>
          {/* 近くの釣具店（B2B送客・GA4計測） */}
          <NearbyShops spotName={spot.name} shops={nearbyShops} />
          {!fullBan && <NearbyAccommodation
            spotName={spot.name}
            latitude={spot.latitude}
            longitude={spot.longitude}
            prefecture={spot.region.prefecture}
            areaName={spot.region.areaName}
          />}
        </>}
      />

      {/* 広告 */}
      <InArticleAd className="mt-6" />

      {/* この釣り場で使える釣り方ガイド（常時表示） */}
      {(() => {
        // 釣法→ガイドのマップは lib/data/method-guides.ts に一本化。
        // ルールで禁止されている釣法（投げ釣り禁止のちょい投げ等）はここに出さない
        const methods = new Set(spot.catchableFish.map((cf) => cf.method));
        const guides = guidesForMethods(methods, forbiddenMethods);
        if (guides.length === 0) return null;
        return (
          <section className="mt-8 sm:mt-12">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold sm:text-xl">
              <BookOpen className="size-5 text-primary" />
              {spot.name}で使える釣り方ガイド
            </h2>
            <p className="mb-4 text-sm text-muted-foreground">
              {spot.name}で実践できる釣り方を詳しく解説しています。初心者の方は仕掛けの準備から学べます。
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((guide) => (
                <Link prefetch={false} key={guide.href} href={guide.href}>
                  <Card className="group h-full gap-0 py-0 transition-shadow hover:shadow-md">
                    <CardContent className="p-4">
                      <h3 className="text-sm font-semibold group-hover:text-primary">{guide.label}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{guide.desc}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            {/* 地方×釣法ページ(/fishing/[method]/area/[region])への導線。
                同ページは GA4 実測で aff/PV 1.05%（サイト平均 0.06%・スポット詳細 0.02%）と
                最も収益寄与が高いのに、サイト内のどこからもリンクされず孤立していた。 */}
            {(() => {
              const regionGroup = REGION_GROUPS.find((r) => r.prefectures.includes(spot.region.prefecture));
              if (!regionGroup) return null;
              const areaMethods = FISHING_METHODS.filter((fm) =>
                fm.methods.some((name) => methods.has(name) && !forbiddenMethods.has(name)),
              ).slice(0, 4);
              if (areaMethods.length === 0) return null;
              return (
                <div className="mt-4">
                  <h3 className="mb-2 text-sm font-bold">{regionGroup.name}で同じ釣り方ができる釣り場</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {areaMethods.map((fm) => (
                      <Link prefetch={false} key={fm.slug} href={`/fishing/${fm.slug}/area/${regionGroup.slug}`}>
                        <Badge variant="outline" className="cursor-pointer px-2 py-1 text-xs transition-colors hover:bg-primary hover:text-primary-foreground">
                          {regionGroup.name}の{fm.name}スポット
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })()}
            <div className="mt-3 flex flex-wrap gap-2">
              <Link prefetch={false} href="/guide" className="text-sm text-primary hover:underline">
                すべての釣り方ガイドを見る →
              </Link>
              {isNightFishing && (
                <Link prefetch={false} href="/guide/night-fishing" className="text-sm text-primary hover:underline">
                  ナイトフィッシングガイド →
                </Link>
              )}
              <Link prefetch={false} href="/guide/knots" className="text-sm text-primary hover:underline">
                結び方ガイド →
              </Link>
            </div>
          </section>
        );
      })()}

      {/* この釣り場でおすすめの装備（常時表示）。
          旧位置は SpotDetailTabs の gearTab（3番目のタブ「装備・仕掛け」）の中だったが、
          Radix Tabs は非アクティブな TabsContent を DOM に描画せず、既定タブは overview 固定のため、
          タブを一度も押さない訪問者には商品が表示されていなかった。釣り方ガイドの直後＝
          「この釣り方で行く」と決めた直後の位置に置き、装備検討の文脈に合わせる。 */}
      {spot.catchableFish.length > 0 && (
        <section className="mt-8 sm:mt-12">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-bold sm:text-xl">
            <Wrench className="size-5 text-primary" />
            {spot.name}でおすすめの装備
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            {spot.name}の釣り方と季節に合わせた装備をピックアップしました。当日に慌てないよう、事前に揃えておくと安心です。
          </p>
          <SpotAffiliateRecommend methods={spot.catchableFish.map((cf) => cf.method)} fishNames={spot.catchableFish.map((cf) => cf.fish.name)} isNightFishing={isNightFishing} prefecture={spot.region.prefecture} />
        </section>
      )}

      {/* この釣り場のポイント（固有コンテンツ） */}
      {(() => {
        const spotTips = generateSpotTips(spot);
        if (spotTips.length === 0 || (!fullBan && spot.catchableFish.length === 0)) return null;
        return (
          <section className="mt-8 sm:mt-12">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold sm:text-xl">
              <Star className="size-5 text-amber-500" />
              {spot.name}のポイント
            </h2>
            <Card className="gap-0 py-0">
              <CardContent className="p-4 sm:p-5">
                <ul className="space-y-3">
                  {spotTips.map((tip, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">
                        {idx + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>
        );
      })()}

      {/* この釣り場の攻略法 */}
      {spot.catchableFish.length > 0 && (() => {
        // ベストシーズン算出
        const monthCountsForStrategy = Array.from({ length: 12 }, (_, i) => {
          const m = i + 1;
          return {
            month: m,
            count: spot.catchableFish.filter(cf => {
              if (cf.monthStart <= cf.monthEnd) return m >= cf.monthStart && m <= cf.monthEnd;
              return m >= cf.monthStart || m <= cf.monthEnd;
            }).length,
          };
        });
        const maxCountStrategy = Math.max(...monthCountsForStrategy.map(mc => mc.count));
        const bestMonthsStrategy = monthCountsForStrategy.filter(mc => mc.count === maxCountStrategy).map(mc => monthNames[mc.month]);

        // おすすめ釣り方トップ3（重複排除）。
        // 禁止釣法と、夜釣り禁止スポットの夜専用おすすめは表示前に除外する
        const advisableFish = getAdvisableCatchableFish(spot);
        const seenMethodsStrategy = new Set<string>();
        const topMethods = advisableFish
          .filter(cf => {
            if (seenMethodsStrategy.has(cf.method)) return false;
            seenMethodsStrategy.add(cf.method);
            return true;
          })
          .slice(0, 3);

        // 釣り方の説明マップ
        const METHOD_BRIEF: Record<string, string> = {
          "サビキ釣り": "コマセで魚を寄せて数釣りできる初心者向けの釣り方",
          "ちょい投げ": "仕掛けを軽く投げて砂底の魚を狙う手軽な釣り方",
          "ちょい投げ釣り": "仕掛けを軽く投げて砂底の魚を狙う手軽な釣り方",
          "エギング": "エギ（疑似餌）でイカを狙うゲーム性の高い釣り方",
          "ショアジギング": "メタルジグを遠投して青物を狙うダイナミックな釣り方",
          "ウキ釣り": "ウキで仕掛けを一定の深さに漂わせて多彩な魚種を狙う釣り方",
          "穴釣り": "テトラポッドの隙間に仕掛けを落として根魚を狙う釣り方",
          "ルアー釣り": "疑似餌で魚の捕食本能を刺激して釣るアクティブな釣り方",
          "泳がせ釣り": "小魚を活きエサにして大物を狙う釣り方",
          "遠投カゴ釣り": "カゴにコマセを詰めて沖のポイントを攻める釣り方",
          "投げ釣り": "オモリと仕掛けを遠投して底物を狙う釣り方",
          "フカセ釣り": "コマセを撒いてウキ仕掛けで自然に流す繊細な釣り方",
        };

        // 季節別アドバイス
        // 季節×対象魚×釣れる度テーブル。各魚に釣れる度(◎○△)を付与し、
        // 生息域外(excluded)を除外して釣れる度→旬の順に並べ替える。
        const seasonTable = buildSeasonTable(spot).map((row) => ({
          ...row,
          fish: row.fish
            .map((f) => ({ ...f, tier: getCatchAssessment(spot, f.slug)?.tier ?? "good" }))
            .filter((f) => f.tier !== "excluded")
            .sort((a, b) => {
              const order = { excellent: 0, good: 1, fair: 2 } as const;
              return (
                order[a.tier as keyof typeof order] - order[b.tier as keyof typeof order] ||
                Number(b.peakSeason) - Number(a.peakSeason) ||
                a.name.localeCompare(b.name)
              );
            })
            .slice(0, 5),
        }));

        return (
          <section className="mt-8 sm:mt-12">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold sm:text-xl">
              <Compass className="size-5 text-primary" />
              {spot.name}の攻略法
            </h2>
            <Card className="gap-0 py-0">
              <CardContent className="space-y-5 p-4 sm:p-5">
                {/* 狙い目の時間帯（スポット固有アドバイス） */}
                <div>
                  <h3 className="mb-1.5 text-sm font-bold">狙い目の時間帯</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {generateTimeAdvice(spot)}
                  </p>
                </div>
                {/* ベストシーズン */}
                <div>
                  <h3 className="mb-1.5 text-sm font-bold">ベストシーズン</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {spot.name}の最も魚種が豊富な時期は<strong>{bestMonthsStrategy.slice(0, 3).join("・")}</strong>頃です（最大{maxCountStrategy}種類が狙えます）。
                    {spot.catchableFish.filter(cf => cf.peakSeason).length > 0 &&
                      `旬の魚: ${spot.catchableFish.filter(cf => cf.peakSeason).slice(0, 3).map(cf => `${cf.fish.name}（${monthNames[cf.monthStart]}〜${monthNames[cf.monthEnd]}）`).join("、")}。`}
                  </p>
                </div>
                {/* 季節×対象魚×釣れる度テーブル（春夏秋冬の4行を常時表示） */}
                <div>
                  <h3 className="mb-2 text-sm font-bold">季節ごとの釣りもの</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[520px] border-collapse text-xs">
                      <thead>
                        <tr className="border-b bg-muted/40 text-left">
                          <th className="w-16 px-2 py-2 font-bold">季節</th>
                          <th className="px-2 py-2 font-bold">対象魚（釣れる度）</th>
                          <th className="px-2 py-2 font-bold">ワンポイント</th>
                        </tr>
                      </thead>
                      <tbody>
                        {seasonTable.map((row) => (
                          <tr key={row.seasonSlug} className="border-b align-top last:border-b-0">
                            <td className="px-2 py-2 font-bold text-primary whitespace-nowrap">{row.label}</td>
                            <td className="px-2 py-2">
                              {row.fish.length > 0 ? (
                                <span className="flex flex-wrap gap-x-2 gap-y-1">
                                  {row.fish.map((f) => (
                                    <Link
                                      prefetch={false}
                                      key={f.slug}
                                      href={`/fish/${f.slug}`}
                                      className="inline-flex items-center gap-0.5 hover:text-primary hover:underline"
                                      title={`${f.name}の釣り方・釣れる時期`}
                                    >
                                      <span
                                        className={
                                          f.tier === "excellent"
                                            ? "text-emerald-600 font-bold"
                                            : f.tier === "good"
                                              ? "text-sky-600"
                                              : "text-muted-foreground"
                                        }
                                      >
                                        {CATCH_RATING_LABELS[f.tier as keyof typeof CATCH_RATING_LABELS]}
                                      </span>
                                      <span className="font-medium">{f.name}</span>
                                      <span className="text-[10px] text-muted-foreground">（{f.method}）</span>
                                    </Link>
                                  ))}
                                </span>
                              ) : (
                                <span className="text-muted-foreground">この時期は狙える魚が少なめ</span>
                              )}
                            </td>
                            <td className="px-2 py-2 text-muted-foreground">{row.advice}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-1.5 text-[10px] text-muted-foreground">
                    ◎よく釣れる／○釣れる／△まずまず（漁獲量・地形・実績にもとづく釣れる度）
                  </p>
                </div>
                {/* このスポット固有の攻略ポイント（実績サイトから裏取りした一次情報の要約・出典つき） */}
                {spot.localTips && spot.localTips.length > 0 && (
                  <div>
                    <h3 className="mb-2 text-sm font-bold">{spot.name}の攻略ポイント</h3>
                    <ul className="space-y-1.5">
                      {spot.localTips.map((tip, i) => (
                        <li key={i} className="flex gap-2 text-sm leading-relaxed">
                          <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden />
                          <span className="text-muted-foreground">
                            {tip.text}
                            <span className="ml-1 text-[10px] text-muted-foreground/70">（{tip.source}）</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-1.5 text-[10px] text-muted-foreground/70">
                      ※釣果情報サイト等の公開情報をもとに編集。最新の状況は現地の掲示・各出典をご確認ください。
                    </p>
                  </div>
                )}
                {/* おすすめ釣り方トップ3（文脈別説明） */}
                <div>
                  <h3 className="mb-2 text-sm font-bold">おすすめの釣り方</h3>
                  <div className="space-y-2">
                    {topMethods.map((cf, idx) => {
                      const guideHref = METHOD_GUIDES[cf.method]?.href;
                      const brief = withoutForbiddenMethodText(spot, withoutPrefectureChumText(spot, generateContextMethodBrief(cf.method, spot)));
                      const targetFish = spot.catchableFish.filter(f => f.method === cf.method).slice(0, 3).map(f => f.fish.name).join("・");
                      return (
                        <div key={cf.fish.id + cf.method} className="rounded-lg border bg-muted/30 p-3">
                          <div className="flex items-center gap-2">
                            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{idx + 1}</span>
                            <span className="text-sm font-bold">{cf.method}</span>
                            {guideHref && (
                              <Link prefetch={false} href={guideHref} className="ml-auto text-xs text-primary hover:underline">
                                ガイドを見る →
                              </Link>
                            )}
                          </div>
                          {brief && <p className="mt-1 text-xs text-muted-foreground">{brief}</p>}
                          <p className="mt-0.5 text-xs text-muted-foreground">対象魚: {targetFish}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {/* 関連ガイドリンク */}
                <div className="flex flex-wrap gap-2 border-t pt-3">
                  <Link prefetch={false} href="/guide" className="text-xs text-primary hover:underline">すべての釣り方ガイド →</Link>
                  <Link prefetch={false} href="/fishing-calendar" className="text-xs text-primary hover:underline">月別釣りカレンダー →</Link>
                  {spot.difficulty === "beginner" && (
                    <Link prefetch={false} href="/for-beginners" className="text-xs text-primary hover:underline">釣りの始め方ガイド →</Link>
                  )}
                </div>
              </CardContent>
            </Card>
          </section>
        );
      })()}

      {/* 広告（攻略法の後） */}
      <LazyAd className="my-8"><DisplayAd /></LazyAd>

      {/* 関連スポット・記事 */}
      <h2 className="mt-8 text-xl font-bold sm:mt-12 sm:text-2xl">関連スポット・記事</h2>

      {/* この近くの釣り場 */}
      {nearbySpots.length > 0 && (
        <section id="nearby-spots" className="mt-6 sm:mt-8">
          <h3 className="mb-3 flex items-center gap-2 text-base font-bold sm:mb-4 sm:text-lg">
            <MapPin className="size-5" />
            {spot.name}周辺の釣りスポット
          </h3>
          {/* 横スクロールから縦グリッドへ。カルーセルはクリックの大半が1枚目に集中し
              2枚目以降が事実上見られないため、全件を一覧できる形にしている */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {nearbySpots.map((nearSpot, nearIndex) => {
              const nearSpotTypeLabel = SPOT_TYPE_LABELS[nearSpot.spotType];
              const nearSpotFishStr = nearSpot.fishNames.slice(0, 2).join("・");
              const nearSpotRichLabel = nearSpotFishStr
                ? `${nearSpot.name}（${nearSpot.prefecture}の${nearSpotFishStr}釣り場）`
                : `${nearSpot.name}（${nearSpot.prefecture}の${nearSpotTypeLabel}）`;
              return (
              <TrackedSpotLink
                key={nearSpot.id}
                href={`/spots/${nearSpot.slug}`}
                contentType="nearby_spot"
                itemId={nearSpot.slug}
                linkPlacement="spot_detail_nearby"
                position={nearIndex}
                className="block h-full"
                title={nearSpotRichLabel}
                aria-label={nearSpotRichLabel}
              >
                <div className="h-full rounded-lg border bg-white p-3 transition-shadow hover:shadow-md">
                  <p className="text-xs text-gray-500 mb-1">
                    約{nearSpot.distanceKm < 10
                      ? nearSpot.distanceKm.toFixed(1)
                      : Math.round(nearSpot.distanceKm).toString()}km
                  </p>
                  <p className="font-medium text-blue-600 hover:underline leading-snug">
                    {nearSpot.name}
                  </p>
                  {/* 2カラム化でカード幅が狭いため、魚名の重複表示（旧: この行と下の行の両方）は
                      解消し、下の「釣れる魚」に一本化している */}
                  <p className="mt-0.5 text-xs text-gray-500">
                    {nearSpot.prefecture}の{nearSpotTypeLabel}
                  </p>
                  {nearSpot.fishNames.length > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      釣れる魚: {nearSpot.fishNames.join("・")}
                    </p>
                  )}
                </div>
              </TrackedSpotLink>
              );
            })}
          </div>
          <NearbyGpsSearch spots={gpsNearbyData} currentSpotSlug={slug} />
        </section>
      )}

      {/* モバイル広告: 近くのスポット後 */}
      <div className="lg:hidden my-4">
        <LazyAd><InArticleAd media={AD_MEDIA_MOBILE} /></LazyAd>
      </div>

      {/* 関連スポット・ガイド（スマホは閉じて表示、md以上は常に展開）
          2026-12: スマホでページが縦に長すぎる（この一覧だけで約3,500px）ため、スマホでは閉じた状態にした。
          中身は閉じていても常時DOM描画される（高さ0にしているだけ）ので、内部リンクとしての
          SEO効果は変わらない。すぐ上の「周辺の釣りスポット」は開いたまま残している。 */}
      <CollapsibleSection
        title={`${spot.region.prefecture}の関連スポット・ガイド`}
        icon={<Compass className="size-5 text-primary" />}
        mobileOnly
        previewText="同じ県・同じ魚のスポット"
      >
        {/* 同じ都道府県の釣りスポット */}
        {(() => {
          const samePrefSpots = getSpotsByPrefecture(spot.region.prefecture, spot.slug, 6, usedRelatedSlugs)
            .map((ps) => ({
              id: ps.id,
              slug: ps.slug,
              name: ps.name,
              spotType: ps.spotType,
              areaName: ps.region.areaName,
              rating: ps.rating,
              fishNames: ps.catchableFish?.slice(0, 2).map((cf) => cf.fish.name) || [],
            }));
          samePrefSpots.forEach((ps) => usedRelatedSlugs.add(ps.slug));
          if (samePrefSpots.length === 0) return null;
          const pref = getPrefectureByName(spot.region.prefecture);
          return (
            <div className="mb-6">
              <h3 className="mb-3 text-sm font-bold">{spot.region.prefecture}の他の釣りスポット</h3>
              {/* モバイルも2カラム。1カラムのまま defaultOpen にすると6件で縦600px超になり、
                  下部の広告枠を大きく押し下げてしまうため */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                {samePrefSpots.map((ps, psIndex) => {
                  const psFishStr = ps.fishNames.join("・");
                  const psTypeLabel = SPOT_TYPE_LABELS[ps.spotType] || "";
                  return (
                  <TrackedSpotLink key={ps.id} href={`/spots/${ps.slug}`} contentType="same_pref_spot" itemId={ps.slug} linkPlacement="spot_detail_same_pref" position={psIndex} title={psFishStr ? `${ps.name}（${psFishStr}が釣れる${psTypeLabel}）` : `${ps.name}（${spot.region.prefecture}の${psTypeLabel}）`}>
                    <Card className="group h-full gap-0 py-0 transition-shadow hover:shadow-md">
                      <CardContent className="p-3">
                        <h4 className="text-sm font-semibold group-hover:text-primary truncate">{ps.name}</h4>
                        <p className="mt-0.5 text-xs text-muted-foreground">{ps.areaName} - {psTypeLabel}</p>
                        {psFishStr && <p className="mt-0.5 text-xs text-muted-foreground">{psFishStr}が狙える</p>}
                        <div className="mt-1 flex items-center gap-1 text-xs">
                          <Star className="size-3 fill-yellow-400 text-yellow-400" />
                          <span>{ps.rating.toFixed(1)}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </TrackedSpotLink>
                  );
                })}
              </div>
              {pref && (
                <div className="mt-2 text-right">
                  <TrackedSpotLink
                    href={`/prefecture/${pref.slug}`}
                    contentType="pref_all"
                    itemId={pref.slug}
                    linkPlacement="spot_detail_pref_all"
                    className="text-sm text-primary hover:underline"
                  >
                    {spot.region.prefecture}の釣りスポットをすべて見る →
                  </TrackedSpotLink>
                </div>
              )}
            </div>
          );
        })()}

        {/* E-E-A-T: 情報の出典・編集体制（コアアップデート対策の信頼シグナル） */}
        <SpotEeatFooter
          spotName={spot.name}
          spotSlug={spot.slug}
          prefecture={spot.region.prefecture}
          managementOrg={spot.managementInfo?.organizationName}
          hasPublicRules={Boolean(prefRule) || Boolean(spot.rules)}
          catchReportCount={ugcCatchReports.length}
          hasAerialAnalysis={analysisResult !== null}
        />

        {/* 同じ魚が釣れる他のスポット (Phase A 内部リンク強化) */}
        {(() => {
          const fishSlugs = Array.from(new Set(spot.catchableFish.map((cf) => cf.fish.slug).filter(Boolean)));
          const topFishName = spot.catchableFish[0]?.fish.name || "";
          if (fishSlugs.length === 0 || !topFishName) return null;
          // 12→6件に削減（1ページの関連カード過多・17,000px超のページ長対策）
          const fishSpots = getSpotsByFish(fishSlugs, spot.slug, 6, usedRelatedSlugs);
          fishSpots.forEach((s) => usedRelatedSlugs.add(s.slug));
          if (fishSpots.length === 0) return null;
          return <RelatedSpotsByFish spots={fishSpots} fishName={topFishName} />;
        })()}

        {/* 広告: 関連スポット一覧の途中。
            以前は FAQ の後にあり、ページ末尾の約1,400pxに3枠（これ・モバイル広告C・フッター前）が
            折りたたみ見出しだけを挟んで並んでいた。広告のない一覧区間（スマホで約3,500px）へ上げる。
            2026-12: この一覧はスマホで閉じた表示になったため、閉じた枠の中（高さ0）に広告を出さないよう
            PC幅（AD_MEDIA_DESKTOP）でだけマウントする。PCではこの一覧は常に展開されている。 */}
        <LazyAd className="my-6"><InArticleAd media={AD_MEDIA_DESKTOP} /></LazyAd>

        {/* 同じ釣り方の他のスポット (Phase A 内部リンク強化) */}
        {(() => {
          const methods = Array.from(new Set(spot.catchableFish.map((cf) => cf.method).filter(Boolean)));
          if (methods.length === 0) return null;
          const methodLabel = methods[0];
          // 12→6件に削減（ページ長対策）
          const methodSpots = getSpotsByMethod(methods, spot.slug, 6, usedRelatedSlugs);
          methodSpots.forEach((s) => usedRelatedSlugs.add(s.slug));
          if (methodSpots.length === 0) return null;
          return <RelatedSpotsByMethod spots={methodSpots} methodLabel={methodLabel} />;
        })()}

        {/* 同じ釣り場タイプ (Phase C 内部リンク強化) */}
        {(() => {
          const sameTypeSpots = getSpotsBySpotType(spot.spotType, spot.region.prefecture, spot.slug, 6, usedRelatedSlugs);
          sameTypeSpots.forEach((s) => usedRelatedSlugs.add(s.slug));
          if (sameTypeSpots.length === 0) return null;
          const typeLabel = SPOT_TYPE_LABELS[spot.spotType];
          return (
            <RelatedSpotsGeneric
              spots={sameTypeSpots}
              title={`${spot.region.prefecture}の他の${typeLabel}スポット`}
              description={`同じ${typeLabel}での釣りを楽しめるスポット`}
              Icon={MapPin}
            />
          );
        })()}

        {/* 同じ難易度 (Phase C 内部リンク強化) */}
        {(() => {
          const sameDiffSpots = getSpotsByDifficulty(spot.difficulty, spot.region.prefecture, spot.slug, 6, usedRelatedSlugs);
          sameDiffSpots.forEach((s) => usedRelatedSlugs.add(s.slug));
          if (sameDiffSpots.length === 0) return null;
          const diffLabel = DIFFICULTY_LABELS[spot.difficulty];
          return (
            <RelatedSpotsGeneric
              spots={sameDiffSpots}
              title={`${spot.region.prefecture}の${diffLabel}スポット`}
              description={`同じ難易度で楽しめる他のスポット`}
              Icon={Compass}
            />
          );
        })()}

        {/* 魚種リンク */}
        {spot.catchableFish.length > 0 && (
          <div className="mb-6">
            <h3 className="mb-2 text-sm font-bold">狙える魚種</h3>
            <div className="flex flex-wrap gap-1.5">
              {(() => {
                const seen = new Set<string>();
                return spot.catchableFish.filter(cf => { if (seen.has(cf.fish.slug)) return false; seen.add(cf.fish.slug); return true; }).map((cf) => (
                  <Link prefetch={false} key={cf.fish.id} href={`/fish/${cf.fish.slug}`}>
                    <Badge variant="outline" className="cursor-pointer px-2 py-1 text-xs transition-colors hover:bg-primary hover:text-primary-foreground">
                      {cf.fish.name}
                    </Badge>
                  </Link>
                ));
              })()}
            </div>
          </div>
        )}

        {/* 釣り方ガイド */}
        {(() => {
          // 釣法→ガイドのマップは lib/data/method-guides.ts に一本化。禁止釣法は出さない
          const methods = new Set(spot.catchableFish.map((cf) => cf.method));
          const uniqueGuides = guidesForMethods(methods, forbiddenMethods);
          if (uniqueGuides.length === 0) return null;
          return (
            <div className="mb-6">
              <h3 className="mb-2 text-sm font-bold">おすすめ釣り方ガイド</h3>
              <div className="flex flex-wrap gap-1.5">
                {uniqueGuides.slice(0, 4).map((guide) => (
                  <Link prefetch={false} key={guide.href} href={guide.href}>
                    <Badge variant="outline" className="cursor-pointer px-2 py-1 text-xs transition-colors hover:bg-primary hover:text-primary-foreground">
                      {guide.label}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}

        {/* 都道府県ガイドリンク */}
        {(() => {
          const pref = getPrefectureByName(spot.region.prefecture);
          if (!pref) return null;
          return (
            <div className="mb-4">
              <h3 className="mb-2 text-sm font-bold">{spot.region.prefecture}の釣り情報</h3>
              <div className="flex flex-wrap gap-1.5">
                <Link prefetch={false} href={`/prefecture/${pref.slug}`}>
                  <Badge variant="outline" className="cursor-pointer px-2 py-1 text-xs transition-colors hover:bg-primary hover:text-primary-foreground">
                    {spot.region.prefecture}の釣りガイド
                  </Badge>
                </Link>
                <Link prefetch={false} href={`/fishing-rules/${pref.slug}`}>
                  <Badge variant="outline" className="cursor-pointer px-2 py-1 text-xs transition-colors hover:bg-primary hover:text-primary-foreground">
                    {spot.region.prefecture}の釣りルール
                  </Badge>
                </Link>
              </div>
            </div>
          );
        })()}
      </CollapsibleSection>

      {/* 折りたたみの中に入れると施設の方が見つけられないので、外に出す */}
      {(spot.isManagedPond || spot.managementInfo?.organizationName) && (
        <FacilityOwnerNote spotSlug={spot.slug} spotName={spot.name} />
      )}

      {/* モバイル広告C: 関連スポット一覧の後・FAQ の前（以前は関連コラムの後。フッター前広告との間隔を空けるため上げた） */}
      <div className="lg:hidden my-6"><NativeAdBreak media={AD_MEDIA_MOBILE} /></div>

      {/* よくある質問（FAQ） */}
      <section className="mt-6 sm:mt-8">
        <CollapsibleSection
          title={`${spot.name}のよくある質問`}
          icon={<HelpCircle className="size-5 text-primary" />}
          mobileOnly={true}
          defaultOpen={false}
          previewText={`${faqJsonLd.mainEntity.length}件のQ&A`}
        >
          <div className="space-y-3">
            {faqJsonLd.mainEntity.slice(0, 7).map((q: { name: string; acceptedAnswer: { text: string } }, i: number) => (
              <Card key={i} className="gap-0 py-0">
                <CardContent className="p-4">
                  <h3 className="mb-2 text-sm font-bold">
                    Q. {q.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {q.acceptedAnswer.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CollapsibleSection>
      </section>

      {/* 都道府県ガイド・地域ガイドは上の折りたたみセクションに統合済み */}

      {/* 関連コラム（ブログ記事への内部リンク — AdSense対策） */}
      {(() => {
        const relatedPosts = getRelatedBlogPostsForSpot({
          prefecture: spot.region.prefecture,
          areaName: spot.region.areaName,
          spotType: spot.spotType,
          methods: [...new Set(spot.catchableFish.map((cf) => cf.method))],
          fishNames: spot.catchableFish.slice(0, 8).map((cf) => cf.fish.name),
          currentMonth,
        });
        if (relatedPosts.length === 0) return null;
        return (
          <section className="mt-6 sm:mt-8">
            <CollapsibleSection
              title="関連コラム・釣り方ガイド"
              icon={<FileText className="size-5 text-primary" />}
              mobileOnly={true}
              defaultOpen={false}
              previewText={`${relatedPosts.length}件の記事`}
            >
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.slice(0, 5).map((post) => (
                  <Link prefetch={false} key={post.slug} href={`/blog/${post.slug}`} className="group">
                    <Card className="h-full gap-0 py-0 transition-colors group-hover:border-primary/40 group-hover:bg-primary/5">
                      <CardContent className="p-4">
                        <Badge variant="secondary" className="mb-2 text-[10px]">
                          {BLOG_CATEGORIES[post.category]}
                        </Badge>
                        <h4 className="mb-1.5 text-sm font-bold leading-snug line-clamp-2 group-hover:text-primary">
                          {post.title}
                        </h4>
                        <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
                          {post.description.slice(0, 80)}
                          {post.description.length > 80 ? "..." : ""}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
              <div className="mt-3 text-right">
                <Link prefetch={false}
                  href="/blog"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  <BookOpen className="size-3" />
                  コラム一覧を見る
                </Link>
              </div>
            </CollapsibleSection>
          </section>
        );
      })()}

      {/* 時期から探す（/monthly・/seasonal はスポット詳細から未リンクだったためクロール導線を確保） */}
      {(() => {
        const season = getSeasonByMonth(currentMonth);
        return (
          <section className="mt-6 sm:mt-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border bg-muted/30 px-4 py-3 text-sm">
              <span className="flex items-center gap-1.5 font-medium text-muted-foreground">
                <Calendar className="size-4" />
                時期から探す:
              </span>
              <Link
                prefetch={false}
                href={`/monthly/${monthSlugs[currentMonth - 1]}`}
                className="inline-flex items-center gap-0.5 font-medium text-primary hover:underline"
              >
                {currentMonth}月に釣れる魚一覧
                <ChevronRight className="size-3.5" />
              </Link>
              {season ? (
                <Link
                  prefetch={false}
                  href={`/seasonal/${season.slug}`}
                  className="inline-flex items-center gap-0.5 font-medium text-primary hover:underline"
                >
                  {season.nameJa}の釣りガイド
                  <ChevronRight className="size-3.5" />
                </Link>
              ) : null}
              <Link
                prefetch={false}
                href="/monthly"
                className="inline-flex items-center gap-0.5 font-medium text-primary hover:underline"
              >
                月別釣りカレンダー
                <ChevronRight className="size-3.5" />
              </Link>
            </div>
          </section>
        );
      })()}

      {/* 近くの釣り宿 (Phase 2: 旅行 affiliate 取り込み。 affiliate link 未設定なら自動 skip) */}
      {!fullBan && <SpotAccommodations
        spotPrefecture={spot.region.prefecture}
        spotLat={spot.latitude}
        spotLng={spot.longitude}
      />}

      {/* まとめ（GEO最適化：AI引用しやすい要約 — スポット固有サマリー） */}
      {!fullBan && spot.catchableFish.length > 0 && (() => {
        const summary = generateSpotSummary(spot);
        return (
          <section className="mt-8 sm:mt-12 spot-description">
            <CollapsibleSection
              title={`${spot.name}の釣り情報まとめ`}
              mobileOnly={true}
              defaultOpen={false}
              previewText="要約を見る"
            >
            <Card className="gap-0 py-0">
              <CardContent className="p-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{summary.oneLineFeature}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{summary.topFishAndSeason}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{summary.recommendedMethod}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{summary.facilityOverview}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{summary.difficultyComment}</span>
                  </li>
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">
                  所在地: {spot.address}。{spot.accessInfo}
                </p>
                {/* まとめ内の内部リンク */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {(() => {
                    const pref = getPrefectureByName(spot.region.prefecture);
                    if (!pref) return null;
                    return (
                      <>
                        <Link prefetch={false} href={`/prefecture/${pref.slug}`} className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/5">
                          <MapPin className="size-3" />
                          {spot.region.prefecture}の釣りスポット一覧
                        </Link>
                        <Link prefetch={false} href={`/fishing-rules/${pref.slug}`} className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/5">
                          <Scale className="size-3" />
                          {spot.region.prefecture}の釣りルール
                        </Link>
                      </>
                    );
                  })()}
                  {spot.isManagedPond && (() => {
                    const pref = getPrefectureByName(spot.region.prefecture);
                    const g = pref ? getManagedByPrefecture().find((x) => x.pref.slug === pref.slug) : undefined;
                    if (!pref || !g || g.spots.length < MIN_MANAGED_PER_PREF) return null;
                    return (
                      <Link prefetch={false} href={`/managed-ponds/${pref.slug}`} className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/5">
                        <MapPin className="size-3" />
                        {spot.region.prefecture}の管理釣り場・釣り堀一覧（料金比較）
                      </Link>
                    );
                  })()}
                  <Link prefetch={false} href={`/area/${getAreaRepSlug(spot.region.slug)}`} className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/5">
                    <Compass className="size-3" />
                    {spot.region.areaName}エリアガイド
                  </Link>
                  {getAreaNamesForSpot(spot.slug).slice(0, 2).map((d) => (
                    <Link prefetch={false} key={d.slug} href={`/area-guide/${d.slug}`} className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/5">
                      <MapPin className="size-3" />
                      {areaDisplayName(d)}の釣り場一覧
                    </Link>
                  ))}
                  <Link prefetch={false} href="/fishing-calendar" className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/5">
                    <Fish className="size-3" />
                    月別釣りカレンダー
                  </Link>
                  <Link prefetch={false} href="/for-beginners" className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/5">
                    <BookOpen className="size-3" />
                    釣りの始め方ガイド
                  </Link>
                </div>
              </CardContent>
            </Card>
            </CollapsibleSection>
          </section>
        );
      })()}

      {/* 遠征釣り宿泊CTA（楽天トラベルアフィリエイト） */}
      {!fullBan && <RakutenTravelCta spotName={spot.name} latitude={spot.latitude} longitude={spot.longitude} areaName={spot.region.areaName} />}

      {/* 最近見たスポット */}
      <RecentlyViewedSpots />

      {spot.googleRating && (
        <p className="mt-2 text-[10px] text-muted-foreground">レビューデータ提供: Google</p>
      )}

      {/* 出典・情報源 */}
      <section className="mt-6 mb-8">
        <h2 className="mb-2 text-sm font-bold text-muted-foreground">
          出典・情報源
        </h2>
        <ul className="space-y-1 text-xs text-muted-foreground">
          <li>・釣り場情報: ツリスポ編集部調べ（{new Date().getFullYear()}年{new Date().getMonth() + 1}月時点）</li>
          <li>・座標情報: 地図上の位置（緯度{spot.latitude.toFixed(4)}、経度{spot.longitude.toFixed(4)}）</li>
          {spot.googleRating && <li>・レビュー評価: Google マップのクチコミ（{spot.googleReviewCount}件）に基づく</li>}
          {!fullBan && spot.catchableFish.length > 0 && <li>・釣れる魚情報: 公開情報および編集部調べに基づく（{spot.catchableFish.length}件を掲載）</li>}
        </ul>
      </section>
      </div>{/* メインコンテンツ閉じ */}

      {/* デスクトップ右サイドバー */}
      <aside className="hidden lg:block">
        <div className="sticky top-20 space-y-4">
          {/* 評価・所在地 */}
          <Card className="gap-0 py-0">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Star className="size-5 fill-yellow-400 text-yellow-400" />
                <span className="text-lg font-bold">{spot.rating.toFixed(1)}</span>
                <span className="text-xs text-muted-foreground">/ 5.0</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4" />
                <span>{spot.region.prefecture} {spot.region.areaName}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {spot.difficulty === "beginner" && (
                  <Badge className="bg-forest-green/15 text-forest-green border-forest-green/25 text-xs">初心者OK</Badge>
                )}
                {spot.isFree && !fullBan && (
                  <Badge className="bg-sunset-coral/15 text-sunset-coral border-sunset-coral/25 text-xs">無料</Badge>
                )}
                <Badge variant="outline" className="text-xs">{SPOT_TYPE_LABELS[spot.spotType]}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* GoTodayボタン */}
          {!fullBan && <Card className="gap-0 py-0">
            <CardContent className="p-4">
              <GoTodayButton slug={spot.slug} spotName={spot.name} />
              <a
                href={spot.accessUrl ?? `https://www.google.com/maps/dir/?api=1&destination=${spot.latitude},${spot.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-xl border-2 border-ocean-mid px-4 py-2.5 text-sm font-bold text-ocean-mid transition-colors hover:bg-ocean-mid/5"
              >
                <Navigation2 className="size-4" />
                ナビで行く
              </a>
            </CardContent>
          </Card>}

          {/* シーズンカレンダーミニ */}
          {spot.catchableFish.length > 0 && (
            <Card className="gap-0 py-0">
              <CardContent className="p-4">
                <h3 className="mb-2 text-sm font-bold font-display">シーズンカレンダー</h3>
                <SeasonCalendar catchableFish={spot.catchableFish.slice(0, 5)} />
              </CardContent>
            </Card>
          )}

          {/* サイドバー広告（デスクトップのみ） */}
          <StickySidebarAd media={AD_MEDIA_DESKTOP} />
        </div>
      </aside>
      </div>{/* 2カラムグリッド閉じ */}
    </div>
  );
}
