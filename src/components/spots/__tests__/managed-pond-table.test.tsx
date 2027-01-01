import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { fishingSpots } from "@/lib/data/spots";
import { pondVerifications } from "@/lib/data/managed-pond-verification";
import { officialCheck } from "@/lib/managed-pond";
import { ManagedPondTable } from "../managed-pond-table";

const managed = fishingSpots.filter((s) => s.isManagedPond);
const rowOf = (slug: string) =>
  renderToStaticMarkup(<ManagedPondTable spots={managed.filter((s) => s.slug === slug)} caption="表" />);

describe("管理釣り場の県別一覧の「公式で確かめた日」", () => {
  it("確かめた記録がある施設にだけ、日付を出す", () => {
    const html = renderToStaticMarkup(<ManagedPondTable spots={managed} caption="表" />);
    const dates = html.match(/<time /g)?.length ?? 0;
    expect(dates).toBe(Object.keys(pondVerifications).length);
    // 残りは全部「未確認」。日付つきと合わせて全施設になる
    expect((html.match(/>未確認</g)?.length ?? 0) + dates).toBe(managed.length);
  });

  it("日付と、確かめた項目と、見た案内の種類を出す", () => {
    const html = rowOf("gunma-kawaba-kingdom-fishing");
    expect(html).toMatch(/<time datetime="2027-01-01"[^>]*>2027年1月1日<\/time>/i);
    expect(html).toContain("営業時間・定休日（自治体・観光協会の案内）");
  });

  it("施設ページと食い違わず、備考に「確認日」があるだけの施設には日付を出さない", () => {
    const noted = managed.filter((s) => !s.managementInfo?.verifiedAt && s.managementInfo?.notes?.some((n) => /^確認日/.test(n)));
    expect(noted.length).toBeGreaterThan(0);
    for (const s of noted) expect(officialCheck(s), s.slug).toBeUndefined();
    // 施設ページに確認日が出る施設は、一覧にも必ず日付が出る（食い違わせない）
    for (const s of managed) if (s.managementInfo?.verifiedAt) expect(officialCheck(s), s.slug).toBeDefined();
    const html = rowOf(noted[0].slug);
    expect(html).toContain("未確認");
    expect(html).not.toContain("<time");
  });
});
