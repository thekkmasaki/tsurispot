import { NextRequest, NextResponse } from "next/server";
import { isBearerMatch, resolveAdminToken } from "@/lib/safe-compare";
import { sendWeeklyPush } from "@/lib/push-list";
import type { PushPayload } from "@/lib/push";

/**
 * 「毎週の釣果」の通知を、登録している全員に送る管理用の API。
 * GitHub Actions（push-digest.yml）が毎週月曜に呼ぶ。
 *
 * 認可: ADMIN_RECONCILE_TOKEN を Authorization header に必須
 * 返事の total（登録数）・sent（送れた数）・failed（失敗）は、届いていないことに気づくために必ず返す。
 */

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  // 認可: ADMIN_PUSH_TOKEN（未設定時は ADMIN_RECONCILE_TOKEN にフォールバック）
  const authHeader = req.headers.get("authorization");
  const expectedToken = resolveAdminToken("ADMIN_PUSH_TOKEN", "ADMIN_RECONCILE_TOKEN");
  if (!isBearerMatch(authHeader, expectedToken)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let payload: PushPayload;
  try {
    payload = (await req.json()) as PushPayload;
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  if (!payload.title || !payload.body) {
    return NextResponse.json({ error: "title and body required" }, { status: 400 });
  }

  const summary = await sendWeeklyPush({
    title: payload.title,
    body: payload.body,
    url: payload.url ?? "/",
    tag: payload.tag ?? "default",
  });

  return NextResponse.json({ ok: true, ...summary });
}
