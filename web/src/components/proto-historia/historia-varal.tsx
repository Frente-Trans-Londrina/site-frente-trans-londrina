// PROTÓTIPO: a História como um varal de memória cuja corda é a bandeira trans (mistura das variantes Fita e
// Varal; as três variantes estão na branch proto/historia-variantes). Tudo o que está na página fica preso na
// fita: as letras do título, os algarismos de cada ano e cada marco, com o seu prendedor.
import { comSigla } from "@/components/sigla";
import type { Marco } from "@/content/historia";
import { ANOS, PRIMEIRO, ULTIMO, quandoDe } from "./dados";
import { AberturaFita } from "./abertura-fita";
import { FitaVaral } from "./fita-varal";

const TITULO = `Nossa trajetória, de ${PRIMEIRO} a ${ULTIMO}.`;
const LEAD = "Marcos da atuação da Frente, cada um com a fonte pública para conferir.";
// Frase de fechamento (escrita à mão pela fita). Sem afirmar fato; linguagem neutra.
const FRASE = ["A gente segue.", "A história também."];

// Prendedor de madeira (SVG próprio). data-pin marca o ponto por onde a fita passa.
function Prendedor({ className = "hv-pin" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 40" aria-hidden="true" data-pin>
      <rect x="2" y="0" width="12" height="40" rx="3" className="m" />
      <rect x="7" y="4" width="2" height="32" rx="1" className="g" />
      <circle cx="8" cy="15" r="2.4" className="s" />
    </svg>
  );
}

// Papel pendurado com um caractere (título e anos). Cor e giro variam de forma determinística.
function Bandeirola({ ch, i, grande }: { ch: string; i: number; grande?: boolean }) {
  return (
    <span className={`hv-flag f${i % 4}${grande ? " big" : ""}`} style={{ "--r": `${((i * 5) % 9) - 4}deg` } as React.CSSProperties}>
      <Prendedor className="hv-pin sm" />
      {ch}
    </span>
  );
}

function Fonte({ m }: { m: Marco }) {
  if (!m.fonte) return null;
  return (
    <a className="hh-src" href={m.fonte.url} target="_blank" rel="noopener noreferrer">
      Fonte: {m.fonte.label} <span aria-hidden="true">↗</span>
    </a>
  );
}

const GIRO = [-1.6, 1.2, -0.7, 1.8, -1.2];

// A abertura "a cidade acende" (rolagem presa, canvas) travava no computador do Luca e no celular (08/12).
// Para o evento fica o varal já montado; troque para true quando houver tempo de otimizar.
const ABERTURA_ANIMADA = false;

export function HistoriaVaral() {
  return (
    <div className="hh hv">
      <FitaVaral />

      <AberturaFita pular={`#ano-${ANOS[0].ano}`} animada={ABERTURA_ANIMADA}>
        <div className="in hv-hero-in">
          <h1 aria-label={TITULO}>
            {["NOSSA", "TRAJETÓRIA"].map((w, li) => (
              <span key={w} className="hv-word" aria-hidden="true">
                {[...w].map((ch, i) => <Bandeirola key={i} ch={ch} i={li * 3 + i} />)}
              </span>
            ))}
          </h1>
          <div className="hv-depois">
            <p className="hv-sub" aria-hidden="true">de {PRIMEIRO} a {ULTIMO}</p>
            <p className="hv-lead">{LEAD}</p>
            <nav className="hv-idx" aria-label="Ir para o ano">
              {ANOS.map((a) => <a key={a.ano} href={`#ano-${a.ano}`}>{a.ano}</a>)}
            </nav>
          </div>
        </div>
      </AberturaFita>

      {ANOS.map((a, ai) => (
        <section key={a.ano} className={`hv-row c${ai % 4}`} id={`ano-${a.ano}`} aria-labelledby={`hv-${a.ano}`}>
          <div className="in">
            <ol className="hv-line">
              <li className="hv-tag">
                <p className="hv-year" aria-hidden="true">
                  {[...a.ano].map((ch, i) => <Bandeirola key={i} ch={ch} i={ai + i} grande />)}
                </p>
                <h2 id={`hv-${a.ano}`}><span className="sr">{a.ano}: </span>{a.tema}</h2>
              </li>
              {a.marcos.map((m, j) => (
                <li key={m.titulo} className="hv-card" style={{ "--r": `${GIRO[(ai + j) % GIRO.length]}deg` } as React.CSSProperties}>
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

      {/* fecho: a fita sublinha a frase como uma assinatura e termina num coração */}
      <div className="hv-coda">
        <div className="in">
          <p className="hv-assinatura" data-assinatura>{FRASE[0]} <span>{FRASE[1]}</span></p>
        </div>
      </div>
    </div>
  );
}
