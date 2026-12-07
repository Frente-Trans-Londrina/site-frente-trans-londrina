// Ferramentas de curva compartilhadas pela abertura e pela linha do tempo.
export type P = { x: number; y: number };

export function bezier(a: P, b: P, c: P, d: P, n: number): P[] {
  const out: P[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    out.push({ x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x, y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y });
  }
  return out;
}

export function comprimentos(pts: P[]) {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return acc;
}

// reamostra uma polilinha com pontos a cada `passo` px
export function reamostrar(pts: P[], passo: number): P[] {
  const acc = comprimentos(pts);
  const tot = acc[acc.length - 1];
  const n = Math.max(2, Math.round(tot / passo) + 1);
  const out: P[] = [];
  let j = 1;
  for (let i = 0; i < n; i++) {
    const L = (tot * i) / (n - 1);
    while (j < acc.length - 1 && acc[j] < L) j++;
    const t = Math.min(1, Math.max(0, (L - acc[j - 1]) / Math.max(1e-6, acc[j] - acc[j - 1])));
    out.push({ x: pts[j - 1].x + (pts[j].x - pts[j - 1].x) * t, y: pts[j - 1].y + (pts[j].y - pts[j - 1].y) * t });
  }
  return out;
}

// Alisa a linha (média móvel repetida ≈ gaussiana): nenhuma virada fica em bico, toda curva ganha raio mínimo,
// como a mão faz. `k` = meia janela em pontos; as pontas ficam fixas.
export function alisar(pts: P[], k: number, passes: number): P[] {
  let cur = pts;
  for (let p = 0; p < passes; p++) {
    const out: P[] = [cur[0]];
    for (let i = 1; i < cur.length - 1; i++) {
      const a = Math.max(0, i - k), b = Math.min(cur.length - 1, i + k);
      const w = Math.min(i - a, b - i); // janela simétrica perto das pontas
      let sx = 0, sy = 0;
      for (let j = i - w; j <= i + w; j++) { sx += cur[j].x; sy += cur[j].y; }
      out.push({ x: sx / (2 * w + 1), y: sy / (2 * w + 1) });
    }
    out.push(cur[cur.length - 1]);
    cur = out;
  }
  return cur;
}
