import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SITE_LAUNCHED, SITE_LAUNCHED_ISO } from "@/lib/site-facts";

/** 2026-12-25: フッターと運営者情報は「2025年」、llms.txt と構造化データは「2026年2月」で食い違っていた */
describe("サイトの開設年月", () => {
  it("表示用と構造化データ用が同じ月を指す", () => {
    const [y, m] = SITE_LAUNCHED_ISO.split("-");
    expect(SITE_LAUNCHED).toBe(`${y}年${Number(m)}月`);
  });
  it("各ページに開設年を直書きしない", () => {
    for (const file of ["src/components/layout/footer.tsx", "src/app/about/page.tsx", "src/app/layout.tsx"]) {
      expect(readFileSync(file, "utf8"), file).not.toMatch(/2025年|2025-2026|foundingDate: "/);
    }
  });
});
