import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { execFileSync } from "child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import path from "path";

/**
 * デプロイ時に古い控えを消すページの一覧（scripts/changed-spot-slugs.mjs）。
 * 1行に詰めた JSON の表を一部だけ直したとき、全件を「変わった」と数えて purge が止まらないこと。
 */
describe("changed-spot-slugs", () => {
  let dir = "";
  const git = (...a: string[]) =>
    execFileSync("git", ["-c", "user.name=test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", ...a], { cwd: dir, encoding: "utf8" });
  const write = (name: string, body: string) => writeFileSync(path.join(dir, "src/lib/data", name), body);

  beforeAll(() => {
    dir = mkdtempSync(path.join(tmpdir(), "changed-spot-slugs-"));
    mkdirSync(path.join(dir, "src/lib/data"), { recursive: true });
    git("init", "-q");
    write("spots.ts", ["a-port", "b-port", "c-port", "d-port"].map((s) => `{ slug: "${s}" },`).join("\n"));
    write("spot-depth-contour.json", JSON.stringify({ unit: "m", spots: { "a-port": 100, "b-port": 200, "c-port": null } }));
    write("spot-overrides.ts", "export const t = {\n};\n");
    git("add", ".");
    git("commit", "-qm", "base");
    write("spot-depth-contour.json", JSON.stringify({ unit: "m", spots: { "a-port": 100, "c-port": 300 } }));
    write("spot-overrides.ts", 'export const t = {\n  "d-port": 1,\n};\n');
    git("add", ".");
    git("commit", "-qm", "head");
  });
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it("値が変わった・消えた釣り場だけを拾う", () => {
    const out = execFileSync("node", [path.resolve(__dirname, "../../scripts/changed-spot-slugs.mjs"), "HEAD~1", "HEAD"], { cwd: dir, encoding: "utf8" });
    expect(out.trim().split("\n")).toEqual(["b-port", "c-port", "d-port"]);
  });
});
