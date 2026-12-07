// PROTÓTIPO C · Programação: a página é o programa de um festival. A capa traz o "line-up" com os cinco
// projetos; a fita da bandeira atravessa; cada projeto é um ingresso com canhoto picotado (carimbo e fontes).
import type { CSSProperties } from "react";
import { PROJETOS, FOTOS_JORNADA_2025 } from "@/content/projetos";
import { Credito, Ficha, Fontes, Selo, TextoCompleto } from "./partes";

const COR = ["azul", "rosa", "papel", "rosa", "azul"];

export function ProjetosProgramacao() {
  return (
    <div className="pC">
      <section className="pC-capa" aria-labelledby="pC-h">
        <div className="in pC-capa-in">
          <div className="pC-capa-txt">
            <p className="pC-sobre">Programa · Frente Trans Londrina</p>
            <h1 id="pC-h" className="pC-titulo">
              <span className="pC-t1">Das demandas,</span>
              <span className="pC-t2">os projetos.</span>
            </h1>
            <p className="pC-lead">
              {PROJETOS.length} frentes de trabalho, próprias e em parceria, a partir das demandas da população trans
              de Londrina e região.
            </p>
          </div>
          <nav className="pC-lineup" aria-label="Projetos nesta página">
            <ol>
              {PROJETOS.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>
                    <span className="pC-lu-nome">{p.curto}</span>
                    <span className="pC-lu-area">{p.area}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <div className="pC-fita" aria-hidden="true"><i /><i /><i /><i /><i /></div>

      <section className="pC-ingressos" aria-label="Projetos">
        <div className="in pC-lista">
          {PROJETOS.map((p, i) => (
            <article key={p.id} id={p.id} className={`pC-ing pC-${COR[i]}`} aria-labelledby={`${p.id}-h`} style={{ "--r": `${[-1.2, 0.9, -0.6, 1.1, -0.9][i]}deg` } as CSSProperties}>
              <div className="pC-corpo">
                <p className="pC-area">{p.area}</p>
                <h2 id={`${p.id}-h`} className="pC-nome">{p.nome}</h2>
                <p className="pC-resumo">{p.resumo}</p>
                <Ficha p={p} className="pC-ficha" />
                <Credito p={p} />
                <TextoCompleto p={p} />
              </div>
              <div className="pC-canhoto">
                <Selo p={p} className="pC-selo" />
                <Fontes fontes={p.fontes} />
                {p.id === "jornada" ? (
                  <a className="pC-link" href={FOTOS_JORNADA_2025} target="_blank" rel="noopener noreferrer">Fotos de 2025 <span aria-hidden="true">↗</span></a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
