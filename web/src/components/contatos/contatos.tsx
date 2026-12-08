// Página Contatos: a contracapa do zine. O e-mail e o Instagram em destaque, quatro "portas" (por motivo de quem
// chega) como cartas coladas na página, e o carimbo de Londrina fechando. Conteúdo em src/content/contatos.ts.
import Link from "next/link";
import type { CSSProperties } from "react";
import { EMAIL, INSTAGRAM, LONDRINA_CULTURA, PORTAS, mailto, type Canal, type Porta } from "@/content/contatos";
import { PARCEIROS } from "@/content/home";
import { Recorte } from "@/components/projetos/partes";
import { CopiarEmail } from "./copiar-email";

const GIRO = [-1.4, 1, 0.8, -0.9];
const COR = ["rosa", "azul", "azul", "rosa"];

function Botao({ canal, porta }: { canal: Canal; porta: Porta }) {
  if (canal === "email")
    return <a className="ct-btn ct-btn-main" href={mailto(porta)}>Escrever por e-mail</a>;
  if (canal === "instagram")
    return (
      <a className="ct-btn" href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
        Mensagem no Instagram <span aria-hidden="true">↗</span><span className="sr-only"> (abre em outra aba)</span>
      </a>
    );
  return (
    <a className="ct-btn" href={LONDRINA_CULTURA} target="_blank" rel="noopener noreferrer">
      Perfil no Londrina Cultura <span aria-hidden="true">↗</span><span className="sr-only"> (abre em outra aba)</span>
    </a>
  );
}

// o cartão-postal do topo: borda de correio aéreo nas cores da bandeira, selo com a logo, carimbo de Londrina e endereço
function Postal() {
  return (
    <div className="ct-env" aria-hidden="true">
      <div className="ct-env-in">
        <div className="ct-env-selo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-frente-trans-sem-fundo.png" alt="" width={500} height={391} />
        </div>
        <svg className="ct-env-marca" viewBox="0 0 220 90">
          <defs><path id="ct-marca-arc" d="M45,45 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" /></defs>
          <circle cx="45" cy="45" r="40" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="45" cy="45" r="25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text className="ct-env-marca-t"><textPath href="#ct-marca-arc">Londrina · Paraná · Londrina · </textPath></text>
          <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M92,24 q9,-8 18,0 t18,0 t18,0 t18,0 t18,0" />
            <path d="M92,38 q9,-8 18,0 t18,0 t18,0 t18,0 t18,0" />
            <path d="M92,52 q9,-8 18,0 t18,0 t18,0 t18,0 t18,0" />
            <path d="M92,66 q9,-8 18,0 t18,0 t18,0 t18,0 t18,0" />
          </g>
        </svg>
        <div className="ct-env-end">
          <p className="ct-env-nome">Frente Trans Londrina</p>
          <p>Londrina, Paraná</p>
          <i /><i /><i />
        </div>
      </div>
    </div>
  );
}

function Carimbo() {
  return (
    <svg className="ct-carimbo" viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id="ct-arc" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" /></defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <text className="ct-carimbo-arc"><textPath href="#ct-arc" startOffset="0">Londrina · Paraná · desde janeiro de 2021 · </textPath></text>
      <text className="ct-carimbo-a" x="100" y="108" textAnchor="middle" textLength="76" lengthAdjust="spacingAndGlyphs">FTL</text>
      <text className="ct-carimbo-b" x="100" y="132" textAnchor="middle">2021</text>
    </svg>
  );
}

export function Contatos() {
  return (
    <div className="ct">
      <section className="ct-capa" aria-labelledby="ct-h">
        <div className="in ct-capa-in">
          <h1 id="ct-h" className="sr-only">Fala com a gente.</h1>
          <Recorte texto="Fala com a gente" className="ct-recorte" />
          <p className="ct-lead">Imprensa, parcerias e quem quer chegar mais perto: escolha a porta, escreva e a gente responde.</p>
          <Postal />
          <div className="ct-postal">
            <p className="ct-postal-k">E-mail oficial</p>
            <p className="ct-postal-e">{EMAIL.split("@")[0]}<wbr />@{EMAIL.split("@")[1]}</p>
            <div className="ct-postal-a">
              <CopiarEmail email={EMAIL} />
              <a className="ct-btn" href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
                Instagram {INSTAGRAM.nome} <span aria-hidden="true">↗</span><span className="sr-only"> (abre em outra aba)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="ct-fita" aria-hidden="true"><i /><i /><i /><i /><i /></div>

      <section className="ct-portas" aria-labelledby="ct-portas-h">
        <div className="in">
          <h2 id="ct-portas-h" className="ct-h2">Por qual porta você chega?</h2>
          <ul className="ct-lista">
            {PORTAS.map((p, i) => (
              <li key={p.id} className={`ct-carta ct-${COR[i]}`} style={{ "--r": `${GIRO[i]}deg` } as CSSProperties}>
                <h3>{p.nome}</h3>
                <p className="ct-chamada">{p.chamada}</p>
                <p className="ct-mande"><b>Na primeira mensagem:</b> {p.mande}</p>
                <div className="ct-canais">
                  {p.canais.map((c) => <Botao key={c} canal={c} porta={p} />)}
                </div>
                {p.veja ? <Link className="ct-veja" href={p.veja.href}>{p.veja.rotulo} <span aria-hidden="true">→</span></Link> : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ct-caminha" aria-labelledby="ct-caminha-h">
        <div className="in">
          <h2 id="ct-caminha-h" className="ct-h2 ct-h2-esc">Com quem já caminhamos</h2>
          <p className="ct-caminha-p">Instituições com projeto, edital ou cooperação documentados junto da Frente.</p>
          <ul className="ct-selos">
            {PARCEIROS.map((nome, i) => (
              <li key={nome} style={{ "--r": `${[-2.2, 1.4, -0.8, 2, -1.5, 0.9, -2.4, 1.7][i % 8]}deg` } as CSSProperties}>{nome}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ct-fim" aria-label="Endereço">
        <div className="in ct-fim-in">
          <Carimbo />
          <div className="ct-fim-txt">
            <p className="ct-fim-a">Londrina, Paraná.</p>
            <p>Coletivo Travestigênere Frente Trans de Londrina, fundado em janeiro de 2021.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
