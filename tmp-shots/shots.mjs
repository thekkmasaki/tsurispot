import { chromium } from "@playwright/test";
import fs from "node:fs";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const B = "http://localhost:3000";
const browser = await chromium.launch();
const mk = (w, m) => browser.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 1, isMobile: m, hasTouch: m, locale: "ja-JP", timezoneId: "Asia/Tokyo", serviceWorkers: "block" });
const M = await mk(390, true), D = await mk(1280, false);
for (const c of [M, D]) await c.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
const log = [];
const P = ["aichi/fishing/anazuri","wakayama/fishing/jigging","miyagi/fish/haze","hiroshima/fish/aoriika","chiba/fishing/anazuri","mie/fishing/jigging","kanagawa/fishing/anazuri","kagoshima/fish/aoriika","miyagi","ibaraki/fishing/anazuri","miyagi/december","fukui/fishing/jigging","kochi/fishing/jigging","osaka/fishing/anazuri","chiba/december","aichi/fish/aji","miyagi/january","chiba/january"].map((x) => "/prefecture/" + x).concat(["/fishing/anazuri/area/kanto", "/fishing/jigging/area/kanto", "/prefecture/hyogo/fishing/jigging", "/prefecture/hyogo/fish/aji", "/spots/natorigawa-kakou6"]);
for (const path of P) {
  const name = path.replace(/^\//, "").replace(/\//g, "_");
  for (const [k, ctx] of [["m", M], ["d", D]]) {
    const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message.slice(0, 200)));
    try {
      const res = await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 240000 }); await p.waitForTimeout(1500);
      await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
      await p.getByRole("button", { name: "拒否" }).click({ timeout: 1500 }).catch(() => {});
      const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.title]);
      log.push(`${k} ${path} ${res.status()} 幅${w[0]}/${w[1]} ${w[2]}`);
      if (k === "m") { fs.writeFileSync(`tmp-shots/out/${name}.txt`, [w[2], await p.locator('meta[name="description"]').first().getAttribute("content"), await p.evaluate(() => document.querySelector("main")?.innerText ?? document.body.innerText)].join("\n")); }
      await p.screenshot({ type: "jpeg", quality: 65, path: `tmp-shots/out/${name}-${k}1.jpg` });
      await p.evaluate(() => { const t = document.querySelector("main table"); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 160, behavior: "instant" }); });
      await p.waitForTimeout(500); await p.screenshot({ type: "jpeg", quality: 65, path: `tmp-shots/out/${name}-${k}2.jpg` });
    } catch (e) { log.push(name + " 失敗 " + String(e).slice(0, 300)); }
    if (errs.length) log.push(`${k} ${name} エラー=` + errs.join(" | ")); await p.close();
  }
}
await browser.close(); fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
