// A arte de cada projeto, tirada do próprio conteúdo, no canhoto do ingresso.
// Decorativa (aria-hidden): tudo o que ela diz está no resumo e na ficha.
import type { ReactNode } from "react";
import type { Projeto } from "@/content/projetos";
import { Recorte, Selo } from "./partes";

// Noite no mato: céu quente perto do chão, capim em silhueta, vaga-lumes em três profundidades (longe = pequeno
// e fraco; perto = halo grande) e três rastros de voo pontilhados, como numa foto de longa exposição.
// Posições fixas (pseudoaleatórias), para o servidor e o navegador desenharem igual.
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const LONGE = Array.from({ length: 34 }, (_, i) => ({ x: rnd(i) * 400, y: 30 + rnd(i + 50) * 300, r: 1 + rnd(i + 99) * 1.3, o: 0.35 + rnd(i + 7) * 0.4 }));
const MEIO = Array.from({ length: 11 }, (_, i) => ({ x: 20 + rnd(i + 200) * 360, y: 90 + rnd(i + 260) * 260, r: 2.4 + rnd(i + 300) * 1.4 }));
const RASTROS = [
  { d: "M58 418 C 70 360, 20 330, 64 286 S 150 240, 118 196", fim: [118, 196] },
  { d: "M214 430 C 240 380, 300 392, 286 330 S 220 268, 268 226 S 340 190, 318 142", fim: [318, 142] },
  { d: "M352 404 C 330 372, 372 344, 346 306", fim: [346, 306] },
];
const CAPIM = Array.from({ length: 46 }, (_, i) => {
  const x = (i / 45) * 410 - 5, h = 38 + rnd(i + 400) * 70, inc = (rnd(i + 450) - 0.5) * 34;
  return `M${x - 4} 500 Q ${x + inc * 0.4} ${500 - h * 0.6} ${x + inc} ${500 - h} Q ${x + inc * 0.3 + 3} ${500 - h * 0.5} ${x + 5} 500 Z`;
}).join(" ");

function NoiteDeVagalumes() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="vg-ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12070d" />
          <stop offset="0.62" stopColor="#2b1219" />
          <stop offset="1" stopColor="#4a2230" />
        </linearGradient>
        <radialGradient id="vg-luz">
          <stop offset="0" stopColor="#fff6c9" />
          <stop offset="0.18" stopColor="#ffe48a" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#ffc94d" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffb830" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vg-calor" cx="0.3" cy="0.82" r="0.6">
          <stop offset="0" stopColor="#ffcf6a" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffcf6a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#vg-ceu)" />
      <rect width="400" height="500" fill="url(#vg-calor)" />
      {LONGE.map((v, i) => <circle key={i} cx={v.x} cy={v.y} r={v.r} fill="#ffe9a8" opacity={v.o} />)}
      {RASTROS.map((r, i) => (
        <path key={i} d={r.d} fill="none" stroke="#ffe48a" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0.1 9" opacity="0.75" />
      ))}
      {MEIO.map((v, i) => (
        <g key={i}>
          <circle cx={v.x} cy={v.y} r={v.r * 6} fill="url(#vg-luz)" opacity="0.7" />
          <circle cx={v.x} cy={v.y} r={v.r * 0.7} fill="#fffbe6" />
        </g>
      ))}
      <path d={CAPIM} fill="#0b0408" />
      {RASTROS.map((r, i) => (
        <g key={i}>
          <circle cx={r.fim[0]} cy={r.fim[1]} r="34" fill="url(#vg-luz)" />
          <circle cx={r.fim[0]} cy={r.fim[1]} r="4.2" fill="#fffbe6" />
        </g>
      ))}
    </svg>
  );
}

export const ARTE: Record<string, (p: Projeto) => ReactNode> = {
  jornada: () => (
    <div className="pj-jornada" aria-hidden="true">
      <Recorte texto="Jornada" />
      <p className="pj-tira"><b>16–31</b> jan · 2025</p>
      <p className="pj-tira pj-tira-2"><b>23/3–8/4</b> 2026</p>
      <p className="pj-gratis">Gratuita e aberta</p>
    </div>
  ),
  vagalumes: () => (
    <div className="pj-vaga" aria-hidden="true">
      <NoiteDeVagalumes />
      <p className="pj-vaga-nome">Vaga<br />lumes</p>
      <p className="pj-vaga-sub">Saúde mental</p>
    </div>
  ),
  incidencia: () => (
    <div className="pj-conselhos" aria-hidden="true">
      <div className="pj-carimbo pj-c1"><b>Londrina</b><span>Conselho Municipal</span><em>gestão 2026</em></div>
      <div className="pj-carimbo pj-c2"><b>Paraná</b><span>Comitê LGBTI+</span><em>2026–2028</em></div>
      <p className="pj-uel">Cotas trans na UEL<span>desde nov · 2024</span></p>
    </div>
  ),
  travessias: (p) => (
    <div className="pj-livro" aria-hidden="true">
      <div className="pj-livro-capa">
        <span className="pj-livro-capa-selo">Frente Trans Londrina</span>
        <span className="pj-livro-capa-t">Travessias<br />Encruzilhadas</span>
        <span className="pj-livro-capa-n"><b>10</b> pessoas trans</span>
      </div>
      <Selo p={p} className="pj-livro-selo" />
    </div>
  ),
  trava: () => (
    <div className="pj-letreiro" aria-hidden="true">
      <p className="pj-letreiro-t">TRAVA</p>
      <p className="pj-letreiro-s">Mostra de Arte · 2022 · Concha Acústica</p>
    </div>
  ),
};
