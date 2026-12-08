// PROTÓTIPO C · Clipping: o acervo como a primeira página de um jornal da própria Frente. Três manchetes (as pautas
// que mais aparecem: cotas na UEL, Marcha Trans, Mostra TRAVA), o resto em colunas por ano, e no rodapé da página
// os registros institucionais, a pesquisa e o expediente com os canais.
import { ACERVO, ANOS, MANCHETES, type Entrada } from "@/content/links";
import { comSigla } from "@/components/sigla";
import { Canais, Externo, Registro, Seta } from "./partes";

function Manchete({ e, n }: { e: Entrada; n: number }) {
  return (
    <article className={`pl-c-m pl-c-m${n}`}>
      <p className="pl-meta">
        <b>{e.source}</b> · {e.date}
      </p>
      <h2 className="pl-c-mt">{comSigla(e.title)}</h2>
      {e.note ? <p className="pl-c-mn">{e.note}</p> : null}
      <Externo href={e.url} className="pl-c-ler">
        Ler no {e.source} <Seta />
      </Externo>
    </article>
  );
}

export function LinksClipping() {
  const manchetes = MANCHETES.map((u) => ACERVO.find((e) => e.url === u)!);
  const resto = ACERVO.filter((e) => e.tipo === "midia" && !MANCHETES.includes(e.url));
  const registros = ACERVO.filter((e) => e.tipo === "registro");
  const academico = ACERVO.filter((e) => e.tipo === "academico");
  const datados = ACERVO.filter((e) => e.mes);
  const de = datados[datados.length - 1].date;
  const ate = datados[0].date;

  return (
    <div className="pl-c">
      <div className="in">
        <div className="pl-c-folha">
          <header className="pl-c-cab">
            <p className="pl-c-ed">
              <span>Londrina, PR</span>
              <span>de {de} a {ate}</span>
              <span>{ACERVO.length} registros</span>
            </p>
            <h1 className="pl-c-tit">
              Acervo <em>Frente Trans</em>
            </h1>
            <p className="pl-c-sub">A trajetória da Frente Trans de Londrina contada por reportagens, entrevistas, registros e pesquisas.</p>
            <div className="pl-c-fita" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          </header>

          <div className="pl-c-capa">
            {manchetes.map((e, i) => (
              <Manchete key={e.url} e={e} n={i + 1} />
            ))}
          </div>

          <section className="pl-c-cols" aria-labelledby="pl-c-midia">
            <h2 id="pl-c-midia" className="pl-c-sec">Na mídia, ano a ano</h2>
            <div className="pl-c-texto">
              {ANOS.map((ano) => {
                const itens = resto.filter((e) => e.ano === ano);
                if (!itens.length) return null;
                return (
                  <div key={ano} className="pl-c-ano">
                    <h3>{ano}</h3>
                    <ul>
                      {itens.map((e) => (
                        <li key={e.url}>
                          <Registro e={e} />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="pl-c-pe">
            <section className="pl-c-box" aria-labelledby="pl-c-reg">
              <h2 id="pl-c-reg" className="pl-c-sec">Registros institucionais</h2>
              <ul>
                {registros.map((e) => (
                  <li key={e.url}><Registro e={e} /></li>
                ))}
              </ul>
            </section>
            <section className="pl-c-box pl-c-acad" aria-labelledby="pl-c-ac">
              <h2 id="pl-c-ac" className="pl-c-sec">Na pesquisa</h2>
              <ul>
                {academico.map((e) => (
                  <li key={e.url}><Registro e={e} /></li>
                ))}
              </ul>
            </section>
            <Canais titulo="Expediente: canais da Frente" className="pl-c-exp" />
          </div>
        </div>
      </div>
    </div>
  );
}
