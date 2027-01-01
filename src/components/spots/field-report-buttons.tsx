"use client";

import { useEffect, useState } from "react";
import { Ban, Camera, Car, Check, Fish, FishOff, PenLine } from "lucide-react";
import { trackFieldReport } from "@/lib/analytics";
import { FIELD_REPORT_LABELS, isTripKind, type FieldReportKind } from "@/lib/field-report";
import { cn } from "@/lib/utils";

const ICONS = { caught: Fish, no_catch: FishOff, fishable: Fish, ban_sign: Ban, parking_ok: Car } as const;

function doneKey(slug: string, kind: FieldReportKind): string {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(new Date());
  return `field-report:${slug}:${kind}:${today}`;
}

export function FieldReportButtons({ spotSlug, kinds }: { spotSlug: string; kinds: FieldReportKind[] }) {
  const [done, setDone] = useState<FieldReportKind[]>([]);
  const [sending, setSending] = useState<FieldReportKind | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 今日すでに押したボタンを復元する（SSR と食い違わないようマウント後に読む）
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDone(kinds.filter((k) => localStorage.getItem(doneKey(spotSlug, k)) === "1"));
    } catch {
      /* localStorage が使えない環境では復元しない */
    }
  }, [spotSlug, kinds]);

  // 「釣れた」と「釣れなかった」は、その日どちらか1つだけ
  const tripDone = done.some(isTripKind);
  const isLocked = (kind: FieldReportKind) => done.includes(kind) || (tripDone && isTripKind(kind));

  const send = async (kind: FieldReportKind) => {
    if (sending || isLocked(kind)) return;
    setSending(kind);
    setError(null);
    try {
      const res = await fetch("/api/field-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spotSlug, kind }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        setDone((prev) => [...prev, kind]);
        trackFieldReport({ spotSlug, kind });
        try {
          localStorage.setItem(doneKey(spotSlug, kind), "1");
        } catch {
          /* 保存できなくても報告は済んでいる */
        }
      } else {
        setError(data.error ?? "報告を送れませんでした");
      }
    } catch {
      setError("通信エラーが発生しました。もう一度お試しください");
    }
    setSending(null);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {kinds.map((kind) => {
          const Icon = done.includes(kind) ? Check : ICONS[kind];
          return (
            <button
              key={kind}
              type="button"
              onClick={() => send(kind)}
              disabled={sending !== null || isLocked(kind)}
              className={cn(
                "inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-sm font-medium transition-colors",
                done.includes(kind)
                  ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                  : "bg-background hover:bg-muted disabled:opacity-60",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {FIELD_REPORT_LABELS[kind]}
            </button>
          );
        })}
      </div>
      <p role="status" className="mt-2 text-xs text-emerald-700 empty:hidden">
        {done.length > 0 ? "報告を受け取りました。ありがとうございます。" : ""}
      </p>
      {done.includes("caught") && (
        <a
          href="#catch-report"
          className="mt-1 flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-primary underline-offset-2 hover:underline"
        >
          <PenLine className="size-4 shrink-0" aria-hidden="true" />
          釣れた魚の名前も残す（ログインはいりません）
        </a>
      )}
      {done.length > 0 && (
        <a
          href="#spot-photo-upload"
          className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-primary underline-offset-2 hover:underline"
        >
          <Camera className="size-4 shrink-0" aria-hidden="true" />
          {done.includes("ban_sign") ? "看板の写真があれば載せる（ログインが必要）" : "足場や駐車場の写真があれば載せる（ログインが必要）"}
        </a>
      )}
      {error && (
        <p role="alert" className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
