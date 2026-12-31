import type { FishingSpot } from "@/types";

/**
 * 現地の1タップ報告（ログイン不要）。
 *
 * 決まり:
 * - 報告だけで釣り禁止にはしない（fishingBan は出典つきの情報だけ）。画面では必ず「利用者の報告」と書く。
 * - 「禁止の看板があった」は、別の人から2件そろうまで画面に出さない（いたずら1件で釣り場の印象を変えないため）。
 *   1件目から運営へは知らせる。
 * - 全面釣り禁止の釣り場には「釣りができた」「駐車できた」を出さない・受け付けない。
 * - 管理釣り場・釣り堀には「禁止の看板があった」を出さない（営業中の施設に誤解を与えないため）。
 */
export const FIELD_REPORT_KINDS = ["fishable", "ban_sign", "parking_ok"] as const;
export type FieldReportKind = (typeof FIELD_REPORT_KINDS)[number];

export interface FieldReport {
  kind: FieldReportKind;
  /** 報告した日（JST）YYYY-MM-DD */
  date: string;
}

export const FIELD_REPORT_LABELS: Record<FieldReportKind, string> = {
  fishable: "釣りができた",
  ban_sign: "釣り禁止の看板があった",
  parking_ok: "駐車できた",
};

/** 何件そろったら画面に出すか */
const MIN_COUNT_TO_SHOW: Record<FieldReportKind, number> = {
  fishable: 1,
  ban_sign: 2,
  parking_ok: 1,
};

/** 画面に出す報告の期間（日） */
export const FIELD_REPORT_WINDOW_DAYS = 90;

/** DynamoDB のキー（SPOT#{slug} の下に配列で持つ） */
export const FIELD_REPORT_SK = "FIELD_REPORTS";

export function isFieldReportKind(value: unknown): value is FieldReportKind {
  return typeof value === "string" && (FIELD_REPORT_KINDS as readonly string[]).includes(value);
}

/** この釣り場で受け付ける報告の種類 */
export function allowedFieldReportKinds(
  spot: Pick<FishingSpot, "fishingBan" | "isManagedPond">,
): FieldReportKind[] {
  if (spot.fishingBan?.scope === "full") return ["ban_sign"];
  if (spot.isManagedPond) return ["fishable", "parking_ok"];
  return [...FIELD_REPORT_KINDS];
}

export interface FieldReportSummary {
  kind: FieldReportKind;
  count: number;
  /** 一番新しい報告の日 YYYY-MM-DD */
  latest: string;
}

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** 直近の報告を種類ごとに数える。件数が足りない種類と、いま受け付けていない種類は出さない */
export function summarizeFieldReports(
  reports: FieldReport[],
  today: string,
  allowed: FieldReportKind[],
): FieldReportSummary[] {
  return allowed.flatMap((kind) => {
    const dates = reports
      .filter((r) => r.kind === kind)
      .map((r) => r.date)
      .filter((d) => {
        const age = daysBetween(d, today);
        return age >= 0 && age <= FIELD_REPORT_WINDOW_DAYS;
      })
      .sort();
    if (dates.length < MIN_COUNT_TO_SHOW[kind]) return [];
    return [{ kind, count: dates.length, latest: dates[dates.length - 1] }];
  });
}
