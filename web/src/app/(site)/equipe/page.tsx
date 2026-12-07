// PROTÓTIPO: Equipe em quatro propostas (?v=A varal, B lambe-lambe, C carteirinhas, D índice) para a Frente escolher.
// Conteúdo: src/content/equipe.ts (documento da Úrsula, 07/12/2026). A barra de propostas só aparece fora da produção.
import type { Metadata } from "next";
import Link from "next/link";
import { EquipeProto, type Variante } from "@/components/equipe/equipe";
import "@/components/equipe/equipe.css";

export const metadata: Metadata = {
  title: "Equipe",
  description: "A coordenação e as pessoas voluntárias do Coletivo Travestigênere Frente Trans de Londrina.",
};

// lê ?v= a cada visita (o projeto usa prerender por padrão)
export const instant = false;

const NOMES: Record<Variante, string> = { A: "Varal", B: "Lambe-lambe", C: "Carteirinhas", D: "Índice" };

export default async function Equipe({ searchParams }: PageProps<"/equipe">) {
  const q = (await searchParams).v;
  const v: Variante = q === "B" || q === "C" || q === "D" ? q : "A";
  const mostrarBarra = process.env.VERCEL_ENV !== "production";
  return (
    <>
      <EquipeProto v={v} />
      {mostrarBarra ? (
        <nav className="eq-sw" aria-label="Propostas da página de Equipe">
          <span>Proposta</span>
          {(Object.keys(NOMES) as Variante[]).map((k) => (
            <Link key={k} href={`/equipe?v=${k}`} aria-current={k === v ? "page" : undefined} scroll={false}>{k} · {NOMES[k]}</Link>
          ))}
        </nav>
      ) : null}
    </>
  );
}
