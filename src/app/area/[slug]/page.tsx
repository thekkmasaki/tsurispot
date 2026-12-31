import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ChevronLeft, HelpCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { regions } from "@/lib/data/regions";
import { fishingSpots } from "@/lib/data/spots";
import { isFullyBanned } from "@/lib/full-ban";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { getPrefectureByName } from "@/lib/data/prefectures";
import { AreaSpotList } from "@/components/area/area-spot-list";
import { toListSpot } from "@/lib/data/list-spot";
import { InArticleAd } from "@/components/ads/ad-unit";
import { composeMetaDescription, joinNames } from "@/lib/seo/meta-description";
import { monthSlugs } from "@/lib/data/monthly-guides";
import { SeasonalAffiliateSection } from "@/components/seasonal-affiliate-section";
import { getRelevantAffiliateProducts } from "@/lib/data/affiliate-products";
import { getSpotsForArea, getAreaMunicipalityName, getAreaRepSlug, getAllAreaGroups } from "@/lib/data/area-groups";
import { safeJsonLd } from "@/lib/safe-json-ld";
import { spotsLatestYmd } from "@/lib/content-dates";
import { SpotCard } from "@/components/spots/spot-card";
import { getSpotsNear, getIndexableCities } from "@/lib/data/city-origins";
import { haversineKm } from "@/lib/geo/distance";
import { MUNICIPALITY_NICKNAMES } from "@/lib/data/area-name-defs";
import { areaDisplayName, getAreaNamesForSpots } from "@/lib/data/area-regions";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function getRegionBySlug(slug: string) {
  const r = regions.find((r) => r.slug === slug);
  if (r) return r;
  // ローカルregion（bulk/addファイルの lr() で定義され regions.ts に無いエリア）は、
  // そのslugを参照するスポットの region オブジェクトから解決する。
  // これが無いと /area/<ローカルslug> が notFound()→404 になり、スポット詳細の
  // エリアリンク（/area/${spot.region.slug}）が大量に404化する（GSC 404の最大要因）。
  return fishingSpots.find((s) => s.region.slug === slug)?.region;
}

/** 市の名前がそのまま呼び名の地域と重なるときは並べて出す（「田原市・渥美半島」） */
function withNickname(prefecture: string, municipality: string): string {
  const nickname = MUNICIPALITY_NICKNAMES[`${prefecture}|${municipality}`];
  return nickname ? `${municipality}・${nickname}` : municipality;
}

// region.id はスポットファイル独自の localRegion と regions.ts で衝突することがある
// （例: r4101 = 兵庫「加古川下流」と 佐賀「伊万里・有田」）。県も一致するものだけを拾う。
function getSpotsForRegion(region: { id: string; prefecture: string }) {
  return fishingSpots.filter(
    (s) => s.region.id === region.id && s.region.prefecture === region.prefecture,
  );
}

function getCatchableFishFromSpots(spots: typeof fishingSpots) {
  const fishMap = new Map<string, { id: string; name: string; slug: string; count: number }>();
  for (const spot of spots) {
    for (const cf of spot.catchableFish) {
      const existing = fishMap.get(cf.fish.id);
      if (existing) {
        existing.count++;
      } else {
        fishMap.set(cf.fish.id, {
          id: cf.fish.id,
          name: cf.fish.name,
          slug: cf.fish.slug,
          count: 1,
        });
      }
    }
  }
  return Array.from(fishMap.values()).sort((a, b) => b.count - a.count);
}

