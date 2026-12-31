import type { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import { Ban, ChevronRight, Fish, HelpCircle, List, MapPin, Scale, Target } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { InArticleAd } from "@/components/ads/ad-unit";
import { SeasonalAffiliateSection } from "@/components/seasonal-affiliate-section";
import { getRelevantAffiliateProducts } from "@/lib/data/affiliate-products";
import { AREA_NAME_DEFS } from "@/lib/data/area-name-defs";
import {
  areaDisplayName,
  getAreaChildren,
  getAreaPicks,
  getAreaRegion,
  getExtraPrefectureRegions,
  getHubOverlaps,
  getNearbyAreas,
  getParentAreas,
  summarizeForHub,
  terrainLabel,
  type AreaRegion,
} from "@/lib/data/area-regions";
import { getPrefectureByName } from "@/lib/data/prefectures";
import { composeMetaDescription, joinNames } from "@/lib/seo/meta-description";
import { getSpotRestrictionSummary, sourceHostOf } from "@/lib/spot-restrictions";
import { safeJsonLd } from "@/lib/safe-json-ld";
import type { FishingSpot } from "@/types";

// 「湘南」「房総」「伊豆」など、市町村をまたぐ地域の呼び名のまとめページ。
// 範囲の定義は src/lib/data/area-name-defs.ts、釣り場の振り分けと集計は src/lib/data/area-regions.ts。
// 県ページ（県全体）・市区町村ページ（/area）と役割を分けるため、ここでは
// 「市町ごとのちがい」「目的別の選び方」「釣り禁止・制限の場所」を主役にする。

type PageProps = { params: Promise<{ slug: string }> };

const SITE = "https://tsurispot.com";
/** 市町ごとの一覧に出す件数。残りは市区町村ページへ送る */
const LIST_PER_MUNICIPALITY = 12;
const RESTRICTED_LIMIT = 40;
const OTHERS_LIMIT = 12;
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

// dynamicParams=false は Next.js 16 で NoFallbackError を多発させるため撤廃。未知 slug は下記で親へ 301。
export function generateStaticParams() {
  return AREA_NAME_DEFS.map((d) => ({ slug: d.slug }));
}

function placeWord(r: AreaRegion): string {
  return r.def.kind === "lake" ? "釣り場" : "海の釣り場";
}

function pageTitle(r: AreaRegion): string {
  const name = areaDisplayName(r.def);
  if (r.def.kind === "hub") {
    const names = getAreaChildren(r.def).map((c) => c.def.name);
    const list = names.length > 3 ? `${names.slice(0, 3).join("・")}など` : names.join("・");
    return `${name}の釣り場${r.spots.length}か所｜${list}のちがいと選び方`;
  }
  return `${name}の釣り場${r.spots.length}か所【市町村別の一覧】釣れる魚・釣り禁止の場所`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const r = getAreaRegion(slug);
  if (!r) return {};
  const name = areaDisplayName(r.def);
  const title = pageTitle(r);
  const fish = r.fishCalendar.map((f) => f.name);
  const places =
    r.def.kind === "hub"
      ? getAreaChildren(r.def).map((c) => c.def.name)
      : r.municipalities.map((m) => m.name);
  const description = composeMetaDescription(
    [
      `${name}の釣り場${r.spots.length}か所を、${joinNames(places, 4)}${places.length > 4 ? "など" : ""}に分けて比べられます。`,
      fish.length > 0 ? `釣れる魚は${joinNames(fish, 4)}など。` : false,
      r.restricted.length > 0 ? `釣り禁止や制限のある${r.restricted.length}か所も理由つきで掲載。` : false,
      `家族向け、駅から歩ける場所など目的別の選び方と、魚の時期の表もあります。`,
    ],
    { fallbackTail: [`駐車場やトイレの有無も確かめられます。`, `出かける前の釣り場選びにご利用ください。`] },
  );
  const url = `${SITE}/area-guide/${slug}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url,
      siteName: "ツリスポ",
      images: [
        {
          url: `${SITE}/api/og?title=${encodeURIComponent(`${name}の釣り場`)}&emoji=%F0%9F%93%8D`,
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: { canonical: url },
  };
}

function SectionTitle({ id, icon, children }: { id: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-2 flex scroll-mt-20 items-center gap-2 text-lg font-bold sm:text-xl">
      <span className="text-primary">{icon}</span>
      {children}
    </h2>
  );
}

function RestrictionBadge({ spot }: { spot: FishingSpot }) {
  const summary = getSpotRestrictionSummary(spot);
  if (!summary) return null;
  return (
    <Badge variant="outline" className="shrink border-amber-300 bg-amber-50 text-left text-[11px] whitespace-normal text-amber-900">
      {summary.label}
    </Badge>
  );
}

function SpotRow({ spot, reason }: { spot: FishingSpot; reason?: string }) {
  const fish = [...new Set(spot.catchableFish.map((cf) => cf.fish.name))].slice(0, 3).join("・");
  const facilities = [spot.hasParking && "駐車場", spot.hasToilet && "トイレ"].filter(Boolean).join("・");
  return (
    <li>
      <Link prefetch={false} href={`/spots/${spot.slug}`} className="block px-4 py-3 hover:bg-muted/50">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium">{spot.name}</span>
          <span className="text-xs text-muted-foreground">{terrainLabel(spot)}</span>
          <RestrictionBadge spot={spot} />
        </span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          {reason ?? [fish, facilities].filter(Boolean).join("／")}
        </span>
      </Link>
    </li>
  );
}

function CompareRow({
  name,
  href,
  count,
  terrain,
  topFish,
  easyCount,
  restrictedCount,
  text,
}: {
  name: string;
  href: string | null;
  count: number;
  terrain: string;
  topFish: string[];
  easyCount: number;
  restrictedCount: number;
  text?: string;
}) {
  return (
    <tr className="border-b align-top last:border-0">
      <th scope="row" className="min-w-28 px-3 py-3 text-left font-medium">
        {href ? (
          <Link prefetch={false} href={href} className="text-primary hover:underline">
            {name}
          </Link>
        ) : (
          name
        )}
        <span className="block text-xs font-normal text-muted-foreground">{count}か所</span>
        {/* スマホでは右端の「制限」まで1画面に収めるため、海の様子と種類を名前の下に出す */}
        <span className="mt-1 block text-xs leading-relaxed font-normal text-muted-foreground sm:hidden">
          {text && <span className="block">{text}</span>}
          {terrain}
        </span>
      </th>
      <td className="hidden min-w-40 px-3 py-3 text-xs leading-relaxed sm:table-cell sm:text-sm">
        {text && <span className="mb-1 block">{text}</span>}
        <span className={text ? "text-muted-foreground" : undefined}>{terrain}</span>
      </td>
      <td className="min-w-20 px-3 py-3 text-xs sm:min-w-32 sm:text-sm">{topFish.join("・")}</td>
      <td className="px-3 py-3 text-right tabular-nums">{easyCount}</td>
      <td className="px-3 py-3 text-right tabular-nums">{restrictedCount}</td>
    </tr>
  );
}

export default async function AreaGuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const r = getAreaRegion(slug);
  if (!r) permanentRedirect("/area-guide");

  const { def, spots, restricted, fishCalendar } = r;
  const name = areaDisplayName(def);
  const isHub = def.kind === "hub";
  const children = getAreaChildren(def);
  const extras = getExtraPrefectureRegions(def);
  const overlaps = getHubOverlaps(def);
  const picks = getAreaPicks(r);
  const parents = getParentAreas(slug);
  const nearby = getNearbyAreas(slug);
  const url = `${SITE}/area-guide/${slug}`;
  const topFish = fishCalendar.slice(0, 3).map((f) => f.name);
  const easyTotal = summarizeForHub(r).easyCount;
  const easyPick = picks.find((p) => p.key === "easy");

  const affiliateProducts = getRelevantAffiliateProducts(
    [...new Set(spots.flatMap((s) => s.catchableFish.map((cf) => cf.method)))].slice(0, 8),
    new Date().getMonth() + 1,
    3,
    false,
    r.prefectures[0],
    topFish,
  );

  const countSentence = isHub
    ? `${def.name}を${children.length + extras.length}地域に分け、釣りができる${placeWord(r)}を合わせて${spots.length}か所載せています。`
    : `ツリスポには、${def.name}で釣りができる${placeWord(r)}を${spots.length}か所載せています。`;
  const banSentence =
    r.bannedCount > 0
      ? `全面釣り禁止の${r.bannedCount}か所はこの数に入れず、下の「釣り禁止・制限のある場所」に分けました。`
      : "";

  const faqItems = [
    {
      question: `${def.name}はどこからどこまでですか？`,
      answer: `${def.range}${def.note ?? ""}この範囲で、釣り場を${spots.length}か所載せています。`,
    },
    {
      question: `${def.name}で釣れる魚は何ですか？`,
      answer: `掲載している${spots.length}か所のうち、釣れる魚に多く挙がっているのは${fishCalendar
        .slice(0, 5)
        .map((f) => `${f.name}（${f.spotCount}か所）`)
        .join("、")}です。釣れる魚の種類が多いのは${r.bestMonths}です。`,
    },
    ...(easyPick
      ? [
          {
            question: `${def.name}で初心者や家族連れに向く釣り場はどこですか？`,
            answer: `初心者向けで駐車場とトイレの両方がある釣り場は${easyTotal}か所あります。たとえば${easyPick.items
              .slice(0, 3)
              .map((i) => i.spot.name)
              .join("、")}です。`,
          },
        ]
      : []),
    {
      question: `${def.name}に釣り禁止の場所はありますか？`,
      answer:
        restricted.length > 0
          ? `ツリスポで確認できた範囲では、釣り禁止や制限のある場所が${restricted.length}か所あります${
              r.bannedCount > 0 ? `（うち全面禁止${r.bannedCount}か所）` : ""
            }。ほかにも禁止の場所があるかもしれないので、現地の看板と管理者の案内を確かめてください。`
          : `ツリスポには${def.name}の釣り禁止の登録がまだありません。禁止がないという意味ではないので、現地の看板と管理者の案内を確かめてください。`,
    },
  ];

  const breadcrumb = [
    { label: "ホーム", href: "/" },
    { label: "地域の呼び名", href: "/area-guide" },
    ...(parents[0] ? [{ label: areaDisplayName(parents[0]), href: `/area-guide/${parents[0].slug}` }] : []),
    { label: name },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumb.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.label,
        item: "href" in b && b.href ? `${SITE}${b.href === "/" ? "" : b.href}` : url,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${name}の釣り場`,
      numberOfItems: spots.length,
      itemListElement: spots.slice(0, 30).map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        url: `${SITE}/spots/${s.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  const toc = [
    { id: "compare", label: isHub ? "地域でくらべる" : "市町村でくらべる" },
    ...(picks.length > 0 ? [{ id: "pick", label: "目的で選ぶ" }] : []),
    { id: "season", label: "釣れる魚と時期" },
    { id: "ban", label: "釣り禁止・制限" },
    ...(isHub ? [] : [{ id: "list", label: "釣り場一覧" }]),
  ];

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <Breadcrumb items={breadcrumb} />

      <header className="mb-8">
        <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl md:text-3xl">
          <MapPin className="size-5 shrink-0 text-primary sm:size-6" />
          {name}の釣り場
        </h1>
        <div className="mt-3 max-w-3xl space-y-4 text-sm leading-relaxed sm:text-base">
          <p>
            {countSentence}
            {topFish.length > 0 && `釣れる魚は${topFish.join("・")}が多く、種類がそろうのは${r.bestMonths}です。`}
            {banSentence}
          </p>
          <dl className="space-y-3 rounded-lg border p-4 text-sm">
            <div>
              <dt className="font-bold">範囲</dt>
              <dd>
                {def.range}
                {def.note && <span className="mt-1 block text-xs text-muted-foreground">{def.note}</span>}
              </dd>
            </div>
            {def.facts.length > 0 && (
              <div>
                <dt className="font-bold">{def.kind === "lake" ? "湖の様子" : "海の様子"}</dt>
                <dd>
                  {def.facts.map((f) => (
                    <span key={f.text} className="block">
                      {f.text}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            <div className="text-xs text-muted-foreground">
              <dt className="inline">範囲の参考: </dt>
              <dd className="inline">
                <a href={def.source.url} rel="noopener nofollow" target="_blank" className="underline">
                  {def.source.title}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <nav aria-label="ページ内の目次" className="mt-4 flex flex-wrap gap-2">
          {toc.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="rounded-full border px-3 py-1.5 text-sm hover:bg-muted">
              {t.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="space-y-12">
        <section>
          <SectionTitle id="compare" icon={<Scale className="size-5" />}>
            {isHub ? `${def.name}を地域でくらべる` : `${def.name}を市町村でくらべる`}
          </SectionTitle>
          <p className="mb-3 text-sm text-muted-foreground">
            「家族向け」は初心者向けで駐車場とトイレの両方がある釣り場、「制限」は釣り禁止の区域や釣り方の決まりが登録されている釣り場の数です。
          </p>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">{isHub ? "地域" : "市町村"}</th>
                  <th className="hidden px-3 py-2 text-left font-medium sm:table-cell">
                    {isHub ? "海の様子と釣り場" : "釣り場の種類"}
                  </th>
                  <th className="px-3 py-2 text-left font-medium">多い魚</th>
                  <th className="px-3 py-2 text-right font-medium whitespace-nowrap">家族向け</th>
                  <th className="px-3 py-2 text-right font-medium whitespace-nowrap">制限</th>
                </tr>
              </thead>
              <tbody>
                {extras.map(({ prefecture, region }) => (
                  <CompareRow
                    key={prefecture}
                    name={prefecture}
                    href={`/prefecture/${getPrefectureByName(prefecture)?.slug}`}
                    count={region.spots.length}
                    {...summarizeForHub(region)}
                  />
                ))}
                {isHub
                  ? children.map((c) => (
                      <CompareRow
                        key={c.def.slug}
                        name={areaDisplayName(c.def)}
                        href={`/area-guide/${c.def.slug}`}
                        count={c.spots.length}
                        text={c.def.facts[0]?.text}
                        {...summarizeForHub(c)}
                      />
                    ))
                  : r.municipalities.map((m) => (
                      <CompareRow
                        key={`${m.prefecture}${m.name}`}
                        name={m.name}
                        href={m.areaSlug ? `/area/${m.areaSlug}` : null}
                        count={m.spots.length}
                        terrain={m.terrain}
                        topFish={m.topFish}
                        easyCount={m.easyCount}
                        restrictedCount={m.restrictedCount}
                      />
                    ))}
              </tbody>
            </table>
          </div>
          {overlaps.length > 0 && (
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              2つの地域に入る釣り場があります（
              {overlaps.map((o) => `${o.names.join("と")}に${o.count}か所`).join("、")}
              ）。両方の行で数えているので、表の数を足すと全体の{spots.length}か所より多くなります。
            </p>
          )}
        </section>

        {picks.length > 0 && (
          <section>
            <SectionTitle id="pick" icon={<Target className="size-5" />}>
              目的で選ぶ
            </SectionTitle>
            <p className="mb-4 text-sm text-muted-foreground">
              一部でも釣り禁止の区域がある場所は、ここには入れていません。
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {picks.map((p) => (
                <Card key={p.key} className="gap-0 overflow-hidden py-0">
                  <CardContent className="p-0">
                    <div className="border-b bg-muted/30 px-4 py-3">
                      <h3 className="font-bold">{p.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{p.lead}</p>
                    </div>
                    <ul className="divide-y">
                      {p.items.map((i) => (
                        <SpotRow key={i.spot.slug} spot={i.spot} reason={i.reason} />
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        <InArticleAd />

        <section>
          <SectionTitle id="season" icon={<Fish className="size-5" />}>
            {def.name}で釣れる魚と時期
          </SectionTitle>
          <p className="mb-3 text-sm text-muted-foreground">
            数字は、その月に釣れると載せている釣り場の数です。色が濃いほど選べる釣り場が多い月です。
          </p>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-center text-xs">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">魚</th>
                  {MONTHS.map((m) => (
                    <th key={m} className="min-w-8 py-2 font-medium">
                      {m}月
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fishCalendar.map((f) => (
                  <tr key={f.slug} className="border-t">
                    <th scope="row" className="px-3 py-2 text-left font-medium whitespace-nowrap">
                      <Link prefetch={false} href={`/fish/${f.slug}`} className="text-primary hover:underline">
                        {f.name}
                      </Link>
                    </th>
                    {f.months.map((n, i) => (
                      <td
                        key={i}
                        className={`py-2 tabular-nums ${
                          n === 0
                            ? "text-muted-foreground/40"
                            : n >= f.spotCount * 0.7
                              ? "bg-primary/30 font-medium"
                              : n >= f.spotCount * 0.3
                                ? "bg-primary/15"
                                : ""
                        }`}
                      >
                        {n || "-"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <SectionTitle id="ban" icon={<Ban className="size-5" />}>
            {def.name}の釣り禁止・制限のある場所
          </SectionTitle>
          <p className="mb-3 text-sm text-muted-foreground">
            {restricted.length > 0
              ? "ここに無い場所も、釣りができると保証するものではありません。現地の看板と管理者の案内を優先してください。"
              : "釣り禁止や制限の登録はまだありません。禁止がないという意味ではないので、現地の看板と管理者の案内を確かめてください。"}
          </p>
          {isHub && restricted.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {children
                .filter((c) => c.restricted.length > 0)
                .map((c) => (
                  <li key={c.def.slug}>
                    <Link
                      prefetch={false}
                      href={`/area-guide/${c.def.slug}#ban`}
                      className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm hover:bg-muted"
                    >
                      {c.def.name}
                      <span className="text-xs text-muted-foreground">{c.restricted.length}か所</span>
                      <ChevronRight className="size-3.5" />
                    </Link>
                  </li>
                ))}
              {extras
                .filter((e) => e.region.restricted.length > 0)
                .map((e) => (
                  <li key={e.prefecture}>
                    <Link
                      prefetch={false}
                      href={`/fishing-rules/${getPrefectureByName(e.prefecture)?.slug}`}
                      className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm hover:bg-muted"
                    >
                      {e.prefecture}
                      <span className="text-xs text-muted-foreground">{e.region.restricted.length}か所</span>
                      <ChevronRight className="size-3.5" />
                    </Link>
                  </li>
                ))}
            </ul>
          ) : (
            restricted.length > 0 && (
              <ul className="divide-y rounded-lg border">
                {restricted.slice(0, RESTRICTED_LIMIT).map(({ spot, summary }) => (
                  <li key={spot.slug} className="px-4 py-3">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Link
                        prefetch={false}
                        href={`/spots/${spot.slug}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {spot.name}
                      </Link>
                      <Badge
                        variant="outline"
                        className={
                          summary.level === "ban-full"
                            ? "shrink border-red-300 bg-red-50 text-left text-[11px] whitespace-normal text-red-800"
                            : "shrink border-amber-300 bg-amber-50 text-left text-[11px] whitespace-normal text-amber-900"
                        }
                      >
                        {summary.label}
                      </Badge>
                    </span>
                    {summary.detail && (
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{summary.detail}</p>
                    )}
                    {summary.sourceUrls[0] && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        出典: {sourceHostOf(summary.sourceUrls[0])}
                        {summary.confirmedAt && `（${summary.confirmedAt} 確認）`}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )
          )}
          {!isHub && restricted.length > RESTRICTED_LIMIT && (
            <p className="mt-2 text-xs text-muted-foreground">
              ほか{restricted.length - RESTRICTED_LIMIT}か所は、各釣り場のページと県別の釣りルールに載せています。
            </p>
          )}
        </section>

        {!isHub && (
          <section>
            <SectionTitle id="list" icon={<List className="size-5" />}>
              {def.name}の釣り場一覧
            </SectionTitle>
            <div className="space-y-6">
              {r.municipalities.map((m) => (
                <div key={`${m.prefecture}${m.name}`}>
                  <h3 className="mb-2 font-bold">
                    {m.name}
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      {m.prefecture}・{m.spots.length}か所
                    </span>
                  </h3>
                  <ul className="divide-y rounded-lg border">
                    {m.spots.slice(0, LIST_PER_MUNICIPALITY).map((s) => (
                      <SpotRow key={s.slug} spot={s} />
                    ))}
                  </ul>
                  {m.spots.length > LIST_PER_MUNICIPALITY && (
                    <p className="mt-2 text-right text-sm">
                      <Link
                        prefetch={false}
                        href={m.areaSlug ? `/area/${m.areaSlug}` : `/prefecture/${getPrefectureByName(m.prefecture)?.slug}/all`}
                        className="text-primary hover:underline"
                      >
                        {m.name}の残り{m.spots.length - LIST_PER_MUNICIPALITY}か所を見る →
                      </Link>
                    </p>
                  )}
                </div>
              ))}
            </div>
            {r.others.length > 0 && (
              <div className="mt-8">
                <h3 className="mb-2 font-bold">
                  {def.kind === "lake" ? "近くの管理釣り場・釣り堀" : "川・池・管理釣り場"}
                  <span className="ml-2 text-xs font-normal text-muted-foreground">{r.others.length}か所</span>
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {r.others.slice(0, OTHERS_LIMIT).map((s) => (
                    <li key={s.slug}>
                      <Link
                        prefetch={false}
                        href={`/spots/${s.slug}`}
                        className="inline-block rounded-full border px-3 py-1.5 text-sm hover:bg-muted"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        <SeasonalAffiliateSection products={affiliateProducts} seasonLabel={def.name} regionName="" />

        <section>
          <SectionTitle id="faq" icon={<HelpCircle className="size-5" />}>
            {def.name}の釣りでよくある質問
          </SectionTitle>
          <div className="space-y-3">
            {faqItems.map((f) => (
              <Card key={f.question} className="gap-0 py-0">
                <CardContent className="p-4 sm:p-5">
                  <h3 className="mb-2 text-sm font-bold sm:text-base">Q. {f.question}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">A. {f.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="rounded-xl border bg-muted/30 p-4 sm:p-6">
          <h2 className="mb-3 text-base font-bold sm:text-lg">近くの地域から探す</h2>
          <div className="flex flex-wrap gap-2">
            {[...parents, ...nearby].map((d) => (
              <Link
                prefetch={false}
                key={d.slug}
                href={`/area-guide/${d.slug}`}
                className="rounded-full border bg-background px-3 py-1.5 text-sm hover:bg-muted"
              >
                {areaDisplayName(d)}の釣り場
              </Link>
            ))}
            {r.prefectures.map((prefName) => {
              const pref = getPrefectureByName(prefName);
              return pref ? (
                <Link
                  prefetch={false}
                  key={pref.slug}
                  href={`/prefecture/${pref.slug}`}
                  className="rounded-full border bg-background px-3 py-1.5 text-sm hover:bg-muted"
                >
                  {prefName}の釣り場
                </Link>
              ) : null;
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
