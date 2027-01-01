import type { FishingSpot } from "@/types";

/**
 * 現地の1タップ報告（ログイン不要）。
 *
 * 決まり:
 * - 報告だけで釣り禁止にはしない（fishingBan は出典つきの情報だけ）。画面では必ず「利用者の報告」と書く。
 * - 「禁止の看板があった」は、別の人から2件そろうまで画面に出さない（いたずら1件で釣り場の印象を変えないため）。
 *   1件目から運営へは知らせる。
 * - 「釣れた」「釣れなかった」は、釣れなかった日も同じ重さで残す釣行の記録。1人・1か所・1日に1回だけ数える。
 *   魚の名前が要る釣果投稿とは別に集計し、釣果の件数や「最新釣果」の題名には混ぜない。
 * - 「釣りができた」は 2027-01 までのボタン。押された分は結果の分からない釣行として数え続ける。
 * - 全面釣り禁止の釣り場には「釣れた」「釣れなかった」「駐車できた」を出さない・受け付けない。
 * - 管理釣り場・釣り堀には「禁止の看板があった」を出さない（営業中の施設に誤解を与えないため）。
 */
export const FIELD_REPORT_KINDS = ["caught", "no_catch", "ban_sign", "parking_ok", "fishable"] as const;
export type FieldReportKind = (typeof FIELD_REPORT_KINDS)[number];

export interface FieldReport {
  kind: FieldReportKind;
  /** 報告した日（JST）YYYY-MM-DD */
  date: string;
}

/** 釣行の結果。同じ日・同じ釣り場では、どれか1つだけ残せる */
export const TRIP_KINDS: readonly FieldReportKind[] = ["caught", "no_catch", "fishable"];

export function isTripKind(kind: FieldReportKind): boolean {
  return TRIP_KINDS.includes(kind);
}

export const FIELD_REPORT_LABELS: Record<FieldReportKind, string> = {
  caught: "釣れた",
  no_catch: "釣れなかった",
  fishable: "釣りができた",
  ban_sign: "釣り禁止の看板があった",
  parking_ok: "駐車できた",
};

/** 何件そろったら画面に出すか */
const MIN_COUNT_TO_SHOW: Record<FieldReportKind, number> = {
  caught: 1,
  no_catch: 1,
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

/** この釣り場に出すボタン */
export function allowedFieldReportKinds(
  spot: Pick<FishingSpot, "fishingBan" | "isManagedPond">,
): FieldReportKind[] {
  if (spot.fishingBan?.scope === "full") return ["ban_sign"];
  if (spot.isManagedPond) return ["caught", "no_catch", "parking_ok"];
  return ["caught", "no_catch", "ban_sign", "parking_ok"];
}

/** API で受け付ける種類。控えに残った古いページの「釣りができた」も受け取る */
export function acceptedFieldReportKinds(spot: Pick<FishingSpot, "fishingBan" | "isManagedPond">): FieldReportKind[] {
  const kinds = allowedFieldReportKinds(spot);
  return kinds.includes("caught") ? [...kinds, "fishable"] : kinds;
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

export interface TripSummary {
  total: number;
  caught: number;
  noCatch: number;
  /** 一番新しい釣行の日 YYYY-MM-DD */
  latest: string;
}

/** 直近の釣行の回数。受け付けていない釣り場（全面釣り禁止）と、0回のときは null */
export function summarizeTrips(reports: FieldReport[], today: string, accepted: FieldReportKind[]): TripSummary | null {
  const rows = summarizeFieldReports(reports, today, accepted.filter(isTripKind));
  if (rows.length === 0) return null;
  const count = (kind: FieldReportKind) => rows.find((r) => r.kind === kind)?.count ?? 0;
  return {
    total: rows.reduce((n, r) => n + r.count, 0),
    caught: count("caught"),
    noCatch: count("no_catch"),
    latest: rows.map((r) => r.latest).sort().at(-1)!,
  };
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
