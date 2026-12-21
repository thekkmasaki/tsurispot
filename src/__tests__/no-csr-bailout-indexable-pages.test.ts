import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * インデックス対象ページの本文を useSearchParams() + Suspense で包むと、境界の中身が CSR へ
 * バックアウトしてサーバー HTML から見出し・本文が消える。2026-12-14 に GSC から
 * 「コンテンツのない状態でページがインデックスに登録されています」の通知が届き、
 * /contact（全スポット詳細から ?category=... でリンク）と /catchable-now がこの状態だった。
 * クエリはマウント後に window.location.search から読む方式に揃え、再発をここで検出する。
 */

const ROOT = process.cwd();
const FILES = [
  "src/app/contact/page.tsx",
  "src/app/contact/contact-client.tsx",
  "src/app/catchable-now/page.tsx",
  "src/app/catchable-now/catchable-now-client.tsx",
];

describe("インデックス対象ページの本文が CSR バックアウトしない", () => {
  for (const rel of FILES) {
    it(`${rel} は useSearchParams も Suspense も使わない`, () => {
      const src = readFileSync(path.join(ROOT, rel), "utf8");
      // コメント内の説明文は対象外にする
      const code = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
      expect(code).not.toMatch(/useSearchParams/);
      expect(code).not.toMatch(/<Suspense\b/);
    });
  }
});
