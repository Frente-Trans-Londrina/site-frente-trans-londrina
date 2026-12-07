// PROTÓTIPO: peças comuns às três versões da página Projetos.
import { Fragment, type ReactNode } from "react";
import { comSigla } from "@/components/sigla";
import type { Fonte, Projeto } from "@/content/projetos";

// *palavra* vira itálico; a sigla LGBT ganha o sublinhado do arco-íris.
export function fmt(texto: string): ReactNode {
  return texto.split(/(\*[^*]+\*)/).map((p, i) =>
    p.startsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : <Fragment key={i}>{comSigla(p)}</Fragment>,
  );
}

// Texto integral da Frente, recolhido. <details> funciona sem JavaScript e com o leitor de tela.
export function TextoCompleto({ p, className = "" }: { p: Projeto; className?: string }) {
  return (
    <details className={`pp-full ${className}`}>
      <summary>
        <span className="pp-full-abre">Ler o texto completo</span>
        <span className="pp-full-fecha">Recolher o texto</span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7.5 10 13.5 16 7.5" /></svg>
      </summary>
      <div className="pp-full-txt">
        {p.texto.map((b, i) => (
          <Fragment key={i}>
            {b.titulo ? <h3>{fmt(b.titulo)}</h3> : null}
            {b.paragrafos.map((t, j) => <p key={j}>{fmt(t)}</p>)}
          </Fragment>
        ))}
      </div>
    </details>
  );
}

export function Fontes({ fontes, className = "" }: { fontes: Fonte[]; className?: string }) {
  if (!fontes.length) return null;
  return (
    <ul className={`pp-fontes ${className}`} aria-label="Fontes">
      {fontes.map((f) => (
        <li key={f.url}>
          <a href={f.url} target="_blank" rel="noopener noreferrer">
            Fonte: {f.label} <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Ficha({ p, className = "" }: { p: Projeto; className?: string }) {
  return (
    <dl className={`pp-ficha ${className}`}>
      {p.ficha.map((f) => (
        <div key={f.rotulo}>
          <dt>{fmt(f.rotulo)}</dt>
          <dd>{fmt(f.valor)}</dd>
        </div>
      ))}
    </dl>
  );
}

// Crédito obrigatório do edital: sempre visível.
export function Credito({ p }: { p: Projeto }) {
  return p.credito ? <p className="pp-credito">{p.credito}</p> : null;
}

// Carimbo circular com o destaque do projeto no miolo e o nome em volta. Decorativo: o texto está na ficha.
export function Selo({ p, cor = "currentColor", className = "" }: { p: Projeto; cor?: string; className?: string }) {
  const id = `pp-arc-${p.id}`;
  return (
    <svg className={`pp-selo ${className}`} viewBox="0 0 200 200" aria-hidden="true" style={{ color: cor }}>
      <defs><path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <text className="pp-selo-arc"><textPath href={`#${id}`} textLength="484" lengthAdjust="spacing">{"Frente Trans Londrina · Projetos · "}</textPath></text>
      <text x="100" y="96" textAnchor="middle" className="pp-selo-a" {...(p.destaque[0].length > 6 ? { textLength: 100, lengthAdjust: "spacingAndGlyphs" } : {})}>{p.destaque[0]}</text>
      <text x="100" y="124" textAnchor="middle" className="pp-selo-b">{p.destaque[1]}</text>
    </svg>
  );
}

// Letras recortadas (as do título do Início e dos nomes da Equipe). O texto real vai no aria-label de quem usa.
export function Recorte({ texto, className = "" }: { texto: string; className?: string }) {
  return (
    <span className={`pp-ransom ${className}`} aria-hidden="true">
      {texto.split(" ").map((palavra, w) => (
        <span key={w} className="pp-ransom-w">
          {[...palavra.toUpperCase()].map((ch, i) => <span key={i} className={`L L${(i * 5 + w * 3 + palavra.length) % 6}`}>{ch}</span>)}
        </span>
      ))}
    </span>
  );
}
