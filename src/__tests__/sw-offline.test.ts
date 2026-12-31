import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { beforeEach, describe, expect, it, vi } from "vitest";

const ORIGIN = "https://tsurispot.com";
const PAGE = `${ORIGIN}/spots/hayama-kou`;
const HTML = '<html><head><link rel="stylesheet" href="/_next/static/css/a1.css"></head><body class="x"><p>葉山港</p></body></html>';

type Handler = (event: unknown) => void;

function abs(req: string | { url: string }): string {
  return new URL(typeof req === "string" ? req : req.url, ORIGIN).href;
}

/** public/sw.js を、偽の caches / fetch の上で動かす */
function loadWorker() {
  const stores = new Map<string, Map<string, Response>>();
  const network = vi.fn<(req: string | { url: string }) => Promise<Response>>();
  const open = async (name: string) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const store = stores.get(name)!;
    return {
      put: async (req: string | { url: string }, res: Response) => {
        store.delete(abs(req));
        store.set(abs(req), res);
      },
      add: async (req: string) => {
        store.set(abs(req), await network(req));
      },
      addAll: async () => {},
      match: async (req: string | { url: string }) => store.get(abs(req))?.clone(),
      delete: async (req: string | { url: string }) => store.delete(abs(req)),
      keys: async () => [...store.keys()].map((url) => ({ url })),
    };
  };
  const caches = {
    open,
    match: async (req: string | { url: string }, opts?: { cacheName?: string }) =>
      stores.get(opts?.cacheName ?? "")?.get(abs(req))?.clone(),
    keys: async () => [...stores.keys()],
    delete: async (name: string) => stores.delete(name),
  };
  const handlers = new Map<string, Handler>();
  const self = {
    location: { origin: ORIGIN },
    addEventListener: (type: string, fn: Handler) => handlers.set(type, fn),
    skipWaiting: () => {},
    clients: { claim: () => {} },
  };
  vm.runInNewContext(readFileSync(path.join(process.cwd(), "public/sw.js"), "utf8"), {
    self, caches, fetch: network, URL, Response, Date, Promise, Set, Math, console,
  });

  const request = async (url: string, mode = "navigate") => {
    let responded: Promise<Response> | undefined;
    const waits: Promise<unknown>[] = [];
    handlers.get("fetch")!({
      request: { url, mode, method: "GET", headers: new Headers({ Accept: mode === "navigate" ? "text/html" : "*/*" }) },
      respondWith: (p: Promise<Response>) => { responded = p; },
      waitUntil: (p: Promise<unknown>) => waits.push(p),
    });
    const response = responded ? await responded : undefined;
    await Promise.all(waits);
    return response;
  };
  const message = async (data: unknown) => {
    const waits: Promise<unknown>[] = [];
    handlers.get("message")!({ data, waitUntil: (p: Promise<unknown>) => waits.push(p) });
    await Promise.all(waits);
  };
  return { request, message, network, stores };
}

describe("圏外で見られる釣り場ページ（sw.js）", () => {
  let sw: ReturnType<typeof loadWorker>;
  const online = () => sw.network.mockImplementation(async (r) => new Response(abs(r).endsWith(".css") ? "p{}" : HTML));
  const offline = () => sw.network.mockRejectedValue(new TypeError("offline"));

  beforeEach(() => {
    sw = loadWorker();
    online();
  });

  it("つながっているときは、控えがあってもネットワークの内容を返す", async () => {
    await sw.request(PAGE);
    sw.network.mockImplementation(async () => new Response("<html><body>新しい内容</body></html>"));
    expect(await (await sw.request(PAGE))!.text()).toContain("新しい内容");
  });

  it("圏外では、前に開いた内容を日付の断り書きつきで返す", async () => {
    await sw.request(PAGE);
    offline();
    const html = await (await sw.request(PAGE))!.text();
    expect(html).toContain("葉山港");
    expect(html).toContain("開いたときの内容を表示しています");
    expect(html.indexOf("電波が届かないため")).toBeGreaterThan(html.indexOf("<body"));
    expect(await (await sw.request(`${ORIGIN}/_next/static/css/a1.css`, "no-cors"))!.text()).toBe("p{}");
  });

  it("お気に入りに入れた釣り場は、開き直さなくても圏外で見られる", async () => {
    await sw.message({ type: "keep-spot", slug: "hayama-kou" });
    await sw.message({ type: "keep-spot", slug: "../mypage" });
    expect(sw.network).toHaveBeenCalledTimes(2); // ページと CSS だけ
    offline();
    expect(await (await sw.request(PAGE))!.text()).toContain("葉山港");
  });

  it("開いたことのないページは、今までどおり通信エラーになる", async () => {
    offline();
    await expect(sw.request(`${ORIGIN}/spots/other`)).rejects.toThrow("offline");
  });

  it("エラーのページは控えない", async () => {
    sw.network.mockImplementation(async () => new Response("error", { status: 502 }));
    await sw.request(PAGE);
    expect(sw.stores.get("tsurispot-offline-v1")).toBeUndefined();
  });

  it("控えは30ページまで。古いものから消す", async () => {
    for (let i = 0; i < 33; i++) await sw.request(`${ORIGIN}/spots/p-${i}`);
    const pages = [...sw.stores.get("tsurispot-offline-v1")!.keys()].filter((u) => u.includes("/spots/"));
    expect(pages).toHaveLength(30);
    expect(pages).not.toContain(`${ORIGIN}/spots/p-0`);
  });

  it("釣り場ページ以外の HTML には手を出さない", async () => {
    expect(await sw.request(`${ORIGIN}/mypage`)).toBeUndefined();
    expect(await sw.request(`${ORIGIN}/`)).toBeUndefined();
  });
});
