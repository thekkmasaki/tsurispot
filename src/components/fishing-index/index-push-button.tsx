"use client";
/**
 * 「80点以上の日だけ通知する」購読ボタン（案③）。
 * - 匿名 OK: /api/push/subscribe-index にお気に入り＋行動圏シグナルを同送する
 * - お気に入りが変わったら購読内容を再送して追随する
 * - 解除はサーバー側の登録だけ消す（週報など他の購読は壊さない）
 */
import { useCallback, useEffect, useState } from "react";
import { Bell, BellOff } from "lucide-react";
import { trackPush } from "@/lib/analytics";
import {
  currentPushSubscription,
  detectPushSupport,
  readPushFlag,
  requestPushSubscription,
  writePushFlag,
  type PushSupport,
} from "@/lib/push-client";

function readRecentSlugs(): string[] {
  try {
    const raw = localStorage.getItem("tsurispot-recently-viewed");
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr)
      ? arr
          .map((s: { slug?: string }) => s?.slug)
          .filter((s): s is string => typeof s === "string")
      : [];
  } catch {
    return [];
  }
}

function readSavedLocation(): { lat: number; lng: number } | null {
  try {
    const raw = localStorage.getItem("tsurispot_user_location");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.latitude === "number" &&
      typeof parsed?.longitude === "number" &&
      Date.now() - (parsed.timestamp ?? 0) < 3600000
    ) {
      return { lat: parsed.latitude, lng: parsed.longitude };
    }
  } catch {
    // noop
  }
  return null;
}

interface IndexPushButtonProps {
  favorites: string[];
  /** 説明文つきの枠で出す（お気に入りの画面用）。通知に対応しないブラウザでは枠ごと出さない */
  card?: boolean;
}

export function IndexPushButton({ favorites, card = false }: IndexPushButtonProps) {
  const [support, setSupport] = useState<PushSupport | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const s = detectPushSupport();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 対応状況はブラウザでしか分からない
    setSupport(s);
    if (s !== "ok" || !readPushFlag("morning")) return;
    currentPushSubscription()
      .then((sub) => setSubscribed(!!sub))
      .catch(() => {});
  }, []);

  const postSubscription = useCallback(
    async (sub: PushSubscription) => {
      const res = await fetch("/api/push/subscribe-index", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subscription: sub.toJSON(),
          favorites,
          recentSlugs: readRecentSlugs(),
          location: readSavedLocation(),
        }),
      });
      if (!res.ok) throw new Error(`subscribe-index ${res.status}`);
    },
    [favorites],
  );

  // お気に入りが変わったら購読内容を追随させる
  useEffect(() => {
    if (!subscribed || favorites.length === 0) return;
    currentPushSubscription()
      .then((sub) => (sub ? postSubscription(sub) : undefined))
      .catch(() => {});
  }, [subscribed, favorites, postSubscription]);

  if (support === null || support === "unsupported") return null;
  // お気に入りをすべて外したあとも、登録中の人には「やめる」ボタンを残す
  if (favorites.length === 0 && !subscribed) return null;

  const handleSubscribe = async () => {
    setLoading(true);
    setMessage("");
    try {
      const sub = await requestPushSubscription();
      if (!sub) {
        if (Notification.permission === "denied") {
          trackPush({ action: "permission_denied", list: "morning" });
          setMessage("通知がブロックされています。ブラウザの設定で、ツリスポの通知を許可してください。");
        }
        return;
      }
      await postSubscription(sub);
      writePushFlag("morning", true);
      setSubscribed(true);
      setMessage("登録しました。お気に入りの釣り場が80点以上の朝に、お知らせします。");
      trackPush({ action: "subscribe", list: "morning" });
    } catch (e) {
      console.error("[index-push] subscribe error", e);
      setMessage("登録できませんでした。時間をおいて、もう一度お試しください。");
      trackPush({ action: "error", list: "morning" });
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
        const res = await fetch("/api/push/subscribe-index", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: sub.endpoint }),
        });
        if (!res.ok) throw new Error(`unsubscribe-index ${res.status}`);
      }
      writePushFlag("morning", false);
      setSubscribed(false);
      setMessage("通知をやめました。");
      trackPush({ action: "unsubscribe", list: "morning" });
    } catch (e) {
      console.error("[index-push] unsubscribe error", e);
      setMessage("解除できませんでした。時間をおいて、もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  const control =
    support === "ios-needs-home" ? (
      <p className="text-xs text-muted-foreground">
        iPhoneでは、Safariの共有ボタンから「ホーム画面に追加」して、追加したツリスポを開くと登録できます。
      </p>
    ) : (
      <div>
        {subscribed ? (
          <button
            type="button"
            onClick={handleUnsubscribe}
            disabled={loading}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-700"
          >
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            通知ON（毎朝・80点以上の日のみ）
            <BellOff className="ml-1 h-3 w-3 opacity-60" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubscribe}
            disabled={loading}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted"
          >
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            80点以上の日だけ通知する
          </button>
        )}
        <p role="status" className={message ? "mt-1.5 text-xs text-muted-foreground" : "sr-only"}>
          {message}
        </p>
      </div>
    );

  if (!card) return control;
  return (
    <section aria-label="朝の釣行指数の通知" className="mb-6 rounded-xl border bg-card p-4">
      <p className="text-sm font-bold">行くのによい朝だけ、スマホに通知</p>
      <p className="mb-3 mt-1 text-sm text-muted-foreground">
        お気に入りの釣り場の潮・風・天気を毎朝見て、80点以上の日だけお知らせします。
      </p>
      {control}
    </section>
  );
}
