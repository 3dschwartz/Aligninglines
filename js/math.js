// Homographie (Gauß-Elimination) + Zielgröße
export function homog(d, s) { // löst H mit s = H(d)
  const A = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = d[i], [u, v] = s[i];
    A.push([x, y, 1, 0, 0, 0, -x * u, -y * u, u]);
    A.push([0, 0, 0, x, y, 1, -x * v, -y * v, v]);
  }
  for (let i = 0; i < 8; i++) {
    let m = i;
    for (let r = i + 1; r < 8; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r;
    [A[i], A[m]] = [A[m], A[i]];
    for (let r = 0; r < 8; r++) {
      if (r === i) continue;
      const f = A[r][i] / A[i][i];
      for (let c = i; c < 9; c++) A[r][c] -= f * A[i][c];
    }
  }
  return A.map((r, i) => r[8] / r[i]);
}

export function outSize(pts, asp) {
  const d = (a, b) => Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1]);
  return [(d(0, 1) + d(3, 2)) / 2, (d(0, 3) + d(1, 2)) / 2 * asp];
}
