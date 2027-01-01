/**
 * LINE の「いつもの釣り場」（純関数）。よく行く釣り場を最大5か所おぼえて、「いつもの」と送ると、
 * 最近の釣果・風・禁止をまとめて返す。相手が送った言葉への返事なので、LINE の通数には入らない。
 *
 * 登録のしかたは3つ:
 * - 位置情報を送ったときの「近くの釣り場」で、追加を押す
 * - 「いつもに追加 明石港」のように名前を送る（同じ名前が複数あれば選んでもらう）
 * - サイトのお気に入りから、釣り場の印（#slug）つきの文を送る
 */
import type { LineFlexReply } from "@/lib/line/chouka-reply";
import { LOCATION_LABEL } from "@/lib/line/menu-reply";
import { lineUrl } from "@/lib/line/line-url";
import type { CoordSpot } from "@/lib/line/nearby-reply";
import { usualAddData } from "@/lib/line/usual-postback";
import { MAX_BRIEF_SPOTS, type SpotBrief } from "@/lib/spot-brief";

type FlexComponent = Record<string, unknown>;

export const USUAL_COMMAND = "いつもの";
export const USUAL_EDIT_COMMAND = "いつもの編集";
export const MAX_USUAL = MAX_BRIEF_SPOTS;
/** 名前で探したときに見せる候補の数 */
const MAX_CANDIDATES = 5;

const SLUG = /^[a-z0-9][a-z0-9-]{0,119}$/;

export type UsualCommand =
  | { type: "show" }
  | { type: "edit" }
  | { type: "add"; slugs: string[] }
  | { type: "search"; name: string };

const clean = (s: string) => s.normalize("NFKC").trim();

export function parseUsualCommand(text: string): UsualCommand | null {
  const t = clean(text);
  if (/^いつもの(釣り場)?$/.test(t)) return { type: "show" };
  if (/^いつもの(釣り場)?[\s　]*(編集|変更|設定|を消す|を編集)$/.test(t)) return { type: "edit" };
  const m = /^いつもの?(?:釣り場)?に追加[\s　:]*([\s\S]*)$/.exec(t);
  if (!m) return null;
  const slugs = [...m[1].matchAll(/#([a-z0-9-]+)/g)].map((x) => x[1]).filter((s) => SLUG.test(s));
  if (slugs.length) return { type: "add", slugs: [...new Set(slugs)].slice(0, MAX_USUAL) };
  return { type: "search", name: m[1].trim() };
}

/** 保存してある値を一覧に直す（壊れた値は捨てる） */
export function normalizeUsual(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.filter((s): s is string => typeof s === "string" && SLUG.test(s)))].slice(0, MAX_USUAL);
}

/** 足せた分・もう入っている分・いっぱいで足せなかった分に分ける。勝手に古いものと入れ替えない */
export function addUsual(list: readonly string[], slugs: readonly string[]): { list: string[]; added: string[]; full: string[] } {
  const next = [...list];
  const added: string[] = [];
  const full: string[] = [];
  for (const slug of slugs) {
    if (next.includes(slug)) continue;
    if (next.length >= MAX_USUAL) full.push(slug);
    else {
      next.push(slug);
      added.push(slug);
    }
  }
  return { list: next, added, full };
}

const nameKey = (s: string) => clean(s).replace(/\s/g, "");

/** 送られた言葉が、釣り場の名前そのものか */
export const isSpotName = (spots: readonly CoordSpot[], text: string): boolean => {
  const key = nameKey(text);
  return key.length >= 2 && spots.some((s) => nameKey(s.n) === key);
};

/** 名前で探す。ぴったりの名前があればそれだけ、無ければ名前に含むもの */
export function searchSpotsByName(spots: readonly CoordSpot[], name: string): CoordSpot[] {
  const key = nameKey(name);
  if (key.length < 2) return [];
  const exact = spots.filter((s) => nameKey(s.n) === key);
  return (exact.length ? exact : spots.filter((s) => nameKey(s.n).includes(key))).slice(0, MAX_CANDIDATES);
}

const C = { brand: "#0369a1", sub: "#e0f2fe", text: "#111827", muted: "#6b7280", soft: "#f8fafc", ok: "#047857", ban: "#b91c1c", warn: "#b45309" };
const txt = (text: string, opt: FlexComponent = {}): FlexComponent => ({ type: "text", text: text || " ", wrap: true, ...opt });
const postback = (label: string, data: string, displayText: string): FlexComponent => ({
  type: "postback", label: label.slice(0, 20), data, displayText: displayText.slice(0, 300),
});

