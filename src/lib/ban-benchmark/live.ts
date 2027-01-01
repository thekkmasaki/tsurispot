import type { FishingSpot } from "@/types";
import { fishingSpots, dedupRedirects } from "@/lib/data/spots";
import { predictFromSpot, type BanPrediction, type BanQuestion } from "./score";
import questionsJson from "./questions.json";
import questions2701Json from "./questions-2027-01.json";

export const banQuestions = questionsJson as BanQuestion[];
/** 2027-01-01 に作った新しい99問。前の200問は直すのに使ったので、別の問題で測る */
export const banQuestions2701 = questions2701Json as BanQuestion[];

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

/** 公開中の slug を優先し、統合で消えた slug は転送先で採点する */
export function resolveBenchmarkSpot(slug: string): FishingSpot | undefined {
  return bySlug.get(slug) ?? bySlug.get(dedupRedirects.get(slug) ?? "");
}

export function predictLive(slug: string): BanPrediction | undefined {
  const spot = resolveBenchmarkSpot(slug);
  return spot && predictFromSpot(spot);
}
