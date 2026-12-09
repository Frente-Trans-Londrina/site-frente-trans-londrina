// PROTÓTIPO (descartável): credenciais do Início, todas derivadas de src/content/.
// Pergunta do protótipo: como o Início "comprova" (credenciais monumentais) sem repetir o Quem somos?
import { ASSENTOS, NUMEROS, PARCEIROS } from "@/content/home";
import { MARCOS } from "@/content/historia";

const REGISTROS = NUMEROS.find((n) => n.rotulo === "registros públicos")?.valor ?? 0;
const municipal = ASSENTOS[0];
const estadual = ASSENTOS[1];
const fundacao = MARCOS[0];

export type Credencial = {
  id: string;
  grande: string; // o que vai em tipografia monumental
  numero?: number; // quando a credencial é um número, ele conta ao entrar
  titulo: string;
  texto: string;
  selo: [string, string]; // linha de cima e de baixo do carimbo
  nota: string; // anotação à mão (Caveat), só decorativa
  fonte?: { label: string; url: string };
  gancho: { label: string; href: string };
};

export const CREDENCIAIS: Credencial[] = [
  {
    id: "desde",
    grande: "2021",
    numero: 2021,
    titulo: "Em atividade desde janeiro de 2021.",
    texto: "Os primeiros registros de atuação pública em Londrina estão na imprensa local.",
    selo: ["Desde", "jan · 2021"],
    nota: "e seguimos",
    fonte: fundacao.fonte,
    gancho: { label: "Ver a trajetória ano a ano", href: "/historia" },
  },
  {
    id: "conselho",
    grande: "Conselho Municipal",
    titulo: "Dos Direitos das Mulheres de Londrina, gestão 2026–2030, com cadeira na Comissão Diretora.",
    texto: "Na gestão iniciada em 2026, a representante da Frente também integra a Comissão Diretora.",
    selo: ["Londrina", "2026–2030"],
    nota: "voz na cidade",
    fonte: municipal.fonte,
    gancho: { label: "Onde a Frente tem voz", href: "/quem-somos#qs-reconhecimento" },
  },
  {
    id: "comite",
    grande: "Comitê Estadual",
    titulo: "Eleita para o Comitê LGBTI+ do Paraná, biênio 2026–2028.",
    texto: "Entidade eleita para compor o Comitê no biênio 2026–2028.",
    selo: ["Paraná", "2026–2028"],
    nota: "voz no estado",
    fonte: estadual.fonte,
    gancho: { label: "Onde a Frente tem voz", href: "/quem-somos#qs-reconhecimento" },
  },
  {
    id: "edital",
    grande: "Edital estadual",
    titulo: "Obra coletiva de dez pessoas trans contemplada pela Secretaria de Estado da Cultura do Paraná.",
    texto: "Travessias Encruzilhadas, no Edital Outras Palavras (Chamamento Público nº 014/2026).",
    selo: ["Edital", "014/2026"],
    nota: "dez pessoas trans!",
    gancho: { label: "Conhecer o projeto", href: "/projetos#travessias" },
  },
  {
    id: "uel",
    grande: "Cotas trans na UEL",
    titulo: "A Frente está no Grupo de Trabalho da Reitoria sobre ações afirmativas.",
    texto: "A proposta tramita nas instâncias da universidade desde novembro de 2024.",
    selo: ["UEL", "GT Reitoria"],
    nota: "na universidade",
    gancho: { label: "Ver na linha do tempo", href: "/historia" },
  },
  {
    id: "registros",
    grande: `${REGISTROS} registros`,
    numero: REGISTROS,
    titulo: "Registros públicos em imprensa e fontes oficiais.",
    texto: `Reportagens, entrevistas e publicações de instituições. ${PARCEIROS.length} instituições têm projeto ou cooperação documentados com a Frente.`,
    selo: ["Acervo", "público"],
    nota: "pode conferir",
    gancho: { label: "Ver as publicações", href: "/noticias" },
  },
];
