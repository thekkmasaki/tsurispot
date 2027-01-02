import { chromium } from "@playwright/test";
import fs from "node:fs";
const B = "http://localhost:3000", O = "tmp-shots/out/", log = [];
const browser = await chromium.launch();
const IOS = "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Mobile/15E148 Safari/604.1";
const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", userAgent: IOS });
await c.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
await c.addInitScript(() => {
  delete window.PushManager; delete window.Notification;
  localStorage.setItem("tsurispot-favorites", JSON.stringify(["hiraiso-fishing-park", "azure-maiko"]));
});
const shot = (p, f) => p.screenshot({ type: "jpeg", quality: 80, path: O + f + ".jpg" });
for (const [name, path] of [["fav", "/favorites"], ["chouka", "/chouka"]]) {
  const p = await c.newPage(); p.on("pageerror", (e) => log.push(name + " エラー " + e.message.slice(0, 800)));
  try {
    const res = await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 240000 });
    await p.waitForTimeout(6000); await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 3000 }).catch(() => {});
    const b = p.getByRole("button", { name: "iPhoneで受け取る手順を見る" });
    log.push(`${name} ${res.status()} ボタン${await b.count()}個`);
    await b.first().evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 250, behavior: "instant" }));
    await shot(p, name + "-1"); await b.first().click(); await p.waitForTimeout(500); await shot(p, name + "-2");
    log.push(`${name} 幅${await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth])}`);
  } catch (e) { log.push(name + " 失敗 " + String(e).slice(0, 400)); await shot(p, name + "-err").catch(() => {}); }
}
await browser.close(); fs.writeFileSync(O + "log.txt", log.join("\n"));
