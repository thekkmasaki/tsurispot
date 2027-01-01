import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const store = vi.hoisted(() => ({
  hash: new Map<string, Map<string, string>>(),
  send: vi.fn(),
  catches: new Map<string, { latestDate: string; fishNames: string[] }>(),
  ban: new Map<string, { level: string; label: string }>(),
}));
const h = (k: string) => store.hash.get(k) ?? store.hash.set(k, new Map()).get(k)!;

// 本番（Upstash）と同じく、読み取りのときに JSON の文字列を自動でオブジェクトへ変えて返す
vi.mock("@/lib/redis", () => ({
  redis: {
    hset: vi.fn(async (k: string, o: Record<string, string>) => {
      let added = 0;
      for (const [f, v] of Object.entries(o)) {
        if (!h(k).has(f)) added++;
        h(k).set(f, v);
      }
      return added;
    }),
    hdel: vi.fn(async (k: string, f: string) => (h(k).delete(f) ? 1 : 0)),
    hgetall: vi.fn(async (k: string) => (h(k).size ? Object.fromEntries([...h(k)].map(([f, v]) => [f, JSON.parse(v)])) : null)),
  },
}));
vi.mock("@/lib/rate-limit", () => ({ checkRateLimit: vi.fn().mockResolvedValue(true), getClientIp: vi.fn().mockReturnValue("1.2.3.4") }));
vi.mock("@/lib/push", () => ({ sendPush: store.send }));
vi.mock("@/lib/data/spots", () => ({
  getSpotBySlug: (slug: string) => ({ "akashi-port": { slug, name: "明石港" }, "tsuruga": { slug, name: "敦賀新港" }, c: { slug, name: "C港" } })[slug],
}));
vi.mock("@/lib/data/spot-weekly-catches", () => ({ getSpotCatchSummary: vi.fn(async (slug: string) => store.catches.get(slug) ?? null) }));
vi.mock("@/lib/spot-restrictions", () => ({ getSpotRestrictionSummary: (s: { slug: string }) => store.ban.get(s.slug) ?? null }));

import { DELETE, POST as subscribe } from "../push/subscribe-news/route";
import { POST as sendNews } from "../push/send-news/route";

const sub = (id: string) => ({
  endpoint: `https://fcm.googleapis.com/fcm/send/${id}`,
  expirationTime: null,
  keys: { p256dh: "B".repeat(87), auth: "a".repeat(22) },
});
const req = (body: unknown, auth = "") =>
  new Request("http://localhost/api/push", { method: "POST", body: JSON.stringify(body), headers: auth ? { authorization: auth } : {} });
const join = (id: string, favorites: string[]) => subscribe(req({ subscription: sub(id), favorites }));
const run = async () => (await sendNews(req({}, "Bearer test-token"))).json();

beforeEach(() => {
  store.hash.clear();
  store.catches.clear();
  store.ban.clear();
  store.send.mockReset().mockResolvedValue({ ok: true });
  vi.useFakeTimers({ toFake: ["Date"], now: new Date("2027-01-02T13:00:00+09:00") });
  vi.stubEnv("ADMIN_RECONCILE_TOKEN", "test-token");
  vi.stubEnv("ADMIN_PUSH_TOKEN", "");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => vi.useRealTimers());

describe("お気に入りの動きの通知", () => {
  it("初回は今の様子を覚えるだけ。新しい釣果が載った日に1通送り、同じ釣果では送らない", async () => {
    store.catches.set("tsuruga", { latestDate: "2026-12-31", fishNames: ["サゴシ"] });
    await join("a", ["tsuruga", "akashi-port"]);
    expect(store.send).toHaveBeenCalledTimes(1); // 本人への確認の通知
    store.send.mockClear();

    expect(await run()).toMatchObject({ total: 1, sent: 0, skipped: 1 });
    expect(store.send).not.toHaveBeenCalled();

    store.catches.set("tsuruga", { latestDate: "2027-01-02", fishNames: ["サゴシ", "アジ"] });
    expect(await run()).toMatchObject({ sent: 1, skipped: 0 });
    expect(store.send.mock.calls[0][1]).toEqual({
      title: "お気に入りの釣り場に新しい釣果",
      body: "敦賀新港：1/2 サゴシ・アジ",
      url: "/spots/tsuruga",
      tag: "favorites-news",
    });
    expect(await run()).toMatchObject({ sent: 0, skipped: 1 });
  });

  it("禁止の変更を先に書き、見出しの言い方だけの変更では送らない", async () => {
    store.ban.set("akashi-port", { level: "ban-partial", label: "一部区域・条件付きで釣り禁止" });
    await join("a", ["tsuruga", "akashi-port", "c"]);
    await run();
    store.send.mockClear();

    store.ban.set("akashi-port", { level: "ban-partial", label: "釣り可・柵の中は立入禁止" });
    expect(await run()).toMatchObject({ sent: 0 });

    store.ban.set("akashi-port", { level: "ban-full", label: "釣り禁止" });
    store.catches.set("tsuruga", { latestDate: "2027-01-01", fishNames: ["アジ"] });
    store.catches.set("c", { latestDate: "2027-01-01", fishNames: [] });
    await run();
    expect(store.send).toHaveBeenCalledTimes(1);
    const p = store.send.mock.calls[0][1];
    expect(p.title).toBe("お気に入りの釣り場の情報が変わりました");
    expect(p.body.split("\n")).toEqual(["明石港：禁止の情報が変わりました（釣り禁止）", "敦賀新港：1/1 アジ", "ほか1か所"]);
    expect(p.url).toBe("/favorites");
  });

  it("釣果が一時的に読めなくても、読めた日に同じ釣果を知らせ直さない", async () => {
    const c = { latestDate: "2026-12-31", fishNames: ["アジ"] };
    store.catches.set("tsuruga", c);
    await join("a", ["tsuruga"]);
    await run();
    store.send.mockClear();
    store.catches.clear();
    await run();
    store.catches.set("tsuruga", c);
    await run();
    expect(store.send).not.toHaveBeenCalled();
  });

  it("送れなかった人には次の日にもう一度送り、期限切れの宛先は消す", async () => {
    await join("a", ["tsuruga"]);
    await run();
    store.catches.set("tsuruga", { latestDate: "2027-01-01", fishNames: ["アジ"] });
    store.send.mockResolvedValueOnce({ ok: false, status: 500 });
    expect(await run()).toMatchObject({ sent: 0, failed: 1 });
    store.send.mockResolvedValueOnce({ ok: false, status: 410 });
    expect(await run()).toMatchObject({ removed: 1 });
    expect([...store.hash.values()].every((m) => m.size === 0)).toBe(true);
  });

  it("やめると、宛先も覚えた様子も消える", async () => {
    await join("a", ["tsuruga"]);
    await run();
    expect((await DELETE(req({ endpoint: sub("a").endpoint }))).status).toBe(200);
    expect([...store.hash.values()].every((m) => m.size === 0)).toBe(true);
  });

  it("夜は送らず、認可の無い呼び出しは断る", async () => {
    await join("a", ["tsuruga"]);
    store.send.mockClear();
    vi.setSystemTime(new Date("2027-01-02T22:00:00+09:00"));
    expect(await run()).toEqual({ ok: true, quiet: true });
    expect((await sendNews(req({}))).status).toBe(401);
    expect(store.send).not.toHaveBeenCalled();
  });
});
