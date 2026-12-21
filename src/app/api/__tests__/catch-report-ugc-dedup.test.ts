import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// 条件付き Put を「初回だけ true」の記憶つきモックにする
const seen = new Set<string>();
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/cloudflare", () => ({ purgeCloudflareUrls: vi.fn() }));
vi.mock("@/lib/dynamodb", () => ({
  dbGet: vi.fn().mockResolvedValue([]),
  dbPut: vi.fn(),
  dbConditionalPut: vi.fn(async (pk: string, sk: string) => {
    const key = `${pk}/${sk}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }),
  dbUpdateList: vi.fn(async (_pk: string, _sk: string, mutate: (l: unknown[]) => unknown[] | null) =>
    mutate([]),
  ),
}));
vi.mock("@/lib/redis", () => ({
  redis: {
    lpush: vi.fn(),
    ltrim: vi.fn(),
    lrange: vi.fn().mockResolvedValue([]),
    smembers: vi.fn().mockResolvedValue([]),
    zincrby: vi.fn(),
  },
}));
vi.mock("@/lib/data/spots", () => ({
  getSpotBySlug: vi.fn((slug: string) =>
    slug === "test-spot" ? { slug: "test-spot", name: "テストスポット" } : undefined,
  ),
}));
vi.mock("@/lib/user-status", () => ({ rejectInactiveUser: vi.fn().mockResolvedValue(null) }));
vi.mock("@/lib/auth", () => ({ auth: vi.fn().mockResolvedValue(null) }));
vi.mock("@/lib/user-store", () => ({ incrementReportCount: vi.fn() }));
vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: vi.fn().mockResolvedValue(true),
  getClientIp: vi.fn().mockReturnValue("1.2.3.4"),
}));
vi.mock("@/lib/ugc-delete-key", () => ({
  generateDeleteKey: vi.fn(() => ({ key: "k", hash: "h" })),
  saveDeleteKey: vi.fn(),
}));

import { POST } from "../catch-report-ugc/route";
import { dbConditionalPut } from "@/lib/dynamodb";

function postBody(body: Record<string, unknown>) {
  return POST(
    new Request("http://localhost/api/catch-report-ugc", {
      method: "POST",
      body: JSON.stringify({
        spotSlug: "test-spot",
        fishName: "メバル",
        userName: "テスト太郎",
        comment: "15:00～17:00 曇 イソメ\nメバル４匹",
        date: "2026-12-15",
        sizeCm: 5,
        ...body,
      }),
    }),
  );
}

describe("catch-report-ugc 二重投稿防止", () => {
  beforeEach(() => {
    seen.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-15T13:45:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("同じ内容の2回目は 409 で弾く", async () => {
    expect((await postBody({})).status).toBe(200);
    const res = await postBody({});
    expect(res.status).toBe(409);
    const data = await res.json();
    expect(data.duplicate).toBe(true);
  });

  it("空白・全角半角の違いだけでも同じ投稿とみなす", async () => {
    expect((await postBody({})).status).toBe(200);
    const res = await postBody({ comment: "15:00～17:00  曇 イソメ メバル4匹 " });
    expect(res.status).toBe(409);
  });

  it("日付を直した再投稿は通す（訂正は止めない）", async () => {
    expect((await postBody({})).status).toBe(200);
    expect((await postBody({ date: "2026-12-14" })).status).toBe(200);
  });

  it("別の人の同じ内容は通す", async () => {
    expect((await postBody({})).status).toBe(200);
    expect((await postBody({ userName: "別の人" })).status).toBe(200);
  });

  it("重複チェックのDB障害では投稿を止めない", async () => {
    vi.mocked(dbConditionalPut).mockRejectedValueOnce(new Error("db down"));
    expect((await postBody({})).status).toBe(200);
  });
});
