#!/usr/bin/env node
/**
 * 台本（tips.mjs）→ リール動画・表紙画像・投稿文
 *   node scripts/sns/tip-reel/render.mjs <slug> <outDir> [bgm.mp3] [開始秒]
 * 1コマずつ SVG に描き、ffmpeg（librsvg 入り。Ubuntu の apt 版でよい）で動画にする。ブラウザは使わない。
 */
import { execFile } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import vm from "vm";
import { fileURLToPath } from "url";
import { promisify } from "util";
import { frame } from "./draw.mjs";
import { findTip } from "./tips.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../../..");
const run = promisify(execFile);
export const FPS = 30;

/** 投稿文。ハッシュタグは5個まで（Instagram の上限。2025-12〜） */
export function captions(tip) {
  const credits = tip.credits?.length ? `\n\n📷 写真\n${tip.credits.map((c) => `・${c}`).join("\n")}` : "";
  return {
    instagram: `${tip.caption}\n\n📍 釣り場さがしは、プロフィールのリンクから「ツリスポ」へ${credits}\n\n${tip.tags.slice(0, 5).join(" ")}`,
    threads: `${tip.caption}${credits}`.slice(0, 500),
    x: `${tip.hook.join("\n")}\n\n→ ${tip.take.join("、")}\n\n${tip.tags.slice(0, 2).join(" ")}`,
    xCredits: credits.trim(),
  };
}

export async function renderTip(tip, outDir, { bgm = "", offset = 0 } = {}) {
  fs.mkdirSync(outDir, { recursive: true });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tip-reel-"));
  try {
    // 写真は台本にあるものだけ。さかなっちは今のリールと同じ mascot.js を使う
    const img = {};
    for (const it of tip.items ?? []) if (it.photo) img[it.photo] = `data:image/jpeg;base64,${fs.readFileSync(path.join(root, "public/images/fish", it.photo)).toString("base64")}`;
    const ctx = vm.createContext({});
    vm.runInContext(fs.readFileSync(path.join(root, "scripts/sns/ranking-reel/mascot.js"), "utf8") + "\nthis.draw=sakanacchi;", ctx);
    const inner = (svg) => svg.replace(/^<svg[^>]*>|<\/svg>$/g, "");
    const mascot = inner(ctx.draw("wink", { cap: true })), mascotWow = inner(ctx.draw("wow", { point: true }));
    const total = Math.round(tip.dur * FPS), jobs = Math.max(1, Math.min(8, os.cpus().length)), size = Math.ceil(total / jobs);
    // 時間で区切って並行に作り、最後につなぐ
    const parts = await Promise.all(Array.from({ length: Math.ceil(total / size) }, async (_, j) => {
      const sub = path.join(dir, `p${j}`);
      fs.mkdirSync(sub);
      const from = j * size, n = Math.min(size, total - from);
      for (let i = 0; i < n; i++) fs.writeFileSync(path.join(sub, `${String(i).padStart(4, "0")}.svg`), frame(tip, (from + i) / FPS, { img, mascot, mascotWow }));
      const out = path.join(dir, `p${j}.mp4`);
      await run("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(sub, "%04d.svg"), "-threads", "2",
        "-vf", "scale=1080:1920,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-profile:v", "high", out]);
      return out;
    }));
    const list = path.join(dir, "list.txt");
    fs.writeFileSync(list, parts.map((p) => `file '${p}'`).join("\n"));
    const audio = bgm && fs.existsSync(bgm) ? ["-stream_loop", "-1", "-ss", String(offset), "-i", bgm] : ["-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo"];
    const video = path.join(outDir, "reel.mp4"), poster = path.join(outDir, "post.png");
    await run("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, ...audio, "-t", String(tip.dur),
      "-af", `afade=t=in:d=0.5,afade=t=out:st=${tip.dur - 1}:d=1,volume=0.6`, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-movflags", "+faststart", video]);
    // 表紙・Threads 用の1枚（つかみの文字が大きく出ているところ）
    await run("ffmpeg", ["-y", "-loglevel", "error", "-ss", "2", "-i", video, "-frames:v", "1", poster]);
    const c = captions(tip);
    for (const [k, f] of [["instagram", "caption-instagram.txt"], ["threads", "caption-threads.txt"], ["x", "caption-x.txt"], ["xCredits", "caption-x-credits.txt"]]) fs.writeFileSync(path.join(outDir, f), c[k]);
    return { video, poster };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [slug, outDir, bgm, offset] = process.argv.slice(2);
  const tip = findTip(slug);
  if (!tip || !outDir) { console.error("usage: render.mjs <slug> <outDir> [bgm] [開始秒]"); process.exit(1); }
  await renderTip(tip, path.resolve(outDir), { bgm, offset: Number(offset ?? 0) });
  console.log(`OK ${outDir}/reel.mp4（${tip.dur}秒）`);
}
