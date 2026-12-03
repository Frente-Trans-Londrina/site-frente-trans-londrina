// Conteúdo da página inicial. Tudo vem do material fornecido pela equipe (dez/2026):
// nada aqui é número estimado. Cada afirmação tem página ou fonte oficial correspondente.
import { MIDIA, REGISTROS } from "./links";

export const FUNDACAO = { ano: "2021", texto: "Fundada em janeiro de 2021" };

export const AREAS = [
  {
    area: "Saúde",
    titulo: "Atendimento psicológico acessível",
    resultado:
      "O Projeto Vagalumes, em parceria com a Clínica Luminare, garante acesso a atendimento psicológico em condições acessíveis, com formação e supervisão dos profissionais envolvidos.",
    href: "/projetos#vagalumes",
  },
  {
    area: "Educação",
    titulo: "Cotas trans na UEL",
    resultado:
      "Desde novembro de 2024, a Frente conduz a mobilização por ações afirmativas na Universidade Estadual de Londrina. A proposta tramita nas instâncias deliberativas da universidade, com participação no Grupo de Trabalho da Reitoria.",
    href: "/projetos#incidencia",
  },
  {
    area: "Cultura",
    titulo: "Obra coletiva aprovada em edital estadual",
    resultado:
      "O Travessias Encruzilhadas reúne a produção de dez pessoas trans e foi contemplado no Edital Outras Palavras (Chamamento Público nº 014/2026), da Secretaria de Estado da Cultura do Paraná.",
    href: "/projetos#travessias",
  },
  {
    area: "Participação política",
    titulo: "Assento em conselhos municipal e estadual",
    resultado:
      "A Frente integra o Conselho Municipal dos Direitos das Mulheres de Londrina e foi eleita para o Comitê LGBTI+ do Paraná no biênio 2026–2028.",
    href: "/projetos#incidencia",
  },
];

export const ASSENTOS = [
  {
    esfera: "Municipal",
    nome: "Conselho Municipal dos Direitos das Mulheres de Londrina",
    detalhe:
      "Representação pelo segmento dos movimentos de mulheres lésbicas, bissexuais, transexuais e travestis. Na gestão iniciada em 2026, a representante da Frente ocupa também o cargo de segunda secretária da Comissão Diretora.",
    fonte: { label: "Composição do Conselho (Prefeitura de Londrina)", url: "https://portal.londrina.pr.gov.br/composicao-cons-mulher" },
  },
  {
    esfera: "Estadual",
    nome: "Comitê LGBTI+ do Estado do Paraná",
    detalhe: "Entidade eleita para compor o Comitê no biênio 2026–2028.",
    fonte: {
      label: "Resultado final das eleições (Governo do Paraná)",
      url: "https://www.justica.pr.gov.br/sites/sejuf/files/documento/2026-08/deliberacao_06-2026_comite_lgbti_comissao_eleitoral_-_resultado_final_das_eleicoes.pdf",
    },
  },
];

// Instituições com projeto, edital ou cooperação documentados no material da equipe.
export const PARCEIROS = [
  "Universidade Estadual de Londrina",
  "Práxis Itinerante – UEL",
  "Clínica Luminare",
  "Secretaria de Estado da Cultura do Paraná",
  "Prefeitura de Londrina",
  "Londrina Cultura",
  "ONG DOCE",
  "Front043",
];

const midiaTotal = MIDIA.reduce((n, g) => n + g.items.length, 0);

// Números derivados dos próprios dados do site, para nunca ficarem desatualizados.
export const NUMEROS = [
  { valor: 2021, rotulo: "ano de fundação", detalhe: "Janeiro de 2021, em Londrina" },
  { valor: 5, rotulo: "projetos em andamento", detalhe: "Saúde, educação, cultura e política" },
  { valor: ASSENTOS.length, rotulo: "assentos em conselhos", detalhe: "Um municipal e um estadual" },
  { valor: midiaTotal + REGISTROS.length, rotulo: "registros públicos", detalhe: "Imprensa e fontes oficiais" },
];

export const VEICULOS = Array.from(new Set(MIDIA.flatMap((g) => g.items.map((i) => i.source))));
export const DESTAQUES_IMPRENSA = MIDIA[0].items.slice(0, 3);
