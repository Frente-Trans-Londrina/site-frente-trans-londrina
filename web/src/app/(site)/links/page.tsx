// Links: um jornal com dois modos (Jornal para ler, Arquivo para pesquisar). As versões estudadas (linha do tempo,
// arquivo e clipping separados) estão na branch proto/links-variantes. Conteúdo em src/content/links.ts.
import type { Metadata } from "next";
import { Playfair_Display, Source_Serif_4 } from "next/font/google";
import { LinksJornal } from "@/components/proto-links/jornal";
import "@/components/proto-links/proto-links.css";

export const metadata: Metadata = {
  title: "Links",
  description: "Reportagens, entrevistas, registros institucionais e produção acadêmica sobre a Frente Trans de Londrina.",
};

const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "600", "800"], style: ["normal", "italic"] });

// a "tipografia de jornal": Playfair nas manchetes e no título, Source Serif no texto
const didone = Playfair_Display({ variable: "--font-didone", subsets: ["latin"], weight: ["700", "900"], style: ["normal", "italic"] });

export default function Links() {
  return (
    <div className={`pl ${serif.variable} ${didone.variable}`}>
      <LinksJornal />
    </div>
  );
}
