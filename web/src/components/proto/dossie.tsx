import Link from "next/link";
import { REGISTROS } from "@/content/links";
import "./dossie.css";

const reg = (trecho: string) => {
  const r = REGISTROS.find((x) => x.title.includes(trecho));
  if (!r) throw new Error(`Registro não encontrado: ${trecho}`);
  return r;
};

// Cada linha é uma afirmação do site e o documento público que a comprova.
const LINHAS = [
  { afirmacao: "Integra o Conselho Municipal dos Direitos das Mulheres de Londrina, gestão 2026–2030.", doc: reg("Composição do Conselho Municipal") },
  { afirmacao: "Foi eleita para o Comitê Estadual LGBTI+ do Paraná, biênio 2026–2028.", doc: reg("Resultado final das eleições") },
  { afirmacao: "Realizou a Jornada pela Visibilidade Trans 2026, com programação oficial na UEL.", doc: reg("Jornada pela Visibilidade Trans 2026 – programação") },
  { afirmacao: "Realizou oficinas gratuitas de poesia e currículo para a população trans, em setembro de 2026.", doc: reg("Oficinas gratuitas abordam poesia") },
  { afirmacao: "Realizou a Jornada pela Visibilidade Trans 2025, com relato e acervo fotográfico.", doc: reg("Jornada pela Visibilidade Trans 2025") },
  { afirmacao: "Realizou a Mostra de Arte TRAVA em 2022.", doc: reg("Mostra de Arte TRAVA") },
  { afirmacao: "Produziu o Frente Trans Londrina Podcast, sobre a memória cultural do Carnaval londrinense.", doc: reg("Frente Trans Londrina Podcast") },
];

const INDICE = [
  ["Início", "/inicio"], ["Quem somos", "/quem-somos"], ["História", "/historia"], ["Equipe", "/equipe"],
  ["Projetos", "/projetos"], ["Links", "/links"], ["Contatos", "/contatos"],
] as const;

const dominio = (u: string) => new URL(u).hostname.replace(/^www\./, "");

export function Dossie() {
  return (
    <div className="c2">
      <aside className="rail">
        <p className="rk">Índice</p>
        <nav aria-label="Principal">
          <ol>
            {INDICE.map(([l, h], i) => (
              <li key={h} aria-current={i === 0 ? "page" : undefined}><Link href={h}><i>{String(i + 1).padStart(2, "0")}</i>{l}</Link></li>
            ))}
          </ol>
        </nav>
        <p className="rn">Documento público. Cada afirmação ao lado leva ao papel de origem, publicado por órgão oficial.</p>
      </aside>

      <main className="doc">
        <header>
          <p className="rk">Ficha de entidade · Londrina, Paraná</p>
          <h1>Frente Trans de Londrina</h1>
          <p className="sub">Coletivo Tranvestigênere, fundado em janeiro de 2021. Atua em saúde, educação, cultura e participação política.</p>
          <div className="flag" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <span className="selo" aria-hidden="true">Fontes<br />públicas</span>
        </header>

        <section aria-labelledby="afirm">
          <h2 id="afirm">O que a Frente afirma, e onde conferir</h2>
          <ol className="ledger">
            {LINHAS.map((l, i) => (
              <li key={l.doc.url}>
                <a href={l.doc.url} target="_blank" rel="noopener noreferrer">
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="a">{l.afirmacao}</span>
                  <span className="d"><b>{l.doc.source}</b><small>{l.doc.date} · {dominio(l.doc.url)}</small></span>
                  <span className="go" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
