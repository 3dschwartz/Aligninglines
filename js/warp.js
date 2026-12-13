// Perspektivische Entzerrung (bilinear) + automatischer Zuschnitt
import { state, $ } from './state.js';
import { homog, outSize } from './math.js';

export function warp(maxSide) {
  const { src, srcData, pts } = state;
  let [W, H] = outSize(pts, parseFloat($('#asp').value));
  const k = Math.min(1, maxSide / Math.max(W, H));
  W = Math.max(2, Math.round(W * k)); H = Math.max(2, Math.round(H * k));
  const h = homog([[0, 0], [W, 0], [W, H], [0, H]], pts);
  const out = new ImageData(W, H), od = out.data, sd = srcData.data, sw = src.width, sh = src.height;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const X = x + .5, Y = y + .5, w = h[6] * X + h[7] * Y + 1;
    const u = (h[0] * X + h[1] * Y + h[2]) / w - .5, v = (h[3] * X + h[4] * Y + h[5]) / w - .5;
    if (u < -.5 || v < -.5 || u > sw - .5 || v > sh - .5) continue;
    const x0 = Math.floor(u), y0 = Math.floor(v), fx = u - x0, fy = v - y0;
    const xa = Math.max(0, x0), xb = Math.min(sw - 1, x0 + 1), ya = Math.max(0, y0), yb = Math.min(sh - 1, y0 + 1);
    const i00 = (ya * sw + xa) * 4, i10 = (ya * sw + xb) * 4, i01 = (yb * sw + xa) * 4, i11 = (yb * sw + xb) * 4, o = (y * W + x) * 4;
    for (let c = 0; c < 4; c++) od[o + c] = (sd[i00 + c] * (1 - fx) + sd[i10 + c] * fx) * (1 - fy) + (sd[i01 + c] * (1 - fx) + sd[i11 + c] * fx) * fy;
  }
  return out;
}

// Größtes Rechteck ohne transparente Randpixel (greedy) -> [l,t,r,b] (r,b exklusiv)
export function autoCrop(im) {
  const W = im.width, H = im.height, a = im.data;
  let l = 0, t = 0, r = W - 1, b = H - 1;
  const bad = (x, y) => a[(y * W + x) * 4 + 3] < 250;
  while (l < r && t < b) {
    let ct = 0, cb = 0, cl = 0, cr = 0;
    for (let x = l; x <= r; x++) { if (bad(x, t)) ct++; if (bad(x, b)) cb++; }
    for (let y = t; y <= b; y++) { if (bad(l, y)) cl++; if (bad(r, y)) cr++; }
    const m = Math.max(ct, cb, cl, cr);
    if (!m) break;
    if (m === ct) t++; else if (m === cb) b--; else if (m === cl) l++; else r--;
  }
  return [l, t, r + 1, b + 1];
}
