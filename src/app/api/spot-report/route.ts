import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sendToInbox } from "@/lib/gas-inbox";
import { readJsonBody, resolveSpot } from "@/lib/ugc-validation";
import { isSpotReportReason, spotReportLabel, SPOT_REPORT_DETAIL_MAX } from "@/lib/spot-report";

const GAS_URL = process.env.GAS_CATCH_REPORT_URL;

// POST: スポット詳細の「問題を報告」。ログイン・メールアドレス不要（Googleマップと同じく選ぶだけで送れる）。
// お問い合わせと同じ受信箱（GAS＋Redisの控え）に届ける。
export async function POST(request: Request) {
  if (!GAS_URL) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  // 匿名で送れるぶん、IP単位で絞る（1IP 10分に5件まで）
  const allowed = await checkRateLimit(getClientIp(request), "SPOT_REPORT", 5, 600);
  if (!allowed) {
    return NextResponse.json(
      { error: "送信回数の上限に達しました。しばらくしてからお試しください。" },
      { status: 429 },
    );
  }

  const body = await readJsonBody<{ spotSlug?: string; reason?: string; detail?: string }>(request);
  if (!body) {
    return NextResponse.json({ error: "リクエスト形式が不正です" }, { status: 400 });
  }

  // 実在するスポットだけ受け付ける（任意文字列を受信箱に流させない）
  const spot = resolveSpot(body.spotSlug);
  if (!spot) {
    return NextResponse.json({ error: "スポット情報が不正です" }, { status: 400 });
  }
  if (!isSpotReportReason(body.reason)) {
    return NextResponse.json({ error: "報告の種類を選んでください" }, { status: 400 });
  }
  const detail = typeof body.detail === "string" ? body.detail.trim() : "";
  if (detail.length > SPOT_REPORT_DETAIL_MAX) {
    return NextResponse.json(
      { error: `詳細は${SPOT_REPORT_DETAIL_MAX}文字以内で入力してください` },
      { status: 400 },
    );
  }

  const label = spotReportLabel(body.reason);
  const url = `https://tsurispot.com/spots/${spot.slug}`;
  try {
    await sendToInbox(GAS_URL, {
      type: "spot_report",
      summary: `${spot.name}：${label}`,
      senderName: "（匿名）",
      details: [
        ["スポット", `${spot.name}（${spot.region.prefecture}）`],
        ["URL", url],
        ["報告", label],
        ["詳細", detail],
      ],
      fields: {
        spotSlug: spot.slug,
        spot: spot.name,
        reason: body.reason,
        reasonLabel: label,
        detail,
        url,
      },
    });
  } catch (err) {
    console.error("[スポットの問題報告] GAS送信エラー:", err);
    return NextResponse.json({ error: "送信に失敗しました" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
