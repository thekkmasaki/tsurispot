import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { isPrefectureChumBanned } from "@/lib/data/prefecture-chum-ban";
import { getForbiddenMethods, withoutForbiddenMethodText } from "@/lib/utils/spot-rule-consistency";
import {
  buildSeasonTable,
  generateImprovedFAQs,
  generateSeasonDetail,
  generateSpotSummary,
  generateSpotTips,
} from "@/lib/utils/spot-content-generator";

// 2026-12-28 本番確認: 投げ釣り禁止の大井ふ頭で、季節の表が「投げ釣りシーズンの開幕」、
// コツが「遠投すれば沖のポイントも攻略可能」と書いていた件の再発防止
const STATES_BAN = /禁止|できません|できない|不可|行えません/;

function generatedTexts(spot: (typeof fishingSpots)[number]): string[] {
  return [
    ...generateImprovedFAQs(spot).map((f) => f.answer),
    ...generateSpotTips(spot),
    ...buildSeasonTable(spot).map((r) => r.advice),
    ...generateSeasonDetail(spot).map((d) => d.advice),
    generateSpotSummary(spot).recommendedMethod,
  ].flatMap((t) => t.split("。"));
}

function offenders(method: string, words: RegExp): string[] {
  return fishingSpots
    .filter((s) => s.fishingBan?.scope !== "full" && !s.isManagedPond && getForbiddenMethods(s).has(method))
    .flatMap((s) => generatedTexts(s).filter((t) => words.test(t) && !STATES_BAN.test(t)).map((t) => `${s.slug}: ${t}`));
}

describe("禁止の釣り方と自動生成の文", () => {
  it("投げ釣りが禁止の釣り場で、投げ釣り・遠投を勧めない", () => {
    expect(offenders("投げ釣り", /(?<!ちょい)投げ釣り|遠投|サーフキャスティング/)).toEqual([]);
  });

  it("ちょい投げも禁止の釣り場で、ちょい投げを勧めない", () => {
    expect(offenders("ちょい投げ", /ちょい投げ/)).toEqual([]);
  });

  it("まき餌が禁止の釣り場で、サビキ釣り・カゴ釣りを勧めない", () => {
    expect(offenders("サビキ釣り", /(?<!ジグ)サビキ|カゴ釣り|コマセ|アミエビ/)).toEqual([]);
  });

  it("禁止のない釣り場の文は変えない", () => {
    const free = fishingSpots.find((s) => s.spotType === "beach" && getForbiddenMethods(s).size === 0 && !isPrefectureChumBanned(s))!;
    const text = "水温の上昇とともにキスが接岸。投げ釣りシーズンの開幕";
    expect(withoutForbiddenMethodText(free, text)).toBe(text);
  });

  it("禁止を伝える文は残す", () => {
    const ooi = fishingSpots.find((s) => s.slug === "ooi-futo-chuo6")!;
    expect(withoutForbiddenMethodText(ooi, "投げ釣りは禁止です。遠投すれば沖も狙える。")).toBe("投げ釣りは禁止です。");
  });
});
