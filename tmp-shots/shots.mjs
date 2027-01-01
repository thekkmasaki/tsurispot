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
    const res = await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 240000 }); await p.waitForFunction(() => document.querySelector("main h1")?.getClientRects().length, null, { timeout: 120000 }).catch(() => {}); await p.waitForTimeout(4000);
    await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 2000 }).catch(() => {});
    const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.title, document.querySelector('meta[name=description]')?.content]);
    log.push(`${name} ${res.status()} 幅${w[0]}/${w[1]} ${w[2]} | ${w[3]}`);
    if (w[0] > 390) log.push(name + " はみ出し " + await p.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => { if (e.getBoundingClientRect().right <= 391) return false; for (let a = e.parentElement; a; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o !== "visible" && a !== document.body && a !== document.documentElement) return false; } return true; }).slice(0, 6).map((e) => e.tagName + "." + String(e.className).slice(0, 60) + " " + Math.round(e.getBoundingClientRect().right) + " " + (e.textContent || "").slice(0, 30)).join(" / ")));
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
const J = [
["01-michikawa","/spots/michikawa-gyokou",["時点の情報"]],
["02-minami-as","/spots/minami-ashiyahama",["時点の情報"]],
["03-oiso-fish","/spots/oiso-fishing-port",["時点の情報"]],
["04-umikaze-p","/spots/umikaze-park",["時点の情報"]],
["05-tomakomai","/spots/tomakomai-nishi-port",["時点の情報"]],
["06-otaru-por","/spots/otaru-port",["時点の情報"]],
["07-mikawawan","/spots/mikawawan-kira-sunrise-a10",["時点の情報"]],
["08-noto-ushi","/spots/noto-ushitsu-kou",["時点の情報"]],
["09-samegawa-","/spots/samegawa-kakou6",["時点の情報"]],
["10-miyazaki","/spots/miyazaki-kou-w6",["時点の情報"]],
["11-ashikita-","/spots/ashikita-otachimisaki-s8",["時点の情報"]],
["12-uozu-ko-t","/spots/uozu-ko-toyama",["時点の情報"]],
["20-kanagawa","/fishing-rules/kanagawa",["大磯港"]],
];
for (let i = 0; i < J.length; i += 1) await Promise.all(J.slice(i, i + 1).map((j) => run(...j, ["出典未記載", "現地掲示で要確認"])));
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
