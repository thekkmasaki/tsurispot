import { Metadata } from "next";
import Link from "next/link";
import { Fish } from "lucide-react";
import { getFishSpeciesForList } from "@/lib/data";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { PageHeader } from "@/components/ui/page-header";
import { FishListClient } from "@/components/fish/fish-list-client";
import { InArticleAd, NativeAdBreak } from "@/components/ads/ad-unit";
import { safeJsonLd } from "@/lib/safe-json-ld";
import { getTitleYearJst } from "@/lib/seo/title-year";

// 2027年版: 中身は2026年12月に見直し済み。年号は日本時間で自動更新する。
// 完全静的ページ（STATIC_HTML_ROUTES / next.config の個別キャッシュ）のためビルド時に評価され、
// 元日以降の最初のデプロイで【2027年版】に切り替わる。
export function generateMetadata(): Metadata {
  const year = getTitleYearJst();
  return {
    title: `魚種図鑑100種以上｜${year}年最新の旬・釣り方・食べ方ガイド【初心者向け】`,
    description:
      `100種以上の海水魚・淡水魚・汽水魚を図鑑形式で収録。${year}年最新の旬カレンダー、初心者でもわかる釣り方・難易度・おすすめの食べ方を魚ごとに詳しく解説。アジ・サバ・カサゴ・シーバス・タチウオ・メバルなど人気ターゲットの仕掛けと旬がすぐ分かる。`,
    openGraph: {
      title: `魚種図鑑100種以上｜${year}年最新の旬・釣り方・食べ方ガイド`,
      description:
        `100種以上の海水魚・淡水魚・汽水魚を図鑑形式で紹介。${year}年最新の旬・難易度・おすすめ釣り方と食べ方まで網羅。`,
      type: "website",
      url: "https://tsurispot.com/fish",
      siteName: "ツリスポ",
      images: [{ url: "https://tsurispot.com/api/og?title=魚種図鑑｜釣りで狙える魚ガイド&emoji=🐟", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: "https://tsurispot.com/fish",
    },
  };
}

export default function FishListPage() {
  return <FishListContent />;
}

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
      name: "魚種図鑑",
      item: "https://tsurispot.com/fish",
    },
  ],
};

const fishDatasetJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "日本の釣り魚種データベース",
  description:
    "日本で釣れる海水魚・淡水魚の図鑑データベース。魚種ごとの旬の時期・釣り方・難易度・おすすめの食べ方・釣れるスポット情報を収録。",
  url: "https://tsurispot.com/fish",
  license: "https://tsurispot.com/terms",
  creator: {
    "@type": "Organization",
    name: "ツリスポ編集部",
    url: "https://tsurispot.com",
  },
  distribution: {
    "@type": "DataDownload",
    encodingFormat: "text/html",
    contentUrl: "https://tsurispot.com/fish",
  },
  spatialCoverage: {
    "@type": "Place",
    name: "Japan",
  },
  variableMeasured: [
    "魚種名",
    "分類（海水魚・淡水魚）",
    "ベストシーズン",
    "釣り方",
    "難易度",
    "食味評価",
  ],
  keywords: ["魚種図鑑", "釣り魚", "海水魚", "淡水魚", "日本", "旬の魚", "釣り方"],
};

function FishListContent() {
  const fishSpecies = getFishSpeciesForList();

  const fishItemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "魚種図鑑",
    numberOfItems: fishSpecies.length,
    itemListElement: fishSpecies.slice(0, 20).map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: f.name,
      url: `https://tsurispot.com/fish/${f.slug}`,
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(fishItemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(fishDatasetJsonLd) }}
      />
      {/* パンくず */}
      <Breadcrumb
        items={[
          { label: "ホーム", href: "/" },
          { label: "魚図鑑" },
        ]}
      />
      {/* ページヘッダー */}
      <PageHeader
        className="mb-8"
        icon={
          <div className="flex size-10 items-center justify-center rounded-lg bg-sky-100">
            <Fish className="size-5 text-sky-600" />
          </div>
        }
        title="魚種図鑑"
        lead={`釣りで狙える魚${fishSpecies.length}種を図鑑形式で紹介。名前・難易度・旬でかんたん絞り込み。`}
      />

      {/* 初心者向けメッセージ */}
      <div className="mb-6 rounded-xl bg-blue-50 p-4">
        <p className="text-sm text-blue-800">
          <span className="font-bold">🐟 初心者の方へ：</span>
          「初心者向け」フィルターで、最初に狙いやすい魚が見つかります。
          まずは<Link prefetch={false} href="/fish/aji" className="font-bold underline hover:text-blue-900">アジ</Link>や
          <Link prefetch={false} href="/fish/iwashi" className="font-bold underline hover:text-blue-900">イワシ</Link>から始めてみましょう！
        </p>
      </div>

      <InArticleAd className="mb-6" />

      {/* クライアントサイドのフィルター＋一覧 */}
      <FishListClient fishSpecies={fishSpecies} />

      <NativeAdBreak className="my-6" />

      <InArticleAd className="my-8" />
    </div>
  );
}
