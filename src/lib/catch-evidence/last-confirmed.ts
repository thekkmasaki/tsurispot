/**
 * 「最後に釣果が確認された月」を、確認の記録から決める規則（純関数）。
 *
 * 記録は scripts/output/spot-verification/*.json（2026-12 全スポット見直し。URL・日付・メモつき）。
 * 記録に日付があっても、次のものは「その釣り場で釣れた月」とは言えないので数えない。
 * - 漁協の規則・放流の案内・釣り場ガイドの日付（釣果の日付ではない）
 * - 日付や年を画像・前後の記事から推し量ったもの
 * - 場所がエリアまでしか分からないもの（「〇〇周辺」、港の中のどこか不明、市町村名だけで探した一覧）
 * - 釣り上げていないもの、又聞き
 * - 5年より前の記録（今も釣れる根拠としては古い）
 *
 * 迷うものは数えない。数えなかった魚は「目安」と表示されるだけで、釣れる魚からは消えない。
 */
import { extractMunicipality } from "@/lib/geo/municipality";

export interface EvidenceSource {
  url: string;
  /** YYYY-MM または YYYY-MM-DD。それ以外（空・年だけ・期間）は数えない */
  date: string;
  note?: string;
}

export interface EvidenceSpot {
  slug: string;
  name: string;
  address: string;
  spotType: string;
  region: { prefecture: string };
}

export type RejectReason = "date" | "too-old" | "date-guessed" | "not-catch" | "place-vague" | "place-other";

const NOT_CATCH =
  /規則|漁場管理|対象魚種|漁業権魚種|釣果報告ではない|個人釣果は未確認|official rule|official record|not a (?:dated )?(?:catch|angler)|not an (?:individual|angler)|official site lists|漁協 rules|遊漁ルール|解禁(?:一覧|表)|ニジマス放流$|放流(?:予定|案内|告知|情報)|gather on opening|と記載。区域|no catch|lost before|second-hand|バラし、|目撃|釣れたかは|target fish|guide lists|別種の可能性|species [^;.]{0,16}not (?:given|specified)/i;

const DATE_GUESSED =
  /(?:日付|年|月日)[^。;；]{0,30}(?:推定|assumed|inferred)|推定[^。;；]{0,6}(?:年|日付)|(?:年|year)(?:は|の)?(?:不明|記載(?:は)?(?:なし|ない)|is not)|year (?:not|is infer|infer)[^;。]{0,60}assumed|year infer|assumed 20|釣行日の記載なし|記事公開|記事掲載|掲載日|no exact trip date|date (?:is )?(?:estimated|inferred|assumed)/i;

const PLACE_VAGUE =
  /周辺とのみ|周辺』|エリアとのみ|(?:場所|地点|左右岸|どちら|どこ)[^。;；]{0,16}(?:不明|記載なし|記載はなし|わからない|分からない|釣れたか)|特定され|特定できない|特定した(?:もの|釣果)ではない|要判断|とは限らない|合算|(?:exact|precise|specific) (?:beach|spot|place|location)|not (?:specifically|named|the exact)|names only|only the area|(?:town|city|district|cape|island|水系)-level|unclear where|隣の(?:港|堤防|磯)|の名前は出てこない|rather than|(?:磯|川|々|付近|公園|防波堤|岸壁|田原|河口|上流|岸か船)か(?:どうか)?は|(?:砂浜|サーフ|含む|不正確な|釣果)の?可能性|要確認|not (?:at )?\S+ (?:beach )?itself/i;

/** 川・湖のどの区間かが分からない記録。川や湖そのものを指す釣り場なら数えてよい */
const SECTION_VAGUE =
  /(?:区間|区域|側か)[^。;；]{0,16}(?:不明|記載なし|記載はなし|書かれていない)|(?:exact|precise|specific) (?:section|reach|stretch)|(?:section|reach|stretch|mouth) not|river-level/i;

export const normalizeText = (s: string): string =>
  s
    .normalize("NFKC")
    .replace(/[ヶヵケ]/g, "ケ")
    .replace(/埠頭|ふとう/g, "ふ頭")
    .replace(/漁港|港湾/g, "港")
    .replace(/ノ/g, "の")
    .replace(/[\s　]/g, "");

const TAIL = /(?:堤防|護岸|岸壁|周辺|一帯|波止)$/;
const KIND =
  /(?:海釣り施設|海釣り公園|海づり公園|釣り公園|海浜公園|臨海公園|海水浴場|港公園|公園|ビーチ|海岸|サーフ|桟橋|新港|港|浜|磯|岬|湖|沼|池|川|溪流|渓流)$/;

