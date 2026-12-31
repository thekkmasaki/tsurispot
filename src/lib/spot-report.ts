// スポットの「問題を報告」（Googleマップの「問題を報告」相当）の選択肢。
// 画面（components/spots/spot-problem-report.tsx）と API（app/api/spot-report）で共有する。

export const SPOT_REPORT_REASONS = [
  { value: "fishing-ban", label: "釣り禁止・立入禁止になっています" },
  { value: "closed", label: "閉鎖・工事中で入れません" },
  { value: "location", label: "地図上の位置が間違っています" },
  { value: "name", label: "名前が間違っています" },
  { value: "facilities", label: "駐車場・トイレなどの設備情報が間違っています" },
  { value: "fish", label: "釣れる魚・釣り方の情報が間違っています" },
  { value: "duplicate", label: "同じ釣り場が別のページにもあります" },
  { value: "other", label: "その他または複数の間違いがあります" },
] as const;

export type SpotReportReason = (typeof SPOT_REPORT_REASONS)[number]["value"];

export const SPOT_REPORT_DETAIL_MAX = 1000;

export function isSpotReportReason(value: unknown): value is SpotReportReason {
  return typeof value === "string" && SPOT_REPORT_REASONS.some((r) => r.value === value);
}

export function spotReportLabel(reason: SpotReportReason): string {
  return SPOT_REPORT_REASONS.find((r) => r.value === reason)?.label ?? reason;
}
