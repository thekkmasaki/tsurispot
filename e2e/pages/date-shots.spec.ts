import { writeFileSync } from "node:fs";
import { test } from "@playwright/test";
test.setTimeout(1_200_000);
const PAGES = ["daikoku-fishing-facility", "naha-shinko", "kawaguchiko-tsuri", "mera-gyokou-shizuoka"];
test("date", async ({ browser, request }) => {
  const log: string[] = [];
  // サーバーが返す HTML に日付が入っていないこと
  for (const slug of PAGES) {
    const html = await (await request.get(`/spots/${slug}`, { timeout: 300_000 })).text();
    const at = html.indexOf("今日のコンディション");
    const part = html.slice(at, at + 4000).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    log.push(`html ${slug} ${at > 0} 満潮=${/満潮 /.test(part)} 月齢=${part.includes("月齢")} 観測地点=${part.includes("観測地点")} :: ${part.slice(0, 160)}`);
  }
  // 日本時間の0〜9時（サーバーは前の日）と、7日後に開いたとき。端末の時間帯も変える
  const now = new Date();
  const jstDay = new Date(now.getTime() + 9 * 3600_000).toISOString().slice(0, 10);
  const cases = [
    ["今", now, "Asia/Tokyo"],
    ["翌日の早朝5時", new Date(Date.parse(`${jstDay}T20:00:00Z`)), "Asia/Tokyo"],
    ["ロサンゼルスの端末", now, "America/Los_Angeles"],
  ] as const;
  for (const [i, [name, time, timezoneId]] of cases.entries()) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, timezoneId, baseURL: "http://localhost:3000" });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => log.push(`pageerror ${name} ${e.message.slice(0, 300)}`));
    page.on("console", (m) => { if (/ydrat/.test(m.text())) log.push(`hydration ${name} ${m.text().slice(0, 600)}`); });
    await page.clock.setFixedTime(time);
    const want = new Date(time.getTime() + 9 * 3600_000).getUTCDate();
    for (const slug of PAGES.slice(0, i === 0 ? 4 : 1)) {
      await page.goto(`/spots/${slug}`, { waitUntil: "domcontentloaded", timeout: 300_000 });
      await page.getByRole("button", { name: "同意する" }).click({ timeout: 4000 }).catch(() => {});
      await page.addStyleTag({ content: "nextjs-portal,nav.fixed,div.fixed,header{display:none!important}" });
      const card = page.locator('[data-slot="card"]').filter({ has: page.getByRole("heading", { name: /のコンディション/ }) }).last();
      await page.getByText("天気の出典").waitFor({ timeout: 60_000 }).catch(() => log.push(`${slug} 天気なし`));
      await page.waitForTimeout(1200);
      const first = (await card.locator("button[aria-pressed]").first().innerText()).replace(/\s+/g, " ");
      log.push(`${name} ${slug} 先頭=${first} 期待=今日 ${want} ボタン=${await card.locator("button[aria-pressed]").count()} overflow=${await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)}`);
      await card.screenshot({ path: `shots/${i}-${slug}.png` });
    }
    await ctx.close();
  }
  writeFileSync("shots/log.txt", log.join("\n"));
});
