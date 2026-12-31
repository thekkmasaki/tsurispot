import { NextResponse } from "next/server";
import { prefectures } from "@/lib/data/prefectures";
import { getForbiddenRuleLabels } from "@/lib/spot-restrictions";
import { fetchWindForecast } from "@/lib/weather/wind-forecast";
import type { WindShelterPayload } from "@/lib/wind-shelter";
import { getWindExposure, getWindShelterSpots } from "@/lib/wind-shelter-spots";

/**
 * 県ごとの風の予報文と、釣り場の地形の向き。どの日・どの風向きを見るかはクライアントで選ぶ。
 * 予報は1時間使い回し、CDN にも30分置くので、見る人が増えても気象庁への問い合わせは増えない。
 */
export const runtime = "nodejs";
export const maxDuration = 30;

export async function GET(_request: Request, { params }: { params: Promise<{ prefecture: string }> }) {
  const { prefecture: slug } = await params;
  const prefecture = prefectures.find((p) => p.slug === slug);
  if (!prefecture) return NextResponse.json({ error: "都道府県が見つかりません" }, { status: 404 });

  const { forecast, areaOf } = await fetchWindForecast(prefecture.name);
  const known = new Set(forecast?.areas.map((a) => a.code));
  const payload: WindShelterPayload = {
    prefecture: prefecture.name,
    forecast,
    spots: getWindShelterSpots(prefecture.name).map((s) => {
      const area = areaOf(s.address);
      return {
        slug: s.slug,
        name: s.name,
        spotType: s.spotType,
        areaName: s.region.areaName,
        rating: s.rating,
        lat: s.latitude,
        lng: s.longitude,
        forecastArea: area && known.has(area) ? area : null,
        exposure: getWindExposure(s) ?? "",
        limits: getForbiddenRuleLabels(s),
        hasParking: s.hasParking,
        hasToilet: s.hasToilet,
      };
    }),
  };
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": forecast
        ? "public, max-age=600, s-maxage=1800, stale-while-revalidate=1800"
        : "public, max-age=60, s-maxage=60",
    },
  });
}
