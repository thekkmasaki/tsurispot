/** リールの成績のまとめ（計算と文面だけ。取得は run.mjs） */
const DAY = 864e5;
const jst = (iso) => new Date(Date.parse(iso) + 9 * 3600e3);
export const jstDate = (iso) => jst(iso).toISOString().slice(0, 10);
/** 朝の枠（am）か夜の枠（pm）か */
export const slotOf = (iso) => (jst(iso).getUTCHours() < 12 ? "am" : "pm");

export function median(values) {
  const v = values.filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (!v.length) return null;
  return v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2;
}

const METRICS = [["views", "再生"], ["reach", "見た人"], ["shares", "シェア"], ["saved", "保存"], ["likes", "いいね"], ["comments", "コメント"], ["watch", "平均視聴秒"]];
/**
 * 投稿から2日たったリールを、直近7日分だけ朝・夜の新しい型・夜の今までの型に分けて中央値を出す。
 * @param {{ reels: any[], tips?: Record<string, string>, followers?: { date: string, count: number }[], now?: number }} input
 * reels: [{ id, at, permalink, likes, comments, views?, reach?, shares?, saved?, watch? }]、tips: 夜のリールの permalink → 台本 slug
 */
export function buildReport({ reels, tips = {}, followers = [], now = Date.now() }) {
  const ripe = reels.filter((r) => now - Date.parse(r.at) >= 2 * DAY && now - Date.parse(r.at) < 9 * DAY);
  const groups = [
    ["朝（釣り場リール）", ripe.filter((r) => slotOf(r.at) === "am")],
    ["夜（釣りの「なぜ」）", ripe.filter((r) => slotOf(r.at) === "pm" && tips[r.permalink])],
    ["夜（釣り場リール）", ripe.filter((r) => slotOf(r.at) === "pm" && !tips[r.permalink])],
  ].filter(([, list]) => list.length);
  const line = (list) => METRICS.map(([k, name]) => [name, median(list.map((r) => r[k]))]).filter(([, v]) => v !== null).map(([n, v]) => `${n} ${Math.round(v * 10) / 10}`).join("・");
  const best = [...ripe].sort((a, b) => (b.views ?? b.likes ?? 0) - (a.views ?? a.likes ?? 0))[0];
  const last = followers.at(-1), week = followers.filter((f) => last && f.date <= new Date(Date.parse(last.date) - 7 * DAY).toISOString().slice(0, 10)).at(-1);
  return [
    "📊 **インスタのリール 1週間の成績**（投稿から2日たった分・1本あたりの中央値）",
    last ? `フォロワー ${last.count}人${week ? `（7日前から ${last.count - week.count >= 0 ? "+" : ""}${last.count - week.count}人）` : "（記録を始めたばかり）"}` : "フォロワー数は読めませんでした",
    ...groups.map(([name, list]) => `■ ${name} ${list.length}本: ${line(list)}`),
    ...(groups.length ? [] : ["対象のリールがありません"]),
    ...(best ? [`いちばん見られた1本: ${tips[best.permalink] ? `台本 ${tips[best.permalink]} ` : ""}${best.permalink}`] : []),
  ].join("\n");
}
