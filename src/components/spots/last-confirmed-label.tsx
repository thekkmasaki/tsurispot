import { CircleCheck } from "lucide-react";
import { formatConfirmedMonth } from "@/lib/data/last-confirmed-catch";

/** 釣れる魚の1件に付ける「最終確認 2026年12月」または「目安」。意味は LastConfirmedNote で1回だけ説明する */
export function LastConfirmedLabel({ month }: { month: string | undefined }) {
  if (!month) return <p className="mt-1 text-xs text-muted-foreground">目安</p>;
  return (
    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-700">
      <CircleCheck className="size-3" aria-hidden="true" />
      最終確認 {formatConfirmedMonth(month)}
    </p>
  );
}

export function LastConfirmedNote({ confirmedCount }: { confirmedCount: number }) {
  return (
    <p className="mb-3 text-xs text-muted-foreground">
      {confirmedCount > 0
        ? "「最終確認」は、この釣り場の日付つきの釣果記録で確かめられた、いちばん新しい月です。「目安」は記録がまだ見つかっていない魚で、釣れないという意味ではありません。"
        : "この釣り場では、日付つきの釣果記録がまだ見つかっていません。下の魚は「目安」としてご覧ください。"}
    </p>
  );
}
