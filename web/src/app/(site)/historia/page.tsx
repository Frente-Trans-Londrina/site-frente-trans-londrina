// PROTÓTIPO: a História em três variantes (?v=A|B|C). A versão anterior (linha do tempo simples) está no
// commit c27cbfe.
import type { Metadata } from "next";
import { HistoriaFita, HistoriaFolhinha, HistoriaVaral } from "@/components/proto-historia/historia-variantes";
import { VarianteSwitcher } from "@/components/proto-historia/switcher";
import "@/components/proto-historia/proto-historia.css";

export const metadata: Metadata = {
  title: "História",
  description: "A trajetória da Frente Trans de Londrina de 2021 a 2026, com fontes públicas.",
};

// Lê ?v= em tempo de requisição (o projeto usa prerender por padrão).
export const instant = false;

const PAGINAS = { A: HistoriaFita, B: HistoriaFolhinha, C: HistoriaVaral };

export default async function Historia({ searchParams }: PageProps<"/historia">) {
  const v = (await searchParams).v;
  const k = typeof v === "string" && v in PAGINAS ? (v as keyof typeof PAGINAS) : "A";
  const Pagina = PAGINAS[k];
  return (
    <>
      <Pagina />
      <VarianteSwitcher atual={k} />
    </>
  );
}
