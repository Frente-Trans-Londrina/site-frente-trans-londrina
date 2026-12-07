"use client";
// Abertura da História: cena presa à rolagem. Rolar não desce a página, conduz a fita.
// A fita é TECIDO, não mangueira: faixa chata que torce (afina de lado, mostra o avesso mais escuro), com sombra,
// borda fina e rabo de andorinha na cauda, que tremula sozinho (vivo mesmo com a rolagem parada).
// Roteiro: entra girando → desenha o círculo, que fica → os braços do símbolo trans brotam com mola → pausa com o
// símbolo inteiro → antecipação (encolhe, braços recolhem) → a fita é puxada pela ponta e o desenho desenrola até
// virar o varal → cada letra é presa quando a corda assenta no prendedor dela → data, lead e anos entram.
// Movimento pausado/reduzido: sem cena, o varal já montado.
import { useEffect, useRef } from "react";

type P = { x: number; y: number };
type Cena = {
  W: number; H: number; s: number; w: number;
  ec: P[]; acc: number[]; lenE: number; lenEC: number; // entrada + círculo (pontos a cada ~3px)
  circ: P[]; varal: P[]; // mesmos M pontos: o círculo desenhado e depois o varal
  centro: P; r: number;
  pinos: number[]; // índice no varal mais próximo de cada prendedor
};

// fases, em fração da rolagem da cena
const F = { entra: 0.13, circulo: 0.34, pausa: 0.55, puxa: 0.86 };
const M = 520;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fase = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const easeOutBack = (x: number) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
const easeIn = (x: number) => x * x * x;

function bezier(a: P, b: P, c: P, d: P, n: number): P[] {
  const out: P[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    out.push({ x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x, y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y });
  }
  return out;
}

function comprimentos(pts: P[]) {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return acc;
}

// reamostra uma polilinha em n pontos igualmente espaçados (ou num trecho [a, b] do comprimento)
function reamostrar(pts: P[], n: number, a = 0, b?: number): P[] {
  const acc = comprimentos(pts);
  const fim = b ?? acc[acc.length - 1];
  const out: P[] = [];
  let j = 1;
  for (let i = 0; i < n; i++) {
    const L = a + ((fim - a) * i) / (n - 1);
    while (j < acc.length - 1 && acc[j] < L) j++;
    const t = clamp((L - acc[j - 1]) / Math.max(1e-6, acc[j] - acc[j - 1]));
    out.push({ x: pts[j - 1].x + (pts[j].x - pts[j - 1].x) * t, y: pts[j - 1].y + (pts[j].y - pts[j - 1].y) * t });
  }
  return out;
}

function shade(hex: string, f: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `rgb(${Math.round(((n >> 16) & 255) * f)},${Math.round(((n >> 8) & 255) * f)},${Math.round((n & 255) * f)})`;
}

