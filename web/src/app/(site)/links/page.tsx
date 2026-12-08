// PROTÓTIPO: Links em três versões (?v=A Linha do tempo, B Arquivo, C Clipping). A versão anterior (lista por
// seção) está no histórico do git. Conteúdo em src/content/links.ts.
import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import { LinksLinha } from "@/components/proto-links/linha";
import { LinksIndice } from "@/components/proto-links/indice";
import { LinksClipping } from "@/components/proto-links/clipping";
import { VarianteSwitcher } from "@/components/proto-links/switcher";
import "@/components/proto-links/proto-links.css";

export const metadata: Metadata = {
  title: "Links",
  description: "Reportagens, entrevistas, registros institucionais e produção acadêmica sobre a Frente Trans de Londrina.",
};

const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "600", "800"], style: ["normal", "italic"] });

// Lê ?v= em tempo de requisição (o projeto usa prerender por padrão).
export const instant = false;

const PAGINAS = { A: LinksLinha, B: LinksIndice, C: LinksClipping };

export default async function Links({ searchParams }: PageProps<"/links">) {
  const v = (await searchParams).v;
  const k = typeof v === "string" && v in PAGINAS ? (v as keyof typeof PAGINAS) : "A";
  const Pagina = PAGINAS[k];
  return (
    <div className={`pl ${serif.variable}`}>
      <Pagina />
      <VarianteSwitcher atual={k} />
    </div>
  );
}
