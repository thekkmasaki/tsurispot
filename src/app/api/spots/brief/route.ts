import { NextResponse } from "next/server";
import { todayJST } from "@/lib/activity";
import { getSpotBySlug } from "@/lib/data/spots";
import { getSpotCatchSummary } from "@/lib/data/spot-weekly-catches";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { MAX_BRIEF_SPOTS, toSpotBrief } from "@/lib/spot-brief";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";
import { fetchSpotWeather } from "@/lib/weather/jma-forecast";

/**
 * 釣り場の最近の釣果・風・禁止を短く返す（例: /api/spots/brief?slugs=a,b）。
 * LINE の「いつもの釣り場」が使う。見つからない slug は返さない。並びは頼まれた順。
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function GET(request: Request) {
  // LINE の受け口はサーバーから呼ぶので、全員が同じ IP になる。上限は人の操作より多めにする
  if (!(await checkRateLimit(getClientIp(request), "SPOT_BRIEF", 300, 600))) {
    return NextResponse.json({ error: "リクエストが多すぎます" }, { status: 429 });
  }
  const slugs = [...new Set((new URL(request.url).searchParams.get("slugs") ?? "").split(",").filter(Boolean))].slice(0, MAX_BRIEF_SPOTS);
  const today = todayJST();
  const spots = await Promise.all(
    slugs.map(async (slug) => {
      const spot = getSpotBySlug(slug);
      if (!spot) return null;
      // 釣果や予報が読めなくても、ほかの2つは返す
      const [catches, weather] = await Promise.all([
        getSpotCatchSummary(slug).catch(() => null),
        fetchSpotWeather(spot).catch(() => null),
      ]);
      return toSpotBrief(spot, catches, getSpotRestrictionSummary(spot), weather, today);
    }),
  );
  return NextResponse.json(
    { spots: spots.filter((s) => s !== null) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
