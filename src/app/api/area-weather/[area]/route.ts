import { NextResponse } from "next/server";
import { forecastAreaInfo } from "@/lib/weather/forecast-area";
import { fetchAreaWeather } from "@/lib/weather/jma-forecast";

/**
 * 気象庁の予報の地域（全国142）ごとの予報。釣り場ページの天気に使う。
 * 地域ごとに30分使い回し、CDN にも置くので、見る人が増えても気象庁への問い合わせは増えない。
 */
export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ area: string }> }) {
  const { area } = await params;
  if (!forecastAreaInfo(area)) return NextResponse.json({ error: "予報の地域が見つかりません" }, { status: 404 });
  const weather = await fetchAreaWeather(area);
  return NextResponse.json(
    { weather },
    {
      headers: {
        "Cache-Control": weather
          ? "public, max-age=600, s-maxage=1800, stale-while-revalidate=1800"
          : "public, max-age=60, s-maxage=60",
      },
    },
  );
}
