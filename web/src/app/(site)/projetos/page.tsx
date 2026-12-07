// PROTÓTIPO: Projetos em quatro versões (?v=A Cartaz, B Fichário, C Programação, D Programa ilustrado). A versão anterior (texto
// corrido) está no commit 9680e1f. Conteúdo em src/content/projetos.ts.
import type { Metadata } from "next";
import { Anton, Shrikhand, Source_Serif_4 } from "next/font/google";
import { ProjetosCartaz } from "@/components/proto-projetos/cartaz";
import { ProjetosFichario } from "@/components/proto-projetos/fichario";
import { ProjetosProgramacao, ProjetosProgramaIlustrado } from "@/components/proto-projetos/programacao";
import { VarianteSwitcher } from "@/components/proto-projetos/switcher";
import "@/components/proto-projetos/proto-projetos.css";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos e parcerias do Coletivo Travestigênere Frente Trans de Londrina.",
};

// fontes das letras recortadas (as mesmas do título do Início e dos nomes da Equipe)
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const shri = Shrikhand({ variable: "--font-shrikhand", subsets: ["latin"], weight: "400" });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], weight: ["600", "800"] });

// Lê ?v= em tempo de requisição (o projeto usa prerender por padrão).
export const instant = false;

const PAGINAS = { A: ProjetosCartaz, B: ProjetosFichario, C: ProjetosProgramacao, D: ProjetosProgramaIlustrado };

export default async function Projetos({ searchParams }: PageProps<"/projetos">) {
  const v = (await searchParams).v;
  const k = typeof v === "string" && v in PAGINAS ? (v as keyof typeof PAGINAS) : "A";
  const Pagina = PAGINAS[k];
  return (
    <div className={`pp ${anton.variable} ${shri.variable} ${serif.variable}`}>
      <Pagina />
      <VarianteSwitcher atual={k} />
    </div>
  );
}