function card(title: string, sub: string, body: FlexComponent[], footer?: FlexComponent[]): FlexComponent {
  return {
    type: "bubble", size: "mega",
    header: {
      type: "box", layout: "vertical", backgroundColor: C.brand, paddingAll: "16px", spacing: "4px",
      contents: [txt(title, { color: "#ffffff", weight: "bold", size: "lg" }), txt(sub, { color: C.sub, size: "xs" })],
    },
    body: { type: "box", layout: "vertical", paddingAll: "16px", contents: body },
    ...(footer && { footer: { type: "box", layout: "vertical", spacing: "sm", paddingAll: "12px", contents: footer } }),
  };
}

const md = (ymd: string) => {
  const [, m, d] = ymd.split("-").map(Number);
  return `${m}/${d}`;
};
const catchLine = (b: SpotBrief) =>
  b.catches ? `${md(b.catches.latestDate)} ${b.catches.fishNames.join("・") || "釣果あり"}（4週間で${b.catches.count}件）` : "この4週間は釣果の登録なし";
const banLine = (b: SpotBrief) =>
  b.restriction
    ? `${b.restriction.label}${b.restriction.confirmedAt ? `（${md(b.restriction.confirmedAt)}確認）` : ""}`
    : "禁止の登録なし（現地の看板を優先）";
// 釣りができる場所を公式が示している所（open）は、禁止の色にしない
const banColor = (b: SpotBrief) => (!b.restriction || b.restriction.open ? C.text : b.restriction.full ? C.ban : C.warn);
const windLines = (b: SpotBrief) =>
  b.forecast ? b.forecast.days.map((d) => `${md(d.date)} ${d.wind}`) : ["予報を読めませんでした"];

const row = (label: string, lines: string[], color: string = C.text): FlexComponent => ({
  type: "box", layout: "horizontal", spacing: "sm", margin: "sm",
  contents: [
    txt(label, { flex: 2, size: "xxs", color: C.muted }),
    { type: "box", layout: "vertical", flex: 9, contents: lines.map((l) => txt(l, { size: "xs", color })) },
  ],
});

const FORECAST_NOTE = "風は、その日で一番強い時間帯。気象庁の地域ごとの予報です（出典: 気象庁ホームページ）。";

/** 「いつもの」の返事 */
export function buildUsualFlex(briefs: readonly SpotBrief[], note?: string): LineFlexReply {
  if (!briefs.length) return buildUsualEmptyFlex(note);
  const body: FlexComponent[] = [];
  if (note) body.push(txt(note, { size: "xs", weight: "bold", color: C.ok }));
  briefs.forEach((b, i) => {
    body.push({
      type: "box", layout: "vertical", margin: i || note ? "md" : "none", paddingAll: "10px", cornerRadius: "8px", backgroundColor: C.soft,
      action: { type: "uri", label: b.name.slice(0, 20), uri: lineUrl(`/spots/${b.slug}`, "usual") },
      contents: [
        txt(`${b.name} ›`, { size: "sm", weight: "bold", color: C.text }),
        row("釣果", [catchLine(b)]),
        row("風", windLines(b)),
        row("禁止", [banLine(b)], banColor(b)),
      ],
    });
  });
  body.push(txt(FORECAST_NOTE, { size: "xxs", color: C.muted, margin: "md" }));
  return {
    altText: `いつもの釣り場：${briefs.map((b) => b.name).join("・")}`.slice(0, 400),
    contents: card("いつもの釣り場", "最近の釣果・風・禁止", body, [
      { type: "button", style: "secondary", height: "sm", action: { type: "message", label: "登録を変える", text: USUAL_EDIT_COMMAND } },
    ]),
    quickReply: [USUAL_COMMAND, "釣果", USUAL_EDIT_COMMAND],
    ...(briefs.length < MAX_USUAL && { askLocation: LOCATION_LABEL }),
  };
}

export function buildUsualText(briefs: readonly SpotBrief[], note?: string): string {
  if (!briefs.length) return [note, EMPTY_TEXT].filter(Boolean).join("\n\n");
  return [
    ...(note ? [note, ""] : []),
    "いつもの釣り場",
    ...briefs.flatMap((b) => [
      "",
      `■ ${b.name}`,
      `釣果: ${catchLine(b)}`,
      `風: ${windLines(b).join("／")}`,
      `禁止: ${banLine(b)}`,
      lineUrl(`/spots/${b.slug}`, "usual"),
    ]),
    "",
    FORECAST_NOTE,
  ].join("\n");
}

const EMPTY_TEXT =
  "よく行く釣り場を登録すると、「いつもの」と送るだけで、最近の釣果・風・禁止をまとめてお返しします。\n\n下の「位置情報を送る」から近くの釣り場を選ぶか、「いつもに追加 明石港」のように名前を送ってください。";

