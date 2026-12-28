/**
 * 釣果の魚名表記（釣果週報の表の「魚種」セルなど）を、魚種マスタの slug に直す（純関数）。
 *
 * 「釣れる魚」の根拠データを作るための変換なので、迷う表記は対応づけない:
 *  - 表記が魚名＋大きさ・状態の言葉（豆アジ、良型アジ、カンパチ幼魚）だけでできているときに限り対応づける。
 *    魚名を含むだけの別の魚（タケノコメバル、メッキアジ、ウロハゼ、トウゴロウイワシ）は対応づけない。
 *  - 複数の魚種の別名になっている表記（マイカ、ハヤ、マス）は対応づけない。
 *  - 沖・船の釣果と書かれたもの、参考情報と書かれたものは根拠にしない。
 * 魚名は魚種マスタの別名に従う（ガシラ→カサゴ、グレ→メジナ、ガヤ→メバル など）。
 *
 * このモジュールはデータを import しない（魚種マスタは引数で受け取る）。
 */

export interface FishNameSource {
  slug: string;
  name: string;
  aliases?: string[];
}

export interface FishNameIndex {
  /** 表記 → slug。複数の魚種に当たって決められない表記は AMBIGUOUS */
  byName: Map<string, string>;
  /** 長い順に並べた表記 */
  names: string[];
}

const AMBIGUOUS = "?";

/**
 * 同じ魚の成長段階を別の魚種として持っているもの。根拠は成魚側にまとめる
 * （イナダはブリの若魚。ハマチ・ワカシ・ツバスは両方の別名に入っている）。
 */
export const CANONICAL_FISH: Readonly<Record<string, string>> = { inada: "buri" };

/**
 * 魚種マスタの別名に無いが、週報で同じ魚を指して使われる呼び名。
 * メジロはマスタではアナゴの別名にも入っているが、週報ではブリの若魚（関西の呼び名）を指す。
 */
const EXTRA_NAMES: Readonly<Record<string, string>> = {
  メジロ: "buri",
  ヤズ: "buri",
  イナワラ: "buri",
  マルイカ: "kensaki-ika",
  ダコ: "madako",
};

const canonical = (slug: string) => CANONICAL_FISH[slug] ?? slug;

