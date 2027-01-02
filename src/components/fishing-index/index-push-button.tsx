"use client";
/**
 * お気に入りの釣り場の通知の登録ボタン。
 * - morning: 80点以上の朝だけ（/api/push/subscribe-index。お気に入り＋行動圏シグナルを同送する）
 * - news: 新しい釣果・禁止の変更があった日だけ（/api/push/subscribe-news。お気に入りだけを送る）
 * - ログイン不要
 * - お気に入りが変わったら購読内容を再送して追随する
 * - 解除はサーバー側の登録だけ消す（週報など他の購読は壊さない）
 */
import { useCallback, useEffect, useState } from "react";
import { Bell, BellOff } from "lucide-react";
import { trackPush } from "@/lib/analytics";
import { IphonePushSteps } from "@/components/notifications/iphone-push-steps";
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

const LISTS = {
  morning: {
    api: "/api/push/subscribe-index",
    label: "朝の釣行指数の通知",
    heading: "行くのによい朝だけ、スマホに通知",
    lead: "お気に入りの釣り場の潮・風・天気を毎朝見て、80点以上の日だけお知らせします。",
    off: "80点以上の日だけ通知する",
    on: "通知ON（毎朝・80点以上の日のみ）",
    done: "登録しました。お気に入りの釣り場が80点以上の朝に、お知らせします。",
  },
  news: {
    api: "/api/push/subscribe-news",
    label: "お気に入りの動きの通知",
    heading: "釣果や禁止に動きがあったら、スマホに通知",
    lead: "お気に入りの釣り場（20か所まで）に新しい釣果が載ったときと、禁止の情報が変わったときに、1日1回までお知らせします。",
    off: "動きがあった日だけ通知する",
    on: "通知ON（動きがあった日のみ）",
    done: "登録しました。お気に入りの釣り場に動きがあった日に、お知らせします。",
  },
} as const;

interface IndexPushButtonProps {
  favorites: string[];
  /** どの通知か */
  list?: keyof typeof LISTS;
  /** 説明文つきの枠で出す（お気に入りの画面用）。通知に対応しないブラウザでは枠ごと出さない */
  card?: boolean;
}

export function IndexPushButton({ favorites, list = "morning", card = false }: IndexPushButtonProps) {
  const t = LISTS[list];
  const [support, setSupport] = useState<PushSupport | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const s = detectPushSupport();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 対応状況はブラウザでしか分からない
    setSupport(s);
    if (s !== "ok" || !readPushFlag(list)) return;
    currentPushSubscription()
      .then((sub) => setSubscribed(!!sub))
      .catch(() => {});
  }, [list]);

  const postSubscription = useCallback(
    async (sub: PushSubscription) => {
      const res = await fetch(t.api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subscription: sub.toJSON(),
          favorites,
          ...(list === "morning" && { recentSlugs: readRecentSlugs(), location: readSavedLocation() }),
        }),
      });
      if (!res.ok) throw new Error(`subscribe ${list} ${res.status}`);
    },
    [favorites, list, t.api],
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
          trackPush({ action: "permission_denied", list });
          setMessage("通知がブロックされています。ブラウザの設定で、ツリスポの通知を許可してください。");
        }
        return;
      }
      await postSubscription(sub);
      writePushFlag(list, true);
      setSubscribed(true);
      setMessage(t.done);
      trackPush({ action: "subscribe", list });
    } catch (e) {
      console.error("[index-push] subscribe error", e);
      setMessage("登録できませんでした。時間をおいて、もう一度お試しください。");
      trackPush({ action: "error", list });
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
        const res = await fetch(t.api, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: sub.endpoint }),
        });
        if (!res.ok) throw new Error(`unsubscribe ${list} ${res.status}`);
      }
      writePushFlag(list, false);
      setSubscribed(false);
      setMessage("通知をやめました。");
      trackPush({ action: "unsubscribe", list });
    } catch (e) {
      console.error("[index-push] unsubscribe error", e);
      setMessage("解除できませんでした。時間をおいて、もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  const control =
    support === "ios-needs-home" ? (
      card && list === "morning" ? (
        // お気に入りの画面では、すぐ上の「動きの通知」の枠に手順のボタンがある
        <p className="text-sm">受け取り方は、上の「iPhoneで受け取る手順を見る」と同じです。</p>
      ) : (
        <IphonePushSteps favorites />
      )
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
            {t.on}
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
            {t.off}
          </button>
        )}
        <p role="status" className={message ? "mt-1.5 text-xs text-muted-foreground" : "sr-only"}>
          {message}
        </p>
      </div>
    );

  if (!card) return control;
  return (
    <section aria-label={t.label} className="google-anno-skip mb-6 rounded-xl border bg-card p-4">
      <p className="text-sm font-bold">{t.heading}</p>
      <p className="mb-3 mt-1 text-sm text-muted-foreground">
        {t.lead}
      </p>
      {control}
    </section>
  );
}
