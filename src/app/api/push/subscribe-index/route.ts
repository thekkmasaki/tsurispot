import { NextResponse } from "next/server";
import { redis } from "@/lib/redis";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { isAllowedPushEndpoint, parsePushSubscription } from "@/lib/push-endpoint";
import { sendPush } from "@/lib/push";

/**
 * 毎朝の釣行指数 Push の購読（案③）。認証不要（匿名 OK）。
 * 既存の push:subscriptions (SET) は週報の一斉配信専用でメタデータを持てないため、
 * お気に入り連動の個別配信用に HSET push:index_subs (field=endpoint) を新設する。
 *
 * body: { subscription: PushSubscriptionJSON, favorites: string[], recentSlugs?: string[], location?: {lat,lng} }
 * 通知条件はサーバー固定: ホームクラスタ内の最高指数が 80 点以上の朝だけ。
 */

const KEY = "push:index_subs";
const MAX_FAVORITES = 20;

interface RequestBody {
  subscription?: unknown;
  favorites?: unknown;
  recentSlugs?: unknown;
  location?: { lat?: unknown; lng?: unknown } | null;
}

function sanitizeSlugs(input: unknown, cap: number): string[] {
  if (!Array.isArray(input)) return [];
  return Array.from(
    new Set(
      input.filter((s): s is string => typeof s === "string" && s.length < 200),
    ),
  ).slice(0, cap);
}

export async function POST(request: Request) {
  // 偽subscriptionの大量登録によるHSET肥大・送信コスト増を防ぐ
  if (!(await checkRateLimit(getClientIp(request), "PUSH_IDX_SUB", 10, 600, { failClosed: true }))) {
    return NextResponse.json(
      { error: "リクエストが多すぎます。しばらくしてからお試しください。" },
      { status: 429 },
    );
  }

  let body: RequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "不正なリクエスト" }, { status: 400 });
  }

  const sub = parsePushSubscription(body.subscription);
  if (!sub) {
    return NextResponse.json({ error: "subscription が不正です" }, { status: 400 });
  }
  const favorites = sanitizeSlugs(body.favorites, MAX_FAVORITES);
  if (favorites.length === 0) {
    return NextResponse.json(
      { error: "お気に入りが1件以上必要です" },
      { status: 400 },
    );
  }
  const recentSlugs = sanitizeSlugs(body.recentSlugs, 8);
  const location =
    body.location &&
    typeof body.location.lat === "number" &&
    typeof body.location.lng === "number" &&
    Math.abs(body.location.lat) <= 90 &&
    Math.abs(body.location.lng) <= 180
      ? // 近くの釣り場を選ぶだけなので、約1km単位に丸めて保存する
        { lat: Math.round(body.location.lat * 100) / 100, lng: Math.round(body.location.lng * 100) / 100 }
      : null;

  const added = await redis.hset(KEY, {
    [sub.endpoint]: JSON.stringify({
      sub: { endpoint: sub.endpoint, keys: sub.keys },
      favorites,
      recentSlugs,
      location,
      updatedAt: Date.now(),
    }),
  });

  // 初めての登録のときだけ、本人に確認の通知を1通送る（お気に入りの変更で送り直すときは added が 0）
  if (added !== 0 && added !== 1) {
    return NextResponse.json({ error: "登録を保存できませんでした" }, { status: 503 });
  }
  if (added === 0) return NextResponse.json({ ok: true });
  const res = await sendPush(sub, {
    title: "朝の釣行指数の通知を登録しました",
    body: "お気に入りの釣り場が80点以上の朝に、お知らせします。",
    url: "/favorites",
    tag: "morning-index",
  });
  if (!res.ok) {
    console.error("[push/subscribe-index] 確認の通知を送れない", res.status, res.error);
    await redis.hdel(KEY, sub.endpoint);
    return NextResponse.json({ error: "通知を送れませんでした" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  let body: { endpoint?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "不正なリクエスト" }, { status: 400 });
  }
  if (typeof body.endpoint !== "string" || !isAllowedPushEndpoint(body.endpoint)) {
    return NextResponse.json({ error: "endpoint が不正です" }, { status: 400 });
  }
  if (!(await checkRateLimit(getClientIp(request), "PUSH_IDX_UNSUB", 30, 600))) {
    return NextResponse.json({ error: "リクエストが多すぎます。" }, { status: 429 });
  }
  await redis.hdel(KEY, body.endpoint);
  return NextResponse.json({ ok: true });
}
