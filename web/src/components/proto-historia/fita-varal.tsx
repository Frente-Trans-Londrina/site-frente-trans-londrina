"use client";
// A fita da bandeira trans é a corda do varal. Um caminho só, medido no layout real: passa pelo prendedor de
// cada letra, algarismo e marco ([data-pin]), cede entre um prendedor e outro, e no fim de cada fileira faz uma
// curva larga na margem e volta na fileira de baixo. Quatro traços do mesmo caminho: contorno em tinta (para a
// fita aparecer em qualquer fundo), azul inteiro, rosa a 3/5 e branco a 1/5 = as cinco listras.
// Com o movimento ligado, a fita se desenha acompanhando a rolagem (a ponta fica a 3/4 da altura da tela).
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { alisar, bezier, reamostrar, type P } from "./curva";

function caminho(rows: P[][], lane: (lado: 1 | -1) => number, fim: number, topo: number): string {
  if (!rows.length) return "";
  const sag = (a: P, b: P) => Math.min(42, Math.max(0, (Math.abs(b.x - a.x) - 60) * 0.1));
  const pts: P[] = [];
  const add = (a: P, b: P, c: P, d: P) => pts.push(...bezier(a, b, c, d, 40).slice(pts.length ? 1 : 0));
  const ceder = (a: P, b: P) => {
    const dx = b.x - a.x;
    const y = Math.max(a.y, b.y) + sag(a, b);
    add(a, { x: a.x + dx / 3, y }, { x: b.x - dx / 3, y }, b);
  };
  const p0 = rows[0][0];
  const L0 = lane(-1);
  // entra pela margem esquerda, vindo da abertura, e desce até o primeiro prendedor
  add({ x: L0, y: topo }, { x: L0, y: topo + (p0.y - topo) * 0.6 }, { x: p0.x - (p0.x - L0) * 0.7, y: p0.y + 20 }, p0);
  rows.forEach((row, k) => {
    for (let i = 1; i < row.length; i++) ceder(row[i - 1], row[i]);
    const a = row[row.length - 1];
    const L = lane(k % 2 ? -1 : 1); // fileiras pares terminam à direita
    const next = rows[k + 1];
    if (next) {
      // curva larga na margem: o ponto mais externo do arco cai na faixa livre ao lado do conteúdo
      const b = next[0];
      add(a, { x: a.x + (L - a.x) / 0.75, y: a.y + 6 }, { x: b.x + (L - b.x) / 0.75, y: b.y + 6 }, b);
    } else {
      add(a, { x: (a.x + L) / 2, y: a.y + 30 }, { x: L, y: a.y + 60 }, { x: L, y: fim });
    }
  });
  // alisado leve: tira os bicos das emendas sem tirar a corda dos prendedores
  const liso = alisar(reamostrar(pts, 4), 5, 3);
  return "M " + liso.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ");
}

export function FitaVaral() {
  const ref = useRef<SVGSVGElement>(null);
  const [geo, setGeo] = useState<{ w: number; h: number; d: string } | null>(null);

  useEffect(() => {
    const svg = ref.current;
    const box = svg?.parentElement;
    if (!svg || !box) return;
    let raf = 0;
    const medir = () => {
      const B = box.getBoundingClientRect();
      const W = box.clientWidth;
      const pins = [...box.querySelectorAll<HTMLElement>(".hv-row [data-pin], .hv-coda [data-pin]")].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - B.left + r.width / 2, y: r.top - B.top + r.height * 0.32 };
      });
      // agrupa em fileiras pela altura (ordem do DOM = ordem cronológica, da esquerda para a direita)
      const rows: P[][] = [];
      for (const p of pins) {
        const row = rows[rows.length - 1];
        if (row && Math.abs(row[row.length - 1].y - p.y) < 50) row.push(p);
        else rows.push([p]);
      }
      // a fita alterna o sentido a cada fileira (vai e volta), sem mudar a ordem de leitura dos cartões
      rows.forEach((r, k) => { if (k % 2) r.reverse(); });
      const inn = box.querySelector<HTMLElement>(".hv-row .in")?.getBoundingClientRect();
      const margem = inn ? inn.left - B.left : 24;
      const lane = (lado: 1 | -1) => {
        const m = Math.min(90, Math.max(12, margem * 0.55));
        return lado > 0 ? W - m : m;
      };
      setGeo({ w: W, h: box.scrollHeight, d: caminho(rows, lane, box.scrollHeight, (box.querySelector(".hv-stage")?.getBoundingClientRect().bottom ?? B.top) - B.top) });
    };
    const agendar = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(medir); };
    medir();
    document.fonts?.ready.then(agendar);
    const ro = new ResizeObserver(agendar);
    ro.observe(box);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  // desenho preso à rolagem
  useLayoutEffect(() => {
    const svg = ref.current;
    const box = svg?.parentElement;
    const paths = svg ? [...svg.querySelectorAll<SVGPathElement>("path")] : [];
    if (!geo || !svg || !box || !paths.length) return;
    const total = paths[0].getTotalLength();
    const amostras: { l: number; y: number }[] = [];
    for (let l = 0; l <= total; l += 16) amostras.push({ l, y: paths[0].getPointAtLength(l).y });
    paths.forEach((p) => { p.style.strokeDasharray = `${total} ${total}`; });
    let raf = 0;
    const pintar = () => {
      const parado = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
      let len = total;
      if (!parado) {
        const alvo = innerHeight * 0.75 - box.getBoundingClientRect().top;
        len = 0;
        for (const s of amostras) if (s.y <= alvo && s.l > len) len = s.l;
      }
      paths.forEach((p) => { p.style.strokeDashoffset = `${total - len}`; });
    };
    const agendar = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(pintar); };
    pintar();
    addEventListener("scroll", agendar, { passive: true });
    addEventListener("resize", agendar);
    const mo = new MutationObserver(agendar);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { removeEventListener("scroll", agendar); removeEventListener("resize", agendar); mo.disconnect(); cancelAnimationFrame(raf); };
  }, [geo]);

  return (
    <svg ref={ref} className="hv-fita" aria-hidden="true" viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined} style={geo ? { height: geo.h } : undefined}>
      {geo ? (
        <>
          <path className="o" d={geo.d} />
          <path className="b" d={geo.d} />
          <path className="p" d={geo.d} />
          <path className="w" d={geo.d} />
        </>
      ) : null}
    </svg>
  );
}
