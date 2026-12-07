"use client";
// Abertura da História: cena presa à rolagem. Rolar não desce a página: conduz a fita da bandeira, como na
// ginástica rítmica. Ela entra de fora da tela, dá uma volta inteira, desenha um coração (o mesmo do logo),
// varre para a esquerda e vira a corda do varal; cada letra do título é presa quando a fita passa pelo
// prendedor. A fita segue a rolagem com inércia de mola. Movimento pausado/reduzido: varal já montado, sem cena.
import { useEffect, useRef, useState } from "react";

type P = { x: number; y: number };
type Geo = { w: number; h: number; d: string; danca: number; total: number; pinos: number[] };

const DANCA = 0.66; // fração da rolagem da cena usada pela dança
const VARAL = 0.26; // fração usada para estender o varal (o resto revela o texto)

function ceder(a: P, b: P) {
  const dx = b.x - a.x;
  const y = Math.max(a.y, b.y) + Math.min(36, Math.max(0, (Math.abs(dx) - 60) * 0.1));
  return ` C ${a.x + dx / 3} ${y}, ${b.x - dx / 3} ${y}, ${b.x} ${b.y}`;
}

// coreografia em coordenadas da tela
function coreografia(W: number, H: number, inicio: P): string {
  const s = Math.min(W, H);
  const cx = W * (W > H ? 0.62 : 0.5);
  const cy = H * 0.52;
  const r = s * 0.3;
  const k = 0.5523 * r;
  let d = `M ${-0.15 * W} ${1.15 * H}`;
  // entrada: sobe numa varredura e chega ao topo do círculo
  d += ` C ${0.15 * W} ${0.95 * H}, ${cx - r * 2.2} ${cy - r}, ${cx} ${cy - r}`;
  // volta inteira (sentido horário)
  d += ` C ${cx + k} ${cy - r}, ${cx + r} ${cy - k}, ${cx + r} ${cy}`;
  d += ` C ${cx + r} ${cy + k}, ${cx + k} ${cy + r}, ${cx} ${cy + r}`;
  d += ` C ${cx - k} ${cy + r}, ${cx - r} ${cy + k}, ${cx - r} ${cy}`;
  d += ` C ${cx - r} ${cy - k}, ${cx - k} ${cy - r}, ${cx} ${cy - r}`;
  // mergulha até o bico do coração e desenha os dois lóbulos
  const t = s * 0.92; // tamanho do coração
  const top = { x: cx, y: cy - t * 0.16 };
  d += ` C ${cx + r * 0.2} ${cy - r}, ${cx + 0.05 * t} ${top.y - 0.08 * t}, ${top.x} ${top.y}`;
  d += ` C ${cx - 0.06 * t} ${cy - 0.42 * t}, ${cx - 0.5 * t} ${cy - 0.36 * t}, ${cx - 0.4 * t} ${cy - 0.02 * t}`;
  d += ` C ${cx - 0.32 * t} ${cy + 0.16 * t}, ${cx - 0.1 * t} ${cy + 0.24 * t}, ${cx} ${cy + 0.36 * t}`;
  d += ` C ${cx + 0.1 * t} ${cy + 0.24 * t}, ${cx + 0.32 * t} ${cy + 0.16 * t}, ${cx + 0.4 * t} ${cy - 0.02 * t}`;
  d += ` C ${cx + 0.5 * t} ${cy - 0.36 * t}, ${cx + 0.06 * t} ${cy - 0.42 * t}, ${top.x} ${top.y}`;
  // sai num laço largo por cima e entra no começo do varal, pela esquerda
  d += ` C ${cx - 0.05 * t} ${top.y + 0.3 * t}, ${cx - 0.75 * s} ${cy + 0.25 * s}, ${0.08 * W} ${inicio.y - 0.18 * s}`;
  d += ` C ${0.02 * W} ${inicio.y - 0.06 * s}, ${inicio.x - 40} ${inicio.y - 6}, ${inicio.x} ${inicio.y}`;
  return d;
}

function comprimento(svg: SVGSVGElement, d: string) {
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", d);
  svg.appendChild(p);
  const l = p.getTotalLength();
  p.remove();
  return l;
}

