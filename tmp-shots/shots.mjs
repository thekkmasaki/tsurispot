import { chromium } from "@playwright/test";
import fs from "node:fs";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const B = "http://localhost:3000";
const browser = await chromium.launch();
const M = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", serviceWorkers: "block" });
await M.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
const log = [];
async function run(name, path, marks = [], grep = []) {
  const p = await M.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message.slice(0, 200)));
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
await run("01-nanko", "/spots/nanko-tsuri", S);
await run("02-taniyama", "/spots/taniyama-port", S);
await run("03-tadaoka", "/spots/tadaoka-terrace", S);
await run("04-shiomi", "/spots/izumiotsu-shiomi", S);
await run("05-nobeoka", "/spots/nobeoka-shinko", S);
await run("06-kada", "/spots/kada-port-detail", ["港の内側への投げ釣り", "出典"]);
await run("07-chatan", "/spots/chatan-fisherina-port", S);
await run("08-near-osaka", "/fishing-spots/near/osaka", ["近い順"]);
await run("09-near-sakai", "/fishing-spots/near/sakai", ["近い順"]);
await run("10-hachinohe", "/spots/hachinohe-kou", ["まき餌釣りの禁止区域に入っていません"], ["まき餌（コマセ）釣りが禁止", "コマセ禁止"]);
await run("11-usuki", "/spots/usuki-port", S);
await run("12-shinojima", "/spots/shinojima-tsuri-tengoku", ["近くの"]);
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
