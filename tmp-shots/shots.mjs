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
await shot("40-茨城のルール", "/fishing-rules/ibaraki", /遊漁券がいらない川・湖/, 3);
await shot("41-滋賀のルール", "/fishing-rules/shiga", /遊漁券がいらない川・湖/, 3);
await shot("42-栃木のFAQ", "/fishing-rules/tochigi", /遊漁券がいらない川や湖はありますか/, 1);
await shot("43-ソウダガツオ", "/prefecture/mie/fish/soudagatuo", null, 3);
await shot("44-マゴチ4月", "/prefecture/miyagi/april/magochi", null, 2);
await shot("45-相模川の禁止", "/spots/sagamigawa-lower-unagi", null, 3);
await shot("46-檜原湖など", "/spots/gassan-dam-gassanko6", /漁協/, 2);
await shot("47-吉野川", "/spots/yoshinogawa-oyodo", null, 3);
await shot("48-神通川", "/spots/jinzugawa-kakou-toyama", null, 3);
const q = await ctx.newPage();
for (const u of ["/prefecture/mie/fish/soudagatuo", "/prefecture/miyagi/april/magochi", "/spots/tsuruga-shinko-fukui", "/spots/futami-jinkoutou"]) {
  await q.goto(B + u, { waitUntil: "domcontentloaded", timeout: 180000 });
  log.push(u + " 題名: " + (await q.title()) + " / 説明: " + (await q.locator('meta[name="description"]').getAttribute("content")));
  log.push("  欠けた文: " + (await q.evaluate(() => (document.body.innerText.match(/.{0,12}(ではで|ならが|、で狙|方は。|方は、).{0,12}/g) || ["なし"]).join(" | "))));
}
await ctx.close(); await browser.close();
fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n") + "\n" + [...cons].join("\n---\n"));
