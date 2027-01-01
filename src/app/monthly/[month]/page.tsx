import { PrBadge } from "@/components/affiliate/pr-badge";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { permanentRedirect } from "next/navigation";
import {
  Fish,
  Thermometer,
  Cloud,
  Sun,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Package,
  Calendar,
  ExternalLink,
  BookOpen,
  HelpCircle,
  Compass,
  Shield,
  Waves,
  Target,
  Newspaper,
  Globe,
  Store,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SpotImage } from "@/components/ui/spot-image";
import { CollapsibleSection } from "@/components/ui/collapsible-section";
import { MonthlyHeroImage } from "@/components/monthly-hero-image";
import {
  monthlyGuides,
  getMonthlyGuide,
  monthSlugs,
} from "@/lib/data/monthly-guides";
import { fishSpecies } from "@/lib/data/fish";
import { fishingSpots } from "@/lib/data/spots";
import { isFishListedAtSpot } from "@/lib/data/fish-aptitude";
import { seasonalGuides } from "@/lib/data/seasonal-guides";
import { getSeasonByMonth } from "@/lib/data/seasonal-data";
import { getMonthlyRigs } from "@/lib/data/monthly-rigs";
import { MonthlyRigSection } from "@/components/monthly-rig-section";
import { MonthlySportsSorter } from "@/components/monthly-spots-sorter";
import type { MonthlySpot } from "@/components/monthly-spots-sorter";
import { toListSpot } from "@/lib/data/list-spot";
import { getAllBlogPosts } from "@/lib/data/blog";
import { prefectures } from "@/lib/data/prefectures";
import { products as allProducts } from "@/lib/data/products";
import { MonthlyProductRecommend } from "@/components/monthly-product-recommend";
import { InArticleAd } from "@/components/ads/ad-unit";
import { RelatedPseoLinks } from "@/components/seo/related-pseo-links";
import { getIndexablePrefMonthFishCombos } from "@/lib/data";
import { safeJsonLd } from "@/lib/safe-json-ld";
import { MonthFishTable, buildMonthFishRows } from "@/components/seo/month-fish-table";
import { latestYmd, fileYmd } from "@/lib/content-dates";

interface Props {
  params: Promise<{ month: string }>;
}

// dynamicParams=false は Next.js 16 で NoFallbackError を多発させるため撤廃。未知 param は下記で親へ 301。

// 純SSGだと「今月」判定・metaYear・JSON-LD dateModified がビルド時刻で凍結するため日次ISR
export const revalidate = 86400;

