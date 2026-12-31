#!/usr/bin/env python3
"""釣り場のまわりの地形（国土地理院の標高タイル）から、方位ごとの「高さと海の広がり」を取り出す。

出典: 地理院タイル（標高タイル（基盤地図情報数値標高モデル））を加工して作成
      https://maps.gsi.go.jp/development/ichiran.html

- 入力: points.json（[slug, lat, lng] の配列）
- 出力: profiles.json（釣り場ごとの集計値だけ。タイルそのものは残さない）
- タイルは tiles/ に保存し、あるものは取り直さない。1秒あたり約5枚までに抑える。
- 標高の無い画素（無効値）を水面とみなす。小さな水たまり（約0.3km2未満）は海に数えない。

使い方: python3 terrain_profile.py points.json profiles.json tiles/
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
Z_FAR = 9  # 1画素 約250m。沖の広がりを見るため
R_NEAR = 7000  # m
R_FAR = 60000
R_FETCH_TILES = 9000
N_DIR = 36
EDGES = [0, 60, 120, 200, 300, 450, 700, 1000, 1500, 2000, 3000, 5000, 7000]
STEP = 25
MIN_SEA_PX = 300
MIN_INTERVAL = 0.2  # 秒/枚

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
    for _, lat, lng in points:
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
            big = np.flatnonzero(size >= (MIN_SEA_PX if z == Z else 5))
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


def main():
    points = json.load(open(sys.argv[1]))
    root = sys.argv[3]
    os.makedirs(root, exist_ok=True)
    need = sorted(tiles_for(points, Z, R_FETCH_TILES) | tiles_for(points, Z_FAR, R_FAR))
    with cf.ThreadPoolExecutor(4) as ex:
        res = list(ex.map(lambda t: fetch(*t, root), need))
    print("tiles", len(need), {k: res.count(k) for k in set(res)}, flush=True)

    az = np.radians(np.arange(N_DIR) * 360 / N_DIR)
    ux, uy = np.sin(az), -np.cos(az)
    dist = np.arange(STEP / 2, R_NEAR, STEP)
    bins = np.searchsorted(EDGES, dist, side="right") - 1
    far = np.arange(R_NEAR, R_FAR, 200.0)
    out = {}
    order = sorted(points, key=lambda p: tuple(int(v) for v in tile_xy(p[1], p[2], Z)))
    for slug, lat, lng in order:
        h, sea, px, py = mosaic(lat, lng, Z, R_NEAR, root)
        mpp = m_per_px(lat, Z)
        ns = nearest(sea, px, py, mpp, 8000)
        nl = nearest(~sea, px, py, mpp, 8000)
        rec = {"sea": ns and ns[:2], "land": nl and nl[:2]}
        if ns:
            # 計算の起点は、釣り場から一番近い水際の海
            ox, oy = ns[2], ns[3]
            jj = np.clip((oy + np.outer(uy, dist) / mpp).astype(int), 0, h.shape[0] - 1)
            ii = np.clip((ox + np.outer(ux, dist) / mpp).astype(int), 0, h.shape[1] - 1)
            hh = np.nan_to_num(h[jj, ii], nan=0.0)
            ss = sea[jj, ii]
            top, water = [], []
            for b in range(len(EDGES) - 1):
                m = bins == b
                top.append(np.round(hh[:, m].max(axis=1)).astype(int).tolist())
                water.append(np.round(ss[:, m].mean(axis=1) * 9).astype(int).tolist())
            fh, fsea, fx, fy = mosaic(lat, lng, Z_FAR, R_FAR, root)
            fm = m_per_px(lat, Z_FAR)
            fj = np.clip((fy + np.outer(uy, far) / fm).astype(int), 0, fh.shape[0] - 1)
            fi = np.clip((fx + np.outer(ux, far) / fm).astype(int), 0, fh.shape[1] - 1)
            land = ~fsea[fj, fi]
            first = np.where(land.any(axis=1), far[land.argmax(axis=1)], R_FAR)
            rec["top"] = [list(r) for r in zip(*top)]  # [方位][距離帯] その帯の最高標高(m)
            rec["water"] = ["".join(map(str, r)) for r in zip(*water)]  # [方位] 距離帯ごとの海の割合 0-9
            rec["far"] = np.round(first / 1000).astype(int).tolist()  # 7km より先で最初の陸(km)
        out[slug] = rec
    json.dump({"edges": EDGES, "spots": out}, open(sys.argv[2], "w"), separators=(",", ":"))
    print("spots", len(out), flush=True)


if __name__ == "__main__":
    main()
