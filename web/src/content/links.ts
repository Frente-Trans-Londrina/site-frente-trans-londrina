// Acervo de links da Frente Trans de Londrina. Conteúdo fornecido pela equipe (dez/2026).
// Para incluir uma matéria nova, basta acrescentar um item no ano certo.

export type Item = {
  source: string; // veículo ou instituição
  date: string; // "novembro de 2026", "2025"...
  title: string;
  url: string;
  note?: string; // linha de contexto abaixo do título
  kind?: string; // ex.: "artigo de opinião"
};

export const INTRO =
  "Esta página reúne reportagens, entrevistas, publicações, registros institucionais e outros materiais relacionados à trajetória da Frente Trans de Londrina desde sua fundação, em janeiro de 2021. O acervo documenta as atividades do coletivo, suas reivindicações, articulações políticas e contribuições para o debate público sobre os direitos da população trans.";

export const CANAIS = [
  {
    name: "Instagram — Frente Trans de Londrina",
    note: "Divulgação de atividades, campanhas, posicionamentos e comunicados.",
    url: "https://www.instagram.com/frentetranslondrina/",
  },
  {
    name: "Londrina Cultura — Perfil de agente cultural",
    note: "Histórico da organização e portfólio de atividades.",
    url: "https://londrinacultura.londrina.pr.gov.br/agente/2699/",
  },
];

