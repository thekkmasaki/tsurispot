import { describe, expect, it } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { getSpotInlandFishery } from "@/lib/data/inland-fishery";
import { NARA_SPOT_LINKS } from "@/lib/data/inland-fishery/nara";
import { RIVERS_KINKI_OVERRIDES } from "@/lib/data/spot-ban-rivers-kinki";
import { RIVERS_1231_OVERRIDES } from "@/lib/data/spot-ban-rivers-1231";
import { AUDIT_1225_OVERRIDES } from "@/lib/data/spot-ban-audit-1225";
import { BENCHMARK_1226_OVERRIDES } from "@/lib/data/spot-ban-benchmark-1226";
import { getSpotRestrictionSummary } from "@/lib/spot-restrictions";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("奈良・京都の川と湖で見つかった禁止区域（2026-12-31）", () => {
  it("公式の出典つきで、禁止の表示が出る", () => {
    for (const [slug, o] of Object.entries(RIVERS_KINKI_OVERRIDES)) {
      const spot = bySlug.get(slug);
      expect(spot, `${slug}: 公開中のスポットに無い`).toBeDefined();
      expect(["奈良県", "京都府"], slug).toContain(spot!.region.prefecture);
      expect(getSpotRestrictionSummary(spot!)?.level, slug).toBe("ban-partial");
      expect(o.fishingBan.sourceUrls.length, slug).toBeGreaterThan(0);
    }
  });

  it("ほかの表と二重に登録していない", () => {
    for (const slug of Object.keys(RIVERS_KINKI_OVERRIDES)) {
      expect(slug in AUDIT_1225_OVERRIDES || slug in BENCHMARK_1226_OVERRIDES || slug in RIVERS_1231_OVERRIDES, slug).toBe(false);
    }
  });

  it("洞川の掲載は、禁漁の川を釣り場としてすすめない", () => {
    for (const slug of ["tenkawa-dorogawa", "tenkawa-dorogawa-keiryu-a11"]) {
      const spot = bySlug.get(slug)!;
      expect(spot.description, slug).toContain("禁漁");
      expect(spot.description, slug).not.toMatch(/名所|好ポイント|初心者|ファミリー/);
      expect(["beginner", "all"], slug).not.toContain(spot.difficulty);
    }
  });
});

describe("奈良・兵庫・和歌山・三重・大阪の遊漁券", () => {
  it("奈良県は、大和川の漁業権の上流端（桜井市江包）より上の初瀬川だけが区域の外", () => {
    const outsideSlugs = ["hatsusegawa-river", "hasegawa-sakurai", "hatsusegawa-sakurai-a11", "hase-dam-mahoroba"];
    for (const slug of Object.keys(NARA_SPOT_LINKS)) {
      const outside = outsideSlugs.includes(slug);
      expect(getSpotInlandFishery(slug)?.kind, slug).toBe(outside ? "outside" : "coop");
      expect(bySlug.get(slug)?.fishingTicket, slug).toBe(outside ? undefined : "required");
    }
  });

  it("漁業権の区域の外（河口、初瀬川、大阪府の淀川・大和川）には、遊漁券を案内しない", () => {
    for (const slug of ["mukogawa-kakou", "kakogawa-kakou", "kakogawa-sagan-gogan", "ibogawa-kakou", "susami-kawakakou", "yodogawa-kakou-k8", "yamatogawa-lower-unagi", "hatsusegawa-river", "hase-dam-mahoroba"]) {
      const spot = bySlug.get(slug)!;
      expect(getSpotInlandFishery(slug)?.kind, slug).toBe("outside");
      expect(spot.fishingTicket, slug).toBeUndefined();
      expect(spot.description, slug).not.toMatch(/遊漁券が必要/);
      expect(spot.rules?.fishingLicenseRequired ?? false, slug).toBe(false);
    }
  });

  it("同じ大和川でも、奈良県の区間は漁協の区域", () => {
    expect(getSpotInlandFishery("yamatogawa-oji")?.kind).toBe("coop");
    expect(bySlug.get("yamatogawa-oji")?.rules?.fishingLicenseRequired).toBe(true);
  });
});
