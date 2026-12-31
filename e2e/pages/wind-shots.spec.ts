import { writeFileSync } from "node:fs";
import { test } from "@playwright/test";
test.setTimeout(900_000);
test("wind", async ({ page, request }) => {
  const log: string[] = [];
  page.on("pageerror", (e) => log.push(e.message));
  const j = await (await request.get("/api/wind-shelter/kanagawa", { timeout: 300_000 })).json();
  log.push(`api kanagawa ${j.spots.length} keys ${Object.keys(j).join()}`);
  log.push(`404 ${(await request.get("/api/wind-shelter/nowhere")).status()}`);
  for (const [name, width] of [["sp", 390], ["pc", 1200]] as const) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/fishing-spots/wind-shelter", { waitUntil: "domcontentloaded", timeout: 300_000 });
    await page.getByRole("button", { name: "同意する" }).click({ timeout: 8000 }).catch(() => {});
    await page.addStyleTag({ content: "nextjs-portal,nav.fixed,div.fixed{display:none!important}" });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `shots/first-${name}.png`, fullPage: true });
    for (const [p, d] of [["shizuoka", "北西"], ["kanagawa", "北"], ["osaka", "西"]] as const) {
      await page.locator("#wind-prefecture").selectOption(p);
      await page.getByRole("button", { name: d, exact: true }).click();
      await page.getByRole("heading", { name: /さえぎりやすい地形の釣り場/ }).waitFor({ timeout: 60_000 });
      await page.waitForTimeout(800);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      await page.screenshot({ path: `shots/${p}-${name}.png`, fullPage: true });
    }
    log.push(`${name} title ${await page.title()} overflow ${await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)}`);
  }
  writeFileSync("shots/log.txt", log.join("\n"));
});
