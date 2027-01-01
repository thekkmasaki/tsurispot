import { describe, it, expect } from "vitest";
import type { FishingSpot } from "@/types";
import { DIFFICULTY_LABELS, DIFFICULTY_OPTIONS } from "@/types";
import { isFullyBanned, withoutFishingAdvice } from "@/lib/full-ban";
import {
  fishingSpots,
  recommendableSpots,
  getNearbySpots,
  getSpotsByPrefecture,
  getSpotsBySpotType,
} from "@/lib/data/spots";
import { buildRankingSpots } from "@/lib/data/ranking-spots";
import { toListSpot, toMapSpot } from "@/lib/data/list-spot";
import { getWantedSpots } from "@/lib/photo-wanted";
import { isLowQualitySpot } from "@/lib/seo-quality";
import { buildSpotMetaDescription, DESCRIPTION_MIN } from "@/lib/seo/meta-description";
import { buildSpotTitle, DESCRIPTION_MAX, TITLE_MAX } from "@/lib/utils/seo";
import { generateImprovedFAQs, generateSpotTips } from "@/lib/utils/spot-content-generator";
import { spotLine } from "@/lib/llms";
import { getSpotDetails, findNearbySpots, searchSpots } from "@/lib/mcp/tools/spots";
import { getCatchableFish } from "@/lib/mcp/tools/fish";
import { checkFishingRules } from "@/lib/mcp/tools/rules";

/**
 * 全面釣り禁止の釣り場に「釣りを勧める表示」が戻らないことの検証。
 *
 * 発端: 2026-12-24、全面禁止の83か所のうち54か所のページに「初心者OK」が残っていた。
 */
const banned = fishingSpots.filter(isFullyBanned);
const partial = fishingSpots.filter((s) => s.fishingBan?.scope === "partial");

/** 釣行を勧める言い回し */
const PROMO = /初心者|ファミリー|おすすめ|狙え|狙い目|楽しめ|ベストシーズン|定番|手ぶら|安心して|中級者|上級者/;

describe("全面釣り禁止の釣り場から勧める情報が外れている", () => {
  it("対象が存在し、難易度は全件 banned になっている", () => {
    expect(banned.length).toBeGreaterThan(0);
    for (const s of banned) expect(s.difficulty, s.slug).toBe("banned");
  });

  it("釣れる魚・時間帯・仕掛け・攻略メモなどのデータを持たない", () => {
    for (const s of banned) {
      expect(s.catchableFish, s.slug).toEqual([]);
      expect(s.bestTimes, s.slug).toEqual([]);
      expect(s.tackleRecommendations, s.slug).toEqual([]);
      for (const key of ["gearGuides", "tideAdvice", "mazumeInfo", "localTips", "youtubeLinks", "familyInfo"] as const) {
        expect(s[key], `${s.slug}.${key}`).toBeUndefined();
      }
    }
  });

  it("安全メモと本文に、足場の良さや初心者向けなど釣行を勧める言葉が残っていない", () => {
    for (const s of banned) {
      expect(s.safetyLevel, s.slug).not.toBe("safe");
      for (const note of s.safetyNotes ?? []) {
        expect(note, s.slug).toMatch(/死亡事故|禁止しています|利用すること/);
        expect(note, s.slug).not.toMatch(/初心者|安心|良好|安全/);
      }
      // 過去の実績に触れるのは「かつては〜」のような過去形だけ
      if (/狙える|人気/.test(s.description)) {
        expect(s.description, s.slug).toMatch(/かつては|以前は/);
        expect(s.description, s.slug).not.toMatch(/実績が高い|人気が高い|好釣り場。/);
      }
    }
  });

  it("一部禁止と禁止情報なしの釣り場は変えない", () => {
    expect(partial.length).toBeGreaterThan(0);
    for (const s of partial) {
      expect(s.difficulty, s.slug).not.toBe("banned");
      // 真名瀬漁港は、入れる場所の釣果が確かめられないので、もとから魚を載せていない
      if (s.slug !== "manase-gyoko") expect(s.catchableFish.length, s.slug).toBeGreaterThan(0);
    }
    expect(fishingSpots.filter((s) => s.difficulty === "banned").length).toBe(banned.length);
  });

  it("fishingBan を付けるだけで外れ、外せば元のデータに戻る（元データは書き換えない）", () => {
    const base = recommendableSpots.find((s) => s.difficulty === "beginner" && !s.fishingBan)!;
    const withBan: FishingSpot = {
      ...base,
      fishingBan: { scope: "full", reason: "テスト", sourceUrls: ["https://example.lg.jp/"], confirmedAt: "2026-12-24" },
    };
    expect(withoutFishingAdvice(withBan).difficulty).toBe("banned");
    expect(withBan.difficulty).toBe("beginner");
    expect(withBan.catchableFish.length).toBeGreaterThan(0);
    expect(withoutFishingAdvice(base)).toBe(base);
  });
});

