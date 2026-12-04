import Image from "next/image";
import Link from "next/link";
import { ACADEMICO, CANAIS, INTRO, MIDIA, REGISTROS, REGISTROS_INTRO, type Item } from "@/content/links";
import { MARCOS } from "@/content/historia";
import { Jit } from "../proto/jit";
import { FotoVaga, HeadSecao, LogoLateral, Voltar, dominio } from "./parts";

const reg = (trecho: string) => {
  const r = REGISTROS.find((x) => x.title.includes(trecho));
  if (!r) throw new Error(`Registro não encontrado: ${trecho}`);
  return r;
};

/* ───────── Quem somos · dossiê ───────── */
const FATOS = [
  ["Fundação", "Janeiro de 2021"],
  ["Território", "Londrina e região, Paraná"],
  ["Atuação", "Saúde, educação, cultura e participação política"],
  ["Público", "Pessoas trans, travestis, transmasculinas e não binárias"],
  ["Formato", "Projetos próprios e em parceria com instituições públicas, universidades, sociedade civil, profissionais, empresas e agentes culturais"],
];
const LINHAS = [
  { afirmacao: "Integra o Conselho Municipal dos Direitos das Mulheres de Londrina, gestão 2026–2030.", doc: reg("Composição do Conselho Municipal") },
  { afirmacao: "Foi eleita para o Comitê Estadual LGBTI+ do Paraná, biênio 2026–2028.", doc: reg("Resultado final das eleições") },
  { afirmacao: "Realizou a Jornada pela Visibilidade Trans 2026, com programação oficial na UEL.", doc: reg("Jornada pela Visibilidade Trans 2026 – programação") },
  { afirmacao: "Realizou oficinas gratuitas de poesia e currículo para a população trans, em setembro de 2026.", doc: reg("Oficinas gratuitas abordam poesia") },
  { afirmacao: "Realizou a Jornada pela Visibilidade Trans 2025, com relato e acervo fotográfico.", doc: reg("Jornada pela Visibilidade Trans 2025") },
  { afirmacao: "Realizou a Mostra de Arte TRAVA em 2022.", doc: reg("Mostra de Arte TRAVA") },
  { afirmacao: "Produziu o Frente Trans Londrina Podcast, sobre a memória cultural do Carnaval londrinense.", doc: reg("Frente Trans Londrina Podcast") },
];

