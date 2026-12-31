import { writeFileSync } from "node:fs";
import { test } from "@playwright/test";
test.setTimeout(1_200_000);
const PAGES = [
  ["daikoku", "daikoku-fishing-facility", [0, 1, 2, 10]],
  ["naoetsu", "naoetsu-daisan-higashi-teibo", [0, 1]],
  ["tokoro", "tokoro-gyokou", [0]],
  ["naha", "naha-shinko", [0]],
  ["kawaguchiko", "kawaguchiko-tsuri", [0, 5]],
] as const;
test("jma", async ({ page, request }) => {
  const log: string[] = [];
  page.on("pageerror", (e) => log.push("pageerror " + e.message));
  page.on("console", (m) => { if (m.type() === "error") log.push("console " + m.text().slice(0, 200)); });
  const t = Date.now();
  const r = await request.get("/api/area-weather/140010", { timeout: 300_000 });
  const j = await r.json();
  log.push(`api ${r.status()} ${r.headers()["cache-control"]} ${JSON.stringify(j).length}B days ${j.weather?.days.length} ${Date.now() - t}ms`);
  log.push(`404 ${(await request.get("/api/area-weather/999999")).status()} ${(await request.get("/api/area-weather/constructor")).status()}`);
  const idx = await request.post("/api/fishing-index", { data: { slugs: PAGES.map((p) => p[1]), recentSlugs: [], location: null }, timeout: 300_000 });
  log.push(`index ${idx.status()} ${(await idx.text()).slice(0, 2500)}`);
  for (const [name, width] of [["sp", 390], ["pc", 1200]] as const) {
    await page.setViewportSize({ width, height: 844 });
    for (const [key, slug, days] of PAGES) {
      if (name === "pc" && key !== "daikoku") continue;
      await page.goto(`/spots/${slug}`, { waitUntil: "domcontentloaded", timeout: 300_000 });
      await page.getByRole("button", { name: "同意する" }).click({ timeout: 5000 }).catch(() => {});
      await page.addStyleTag({ content: "nextjs-portal,nav.fixed,div.fixed,header{display:none!important}" });
      const card = page.locator('[data-slot="card"],.overflow-hidden').filter({ has: page.getByRole("heading", { name: /のコンディション/ }) }).last();
      await card.scrollIntoViewIfNeeded();
      await page.getByText("天気の出典").waitFor({ timeout: 60_000 }).catch(() => log.push(`${key} 天気なし`));
      await page.waitForTimeout(1500);
      for (const d of days) {
        await card.locator("button[aria-pressed]").nth(d).click();
        await page.waitForTimeout(300);
        await card.screenshot({ path: `shots/${key}-${d}-${name}.png` });
      }
      log.push(`${key} ${name} overflow ${await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)}`);
    }
  }
  writeFileSync("shots/log.txt", log.join("\n"));
});
