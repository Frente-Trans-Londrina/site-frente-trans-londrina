// PROTÓTIPO (descartável): as 7 páginas como seções, lidas de src/content/* e dos textos já publicados.
// *palavra* vira itálico serifado/destacado.
import { MARCOS } from "@/content/historia";
import { ASSENTOS, AREAS, DESTAQUES_IMPRENSA, NUMEROS, PARCEIROS } from "@/content/home";
import { CANAIS, INTRO, MIDIA } from "@/content/links";

export type Link = { label: string; href: string; ext?: boolean };
export type Row = { kicker?: string; title: string; body?: string; link?: Link; src?: Link; meta?: string; year?: string };
export type Section =
  | { kind: "hero"; kicker: string; title: string; lead: string; ctas?: Link[] }
  | { kind: "stats"; label: string; items: { valor: number; rotulo: string; detalhe: string }[] }
  | { kind: "rows"; id: string; num: string; kicker: string; title: string; intro?: string; rows: Row[]; style: "areas" | "seats" | "press" | "timeline" | "projects"; link?: Link }
  | { kind: "text"; id: string; num: string; kicker: string; title: string; body?: string[] }
  | { kind: "facts"; id: string; num: string; kicker: string; title: string; items: { k: string; v: string }[] }
  | { kind: "chips"; id: string; num: string; kicker: string; title: string; chips: string[] }
  | { kind: "cta"; title: string; body: string; link: Link };

export type PageData = { slug: string; label: string; sections: Section[] };

export const SLUGS = ["inicio", "quem-somos", "historia", "equipe", "projetos", "links", "contatos"] as const;
export const LABELS: Record<string, string> = {
  inicio: "Início", "quem-somos": "Quem somos", historia: "História", equipe: "Equipe", projetos: "Projetos", links: "Links", contatos: "Contatos",
};

const quando = (m: (typeof MARCOS)[number]) => (m.quando ? `${m.quando} de ${m.ano}`.replace(/ de \d{4} de \d{4}/, ` de ${m.ano}`) : m.ano);
const press = (items: { source: string; date: string; title: string; url: string; note?: string }[]): Row[] =>
  items.map((i) => ({ meta: `${i.source} · ${i.date}`, title: i.title, body: i.note, link: { label: "Ler", href: i.url, ext: true } }));
const proj = (n: string, id: string, title: string, body: string): Row => ({ kicker: `Projeto ${n}`, title, body, link: { label: "Ler o texto completo", href: `/projetos#${id}` } });

