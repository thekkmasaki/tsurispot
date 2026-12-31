import type { Metadata } from "next";
import Link from "next/link";
import { Wind } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { prefectures, regionGroupOrder } from "@/lib/data/prefectures";
import { safeJsonLd } from "@/lib/safe-json-ld";
import { WIND_FORECAST_CREDIT } from "@/lib/weather/wind-forecast";
import { getWindShelterCounts } from "@/lib/wind-shelter-spots";
import { WindShelterClient, type PrefectureOption } from "./wind-shelter-client";

export const dynamic = "force-static";
export const revalidate = 604800;

const PAGE_URL = "https://tsurispot.com/fishing-spots/wind-shelter";
const TITLE = "今日の風を避けやすい釣り場｜風向きと地形から県別に探す";
const DESCRIPTION =
  "気象庁の風の予報文と、国土地理院の標高から計算した地形の向きを並べて、山や崖で風が当たりにくい海の釣り場を都道府県別に探せます。釣り禁止の場所と、強い風やしけの予報の地域は候補から外しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", url: PAGE_URL, siteName: "ツリスポ" },
  alternates: { canonical: PAGE_URL },
};

export default function WindShelterPage() {
  const counts = getWindShelterCounts();
  const options: PrefectureOption[] = regionGroupOrder.flatMap((region) =>
    prefectures
      .filter((p) => p.regionGroup === region && (counts.get(p.name) ?? 0) > 0)
      .map((p) => ({ slug: p.slug, name: p.name, region })),
  );
  const total = [...counts.values()].reduce((sum, n) => sum + n, 0);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsurispot.com" },
      { "@type": "ListItem", position: 2, name: "近くの釣り場を探す", item: "https://tsurispot.com/fishing-spots/near-me" },
      { "@type": "ListItem", position: 3, name: "今日の風を避けやすい釣り場", item: PAGE_URL },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />
      <Breadcrumb
        items={[
          { label: "ホーム", href: "/" },
          { label: "近くの釣り場を探す", href: "/fishing-spots/near-me" },
          { label: "今日の風を避けやすい釣り場" },
        ]}
      />

      <div className="mb-5">
        <div className="flex items-center gap-2">
          <Wind className="size-5 shrink-0 text-primary sm:size-6" aria-hidden="true" />
          <h1 className="text-xl font-bold sm:text-2xl md:text-3xl">今日の風を避けやすい釣り場</h1>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          県を選ぶと、気象庁の予報の風向きに対して、山や崖が風をさえぎりやすい海の釣り場が出ます。地形を調べた{total.toLocaleString()}か所の中から選びます。
        </p>
      </div>

      <WindShelterClient prefectures={options} />

      <section className="mt-10 max-w-3xl">
        <h2 className="text-lg font-bold sm:text-xl">出かける前に</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li>
            ここで分かるのは、風が当たりにくい地形かどうかだけです。波やうねりは風の弱い場所にも回り込むので、
            <a
              href="https://www.jma.go.jp/bosai/warning/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              気象庁の警報・注意報
            </a>
            と波の予報を必ず確かめてください。
          </li>
          <li>風向きは急に変わります。風が強まったり波が上がってきたら、早めに釣りをやめてください。</li>
          <li>堤防の上や先端、港の外側は、同じ釣り場の中でも風と波を強く受けます。ライフジャケットを着けてください。</li>
          <li>立入りや釣りのルールは変わることがあります。釣り場のページと現地の看板を確かめてください。</li>
        </ul>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="text-lg font-bold sm:text-xl">選び方のしくみ</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>釣り場のまわりの標高を16方位に分けて調べ、岸の山や崖が風をさえぎる高さになる方位を計算しています。</li>
          <li>建物、防波堤、林は計算に入っていません。同じ港の中でも、立つ場所で風の当たり方は変わります。</li>
          <li>予報文に風向きが2つ以上あるときは、そのすべてをさえぎる釣り場だけを出します。</li>
          <li>「強く」以上の風や4m以上の波の予報が出た地域、釣り禁止や立入禁止の区域がある釣り場、磯、沖の堤防は出しません。</li>
          <li>風と波は気象庁の予報文をそのまま載せています。釣り場ごとの風の強さは予想していません。</li>
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          地形:{" "}
          <a
            href="https://maps.gsi.go.jp/development/ichiran.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            地理院タイル（標高タイル（基盤地図情報数値標高モデル））
          </a>
          を加工して作成。風と波の予報: 出典{" "}
          <a href={WIND_FORECAST_CREDIT.url} target="_blank" rel="noopener noreferrer" className="underline">
            {WIND_FORECAST_CREDIT.label}
          </a>
          。釣り場の選び出しはツリスポによるもので、気象庁の発表ではありません。
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-2 text-sm">
        <Link prefetch={false} href="/fishing-spots/near-me" className="rounded-full border px-4 py-2 hover:bg-muted">
          近くの釣り場を探す
        </Link>
        <Link prefetch={false} href="/tides" className="rounded-full border px-4 py-2 hover:bg-muted">
          潮見表
        </Link>
        <Link prefetch={false} href="/safety" className="rounded-full border px-4 py-2 hover:bg-muted">
          釣りの安全
        </Link>
      </div>
    </div>
  );
}
