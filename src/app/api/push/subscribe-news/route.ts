import { NextResponse } from "next/server";
import { redis } from "@/lib/redis";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { isAllowedPushEndpoint, parsePushSubscription } from "@/lib/push-endpoint";
import { sendPush } from "@/lib/push";
import { MAX_NEWS_FAVORITES, NEWS_PUSH_KEY, NEWS_SEEN_KEY } from "@/lib/push-news";

/**
 * お気に入りの動き（新しい釣果・禁止の変更）の通知の登録。ログイン不要。
 * body: { subscription: PushSubscriptionJSON, favorites: string[] }
 */
export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!(await checkRateLimit(getClientIp(request), "PUSH_NEWS_SUB", 10, 600, { failClosed: true }))) {
    return NextResponse.json({ error: "リクエストが多すぎます。" }, { status: 429 });
  }
  const body = (await request.json().catch(() => null)) as { subscription?: unknown; favorites?: unknown } | null;
  const sub = parsePushSubscription(body?.subscription);
  if (!sub) return NextResponse.json({ error: "subscription が不正です" }, { status: 400 });
  const favorites = [
    ...new Set((Array.isArray(body?.favorites) ? body.favorites : []).filter((s): s is string => typeof s === "string" && s.length < 200)),
  ].slice(0, MAX_NEWS_FAVORITES);
  if (!favorites.length) return NextResponse.json({ error: "お気に入りが1件以上必要です" }, { status: 400 });

  try {
    const added = await redis.hset(NEWS_PUSH_KEY, { [sub.endpoint]: JSON.stringify({ sub, favorites }) });
    if (added !== 0 && added !== 1) throw new Error("Redis に保存できない");
    // 初めての登録のときだけ、本人に確認の通知を1通送る
    if (added === 0) return NextResponse.json({ ok: true });
    const res = await sendPush(sub, {
      title: "お気に入りの動きの通知を登録しました",
      body: "新しい釣果や禁止の変更があった日に、1日1回までお知らせします。",
      url: "/favorites",
      tag: "favorites-news",
    });
    if (!res.ok) {
      console.error("[push/subscribe-news] 確認の通知を送れない", res.status, res.error);
      await redis.hdel(NEWS_PUSH_KEY, sub.endpoint);
      return NextResponse.json({ error: "通知を送れませんでした" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[push/subscribe-news]", e);
    return NextResponse.json({ error: "登録を保存できませんでした" }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!(await checkRateLimit(getClientIp(request), "PUSH_NEWS_UNSUB", 30, 600, { failClosed: true }))) {
    return NextResponse.json({ error: "リクエストが多すぎます。" }, { status: 429 });
  }
  const body = (await request.json().catch(() => null)) as { endpoint?: unknown } | null;
  if (typeof body?.endpoint !== "string" || !isAllowedPushEndpoint(body.endpoint)) {
    return NextResponse.json({ error: "endpoint が不正です" }, { status: 400 });
  }
  try {
    await redis.hdel(NEWS_PUSH_KEY, body.endpoint);
    await redis.hdel(NEWS_SEEN_KEY, body.endpoint);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[push/subscribe-news DELETE]", e);
    return NextResponse.json({ error: "解除できませんでした" }, { status: 503 });
  }
}
