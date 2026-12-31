// 潮見表のカレンダー配信（iCalendar / RFC 5545）。サーバー専用（tide-data.ts が fs を使う）。
//
// 1日1件の終日の予定に、潮回りと満潮・干潮の時刻を入れる。
// - 終日の予定は DTSTART;VALUE=DATE（時刻も時差も持たない日付）で書く。端末の時差設定が
//   日本以外でも、予定が前後の日にずれない。
// - 時刻と潮回りは潮見表のページと同じ getTideDay / getTidePhaseJST から取る。
// - 気象庁データが無い日は予定を作らない（推定の時刻は出さない）。翌年分を取り込んで
//   デプロイすれば、登録済みの人の予定も自動で延びる。
import { getAvailableYears, getTideDay, type TideDay } from "./tide-data";
import { getTidePhaseJST } from "./moon";
import { tidePageUrlForDate } from "./calendar-links";

/** 過ぎた日を残す日数（釣行の振り返り用。長くすると全員分の転送量が増える） */
export const PAST_DAYS = 31;

/** 日付（"YYYY-MM-DD"）に n 日足す。UTCだけで計算するのでサーバーの時差設定に左右されない */
function addDays(dateStr: string, n: number): string {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const compact = (dateStr: string) => dateStr.replaceAll("-", "");

/** TEXT 値のエスケープ（RFC 5545 3.3.11） */
function escapeText(s: string): string {
  return s
    .replaceAll("\\", "\\\\")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,")
    .replaceAll("\n", "\\n");
}

/** 1行を75オクテット以内に折り返す（RFC 5545 3.1）。日本語の文字の途中では切らない */
export function foldLine(line: string): string {
  const out: string[] = [];
  let current = "";
  let bytes = 0;
  for (const ch of line) {
    const size = Buffer.byteLength(ch, "utf8");
    if (bytes + size > 75) {
      out.push(current);
      current = " "; // 続きの行は先頭の空白1つで始まる（この1オクテットも数える）
      bytes = 1;
    }
    current += ch;
    bytes += size;
  }
  out.push(current);
  return out.join("\r\n");
}

/** 予定のタイトル。月表示では先頭しか見えないので潮回りから始める */
export function tideEventSummary(tideType: string, day: TideDay): string {
  const times = (list: [string, number][]) => list.map(([t]) => t).join("・");
  return [
    tideType,
    day.hi.length > 0 ? `満${times(day.hi)}` : "",
    day.lo.length > 0 ? `干${times(day.lo)}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function tideEventDescription(name: string, slug: string, dateStr: string, day: TideDay): string {
  const phase = getTidePhaseJST(dateStr);
  const list = (items: [string, number][]) =>
    items.length > 0 ? items.map(([t, cm]) => `${t}（${cm}cm）`).join(" / ") : "記載なし";
  return [
    `満潮 ${list(day.hi)}`,
    `干潮 ${list(day.lo)}`,
    `${phase.tideType}（月齢${phase.moonAge.toFixed(1)}）`,
    "",
    `ツリスポで${name}の潮見表を開く`,
    tidePageUrlForDate(slug, dateStr),
    "",
    "気象庁 潮位表の推算値を基に作成。実際の潮位は気象で変わります。航海・作業には使えません。",
  ].join("\n");
}

export interface TideCalendarInput {
  code: string;
  slug: string;
  name: string;
  /** 今日の日付（JST "YYYY-MM-DD"） */
  today: string;
}

/** 観測地点1つ分のカレンダー（今日の PAST_DAYS 日前から、データがある最後の日まで） */
export function buildTideCalendar({ code, slug, name, today }: TideCalendarInput): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//tsurispot.com//Tide Calendar//JA",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(`ツリスポ 潮見表（${name}）`)}`,
    "X-WR-TIMEZONE:Asia/Tokyo",
    // 読み直しの間隔の希望。中身は日に1回しか変わらない（従うかどうかはアプリ次第）
    "REFRESH-INTERVAL;VALUE=DURATION:P1D",
    "X-PUBLISHED-TTL:P1D",
  ];

  const lastYear = getAvailableYears().at(-1);
  const end = lastYear ? `${lastYear}-12-31` : today;
  for (let date = addDays(today, -PAST_DAYS); date <= end; date = addDays(date, 1)) {
    const day = getTideDay(code, date);
    if (!day) continue;
    lines.push(
      "BEGIN:VEVENT",
      `UID:tide-${code}-${date}@tsurispot.com`,
      `DTSTAMP:${compact(today)}T000000Z`,
      `DTSTART;VALUE=DATE:${compact(date)}`,
      `DTEND;VALUE=DATE:${compact(addDays(date, 1))}`, // 終わりの日は含まれない（RFC 5545）
      `SUMMARY:${escapeText(tideEventSummary(getTidePhaseJST(date).tideType, day))}`,
      `DESCRIPTION:${escapeText(tideEventDescription(name, slug, date, day))}`,
      `URL:${tidePageUrlForDate(slug, date)}`,
      "TRANSP:TRANSPARENT", // 「予定あり」扱いにしない
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}
