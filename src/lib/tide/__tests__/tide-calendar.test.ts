/**
 * 潮見表のカレンダー配信（/tides/[station]/calendar.ics）のテスト。
 *
 * 登録した人の予定に日付や時刻のずれた潮が入ると釣行の判断を誤らせるため、
 * 潮見表のページと同じ値になること、端末やサーバーの時差で日付がずれないことを固定する。
 */
import { afterEach, describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";
import { GET, generateStaticParams } from "@/app/tides/[station]/calendar.ics/route";
import { getTidePhaseJST } from "@/lib/tide/moon";
import { STATION_SLUGS } from "@/lib/tide/station-slugs";
import { TIDE_STATIONS } from "@/lib/tide/stations";
import { getAvailableYears, getTideDay } from "@/lib/tide/tide-data";
import { buildTideCalendar, foldLine, PAST_DAYS } from "@/lib/tide/tide-calendar";
import {
  parseTideDateHash,
  tideCalendarUrl,
  tideGoogleCalendarUrl,
  tidePageUrlForDate,
  tideWebcalUrl,
} from "@/lib/tide/calendar-links";

const TOKYO = { code: "TK", slug: "tokyo", name: "東京" };

/** 折り返しを戻し、予定ごとに「項目名 → 値」にする */
function parseEvents(ics: string): Record<string, string>[] {
  const text = ics.replaceAll("\r\n ", "");
  return text
    .split("BEGIN:VEVENT\r\n")
    .slice(1)
    .map((block) =>
      Object.fromEntries(
        block
          .split("END:VEVENT")[0]
          .trim()
          .split("\r\n")
          .map((line) => {
            const at = line.indexOf(":");
            return [line.slice(0, at), line.slice(at + 1)];
          }),
      ),
    );
}

const dashed = (d: string) => `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;

describe("予定の中身", () => {
  it("東京 2026-01-01: 気象庁の原本と突合済みの時刻が、その日の予定に入る", () => {
    const events = parseEvents(buildTideCalendar({ ...TOKYO, today: "2026-01-01" }));
    const e = events.find((x) => x["DTSTART;VALUE=DATE"] === "20260101");
    expect(e?.SUMMARY).toBe("中潮 満04:08・14:15 干09:01・21:35");
    expect(e?.["DTEND;VALUE=DATE"]).toBe("20260102");
    expect(e?.DESCRIPTION).toContain("満潮 04:08（169cm） / 14:15（176cm）");
    expect(e?.DESCRIPTION).toContain("干潮 09:01（123cm） / 21:35（-2cm）");
    expect(e?.DESCRIPTION).toContain("https://tsurispot.com/tides/tokyo?utm_source=calendar&utm_medium=ics#2026-01-01");
  });

  it("全239地点: どの予定も、同じ日の潮見表のページと潮回り・時刻が一致する", () => {
    for (const st of TIDE_STATIONS) {
      const slug = STATION_SLUGS[st.code].slug;
      const events = parseEvents(buildTideCalendar({ code: st.code, slug, name: st.name, today: "2026-12-31" }));
      expect(events.length, st.name).toBeGreaterThan(365);
      for (const e of events) {
        const date = dashed(e["DTSTART;VALUE=DATE"]);
        const day = getTideDay(st.code, date);
        const times = [...(day?.hi ?? []), ...(day?.lo ?? [])].map(([t]) => t);
        const got = e.SUMMARY.match(/\d{2}:\d{2}/g) ?? [];
        // 数千件の expect は遅いので、違うときだけ落とす
        if (got.join() !== times.join() || !e.SUMMARY.startsWith(getTidePhaseJST(date).tideType)) {
          throw new Error(`${st.name} ${date}: ${e.SUMMARY} / ページ ${times.join()}`);
        }
      }
    }
  }, 60_000);

  it("予定は1日1件で抜けがなく、データがある最後の日で終わる", () => {
    const events = parseEvents(buildTideCalendar({ ...TOKYO, today: "2026-12-31" }));
    const dates = events.map((e) => dashed(e["DTSTART;VALUE=DATE"]));
    const lastDay = `${getAvailableYears().at(-1)}-12-31`;
    expect(dates[0]).toBe("2026-11-30");
    expect(dates.at(-1)).toBe(lastDay);
    const span = (Date.parse(lastDay) - Date.parse(dates[0])) / 86400000 + 1;
    expect(dates.length).toBe(span);
    expect(new Set(events.map((e) => e.UID)).size).toBe(dates.length);
  });

  it("データが終わったあとは予定を作らない（推定の時刻を出さない）", () => {
    const ics = buildTideCalendar({ ...TOKYO, today: "2099-06-01" });
    expect(parseEvents(ics)).toEqual([]);
    expect(ics).toContain("END:VCALENDAR");
  });
});

describe("日付のずれ", () => {
  const original = process.env.TZ;
  afterEach(() => {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  });

  it("サーバーの時差設定が変わっても同じ中身になる", () => {
    const results = ["UTC", "Asia/Tokyo", "America/Los_Angeles", "Pacific/Kiritimati"].map((tz) => {
      process.env.TZ = tz;
      return buildTideCalendar({ ...TOKYO, today: "2026-12-31" });
    });
    expect(new Set(results).size).toBe(1);
  });

  it("予定に時刻や時差を持たせない（持たせると海外の端末で前後の日にずれる）", () => {
    const ics = buildTideCalendar({ ...TOKYO, today: "2026-12-31" });
    expect(ics).not.toMatch(/DTSTART(?!;VALUE=DATE:\d{8}\r\n)/);
    expect(ics).not.toMatch(/DTEND(?!;VALUE=DATE:\d{8}\r\n)/);
    expect(ics).not.toContain("BEGIN:VALARM");
  });
});

describe("iCalendar の形式", () => {
  it("行は CRLF 区切りで75オクテット以内、日本語が壊れない", () => {
    const ics = buildTideCalendar({ ...TOKYO, today: "2026-12-31" });
    expect(ics.replaceAll("\r\n", "")).not.toMatch(/[\r\n]/);
    for (const line of ics.split("\r\n")) {
      if (Buffer.byteLength(line, "utf8") > 75) throw new Error(`長すぎる行: ${line}`);
    }
    expect(ics).not.toContain("\uFFFD");
  });

  it("折り返しを戻すと元の行になる", () => {
    const line = `DESCRIPTION:${"満潮と干潮".repeat(30)}`;
    expect(foldLine(line).replaceAll("\r\n ", "")).toBe(line);
  });

  it("空き時間の検索で「予定あり」にならない", () => {
    const events = parseEvents(buildTideCalendar({ ...TOKYO, today: "2026-12-31" }));
    expect(events.every((e) => e.TRANSP === "TRANSPARENT")).toBe(true);
  });
});

describe("配信", () => {
  it("全地点ぶんを静的に作り、カレンダーの形式で返す", async () => {
    expect(generateStaticParams()).toHaveLength(TIDE_STATIONS.length);
    const res = await GET(new Request(tideCalendarUrl("tokyo")), {
      params: Promise.resolve({ station: "tokyo" }),
    });
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/calendar; charset=utf-8");
    expect(res.headers.get("cache-control")).toContain("s-maxage=86400");
    expect(res.headers.get("x-robots-tag")).toBe("noindex");
    const body = await res.text();
    expect(body.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(body).toContain("X-WR-CALNAME:ツリスポ 潮見表（東京）");
    expect(PAST_DAYS).toBeGreaterThan(0);
  });

  it("無い地点は404", async () => {
    const res = await GET(new Request(tideCalendarUrl("nowhere")), {
      params: Promise.resolve({ station: "nowhere" }),
    });
    expect(res.status).toBe(404);
  });

  it("カレンダーアプリの読み取りを proxy が止めない", () => {
    for (const ua of [
      "Google-Calendar-Importer",
      "iOS/26.1 (23B85) dataaccessd/1.0",
      "macOS/26.1 (25B78) dataaccessd/1.0",
      "Microsoft Office/16.0 (Windows NT 10.0; Microsoft Outlook 16.0; Pro)",
    ]) {
      const req = new NextRequest(tideCalendarUrl("tokyo"), {
        headers: { host: "tsurispot.com", "user-agent": ua },
      });
      expect(proxy(req).status, ua).toBe(200);
    }
  });
});

describe("リンク", () => {
  it("iPhone用は webcal、Google用は webcal のURLを cid に入れる", () => {
    expect(tideWebcalUrl("tokyo")).toBe("webcal://tsurispot.com/tides/tokyo/calendar.ics");
    expect(new URL(tideGoogleCalendarUrl("tokyo")).searchParams.get("cid")).toBe(tideWebcalUrl("tokyo"));
  });

  it("予定のリンクの日付を、潮見表のページが読み取れる", () => {
    expect(parseTideDateHash(new URL(tidePageUrlForDate("tokyo", "2027-02-28")).hash)).toBe("2027-02-28");
  });

  it("日付でないアンカーや実在しない日付は無視する", () => {
    for (const hash of ["", "#", "#section", "#2027-02-30", "#2027-13-01", "#2027-1-1", "#2027-01-01x"]) {
      expect(parseTideDateHash(hash), hash).toBeNull();
    }
  });
});
