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
  // provisória: reaproveita o molde da Jornada (recorte + tiras) até a arte própria da oficina
  "defesa-pessoal": () => (
    <div className="pj-jornada" aria-hidden="true">
      <Recorte texto="Defesa pessoal" />
      <p className="pj-tira"><b>29 nov</b> · 2026</p>
      <p className="pj-tira pj-tira-2"><b>15h–17h</b> Zerão</p>
      <p className="pj-gratis">Para pessoas trans</p>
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
      <div className="pj-livro-obj">
        <CapaDoLivro />
      </div>
      <Selo p={p} className="pj-livro-selo" />
    </div>
  ),
  trava: () => (
    <div className="pj-cine" aria-hidden="true">
      <CinemaNaConcha />
      <p className="pj-cine-sub">Mostra de Arte · 2022<span>Concha Acústica</span></p>
    </div>
  ),
};

// Capa do Travessias Encruzilhadas: duas estradas nas cores da bandeira se cruzam numa encruzilhada com a
// rotatória no centro (a da identidade do Luca); embaixo, "10 pessoas trans" e a marca da editora, porque a
// obra sai sob o selo da Frente. O título tem largura fixa (textLength) e cabe em qualquer tamanho.
function Estrada({ x1, y1, x2, y2, cor }: { x1: number; y1: number; x2: number; y2: number; cor: string }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--ink)" strokeWidth="64" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={cor} strokeWidth="56" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeWidth="3.5" strokeDasharray="13 11" />
    </g>
  );
}

function CapaDoLivro() {
  return (
    <svg className="pj-livro-svg" viewBox="0 0 300 450">
      <rect width="300" height="450" fill="#fff7f0" />
      <Estrada x1={-30} y1={170} x2={330} y2={380} cor="var(--blue)" />
      <Estrada x1={-30} y1={400} x2={330} y2={150} cor="var(--pink)" />
      <circle cx="150" cy="274" r="40" fill="var(--ink)" />
      <circle cx="150" cy="274" r="36" fill="#fff7f0" />
      <circle cx="150" cy="274" r="27" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="5 5" />
      <circle cx="150" cy="274" r="13" fill="#fff" stroke="var(--ink)" strokeWidth="2.5" />
      <text x="26" y="62" className="pj-livro-t">Travessias</text>
      <text x="26" y="104" className="pj-livro-t" textLength="248" lengthAdjust="spacingAndGlyphs">Encruzilhadas</text>
      <rect x="0" y="372" width="300" height="78" fill="#fff7f0" />
      <line x1="26" y1="372" x2="274" y2="372" stroke="var(--ink)" strokeWidth="2" />
      <text x="24" y="425" className="pj-livro-n">10</text>
      <text x="122" y="405" className="pj-livro-n2">pessoas</text>
      <text x="122" y="424" className="pj-livro-n2">trans</text>
      {/* marca da editora: o símbolo trans desenhado, e o nome do selo */}
      <g fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round">
        <circle cx="252" cy="398" r="9" />
        <path d="M258.5 391.5 L266 384 M260 384 H266 V390" />
        <path d="M252 407 V419 M247 414 H257" />
      </g>
      <text x="252" y="436" textAnchor="middle" className="pj-livro-ed">selo Frente Trans</text>
    </svg>
  );
}

// TRAVA: cinema ao ar livre na Concha Acústica. A concha em leque (nervuras saindo do palco), a tela acesa com o nome projetado, o feixe do
// projetor atravessando a noite com poeira de luz e a plateia em silhueta.
const NERVURAS = Array.from({ length: 13 }, (_, i) => (Math.PI * (i + 1)) / 14);
const CABECAS = [18, 52, 88, 122, 158, 242, 278, 312, 348, 382].map((x, i) => ({ x, r: 15 + rnd(i + 600) * 6, y: 462 + rnd(i + 650) * 10 }));
const POEIRA = Array.from({ length: 26 }, (_, i) => {
  const t = rnd(i + 700), u = rnd(i + 760) - 0.5;
  return { x: 200 + u * (16 + (1 - t) * 0 + t * 110), y: 470 - t * 200, r: 0.6 + rnd(i + 800) * 1.3 };
});
const ESTRELAS = Array.from({ length: 22 }, (_, i) => ({ x: rnd(i + 900) * 400, y: rnd(i + 950) * 120, r: 0.6 + rnd(i + 990) }));

function CinemaNaConcha() {
  const base = 336;
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="cn-ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12070d" />
          <stop offset="1" stopColor="#2b1219" />
        </linearGradient>
        <linearGradient id="cn-feixe" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff2c4" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd9e2" stopOpacity="0.08" />
        </linearGradient>
        <radialGradient id="cn-tela" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#f5a9b8" />
        </radialGradient>
        <radialGradient id="cn-casca" cx="0.5" cy="1" r="0.95">
          <stop offset="0.45" stopColor="#f6e7da" />
          <stop offset="1" stopColor="#c9ab9a" />
        </radialGradient>
        <radialGradient id="cn-halo">
          <stop offset="0" stopColor="#f5a9b8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f5a9b8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#cn-ceu)" />
      {ESTRELAS.map((e, i) => <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#ffe9d6" opacity="0.6" />)}
      {/* a concha: casca em leque, nervuras saindo do palco, boca escura com a tela */}
      <path d={`M14 ${base} A 186 214 0 0 1 386 ${base} Z`} fill="url(#cn-casca)" stroke="#2b1219" strokeWidth="2.5" />
      {NERVURAS.map((t, i) => (
        <line key={i} x1={200 - Math.cos(t) * 96} y1={base - Math.sin(t) * 114} x2={200 - Math.cos(t) * 184} y2={base - Math.sin(t) * 212} stroke="#a8877a" strokeWidth="2" />
      ))}
      <path d={`M104 ${base} A 96 114 0 0 1 296 ${base} Z`} fill="#140809" stroke="#2b1219" strokeWidth="2.5" />
      <rect x="0" y={base} width="400" height={500 - base} fill="#1c0a10" />
      <rect x="0" y={base} width="400" height="6" fill="#3a1822" />
      <ellipse cx="200" cy="286" rx="110" ry="70" fill="url(#cn-halo)" />
      <rect x="130" y="250" width="140" height="74" fill="url(#cn-tela)" />
      <text x="200" y="306" textAnchor="middle" className="pj-cine-t" textLength="116" lengthAdjust="spacingAndGlyphs">TRAVA</text>
      <polygon points="194,474 206,474 270,324 270,250 130,250 130,324" fill="url(#cn-feixe)" />
      {POEIRA.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#fff6d8" opacity="0.7" />)}
      <rect x="186" y="470" width="28" height="18" rx="3" fill="#0b0408" />
      <circle cx="200" cy="474" r="5" fill="#fff2c4" />
      {CABECAS.map((c, i) => (
        <g key={i} fill="#0b0408">
          <circle cx={c.x} cy={c.y} r={c.r} />
          <ellipse cx={c.x} cy={c.y + c.r * 2.4} rx={c.r * 1.7} ry={c.r * 1.6} />
        </g>
      ))}
    </svg>
  );
}
