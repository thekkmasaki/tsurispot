import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "fs";
mkdirSync("tmp-shots/out", { recursive: true });
const pages = [
  ["irago", "/spots/irago-ko-teibo"], ["isshiki", "/spots/nishio-isshiki-sakana-e8"], ["nishiura", "/spots/nishiura-gyokou-gamagori-a11"],
  ["osezaki", "/spots/osezaki"], ["oigawa", "/spots/oigawa-ko-teibo"], ["toyohama", "/spots/toyohama-fishing-pier"],
  ["tsuruga", "/spots/tsuruga-shinko-fukui"], ["honjo", "/spots/honjo-jinkoutou"], ["nata", "/spots/nata-port-breakwater"],
  ["sami", "/spots/okayama-kurashiki-sami-bulk"], ["rules-aichi", "/fishing-rules/aichi"], ["rules-shizuoka", "/fishing-rules/shizuoka"],
];
const b = await chromium.launch();
const log = [];
for (const [name, path] of pages) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e).slice(0, 200)));
  try {
    const r = await p.goto("http://localhost:3000" + path, { waitUntil: "domcontentloaded", timeout: 180000 });
    await p.waitForTimeout(4000);
    const info = await p.evaluate(() => ({
      w: document.documentElement.scrollWidth,
      links: [...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => /ishiguro-gr|point-i\.jp/.test(h)),
      text: (document.body.innerText.match(/.{0,20}(イシグロ|釣具のポイント).{0,20}/g) ?? []),
      out: [...document.querySelectorAll("main a[target=_blank]")].map((a) => a.href).filter((h) => !/amzn|amazon|rakuten|google|moshimo|line\.me/.test(h)).slice(0, 14),
    }));
    log.push(JSON.stringify({ name, status: r.status(), ...info, errs }));
    await p.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
    for (const [k, sel] of [["ban", 'section:has-text("禁止"), [role=alert]'], ["guide", "#field-guide"]]) {
      const el = p.locator(sel).first();
      if (await el.count()) await el.screenshot({ path: `tmp-shots/out/${name}-${k}.png` }).catch(() => {});
    }
    await p.screenshot({ path: `tmp-shots/out/${name}-top.png` });
  } catch (e) { log.push(name + " ERR " + String(e).slice(0, 300)); }
  await ctx.close();
}
writeFileSync("tmp-shots/out/log.txt", log.join("\n"));
await b.close();
