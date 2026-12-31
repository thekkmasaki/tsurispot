/**
 * 気象庁の府県天気予報（風・波の予報文）を取る（サーバー専用）。
 *
 * 使う理由:
 *  - 気象庁ホームページの内容は「公共データ利用規約（第1.0版）」で、出典を書けば商用サイトでも無料で使える
 *    https://www.jma.go.jp/jma/kishou/info/coment.html
 *  - 予報文の転載に予報業務の許可は要らない（数値予報の値を釣り場ごとの予報として出すと許可が要る）
 *    https://www.jma.go.jp/jma/kishou/minkan/q_a_m.html
 *  - Open-Meteo の無料枠は広告のあるサイトでは使えない
 *
 * JSON の形式は気象庁が保証しているものではないので、読めなければ null を返し、画面は風向きを選ぶ使い方に切り替わる。
 * 別の提供元に替えるときは、同じ形（PrefectureForecast と地域コード）を返す関数を作り、wind-forecast.ts で差し替える。
 */
import type { AreaForecast, PrefectureForecast } from "@/lib/wind-shelter";

const BASE = "https://www.jma.go.jp/bosai";
const AREA_URL = `${BASE}/common/const/area.json`;
const FORECAST_TTL_SEC = 60 * 60;
const AREA_TTL_SEC = 7 * 24 * 60 * 60;
const FAIL_TTL_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;

/** 都道府県コード（JIS X 0401）の順 */
const PREFECTURES_JIS = [
  "北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県", "茨城県", "栃木県", "群馬県", "埼玉県", "千葉県",
  "東京都", "神奈川県", "新潟県", "富山県", "石川県", "福井県", "山梨県", "長野県", "岐阜県", "静岡県", "愛知県", "三重県",
  "滋賀県", "京都府", "大阪府", "兵庫県", "奈良県", "和歌山県", "鳥取県", "島根県", "岡山県", "広島県", "山口県", "徳島県",
  "香川県", "愛媛県", "高知県", "福岡県", "佐賀県", "長崎県", "熊本県", "大分県", "宮崎県", "鹿児島県", "沖縄県",
];

/** 十勝と奄美は、となりの予報区のファイルにまとめて入っている */
const MERGED_OFFICES: Readonly<Record<string, string>> = { "014030": "014100", "460040": "460100" };

interface AreaNode {
  name: string;
  parent?: string;
}

export interface JmaAreas {
  offices: Record<string, AreaNode>;
  class10s: Record<string, AreaNode>;
  class15s: Record<string, AreaNode>;
  class20s: Record<string, AreaNode>;
}

export interface JmaForecastFile {
  publishingOffice?: string;
  reportDatetime?: string;
  timeSeries?: {
    timeDefines?: string[];
    areas?: { area?: { name?: string; code?: string }; winds?: string[]; waves?: string[] }[];
  }[];
}

const tidy = (s: string) => s.replace(/[\s　]+/g, " ").trim();

export function officesOf(areas: JmaAreas, prefecture: string): string[] {
  const index = PREFECTURES_JIS.indexOf(prefecture);
  if (index < 0) return [];
  const code = String(index + 1).padStart(2, "0");
  const files = Object.keys(areas.offices)
    .filter((c) => c.startsWith(code))
    .map((c) => MERGED_OFFICES[c] ?? c);
  return [...new Set(files)].sort();
}

/** 予報ファイル（1つの予報区ぶん）から、地域ごとの風と波を取り出す */
export function parseForecastFile(json: readonly JmaForecastFile[]): AreaForecast[] {
  const series = json[0]?.timeSeries?.find((s) => s.areas?.some((a) => a.winds));
  const times = series?.timeDefines ?? [];
  return (series?.areas ?? []).flatMap((a) => {
    if (!a.area?.code || !a.area.name || !a.winds) return [];
    const days = a.winds.flatMap((wind, i) => {
      const date = times[i]?.slice(0, 10);
      if (!date || !wind) return [];
      return [{ date, wind: tidy(wind), wave: a.waves?.[i] ? tidy(a.waves[i]) : null }];
    });
    return days.length > 0 ? [{ code: a.area.code, name: a.area.name, days }] : [];
  });
}

/** 住所の市区町村から予報の地域（一次細分区域）を引く。決められなければ null */
export function forecastAreaOf(areas: JmaAreas, prefecture: string, address: string): string | null {
  const index = PREFECTURES_JIS.indexOf(prefecture);
  if (index < 0) return null;
  const code = String(index + 1).padStart(2, "0");
  let rest = address.replace(/^〒?\s*\d{3}-?\d{4}\s*/, "").replace(/\s/g, "");
  if (rest.startsWith(prefecture)) rest = rest.slice(prefecture.length);
  const withoutGun = rest.replace(/^[^市区町村]{1,5}郡/, "");

  let best = 0;
  let found = new Set<string>();
  for (const [c, node] of Object.entries(areas.class20s)) {
    if (!c.startsWith(code)) continue;
    // 市の中を分けた区分（例「釧路市音別」）は、市の名前までで比べる
    const city = /^.+?[市町村](?=.)/.exec(node.name)?.[0];
    const names = city ? [node.name, city] : [node.name];
    const length = Math.max(
      0,
      ...names.filter((n) => rest.startsWith(n) || withoutGun.startsWith(n)).map((n) => n.length),
    );
    if (length === 0 || length < best) continue;
    const area10 = areas.class15s[node.parent ?? ""]?.parent;
    if (!area10) continue;
    if (length > best) {
      best = length;
      found = new Set();
    }
    found.add(area10);
  }
  return found.size === 1 ? [...found][0] : null;
}

const memo = new Map<string, { until: number; data: unknown }>();

async function fetchJson<T>(url: string, ttlSec: number): Promise<T | null> {
  const hit = memo.get(url);
  if (hit && Date.now() < hit.until) return hit.data as T | null;
  const data = await fetch(url, { next: { revalidate: ttlSec }, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) })
    .then((r) => (r.ok ? (r.json() as Promise<T>) : null))
    .catch(() => null);
  memo.set(url, { until: Date.now() + (data ? ttlSec * 1000 : FAIL_TTL_MS), data });
  return data;
}

export async function fetchJmaForecast(prefecture: string): Promise<{
  forecast: PrefectureForecast | null;
  areaOf: (address: string) => string | null;
}> {
  const areas = await fetchJson<JmaAreas>(AREA_URL, AREA_TTL_SEC);
  if (!areas?.offices || !areas.class15s || !areas.class20s) return { forecast: null, areaOf: () => null };

  const files = await Promise.all(
    officesOf(areas, prefecture).map((o) =>
      fetchJson<JmaForecastFile[]>(`${BASE}/forecast/data/forecast/${o}.json`, FORECAST_TTL_SEC),
    ),
  );
  const areaOf = (address: string) => forecastAreaOf(areas, prefecture, address);
  const ok = files.filter((f): f is JmaForecastFile[] => Array.isArray(f) && f.length > 0);
  const list = ok.flatMap(parseForecastFile);
  if (list.length === 0) return { forecast: null, areaOf };
  return {
    forecast: {
      publisher: [...new Set(ok.map((f) => f[0].publishingOffice ?? "気象庁"))].join("・"),
      // 複数の気象台のうち一番古い発表時刻（新しく見せない）
      reportedAt: ok.map((f) => f[0].reportDatetime ?? "").sort()[0],
      areas: list,
    },
    areaOf,
  };
}
