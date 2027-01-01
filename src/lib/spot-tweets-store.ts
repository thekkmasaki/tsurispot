import { revalidatePath } from "next/cache";
import { purgeCloudflareUrls } from "@/lib/cloudflare";
import { dbGet, dbUpdateList } from "@/lib/dynamodb";
import { maskPrivateAuthors } from "@/lib/private-author";
import { resolveFeedPosts, type PostMeta } from "@/lib/social-store";
import { pickSpotTweets, SPOT_TWEETS_MAX_REFS, SPOT_TWEETS_SK, type SpotTweetRef } from "@/lib/spot-tweets";
import { todayJst } from "@/lib/ugc-validation";

const TTL_SECONDS = 365 * 24 * 60 * 60;

/** 釣り場ページに出すつぶやきを読む（ビルド時は DynamoDB を叩かない。UGC の他の読み込みと同じ） */
export async function getSpotTweetsAsync(spotSlug: string): Promise<PostMeta[]> {
  if (process.env.NEXT_PHASE === "phase-production-build") return [];
  try {
    const refs = await dbGet<SpotTweetRef[]>(`SPOT#${spotSlug}`, SPOT_TWEETS_SK);
    if (!Array.isArray(refs) || refs.length === 0) return [];
    const posts = await resolveFeedPosts(refs.map((r) => ({ reportId: r.id })));
    // プロフィール非公開の人は名前とプロフィールへのリンクを伏せる（引けなかったときも伏せる）
    const { getUserVisibilityCached } = await import("@/lib/private-author-lookup");
    return await maskPrivateAuthors(pickSpotTweets(posts, spotSlug, todayJst()), getUserVisibilityCached);
  } catch (err) {
    console.error("[spot-tweets] DynamoDB fetch error:", err);
    return [];
  }
}

export async function addSpotTweet(spotSlug: string, id: string): Promise<void> {
  await dbUpdateList<SpotTweetRef>(
    `SPOT#${spotSlug}`,
    SPOT_TWEETS_SK,
    (list) => [{ id }, ...list.filter((r) => r.id !== id)].slice(0, SPOT_TWEETS_MAX_REFS),
    TTL_SECONDS,
  );
  await refreshSpotPage(spotSlug);
}

export async function removeSpotTweet(spotSlug: string, id: string): Promise<void> {
  await dbUpdateList<SpotTweetRef>(
    `SPOT#${spotSlug}`,
    SPOT_TWEETS_SK,
    (list) => (list.some((r) => r.id === id) ? list.filter((r) => r.id !== id) : null),
    TTL_SECONDS,
  );
  await refreshSpotPage(spotSlug);
}

/** 釣り場ページの控えを1ページだけ新しくする */
export async function refreshSpotPage(spotSlug: string): Promise<void> {
  revalidatePath(`/spots/${spotSlug}`);
  await purgeCloudflareUrls([`/spots/${spotSlug}`]);
}
