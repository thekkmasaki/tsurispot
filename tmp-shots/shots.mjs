import { chromium } from "@playwright/test";
import fs from "node:fs";
const B = "http://localhost:3000", O = "tmp-shots/out/", log = [];
const browser = await chromium.launch();
const IOS = "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Mobile/15E148 Safari/604.1";
const mk = async (ios) => { const c = await browser.newContext(ios ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", userAgent: IOS } : { viewport: { width: 1280, height: 800 }, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  await c.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort())); return c; };
const step = async (name, c, path, fn) => { const p = await c.newPage(); p.on("pageerror", (e) => log.push(name + " エラー " + e.message.slice(0, 500)));
  try { const res = await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 280000 }); await p.waitForTimeout(7000); await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 3000 }).catch(() => {}); log.push(`${name} ${res.status()}`); await fn(p, (f) => p.screenshot({ type: "jpeg", quality: 78, path: O + f + ".jpg" }));
    log.push(`${name} 幅${await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth])}`);
  } catch (e) { log.push(name + " 失敗 " + String(e).slice(0, 400)); await p.screenshot({ path: O + name + "-err.jpg", type: "jpeg" }).catch(() => {}); } await p.close(); };
const to = (p, loc, d = 100) => loc.first().evaluate((e, d) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - d, behavior: "instant" }), d);
for (const [k, c] of [["sp", await mk(true)], ["pc", await mk(false)]]) {
  await step(k + "-home", c, "/", async (p, s) => { await to(p, p.getByRole("heading", { name: "今月おすすめの釣り場" })); await p.waitForTimeout(1500); await to(p, p.getByRole("heading", { name: "今月おすすめの釣り場" })); await p.waitForTimeout(800); await s(k + "-home"); log.push((await p.locator("body").innerText()).split("今月おすすめの釣り場")[1]?.slice(0, 600)); });
  await step(k + "-near", c, "/fishing-spots/near-me", async (p, s) => { await to(p, p.getByText("位置情報が未取得の場合は")); await p.waitForTimeout(800); await s(k + "-near"); });
  await step(k + "-post", c, "/post", async (p, s) => { await s(k + "-post1"); await p.getByLabel("スポット検索").fill("平磯"); await p.waitForTimeout(6000); await s(k + "-post2"); await p.getByRole("button", { name: /平磯海づり公園/ }).first().click(); await p.waitForTimeout(1500); await s(k + "-post3"); });
  await step(k + "-fav", c, "/favorites", async (p, s) => { await s(k + "-fav"); log.push("地図の先 " + (await p.getByRole("link", { name: "地図で探す" }).first().getAttribute("href"))); });
}
await browser.close(); fs.writeFileSync(O + "log.txt", log.join("\n"));