export const PAGES: Record<string, PageData> = {
  inicio: {
    slug: "inicio", label: "Início",
    sections: [
      {
        kind: "hero", kicker: "Coletivo Tranvestigênere · Londrina, Paraná · desde janeiro de 2021",
        title: "Frente *Trans* de Londrina",
        lead: "Organização de pessoas trans, travestis, transmasculinas e não binárias que atua em saúde, educação, cultura e participação política, em Londrina e região.",
        ctas: [{ label: "Conhecer os projetos", href: "/projetos" }, { label: "Falar com a Frente", href: "/contatos" }],
      },
      { kind: "stats", label: "A Frente em números", items: NUMEROS },
      {
        kind: "rows", id: "atuacao", num: "01", kicker: "Atuação", style: "areas", title: "O que a Frente entrega, por *área*.",
        intro: "Quatro frentes permanentes, cada uma com projeto, parceria ou instância formal por trás.",
        rows: AREAS.map((a) => ({ kicker: a.area, title: a.titulo, body: a.resultado, link: { label: "Ver o projeto", href: a.href } })),
      },
      {
        kind: "rows", id: "reconhecimento", num: "02", kicker: "Reconhecimento institucional", style: "seats", title: "Onde a Frente tem *assento*.",
        intro: "Participação formal na construção de políticas públicas, com fonte oficial para conferir.",
        rows: ASSENTOS.map((s) => ({ kicker: s.esfera, title: s.nome, body: s.detalhe, src: { label: `Fonte oficial: ${s.fonte.label}`, href: s.fonte.url, ext: true } })),
      },
      { kind: "chips", id: "parcerias", num: "03", kicker: "Parcerias e interlocução", title: "Com quem a Frente *trabalha*.", chips: PARCEIROS },
      { kind: "rows", id: "imprensa", num: "04", kicker: "Na imprensa", style: "press", title: "Cobertura *recente*.", rows: press(DESTAQUES_IMPRENSA), link: { label: "Ver todo o acervo", href: "/links" } },
      { kind: "cta", title: "Parcerias, imprensa e participação.", body: "Para propor uma parceria institucional, pedir uma entrevista ou participar das atividades, fale com a Frente.", link: { label: "Ir para contatos", href: "/contatos" } },
    ],
  },
  "quem-somos": {
    slug: "quem-somos", label: "Quem somos",
    sections: [
      { kind: "hero", kicker: "Quem somos", title: "Coletivo Tranvestigênere *Frente Trans* de Londrina.", lead: "Fundado em janeiro de 2021, atua a partir das demandas da população trans de Londrina e região." },
      { kind: "text", id: "fazemos", num: "01", kicker: "O que fazemos", title: "Desenvolvemos *projetos próprios e em parceria*, fundamentados nas demandas da população que representamos." },
      {
        kind: "facts", id: "ficha", num: "02", kicker: "Ficha", title: "A Frente em *cinco linhas*.",
        items: [
          { k: "Fundação", v: "Janeiro de 2021" },
          { k: "Território", v: "Londrina e região, Paraná" },
          { k: "Atuação", v: "Saúde, educação, cultura e participação política" },
          { k: "Público", v: "Pessoas trans, travestis, transmasculinas e não binárias" },
          { k: "Formato", v: "Projetos próprios e em parceria com instituições públicas, universidades, sociedade civil, profissionais, empresas e agentes culturais" },
        ],
      },
      { kind: "cta", title: "Continue lendo.", body: "A trajetória da Frente, de 2021 a 2026, com a fonte pública de cada marco.", link: { label: "Nossa trajetória", href: "/historia" } },
    ],
  },
  historia: {
    slug: "historia", label: "História",
    sections: [
      { kind: "hero", kicker: "História", title: "Nossa trajetória, *de 2021 a 2026*.", lead: "Marcos da atuação da Frente, cada um com a fonte pública para conferir." },
      {
        kind: "rows", id: "marcos", num: "01", kicker: "Marcos", style: "timeline", title: "Treze marcos, *com fonte*.",
        rows: MARCOS.map((m): Row => ({ year: m.ano, meta: quando(m), title: m.titulo, body: m.texto, src: m.fonte ? { label: `Fonte: ${m.fonte.label}`, href: m.fonte.url, ext: true } : undefined })),
      },
      { kind: "cta", title: "A história continua.", body: "Acompanhe os projetos em andamento.", link: { label: "Ver os projetos", href: "/projetos" } },
    ],
  },
  equipe: {
    slug: "equipe", label: "Equipe",
    sections: [
      { kind: "hero", kicker: "Equipe", title: "As pessoas que conduzem a *Frente*.", lead: "As pessoas que conduzem a Frente Trans de Londrina e seus projetos." },
      {
        kind: "text", id: "apresentacao", num: "01", kicker: "Apresentação da equipe", title: "Nomes e funções, *com autorização* de cada pessoa.",
        body: ["A página será publicada com as pessoas que confirmarem nome, função e foto. Enquanto isso, a atuação da Frente está documentada em Nossa trajetória e em Projetos."],
      },
      { kind: "cta", title: "Quer participar?", body: "Fale com a Frente.", link: { label: "Falar com a Frente", href: "/contatos" } },
    ],
  },
  projetos: {
    slug: "projetos", label: "Projetos",
    sections: [
      { kind: "hero", kicker: "Projetos", title: "Projetos *e parcerias*.", lead: "Iniciativas próprias e em parceria, a partir das demandas da população trans de Londrina e região." },
      {
        kind: "rows", id: "projetos", num: "01", kicker: "Iniciativas", style: "projects", title: "Cinco projetos, *um propósito*.",
        rows: [
          proj("01", "jornada", "Jornada pela Visibilidade Trans", "Realizada anualmente em parceria com a Universidade Estadual de Londrina, por meio do programa de extensão Práxis Itinerante. As atividades são gratuitas e abertas à comunidade."),
          proj("02", "vagalumes", "Projeto Vagalumes", "Iniciativa em parceria com a Clínica Luminare, voltada à promoção da saúde mental da população trans e travesti, com atendimento psicológico em condições acessíveis."),
          proj("03", "incidencia", "Incidência Política e Advocacy", "Frente permanente de atuação: articulação com diferentes setores para políticas que assegurem à população trans o exercício de direitos fundamentais."),
          proj("04", "travessias", "Travessias Encruzilhadas", "Projeto editorial que reúne a produção literária e artística de dez pessoas trans, em obra coletiva a ser publicada sob o selo da Frente."),
          proj("05", "trava", "Mostra de Arte TRAVA", "Iniciativa cultural dedicada à circulação e à valorização de produções artísticas de pessoas trans e travestis."),
        ],
      },
      { kind: "cta", title: "Os textos completos.", body: "Cada projeto tem história, parcerias e atividades descritas em detalhe.", link: { label: "Ler todos os projetos", href: "/projetos" } },
    ],
  },
  links: {
    slug: "links", label: "Links",
    sections: [
      { kind: "hero", kicker: "Links", title: "Acervo *público* da Frente.", lead: "Reportagens, entrevistas, registros e pesquisas desde a fundação, em janeiro de 2021." },
      { kind: "text", id: "sobre", num: "01", kicker: "Sobre o acervo", title: "Tudo o que a Frente *documenta*.", body: [INTRO] },
      { kind: "rows", id: "canais", num: "02", kicker: "Canais oficiais", style: "press", title: "Onde *acompanhar*.", rows: CANAIS.map((c) => ({ meta: "Canal oficial", title: c.name, body: c.note, link: { label: "Abrir", href: c.url, ext: true } })) },
      {
        kind: "rows", id: "imprensa", num: "03", kicker: "Imprensa", style: "press", title: "Reportagens e *entrevistas*.",
        rows: press(MIDIA.flatMap((g) => g.items).slice(0, 6)), link: { label: "Ver o acervo completo", href: "/links" },
      },
      { kind: "cta", title: "O acervo completo.", body: "Imprensa, registros institucionais e produção acadêmica, por ano.", link: { label: "Abrir o acervo", href: "/links" } },
    ],
  },
  contatos: {
    slug: "contatos", label: "Contatos",
    sections: [
      { kind: "hero", kicker: "Contatos", title: "Fale com a *Frente*.", lead: "Canais oficiais para parcerias institucionais, imprensa e participação nas atividades." },
      { kind: "rows", id: "canais", num: "01", kicker: "Canais oficiais", style: "areas", title: "Onde *encontrar* a Frente.", rows: CANAIS.map((c) => ({ kicker: "Canal oficial", title: c.name, body: c.note, link: { label: "Abrir", href: c.url, ext: true } })) },
      { kind: "cta", title: "Londrina, Paraná.", body: "Parcerias, imprensa e participação.", link: { label: "Voltar ao início", href: "/inicio" } },
    ],
  },
};