export const MIDIA: { year: string; items: Item[] }[] = [
  {
    year: "2026",
    items: [
      { source: "Portal Verdade", date: "novembro de 2026", title: "Cotas trans na UEL: entenda a reivindicação e o que será discutido em 2027", note: "Trajetória da mobilização pelas cotas trans e debates nas instâncias deliberativas da universidade.", url: "https://portalverdade.com.br/cotas-trans-na-uel-entenda-a-reivindicacao-e-o-que-sera-discutido-em-2027/" },
      { source: "CBN Londrina", date: "novembro de 2026", title: "UEL começa a discutir criação de cotas para pessoas trans", note: "Início da tramitação da proposta de ações afirmativas.", url: "https://www.cbnlondrina.com.br/materias/uel-comeca-a-discutir-criacao-de-cotas-para-pessoas-trans" },
      { source: "Paiquerê FM News", date: "setembro de 2026", title: "Frente Trans promove oficinas de poesia e currículo em Londrina", url: "https://paiquerefm.com.br/frente-trans-promove-oficinas-de-poesia-e-curriculo-em-londrina/" },
      { source: "Jornal União", date: "setembro de 2026", title: "Oficinas gratuitas unem poesia e preparação para o mercado de trabalho em Londrina", url: "https://jornaluniao.com.br/noticias/londrina/oficinas-gratuitas-unem-poesia-e-preparacao-para-o-mercado-de-trabalho-em-londrina/" },
      { source: "Portal Londrina", date: "setembro de 2026", title: "Londrina recebe oficinas gratuitas para população trans com foco em poesia e mercado de trabalho", url: "https://portallondrina.com.br/oficinas-gratuitas-populacao-trans-londrina/" },
      { source: "Portal Rolândia", date: "setembro de 2026", title: "Londrina oferece oficinas gratuitas para população trans sobre poesia e mercado de trabalho", url: "https://portalrolandia.com.br/oficinas-gratuitas-populacao-trans-londrina/" },
      { source: "Portal Verdade", date: "setembro de 2026", title: "Frente Trans leva oficinas de expressão corporal, poesia e produção de currículos a diferentes espaços de Londrina no sábado, 26", note: "Atividades de formação cultural e empregabilidade.", url: "https://portalverdade.com.br/frente-trans-leva-oficinas-de-expressao-corporal-poesia-e-producao-de-curriculos-a-diferentes-espacos-de-londrina-no-sabado-26/" },
      { source: "Portal Verdade", date: "abril de 2026", title: "Relatório sobre cotas trans na UEL será entregue no fim do mês; proposta prevê criação de vagas suplementares", note: "Cobertura da Transassembleia no encerramento da Jornada.", url: "https://portalverdade.com.br/relatorio-sobre-cotas-trans-na-uel-sera-entregue-no-fim-do-mes-proposta-preve-criacao-de-vagas-suplementares/" },
      { source: "Portal Verdade", date: "abril de 2026", title: "Trans assembleia discute implementação de cotas trans na UEL nesta quarta-feira", url: "https://portalverdade.com.br/trans-assembleia-discute-implementacao-de-cotas-trans-na-uel-nesta-quarta-feira-8/" },
      { source: "O Perobal – UEL", date: "março de 2026", title: "Jornada pela Visibilidade Trans 2026 inicia na próxima segunda-feira (23)", note: "Programação e articulações da Jornada.", url: "https://operobal.uel.br/sociedade/2026/03/20/jornada-pela-visibilidade-trans-2026-inicia-na-proxima-segunda-feira-23/" },
      { source: "Portal Verdade", date: "março de 2026", title: "“Somos gente e queremos ter o direito de ser apenas isso”: Jornada pela Visibilidade Trans 2026 inicia nesta segunda-feira (23)", url: "https://portalverdade.com.br/somos-gente-e-queremos-ter-o-direito-de-ser-apenas-isso-jornada-pela-visibilidade-trans-londrina-2026-inicia-na-proxima-segunda-feira-23/" },
      { source: "Portal Verdade", date: "março de 2026", title: "O afeto contra a violência: coletivos de Londrina entregam carta e flores à jogadora Tiffany Abreu", note: "Ação da Frente Trans e da ONG D.O.C.Ê em defesa da participação de pessoas trans no esporte.", url: "https://portalverdade.com.br/o-afeto-contra-a-violencia-coletivos-de-londrina-entregam-carta-e-flores-a-jogadora-tiffany-abreu/" },
      { source: "Jornal O Futuro", date: "fevereiro de 2026", title: "Marcha Trans pelo Bem Viver reúne organizações e apoiadores em Londrina (PR)", url: "https://jornalofuturo.com.br/artigo/2RTHhb-marcha-trans-pelo-bem-viver-reune-organizacoes-e-apoiadores-em-londrina-pr" },
      { source: "Portal Verdade", date: "janeiro de 2026", title: "Com corte na assistência, República Trans fecha cinco vagas; Frente promove campanha de arrecadação", note: "Mobilização em defesa das políticas de acolhimento e assistência social.", url: "https://portalverdade.com.br/com-cortes-na-assistencia-republica-trans-fecha-cinco-vagas-frente-promove-campanha-de-arrecadacao/" },
      { source: "Portal Verdade", date: "janeiro de 2026", title: "Em Londrina, Marcha Trans reivindica direitos e combate à transfobia; Paraná é o 7º estado mais violento", url: "https://portalverdade.com.br/em-londrina-marcha-trans-reivindica-direitos-e-combate-a-transfobia-parana-e-o-7o-estado-mais-violento/" },
      { source: "Portal Verdade", date: "janeiro de 2026", title: "Marcha Trans pelo Bem Viver ocupa Londrina no próximo domingo como grito de resistência e dignidade", note: "Entrevista com integrantes da Frente Trans sobre a Marcha.", url: "https://portalverdade.com.br/marcha-trans-do-bem-viver-ocupa-londrina-no-proximo-domingo-como-grito-de-resistencia-e-dignidade/" },
    ],
  },
  {
    year: "2025",
    items: [
      { source: "Portal Verdade", date: "abril de 2025", title: "Frente Trans de Londrina realiza live para denunciar resolução do CFM que restringe terapias hormonais para crianças e adolescentes trans", url: "https://portalverdade.com.br/frente-trans-de-londrina-realiza-live-para-denunciar-resolucao-do-cfm-que-restringe-terapias-hormonais-para-criancas-e-adolescentes-trans/" },
      { source: "Portal Verdade", date: "março de 2025", kind: "artigo de opinião", title: "31 de março ou 29 de janeiro? Qual o Dia da Visibilidade Trans?", url: "https://portalverdade.com.br/31-de-marco-ou-29-de-janeiro-qual-o-dia-da-visibilidade-trans/" },
      { source: "Portal Verdade", date: "2025", title: "(Trans)formar a UEL: carta reivindica cotas para pessoas trans e travestis; saiba como apoiar", note: "Registro do lançamento da carta pública pela implementação de cotas trans.", url: "https://portalverdade.com.br/transformar-a-uel-carta-reivindica-cotas-para-pessoas-trans-e-travestis-saiba-como-apoiar/" },
      { source: "Rede Lume", date: "janeiro de 2025", title: "Cine Diversidade exibe o documentário Indianara em parceria com a Frente Trans Londrina", url: "https://redelume.com.br/cine-diversidade-exibe-o-documentario-indianara-em-parceria-com-a-frente-trans-londrina/" },
      { source: "Portal Verdade", date: "janeiro de 2025", title: "Londrina sedia Marcha Trans por Uma Vida Digna nesta quarta-feira (29)", url: "https://portalverdade.com.br/londrina-sedia-marcha-trans-por-uma-vida-digna-nesta-quarta-feira-29/" },
      { source: "Rádio UEL FM", date: "janeiro de 2025", title: "Boletim UEL FM – Jornada da Visibilidade Trans 2025", url: "https://radio.uel.br/boletim-do-meio-dia/boletim-uel-fm-noticia-2/2025/01/17" },
      { source: "Portal Verdade", date: "janeiro de 2025", title: "Londrina sedia Jornada da Visibilidade Trans 2025", url: "https://portalverdade.com.br/em-londrina-jornada-da-visibilidade-trans-2025-inicia-nesta-quinta-feira-16/" },
    ],
  },
  {
    year: "2024",
    items: [
      { source: "Rede Lume", date: "janeiro de 2024", title: "Justiça determina: secretarias devem garantir cirurgia de mulher trans", note: "Reportagem sobre acesso ao processo transexualizador pelo SUS.", url: "https://redelume.com.br/cirurgias-mulher-trans/" },
    ],
  },
  {
    year: "2023",
    items: [
      { source: "Jornal União", date: "outubro de 2023", title: "Projeto Cultura em Resistência realiza evento Outubro Transfeminista", url: "https://jornaluniao.com.br/noticias/cultura/projeto-cultura-em-resistencia-realiza-evento-outubro-transfeminista/" },
      { source: "O Perobal – UEL", date: "setembro de 2023", title: "Solidariedade marca “Outubro Trans Feminista” na Divisão de Artes Cênicas, no domingo (1º)", url: "https://operobal.uel.br/cultura/2023/09/29/solidariedade-marca-o-outubro-trans-feminista-na-divisao-de-artes-cenicas-no-domingo-1o/" },
      { source: "Rede Lume", date: "setembro de 2023", title: "Cine Diversidade exibe “Paris is Burning” no Sesc Cadeião Cultural de Londrina", url: "https://redelume.com.br/cine-diversidade-paris-is-burning/" },
      { source: "Rede Lume", date: "janeiro de 2023", kind: "artigo de opinião", title: "A treta é sobre território!", note: "Artigo de Oliver Letícia sobre a trajetória e os desafios da Frente Trans.", url: "https://redelume.com.br/a-treta-e-sobre-territorio/" },
    ],
  },
  {
    year: "2022",
    items: [
      { source: "Rede Lume", date: "maio de 2022", title: "Colorindo Londrina", note: "Ocupação dos espaços públicos e intervenções artístico-culturais.", url: "https://redelume.com.br/colorindo-londrina/" },
      { source: "Tem Londrina", date: "janeiro de 2022", title: "Mostra de “arte TRAVA” marca o Dia da Visibilidade Trans em Londrina", url: "https://temlondrina.com.br/cultura/mostra-de-arte-trava-marca-o-dia-da-visibilidade-trans-em-londrina/" },
      { source: "Rede Lume", date: "janeiro de 2022", title: "Mostra de arte TRAVA marca Dia da Visibilidade Trans", url: "https://redelume.com.br/mostra-trava-marca-dia-visibilidade-trans/" },
      { source: "Bonde", date: "janeiro de 2022", title: "Mostra de Arte Trava terá exibição de curtas produzidos e protagonizados por pessoas trans e travestis", url: "https://www.bonde.com.br/mostra-de-arte-trava-tera-exibicao-de-curtas-produzidos-e-protagonizados-por-pessoas-trans-e-travestis/amp" },
    ],
  },
  {
    year: "2021",
    items: [
      { source: "Tarobá News", date: "2021", title: "Mais de 200 entidades assinam carta de apoio à criação do Conselho dos Direitos LGBT", url: "https://taroba.com.br/noticias/cidade/mais-de-200-entidades-assinam-carta-de-apoio-a-criacao-do-conselho-dos-direitos-lgbt-0VMJN.html/amp" },
      { source: "RIC", date: "maio de 2021", title: "Rua de Londrina ganha faixa nas cores da bandeira trans e LGBTIA+", url: "https://ric.com.br/cotidiano/rua-de-londrina-ganha-faixa-nas-cores-da-bandeira-trans-e-lgbtia/" },
      { source: "Rede Lume", date: "2021", title: "Frente Trans luta por ambulatório de saúde institucionalizado em Londrina", url: "https://redelume.com.br/frente-trans-luta-por-ambulatorio-de-saude-institucionalizado-em-londrina/" },
      { source: "Rede Lume", date: "janeiro de 2021", title: "Quantas travestis tem no seu dia-a-dia?", note: "Registro das primeiras mobilizações públicas do coletivo.", url: "https://redelume.com.br/quantas-travestis-tem-no-seu-dia-a-dia/" },
    ],
  },
];

