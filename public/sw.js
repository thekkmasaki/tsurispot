const CACHE_NAME = "tsurispot-v4";
const STATIC_ASSETS = [
  "/favicon.svg",
  "/icon-192.png",
  "/icon-512.png",
];

// 前に開いた釣り場ページの控え（圏外のときだけ使う）
const OFFLINE_CACHE = "tsurispot-offline-v1";
const OFFLINE_MAX_PAGES = 30;
const SPOT_PAGE_RE = /^\/spots\/[a-z0-9-]+$/;
const CSS_RE = /^\/_next\/static\/.+\.css$/;

// インストール: 静的アセットをキャッシュ
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// アクティベート: 古いキャッシュを削除
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME && key !== OFFLINE_CACHE).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

/** 釣り場ページと、その見た目に要る CSS を控えておく。古い控えから消す */
async function keepSpotPage(url, response) {
  const cache = await caches.open(OFFLINE_CACHE);
  const html = await response.text();
  await cache.put(
    url,
    new Response(html, {
      headers: { "Content-Type": "text/html; charset=utf-8", "X-Saved-At": new Date().toISOString() },
    }),
  );
  const cssUrls = [...new Set(html.match(/\/_next\/static\/[^"'\s]+\.css/g) || [])];
  await Promise.all(
    cssUrls.map(async (css) => {
      if (!(await cache.match(css))) await cache.add(css);
    }),
  );
  const pages = (await cache.keys()).filter((req) => SPOT_PAGE_RE.test(new URL(req.url).pathname));
  await Promise.all(pages.slice(0, Math.max(0, pages.length - OFFLINE_MAX_PAGES)).map((req) => cache.delete(req)));
}

/** 控えに「いつの内容か」を必ず付ける。釣り禁止などは後から変わるため */
async function savedSpotPage(url) {
  const saved = await caches.match(url, { cacheName: OFFLINE_CACHE });
  if (!saved) return null;
  const at = new Date(saved.headers.get("X-Saved-At") || Date.now());
  const label = `${at.getFullYear()}年${at.getMonth() + 1}月${at.getDate()}日`;
  const notice =
    '<div role="status" style="position:sticky;top:0;z-index:9999;padding:10px 16px;background:#fef3c7;color:#78350f;font-size:14px;line-height:1.5">' +
    `電波が届かないため、${label}に開いたときの内容を表示しています。釣り禁止などは変わっていることがあります。現地の看板を優先してください。</div>`;
  const html = (await saved.text()).replace(/<body([^>]*)>/, (body) => body + notice);
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

/** ふだんは必ずネットワークの内容を返す。つながらないときだけ控えを使う */
async function handleSpotPage(event, url) {
  try {
    const response = await fetch(event.request);
    if (response.ok) event.waitUntil(keepSpotPage(url, response.clone()).catch(() => {}));
    return response;
  } catch (error) {
    const saved = await savedSpotPage(url).catch(() => null);
    if (saved) return saved;
    throw error;
  }
}

// フェッチ: 静的アセットと、圏外用の釣り場ページだけを扱う。ほかの HTML はキャッシュしない
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // 外部リクエスト・APIはスルー
  if (!url.origin.startsWith(self.location.origin)) return;
  if (url.pathname.startsWith("/api/")) return;

  // Next.jsのRSCリクエスト（クライアントナビゲーション）はスルー
  if (event.request.headers.get("RSC") === "1") return;
  if (event.request.headers.get("Next-Router-State-Tree")) return;

  // 釣り場ページ: ネットワーク優先。圏外のときだけ、前に開いた控えを出す
  if (event.request.mode === "navigate" && SPOT_PAGE_RE.test(url.pathname)) {
    event.respondWith(handleSpotPage(event, url.origin + url.pathname));
    return;
  }

  // 控えたページの CSS（ファイル名に版が入るので中身は変わらない）。ふだんはネットワーク
  if (CSS_RE.test(url.pathname)) {
    event.respondWith(
      fetch(event.request).catch(async (error) => {
        const saved = await caches.match(url.origin + url.pathname, { cacheName: OFFLINE_CACHE });
        if (saved) return saved;
        throw error;
      }),
    );
    return;
  }

  // ほかのHTMLページリクエスト（Accept: text/html）はネットワークのみ、キャッシュしない
  const accept = event.request.headers.get("Accept") || "";
  if (accept.includes("text/html")) return;

  // 静的アセット（画像・フォント）のみキャッシュ — JSバンドルはキャッシュしない（デプロイ時の不整合防止）
  const isStaticAsset =
    url.pathname.startsWith("/images/") ||
    /\.(ico|svg|png|jpg|webp|avif|woff2?)$/.test(url.pathname);

  if (!isStaticAsset) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});

// お気に入りに入れた釣り場を控える（サイト内の移動は navigate にならず、上の控えに入らないため）
self.addEventListener("message", (event) => {
  const { type, slug } = event.data || {};
  if (type !== "keep-spot" || !SPOT_PAGE_RE.test(`/spots/${slug}`)) return;
  const url = `${self.location.origin}/spots/${slug}`;
  event.waitUntil(
    fetch(url)
      .then((response) => (response.ok ? keepSpotPage(url, response) : undefined))
      .catch(() => {}),
  );
});

// プッシュ通知受信
self.addEventListener("push", (event) => {
  let payload = { title: "ツリスポ", body: "" };
  try {
    if (event.data) {
      payload = { ...payload, ...event.data.json() };
    }
  } catch {
    /* ignore */
  }
  const options = {
    body: payload.body || "",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    data: {
      url: payload.url || "/",
    },
    tag: payload.tag || "default",
    renotify: false,
  };
  event.waitUntil(self.registration.showNotification(payload.title, options));
});

// 通知クリック
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "/";
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(targetUrl) && "focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    }),
  );
});
