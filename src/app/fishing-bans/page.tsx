import type { Metadata } from "next";
import Link from "next/link";
import { Ban, Download } from "lucide-react";
import { InArticleAd } from "@/components/ads/ad-unit";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import {
  bannedSpots,
  getLatestConfirmedAt,
  getPrefectureBanCounts,
  getRecentlyConfirmedBans,
  type BannedSpot,
} from "@/lib/data/national-bans";
import { safeJsonLd } from "@/lib/safe-json-ld";

export const dynamic = "force-static";

const PAGE_URL = "https://tsurispot.com/fishing-bans";
const RECENT_LIMIT = 30;

function jaDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}

const fullCount = bannedSpots.filter((s) => s.scope === "full").length;
const partialCount = bannedSpots.length - fullCount;
const unofficialCount = bannedSpots.filter((s) => s.unofficial).length;
const latest = getLatestConfirmedAt();

export function generateMetadata(): Metadata {
  const title = `全国の釣り禁止の場所一覧【${bannedSpots.length}か所】都道府県別・最近確認した順`;
  const description = `釣り禁止・立入禁止の情報がある釣り場を全国${bannedSpots.length}か所まとめました（全面禁止${fullCount}、一部禁止${partialCount}）。都道府県別の件数と、最近確認した場所が分かります。各ページで禁止の範囲と出典を確認できます。`;
  return {
    title,
    description,
    openGraph: { title, description, type: "article", url: PAGE_URL, siteName: "ツリスポ" },
    alternates: { canonical: PAGE_URL },
  };
}

function BanItem({ spot, showPref }: { spot: BannedSpot; showPref?: boolean }) {
  return (
    <li className="py-2">
      <Link prefetch={false} href={`/spots/${spot.slug}`} className="font-medium text-primary underline-offset-2 hover:underline">
        {spot.name}
      </Link>
      <span className={`ml-2 inline-block text-xs ${spot.scope === "full" ? "font-bold text-destructive" : "text-amber-700"}`}>{spot.label}</span>
      <span className="mt-0.5 flex flex-wrap gap-x-2 text-xs text-muted-foreground">
        <span>
          {showPref ? `${spot.prefecture}・` : ""}
          {spot.areaName}
        </span>
        {showPref && <span className="whitespace-nowrap">確認 {jaDate(spot.confirmedAt)}</span>}
      </span>
    </li>
  );
}

export default function FishingBansPage() {
  const counts = getPrefectureBanCounts();
  const recent = getRecentlyConfirmedBans(RECENT_LIMIT);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsurispot.com" },
        { "@type": "ListItem", position: 2, name: "釣りのルールとマナー", item: "https://tsurispot.com/fishing-rules" },
        { "@type": "ListItem", position: 3, name: "全国の釣り禁止の場所", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "ツリスポ 都道府県別の釣り禁止の件数",
      description: `ツリスポに掲載している釣り場のうち、釣り禁止・立入禁止の情報がある場所を都道府県別に数えたもの（全国${bannedSpots.length}か所）。`,
      url: PAGE_URL,
      dateModified: latest,
      isAccessibleForFree: true,
      spatialCoverage: "日本",
      creator: { "@type": "Organization", name: "ツリスポ", url: "https://tsurispot.com" },
      distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${PAGE_URL}/data.csv` }],
    },
  ];

  return (
    <div className="container mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <Breadcrumb
        items={[
          { label: "ホーム", href: "/" },
          { label: "ルール・マナー", href: "/fishing-rules" },
          { label: "全国の釣り禁止の場所" },
        ]}
      />

      <h1 className="flex items-center gap-2 text-xl font-bold sm:text-3xl">
        <Ban className="size-6 shrink-0 text-red-500" aria-hidden="true" />
        全国の釣り禁止の場所
      </h1>
      <p className="mt-3 text-sm leading-relaxed sm:text-base">
        ツリスポには、釣り禁止・立入禁止の情報がある釣り場が全国で<strong>{bannedSpots.length}か所</strong>登録されています。
        全面禁止が{fullCount}か所、一部の区域や条件つきの禁止が{partialCount}か所です。
        {jaDate(latest)}までに確認した内容です。
      </p>
      <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm leading-relaxed text-amber-900">
        ここに載っていない場所でも、釣りができるとは限りません。まだ確認できていない禁止もあります。
        このうち{unofficialCount}か所は、管理者の公式の公表を確認できていない情報です。現地の看板と案内を必ず優先してください。
      </p>

      <section className="mt-8">
        <h2 className="text-lg font-bold sm:text-xl">最近確認した場所（新しい順）</h2>
        <p className="mt-1 text-xs text-muted-foreground">確認した日の順です。禁止が始まった日ではありません。</p>
        <ul className="mt-2 divide-y text-sm">
          {recent.map((s) => (
            <BanItem key={s.slug} spot={s} showPref />
          ))}
        </ul>
      </section>

      <InArticleAd className="my-6" />

      <section className="mt-8">
        <h2 className="text-lg font-bold sm:text-xl">都道府県別の件数</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border">
          <table className="w-full text-sm">
            <caption className="sr-only">都道府県別の釣り禁止の件数</caption>
            <thead className="bg-muted/40 text-left">
              <tr>
                <th scope="col" className="px-3 py-2 font-medium">都道府県</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">全面禁止</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">一部禁止</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">掲載数</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {counts.map((c) => (
                <tr key={c.slug}>
                  <th scope="row" className="px-3 py-2 text-left font-medium">
                    <Link prefetch={false} href={`/fishing-rules/${c.slug}`} className="text-primary underline-offset-2 hover:underline">
                      {c.name}
                    </Link>
                  </th>
                  <td className="px-3 py-2 text-right tabular-nums">{c.full}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{c.partial}</td>
                  <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">{c.spots}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          「掲載数」は、ツリスポに載せている釣り場の数です。件数が多い県は禁止が多い県とは限りません。確認が進んでいる県ほど多くなります。0の県も、禁止がないという意味ではありません。
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold sm:text-xl">都道府県別の一覧</h2>
        <div className="mt-3 space-y-2">
          {counts
            .filter((c) => c.full + c.partial > 0)
            .map((c) => (
              <details key={c.slug} className="rounded-xl border px-4 py-2">
                <summary className="min-h-[36px] cursor-pointer py-1.5 text-sm font-semibold">
                  {c.name}（{c.full + c.partial}か所）
                </summary>
                <ul className="divide-y text-sm">
                  {bannedSpots
                    .filter((s) => s.prefecture === c.name)
                    .sort((a, b) => Number(b.scope === "full") - Number(a.scope === "full") || a.name.localeCompare(b.name, "ja"))
                    .map((s) => (
                      <BanItem key={s.slug} spot={s} />
                    ))}
                </ul>
              </details>
            ))}
        </div>
      </section>

      <section className="mt-8 rounded-xl bg-muted p-4 text-sm leading-relaxed sm:p-5">
        <h2 className="text-base font-bold">数字を引用するとき</h2>
        <p className="mt-2">
          記事や調査に使うときは、「ツリスポ調べ（{jaDate(latest)}時点）」と書き、このページへリンクしてください。
          全国の禁止の数そのものではなく、ツリスポに掲載していて確認できた場所の数です。
        </p>
        <a
          href="/fishing-bans/data.csv"
          className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border bg-background px-4 font-medium hover:bg-background/70"
        >
          <Download className="size-4" aria-hidden="true" />
          都道府県別の件数（CSV）
        </a>
      </section>
    </div>
  );
}