export function AberturaFita({ children }: { children: React.ReactNode }) {
  const stage = useRef<HTMLElement>(null);
  const tela = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);

  // mede os prendedores e monta o caminho: dança + varal (vai e volta) + saída pela margem esquerda
  useEffect(() => {
    const el = tela.current;
    const sv = svg.current;
    if (!el || !sv) return;
    let raf = 0;
    const medir = () => {
      const R = el.getBoundingClientRect();
      const W = el.clientWidth;
      const H = el.clientHeight;
      const flags = [...el.querySelectorAll<HTMLElement>(".hv-flag")];
      // posição de layout (offset*), não a da tela: as letras ainda estão escondidas e giradas antes de a fita passar
      const base = flags[0]?.offsetParent?.getBoundingClientRect() ?? R;
      const pins = flags.map((f) => ({
        x: base.left - R.left + f.offsetLeft + f.offsetWidth / 2,
        y: base.top - R.top + f.offsetTop - 26 + 40 * 0.32,
      }));
      const rows: { p: P; i: number }[][] = [];
      pins.forEach((p, i) => {
        const row = rows[rows.length - 1];
        if (row && Math.abs(row[row.length - 1].p.y - p.y) < 40) row.push({ p, i });
        else rows.push([{ p, i }]);
      });
      rows.forEach((r, k) => { if (k % 2) r.reverse(); });
      const inn = el.querySelector<HTMLElement>(".in")!.getBoundingClientRect();
      const m = Math.min(90, Math.max(12, (inn.left - R.left) * 0.55));
      const first = rows[0][0].p;
      const inicio = { x: first.x - Math.min(120, W * 0.08), y: first.y - 4 };
      const dDanca = coreografia(W, H, inicio);
      let d = dDanca + ceder(inicio, first);
      rows.forEach((row, k) => {
        for (let i = 1; i < row.length; i++) d += ceder(row[i - 1].p, row[i].p);
        const a = row[row.length - 1].p;
        const L = k % 2 ? m : W - m;
        const next = rows[k + 1];
        if (next) {
          const b = next[0].p;
          d += ` C ${a.x + (L - a.x) / 0.75} ${a.y + 6}, ${b.x + (L - b.x) / 0.75} ${b.y + 6}, ${b.x} ${b.y}`;
        } else {
          // última fileira termina à esquerda (número par de fileiras) e desce pela margem até sair da tela
          const lane = m;
          d += ` C ${(a.x + lane) / 2} ${a.y + 20}, ${lane} ${a.y + 50}, ${lane} ${Math.min(H - 20, a.y + 140)}`;
          d += ` L ${lane} ${H + 60}`;
        }
      });
      const danca = comprimento(sv, dDanca);
      // posição de cada prendedor ao longo do caminho: a amostra mais próxima, já fora da dança
      const tmp = document.createElementNS("http://www.w3.org/2000/svg", "path");
      tmp.setAttribute("d", d);
      sv.appendChild(tmp);
      const total = tmp.getTotalLength();
      const amostras: { l: number; x: number; y: number }[] = [];
      for (let l = danca; l <= total; l += 3) { const q = tmp.getPointAtLength(l); amostras.push({ l, x: q.x, y: q.y }); }
      tmp.remove();
      const pinos = pins.map((p) => amostras.reduce((best, q) => ((q.x - p.x) ** 2 + (q.y - p.y) ** 2 < (best.x - p.x) ** 2 + (best.y - p.y) ** 2 ? q : best)).l);
      setGeo({ w: W, h: H, d, danca, total, pinos });
    };
    const agendar = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(medir); };
    medir();
    document.fonts?.ready.then(agendar);
    const ro = new ResizeObserver(agendar);
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  // laço de animação: a rolagem dá o alvo, a ponta da fita persegue o alvo com mola
  useEffect(() => {
    const st = stage.current;
    const el = tela.current;
    const sv = svg.current;
    if (!geo || !st || !el || !sv) return;
    const paths = [...sv.querySelectorAll<SVGPathElement>("path")];
    const flags = [...el.querySelectorAll<HTMLElement>(".hv-flag")];
    const fita = Math.min(geo.w, geo.h) * 2.4; // comprimento da fita que dança: cabe a volta inteira e o coração
    let cur = 0;
    let vel = 0;
    let raf = 0;
    let ultimo = performance.now();
    const frame = (agora: number) => {
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      const parado = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
      let alvo: number;
      let fim = false;
      if (parado) {
        alvo = geo.total;
        cur = alvo;
        vel = 0;
        fim = true;
      } else {
        const R = st.getBoundingClientRect();
        const t = Math.min(1, Math.max(0, -R.top / Math.max(1, R.height - innerHeight)));
        alvo = t < DANCA ? (t / DANCA) * geo.danca : geo.danca + Math.min(1, (t - DANCA) / VARAL) * (geo.total - geo.danca);
        fim = t > DANCA + VARAL - 0.02;
        el.dataset.t = t > 0.015 ? "on" : "";
        // mola criticamente amortecida, com um pouco de sobra (o "follow-through")
        const k = 90;
        const c = 15;
        vel += (k * (alvo - cur) - c * vel) * dt;
        cur += vel * dt;
      }
      const head = Math.max(0, Math.min(geo.total, cur));
      const tail = Math.min(Math.max(0, head - fita), geo.danca);
      const dash = `0 ${tail} ${Math.max(0, head - tail)} ${geo.total * 2}`;
      for (const p of paths) p.style.strokeDasharray = dash;
      flags.forEach((f, i) => f.classList.toggle("on", head >= geo.pinos[i] - 2));
      el.classList.toggle("fim", fim);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [geo]);

  return (
    <section ref={stage} className="hv-stage">
      <div ref={tela} className="hv-tela">
        <svg ref={svg} className="hv-danca" aria-hidden="true" viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined}>
          {geo ? (
            <>
              <path className="o" d={geo.d} />
              <path className="b" d={geo.d} />
              <path className="p" d={geo.d} />
              <path className="w" d={geo.d} />
            </>
          ) : null}
        </svg>
        {children}
        <p className="hv-hint" aria-hidden="true">role devagar <span>↓</span></p>
      </div>
    </section>
  );
}
