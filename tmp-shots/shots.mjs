import { chromium } from "@playwright/test";
import fs from "node:fs";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const B = "http://localhost:3000"; const log = []; const sent = [];
const browser = await chromium.launch();
const jst = (d) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(new Date(Date.now() - d * 864e5));
const session = { user: { name: "見本", nickname: "見本の太郎", tsuriId: "u1" }, expires: "2099-01-01T00:00:00.000Z" };
async function page(w, { store = {}, login = false } = {}) {
  const c = await browser.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 1.5, isMobile: w < 600, hasTouch: w < 600, locale: "ja-JP", timezoneId: "Asia/Tokyo", serviceWorkers: "block" });
  await c.addInitScript((s) => { if (sessionStorage.getItem("x")) return; sessionStorage.setItem("x", "1"); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, { "tsurispot-cookie-consent": "denied", "tsurispot-pwa-install-dismissed": String(Date.now()), ...store });
  await c.route("**/*", (r) => { const u = new URL(r.request().url());
    if (u.pathname === "/api/field-report" || u.pathname === "/api/posts/tweet") { sent.push(u.pathname + " " + r.request().postData()); return r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); }
    if (login && u.pathname === "/api/auth/session") return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(session) });
    return u.hostname === "localhost" ? r.continue() : r.abort(); });
  const p = await c.newPage(); await p.goto; return p;
}
const go = async (p, path) => { await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 240000 }); await p.waitForTimeout(6000); await p.addStyleTag({ content: "nextjs-portal{display:none!important}" }); };
const shot = (p, n) => p.screenshot({ type: "jpeg", quality: 75, path: `tmp-shots/out/${n}.jpg` });
const step = async (n, f) => { try { await f(); } catch (e) { log.push(n + " 失敗 " + String(e).slice(0, 300)); } };
const plan = (d) => ({ "tsurispot-trip-plans": JSON.stringify([{ slug: "numazu-port", name: "沼津港", date: jst(d) }]) });
await step("聞く", async () => {
  const p = await page(390, { store: plan(1) }); await go(p, "/"); const r = p.getByRole("region", { name: "釣行の結果" });
  log.push("翌日: " + (await r.count())); await shot(p, "1-ask");
  await r.getByRole("button", { name: "釣れた", exact: true }).click(); await p.waitForTimeout(1500); await shot(p, "2-caught"); log.push("答えたあと: " + (await r.innerText()).replace(/\n/g, " / "));
  await go(p, "/"); log.push("次に開いた: " + (await r.count()) + " 残り " + (await p.evaluate(() => localStorage.getItem("tsurispot-trip-plans"))));
});
await step("当日", async () => { const p = await page(390, { store: plan(0) }); await go(p, "/"); log.push("当日: " + (await p.getByRole("region", { name: "釣行の結果" }).count())); });
await step("8日後", async () => { const p = await page(390, { store: plan(8) }); await go(p, "/"); log.push("8日後: " + (await p.getByRole("region", { name: "釣行の結果" }).count())); });
await step("行かなかった", async () => { const p = await page(1280, { store: plan(2) }); await go(p, "/"); await shot(p, "3-pc"); const n = sent.length; await p.getByRole("button", { name: "行かなかった" }).click(); await go(p, "/"); log.push("行かなかったあと: " + (await p.getByRole("region", { name: "釣行の結果" }).count()) + " 送信 " + (sent.length - n)); });
await step("いく", async () => { const p = await page(390); await go(p, "/spots/numazu-port"); const b = p.getByRole("button", { name: /明日 .*を選択/ }).first(); await b.click(); await p.getByRole("button", { name: /^明日沼津港に行く$/ }).first().click(); await p.waitForTimeout(800); await shot(p, "4-plan"); log.push("予定: " + (await p.evaluate(() => localStorage.getItem("tsurispot-trip-plans"))) + " 幅" + (await p.evaluate(() => document.documentElement.scrollWidth + "/" + innerWidth))); });
await step("つぶやき欄", async () => { for (const [w, n] of [[390, "5-spot"], [1280, "6-spot-pc"]]) { const p = await page(w); await go(p, "/spots/numazu-port"); const tabs = p.getByRole("tab"); for (let i = 0; i < (await tabs.count()) && !(await p.locator("#spot-tweets").isVisible()); i++) { await tabs.nth(i).click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(600); } const s = p.locator("#spot-tweets"); await s.scrollIntoViewIfNeeded(); await s.screenshot({ path: `tmp-shots/out/${n}.png` }); } const p = await page(390); await go(p, "/spots/kozu-kaigan6"); log.push("つぶやき0件の釣り場の欄: " + (await p.locator("#spot-tweets").count())); });
await step("投稿", async () => { const p = await page(390, { login: true }); await go(p, "/post"); await p.getByLabel("投稿本文").fill("朝から2時間。風が弱めでした。"); await p.getByRole("button", { name: "場所を付ける" }).click(); await p.getByLabel("スポット検索").fill("沼津港"); await p.waitForTimeout(6000); await p.locator("main li button").first().click(); await p.waitForTimeout(500); await shot(p, "7-post"); const c = p.getByRole("checkbox"); log.push("初めのチェック: " + (await c.isChecked())); await p.getByRole("button", { name: "投稿する" }).click(); await p.waitForTimeout(1500); await go(p, "/post"); await p.getByLabel("投稿本文").fill("2回目"); await p.getByRole("button", { name: "場所を付ける" }).click(); await p.getByLabel("スポット検索").fill("沼津港"); await p.waitForTimeout(4000); await p.locator("main li button").first().click(); await p.getByRole("checkbox").check(); await p.getByRole("button", { name: "投稿する" }).click(); await p.waitForTimeout(1500); });
log.push(...sent.map((s) => "送信 " + s));
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