export const REGISTROS_INTRO =
  "Publicações de instituições públicas, universidades e instâncias de participação e controle social que documentam as atividades e a representação institucional da Frente Trans de Londrina.";

export const REGISTROS: Item[] = [
  { source: "Prefeitura de Londrina", date: "setembro de 2026", title: "Oficinas gratuitas abordam poesia e inserção no mercado de trabalho para população trans em Londrina", url: "https://blog.londrina.pr.gov.br/?p=243268" },
  { source: "Governo do Paraná", date: "agosto de 2026", title: "Resultado final das eleições do Comitê Estadual LGBTI+ – biênio 2026–2028", url: "https://www.justica.pr.gov.br/sites/sejuf/files/documento/2026-08/deliberacao_06-2026_comite_lgbti_comissao_eleitoral_-_resultado_final_das_eleicoes.pdf" },
  { source: "Prefeitura de Londrina", date: "2026", title: "Composição do Conselho Municipal dos Direitos das Mulheres – gestão 2026–2030", url: "https://portal.londrina.pr.gov.br/composicao-cons-mulher" },
  { source: "Prefeitura de Londrina", date: "2026", title: "Oficina de Teatro do Oprimido cria espaço de encontro para pessoas trans em Londrina", url: "https://blog.londrina.pr.gov.br/?amp=&p=214376" },
  { source: "Universidade Estadual de Londrina", date: "2026", title: "Jornada pela Visibilidade Trans 2026 – programação oficial", url: "https://portal.uel.br/evento/jornada-pela-visibilidade-trans-2026-londrina-pr-e-seminario-tematico-do-praxis-itinerante-direitos-humanos-e-visibilidade-trans/" },
  { source: "Londrina Cultura", date: "2026", title: "Jornada da Visibilidade Trans 2026 – registro cultural", url: "https://londrinacultura.londrina.pr.gov.br/evento/5033/" },
  { source: "Práxis Itinerante – UEL", date: "2025", title: "Jornada pela Visibilidade Trans 2025 – relato de atividades e acervo fotográfico", url: "https://projetos.uel.br/praxis/jornada-pela-visibilidade-trans-2025/" },
  { source: "Londrina Cultura", date: "2022", title: "Frente Trans Londrina Podcast", note: "Projeto sobre a memória cultural do Carnaval londrinense.", url: "https://londrinacultura.londrina.pr.gov.br/evento/3523/" },
  { source: "Londrina Cultura", date: "2022", title: "Mostra de Arte TRAVA", url: "https://londrinacultura.londrina.pr.gov.br/evento/3533/" },
];

