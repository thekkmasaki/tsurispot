/** /api/admin/sns-comments の認可・入力検証と、GAS の失敗を見逃さないことの回帰テスト */
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/admin/sns-comments/route";

function request(body: unknown, token?: string) {
  return new NextRequest("http://localhost/api/admin/sns-comments", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });
}
const valid = { summary: "要対応1件・全1件", text: "・[釣り禁止・立入禁止] 釣り禁止です" };

describe("POST /api/admin/sns-comments", () => {
  const gas = vi.fn();
  beforeEach(() => {
    vi.stubEnv("ADMIN_RECONCILE_TOKEN", "t");
    vi.stubEnv("GAS_CATCH_REPORT_URL", "https://script.google.com/test");
    gas.mockReset().mockImplementation(async () => new Response(JSON.stringify({ ok: true })));
    vi.stubGlobal("fetch", gas);
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("トークンが無い・違うと401で、GAS を呼ばない", async () => {
    expect((await POST(request(valid))).status).toBe(401);
    expect((await POST(request(valid, "x"))).status).toBe(401);
    expect(gas).not.toHaveBeenCalled();
  });

  it("本文が無ければ400", async () => {
    expect((await POST(request({ summary: "a" }, "t"))).status).toBe(400);
  });

  it("お問い合わせとして GAS に送る", async () => {
    expect((await POST(request(valid, "t"))).status).toBe(200);
    const sent = JSON.parse(gas.mock.calls[0][1].body);
    expect(sent).toMatchObject({ type: "contact", category: "インスタのコメント", name: valid.summary });
    expect(sent.message).toContain(valid.text);
  });

  it("GAS が 200 でも ok:false なら502（呼び出し元が送り直せるように）", async () => {
    gas.mockImplementation(async () => new Response(JSON.stringify({ ok: false, error: "unauthorized" })));
    expect((await POST(request(valid, "t"))).status).toBe(502);
  });
});
