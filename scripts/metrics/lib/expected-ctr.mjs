// 期待CTRモデル（集計表版）。
//
// 固定カーブ expectedCtr(position) は「順位だけ」で期待CTRを決めるため、
// 釣具店検索のように構造的にCTRが低いクエリを持つページが「伸びしろ最大」に見えてしまう。
// ここでは 検索語の種類（intent）× 順位帯 ごとに「実績 ÷ 固定カーブ」の比を推定し、
// 固定カーブに掛けて期待CTRを出す。
//
//   期待CTR(pos, intent) = 固定カーブ(pos) × 比[intent][順位帯]
//
// 比は経験ベイズ的に縮小推定する（データが少ない組み合わせは上位の比へ寄せる）:
//   全体比     = (C + K × 事前全体比) / (E + K)
//   種類の比   = (C_i + K × 事前比_i) / (E_i + K)
//   順位帯の比 = (C_ib + K × 種類の比) / (E_ib + K)
//   C = 実クリック, E = 固定カーブで見込むクリック, K = 擬似クリック数
//
// 事前比は Search Console 90日分（2026-09-04〜12-02、クエリ×ページ約80万行）の実績。
// 9〜10月で作った表を11月で検証すると、誤差(絶対誤差÷実クリック)が 1.08 → 0.78 に下がった。

import { expectedCtr as fixedCurveCtr } from "./classify-url.mjs";

export const INTENTS = ["shop", "rule", "catch", "month", "ranking", "method", "research", "place"];

// 判定は上から順に当てる（先に当たった種類を採用）。
const INTENT_RULES = [
  ["shop", /釣具|釣り具|つり具|つりぐ|上州屋|キャスティング|イシグロ|タックルベリー|フィッシング(マックス|遊)|かめや|ブンブン|餌屋|えさ屋|エサ屋/],
  ["rule", /禁止|ルール|立入|立ち入り|釣りでき|釣り可|閉鎖|規制/],
  ["catch", /釣果|釣れて|釣れた|爆釣|状況/],
  ["month", /(^|[^0-9])(1[0-2]|[1-9])月/],
  ["ranking", /おすすめ|オススメ|ランキング|穴場|人気|ベスト|best|最強/],
  ["method", /サビキ|穴釣り|ちょい投げ|投げ釣り|エギング|アジング|メバリング|ショアジギ|ジギング|ウキ|フカセ|泳がせ|ぶっこみ|ぶっ込み|落とし込み|ヘチ|テンヤ|ルアー|ワーム/],
  ["research", /仕掛け|時期|時間|潮見|潮汐|潮回り|干潮|満潮|潮位|タイドグラフ|餌|エサ|えさ|釣り方|やり方|方法|コツ|シーズン|旬|駐車|トイレ|アクセス|行き方|天気|水温|服装|初心者|とは|いつ|何が釣れ|なにが釣れ|釣れる魚/],
];

/** 検索語を種類に分類する。どの規則にも当たらなければ "place"（地名のみ）。 */
export function classifyQueryIntent(query) {
  const q = String(query || "").normalize("NFKC").toLowerCase();
  for (const [intent, re] of INTENT_RULES) if (re.test(q)) return intent;
  return "place";
}

// 実績 ÷ 固定カーブ（90日分の実測）。
export const PRIOR_INTENT_RATIO = {
  method: 1.35,
  ranking: 1.06,
  catch: 0.84,
  place: 0.83,
  rule: 0.66,
  research: 0.47,
  month: 0.36,
  shop: 0.18,
};
export const PRIOR_GLOBAL_RATIO = 0.78; // 67,379 / 86,140

// 順位帯の上端（この値未満ならその帯）。最後の帯は 20.5 位以降。
export const POSITION_BUCKET_EDGES = [1.5, 2.5, 3.5, 5.5, 7.5, 10.5, 15.5, 20.5];
export function positionBucket(position) {
  const i = POSITION_BUCKET_EDGES.findIndex((edge) => position < edge);
  return i === -1 ? POSITION_BUCKET_EDGES.length : i;
}
const BUCKET_COUNT = POSITION_BUCKET_EDGES.length + 1;