export const ACADEMICO: Item[] = [
  {
    source: "Universidade Estadual de Londrina",
    date: "2024",
    kind: "dissertação de mestrado",
    title: "As características dos territórios ocupados pelas populações LGBTIAP+ no espaço urbano em Londrina",
    note: "Leonardo da Silva Ferreira – Programa de Pós-Graduação em Arquitetura e Urbanismo. Pesquisa sobre territórios de convivência, resistência, medo e violência, com registros sobre a formação e a atuação política da Frente Trans.",
    url: "https://repositorio.uel.br/srv-c0003-s01/api/core/bitstreams/4ea76d66-39a8-44a8-920c-0c614b2457d2/content",
  },
];

// ---------- acervo inteiro numa lista só (para as visões por ano, índice e clipping) ----------
export type Tipo = "midia" | "registro" | "academico";
export const TIPO_NOME: Record<Tipo, string> = { midia: "Na mídia", registro: "Registro institucional", academico: "Produção acadêmica" };
export type Entrada = Item & { tipo: Tipo; ano: string; mes: number };

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function entrada(it: Item, tipo: Tipo): Entrada {
  const ano = it.date.match(/\d{4}/)?.[0] ?? "";
  const mes = MESES.findIndex((m) => it.date.startsWith(m)) + 1; // 0 = só o ano
  return { ...it, tipo, ano, mes };
}

