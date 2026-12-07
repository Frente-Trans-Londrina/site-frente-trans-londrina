// PROTÓTIPO (descartável): peças compartilhadas pelas variantes do Início.
import Link from "next/link";
import { CANAIS } from "@/content/links";
import type { Credencial } from "./dados";

// Carimbo circular: texto em volta, duas linhas no miolo. Desenhado em SVG (não é ícone de sistema).
export function Carimbo({ c, cor = "currentColor" }: { c: Credencial; cor?: string }) {
  const id = `arc-${c.id}`;
  // Só é "fonte oficial" quando quem publica é órgão público (rótulo com a instituição entre parênteses).
  const orgao = c.fonte?.label.match(/\(([^)]+)\)/)?.[1];
  const volta = orgao ? `Fonte oficial · ${orgao} · ` : c.fonte ? `Fonte · ${c.fonte.label} · ` : "Frente Trans Londrina · ";
  return (
    <svg className="pi-stamp" viewBox="0 0 200 200" aria-hidden="true" style={{ color: cor }}>
      <defs><path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <text className="pi-stamp-arc"><textPath href={`#${id}`} textLength="484" lengthAdjust="spacing">{volta}</textPath></text>
      <text x="100" y="94" textAnchor="middle" className="pi-stamp-a">{c.selo[0]}</text>
      <text x="100" y="122" textAnchor="middle" className="pi-stamp-b">{c.selo[1]}</text>
    </svg>
  );
}

export function Fonte({ c }: { c: Credencial }) {
  if (!c.fonte) return null;
  return (
    <a className="pi-src" href={c.fonte.url} target="_blank" rel="noopener noreferrer">
      Fonte: {c.fonte.label} <span aria-hidden="true">↗</span>
    </a>
  );
}

export function Gancho({ c }: { c: Credencial }) {
  return <Link className="pi-hook" href={c.gancho.href}>{c.gancho.label} <span aria-hidden="true">→</span></Link>;
}

const INSTAGRAM = CANAIS.find((x) => x.url.includes("instagram.com"))?.url ?? "https://www.instagram.com/frentetranslondrina/";

// Fecho com os dois caminhos (mesmo do Quem somos, para o protótipo).
export function Fecho() {
  return (
    <section className="qc scene" aria-labelledby="pi-qc-h">
      <h2 id="pi-qc-h" className="sr-only">Como participar</h2>
      <div className="qc-side qc-com">
        <p className="qc-who">Sou da comunidade</p>
        <h3>Precisa de apoio?</h3>
        <p>O Projeto Vagalumes garante atendimento psicológico em condições acessíveis. E é pelo Instagram que a Frente compartilha suas ações.</p>
        <div className="qc-acts">
          <Link className="pillbig" href="/projetos#vagalumes">Conhecer o Vagalumes <span aria-hidden="true">→</span></Link>
          <a className="pillbig alt" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Seguir no Instagram <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="qc-side qc-ins">
        <p className="qc-who">Represento uma instituição</p>
        <h3>Vamos construir juntos?</h3>
        <p>A Frente desenvolve projetos com instituições públicas, universidades, sociedade civil, profissionais, empresas e agentes culturais.</p>
        <div className="qc-acts">
          <Link className="pillbig inv" href="/contatos">Falar com a Frente <span aria-hidden="true">→</span></Link>
          <Link className="pillbig ghost" href="/projetos">Ver os projetos <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
