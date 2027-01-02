import type { FishingBan, FishingLimit } from "@/types";

/**
 * 釣り禁止情報の表示ラベル（バナー・要点・県別ルール表・llms.txt・MCP で共通）。
 * 公式で確認できたもの（official）と、二次情報のみのもの（unofficial）を同じ見た目で出し、
 * unofficial には必ず「未確認情報」を付ける。
 */
export function isUnofficialBan(ban: Pick<FishingBan, "basis">): boolean {
  return ban.basis === "unofficial";
}

/** 短いラベル（例: 「釣り禁止」「一部区域が釣り禁止」「一部区域が立入禁止（未確認情報）」） */
export function banShortLabel(ban: Pick<FishingBan, "scope" | "basis" | "open">): string {
  if (ban.open) return ban.open.label;
  if (isUnofficialBan(ban)) {
    return ban.scope === "full" ? "立入禁止の情報あり（未確認情報）" : "一部区域が立入禁止（未確認情報）";
  }
  return ban.scope === "full" ? "釣り禁止" : "一部区域が釣り禁止";
}

/** 一覧のカードに出す釣り禁止の印。登録が無ければ undefined */
export function spotBanLabel(spot: { fishingBan?: FishingBan }): string | undefined {
  return spot.fishingBan ? banShortLabel(spot.fishingBan) : undefined;
}

/** 県別ルール表・MCP の要約ラベル（従来どおり「釣り禁止」「一部区域・条件付きで釣り禁止」＋未確認の明示） */
export function banSummaryLabel(ban: Pick<FishingBan, "scope" | "basis" | "open">): string {
  if (ban.open) return ban.open.label;
  const base = ban.scope === "full" ? "釣り禁止" : "一部区域・条件付きで釣り禁止";
  return isUnofficialBan(ban) ? `${base}との情報あり（公式の公表は未確認）` : base;
}

/** 文中で使う説明（例: 「一部区域・条件付きで釣り禁止」） */
export function banScopeText(ban: Pick<FishingBan, "scope" | "basis" | "open">): string {
  if (ban.open) return ban.open.label;
  const base = ban.scope === "full" ? "全面釣り禁止" : "一部区域・条件付きで釣り禁止";
  return isUnofficialBan(ban) ? `${base}との情報あり（公式の公表は未確認）` : base;
}

/** 釣り方・時間・魚種の制限の要約（例: 「まき餌釣り禁止」「砂浜からの投げ釣りは禁止（未確認情報）」） */
export function limitLabel(limit: Pick<FishingLimit, "label" | "basis">): string {
  return limit.basis === "unofficial" ? `${limit.label}（未確認情報）` : limit.label;
}
