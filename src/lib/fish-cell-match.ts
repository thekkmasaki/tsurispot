import generated from "@/lib/data/generated/fish-search-terms.json";

/**
 * 釣果週報の魚種の欄（例「ヒラメ・ソゲ・マゴチ」「豆アジ（15cm）」）→ 図鑑の魚名。
 *
 * 以前は名前と別名の部分一致で見ていたため、別の魚の釣果が並んでいた（2027-01 の画面の見直しで発見）。
 *   - ヤマメのページに、地方の呼び名「ヒラメ」でヒラメの釣果
 *   - カツオのページに、呼び名「メジ」でメジナ・メジロの釣果
 *   - ヒラスズキのページに、呼び名「ヒラ」でヒラメの釣果
 * 欄を1つずつの名前に分け、正式名 → 別名 → 語尾（豆アジ → アジ）の順に、1つの名前は1回だけ決める。
 */
const DATA = generated as { names: string[]; aliases: Record<string, string[]> };

/** 週報（海の釣果が中心）では、この意味で使われる呼び名。空は「魚を決められない」 */
const CELL_ALIASES: Record<string, string[]> = {
  メジロ: ["ブリ"], // アナゴの呼び名でもあるが、週報ではブリの若魚
  アイ: ["アイゴ"],
  ニベ: ["イシモチ"],
  マス: [],
  メジ: [],
  ヒラ: [],
};
/** 正式名が別の魚の若魚でもあるもの。どちらのページにも載せる */
const ALSO: Record<string, string[]> = { イナダ: ["ブリ"] };
/** 語尾が濁るもの（カワガレイ → カレイ） */
const VOICED: Record<string, string> = { ガレイ: "カレイ", ギス: "キス" };

const names = new Map<string, string>();
for (const n of DATA.names) {
  // 「アカムツ（ノドグロ）」はどちらの名前でも引けるようにする
  for (const part of [n, ...n.split(/[（）]/)]) if (part) names.set(part, n);
}
const aliases = new Map<string, string[]>([...Object.entries(DATA.aliases), ...Object.entries(CELL_ALIASES)]);

/** 語尾で引くときの見出し。2文字の別名（ヒラ・メジ等）は別の魚に当たりやすいので使わない */
const tails: [string, string[]][] = [
  ...[...names].filter(([k]) => k.length >= 2).map(([k, n]): [string, string[]] => [k, [n]]),
  ...[...aliases].filter(([k, v]) => k.length >= 3 && v.length > 0),
  ...Object.entries(VOICED).map(([k, n]): [string, string[]] => [k, [n]]),
].sort((a, b) => b[0].length - a[0].length) as [string, string[]][];

function resolveToken(token: string): string[] {
  const exact = names.get(token);
  if (exact) return [exact, ...(ALSO[exact] ?? [])];
  const byAlias = aliases.get(token);
  if (byAlias) return byAlias;
  return tails.find(([k]) => token.endsWith(k))?.[1] ?? [];
}

/** 魚種の欄に出てくる魚の正式名 */
export function fishNamesInCell(cell: string): Set<string> {
  const tokens = cell
    .replace(/[（(][^）)]*[）)]/g, "")
    .split(/[・、，,／/＋+\s]|と|ほか|など/)
    .map((t) => t.replace(/(類|中心|狙い|釣り|主体)$/, "").trim())
    .filter(Boolean);
  return new Set(tokens.flatMap(resolveToken));
}
