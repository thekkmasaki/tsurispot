"use client";

import { useEffect, useState } from "react";
import { Bell, BellOff } from "lucide-react";
import { trackPush } from "@/lib/analytics";
import { IphonePushSteps } from "./iphone-push-steps";
import {
  currentPushSubscription,
  detectPushSupport,
  readPushFlag,
  requestPushSubscription,
  writePushFlag,
  type PushSupport,
} from "@/lib/push-client";

/**
 * 「毎週の釣果」の通知（毎週月曜）の登録ボタン。ログインなしで使える。
 * 登録できたら、サーバーがその人だけに確認の通知を1通送る。届けば、月曜の通知も届く。
 */
export function PushSubscribe({ className }: { className?: string }) {
  const [support, setSupport] = useState<PushSupport | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const s = detectPushSupport();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 対応状況はブラウザでしか分からない
    setSupport(s);
    if (s !== "ok") return;
    setBlocked(Notification.permission === "denied");
    if (!readPushFlag("weekly")) return;
    currentPushSubscription()
      .then((sub) => setSubscribed(!!sub))
      .catch(() => {});
  }, []);

  if (support === null || support === "unsupported") return null;

  const handleSubscribe = async () => {
    setLoading(true);
    setMessage("");
    try {
      const sub = await requestPushSubscription();
      if (!sub) {
        const denied = Notification.permission === "denied";
        setBlocked(denied);
        if (denied) trackPush({ action: "permission_denied", list: "weekly" });
        return;
      }
      const res = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sub.toJSON()),
      });
      if (!res.ok) throw new Error(`subscribe ${res.status}`);
      writePushFlag("weekly", true);
      setSubscribed(true);
      setMessage("登録しました。毎週月曜に、今週の釣果をお知らせします。");
      trackPush({ action: "subscribe", list: "weekly" });
    } catch (e) {
      console.error("[push] subscribe error", e);
      setMessage("登録できませんでした。時間をおいて、もう一度お試しください。");
      trackPush({ action: "error", list: "weekly" });
    } finally {
      setLoading(false);
    }
  };

  const handleUnsubscribe = async () => {
    setLoading(true);
    setMessage("");
    try {
      const sub = await currentPushSubscription();
      if (sub) {
        const res = await fetch("/api/push/subscribe", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: sub.endpoint }),
        });
        if (!res.ok) throw new Error(`unsubscribe ${res.status}`);
      }
      writePushFlag("weekly", false);
      setSubscribed(false);
      setMessage("通知をやめました。");
      trackPush({ action: "unsubscribe", list: "weekly" });
    } catch (e) {
      console.error("[push] unsubscribe error", e);
      setMessage("解除できませんでした。時間をおいて、もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside
      aria-label="毎週の釣果の通知"
      className={`google-anno-skip rounded-2xl border bg-card p-4 sm:p-5 ${className ?? ""}`}
    >
      <p className="text-base font-bold">毎週の釣果をスマホに通知</p>
      <p className="mt-1 text-sm text-muted-foreground">
        毎週月曜に1回だけお知らせします。ログインはいりません。いつでもやめられます。
      </p>
      {support === "ios-needs-home" ? (
        <div className="mt-3">
          <IphonePushSteps />
        </div>
      ) : blocked ? (
        <p className="mt-3 text-sm">
          通知がブロックされています。ブラウザの設定で、ツリスポの通知を許可してください。
        </p>
      ) : (
        <button
          type="button"
          onClick={subscribed ? handleUnsubscribe : handleSubscribe}
          disabled={loading}
          className={`mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold disabled:opacity-50 ${
            subscribed
              ? "border text-muted-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {subscribed ? <BellOff className="size-4" aria-hidden="true" /> : <Bell className="size-4" aria-hidden="true" />}
          {subscribed ? "毎週の通知をやめる" : "毎週の釣果を受け取る"}
        </button>
      )}
      <p role="status" className={message ? "mt-2 text-sm" : "sr-only"}>
        {message}
      </p>
    </aside>
  );
}
