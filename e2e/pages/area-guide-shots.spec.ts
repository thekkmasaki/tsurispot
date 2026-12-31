import { test } from "@playwright/test";
const pages = ["area/aichi-mikawa", "area/mie-yokkaichi-kuwana-k8", "area/tochigi-oashigawa-kanuma-s9"];
test.setTimeout(600_000);
for (const p of pages) {
  for (const [name, width] of [["sp", 390], ["pc", 1200]] as const) {
    test(`${p} ${name}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      const errs: string[] = [];
      page.on("pageerror", (e) => errs.push(e.message));
      page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE", p, name, m.text().slice(0, 400).replace(/\n/g, " ")); });
      const res = await page.goto(`/${p}`, { waitUntil: "domcontentloaded", timeout: 300_000 });
      await page.getByRole("button", { name: "同意する" }).click({ timeout: 8000 }).catch(() => {});
      await page.addStyleTag({ content: "nextjs-portal,nav.fixed,div.fixed{display:none!important}" });
      await page.waitForTimeout(3000);
      console.log("RESULT", p, name, res?.status(), await page.title(), "| overflow", await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), "| err", errs.join(";").slice(0, 300));
      await page.screenshot({ path: `shots/${p.replace(/\//g, "_")}-${name}.png`, fullPage: true });
    });
  }
}
test("redirects", async ({ request }) => {
  for (const s of ["aichi-gamagori-takeshima-a9", "aichi-mikawa-gamagori", "tokyo-hachijojima-s12", "tochigi-oashigawa-fc", "shiga-biwako-south", "ehime-sadamisaki"]) {
    const r = await request.get(`/area/${s}`, { maxRedirects: 0, timeout: 300_000 });
    console.log("RESULT redirect", s, r.status(), r.headers()["location"]);
  }
});
