import { describe, it, expect } from "vitest";
import { fishingSpots } from "../spots";

// へら鮒専門の釣り堀が「初心者OK」になっていないこと（2026-12-25 リール「中部の釣り堀TOP9」に「ヘラは敷居が高いよ」とコメント）。
// 専用の竿・エサ作り・繊細なウキのアタリが要る釣りで、魚種図鑑でも中級にしている。
// 例外は、初心者向けの道具一式の貸し出しか、金魚釣りの池があることを公式で確認できた所だけ。
const BEGINNER_OK: Record<string, string> = {
  "saitama-satte-kamiougiike": "初心者セットの貸し竿が無料（公式）",
  "mikuniike-herabuna-kazo": "初心者用の道具を無料貸出（公式）",
  "saitama-toda-doman-herabuna-tsuriba": "道具込みの金魚つり場を併設（公式）",
  "kanagawa-kiyokawa-tsukushi-fishing-center": "金魚釣りコーナーあり（公式）",
  "fukushima-sukagawa-amusepark-super-fishing": "屋内の金魚釣りが主（公式）",
};

describe("へら鮒専門の釣り堀の難易度", () => {
  const heraOnly = fishingSpots.filter(
    (s) => s.isManagedPond && s.catchableFish.length > 0 && s.catchableFish.every((cf) => cf.fish.slug === "herabuna")
  );

  it("対象の施設がある", () => {
    expect(heraOnly.length).toBeGreaterThan(50);
  });

  it("例外の施設以外は初心者向けにしない", () => {
    const bad = heraOnly
      .filter((s) => (s.difficulty === "beginner" || s.difficulty === "all") && !BEGINNER_OK[s.slug])
      .map((s) => `${s.slug} ${s.name}`);
    expect(bad).toEqual([]);
  });

  it("例外の施設は公開中で、へら鮒専門のまま", () => {
    const slugs = new Set(heraOnly.map((s) => s.slug));
    for (const slug of Object.keys(BEGINNER_OK)) expect(slugs.has(slug), slug).toBe(true);
  });
});
