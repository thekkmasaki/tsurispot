import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * 登録 → 毎週の送信が、登録した人に届くところまでを通しで確かめる。
 * Redis は本番（Upstash）と同じく、読み取りのときに JSON の文字列を自動でオブジェクトへ変えて返す。
 */
const store = vi.hoisted(() => ({
  set: new Set<string>(),
  hash: new Map<string, string>(),
  send: vi.fn(),
}));

const toMember = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v));

vi.mock("@/lib/redis", () => ({
  redis: {
    sadd: vi.fn(async (_k: string, v: unknown) => {
      const m = toMember(v);
      if (store.set.has(m)) return 0;
      store.set.add(m);
      return 1;
    }),
    srem: vi.fn(async (_k: string, v: unknown) => (store.set.delete(toMember(v)) ? 1 : 0)),
    smembers: vi.fn(async () => [...store.set].map((m) => JSON.parse(m))),
    hset: vi.fn(async (_k: string, o: Record<string, string>) => {
      let added = 0;
      for (const [f, v] of Object.entries(o)) {
        if (!store.hash.has(f)) added++;
        store.hash.set(f, v);
      }
      return added;
    }),
    hdel: vi.fn(async (_k: string, f: string) => (store.hash.delete(f) ? 1 : 0)),
  },
}));
vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: vi.fn().mockResolvedValue(true),
  getClientIp: vi.fn().mockReturnValue("1.2.3.4"),
}));
vi.mock("@/lib/push", () => ({ sendPush: store.send, getVapidPublicKey: () => process.env.TEST_VAPID ?? "" }));

import { DELETE, POST as subscribe } from "../push/subscribe/route";
import { DELETE as unsubscribeIndex, POST as subscribeIndex } from "../push/subscribe-index/route";
import { POST as sendWeekly } from "../push/send/route";
import { GET as publicKey } from "../push/public-key/route";

const sub = (id: string) => ({
  endpoint: `https://fcm.googleapis.com/fcm/send/${id}`,
  expirationTime: null,
  keys: { p256dh: "B".repeat(87), auth: "a".repeat(22) },
});
// route は NextRequest を受けるが、使うのは json() と headers だけ
const req = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/push", { method: "POST", body: JSON.stringify(body), headers }) as never;
const weekly = () =>
  sendWeekly(req({ title: "今週の釣果", body: "本文", url: "/catch-reports", tag: "weekly" }, { authorization: "Bearer test-token" }));

beforeEach(() => {
  store.set.clear();
  store.hash.clear();
  store.send.mockReset().mockResolvedValue({ ok: true });
  vi.stubEnv("ADMIN_RECONCILE_TOKEN", "test-token");
  vi.stubEnv("ADMIN_PUSH_TOKEN", "");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

describe("毎週の釣果の通知", () => {
  it("登録した本人に確認の通知が1通届き、月曜の送信も届く", async () => {
    expect((await subscribe(req(sub("a")))).status).toBe(200);
    expect(store.send).toHaveBeenCalledTimes(1);
    expect(store.send.mock.calls[0][0].endpoint).toBe(sub("a").endpoint);

    store.send.mockClear();
    expect(await (await weekly()).json()).toEqual({ ok: true, total: 1, sent: 1, removed: 0, failed: 0 });
    expect(store.send.mock.calls[0][0]).toEqual({ endpoint: sub("a").endpoint, keys: sub("a").keys });
    expect(store.send.mock.calls[0][1]).toMatchObject({ title: "今週の釣果", url: "/catch-reports" });
  });

  it("同じ宛先の押し直しでは、確認の通知を送り直さない", async () => {
    await subscribe(req(sub("a")));
    await subscribe(req(sub("a")));
    expect(store.send).toHaveBeenCalledTimes(1);
    expect(store.set.size).toBe(1);
  });

  it("確認の通知を送れなければ、登録できたことにしない", async () => {
    store.send.mockResolvedValue({ ok: false, status: 403 });
    expect((await subscribe(req(sub("a")))).status).toBe(502);
    expect(store.set.size).toBe(0);
  });

  it("やめた人には届かない", async () => {
    await subscribe(req(sub("a")));
    await subscribe(req(sub("b")));
    expect((await DELETE(req({ endpoint: sub("a").endpoint }))).status).toBe(200);
    store.send.mockClear();
    expect(await (await weekly()).json()).toMatchObject({ total: 1, sent: 1 });
    expect(store.send.mock.calls[0][0].endpoint).toBe(sub("b").endpoint);
  });

  it("期限切れの宛先は消し、ほかの失敗は消さずに数える", async () => {
    for (const id of ["ok", "gone", "error"]) await subscribe(req(sub(id)));
    store.send.mockImplementation(async (s: { endpoint: string }) =>
      s.endpoint.endsWith("gone") ? { ok: false, status: 410 } : s.endpoint.endsWith("error") ? { ok: false, status: 500 } : { ok: true },
    );
    expect(await (await weekly()).json()).toEqual({ ok: true, total: 3, sent: 1, removed: 1, failed: 1 });
    expect(store.set.size).toBe(2);
  });

  it("認可の無い送信は断る", async () => {
    await subscribe(req(sub("a")));
    store.send.mockClear();
    expect((await sendWeekly(req({ title: "a", body: "b" }))).status).toBe(401);
    expect(store.send).not.toHaveBeenCalled();
  });
});

describe("朝の釣行指数の通知", () => {
  it("初めての登録だけ確認の通知を送り、お気に入りの変更では送らない", async () => {
    const body = (favorites: string[]) => req({ subscription: sub("a"), favorites });
    expect((await subscribeIndex(body(["akashi-port"]))).status).toBe(200);
    expect((await subscribeIndex(body(["akashi-port", "kobe-port"]))).status).toBe(200);
    expect(store.send).toHaveBeenCalledTimes(1);
    expect(JSON.parse(store.hash.get(sub("a").endpoint)!).favorites).toHaveLength(2);
  });

  it("位置は約1km単位に丸めて保存し、やめたら保存した情報ごと消す", async () => {
    await subscribeIndex(req({ subscription: sub("a"), favorites: ["akashi-port"], location: { lat: 34.64321, lng: 134.98765 } }));
    expect(JSON.parse(store.hash.get(sub("a").endpoint)!).location).toEqual({ lat: 34.64, lng: 134.99 });
    expect((await unsubscribeIndex(req({ endpoint: sub("a").endpoint }))).status).toBe(200);
    expect(store.hash.size).toBe(0);
  });

  it("確認の通知を送れなければ、登録を残さない", async () => {
    store.send.mockResolvedValue({ ok: false, status: 403 });
    expect((await subscribeIndex(req({ subscription: sub("a"), favorites: ["akashi-port"] }))).status).toBe(502);
    expect(store.hash.size).toBe(0);
  });
});

describe("公開鍵", () => {
  it("実行時の値を返し、無ければ 503 で知らせる", async () => {
    vi.stubEnv("TEST_VAPID", "BPublicKey");
    const res = await publicKey();
    expect(await res.json()).toEqual({ publicKey: "BPublicKey" });
    expect(res.headers.get("cache-control")).toBe("no-store");
    vi.stubEnv("TEST_VAPID", "");
    expect((await publicKey()).status).toBe(503);
  });
});