const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** 住所に出てくる市区町村・都道府県の名前（「常滑市」と「常滑」の両方） */
export function adminNames(spot: Pick<EvidenceSpot, "address" | "region">): string[] {
  const addr = spot.address.normalize("NFKC").replace(/〒?\s*\d{3}-?\d{4}/, "").trim();
  const body = addr.startsWith(spot.region.prefecture) ? addr.slice(spot.region.prefecture.length) : addr;
  const out = new Set<string>([spot.region.prefecture, spot.region.prefecture.replace(/[都府県]$/, "")]);
  for (const m of body.matchAll(/([^\d\s市区町村郡]{1,7})(市|区|町|村|郡)/g)) {
    out.add(m[1] + m[2]);
    if (m[1].length >= 2) out.add(m[1]);
  }
  return [...out].map(normalizeText).sort((a, b) => b.length - a.length);
}

/** 港の名前に続く「外港」「北防波堤」など、それだけでは場所を見分けられない語 */
const DIRECTIONAL = /^(?:東|西|南|北|外|内|新|旧|中央|第|\d)/;

/**
 * 釣り場の名前から、その場所を見分けるのに必要な語を取り出す。
 * 市町村名・「堤防」などは外し、「A・B港」は B 港だけを見る（A は地域名のことが多い。記録に B が無ければ数えない）。
 * 「〇〇川河口」は「〇〇川」と「河口」の両方が要る。
 */
export function placeKeys(spot: Pick<EvidenceSpot, "name" | "address" | "region">): string[] {
  const admins = adminNames(spot);
  const parts = spot.name
    .normalize("NFKC")
    .replace(/[（(][^）)]*[）)]/g, " ")
    .split(/[・･、\s　/]+/)
    .map(normalizeText)
    .filter(Boolean);
  let key = parts[parts.length - 1] ?? normalizeText(spot.name);
  for (const a of admins) {
    const rest = key.replace(new RegExp(`^${escapeRe(a)}`), "");
    // 「松前港」から「松前」を外すと「港」だけになる。見分けられる部分が残るときだけ外す
    if (rest !== key && !/^(?:新?港|浜|海岸|湾|川|湖)/.test(rest) && rest.replace(TAIL, "").replace(KIND, "").length >= 2) {
      key = rest;
      break;
    }
  }
  const trimmed = key.replace(TAIL, "").replace(/(?<=川)(?:渓流|本流)$/, "");
  if (trimmed.length >= 2) key = trimmed;
  const section = /^(.{2,}?[川湖沼])(河口|上流|中流|下流)(?:域|部)?$/.exec(key);
  if (section) return [section[1], section[2]];
  // 「清水港江尻ふ頭」は「江尻ふ頭」で見分けられる。「秋田港外港」は港の名前も要る
  const inPort = /^(.{2,}?港)(.{2,})$/.exec(key);
  if (inPort) return DIRECTIONAL.test(inPort[2]) ? [inPort[1], inPort[2]] : [inPort[2]];
  return [key];
}

export const coreOf = (key: string): string => {
  const core = key.replace(KIND, "");
  return core.length >= 2 ? core : key;
};

/** 括弧の中の語（「入間川（飯能地区）」→「飯能」）。区間や区域を表すことが多い */
function parenWords(name: string): string[] {
  return [...name.normalize("NFKC").matchAll(/[（(]([^）)]*)[）)]/g)]
    .flatMap((m) => m[1].split(/[・･、\s〜~/]+/))
    .map((w) => normalizeText(w).replace(/(?:地区|エリア|周辺|方面|付近)$/, ""))
    // ひらがなだけの語は読みがな
    .filter((w) => w.length >= 2 && !/^[ぁ-んー]+$/.test(w));
}

export function evidenceText(source: EvidenceSource): string {
  let url = source.url;
  try {
    url = decodeURIComponent(source.url);
  } catch {
    // 壊れたエンコードはそのまま読む
  }
  return normalizeText(`${url} ${source.note ?? ""}`);
}

export interface PlaceIndex {
  /** 同じ都道府県で、同じ地名を持つ別の釣り場があるか（「毘沙門港」と「毘沙門海岸」） */
  isAmbiguousCore: (spot: EvidenceSpot, core: string) => boolean;
  /** 括弧を外すと同じ名前になる別の釣り場があるか（「三国港」と「三国港（サンセットビーチ前）」） */
  hasSameBase: (spot: EvidenceSpot) => boolean;
}

