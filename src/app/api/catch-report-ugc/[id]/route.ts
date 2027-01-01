import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { purgeCloudflareUrls } from "@/lib/cloudflare";
import { dbGet, dbUpdateList } from "@/lib/dynamodb";
import { redis } from "@/lib/redis";
import { getRequestUser, unauthorizedResponse } from "@/lib/app-link/request-user";
import { checkNgWords } from "@/lib/moderation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { decrementReportCount } from "@/lib/user-store";
import { savePostMeta, deletePostMeta, getPostMeta } from "@/lib/social-store";
import { rejectInactiveUser } from "@/lib/user-status";
import { deleteFromS3, ownS3KeyFromUrl } from "@/lib/s3";
import { removeSpotTweet } from "@/lib/spot-tweets-store";
import { SPOT_SLUG_RE } from "@/lib/ugc-validation";
import {
  DELETE_KEY_HEADER,
  DELETE_KEY_RE,
  getDeleteKeyRecord,
  removeDeleteKey,
  verifyDeleteKey,
} from "@/lib/ugc-delete-key";

interface CatchReport {
  id: string;
  spotSlug: string;
  spotName: string;
  fishName: string;
  userName: string;
  tsuriId?: string;
  comment: string;
  date: string;
  approved: boolean;
  photoUrl?: string;
  sizeCm?: number;
  method?: string;
  weather?: string;
  submittedAt?: string;
}

const TTL_SECONDS = 365 * 24 * 60 * 60;
const ALLOWED_METHODS = ["サビキ", "投げ", "ルアー", "フカセ", "エギング", "ジギング", "穴釣り", "ウキ釣り", "その他"];
const ALLOWED_WEATHER = ["晴れ", "曇り", "雨", "風強い"];

async function syncRedisList(
  listKey: string,
  id: string,
  updatedReport: CatchReport | null,
): Promise<void> {
  try {
    const reports = await redis.lrange<string>(listKey, 0, -1);
    for (let i = 0; i < reports.length; i++) {
      const item = reports[i];
      const parsed = typeof item === "string" ? JSON.parse(item) : item;
      if (parsed?.id !== id) continue;
      if (updatedReport === null) {
        await redis.lrem(listKey, 1, item);
      } else {
        await redis.lset(listKey, i, JSON.stringify(updatedReport));
      }
      break;
    }
  } catch (err) {
    console.error("[釣果同期] Redis 同期エラー:", err);
  }
}

