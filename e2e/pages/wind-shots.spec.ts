import { writeFileSync } from "node:fs";
import { test } from "@playwright/test";
test.setTimeout(900_000);
test("wind", async ({ page, request }) => {
  const errs: string[] = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text().slice(0, 300)); });
  for (const p of ["kanagawa", "shizuoka", "mie", "osaka", "hokkaido", "kagoshima", "tottori"]) {
    const r = await request.get(`/api/wind-shelter/${p}`, { timeout: 300_000 });
    const j = await r.json();
    const unknown = j.spots.filter((s: { forecastArea: string | null }) => !s.forecastArea);
    writeFileSync(`shots/api-${p}.json`, JSON.stringify({ status: r.status(), forecast: j.forecast, n: j.spots.length, unknown: unknown.map((s: { name: string }) => s.name) }, null, 1));
  }
  const nf = await request.get("/api/wind-shelter/nowhere");
  writeFileSync("shots/api-404.txt", String(nf.status()));
  for (const [name, width] of [["sp", 390], ["pc", 1200]] as const) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/fishing-spots/wind-shelter", { waitUntil: "domcontentloaded", timeout: 300_000 });
    await page.getByRole("button", { name: "同意する" }).click({ timeout: 8000 }).catch(() => {});
    await page.addStyleTag({ content: "nextjs-portal,nav.fixed,div.fixed{display:none!important}" });
    await page.waitForTimeout(3000);
    for (const p of ["shizuoka", "kanagawa", "osaka"]) {
      await page.locator("#wind-prefecture").selectOption(p);
      await page.getByRole("group", { name: "日にち" }).waitFor({ timeout: 60_000 }).catch(() => {});
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `shots/${p}-${name}.png`, fullPage: true });
      const chips = page.getByRole("group", { name: "日にち" }).getByRole("button");
      if ((await chips.count()) > 1) {
        await chips.nth(1).click();
        await page.screenshot({ path: `shots/${p}-day2-${name}.png`, fullPage: true });
      }
      if (p === "shizuoka") {
        await page.getByText("風向きを自分で選ぶ").click();
        await page.getByRole("button", { name: "北西の風" }).click();
        await page.screenshot({ path: `shots/${p}-nw-${name}.png`, fullPage: true });
      }
    }
    errs.push(`${name} overflow ${await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)}`);
  }
  // 予報が取れないとき
  await page.route("**/api/wind-shelter/chiba", async (route) => {
    const r = await route.fetch();
    await route.fulfill({ json: { ...(await r.json()), forecast: null } });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("#wind-prefecture").selectOption("chiba");
  await page.waitForTimeout(4000);
  await page.screenshot({ path: "shots/chiba-noforecast-sp.png" });
  writeFileSync("shots/log.txt", errs.join("\n"));
});
