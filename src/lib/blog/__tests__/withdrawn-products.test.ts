import { readFileSync, readdirSync } from "fs";
import { join } from "path";
import { describe, expect, it } from "vitest";
import { affiliateProducts } from "@/lib/data/affiliate-products";
import { isWithdrawnLink, removeWithdrawnProducts } from "../withdrawn-products";

const BAD = '<a href="https://amzn.to/4s3kDvE" rel="noopener">モバイルバッテリー →</a>';
const GOOD = '<a href="https://amzn.to/4s1DpU5">ライフジャケット →</a>';

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return e.name === "__tests__" ? [] : sourceFiles(path);
    return /\.tsx?$/.test(e.name) ? [path] : [];
  });
}

describe("紹介をやめた商品", () => {
  it("商品データにも、ページと記事のコードにも残っていない", () => {
    expect(affiliateProducts.filter((p) => isWithdrawnLink(p.url))).toEqual([]);
    const left = sourceFiles(join(process.cwd(), "src"))
      .filter((f) => !f.endsWith("withdrawn-products.ts"))
      .filter((f) => isWithdrawnLink(readFileSync(f, "utf8")));
    expect(left).toEqual([]);
  });

  it("その商品だけの囲みは、囲みごと消える", () => {
    expect(removeWithdrawnProducts(`<p>前</p><div><span>必需品</span>${BAD}<span>説明</span></div>\n<p>後</p>`)).toBe("<p>前</p><p>後</p>");
  });

  it("ほかの商品も入った囲みや本文では、そのリンクだけ外れて文字は残る", () => {
    expect(removeWithdrawnProducts(`<div>${GOOD}${BAD}</div>`)).toBe(`<div>${GOOD}モバイルバッテリー</div>`);
    expect(removeWithdrawnProducts(`<p>夜は${BAD}が安心</p>`)).toBe("<p>夜はモバイルバッテリーが安心</p>");
  });

  it("関係のない記事は変わらない", () => {
    const html = `<div><span>安全</span>${GOOD}</div>`;
    expect(removeWithdrawnProducts(html)).toBe(html);
  });
});
