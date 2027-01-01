/**
 * サーバー専用: 公開情報で確かめた釣果の読み書き。
 *
 * 対象の釣り場は spot-public-catches.json のキーだけ（2027-01 に4か所で始め、4週間後の数字で広げるか決める）。
 * 毎週の更新は DynamoDB に保存するので、マージも本番の反映も要らない（/api/admin/spot-public-catches）。
 * DynamoDB に無い・読めないときは、リポジトリの控えを出す。
 */
import { cache } from "react";
import seedJson from "./spot-public-catches.json";
import { pickNewerPublicCatches, type SpotPublicCatches } from "@/lib/spot-public-catches";

const SEED: Readonly<Record<string, SpotPublicCatches>> = seedJson;
const SK = "PUBLIC_CATCHES";

export const publicCatchSlugs: readonly string[] = Object.keys(SEED);

export const getSpotPublicCatches = cache(async (slug: string): Promise<SpotPublicCatches | null> => {
  if (!Object.hasOwn(SEED, slug)) return null;
  const seed = SEED[slug];
  // ビルド中は DynamoDB を読まない（catch-reports.ts と同じ）
  if (process.env.NEXT_PHASE === "phase-production-build") return seed;
  try {
    const { dbGet } = await import("@/lib/dynamodb");
    return pickNewerPublicCatches(seed, await dbGet<SpotPublicCatches>(`SPOT#${slug}`, SK));
  } catch (err) {
    console.error("[spot-public-catches] 取得に失敗:", err);
    return seed;
  }
});

export async function saveSpotPublicCatches(slug: string, value: SpotPublicCatches): Promise<void> {
  const { dbPut } = await import("@/lib/dynamodb");
  await dbPut(`SPOT#${slug}`, SK, value);
}
