import type { FishingBan, FishingLimit } from "@/types";

/**
 * 禁止・制限の表示が無かった海の釣り場を、県ごとに確かめた結果（2026-12-31〜）。
 *
 * - 県ごとに1ファイル。公式の案内（国・県・市町・港や漁港の管理者・漁協・施設）を先に読み、釣り場に当てはめた。
 * - 公式の公表を確認できず、具体的な二次情報だけのものは basis: "unofficial"（画面に「未確認情報」と出る）
 * - 調べた釣り場の数、見つからなかった場所、残る疑問は docs/fishing-ban-pref/<県>.md
 * - 競合サイトの文章・データは使わない。出典にもしない。
 *
 * 県のPRどうしがぶつからないように、下の2か所の「// 北海道」などの行のすぐ後ろへ1行ずつ足す。
 */
export interface PrefBanEntry {
  /** 釣り禁止・立入禁止（全面か一部）。spotBanOverrides に合流する */
  fishingBan?: FishingBan;
  /** 釣り方・時間・期間の制限。applyFishingLimits で付く */
  fishingLimit?: FishingLimit;
  /** 本文を丸ごと差し替える（元の本文が、できない釣りを勧めているとき） */
  description?: string;
  /** 元の本文の先頭に足す注記 */
  notice?: string;
  /** 一部禁止のうち、釣れる場所や時期が限られるもの。「初心者向け」「安全」を外す */
  limitedAccess?: true;
  /** できない釣り方が「釣れる魚」に残るとき: 魚の slug → 新しい釣り方。null はその魚を外す */
  methods?: Record<string, string | null>;
}
