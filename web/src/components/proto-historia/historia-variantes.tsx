// PROTÓTIPO (descartável): três jeitos de viver a História. Mesmo conteúdo (content/historia.ts), mesmo
// título e lead da página atual; muda o recurso visual que carrega o tempo.
//   A Fita      · fundo tinta; a bandeira trans vira uma fita que serpenteia e se desenha com a rolagem.
//   B Folhinha  · cada ano é uma folha de calendário de parede; os meses com marco aparecem circulados.
//   C Varal     · varal de memória: título em letras penduradas, marcos presos com prendedor, ano a ano.
import { comSigla } from "@/components/sigla";
import type { Marco } from "@/content/historia";
import { ANOS, MESES, PRIMEIRO, ULTIMO, mesesDe, quandoDe } from "./dados";
import { FitaRibbon } from "./fita-ribbon";

const TITULO = `Nossa trajetória, de ${PRIMEIRO} a ${ULTIMO}.`;
const LEAD = "Marcos da atuação da Frente, cada um com a fonte pública para conferir.";

function Fonte({ m }: { m: Marco }) {
  if (!m.fonte) return null;
  return (
    <a className="hh-src" href={m.fonte.url} target="_blank" rel="noopener noreferrer">
      Fonte: {m.fonte.label} <span aria-hidden="true">↗</span>
    </a>
  );
}

function Indice({ className }: { className: string }) {
  return (
    <nav className={className} aria-label="Ir para o ano">
      {ANOS.map((a) => (
        <a key={a.ano} href={`#ano-${a.ano}`}>{a.ano}</a>
      ))}
    </nav>
  );
}

/* ============================== A · Fita ============================== */
export function HistoriaFita() {
  let k = 0; // alterna os marcos entre os dois lados da fita, na página inteira
  return (
    <div className="hh hA">
      <section className="hA-hero">
        <div className="in hA-hero-in">
          <h1>{TITULO}</h1>
          <p className="hA-lead">{LEAD}</p>
          <Indice className="hA-idx" />
        </div>
      </section>
      <section className="hA-tl" aria-label="Linha do tempo">
        <FitaRibbon />
        <div className="in hA-rows">
          {ANOS.map((a) => (
            <div key={a.ano} className="hA-yr" id={`ano-${a.ano}`}>
              <div className="hA-plate" data-no>
                <p className="hA-y">{a.ano}</p>
              </div>
              <h2 className="hA-tema">{a.tema}</h2>
              <ol className="hA-list">
                {a.marcos.map((m) => (
                  <li key={m.titulo} className={`hA-ev ${k++ % 2 ? "r" : "l"}`}>
                    <p className="hh-when">{quandoDe(m)}</p>
                    <h3>{m.titulo}</h3>
                    {m.texto ? <p>{comSigla(m.texto)}</p> : null}
                    <Fonte m={m} />
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <p className="hA-end" data-no>e seguimos</p>
        </div>
      </section>
    </div>
  );
}

/* ============================ B · Folhinha ============================ */
// Círculo de caneta em volta do mês (SVG próprio, traço que não fecha, como feito à mão).
function Circulo() {
  return (
    <svg className="hB-ring" viewBox="0 0 100 60" aria-hidden="true" preserveAspectRatio="none">
      <path d="M62 6 C 30 2, 4 14, 6 32 C 8 52, 48 58, 76 52 C 98 46, 98 18, 72 9 C 60 5, 44 6, 34 9" pathLength={1} />
    </svg>
  );
}

export function HistoriaFolhinha() {
  return (
    <div className="hh hB">
      <section className="hB-hero">
        <div className="in hB-hero-in">
          <h1>{TITULO}</h1>
          <p className="hB-lead">{LEAD}</p>
          <Indice className="hB-tabs" />
        </div>
      </section>
      {ANOS.map((a, i) => {
        const marcados = new Set(a.marcos.flatMap(mesesDe));
        return (
          <section key={a.ano} className={`hB-wall c${i % 5}`} id={`ano-${a.ano}`} aria-labelledby={`hB-${a.ano}`}>
            <div className="in">
              <article className="hB-sheet" style={{ "--rot": `${i % 2 ? 0.7 : -0.6}deg` } as React.CSSProperties}>
                <span className="hB-wire" aria-hidden="true" />
                <header className="hB-head">
                  <p className="hB-y" aria-hidden="true">{a.ano}</p>
                  <h2 id={`hB-${a.ano}`}><span className="sr">{a.ano}: </span>{a.tema}</h2>
                </header>
                <ol className="hB-months" aria-hidden="true">
                  {MESES.map((m, mi) => (
                    <li key={m} className={marcados.has(mi) ? "on" : undefined}>
                      {m}
                      {marcados.has(mi) ? <Circulo /> : null}
                    </li>
                  ))}
                </ol>
                <ol className="hB-list">
                  {a.marcos.map((m) => (
                    <li key={m.titulo}>
                      <p className={`hh-when${m.quando ? " on" : ""}`}>{quandoDe(m)}</p>
                      <div>
                        <h3>{m.titulo}</h3>
                        {m.texto ? <p>{comSigla(m.texto)}</p> : null}
                        <Fonte m={m} />
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ============================== C · Varal ============================= */
function Prendedor() {
  return (
    <svg className="hC-pin" viewBox="0 0 16 40" aria-hidden="true">
      <rect x="2" y="0" width="12" height="40" rx="3" />
      <rect x="7" y="4" width="2" height="32" rx="1" className="g" />
      <circle cx="8" cy="15" r="2.4" className="m" />
    </svg>
  );
}

export function HistoriaVaral() {
  const letras = ["NOSSA", "TRAJETÓRIA"];
  return (
    <div className="hh hC">
      <section className="hC-hero">
        <div className="hC-rope top" aria-hidden="true" />
        <div className="in hC-hero-in">
          <h1 aria-label={TITULO}>
            {letras.map((w, li) => (
              <span key={w} className="hC-word" aria-hidden="true">
                {[...w].map((ch, i) => (
                  <span key={i} className={`hC-flag f${(li * 3 + i) % 4}`} style={{ "--r": `${((li * 7 + i * 5) % 9) - 4}deg` } as React.CSSProperties}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
            <span className="hC-sub" aria-hidden="true">de {PRIMEIRO} a {ULTIMO}</span>
          </h1>
          <p className="hC-lead">{LEAD}</p>
          <Indice className="hC-idx" />
        </div>
      </section>
      {ANOS.map((a, i) => (
        <section key={a.ano} className={`hC-row c${i % 4}`} id={`ano-${a.ano}`} aria-labelledby={`hC-${a.ano}`}>
          <div className="in hC-row-in">
            <header className="hC-tag">
              <p className="hC-y" aria-hidden="true">{a.ano}</p>
              <h2 id={`hC-${a.ano}`}><span className="sr">{a.ano}: </span>{a.tema}</h2>
            </header>
            <ol className="hC-line">
              {a.marcos.map((m, j) => (
                <li key={m.titulo} className="hC-card" style={{ "--r": `${[-1.6, 1.2, -0.6, 1.8, -1.2][j % 5]}deg` } as React.CSSProperties}>
                  <Prendedor />
                  <p className="hh-when">{quandoDe(m)}</p>
                  <h3>{m.titulo}</h3>
                  {m.texto ? <p>{comSigla(m.texto)}</p> : null}
                  <Fonte m={m} />
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}
    </div>
  );
}
