// next.config.ts（→ spots.ts）から読まれるため相対パスで書く
import type { FishingSpot } from "../types";

/**
 * 全面釣り禁止（fishingBan.scope === "full"）の釣り場から「釣りを勧める情報」を外す。
 *
 * 2026-12-24: 全面禁止の83か所のうち54か所に「初心者OK」が残り、難易度・FAQ・釣れる魚・おすすめ装備も
 * 警告バナーと並んで出ていた。元データを1件ずつ書き換えると、次に禁止を登録した釣り場でまた同じことが起きる。
 * そこで spots.ts の統合パイプラインの最後でこの関数を通し、fishingBan を付けるだけで
 * 一覧・検索・ランキング・ガイド・FAQ・MCP・llms.txt のすべてから勧める情報が消えるようにした。
 *
 * - 元データ（spots-*.ts）は変えない。禁止が解けたら fishingBan を外すだけで元の表示に戻る。
 * - 名前・住所・座標・設備・ルール・本文（禁止の事実を書いたもの）は残す。
 * - 安全メモは「初心者向き」「子供連れでも安心」などが混ざるため、死亡事故・禁止・代わりの釣り場に触れたものだけ残す（2026-12-25）。
 * - 一部禁止（partial）は対象外。
 */
export function isFullyBanned(spot: Pick<FishingSpot, "fishingBan">): boolean {
  return spot.fishingBan?.scope === "full";
}

/** 全面禁止でも残す安全メモ（死亡事故・禁止の理由・代わりの釣り場）。足場や装備の案内は釣りに来る前提なので外す */
const KEEP_SAFETY_NOTE = /死亡事故|禁止しています|利用すること/;

/** 全面禁止なら勧める情報を外した複製を、それ以外は同じ参照を返す */
export function withoutFishingAdvice(spot: FishingSpot): FishingSpot {
  if (!isFullyBanned(spot)) return spot;
  const safetyNotes = spot.safetyNotes?.filter((note) => KEEP_SAFETY_NOTE.test(note));
  return {
    ...spot,
    difficulty: "banned",
    catchableFish: [],
    bestTimes: [],
    tackleRecommendations: [],
    gearGuides: undefined,
    tideAdvice: undefined,
    mazumeInfo: undefined,
    localTips: undefined,
    youtubeLinks: undefined,
    familyInfo: undefined,
    // 「安全」のバッジは釣りに来てよいように見えるため外す（注意・危険は残す）
    safetyLevel: spot.safetyLevel === "safe" ? undefined : spot.safetyLevel,
    safetyNotes: safetyNotes?.length ? safetyNotes : undefined,
    hasRentalRod: false,
    rentalDetail: undefined,
  };
}
