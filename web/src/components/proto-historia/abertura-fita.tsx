"use client";
// Abertura da História: cena presa à rolagem. Rolar não desce a página, conduz a fita.
// A fita é um traço líquido de caneta com as listras da bandeira (azul, rosa 3/5, branco 1/5): espessura que
// respira, cauda que afina em ponta, encontros que se fundem (traço contínuo de pontas redondas: o braço nasce do círculo
// como tinta, sem emenda) e um rastro de fumaça que a ponta deixa ao passar.
// A cena começa escura; quando o símbolo fecha, a luz nasce de dentro do círculo e toma a tela (íris).
// Roteiro (um traço só, sem levantar a caneta): a fita já está na tela, enrolada num canto e respirando →
// sobe, dá uma volta pelo meio → contorna o círculo → desenha os braços do símbolo trans com laçadas redondas
// (seta, cruz, seta com cruz) → pausa com o símbolo inteiro → floreio para a esquerda; o símbolo evapora em
// fumaça → a mesma caneta estende o varal e cada letra é presa quando a fita passa no prendedor dela.
// Movimento pausado/reduzido: sem cena, o varal já montado.
import { useEffect, useRef } from "react";
import { alisar, bezier, comprimentos, reamostrar, type P } from "./curva";
type Cena = {
  W: number; H: number; base: number;
  pts: P[]; acc: number[]; // traço inteiro, reamostrado a cada ~3px
  Lrest: number; Lcirc: number; Lsym: number; Lvar: number; Ltot: number;
  pinos: number[]; // comprimento do traço em que cada prendedor é alcançado
  centro: P; r: number;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fase = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const suave = (x: number) => x * x * (3 - 2 * x);

// Catmull-Rom centrípeta: curva redonda, "à mão", que passa por todos os pontos sem laçadas falsas
function spline(c: P[], por = 18): P[] {
  const out: P[] = [c[0]];
  const pts = [c[0], ...c, c[c.length - 1]];
  const tj = (a: P, b: P) => Math.sqrt(Math.hypot(b.x - a.x, b.y - a.y)) || 1e-4;
  for (let i = 1; i < pts.length - 2; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1], pts[i], pts[i + 1], pts[i + 2]];
    const t1 = tj(p0, p1), t2 = t1 + tj(p1, p2), t3 = t2 + tj(p2, p3);
    for (let k = 1; k <= por; k++) {
      const t = t1 + ((t2 - t1) * k) / por;
      const L = (a: P, b: P, ta: number, tb: number) => ({ x: ((tb - t) * a.x + (t - ta) * b.x) / (tb - ta), y: ((tb - t) * a.y + (t - ta) * b.y) / (tb - ta) });
      const A1 = L(p0, p1, 0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
      const B1 = L(A1, A2, 0, t2), B2 = L(A2, A3, t1, t3);
      out.push(L(B1, B2, t1, t2));
    }
  }
  return out;
}

function ceder(a: P, b: P, out: P[]) {
  const dx = b.x - a.x;
  const y = Math.max(a.y, b.y) + Math.min(36, Math.max(0, (Math.abs(dx) - 60) * 0.1));
  out.push(...bezier(a, { x: a.x + dx / 3, y }, { x: b.x - dx / 3, y }, b, 24).slice(1));
}

// traço de caneta: sombra, azul, rosa (3/5) e branco (1/5). Cada cor é UM caminho contínuo (sem emendas visíveis);
// só a cauda, que afina até virar ponta, é desenhada em trechos de largura decrescente.
function tracar(x: CanvasRenderingContext2D, pts: P[], larg: number, cor: { azul: string; rosa: string }, cauda = 0) {
  if (pts.length < 2) return;
  const passes: [string, number, number][] = [["rgba(20,23,43,0.12)", 1.12, 9], [cor.azul, 1, 0], [cor.rosa, 0.6, 0], ["#ffffff", 0.2, 0]];
  x.lineCap = "round";
  x.lineJoin = "round";
  const c0 = Math.min(pts.length - 1, cauda);
  for (const [c, f, dy] of passes) {
    x.strokeStyle = c;
    const dx = dy ? 3 : 0;
    for (let i = 0; i < c0; i += 3) { // cauda: afina até a ponta
      const k = (i + 1.5) / Math.max(1, c0);
      x.lineWidth = Math.max(0.5, larg * f * (0.2 + 0.8 * k * k * (3 - 2 * k)));
      x.beginPath();
      x.moveTo(pts[i].x + dx, pts[i].y + dy);
      for (let j = i + 1; j <= Math.min(c0, i + 4); j++) x.lineTo(pts[j].x + dx, pts[j].y + dy);
      x.stroke();
    }
    x.lineWidth = larg * f;
    x.beginPath();
    x.moveTo(pts[c0].x + dx, pts[c0].y + dy);
    for (let j = c0 + 1; j < pts.length; j++) x.lineTo(pts[j].x + dx, pts[j].y + dy);
    x.stroke();
  }
}

