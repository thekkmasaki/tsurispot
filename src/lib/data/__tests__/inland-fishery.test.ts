import { describe, it, expect } from "vitest";
import { fishingSpots } from "@/lib/data/spots";
import { inlandFisheryCoops, inlandFisherySpotLinks, getSpotInlandFishery } from "@/lib/data/inland-fishery";
import { KYOTO_SPOT_LINKS } from "@/lib/data/inland-fishery/kyoto";
import { SAITAMA_SPOT_LINKS } from "@/lib/data/inland-fishery/saitama";
import { GUNMA_SPOT_LINKS } from "@/lib/data/inland-fishery/gunma";
import { TOCHIGI_SPOT_LINKS } from "@/lib/data/inland-fishery/tochigi";
import { TOKYO_SPOT_LINKS } from "@/lib/data/inland-fishery/tokyo";
import { GIFU_SPOT_LINKS } from "@/lib/data/inland-fishery/gifu";
import { SHIGA_SPOT_LINKS } from "@/lib/data/inland-fishery/shiga";
import { NAGANO_SPOT_LINKS } from "@/lib/data/inland-fishery/nagano";
import { YAMANASHI_SPOT_LINKS } from "@/lib/data/inland-fishery/yamanashi";
import { CHUGOKU_SPOT_LINKS } from "@/lib/data/inland-fishery/chugoku";
import { SHIKOKU_SPOT_LINKS } from "@/lib/data/inland-fishery/shikoku";
import { KYUSHU_SPOT_LINKS } from "@/lib/data/inland-fishery/kyushu";
import { NARA_SPOT_LINKS } from "@/lib/data/inland-fishery/nara";
import { HYOGO_SPOT_LINKS } from "@/lib/data/inland-fishery/hyogo";
import { WAKAYAMA_MIE_OSAKA_SPOT_LINKS } from "@/lib/data/inland-fishery/wakayama-mie-osaka";
import { IBARAKI_SPOT_LINKS } from "@/lib/data/inland-fishery/ibaraki";
import { CHIBA_SPOT_LINKS } from "@/lib/data/inland-fishery/chiba";
import { KANAGAWA_SPOT_LINKS } from "@/lib/data/inland-fishery/kanagawa";
import { SHIZUOKA_SPOT_LINKS } from "@/lib/data/inland-fishery/shizuoka";
import { AICHI_SPOT_LINKS } from "@/lib/data/inland-fishery/aichi";
import { FUKUSHIMA_SPOT_LINKS } from "@/lib/data/inland-fishery/fukushima";
import { YAMAGATA_SPOT_LINKS } from "@/lib/data/inland-fishery/yamagata";
import { MIYAGI_SPOT_LINKS } from "@/lib/data/inland-fishery/miyagi";
import { NIIGATA_SPOT_LINKS } from "@/lib/data/inland-fishery/niigata";
import { HOKKAIDO_SPOT_LINKS } from "@/lib/data/inland-fishery/hokkaido";
import { AOMORI_SPOT_LINKS } from "@/lib/data/inland-fishery/aomori";
import { IWATE_SPOT_LINKS } from "@/lib/data/inland-fishery/iwate";
import { AKITA_SPOT_LINKS } from "@/lib/data/inland-fishery/akita";
import { TOYAMA_SPOT_LINKS } from "@/lib/data/inland-fishery/toyama";
import { ISHIKAWA_SPOT_LINKS } from "@/lib/data/inland-fishery/ishikawa";
import { FUKUI_SPOT_LINKS } from "@/lib/data/inland-fishery/fukui";

/**
 * 漁協データの整合性。出典は一次情報だけ（漁協・自治体・内水面漁連・水産庁）という運用を、
 * 釣り情報サイト等のドメインを弾くことで機械的に守る。
 */