// マイページ用リストと、トップ「みんなの最近の釣果」(recent_reports:global) の両方に編集/削除を反映する
async function syncRedisItem(
  tsuriId: string,
  id: string,
  updatedReport: CatchReport | null,
): Promise<void> {
  await syncRedisList(`auth:user_reports:${tsuriId}`, id, updatedReport);
  await syncRedisList("recent_reports:global", id, updatedReport);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const ru = await getRequestUser(request);
  if (ru.kind === "unauthorized") return unauthorizedResponse();
  const tsuriId = ru.kind === "user" ? ru.user.tsuriId : undefined;
  if (!tsuriId) {
    return NextResponse.json({ error: "認証が必要です" }, { status: 401 });
  }
  const inactive = await rejectInactiveUser(tsuriId);
  if (inactive) return inactive;

  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const spotSlug = searchParams.get("spotSlug");
  if (!spotSlug || !SPOT_SLUG_RE.test(spotSlug)) {
    return NextResponse.json({ error: "spotSlug が必要です" }, { status: 400 });
  }

  const body = await request.json().catch(() => ({}));
  const { fishName, sizeCm, method, weather, comment } = body as {
    fishName?: string;
    sizeCm?: number | null;
    method?: string | null;
    weather?: string | null;
    comment?: string;
  };

  if (fishName !== undefined && (typeof fishName !== "string" || fishName.length === 0 || fishName.length > 30)) {
    return NextResponse.json({ error: "魚名を1〜30文字で入力してください" }, { status: 400 });
  }
  // ひとことは投稿時と同様に任意（空文字で「コメントなし」に更新できる）
  if (comment !== undefined && (typeof comment !== "string" || comment.length > 100)) {
    return NextResponse.json({ error: "コメントは100文字以内で入力してください" }, { status: 400 });
  }
  if (sizeCm !== undefined && sizeCm !== null && (typeof sizeCm !== "number" || sizeCm < 0 || sizeCm > 300)) {
    return NextResponse.json({ error: "サイズは0〜300cmで入力してください" }, { status: 400 });
  }
  if (method !== undefined && method !== null && (typeof method !== "string" || !ALLOWED_METHODS.includes(method))) {
    return NextResponse.json({ error: "釣法が不正です" }, { status: 400 });
  }
  if (weather !== undefined && weather !== null && (typeof weather !== "string" || !ALLOWED_WEATHER.includes(weather))) {
    return NextResponse.json({ error: "天候が不正です" }, { status: 400 });
  }

  if (fishName !== undefined || comment !== undefined) {
    const targets = [fishName, comment].filter((s): s is string => typeof s === "string");
    const mod = checkNgWords(targets);
    if (!mod.ok) {
      return NextResponse.json({ error: mod.reason }, { status: 400 });
    }
  }

  const existing = (await dbGet<CatchReport[]>(`SPOT#${spotSlug}`, "UGC_REPORTS")) ?? [];
  const idx = existing.findIndex((r) => r.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "釣果が見つかりません" }, { status: 404 });
  }
  if (existing[idx].tsuriId !== tsuriId) {
    return NextResponse.json({ error: "この釣果を編集する権限がありません" }, { status: 403 });
  }

  const updated: CatchReport = { ...existing[idx] };
  if (fishName !== undefined) updated.fishName = fishName;
  if (comment !== undefined) updated.comment = comment;
  if (sizeCm !== undefined) updated.sizeCm = sizeCm ?? undefined;
  if (method !== undefined) updated.method = method ?? undefined;
  if (weather !== undefined) updated.weather = weather ?? undefined;

  // 他人の同時投稿・編集を上書きしないよう、最新の一覧に対して置き換え直す（楽観ロック）
  await dbUpdateList<CatchReport>(
    `SPOT#${spotSlug}`,
    "UGC_REPORTS",
    (list) => {
      const i = list.findIndex((r) => r.id === id);
      if (i === -1) return null;
      list[i] = updated;
      return list;
    },
    TTL_SECONDS,
  );
  await syncRedisItem(tsuriId, id, updated);
  try {
    await savePostMeta(updated);
  } catch (err) {
    console.error("[釣果編集] POST META更新エラー:", err);
  }

  return NextResponse.json({ ok: true, report: updated });
}

const UGC_ID_RE = /^ugc-[0-9a-z-]{1,90}$/;

/**
 * スポットページは ISR(7日)＋Cloudflare エッジのため、削除後は投稿時と同じく該当ページだけ無効化する
 * （CF purge は特定 URL のみ・env 未設定なら no-op）。失敗しても削除は成功扱い。
 */
async function invalidateSpotPage(spotSlug: string, label: string): Promise<void> {
  if (!spotSlug) return;
  try {
    revalidatePath(`/spots/${spotSlug}`);
    await purgeCloudflareUrls([`/spots/${spotSlug}`]);
  } catch (err) {
    console.error(`${label} キャッシュ無効化エラー:`, err);
  }
}

/**
 * spotSlug 無しの削除で投稿を探す。正本(META)を優先し、無ければ（正本の保存失敗・旧投稿）
 * 本人の投稿一覧から探す。返り値の tsuriId で持ち主を確かめること。
 */
async function findOwnPost(
  tsuriId: string,
  id: string,
): Promise<{ tsuriId?: string; spotSlug?: string; showOnSpot?: boolean } | null> {
  const meta = await getPostMeta(id);
  if (meta) return meta;
  try {
    const list = await redis.lrange<string>(`auth:user_reports:${tsuriId}`, 0, -1);
    for (const item of list) {
      const parsed = (typeof item === "string" ? JSON.parse(item) : item) as CatchReport | null;
      if (parsed?.id === id) return { tsuriId, spotSlug: parsed.spotSlug };
    }
  } catch (err) {
    console.error("[釣果削除] 投稿一覧の読込エラー:", err);
  }
  return null;
}