export function AberturaFita({ children }: { children: React.ReactNode }) {
  const stage = useRef<HTMLElement>(null);
  const tela = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fumaca = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const st = stage.current, el = tela.current, cv = canvas.current, fv = fumaca.current;
    const ctx = cv?.getContext("2d"), fx = fv?.getContext("2d");
    if (!st || !el || !cv || !fv || !ctx || !fx) return;
    let cena: Cena | null = null;
    let raf = 0;
    const flags = [...el.querySelectorAll<HTMLElement>(".hv-flag")];

    const montar = () => {
      const W = el.clientWidth, H = el.clientHeight;
      const dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // fumaça em 1/5 da resolução: esticada na tela, borra sozinha (sem filtro, que custa caro a cada quadro)
      fv.width = Math.round(W / 5); fv.height = Math.round(H / 5);
      fx.setTransform(1 / 5, 0, 0, 1 / 5, 0, 0);
      const s = Math.min(W, H);
      const base = W < 700 ? 18 : 26;
      const R = el.getBoundingClientRect();
      // prendedores pela posição de layout (as letras estão escondidas e giradas antes de a fita passar)
      const ob = flags[0]?.offsetParent?.getBoundingClientRect() ?? R;
      const pins = flags.map((f) => ({ x: ob.left - R.left + f.offsetLeft + f.offsetWidth / 2, y: ob.top - R.top + f.offsetTop - 26 + 40 * 0.32 }));

      // ---- o símbolo, em unidades do raio ----
      const c = { x: W * (W > H ? 0.6 : 0.5), y: H * (W > H ? 0.52 : 0.47) };
      const r = s * (W > H ? 0.19 : 0.2);
      const Q = (x: number, y: number): P => ({ x: c.x + x * r, y: c.y + y * r });
      const pol = (deg: number, d: number) => Q(Math.cos((deg * Math.PI) / 180) * d, Math.sin((deg * Math.PI) / 180) * d);
      const desl = (p: P, deg: number, d: number) => ({ x: p.x + Math.cos((deg * Math.PI) / 180) * d * r, y: p.y + Math.sin((deg * Math.PI) / 180) * d * r });
      const arco = (a: number, b: number) => { const o: P[] = []; for (let g = a; g <= b + 0.01; g += 22.5) o.push(pol(g, 1)); return o; };

      // 1. em repouso: um cachinho no canto de baixo
      const ry = W > H ? 0.88 : 0.7; // no celular, acima da barra de abas
      const rx = W > H ? 1 : 2.2;
      const resto = [
        { x: 0.04 * W * rx, y: (ry + 0.02) * H }, { x: 0.1 * W * rx, y: (ry - 0.04) * H }, { x: 0.17 * W * rx, y: ry * H },
        { x: 0.15 * W * rx, y: (ry + 0.07) * H }, { x: 0.09 * W * rx, y: (ry + 0.04) * H }, { x: 0.11 * W * rx, y: (ry - 0.05) * H },
      ];
      // 2. sobe e dá uma volta pelo meio de onde vai nascer o círculo
      const voo = [{ x: 0.24 * W * rx, y: (ry - 0.14) * H }, Q(-1.7, 1.4), Q(-0.7, 0.75), Q(0.25, 0.6), Q(0.55, 0.0), Q(0.1, -0.5), Q(-0.45, -0.25), Q(-0.6, -0.85)];
      // 3. círculo (a partir do topo, horário) e segue até o nordeste
      const circ = arco(-90, 315);
      // 4. braço nordeste com seta em laçada
      const T1 = pol(-45, 1.95);
      const ne = [pol(-45, 1.45), T1, desl(T1, 97, 0.5), desl(T1, 135, 0.08), desl(T1, 173, 0.5), T1, pol(-45, 1.5), pol(-45, 1.05)];
      // 5. pelo círculo até o sul; braço sul com a cruz em laçada
      // a barra vai e volta pelo centro (ida e volta viram laçadas finas e a barra fica reta)
      const XS = Q(0, 1.52);
      const sul = [...arco(-22.5, 90), Q(0, 1.3), XS, Q(-0.45, 1.52), XS, Q(0.45, 1.52), XS, Q(0, 1.95), Q(0.02, 1.4), Q(0, 1.03)];
      // 6. pelo círculo até o noroeste; braço com cruz e seta
      const T2 = pol(225, 1.95), X = pol(225, 1.5);
      const no = [...arco(112.5, 225), pol(225, 1.3), X, desl(X, 135, 0.45), X, desl(X, 315, 0.45), X, pol(225, 1.7), T2, desl(T2, 7, 0.5), desl(T2, 45, 0.08), desl(T2, 83, 0.5), T2];
      // 7. floreio: uma laçada solta para o alto e a fita vai buscar o começo do varal, à esquerda
      const rows: P[][] = [];
      for (const p of pins) { const row = rows.at(-1); if (row && Math.abs(row.at(-1)!.y - p.y) < 40) row.push(p); else rows.push([p]); }
      rows.forEach((row, k) => { if (k % 2) row.reverse(); });
      const v0 = { x: Math.max(8, rows[0][0].x - 0.14 * W), y: rows[0][0].y + 6 };
      const flor = [desl(T2, 225, 0.7), desl(T2, 250, 1.4), desl(T2, 200, 1.6), desl(T2, 170, 1.0), { x: 0.06 * W, y: rows[0][0].y + 0.2 * H }, { x: 0.02 * W, y: rows[0][0].y + 0.06 * H }, v0];

      const desenho = spline([...resto, ...voo, ...circ, ...ne, ...sul, ...no, ...flor]);
      // 8. o varal: vai e volta pelas fileiras do título e desce pela margem esquerda
      const inn = el.querySelector<HTMLElement>(".in")!.getBoundingClientRect();
      const m = Math.min(90, Math.max(12, (inn.left - R.left) * 0.55));
      const v: P[] = [v0];
      ceder(v0, rows[0][0], v);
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
      // marcos achados no traço ANTES de alisar (o alisado encolhe as pontas das setas e enganaria a busca);
      // o alisado mantém a contagem de pontos, então os índices continuam valendo
      const d1 = reamostrar(desenho, 3);
      const v1 = reamostrar(v, 3).slice(1);
      const cru = [...d1, ...v1];
      const perto = (p: P, de = 0, ate = cru.length) => {
        let bi = de, bd = Infinity;
        for (let i = de; i < ate; i++) { const d = (cru[i].x - p.x) ** 2 + (cru[i].y - p.y) ** 2; if (d < bd) { bd = d; bi = i; } }
        return bi;
      };
      const iVar = d1.length - 1;
      const iRest = perto(resto.at(-1)!, 0, iVar);
      const iCirc = perto(circ[0], iRest, iVar);
      const iSym = perto(T2, perto(no[0], iCirc + 40, iVar), iVar);
      // alisado proporcional ao símbolo: forte no desenho à mão (setas e cruzes viram laçadas, sem bico),
      // leve no conjunto (emenda com o varal)
      const k = Math.max(2, Math.round((7 * r) / 170));
      const pts = alisar([...alisar(d1, k, 5), ...v1], 3, 2);
      const acc = comprimentos(pts);
      const pinos = pins.map((p) => acc[perto(p, iVar)]);
      cena = { W, H, base, centro: c, r, pts, acc, Lrest: acc[iRest], Lcirc: acc[iCirc], Lsym: acc[iSym], Lvar: acc[iVar], Ltot: acc.at(-1)!, pinos };
    };

    const cores = () => {
      const cs = getComputedStyle(el);
      return { azul: cs.getPropertyValue("--blue").trim() || "#5bcefa", rosa: cs.getPropertyValue("--pink").trim() || "#f5a9b8" };
    };
    const indice = (c: Cena, L: number) => { const i = c.acc.findIndex((a) => a >= L); return i < 0 ? c.pts.length - 1 : i; };

    let T = 0, V = 0, ultimo = performance.now(), headAnt = 0, quadro = 0;
    const frame = (agora: number) => {
      raf = requestAnimationFrame(frame);
      if (!cena) return;
      const c = cena;
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      const parado = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
      const tempo = parado ? 0 : agora / 1000;
      let alvo = 1;
      if (!parado) {
        const R = st.getBoundingClientRect();
        alvo = clamp(-R.top / Math.max(1, R.height - innerHeight));
        V += (60 * (alvo - T) - 13 * V) * dt; // mola: a caneta persegue a rolagem e assenta com folga
        T += V * dt;
      } else { T = 1; V = 0; }
      const t = clamp(T);
      el.dataset.t = alvo > 0.012 ? "on" : "";
      const cor = cores();

      // rolagem → quanto do traço já foi desenhado (com uma pausa para o símbolo respirar)
      const head = t < 0.48 ? c.Lrest + fase(t, 0, 0.48) * (c.Lsym - c.Lrest)
        : t < 0.56 ? c.Lsym
        : c.Lsym + fase(t, 0.56, 0.88) * (c.Ltot - c.Lsym);
      const fim = indice(c, head) + 1;

      // respiração: o que ainda está "solto" ondula de leve; o varal fica parado
      const vivo = (i: number) => {
        const L = c.acc[i];
        const amp = L < c.Lcirc ? 6 : L < c.Lvar ? 1.6 : 0;
        if (!amp) return c.pts[i];
        return { x: c.pts[i].x + amp * Math.sin(tempo * 1.3 + L * 0.008), y: c.pts[i].y + amp * Math.cos(tempo * 1.1 + L * 0.011) };
      };
      const respira = c.base * (1 + 0.06 * Math.sin(tempo * 1.6)); // a fita respira

      ctx.clearRect(0, 0, c.W, c.H);
      // três trechos; cada um evapora em fumaça quando cumpre o seu papel (perde opacidade e borra)
      const grupos: [number, number, number][] = [
        [0, c.Lcirc, 1 - fase(head, c.Lcirc + (c.Lsym - c.Lcirc) * 0.1, c.Lcirc + (c.Lsym - c.Lcirc) * 0.45)],
        [c.Lcirc, c.Lvar, 1 - fase(head, c.Lvar - 40, c.Lvar + (c.Ltot - c.Lvar) * 0.35)],
        [c.Lvar, c.Ltot, 1],
      ];
      for (const [a, b, alfa] of grupos) {
        if (alfa <= 0.01) continue;
        const i0 = indice(c, a);
        const i1 = Math.min(fim, indice(c, b) + 1);
        if (i1 - i0 < 2) continue;
        const seg: P[] = [];
        for (let i = i0; i < i1; i++) seg.push(vivo(i));
        ctx.globalAlpha = alfa;
        tracar(ctx, seg, respira * (1 + (1 - alfa) * 1.2), cor, i0 === 0 ? 30 : 0);
        if (alfa < 1) { // o que evapora também vira fumaça (clara, só um véu)
          fx.globalAlpha = (1 - alfa) * alfa * 0.16;
          tracar(fx, seg.filter((_, k) => k % 4 === 0), c.base * 2.4, cor);
          fx.globalAlpha = 1;
        }
      }
      ctx.globalAlpha = 1;

      // rastro de fumaça: a ponta carimba um traço largo e borrado que some aos poucos
      fx.globalCompositeOperation = "destination-out";
      // a cada 20 quadros, um passo maior: o apagamento gradual em 8 bits nunca chega a zero e deixaria um fantasma
      quadro++;
      fx.fillStyle = `rgba(0,0,0,${parado ? 1 : quadro % 20 ? 0.06 : 0.3})`;
      fx.fillRect(0, 0, c.W, c.H);
      fx.globalCompositeOperation = "source-over";
      if (!parado && Math.abs(head - headAnt) > 0.5 && head < c.Ltot - 4) {
        const a = indice(c, Math.min(headAnt, head) - 30);
        const b = Math.min(fim, indice(c, Math.max(headAnt, head)) + 1);
        if (b - a > 1) {
          const seg: P[] = [];
          for (let i = a; i < b; i++) seg.push(vivo(i));
          fx.globalAlpha = 0.14;
          tracar(fx, seg, c.base * 2, cor);
          fx.globalAlpha = 1;
        }
      }
      headAnt = head;

      flags.forEach((f, j) => f.classList.toggle("on", head >= c.pinos[j] - 2));
      el.classList.toggle("fim", t > 0.9);

      // luz: a cena começa escura; quando o símbolo fecha, o miolo do círculo acende e a luz toma a tela (íris)
      const miolo = suave(fase(head, c.Lsym - (c.Lsym - c.Lcirc) * 0.12, c.Lsym)) * c.r * 0.92;
      const invade = suave(fase(t, 0.5, 0.6)) * Math.hypot(c.W, c.H);
      el.style.setProperty("--luz", `${(parado ? Math.hypot(c.W, c.H) * 2 : miolo + invade).toFixed(1)}px`);
      el.style.setProperty("--luz-x", `${c.centro.x.toFixed(1)}px`);
      el.style.setProperty("--luz-y", `${c.centro.y.toFixed(1)}px`);
      el.classList.toggle("claro", parado || t > 0.55);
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
        <div className="hv-luz" aria-hidden="true" />
        <canvas ref={fumaca} className="hv-fumaca" aria-hidden="true" />
        <canvas ref={canvas} className="hv-danca" aria-hidden="true" />
        {children}
        <p className="hv-hint" aria-hidden="true">role, e a fita conta a nossa história <span>↓</span></p>
      </div>
    </section>
  );
}
