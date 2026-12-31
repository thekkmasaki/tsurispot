#!/usr/bin/env python3
"""釣り場ごとに、36方位の「さえぎる地形の高さ角」と「風上に続く海の長さ」を計算する。

出典: 地理院タイル（標高タイル（基盤地図情報数値標高モデル））を加工して作成
      https://maps.gsi.go.jp/development/ichiran.html

地図の点は釣り座そのものではないので、1点では決めない。点から一番近い水際のまわり（半径 r）の
水際をいくつも調べ、方位ごとに「一番風を受ける所」（最小の高さ角・最長の海）と中央値を出す。

- タイルは tiles/ に保存し、あるものは取り直さない。1秒あたり約5枚までに抑える。
- 標高の無い画素（無効値）を水面とみなす。

使い方: python3 terrain_shelter.py points.json shelter.json tiles/
  points.json: [slug, lat, lng, r(m)] の配列
"""
import concurrent.futures as cf
import io
import json
import math
import os
import sys
import threading
import time
import urllib.error
import urllib.request

import numpy as np
from PIL import Image
from scipy import ndimage

URL = "https://cyberjapandata.gsi.go.jp/xyz/dem_png/{z}/{x}/{y}.png"
Z = 12  # 1画素 約31m（北緯35度）
N_DIR = 36
MIN_SEA_PX = 300  # これより小さい無効値のかたまりは海に数えない
MIN_INTERVAL = 0.2  # タイルを取る間隔（秒/枚）
RANGE = 3500  # 読むタイルの範囲(m)
EYE = 3.0  # 釣り座の高さ(m)。これより低い岸壁や堤防は、さえぎる地形に数えない
STEP = 15
D_ANGLE = 2000  # さえぎる地形を探す距離(m)
D_FETCH = 3000
MAX_POINTS = 40


_lock = threading.Lock()
_next = [0.0]


def tile_xy(lat, lng, z):
    n = 2**z
    r = math.radians(lat)
    return (lng + 180) / 360 * n, (1 - math.asinh(math.tan(r)) / math.pi) / 2 * n


def m_per_px(lat, z):
    return 40075016.7 * math.cos(math.radians(lat)) / 2**z / 256


def fetch(z, x, y, root):
    path = os.path.join(root, f"{z}_{x}_{y}.png")
    none = path + ".none"
    if os.path.exists(path) or os.path.exists(none):
        return "cached"
    for attempt in range(5):
        with _lock:
            wait = max(0.0, _next[0] - time.time())
            _next[0] = max(_next[0], time.time()) + MIN_INTERVAL
        time.sleep(wait)
        try:
            req = urllib.request.Request(
                URL.format(z=z, x=x, y=y),
                headers={"User-Agent": "tsurispot-terrain/1.0 (+https://tsurispot.com)"},
            )
            data = urllib.request.urlopen(req, timeout=30).read()
            Image.open(io.BytesIO(data)).verify()
            with open(path + ".tmp", "wb") as f:
                f.write(data)
            os.replace(path + ".tmp", path)
            return "ok"
        except urllib.error.HTTPError as e:
            if e.code == 404:  # 陸の無いタイル
                open(none, "w").close()
                return "none"
            time.sleep(2 * (attempt + 1))
        except Exception:  # noqa: BLE001
            time.sleep(2 * (attempt + 1))
    raise RuntimeError(f"tile {z}/{x}/{y}")


def load(z, x, y, root):
    path = os.path.join(root, f"{z}_{x}_{y}.png")
    if not os.path.exists(path):
        return np.full((256, 256), np.nan, np.float32)
    a = np.asarray(Image.open(path).convert("RGB")).astype(np.int64)
    v = a[..., 0] * 65536 + a[..., 1] * 256 + a[..., 2]
    h = np.where(v < 2**23, v * 0.01, (v - 2**24) * 0.01).astype(np.float32)
    h[v == 2**23] = np.nan
    return h


def tiles_for(points, z, r):
    out = set()
    for _, lat, lng, *_ in points:
        x, y = tile_xy(lat, lng, z)
        d = r / (m_per_px(lat, z) * 256)
        for i in range(int(x - d), int(x + d) + 1):
            for j in range(int(y - d), int(y + d) + 1):
                out.add((z, i, j))
    return out


_mosaic_cache = {}


def mosaic(lat, lng, z, r, root):
    """点を囲むタイルをつないだ標高と、海の判定を返す"""
    x, y = tile_xy(lat, lng, z)
    d = r / (m_per_px(lat, z) * 256)
    x0, x1, y0, y1 = int(x - d), int(x + d), int(y - d), int(y + d)
    key = (z, x0, x1, y0, y1)
    if key not in _mosaic_cache:
        if len(_mosaic_cache) > 40:
            _mosaic_cache.clear()
        h = np.block([[load(z, i, j, root) for i in range(x0, x1 + 1)] for j in range(y0, y1 + 1)])
        lab, n = ndimage.label(np.isnan(h), structure=np.ones((3, 3)))
        sea = np.zeros_like(h, bool)
        if n:
            size = np.bincount(lab.ravel())
            big = np.flatnonzero(size >= MIN_SEA_PX)
            sea = np.isin(lab, big[big > 0])
        _mosaic_cache[key] = (h, sea)
    h, sea = _mosaic_cache[key]
    return h, sea, (x - x0) * 256, (y - y0) * 256


def nearest(mask, px, py, mpp, limit_m):
    """mask が真の一番近い画素までの [距離m, 方位, px, py]"""
    r = int(limit_m / mpp)
    cx, cy = int(px), int(py)
    ya, yb = max(0, cy - r), min(mask.shape[0], cy + r + 1)
    xa, xb = max(0, cx - r), min(mask.shape[1], cx + r + 1)
    ys, xs = np.nonzero(mask[ya:yb, xa:xb])
    if len(ys) == 0:
        return None
    dx, dy = xs + xa + 0.5 - px, ys + ya + 0.5 - py
    k = int(np.argmin(dx * dx + dy * dy))
    dist = math.hypot(dx[k], dy[k]) * mpp
    return [round(dist), round(math.degrees(math.atan2(dx[k], -dy[k])) % 360), xs[k] + xa + 0.5, ys[k] + ya + 0.5]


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
    need = sorted(tiles_for(points, Z, RANGE))
    with cf.ThreadPoolExecutor(4) as ex:
        got = list(ex.map(lambda t: fetch(*t, root), need))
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