/**
 * ログインしない投稿を削除キー（ヘッダ X-Delete-Key）で消す。
 * ログイン済みの投稿（tsuriId あり）は対象外。後片付けはアカウント投稿の削除
 * （スポット別一覧・最近の釣果・投稿正本）に合わせ、加えてスポットページのキャッシュを無効化する。
 */
async function deleteWithKey(request: NextRequest, id: string, key: string): Promise<NextResponse> {
  if (!(await checkRateLimit(getClientIp(request), "CATCH_REPORT_UGC_DELKEY", 20, 600))) {
    return NextResponse.json(
      { error: "操作が多すぎます。しばらくしてからお試しください。" },
      { status: 429 },
    );
  }
  if (!UGC_ID_RE.test(id) || !DELETE_KEY_RE.test(key)) {
    return NextResponse.json({ error: "リクエストが不正です" }, { status: 400 });
  }

  const rec = await getDeleteKeyRecord(id);
  if (!rec) {
    return NextResponse.json({ error: "釣果が見つかりません" }, { status: 404 });
  }
  if (!verifyDeleteKey(key, rec.hash)) {
    return NextResponse.json({ error: "この釣果を削除する権限がありません" }, { status: 403 });
  }

  const meta = await getPostMeta(id).catch(() => null);
  if (meta?.tsuriId) {
    // 念のため: アカウントに紐づく投稿は削除キーでは消さない（アカウントの削除を使う）
    return NextResponse.json({ error: "この釣果を削除する権限がありません" }, { status: 403 });
  }

  const spotSlug = typeof rec.spotSlug === "string" && SPOT_SLUG_RE.test(rec.spotSlug) ? rec.spotSlug : "";
  let photoUrl = meta?.photoUrl;
  if (spotSlug) {
    const existing = (await dbGet<CatchReport[]>(`SPOT#${spotSlug}`, "UGC_REPORTS")) ?? [];
    const target = existing.find((r) => r.id === id);
    if (target?.tsuriId) {
      return NextResponse.json({ error: "この釣果を削除する権限がありません" }, { status: 403 });
    }
    if (target) {
      photoUrl = photoUrl ?? target.photoUrl;
      await dbUpdateList<CatchReport>(
        `SPOT#${spotSlug}`,
        "UGC_REPORTS",
        (list) => (list.some((r) => r.id === id) ? list.filter((r) => r.id !== id) : null),
        TTL_SECONDS,
      );
    }
  }
  await syncRedisList("recent_reports:global", id, null);
  try {
    await deletePostMeta(id);
  } catch (err) {
    console.error("[釣果削除(キー)] POST META削除エラー:", err);
  }
  try {
    await removeDeleteKey(id);
  } catch (err) {
    console.error("[釣果削除(キー)] 削除キー削除エラー:", err);
  }
  // 投稿者がアカウントを持たないため、写真を消す手段はここしかない。自前バケットの写真だけ消す。
  if (photoUrl && ownS3KeyFromUrl(photoUrl)) {
    try {
      await deleteFromS3(photoUrl);
    } catch (err) {
      console.error("[釣果削除(キー)] 写真削除エラー:", err);
    }
  }
  await invalidateSpotPage(spotSlug, "[釣果削除(キー)]");

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  // 削除キー付きはログイン不要の別経路（ログイン無しの投稿に限る）。Authorization は見ない。
  const deleteKey = request.headers.get(DELETE_KEY_HEADER);
  if (deleteKey !== null) {
    const { id } = await params;
    return deleteWithKey(request, id, deleteKey.trim());
  }

  const ru = await getRequestUser(request);
  if (ru.kind === "unauthorized") return unauthorizedResponse();
  const tsuriId = ru.kind === "user" ? ru.user.tsuriId : undefined;
  if (!tsuriId) {
    return NextResponse.json({ error: "認証が必要です" }, { status: 401 });
  }
  const inactive = await rejectInactiveUser(tsuriId);
  if (inactive) return inactive;

  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const spotSlugParam = searchParams.get("spotSlug");
  // 指定された時は従来どおり形式を検証する（不正なら 400）
  if (spotSlugParam && !SPOT_SLUG_RE.test(spotSlugParam)) {
    return NextResponse.json({ error: "spotSlug が不正です" }, { status: 400 });
  }

  // つぶやき: 場所を付けてもスポット別の釣果一覧には無いので、正本で持ち主を確かめて消す
  if (id.startsWith("tw-")) {
    const found = await findOwnPost(tsuriId, id);
    if (!found) {
      return NextResponse.json({ error: "投稿が見つかりません" }, { status: 404 });
    }
    if (found.tsuriId !== tsuriId) {
      return NextResponse.json({ error: "この投稿を削除する権限がありません" }, { status: 403 });
    }
    await deletePostMeta(id);
    await syncRedisItem(tsuriId, id, null);
    if (found.showOnSpot && found.spotSlug && SPOT_SLUG_RE.test(found.spotSlug)) {
      try {
        await removeSpotTweet(found.spotSlug, id);
      } catch (err) {
        // 正本は消えているので、次にページが作り直されたときに表示も消える
        console.error("[つぶやき削除] 釣り場ページの更新エラー:", err);
      }
    }
    return NextResponse.json({ ok: true });
  }

  // spotSlug 省略・空: 投稿正本（無ければ本人の投稿一覧）から投稿を引いて、場所の有無を判断する。
  // 場所なし投稿の保存先は 投稿正本(POST#{id}/META)・本人の auth:user_reports・タイムライン/タグの参照
  // （参照は正本を引いて表示するため、正本を消せば出なくなる）。スポット別一覧と最近の釣果には載らない。
  let spotSlug = spotSlugParam ?? "";
  if (!spotSlug) {
    const found = await findOwnPost(tsuriId, id);
    if (!found) {
      return NextResponse.json({ error: "釣果が見つかりません" }, { status: 404 });
    }
    if (found.tsuriId !== tsuriId) {
      return NextResponse.json({ error: "この釣果を削除する権限がありません" }, { status: 403 });
    }
    const foundSlug = typeof found.spotSlug === "string" ? found.spotSlug : "";
    if (foundSlug && SPOT_SLUG_RE.test(foundSlug)) {
      // 実は場所あり投稿だった → 以下の従来の処理で消す
      spotSlug = foundSlug;
    } else {
      await syncRedisItem(tsuriId, id, null);
      try {
        await deletePostMeta(id);
      } catch (err) {
        console.error("[釣果削除] POST META削除エラー:", err);
      }
      try {
        await decrementReportCount(tsuriId);
      } catch (err) {
        console.error("[釣果削除] reportCount デクリメントエラー:", err);
      }
      return NextResponse.json({ ok: true });
    }
  }

  const existing = (await dbGet<CatchReport[]>(`SPOT#${spotSlug}`, "UGC_REPORTS")) ?? [];
  const target = existing.find((r) => r.id === id);
  if (!target) {
    return NextResponse.json({ error: "釣果が見つかりません" }, { status: 404 });
  }
  if (target.tsuriId !== tsuriId) {
    return NextResponse.json({ error: "この釣果を削除する権限がありません" }, { status: 403 });
  }

  await dbUpdateList<CatchReport>(
    `SPOT#${spotSlug}`,
    "UGC_REPORTS",
    (list) => (list.some((r) => r.id === id) ? list.filter((r) => r.id !== id) : null),
    TTL_SECONDS,
  );
  await syncRedisItem(tsuriId, id, null);
  try {
    await deletePostMeta(id);
  } catch (err) {
    console.error("[釣果削除] POST META削除エラー:", err);
  }
  try {
    await decrementReportCount(tsuriId);
  } catch (err) {
    console.error("[釣果削除] reportCount デクリメントエラー:", err);
  }
  await invalidateSpotPage(spotSlug, "[釣果削除]");

  return NextResponse.json({ ok: true });
}
