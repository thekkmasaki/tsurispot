import { createHmac } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => {
  process.env.LINE_CHANNEL_SECRET = "test-secret";
  process.env.LINE_CHANNEL_ACCESS_TOKEN = "test-access";
  return new Map<string, unknown>();
});
vi.mock("@/lib/dynamodb", () => ({
  dbGet: vi.fn(async (pk: string, sk: string) => db.get(`${pk}/${sk}`) ?? null),
  dbPut: vi.fn(async (pk: string, sk: string, v: unknown) => void db.set(`${pk}/${sk}`, v)),
  dbDelete: vi.fn(async (pk: string, sk: string) => void db.delete(`${pk}/${sk}`)),
}));
vi.mock("@/lib/data/weekly-report-latest", () => ({ getLatestWeeklyCatches: vi.fn().mockResolvedValue([]) }));

import { POST } from "../line-webhook/route";

const KEY = "LINE#U1/USUAL";
const SPOTS: Record<string, string> = { "akashi-port": "明石港", "yura-hyogo": "由良漁港", "yura-wakayama": "由良漁港", "azure-maiko": "アジュール舞子" };
let briefOk = true;
const replies: { type: string; altText?: string; text?: string; contents?: unknown }[] = [];

const fetchMock = vi.fn(async (input: string | URL, init?: RequestInit) => {
  const url = new URL(String(input));
  if (url.hostname === "api.line.me") {
    // 送ってよいのは返信だけ。一斉送信やこちらからの送信は通数に入る
    expect(url.pathname).toBe("/v2/bot/message/reply");
    replies.push(...JSON.parse(String(init?.body)).messages);
    return Response.json({});
  }
  if (url.pathname === "/api/spots/coords") {
    return Response.json(Object.entries(SPOTS).map(([s, n]) => ({ s, n, la: 34.6, lo: 135, t: "port", p: s.endsWith("wakayama") ? "和歌山県" : "兵庫県" })));
  }
  if (!briefOk) return new Response("", { status: 503 });
  const slugs = (url.searchParams.get("slugs") ?? "").split(",").filter((s) => SPOTS[s]);
  return Response.json({ spots: slugs.map((s) => ({ slug: s, name: SPOTS[s], prefecture: "兵庫県", catches: null, restriction: null, forecast: null })) });
});

async function send(event: Record<string, unknown>) {
  replies.length = 0;
  const body = JSON.stringify({ events: [{ replyToken: "r", source: { userId: "U1" }, ...event }] });
  const sig = createHmac("sha256", "test-secret").update(body).digest("base64");
  const res = await POST(new Request("http://localhost/api/line-webhook", { method: "POST", body, headers: { "x-line-signature": sig } }) as never);
  expect(res.status).toBe(200);
  expect(replies).toHaveLength(1);
  return JSON.stringify(replies[0]);
}
const say = (text: string) => send({ type: "message", message: { type: "text", text } });
const tap = (data: string) => send({ type: "postback", postback: { data } });

beforeEach(() => {
  db.clear();
  briefOk = true;
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("LINE のいつもの釣り場", () => {
  it("登録がなければ登録のしかたを返し、追加すると「いつもの」で返ってくる", async () => {
    expect(await say("いつもの")).toContain("いつもに追加 明石港");
    expect(await say("いつもに追加 明石港")).toContain("「明石港」を登録しました");
    expect(db.get(KEY)).toEqual(["akashi-port"]);
    expect(await say("いつもの")).toContain("明石港 ›");
  });

  it("同じ名前の釣り場は選んでもらい、押したほうだけを登録する", async () => {
    const r = await say("いつもに追加 由良漁港");
    expect(r).toContain("usual:add:yura-hyogo");
    expect(r).toContain("usual:add:yura-wakayama");
    expect(db.has(KEY)).toBe(false);
    await tap("usual:add:yura-wakayama");
    expect(db.get(KEY)).toEqual(["yura-wakayama"]);
  });

  it("サイトのお気に入りからまとめて登録でき、無い釣り場は登録しない", async () => {
    const r = await say("いつもに追加\n明石港 #akashi-port\nなぞの港 #no-such-spot");
    expect(r).toContain("「明石港」を登録しました");
    expect(r).toContain("1か所は、釣り場が見つかりませんでした");
    expect(db.get(KEY)).toEqual(["akashi-port"]);
  });

  it("消せる", async () => {
    db.set(KEY, ["akashi-port", "azure-maiko"]);
    expect(await say("いつもの編集")).toContain("usual:del:akashi-port");
    expect(await tap("usual:del:akashi-port")).toContain("消しました");
    expect(db.get(KEY)).toEqual(["azure-maiko"]);
  });

  it("読み込めないときは、登録を消さずに、もう一度と伝える", async () => {
    db.set(KEY, ["akashi-port"]);
    briefOk = false;
    expect(await say("いつもの")).toContain("読み込めませんでした");
    expect(await tap("usual:add:azure-maiko")).toContain("登録できませんでした");
    expect(db.get(KEY)).toEqual(["akashi-port"]);
  });

  it("魚の名前が入った釣り場の名前を、魚と取り違えない", async () => {
    expect(await say("アジュール舞子")).toContain("usual:add:azure-maiko");
  });

  const post = async (event: Record<string, unknown>) => {
    replies.length = 0;
    const body = JSON.stringify({ events: [event] });
    const sig = createHmac("sha256", "test-secret").update(body).digest("base64");
    await POST(new Request("http://localhost/", { method: "POST", body, headers: { "x-line-signature": sig } }) as never);
    expect(replies).toHaveLength(0);
  };

  it("知らないボタンの値には返事をしない", () =>
    post({ type: "postback", replyToken: "r", source: { userId: "U1" }, postback: { data: "x" } }));

  it("ブロックされたら、その人の登録だけをすべて消す", async () => {
    for (const k of ["LINE#U1/AREA", "LINE#U1/PLACES", KEY, "LINE#U1/SHOPMAPPING", "LINE#U2/USUAL"]) db.set(k, ["x"]);
    await post({ type: "unfollow", source: { userId: "U1" } });
    expect([...db.keys()]).toEqual(["LINE#U1/SHOPMAPPING", "LINE#U2/USUAL"]);
  });
});
