// Modo Jornal de Links: a primeira página de um jornal. Índice "Nesta edição" à esquerda, a manchete no centro,
// duas matérias na coluna da direita, uma citação em destaque, a mídia em colunas por ano, os documentos
// oficiais e a pesquisa em caixas e o expediente com os canais.
import { ACERVO, ANOS, CITACAO, MANCHETES, type Entrada } from "@/content/links";
import { comSigla } from "@/components/sigla";
import { Canais, Externo, Registro, Seta } from "./partes";

function Materia({ e, n, leia = "Leia no" }: { e: Entrada; n: number; leia?: string }) {
  return (
    <article className={`pl-c-m pl-c-m${n}`}>
      <p className="pl-meta">
        <b>{e.source}</b> · {e.date}
      </p>
      <h2 className="pl-c-mt">{comSigla(e.title)}</h2>
      {e.note ? <p className="pl-c-mn">{e.note}</p> : null}
      <Externo href={e.url} className="pl-c-ler">
        {leia} {e.source} <Seta />
      </Externo>
    </article>
  );
}

export function ClippingCorpo() {
  const [lead, ...laterais] = MANCHETES.map((u) => ACERVO.find((e) => e.url === u)!);
  const registros = ACERVO.filter((e) => e.tipo === "registro");
  const academico = ACERVO.filter((e) => e.tipo === "academico");
  // "Leia também" da manchete: as outras matérias do acervo que tratam das cotas trans
  const mais = ACERVO.filter((e) => /cotas/i.test(e.title) && e.url !== lead.url && e.tipo === "midia").slice(0, 3);
  // o que já saiu na primeira página não se repete nas colunas por ano
  const resto = ACERVO.filter((e) => e.tipo === "midia" && !MANCHETES.includes(e.url) && !mais.includes(e));
  const citacao = ACERVO.find((e) => e.url === CITACAO.url)!;
  const secoes = [
    { href: "#pl-c-midia", rot: "Na mídia", n: ACERVO.filter((e) => e.tipo === "midia").length },
    { href: "#pl-c-reg", rot: "Registros institucionais", n: registros.length },
    { href: "#pl-c-ac", rot: "Na pesquisa", n: academico.length },
  ];

  return (
    <>
      <div className="pl-c-front">
        <aside className="pl-c-indice" aria-label="Nesta edição">
          <h2 className="pl-c-flag pl-c-flag-s">Nesta edição</h2>
          <ul>
            {secoes.map((s) => (
              <li key={s.href}>
                <a href={s.href}>
                  <span>{s.rot}</span>
                  <i aria-hidden="true" />
                  <b>{s.n}</b>
                </a>
              </li>
            ))}
          </ul>
          <h2 className="pl-c-flag pl-c-flag-s">Por ano</h2>
          <ul className="pl-c-anos">
            {ANOS.map((a) => (
              <li key={a}>
                <span>{a}</span>
                <i aria-hidden="true" />
                <b>{ACERVO.filter((e) => e.ano === a).length}</b>
              </li>
            ))}
          </ul>
        </aside>

        <div className="pl-c-centro">
          <Materia e={lead} n={1} leia="Continue lendo no" />
          <aside className="pl-c-mais" aria-labelledby="pl-c-mais-h">
            <h2 id="pl-c-mais-h" className="pl-c-flag pl-c-flag-s">Mais sobre as cotas trans na UEL</h2>
            <ul>
              {mais.map((e) => (
                <li key={e.url}><Registro e={e} /></li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="pl-c-lat">
          {laterais.map((e, i) => (
            <Materia key={e.url} e={e} n={i + 2} />
          ))}
        </div>
      </div>

      <figure className="pl-c-cita">
        <blockquote>
          <p>{CITACAO.texto}</p>
        </blockquote>
        <figcaption>
          Título da matéria do <Externo href={CITACAO.url}>{citacao.source}, {citacao.date} <Seta /></Externo>
        </figcaption>
      </figure>

      <section className="pl-c-cols" aria-labelledby="pl-c-midia">
        <h2 id="pl-c-midia" className="pl-c-flag">Na mídia, ano a ano</h2>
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
          <h2 id="pl-c-reg" className="pl-c-flag">Registros institucionais</h2>
          <ul>
            {registros.map((e) => (
              <li key={e.url}><Registro e={e} /></li>
            ))}
          </ul>
        </section>
        <div className="pl-c-lado">
          <section className="pl-c-acad" aria-labelledby="pl-c-ac">
            <h2 id="pl-c-ac" className="pl-c-flag">Na pesquisa</h2>
            <ul>
              {academico.map((e) => (
                <li key={e.url}><Registro e={e} /></li>
              ))}
            </ul>
          </section>
          <Canais titulo="Expediente: canais da Frente" className="pl-c-exp" />
        </div>
      </div>
    </>
  );
}
