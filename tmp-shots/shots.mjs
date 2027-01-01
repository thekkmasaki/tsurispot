import { chromium } from "@playwright/test";
import fs from "node:fs";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const B = "http://localhost:3000"; const log = [];
const browser = await chromium.launch();
const mk = (w, m) => browser.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 1.5, isMobile: m, hasTouch: m, locale: "ja-JP", timezoneId: "Asia/Tokyo", serviceWorkers: "block" });
async function run(w, name, path, press) {
  const c = await mk(w, w < 600);
  await c.route("**/*", (r) => { const u = new URL(r.request().url()); return u.pathname === "/api/field-report" ? r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }) : u.hostname === "localhost" ? r.continue() : r.abort(); });
  const p = await c.newPage();
  try {
    await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 240000 }); await p.waitForTimeout(6000);
    await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 2000 }).catch(() => {});
    const s = p.locator('section[aria-label$="の現地の報告"]').first();
    if (press) { await s.getByRole("button", { name: press, exact: true }).click(); await p.waitForTimeout(1500); }
    await s.scrollIntoViewIfNeeded(); await s.screenshot({ path: `tmp-shots/out/${name}.png` });
    log.push(`${name} 幅${await p.evaluate(() => document.documentElement.scrollWidth + "/" + innerWidth)} ${(await s.innerText()).replace(/\n/g, " / ")}`);
    log.push(`${name} 押せない: ${await s.locator("button:disabled").allInnerTexts()} リンク先: ${await p.locator("#catch-report").count()}`);
  } catch (e) { log.push(name + " 失敗 " + String(e).slice(0, 300)); }
  await c.close();
}
await run(390, "1-phone", "/spots/numazu-port");
await run(390, "2-phone-caught", "/spots/numazu-port", "釣れた");
await run(390, "3-phone-nocatch", "/spots/numazu-port", "釣れなかった");
await run(1280, "4-pc", "/spots/numazu-port");
await run(390, "5-managed-empty", "/spots/honmoku-fishing");
await run(390, "6-fullban", "/spots/kashima-port");
await run(320, "7-phone-320", "/spots/numazu-port");
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
