/**
 * 釣り方ごとに出す道具（釣り方のページの商品カード）。
 *
 * スポット詳細の装備枠（getRelevantAffiliateProducts）は高単価・編集部おすすめの加点があり、
 * 釣り方と関係のない商品も上位に来る。釣り方のページは「その釣り方で使う道具」が見出しなので、
 * 点数では選ばず、1つずつ決めて並べる。商品は affiliate-products.ts にあるものだけを使う。
 *
 * - 季節限定の商品は入れない（ページは作り置きで、季節をまたいで残るため）
 * - 竿・リール付きの入門セットを出す釣り方では、竿とリールを重ねて出さない
 * - 登録のリールは2500番（ナイロン2.5号付き）、竿は1.8m、おもりは15号。
 *   ショアジギング・遠投カゴ・穴釣りなど、大きさの合わない釣り方には入れない
 */
import { affiliateProducts, type AffiliateProduct } from "./affiliate-products";

export const METHOD_GEAR_IDS: Record<string, string[]> = {
  sabiki: ["af-beginner-set", "af-amihime", "af-rod-holder", "af-lifejacket"],
  choinage: ["af-beginner-set", "af-jet-sinker", "af-rod-stand", "af-lifejacket"],
  "float-fishing": ["af-beginner-set", "af-harris", "af-tackle-box", "af-lifejacket"],
  eging: ["af-eging-rod", "af-egi-set", "af-reel-shimano", "af-fluorocarbon-line"],
  lure: ["af-reel-shimano", "af-shimano-polarized-wellington", "af-fluorocarbon-line", "af-snap"],
  anazuri: ["af-lifejacket", "af-fishing-vest", "af-fishing-bag-large", "af-tackle-box"],
  jigging: ["af-shimano-polarized-wellington", "af-lifejacket", "af-fluorocarbon-line", "af-snap"],
  oyogase: ["af-rod-stand", "af-rod-holder", "af-tackle-box", "af-lifejacket"],
  "entou-kago": ["af-amihime", "af-harris", "af-tackle-box", "af-lifejacket"],
  // アジングは夜の釣りが中心なので、スマホの電源を入れる
  ajing: ["af-fluorocarbon-line", "af-anker-nano", "af-fishing-bag-large", "af-lifejacket"],
};

const productById = new Map(affiliateProducts.map((p) => [p.id, p]));

/** 釣り方（FISHING_METHODS の slug）で使う道具。登録のない釣り方は空 */
export function getMethodGear(methodSlug: string): AffiliateProduct[] {
  return (METHOD_GEAR_IDS[methodSlug] ?? [])
    .map((id) => productById.get(id))
    .filter((p): p is AffiliateProduct => p !== undefined);
}
