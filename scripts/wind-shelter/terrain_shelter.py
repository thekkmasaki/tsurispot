#!/usr/bin/env python3
"""釣り場ごとに、36方位の「さえぎる地形の高さ角」と「風上に続く海の長さ」を計算する。

出典: 地理院タイル（標高タイル（基盤地図情報数値標高モデル））を加工して作成
      https://maps.gsi.go.jp/development/ichiran.html

地図の点は釣り座そのものではないので、1点では決めない。点から一番近い水際のまわり（半径 r）の
水際をいくつも調べ、方位ごとに「一番風を受ける所」（最小の高さ角・最長の海）と中央値を出す。

使い方: python3 terrain_shelter.py shelter-points.json shelter.json tiles/
  shelter-points.json: [slug, lat, lng, r(m)] の配列
"""
import json
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from terrain_profile import N_DIR, Z, fetch, m_per_px, mosaic, nearest, tile_xy, tiles_for  # noqa: E402

RANGE = 3500  # 読むタイルの範囲(m)
EYE = 3.0  # 釣り座の高さ(m)。これより低い岸壁や堤防は、さえぎる地形に数えない
STEP = 15
D_ANGLE = 2000  # さえぎる地形を探す距離(m)
D_FETCH = 3000
MAX_POINTS = 40


def angles_and_fetch(h, ox, oy, mpp):
    az = np.radians(np.arange(N_DIR) * 360 / N_DIR)
    dist = np.arange(STEP, D_FETCH, STEP, dtype=float)
    jj = np.clip((oy + np.outer(-np.cos(az), dist) / mpp).astype(int), 0, h.shape[0] - 1)
    ii = np.clip((ox + np.outer(np.sin(az), dist) / mpp).astype(int), 0, h.shape[1] - 1)
    hh = np.nan_to_num(h[jj, ii], nan=0.0)
    near = (dist >= 30) & (dist <= D_ANGLE)
    ang = np.degrees(np.arctan2(hh[:, near] - EYE, dist[near])).max(axis=1)
    land = hh >= EYE
    gap = np.where(land.any(axis=1), dist[land.argmax(axis=1)], D_FETCH)
    return np.maximum(ang, 0), gap


def main():
    points = json.load(open(sys.argv[1]))
    root = sys.argv[3]
    os.makedirs(root, exist_ok=True)
    need = sorted(tiles_for([p[:3] for p in points], Z, RANGE))
    got = [fetch(*t, root) for t in need]
    print("tiles", len(need), {k: got.count(k) for k in set(got)}, flush=True)
    out = {}
    for slug, lat, lng, r in sorted(points, key=lambda p: tuple(int(v) for v in tile_xy(p[1], p[2], Z))):
        h, sea, px, py = mosaic(lat, lng, Z, RANGE, root)
        mpp = m_per_px(lat, Z)
        ns = nearest(sea, px, py, mpp, RANGE - 500)
        nl = nearest(~sea, px, py, mpp, RANGE - 500)
        if not ns or not nl:
            out[slug] = {"sea": ns and ns[:2], "land": nl and nl[:2]}
            continue
        # 沖に点があるときは一番近い陸の水際を中心にする
        cx, cy = (ns[2], ns[3]) if ns[0] >= nl[0] else (nl[2], nl[3])
        k = int(math.ceil(r / mpp)) + 1
        y0, y1 = max(1, int(cy) - k), min(h.shape[0] - 1, int(cy) + k + 1)
        x0, x1 = max(1, int(cx) - k), min(h.shape[1] - 1, int(cx) + k + 1)
        s = sea[y0 - 1 : y1 + 1, x0 - 1 : x1 + 1]
        core = s[1:-1, 1:-1]
        shore = core & ~(s[:-2, 1:-1] & s[2:, 1:-1] & s[1:-1, :-2] & s[1:-1, 2:])
        ys, xs = np.nonzero(shore)
        ys, xs = ys + y0 + 0.5, xs + x0 + 0.5
        ok = np.hypot(xs - cx, ys - cy) * mpp <= r
        ys, xs = ys[ok], xs[ok]
        if len(ys) == 0:
            ys, xs = np.array([ns[3]]), np.array([ns[2]])
        if len(ys) > MAX_POINTS:
            pick = np.linspace(0, len(ys) - 1, MAX_POINTS).astype(int)
            ys, xs = ys[pick], xs[pick]
        res = [angles_and_fetch(h, x, y, mpp) for x, y in zip(xs, ys)]
        a = np.array([v[0] for v in res])
        g = np.array([v[1] for v in res])
        out[slug] = {
            "sea": ns[:2],
            "land": nl[:2],
            "n": len(ys),
            "amin": np.round(a.min(axis=0), 1).tolist(),
            "amed": np.round(np.median(a, axis=0), 1).tolist(),
            "gmax": np.round(g.max(axis=0)).astype(int).tolist(),
            "gmed": np.round(np.median(g, axis=0)).astype(int).tolist(),
        }
    json.dump({"spots": out}, open(sys.argv[2], "w"), separators=(",", ":"))
    print("spots", len(out), flush=True)


if __name__ == "__main__":
    main()