describe("一覧・ランキング・近くの釣り場", () => {
  const bannedSlugs = new Set(banned.map((s) => s.slug));

  it("recommendableSpots・ランキング・写真募集に入らない", () => {
    expect(recommendableSpots.length).toBe(fishingSpots.length - banned.length);
    expect(recommendableSpots.some((s) => bannedSlugs.has(s.slug))).toBe(false);
    expect(buildRankingSpots().some((s) => bannedSlugs.has(s.slug))).toBe(false);
    expect(getWantedSpots(fishingSpots).some((s) => bannedSlugs.has(s.slug))).toBe(false);
  });

  it("近く・同じ県・同じタイプの関連スポットに入らない", () => {
    for (const s of banned) {
      const related = [
        ...getNearbySpots(s.latitude, s.longitude, 21),
        ...getSpotsByPrefecture(s.region.prefecture, "", 30),
        ...getSpotsBySpotType(s.spotType, s.region.prefecture, "", 30),
      ];
      expect(related.filter((r) => bannedSlugs.has(r.slug)).map((r) => r.slug), s.slug).toEqual([]);
    }
  });

  it("検索一覧・地図のカードは「初心者」ではなく釣り禁止と表示する", () => {
    for (const s of banned) {
      const card = toListSpot(s);
      expect(DIFFICULTY_LABELS[card.difficulty], s.slug).toMatch(/釣り禁止/);
      expect(DIFFICULTY_LABELS[toMapSpot(s).difficulty], s.slug).toMatch(/釣り禁止/);
      expect(card.isHiddenGem || card.isQuietSpot || card.hasPremiumFish, s.slug).toBe(false);
      expect(card.fishNames, s.slug).toEqual([]);
    }
  });

  it("絞り込み・入力フォームの難易度の選択肢に「釣り禁止」を出さない", () => {
    expect(DIFFICULTY_OPTIONS.map(([key]) => key)).toEqual(["beginner", "intermediate", "advanced", "all"]);
  });
});

describe("スポット詳細の文章", () => {
  it("FAQ は釣りの可否だけに答え、勧める文を含まない", () => {
    for (const s of banned) {
      const faqs = generateImprovedFAQs(s);
      expect(faqs[0].question, s.slug).toBe(`${s.name}は釣り禁止ですか？`);
      expect(faqs[0].answer, s.slug).toContain(s.fishingBan!.reason);
      // reason は禁止の説明として人が書いた文なので、テンプレ側だけを検査する
      const generated = faqs.map((f) => `${f.question}${f.answer}`).join("").replaceAll(s.fishingBan!.reason, "");
      expect(generated, s.slug).not.toMatch(PROMO);
    }
  });

  it("公式未確認の情報は「禁止されています」と言い切らない", () => {
    const unofficial = banned.filter((s) => s.fishingBan!.basis === "unofficial");
    expect(unofficial.length).toBeGreaterThan(0);
    for (const s of unofficial) {
      expect(generateImprovedFAQs(s)[0].answer, s.slug).toContain("公式の公表は未確認");
      expect(buildSpotTitle(s), s.slug).toContain("未確認");
    }
  });

  it("title・description は禁止を先に書き、長さの範囲を守り、釣果があっても釣果型にしない", () => {
    const latestCatch = { latestDate: "2026-12-10", count: 3, fishNames: ["アジ"] };
    for (const s of banned) {
      const title = buildSpotTitle(s, latestCatch);
      expect(title, s.slug).toMatch(/禁止/);
      expect(title, s.slug).not.toMatch(/釣果|アジ/);
      expect([...title].length, s.slug).toBeLessThanOrEqual(TITLE_MAX);
      const desc = buildSpotMetaDescription(s, { latestCatch });
      expect(desc, s.slug).toMatch(/禁止/);
      expect(desc.replaceAll(s.fishingBan!.reason, ""), s.slug).not.toMatch(/釣果|釣れ|楽しめ|初心者/);
      expect([...desc].length, `${s.slug}: ${desc}`).toBeGreaterThanOrEqual(DESCRIPTION_MIN);
      expect([...desc].length, `${s.slug}: ${desc}`).toBeLessThanOrEqual(DESCRIPTION_MAX);
    }
  });

  it("コツは出さず、ページは index に残す", () => {
    for (const s of banned) {
      expect(generateSpotTips(s), s.slug).toEqual([]);
      expect(isLowQualitySpot(s), s.slug).toBe(false);
    }
  });
});

describe("AI向けの応答（MCP・llms.txt）", () => {
  it("詳細・釣れる魚・ルールの応答が禁止だけを伝える", () => {
    for (const s of banned) {
      const detail = getSpotDetails({ slug: s.slug });
      expect(detail.fishingBan, s.slug).toBeDefined();
      expect(detail.difficulty, s.slug).toBeUndefined();
      expect(detail.rules, s.slug).toBeUndefined();
      expect(detail.catchableFish, s.slug).toEqual([]);

      const fish = getCatchableFish({ slug: s.slug }) as { fish: unknown[]; fishingBan?: unknown };
      expect(fish.fish, s.slug).toEqual([]);
      expect(fish.fishingBan, s.slug).toBeDefined();

      const rules = checkFishingRules({ slug: s.slug }) as { spotRules?: unknown; restriction?: { summary: string } };
      expect(rules.spotRules, s.slug).toBeUndefined();
      expect(rules.restriction?.summary, s.slug).toMatch(/釣り禁止/);

      const line = spotLine(s);
      expect(line, s.slug).toContain("難易度: —");
      expect(line, s.slug).toMatch(/全面釣り禁止/);
    }
  });

  it("検索と近くの釣り場に出ない", () => {
    for (const s of banned.slice(0, 20)) {
      const near = findNearbySpots({ latitude: s.latitude, longitude: s.longitude, limit: 20 });
      expect(near.spots.some((x) => x.slug === s.slug), s.slug).toBe(false);
      const hit = searchSpots({ query: s.name, beginnerFriendly: true, limit: 20 });
      expect(hit.spots.some((x) => x.slug === s.slug), s.slug).toBe(false);
    }
  });
});
