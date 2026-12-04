import type { Metadata } from "next";
import { Anton, Caveat, Hanken_Grotesk, JetBrains_Mono, Shrikhand, Source_Serif_4, Syne } from "next/font/google";
import "./proto.css";
import { AvaliarFlutuante } from "@/components/avaliar/flutuante";

const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["700", "800"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["500", "700"] });
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const shri = Shrikhand({ variable: "--font-shrikhand", subsets: ["latin"], weight: "400" });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], style: ["normal", "italic"] });
const hand = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: "700" });

export const metadata: Metadata = { title: "Protótipos de linha estética", robots: { index: false } };

export default function ProtoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${hanken.variable} ${mono.variable} ${hand.variable} ${anton.variable} ${shri.variable} ${serif.variable}`}>
      <body>{children}<AvaliarFlutuante /></body>
    </html>
  );
}
