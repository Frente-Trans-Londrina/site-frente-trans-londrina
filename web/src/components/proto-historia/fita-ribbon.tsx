"use client";
// A fita da bandeira trans que serpenteia pela linha do tempo. Três traços do mesmo caminho, um sobre o outro
// (azul inteiro, rosa a 3/5, branco a 1/5), formam as cinco listras em qualquer curva. O caminho é medido no
// layout real: passa pelo centro de cada placa de ano e faz um "S" entre uma e outra.
import { useEffect, useRef, useState } from "react";

export function FitaRibbon() {
  const ref = useRef<SVGSVGElement>(null);
  const [geo, setGeo] = useState<{ w: number; h: number; d: string } | null>(null);

  useEffect(() => {
    const svg = ref.current;
    const box = svg?.parentElement;
    if (!svg || !box) return;
    const medir = () => {
      const w = svg.clientWidth;
      const h = box.scrollHeight;
      const top = box.getBoundingClientRect().top;
      const ys = [...box.querySelectorAll<HTMLElement>("[data-no]")].map((el) => {
        const r = el.getBoundingClientRect();
        return r.top - top + r.height / 2;
      });
      const cx = w / 2;
      const a = w < 120 ? w * 0.1 : w * 0.27; // amplitude do "S" (menor no celular, onde a fita fica na margem)
      const pts = [0, ...ys, h];
      let d = `M ${cx} 0`;
      for (let i = 1; i < pts.length; i++) {
        const y0 = pts[i - 1];
        const y1 = pts[i];
        const m = (y0 + y1) / 2;
        const lado = i % 2 ? 1 : -1;
        const q = (y1 - y0) / 4;
        // vai para um lado no meio do trecho e volta ao centro na placa seguinte
        d += ` C ${cx} ${y0 + q}, ${cx + a * lado} ${m - q}, ${cx + a * lado} ${m}`;
        d += ` C ${cx + a * lado} ${m + q}, ${cx} ${y1 - q}, ${cx} ${y1}`;
      }
      setGeo({ w, h, d });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  return (
    <svg ref={ref} className="hA-ribbon" aria-hidden="true" viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined} style={geo ? { height: geo.h } : undefined}>
      {geo ? (
        <>
          <path className="b" d={geo.d} pathLength={1} />
          <path className="p" d={geo.d} pathLength={1} />
          <path className="w" d={geo.d} pathLength={1} />
        </>
      ) : null}
    </svg>
  );
}
