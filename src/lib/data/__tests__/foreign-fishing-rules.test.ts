import { describe, expect, it } from "vitest";
import {
  FOREIGN_RULES_CONTENT,
  FOREIGN_RULES_PATHS,
  FOREIGN_RULES_SIGNS,
  FOREIGN_RULES_SOURCES,
} from "@/lib/data/foreign-fishing-rules";
import {
  FOREIGN_PREFECTURE_NAMES,
  FOREIGN_REGION_NAMES,
  type ForeignLang,
} from "@/lib/data/foreign-prefecture-names";
import { prefectures, regionGroupOrder } from "@/lib/data/prefectures";
import { countPrefectureBans, getPrefectureRestrictedSpots } from "@/lib/data/prefecture-restricted-spots";
import { fishingSpots } from "@/lib/data/spots";

const LANGS: ForeignLang[] = ["en", "zh-Hans", "zh-Hant"];

/** すべての文字列を「項目の場所 → 文」にする。配列の件数の違いも場所の違いとして出る */
function flatten(value: unknown, at = ""): [string, string][] {
  if (typeof value === "string") return [[at, value]];
  return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) => flatten(v, `${at}/${k}`));
}

const texts = Object.fromEntries(LANGS.map((l) => [l, flatten(FOREIGN_RULES_CONTENT[l])])) as Record<
  ForeignLang,
  [string, string][]
>;
const japaneseWords = (s: string) => [...s.matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1]).sort();
const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();

describe("外国語の釣りルールページの文章", () => {
  it("3言語で項目がそろい、空の文が無い", () => {
    for (const lang of LANGS) {
      expect(texts[lang].map(([at]) => at).sort(), lang).toEqual(texts.en.map(([at]) => at).sort());
      expect(texts[lang].filter(([, s]) => s.trim() === ""), lang).toEqual([]);
    }
  });

  it("看板と出典の全項目に訳がある", () => {
    for (const lang of LANGS) {
      const c = FOREIGN_RULES_CONTENT[lang];
      expect(Object.keys(c.signs.meanings).sort()).toEqual(FOREIGN_RULES_SIGNS.map((s) => s.id).sort());
      expect(Object.keys(c.sources).sort()).toEqual(FOREIGN_RULES_SOURCES.map((s) => s.id).sort());
    }
  });

  it("件数などの差し込み場所と電話番号が3言語で同じ", () => {
    const en = new Map(texts.en);
    for (const lang of LANGS) {
      for (const [at, s] of texts[lang]) {
        expect(placeholders(s), `${lang}${at}`).toEqual(placeholders(en.get(at)!));
      }
      expect(FOREIGN_RULES_CONTENT[lang].emergency.items.map((i) => i.number)).toEqual(["118", "119", "110"]);
      expect(FOREIGN_RULES_CONTENT[lang].emergency.hotline).toContain("050-3816-2787");
    }
  });

  it("[[ ]] の外に訳し忘れの仮名が無く、中国語の2つは同じ日本語を引いている", () => {
    for (const lang of LANGS) {
      const leftovers = texts[lang].filter(([, s]) => /[ぁ-ゖァ-ヺ]/.test(s.replace(/\[\[.+?\]\]/g, "")));
      expect(leftovers, lang).toEqual([]);
    }
    const hant = new Map(texts["zh-Hant"]);
    for (const [at, s] of texts["zh-Hans"]) expect(japaneseWords(s), at).toEqual(japaneseWords(hant.get(at)!));
  });

  it("繁体字に簡体字が、簡体字に繁体字が混ざっていない", () => {
    const simplifiedOnly = /[钓鱼规区县岛广东为与这说们]/;
    const traditionalOnly = /[釣魚規區縣島廣東為與這說們]/;
    const strip = (s: string) => s.replace(/\[\[.+?\]\]/g, "").replace(/“遊漁券”|「遊漁券」/g, "");
    expect(texts["zh-Hant"].filter(([, s]) => simplifiedOnly.test(strip(s)))).toEqual([]);
    expect(texts["zh-Hans"].filter(([, s]) => traditionalOnly.test(strip(s)))).toEqual([]);
  });

  it("ページは3つだけ", () => {
    expect(Object.values(FOREIGN_RULES_PATHS)).toEqual(["/en/fishing-rules", "/zh-cn/fishing-rules", "/zh-tw/fishing-rules"]);
  });
});

describe("外国語の県名", () => {
  it("47都道府県と8地方が3言語でそろい、重複が無い", () => {
    expect(Object.keys(FOREIGN_PREFECTURE_NAMES)).toEqual(prefectures.map((p) => p.slug));
    expect(Object.keys(FOREIGN_REGION_NAMES)).toEqual([...regionGroupOrder]);
    for (const lang of LANGS) {
      const names = prefectures.map((p) => FOREIGN_PREFECTURE_NAMES[p.slug][lang]);
      expect(names.every((name) => name.trim().length > 0)).toBe(true);
      expect(new Set(names).size).toBe(47);
    }
  });
});

describe("県別の釣り禁止の数", () => {
  const counts = countPrefectureBans();

  it("登録データの全件を数え、県別ルールページの表と同じ数になる", () => {
    const sum = [...counts.values()].reduce((n, c) => n + c.full + c.partial, 0);
    expect(sum).toBe(fishingSpots.filter((s) => s.fishingBan).length);
    expect([...counts.keys()].filter((name) => !prefectures.some((p) => p.name === name))).toEqual([]);
    for (const p of prefectures) {
      const levels = getPrefectureRestrictedSpots(p.name).map((r) => r.restriction.level);
      expect(counts.get(p.name)?.full ?? 0, p.name).toBe(levels.filter((l) => l === "ban-full").length);
      expect(counts.get(p.name)?.partial ?? 0, p.name).toBe(levels.filter((l) => l === "ban-partial").length);
    }
  });
});
