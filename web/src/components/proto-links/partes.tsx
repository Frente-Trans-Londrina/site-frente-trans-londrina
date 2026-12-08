// Peças comuns às três versões de Links: a seta de link externo, um registro do acervo e o bloco dos canais.
import { CANAIS, GRUPOS, TIPO_NOME, type Entrada } from "@/content/links";
import { comSigla } from "@/components/sigla";

export function Seta() {
  return (
    <svg className="pl-seta" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6 14 14 6M7 6h7v7" />
    </svg>
  );
}

// abre em outra aba; o aviso vai para leitor de tela
export function Externo({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (abre em outra aba)</span>
    </a>
  );
}

export function Registro({ e, data = true, tipo = false }: { e: Entrada; data?: boolean; tipo?: boolean }) {
  return (
    <Externo href={e.url} className="pl-reg">
      <span className="pl-meta">
        <b>{e.source}</b>
        {data ? <> · {e.date}</> : null}
        {e.kind ? <> · {e.kind}</> : null}
        {tipo && e.tipo !== "midia" ? <i className="pl-tipo">{TIPO_NOME[e.tipo]}</i> : null}
      </span>
      <span className="pl-ttl">{comSigla(e.title)}</span>
      {e.note ? <span className="pl-note">{e.note}</span> : null}
    </Externo>
  );
}

export function Canais({ titulo = "Canais da Frente", className = "" }: { titulo?: string; className?: string }) {
  return (
    <section className={`pl-canais ${className}`} aria-labelledby="pl-canais-h">
      <h2 id="pl-canais-h">{titulo}</h2>
      <ul>
        {CANAIS.map((c) => (
          <li key={c.url}>
            <Externo href={c.url} className="pl-canal">
              <b>{c.name}</b>
              <span>{c.note}</span>
              <Seta />
            </Externo>
          </li>
        ))}
        {GRUPOS.map((g) => (
          <li key={g.name}>
            <div className="pl-canal pl-grupo">
              <b>Grupo no WhatsApp · {g.name}</b>
              <span>{g.note}</span>
              <em>link em breve</em>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
