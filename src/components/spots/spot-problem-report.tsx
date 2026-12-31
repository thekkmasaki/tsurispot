"use client";

import { useState } from "react";
import { ChevronLeft, Flag } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/toast";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  SPOT_REPORT_DETAIL_MAX,
  SPOT_REPORT_REASONS,
  spotReportLabel,
  type SpotReportReason,
} from "@/lib/spot-report";

/**
 * スポットの「問題を報告」。Googleマップと同じく、種類を選ぶ → 必要なら詳細 → 送信。
 * ログイン・メールアドレスは不要。variant="icon" はスポット名の横、"link" はページ下部の出典欄で使う。
 */
export function SpotProblemReport({
  spotSlug,
  spotName,
  variant = "icon",
}: {
  spotSlug: string;
  spotName: string;
  variant?: "icon" | "link";
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<SpotReportReason | null>(null);
  const [detail, setDetail] = useState("");
  const [sending, setSending] = useState(false);

  const reset = () => {
    setReason(null);
    setDetail("");
    setSending(false);
  };

  const submit = async () => {
    if (!reason || sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/spot-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spotSlug, reason, detail }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "送信に失敗しました");
      toast.success("報告を受け付けました。確認して反映します。ご協力ありがとうございます。");
      setOpen(false);
      reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "送信に失敗しました");
      setSending(false);
    }
  };

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="この釣り場の問題を報告"
          title="問題を報告"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-gray-50 p-3 text-muted-foreground transition-all hover:bg-gray-100 active:scale-90"
        >
          <Flag className="size-5" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-2"
        >
          <Flag className="size-3.5" />
          この釣り場の問題を報告する（釣り禁止・位置の間違いなど）
        </button>
      )}

      <Sheet
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) reset();
        }}
      >
        <SheetContent side="bottom" className="mx-auto max-h-[85vh] max-w-lg overflow-y-auto rounded-t-2xl pb-6">
          <SheetHeader className="pb-0">
            <SheetTitle>問題を報告</SheetTitle>
            <SheetDescription>
              {reason ? spotReportLabel(reason) : `${spotName}についてどんな問題を報告しますか？`}
            </SheetDescription>
          </SheetHeader>

          {!reason ? (
            <ul className="mx-4 divide-y rounded-xl border">
              {SPOT_REPORT_REASONS.map((r) => (
                <li key={r.value}>
                  <button
                    type="button"
                    onClick={() => setReason(r.value)}
                    className="w-full px-4 py-3.5 text-left text-sm hover:bg-muted/50"
                  >
                    {r.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-4 space-y-3">
              <label className="block text-sm font-medium" htmlFor="spot-report-detail">
                詳しい内容（任意）
              </label>
              <textarea
                id="spot-report-detail"
                value={detail}
                onChange={(e) => setDetail(e.target.value.slice(0, SPOT_REPORT_DETAIL_MAX))}
                rows={4}
                placeholder="例：2026年10月から堤防の先端が立入禁止になっていました（現地の看板で確認）"
                className="w-full rounded-lg border bg-background p-3 text-sm"
              />
              <p className="text-xs text-muted-foreground">
                個人情報は書かないでください。いただいた報告は運営が確認してから反映します。
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setReason(null)}
                  className="inline-flex items-center gap-1 rounded-lg border px-3 py-2.5 text-sm"
                >
                  <ChevronLeft className="size-4" />
                  戻る
                </button>
                <button
                  type="button"
                  onClick={submit}
                  disabled={sending}
                  className={cn(
                    "flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground",
                    sending && "opacity-60",
                  )}
                >
                  {sending ? "送信中…" : "報告する"}
                </button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
