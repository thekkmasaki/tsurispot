import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { publicCatchSlugs, saveSpotPublicCatches } from "@/lib/data/spot-public-catches";
import { getSpotBySlug } from "@/lib/data/spots";
import { isBearerMatch } from "@/lib/safe-compare";
import {
  canShowPublicCatches,
  normalizePublicCatches,
  validatePublicCatches,
  type SpotPublicCatches,
} from "@/lib/spot-public-catches";

/**
 * 公開情報で確かめた釣果を保存し、その釣り場のページを作り直す。
 * 呼び出し元は .github/workflows/spot-public-catches.yml だけ。認可は ADMIN_RECONCILE_TOKEN。
 * body: { [slug]: { checkedAt, rows } }。1か所でも問題があれば、どこも保存しない。
 */
export async function POST(request: Request) {
  if (!isBearerMatch(request.headers.get("authorization"), process.env.ADMIN_RECONCILE_TOKEN)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const body: unknown = await request.json().catch(() => null);
  const entries = body && typeof body === "object" && !Array.isArray(body) ? Object.entries(body) : [];
  if (entries.length === 0) return NextResponse.json({ error: "釣り場がありません" }, { status: 400 });

  const errors: string[] = [];
  for (const [slug, value] of entries) {
    const spot = publicCatchSlugs.includes(slug) ? getSpotBySlug(slug) : undefined;
    if (!spot) errors.push(`${slug}: 対象の釣り場ではありません`);
    else if (!canShowPublicCatches(spot)) errors.push(`${slug}: 全面釣り禁止なので釣果を載せません`);
    else errors.push(...validatePublicCatches(value).map((e) => `${slug}: ${e}`));
  }
  if (errors.length > 0) return NextResponse.json({ error: "内容に問題があります", errors }, { status: 400 });

  try {
    for (const [slug, value] of entries) await saveSpotPublicCatches(slug, normalizePublicCatches(value as SpotPublicCatches));
  } catch (err) {
    console.error("[admin/spot-public-catches] 保存に失敗:", err);
    return NextResponse.json({ error: "保存に失敗しました" }, { status: 500 });
  }
  const paths = entries.map(([slug]) => `/spots/${slug}`);
  for (const path of paths) revalidatePath(path);
  return NextResponse.json({ ok: true, paths });
}
