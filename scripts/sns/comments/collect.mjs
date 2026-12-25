/**
 * Instagram のコメント収集の部品（取得・分類・通知文）。読み取りだけで、返信・非表示・削除はしない。
 * 実行は run.mjs。
 */
import { call, igHost } from "../ranking-reel/platforms.mjs";

export const WATCH_DAYS = 90; // この日数以内の投稿を見る（古い投稿への新しいコメントは拾わない）
const MEDIA_PAGES = 6; // 50件×6
const COMMENT_PAGES = 10;

/** paging.cursors.after をたどって全件取る（paging.next はトークン入りの URL なので使わない） */
async function pages(url, params, maxPages, stop = () => false) {
  const out = [];
  let after;
  for (let i = 0; i < maxPages; i++) {
    const json = await call(url, after ? { ...params, after } : params, "GET");
    const rows = json.data ?? [];
    out.push(...rows);
    after = json.paging?.cursors?.after;
    if (!json.paging?.next || !after || rows.length === 0 || stop(rows)) break;
  }
  return out;
}

/**
 * 直近の投稿に付いたコメントと、コメントへの返信を集める。
 * counted は Instagram が表示しているコメント数の合計、fetched は実際に読めた件数（自分のコメントを含む）
 */
export async function fetchComments({ userId, token, now = Date.now() }) {
  const host = igHost(token);
  const since = now - WATCH_DAYS * 864e5;
  const { username: me } = await call(`${host}/${userId}`, { fields: "username", access_token: token }, "GET");
  const all = await pages(`${host}/${userId}/media`,
    { fields: "id,caption,permalink,timestamp,comments_count", limit: "50", access_token: token },
    MEDIA_PAGES, (rows) => Date.parse(rows.at(-1).timestamp) < since);
  const media = all.filter((m) => Date.parse(m.timestamp) >= since && Number(m.comments_count) > 0);

  const comments = [];
  for (const m of media) {
    const post = { title: titleOf(m.caption), permalink: m.permalink };
    const rows = await pages(`${host}/${m.id}/comments`,
      { fields: "id,text,username,timestamp,replies.limit(50){id,text,username,timestamp}", limit: "50", access_token: token }, COMMENT_PAGES);
    for (const c of rows) {
      const replies = c.replies?.data ?? [];
      comments.push(toRecord(c, post, replies.some((r) => isMine(r, me))));
      const mineAt = replies.filter((r) => isMine(r, me)).map((r) => Date.parse(r.timestamp));
      for (const r of replies) comments.push(toRecord(r, post, mineAt.some((t) => t > Date.parse(r.timestamp)), c.text));
    }
  }
  return {
    comments: comments.filter((c) => !isMine(c, me)),
    counted: media.reduce((a, m) => a + Number(m.comments_count), 0),
    fetched: comments.length,
  };
}

const isMine = (c, me) => !!me && c.username === me;
const titleOf = (caption) => (caption ?? "").split("\n").map((l) => l.trim()).find(Boolean)?.slice(0, 60) ?? "（説明文なし）";
const toRecord = (c, post, replied, parentText) => ({
  id: c.id, text: c.text ?? "", username: c.username ?? "", at: c.timestamp, post: post.title, permalink: post.permalink, replied,
  ...(parentText ? { parentText: parentText.slice(0, 60) } : {}),
});

/**
 * 対応が要りそうなコメントを言葉で見分ける。迷う言い方は「要対応」側に倒す。
 * 見分けられなかったものも通知には「その他」として全文出るので、見落としにはならない。
 */
const RULES = [
  ["釣り禁止・立入禁止", /釣り?禁|禁止|立ち?入り?禁|立ち?入れ|入れない|入れません|閉鎖|封鎖|フェンス|柵/],
  ["休業・閉業", /閉業|廃業|閉店|休業|潰れ|つぶれ|営業して(い)?な|やって(い)?な(い|か)/],
  ["誤りの指摘", /間違|違う|違い(ます|ません)|ちが(う|い)|誤り|誤情報|嘘|うそ|ウソ|デマ|噂|うわさ|適当|いい加減|釣れな|釣れません|釣れん|釣れねぇ|聞いたこと(が|も)?な|(に|は|なんて|なんか)い(ない|ません|ねぇ)|存在しな|昔の|何年も前|情報(が|は)?古|古い情報|ばっか|ばかり|じゃな(い|く)|おかしい/],
  ["釣り場の推薦・抜け", /お(すすめ|ススメ|勧め)|オススメ|載って(い)?な|載せ|入って(い)?な|抜けて|追加し|も釣れ|の方が|のほうが/],
  ["質問", /[?？]|教えて|ですか|ますか|でしょうか|どこ|何処/],
];
export function classify(text) {
  const t = (text ?? "").normalize("NFKC");
  return RULES.find(([, re]) => re.test(t))?.[0] ?? null;
}

const jst = (iso) => new Date(Date.parse(iso) + 9 * 3600e3).toISOString().slice(5, 16).replace("-", "/").replace("T", " ");
const oneLine = (s) => s.replace(/\s+/g, " ").trim();

/** 通知の件名と本文。要対応を先に、その他も全文を出す */
export function buildDigest(records) {
  const sorted = [...records].sort((a, b) => Date.parse(a.at) - Date.parse(b.at)).map((r) => ({ ...r, kind: classify(r.text) }));
  const need = sorted.filter((r) => r.kind && !r.replied);
  const rest = sorted.filter((r) => !need.includes(r));
  const item = (r) => [
    `・${r.kind ? `[${r.kind}] ` : ""}${r.replied ? "[返信済み] " : ""}${oneLine(r.text) || "（文字なし）"}`,
    `　${r.username || "名前不明"}・${jst(r.at)}・${r.post}`,
    ...(r.parentText ? [`　返信先のコメント: ${oneLine(r.parentText)}`] : []),
    `　${r.permalink}`,
  ].join("\n");
  const blocks = [];
  if (need.length) blocks.push(`■ 対応が要りそう（${need.length}件）`, ...need.map(item));
  if (rest.length) blocks.push(`■ その他（${rest.length}件）`, ...rest.map(item));
  return { summary: `要対応${need.length}件・全${sorted.length}件`, blocks };
}

/** Discord の1通2000文字に収まるよう、項目の切れ目で分ける */
export function splitBlocks(blocks, max = 1900) {
  const out = [];
  let cur = "";
  for (const b of blocks.map((x) => (x.length > max ? `${x.slice(0, max - 1)}…` : x))) {
    if (cur && cur.length + 1 + b.length > max) { out.push(cur); cur = b; } else cur = cur ? `${cur}\n${b}` : b;
  }
  if (cur) out.push(cur);
  return out;
}
