import { describe, it, expect } from "vitest";
import { fishingSpots } from "../../data/spots";
import {
  generateImprovedFAQs,
  generateTimeAdvice,
  isChumBanned,
  withoutChumAdvice,
} from "../spot-content-generator";

// 2026-12-25 御宿岩和田港: 「港内は撒き餌禁止」の警告を出した釣り場で、FAQの定型文が
// 「コマセは少量ずつ撒いて群れを留める」と撒き餌を勧めていた件の再発防止。
// ルールに書かれた禁止（「コマセ禁止」など）はそのまま出してよいので、勧める言い回しだけを見る。
const RECOMMENDS_CHUM = /コマセは少量|コマセカゴ|コマセで寄せ|コマセを効かせ|コマセワーク|コマセと付けエサ|コマセとウキ|撒いて群れ/;

describe("withoutChumAdvice", () => {
  const banned = { rules: { castingAllowed: true, lureAllowed: true, chumAllowed: false, fishingLicenseRequired: false } };
  it("撒き餌禁止なら撒き餌に触れる文だけを外す", () => {
    expect(withoutChumAdvice(banned, "ハリスは1〜1.5号がよい。コマセは少量ずつ撒いて群れを留める")).toBe("ハリスは1〜1.5号がよい");
  });
  it("撒き餌禁止でなければそのまま", () => {
    const text = "ハリスは1〜1.5号がよい。コマセは少量ずつ撒いて群れを留める";
    expect(withoutChumAdvice({}, text)).toBe(text);
  });
  it("禁止情報の本文に撒き餌の禁止があれば撒き餌禁止として扱う", () => {
    expect(
      isChumBanned({
        fishingBan: { scope: "partial", reason: "港内は撒き餌（コマセ）禁止とされています。", sourceUrls: [], confirmedAt: "2026-12-25" },
      })
    ).toBe(true);
  });
});

describe("撒き餌禁止の釣り場の定型文", () => {
  it("御宿岩和田港は撒き餌禁止として扱われる", () => {
    const spot = fishingSpots.find((s) => s.slug === "onjuku-iwawada-kou-e8");
    expect(spot).toBeDefined();
    expect(isChumBanned(spot!)).toBe(true);
  });

  it("FAQと時間帯のアドバイスで撒き餌を勧めない", () => {
    const offenders = fishingSpots
      .filter(isChumBanned)
      .filter((s) => RECOMMENDS_CHUM.test(JSON.stringify(generateImprovedFAQs(s)) + generateTimeAdvice(s)))
      .map((s) => s.slug);
    expect(offenders).toEqual([]);
  });
});
