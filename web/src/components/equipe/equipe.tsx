// PROTÓTIPO: página de Equipe em quatro propostas, alternáveis por ?v= (para a Frente escolher):
//   A · Varal: polaroids penduradas na fita da bandeira, como na História
//   B · Lambe-lambe: cada pessoa vira um cartaz de rua em duotom (azul/rosa), colado no muro
//   C · Carteirinhas: carteiras de militante com foto, nome, função e o carimbo da Frente
//   D · Índice: lista tipográfica de nomes grandes; a foto aparece ao passar o mouse ou focar
// Conteúdo em src/content/equipe.ts (documento da Úrsula, 07/12); fotos no Vercel Blob.
import Image from "next/image";
import Link from "next/link";
import { FOTO_GRUPO, COORDENACAO, VOLUNTARIES, type Pessoa } from "@/content/equipe";

export type Variante = "A" | "B" | "C" | "D";
const GIRO = [-2.2, 1.6, -1, 2.4, -1.8, 1.2, -2.6, 1.9, -0.8];

function Prendedor() {
  return (
    <svg className="eq-pin" viewBox="0 0 16 40" aria-hidden="true">
      <rect x="2" y="0" width="12" height="40" rx="3" className="m" />
      <rect x="7" y="4" width="2" height="32" rx="1" className="g" />
      <circle cx="8" cy="15" r="2.4" className="s" />
    </svg>
  );
}

// a fita da bandeira (quatro camadas, as mesmas da História) cedendo entre as pontas, de borda a borda
function Corda() {
  const d = "M0 14 C 25 52, 75 52, 100 14";
  return (
    <svg className="eq-corda" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
      {["o", "b", "p", "w"].map((k) => <path key={k} className={k} d={d} vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
}

function Carimbo({ texto }: { texto: string }) {
  return (
    <svg className="eq-stamp" viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id={`eq-arc-${texto}`} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
      <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="6" />
      <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" strokeWidth="3" />
      <text className="arc"><textPath href={`#eq-arc-${texto}`} textLength="458" lengthAdjust="spacing">Frente Trans · Londrina · desde 2021 · </textPath></text>
      <text x="100" y="108" textAnchor="middle" className="mid">{texto}</text>
    </svg>
  );
}

function Cartao({ p, i, v, grupo }: { p: Pessoa; i: number; v: Variante; grupo: string }) {
  return (
    <li className="eq-card" style={{ "--r": `${GIRO[i % GIRO.length]}deg` } as React.CSSProperties}>
      {v === "A" ? <Prendedor /> : null}
      <div className="eq-foto">
        <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 700px) 80vw, 320px" />
      </div>
      <div className="eq-txt">
        <h3>{p.nome}</h3>
        {p.funcao ? <p className="eq-funcao">{p.funcao}</p> : null}
        {p.instagram ? (
          <a className="eq-ig" href={`https://www.instagram.com/${p.instagram}/`} target="_blank" rel="noopener noreferrer">
            @{p.instagram} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
      {v === "C" ? <Carimbo texto={grupo} /> : null}
    </li>
  );
}

function Instagram({ u }: { u?: string }) {
  return u ? (
    <a className="eq-ig" href={`https://www.instagram.com/${u}/`} target="_blank" rel="noopener noreferrer">
      @{u} <span aria-hidden="true">↗</span>
    </a>
  ) : null;
}

// B · cartaz lambe-lambe: foto em duotom com retícula, nome gritado embaixo, função numa tira de fita
function Cartaz({ p, i }: { p: Pessoa; i: number }) {
  return (
    <li className={`eq-lambe t${i % 3}`} style={{ "--r": `${GIRO[i % GIRO.length] * 0.6}deg` } as React.CSSProperties}>
      <div className="eq-lambe-foto">
        <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 700px) 90vw, 420px" />
      </div>
      <h3>{p.nome}</h3>
      {p.funcao ? <p className="eq-lambe-funcao">{p.funcao}</p> : null}
      <Instagram u={p.instagram} />
    </li>
  );
}

// D · linha do índice: número, nome grande, função; a foto fica guardada e sai ao passar o mouse
function Linha({ p, i }: { p: Pessoa; i: number }) {
  return (
    <li className="eq-row" style={{ "--r": `${GIRO[i % GIRO.length] * 2}deg` } as React.CSSProperties}>
      <span className="eq-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
      <div className="eq-row-foto">
        <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 700px) 72px, 300px" />
      </div>
      <h3>{p.nome}</h3>
      <div className="eq-row-meta">
        {p.funcao ? <p className="eq-funcao">{p.funcao}</p> : null}
        <Instagram u={p.instagram} />
      </div>
    </li>
  );
}

function Grupo({ titulo, pessoas, v, cls, carimbo, desloca = 0 }: { titulo: string; pessoas: Pessoa[]; v: Variante; cls: string; carimbo: string; desloca?: number }) {
  return (
    <section className={`eq-sec ${cls}`} aria-labelledby={`eq-${cls}`}>
      <div className="in">
        <h2 id={`eq-${cls}`}>{titulo}</h2>
        <div className="eq-varal">
          {v === "B" ? <Corda /> : null}
          <ul className="eq-list">
            {pessoas.map((p, i) =>
              v === "B" ? <Cartaz key={p.slug} p={p} i={i + desloca} />
              : v === "D" ? <Linha key={p.slug} p={p} i={i + desloca} />
              : <Cartao key={p.slug} p={p} i={i + desloca} v={v} grupo={carimbo} />,
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function EquipeProto({ v }: { v: Variante }) {
  return (
    <div className="eq" data-v={v}>
      <section className="eq-hero">
        <div className="in eq-hero-in">
          <div className="eq-hero-txt">
            <h1>Quem faz a Frente.</h1>
            <p className="eq-lead">
              A coordenação e as pessoas voluntárias do Coletivo Travestigênere Frente Trans de Londrina.
            </p>
          </div>
          <figure className="eq-grupo">
            <span className="eq-tape" aria-hidden="true" />
            <Image src={FOTO_GRUPO} alt="Integrantes da Frente Trans Londrina reunidos numa foto de grupo" width={759} height={603} sizes="(max-width: 700px) 90vw, 560px" priority />
          </figure>
        </div>
      </section>

      <Grupo titulo="Coordenação" pessoas={COORDENACAO} v={v} cls="eq-coord" carimbo="Coord." />
      <Grupo titulo="Voluntáries" pessoas={VOLUNTARIES} v={v} cls="eq-vol" carimbo="Volunt." desloca={6} />

      <section className="eq-fim">
        <div className="in eq-fim-in">
          <h2>Quer somar?</h2>
          <p>A Frente se faz com quem chega. Fale com a gente pelos canais oficiais.</p>
          <Link className="eq-cta" href="/contatos">Falar com a Frente <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}
