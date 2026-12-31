/** お気に入りに入れた釣り場のページを、圏外でも見られるよう Service Worker に控えさせる（public/sw.js） */
export function keepSpotOffline(slug: string): void {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  navigator.serviceWorker.controller?.postMessage({ type: "keep-spot", slug });
}
