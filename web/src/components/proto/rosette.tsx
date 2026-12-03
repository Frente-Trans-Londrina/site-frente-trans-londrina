"use client";

// PROTÓTIPO A · Documento. O guilloché é o desenho de linhas finas das cédulas, certidões e documentos oficiais:
// lei, registro, identidade. Aqui ele se desenha no carregamento e passa a respirar; a rolagem gira e abre a trama.
// Também: o selo da Frente (texto em anel) e a faixa trançada que divide as seções.
import { useEffect, useRef } from "react";
import { HeartLogo } from "../heart-logo";

const isDark = () => {
  const t = document.documentElement.dataset.theme;
  return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
};
const mixc = (a: readonly number[], b: readonly number[], t: number) => a.map((x, i) => Math.round(x + (b[i] - x) * t));

const PALETTES = {
  light: { stops: [[245, 169, 184], [91, 206, 250], [45, 63, 209]], alpha: 0.6, rim: "rgba(165,129,47,0.65)", op: "source-over" },
  dark: { stops: [[245, 169, 184], [91, 206, 250], [141, 155, 255]], alpha: 0.75, rim: "rgba(217,180,106,0.8)", op: "lighter" },
} as const;

export function Rosette() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let size = 0, raf = 0, visible = true, dark = isDark();
    const t0 = performance.now();
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      size = cv.clientWidth;
      cv.width = Math.round(size * dpr);
      cv.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const theme = () => { dark = isDark(); };
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(cv);
    addEventListener("ftl-theme", theme);
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", theme);
    resize();

    const J = 84, N = 340, R0 = 0.375, K = (1 - R0) / R0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const t = reduce.matches ? 9 : (now - t0) / 1000;
      const s = scrollY / innerHeight;
      const pal = PALETTES[dark ? "dark" : "light"];
      const c = size / 2, R = c * 0.9;
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(c, c);
      ctx.globalCompositeOperation = pal.op;
      const reveal = reduce.matches ? 1 : Math.min(1, t / 2.6);
      const count = Math.floor(J * (1 - Math.pow(1 - reveal, 3)));
      ctx.lineWidth = 0.7;
      for (let j = 0; j < count; j++) {
        const u = j / (J - 1);
        const d = 0.06 + 0.34 * u + 0.025 * Math.sin(t * 0.4 + u * 7);
        const rot = u * 0.9 + t * 0.035 + s * 0.5;
        const k = u < 0.5 ? u * 2 : 1;
        const col = u < 0.5 ? mixc(pal.stops[0], pal.stops[1], k) : mixc(pal.stops[1], pal.stops[2], (u - 0.5) * 2);
        ctx.strokeStyle = `rgba(${col[0]},${col[1]},${col[2]},${pal.alpha})`;
        ctx.beginPath();
        const cr = Math.cos(rot), sr = Math.sin(rot);
        for (let i = 0; i <= N; i++) {
          const a = (i / N) * Math.PI * 6;
          const x = (1 - R0) * Math.cos(a) + d * Math.cos(K * a);
          const y = (1 - R0) * Math.sin(a) - d * Math.sin(K * a);
          const px = (x * cr - y * sr) * R, py = (x * sr + y * cr) * R;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      // aro do selo: duas circunferências e um serrilhado fino
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = pal.rim;
      ctx.lineWidth = 1;
      ctx.globalAlpha = reveal;
      for (const rr of [0.985, 0.955]) { ctx.beginPath(); ctx.arc(0, 0, R * rr, 0, 6.2832); ctx.stroke(); }
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 180; i++) {
        const a = (i / 180) * 6.2832 + t * 0.01;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * R * 0.955, Math.sin(a) * R * 0.955);
        ctx.lineTo(Math.cos(a) * R * 0.935, Math.sin(a) * R * 0.935);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      removeEventListener("ftl-theme", theme);
      mq.removeEventListener("change", theme);
    };
  }, []);

  return (
    <div className="art">
      <canvas ref={ref} aria-hidden="true" />
      <Seal />
    </div>
  );
}

// Selo: anel de texto girando devagar em volta do coração da Frente.
function Seal() {
  const text = "FRENTE TRANS DE LONDRINA · LONDRINA, PARANÁ · DESDE JANEIRO DE 2021 · ";
  return (
    <div className="seal" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="seal-ring">
        <defs><path id="sealpath" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
        <text><textPath href="#sealpath" startOffset="0" textLength="500">{text}</textPath></text>
      </svg>
      <div className="seal-core"><HeartLogo id="hc-seal" /></div>
    </div>
  );
}

// Faixa trançada, como a das bordas de certidões: cada fio se desenha quando entra na tela.
export function Band() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("on"); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const W = 1200, H = 44;
  const curves = Array.from({ length: 6 }, (_, i) => {
    const f = 0.016 + 0.004 * (i % 3), ph = i * 1.05, A = 15 - 3 * (i % 3);
    let d = "";
    for (let x = 0; x <= W; x += 6) d += `${x ? "L" : "M"}${x},${(H / 2 + A * Math.sin(x * f + ph)).toFixed(1)}`;
    return d;
  });
  return (
    <svg ref={ref} className="band" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      {curves.map((d, i) => <path key={i} d={d} pathLength={1} className={`bl bl${i % 3}`} style={{ ["--i" as string]: i }} />)}
    </svg>
  );
}
