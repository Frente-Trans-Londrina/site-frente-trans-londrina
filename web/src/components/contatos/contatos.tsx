// Página Contatos: a contracapa do zine. O e-mail e o Instagram em destaque, quatro "portas" (por motivo de quem
// chega) como cartas coladas na página, e o carimbo de Londrina fechando. Conteúdo em src/content/contatos.ts.
import Link from "next/link";
import type { CSSProperties } from "react";
import { EMAIL, INSTAGRAM, LONDRINA_CULTURA, PORTAS, type Canal } from "@/content/contatos";
import { Recorte } from "@/components/projetos/partes";
import { CopiarEmail } from "./copiar-email";

const GIRO = [-1.4, 1, 0.8, -0.9];
const COR = ["rosa", "azul", "azul", "rosa"];

function Botao({ canal }: { canal: Canal }) {
  if (canal === "email")
    return <a className="ct-btn ct-btn-main" href={`mailto:${EMAIL}`}>Escrever por e-mail</a>;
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
                  {p.canais.map((c) => <Botao key={c} canal={c} />)}
                </div>
                {p.veja ? <Link className="ct-veja" href={p.veja.href}>{p.veja.rotulo} <span aria-hidden="true">→</span></Link> : null}
              </li>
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
