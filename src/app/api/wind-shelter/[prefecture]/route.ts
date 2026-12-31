import { NextResponse } from "next/server";
import { prefectures } from "@/lib/data/prefectures";
import { getForbiddenRuleLabels } from "@/lib/spot-restrictions";
import type { WindShelterPayload } from "@/lib/wind-shelter";
import { getWindExposure, getWindShelterSpots } from "@/lib/wind-shelter-spots";

/** 県ごとの釣り場と地形の向き。外部への問い合わせはしない。どの風向きを見るかはクライアントで選ぶ */
export async function GET(_request: Request, { params }: { params: Promise<{ prefecture: string }> }) {
  const { prefecture: slug } = await params;
  const prefecture = prefectures.find((p) => p.slug === slug);
  if (!prefecture) return NextResponse.json({ error: "都道府県が見つかりません" }, { status: 404 });

  const payload: WindShelterPayload = {
    prefecture: prefecture.name,
    spots: getWindShelterSpots(prefecture.name).map((s) => ({
      slug: s.slug,
      name: s.name,
      spotType: s.spotType,
      areaName: s.region.areaName,
      rating: s.rating,
      lat: s.latitude,
      lng: s.longitude,
      exposure: getWindExposure(s) ?? "",
      limits: getForbiddenRuleLabels(s),
      hasParking: s.hasParking,
      hasToilet: s.hasToilet,
    })),
  };
  return NextResponse.json(payload, {
    headers: { "Cache-Control": "public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400" },
  });
}
