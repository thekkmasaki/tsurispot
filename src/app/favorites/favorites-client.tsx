"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { Heart, Map, List } from "lucide-react";
import { SpotCard } from "@/components/spots/spot-card";
import { MAX_USUAL, usualLineUrl } from "@/lib/line/usual-spots";
import { Button } from "@/components/ui/button";
import type { ListSpot } from "@/types";
import { useFavorites, getFavorites } from "@/hooks/use-favorites";
import { DisplayAd } from "@/components/ads/ad-unit";
import { IndexPushButton } from "@/components/fishing-index/index-push-button";

export function FavoritesClient({ spotMap }: { spotMap: Record<string, ListSpot> }) {
  const { favorites: favoritesSlugs, removeFavorite } = useFavorites();
  const validSlugs = useMemo(() => new Set(Object.keys(spotMap)), [spotMap]);

  // 存在しないスポットのslugをクリーンアップ
  useEffect(() => {
    const savedSlugs = getFavorites();
    const invalidSlugs = savedSlugs.filter((slug) => !validSlugs.has(slug));
    invalidSlugs.forEach((slug) => removeFavorite(slug));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const favoriteSpots = favoritesSlugs
    .map((slug) => spotMap[slug])
    .filter(Boolean);

  return (
    <div className="google-anno-skip container mx-auto px-4 py-6 sm:py-8">
      <div className="mb-5 sm:mb-8">
        <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl md:text-3xl">
          <Heart className="size-6 fill-red-500 text-red-500 sm:size-7" />
          お気に入りスポット
        </h1>
        <p className="mt-1 text-sm text-muted-foreground sm:mt-2 sm:text-base">
          お気に入りに登録した釣りスポット一覧
        </p>
      </div>

      {favoriteSpots.length > 0 ? (
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            {favoriteSpots.length}件のお気に入り
          </p>
          <IndexPushButton card list="news" favorites={favoritesSlugs} />
          <IndexPushButton card favorites={favoritesSlugs} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {favoriteSpots.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
          <aside aria-label="LINEでお気に入りの様子を見る" className="my-6 rounded-xl border border-[#06c755]/40 bg-[#06c755]/5 p-4">
            <p className="text-sm font-bold">釣果・風・禁止を、LINEでまとめて見る</p>
            <p className="mt-1 text-sm text-muted-foreground">
              お気に入りの釣り場（上から{MAX_USUAL}か所まで）をツリスポのLINEに登録できます。「いつもの」と送ると、最近の釣果・風・禁止が返ってきます。
            </p>
            <a
              href={usualLineUrl(favoriteSpots)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-white"
              style={{ backgroundColor: "#06c755" }}
            >
              LINEに登録する（無料）
            </a>
          </aside>
          <DisplayAd />
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Heart className="mb-4 size-16 text-muted-foreground/30" />
          <h2 className="text-xl font-semibold text-muted-foreground">
            まだお気に入りがありません
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            釣り場のページにあるハートを押すと、ここに並びます。新しい釣果や禁止の情報も、ここでまとめて見られます。
          </p>
          <div className="mt-6 flex gap-3">
            <Button asChild>
              <Link prefetch={false} href="/spots">
                <List className="mr-1 size-4" />
                スポット一覧を見る
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link prefetch={false} href="/map">
                <Map className="mr-1 size-4" />
                地図で探す
              </Link>
            </Button>
          </div>
          {/* 登録中の人だけに出る（やめるボタン） */}
          <div className="mt-6 w-full max-w-md text-left">
            <IndexPushButton card list="news" favorites={favoritesSlugs} />
            <IndexPushButton card favorites={favoritesSlugs} />
          </div>
        </div>
      )}
    </div>
  );
}
