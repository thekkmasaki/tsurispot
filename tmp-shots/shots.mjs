import { chromium } from "playwright";
import fs from "fs";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const TARGET = ["B0FKTHY9RR", "4s4i64m", "4atW7Om", "4cFGDbl", "4c9oMcU", "4rvRhGx", "40sdGZ6"];
const BAD = ["4s3kDvE", "4s2zhmT", "B0CQX67KTW"];
const pages = JSON.parse(fs.readFileSync("tmp-shots/pages.json", "utf8"));
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
const log = [];
async function shoot([name, path, text]) {
  const p = await ctx.newPage(); const errs = [];
  p.on("pageerror", (e) => errs.push(String(e).slice(0, 200)));
  try {
    const r = await p.goto("http://localhost:3000" + path, { timeout: 240000, waitUntil: "domcontentloaded" });
    await p.waitForTimeout(4000);
    await p.getByRole("button", { name: "拒否" }).click({ timeout: 3000 }).catch(() => {});
    await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.evaluate(async () => { document.querySelectorAll("details").forEach((d) => (d.open = true)); for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } });
    await p.waitForTimeout(1500);
    const info = await p.evaluate(({ TARGET, BAD }) => {
      const as = [...document.querySelectorAll("a[href]")];
      return {
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        bad: as.filter((a) => BAD.some((t) => a.href.includes(t))).length,
        links: as.filter((a) => TARGET.some((t) => a.href.includes(t))).map((a) => a.textContent.trim().slice(0, 40)),
      };
    }, { TARGET, BAD });
    await p.evaluate(({ TARGET, text }) => {
      const as = [...document.querySelectorAll("h2,h3")];
      const el = text ? as.find((e) => e.textContent.trim().startsWith(text) && e.getBoundingClientRect().height > 0) : as.find((a) => a.href && TARGET.some((t) => a.href.includes(t)) && a.getBoundingClientRect().height > 0);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 120);
    }, { TARGET, text });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `tmp-shots/out/${name}.png` });
    log.push({ name, status: r.status(), ...info, errs });
  } catch (e) { log.push({ name, error: String(e).slice(0, 300), errs }); }
  await p.close();
}
const q = [...pages];
await Promise.all([1, 2, 3].map(async () => { while (q.length) await shoot(q.shift()); }));
fs.writeFileSync("tmp-shots/out/log.json", JSON.stringify(log, null, 1));
await b.close();