// do mais recente ao mais antigo; dentro do ano, quem só tem o ano fica no fim
export const ACERVO: Entrada[] = [
  ...MIDIA.flatMap((g) => g.items.map((it) => entrada(it, "midia"))),
  ...REGISTROS.map((it) => entrada(it, "registro")),
  ...ACADEMICO.map((it) => entrada(it, "academico")),
].sort((a, b) => b.ano.localeCompare(a.ano) || b.mes - a.mes);

export const ANOS = [...new Set(ACERVO.map((e) => e.ano))];

// manchetes do clipping: as pautas que mais aparecem no acervo (cotas na UEL, Marcha, Mostra TRAVA, República Trans)
export const MANCHETES = [
  "https://www.cbnlondrina.com.br/materias/uel-comeca-a-discutir-criacao-de-cotas-para-pessoas-trans",
  "https://portalverdade.com.br/em-londrina-marcha-trans-reivindica-direitos-e-combate-a-transfobia-parana-e-o-7o-estado-mais-violento/",
  "https://temlondrina.com.br/cultura/mostra-de-arte-trava-marca-o-dia-da-visibilidade-trans-em-londrina/",
  "https://portalverdade.com.br/com-cortes-na-assistencia-republica-trans-fecha-cinco-vagas-frente-promove-campanha-de-arrecadacao/",
];

export const GRUPOS = [
  { name: "Frente Trans", note: "O grupo geral da Frente, para conversar com a galera." },
  { name: "Transmasculinidades", note: "Um espaço para quem vive as transmasculinidades." },
];

// citação em destaque no Jornal: é a própria manchete do Portal Verdade (março de 2026), que abre com uma fala
export const CITACAO = {
  texto: "Somos gente e queremos ter o direito de ser apenas isso",
  url: "https://portalverdade.com.br/somos-gente-e-queremos-ter-o-direito-de-ser-apenas-isso-jornada-pela-visibilidade-trans-londrina-2026-inicia-na-proxima-segunda-feira-23/",
};
