// PROTÓTIPO A · Linha do tempo: a capa traz a régua dos anos (altura = quantos links o ano tem) e cada ano vira
// um capítulo com cor própria, o ano grande preso à esquerda e os registros por mês à direita.
import type { CSSProperties } from "react";
import { ACERVO, ANOS, INTRO } from "@/content/links";
import { Canais, Registro } from "./partes";

const COR = ["rosa", "azul", "papel"];

function mesCurto(date: string) {
  const m = date.match(/^(\p{L}+) de/u);
  return m ? m[1].slice(0, 3) : "no ano";
}

export function LinksLinha() {
  const anos = ANOS.map((ano) => ({ ano, itens: ACERVO.filter((e) => e.ano === ano) }));
  const max = Math.max(...anos.map((a) => a.itens.length));
  return (
    <div className="pl-a">
      <section className="pl-a-capa" aria-labelledby="pl-a-h">
        <div className="in pl-a-capa-in">
          <div className="pl-a-capa-txt">
            <h1 id="pl-a-h">
              <span>A nossa trajetória</span>
              <span>em links.</span>
            </h1>
            <p className="pl-lead">{INTRO}</p>
          </div>
          <nav className="pl-a-regua" aria-label="Anos do acervo">
            <ol>
              {[...anos].reverse().map((a) => (
                <li key={a.ano}>
                  <a href={`#ano-${a.ano}`} style={{ "--h": a.itens.length / max } as CSSProperties}>
                    <span className="pl-a-n">{a.itens.length}</span>
                    <span className="pl-a-barra" aria-hidden="true" />
                    <b>{a.ano}</b>
                    <span className="sr-only">: {a.itens.length} links</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <div className="in pl-a-canais-w">
        <Canais />
      </div>

      {anos.map((a, i) => (
        <section key={a.ano} id={`ano-${a.ano}`} className={`pl-a-ano pl-a-${COR[i % COR.length]}`} aria-labelledby={`ano-${a.ano}-h`}>
          <div className="in pl-a-ano-in">
            <h2 id={`ano-${a.ano}-h`} className="pl-a-num">
              {a.ano}
              <span>{a.itens.length} {a.itens.length === 1 ? "link" : "links"}</span>
            </h2>
            <ol className="pl-a-lista">
              {a.itens.map((e) => (
                <li key={e.url}>
                  <span className="pl-a-mes">{mesCurto(e.date)}</span>
                  <Registro e={e} data={false} tipo />
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}
    </div>
  );
}
