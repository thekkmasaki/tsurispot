import { chromium } from "@playwright/test";
import fs from "node:fs";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const B = "http://localhost:3000";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", serviceWorkers: "block" });
await ctx.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
const log = [];
async function look(p, name) {
  await p.waitForTimeout(2500);
  const s = await p.evaluate(() => ({ url: location.pathname + location.search + location.hash, y: scrollY, h1: Math.round(document.querySelector("h1")?.getBoundingClientRect().top ?? -999), msg: document.querySelector("textarea")?.value ?? null, sel: [...document.querySelectorAll('button[aria-pressed="true"],input:checked,select')].map((e) => e.value || e.textContent.trim()) }));
  log.push(name + " " + JSON.stringify(s));
  await p.screenshot({ type: "jpeg", quality: 72, path: `tmp-shots/out/${name}.jpg` });
}
async function run(name, path, link) {
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message.slice(0, 200)));
  try {
    await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 180000 }); await p.waitForTimeout(5000);
    await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 2000 }).catch(() => {});
    if (link) {
      const el = p.getByRole("link", { name: link }).first(); await el.waitFor({ state: "attached", timeout: 15000 });
      log.push(name + " href=" + (await el.getAttribute("href")));
      await p.evaluate(() => { window.__same = 1; });
      await el.evaluate((e) => e.click()); await p.waitForURL(/\/contact/, { timeout: 120000 }); await p.locator("textarea").first().waitFor({ timeout: 60000 });
      log.push(name + " 画面内の遷移=" + (await p.evaluate(() => window.__same === 1)));
    }
    await look(p, name);
    if (link) { await p.goBack(); await p.waitForTimeout(3000); log.push(name + " 戻る→" + p.url().replace(B, "")); }
  } catch (e) { log.push(name + " 失敗 " + String(e).slice(0, 300)); await p.screenshot({ type: "jpeg", path: `tmp-shots/out/${name}-NG.jpg` }).catch(() => {}); }
  log.push(name + " エラー=" + (errs.join(" | ") || "なし")); await p.close();
}
await run("1-correction", "/spots/fish-on-ozenji", /誤り・釣り禁止化を報告/);
await run("2-facility", "/spots/fish-on-ozenji", /変更を連絡する/);
await run("3-old-link", "/contact?category=spot-correction&spot=fish-on-ozenji");
await run("4-direct-hash", "/contact#category=spot-correction&spot=fish-on-ozenji");
await run("5-plain", "/contact");
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
