import type { FishingSpot } from "@/types";

/**
 * 安全メモ（safetyNotes）のうち、釣り禁止・立入禁止に触れているもの。
 *
 * 2026-12-25 点検: safetyLevel が "safe" の釣り場は安全メモを画面に出さないため、
 * 「釣り禁止区域あり」と登録済みの40か所で、その注意がどこにも表示されていなかった。
 * これらのメモには公式の出典が付いていないので、fishingBan（出典つきの釣り禁止）とは分け、
 * 「未確認のメモ」として見せる。
 */
const ACCESS_NOTE = /釣り禁止|立入禁止|立ち入り禁止|立入制限/;

type AccessNoteSpot = Pick<FishingSpot, "safetyNotes" | "fishingBan" | "rules">;

/** 出典つきの釣り禁止・立入禁止区域が登録済みなら、そちらを見せるので空を返す */
export function getUnverifiedAccessNotes(spot: AccessNoteSpot): string[] {
  if (spot.fishingBan) return [];
  if (spot.rules?.restrictedAreas?.some((a) => a.trim().length > 0)) return [];
  return (spot.safetyNotes ?? []).filter((note) => ACCESS_NOTE.test(note));
}

/** 安全メモの欄（注意・危険のときだけ出る）に出ないため、別に出す必要があるメモ */
export function getHiddenAccessNotes(spot: AccessNoteSpot & Pick<FishingSpot, "safetyLevel" | "isKuchikomiSpot">): string[] {
  const shownInSafetyCard =
    spot.safetyLevel === "caution" ||
    spot.safetyLevel === "danger" ||
    (spot.isKuchikomiSpot === true && spot.safetyLevel === "safe");
  return shownInSafetyCard ? [] : getUnverifiedAccessNotes(spot);
}
