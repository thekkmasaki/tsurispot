import { describe, expect, it } from "vitest";
import type { PostMeta } from "@/lib/social-store";
import { pickSpotTweets, SPOT_TWEETS_SHOWN } from "@/lib/spot-tweets";

const tweet = (over: Partial<PostMeta> = {}): PostMeta => ({
  id: "tw-1",
  type: "tweet",
  spotSlug: "test-port",
  spotName: "テスト港",
  fishName: "",
  userName: "テスト",
  comment: "今日は風が弱め",
  date: "2027-01-01",
  submittedAt: "2027-01-01T01:00:00.000Z",
  showOnSpot: true,
  ...over,
});
const pick = (posts: PostMeta[]) => pickSpotTweets(posts, "test-port", "2027-01-01");

describe("pickSpotTweets", () => {
  it("載せると選んだつぶやきだけを出す（選択ができる前の投稿は出さない）", () => {
    expect(pick([tweet(), tweet({ id: "tw-old", showOnSpot: undefined })]).map((p) => p.id)).toEqual(["tw-1"]);
  });
  it("釣果投稿と、ほかの釣り場のつぶやきは出さない", () => {
    expect(pick([tweet({ type: "catch" }), tweet({ spotSlug: "other" })])).toEqual([]);
  });
  it("180日より古いものは出さない", () => {
    expect(pick([tweet({ date: "2026-07-05" })])).toHaveLength(1);
    expect(pick([tweet({ date: "2026-07-04" })])).toEqual([]);
  });
  it("新しい順に、決めた件数まで出す", () => {
    const posts = Array.from({ length: 8 }, (_, i) => tweet({ id: `tw-${i}`, submittedAt: `2027-01-01T0${i}:00:00.000Z` }));
    const got = pick(posts).map((p) => p.id);
    expect(got).toHaveLength(SPOT_TWEETS_SHOWN);
    expect(got[0]).toBe("tw-7");
  });
});
