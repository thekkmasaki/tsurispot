import { chromium } from "@playwright/test";
import fs from "node:fs";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const B = "http://localhost:3000";
const browser = await chromium.launch();
const M = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", serviceWorkers: "block" });
await M.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
const log = [];
async function run(name, path, marks = [], grep = []) {
  const p = await M.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message.slice(0, 3500)));
  try {
    const res = await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 240000 }); await p.waitForTimeout(4000);
    await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 2000 }).catch(() => {});
    const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.title, document.querySelector('meta[name=description]')?.content]);
    log.push(`${name} ${res.status()} 幅${w[0]}/${w[1]} ${w[2]} | ${w[3]}`);
    await p.screenshot({ type: "jpeg", quality: 70, path: `tmp-shots/out/${name}-0.jpg` });
    let i = 0;
    for (const m of marks) {
      i++;
      const y = await p.evaluate((m) => {
        document.querySelectorAll("details").forEach((d) => (d.open = true));
        const el = [...document.querySelectorAll("main *")].filter((e) => !e.closest("script,style,template,noscript") && e.getClientRects().length && e.textContent.includes(m) && ![...e.children].some((c) => c.textContent.includes(m)))[0];
        if (!el) return null; const y = el.getBoundingClientRect().top + scrollY; scrollTo({ top: Math.max(0, y - 110), behavior: "instant" }); return Math.round(y);
      }, m);
      log.push(`${name} [${m}] ${y === null ? "なし" : "y=" + y}`);
      if (y === null) continue;
      await p.waitForTimeout(700); await p.screenshot({ type: "jpeg", quality: 70, path: `tmp-shots/out/${name}-${i}.jpg` });
    }
    const t = await p.evaluate(() => document.body.innerText);
    fs.writeFileSync(`tmp-shots/out/${name}.txt`, t);
    for (const g of grep) log.push(`${name} 「${g}」 ${t.split(g).length - 1}回`);
  } catch (e) { log.push(name + " 失敗 " + String(e).slice(0, 300)); }
  log.push(name + " エラー=" + (errs.join(" | ") || "なし")); await p.close();
}
const S = ["出典", "は釣り禁止ですか"];
await run("01-omono", "/spots/akita-omonogawa-left-a12", ["漁業協同組合"]);
await run("02-tazawako", "/spots/tazawako-tsuri6", ["不要な場所です"]);
await run("03-koyoshi", "/spots/koyoshigawa-river-a11", ["漁業協同組合"]);
await run("04-yoneshiro", "/spots/yoneshirogawa-kakou6", ["サクラマス協議会"]);
await run("05-niidagawa", "/spots/hachinohe-niidagawa-kakou", ["漁業協同組合"]);
await run("06-taihei", "/spots/akita-taiheiko-lake", ["漁業協同組合"]);
await run("07-mizumoto", "/spots/mizumoto-koen6", ["出典"]);
await run("08-okutama", "/spots/okutama-ko6", ["出典"]);
await run("09-suganuma", "/spots/suganuma-lake-a11", ["出典"]);
await run("10-tanago", "/spots/yamatokoriyama-tanago", ["出典"]);
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
