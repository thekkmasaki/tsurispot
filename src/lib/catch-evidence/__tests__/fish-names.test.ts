import { describe, it, expect } from "vitest";
import { buildFishNameIndex, normalizeFishCell, splitFishCell } from "../fish-names";
import { fishSpecies } from "../../data/fish";

const index = buildFishNameIndex(fishSpecies);
const slugs = (cell: string) => normalizeFishCell(cell, index).slugs;

describe("splitFishCell", () => {
  it("区切り文字で分け、括弧は直前の表記の注記にする", () => {
    expect(splitFishCell("ハネ・チヌ／ガシラ（良型）")).toEqual([
      { text: "ハネ", note: "" },
      { text: "チヌ", note: "" },
      { text: "ガシラ", note: "良型" },
    ]);
  });

  it("括弧の中の区切り文字では分けない", () => {
    expect(splitFishCell("カワハギ（ベラ・チャリコ混じり）")).toEqual([{ text: "カワハギ", note: "ベラ・チャリコ混じり" }]);
  });
});

describe("normalizeFishCell（魚種マスタへの対応づけ）", () => {
  it("地方名・成長段階の名前を魚種にまとめる", () => {
    expect(slugs("ハネ・チヌ・ガシラ")).toEqual(["suzuki", "kurodai", "kasago"]);
    expect(slugs("グレ、アコウ、サゴシ")).toEqual(["mejina", "hata", "sawara"]);
    expect(slugs("ツバス・ハマチ・メジロ・ワラサ・イナダ")).toEqual(["buri"]);
  });

  it("大きさ・状態の言葉が付いた表記を読む", () => {
    expect(slugs("豆アジ・小サバ・良型アジ")).toEqual(["aji", "saba"]);
    expect(slugs("チヌ 38〜43cm")).toEqual(["kurodai"]);
    expect(slugs("カンパチ幼魚（ショゴ）")).toEqual(["kanpachi"]);
    expect(slugs("マダコ（新子・大ダコ）")).toEqual(["madako"]);
  });

  it("文になっているセルからも魚名を拾う", () => {
    expect(slugs("アジ・イワシ・コノシロがコンスタント、シロギスも数釣り")).toEqual(["aji", "iwashi", "konoshiro", "kisu"]);
    expect(slugs("サビキでイワシ、マハゼの報告（数量未確認）")).toEqual(["iwashi", "haze"]);
  });

  it("魚名を含むだけの別の魚は対応づけない", () => {
    for (const other of ["タケノコメバル", "メッキアジ", "ウロハゼ", "トウゴロウイワシ", "クログチ", "ヒラアジ", "シロアマダイ", "LTアジ"]) {
      const r = normalizeFishCell(other, index);
      expect(r.slugs, other).toEqual([]);
      expect(r.unmatched, other).toEqual([other]);
    }
  });

  it("長い名前を優先する（ヒラスズキはシーバスにしない、クロダイはメジナにしない）", () => {
    expect(slugs("ヒラスズキ")).toEqual(["hirasuzuki"]);
    expect(slugs("クロダイ")).toEqual(["kurodai"]);
    expect(slugs("クロ")).toEqual(["mejina"]);
    expect(slugs("シマアジ")).toEqual(["shimaaji"]);
  });

  it("正式名を別名より優先する（ヒラメはヤマメの別名にも入っている）", () => {
    expect(slugs("ヒラメ")).toEqual(["hirame"]);
    expect(slugs("ムツ")).toEqual(["mutsu"]);
  });

  it("複数の魚種の別名になっている表記は対応づけない", () => {
    const r = normalizeFishCell("マイカ", index);
    expect(r.slugs).toEqual([]);
    expect(r.skipped).toEqual([{ text: "マイカ", reason: "ambiguous" }]);
  });

  it("〜ガレイはカレイにまとめる", () => {
    expect(slugs("マガレイ・カワガレイ・クロガシラガレイ・砂ガレイ")).toEqual(["karei"]);
  });

  it("沖・船の釣果と書かれた魚は根拠にしない（同じセルの岸の魚は残す）", () => {
    const r = normalizeFishCell("イサキ（沖）／キス（陸）", index);
    expect(r.slugs).toEqual(["kisu"]);
    expect(r.skipped).toEqual([{ text: "イサキ（沖）", reason: "offshore" }]);
    expect(slugs("アジ／アオリイカ／（沖：イサキ）")).toEqual(["aji", "aoriika"]);
  });

  it("参考情報と書かれたセルは全体を根拠にしない", () => {
    expect(slugs("アジ・イワシ（参考）")).toEqual([]);
    expect(slugs("ホッケ（参考：過去実績）")).toEqual([]);
  });

  it("括弧の中の「ほか」「混じり」は同じ場所の釣果として拾う", () => {
    expect(slugs("タチウオ（ほかセイゴ）")).toEqual(["tachiuo", "suzuki"]);
    expect(slugs("カワハギ（ベラ・チャリコ混じり）")).toEqual(["kawahagi", "bera", "madai"]);
  });

  it("括弧の言い換え・補足は別の魚として数えない", () => {
    expect(slugs("カサゴ（ガシラ）")).toEqual(["kasago"]);
    expect(slugs("カサゴ（同行者グレ）")).toEqual(["kasago"]);
    expect(slugs("アナゴ（アオリイカ1も周辺で）")).toEqual(["anago"]);
  });

  it("魚名でない語は、対応づけられなかった表記にも数えない", () => {
    expect(normalizeFishCell("アジ、サバ ほか", index)).toEqual({ slugs: ["aji", "saba"], unmatched: [], skipped: [] });
    expect(normalizeFishCell("今週の報告なし", index)).toEqual({ slugs: [], unmatched: [], skipped: [] });
    expect(normalizeFishCell("（具体的な釣果報告なし）", index)).toEqual({ slugs: [], unmatched: [], skipped: [] });
  });

  it("マスタに無い魚は unmatched に残す", () => {
    expect(normalizeFishCell("サッパ・ヒイカ・アジ", index)).toEqual({ slugs: ["aji"], unmatched: ["サッパ", "ヒイカ"], skipped: [] });
  });
});
