/**
 * 意外な事実ショートの、YouTube に出す順番・題名・説明・タグ・公開日時。
 * 本文と出典は facts.mjs から作る（同じことを2か所に書かない）。
 */
import { findFact } from "./facts.mjs";

export const START = "2027-01-02"; // 1本目の公開日（JST）。1日1本
export const PUBLISH_TIME = "20:00"; // JST

export const PLAN = [
  ["seabass-female", "川で釣れるシーバス、9割はオス？メス？ #シーバス #Shorts"],
  ["squid-eye", "アオリイカの視力、いくつだと思う？ #エギング #Shorts"],
  ["flounder-sex", "そのオスのヒラメ、元はメスかもしれない #ヒラメ #Shorts"],
  ["greenling-clone", "父親の遺伝子を捨てる魚が、北海道にいる #アイナメ #Shorts"],
  ["yellowtail-trip", "このブリ、1年でどこまで行った？ #ブリ #Shorts"],
  ["squid-cold", "アオリイカの命の境目は、水温何度？ #エギング #Shorts"],
  ["mackerel-cross", "日本海で放したサゴシ、見つかった海は…？ #サワラ #Shorts"],
  ["seabass-still", "シーバスは、1日の何割泳いでいる？ #シーバス #Shorts"],
  ["seabream-learn", "一度釣られたマダイは、仕掛けを覚える？ #マダイ #Shorts"],
  ["greenling-dad", "卵を守るアイナメのパパ、実は他人の子も #アイナメ #Shorts"],
  ["flounder-rise", "ヒラメが底から浮くのは、何時ごろ？ #ヒラメ #Shorts"],
  ["squid-color", "アオリイカは、底の色に体の色を合わせる #エギング #Shorts"],
  ["ariake-bass", "有明海のシーバス、よその海と何が違う？ #シーバス #Shorts"],
  ["rockfish-home", "メバルを70m離れた所に放したら、どうなる？ #メバル #Shorts"],
];

/** 公開日時（ISO 8601）。i は 0 始まり */
export function publishAt(i, start = START) {
  const d = new Date(`${start}T${PUBLISH_TIME}:00+09:00`);
  if (Number.isNaN(d.getTime())) throw new Error(`日付が読めません: ${start}`);
  return new Date(d.getTime() + i * 86400e3).toISOString();
}

/** @returns {{ no: number, slug: string, title: string, description: string, tags: string[], publishAt: string }[]} */
export function youtubePlan(start = START) {
  return PLAN.map(([slug, title], i) => {
    const f = findFact(slug);
    if (!f) throw new Error(`台本がありません: ${slug}`);
    const spots = f.list.spots.map(([name, note]) => `・${name}（${note.replace(/　/g, "、")}）`).join("\n");
    const description = `${f.caption.trim()}

▼動画に出た釣り場
${spots}

▼出典
${[f.credit, f.credit2].filter(Boolean).join(" / ")}
${f.sources.join("\n")}

釣り場さがしは「ツリスポ」で検索。
https://tsurispot.com

※声は合成音声です。

${f.tags.slice(0, 3).join(" ")} #釣り #Shorts`;
    const tags = [...new Set([...f.tags.map((t) => t.replace(/^#/, "")), f.fish, `${f.fish}釣り`, "釣り", "海釣り", "釣り豆知識"])];
    return { no: i + 1, slug, title, description, tags, publishAt: publishAt(i, start) };
  });
}
