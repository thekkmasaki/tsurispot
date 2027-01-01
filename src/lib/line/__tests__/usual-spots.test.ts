import { describe, expect, it } from "vitest";
import type { LineFlexReply } from "@/lib/line/chouka-reply";
import type { CoordSpot } from "@/lib/line/nearby-reply";
import { parseUsualPostback, usualAddData } from "@/lib/line/usual-postback";
import {
  MAX_USUAL,
  addUsual,
  buildUsualEditFlex,
  buildUsualFlex,
  buildUsualPickFlex,
  buildUsualText,
  isSpotName,
  normalizeUsual,
  parseUsualCommand,
  searchSpotsByName,
  usualAddedNote,
  usualLineUrl,
} from "@/lib/line/usual-spots";
import type { SpotBrief } from "@/lib/spot-brief";

const coords: CoordSpot[] = [
  { s: "akashi-port", n: "明石港", la: 34.64, lo: 134.98, t: "port", p: "兵庫県", a: "明石" },
  { s: "yura-hyogo", n: "由良漁港", la: 34.28, lo: 134.95, t: "port", p: "兵庫県" },
  { s: "yura-wakayama", n: "由良漁港", la: 33.96, lo: 135.1, t: "port", p: "和歌山県" },
  { s: "azure-maiko", n: "アジュール舞子", la: 34.63, lo: 135.03, t: "beach", p: "兵庫県" },
];
const brief = (slug: string, over: Partial<SpotBrief> = {}): SpotBrief => ({
  slug, name: `釣り場${slug}`, prefecture: "兵庫県",
  catches: { latestDate: "2026-12-30", count: 3, fishNames: ["アジ", "メバル"] },
  restriction: null,
  forecast: { areaName: "兵庫県南部", days: [{ date: "2027-01-02", weather: "晴れ", wind: "15〜18時 北西の風 6〜9m/s" }] },
  ...over,
});

function withinLimits(f: LineFlexReply) {
  const json = JSON.stringify(f.contents);
  expect(new TextEncoder().encode(json).length).toBeLessThan(30_000);
  expect(f.altText.length).toBeLessThanOrEqual(400);
  expect(f.quickReply.length + (f.askLocation ? 1 : 0)).toBeLessThanOrEqual(13);
  for (const [, l] of json.matchAll(/"label":"([^"]*)"/g)) expect(l.length).toBeLessThanOrEqual(20);
  for (const [, d] of json.matchAll(/"data":"([^"]*)"/g)) expect(d.length).toBeLessThanOrEqual(300);
}

describe("いつもの釣り場の言葉", () => {
  it("見る・編集・追加・名前で探す", () => {
    expect(parseUsualCommand("いつもの")).toEqual({ type: "show" });
    expect(parseUsualCommand(" いつもの釣り場 ")).toEqual({ type: "show" });
    expect(parseUsualCommand("いつもの編集")).toEqual({ type: "edit" });
    expect(parseUsualCommand("いつもに追加\n明石港 #akashi-port\n由良漁港 #yura-hyogo\n明石港 #akashi-port")).toEqual({
      type: "add",
      slugs: ["akashi-port", "yura-hyogo"],
    });
    expect(parseUsualCommand("いつもの釣り場に追加 明石港")).toEqual({ type: "search", name: "明石港" });
    expect(parseUsualCommand("いつもの仕掛けは？")).toBeNull();
    expect(parseUsualCommand("釣り場")).toBeNull();
  });

  it("ボタンの値は、決まった形だけを受ける", () => {
    expect(parseUsualPostback(usualAddData("akashi-port"))).toEqual({ type: "add", slug: "akashi-port" });
    expect(parseUsualPostback("usual:del:akashi-port")).toEqual({ type: "del", slug: "akashi-port" });
    for (const bad of ["usual:add:../x", "usual:add:", "other", undefined, 1]) expect(parseUsualPostback(bad)).toBeNull();
  });
});