export const DEFAULT_SHRINKAGE_K = 30;

const round3 = (v) => Math.round(v * 1000) / 1000;

/**
 * クエリ×ページ行から比の表を推定する。
 * @param {Array<{query:string, position:number, impressions:number, clicks:number}>} rows
 */
export function fitCtrModel(rows, { k = DEFAULT_SHRINKAGE_K } = {}) {
  const acc = {};
  for (const intent of INTENTS) {
    acc[intent] = { c: 0, e: 0, buckets: Array.from({ length: BUCKET_COUNT }, () => ({ c: 0, e: 0 })) };
  }
  let totalC = 0;
  let totalE = 0;
  for (const r of rows || []) {
    const imp = Number(r.impressions) || 0;
    const pos = Number(r.position) || 0;
    if (imp <= 0 || pos <= 0) continue;
    const clicks = Number(r.clicks) || 0;
    const expected = (imp * fixedCurveCtr(pos)) / 100;
    const a = acc[classifyQueryIntent(r.query)];
    const b = a.buckets[positionBucket(pos)];
    a.c += clicks; a.e += expected;
    b.c += clicks; b.e += expected;
    totalC += clicks; totalE += expected;
  }

  const global = (totalC + k * PRIOR_GLOBAL_RATIO) / (totalE + k);
  /** @type {Record<string, {ratio: number, clicks: number, expectedClicks: number, buckets: number[]}>} */
  const intents = {};
  for (const intent of INTENTS) {
    const a = acc[intent];
    const ratio = (a.c + k * PRIOR_INTENT_RATIO[intent]) / (a.e + k);
    intents[intent] = {
      ratio: round3(ratio),
      clicks: a.c,
      expectedClicks: Math.round(a.e),
      buckets: a.buckets.map((b) => round3((b.c + k * ratio) / (b.e + k))),
    };
  }
  return {
    version: 1,
    k,
    bucketEdges: POSITION_BUCKET_EDGES,
    global: round3(global),
    clicks: totalC,
    expectedClicks: Math.round(totalE),
    intents,
  };
}

/** データなしで使う既定モデル（事前比そのまま）。 */
export const DEFAULT_CTR_MODEL = fitCtrModel([]);

/** 順位と検索語（または種類）から期待CTR(%)を返す。 */
export function predictCtr(model, position, queryOrIntent) {
  const m = model || DEFAULT_CTR_MODEL;
  const intent = INTENTS.includes(queryOrIntent) ? queryOrIntent : classifyQueryIntent(queryOrIntent);
  const ratio = m.intents[intent]?.buckets[positionBucket(position)] ?? m.global;
  return fixedCurveCtr(position) * ratio;
}

/**
 * ページの期待CTR(%)。見えているクエリは種類×順位で、
 * Search Console が伏せた残りの表示はページ順位×全体比で見積もり、表示回数で加重平均する。
 * @param {{position:number, impressions:number}} page
 * @param {Array<{query:string, position:number, impressions:number}>} queryRows そのページのクエリ行
 */
export function pageExpectedCtr(model, page, queryRows = []) {
  const m = model || DEFAULT_CTR_MODEL;
  const pagePos = Number(page.position) || 0;
  const pageImp = Number(page.impressions) || 0;
  let weighted = 0;
  let visible = 0;
  for (const q of queryRows) {
    const imp = Number(q.impressions) || 0;
    const pos = Number(q.position) || 0;
    if (imp <= 0 || pos <= 0) continue;
    weighted += imp * predictCtr(m, pos, q.query);
    visible += imp;
  }
  const hidden = Math.max(0, pageImp - visible);
  const fallback = pagePos > 0 ? fixedCurveCtr(pagePos) * m.global : 0;
  const denom = visible + hidden;
  return denom > 0 ? (weighted + hidden * fallback) / denom : fallback;
}

/** クエリ行をページごとにまとめる。 */
export function groupQueriesByPage(queries) {
  const map = new Map();
  for (const q of queries || []) {
    if (!map.has(q.page)) map.set(q.page, []);
    map.get(q.page).push(q);
  }
  return map;
}
