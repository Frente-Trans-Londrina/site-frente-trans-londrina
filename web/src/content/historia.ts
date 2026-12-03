// Linha do tempo da Frente Trans de Londrina, montada só com fatos do material fornecido
// pela equipe (dez/2026). Cada marco aponta para a fonte pública correspondente, quando existe.

export type Marco = {
  ano: string;
  quando?: string;
  titulo: string;
  texto?: string;
  fonte?: { label: string; url: string };
};

export const MARCOS: Marco[] = [
  {
    ano: "2021",
    quando: "janeiro",
    titulo: "Início das mobilizações públicas",
    texto: "Fundação do coletivo e primeiros registros de atuação pública em Londrina.",
    fonte: { label: "Rede Lume", url: "https://redelume.com.br/quantas-travestis-tem-no-seu-dia-a-dia/" },
  },
  {
    ano: "2021",
    titulo: "Luta por um ambulatório de saúde institucionalizado",
    texto: "A reivindicação por atendimento em saúde para a população trans entra na imprensa local.",
    fonte: { label: "Rede Lume", url: "https://redelume.com.br/frente-trans-luta-por-ambulatorio-de-saude-institucionalizado-em-londrina/" },
  },
  {
    ano: "2022",
    titulo: "Primeira Mostra de Arte TRAVA",
    texto: "Exibição pública de produções audiovisuais dirigidas e protagonizadas por pessoas trans, na Concha Acústica de Londrina.",
    fonte: { label: "Londrina Cultura", url: "https://londrinacultura.londrina.pr.gov.br/evento/3533/" },
  },
  {
    ano: "2022",
    titulo: "Frente Trans Londrina Podcast",
    texto: "Projeto sobre a memória cultural do Carnaval londrinense.",
    fonte: { label: "Londrina Cultura", url: "https://londrinacultura.londrina.pr.gov.br/evento/3523/" },
  },
  {
    ano: "2024",
    quando: "novembro",
    titulo: "Cotas trans na UEL chegam à pauta pública",
    texto: "A reivindicação é apresentada na II Conferência Municipal dos Direitos das Pessoas LGBTQIAPN+ de Londrina.",
  },
  {
    ano: "2025",
    quando: "janeiro",
    titulo: "Jornada pela Visibilidade Trans 2025",
    texto: "De 16 a 31 de janeiro: Marcha Trans por uma Vida Digna, exibição do documentário Indianara e lançamento da carta pelas cotas trans na UEL.",
    fonte: { label: "Práxis Itinerante – UEL", url: "https://projetos.uel.br/praxis/jornada-pela-visibilidade-trans-2025/" },
  },
  {
    ano: "2025",
    titulo: "Participação no Grupo de Trabalho da Reitoria",
    texto: "A Frente integra o grupo instituído pela Reitoria da UEL para tratar da política de ações afirmativas.",
  },
  {
    ano: "2026",
    quando: "23 de março a 8 de abril",
    titulo: "Jornada pela Visibilidade Trans 2026",
    texto: "Edição ampliada, com oficinas, cultura ballroom e a Transassembleia sobre a política de ações afirmativas na universidade.",
    fonte: {
      label: "Programação oficial (UEL)",
      url: "https://portal.uel.br/evento/jornada-pela-visibilidade-trans-2026-londrina-pr-e-seminario-tematico-do-praxis-itinerante-direitos-humanos-e-visibilidade-trans/",
    },
  },
  {
    ano: "2026",
    quando: "setembro",
    titulo: "Oficinas gratuitas de poesia e currículo",
    texto: "Formação cultural e preparação para o mercado de trabalho, em diferentes espaços de Londrina.",
    fonte: { label: "Prefeitura de Londrina", url: "https://blog.londrina.pr.gov.br/?p=243268" },
  },
  {
    ano: "2026",
    titulo: "Assento no Conselho Municipal e no Comitê Estadual",
    texto: "Representação no Conselho Municipal dos Direitos das Mulheres de Londrina e eleição para o Comitê LGBTI+ do Paraná (2026–2028).",
    fonte: { label: "Resultado das eleições (Governo do Paraná)", url: "https://www.justica.pr.gov.br/sites/sejuf/files/documento/2026-08/deliberacao_06-2026_comite_lgbti_comissao_eleitoral_-_resultado_final_das_eleicoes.pdf" },
  },
  {
    ano: "2026",
    titulo: "Travessias Encruzilhadas aprovado em edital estadual",
    texto: "Obra coletiva de dez pessoas trans, contemplada no Edital Outras Palavras (Chamamento Público nº 014/2026).",
  },
  {
    ano: "2026",
    quando: "novembro",
    titulo: "UEL começa a discutir a criação de cotas trans",
    texto: "A proposta passa a tramitar nas instâncias deliberativas da universidade.",
    fonte: { label: "CBN Londrina", url: "https://www.cbnlondrina.com.br/materias/uel-comeca-a-discutir-criacao-de-cotas-para-pessoas-trans" },
  },
];
