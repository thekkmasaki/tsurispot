import { NextResponse } from "next/server";
import { getSpotBySlug } from "@/lib/data/spots";
import { getSpotCatchSummary } from "@/lib/data/spot-weekly-catches";
import { sendFavoritesNews } from "@/lib/push-news";
import { isBearerMatch, resolveAdminToken } from "@/lib/safe-compare";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

/**
 * お気に入りの動きの通知を送る。GitHub Actions（push-favorites-news.yml）から1日1回呼ぶ。
 * 自動の処理は数時間遅れることがあるので、夜と早朝（JST 21〜8時）は送らずに次の日へ回す。
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(request: Request) {
  const token = resolveAdminToken("ADMIN_PUSH_TOKEN", "ADMIN_RECONCILE_TOKEN");
  if (!isBearerMatch(request.headers.get("authorization"), token)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const hour = (new Date().getUTCHours() + 9) % 24;
  if (hour < 8 || hour >= 21) return NextResponse.json({ ok: true, quiet: true });

  const summary = await sendFavoritesNews(async (slug) => {
    const spot = getSpotBySlug(slug);
    if (!spot) return null;
    const ban = getSpotRestrictionSummary(spot);
    const catches = await getSpotCatchSummary(slug).catch(() => null);
    return {
      name: spot.name,
      d: catches?.latestDate ?? null,
      fishNames: catches?.fishNames ?? [],
      b: ban?.level ?? "none",
      banLabel: ban?.label ?? null,
    };
  });
  return NextResponse.json({ ok: true, ...summary });
}
