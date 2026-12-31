import { chromium } from "@playwright/test";
import fs from "node:fs";
import { execSync } from "node:child_process";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const B = "http://localhost:3000";
const opt = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo",
  userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" };
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...opt, serviceWorkers: "block" });
// 外のサイトには何も送らない
await ctx.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
const log = []; const cons = new Set();
async function shot(name, path, text, n = 1) {
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message.slice(0, 200)));
  p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|ERR_FAILED|ClientFetchError/.test(m.text())) cons.add(m.text().slice(0, 6000)); });
  try {
    const res = await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 180000 });
    await p.waitForTimeout(4000);
    await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 2000 }).catch(() => {});
    if (text) {
      const el = p.getByText(text).first();
      await el.waitFor({ state: "attached", timeout: 15000 });
      await el.evaluate((e) => { for (let x = e; x; x = x.parentElement) if (x.tagName === "DETAILS") x.open = true; window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 110); });
      await p.waitForTimeout(2500);
      await el.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await p.waitForTimeout(1200);
    }
    for (let i = 0; i < n; i++) {
      await p.screenshot({ type: "jpeg", quality: 72, path: `tmp-shots/out/${name}${n > 1 ? "-" + (i + 1) : ""}.jpg` });
      await p.evaluate(() => window.scrollBy(0, 720)); await p.waitForTimeout(700);
    }
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    log.push(`${name} ${res.status()} はみ出し=${over} エラー=${errs.join(" | ") || "なし"}`);
  } catch (e) { log.push(`${name} 失敗 ${String(e).slice(0, 300)}`); await p.screenshot({ type: "jpeg", quality: 72, path: `tmp-shots/out/${name}-NG.jpg` }).catch(() => {}); }
  await p.close();
}
await ctx.route("**/api/field-report", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }));
await shot("20-936-上高地の梓川", "/spots/azusagawa-kamikochi-trout", null, 3);
await shot("21-936-巴波川", "/spots/uzumagawa-tochigishi-kura-a13", null, 3);
await shot("22-936-奥四万湖から四万川へ", "/spots/oku-shimako6", null, 2);
await shot("23-936-琵琶湖は遊漁券なし", "/spots/biwako-nagahama-ko", /漁協|遊漁券/, 2);
await shot("24-936-長野の漁協", "/spots/azusagawa-kamikochi", /漁協/, 3);
await shot("25-936-多摩川", "/spots/tamagawa-fuchu", /漁協/, 2);
const q = await ctx.newPage();
await q.goto(B + "/spots/oku-shimako6", { waitUntil: "domcontentloaded", timeout: 180000 }); log.push("奥四万湖の行き先: " + q.url());
for (const [n, label] of [["30-937-看板の報告のあと", /釣り禁止の看板があった/], ["31-937-駐車の報告のあと", /駐車できた/]]) {
  await q.goto(B + "/spots/tai-port-maizuru", { waitUntil: "domcontentloaded", timeout: 180000 }); await q.waitForTimeout(6000);
  await q.addStyleTag({ content: "nextjs-portal{display:none!important}" });
  await q.getByRole("button", { name: "拒否" }).click({ timeout: 2000 }).catch(() => {});
  await q.evaluate(() => localStorage.setItem("x", "1"));
  const b = q.getByRole("button", { name: label });
  await b.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await q.waitForTimeout(1500);
  await b.click({ force: true }); await q.waitForTimeout(1500);
  await q.screenshot({ type: "jpeg", quality: 75, path: `tmp-shots/out/${n}.jpg` });
  if (n.startsWith("31")) {
    await q.locator('a[href="#spot-photo-upload"]').click(); await q.waitForTimeout(2500);
    await q.screenshot({ type: "jpeg", quality: 75, path: "tmp-shots/out/32-937-押したあとの投稿欄.jpg" });
    log.push("投稿欄が見えるか: " + (await q.locator("#spot-photo-upload").evaluate((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight; })));
  }
  await q.evaluate(() => localStorage.clear());
}
await ctx.close(); await browser.close();
fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n") + "\n" + [...cons].join("\n---\n"));