// Region descriptions for SEO
const regionDescriptions: Record<string, string> = {
  "hokkaido-otaru":
    "小樽・石狩エリアは北海道を代表する釣りスポットが集まる地域です。夏はサバやイワシのサビキ釣り、冬はカレイの投げ釣りが人気。小樽港は観光と合わせて楽しめる手軽な釣り場として知られています。",
  "miyagi-sendai":
    "仙台湾エリアは東北屈指の好漁場です。堤防からのハゼ釣りや投げ釣りでカレイが狙え、夏場はアジやサバの回遊も。仙台港周辺は足場が良く初心者にもおすすめです。",
  niigata:
    "新潟エリアは日本海に面した好釣り場が並びます。春から秋のアジ・サバ狙いや、冬場のメバル・カサゴ釣りが人気。新潟港周辺は通年で楽しめるスポットが揃っています。",
  "chiba-boso":
    "房総半島エリアは東京湾と外房の2つの海に面した釣り天国です。堤防からのアジやイワシのサビキ釣りから、磯のクロダイ狙いまで多彩な釣りが楽しめます。都心からのアクセスも良好です。",
  "tokyo-bay":
    "東京湾エリアは都心に最も近い釣りスポットです。若洲海浜公園をはじめ、足場の良い堤防が多く、ファミリーフィッシングに最適。通年でハゼやシーバス、夏にはアジやサバも狙えます。",
  "kanagawa-yokohama":
    "横浜エリアは都市型の釣りスポットが特徴です。本牧海釣り施設など整備された釣り場が多く、初心者やファミリーに人気。アジ・イワシ・メバルなど多彩な魚種が楽しめます。",
  "kanagawa-shonan":
    "湘南エリアは砂浜と堤防が織りなす多彩な釣り場です。シロギスの投げ釣りや堤防からのアジ・サバ狙いが人気。江の島周辺は観光と合わせて楽しめます。",
  "kanagawa-miura":
    "三浦半島エリアは本格的な磯釣りから手軽な堤防釣りまで幅広く楽しめるエリアです。クロダイやメジナの好ポイントが多く、城ヶ島周辺は上級者にも人気の釣り場です。",
  "shizuoka-izu":
    "伊豆・熱海エリアは温泉と釣りを同時に楽しめる人気エリアです。磯釣りではメジナやクロダイ、堤防からはアジやカサゴが狙えます。相模湾の豊かな海で多彩な魚種に出会えます。",
  "aichi-chita":
    "知多半島エリアは名古屋から近い人気の釣りスポットです。師崎港や豊浜漁港など好漁場が並び、アジやサバのサビキ釣り、クロダイのフカセ釣りが盛んです。",
  "mie-shima":
    "志摩エリアはリアス式海岸の入り組んだ地形が豊かな漁場を形成しています。磯釣りのメッカとして知られ、クロダイやメジナ、アオリイカなど多彩な魚種が狙えます。",
  "wakayama-nanki":
    "南紀エリアは黒潮の恵みを受けた全国屈指の好漁場です。枯木灘や串本の磯はグレ・チヌ釣りの聖地。堤防からもアジ・カマスなど手軽に楽しめます。",
  "hiroshima-setouchi":
    "瀬戸内エリアは穏やかな海で釣りが楽しめます。チヌ（クロダイ）の好漁場として全国的に有名で、アジやメバルも人気のターゲットです。",
  "kochi-tosa":
    "土佐湾エリアは太平洋に面した豊かな漁場です。カツオの一本釣りで有名ですが、堤防からのアジ・サバ釣りや磯のグレ釣りも盛んです。",
  "fukuoka-hakata":
    "博多湾エリアは都市近郊でありながら豊かな漁場を持つ地域です。アジやサバのサビキ釣りが手軽に楽しめ、冬場のメバル・カサゴも人気です。",
  "kagoshima-kinko":
    "錦江湾エリアは桜島を望む雄大な景観とともに釣りが楽しめます。カンパチやブリなどの大物から、アジ・サバなどの手軽な釣りまで楽しめるエリアです。",
  "okinawa-naha":
    "那覇エリアは亜熱帯の豊かな海で独特の釣りが楽しめます。色鮮やかなミーバイ（ハタ）やタマン（フエフキダイ）など、沖縄ならではの魚種が狙えます。",
};

