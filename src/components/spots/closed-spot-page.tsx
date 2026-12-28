import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, MapPin, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { getPrefectureByName } from "@/lib/data/prefectures";
import { recommendableSpots } from "@/lib/data/spots";
import { haversineKm } from "@/lib/geo/distance";
import { facilityLabel } from "@/lib/managed-pond";
import type { FishingSpot, SpotClosure } from "@/types";

type ClosedSpot = FishingSpot & { closure: SpotClosure };

const ALTERNATIVE_LIMIT = 5;

/** "2026-12-31" → "2026年12月31日" */
function formatYmd(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}

function hostOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

/** 近い順の代わりの施設。釣り堀が閉まったなら釣り堀、管理釣り場なら管理釣り場を案内する */
export function closedSpotAlternatives(spot: FishingSpot): { spot: FishingSpot; distanceKm: number }[] {
  return recommendableSpots
    .filter((s) => Boolean(s.isManagedPond) === Boolean(spot.isManagedPond))
    .filter((s) => !spot.isManagedPond || facilityLabel(s) === facilityLabel(spot))
    .map((s) => ({ spot: s, distanceKm: haversineKm(spot.latitude, spot.longitude, s.latitude, s.longitude) }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, ALTERNATIVE_LIMIT);
}

// 閉店日の前でも後でも正しく読める書き方にする（ページは最大7日キャッシュされ、日付をまたいでも作り直されない）
export function buildClosedSpotMetadata(spot: ClosedSpot): Metadata {
  const day = formatYmd(spot.closure.closedOn);
  const title = `${spot.name}（${spot.region.prefecture}）は${day}で閉店`;
  const label = spot.isManagedPond ? facilityLabel(spot) : "釣り場";
  const description = `${spot.name}（${spot.address}）は、${day}で閉店です。閉店の根拠と、近くで釣りができる${label}を案内しています。`;
  const url = `https://tsurispot.com/spots/${spot.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, type: "article", url, siteName: "ツリスポ" },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** 閉店した施設の個別ページ。料金・釣れる魚・行き方など、行けるように見える情報は出さない */
export function ClosedSpotPage({ spot }: { spot: ClosedSpot }) {
  const { closure } = spot;
  const pref = getPrefectureByName(spot.region.prefecture);
  const label = spot.isManagedPond ? facilityLabel(spot) : "釣り場";
  const alternatives = closedSpotAlternatives(spot);

  return (
    <div className="container mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumb
        items={[
          { label: "ホーム", href: "/" },
          { label: "釣りスポット", href: "/spots" },
          ...(pref ? [{ label: pref.name, href: `/prefecture/${pref.slug}` }] : []),
          { label: spot.name },
        ]}
      />

      <h1 className="font-display text-xl font-bold leading-tight text-pretty sm:text-2xl">{spot.name}</h1>
      <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
        <MapPin className="size-4" aria-hidden="true" />
        {spot.address}
      </p>

      <Card className="mt-4 border-2 border-red-300 bg-red-50 py-0">
        <CardContent className="p-4 sm:p-5">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Store className="size-5 shrink-0 text-red-600" aria-hidden="true" />
            <Badge variant="danger" className="text-xs">閉店</Badge>
            <span className="text-xs text-red-700/80">{formatYmd(closure.confirmedAt)}時点の情報</span>
          </div>
          <h2 className="text-base font-bold text-red-900 sm:text-lg">
            {spot.name}は{formatYmd(closure.closedOn)}で閉店です
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-red-800">{closure.note}</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-red-700">
            <span className="font-medium">出典:</span>
            {closure.sourceUrls.map((url) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-red-900"
              >
                {hostOf(url)}
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            ))}
          </p>
        </CardContent>
      </Card>

      {alternatives.length > 0 && (
        <section className="mt-6">
          <h2 className="text-base font-bold sm:text-lg">近くの{label}</h2>
          <ul className="mt-2 divide-y rounded-lg border">
            {alternatives.map(({ spot: s, distanceKm }) => (
              <li key={s.slug}>
                <Link
                  prefetch={false}
                  href={`/spots/${s.slug}`}
                  className="flex min-h-[44px] items-center justify-between gap-3 px-3 py-2 text-sm hover:bg-muted/50"
                >
                  <span className="font-medium">{s.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">直線で約{Math.max(1, Math.round(distanceKm))}km</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">営業時間や定休日は変わることがあります。出かける前に各施設へ確認してください。</p>
        </section>
      )}
    </div>
  );
}
