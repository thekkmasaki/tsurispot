#!/usr/bin/env node
/**
 * 声と字幕つきのリールを書き出す。声は先に voice.py で作っておく（voice.wav と timing.json）。
 *   node scripts/sns/fact-reel/render.mjs <slug> <声のフォルダ> <出力.mp4>
 */
import fs from "fs";
import os from "os";
import path from "path";
import vm from "vm";
import { execFile } from "child_process";
import { promisify } from "util";
import { fileURLToPath } from "url";
import { findFact } from "./facts.mjs";
import { frame } from "./draw.mjs";
const run = promisify(execFile), FPS = 30;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
export const VOICE_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "voice");
/** voiceDir を省くと、リポジトリの voice/<slug>.ogg と <slug>.json を使う */
export async function renderFact(f, voiceDir, out) {
  const [voice, timing] = voiceDir ? ["voice.wav", "timing.json"].map((n) => path.join(voiceDir, n)) : ["ogg", "json"].map((e) => path.join(VOICE_DIR, `${f.slug}.${e}`));
  const tm = JSON.parse(fs.readFileSync(timing, "utf8"));
  const ctx = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(root, "scripts/sns/ranking-reel/mascot.js"), "utf8") + "\nthis.draw=sakanacchi;", ctx);
  const mascot = ctx.draw("wink", { cap: true }).replace(/^<svg[^>]*>|<\/svg>$/g, "");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fact-reel-"));
  try {
    const total = Math.round(tm.dur * FPS), jobs = Math.max(1, Math.min(8, os.cpus().length)), size = Math.ceil(total / jobs);
    const parts = await Promise.all(Array.from({ length: Math.ceil(total / size) }, async (_, j) => {
      const sub = path.join(dir, `p${j}`), from = j * size, n = Math.min(size, total - from); fs.mkdirSync(sub);
      for (let i = 0; i < n; i++) fs.writeFileSync(path.join(sub, `${String(i).padStart(4, "0")}.svg`), frame(f, tm, (from + i) / FPS, { mascot }));
      const mp4 = path.join(dir, `p${j}.mp4`);
      await run("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(sub, "%04d.svg"), "-threads", "2", "-vf", "scale=1080:1920,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-profile:v", "high", mp4]);
      return mp4;
    }));
    const l = path.join(dir, "list.txt"); fs.writeFileSync(l, parts.map((p) => `file '${p}'`).join("\n"));
    await run("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", l, "-i", voice, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "44100", "-ac", "2", "-c:a", "aac", "-b:a", "128k", "-t", String(tm.dur), "-movflags", "+faststart", out]);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [slug, voiceDir, out] = process.argv.slice(2), f = findFact(slug);
  if (!f || !out) { console.error("usage: render.mjs <slug> <声のフォルダ> <出力.mp4>"); process.exit(1); }
  await renderFact(f, voiceDir, path.resolve(out)); console.log("OK", out);
}
