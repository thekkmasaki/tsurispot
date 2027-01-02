import { describe, expect, it } from "vitest";
import { fishNamesInCell } from "@/lib/fish-cell-match";
import { fishSpecies } from "@/lib/data/fish";

const names = (cell: string) => [...fishNamesInCell(cell)];

describe("釣果週報の魚種の欄から魚を決める", () => {
  it("呼び名や名前の一部が重なる別の魚を拾わない（2027-01 に本番で出ていた間違い）", () => {
    // ヤマメの呼び名「ヒラメ」、ヒラスズキの呼び名「ヒラ」
    expect(names("シーバス・ブリ・ヒラメ・サワラ")).toEqual(["シーバス", "ブリ", "ヒラメ", "サワラ"]);
    // カツオの呼び名「メジ」、ブラックバスの呼び名「バス」、アナゴの呼び名「メジロ」
    expect(names("メジナ・アオリイカ・ソウダガツオ")).toEqual(["メジナ", "アオリイカ", "ソウダガツオ"]);
    expect(names("アジ・メジロ・ヒラメ・コブダイ")).toEqual(["アジ", "ブリ", "ヒラメ", "コブダイ"]);
    // サクラマス・クエの呼び名「マス」
    expect(names("ブリ・カマス")).toEqual(["ブリ", "カマス"]);
    expect(names("シマアジ")).toEqual(["シマアジ"]);
    expect(names("アマダイ")).toEqual(["アマダイ"]);
  });

  it("別名・サイズつき・飾りのついた名前から魚を決める", () => {
    expect(names("チヌ・グレ・ガシラ")).toEqual(["クロダイ", "メジナ", "カサゴ"]);
    expect(names("豆アジ（15cm）、マイワシほか")).toEqual(["アジ", "イワシ"]);
    expect(names("カワガレイ・シロギス")).toEqual(["カレイ", "キス"]);
    expect(names("アカムツ")).toEqual(["アカムツ（ノドグロ）"]);
    expect(names("イナダ")).toEqual(["イナダ", "ブリ"]);
    expect(names("メッキ・ヒイカ")).toEqual([]);
  });

  it("どの魚も、正式名だけの欄なら自分のページに載る", () => {
    for (const f of fishSpecies) expect(fishNamesInCell(f.name.replace(/（.*/, "")).has(f.name), f.name).toBe(true);
  });
});
