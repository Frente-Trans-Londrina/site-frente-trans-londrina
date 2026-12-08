import type { Metadata } from "next";
import { Caveat, Hanken_Grotesk, JetBrains_Mono, Syne } from "next/font/google";
import { MotionToggle } from "@/components/motion-toggle";
import { SCRIPT_PALETA } from "@/components/seletor-cores";
import { PageWipe } from "@/components/page-wipe";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./site.css";

const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["500", "700", "800"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["500", "700"] });
const hand = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: "700" });

export const metadata: Metadata = {
  title: { default: "Frente Trans Londrina", template: "%s · Frente Trans Londrina" },
  description: "Frente Trans de Londrina: projetos, parcerias e caminhos para pessoas trans.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-paleta muda no navegador antes da hidratação (escolha salva no aparelho): por isso suppressHydrationWarning
    <html lang="pt-BR" data-paleta="C" className={`${syne.variable} ${hanken.variable} ${mono.variable} ${hand.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_PALETA }} />
        <a className="skip" href="#conteudo">Pular para o conteúdo</a>
        <div className="stripe5" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <PageWipe />
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
        <MotionToggle />
      </body>
    </html>
  );
}
