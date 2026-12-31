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
      const y = await p.evaluate((m) => {
        document.querySelectorAll("details").forEach((d) => (d.open = true));
        const el = m.startsWith("#") ? document.querySelector(m) : [...document.querySelectorAll("main *")].filter((e) => e.textContent.includes(m) && ![...e.children].some((c) => c.textContent.includes(m)))[0];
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
await run(M, "01-okayama", "/fishing-rules/okayama", ["#tako", "#no-ticket", "岡山県でタコ釣りは禁止"], ["全域で竿釣りも"]);
await run(D, "02-okayama-pc", "/fishing-rules/okayama", ["#tako"], []);
await run(M, "03-hiroshima", "/fishing-rules/hiroshima", ["#tako"], []);
await run(M, "04-rules", "/fishing-rules", ["#tako"], []);
await run(M, "05-osaka", "/fishing-rules/osaka", ["#no-ticket", "#tako"], ["淀川"]);
await run(M, "06-jogashima", "/spots/jogashima6", ["城ヶ島岸壁", "は釣り禁止ですか"], []);
await run(M, "07-kawana", "/spots/kawana-port", ["は釣り禁止ですか"], []);
await run(M, "08-sanctuary", "/spots/mie-inabe-fujiwara-fishing-sanctuary", ["駐車場の有無は未確認です", "トイレの有無は未確認", "近くに店があるか"], ["専用駐車場がありません"]);
await run(D, "09-sanctuary-pc", "/spots/mie-inabe-fujiwara-fishing-sanctuary", ["駐車場の有無は未確認です"], ["専用駐車場がありません"]);
await run(M, "10-amago", "/spots/shiga-takashima-omi-amagonosato", ["駐車場の有無は未確認です"], ["専用駐車場がありません"]);
await run(M, "11-rios", "/spots/yamanashi-fuefuki-rios-fish-park", ["専用駐車場がありません"], ["駐車場の有無は未確認です"]);
await run(M, "12-mie-soda", "/prefecture/mie/fish/soudagatuo", ["最有力"], ["ではで", "狙うならが"]);
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
