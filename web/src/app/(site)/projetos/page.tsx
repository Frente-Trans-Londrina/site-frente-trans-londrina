import type { Metadata } from "next";
import { Anton, Shrikhand, Source_Serif_4 } from "next/font/google";
import { Projetos } from "@/components/projetos/projetos";
import "@/components/projetos/projetos.css";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos e parcerias do Coletivo Travestigênere Frente Trans de Londrina.",
};

// fontes das letras recortadas e da capa do livro (as mesmas do título do Início e dos nomes da Equipe)
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const shri = Shrikhand({ variable: "--font-shrikhand", subsets: ["latin"], weight: "400" });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], weight: ["600", "800"] });

export default function ProjetosPage() {
  return (
    <div className={`pp ${anton.variable} ${shri.variable} ${serif.variable}`}>
      <Projetos />
    </div>
  );
}
