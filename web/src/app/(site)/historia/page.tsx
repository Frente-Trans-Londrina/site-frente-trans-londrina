// PROTÓTIPO em evolução: a História como varal de memória na fita da bandeira (mistura das variantes Fita e
// Varal), com paletas alternáveis por ?paleta=A|B|C (as mesmas do Início). As variantes A/B/C da página estão na
// branch proto/historia-variantes; a linha do tempo simples, no c27cbfe.
import type { Metadata } from "next";
import { HistoriaVaral } from "@/components/proto-historia/historia-varal";
import { PaletaSwitcher } from "@/components/proto-inicio/paleta-switcher";
import "@/components/proto-historia/proto-historia.css";

export const metadata: Metadata = {
  title: "História",
  description: "A trajetória da Frente Trans de Londrina de 2021 a 2026, com fontes públicas.",
};

// Lê ?paleta= em tempo de requisição (o projeto usa prerender por padrão).
export const instant = false;

export default async function Historia({ searchParams }: PageProps<"/historia">) {
  const p = (await searchParams).paleta;
  const paleta = typeof p === "string" && ["A", "B", "C"].includes(p) ? p : "A";
  return (
    <>
      <HistoriaVaral paleta={paleta} />
      <PaletaSwitcher atual={paleta} />
    </>
  );
}
