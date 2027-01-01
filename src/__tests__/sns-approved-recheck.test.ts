/** 承認済みのリールを、そのあとのデータで試す（作れない回を先に見つける・予備の釣り場に入れ替える） */
import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { selectApproved, upcomingApprovals } from "../../scripts/sns/ranking-reel/lib.mjs";

const tsx = path.resolve(__dirname, "../../node_modules/.bin/tsx");
const runner = fs.existsSync(tsx) ? [tsx] : typeof (globalThis as { Bun?: unknown }).Bun !== "undefined" ? ["bun"] : ["npx", "--yes", "tsx@4.23.15"];
const TIMEOUT = 120_000;
const KINKI = ["hyogo-kobe-arima-masuike", "hyogo-sanda-kogaki-keikoku", "shiga-higashiomi-iwananosato-eigenji-greenland"];
const base = { date: "2027-01-03", slot: "pm", pref: "region-kinki", fish: "managed" };
type Spot = { slug: string };

describe("承認済みのリールの点検", () => {
  it("載せられない釣り場が落ちたら、予備がその数だけ入り、「○か所」も実際の数になる", () => {
    const r = selectApproved({ ...base, spots: [...KINKI.slice(0, 2), "no-such-spot", "no-such-spot-2"], spare: [KINKI[2]], lead: "1/4(月)に営業する4か所を紹介します" }, [], runner);
    expect(r.topic.spots.map((s: Spot) => s.slug).sort()).toEqual([...KINKI].sort());
    expect(r.dropped).toEqual(["no-such-spot", "no-such-spot-2"]);
    expect(r.topic.lead).toBe("1/4(月)に営業する3か所を紹介します");
  }, TIMEOUT);

  it("全部載せられるときは、予備は出ない", () => {
    const r = selectApproved({ ...base, spots: KINKI, spare: ["osaka-chihayaakasaka-chihayagawa-masu"] }, [], runner);
    expect(r.topic.spots.map((s: Spot) => s.slug).sort()).toEqual([...KINKI].sort());
    expect(r.dropped).toEqual([]);
  }, TIMEOUT);

  it("3件に届かなければ作らず、故障とは区別して理由を返す", () => {
    const r = selectApproved({ ...base, spots: [...KINKI.slice(0, 2), "no-such-spot"] }, [], runner);
    expect(r.topic).toBeNull();
    expect(r.crashed).toBe(false);
    expect(r.reason).toContain("2件しか");
  }, TIMEOUT);

  it("点検するのは、これから出る回だけ", () => {
    const e = (date: string, slot: string, skip = false) => ({ date, slot, skip });
    const list = [e("2027-01-02", "am"), e("2027-01-02", "pm"), e("2027-01-03", "am"), e("2027-01-03", "pm", true)];
    expect(upcomingApprovals(list, "2027-01-02", 12)).toEqual([list[1], list[2]]);
    expect(upcomingApprovals(list, "2027-01-02", 6)).toEqual(list.slice(0, 3));
    expect(upcomingApprovals(list, "2027-01-02", 21)).toEqual([list[2]]);
  });
});
