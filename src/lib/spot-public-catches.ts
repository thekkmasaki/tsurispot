/**
 * 釣具店やブログで公開されている釣果を、編集部が1件ずつ読んで確かめた記録（純関数）。
 *
 * - 事実（日付・場所・魚・数・大きさ・釣り方）だけを自分の言葉で書き、出典の名前とリンクを付ける。
 * - 利用者の投稿・釣果週報とは別の欄に出す。
 * - 見つからなかった週は rows を足さず checkedAt だけ進める（「見つからなかった」と表示する）。
 * 更新の手順は ops/spot-catches/README.md。
 */
import { isFullyBanned } from "@/lib/full-ban";
import { NO_LINK_SHOPS } from "@/lib/no-link-shops";
import type { FishingBan } from "@/types";

export interface PublicCatchRow {
  /** 釣行日 YYYY-MM-DD（投稿日しか分からないものは載せない） */
  date: string;
  /** 出典に書かれた場所の名前 */
  place: string;
  /** 「・」区切り */
  fish: string;
  count?: string;
  size?: string;
  method?: string;
  sourceName: string;
  sourceUrl: string;
}

export interface SpotPublicCatches {
  /** 公開情報を確かめた日 YYYY-MM-DD */
  checkedAt: string;
  rows: PublicCatchRow[];
}

export const PUBLIC_CATCH_MAX_ROWS = 12;

/** 規約で転載・リンク・情報収集を断っている、または釣果の一次の出どころではないサイト */
const BLOCKED_HOSTS = [
  ...NO_LINK_SHOPS.map((s) => s.host),
  "anglers.jp",
  "fishing.ne.jp",
  "fishcast.jp",
  "uosoku.com",
];

const YMD = /^\d{4}-\d{2}-\d{2}$/;

function isRealDate(ymd: unknown): ymd is string {
  if (typeof ymd !== "string" || !YMD.test(ymd)) return false;
  const d = new Date(`${ymd}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === ymd;
}

function todayJst(now: Date): string {
  return new Date(now.getTime() + 9 * 3_600_000).toISOString().slice(0, 10);
}

/** 保存する前の点検。問題の一覧を返す（空なら保存してよい） */
export function validatePublicCatches(input: unknown, now: Date = new Date()): string[] {
  const errors: string[] = [];
  const v = input as Partial<SpotPublicCatches> | null;
  const today = todayJst(now);
  if (!v || typeof v !== "object" || !isRealDate(v.checkedAt) || !Array.isArray(v.rows)) {
    return ["checkedAt（YYYY-MM-DD）と rows（配列）が必要です"];
  }
  if (v.checkedAt > today) errors.push("checkedAt が未来の日付です");
  if (v.rows.length > PUBLIC_CATCH_MAX_ROWS) errors.push(`rows は${PUBLIC_CATCH_MAX_ROWS}件までです`);
  const seen = new Set<string>();
  v.rows.forEach((raw, i) => {
    const at = `rows[${i}]`;
    const r = raw as unknown as Record<string, unknown> | null;
    if (!r || typeof r !== "object") {
      errors.push(`${at}: 形が違います`);
      return;
    }
    if (!isRealDate(r.date)) errors.push(`${at}: date が日付ではありません`);
    else if (r.date > v.checkedAt!) errors.push(`${at}: date が確認日より後です`);
    for (const [key, max] of [["place", 40], ["fish", 40], ["sourceName", 60]] as const) {
      const s = r[key];
      if (typeof s !== "string" || !s.trim() || s.length > max) errors.push(`${at}: ${key} は1〜${max}文字で必須です`);
    }
    for (const key of ["count", "size", "method"]) {
      const s = r[key];
      if (s !== undefined && (typeof s !== "string" || s.length > 40)) errors.push(`${at}: ${key} は40文字までです`);
    }
    if (/遊漁船|船釣り|[（(]船|乗合/.test(`${r.place ?? ""}${r.method ?? ""}`)) errors.push(`${at}: 船の釣果は載せません`);
    let host = "";
    try {
      const u = new URL(String(r.sourceUrl));
      if (u.protocol === "https:") host = u.hostname;
    } catch {
      // 下でまとめて報告する
    }
    if (!host) errors.push(`${at}: sourceUrl は https のURLで必須です`);
    else if (BLOCKED_HOSTS.some((b) => host === b || host.endsWith(`.${b}`))) errors.push(`${at}: ${host} は出典に使いません`);
    const key = [r.date, r.place, r.fish, r.sourceName].join("|");
    if (seen.has(key)) errors.push(`${at}: 同じ釣果が2回入っています`);
    seen.add(key);
  });
  return errors;
}

/** 新しい順に並べ、決めた項目だけを残す */
export function normalizePublicCatches(v: SpotPublicCatches): SpotPublicCatches {
  return {
    checkedAt: v.checkedAt,
    rows: [...v.rows]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map(({ date, place, fish, count, size, method, sourceName, sourceUrl }) => ({
        date,
        place,
        fish,
        ...(count && { count }),
        ...(size && { size }),
        ...(method && { method }),
        sourceName,
        sourceUrl,
      })),
  };
}

/** リポジトリに入れた控えと、毎週の更新で保存した分のうち、確認日の新しいほう（同じ日なら保存した分） */
export function pickNewerPublicCatches(
  seed: SpotPublicCatches | undefined,
  stored: SpotPublicCatches | null,
): SpotPublicCatches | null {
  if (!stored) return seed ?? null;
  if (!seed) return stored;
  return stored.checkedAt >= seed.checkedAt ? stored : seed;
}

/** 全面釣り禁止の釣り場には、ほかの釣果と同じく出さない */
export function canShowPublicCatches(spot: { fishingBan?: FishingBan }): boolean {
  return !isFullyBanned(spot);
}

/** 確認日から90日以内は「12/31」、古いものは年つきの「2026/8/17」 */
export function formatPublicCatchDate(ymd: string, checkedAt: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const days = (Date.parse(checkedAt) - Date.parse(ymd)) / 86_400_000;
  return days <= 90 ? `${m}/${d}` : `${y}/${m}/${d}`;
}
