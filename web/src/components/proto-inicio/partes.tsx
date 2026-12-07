// PROTÓTIPO: peças do Início (carimbo com a fonte e link da fonte).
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
