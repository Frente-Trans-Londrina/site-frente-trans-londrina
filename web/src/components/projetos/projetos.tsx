// Página Projetos: o programa de um festival. A capa traz a lista dos projetos; a fita da bandeira atravessa;
// cada projeto é um ingresso: no corpo, resumo, ficha, fontes e o texto completo da Frente (recolhido); no
// canhoto picotado, a arte tirada do conteúdo dele (artes.tsx). Conteúdo em src/content/projetos.ts.
import type { CSSProperties } from "react";
import { PROJETOS, FOTOS_JORNADA_2025 } from "@/content/projetos";
import { ARTE } from "./artes";
import { Credito, Ficha, Fontes, TextoCompleto } from "./partes";

// cor de cada ingresso: os carimbos da Incidência e a capa do livro pedem fundos próprios
const COR = ["azul", "rosa", "azul", "papel", "rosa"];
const GIRO = [-1.2, 0.9, -0.6, 1.1, -0.9];

export function Projetos() {
  return (
    <div className="pj">
      <section className="pj-capa" aria-labelledby="pj-h">
        <div className="in pj-capa-in">
          <div className="pj-capa-txt">
            <p className="pj-sobre">Programa · Frente Trans Londrina</p>
            <h1 id="pj-h" className="pj-titulo">
              <span className="pj-t1">Das demandas,</span>
              <span className="pj-t2">os projetos.</span>
            </h1>
            <p className="pj-lead">
              {PROJETOS.length} frentes de trabalho, próprias e em parceria, a partir das demandas da população trans
              de Londrina e região.
            </p>
          </div>
          <nav className="pj-lineup" aria-label="Projetos nesta página">
            <ol>
              {PROJETOS.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>
                    <span className="pj-lu-nome">{p.curto}</span>
                    <span className="pj-lu-area">{p.area}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <div className="pj-fita" aria-hidden="true"><i /><i /><i /><i /><i /></div>

      <section className="pj-ingressos" aria-label="Projetos">
        <div className="in pj-lista">
          {PROJETOS.map((p, i) => (
            <article key={p.id} id={p.id} className={`pj-ing pj-${COR[i % COR.length]}`} aria-labelledby={`${p.id}-h`} style={{ "--r": `${GIRO[i % GIRO.length]}deg` } as CSSProperties}>
              <div className="pj-corpo">
                <p className="pj-area">{p.area}</p>
                <h2 id={`${p.id}-h`} className="pj-nome">{p.nome}</h2>
                <p className="pj-resumo">{p.resumo}</p>
                <Ficha p={p} className="pj-ficha" />
                <Credito p={p} />
                <Fontes fontes={p.fontes} />
                {p.id === "jornada" ? (
                  <a className="pj-link" href={FOTOS_JORNADA_2025} target="_blank" rel="noopener noreferrer">Fotos da Jornada 2025 <span aria-hidden="true">↗</span></a>
                ) : null}
                <TextoCompleto p={p} />
              </div>
              <div className="pj-canhoto pj-arte">{ARTE[p.id](p)}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
