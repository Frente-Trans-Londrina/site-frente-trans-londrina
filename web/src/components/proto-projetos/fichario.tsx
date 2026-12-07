"use client";
// PROTÓTIPO B · Fichário: o acervo de um movimento. Uma pasta com abas coloridas, uma por projeto; a aba aberta
// mostra a ficha datilografada, o carimbo, as fontes presas com clipe e o texto completo.
// Abas seguem o padrão WAI-ARIA (setas, Home/End). O link /projetos#id abre a aba certa; sem JS, todas aparecem.
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { PROJETOS, FOTOS_JORNADA_2025 } from "@/content/projetos";
import { Credito, Ficha, Fontes, Selo, TextoCompleto } from "./partes";

const COR = ["azul", "rosa", "vinho", "creme", "noite"];

export function ProjetosFichario() {
  const [atual, setAtual] = useState(-1); // -1 = antes de montar: todas as fichas visíveis (sem JS)
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const pasta = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const doHash = (rolar: boolean) => {
      const i = PROJETOS.findIndex((p) => `#${p.id}` === location.hash);
      if (i < 0) return false;
      setAtual(i);
      if (rolar) pasta.current?.scrollIntoView({ block: "start" });
      return true;
    };
    if (!doHash(true)) setAtual(0);
    const h = () => doHash(true);
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);

  const abrir = (i: number, foco = false) => {
    setAtual(i);
    history.replaceState(null, "", `#${PROJETOS[i].id}`);
    if (foco) abas.current[i]?.focus();
  };
  const teclas = (e: KeyboardEvent, i: number) => {
    const n = PROJETOS.length;
    const alvo = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (alvo === undefined) return;
    e.preventDefault();
    abrir(alvo, true);
  };

  return (
    <div className="pB">
      <section className="pB-topo" aria-labelledby="pB-h">
        <div className="in pB-topo-in">
          <h1 id="pB-h" className="pB-titulo">
            <span className="pB-t1">Das demandas,</span> <span className="pB-t2">os <mark>projetos.</mark></span>
          </h1>
          <p className="pB-lead">
            {PROJETOS.length} frentes de trabalho, próprias e em parceria, a partir das demandas da população trans de
            Londrina e região. Abra uma pasta.
          </p>
        </div>
      </section>

      <section className="pB-mesa" aria-label="Fichário de projetos">
        <div className="in">
          <div className="pB-pasta" ref={pasta} data-js={atual >= 0 ? "" : undefined}>
            <div className="pB-abas" role="tablist" aria-label="Projetos">
              {PROJETOS.map((p, i) => (
                <button
                  key={p.id}
                  ref={(el) => { abas.current[i] = el; }}
                  type="button"
                  role="tab"
                  id={`aba-${p.id}`}
                  aria-controls={p.id}
                  aria-selected={atual === i}
                  tabIndex={atual === i || (atual < 0 && i === 0) ? 0 : -1}
                  className={`pB-aba pB-${COR[i]}`}
                  onClick={() => abrir(i)}
                  onKeyDown={(e) => teclas(e, i)}
                >
                  {p.curto}
                </button>
              ))}
            </div>

            {PROJETOS.map((p, i) => (
              <article
                key={p.id}
                id={p.id}
                role="tabpanel"
                aria-labelledby={`aba-${p.id}`}
                hidden={atual >= 0 && atual !== i}
                tabIndex={0}
                className={`pB-folha pB-${COR[i]}`}
              >
                <div className="pB-papel">
                  <span className="pB-clipe" aria-hidden="true" />
                  <header className="pB-cab">
                    <p className="pB-area">{p.area}</p>
                    <h2 className="pB-nome">{p.nome}</h2>
                    <p className="pB-resumo">{p.resumo}</p>
                  </header>
                  <Selo p={p} className="pB-selo" />
                  <Ficha p={p} className="pB-ficha" />
                  <Credito p={p} />
                  <div className="pB-pe">
                    <Fontes fontes={p.fontes} />
                    {p.id === "jornada" ? (
                      <a className="pB-link" href={FOTOS_JORNADA_2025} target="_blank" rel="noopener noreferrer">Ver as fotos da Jornada 2025 <span aria-hidden="true">↗</span></a>
                    ) : null}
                  </div>
                  <TextoCompleto p={p} />
                </div>
                {i < PROJETOS.length - 1 && atual >= 0 ? (
                  <button type="button" className="pB-prox" onClick={() => abrir(i + 1, true)}>
                    Próxima pasta: {PROJETOS[i + 1].curto} <span aria-hidden="true">→</span>
                  </button>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
