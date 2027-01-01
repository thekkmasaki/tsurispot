import type { FishingSpot } from "@/types";
import { FieldReportButtons } from "@/components/spots/field-report-buttons";
import {
  acceptedFieldReportKinds,
  allowedFieldReportKinds,
  FIELD_REPORT_LABELS,
  FIELD_REPORT_WINDOW_DAYS,
  isTripKind,
  summarizeFieldReports,
  summarizeTrips,
} from "@/lib/field-report";
import { getFieldReportsAsync } from "@/lib/field-report-store";
import { todayJst } from "@/lib/ugc-validation";

function monthDay(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}月${d}日`;
}

/** 現地の1タップ報告（ログイン不要のボタンと、直近の報告の件数） */
export async function FieldReportSection({
  spot,
}: {
  spot: Pick<FishingSpot, "slug" | "name" | "fishingBan" | "isManagedPond">;
}) {
  const kinds = allowedFieldReportKinds(spot);
  const reports = await getFieldReportsAsync(spot.slug);
  const today = todayJst();
  const trips = summarizeTrips(reports, today, acceptedFieldReportKinds(spot));
  const summary = summarizeFieldReports(reports, today, kinds.filter((k) => !isTripKind(k)));

  return (
    <section aria-label={`${spot.name}の現地の報告`} className="my-4 rounded-xl border bg-card p-3 sm:p-4">
      <h2 className="text-sm font-bold">今日・昨日ここへ行った方へ</h2>
      <p className="mb-2 mt-0.5 text-xs text-muted-foreground">
        {kinds.includes("no_catch")
          ? "釣れなかった日も、1タップで残せます。ログインも入力もいりません。"
          : "現地の様子を1タップで教えてください。ログインも入力もいりません。"}
      </p>
      <FieldReportButtons spotSlug={spot.slug} kinds={kinds} />
      {(trips || summary.length > 0) && (
        <div className="mt-3 border-t pt-2 text-xs">
          <p className="text-muted-foreground">利用者の報告（この{FIELD_REPORT_WINDOW_DAYS}日・公式の情報ではありません）</p>
          {trips && (
            <p className="mt-1 text-sm">
              <span className="font-bold">釣行 {trips.total}回</span>
              {trips.caught + trips.noCatch > 0 && <span className="inline-block">（釣れた {trips.caught}回・釣れなかった {trips.noCatch}回）</span>}
              <span className="ml-1 inline-block whitespace-nowrap text-xs text-muted-foreground">最新 {monthDay(trips.latest)}</span>
            </p>
          )}
          <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
            {summary.map((s) => (
              <li key={s.kind}>
                <span className="font-medium">{FIELD_REPORT_LABELS[s.kind]}</span> {s.count}件（最新 {monthDay(s.latest)}）
              </li>
            ))}
          </ul>
          {summary.some((s) => s.kind === "ban_sign") && (
            <p className="mt-1 text-amber-700">看板やフェンスがある場所では、現地の案内に従ってください。</p>
          )}
        </div>
      )}
    </section>
  );
}
