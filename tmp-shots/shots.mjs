import { chromium } from "playwright";
import fs from "fs";
fs.mkdirSync("tmp-shots/out", { recursive: true });
const pages = [
  ["pref-sabiki", "/prefecture/chiba/fishing/sabiki"],
  ["pref-ajing", "/prefecture/kanagawa/fishing/ajing"],
  ["fishing-lure", "/fishing/lure"],
  ["fishing-anazuri", "/fishing/anazuri"],
  ["fishing-eging", "/fishing/eging"],
  ["fish-aji-sabiki", "/fish/aji/method/sabiki"],
  ["fish-madai-kago", "/fish/madai/method/entou-kago"],
  ["untouched", "/fish/aji"],
  ["spot", "/spots/futtsu-port"],
];
const b = await chromium.launch();
const log = [];
for (const [w, tag] of [[390, "sp"], [1280, "pc"]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 2, isMobile: w < 500, hasTouch: w < 500, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  for (const [name, path] of pages) {
    if (tag === "pc" && !["pref-sabiki", "fishing-lure"].includes(name)) continue;
    const p = await ctx.newPage();
    const errs = [];
    p.on("console", (m) => m.type() === "error" && errs.push("console: " + m.text().slice(0, 300)));
    p.on("pageerror", (e) => errs.push(String(e).slice(0, 200)));
    try {
      const r = await p.goto("http://localhost:3000" + path, { timeout: 240000, waitUntil: "domcontentloaded" });
      await p.waitForTimeout(4000);
      await p.getByRole("button", { name: "拒否" }).click({ timeout: 3000 }).catch(() => {});
      await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
      if (name === "untouched") { log.push({ tag, name, status: r.status(), errs }); await p.close(); continue; }
      const sec = name === "spot" ? p.locator("div.mt-6", { has: p.locator("h3", { hasText: "装備ガイド" }) }).last() : p.locator("section", { has: p.locator("h2", { hasText: "に使う道具" }) }).last();
      await sec.scrollIntoViewIfNeeded();
      await p.waitForTimeout(2500);
      await sec.evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 220));
      await p.waitForTimeout(800);
      await p.screenshot({ path: `tmp-shots/out/${tag}-${name}-view.png` });
      await sec.screenshot({ path: `tmp-shots/out/${tag}-${name}-section.png` });
      const info = await p.evaluate(() => {
        const s = [...document.querySelectorAll("section")].filter((x) => x.querySelector("h2")?.textContent?.includes("に使う道具")).pop();
        return {
          h1: document.querySelector("h1")?.textContent,
          heading: s?.querySelector("h2")?.parentElement?.textContent,
          sections: [...document.querySelectorAll("h2")].filter((h) => h.textContent.includes("道具")).map((h) => h.textContent),
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          ads: document.querySelectorAll("ins.adsbygoogle").length,
          links: [...(s?.querySelectorAll("a") ?? [])].map((a) => [a.textContent.trim(), a.rel, a.href.slice(0, 60)]),
        };
      });
      log.push({ tag, name, status: r.status(), ...info, errs });
    } catch (e) { log.push({ tag, name, error: String(e).slice(0, 400), errs }); }
    await p.close();
  }
}
fs.writeFileSync("tmp-shots/out/log.json", JSON.stringify(log, null, 1));
await b.close();
