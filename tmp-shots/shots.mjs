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
const J = [
["01-daimon","/spots/daimon-dam6",["基本データ","釣り禁止ですか"]],
["02-umino","/spots/umi-no-koen",["基本データ","ルール"]],
["03-wakasu","/spots/wakasu-seaside-park",["基本データ","足元のエサ釣り"]],
["04-ashinoko","/spots/ashinoko-lake",["基本データ"]],
["05-kurohae","/spots/kurohae-port",["基本データ","未確認情報"]],
["06-fujimiko","/spots/tsuruta-fujimiko-lake-a12",["基本データ","遊漁券"]],
["07-suwako","/spots/suwako-nagano-add5",["基本データ"]],
["08-odaiba","/spots/odaiba-seaside-park",["基本データ","出典"]],
["09-method","/spots/wakasa-oshima-tsuri-koen",["基本データ","観光協会"]],
["10-asokai","/spots/amanohashidate-asokai",["基本データ"]],
["11-kanagawa","/fishing-rules/kanagawa",["出典","出典未記載"]],
["12-tokyo","/fishing-rules/tokyo",["お台場"]],
["13-akatsuki","/spots/akatsuki-futo-park",["基本データ"]],
["14-control","/spots/kisarazu-kou",[]],
];
for (let i = 0; i < J.length; i += 2) await Promise.all(J.slice(i, i + 2).map((j) => run(...j, ["出典未記載", "現地掲示で要確認"])));
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