const NOT_PRIMARY = /(wikipedia\.org|ameblo\.jp|hatena|note\.com|fishing-v\.jp|tsurinews|tsurihack|anglers\.jp|fishmasters|turibito|jalan\.net|tabelog|blog|navitime|tripadvisor|google\.com\/maps)/i;
/** 漁協が自分で書いている公式ブログ（公式サイトからリンクされているもの）。上の一律の除外から外す */
const OFFICIAL_COOP_BLOGS = ["https://irumafish.hatenablog.jp/"];
const spotBySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

function allSources(): string[] {
  const out: string[] = [];
  for (const c of inlandFisheryCoops) {
    out.push(c.officialUrl, c.jurisdiction.source, ...c.fees.map((f) => f.source), ...c.seasons.map((s) => s.source), ...c.rules.map((r) => r.source));
  }
  for (const l of Object.values(inlandFisherySpotLinks)) out.push("outside" in l ? l.reason.source : l.evidence.source);
  return out;
}

describe("内水面漁協データ", () => {
  it("漁協 id は重複しない", () => {
    const ids = inlandFisheryCoops.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("確認日・年度が入っている", () => {
    for (const c of inlandFisheryCoops) {
      expect(c.verifiedAt, c.id).toMatch(/^20\d{2}-\d{2}-\d{2}$/);
      expect(c.seasonYear, c.id).toMatch(/^20\d{2}$/);
    }
  });

  it("出典はすべて https の一次情報", () => {
    for (const u of allSources()) {
      expect(u, u).toMatch(/^https?:\/\//);
      expect(NOT_PRIMARY.test(u) && !OFFICIAL_COOP_BLOGS.some((b) => u.startsWith(b)), `一次情報でない出典: ${u}`).toBe(false);
    }
  });

  it("県ごとの対応表で同じ slug を二重に登録していない・使われない漁協がない", () => {
    const all = [KYOTO_SPOT_LINKS, SAITAMA_SPOT_LINKS, GUNMA_SPOT_LINKS, TOCHIGI_SPOT_LINKS, TOKYO_SPOT_LINKS, GIFU_SPOT_LINKS, SHIGA_SPOT_LINKS, NAGANO_SPOT_LINKS, YAMANASHI_SPOT_LINKS, CHUGOKU_SPOT_LINKS, SHIKOKU_SPOT_LINKS, KYUSHU_SPOT_LINKS, NARA_SPOT_LINKS, HYOGO_SPOT_LINKS, WAKAYAMA_MIE_OSAKA_SPOT_LINKS, IBARAKI_SPOT_LINKS, CHIBA_SPOT_LINKS, KANAGAWA_SPOT_LINKS, SHIZUOKA_SPOT_LINKS, AICHI_SPOT_LINKS, FUKUSHIMA_SPOT_LINKS, YAMAGATA_SPOT_LINKS, MIYAGI_SPOT_LINKS, NIIGATA_SPOT_LINKS, HOKKAIDO_SPOT_LINKS, AOMORI_SPOT_LINKS, IWATE_SPOT_LINKS, AKITA_SPOT_LINKS, TOYAMA_SPOT_LINKS, ISHIKAWA_SPOT_LINKS, FUKUI_SPOT_LINKS].flatMap((l) => Object.keys(l));
    expect(new Set(all).size).toBe(all.length);
    const used = new Set(Object.values(inlandFisherySpotLinks).flatMap((l) => ("coopId" in l ? [l.coopId] : [])));
    expect(inlandFisheryCoops.map((c) => c.id).filter((id) => !used.has(id))).toEqual([]);
  });

  it("全面釣り禁止の場所に漁協の遊漁券を案内しない", () => {
    const banned = Object.keys(inlandFisherySpotLinks).filter((slug) => spotBySlug.get(slug)?.fishingBan?.scope === "full");
    expect(banned).toEqual([]);
  });

  it("対応づけたスポットは実在する河川・湖（管理釣り場以外）で、漁協と同じ県", () => {
    for (const [slug, link] of Object.entries(inlandFisherySpotLinks)) {
      const spot = spotBySlug.get(slug);
      expect(spot, `存在しない slug: ${slug}`).toBeDefined();
      if (!spot) continue;
      if ("outside" in link) continue;
      expect(["river", "lake"], slug).toContain(spot.spotType);
      expect(spot.isManagedPond, slug).toBeFalsy();
      const r = getSpotInlandFishery(slug);
      expect(r?.kind, `漁協が見つからない: ${slug} → ${link.coopId}`).toBe("coop");
      if (r?.kind === "coop") expect([r.coop.prefecture, ...(r.coop.alsoPrefectures ?? [])], slug).toContain(spot.region.prefecture);
    }
  });
});

describe("琵琶湖と滋賀県の川", () => {
  it("琵琶湖は遊漁券のいらない水面として、外来魚の再放流禁止と一緒に案内する", () => {
    const lake = fishingSpots.filter((s) => s.region.prefecture === "滋賀県" && /琵琶湖|南湖/.test(s.name) && s.slug in SHIGA_SPOT_LINKS);
    expect(lake.length).toBeGreaterThan(30);
    for (const s of lake) {
      const r = getSpotInlandFishery(s.slug);
      expect(r?.kind, s.slug).toBe("outside");
      if (r?.kind === "outside") expect(r.link.reason.text, s.slug).toMatch(/ブラックバス.*戻してはいけません/);
      expect(s.fishingTicket, s.slug).toBeUndefined();
    }
  });

  it("余呉湖と川の上・中流は、琵琶湖とは別に漁協の遊漁券を案内する", () => {
    for (const slug of ["yogoko-lake", "adogawa-upper-kutsuki", "adogawa-river", "yasugawa-upper-tsuchiyama", "echigawa-upper-eigenji", "echigawa-higashiomi"]) {
      expect(getSpotInlandFishery(slug)?.kind, slug).toBe("coop");
      expect(spotBySlug.get(slug)?.fishingTicket, slug).toBe("required");
    }
  });
});

describe("中国・四国・九州の川と湖", () => {
  it("県ごとの登録は、海をはさんだ別の地方の県に混ざらない", () => {
    const regions: [Record<string, unknown>, string[]][] = [
      [CHUGOKU_SPOT_LINKS, ["鳥取県", "島根県", "岡山県", "広島県", "山口県"]],
      [SHIKOKU_SPOT_LINKS, ["徳島県", "香川県", "愛媛県", "高知県"]],
      [KYUSHU_SPOT_LINKS, ["福岡県", "佐賀県", "長崎県", "熊本県", "大分県", "宮崎県", "鹿児島県"]],
    ];
    for (const [links, prefs] of regions) {
      for (const slug of Object.keys(links)) expect(prefs, slug).toContain(spotBySlug.get(slug)?.region.prefecture);
    }
  });

  it("漁業権がなくなった徳島県の吉野川・穴吹川は、遊漁券を案内せず、残っている禁止期間を伝える", () => {
    for (const slug of ["yoshinogawa-ayu", "yoshinogawa-tokushima", "yoshinogawa-lower-unagi", "anabukigawa-river", "tokushima-anabukigawa-upper-stream"]) {
      const spot = spotBySlug.get(slug)!;
      const r = getSpotInlandFishery(slug);
      expect(r?.kind, slug).toBe("outside");
      if (r?.kind === "outside") expect(r.link.reason.text, slug).toMatch(/アユは1\/1〜5\/31/);
      expect(spot.fishingTicket, slug).toBeUndefined();
      expect(`${spot.description}${spot.feeDetail}${spot.safetyNotes?.join()}`, slug).not.toMatch(/遊漁券[^。]*\d円|遊漁券(が)?必要/);
    }
  });

  it("旭川の河口は outside、京橋から上流は旭川南部漁協にする", () => {
    expect(getSpotInlandFishery("asahigawa-kakou-okayama-w6")?.kind).toBe("outside");
    expect(getSpotInlandFishery("asahikawa-lower-unagi")?.kind).toBe("coop");
  });

  it("河口で海の魚もねらう掲載は、漁業権がある魚を分けて伝える", () => {
    for (const slug of ["shimanto-river-mouth", "niyodogawa-kakou-w6", "monobegawa-kakou-w6", "chikugogawa-kakou-w6", "oyodogawa-kakou-w6", "gokasegawa-kakou-s8", "hinogawa-kakou-w7", "koyama-ike-w7"]) {
      const r = getSpotInlandFishery(slug);
      expect(r?.kind === "coop" && r.link.note, slug).toMatch(/漁業権がある魚は、/);
    }
  });
});

describe("MCP check_fishing_rules の漁協情報", () => {
  it("確認済みの川は漁協・料金・出典つき、未確認の川は未確認、海は出さない", async () => {
    const { checkFishingRules } = await import("@/lib/mcp/tools/rules");
    const kamo = checkFishingRules({ slug: "kamogawa-river-kyoto" }) as { inlandFishery?: { status: string; coop?: string; fees?: unknown[] } };
    expect(kamo.inlandFishery?.status).toBe("confirmed");
    expect(kamo.inlandFishery?.coop).toBe("賀茂川漁業協同組合");
    expect(kamo.inlandFishery?.fees?.length).toBeGreaterThan(0);

    const unknownRiver = fishingSpots.find(
      (s) => s.spotType === "river" && !s.isManagedPond && !inlandFisherySpotLinks[s.slug],
    )!;
    const u = checkFishingRules({ slug: unknownRiver.slug }) as { inlandFishery?: { status: string } };
    expect(u.inlandFishery?.status).toBe("unconfirmed");

    const sea = fishingSpots.find((s) => s.spotType === "port")!;
    expect((checkFishingRules({ slug: sea.slug }) as { inlandFishery?: unknown }).inlandFishery).toBeUndefined();
  });
});

describe("霞ヶ浦・北浦と、関東・東海の川", () => {
  it("霞ヶ浦・北浦は遊漁券のいらない湖として、禁止区域とまき餌の決まりと一緒に案内する", () => {
    const lake = fishingSpots.filter(
      (s) => s.region.prefecture === "茨城県" && ["river", "lake"].includes(s.spotType) && /霞ヶ浦|北浦/.test(s.name) && !/水路|前川/.test(s.name),
    );
    expect(lake.length).toBeGreaterThan(10);
    for (const s of lake) {
      const r = getSpotInlandFishery(s.slug);
      expect(r?.kind, s.slug).toBe("outside");
      if (r?.kind === "outside") expect(r.link.reason.text, s.slug).toMatch(/海と同じ扱い.*まき餌釣りは禁止.*禁止区域/);
      expect(s.fishingTicket, s.slug).toBeUndefined();
    }
  });

  it("霞ヶ浦の隣の川と牛久沼・涸沼は、内水面として漁協の遊漁券を案内する", () => {
    for (const slug of ["tsukuba-sakuragawa6", "ushikunuma-tsuri6", "hinuma-tsuri6", "nakagawa-lower-unagi", "kokaigawa-fishing"]) {
      expect(getSpotInlandFishery(slug)?.kind, slug).toBe("coop");
      expect(spotBySlug.get(slug)?.fishingTicket, slug).toBe("required");
    }
  });

  it("禁止区域そのものや、禁止の期間がある河口に、禁止を出す", () => {
    for (const slug of [
      "hanazono-gawa-keikoku", "tsuchiura-kou-kasumigaura-a12", "tone-river-mouth", "tamagawa-noborito-tenaga",
      "shizuoka-abekawa-kakou-a13", "tenryugawa-kakou-e8", "ooigawa-lower-unagi", "matsukawako-okuno-dam",
    ]) {
      expect(spotBySlug.get(slug)?.fishingBan?.scope, slug).toBe("partial");
    }
  });
});
