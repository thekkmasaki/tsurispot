import { describe, expect, it } from "vitest";
import { MODEL_PORTS, MODEL_PORTS_SOURCE_URL, officialOkSpots } from "@/lib/data/official-ok-spots";
import { prefectures } from "@/lib/data/prefectures";
import { fishingSpots } from "@/lib/data/spots";

const spotBySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

/**
 * 国・自治体のドメインのほかに認める、管理者・指定管理者・運営者の公式サイト。
 * 釣りサイトや口コミを出典に使わないよう、足すときは運営者を確かめてから1件ずつ書く。
 */
const OPERATOR_HOSTS = new Set([
  "www.jptmk.com", // 苫小牧港管理組合
  "ippon-b.com", // 苫小牧港釣り文化振興協会
  "www.shinchi-fishing.com", // 新地町観光協会
  "kashima-fa.com", // 鹿島港魚釣園
  "ichihara-umizuri.com", // 市原市海づり施設
  "www.tptc.co.jp", // 東京港埠頭株式会社（海上公園の指定管理者）
  "seaside-park.jp", // 城南島・大井ふ頭中央海浜公園の指定管理者
  "www.kanagawaparks.com", // 横須賀市の公園の指定管理者
  "www.hayama-port.jp", // 葉山港の指定管理者
  "happyfishing.jp", // NPO法人ハッピーフィッシング（新潟東港）
  "happyfishing-n.jp", // NPO法人ハッピーフィッシング（直江津港）
  "www.notoaqua.jp", // のとじま水族館（海づりセンター）
  "wakasa-takahama.jp", // 若狭高浜観光協会
  "www5d.biglobe.ne.jp", // 熱海港海釣り施設（熱海市の管理委託先）
  "umigo.co.jp", // 海釣りGO（田子漁港・六甲マリンパーク）
  "hamanako-kosai.jp", // 湖西・新居観光協会
  "nankou-uotsuri-en.com", // 大阪南港魚つり園
  "minnaga.com", // とっとパーク小島
  "amagasaki-uoturikouen.com", // 尼崎市立魚つり公園
  "kobeumiduri.jp", // 神戸市立平磯海づり公園
  "kitaqport.jp", // 北九州市港湾空港局
  "umizuri.com", // 福岡市海づり公園
  "umi-ing.com", // うみんぐ大島
  "www.discover-nagasaki.com", // 長崎県観光連盟
]);

function isOfficialUrl(raw: string): boolean {
  const url = new URL(raw);
  if (url.protocol !== "https:") return false;
  return (
    /\.(go|lg)\.jp$/.test(url.hostname) ||
    /(^|\.)(pref|city|town|vill)\.[a-z.-]+\.jp$/.test(url.hostname) ||
    OPERATOR_HOSTS.has(url.hostname)
  );
}

describe("公式に釣りができる海の釣り場データ", () => {
  it("掲載 slug は実在する", () => {
    const missing = officialOkSpots.filter((s) => s.slug && !spotBySlug.has(s.slug)).map((s) => s.slug);
    expect(missing).toEqual([]);
  });

  it("掲載 slug の都道府県が一致する", () => {
    const mismatched = officialOkSpots
      .filter((s) => s.slug && spotBySlug.get(s.slug)?.region.prefecture !== s.prefecture)
      .map((s) => s.name);
    expect(mismatched).toEqual([]);
  });

  it("全面釣り禁止の釣り場と矛盾しない", () => {
    const conflicts = officialOkSpots
      .filter((s) => s.slug && spotBySlug.get(s.slug)?.fishingBan?.scope === "full")
      .map((s) => `${s.name} (${s.slug})`);
    expect(conflicts).toEqual([]);
  });

  it("出典は https の公式ドメインだけ", () => {
    const bad = officialOkSpots.flatMap((s) => s.sources.map((x) => x.url)).filter((url) => !isOfficialUrl(url));
    expect(bad).toEqual([]);
    expect(isOfficialUrl(MODEL_PORTS_SOURCE_URL)).toBe(true);
    expect(isOfficialUrl("https://tsurihack.com/894")).toBe(false);
    expect(isOfficialUrl("http://www.mlit.go.jp/")).toBe(false);
    for (const s of officialOkSpots) {
      expect(s.sources.length, s.name).toBeGreaterThan(0);
      for (const source of s.sources) expect(source.publisher, s.name).not.toBe("");
    }
  });

  it("確認日は実在する YYYY-MM-DD", () => {
    for (const s of officialOkSpots) {
      expect(s.confirmedAt, s.name).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(`${s.confirmedAt}T00:00:00Z`).toISOString().slice(0, 10), s.name).toBe(s.confirmedAt);
    }
  });

  it("都道府県名が正しく、同じ釣り場が重複しない", () => {
    const prefNames = new Set(prefectures.map((p) => p.name));
    for (const s of officialOkSpots) expect(prefNames.has(s.prefecture), s.name).toBe(true);
    const keys = officialOkSpots.map((s) => `${s.prefecture}|${s.name}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("釣り文化振興モデル港は21港で、区分・港名・都道府県が対応する", () => {
    expect(MODEL_PORTS).toHaveLength(21);
    const portPref = new Map(MODEL_PORTS.map((p) => [p.name, p.prefecture]));
    expect(portPref.size).toBe(21);
    for (const s of officialOkSpots) {
      expect(s.category === "model-port", s.name).toBe(Boolean(s.modelPort));
      if (s.modelPort) expect(portPref.get(s.modelPort), s.name).toBe(s.prefecture);
    }
    for (const p of MODEL_PORTS) {
      const hasSpot = officialOkSpots.some((s) => s.modelPort === p.name);
      expect(hasSpot, `${p.name} は釣り場か状況の説明のどちらか一方を持つ`).toBe(!p.note);
    }
  });
});
