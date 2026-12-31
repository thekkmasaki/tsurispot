import { chromium } from "@playwright/test";
import fs from "node:fs";
import { execSync } from "node:child_process";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const B = "http://localhost:3000";
const opt = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo",
  userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" };
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...opt, serviceWorkers: "block" });
// 外のサイトには何も送らない
await ctx.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
const log = []; const cons = new Set();
async function shot(name, path, text, n = 1) {
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message.slice(0, 200)));
  p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|ERR_FAILED|ClientFetchError/.test(m.text())) cons.add(m.text().slice(0, 300)); });
  try {
    const res = await p.goto(B + path, { waitUntil: "domcontentloaded", timeout: 180000 });
    await p.waitForTimeout(4000);
    await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 2000 }).catch(() => {});
    if (text) {
      const el = p.getByText(text).first();
      await el.waitFor({ state: "attached", timeout: 15000 });
      await el.evaluate((e) => { for (let x = e; x; x = x.parentElement) if (x.tagName === "DETAILS") x.open = true; window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 110); });
      await p.waitForTimeout(2500);
      await el.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await p.waitForTimeout(1200);
    }
    for (let i = 0; i < n; i++) {
      await p.screenshot({ type: "jpeg", quality: 72, path: `tmp-shots/out/${name}${n > 1 ? "-" + (i + 1) : ""}.jpg` });
      await p.evaluate(() => window.scrollBy(0, 720)); await p.waitForTimeout(700);
    }
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    log.push(`${name} ${res.status()} はみ出し=${over} エラー=${errs.join(" | ") || "なし"}`);
  } catch (e) { log.push(`${name} 失敗 ${String(e).slice(0, 300)}`); await p.screenshot({ type: "jpeg", quality: 72, path: `tmp-shots/out/${name}-NG.jpg` }).catch(() => {}); }
  await p.close();
}
await shot("01-906-駐車場", "/spots/tai-port-maizuru", /料金は要確認/);
await shot("02b-906-駐車場の案内", "/spots/tai-port-maizuru", /駐車場の案内|駐車場（料金は要確認）/);
await shot("06b-919-都道府県別", "/fishing-bans", "都道府県別の件数");
await shot("02-911-川の遊漁料", "/spots/arakawa-yorii-nagatoro", /遊漁料|遊漁券/, 2);
await shot("03-911-川の釣り禁止", "/spots/tone-ozeki-gyoda-ora-a12", null, 2);
await shot("04-901-禁止の近くの釣り場", "/spots/tateyama-jieitai-breakwater", null, 2);
await shot("05-910-公式に釣りができる", "/fishing-spots/official-ok", null, 3);
await shot("06-919-全国の釣り禁止", "/fishing-bans", null, 3);
await shot("07-904-プライバシー", "/privacy", "ログインした方の情報", 2);
await shot("08-912-英語", "/en/fishing-rules", null, 3);
await shot("09-912-簡体字", "/zh-cn/fishing-rules", null, 3);
await shot("10-912-繁体字", "/zh-tw/fishing-rules", null, 2);
await shot("11-924-施設の方へ", "/spots/fish-on-ozenji", /の関係者の方へ/);
await shot("12-924-問い合わせ", "/contact?from=facility&spot=fish-on-ozenji", /お問い合わせ内容|メッセージ/, 2);
await shot("13-900-1タップ報告", "/spots/tai-port-maizuru", /看板|現地の/);
await ctx.close();
// 圏外の表示（Service Worker を使う）
const c2 = await browser.newContext(opt);
const p = await c2.newPage();
try {
  await p.goto(B + "/spots/tai-port-maizuru", { timeout: 180000 });
  await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(2000);
  await p.reload(); await p.waitForTimeout(5000);
  execSync("fuser -k 3000/tcp || true"); await p.waitForTimeout(2000); // 開発サーバーを止めて、本当につながらない状態にする
  await p.goto(B + "/spots/tai-port-maizuru", { waitUntil: "domcontentloaded", timeout: 30000 }); await p.waitForTimeout(3000);
  await p.screenshot({ type: "jpeg", quality: 72, path: "tmp-shots/out/14-925-圏外で見た釣り場.jpg" });
  log.push("圏外 前に見たページ: " + (await p.title()));
  await p.goto(B + "/spots/obama-port", { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {}); await p.waitForTimeout(2000);
  await p.screenshot({ type: "jpeg", quality: 72, path: "tmp-shots/out/15-925-圏外で初めてのページ.jpg" });
  log.push("圏外 初めてのページ: " + (await p.title()));
} catch (e) { log.push("圏外 失敗 " + String(e).slice(0, 300)); await p.screenshot({ type: "jpeg", quality: 72, path: "tmp-shots/out/14-NG.jpg" }).catch(() => {}); }
await browser.close();
log.push("コンソールのエラー:\n" + [...cons].join("\n---\n"));
fs.writeFileSync("tmp-shots/out/log.txt", log.join("\n")); console.log(log.join("\n"));