describe("登録", () => {
  it("上限を超えた分は、古いものと入れ替えずに断る", () => {
    const four = ["a", "b", "c", "d"];
    expect(addUsual(four, ["d", "e", "f"])).toEqual({ list: ["a", "b", "c", "d", "e"], added: ["e"], full: ["f"] });
  });

  it("壊れた保存値は捨てる", () => {
    expect(normalizeUsual(["a", 1, "a", "B!", "b"])).toEqual(["a", "b"]);
    expect(normalizeUsual(null)).toEqual([]);
  });

  it("名前で探す: ぴったりを優先し、同じ名前は全部見せる", () => {
    expect(searchSpotsByName(coords, "明石港").map((s) => s.s)).toEqual(["akashi-port"]);
    expect(searchSpotsByName(coords, "由良漁港").map((s) => s.s)).toEqual(["yura-hyogo", "yura-wakayama"]);
    expect(searchSpotsByName(coords, "舞子").map((s) => s.s)).toEqual(["azure-maiko"]);
    expect(searchSpotsByName(coords, "港")).toEqual([]);
    expect(isSpotName(coords, "アジュール舞子")).toBe(true);
    expect(isSpotName(coords, "アジ")).toBe(false);
  });

  it("追加したあとの一言", () => {
    const names = new Map([["a", "A港"], ["b", "B港"]]);
    expect(usualAddedNote(names, { added: ["a"], full: [] }, 0)).toBe("「A港」を登録しました");
    expect(usualAddedNote(names, { added: [], full: ["b"] }, 0)).toContain("登録していません");
    expect(usualAddedNote(names, { added: [], full: [] }, 0)).toBe("もう登録されています");
    expect(usualAddedNote(names, { added: [], full: [] }, 1)).toContain("見つかりませんでした");
  });
});

describe("返事", () => {
  it("釣果・風・禁止をまとめて返し、LINE の上限に収まる", () => {
    const list = Array.from({ length: MAX_USUAL }, (_, i) =>
      brief(`s${i}`, { name: "とても長い名前の釣り場".repeat(4), restriction: { label: "一部区域・条件付きで釣り禁止", full: false, confirmedAt: "2027-01-01" } }),
    );
    const f = buildUsualFlex(list, "登録しました");
    withinLimits(f);
    const s = JSON.stringify(f.contents);
    expect(s).toContain("12/30 アジ・メバル（4週間で3件）");
    expect(s).toContain("1/2 15〜18時 北西の風 6〜9m/s");
    expect(s).toContain("一部区域・条件付きで釣り禁止（1/1確認）");
    expect(s).toContain("気象庁");
    expect(s).toContain("utm_campaign=usual");
    expect(f.askLocation).toBeUndefined();
  });

  it("無いものを「ある」ようにも「安全」なようにも書かない", () => {
    const t = buildUsualText([brief("a", { catches: null, forecast: null })]);
    expect(t).toContain("この4週間の釣果はまだありません");
    expect(t).toContain("予報を読めませんでした");
    expect(t).toContain("禁止の登録なし（現地の看板を優先）");
  });

  it("登録が無いときは、登録のしかたを返す", () => {
    const f = buildUsualFlex([]);
    expect(f.askLocation).toBeTruthy();
    expect(JSON.stringify(f.contents)).toContain("いつもに追加 明石港");
    withinLimits(f);
    withinLimits(buildUsualEditFlex([]));
  });

  it("候補と編集のボタンに、釣り場の印が入る", () => {
    const pick = buildUsualPickFlex(searchSpotsByName(coords, "由良漁港"), "由良漁港");
    expect(JSON.stringify(pick.contents)).toContain("usual:add:yura-wakayama");
    withinLimits(pick);
    const edit = buildUsualEditFlex([{ slug: "akashi-port", name: "明石港" }]);
    expect(JSON.stringify(edit.contents)).toContain("usual:del:akashi-port");
    withinLimits(edit);
  });
});

describe("サイトのお気に入りから登録するリンク", () => {
  it("LINE で開いた文を、そのまま受け取れる", () => {
    const url = usualLineUrl(Array.from({ length: 7 }, (_, i) => ({ slug: `spot-${i}`, name: `釣り場${i}` })));
    expect(url.startsWith("https://line.me/R/oaMessage/%40710bvaxa/?")).toBe(true);
    const text = decodeURIComponent(url.split("?")[1]);
    expect(parseUsualCommand(text)).toEqual({ type: "add", slugs: ["spot-0", "spot-1", "spot-2", "spot-3", "spot-4"] });
  });
});