function generateAreaDescription(
  region: { slug: string; areaName: string; prefecture: string; id: string },
  spots: typeof fishingSpots,
): string {
  if (regionDescriptions[region.slug]) return regionDescriptions[region.slug];
  if (spots.length === 0) return "";

  const topFish = getCatchableFishFromSpots(spots).slice(0, 4);
  const fishNames = topFish.map(f => f.name).join("・");
  const parkingCount = spots.filter(s => s.hasParking).length;
  const freeCount = spots.filter(s => s.isFree).length;
  const topSpots = spots.filter((s) => !isFullyBanned(s)).sort((a, b) => b.rating - a.rating).slice(0, 3);
  const topSpotNames = topSpots.map(s => s.name).join("、");

  const methods = new Map<string, number>();
  for (const spot of spots) {
    for (const cf of spot.catchableFish) {
      methods.set(cf.method, (methods.get(cf.method) || 0) + 1);
    }
  }
  const topMethods = [...methods.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(m => m[0]);

  const parts: string[] = [];
  parts.push(`${region.areaName}（${region.prefecture}）は${spots.length}箇所の釣りスポットがあるエリアです。`);
  if (fishNames) parts.push(`${fishNames}などが釣れ、`);
  if (topMethods.length > 0) parts.push(`${topMethods.join("・")}が人気の釣り方です。`);
  if (topSpotNames) parts.push(`おすすめは${topSpotNames}。`);

  const facilities: string[] = [];
  if (parkingCount > 0) facilities.push(`駐車場あり${parkingCount}箇所`);
  if (freeCount > 0) facilities.push(`無料${freeCount}箇所`);
  if (facilities.length > 0) parts.push(`${facilities.join("、")}で手軽に楽しめます。`);

  return parts.join("");
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const baseRegion = getRegionBySlug(slug);
  if (!baseRegion) return { title: "エリアが見つかりません" };

  // スポットを市区町村単位で束ね直す（同一市区町村の全スポットを載せて「N選」を厚くする）。
  // region.areaName を市区町村名、region.slug を代表slug(canonical集約先)に差し替えることで、
  // 以降の title/description/canonical/JSON-LD が自動的に市区町村ベースになる。
  const areaSpots = getSpotsForArea(baseRegion.slug);
  const spots = areaSpots.length > 0 ? areaSpots : getSpotsForRegion(baseRegion);
  const muniName = getAreaMunicipalityName(baseRegion.slug);
  const region = muniName
    ? { ...baseRegion, areaName: withNickname(baseRegion.prefecture, muniName), slug: getAreaRepSlug(baseRegion.slug) }
    : baseRegion;
  const fishList = getCatchableFishFromSpots(spots);
  const topFishNames = fishList
    .slice(0, 5)
    .map((f) => f.name)
    .join("・");

  const parkingCount = spots.filter((s) => s.hasParking).length;
  const toiletCount = spots.filter((s) => s.hasToilet).length;
  const freeCount = spots.filter((s) => s.isFree).length;
  const familyCount = spots.filter((s) => s.difficulty === "beginner" && s.hasToilet && s.hasParking).length;
  const facilityParts: string[] = [];
  if (familyCount > 0) facilityParts.push(`子連れ向け${familyCount}箇所`);
  if (parkingCount > 0) facilityParts.push(`駐車場あり${parkingCount}箇所`);
  if (toiletCount > 0) facilityParts.push(`トイレあり${toiletCount}箇所`);
  if (freeCount > 0) facilityParts.push(`無料${freeCount}箇所`);
  const facilityText = facilityParts.length > 0 ? facilityParts.join("、") + "。" : "";

  const titleSuffix = familyCount > 0 ? "近くの穴場・子連れスポットも" : "近くの穴場スポットも紹介";

  // スポット0件のみ noindex。実在スポットを1件でも持つエリアは index 対象にして
  // ロングテール（地名×釣り場）の検索流入を取りこぼさない。
  const isLowContent = spots.length <= 0;

  const title = `${region.areaName}（${region.prefecture}）の釣り場おすすめ${spots.length}選｜${titleSuffix}`;
  // 実績スポット名（rating 上位）を追記して一意性・情報量を高め、120-158 字を担保する。
  const topSpotNames = spots
    .filter((s) => !isFullyBanned(s))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)
    .map((s) => s.name);
  const description = composeMetaDescription(
    [
      `${region.areaName}（${region.prefecture}）のおすすめ釣りスポット${spots.length}箇所を厳選。`,
      topFishNames
        ? `${topFishNames}などが釣れる初心者・ファミリー向けの穴場も紹介します。`
        : false,
      topSpotNames.length > 0 ? `人気は${joinNames(topSpotNames, 3)}など。` : false,
      facilityText || false,
      `アクセス・地図・設備情報まで掲載しています。`,
    ],
    {
      fallbackTail: [
        `${region.prefecture}の釣りスポット選びに役立ちます。`,
        `近くの釣り場探しにもご活用ください。`,
        `初心者やファミリーの釣行計画にもおすすめです。`,
      ],
    },
  );

  return {
    title,
    description,
    ...(isLowContent && {
      robots: { index: false, follow: true },
    }),
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://tsurispot.com/area/${region.slug}`,
      siteName: "ツリスポ",
      images: [
        {
          url: `https://tsurispot.com/api/og?title=${encodeURIComponent(`${region.areaName}（${region.prefecture}）の釣り場ガイド`)}&emoji=%F0%9F%93%8D`,
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: `https://tsurispot.com/area/${region.slug}`,
    },
  };
}

// dynamicParams=false は Next.js 16 で NoFallbackError を多発させるため
// デフォルト (true) に戻し、未知 slug は L184 の notFound() で 404 化する。
export function generateStaticParams() {
  return regions.map((region) => ({ slug: region.slug }));
}

const NEARBY_OUTSIDE_KM = 20;

export default async function AreaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const baseRegion = getRegionBySlug(slug);
  if (!baseRegion) notFound();

  // 市区町村単位で束ね直す（generateMetadata と同じ差し替え。region.areaName=市区町村名、
  // region.slug=代表slug で canonical を集約し、薄い分割ページを1つに統合する）。
  const areaSpots = getSpotsForArea(baseRegion.slug);
  const spots = areaSpots.length > 0 ? areaSpots : getSpotsForRegion(baseRegion);
  const muniName = getAreaMunicipalityName(baseRegion.slug);
  const region = muniName
    ? { ...baseRegion, areaName: withNickname(baseRegion.prefecture, muniName), slug: getAreaRepSlug(baseRegion.slug) }
    : baseRegion;
  const catchableFish = getCatchableFishFromSpots(spots);
  // この市区町村が入る地域の呼び名（湘南・三浦半島など）
  const areaNames = getAreaNamesForSpots(spots);
  const description = generateAreaDescription(region, spots);
  const currentMonth = new Date().getMonth() + 1; // 1-12（ビルド時固定・既存の季節導線と同方式）

  // 同県の他エリア（市区町村の代表ページのみ）。非代表slugへリンクすると canonical で代表へ
  // 集約されるURLをGoogleに大量発見させ、GSC「代替ページ」を積み増すため代表に限定する。
  const samePreRegions = getAllAreaGroups().filter(
    (g) => g.prefecture === region.prefecture && g.slug !== region.slug
  );

  // Calculate average geo coordinates for the area
  const spotsWithCoords = spots.filter((s) => s.latitude && s.longitude);
  const avgLat = spotsWithCoords.length > 0
    ? spotsWithCoords.reduce((sum, s) => sum + s.latitude, 0) / spotsWithCoords.length
    : null;
  const avgLng = spotsWithCoords.length > 0
    ? spotsWithCoords.reduce((sum, s) => sum + s.longitude, 0) / spotsWithCoords.length
    : null;

  // 「〇〇 近く 釣り場」向け: 市区町村の外で、エリアの中心から直線20km以内の釣り場（近い順6件）
  const areaSlugSet = new Set(spots.map((s) => s.slug));
  const nearbyOutside =
    avgLat !== null && avgLng !== null
      ? getSpotsNear(avgLat, avgLng, NEARBY_OUTSIDE_KM).filter((s) => !areaSlugSet.has(s.slug)).slice(0, 6)
      : [];
  // 一番近い「〇〇から近い釣り場」都市ページ（60km以内のときだけ）
  const nearestCity =
    avgLat !== null && avgLng !== null
      ? getIndexableCities()
          .map((c) => ({ c, d: haversineKm(avgLat, avgLng, c.lat, c.lng) }))
          .filter((x) => x.d <= 60)
          .sort((a, b) => a.d - b.d)[0]?.c
      : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: `${region.prefecture} ${region.areaName}の釣り場`,
    description:
      description ||
      `${region.prefecture}${region.areaName}エリアの釣りスポット情報。近くのおすすめ釣り場を紹介。`,
    url: `https://tsurispot.com/area/${region.slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: muniName ?? region.areaName,
      addressRegion: region.prefecture,
      addressCountry: "JP",
    },
    ...(avgLat && avgLng ? {
      geo: {
        "@type": "GeoCoordinates",
        latitude: avgLat,
        longitude: avgLng,
      },
    } : {}),
    containsPlace: spots.slice(0, 20).map((spot) => ({
      "@type": "TouristAttraction",
      name: spot.name,
      url: `https://tsurispot.com/spots/${spot.slug}`,
      ...(spot.latitude && spot.longitude ? {
        geo: {
          "@type": "GeoCoordinates",
          latitude: spot.latitude,
          longitude: spot.longitude,
        },
      } : {}),
    })),
  };

  const pageUrl = `https://tsurispot.com/area/${region.slug}`;

  // 釣り方の集計
  const methodMap = new Map<string, number>();
  for (const spot of spots) {
    for (const cf of spot.catchableFish) {
      methodMap.set(cf.method, (methodMap.get(cf.method) || 0) + 1);
    }
  }
  const methodBreakdown = Array.from(methodMap.entries())
    .map(([method, count]) => ({ method, count }))
    .sort((a, b) => b.count - a.count);

  // エリア×釣法×魚種で文脈スコアリングした装備レコメンド（収益導線）。
  // 同じ推薦ロジックを使う /fishing/[method]/area/[region] は aff/PV 1.079% だが、
  // このエリアページは 14,872PV に対し affiliateClick 0 件＝収益枠が1つも無い状態だった（2026-08-23 実測）。
  const affiliateProducts = getRelevantAffiliateProducts(
    methodBreakdown.map((m) => m.method),
    currentMonth,
    3,
    false,
    region.prefecture,
    catchableFish.slice(0, 3).map((f) => f.name)
  );

  // 施設情報
  const parkingCount = spots.filter((s) => s.hasParking).length;
  const toiletCount = spots.filter((s) => s.hasToilet).length;
  const freeCount = spots.filter((s) => s.isFree).length;

  // FAQ データ
  const faqItems = [
    {
      question: `${region.areaName}のおすすめ釣りスポットは？`,
      answer: spots.length > 0
        ? `${region.areaName}（${region.prefecture}）のおすすめスポットは${spots.sort((a, b) => b.rating - a.rating).filter((s) => !isFullyBanned(s)).slice(0, 3).map((s) => s.name).join("、")}です。${spots.length}件のスポットを掲載しています。`
        : `${region.areaName}の釣りスポット情報は現在準備中です。`,
    },
    {
      question: `${region.areaName}で釣れる魚は何ですか？`,
      answer: catchableFish.length > 0
        ? `${region.areaName}では${catchableFish.slice(0, 6).map((f) => f.name).join("・")}などが釣れます。${methodBreakdown.length > 0 ? `主な釣り方は${methodBreakdown.slice(0, 3).map((m) => m.method).join("、")}です。` : ""}`
        : `${region.areaName}の釣れる魚の情報は各スポットページでご確認ください。`,
    },
    {
      question: `${region.areaName}の釣り場へのアクセスや設備は？`,
      answer: (() => {
        const parts: string[] = [];
        if (parkingCount > 0) parts.push(`駐車場ありのスポットは${parkingCount}件`);
        if (toiletCount > 0) parts.push(`トイレありは${toiletCount}件`);
        if (freeCount > 0) parts.push(`無料で利用できるスポットは${freeCount}件`);
        return parts.length > 0
          ? `${region.areaName}の釣り場は、${parts.join("、")}あります。各スポットの詳細ページでアクセス方法や設備情報をご確認ください。`
          : `${region.areaName}の釣り場のアクセスや設備は各スポットの詳細ページでご確認ください。`;
      })(),
    },
    {
      question: `${region.areaName}で無料で釣りができるスポットはありますか？`,
      answer:
        freeCount > 0
          ? `${region.areaName}には無料で釣りができるスポットが${freeCount}件あります。${spots
              .filter((s) => s.isFree && !isFullyBanned(s))
              .sort((a, b) => b.rating - a.rating)
              .slice(0, 3)
              .map((s) => s.name)
              .join("、")}などが利用でき、駐車場やトイレの有無は各スポットの詳細ページでご確認いただけます。`
          : `${region.areaName}周辺で無料利用できる釣り場は、各スポットの詳細ページで利用料金の有無をご確認ください。`,
    },
  ];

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
        name: "釣りエリア",
        item: "https://tsurispot.com/area",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${region.areaName}（${region.prefecture}）`,
        item: pageUrl,
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${region.areaName}（${region.prefecture}）の釣り場おすすめ${spots.length}選`,
    description: description || `${region.prefecture}${region.areaName}エリアの釣りスポット情報。近くのおすすめ釣り場を紹介。`,
    datePublished: "2025-01-01",
    dateModified: spotsLatestYmd(spots),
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
      "@id": pageUrl,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const jsonLdArray = [breadcrumbJsonLd, jsonLd, articleJsonLd, faqJsonLd];

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLdArray) }}
      />

      {/* パンくず */}
      <Breadcrumb
        items={[
          { label: "ホーム", href: "/" },
          { label: "エリア", href: "/area" },
          ...((() => {
            const pref = getPrefectureByName(region.prefecture);
            return pref ? [{ label: region.prefecture, href: `/prefecture/${pref.slug}` }] : [];
          })()),
          { label: region.areaName },
        ]}
      />

      {/* Back link */}
      <Link prefetch={false}
        href="/area"
        className="mb-4 inline-flex items-center gap-1 py-2 text-sm text-muted-foreground hover:text-foreground min-h-[44px]"
      >
        <ChevronLeft className="size-4" />
        エリア一覧に戻る
      </Link>

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center gap-2">
          <MapPin className="size-5 text-primary sm:size-6" />
          <h1 className="text-xl font-bold sm:text-2xl md:text-3xl">
            {region.areaName}（{region.prefecture}）のおすすめ釣り場
          </h1>
        </div>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          {(() => {
            const pref = getPrefectureByName(region.prefecture);
            return pref ? (
              <Link prefetch={false} href={`/prefecture/${pref.slug}`} className="hover:text-foreground hover:underline">
                {region.prefecture}
              </Link>
            ) : (
              <>{region.prefecture}</>
            );
          })()} - {spots.length}件の釣りスポット
        </p>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {areaNames.length > 0 && (
        <p className="mb-6 text-sm leading-relaxed">
          {region.areaName}を含む地域でまとめて見る：
          {areaNames.map((d, i) => (
            <span key={d.slug}>
              {i > 0 && "、"}
              <Link prefetch={false} href={`/area-guide/${d.slug}`} className="text-primary hover:underline">
                {areaDisplayName(d)}の釣り場
              </Link>
            </span>
          ))}
        </p>
      )}

      {/* Fish filter + Spots list (Client Component) */}
      <AreaSpotList
        spots={spots.map(toListSpot)}
        catchableFish={catchableFish}
        areaName={region.areaName}
      />

      {/* おすすめ装備（アフィリエイト）: スポット一覧を見終えた直後＝道具の必要性が最も高まる位置。 */}
      <SeasonalAffiliateSection
        products={affiliateProducts}
        seasonLabel={region.areaName}
        regionName=""
      />

      <InArticleAd />

      {/* よくある質問 */}
      <section className="mt-8 mb-8 sm:mt-10 sm:mb-10">
        <h2 className="mb-4 flex items-center gap-2 text-base font-bold sm:text-lg">
          <HelpCircle className="size-5 text-primary" />
          {region.areaName}の釣りに関するよくある質問
        </h2>
        <div className="space-y-3">
          {faqItems.map((item, idx) => (
            <Card key={idx} className="gap-0 py-0">
              <CardContent className="p-4 sm:p-5">
                <h3 className="mb-2 text-sm font-bold sm:text-base">
                  Q. {item.question}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  A. {item.answer}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <InArticleAd />

      {/* 市区町村の外の近くの釣り場（距離つき） */}
      {nearbyOutside.length > 0 && (
        <section className="mt-8 sm:mt-12">
          <h2 className="mb-1 text-base font-bold sm:text-lg">{region.areaName}の近くの釣り場（市区町村外）</h2>
          <p className="mb-3 text-xs text-muted-foreground sm:mb-4">
            {region.areaName}の釣り場の中心から直線{NEARBY_OUTSIDE_KM}km以内にある、ほかの市区町村の釣り場です（近い順）。
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyOutside.map((s) => (
              <SpotCard key={s.id} spot={toListSpot(s)} distance={s.distanceKm} />
            ))}
          </div>
          {nearestCity && (
            <p className="mt-3 text-right text-sm">
              <Link prefetch={false} href={`/fishing-spots/near/${nearestCity.slug}`} className="text-primary hover:underline">
                {nearestCity.name}から近い釣り場をもっと見る →
              </Link>
            </p>
          )}
        </section>
      )}

      {/* Same prefecture regions for internal linking */}
      {samePreRegions.length > 0 && (
        <section className="mt-8 sm:mt-12">
          <h2 className="mb-3 text-base font-bold sm:mb-4 sm:text-lg">
            {region.prefecture}の他のエリア
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {samePreRegions.map((r) => {
              const count = r.count;
              return (
                <Link prefetch={false} key={r.slug} href={`/area/${r.slug}`}>
                  <Card className="group h-full gap-0 py-0 transition-shadow hover:shadow-md">
                    <CardContent className="p-4">
                      <h3 className="text-sm font-semibold group-hover:text-primary sm:text-base">
                        <MapPin className="mr-1 inline size-4" />
                        {r.municipalityName}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {count}件のスポット
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 時期からの回遊導線 */}
      <section className="mt-8 sm:mt-12">
        <h2 className="mb-3 text-base font-bold sm:text-lg">時期から探す</h2>
        <div className="flex flex-wrap gap-3">
          <Link prefetch={false} href={`/monthly/${monthSlugs[currentMonth - 1]}`} className="rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted">
            {currentMonth}月に釣れる魚 →
          </Link>
          <Link prefetch={false} href="/catchable-now" className="rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted">
            今釣れる魚 →
          </Link>
          <Link prefetch={false} href="/fishing-calendar" className="rounded-full border px-4 py-2 text-sm transition-colors hover:bg-muted">
            釣りカレンダー →
          </Link>
        </div>
      </section>
    </div>
  );
}
