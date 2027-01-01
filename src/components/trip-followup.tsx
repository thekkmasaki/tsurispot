"use client";

import { useEffect, useState } from "react";
import { Fish, FishOff, X } from "lucide-react";
import { useBottomLayer } from "@/components/layout/bottom-layer";
import { trackFieldReport } from "@/lib/analytics";
import { dueTripPlan, readTripPlans, saveTripPlans, withoutPlan, type TripPlan } from "@/lib/trip-plans";

type Result = "caught" | "no_catch";

const todayJst = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(new Date());
const doneKey = (p: TripPlan, kind: Result) => `field-report:${p.slug}:${kind}:${p.date}`;

function answered(p: TripPlan): boolean {
  try {
    return (["caught", "no_catch"] as const).some((k) => localStorage.getItem(doneKey(p, k)) === "1");
  } catch {
    return false;
  }
}

function monthDay(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}月${d}日`;
}

/**
 * 行く予定を入れた人に、行った日の翌日から7日のあいだ、次にサイトを開いたときに結果を1回だけ聞く。
 * 通知・メールは送らない。答えは釣り場ページの1タップ報告と同じ所に、行った日の日付で残す。
 */
export function TripFollowup() {
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canShow = useBottomLayer("followup", plan !== null);

  useEffect(() => {
    const today = todayJst();
    // 釣り場ページのボタンでもう答えた予定は聞かない
    const open = readTripPlans().filter((p) => !answered(p));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlan(dueTripPlan(open, today));
  }, []);

  if (!canShow || !plan) return null;

  const forget = () => saveTripPlans(withoutPlan(readTripPlans(), plan.slug, plan.date));
  const close = () => {
    forget();
    setPlan(null);
  };

  const send = async (kind: Result) => {
    if (sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/field-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spotSlug: plan.slug, kind, date: plan.date }),
      });
      if (res.ok) {
        trackFieldReport({ spotSlug: plan.slug, kind, source: "followup" });
        try {
          localStorage.setItem(doneKey(plan, kind), "1");
        } catch {
          /* 保存できなくても報告は済んでいる */
        }
        forget();
        setResult(kind);
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error ?? "送れませんでした。時間をおいてお試しください");
        // 全面禁止になったなど、もう受け付けない釣り場は次から聞かない
        if (res.status === 400 || res.status === 403) forget();
      }
    } catch {
      setError("通信エラーが発生しました。もう一度お試しください");
    }
    setSending(false);
  };

  return (
    // 位置は PWA の案内と同じ（固定広告の上）。広告を隠さず、座標で避ける
    <div
      role="region"
      aria-label="釣行の結果"
      className="fixed bottom-[calc(215px+env(safe-area-inset-bottom,0px))] left-3 right-3 z-40 rounded-xl border border-sky-200 bg-white p-3 text-gray-800 shadow-lg md:bottom-6 md:left-auto md:right-6 md:w-96"
    >
      <div className="flex items-start gap-2">
        <p className="min-w-0 flex-1 text-sm font-bold" role="status">
          {result ? "記録しました。ありがとうございます。" : `${monthDay(plan.date)}の${plan.name}、どうでしたか？`}
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="閉じる"
          className="-mr-2 -mt-2 flex size-11 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      {result === "caught" && (
        <a
          href={`/spots/${plan.slug}#catch-report`}
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          釣れた魚の名前も残す（ログインはいりません）
        </a>
      )}
      {!result && (
        <>
          <div className="mt-1 flex gap-2">
            {(
              [
                ["caught", "釣れた", Fish],
                ["no_catch", "釣れなかった", FishOff],
              ] as const
            ).map(([kind, label, Icon]) => (
              <button
                key={kind}
                type="button"
                disabled={sending}
                onClick={() => send(kind)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-2 text-sm font-medium hover:bg-gray-50 disabled:opacity-60"
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-gray-500">釣り場ページの釣行の回数に入ります</p>
            <button
              type="button"
              onClick={close}
              className="min-h-[44px] shrink-0 px-1 text-xs text-gray-600 underline-offset-2 hover:underline"
            >
              行かなかった
            </button>
          </div>
        </>
      )}
      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
