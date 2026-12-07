// PROTÓTIPO (descartável): a História agrupada por ano, toda derivada de src/content/historia.ts.
// Pergunta do protótipo: qual recurso visual faz a trajetória ser vivida e escaneada, sem repetir o Início
// (bandeira viva, carimbos, recortes) nem o Quem somos (selo, sanfona de faixas)?
import { MARCOS, type Marco } from "@/content/historia";

export const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const NOMES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

// Meses citados no campo "quando" (um intervalo "23 de março a 8 de abril" marca os dois).
export function mesesDe(m: Marco): number[] {
  if (!m.quando) return [];
  const q = m.quando.toLowerCase();
  return NOMES.flatMap((n, i) => (q.includes(n) ? [i] : []));
}

export function quandoDe(m: Marco): string {
  return m.quando ? `${m.quando[0].toUpperCase()}${m.quando.slice(1)}` : "Ao longo do ano";
}

// Título de cada capítulo: resume só o que os marcos daquele ano dizem (nada além do conteúdo).
const TEMAS: Record<string, string> = {
  "2021": "Começa na rua, pela saúde.",
  "2022": "Arte e memória em cena.",
  "2024": "As cotas entram na pauta.",
  "2025": "Da marcha à Reitoria.",
  "2026": "Voz na cidade, no estado e na UEL.",
};

export type Ano = { ano: string; tema: string; marcos: Marco[] };

export const ANOS: Ano[] = [...new Set(MARCOS.map((m) => m.ano))].map((ano) => {
  const tema = TEMAS[ano];
  if (!tema) throw new Error(`Falta o tema do capítulo ${ano}`);
  return { ano, tema, marcos: MARCOS.filter((m) => m.ano === ano) };
});

export const PRIMEIRO = ANOS[0].ano;
export const ULTIMO = ANOS[ANOS.length - 1].ano;
