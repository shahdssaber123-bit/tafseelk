#!/usr/bin/env python3
"""Asset helpers for the Tafseelk redesign: per-colour recolours and rail cutouts."""
import numpy as np
from PIL import Image, ImageFilter
import colorsys, sys, os


def hex2rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def rgb2hsv_arr(arr):
    # arr: HxWx3 float 0..1 -> H,S,V arrays
    mx = arr.max(2); mn = arr.min(2)
    d = mx - mn
    H = np.zeros_like(mx)
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    m = (d > 1e-6)
    idx = m & (mx == r)
    H[idx] = ((g[idx] - b[idx]) / d[idx]) % 6
    idx = m & (mx == g)
    H[idx] = ((b[idx] - r[idx]) / d[idx]) + 2
    idx = m & (mx == b)
    H[idx] = ((r[idx] - g[idx]) / d[idx]) + 4
    H = H / 6.0
    S = np.where(mx > 1e-6, d / np.maximum(mx, 1e-6), 0)
    return H, S, mx


def hsv2rgb_arr(H, S, V):
    i = np.floor(H * 6.0)
    f = H * 6.0 - i
    p = V * (1 - S); q = V * (1 - f * S); t = V * (1 - (1 - f) * S)
    i = (i.astype(int) % 6)
    out = np.zeros(H.shape + (3,), dtype=np.float32)
    for k, (rv, gv, bv) in enumerate([(V, t, p), (q, V, p), (p, V, t), (p, q, V), (t, p, V), (V, p, q)]):
        sel = (i == k)
        out[sel] = np.stack([rv[sel], gv[sel], bv[sel]], axis=1)
    return out


def recolour(path, hexcolor, out_path, protect_sat=0.34):
    """Re-map the solid fabric of a garment photo onto another colourway,
    keeping shading, folds, gold embroidery and the studio background."""
    im = Image.open(path).convert('RGB')
    arr = np.asarray(im).astype(np.float32) / 255.0
    H, S, V = rgb2hsv_arr(arr)
    L = arr @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
    # fabric = anything clearly darker than the studio background, not a strong accent colour
    fabric = (L < 0.86) & (S < protect_sat)
    if fabric.sum() < 500:
        fabric = (L < 0.93) & (S < protect_sat)
    tr, tg, tb = hex2rgb(hexcolor)
    th, ts, tv = colorsys.rgb_to_hsv(tr, tg, tb)
    lo = np.percentile(L[fabric], 3)
    hi = np.percentile(L[fabric], 97)
    t = np.clip((L - lo) / max(hi - lo, 1e-4), 0, 1)
    # tone range around the target colour's own brightness
    v_hi = tv
    v_lo = tv * (0.42 if tv > 0.28 else 0.5)
    newV = v_lo + t * (v_hi - v_lo)
    newH = np.full_like(H, th)
    newS = np.clip(ts * (0.75 + 0.35 * (1 - t)), 0, 1)
    rgb = hsv2rgb_arr(newH, newS, newV)
    # feather the mask so edges stay soft
    m = Image.fromarray((fabric * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6))
    m = np.asarray(m).astype(np.float32) / 255.0
    m = np.clip(m * 1.25, 0, 1)[..., None]
    out = arr * (1 - m) + rgb * m
    Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8)).save(out_path, quality=86, method=5)
    return out_path


def cutout(path, out_path, tol_lo=0.055, tol_hi=0.135):
    """Make the studio background transparent so the garment can hang on the rail."""
    im = Image.open(path).convert('RGB')
    arr = np.asarray(im).astype(np.float32) / 255.0
    h, w, _ = arr.shape
    # background estimate from the four corners
    k = max(4, min(h, w) // 40)
    corners = np.concatenate([arr[:k, :k].reshape(-1, 3), arr[:k, -k:].reshape(-1, 3),
                              arr[-k:, :k].reshape(-1, 3), arr[-k:, -k:].reshape(-1, 3)])
    bg = np.median(corners, axis=0)
    dist = np.sqrt(((arr - bg) ** 2).sum(2))
    alpha = np.clip((dist - tol_lo) / (tol_hi - tol_lo), 0, 1)
    # ignore faint paper texture noise in the background
    a = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    alpha = np.asarray(a).astype(np.float32) / 255.0
    rgba = np.dstack([arr, alpha])
    Image.fromarray((np.clip(rgba, 0, 1) * 255).astype(np.uint8)).save(out_path)
    return out_path


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'test':
        os.makedirs('/tmp/t', exist_ok=True)
        recolour('img/ab-01-1.webp', '#CBB79B', '/tmp/t/ab-beige.webp')
        recolour('img/ab-01-1.webp', '#1B2438', '/tmp/t/ab-navy.webp')
        recolour('img/ab-21-1.webp', '#CBB79B', '/tmp/t/ab21-beige.webp')
        cutout('img/ab-01-1.webp', '/tmp/t/ab-cut.png')
        cutout('img/tp-03-1.webp', '/tmp/t/tp-cut.png')
        cutout('img/ms-03-1.webp', '/tmp/t/ms-cut.png')
        print('ok')
