/** /api/admin/spot-public-catches の認可・点検・保存。DynamoDB は呼ばない */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/dynamodb", () => ({ dbPut: vi.fn(), dbGet: vi.fn() }));

import { revalidatePath } from "next/cache";
import { dbPut } from "@/lib/dynamodb";
import { POST } from "@/app/api/admin/spot-public-catches/route";

const TOKEN = "test-reconcile-token";
const good = { checkedAt: "2027-01-01", rows: [] };
const send = (body: unknown, token = TOKEN) =>
  POST(
    new Request("http://localhost/api/admin/spot-public-catches", {
      method: "POST",
      headers: { authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    }),
  );

beforeEach(() => {
  process.env.ADMIN_RECONCILE_TOKEN = TOKEN;
  vi.clearAllMocks();
  vi.useFakeTimers({ now: new Date("2027-01-08T12:00:00+09:00"), toFake: ["Date"] });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("POST /api/admin/spot-public-catches", () => {
  it("トークンが違えば 401", async () => {
    expect((await send({ "kozu-kaigan6": good }, "wrong")).status).toBe(401);
    expect(dbPut).not.toHaveBeenCalled();
  });

  it("対象外の釣り場や問題のある内容が1つでもあれば、どこも保存しない", async () => {
    expect((await send({ "kozu-kaigan6": good, "numazu-port": good })).status).toBe(400);
    expect((await send({ "kozu-kaigan6": good, "nata-port-breakwater": { rows: [] } })).status).toBe(400);
    expect((await send([])).status).toBe(400);
    expect(dbPut).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("保存して、その釣り場のページだけを作り直す", async () => {
    const res = await send({ "kozu-kaigan6": good });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, paths: ["/spots/kozu-kaigan6"] });
    expect(dbPut).toHaveBeenCalledWith("SPOT#kozu-kaigan6", "PUBLIC_CATCHES", good);
    expect(revalidatePath).toHaveBeenCalledWith("/spots/kozu-kaigan6");
  });
});
