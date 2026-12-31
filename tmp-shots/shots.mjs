import { chromium } from "@playwright/test";
import fs from "node:fs";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const B = "http://localhost:3000";
const browser = await chromium.launch();
const mk = (w, m) => browser.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 1.5, isMobile: m, hasTouch: m, locale: "ja-JP", timezoneId: "Asia/Tokyo", serviceWorkers: "block" });
const M = await mk(390, true), D = await mk(1280, false);
for (const c of [M, D]) await c.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
const log = [];
async function run(ctx, name, path, marks, grep) {
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message.slice(0, 200)));
  try {
    const res = await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 240000 }); await p.waitForTimeout(4000);
    await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 2000 }).catch(() => {});
    const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.title]);
    log.push(`${name} ${res.status()} 幅${w[0]}/${w[1]} ${w[2]}`);
    let i = 0;
    for (const m of marks) {
      i++;
      const tabs = p.getByRole("tab"); const n = await tabs.count(); let hit = "";
      for (let k = 0; k < n; k++) { const vis = await p.evaluate((m) => [...document.querySelectorAll("main *")].some((e) => !e.closest("script,style") && e.getClientRects().length && e.textContent.includes(m) && !e.children.length), m); if (vis) break; await tabs.nth(k).click({ timeout: 3000 }).catch(() => {}); hit = await tabs.nth(k).innerText().catch(() => ""); await p.waitForTimeout(700); }
      if (hit) log.push(`${name} 開いたタブ=${hit}`);
      const y = await p.evaluate((m) => {
        document.querySelectorAll("details").forEach((d) => (d.open = true)); document.querySelectorAll('button[aria-expanded="false"]').forEach((b) => /持ち物|駐車|よくある|釣り禁止/.test(b.textContent) && b.click());
        const el = m.startsWith("#") ? document.querySelector(m) : [...document.querySelectorAll("main *")].filter((e) => !e.closest("script,style,template,noscript") && e.getClientRects().length && e.textContent.includes(m) && ![...e.children].some((c) => c.textContent.includes(m)))[0];
        if (!el) return null; const y = el.getBoundingClientRect().top + scrollY; scrollTo({ top: Math.max(0, y - 110), behavior: "instant" }); return Math.round(y);
      }, m);
      log.push(`${name} [${m}] ${y === null ? "なし" : "y=" + y}`);
      if (y === null) continue;
      await p.waitForTimeout(900); await p.screenshot({ type: "jpeg", quality: 70, path: `tmp-shots/out/${name}-${i}.jpg` });
    }
    const t = await p.evaluate(() => document.body.innerText);
    for (const g of grep || []) log.push(`${name} 「${g}」 ${t.split(g).length - 1}回`);
  } catch (e) { log.push(name + " 失敗 " + String(e).slice(0, 300)); }
  log.push(name + " エラー=" + (errs.join(" | ") || "なし")); await p.close();
}
await run(M, "07-kawana", "/spots/kawana-port", ["は釣り禁止ですか"], []);
await run(M, "08-sanctuary", "/spots/mie-inabe-fujiwara-fishing-sanctuary", ["駐車場の有無は未確認です", "トイレの有無は未確認", "近くに店があるか"], ["専用駐車場がありません"]);
await run(D, "09-sanctuary-pc", "/spots/mie-inabe-fujiwara-fishing-sanctuary", ["駐車場の有無は未確認です"], ["専用駐車場がありません"]);
await run(M, "10-amago", "/spots/shiga-takashima-omi-amagonosato", ["駐車場の有無は未確認です"], ["専用駐車場がありません"]);
await run(M, "11-rios", "/spots/yamanashi-fuefuki-rios-fish-park", ["専用駐車場がありません"], ["駐車場の有無は未確認です"]);
await run(M, "06-jogashima", "/spots/jogashima6", ["の近くには、釣り禁止の情報"], []);
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
