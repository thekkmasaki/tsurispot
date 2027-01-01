import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { purgeCloudflareUrls } from "@/lib/cloudflare";
import { dbConditionalPut, dbDelete, dbUpdateList } from "@/lib/dynamodb";
import {
  acceptedFieldReportKinds,
  FIELD_REPORT_LABELS,
  FIELD_REPORT_SK,
  isFieldReportKind,
  isTripKind,
  type FieldReport,
} from "@/lib/field-report";
import { isReportableTripDate, TRIP_ASK_DAYS } from "@/lib/trip-plans";
import { reporterKey } from "@/lib/field-report-store";
import { notifyModeration } from "@/lib/moderation-notify";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { readJsonBody, resolveSpot, todayJst } from "@/lib/ugc-validation";

const DAY = 24 * 60 * 60;
const TTL_SECONDS = 365 * DAY;
const MAX_PER_SPOT = 200;

/**
 * 現地の1タップ報告（ログイン不要）。
 * 保存するのは「種類」と「日付」だけ。IP は重複を防ぐキー（ハッシュ・最長30日）にだけ使い、報告には残さない。
 */
export async function POST(request: Request) {
  const body = await readJsonBody<{ spotSlug?: string; kind?: string; date?: unknown }>(request, 1024);
  if (!body || !isFieldReportKind(body.kind)) {
    return NextResponse.json({ error: "リクエスト形式が不正です" }, { status: 400 });
  }
  const kind = body.kind;
  const spot = resolveSpot(body.spotSlug);
  if (!spot) {
    return NextResponse.json({ error: "スポット情報が不正です" }, { status: 400 });
  }
  if (!acceptedFieldReportKinds(spot).includes(kind)) {
    return NextResponse.json({ error: "この釣り場では受け付けていない報告です" }, { status: 403 });
  }

  // 釣行の結果だけは、あとから答えられるように、行った日（今日から7日前まで）を受け取る
  const today = todayJst();
  const date = body.date === undefined ? today : body.date;
  if (typeof date !== "string" || !isReportableTripDate(date, today) || (date !== today && !isTripKind(kind))) {
    return NextResponse.json({ error: "日付が不正です" }, { status: 400 });
  }

  // 匿名の書き込みなので、DB障害で数えられないときは受け付けない（failClosed）
  const ip = getClientIp(request);
  if (!(await checkRateLimit(ip, "FIELD_REPORT", 10, 600, { failClosed: true }))) {
    return NextResponse.json(
      { error: "報告が続いています。しばらくしてからお試しください。" },
      { status: 429 },
    );
  }

  // 同じ人の同じ報告は1日1回、「禁止の看板」は30日に1回だけ数える。「釣れた」と「釣れなかった」は合わせて1日1回
  const oncePk = reporterKey(ip);
  const onceSk = kind === "ban_sign" ? `${spot.slug}#${kind}` : `${spot.slug}#${isTripKind(kind) ? "trip" : kind}#${date}`;
  try {
    const first = await dbConditionalPut(oncePk, onceSk, "1", kind === "ban_sign" ? 30 * DAY : isTripKind(kind) ? (TRIP_ASK_DAYS + 2) * DAY : 2 * DAY);
    if (!first) return NextResponse.json({ ok: true, duplicate: true });

    try {
      await dbUpdateList<FieldReport>(
        `SPOT#${spot.slug}`,
        FIELD_REPORT_SK,
        (current) => [{ kind, date }, ...current].slice(0, MAX_PER_SPOT),
        TTL_SECONDS,
      );
    } catch (err) {
      // 保存できなかったら、もう一度押せるように重複キーを戻す
      await dbDelete(oncePk, onceSk).catch(() => {});
      throw err;
    }
  } catch (err) {
    console.error("[field-report] DynamoDB保存エラー:", err);
    return NextResponse.json(
      { error: "報告を保存できませんでした。時間をおいてお試しください。" },
      { status: 500 },
    );
  }

  if (kind === "ban_sign") {
    const known = spot.fishingBan ? "（登録済みの禁止情報あり）" : "（禁止の登録なし・要確認）";
    notifyModeration(
      `🚫 1タップ報告「${FIELD_REPORT_LABELS.ban_sign}」${known}\n${spot.region.prefecture} ${spot.name}\nhttps://tsurispot.com/spots/${spot.slug}`,
    );
  }

  revalidatePath(`/spots/${spot.slug}`);
  await purgeCloudflareUrls([`/spots/${spot.slug}`]);
  return NextResponse.json({ ok: true });
}
