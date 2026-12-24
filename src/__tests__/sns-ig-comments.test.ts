import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildDigest, classify, fetchComments, splitBlocks } from "../../scripts/sns/comments/collect.mjs";

/** インスタのコメント収集（scripts/sns/comments/）。見落としと、公開ログへの漏れを防ぐ */

const base = { username: "angler", at: "2026-12-23T22:30:00+0000", post: "メバルTOP10", permalink: "https://www.instagram.com/reel/x/", replied: false };

describe("コメントの見分け", () => {
  it.each([
    ["ここ釣り禁止じゃね？", "釣り禁止・立入禁止"],
    ["去年から立ち入り禁止になってます", "釣り禁止・立入禁止"],
    ["この釣り堀もう営業してないよ", "休業・閉業"],
    ["何年も前の情報を載せないで", "誤りの指摘"],
    ["ここでサワラは釣れないよ", "誤りの指摘"],
    ["聞いたことない", "誤りの指摘"],
    ["夜の魚なのに磯ばかり", "誤りの指摘"],
    ["◯◯漁港が入ってない", "釣り場の推薦・抜け"],
    ["この海水浴場って何処", "質問"],
    ["駐車場はありますか", "質問"],
  ])("%s → %s", (text, kind) => expect(classify(text)).toBe(kind));

  it.each(["ナイス👍", "行ってきます！", "いつも見てます", ""])("%s は要対応にしない", (text) => expect(classify(text)).toBeNull());
});

describe("通知文", () => {
  it("要対応を先に出し、その他と返信済みも全文を残す", () => {
    const { summary, blocks } = buildDigest([
      { ...base, id: "1", text: "ナイス" },
      { ...base, id: "2", text: "釣り禁止です" },
      { ...base, id: "3", text: "立入禁止ですよ", replied: true },
    ]);
    expect(summary).toBe("要対応1件・全3件");
    expect(blocks[0]).toContain("対応が要りそう（1件）");
    expect(blocks[1]).toContain("釣り禁止です");
    expect(blocks[1]).toContain("12/24 07:30");
    expect(blocks.join("\n")).toContain("ナイス");
    expect(blocks.join("\n")).toContain("[返信済み] 立入禁止ですよ");
  });

  it("Discord の上限で分け、どの項目も落とさない", () => {
    const parts = splitBlocks(Array.from({ length: 40 }, (_, i) => `${i}:${"あ".repeat(100)}`));
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect(p.length).toBeLessThanOrEqual(1900);
    expect(parts.join("\n").split("\n")).toHaveLength(40);
  });
});

describe("取得", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("ページをたどり、返信も拾い、自分のコメントと古い投稿は除く", async () => {
    const now = Date.parse("2026-12-25T00:00:00Z");
    const t = "2026-12-24T00:00:00+0000";
    const asked: string[] = [];
    vi.stubGlobal("fetch", async (url: string) => {
      const u = new URL(url);
      asked.push(u.pathname);
      const id = u.pathname.split("/")[2];
      const after = u.searchParams.get("after");
      const body = u.pathname.endsWith("/media")
        ? { data: [
            { id: "m1", caption: "\nメバルTOP10\n本文", permalink: "p1", timestamp: t, comments_count: 4 },
            { id: "m2", permalink: "p2", timestamp: t, comments_count: 0 },
            { id: "m3", permalink: "p3", timestamp: "2026-01-01T00:00:00+0000", comments_count: 9 },
          ] }
        : u.pathname.endsWith("/comments")
          ? after
            ? { data: [{ id: "c2", text: "二つ目", username: "b", timestamp: t }] }
            : {
                data: [{ id: "c1", text: "釣り禁止です", username: "a", timestamp: t, replies: { data: [
                  { id: "r1", text: "本当だ", username: "b", timestamp: t },
                  { id: "r2", text: "直します", username: "me", timestamp: "2026-12-24T01:00:00+0000" },
                ] } }],
                paging: { cursors: { after: "A" }, next: "https://example.com/?access_token=t" },
              }
          : { id, username: "me" };
      return new Response(JSON.stringify(body));
    });

    const { comments, counted, fetched } = await fetchComments({ userId: "u", token: "IGx", now });
    expect(comments.map((c: { id: string }) => c.id)).toEqual(["c1", "r1", "c2"]);
    expect(comments[0]).toMatchObject({ post: "メバルTOP10", replied: true });
    expect(comments[1]).toMatchObject({ parentText: "釣り禁止です", replied: true });
    expect({ counted, fetched }).toEqual({ counted: 4, fetched: 4 });
    expect(asked.some((p) => p.includes("m2") || p.includes("m3"))).toBe(false);
  });
});

describe("ワークフロー", () => {
  const wf = (name: string) => fs.readFileSync(path.join(process.cwd(), ".github/workflows", name), "utf8");

  it("相乗り先の名前がランキング投稿のワークフロー名と一致する（ずれると動かなくなる）", () => {
    const name = wf("sns-ranking-reel.yml").match(/^name: (.+)$/m)?.[1];
    expect(name).toBeTruthy();
    expect(wf("sns-ig-comments.yml")).toContain(`workflows: ['${name}']`);
  });

  it("公開ログにコメントの本文や名前を出さない", () => {
    const src = fs.readFileSync(path.join(process.cwd(), "scripts/sns/comments/run.mjs"), "utf8");
    for (const line of src.split("\n").filter((l) => l.includes("console."))) expect(line).not.toMatch(/\.text|username|blocks|pending\)/);
  });
});
