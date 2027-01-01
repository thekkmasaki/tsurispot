import { chromium } from "@playwright/test";
import fs from "node:fs";
const B = "http://localhost:3000", O = "tmp-shots/out/", log = [];
const browser = await chromium.launch();
const base = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" };
const IOS = "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Mobile/15E148 Safari/604.1";
async function ctx(extra = {}, init) {
  const c = await browser.newContext({ ...base, ...extra });
  await c.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
  // 登録先には送らない。画面の変わり方だけを見る
  await c.route("**/api/push/*subscribe*", (r) => r.fulfill({ json: { success: true, ok: true } }));
  await c.route("**/api/push/morning*", (r) => r.fulfill({ json: { success: true, ok: true } }));
  if (init) await c.addInitScript(init);
  return c;
}
const fakePush = () => {
  const sub = { endpoint: "https://example.invalid/x", options: {}, toJSON: () => ({ endpoint: "https://example.invalid/x", keys: { p256dh: "a", auth: "b" } }), unsubscribe: async () => true };
  let cur = null; const pm = { getSubscription: async () => cur, subscribe: async () => (cur = sub) };
  Object.defineProperty(navigator.serviceWorker, "ready", { get: () => Promise.resolve({ pushManager: pm }) });
  let perm = "default"; Object.defineProperty(Notification, "permission", { get: () => perm }); Notification.requestPermission = async () => (perm = "granted");
};
const fav = () => localStorage.setItem("tsurispot-favorites", JSON.stringify(["tsuruga-shinko-fukui", "kemigawahama-tottei", "azure-maiko"]));
async function open(c, name, path) {
  const p = await c.newPage(); p.on("pageerror", (e) => log.push(name + " エラー " + e.message.slice(0, 1200)));
  const res = await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 240000 });
  await p.waitForTimeout(6000); await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
  await p.getByRole("button", { name: "拒否" }).click({ timeout: 2000 }).catch(() => {});
  const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); log.push(`${name} ${res.status()} 幅${w}`);
  return p;
}
async function at(p, text, file) {
  const ok = await p.evaluate((m) => { const el = [...document.querySelectorAll("main *")].find((e) => e.getClientRects().length && e.textContent.includes(m) && ![...e.children].some((c) => c.textContent.includes(m))); if (!el) return false; scrollTo({ top: el.getBoundingClientRect().top + scrollY - 200, behavior: "instant" }); return true; }, text);
  log.push(`${file} [${text}] ${ok ? "あり" : "なし"}`); await p.waitForTimeout(700); await p.screenshot({ type: "jpeg", quality: 80, path: O + file + ".jpg" });
}
const safe = (n, f) => f().catch((e) => log.push(n + " 失敗 " + String(e).slice(0, 400)));
await safe("chouka", async () => {
  const p = await open(await ctx({}, fakePush), "chouka", "/chouka"); await at(p, "毎週の釣果をスマホに通知", "web-1-before");
  await p.getByRole("button", { name: /通知を(受け取る|オン)|受け取る/ }).first().click({ timeout: 5000 }); await p.waitForTimeout(2500); await p.screenshot({ type: "jpeg", quality: 80, path: O + "web-2-after.jpg" });
});
await safe("ios", async () => {
  const p = await open(await ctx({ userAgent: IOS }, () => { delete window.PushManager; delete window.Notification; }), "ios", "/chouka"); await at(p, "毎週の釣果をスマホに通知", "web-3-ios");
});
await safe("fav", async () => {
  const c = await ctx(); await c.addInitScript(fakePush); await c.addInitScript(fav);
  const p = await open(c, "favorites", "/favorites"); await p.screenshot({ type: "jpeg", quality: 80, path: O + "web-4-fav.jpg" }); await at(p, "LINEでまとめて見る", "web-5-fav-line");
  fs.writeFileSync(O + "fav.txt", await p.evaluate(() => document.querySelector("main").innerText));
});
for (const f of fs.readdirSync(O).filter((f) => f.endsWith(".html"))) await safe(f, async () => {
  const p = await browser.newPage({ viewport: { width: 390, height: 600 }, deviceScaleFactor: 2 }); await p.goto("file://" + process.cwd() + "/" + O + f); await p.screenshot({ type: "jpeg", quality: 85, fullPage: true, path: O + f.replace(".html", ".jpg") });
});
await browser.close(); fs.writeFileSync(O + "log.txt", log.join("\n"));
