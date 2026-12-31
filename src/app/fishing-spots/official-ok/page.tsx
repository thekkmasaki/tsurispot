import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, ExternalLink, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { prefectures } from "@/lib/data/prefectures";
import {
  MODEL_PORTS,
  MODEL_PORTS_SOURCE_URL,
  OFFICIAL_OK_CATEGORY_LABELS,
  officialOkSpots,
  type OfficialOkCategory,
  type OfficialOkSpot,
} from "@/lib/data/official-ok-spots";
import { safeJsonLd } from "@/lib/safe-json-ld";

export const dynamic = "force-static";
export const revalidate = 604800;

const PAGE_URL = "https://tsurispot.com/fishing-spots/official-ok";

const total = officialOkSpots.length;
const suspendedCount = officialOkSpots.filter((s) => s.suspended).length;
const lastConfirmedAt = officialOkSpots.reduce((max, s) => (s.confirmedAt > max ? s.confirmedAt : max), "");

const prefGroups = prefectures
  .map((pref) => ({ pref, spots: officialOkSpots.filter((s) => s.prefecture === pref.name) }))
  .filter((g) => g.spots.length > 0);

const title = `公式に釣りができる海の釣り場 全国${total}か所【出典つき】`;
const description = `国・自治体・管理者が「釣りができる」と公式に書いている海の釣り場だけを、全国${total}か所、都道府県別にまとめました。使える時間・料金・予約の要否と、確認した公式ページへのリンクつき。どこなら釣っていいのか迷ったときに。`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: PAGE_URL, siteName: "ツリスポ" },
  alternates: { canonical: PAGE_URL },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsurispot.com" },
    { "@type": "ListItem", position: 2, name: "釣りスポット一覧", item: "https://tsurispot.com/spots" },
    { "@type": "ListItem", position: 3, name: "公式に釣りができる海の釣り場", item: PAGE_URL },
  ],
};

