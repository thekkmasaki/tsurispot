import { NextResponse } from "next/server";
import { getVapidPublicKey } from "@/lib/push";

/**
 * 通知の登録に使う公開鍵（VAPID の公開側。ブラウザに渡してよい値）を返す。
 *
 * 画面側で process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY を直接読むと、本番のビルド時に値が無く、
 * 「許可」を押しても登録されないまま終わっていた（2027-01-01 に判明、登録者0人）。
 * 実行時の値をここから渡せば、ビルドの設定に左右されない。
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const publicKey = getVapidPublicKey();
  const headers = { "Cache-Control": "no-store" };
  if (!publicKey) {
    console.error("[push/public-key] NEXT_PUBLIC_VAPID_PUBLIC_KEY が未設定");
    return NextResponse.json({ error: "通知の準備ができていません" }, { status: 503, headers });
  }
  return NextResponse.json({ publicKey }, { headers });
}
