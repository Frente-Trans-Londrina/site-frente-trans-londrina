import type { Metadata } from "next";
import { Anton, Shrikhand, Source_Serif_4 } from "next/font/google";
import { Contatos } from "@/components/contatos/contatos";
import "@/components/projetos/projetos.css"; // letras recortadas (pp-ransom), as mesmas do Projetos e da Equipe
import "@/components/contatos/contatos.css";

export const metadata: Metadata = {
  title: "Contatos",
  description: "E-mail e Instagram da Frente Trans de Londrina, por motivo: imprensa, parcerias institucionais, participar e apoiar.",
};

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const shri = Shrikhand({ variable: "--font-shrikhand", subsets: ["latin"], weight: "400" });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], weight: ["600", "800"] });

export default function ContatosPage() {
  return (
    <div className={`pp ${anton.variable} ${shri.variable} ${serif.variable}`}>
      <Contatos />
    </div>
  );
}
