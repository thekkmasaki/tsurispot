import { describe, expect, it } from "vitest";
import {
  buildPlaceIndex,
  isLocated,
  lastConfirmedMonth,
  placeKeys,
  rejectReason,
  type EvidenceSpot,
} from "@/lib/catch-evidence/last-confirmed";

const spot = (name: string, address: string, prefecture: string, spotType = "port"): EvidenceSpot => ({
  slug: name,
  name,
  address,
  spotType,
  region: { prefecture },
});
const search = (place: string, date: string, note = "") => ({
  url: `https://plus.uosoku.com/search?lo=${encodeURIComponent(place)}`,
  date,
  note,
});

const mochimune = spot("静岡用宗漁港堤防", "静岡県静岡市駿河区用宗", "静岡県");
const numazu = spot("沼津港", "静岡県沼津市千本港町", "静岡県");
const numazuOuter = spot("沼津港外防波堤", "静岡県沼津市千本港町", "静岡県");
const rinku = spot("常滑りんくう護岸", "愛知県常滑市りんくう町", "愛知県");
const kanda = spot("苅田港", "福岡県京都郡苅田町港町", "福岡県");
const iruma = spot("入間川", "埼玉県入間市", "埼玉県", "river");
const hanno = spot("入間川（飯能地区）", "埼玉県飯能市", "埼玉県", "river");
const estuary = spot("七北田川河口", "宮城県仙台市宮城野区", "宮城県", "river");
const all = [mochimune, numazu, numazuOuter, rinku, kanda, iruma, hanno, estuary];
const index = buildPlaceIndex(all);
const TODAY = "2026-12-25";

describe("placeKeys（場所を見分ける語）", () => {
  it("市町村名と「堤防」「護岸」を外す", () => {
    expect(placeKeys(mochimune)).toEqual(["用宗港"]);
    expect(placeKeys(rinku)).toEqual(["りんくう"]);
  });
  it("「外防波堤」や「河口」は、港や川の名前と両方要る", () => {
    expect(placeKeys(numazuOuter)).toEqual(["沼津港", "外防波堤"]);
    expect(placeKeys(estuary)).toEqual(["七北田川", "河口"]);
  });
});

describe("isLocated（その釣り場の記録か）", () => {
  it("名前が合う記録は数える", () => {
    expect(isLocated(mochimune, search("用宗", "2026-08-16"), index)).toBe(true);
    expect(isLocated(numazu, search("沼津港", "2026-06-10"), index)).toBe(true);
  });
  it("港全体の記録を、港の中の別の釣り場の記録にしない", () => {
    expect(isLocated(numazuOuter, search("沼津港", "2026-06-10"), index)).toBe(false);
    expect(isLocated(estuary, search("七北田川", "2025-10-25"), index)).toBe(false);
    expect(isLocated(estuary, search("七北田川", "2025-10-25", "七北田川・河口タグ"), index)).toBe(true);
  });
  it("市町村名だけの一覧は、メモに釣り場の名前が無ければ数えない", () => {
    expect(isLocated(rinku, search("常滑", "2026-11-15"), index)).toBe(false);
    expect(isLocated(rinku, search("常滑", "2026-11-15", "秋はりんくう釣り護岸でちょい投げ"), index)).toBe(true);
    expect(isLocated(kanda, search("苅田", "2024-11-04"), index)).toBe(false);
  });
  it("川の区間は、区間の名前まで合うときだけ数える", () => {
    expect(isLocated(iruma, search("入間川", "2026-05-01"), index)).toBe(true);
    expect(isLocated(hanno, search("入間川", "2026-05-01"), index)).toBe(false);
    expect(isLocated(hanno, search("飯能", "2025-03-14", "飯能市・入間川タグのヤマメ"), index)).toBe(true);
  });
});

describe("rejectReason（数えない記録）", () => {
  const reason = (note: string, date = "2026-10-15", url = "https://fishingmax.co.jp/fishingpost/1") =>
    rejectReason(numazu, { url, date, note }, index, TODAY);

  it("釣果でない日付（規則・放流・バラし）", () => {
    expect(reason("上野村漁協 遊漁規則（令和6年3月1日施行）で対象魚種として規定")).toBe("not-catch");
    expect(reason("official 漁協 rule, not a catch report")).toBe("not-catch");
    expect(reason("a タチウオ was hooked but lost before landing")).toBe("not-catch");
    expect(reason("", "2026-03-01", "https://www.pref.gunma.jp/uploaded/attachment/1.pdf")).toBe("not-catch");
  });
  it("推し量った日付", () => {
    expect(reason("日付は本文になく画像パスから2024-04-29頃と推定")).toBe("date-guessed");
    expect(reason("カタクチイワシ13匹（年は推定）")).toBe("date-guessed");
  });
  it("エリアまでしか分からない場所", () => {
    expect(reason("サワラ・ハマチ（地点は加太周辺とのみ）")).toBe("place-vague");
    expect(reason("沼津港の投稿で、桟橋公園かは不明")).toBe("place-vague");
    expect(reason("アジ20cm（サビキかは不明）")).toBeNull();
    expect(reason("2つの港の合算記事でアジ1匹。どちらで釣れたか不明")).toBe("place-vague");
  });
  it("日付の形・未来の月・5年より前", () => {
    expect(reason("", "2026")).toBe("date");
    expect(reason("", "2027-01-03")).toBe("date");
    expect(reason("", "2001-06")).toBe("too-old");
    expect(reason("アジ20cm")).toBeNull();
  });
  it("数えてよい記録のうち、いちばん新しい月を返す", () => {
    const sources = [search("沼津港", "2025-03-02"), search("沼津港", "2026-06-10"), search("沼津", "2026-12-01")];
    expect(lastConfirmedMonth(numazu, sources, index, TODAY)).toBe("2026-06");
    expect(lastConfirmedMonth(numazu, [], index, TODAY)).toBeNull();
  });
});