export async function generateStaticParams() {
  return monthSlugs.map((slug) => ({ month: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { month } = await params;
  const guide = getMonthlyGuide(month);
  if (!guide) return {};

  // その月に釣れる全魚種数（検索結果で網羅性をアピール）
  const totalFishCount = fishSpecies.filter((f) =>
    f.seasonMonths.includes(guide.month)
  ).length;

  const topFishNames = guide.topFish
    .slice(0, 3)
    .map((slug) => fishSpecies.find((f) => f.slug === slug)?.name)
    .filter(Boolean)
    .join("・");

  // description用は4種目まで出す（サビキ定番3種の後に来る、その月の目玉魚が入りやすい）
  const topFishNamesLong = guide.topFish
    .slice(0, 4)
    .map((slug) => fishSpecies.find((f) => f.slug === slug)?.name)
    .filter(Boolean)
    .join("・");

  // CTR最適化: クエリ自然句「◯月に釣れる魚」を先頭で完全一致 + 「一覧」でリスト検索意図に応える
  // 年号はハードコードすると翌年に古く見えてCTRを落とすため動的に生成する
  const metaYear = new Date().getFullYear();
  const title = `${guide.nameJa}に釣れる魚一覧【${metaYear}年】${topFishNames}など${totalFishCount}種と釣り方`;
  const description = `${guide.nameJa}に堤防・漁港で釣れる魚は${topFishNamesLong}など全${totalFishCount}種。今が最盛期の魚と仕掛け・釣れる時間帯・全国のおすすめスポットを解説。水温${guide.conditions.waterTemp}の${guide.nameJa}に合った釣り方がわかる。初心者向けターゲットも紹介。`;
  // OG用タイトル（テンプレート「| ツリスポ」が付かないため少し長めに）
  const ogTitle = `${guide.nameJa}に釣れる魚一覧【${metaYear}年】${topFishNames}など${totalFishCount}種と釣り方｜ツリスポ`;

  return {
    title,
    description,
    openGraph: {
      title: ogTitle,
      description,
      type: "article",
      url: `https://tsurispot.com/monthly/${month}`,
      siteName: "ツリスポ",
      images: guide.heroImage
        ? [
            {
              url: `https://tsurispot.com${guide.heroImage}`,
              width: 1200,
              height: 630,
              alt: guide.heroImageAlt || `${guide.nameJa}の釣り`,
            },
          ]
        : [
            {
              url: `https://tsurispot.com/api/og?title=${encodeURIComponent(ogTitle)}&emoji=%F0%9F%93%85`,
              width: 1200,
              height: 630,
            },
          ],
    },
    alternates: {
      canonical: `https://tsurispot.com/monthly/${month}`,
    },
  };
}

export default async function MonthlyGuidePage({ params }: Props) {
  const { month } = await params;
  const guide = getMonthlyGuide(month);
  if (!guide) permanentRedirect("/monthly");

  // その月に釣れる魚をfish.tsから取得
  const allFishForMonth = fishSpecies
    .filter((f) => f.seasonMonths.includes(guide.month))
    .sort((a, b) => {
      // peakMonthsに含まれる魚を優先
      const aIsPeak = a.peakMonths.includes(guide.month) ? 1 : 0;
      const bIsPeak = b.peakMonths.includes(guide.month) ? 1 : 0;
      return bIsPeak - aIsPeak;
    });
  const totalFishCount = allFishForMonth.length;

  // topFishのスラッグで魚を取得（データが指定した魚を優先表示）
  const guidedFish = guide.topFish
    .map((slug) => fishSpecies.find((f) => f.slug === slug))
    .filter(Boolean);

  // タイトルの「全{N}種」と一致させ、その月に釣れる全魚種を表示する。
  // /seasonal/[month] は season slug 専用で月名は soft404 のためリンクしないこと。
  // 編集キュレーション(topFish)を先頭に、残りの月内魚種を続ける。
  const displayFish =
    guidedFish.length > 0
      ? [...guidedFish, ...allFishForMonth.filter((f) => !guide.topFish.includes(f.slug))]
      : allFishForMonth;

  // その月のおすすめ仕掛けセット
  const monthlyRigs = getMonthlyRigs(guide.month);

  // その月に釣れるスポット（catchableFishの月範囲でフィルタ）
  const allSpotsForMonth = fishingSpots
    .filter((spot) =>
      spot.catchableFish.some((cf) => {
        if (!isFishListedAtSpot(spot, cf.fish.slug)) return false; // 釣れる度ゲート
        const start = cf.monthStart;
        const end = cf.monthEnd;
        if (start <= end) {
          return guide.month >= start && guide.month <= end;
        } else {
          // 年をまたぐ場合（例: 10〜3月）
          return guide.month >= start || guide.month <= end;
        }
      })
    )
    .sort((a, b) => b.rating - a.rating);
  const totalSpotsCount = allSpotsForMonth.length;

  // 都道府県ごとに上位2件を選び地理的に分散（最大50件をクライアントに渡す）
  const spotsByPref = new Map<string, typeof allSpotsForMonth>();
  for (const spot of allSpotsForMonth) {
    const pref = spot.region.prefecture;
    const arr = spotsByPref.get(pref) || [];
    if (arr.length < 2) {
      arr.push(spot);
      spotsByPref.set(pref, arr);
    }
  }
  const spotsForMonth = [...spotsByPref.values()]
    .flat()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 50);

  // 前月・翌月
  const currentIndex = monthSlugs.indexOf(month);
  const prevSlug =
    currentIndex > 0 ? monthSlugs[currentIndex - 1] : monthSlugs[11];
  const nextSlug =
    currentIndex < 11 ? monthSlugs[currentIndex + 1] : monthSlugs[0];
  const prevGuide = getMonthlyGuide(prevSlug);
  const nextGuide = getMonthlyGuide(nextSlug);

  // この月に関連する季節特集ガイド（当月の季節に合致する特集を優先表示）
  const monthSeasonJa =
    guide.month >= 3 && guide.month <= 5
      ? "春"
      : guide.month >= 6 && guide.month <= 8
        ? "夏"
        : guide.month >= 9 && guide.month <= 11
          ? "秋"
          : "冬";
  const relatedSeasonalGuides = seasonalGuides
    .filter((sg) => sg.months.includes(guide.month))
    .sort(
      (a, b) =>
        Number(b.season === monthSeasonJa) - Number(a.season === monthSeasonJa)
    )
    .slice(0, 12);

  const currentMonth = new Date().getMonth() + 1;
  const isCurrentMonth = currentMonth === guide.month;

  // 地域別スポット集計（地方→都道府県ごとのスポット数）
  const REGION_GROUP_SLUG_MAP: Record<string, string> = {
    "北海道": "hokkaido", "東北": "tohoku", "関東": "kanto", "中部": "chubu",
    "近畿": "kinki", "中国": "chugoku", "四国": "shikoku", "九州・沖縄": "kyushu-okinawa",
  };
  const regionSpotCounts = new Map<string, number>();
  for (const spot of allSpotsForMonth) {
    const pref = prefectures.find(p => p.name === spot.region.prefecture);
    if (pref) {
      regionSpotCounts.set(pref.regionGroup, (regionSpotCounts.get(pref.regionGroup) || 0) + 1);
    }
  }
  const regionGroups = Object.entries(REGION_GROUP_SLUG_MAP)
    .map(([name, slug]) => ({ name, slug, count: regionSpotCounts.get(name) || 0 }))
    .filter(r => r.count > 0);

  // 都道府県別スポット数TOP10
  const prefSpotCounts = new Map<string, number>();
  for (const spot of allSpotsForMonth) {
    const pref = spot.region.prefecture;
    prefSpotCounts.set(pref, (prefSpotCounts.get(pref) || 0) + 1);
  }
  const topPrefectures = [...prefSpotCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([name, count]) => {
      const p = prefectures.find(pr => pr.name === name);
      return { name, slug: p?.slug || "", count };
    })
    .filter(p => p.slug);

  // 魚の釣り方→釣り方ページへのマッピング
  const METHOD_SLUG_MAP: Record<string, string> = {
    "サビキ釣り": "sabiki", "ルアー釣り": "lure", "エギング": "eging",
    "ショアジギング": "jigging", "投げ釣り": "casting", "穴釣り": "anazuri",
    "泳がせ釣り": "oyogase", "ちょい投げ": "choinage", "ウキ釣り": "float-fishing",
    "フカセ釣り": "fukase", "遠投カゴ釣り": "entou-kago",
  };

  // この月の関連ブログ記事を取得
  const allBlogPosts = await getAllBlogPosts();
  const relatedBlogPosts = allBlogPosts
    .filter(post => {
      const postMonth = parseInt(post.publishedAt.split("-")[1]);
      return postMonth === guide.month;
    })
    .slice(0, 6);

  // この月の釣り方に関連する商品を取得
  const monthMethods = new Set<string>();
  for (const fish of displayFish) {
    if (!fish) continue;
    const spots = fishingSpots.filter(
      (s) =>
        s.catchableFish.some((cf) => cf.fish.slug === fish.slug) &&
        isFishListedAtSpot(s, fish.slug) // 釣れる度ゲート
    );
    for (const spot of spots) {
      for (const cf of spot.catchableFish) {
        if (cf.fish.slug === fish.slug) {
          monthMethods.add(cf.method.toLowerCase().replace(/釣り$/, "").replace(/\s+/g, ""));
        }
      }
    }
  }
  // メソッドスラッグにマッピング
  const METHOD_TO_SLUG: Record<string, string> = {
    "サビキ": "sabiki", "ルアー": "lure", "エギング": "eging",
    "ショアジギング": "jigging", "投げ": "casting", "穴": "anazuri",
    "泳がせ": "oyogase", "ちょい投げ": "choinage", "ウキ": "ukifishing",
    "フカセ": "fukase", "遠投カゴ": "entou-kago", "アジング": "ajing",
    "メバリング": "mebaring",
  };
  const topFishSlugs = new Set(guide.topFish);
  const monthlyProducts = allProducts
    .filter((p) => {
      // 魚種マッチ
      if (p.relatedFish.some((f) => topFishSlugs.has(f))) return true;
      // 釣り方マッチ
      return p.relatedMethods.some((m) => {
        for (const [keyword, slug] of Object.entries(METHOD_TO_SLUG)) {
          if (slug === m && [...monthMethods].some((mm) => mm.includes(keyword.toLowerCase()))) return true;
        }
        return false;
      });
    })
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 6);

  // 自動生成FAQ（guide.faqsに追加する動的Q&A）
  const topFishNames = displayFish.slice(0, 4).map(f => f?.name).filter(Boolean);
  const beginnerFish = displayFish.filter(f => f?.difficulty === "beginner").map(f => f?.name).filter(Boolean);

  const autoFaqs: { question: string; answer: string }[] = [
    {
      question: `${guide.nameJa}に釣れる魚は何ですか？`,
      answer: `${guide.nameJa}に釣れる代表的な魚は${topFishNames.join("、")}などです。全${totalFishCount}種類以上の魚が${guide.nameJa}に釣れるシーズンを迎えます。`,
    },
    {
      question: `${guide.nameJa}の釣りで初心者におすすめの魚は？`,
      answer: beginnerFish.length > 0
        ? `${guide.nameJa}に初心者が狙いやすいのは${beginnerFish.slice(0, 3).join("、")}です。サビキ釣りやちょい投げなど簡単な釣り方で楽しめます。`
        : `${guide.nameJa}は${topFishNames.slice(0, 2).join("や")}が狙い目です。堤防や漁港での釣りなら初心者でも楽しめます。`,
    },
    {
      question: `${guide.nameJa}の釣りにおすすめのスポットは？`,
      answer: spotsForMonth.length > 0
        ? `${guide.nameJa}のおすすめスポットは${spotsForMonth.slice(0, 3).map(s => s.name).join("、")}などです。全国${totalSpotsCount}箇所以上のスポットで${guide.nameJa}の釣りが楽しめます。`
        : `${guide.nameJa}は堤防や漁港での釣りがおすすめです。足場が安定しているスポットを選びましょう。`,
    },
    {
      question: `${guide.nameJa}の釣りで注意することは？`,
      answer: `${guide.nameJa}の釣りでは${guide.conditions.weather}に注意が必要です。水温は${guide.conditions.waterTemp}で、${guide.tips[0] || "天候や潮の動きを確認して釣行計画を立てましょう"}。`,
    },
  ];

  // guide.faqsと重複しないようフィルタリング
  const existingQuestions = new Set(guide.faqs.map(f => f.question));
  const filteredAutoFaqs = autoFaqs.filter(f => !existingQuestions.has(f.question));
  const allFaqs = [...guide.faqs, ...filteredAutoFaqs];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      datePublished: "2025-06-01",
      dateModified: latestYmd(fileYmd("src/lib/data/monthly-guides.ts")),
      url: `https://tsurispot.com/monthly/${month}`,
      author: {
        "@type": "Organization",
        name: "ツリスポ編集部",
        url: "https://tsurispot.com/about",
      },
      publisher: {
        "@type": "Organization",
        name: "ツリスポ",
        url: "https://tsurispot.com",
        logo: {
          "@type": "ImageObject",
          url: "https://tsurispot.com/logo.svg",
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `https://tsurispot.com/monthly/${month}`,
      },
    },
    {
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
          name: "月別釣りガイド",
          item: "https://tsurispot.com/monthly",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `${guide.nameJa}に釣れる魚`,
          item: `https://tsurispot.com/monthly/${month}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: allFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <main className="container mx-auto max-w-4xl px-4 py-8 sm:py-12">
        <Breadcrumb items={[
          { label: "ホーム", href: "/" },
          { label: "月別釣りガイド", href: "/monthly" },
          { label: `${guide.nameJa}の釣り` },
        ]} />

        {/* ヒーロー画像（存在しない場合は非表示） */}
        {guide.heroImage && (
          <MonthlyHeroImage
            src={guide.heroImage}
            alt={guide.heroImageAlt || `${guide.nameJa}の釣り`}
            attribution={guide.heroImageAttribution}
            className="mb-6 overflow-hidden rounded-2xl"
            imgClassName="h-48 w-full object-cover sm:h-64"
          />
        )}

        {/* ヘッダー */}
        <div className="mb-8 overflow-hidden rounded-2xl border-2 border-border bg-gradient-to-br from-blue-50 to-cyan-50 p-6 sm:p-8 dark:from-blue-950/30 dark:to-cyan-950/30">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-3xl shadow-lg">
              {guide.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold sm:text-3xl">
                  {guide.nameJa}に釣れる魚・おすすめ釣り方ガイド
                </h1>
                {isCurrentMonth && (
                  <Badge variant="default" className="text-sm">
                    今月
                  </Badge>
                )}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {guide.title.split("｜")[1]}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {guide.description}
          </p>
        </div>

        {/* 月別統計 */}
        <div className="mb-6 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-lg border bg-blue-50/50 p-3 text-center">
            <p className="text-lg font-bold text-blue-700 sm:text-xl">{totalFishCount}</p>
            <p className="text-[10px] text-blue-600 sm:text-xs">{guide.nameJa}に釣れる魚種</p>
          </div>
          <div className="rounded-lg border bg-emerald-50/50 p-3 text-center">
            <p className="text-lg font-bold text-emerald-700 sm:text-xl">{totalSpotsCount}</p>
            <p className="text-[10px] text-emerald-600 sm:text-xs">おすすめスポット</p>
          </div>
          <div className="rounded-lg border bg-amber-50/50 p-3 text-center">
            <p className="text-lg font-bold text-amber-700 sm:text-xl">{displayFish.filter(f => f?.peakMonths.includes(guide.month)).length}</p>
            <p className="text-[10px] text-amber-600 sm:text-xs">最盛期の魚種</p>
          </div>
        </div>

        {/* 今月の条件カード */}
        <section className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Calendar className="size-5 text-primary" />
            {guide.nameJa}の釣り条件・水温と天候
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Thermometer className="size-4" />
                  水温の目安
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-bold text-primary">
                  {guide.conditions.waterTemp}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Cloud className="size-4" />
                  天候・気候
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-medium">{guide.conditions.weather}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Sun className="size-4" />
                  日照時間
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-medium">{guide.conditions.daylight}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <MonthFishTable
          heading={`${guide.nameJa}に釣れる魚の早見表`}
          areaHeader="よく釣れる都道府県"
          rows={buildMonthFishRows(fishingSpots, guide.month, {
            groupBy: "prefecture",
            fishOrder: displayFish.map((f) => f!.slug),
            peakOf: (s) => fishSpecies.find((f) => f.slug === s)?.peakMonths.includes(guide.month) ?? false,
            limit: 20,
          })}
          note={`ツリスポ掲載スポットのうち${guide.nameJa}に狙える釣り場を集計。釣り方・都道府県は該当スポット数の多い順（上位2件）。`}
        />

        {/* 今月釣れる魚 */}
        <section className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Fish className="size-5 text-primary" />
            {guide.nameJa}に釣れる魚・おすすめターゲット
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {displayFish.map((fish) => {
              if (!fish) return null;
              const isPeak = fish.peakMonths.includes(guide.month);
              return (
                <Link prefetch={false}
                  key={fish.slug}
                  href={`/fish/${fish.slug}`}
                  className="group flex items-start gap-3 rounded-lg border bg-white p-3 transition-shadow hover:shadow-md dark:bg-card"
                >
                  <div className="size-10 shrink-0 overflow-hidden rounded-lg bg-primary/10">
                    {fish.imageUrl ? (
                      <Image src={fish.imageUrl} alt={fish.name} width={40} height={40} className="size-full object-cover" />
                    ) : (
                      <div className="flex size-full items-center justify-center text-primary">
                        <Fish className="size-5" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold group-hover:text-primary">
                        {fish.name}
                      </span>
                      {isPeak && (
                        <Badge variant="default" className="text-[10px]">
                          最盛期
                        </Badge>
                      )}
                      <Badge variant="outline" className="text-[10px]">
                        {fish.difficulty === "beginner"
                          ? "初心者向け"
                          : fish.difficulty === "intermediate"
                          ? "中級者向け"
                          : "上級者向け"}
                      </Badge>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                      {fish.description}
                    </p>
                    {fish.fishingMethods && fish.fishingMethods.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {fish.fishingMethods.slice(0, 3).map((m) => {
                          const methodSlug = METHOD_SLUG_MAP[m.methodName];
                          return methodSlug ? (
                            <span
                              key={m.methodName}
                              className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 dark:bg-blue-950/30 dark:text-blue-300"
                            >
                              {m.methodName}
                            </span>
                          ) : (
                            <span key={m.methodName} className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] text-gray-600">
                              {m.methodName}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-4">
            <Link prefetch={false} href="/catchable-now" className="text-sm text-primary hover:underline">
              今釣れる魚をもっと見る →
            </Link>
            <Link prefetch={false} href="/fish" className="text-sm text-primary hover:underline">
              魚種図鑑 →
            </Link>
          </div>
        </section>

        <InArticleAd className="my-8" />

        {/* この月のおすすめ釣り方ガイド */}
        {(() => {
          const monthGuideLinks: Record<number, { href: string; title: string; description: string }[]> = {
            1: [
              { href: "/guide/casting", title: "投げ釣り", description: "カレイの投げ釣りシーズン。砂浜からの遠投で大型カレイを狙おう" },
              { href: "/guide/lure", title: "ルアー釣り", description: "メバリング入門に最適な時期。常夜灯周りを攻めよう" },
              { href: "/guide/anazuri", title: "穴釣り", description: "カサゴの穴釣りで冬の堤防を楽しもう" },
              { href: "/guide/tide", title: "潮汐の読み方", description: "潮の動きを理解して釣果アップ" },
            ],
            2: [
              { href: "/guide/lure", title: "ルアー釣り", description: "メバリング最盛期。漁港のテトラ帯が好ポイント" },
              { href: "/guide/anazuri", title: "穴釣り", description: "根魚狙いの穴釣りで寒さに負けない釣りを" },
              { href: "/guide/casting", title: "投げ釣り", description: "冬のカレイ投げ釣りラストスパート" },
              { href: "/guide/knots", title: "結び方ガイド", description: "オフシーズンに結び方をマスターしよう" },
            ],
            3: [
              { href: "/guide/sabiki", title: "サビキ釣り", description: "春のサビキ開幕。アジやイワシが回遊し始める" },
              { href: "/guide/lure", title: "ルアー釣り", description: "メバル・カサゴのライトゲームが好調" },
              { href: "/guide/float-fishing", title: "ウキ釣り", description: "チヌやメジナのウキ釣りシーズン到来" },
              { href: "/guide/eging", title: "エギング", description: "春イカの先行シーズン。大型アオリイカのチャンス" },
            ],
            4: [
              { href: "/guide/sabiki", title: "サビキ釣り", description: "サビキ釣りの本格シーズン。ファミリーにもおすすめ" },
              { href: "/guide/eging", title: "エギング", description: "春イカシーズン本番。産卵前の大型を狙え" },
              { href: "/guide/float-fishing", title: "ウキ釣り", description: "のっこみチヌのウキ釣りが熱い" },
              { href: "/guide/jigging", title: "ショアジギング", description: "青物の回遊が始まる時期" },
            ],
            5: [
              { href: "/guide/sabiki", title: "サビキ釣り", description: "アジ・サバの数釣りが楽しめる" },
              { href: "/guide/eging", title: "エギング", description: "アオリイカのベストシーズン" },
              { href: "/guide/lure", title: "ルアー釣り", description: "シーバスやチヌのルアーゲーム" },
              { href: "/guide/choinage", title: "ちょい投げ", description: "キスのちょい投げ釣りが開幕" },
            ],
            6: [
              { href: "/guide/sabiki", title: "サビキ釣り", description: "サビキ最盛期。アジ・イワシの数釣りが本番" },
              { href: "/guide/choinage", title: "ちょい投げ", description: "キスのちょい投げが最も熱い時期" },
              { href: "/guide/eging", title: "エギング", description: "梅雨時のエギングテクニック" },
              { href: "/guide/night-fishing", title: "夜釣りガイド", description: "蒸し暑い日は涼しい夜釣りがおすすめ" },
            ],
            7: [
              { href: "/guide/sabiki", title: "サビキ釣り", description: "夏休みのサビキ釣り。子供と一緒に" },
              { href: "/guide/choinage", title: "ちょい投げ", description: "キス・ハゼのちょい投げが好調" },
              { href: "/guide/jigging", title: "ショアジギング", description: "青物回遊のピーク。ブリ・カンパチを狙え" },
              { href: "/guide/night-fishing", title: "夜釣りガイド", description: "夏の夜釣りでタチウオ・イカを狙おう" },
            ],
            8: [
              { href: "/guide/sabiki", title: "サビキ釣り", description: "真夏のサビキ。朝夕のマズメ時が狙い目" },
              { href: "/guide/choinage", title: "ちょい投げ", description: "ハゼのちょい投げシーズン到来" },
              { href: "/guide/jigging", title: "ショアジギング", description: "青物の活性が最も高い時期" },
              { href: "/guide/oyogase", title: "泳がせ釣り", description: "サビキで釣った小魚で大物を狙う" },
            ],
            9: [
              { href: "/guide/tachiuo", title: "タチウオ釣り", description: "堤防タチウオが開幕。夕マヅメからのテンヤ・ワインドを解説" },
              { href: "/guide/sabiki", title: "サビキ釣り", description: "秋のサビキ。大型のアジが回遊" },
              { href: "/guide/eging", title: "エギング", description: "秋イカ最盛期。新子サイズが数釣れる" },
              { href: "/guide/jigging", title: "ショアジギング", description: "秋の青物ラッシュ。堤防から大物チャンス" },
              { href: "/guide/oyogase", title: "泳がせ釣り", description: "ヒラメ・ブリの泳がせ釣りが熱い" },
            ],
            10: [
              { href: "/guide/eging", title: "エギング", description: "秋イカ後半戦。サイズアップしたアオリイカ" },
              { href: "/guide/jigging", title: "ショアジギング", description: "秋の大型青物ラストチャンス" },
              { href: "/guide/tachiuo", title: "タチウオ釣り", description: "夜の堤防タチウオが引き続き好調。釣れる時間帯とコツ" },
              { href: "/guide/sabiki", title: "サビキ釣り", description: "秋サビキの終盤。脂ののったアジを狙え" },
              { href: "/guide/lure", title: "ルアー釣り", description: "シーバスの秋パターンが好調" },
            ],
            11: [
              { href: "/guide/eging", title: "エギング", description: "晩秋のエギング。深場に移動するイカを狙う" },
              { href: "/guide/casting", title: "投げ釣り", description: "カレイの投げ釣りシーズン開幕" },
              { href: "/guide/lure", title: "ルアー釣り", description: "メバリング開幕。秋の夜長にライトゲーム" },
              { href: "/guide/night-fishing", title: "夜釣りガイド", description: "秋の夜釣りでメバル・アジを狙う" },
            ],
            12: [
              { href: "/guide/lure", title: "ルアー釣り", description: "メバリング好調。冬の夜のライトゲーム" },
              { href: "/guide/anazuri", title: "穴釣り", description: "冬の定番。カサゴ・メバルの穴釣り" },
              { href: "/guide/casting", title: "投げ釣り", description: "カレイシーズン本番。大型カレイを狙え" },
              { href: "/guide/tide", title: "潮汐の読み方", description: "冬の釣りは潮の読みが釣果を左右する" },
            ],
          };
          const links = monthGuideLinks[guide.month];
          if (!links || links.length === 0) return null;
          return (
            <section className="mb-8">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
                <BookOpen className="size-5 text-primary" />
                {guide.nameJa}のおすすめ釣り方ガイド
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {links.map((link) => (
                  <Link prefetch={false}
                    key={link.href}
                    href={link.href}
                    className="group flex items-start gap-3 rounded-lg border bg-white p-4 transition-shadow hover:shadow-md dark:bg-card"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <BookOpen className="size-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold group-hover:text-primary">
                          {link.title}
                        </span>
                        <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {link.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-3 text-center">
                <Link prefetch={false} href="/guide" className="text-sm text-primary hover:underline">
                  すべてのガイドを見る →
                </Link>
              </div>
            </section>
          );
        })()}

        {/* 地域別に探す */}
        {regionGroups.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <Globe className="size-5 text-primary" />
              {guide.nameJa}の地域別おすすめ釣り場ガイド
            </h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {regionGroups.map((rg) => (
                <Link prefetch={false}
                  key={rg.slug}
                  href={`/seasonal/${month}/${rg.slug}`}
                  className="group rounded-lg border bg-white p-3 text-center transition-shadow hover:shadow-md dark:bg-card"
                >
                  <p className="font-semibold group-hover:text-primary">{rg.name}</p>
                  <p className="text-xs text-muted-foreground">{rg.count}スポット</p>
                </Link>
              ))}
            </div>
            {/* 人気都道府県 */}
            <div className="mt-4">
              <h3 className="mb-2 text-sm font-bold text-muted-foreground">人気の都道府県</h3>
              <div className="flex flex-wrap gap-1.5">
                {topPrefectures.map((pref) => (
                  <Link prefetch={false}
                    key={pref.slug}
                    href={`/prefecture/${pref.slug}`}
                    className="rounded-full border bg-white px-3 py-1 text-xs font-medium transition-colors hover:border-primary hover:text-primary dark:bg-card"
                  >
                    {pref.name.replace(/[都道府県]$/, "")}
                    <span className="ml-1 text-muted-foreground">({pref.count})</span>
                  </Link>
                ))}
              </div>
            </div>
            {/* 県×月ページ（/prefecture/{県}/{月}）への直リンク。冬は検索が県×月に寄るため先回りで内部リンクを集める */}
            <div className="mt-4">
              <h3 className="mb-2 text-sm font-bold text-muted-foreground">都道府県別の{guide.nameJa}の釣り</h3>
              <div className="flex flex-wrap gap-1.5">
                {topPrefectures.map((pref) => (
                  <Link prefetch={false}
                    key={pref.slug}
                    href={`/prefecture/${pref.slug}/${month}`}
                    className="rounded-full border bg-white px-3 py-1 text-xs font-medium transition-colors hover:border-primary hover:text-primary dark:bg-card"
                  >
                    {pref.name === "北海道" ? pref.name : pref.name.replace(/[都府県]$/, "")}の{guide.nameJa}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-3 text-center">
              <Link prefetch={false} href="/prefecture" className="text-sm text-primary hover:underline">
                47都道府県から探す →
              </Link>
            </div>
          </section>
        )}

        {/* /monthly → 県×月×魚種マトリクスへの導線。
            この月の注目魚（guide.topFish）× スポット数上位の都道府県のうち、index 対象
            （配信 count>=MATRIX_MIN_SPOTS ∧ 需要あり）の組合せだけを getIndexablePrefMonthFishCombos()
            で選び、sitemap・robots と同じ集合へリンクする（noindex ページへの導線は作らない） */}
        {(() => {
          const topFishSet = new Set(guide.topFish);
          const prefRank = new Map(topPrefectures.map((p, i) => [p.slug, i]));
          const links = getIndexablePrefMonthFishCombos()
            .filter((c) => c.monthSlug === month && topFishSet.has(c.fishSlug) && prefRank.has(c.prefSlug))
            .sort(
              (a, b) =>
                b.count - a.count ||
                prefRank.get(a.prefSlug)! - prefRank.get(b.prefSlug)! ||
                a.fishSlug.localeCompare(b.fishSlug)
            )
            .slice(0, 24)
            .map((c) => {
              const pref = topPrefectures.find((p) => p.slug === c.prefSlug)!;
              const fishName = fishSpecies.find((f) => f.slug === c.fishSlug)?.name ?? c.fishSlug;
              return {
                href: `/prefecture/${c.prefSlug}/${month}/${c.fishSlug}`,
                label: `${pref.name.replace(/[都道府県]$/, "")}の${fishName}`,
                sublabel: `${guide.nameJa}に釣れるスポット${c.count}件`,
              };
            });
          return (
            <RelatedPseoLinks
              title={`${guide.nameJa}の都道府県別・魚種別ガイド`}
              links={links}
            />
          );
        })()}

        {/* 関連ブログ・釣果週報 */}
        {relatedBlogPosts.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <Newspaper className="size-5 text-primary" />
              {guide.nameJa}の釣り情報・釣果レポート
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {relatedBlogPosts.map((post) => (
                <Link prefetch={false}
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex items-start gap-3 rounded-lg border bg-white p-3 transition-shadow hover:shadow-md dark:bg-card"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-950/30">
                    <Newspaper className="size-5 text-orange-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-semibold leading-tight group-hover:text-primary">
                      {post.title}
                    </p>
                    <p className="mt-1 text-[10px] text-muted-foreground">{post.publishedAt}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-3 text-center">
              <Link prefetch={false} href="/blog" className="text-sm text-primary hover:underline">
                すべてのコラムを見る →
              </Link>
            </div>
          </section>
        )}

        {/* おすすめ仕掛けセット */}
        <MonthlyRigSection monthName={guide.nameJa} rigs={monthlyRigs} />

        {/* この時期に揃えたい釣り道具（アフィリエイト） */}
        {monthlyProducts.length > 0 && (
          <section className="mb-8">
            <MonthlyProductRecommend
              products={monthlyProducts}
              monthName={guide.nameJa}
            />
          </section>
        )}

        {/* おすすめスポット */}
        {spotsForMonth.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <MapPin className="size-5 text-primary" />
              {guide.nameJa}のおすすめ釣りスポット・穴場ポイント
            </h2>
            <p className="mb-4 text-sm text-muted-foreground">
              {guide.nameJa}に旬の魚が釣れる人気スポットと穴場を厳選しました。初心者でも楽しめるポイントも掲載。「現在地から近い順」で近くのスポットを表示できます。
            </p>
            <MonthlySportsSorter
              spots={spotsForMonth.map((spot): MonthlySpot => ({
                ...toListSpot(spot),
                catchableFishNames: spot.catchableFish
                  .filter((cf) => {
                    if (!isFishListedAtSpot(spot, cf.fish.slug)) return false; // 釣れる度ゲート
                    const start = cf.monthStart;
                    const end = cf.monthEnd;
                    if (start <= end) {
                      return guide.month >= start && guide.month <= end;
                    } else {
                      return guide.month >= start || guide.month <= end;
                    }
                  })
                  .map((cf) => cf.fish.name)
                  .slice(0, 4),
              }))}
              monthName={guide.nameJa}
            />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <Link prefetch={false}
                href="/spots"
                className="text-sm text-primary hover:underline"
              >
                すべての釣りスポットを見る →
              </Link>
              <Link prefetch={false}
                href="/map"
                className="text-sm text-primary hover:underline"
              >
                地図で探す →
              </Link>
              <Link prefetch={false}
                href="/fishing-spots/near-me"
                className="text-sm text-primary hover:underline"
              >
                近くの釣り場を探す →
              </Link>
            </div>
          </section>
        )}

        {/* 今月の釣りTips */}
        <section className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Lightbulb className="size-5 text-amber-500" />
            {guide.nameJa}の釣りのコツ・初心者向けアドバイス
          </h2>
          <Card>
            <CardContent className="pt-4">
              <ul className="space-y-3">
                {guide.tips.map((tip, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm"
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed text-muted-foreground">
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* 釣りのコツ後・中間帯の本文内広告 */}
        <InArticleAd className="my-8" />

        {/* おすすめ装備 */}
        <CollapsibleSection
          title={`${guide.nameJa}のおすすめ装備`}
          icon={<Package className="size-5" />}
          mobileOnly={true}
          showTitleOnDesktop={false}
        >
        <section className="mb-8">
          <h2 className="mb-4 hidden items-center gap-2 text-lg font-bold md:flex">
            <Package className="size-5 text-primary" />
            {guide.nameJa}のおすすめ装備
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {guide.gear.map((item, i) => (
              <Card key={i}>
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 size-2 shrink-0 rounded-full bg-primary" />
                    <p className="text-sm leading-relaxed">{item}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 冬月の防寒アフィリエイト (11,12,1,2,3月) */}
          {[1, 2, 3, 11, 12].includes(guide.month) && (
            <div className="mt-6 space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-bold text-blue-900">
                冬の釣りにおすすめの防寒アイテム
                <PrBadge />
              </h3>
              <Card className="border-orange-200 bg-orange-50/50 py-0">
                <CardContent className="p-4">
                  <p className="mb-1 text-sm font-bold text-orange-900">電熱ベスト — 釣り中の寒さ対策に最強</p>
                  <p className="mb-3 text-xs text-orange-800 leading-relaxed">
                    USB給電で背中・腹部を温める電熱ベスト。風の強い堤防での釣りでも体の芯からポカポカ。
                    モバイルバッテリーで稼働するのでコンセント不要。防寒着の中に着るだけでOK。
                  </p>
                  <a
                    href="https://amzn.to/40sdGZ6"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#FF9900] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#E88B00]"
                  >
                    Amazonで電熱ベストを見る
                    <ExternalLink className="size-3.5" />
                  </a>
                </CardContent>
              </Card>
              <Card className="border-blue-200 bg-blue-50/50 py-0">
                <CardContent className="p-4">
                  <p className="mb-1 text-sm font-bold text-blue-900">モバイルバッテリー — 信頼できるメーカーを選ぼう</p>
                  <p className="mb-3 text-xs text-blue-800 leading-relaxed">
                    電熱ベストの給電だけでなく、<strong>釣り中にスマホの充電が切れると潮汐アプリや地図、緊急連絡が使えなくなり危険</strong>です。
                    安全のためにも信頼できるメーカーの大容量モバイルバッテリーを必ず持参しましょう。
                    お手持ちの製品が回収の対象でないか、消費者庁のリコール情報サイトで型番を確かめておくと安心です。
                  </p>
                  <a
                    href="https://www.amazon.co.jp/dp/B0FKTHY9RR?tag=tsurispot-22"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#FF9900] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#E88B00]"
                  >
                    AmazonでAnker Nano 巻取り式（A1638）を見る
                    <ExternalLink className="size-3.5" />
                  </a>
                </CardContent>
              </Card>
            </div>
          )}

          {/* 夏月の暑さ・安全対策アフィリエイト (5,6,7,8,9月) */}
          {[5, 6, 7, 8, 9].includes(guide.month) && (
            <div className="mt-6 space-y-3">
              <h3 className="text-sm font-bold text-blue-900">夏の釣りの必需品</h3>
              <Card className="border-sky-200 bg-sky-50/50 py-0">
                <CardContent className="p-4">
                  <p className="mb-1 text-sm font-bold text-sky-900">偏光サングラス — 水中の魚が見える＆目の保護</p>
                  <p className="mb-3 text-xs text-sky-800 leading-relaxed">
                    偏光レンズで水面の反射をカットし、水中の魚影や海底の地形が見えます。紫外線から目を守り、長時間の釣りでも疲れにくい。
                  </p>
                  <a href="https://amzn.to/3ZPBnuq" target="_blank" rel="sponsored noopener noreferrer"
                     className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#FF9900] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#E88B00]">
                    Amazonで偏光サングラスを見る
                    <ExternalLink className="size-3.5" />
                  </a>
                </CardContent>
              </Card>
              <Card className="border-red-200 bg-red-50/50 py-0">
                <CardContent className="p-4">
                  <p className="mb-1 text-sm font-bold text-red-900">ライフジャケット — 海の事故を防ぐ必須アイテム</p>
                  <p className="mb-3 text-xs text-red-800 leading-relaxed">
                    腰巻きタイプなら動きやすく釣りの邪魔になりません。万が一の落水時に命を守る最重要装備です。
                  </p>
                  <a href="https://amzn.to/4s1DpU5" target="_blank" rel="sponsored noopener noreferrer"
                     className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#FF9900] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#E88B00]">
                    Amazonでライフジャケットを見る
                    <ExternalLink className="size-3.5" />
                  </a>
                </CardContent>
              </Card>
            </div>
          )}

          {/* 全月共通: 基本の釣り道具 */}
          <div className="mt-6 space-y-3">
            <h3 className="text-sm font-bold">基本の釣り道具をチェック</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              <a href="https://amzn.to/4s4i64m" target="_blank" rel="sponsored noopener noreferrer"
                 className="flex items-center gap-3 rounded-lg border p-3 transition-shadow hover:shadow-md">
                <span className="text-2xl">🎣</span>
                <div>
                  <p className="text-sm font-bold">シマノ ホリデーパック</p>
                  <p className="text-xs text-muted-foreground">1.8mの振り出し竿。サビキやちょい投げに</p>
                </div>
              </a>
              <a href="https://amzn.to/4atW7Om" target="_blank" rel="sponsored noopener noreferrer"
                 className="flex items-center gap-3 rounded-lg border p-3 transition-shadow hover:shadow-md">
                <span className="text-2xl">🔄</span>
                <div>
                  <p className="text-sm font-bold">シマノ 19 FX 2500</p>
                  <p className="text-xs text-muted-foreground">糸付きの入門用リール</p>
                </div>
              </a>
              <a href="https://amzn.to/4s45H0i" target="_blank" rel="sponsored noopener noreferrer"
                 className="flex items-center gap-3 rounded-lg border p-3 transition-shadow hover:shadow-md">
                <span className="text-2xl">🧵</span>
                <div>
                  <p className="text-sm font-bold">PEライン（東レ）</p>
                  <p className="text-xs text-muted-foreground">感度が高く強度も十分</p>
                </div>
              </a>
              <a href="https://amzn.to/4cFGDbl" target="_blank" rel="sponsored noopener noreferrer"
                 className="flex items-center gap-3 rounded-lg border p-3 transition-shadow hover:shadow-md">
                <span className="text-2xl">⚓</span>
                <div>
                  <p className="text-sm font-bold">おもり（15号）</p>
                  <p className="text-xs text-muted-foreground">ちょい投げや投げ釣りに</p>
                </div>
              </a>
            </div>
          </div>
        </section>
        </CollapsibleSection>

        {/* 釣具店で装備を揃えよう */}
        <section className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Store className="size-5 text-primary" />
            釣具店で装備を揃えよう
          </h2>
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50/50 to-transparent dark:from-blue-950/10">
            <CardContent className="pt-4">
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                釣り場の近くの釣具店でエサや仕掛けを調達しましょう。活きエサの在庫状況もリアルタイムで確認できます。
              </p>
              <Link prefetch={false}
                href="/shops"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                全国の釣具店を探す
                <ChevronRight className="size-4" />
              </Link>
            </CardContent>
          </Card>
        </section>

        {/* 釣りポイント解説 */}
        <section className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <BookOpen className="size-5 text-primary" />
            {guide.nameJa}の釣りポイント解説
          </h2>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
                {guide.commentary}
              </p>
            </CardContent>
          </Card>
        </section>

        <InArticleAd className="my-8" />

        {/* FAQ */}
        <CollapsibleSection
          title={`${guide.nameJa}の釣りに関するよくある質問`}
          icon={<HelpCircle className="size-5" />}
          previewText={`${allFaqs.length}件`}
        >
        <section className="mb-8">
          <div className="space-y-3">
            {allFaqs.map((faq, i) => (
              <Card key={i}>
                <CardContent className="pt-4">
                  <h3 className="mb-2 text-sm font-bold">
                    Q. {faq.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        </CollapsibleSection>

        {/* 関連ガイド・ツール（折りたたみ） */}
        <CollapsibleSection
          title="関連ガイド・ツール"
          previewText="ツール・特集・関連ページ"
        >
        {/* 釣りに役立つツール */}
        <section className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <Compass className="size-5 text-primary" />
            釣りに役立つツール
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link prefetch={false}
              href="/tides"
              className="rounded-lg border bg-white p-4 text-center transition-shadow hover:shadow-md dark:bg-card"
            >
              <Waves className="mx-auto mb-2 size-8 text-blue-500" />
              <p className="font-semibold">潮見表（全国239地点）</p>
              <p className="mt-1 text-xs text-muted-foreground">
                釣果に直結する潮汐情報
              </p>
            </Link>
            <Link prefetch={false}
              href="/bouzu-checker"
              className="rounded-lg border bg-white p-4 text-center transition-shadow hover:shadow-md dark:bg-card"
            >
              <Target className="mx-auto mb-2 size-8 text-red-500" />
              <p className="font-semibold">ボウズチェッカー</p>
              <p className="mt-1 text-xs text-muted-foreground">
                条件から釣果確率を算出
              </p>
            </Link>
            <Link prefetch={false}
              href="/glossary"
              className="rounded-lg border bg-white p-4 text-center transition-shadow hover:shadow-md dark:bg-card"
            >
              <BookOpen className="mx-auto mb-2 size-8 text-emerald-500" />
              <p className="font-semibold">用語集</p>
              <p className="mt-1 text-xs text-muted-foreground">
                わからない言葉をすぐ検索
              </p>
            </Link>
            <Link prefetch={false}
              href="/quiz"
              className="rounded-lg border bg-white p-4 text-center transition-shadow hover:shadow-md dark:bg-card"
            >
              <HelpCircle className="mx-auto mb-2 size-8 text-purple-500" />
              <p className="font-semibold">釣りクイズ</p>
              <p className="mt-1 text-xs text-muted-foreground">
                釣りの知識を腕試し
              </p>
            </Link>
          </div>
        </section>

        {/* 季節の釣り特集 */}
        {relatedSeasonalGuides.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <Calendar className="size-5 text-primary" />
              {guide.nameJa}の釣り特集ガイド
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {relatedSeasonalGuides.map((sg) => (
                <Link prefetch={false}
                  key={sg.slug}
                  href={`/seasonal/${sg.slug}`}
                  className="group flex items-start gap-3 rounded-lg border bg-white p-4 transition-shadow hover:shadow-md dark:bg-card"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-100">
                    <Calendar className="size-5 text-orange-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold group-hover:text-primary">{sg.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{sg.description.slice(0, 80)}...</p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      <Badge variant="outline" className="text-[10px]">{sg.method}</Badge>
                      <Badge variant="secondary" className="text-[10px]">{sg.season}</Badge>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 関連ページ */}
        <div className="rounded-xl border bg-muted/30 p-6">
          <h2 className="mb-4 text-base font-bold">関連ページ</h2>
          <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/catchable-now", label: "今釣れる魚" },
              ...((() => {
                const seasonData = getSeasonByMonth(guide.month);
                return seasonData ? [{ href: `/seasonal/${seasonData.slug}`, label: `${seasonData.nameJa}の釣りガイド` }] : [];
              })()),
              { href: "/fishing-calendar", label: "釣りカレンダー" },
              { href: "/fishing-spots/near-me", label: "近くの釣り場" },
              { href: "/map", label: "地図で探す" },
              { href: "/spots", label: "全国釣りスポット" },
              { href: "/fish", label: "魚種図鑑" },
              { href: "/area-guide", label: "地域の呼び名で探す" },
              { href: "/monthly", label: "月別ガイド一覧" },
              { href: "/fishing-rules", label: "都道府県別ルール" },
              { href: "/gear", label: "おすすめ釣り道具" },
              { href: "/shops", label: "釣具店・エサ店ガイド" },
              { href: "/ranking", label: "人気ランキング" },
              { href: "/prefecture", label: "都道府県から探す" },
              { href: "/methods", label: "釣り方一覧" },
              { href: "/blog", label: "釣りコラム" },
              { href: "/for-beginners", label: "はじめての方へ" },
              { href: "/beginner-checklist", label: "持ち物チェックリスト" },
              { href: "/guide/knots", label: "結び方ガイド" },
            ].map((link) => (
              <Link prefetch={false} key={link.href} href={link.href} className="flex items-center gap-1.5 py-1 text-sm text-primary hover:underline">
                <ChevronRight className="size-3 shrink-0" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        </CollapsibleSection>

        {/* 安全・マナー */}
        <div className="mb-8 grid gap-3 sm:grid-cols-2">
          <Link prefetch={false} href="/safety" className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50/50 p-4 transition-shadow hover:shadow-md dark:bg-red-950/20">
            <Shield className="size-6 text-red-500" />
            <div>
              <p className="font-semibold">安全ガイド</p>
              <p className="text-xs text-muted-foreground">事故を防ぐための必読情報</p>
            </div>
          </Link>
          <Link prefetch={false} href="/fishing-rules" className="flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50/50 p-4 transition-shadow hover:shadow-md dark:bg-amber-950/20">
            <BookOpen className="size-6 text-amber-500" />
            <div>
              <p className="font-semibold">ルールとマナー</p>
              <p className="text-xs text-muted-foreground">釣り場で守るべきルール</p>
            </div>
          </Link>
        </div>

        {/* 初心者向けバナー */}
        <section className="mb-8">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white">
            <div className="mb-1 text-sm font-medium text-emerald-100">はじめての方へ</div>
            <h2 className="mb-2 text-lg font-bold">{guide.nameJa}から釣りを始めませんか？</h2>
            <p className="mb-4 text-sm text-emerald-50">
              道具は5,000円から。近くの堤防で、初心者でも魚が釣れます。
            </p>
            <div className="flex flex-wrap gap-3">
              <Link prefetch={false}
                href="/guide/beginner"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-emerald-700 transition-colors hover:bg-emerald-50"
              >
                初心者ガイドを見る
                <ChevronRight className="size-4" />
              </Link>
              <Link prefetch={false}
                href="/guide/budget"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/50 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                5,000円で始める方法
              </Link>
            </div>
          </div>
        </section>

        {/* 釣り場診断CTA */}
        <div className="mb-8 rounded-xl border-2 border-primary/20 bg-primary/5 p-6 text-center">
          <p className="mb-2 text-base font-bold">{guide.nameJa}、どこで釣る？</p>
          <p className="mb-4 text-sm text-muted-foreground">
            条件に合った釣り場を診断します
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link prefetch={false} href="/fish-finder" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
              釣り場診断を試す
            </Link>
            <Link prefetch={false} href="/recommendation" className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted">
              今週のおすすめを見る
            </Link>
          </div>
        </div>

        {/* 前月・翌月ナビ */}
        <div className="mb-8 grid grid-cols-2 gap-4">
          {prevGuide && (
            <Link prefetch={false}
              href={`/monthly/${prevSlug}`}
              className="flex items-center gap-2 rounded-lg border bg-white p-4 transition-shadow hover:shadow-md dark:bg-card"
            >
              <ChevronLeft className="size-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">前月</p>
                <p className="font-semibold">
                  {prevGuide.emoji} {prevGuide.nameJa}の釣り
                </p>
              </div>
            </Link>
          )}
          {nextGuide && (
            <Link prefetch={false}
              href={`/monthly/${nextSlug}`}
              className="flex items-center justify-end gap-2 rounded-lg border bg-white p-4 transition-shadow hover:shadow-md dark:bg-card"
            >
              <div className="min-w-0 text-right">
                <p className="text-xs text-muted-foreground">翌月</p>
                <p className="font-semibold">
                  {nextGuide.emoji} {nextGuide.nameJa}の釣り
                </p>
              </div>
              <ChevronRight className="size-5 shrink-0 text-primary" />
            </Link>
          )}
        </div>

      </main>
    </>
  );
}
