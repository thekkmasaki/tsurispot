import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn(), unstable_cache: (fn: unknown) => fn }));
vi.mock("@/lib/cloudflare", () => ({ purgeCloudflareUrls: vi.fn() }));
vi.mock("@/lib/auth", () => ({ auth: vi.fn() }));
vi.mock("@/lib/app-link/request-user", () => ({ getRequestUser: vi.fn(), unauthorizedResponse: vi.fn() }));
vi.mock("@/lib/redis", () => ({ redis: { lpush: vi.fn(), ltrim: vi.fn(), lrange: vi.fn(async () => []), lrem: vi.fn(), lset: vi.fn() } }));
vi.mock("@/lib/rate-limit", () => ({ checkRateLimit: vi.fn(async () => true), getClientIp: vi.fn(() => "1.2.3.4") }));
vi.mock("@/lib/user-status", () => ({ rejectInactiveUser: vi.fn(async () => null) }));
vi.mock("@/lib/user-store", () => ({ decrementReportCount: vi.fn() }));
vi.mock("@/lib/upload-owner", () => ({ isUploadOwnedBy: vi.fn(async () => true), UPLOAD_OWNER_ERROR: "x" }));
vi.mock("@/lib/s3", () => ({ ownS3KeyFromUrl: vi.fn(() => null), deleteFromS3: vi.fn() }));
vi.mock("@/lib/dynamodb", () => ({ dbGet: vi.fn(), dbUpdateList: vi.fn() }));
vi.mock("@/lib/data/spots", () => ({ getSpotBySlug: vi.fn() }));
vi.mock("@/lib/social-store", () => ({
  savePostMeta: vi.fn(),
  addToGlobalFeed: vi.fn(),
  getPostMeta: vi.fn(),
  deletePostMeta: vi.fn(),
  resolveFeedPosts: vi.fn(),
}));

import { DELETE } from "../catch-report-ugc/[id]/route";
import { POST } from "../posts/tweet/route";
import { revalidatePath } from "next/cache";
import { getRequestUser } from "@/lib/app-link/request-user";
import { auth } from "@/lib/auth";
import { getSpotBySlug } from "@/lib/data/spots";
import { dbUpdateList } from "@/lib/dynamodb";
import { deletePostMeta, getPostMeta, savePostMeta } from "@/lib/social-store";

const spot = { slug: "test-port", name: "テスト港", region: { prefecture: "京都府" } };
const post = (over: object = {}) =>
  POST(
    new Request("http://localhost/api/posts/tweet", {
      method: "POST",
      body: JSON.stringify({ text: "風が弱めで釣りやすい", spotSlug: "test-port", ...over }),
    }),
  );
const del = (id: string) =>
  DELETE(new Request(`http://localhost/api/catch-report-ugc/${id}?spotSlug=test-port`, { method: "DELETE" }) as never, {
    params: Promise.resolve({ id }),
  });

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(auth).mockResolvedValue({ user: { tsuriId: "u1", nickname: "テスト" } } as never);
  vi.mocked(getRequestUser).mockResolvedValue({ kind: "user", user: { tsuriId: "u1" } } as never);
  vi.mocked(getSpotBySlug).mockReturnValue(spot as never);
});

describe("つぶやきを釣り場ページにも載せる", () => {
  it("選ばなければ、場所を付けてもタイムラインだけに出す", async () => {
    expect((await post()).status).toBe(200);
    expect(vi.mocked(savePostMeta).mock.calls[0][0].showOnSpot).toBeUndefined();
    expect(dbUpdateList).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("選べば、釣り場ページに載せて控えを新しくする", async () => {
    expect((await post({ showOnSpot: true })).status).toBe(200);
    expect(vi.mocked(savePostMeta).mock.calls[0][0].showOnSpot).toBe(true);
    expect(dbUpdateList).toHaveBeenCalledWith("SPOT#test-port", "SPOT_TWEETS", expect.any(Function), expect.any(Number));
    expect(revalidatePath).toHaveBeenCalledWith("/spots/test-port");
  });

  it("全面釣り禁止の釣り場には載せず、そのことを知らせる", async () => {
    vi.mocked(getSpotBySlug).mockReturnValue({ ...spot, fishingBan: { scope: "full" } } as never);
    const res = await post({ showOnSpot: true });
    expect((await res.json()).message).toContain("タイムラインだけ");
    expect(vi.mocked(savePostMeta).mock.calls[0][0].showOnSpot).toBeUndefined();
    expect(dbUpdateList).not.toHaveBeenCalled();
  });
});

describe("つぶやきの削除", () => {
  it("場所を付けたつぶやきを本人が消せて、釣り場ページからも消える", async () => {
    vi.mocked(getPostMeta).mockResolvedValue({ id: "tw-1", tsuriId: "u1", spotSlug: "test-port", showOnSpot: true } as never);
    expect((await del("tw-1")).status).toBe(200);
    expect(deletePostMeta).toHaveBeenCalledWith("tw-1");
    expect(revalidatePath).toHaveBeenCalledWith("/spots/test-port");
  });

  it("ほかの人のつぶやきは消せない", async () => {
    vi.mocked(getPostMeta).mockResolvedValue({ id: "tw-1", tsuriId: "u2", spotSlug: "test-port" } as never);
    expect((await del("tw-1")).status).toBe(403);
    expect(deletePostMeta).not.toHaveBeenCalled();
  });
});