/** 「キビレ（キチヌ）」のような名前を「キビレ」「キチヌ」に分ける */
function nameParts(name: string): string[] {
  return name
    .split(/[（(）)]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function buildFishNameIndex(fish: readonly FishNameSource[]): FishNameIndex {
  const byName = new Map<string, string>();
  // 正式名を先に登録する（ヒラメはヤマメの別名にも入っているが、正式名のヒラメを優先）
  const formal = new Set<string>();
  for (const f of fish) {
    for (const n of nameParts(f.name)) {
      const slug = canonical(f.slug);
      const prev = byName.get(n);
      byName.set(n, prev !== undefined && prev !== slug ? AMBIGUOUS : slug);
      formal.add(n);
    }
  }
  for (const f of fish) {
    for (const a of f.aliases ?? []) {
      const n = a.trim();
      if (n.length < 2 || formal.has(n)) continue;
      const slug = canonical(f.slug);
      const prev = byName.get(n);
      byName.set(n, prev !== undefined && prev !== slug ? AMBIGUOUS : slug);
    }
  }
  for (const [n, slug] of Object.entries(EXTRA_NAMES)) byName.set(n, slug);
  const names = [...byName.keys()].sort((a, b) => b.length - a.length || a.localeCompare(b, "ja"));
  return { byName, names };
}

/** 魚名の前に付いてよい言葉（大きさ・時間帯など） */
const PREFIX_RE =
  /^(?:小型|中型|大型|特大|良型の|良型|豆|マメ|小|中|大|尺|デカ|新子|チビ|コ|尾長|口太|年なし|夕方の|夜の|朝の|サビキで)*$/;
/** 魚名の後ろに付いてよい言葉（大きさ・まとめの言葉）と、その後に続く文 */
const SUFFIX_RE =
  /^(?:良型|大型|小型|中型|新子|幼魚|類|各種|混じり|まじり|主体|多彩)*(?:(?:ほか|他|など|等|[がもにはを]|の報告|の便り|の実績|の釣果).*)?$/;

const SIZE_RE =
  /[0-9０-９]+(?:[.．][0-9０-９]+)?\s*(?:cm|ｃｍ|センチ|kg|キロ|g|匹|尾|枚|杯|本|魚種|種)?/gi;

function cleanToken(raw: string): string {
  return raw
    .replace(/※.*$/, "")
    .replace(SIZE_RE, "")
    .replace(/[「」『』:：\s　]/g, "")
    .trim();
}

type TokenMatch = { slug: string } | { ambiguous: true } | null;

function matchToken(token: string, index: FishNameIndex): TokenMatch {
  if (token.length < 2) return null;
  for (const name of index.names) {
    const pos = token.indexOf(name);
    if (pos < 0) continue;
    if (!PREFIX_RE.test(token.slice(0, pos)) || !SUFFIX_RE.test(token.slice(pos + name.length))) continue;
    const slug = index.byName.get(name)!;
    return slug === AMBIGUOUS ? { ambiguous: true } : { slug };
  }
  // マガレイ・カワガレイ・スナガレイなど「〜ガレイ」は、マスタの「カレイ」（カレイ類）にまとめる
  if (/[ァ-ヶー一-龠]ガレイ$/.test(token) && index.byName.get("カレイ")) return { slug: index.byName.get("カレイ")! };
  return null;
}

interface CellToken {
  text: string;
  /** 直後の括弧の中身（無ければ空文字） */
  note: string;
}

/** 魚種セルを区切り文字で分ける。括弧は直前の表記に付く注記として扱う */
export function splitFishCell(cell: string): CellToken[] {
  const out: CellToken[] = [];
  let text = "";
  let note = "";
  let depth = 0;
  const push = () => {
    if (text.trim() || note.trim()) out.push({ text: text.trim(), note: note.trim() });
    text = "";
    note = "";
  };
  for (const ch of cell ?? "") {
    if (ch === "（" || ch === "(") {
      if (depth > 0) note += ch;
      depth++;
    } else if (ch === "）" || ch === ")") {
      depth = Math.max(0, depth - 1);
      if (depth > 0) note += ch;
    } else if (depth > 0) {
      note += ch;
    } else if (/[・、,，/／\s　〜～~やと]/.test(ch)) {
      push();
    } else {
      // 括弧の後ろに文字が続いたら（「ハゼ（投稿は確認）ほか」）注記はそこまでの表記のもの
      if (note) push();
      text += ch;
    }
  }
  push();
  return out;
}

export interface FishCellResult {
  /** 魚種マスタに対応づけられた slug（重複なし・出現順） */
  slugs: string[];
  /** 対応づけられなかった表記（マスタに無い魚・総称など） */
  unmatched: string[];
  /** 根拠にしない表記 */
  skipped: { text: string; reason: "offshore" | "reference" | "ambiguous" }[];
}

/** 括弧の注記が沖・船の釣果を示すもの（石花海は駿河湾の沖の瀬） */
const OFFSHORE_RE = /沖|船|ボート|筏|カセ|石花海/;
/** 魚名ではない語（「アジ ほか」「今週の報告なし」など）。対応づけられなかった表記にも数えない */
const NOT_A_NAME_RE = /^(?:ほか|他|など|等|不明|小|今週.*|.*報告なし|情報なし|.*確認できず)$/;
const REFERENCE_RE = /参考|過去|実績|可能性/;
const MIXED_NOTE_RE = /^ほか|^他|混じり|まじり/;

/**
 * 魚種セル（例「ハネ・チヌ・ガシラ」「豆アジ（15cm）」「イサキ（沖）／キス（陸）」）を slug に直す。
 */
export function normalizeFishCell(cell: string, index: FishNameIndex): FishCellResult {
  const result: FishCellResult = { slugs: [], unmatched: [], skipped: [] };
  const add = (slug: string) => {
    if (!result.slugs.includes(slug)) result.slugs.push(slug);
  };
  // 「アジ・イワシ（参考）」のように、参考情報と書かれたセルは全体を根拠にしない
  if (REFERENCE_RE.test(cell ?? "")) {
    result.skipped.push({ text: (cell ?? "").trim(), reason: "reference" });
    return result;
  }
  for (const { text, note } of splitFishCell(cell)) {
    if (OFFSHORE_RE.test(note)) {
      result.skipped.push({ text: `${text}（${note}）`, reason: "offshore" });
      continue;
    }
    const token = cleanToken(text);
    const main = matchToken(token, index);
    if (main && "slug" in main) add(main.slug);
    else if (main) result.skipped.push({ text: token, reason: "ambiguous" });
    else if (token.length >= 2 && !NOT_A_NAME_RE.test(token)) {
      // 「アキアジ（サケ）」のように本体がマスタに無くても、括弧がそのまま魚名なら採用する
      const viaNote = note ? matchToken(cleanToken(note), index) : null;
      if (viaNote && "slug" in viaNote && index.byName.has(cleanToken(note))) add(viaNote.slug);
      else result.unmatched.push(token);
    }
    // 「タチウオ（ほかセイゴ）」「カワハギ（ベラ・チャリコ混じり）」: 括弧の中も同じ場所の釣果
    if (note && MIXED_NOTE_RE.test(note)) {
      for (const sub of splitFishCell(note.replace(/^ほか|^他/, ""))) {
        const m = matchToken(cleanToken(sub.text), index);
        if (m && "slug" in m) add(m.slug);
      }
    }
  }
  return result;
}
