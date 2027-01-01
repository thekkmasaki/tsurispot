import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/cloudflare", () => ({ purgeCloudflareUrls: vi.fn() }));
vi.mock("@/lib/moderation-notify", () => ({ notifyModeration: vi.fn() }));
vi.mock("@/lib/s3", () => ({ ownS3KeyFromUrl: vi.fn(() => null) }));
vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: vi.fn(),
  getClientIp: vi.fn(() => "1.2.3.4"),
  rateLimitKey: vi.fn((ip: string) => ip),
}));
vi.mock("@/lib/dynamodb", () => ({
  dbConditionalPut: vi.fn(),
  dbDelete: vi.fn(),
  dbGet: vi.fn(),
  dbUpdateList: vi.fn(),
}));
vi.mock("@/lib/data/spots", () => ({ getSpotBySlug: vi.fn() }));

import { POST } from "../field-report/route";
import { revalidatePath } from "next/cache";
import { getSpotBySlug } from "@/lib/data/spots";
import { dbConditionalPut, dbDelete, dbUpdateList } from "@/lib/dynamodb";
import { notifyModeration } from "@/lib/moderation-notify";
import { checkRateLimit } from "@/lib/rate-limit";

const spot = { slug: "test-port", name: "テスト港", region: { prefecture: "京都府" } };
const post = (body: unknown) =>
  POST(new Request("http://localhost/api/field-report", { method: "POST", body: JSON.stringify(body) }));

describe("field-report", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(checkRateLimit).mockResolvedValue(true);
    vi.mocked(getSpotBySlug).mockReturnValue(spot as never);
    vi.mocked(dbConditionalPut).mockResolvedValue(true);
    vi.mocked(dbUpdateList).mockResolvedValue([]);
    vi.mocked(dbDelete).mockResolvedValue(undefined);
  });

  it("種類と日付だけを保存し、ページを作り直す", async () => {
    expect((await post({ spotSlug: "test-port", kind: "fishable" })).status).toBe(200);
    const mutate = vi.mocked(dbUpdateList).mock.calls[0][2] as (c: unknown[]) => unknown[];
    expect(mutate([])).toEqual([{ kind: "fishable", date: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/) }]);
    expect(revalidatePath).toHaveBeenCalledWith("/spots/test-port");
    expect(notifyModeration).not.toHaveBeenCalled();
  });

  it("重複キーに IP をそのまま入れない", async () => {
    await post({ spotSlug: "test-port", kind: "fishable" });
    expect(vi.mocked(dbConditionalPut).mock.calls[0][0]).not.toContain("1.2.3.4");
  });

  it("同じ人の2回目は数えない", async () => {
    vi.mocked(dbConditionalPut).mockResolvedValue(false);
    expect((await post({ spotSlug: "test-port", kind: "fishable" })).status).toBe(200);
    expect(dbUpdateList).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("「釣れた」と「釣れなかった」は同じ重複キーになり、1日にどちらか1回だけ数える", async () => {
    await post({ spotSlug: "test-port", kind: "caught" });
    await post({ spotSlug: "test-port", kind: "no_catch" });
    await post({ spotSlug: "test-port", kind: "parking_ok" });
    const keys = vi.mocked(dbConditionalPut).mock.calls.map((c) => c[1]);
    expect(keys[0]).toBe(keys[1]);
    expect(keys[2]).not.toBe(keys[0]);
  });

  it("行った日をあとから答えられる（今日から7日前まで、釣行の結果だけ）", async () => {
    const ago = (days: number) =>
      new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(new Date(Date.now() - days * 86_400_000));
    expect((await post({ spotSlug: "test-port", kind: "no_catch", date: ago(1) })).status).toBe(200);
    const mutate = vi.mocked(dbUpdateList).mock.calls[0][2] as (c: unknown[]) => unknown[];
    expect(mutate([])).toEqual([{ kind: "no_catch", date: ago(1) }]);
    expect((await post({ spotSlug: "test-port", kind: "caught", date: ago(7) })).status).toBe(200);
    for (const bad of [
      { kind: "caught", date: ago(8) },
      { kind: "caught", date: ago(-1) },
      { kind: "caught", date: "昨日" },
      { kind: "caught", date: 20270101 },
      { kind: "parking_ok", date: ago(1) },
    ]) {
      expect((await post({ spotSlug: "test-port", ...bad })).status, JSON.stringify(bad)).toBe(400);
    }
  });

  it("禁止の看板は運営に知らせる", async () => {
    await post({ spotSlug: "test-port", kind: "ban_sign" });
    expect(notifyModeration).toHaveBeenCalledWith(expect.stringContaining("禁止の登録なし・要確認"));
  });

  it("全面釣り禁止の釣り場では「釣りができた」を受け付けない", async () => {
    vi.mocked(getSpotBySlug).mockReturnValue({ ...spot, fishingBan: { scope: "full" } } as never);
    expect((await post({ spotSlug: "test-port", kind: "fishable" })).status).toBe(403);
    expect((await post({ spotSlug: "test-port", kind: "ban_sign" })).status).toBe(200);
  });

  it("不正な入力は 400、実在しない釣り場も 400、連打は 429", async () => {
    expect((await post({ spotSlug: "test-port", kind: "other" })).status).toBe(400);
    vi.mocked(getSpotBySlug).mockReturnValue(undefined);
    expect((await post({ spotSlug: "none", kind: "fishable" })).status).toBe(400);
    vi.mocked(getSpotBySlug).mockReturnValue(spot as never);
    vi.mocked(checkRateLimit).mockResolvedValue(false);
    expect((await post({ spotSlug: "test-port", kind: "fishable" })).status).toBe(429);
    expect(dbUpdateList).not.toHaveBeenCalled();
  });

  it("保存に失敗したら重複キーを戻して 500 を返す（もう一度押せる）", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(dbUpdateList).mockRejectedValue(new Error("down"));
    expect((await post({ spotSlug: "test-port", kind: "fishable" })).status).toBe(500);
    expect(dbDelete).toHaveBeenCalledTimes(1);
  });
});
