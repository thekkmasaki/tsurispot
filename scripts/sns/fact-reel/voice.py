#!/usr/bin/env python3
"""台本（facts.mjs を JSON にしたもの）から声と字幕の時刻を作る。
使い方: voice.py <台本.json> <出力先> <声の名前> <Kokoro のモデル> <声のデータ>
声: Kokoro-82M（Apache-2.0）。jf_alpha は表記の条件なし。jm_kumo は CC BY の朗読音声で学習しているので投稿文に出典を入れる。
"""
import json, os, re, sys
import numpy as np, soundfile as sf, pyopenjtalk
from kokoro_onnx import Kokoro
from misaki import ja

src, out, voice, model, voices = sys.argv[1:6]
fact = json.load(open(src, encoding="utf-8")); os.makedirs(out, exist_ok=True)
tts, g2p = Kokoro(model, voices), ja.JAG2P()
SR, LEAD, GAP = 24000, 0.12, 0.26
kana = lambda s: pyopenjtalk.g2p(s, kana=True)
def weight(s):  # 字幕の長さの目安（読みの文字数。句読点は間のぶん）
    k = kana(s); return max(1, len(re.sub(r"[、。？ャュョァィゥェォ]", "", k)) + 1.6 * len(re.findall(r"[、。？]", s)))
def snap(a, x, lo, hi):  # 字幕の切り替わりを、近くの息つぎ（音の小さい所）に合わせる
    n = 240; e = np.array([np.abs(a[i:i + n]).max() for i in range(0, len(a) - n, n)]); best = None; i = 0
    while i < len(e):
        j = i
        while j < len(e) and e[j] < 0.02: j += 1
        if j - i >= 6:
            end = j * n / SR
            if lo < end < hi and abs(end - x) < 0.7 and (best is None or abs(end - x) < abs(best - x)): best = end
        i = max(j, i + 1)
    return x if best is None else best
def trim(a):
    on = np.where(np.abs(a) > 0.012)[0]; return a[max(0, on[0] - 480): on[-1] + 1200] if len(on) else a
audio, t, lines = [np.zeros(int(SR * LEAD))], LEAD, []
def speak(text):
    ph = g2p(text); ph = ph[0] if isinstance(ph, (tuple, list)) else ph
    a, sr = tts.create(re.sub(r"ɕi ta(?=[.,]|$)", "ɕita", ph), voice=voice, speed=float(fact.get("speed", 1.0)), is_phonemes=True)
    assert sr == SR; return trim(np.asarray(a))
for l in fact["lines"]:  # 1文ずつ声にするので、文の切れ目は字幕と必ず合う
    says = [x + "。" for x in l["say"].split("。") if x]; groups, g = [], []
    for part in l["sub"].split("/"):
        g.append(part)
        if part[-1] in "。？": groups.append(g); g = []
    assert not g and len(says) == len(groups), l["sub"]
    subs, start = [], t
    for k, (say, parts) in enumerate(zip(says, groups)):
        a = speak(say); d = len(a) / SR; w = [weight(p) for p in parts]; cut, prev = [0.0], 0.0
        for i in range(1, len(parts)):
            x = prev + (d - prev) * w[i - 1] / sum(w[i - 1:])
            prev = snap(a, x, prev + 0.4, d - 0.3) if parts[i - 1][-1] in "、" else x
            cut.append(prev)
        cut.append(d); subs += [[round(t + cut[i], 2), round(t + cut[i + 1], 2), p] for i, p in enumerate(parts)]
        gap = GAP if k == len(says) - 1 else 0.16
        audio += [a, np.zeros(int(SR * gap))]; t += d + gap
    lines.append({"show": l["show"], "from": round(start, 2), "to": round(t, 2), "subs": subs, "kana": kana(l["say"])})
audio.append(np.zeros(int(SR * 1.2))); a = np.concatenate(audio); a = a / max(1e-6, np.abs(a).max()) * 0.9
sf.write(os.path.join(out, "voice.wav"), a, SR)
json.dump({"voice": voice, "dur": round(len(a) / SR, 2), "lines": lines}, open(os.path.join(out, "timing.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(fact["slug"], voice, round(len(a) / SR, 1), "秒"); [print(" ", x["kana"]) for x in lines]
