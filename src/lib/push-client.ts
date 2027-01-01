/**
 * 通知（Web Push）の登録で、画面側が共通で使う処理。
 *
 * 1つのブラウザの宛先は1つで、週1の釣果・朝の釣行指数・お気に入りの動き・ログインした人へのお知らせが同じ宛先を使う。
 * そのため「このブラウザに宛先があるか」では、どの通知に登録したかは分からない。種類ごとの印を
 * localStorage に持ち、やめるときもサーバーの登録だけを消す（ブラウザの宛先を消すと、ほかの通知も止まる）。
 */
export const PUSH_FLAGS = {
  weekly: "tsurispot-weekly-push",
  morning: "tsurispot-index-push",
  news: "tsurispot-news-push",
} as const;

export type PushList = keyof typeof PUSH_FLAGS;

export function readPushFlag(list: PushList): boolean {
  try {
    return localStorage.getItem(PUSH_FLAGS[list]) === "1";
  } catch {
    return false;
  }
}

export function writePushFlag(list: PushList, on: boolean): void {
  try {
    if (on) localStorage.setItem(PUSH_FLAGS[list], "1");
    else localStorage.removeItem(PUSH_FLAGS[list]);
  } catch {
    // 保存できない環境では、次に開いたときに未登録の表示へ戻るだけ
  }
}

export type PushSupport = "ok" | "ios-needs-home" | "unsupported";

/** iPhone・iPad の Safari は、ホーム画面に追加して開いたときだけ通知を受け取れる */
export function detectPushSupport(): PushSupport {
  if (typeof window === "undefined") return "unsupported";
  if ("Notification" in window && "serviceWorker" in navigator && "PushManager" in window) return "ok";
  const isIOS =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return isIOS ? "ios-needs-home" : "unsupported";
}

export function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i++) outputArray[i] = rawData.charCodeAt(i);
  return outputArray;
}

async function fetchPublicKey(): Promise<string> {
  const res = await fetch("/api/push/public-key", { cache: "no-store" });
  if (!res.ok) throw new Error(`public-key ${res.status}`);
  const data = (await res.json()) as { publicKey?: unknown };
  if (typeof data.publicKey !== "string" || !data.publicKey) throw new Error("public-key empty");
  return data.publicKey;
}

/** 宛先が今の公開鍵で作られたものか。鍵を替えたあとの古い宛先には送れない */
function usesKey(sub: PushSubscription, key: Uint8Array): boolean {
  const current = sub.options?.applicationServerKey;
  if (!current) return true;
  const bytes = new Uint8Array(current);
  return bytes.length === key.length && bytes.every((b, i) => b === key[i]);
}

/** 通知を許可してもらい、このブラウザの宛先を返す。許可されなければ null（失敗は例外） */
export async function requestPushSubscription(): Promise<PushSubscription | null> {
  // 許可の画面は、押した直後に出さないとブラウザに止められる。鍵を取りに行く前に聞く
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return null;
  const key = urlBase64ToUint8Array(await fetchPublicKey());
  const reg = await navigator.serviceWorker.ready;
  const existing = await reg.pushManager.getSubscription();
  if (existing && usesKey(existing, key)) return existing;
  if (existing) await existing.unsubscribe();
  return reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: key as BufferSource,
  });
}

export async function currentPushSubscription(): Promise<PushSubscription | null> {
  const reg = await navigator.serviceWorker.ready;
  return reg.pushManager.getSubscription();
}