function buildUsualEmptyFlex(note?: string): LineFlexReply {
  return {
    altText: "いつもの釣り場を登録してください",
    contents: card("いつもの釣り場", `最大${MAX_USUAL}か所まで登録できます`, [
      ...(note ? [txt(note, { size: "xs", weight: "bold", color: C.ok })] : []),
      txt(EMPTY_TEXT, { size: "sm", color: C.text, margin: note ? "md" : "none" }),
    ]),
    quickReply: ["釣果", "スポット"],
    askLocation: LOCATION_LABEL,
  };
}

/** 登録の一覧と、消すボタン */
export function buildUsualEditFlex(items: readonly { slug: string; name: string }[], note?: string): LineFlexReply {
  if (!items.length) return buildUsualEmptyFlex(note);
  return {
    altText: `いつもの釣り場の登録：${items.map((i) => i.name).join("・")}`.slice(0, 400),
    contents: card("いつもの釣り場の登録", `${items.length}/${MAX_USUAL}か所`, [
      ...(note ? [txt(note, { size: "xs", weight: "bold", color: C.ok })] : []),
      ...items.map((it, i): FlexComponent => ({
        type: "box", layout: "horizontal", spacing: "md", margin: i || note ? "sm" : "none", paddingAll: "10px", cornerRadius: "8px", backgroundColor: C.soft,
        contents: [
          txt(it.name, { flex: 5, size: "sm", weight: "bold", color: C.text, gravity: "center" }),
          txt("消す", { flex: 1, size: "sm", color: C.ban, align: "end", gravity: "center", action: postback("消す", `usual:del:${it.slug}`, `「${it.name}」をいつもの釣り場から消す`) }),
        ],
      })),
    ]),
    quickReply: [USUAL_COMMAND, "釣果"],
    ...(items.length < MAX_USUAL && { askLocation: LOCATION_LABEL }),
  };
}

export function buildUsualEditText(items: readonly { slug: string; name: string }[], note?: string): string {
  return [
    ...(note ? [note, ""] : []),
    "いつもの釣り場の登録",
    ...(items.length ? items.map((it, i) => `${i + 1}. ${it.name}`) : ["まだありません。"]),
  ].join("\n");
}

/** 名前で見つかった候補。押すと登録される */
export function buildUsualPickFlex(candidates: readonly CoordSpot[], name: string): LineFlexReply {
  return {
    altText: `「${name.slice(0, 40)}」の釣り場を選んでください`,
    contents: card("どの釣り場ですか？", "押すと、いつもの釣り場に登録します", candidates.map((s, i): FlexComponent => ({
      type: "box", layout: "vertical", margin: i ? "sm" : "none", paddingAll: "10px", cornerRadius: "8px", backgroundColor: C.soft,
      action: postback("登録する", usualAddData(s.s), `「${s.n}」をいつもの釣り場に追加`),
      contents: [txt(s.n, { size: "sm", weight: "bold", color: C.text }), txt([s.p, s.a].filter(Boolean).join("・"), { size: "xxs", color: C.muted })],
    }))),
    quickReply: [USUAL_COMMAND, "釣果"],
    askLocation: LOCATION_LABEL,
  };
}

export const buildUsualPickText = (candidates: readonly CoordSpot[], name: string): string =>
  [
    `「${name}」の釣り場が見つかりました。登録するものを送ってください。`,
    "",
    ...candidates.map((s) => `いつもに追加 ${s.n}（${s.p}） #${s.s}`),
  ].join("\n");

export const usualNotFoundText = (name: string): string =>
  name
    ? `「${name.slice(0, 20)}」という釣り場は見つかりませんでした。\n\n別の呼び方で送るか、下の「位置情報を送る」から近くの釣り場を選んでください。`
    : "「いつもに追加 明石港」のように、釣り場の名前を続けて送ってください。";

/** 追加したあとの一言 */
export function usualAddedNote(names: ReadonlyMap<string, string>, r: { added: string[]; full: string[] }, missing: number): string {
  const n = (slugs: string[]) => slugs.map((s) => `「${names.get(s) ?? s}」`).join("");
  return [
    r.added.length ? `${n(r.added)}を登録しました` : "",
    r.full.length ? `${MAX_USUAL}か所までなので、${n(r.full)}は登録していません。「${USUAL_EDIT_COMMAND}」で減らせます` : "",
    !r.added.length && !r.full.length && !missing ? "もう登録されています" : "",
    missing ? `${missing}か所は、釣り場が見つかりませんでした` : "",
  ].filter(Boolean).join("\n");
}

/** ツリスポの LINE を開き、お気に入りの釣り場をまとめて登録する文を入れておくリンク（送るのは本人） */
export function usualLineUrl(spots: readonly { slug: string; name: string }[]): string {
  const text = ["いつもに追加", ...spots.slice(0, MAX_USUAL).map((s) => `${s.name} #${s.slug}`)].join("\n");
  return `https://line.me/R/oaMessage/%40710bvaxa/?${encodeURIComponent(text)}`;
}
