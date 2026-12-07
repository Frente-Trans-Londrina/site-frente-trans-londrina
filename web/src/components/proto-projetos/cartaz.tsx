// PROTÓTIPO A · Cartaz: o muro da cidade. O herói é o muro com o índice em cartazinhos colados; cada projeto é
// um cartaz grande com composição tirada do próprio conteúdo (datas da Jornada, vaga-lumes, carimbos dos
// conselhos, capa do livro, letreiro da Mostra), sempre com resumo, ficha, fontes e o texto completo ao lado.
import type { CSSProperties, ReactNode } from "react";
import { PROJETOS, FOTOS_JORNADA_2025, type Projeto } from "@/content/projetos";
import { ARTE } from "./artes";
import { Credito, Ficha, Fontes, Recorte, TextoCompleto } from "./partes";

const COR: Record<string, string> = { jornada: "azul", vagalumes: "noite", incidencia: "rosa", travessias: "papel", trava: "vinho" };

function Info({ p, extra }: { p: Projeto; extra?: ReactNode }) {
  return (
    <div className="pA-info">
      <h2 id={`${p.id}-h`} className="pA-nome">{p.nome}</h2>
      <p className="pA-resumo">{p.resumo}</p>
      <Ficha p={p} className="pA-ficha" />
      <Credito p={p} />
      {extra}
      <Fontes fontes={p.fontes} />
      <TextoCompleto p={p} />
    </div>
  );
}

function Cartaz({ p, arte, extra }: { p: Projeto; arte: ReactNode; extra?: ReactNode }) {
  return (
    <section id={p.id} className={`pA-sec pA-${COR[p.id]}`} aria-labelledby={`${p.id}-h`}>
      <div className="in pA-grid">
        <div className="pA-arte">{arte}</div>
        <Info p={p} extra={extra} />
      </div>
    </section>
  );
}

export function ProjetosCartaz() {
  return (
    <div className="pA">
      <section className="pA-muro" aria-labelledby="pA-h">
        <div className="in pA-muro-in">
          <h1 id="pA-h" className="pA-titulo" aria-label="Das demandas, os projetos.">
            <Recorte texto="Das demandas," />
            <span className="pA-titulo-2">os projetos.</span>
          </h1>
          <p className="pA-lead">
            {PROJETOS.length} frentes de trabalho, próprias e em parceria, a partir das demandas da população trans de
            Londrina e região.
          </p>
          <nav className="pA-indice" aria-label="Projetos nesta página">
            {PROJETOS.map((p, i) => (
              <a key={p.id} href={`#${p.id}`} className={`pA-mini pA-${COR[p.id]}`} style={{ "--r": `${[-3, 2.5, -1.5, 3, -2.5][i]}deg` } as CSSProperties}>
                <span className="pA-mini-area">{p.area}</span>
                <span className="pA-mini-nome">{p.curto}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {PROJETOS.map((p) => (
        <Cartaz
          key={p.id}
          p={p}
          arte={ARTE[p.id](p)}
          extra={p.id === "jornada" ? <a className="pA-link" href={FOTOS_JORNADA_2025} target="_blank" rel="noopener noreferrer">Ver as fotos da Jornada 2025 <span aria-hidden="true">↗</span></a> : undefined}
        />
      ))}
    </div>
  );
}
