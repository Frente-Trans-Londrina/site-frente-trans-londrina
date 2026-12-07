// A História como varal de memória na fita da bandeira (mistura das variantes Fita e Varal). A paleta é do site
// inteiro (seletor no rodapé). As variantes A/B/C da página estão na branch proto/historia-variantes; a linha do
// tempo simples, no c27cbfe.
import type { Metadata } from "next";
import { HistoriaVaral } from "@/components/proto-historia/historia-varal";
import "@/components/proto-historia/proto-historia.css";

export const metadata: Metadata = {
  title: "História",
  description: "A trajetória da Frente Trans de Londrina de 2021 a 2026, com fontes públicas.",
};

export default function Historia() {
  return <HistoriaVaral />;
}