export function QuemSomos() {
  return (
    <main id="conteudo">
      <HeadSecao titulo="Coletivo Tranvestigênere Frente Trans de Londrina" lead="Fundado em janeiro de 2021, atua a partir das demandas da população trans de Londrina e região." fontes={`${LINHAS.length} afirmações nesta página, cada uma com documento público`} tema="azulc" arte={<LogoLateral />} />
      <section className="ed-sec">
        <div className="ed-in ed-two">
          <h2 className="ed-statement">Desenvolvemos <mark>projetos próprios e em parceria</mark>, fundamentados nas demandas da população que representamos.</h2>
          <dl className="ed-dl">
            {FATOS.map(([r, v]) => <div key={r}><dt>{r}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="ed-sec ed-band" aria-labelledby="afirm">
        <div className="ed-in">
          <h2 id="afirm" className="ed-h2">O que a Frente afirma, e onde conferir.</h2>
          <ol className="ed-led">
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
        </div>
      </section>
    </main>
  );
}

/* ───────── História · dossiê ───────── */
// A narrativa vive aqui: cada ano tem um resumo, os marcos, a imprensa daquele ano e um espaço de foto.
// O acervo completo de links fica em /ed/links.
const RESUMO: Record<string, string> = {
  "2021": "A Frente nasce em janeiro e, no mesmo ano, leva à imprensa local a reivindicação por atendimento em saúde para a população trans.",
  "2022": "A atuação chega à cultura: a Mostra de Arte TRAVA ocupa a Concha Acústica e o podcast registra a memória do Carnaval londrinense.",
  "2024": "A pauta das cotas trans na UEL chega a uma conferência municipal, em novembro.",
  "2025": "A Jornada pela Visibilidade Trans lança a carta pelas cotas, e a Frente passa a integrar o grupo de trabalho da Reitoria sobre ações afirmativas.",
  "2026": "A Jornada ganha uma edição ampliada, a Frente conquista assentos no Conselho Municipal e no Comitê Estadual, e um projeto é aprovado em edital estadual.",
};
const imprensaDe = (ano: string) => {
  const itens = MIDIA.find((g) => g.year === ano)?.items ?? [];
  return [...itens.filter((i) => i.note), ...itens.filter((i) => !i.note)].slice(0, 3);
};

export function Historia() {
  const anos = Array.from(new Set(MARCOS.map((m) => m.ano)));
  return (
    <main id="conteudo">
      <HeadSecao titulo="Nossa trajetória, de 2021 a 2026" lead="A história da Frente em ordem, ano a ano, com a fonte pública de cada marco." fontes={`${MARCOS.length} marcos · ${MARCOS.filter((m) => m.fonte).length} com fonte citada`} tema="rosac"
        arte={(
          <nav className="ed-art ed-art-anos" aria-label="Ir para o ano">
            {anos.map((a, i) => {
              const n = MARCOS.filter((m) => m.ano === a).length;
              return <a key={a} href={`#a${a}`} style={{ "--i": i } as React.CSSProperties}><b>{a}</b><small>{n} {n === 1 ? "marco" : "marcos"}</small></a>;
            })}
          </nav>
        )} />
      <div className="ed-in ed-tl">
        {anos.map((ano) => {
          const imp = imprensaDe(ano);
          return (
            <section key={ano} id={`a${ano}`} className="ed-ano" aria-label={ano}>
              <h2 className="ed-yr"><span>{ano}</span></h2>
              <div className="ed-ano-body">
                {RESUMO[ano] ? <p className="ed-resumo">{RESUMO[ano]}</p> : null}
                <FotoVaga rotulo={`Foto de ${ano}: ação, ato ou bastidor`} />
                <ol>
                  {MARCOS.filter((m) => m.ano === ano).map((m) => (
                    <li key={m.titulo}>
                      <span className="ed-meta">{m.quando ? `${m.quando} de ${ano}` : ano}</span>
                      <h3>{m.titulo}</h3>
                      {m.texto ? <p>{m.texto}</p> : null}
                      {m.fonte ? <a href={m.fonte.url} target="_blank" rel="noopener noreferrer">Fonte: {m.fonte.label} ↗</a> : null}
                    </li>
                  ))}
                </ol>
                {imp.length ? (
                  <aside className="ed-press" aria-label={`Na imprensa em ${ano}`}>
                    <p className="ed-k">Na imprensa em {ano}</p>
                    <ul>{imp.map((it) => <li key={it.url}><a href={it.url} target="_blank" rel="noopener noreferrer"><b>{it.source}</b> {it.title.split(": ")[0]} ↗</a></li>)}</ul>
                  </aside>
                ) : null}
              </div>
            </section>
          );
        })}
        <p className="ed-more"><Link href="/ed/links" className="ed-pill">Ver o acervo <span aria-hidden="true">→</span></Link></p>
      </div>
    </main>
  );
}

/* ───────── Equipe · dossiê com toque de zine ───────── */
export function Equipe() {
  return (
    <main id="conteudo">
      <HeadSecao titulo="As pessoas que conduzem a Frente" lead="Nomes e funções, com autorização de cada pessoa." tema="rosa"
        arte={(
          <div className="ed-art ed-art-pols" aria-hidden="true">
            {["Nome", "Nome", "Nome"].map((n, i) => (
              <figure key={i} className={`ed-pol p${i}`}>
                <span className="ed-tp" />
                <div className="ph"><svg viewBox="0 0 48 48" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="24" cy="18" r="8" /><path d="M8 42c2-9 8-13 16-13s14 4 16 13" /></svg></div>
                <figcaption><b>{n}</b><small>função · a confirmar</small></figcaption>
              </figure>
            ))}
          </div>
        )} />
      <section className="ed-sec">
        <div className="ed-in ed-two">
          <div className="ed-aviso">
            <p>A página será publicada com as pessoas que confirmarem nome, função e foto. Enquanto isso, a atuação da Frente está documentada em <Link href="/ed/historia">Nossa trajetória</Link> e em <Link href="/ed/projetos">Projetos</Link>.</p>
          </div>
          <div className="ed-join">
            <p className="ed-hand">quer participar?</p>
            <Voltar para="/ed/contatos">Falar com a Frente</Voltar>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ───────── Projetos · dossiê ───────── */
const PROJ = [
  { id: "jornada", t: "Jornada pela Visibilidade Trans", meta: "Anual · parceria com a UEL (Práxis Itinerante)", datas: "2025: 16 a 31 de janeiro · 2026: 23 de março a 8 de abril", p: "A Jornada pela Visibilidade Trans é realizada anualmente pela Frente Trans de Londrina em parceria com a Universidade Estadual de Londrina (UEL), por meio do programa de extensão Práxis Itinerante, contando também com a colaboração do projeto de pesquisa Entretons e de outras organizações e instituições. As atividades são gratuitas e abertas à comunidade." },
  { id: "vagalumes", t: "Projeto Vagalumes", meta: "Saúde mental · parceria com a Clínica Luminare", p: "O Projeto Vagalumes é uma iniciativa da Frente Trans de Londrina em parceria com a Clínica Luminare, voltada à promoção da saúde mental da população trans e travesti. O projeto viabiliza o acesso ao atendimento psicológico em condições acessíveis, a partir de demandas identificadas pelo coletivo e por sua rede de organizações e instituições parceiras." },
  { id: "incidencia", t: "Incidência Política e Advocacy", meta: "Frente permanente · conselho municipal e comitê estadual", p: "A incidência política constitui uma frente permanente de atuação da organização. Seu trabalho consiste na articulação com diferentes setores da sociedade para a formulação, implementação e acompanhamento de políticas e iniciativas que assegurem à população trans o exercício de direitos fundamentais, especialmente nas áreas da saúde, educação, trabalho, renda, moradia, cultura e assistência social." },
  { id: "travessias", t: "Travessias Encruzilhadas", meta: "Edital Outras Palavras · Chamamento nº 014/2026 · Secretaria de Estado da Cultura do Paraná", p: "Travessias Encruzilhadas é um projeto editorial que reúne a produção literária e artística de dez pessoas trans, constituindo uma obra coletiva a ser publicada sob o selo da Frente Trans de Londrina." },
  { id: "trava", t: "Mostra de Arte TRAVA", meta: "Desde 2022 · Concha Acústica de Londrina", p: "A Mostra de Arte TRAVA é uma iniciativa cultural da Frente Trans de Londrina dedicada à circulação e à valorização de produções artísticas de pessoas trans e travestis." },
];

export function Projetos() {
  return (
    <main id="conteudo">
      <HeadSecao titulo="Projetos e parcerias" lead="Iniciativas próprias e em parceria, a partir das demandas da população trans de Londrina e região." fontes={`${PROJ.length} projetos · texto resumido da página atual de Projetos`} tema="azul"
        arte={(
          <nav className="ed-art ed-art-tiles" aria-label="Ir para o projeto">
            {PROJ.map((p, i) => <a key={p.id} href={`#${p.id}`} className={`t${i}`}><i>{String(i + 1).padStart(2, "0")}</i><b>{p.t}</b></a>)}
          </nav>
        )} />
      <div className="ed-in ed-proj">
        <nav aria-label="Nesta página" className="ed-idx">
          <p className="ed-k">Índice</p>
          <ol>{PROJ.map((p, i) => <li key={p.id}><a href={`#${p.id}`}><i>{String(i + 1).padStart(2, "0")}</i>{p.t}</a></li>)}</ol>
        </nav>
        <div className="ed-pl">
          {PROJ.map((p, i) => (
            <section key={p.id} id={p.id} className="ed-pj">
              <h2><i aria-hidden="true">{String(i + 1).padStart(2, "0")}</i>{p.t}</h2>
              <p className="ed-pm">{p.meta}</p>
              {p.datas ? <p className="ed-pm">{p.datas}</p> : null}
              <p className="ed-prose">{p.p}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

/* ───────── Links · cartaz ───────── */
const TODOS = MIDIA.flatMap((g) => g.items);
const achar = (trecho: string) => {
  const it = TODOS.find((x) => x.title.includes(trecho));
  if (!it) throw new Error(`Manchete não encontrada: ${trecho}`);
  return it;
};
const CLIPS = [achar("Somos gente"), achar("Rua de Londrina ganha faixa"), achar("Mais de 200 entidades")];
const NA_MIDIA = MIDIA.reduce((n, g) => n + g.items.length, 0);
function Clip({ it }: { it: Item }) {
  return (
    <li>
      <a href={it.url} target="_blank" rel="noopener noreferrer">
        <span className="v">{it.source} · {it.date}{it.kind ? ` · ${it.kind}` : ""}</span>
        <q>{it.title}</q>
        {it.note ? <span className="deck">{it.note}</span> : null}
      </a>
    </li>
  );
}
function Linhas({ items }: { items: Item[] }) {
  return (
    <ol className="ed-led">
      {items.map((it) => (
        <li key={it.url}>
          <a href={it.url} target="_blank" rel="noopener noreferrer">
            <span className="n" aria-hidden="true">↗</span>
            <span className="a">{it.title}</span>
            <span className="d"><b>{it.source}</b><small>{it.date}{it.kind ? ` · ${it.kind}` : ""}</small></span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function Links() {
  return (
    <main id="conteudo">
      <HeadSecao voz="cartaz" tema="vinho" titulo="Acervo de links" lead={<>Reportagens, entrevistas, registros institucionais e produção acadêmica sobre a Frente. A história em ordem está em <Link href="/ed/historia">Nossa trajetória</Link>.</>} fontes={`${NA_MIDIA} na mídia · ${REGISTROS.length} registros institucionais · ${ACADEMICO.length} na produção acadêmica`}
        arte={(
          <div className="ed-art ed-art-clips">
            {CLIPS.map((it, i) => {
              const t = it.title.split(": ")[0];
              return <a key={it.url} href={it.url} target="_blank" rel="noopener noreferrer" className={`ed-clip c${i}`}><span className="v">{it.source} · {it.date}</span><q>{t}</q></a>;
            })}
            <p className="ed-count" aria-hidden="true"><b>{NA_MIDIA}</b><span>na mídia</span></p>
          </div>
        )} />
      <nav className="ed-chips" aria-label="Nesta página">
        <div className="ed-in"><a href="#canais">Canais</a><a href="#midia">Mídia</a><a href="#registros">Registros</a><a href="#academico">Acadêmico</a></div>
      </nav>

      <section id="canais" className="ed-sec">
        <div className="ed-in">
          <p className="ed-intro">{INTRO}</p>
          <h2 className="ed-h2">Canais oficiais</h2>
          <div className="ed-posters">
            {CANAIS.map((c, i) => (
              <a key={c.url} href={c.url} target="_blank" rel="noopener noreferrer" className={`ed-poster p${i}`}>
                <span className="ti">{c.name.split(" — ").map((l) => <Jit key={l} text={l} className="ln" />)}</span>
                <span className="pe">{c.note}</span>
                <span className="go">Abrir ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="midia" className="ed-sec ed-band">
        <div className="ed-in">
          <h2 className="ed-h2">Frente Trans na mídia</h2>
          {MIDIA.map((g, i) => {
            const rot = `${g.items.length} ${g.items.length === 1 ? "registro" : "registros"}`;
            const lista = <ul className="ed-wall">{g.items.map((it) => <Clip key={it.url} it={it} />)}</ul>;
            // Os dois anos mais recentes ficam abertos; os anteriores recolhem para encurtar a página.
            return i < 2 ? (
              <div key={g.year} className="ed-yg">
                <h3 className="ed-yrule">{g.year} <small>{rot}</small></h3>
                {lista}
              </div>
            ) : (
              <details key={g.year} className="ed-yg ed-yg-old">
                <summary className="ed-yrule">{g.year} <small>{rot}</small><span className="ed-mais" aria-hidden="true">ver</span></summary>
                {lista}
              </details>
            );
          })}
        </div>
      </section>

      <section id="registros" className="ed-sec">
        <div className="ed-in">
          <h2 className="ed-h2">Registros institucionais</h2>
          <p className="ed-intro">{REGISTROS_INTRO}</p>
          <Linhas items={REGISTROS} />
        </div>
      </section>

      <section id="academico" className="ed-sec ed-band">
        <div className="ed-in">
          <h2 className="ed-h2">A Frente Trans na produção acadêmica</h2>
          <Linhas items={ACADEMICO} />
        </div>
      </section>
    </main>
  );
}

/* ───────── Contatos · zine (contracapa) ───────── */
export function Contatos() {
  return (
    <main id="conteudo">
      <HeadSecao voz="zine" titulo="Contatos" lead="Canais oficiais para parcerias institucionais, imprensa e participação nas atividades." />
      <section className="ed-sec">
        <div className="ed-in ed-cc">
          <div className="ed-canais">
            {CANAIS.map((c, i) => (
              <a key={c.url} className={`ed-canal c${i}`} href={c.url} target="_blank" rel="noopener noreferrer">
                <span className="ed-tag">{i ? "Perfil cultural" : "Redes"}</span>
                <b>{c.name.split(" — ")[0]}</b>
                <span className="t">{c.note}</span>
                <span className="go">Abrir ↗</span>
              </a>
            ))}
          </div>
          <figure className="ed-logo ed-logo-c">
            <span className="ed-tp t1" aria-hidden="true" /><span className="ed-tp t2" aria-hidden="true" />
            <Image src="/logo-frente-trans.png" alt="Logo da Frente Trans Londrina: símbolo trans com um punho fechado ao centro" width={500} height={391} loading="eager" />
          </figure>
          <p className="ed-hand ed-fim">Londrina, Paraná.</p>
        </div>
      </section>
    </main>
  );
}
