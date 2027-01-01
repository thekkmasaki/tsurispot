import type { PostMeta } from "@/lib/social-store";

/**
 * 釣り場ページに出すつぶやき。
 *
 * 決まり:
 * - 出すのは、投稿した人が「この釣り場のページにも載せる」を選んだものだけ（showOnSpot）。
 *   この選択ができる前の投稿は、タイムラインだけに出る前提で書かれているので出さない。
 * - 保存するのは投稿番号だけ。本文は投稿の正本から読むので、消した・通報で隠れた投稿は出ない。
 * - 釣果の件数や「最新釣果」の題名には混ぜない（魚種の裏取りがない自由文のため）。
 */
export const SPOT_TWEETS_SK = "SPOT_TWEETS";
/** 1か所に覚えておく投稿番号の数 */
export const SPOT_TWEETS_MAX_REFS = 50;
/** ページに出す件数と期間 */
export const SPOT_TWEETS_SHOWN = 5;
export const SPOT_TWEETS_WINDOW_DAYS = 180;

export interface SpotTweetRef {
  id: string;
}

/** 正本から引いた投稿のうち、この釣り場のページに出してよいものを新しい順に選ぶ */
export function pickSpotTweets(posts: PostMeta[], spotSlug: string, today: string): PostMeta[] {
  const todayMs = Date.parse(`${today}T00:00:00Z`);
  return posts
    .filter((p) => {
      if (p.type !== "tweet" || p.showOnSpot !== true || p.spotSlug !== spotSlug) return false;
      const age = (todayMs - Date.parse(`${p.date}T00:00:00Z`)) / 86_400_000;
      return age >= 0 && age <= SPOT_TWEETS_WINDOW_DAYS;
    })
    .sort((a, b) => (b.submittedAt ?? b.date).localeCompare(a.submittedAt ?? a.date))
    .slice(0, SPOT_TWEETS_SHOWN);
}
