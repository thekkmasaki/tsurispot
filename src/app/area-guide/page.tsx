import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { InArticleAd } from "@/components/ads/ad-unit";
import { areaGuides } from "@/lib/data/area-guides";
import { REGION_GROUPS } from "@/lib/data/regions-group";
import { safeJsonLd } from "@/lib/safe-json-ld";

const title = "湘南・房総・伊豆など地域の呼び名で探す釣り場一覧";
const description = `湘南、三浦半島、房総、伊豆、若狭湾、瀬戸内など、市町村をまたぐ${areaGuides.length}の地域ごとに釣り場をまとめました。市町村ごとのちがい、釣れる魚の時期、釣り禁止の場所を地域の中で比べられます。`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: "https://tsurispot.com/area-guide", siteName: "ツリスポ" },
  alternates: { canonical: "https://tsurispot.com/area-guide" },
};

/** 県をまたぐ地域は、最初に挙がる県のブロックに入れる */
const groups = REGION_GROUPS.map((g) => ({
  ...g,
  guides: areaGuides.filter((a) => g.prefectures.includes(a.prefectures[0])),
})).filter((g) => g.guides.length > 0);

export default function AreaGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://tsurispot.com" },
      { "@type": "ListItem", position: 2, name: "地域の呼び名", item: "https://tsurispot.com/area-guide" },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <Breadcrumb items={[{ label: "ホーム", href: "/" }, { label: "地域の呼び名" }]} />
      <div className="mb-8">
        <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl md:text-3xl">
          <MapPin className="size-5 text-primary sm:size-6" />
          地域の呼び名で探す釣り場
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          「湘南」「房総」「伊豆」のように、市町村をまたぐ{areaGuides.length}の地域ごとに釣り場をまとめています。
          市町村の名前が決まっているときは
          <Link prefetch={false} href="/area" className="text-primary hover:underline">
            市町村の一覧
          </Link>
          から探せます。
        </p>
      </div>

      {groups.map((g, i) => (
        <section key={g.slug} className="mb-10">
          <h2 className="mb-3 text-lg font-bold sm:text-xl">{g.name}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.guides.map((a) => (
              <Link prefetch={false} key={a.slug} href={`/area-guide/${a.slug}`}>
                <Card className="group h-full gap-0 py-0 transition-shadow hover:shadow-md">
                  <CardContent className="p-4">
                    <h3 className="font-semibold group-hover:text-primary">
                      {a.name}
                      <span className="ml-2 text-xs font-normal text-muted-foreground">{a.spotCount}か所</span>
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{a.prefectures.join("・")}</p>
                    <p className="mt-2 text-xs">
                      {a.isHub ? "地域ごとのちがいをくらべる" : `${a.mainFish.slice(0, 3).join("・")}など`}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          {i === 1 && <InArticleAd className="mt-8" />}
        </section>
      ))}
    </div>
  );
}
