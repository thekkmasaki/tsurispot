import type { FishingSpot } from "@/types";
import { fishingSpots, dedupRedirects } from "@/lib/data/spots";
import { predictFromSpot, type BanPrediction, type BanQuestion } from "./score";
import questionsJson from "./questions.json";

export const banQuestions = questionsJson as BanQuestion[];

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

/** 公開中の slug を優先し、統合で消えた slug は転送先で採点する */
export function resolveBenchmarkSpot(slug: string): FishingSpot | undefined {
  return bySlug.get(slug) ?? bySlug.get(dedupRedirects.get(slug) ?? "");
}

export function predictLive(slug: string): BanPrediction | undefined {
  const spot = resolveBenchmarkSpot(slug);
  return spot && predictFromSpot(spot);
}
