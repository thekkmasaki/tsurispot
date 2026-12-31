import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const { sendToInbox, checkRateLimit } = vi.hoisted(() => ({
  sendToInbox: vi.fn(),
  checkRateLimit: vi.fn(),
}));
vi.mock("@/lib/gas-inbox", () => ({ sendToInbox }));
vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit,
  getClientIp: () => "127.0.0.1",
}));

vi.mock("@/lib/ugc-validation", () => ({
  readJsonBody: async (req: Request) => req.json().catch(() => null),
  resolveSpot: (slug: unknown) =>
    slug === "jogashima" ? { slug: "jogashima", name: "城ヶ島", region: { prefecture: "神奈川県" } } : null,
}));

const originalEnv = { ...process.env };

function req(body: unknown) {
  return new Request("http://localhost/api/spot-report", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("spot-report API", () => {
  let POST: typeof import("../spot-report/route").POST;

  beforeEach(async () => {
    vi.clearAllMocks();
    checkRateLimit.mockResolvedValue(true);
    sendToInbox.mockResolvedValue(undefined);
    process.env.GAS_CATCH_REPORT_URL = "https://script.google.com/test";
    vi.resetModules();
    POST = (await import("../spot-report/route")).POST;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("種類を選ぶだけで送れる（ログイン・メール不要）", async () => {
    const res = await POST(req({ spotSlug: "jogashima", reason: "fishing-ban" }));
    expect(res.status).toBe(200);
    expect(sendToInbox).toHaveBeenCalledTimes(1);
    const payload = sendToInbox.mock.calls[0][1];
    expect(payload.type).toBe("spot_report");
    expect(payload.summary).toContain("城ヶ島");
    expect(payload.fields.reason).toBe("fishing-ban");
    expect(payload.fields.url).toBe("https://tsurispot.com/spots/jogashima");
  });

  it("詳細を添えられる", async () => {
    const res = await POST(req({ spotSlug: "jogashima", reason: "location", detail: "  駐車場の位置です  " }));
    expect(res.status).toBe(200);
    expect(sendToInbox.mock.calls[0][1].fields.detail).toBe("駐車場の位置です");
  });

  it("存在しないスポットは 400", async () => {
    const res = await POST(req({ spotSlug: "no-such-spot", reason: "name" }));
    expect(res.status).toBe(400);
    expect(sendToInbox).not.toHaveBeenCalled();
  });

  it("選択肢にない種類は 400", async () => {
    const res = await POST(req({ spotSlug: "jogashima", reason: "spam" }));
    expect(res.status).toBe(400);
  });

  it("詳細が長すぎると 400", async () => {
    const res = await POST(req({ spotSlug: "jogashima", reason: "other", detail: "あ".repeat(1001) }));
    expect(res.status).toBe(400);
  });

  it("送信回数の上限を超えると 429", async () => {
    checkRateLimit.mockResolvedValue(false);
    const res = await POST(req({ spotSlug: "jogashima", reason: "name" }));
    expect(res.status).toBe(429);
  });

  it("受信箱への送信に失敗したら 502", async () => {
    sendToInbox.mockRejectedValueOnce(new Error("down"));
    const res = await POST(req({ spotSlug: "jogashima", reason: "name" }));
    expect(res.status).toBe(502);
  });
});
