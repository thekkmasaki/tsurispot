#!/usr/bin/env python3
"""terrain_shelter.py の計算結果から、16方位の符号（s / l / o）を作る。

使い方: python3 build_exposure.py points.json shelter.json ../../src/lib/data/spot-wind-exposure.json
"""
import json
import sys

SHELTER_ANGLE = 5.0  # 度。高さの約11倍の距離までを風下とみなすのと同じ
SHELTER_GAP = 600  # m。風上の岸までの海がこれより長ければ、さえぎられるとは言わない
OPEN_GAP = 1000  # m。風上に海がこれ以上続けば、まともに受けるとみなす
WORST_ANGLE = 1.0  # 度。一番風を受ける水際でも、これだけの高さがあること
WORST_ANGLE_WIDE = 4.0  # 地図の点が水際から離れていて、広く調べた釣り場


def exposure(rec, wide):
    out = ""
    for k in range(16):
        # 方位の中心と、両側10度
        idx = [round((k * 22.5 + x) / 10) % 36 for x in (-10, 0, 10)]
        angle = min(rec["amed"][i] for i in idx)
        gap = max(rec["gmed"][i] for i in idx)
        worst = min(rec["amin"][i] for i in idx)
        if angle >= SHELTER_ANGLE and gap <= SHELTER_GAP and worst >= (WORST_ANGLE_WIDE if wide else WORST_ANGLE):
            out += "s"
        else:
            out += "o" if gap >= OPEN_GAP else "l"
    return out


def main():
    points = json.load(open(sys.argv[1]))
    shelter = json.load(open(sys.argv[2]))["spots"]
    spots = {}
    for slug, lat, lng, r in sorted(points):
        rec = shelter.get(slug, {})
        if "amed" in rec:
            spots[slug] = [lat, lng, exposure(rec, r > 300)]
    head = '{"source":"地理院タイル（標高タイル（基盤地図情報数値標高モデル））を加工して作成","spots":{\n'
    body = ",\n".join(f"{json.dumps(k)}:{json.dumps(v, separators=(',', ':'))}" for k, v in spots.items())
    open(sys.argv[3], "w").write(head + body + "\n}}\n")
    print(len(spots))


if __name__ == "__main__":
    main()