const faqs = [
  {
    q: "海で釣りをしていい場所はどう調べればいいですか？",
    a: "港や漁港の管理者（都道府県・市町村・港湾管理組合など）の公式ページで、釣りができる場所として案内されているかを見るのが確実です。このページでは、そう書かれている場所を公式ページへのリンクつきでまとめています。",
  },
  {
    q: "このページに載っていない場所は釣り禁止ですか？",
    a: "いいえ。載っていないのは、公式の案内を確認できていないという意味で、禁止という意味ではありません。現地の看板や、管理者・漁協の案内で確かめてください。",
  },
  {
    q: "釣り文化振興モデル港とは何ですか？",
    a: `釣りを生かした地域づくりに取り組む港として、国土交通省が指定している港です。全国に${MODEL_PORTS.length}港あります。指定された港でも、釣りができるのは決められた場所だけで、まだ開放が始まっていない港もあります。`,
  },
  {
    q: "載っている釣り場なら、いつ行っても釣りができますか？",
    a: "いいえ。開いている曜日や季節、時間が決まっている場所が多く、悪天候や工事で急に閉まることもあります。出かける前に、各釣り場の「公式ページ」で当日の状況を確認してください。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const CATEGORY_BADGE_CLASS: Record<OfficialOkCategory, string> = {
  "model-port": "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
  facility: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200",
  "managed-area": "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
};

const CATEGORY_DESCRIPTIONS: Record<OfficialOkCategory, string> = {
  "model-port": "国が指定した港の中で、釣りに開放されている場所",
  facility: "自治体・指定管理者・漁協などが運営する海釣り施設や海釣り公園",
  "managed-area": "港や公園の管理者が、区域や時間を決めて釣りを認めている場所",
};

function OfficialOkCard({ spot }: { spot: OfficialOkSpot }) {
  const conditions = [
    { label: "時間・期間", value: spot.hours },
    { label: "料金", value: spot.fee },
    { label: "予約", value: spot.reservation },
    { label: "対象・条件", value: spot.requirements },
  ].filter((c): c is { label: string; value: string } => Boolean(c.value));

  return (
    <Card className="h-full gap-0 py-0">
      <CardContent className="flex h-full flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <Badge className={CATEGORY_BADGE_CLASS[spot.category]}>{OFFICIAL_OK_CATEGORY_LABELS[spot.category]}</Badge>
          {spot.suspended && <Badge variant="destructive">休止中</Badge>}
        </div>
        <h3 className="font-semibold">
          {spot.slug ? (
            <Link prefetch={false} href={`/spots/${spot.slug}`} className="text-primary hover:underline">
              {spot.name}
            </Link>
          ) : (
            spot.name
          )}
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{spot.city}</p>
        {spot.suspended && (
          <p className="mt-2 text-sm font-medium text-red-700 dark:text-red-300">{spot.suspended}</p>
        )}
        <p className="mt-2 text-sm leading-relaxed">{spot.summary}</p>
        {conditions.length > 0 && (
          <dl className="mt-3 space-y-1 text-sm">
            {conditions.map((c) => (
              <div key={c.label} className="flex gap-2">
                <dt className="w-20 shrink-0 text-muted-foreground">{c.label}</dt>
                <dd>{c.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-auto space-y-1 pt-3 text-xs text-muted-foreground">
          {spot.sources.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-primary hover:underline"
            >
              公式ページ（{source.publisher}）
              <ExternalLink className="size-3 shrink-0" />
            </a>
          ))}
          <p>{spot.confirmedAt} 確認</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function OfficialOkPage() {
  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { label: "ホーム", href: "/" },
          { label: "釣りスポット", href: "/spots" },
          { label: "公式に釣りができる海の釣り場" },
        ]}
      />

      <div className="mb-6 sm:mb-8">
        <div className="flex items-center gap-2">
          <BadgeCheck className="size-5 shrink-0 text-primary sm:size-6" />
          <h1 className="text-xl font-bold sm:text-2xl md:text-3xl">公式に釣りができる海の釣り場</h1>
        </div>
        <p className="mt-3 text-base font-semibold sm:text-lg">
          公式に「釣りができる」と確認できた海の釣り場は、全国で{total}か所です。
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          国・自治体・港の管理者・施設の公式ページを1か所ずつ開いて、釣りができると書かれている場所だけを載せています
          （最終確認 {lastConfirmedAt}）。
          {suspendedCount > 0 && `このうち${suspendedCount}か所は、工事などで休止中です。`}
          開いている日や時間が決まっている場所が多いので、出かける前に公式ページを確認してください。
        </p>
      </div>

      <div className="mb-8 rounded-lg bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">
        <p className="mb-1 flex items-center gap-2 font-semibold">
          <Info className="size-4 shrink-0" />
          見るときの注意
        </p>
        <ul className="list-inside list-disc space-y-1">
          <li>ここに載っていない場所が、すべて釣り禁止というわけではありません。</li>
          <li>載っている港でも、釣りができるのは書かれている場所だけです。同じ港のほかの場所は禁止のことがあります。</li>
          <li>ルールは変わることがあります。現地の看板や係の人の案内を優先してください。</li>
        </ul>
      </div>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-bold sm:text-xl">3つの区分</h2>
        <ul className="space-y-2 text-sm">
          {(Object.keys(OFFICIAL_OK_CATEGORY_LABELS) as OfficialOkCategory[]).map((category) => (
            <li key={category} className="flex flex-wrap items-center gap-2">
              <Badge className={CATEGORY_BADGE_CLASS[category]}>{OFFICIAL_OK_CATEGORY_LABELS[category]}</Badge>
              <span>
                {CATEGORY_DESCRIPTIONS[category]}（{officialOkSpots.filter((s) => s.category === category).length}か所）
              </span>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="都道府県から選ぶ" className="mb-8">
        <h2 className="mb-3 text-lg font-bold sm:text-xl">都道府県から選ぶ</h2>
        <div className="flex flex-wrap gap-2">
          {prefGroups.map(({ pref, spots }) => (
            <a key={pref.slug} href={`#${pref.slug}`} className="rounded-full border px-3 py-1.5 text-sm hover:bg-muted">
              {pref.name}（{spots.length}）
            </a>
          ))}
        </div>
      </nav>

      {prefGroups.map(({ pref, spots }) => (
        <section key={pref.slug} id={pref.slug} className="mb-10 scroll-mt-20">
          <h2 className="mb-4 text-lg font-bold sm:text-xl">
            {pref.name}で公式に釣りができる場所（{spots.length}か所）
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {spots.map((spot) => (
              <OfficialOkCard key={`${spot.prefecture}-${spot.name}`} spot={spot} />
            ))}
          </div>
        </section>
      ))}

      <section className="mt-12">
        <h2 className="mb-3 text-lg font-bold sm:text-xl">釣り文化振興モデル港 {MODEL_PORTS.length}港の状況</h2>
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          国土交通省が指定している港の一覧です。指定されていても、釣りができる場所が決まっていない港や、開放の準備をしている港があります。
          <a
            href={MODEL_PORTS_SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 text-primary hover:underline"
          >
            国土交通省の一覧
            <ExternalLink className="size-3" />
          </a>
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-4 font-medium">港</th>
                <th className="py-2 pr-4 font-medium">都道府県</th>
                <th className="py-2 font-medium">釣りができる場所</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {MODEL_PORTS.map((port) => {
                const spots = officialOkSpots.filter((s) => s.modelPort === port.name);
                return (
                  <tr key={port.name}>
                    <td className="py-2 pr-4 whitespace-nowrap">{port.name}</td>
                    <td className="py-2 pr-4 whitespace-nowrap">{port.prefecture}</td>
                    <td className="py-2">{spots.length > 0 ? spots.map((s) => s.name).join("、") : port.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ section */}
      <section className="mt-12">
        <h2 className="mb-6 text-lg font-bold sm:text-xl">よくある質問</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-lg border p-4">
              <h3 className="mb-2 font-medium">{faq.q}</h3>
              <p className="text-sm text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related links */}
      <section className="mt-10 rounded-xl border bg-muted/30 p-6">
        <h2 className="mb-4 text-lg font-bold">関連ページ</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Link prefetch={false}
            href="/fishing-rules"
            className="rounded-lg border bg-white p-4 text-center transition-shadow hover:shadow-md"
          >
            <p className="font-semibold">釣りのルールとマナー</p>
            <p className="mt-1 text-xs text-muted-foreground">
              都道府県別の規制と釣り禁止の場所
            </p>
          </Link>
          <Link prefetch={false}
            href="/umigyo"
            className="rounded-lg border bg-white p-4 text-center transition-shadow hover:shadow-md"
          >
            <p className="font-semibold">海業の推進地区</p>
            <p className="mt-1 text-xs text-muted-foreground">
              漁港で釣りや観光を広げる取り組み
            </p>
          </Link>
          <Link prefetch={false}
            href="/fishing-spots/breakwater-beginner"
            className="rounded-lg border bg-white p-4 text-center transition-shadow hover:shadow-md"
          >
            <p className="font-semibold">初心者向けの堤防釣り場</p>
            <p className="mt-1 text-xs text-muted-foreground">
              足場のよい堤防・桟橋を紹介
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
