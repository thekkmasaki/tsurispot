import type { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import { MapPin, Target, ChevronLeft, HelpCircle, Users, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SpotCard } from "@/components/spots/spot-card";
import { toListSpot } from "@/lib/data/list-spot";
import { fishingSpots } from "@/lib/data/spots";
import { prefectures, getPrefectureBySlug } from "@/lib/data/prefectures";
import { SPOT_TYPE_LABELS, DIFFICULTY_LABELS } from "@/types";
import type { FishingSpot } from "@/types";
import { InArticleAd } from "@/components/ads/ad-unit";
import { SeasonalAffiliateSection } from "@/components/seasonal-affiliate-section";
import { getRelevantAffiliateProducts } from "@/lib/data/affiliate-products";
import { safeJsonLd } from "@/lib/safe-json-ld";
import { MIN_SPOTS_PER_PREF } from "@/lib/data/spot-features";
import { getManagedByPrefecture, MIN_MANAGED_PER_PREF } from "@/lib/managed-pond-hub";
import { getTitleYearJst } from "@/lib/seo/title-year";

type PageProps = {
  params: Promise<{ type: string; prefecture: string }>;
};

const SPOT_TYPE_KEYS = Object.keys(SPOT_TYPE_LABELS) as FishingSpot["spotType"][];

// dynamicParams=false は Next.js 16 で NoFallbackError を多発させるため撤廃。未知 param は下記で親へ 301。

export function generateStaticParams() {
  const combos: { type: string; prefecture: string }[] = [];
  const seen = new Set<string>();
  for (const spot of fishingSpots) {
    const pref = prefectures.find((p) => p.name === spot.region.prefecture);
    if (!pref) continue;
    const key = `${spot.spotType}/${pref.slug}`;
    if (!seen.has(key)) {
      seen.add(key);
      combos.push({ type: spot.spotType, prefecture: pref.slug });
    }
  }
  return combos;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { type, prefecture } = await params;
  const pref = getPrefectureBySlug(prefecture);
  if (!pref || !SPOT_TYPE_KEYS.includes(type as FishingSpot["spotType"])) {
    return { title: "ページが見つかりません" };
  }

  const label = SPOT_TYPE_LABELS[type as FishingSpot["spotType"]];
  // 「管理釣り場（ポンド）の釣り場」のような重複表現を避ける
  const place = type === "pond" ? label : `${label}の釣り場`;
  const placeShort = type === "pond" ? label : `${label}釣り場`;
  const spots = fishingSpots.filter(
    (s) => s.spotType === type && s.region.prefecture === pref.name
  );
  const title = `${pref.name}の${placeShort}${spots.length}選【${getTitleYearJst()}年最新】`;
  const description = `${pref.name}の${place}${spots.length}件を紹介。釣れる魚・難易度・設備・アクセス情報を完全ガイド。初心者から上級者まで${pref.name}の${label}で釣りをするならツリスポ。`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://tsurispot.com/spot-type/${type}/${prefecture}`,
      siteName: "ツリスポ",
      images: [
        {
          url: `https://tsurispot.com/api/og?title=${encodeURIComponent(title)}&emoji=%F0%9F%93%8D`,
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: `https://tsurispot.com/spot-type/${type}/${prefecture}`,
    },
    // 薄い一覧（spot-feature と同じ最小件数ルール）は noindex,follow。sitemap からも除外済み。
    robots: spots.length < MIN_SPOTS_PER_PREF ? { index: false, follow: true } : undefined,
  };
}

export default async function SpotTypePrefecturePage({ params }: PageProps) {
  const { type, prefecture } = await params;
  if (!SPOT_TYPE_KEYS.includes(type as FishingSpot["spotType"]))
    permanentRedirect("/spot-type");
  const pref = getPrefectureBySlug(prefecture);
  if (!pref) permanentRedirect(`/spot-type/${type}`);

  const spotType = type as FishingSpot["spotType"];
  const label = SPOT_TYPE_LABELS[spotType];
  // 「管理釣り場（ポンド）の釣り場」のような重複表現を避ける
  const place = spotType === "pond" ? label : `${label}の釣り場`;
  const placeShort = spotType === "pond" ? label : `${label}釣り場`;
  // ポンド一覧は池型だけ。渓流型・釣り堀・海上釣り堀も含む県の管理釣り場ハブ（index 対象の件数の県だけ）へつなぐ
  const managedPrefCount =
    spotType === "pond"
      ? getManagedByPrefecture().find((g) => g.pref.slug === pref.slug)?.spots.length ?? 0
      : 0;
  const spots = fishingSpots.filter(
    (s) => s.spotType === spotType && s.region.prefecture === pref.name
  );
  if (spots.length === 0) permanentRedirect(`/spot-type/${type}`);

  // 難易度集計
  const difficultyCount: Record<FishingSpot["difficulty"], number> = {
    beginner: 0,
    intermediate: 0,
    advanced: 0,
    all: 0,
    banned: 0,
  };
  for (const spot of spots) {
    difficultyCount[spot.difficulty]++;
  }
  const freeCount = spots.filter((s) => s.isFree).length;

  // 釣れる魚集計
  const fishCountMap = new Map<
    string,
    { name: string; slug: string; count: number }
  >();
  for (const spot of spots) {
    for (const cf of spot.catchableFish) {
      const existing = fishCountMap.get(cf.fish.slug);
      if (existing) {
        existing.count++;
      } else {
        fishCountMap.set(cf.fish.slug, {
          name: cf.fish.name,
          slug: cf.fish.slug,
          count: 1,
        });
      }
    }
  }
  const topFish = Array.from(fishCountMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);

  // 釣り方集計
  const methodMap = new Map<string, number>();
  for (const spot of spots) {
    for (const cf of spot.catchableFish) {
      methodMap.set(cf.method, (methodMap.get(cf.method) || 0) + 1);
    }
  }
  const methodBreakdown = Array.from(methodMap.entries())
    .map(([method, count]) => ({ method, count }))
    .sort((a, b) => b.count - a.count);

  // 釣り場タイプ×釣法×魚種で文脈スコアリングした装備レコメンド（収益導線）。
  // 10,346PV に対し affiliateClick 0 件＝収益枠が1つも無い型だった（2026-08-23 実測）。
  const affiliateProducts = getRelevantAffiliateProducts(
    methodBreakdown.map((m) => m.method),
    new Date().getMonth() + 1,
    3,
    false,
    pref.name,
    topFish.slice(0, 3).map((f) => f.name)
  );

  // 同タイプの他県
  const otherPrefsForType = new Map<
    string,
    { prefSlug: string; prefName: string; count: number }
  >();
  for (const spot of fishingSpots) {
    if (spot.spotType !== spotType) continue;
    if (spot.region.prefecture === pref.name) continue;
    const spotPref = prefectures.find(
      (p) => p.name === spot.region.prefecture
    );
    if (!spotPref) continue;
    const existing = otherPrefsForType.get(spotPref.slug);
    if (existing) {
      existing.count++;
    } else {
      otherPrefsForType.set(spotPref.slug, {
        prefSlug: spotPref.slug,
        prefName: spotPref.name,
        count: 1,
      });
    }
  }
  const relatedPrefs = Array.from(otherPrefsForType.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  // 同県の他タイプ
  const otherTypesInPref: { type: FishingSpot["spotType"]; count: number }[] = [];
  for (const t of SPOT_TYPE_KEYS) {
    if (t === spotType) continue;
    const count = fishingSpots.filter(
      (s) => s.spotType === t && s.region.prefecture === pref.name
    ).length;
    if (count > 0) {
      otherTypesInPref.push({ type: t, count });
    }
  }
  otherTypesInPref.sort((a, b) => b.count - a.count);

  const pageUrl = `https://tsurispot.com/spot-type/${type}/${prefecture}`;

  // FAQ
  const faqItems = [
    {
      question: `${pref.name}の${place}は何件ありますか？`,
      answer: `現在、${pref.name}の${place}は${spots.length}件掲載しています。${difficultyCount.beginner > 0 ? `初心者向けは${difficultyCount.beginner}件です。` : ""}`,
    },
    {
      question: `${pref.name}の${label}ではどんな魚が釣れますか？`,
      answer:
        topFish.length > 0
          ? `${pref.name}の${label}では${topFish.slice(0, 5).map((f) => f.name).join("、")}などが釣れます。${methodBreakdown.length > 0 ? `主な釣り方は${methodBreakdown.slice(0, 3).map((m) => m.method).join("、")}です。` : ""}`
          : `${pref.name}の${label}で釣れる魚の詳細は各スポットページでご確認ください。`,
    },
    {
      question: `${pref.name}の${label}で無料で釣れる場所はありますか？`,
      answer:
        freeCount > 0
          ? `${pref.name}の${label}のうち${freeCount}件が無料で釣りができます。有料のスポットは${spots.length - freeCount}件です。各スポットの詳細ページで料金情報をご確認ください。`
          : `${pref.name}の${label}の料金詳細は各スポットページでご確認ください。`,
    },
  ];

  // JSON-LD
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
        name: "釣り場タイプ別",
        item: "https://tsurispot.com/spot-type",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${place}`,
        item: `https://tsurispot.com/spot-type/${type}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: `${pref.name}の${label}`,
        item: pageUrl,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${pref.name}の${place}`,
    numberOfItems: spots.length,
    itemListElement: spots.slice(0, 30).map((spot, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: spot.name,
      url: `https://tsurispot.com/spots/${spot.slug}`,
    })),
  };

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd([breadcrumbJsonLd, faqJsonLd, itemListJsonLd]),
        }}
      />

      <Breadcrumb
        items={[
          { label: "ホーム", href: "/" },
          { label: "釣り場タイプ別", href: "/spot-type" },
          { label: `${place}`, href: `/spot-type/${type}` },
          { label: `${pref.name}` },
        ]}
      />

      <Link prefetch={false}
        href={`/spot-type/${type}`}
        className="mb-4 inline-flex items-center gap-1 py-2 text-sm text-muted-foreground hover:text-foreground min-h-[44px]"
      >
        <ChevronLeft className="size-4" />
        {place}一覧に戻る
      </Link>

      {/* ヘッダー */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-xl font-bold sm:text-2xl md:text-3xl">
          {pref.name}の{placeShort}・釣りスポット
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          {spots.length}件の{label}スポットを掲載
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {pref.name}にある{place}を{spots.length}件掲載しています。
          {topFish.length > 0 &&
            `主に${topFish
              .slice(0, 4)
              .map((f) => f.name)
              .join("・")}などが釣れます。`}
          {difficultyCount.beginner > 0 &&
            `初心者向けのスポットは${difficultyCount.beginner}件あります。`}
        </p>
        {managedPrefCount >= MIN_MANAGED_PER_PREF && (
          <p className="mt-3 text-sm">
            <Link prefetch={false} href={`/managed-ponds/${pref.slug}`} className="font-medium text-primary underline">
              {pref.name}の管理釣り場・釣り堀{managedPrefCount}件を料金・営業時間つきで比べる（渓流型・海上釣り堀も含む）
            </Link>
          </p>
        )}
      </div>

      {/* サマリカード */}
      <section className="mb-6 sm:mb-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="gap-0 py-0">
            <CardContent className="p-4">
              <h2 className="mb-2 flex items-center gap-2 text-sm font-bold">
                <Users className="size-4 text-primary" />
                難易度の内訳
              </h2>
              <div className="space-y-1 text-sm text-muted-foreground">
                {(
                  Object.entries(difficultyCount) as [
                    keyof typeof DIFFICULTY_LABELS,
                    number,
                  ][]
                ).map(
                  ([key, count]) =>
                    count > 0 && (
                      <p key={key}>
                        {DIFFICULTY_LABELS[key]}: {count}件
                      </p>
                    )
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="gap-0 py-0">
            <CardContent className="p-4">
              <h2 className="mb-2 flex items-center gap-2 text-sm font-bold">
                <Wallet className="size-4 text-primary" />
                料金
              </h2>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>無料: {freeCount}件</p>
                <p>有料: {spots.length - freeCount}件</p>
              </div>
            </CardContent>
          </Card>

          {methodBreakdown.length > 0 && (
            <Card className="gap-0 py-0">
              <CardContent className="p-4">
                <h2 className="mb-2 flex items-center gap-2 text-sm font-bold">
                  <Target className="size-4 text-primary" />
                  主な釣り方
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {methodBreakdown.slice(0, 5).map(({ method, count }) => (
                    <Badge key={method} variant="outline" className="text-xs">
                      {method}
                      <span className="ml-1 text-muted-foreground">
                        ({count})
                      </span>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {topFish.length > 0 && (
            <Card className="gap-0 py-0">
              <CardContent className="p-4">
                <h2 className="mb-2 text-sm font-bold">釣れる魚</h2>
                <div className="flex flex-wrap gap-1">
                  {topFish.slice(0, 6).map((f) => (
                    <Link prefetch={false} key={f.slug} href={`/fish/${f.slug}`}>
                      <Badge
                        variant="secondary"
                        className="cursor-pointer text-xs hover:bg-primary hover:text-primary-foreground"
                      >
                        {f.name}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* 広告: セクション間 */}
      <InArticleAd className="my-6" />

      {/* スポット一覧 */}
      <section className="mb-8 sm:mb-10">
        <h2 className="mb-4 flex items-center gap-2 text-base font-bold sm:text-lg">
          <MapPin className="size-5 text-primary" />
          {pref.name}の{label}釣りスポット・ポイント（{spots.length}件）
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {spots
            .sort((a, b) => b.rating - a.rating)
            .map((spot) => (
              <SpotCard key={spot.id} spot={toListSpot(spot)} />
            ))}
        </div>
      </section>

      {/* おすすめ装備（アフィリエイト）: スポット一覧の直後＝道具の必要性が最も高まる位置。 */}
      <SeasonalAffiliateSection
        products={affiliateProducts}
        seasonLabel={`${pref.name}の${label}`}
        regionName=""
      />

      {/* 同県の他タイプ */}
      {otherTypesInPref.length > 0 && (
        <section className="mb-8 sm:mb-10">
          <h2 className="mb-3 text-base font-bold sm:text-lg">
            {pref.name}の他の釣り場タイプ
          </h2>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {otherTypesInPref.map(({ type: t, count }) => (
              <Link prefetch={false} key={t} href={`/spot-type/${t}/${pref.slug}`}>
                <Card className="group h-full gap-0 py-0 transition-shadow hover:shadow-md">
                  <CardContent className="p-3 sm:p-4">
                    <h3 className="text-sm font-semibold group-hover:text-primary">
                      {SPOT_TYPE_LABELS[t]}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {count}スポット
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 同タイプの他県 */}
      {relatedPrefs.length > 0 && (
        <section className="mb-8 sm:mb-10">
          <h2 className="mb-3 text-base font-bold sm:text-lg">
            {place}がある他の都道府県
          </h2>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {relatedPrefs.map((p) => (
              <Link prefetch={false}
                key={p.prefSlug}
                href={`/spot-type/${type}/${p.prefSlug}`}
              >
                <Card className="group h-full gap-0 py-0 transition-shadow hover:shadow-md">
                  <CardContent className="p-3 sm:p-4">
                    <h3 className="text-sm font-semibold group-hover:text-primary sm:text-base">
                      {p.prefName}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {p.count}スポット
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="mb-8 sm:mb-10">
        <h2 className="mb-4 flex items-center gap-2 text-base font-bold sm:text-lg">
          <HelpCircle className="size-5 text-primary" />
          {pref.name}の{label}に関するよくある質問
        </h2>
        <div className="space-y-4">
          {faqItems.map((item, idx) => (
            <Card key={idx} className="gap-0 py-0">
              <CardContent className="p-4">
                <h3 className="mb-2 text-sm font-bold sm:text-base">
                  Q. {item.question}
                </h3>
                <p className="text-sm text-muted-foreground">
                  A. {item.answer}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 関連リンク */}
      <section className="mt-8 sm:mt-12">
        <h2 className="mb-3 text-base font-bold sm:mb-4 sm:text-lg">
          関連リンク
        </h2>
        <div className="flex flex-wrap gap-2">
          <Link prefetch={false}
            href={`/spot-type/${type}`}
            className="rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted"
          >
            {place}一覧
          </Link>
          <Link prefetch={false}
            href={`/prefecture/${pref.slug}`}
            className="rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted"
          >
            {pref.name}の釣り場
          </Link>
          <Link prefetch={false}
            href="/spot-type"
            className="rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted"
          >
            釣り場タイプ一覧
          </Link>
          <Link prefetch={false}
            href="/prefecture"
            className="rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted"
          >
            都道府県から探す
          </Link>
          <Link prefetch={false}
            href="/fish"
            className="rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted"
          >
            魚種から探す
          </Link>
        </div>
      </section>
    </div>
  );
}
