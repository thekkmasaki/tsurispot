import { redis } from "@/lib/redis";
import { sendPush, type PushPayload } from "@/lib/push";
import { parsePushSubscription, type ValidPushSubscription } from "@/lib/push-endpoint";
import type { PushSendSummary } from "@/lib/push-list";

/**
 * お気に入りの動き（新しい釣果・禁止の変更）の通知。
 * 1日1回、前に見たときと比べて、変わった釣り場がある人にだけ1通送る。
 */

/** 登録先（HSET。field = 宛先の URL、value = { sub, favorites }） */
export const NEWS_PUSH_KEY = "push:news_subs";
/** 前に見たときの様子（HSET。field = 宛先の URL、value = { slug: SpotState }） */
export const NEWS_SEEN_KEY = "push:news_seen";
export const MAX_NEWS_FAVORITES = 20;
const SEND_BATCH = 20;

/** 比べるための、釣り場の今の様子 */
export interface SpotState {
  /** 一番新しい釣果の日（YYYY-MM-DD）。無い・読めなかったときは null */
  d: string | null;
  /**
   * 禁止の段階（ban-full など。登録が無ければ none）。
   * 見出しの言い方や確認日は、禁止の中身が同じでも変わるので比べない
   */
  b: string;
}

export interface SpotNow extends SpotState {
  name: string;
  fishNames: string[];
  banLabel: string | null;
}

export interface SpotNews {
  slug: string;
  text: string;
  kind: "ban" | "catch";
}

const md = (ymd: string) => `${Number(ymd.slice(5, 7))}/${Number(ymd.slice(8, 10))}`;

/** 前に見たときから変わったところ。初めて見る釣り場は、今の様子を覚えるだけで知らせない */
export function diffSpot(slug: string, before: SpotState | undefined, now: SpotNow): SpotNews | null {
  if (!before) return null;
  // 行けるかどうかに関わるので、禁止の変更を先に伝える
  if (before.b !== now.b) {
    return { slug, kind: "ban", text: `${now.name}：禁止の情報が変わりました（${now.banLabel ?? "禁止の登録なし"}）` };
  }
  if (now.d && (!before.d || now.d > before.d)) {
    return { slug, kind: "catch", text: `${now.name}：${md(now.d)} ${now.fishNames.join("・") || "新しい釣果"}` };
  }
  return null;
}

/** 覚えておく様子。釣果が読めない日・古くなって消えた日に、前の日付を忘れない（同じ釣果を2回知らせないため） */
export const nextState = (before: SpotState | undefined, now: SpotNow): SpotState => ({
  d: now.d && (!before?.d || now.d > before.d) ? now.d : (before?.d ?? now.d),
  b: now.b,
});

export function buildNewsPayload(news: readonly SpotNews[]): PushPayload {
  const sorted = [...news].sort((a, b) => Number(b.kind === "ban") - Number(a.kind === "ban"));
  const hasBan = sorted[0].kind === "ban";
  const rest = sorted.length - 2;
  return {
    title: hasBan ? "お気に入りの釣り場の情報が変わりました" : "お気に入りの釣り場に新しい釣果",
    body: sorted.slice(0, 2).map((n) => n.text).join("\n") + (rest > 0 ? `\nほか${rest}か所` : ""),
    url: sorted.length === 1 ? `/spots/${sorted[0].slug}` : "/favorites",
    tag: "favorites-news",
  };
}

interface NewsEntry {
  sub: ValidPushSubscription;
  favorites: string[];
}

/** Upstash は JSON の文字列を自動でオブジェクトに変えて返すので、両方を受ける */
function fromStored(raw: unknown): unknown {
  if (typeof raw !== "string") return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function parseEntry(raw: unknown): NewsEntry | null {
  const v = fromStored(raw) as { sub?: unknown; favorites?: unknown } | null;
  const sub = parsePushSubscription(v?.sub);
  if (!sub) return null;
  return { sub, favorites: Array.isArray(v?.favorites) ? v.favorites.filter((s): s is string => typeof s === "string") : [] };
}

export interface NewsSendSummary extends PushSendSummary {
  /** 変わったところが無く、送らなかった人 */
  skipped: number;
}

/**
 * 登録している人に、お気に入りの動きを送る。
 * @param loadSpot 釣り場の今の様子を読む。見つからない・読めないときは null（その釣り場は今回比べない）
 */
export async function sendFavoritesNews(loadSpot: (slug: string) => Promise<SpotNow | null>): Promise<NewsSendSummary> {
  const all = Object.entries(((await redis.hgetall(NEWS_PUSH_KEY)) as Record<string, unknown> | null) ?? {});
  const summary: NewsSendSummary = { total: all.length, sent: 0, skipped: 0, removed: 0, failed: 0 };
  if (!all.length) return summary;
  const seenAll = ((await redis.hgetall(NEWS_SEEN_KEY)) as Record<string, unknown> | null) ?? {};

  const entries = all.map(([endpoint, raw]) => ({ endpoint, entry: parseEntry(raw) }));
  const spots = new Map<string, SpotNow>();
  const slugs = [...new Set(entries.flatMap((e) => e.entry?.favorites ?? []))];
  for (let i = 0; i < slugs.length; i += SEND_BATCH) {
    await Promise.all(
      slugs.slice(i, i + SEND_BATCH).map(async (slug) => {
        const now = await loadSpot(slug).catch(() => null);
        if (now) spots.set(slug, now);
      }),
    );
  }

  const remove = (endpoint: string) => Promise.all([redis.hdel(NEWS_PUSH_KEY, endpoint), redis.hdel(NEWS_SEEN_KEY, endpoint)]);

  const handle = async ({ endpoint, entry }: (typeof entries)[number]) => {
    if (!entry) {
      await remove(endpoint);
      summary.removed++;
      return;
    }
    const seen = (fromStored(seenAll[endpoint]) ?? {}) as Record<string, SpotState>;
    const news: SpotNews[] = [];
    // お気に入りから外した釣り場の様子は残さない
    const next: Record<string, SpotState> = {};
    for (const slug of entry.favorites) {
      const now = spots.get(slug);
      if (!now) {
        if (seen[slug]) next[slug] = seen[slug];
        continue;
      }
      const n = diffSpot(slug, seen[slug], now);
      if (n) news.push(n);
      next[slug] = nextState(seen[slug], now);
    }
    if (news.length) {
      const res = await sendPush(entry.sub, buildNewsPayload(news));
      if (res.status === 404 || res.status === 410) {
        await remove(endpoint);
        summary.removed++;
        return;
      }
      if (!res.ok) {
        // 覚えた様子を進めないので、次の日にもう一度送る
        summary.failed++;
        console.warn("[push/news] 送信に失敗", res.status, res.error);
        return;
      }
      summary.sent++;
    } else {
      summary.skipped++;
    }
    await redis.hset(NEWS_SEEN_KEY, { [endpoint]: JSON.stringify(next) });
  };
  for (let i = 0; i < entries.length; i += SEND_BATCH) await Promise.all(entries.slice(i, i + SEND_BATCH).map(handle));
  return summary;
}