export function buildPlaceIndex(spots: readonly EvidenceSpot[]): PlaceIndex {
  const cores = new Map<string, Set<string>>();
  const bases = new Map<string, Set<string>>();
  const baseOf = (s: EvidenceSpot) => `${s.region.prefecture}|${placeKeys(s).join("+")}`;
  for (const s of spots) {
    const keys = placeKeys(s);
    for (const k of keys) {
      const id = `${s.region.prefecture}|${coreOf(k)}`;
      (cores.get(id) ?? cores.set(id, new Set()).get(id)!).add(keys.join("+"));
    }
    (bases.get(baseOf(s)) ?? bases.set(baseOf(s), new Set()).get(baseOf(s))!).add(s.slug);
  }
  return {
    isAmbiguousCore: (spot, core) => (cores.get(`${spot.region.prefecture}|${core}`)?.size ?? 0) > 1,
    hasSameBase: (spot) => (bases.get(baseOf(spot))?.size ?? 0) > 1,
  };
}

/** 記録の URL とメモから、その釣り場の記録だと言えるか */
export function isLocated(spot: EvidenceSpot, source: EvidenceSource, index: PlaceIndex): boolean {
  const text = evidenceText(source);
  const words = parenWords(spot.name);
  const wordHit = words.some((w) => text.includes(w));
  const keys = placeKeys(spot);
  const city = normalizeText(extractMunicipality(spot.address, spot.region.prefecture) ?? "").replace(/[市区町村]$/, "");
  const nameHit = keys.every((key) => {
    if (text.includes(key)) return true;
    // 市町村名だけで探した一覧（「苅田」「那智勝浦」）は、港の記録とは限らない
    const core = coreOf(key);
    return core !== key && text.includes(core) && !city.includes(core) && !index.isAmbiguousCore(spot, core);
  });
  // 「新宮港（三輪崎漁港）」のような別名は、括弧の中だけ合っていてもよい
  if (!nameHit) return words.some((w) => w.endsWith("港") && text.includes(w));
  // 川・湖の区間や、同じ港を括弧で分けた釣り場は、括弧の中の語まで合って初めてその場所の記録とみなす
  const isSection = (spot.spotType === "river" || spot.spotType === "lake") && keys.length === 1;
  return words.length === 0 || wordHit || !(isSection || index.hasSameBase(spot));
}

/** 川・湖そのものを指す釣り場か（「入間川」。「入間川（飯能地区）」「入間川上流域」は区間なので違う） */
function isWholeWater(spot: EvidenceSpot): boolean {
  return (spot.spotType === "river" || spot.spotType === "lake") && parenWords(spot.name).length === 0 && placeKeys(spot).length === 1;
}

/** 地名で探した一覧か。一覧の記録は場所の名前まで合うかを見る（施設や店の釣り場別ページは URL 自体が1か所を指す） */
function isPlaceListing(url: string): boolean {
  return /uosoku\.com\/search\?/.test(url);
}

const MAX_AGE_YEARS = 5;

/** 数えてよい記録なら null、数えない記録なら理由を返す */
export function rejectReason(
  spot: EvidenceSpot,
  source: EvidenceSource,
  index: PlaceIndex,
  today: string,
): RejectReason | null {
  if (!/^20\d{2}-(?:0[1-9]|1[0-2])(?:-\d{2})?$/.test(source.date) || source.date.slice(0, 7) > today.slice(0, 7)) {
    return "date";
  }
  if (source.date.slice(0, 7) < `${Number(today.slice(0, 4)) - MAX_AGE_YEARS}${today.slice(4, 7)}`) return "too-old";
  const note = (source.note ?? "").normalize("NFKC");
  if (NOT_CATCH.test(note) || /\/\/(?:www\.)?pref\./.test(source.url)) return "not-catch";
  if (DATE_GUESSED.test(note)) return "date-guessed";
  if (PLACE_VAGUE.test(note)) return "place-vague";
  if (SECTION_VAGUE.test(note) && !isWholeWater(spot)) return "place-vague";
  if (isPlaceListing(source.url) && !isLocated(spot, source, index)) return "place-other";
  return null;
}

/** 数えてよい記録のうち最も新しい月（YYYY-MM）。無ければ null */
export function lastConfirmedMonth(
  spot: EvidenceSpot,
  sources: readonly EvidenceSource[],
  index: PlaceIndex,
  today: string,
): string | null {
  const months = sources.filter((s) => rejectReason(spot, s, index, today) === null).map((s) => s.date.slice(0, 7));
  return months.length > 0 ? months.sort()[months.length - 1] : null;
}