// Faixa de tecido de 5 listras ao longo de uma polilinha.
// theta(i) = torção no ponto i (cos < 0 = avesso); off(i) = deslocamento lateral (tremular); notch = rabo de andorinha na cauda.
function faixa(ctx: CanvasRenderingContext2D, pts: P[], w: number, cores: string[], tinta: string, theta: (i: number) => number, off: (i: number) => number, notch: boolean) {
  const n = pts.length;
  if (n < 2) return;
  const N: P[] = [], C: P[] = [], h: number[] = [], T: P[] = [], th: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
    T.push({ x: dx / l, y: dy / l });
    N.push({ x: -dy / l, y: dx / l });
    const o = off(i);
    C.push({ x: pts[i].x + N[i].x * o, y: pts[i].y + N[i].y * o });
    th.push(theta(i));
    h.push((w / 2) * Math.cos(th[i]));
  }
  // ponto da listra: fração f em [-1, 1] da largura; na cauda as bordas avançam para trás (rabo de andorinha)
  const at = (i: number, f: number): P => {
    const back = notch && i === 0 ? w * 0.95 * Math.abs(f) : 0;
    return { x: C[i].x + N[i].x * h[i] * f - T[i].x * back, y: C[i].y + N[i].y * h[i] * f - T[i].y * back };
  };
  // sombra projetada (o tecido flutua sobre a página)
  ctx.beginPath();
  for (let i = 0; i < n; i++) { const p = at(i, 1); ctx[i ? "lineTo" : "moveTo"](p.x + 3, p.y + 9); }
  for (let i = n - 1; i >= 0; i--) { const p = at(i, -1); ctx.lineTo(p.x + 3, p.y + 9); }
  ctx.closePath();
  ctx.fillStyle = "rgba(20,23,43,0.16)";
  ctx.fill();
  // listras em trechos curtos: a luz varia com a torção, e o avesso é mais escuro
  const passo = 2;
  for (let i = 0; i < n - 1; i += passo) {
    const j = Math.min(n - 1, i + passo);
    const c = Math.cos(th[i]);
    const luz = (0.72 + 0.28 * Math.abs(c)) * (c < 0 ? 0.85 : 1);
    for (let k = 0; k < 5; k++) {
      const f0 = -1 + (2 * k) / 5, f1 = -1 + (2 * (k + 1)) / 5;
      const a0 = at(i, f0), a1 = at(i, f1), b1 = at(j, f1), b0 = at(j, f0);
      ctx.beginPath();
      ctx.moveTo(a0.x, a0.y); ctx.lineTo(a1.x, a1.y); ctx.lineTo(b1.x, b1.y); ctx.lineTo(b0.x, b0.y); ctx.closePath();
      ctx.fillStyle = shade(cores[k], luz);
      ctx.fill();
      ctx.strokeStyle = ctx.fillStyle; // fecha as frestas de antialias entre os trechos
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  }
  // bordas finas em tinta (a fita aparece em qualquer fundo)
  ctx.strokeStyle = tinta;
  ctx.lineWidth = 1.6;
  ctx.lineJoin = "round";
  for (const f of [1, -1]) {
    ctx.beginPath();
    for (let i = 0; i < n; i++) { const p = at(i, f); ctx[i ? "lineTo" : "moveTo"](p.x, p.y); }
    ctx.stroke();
  }
  const a = at(0, 1), m = at(0, 0), b = at(0, -1), z = at(n - 1, 1), y = at(n - 1, -1);
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(m.x, m.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(z.x, z.y); ctx.lineTo(y.x, y.y); ctx.stroke();
}

function ceder(a: P, b: P, out: P[]) {
  const dx = b.x - a.x;
  const y = Math.max(a.y, b.y) + Math.min(36, Math.max(0, (Math.abs(dx) - 60) * 0.1));
  out.push(...bezier(a, { x: a.x + dx / 3, y }, { x: b.x - dx / 3, y }, b, 24).slice(1));
}

export function AberturaFita({ children }: { children: React.ReactNode }) {
  const stage = useRef<HTMLElement>(null);
  const tela = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const st = stage.current, el = tela.current, cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!st || !el || !cv || !ctx) return;
    const pinta: CanvasRenderingContext2D = ctx; // referência já checada, para as funções internas
    let cena: Cena | null = null;
    let raf = 0;
    const flags = [...el.querySelectorAll<HTMLElement>(".hv-flag")];

    const montar = () => {
      const W = el.clientWidth, H = el.clientHeight;
      const dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const s = Math.min(W, H);
      const w = W < 700 ? 24 : 44;
      // prendedores pela posição de layout (as letras estão escondidas e giradas antes de a fita passar)
      const R = el.getBoundingClientRect();
      const base = flags[0]?.offsetParent?.getBoundingClientRect() ?? R;
      const pins = flags.map((f) => ({ x: base.left - R.left + f.offsetLeft + f.offsetWidth / 2, y: base.top - R.top + f.offsetTop - 26 + 40 * 0.32 }));
      // círculo do símbolo: começa no sudoeste e corre no sentido horário (os braços saem a NE, S e NO)
      const centro = { x: W * (W > H ? 0.6 : 0.5), y: H * 0.5 };
      const r = s * (W > H ? 0.22 : 0.24);
      const a0 = (3 * Math.PI) / 4;
      const S = { x: centro.x + r * Math.cos(a0), y: centro.y + r * Math.sin(a0) };
      const tg = { x: -Math.sin(a0), y: Math.cos(a0) };
      // entrada: vem da direita pelo alto, desce pela esquerda num arco e chega tangente ao círculo
      const entrada = [
        ...bezier({ x: 1.12 * W, y: 0.22 * H }, { x: 0.7 * W, y: -0.08 * H }, { x: 0.08 * W, y: 0.02 * H }, { x: 0.12 * W, y: 0.5 * H }, 80),
        ...bezier({ x: 0.12 * W, y: 0.5 * H }, { x: 0.15 * W, y: 0.98 * H }, { x: S.x - tg.x * s * 0.5, y: S.y - tg.y * s * 0.5 }, S, 80).slice(1),
      ];
      const circulo: P[] = [];
      for (let i = 0; i <= 240; i++) { const a = a0 + (i / 240) * Math.PI * 2.06; circulo.push({ x: centro.x + r * Math.cos(a), y: centro.y + r * Math.sin(a) }); }
      const lenE = comprimentos(entrada).at(-1)!;
      const ec = reamostrar([...entrada, ...circulo.slice(1)], Math.round((lenE + comprimentos(circulo).at(-1)!) / 3));
      const acc = comprimentos(ec);
      const lenEC = acc.at(-1)!;
      // varal: entra pela esquerda (fora da tela), vai e volta pelas fileiras do título e sai pela margem esquerda
      const rows: P[][] = [];
      for (const p of pins) { const row = rows.at(-1); if (row && Math.abs(row.at(-1)!.y - p.y) < 40) row.push(p); else rows.push([p]); }
      rows.forEach((row, k) => { if (k % 2) row.reverse(); });
      const inn = el.querySelector<HTMLElement>(".in")!.getBoundingClientRect();
      const m = Math.min(90, Math.max(12, (inn.left - R.left) * 0.55));
      const v: P[] = [{ x: -0.15 * W, y: rows[0][0].y - 20 }];
      ceder(v[0], rows[0][0], v);
      rows.forEach((row, k) => {
        for (let i = 1; i < row.length; i++) ceder(row[i - 1], row[i], v);
        const a = row.at(-1)!, L = k % 2 ? m : W - m, next = rows[k + 1];
        if (next) {
          const b = next[0];
          v.push(...bezier(a, { x: a.x + (L - a.x) / 0.75, y: a.y + 6 }, { x: b.x + (L - b.x) / 0.75, y: b.y + 6 }, b, 40).slice(1));
        } else {
          v.push(...bezier(a, { x: (a.x + m) / 2, y: a.y + 20 }, { x: m, y: a.y + 50 }, { x: m, y: Math.min(H - 20, a.y + 140) }, 30).slice(1));
          v.push({ x: m, y: H + 80 });
        }
      });
      const varal = reamostrar(v, M);
      const circ = reamostrar(ec, M, lenE, lenEC);
      const d2 = (q: P, p: P) => (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
      const pinos = pins.map((p) => varal.reduce((bi, q, i) => (d2(q, p) < d2(varal[bi], p) ? i : bi), 0));
      cena = { W, H, s, w, ec, acc, lenE, lenEC, circ, varal, centro, r, pinos };
    };

    const cores = () => {
      const cs = getComputedStyle(el);
      const azul = cs.getPropertyValue("--blue").trim() || "#5bcefa";
      const rosa = cs.getPropertyValue("--pink").trim() || "#f5a9b8";
      return { listras: [azul, rosa, "#ffffff", rosa, azul], tinta: cs.getPropertyValue("--ink").trim() || "#14172b" };
    };

    let T = 0, V = 0, ultimo = performance.now();
    const frame = (agora: number) => {
      raf = requestAnimationFrame(frame);
      if (!cena) return;
      const c = cena;
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      const tempo = agora / 1000;
      const parado = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
      let alvo = 1;
      if (!parado) {
        const R = st.getBoundingClientRect();
        alvo = clamp(-R.top / Math.max(1, R.height - innerHeight));
        V += (70 * (alvo - T) - 14 * V) * dt; // mola: a fita persegue a rolagem e assenta com folga
        T += V * dt;
      } else { T = 1; V = 0; }
      const t = clamp(T);
      el.dataset.t = alvo > 0.012 ? "on" : "";
      const { listras, tinta } = cores();
      ctx.clearRect(0, 0, c.W, c.H);
      const vivo = parado ? 0 : tempo; // pausado: sem tremular

      // antecipação antes do puxão: o desenho encolhe um pouco e os braços recolhem
      const ant = Math.sin(Math.PI * fase(t, F.pausa - 0.02, F.pausa + 0.06));
      const enc = (p: P) => ({ x: c.centro.x + (p.x - c.centro.x) * (1 + 0.05 * ant), y: c.centro.y + (p.y - c.centro.y) * (1 - 0.09 * ant) });

      if (t < F.pausa + 0.06) {
        // ---------- 1–2. entra girando e desenha o círculo, que fica ----------
        bracos(t);
        const fita = c.s * 1.05;
        const head = t < F.entra ? fase(t, 0, F.entra) * c.lenE : c.lenE + fase(t, F.entra, F.circulo) * (c.lenEC - c.lenE);
        const tail = Math.min(Math.max(0, head - fita), c.lenE);
        const pts = c.ec.filter((_, i) => c.acc[i] >= tail && c.acc[i] <= head).map(enc);
        const n = pts.length;
        const voo = 1 - fase(t, F.entra * 0.7, F.circulo); // torção forte no voo, quase nenhuma no desenho que fica
        faixa(ctx, pts, c.w, listras, tinta,
          (i) => {
            const lider = clamp((i - n * 0.8) / (n * 0.2)); // a ponta que lidera continua girando
            return (0.15 + 1.6 * voo + 1.0 * lider) * Math.sin(i * 0.05 - vivo * 2.4 - t * 30);
          },
          (i) => { const k = clamp(1 - i / Math.max(1, Math.min(n * 0.2, 30))); return k * k * (2.5 + 8 * voo) * Math.sin(vivo * 8 - i * 0.35); }, // só a pontinha da cauda tremula; quase nada com a forma pronta
          true);
        flags.forEach((f) => f.classList.remove("on"));
      } else {
        // ---------- 5. puxão: o círculo desenrola até virar o varal (o começo, puxado, vai primeiro) ----------
        const u = fase(t, F.pausa + 0.06, F.puxa);
        const D = 0.9;
        const local = (i: number) => clamp(u * (1 + D) - (D * i) / (M - 1));
        const pts = c.circ.map((q, i) => {
          const k = easeOutBack(easeInOut(local(i)));
          return { x: q.x + (c.varal[i].x - q.x) * k, y: q.y + (c.varal[i].y - q.y) * k };
        });
        faixa(ctx, pts, c.w, listras, tinta,
          (i) => (1 - local(i)) * 1.3 * Math.sin(i * 0.06 - vivo * 2.4),
          (i) => { const k = clamp(1 - i / 40); return (1 - local(i)) * k * k * 10 * Math.sin(vivo * 8 - i * 0.35); },
          true);
        flags.forEach((f, j) => f.classList.toggle("on", local(c.pinos[j]) > 0.97));
      }
      el.classList.toggle("fim", t > F.puxa + 0.04);

      // ---------- 3. braços do símbolo trans: brotam com mola, recolhem antes do puxão ----------
      function bracos(tt: number) {
        const recolhe = 1 - easeIn(fase(tt, F.pausa - 0.03, F.pausa + 0.03));
        const L = c.r * 0.9, farpa = c.r * 0.42, barra = c.r * 0.36, wb = c.w * 0.62;
        // tira de tecido numa polilinha, crescendo a partir de um ponto de origem (escala g em volta dele)
        const tira = (pts: P[], origem: P, g: number) => {
          if (g <= 0.01) return;
          const q = pts.map((p) => enc({ x: origem.x + (p.x - origem.x) * g, y: origem.y + (p.y - origem.y) * g }));
          faixa(pinta, reamostrar(q, 8 * pts.length), wb, listras, tinta, () => 0, () => 0, false);
        };
        const cresce = (k: number) => easeOutBack(fase(tt, F.circulo + k * 0.025, F.circulo + k * 0.025 + 0.06)) * recolhe;
        const braco = (ang: number, k: number, ponta: boolean, cruz: boolean) => {
          const d = { x: Math.cos(ang), y: Math.sin(ang) };
          const a = { x: c.centro.x + d.x * c.r, y: c.centro.y + d.y * c.r };
          const b = { x: c.centro.x + d.x * (c.r + L), y: c.centro.y + d.y * (c.r + L) };
          tira([a, b], a, cresce(k));
          if (cruz) { // barra inteira, perpendicular a 55% do braço, abre do centro para os lados
            const mm = { x: c.centro.x + d.x * (c.r + L * 0.55), y: c.centro.y + d.y * (c.r + L * 0.55) };
            const nn = { x: -d.y, y: d.x };
            tira([{ x: mm.x - nn.x * barra, y: mm.y - nn.y * barra }, { x: mm.x + nn.x * barra, y: mm.y + nn.y * barra }], mm, cresce(k + 1.4));
          }
          if (ponta) { // seta: uma fita dobrada em V, abrindo a partir da ponta
            const f = (sg: number) => { const aa = ang + Math.PI + sg * 0.75; return { x: b.x + Math.cos(aa) * farpa, y: b.y + Math.sin(aa) * farpa }; };
            tira([f(1), b, f(-1)], b, cresce(k + 1.8));
          }
        };
        braco(-Math.PI / 4, 0, true, false); // nordeste: seta
        braco(Math.PI / 2, 1, false, true); // sul: cruz
        braco((-3 * Math.PI) / 4, 2, true, true); // noroeste: seta com barra
      }
    };

    montar();
    raf = requestAnimationFrame(frame);
    let rr = 0;
    const remontar = () => { cancelAnimationFrame(rr); rr = requestAnimationFrame(montar); };
    document.fonts?.ready.then(remontar);
    const ro = new ResizeObserver(remontar);
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(rr); };
  }, []);

  return (
    <section ref={stage} className="hv-stage">
      <div ref={tela} className="hv-tela">
        <canvas ref={canvas} className="hv-danca" aria-hidden="true" />
        {children}
        <p className="hv-hint" aria-hidden="true">role devagar <span>↓</span></p>
      </div>
    </section>
  );
}
