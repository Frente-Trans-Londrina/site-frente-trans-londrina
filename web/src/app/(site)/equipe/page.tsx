// PROTÓTIPO: a coordenação em quatro versões (?v=A faixas, B colagem, C recortes, D carimbos) para validar.
// A barra de troca só aparece fora da produção.
import type { Metadata } from "next";
import Link from "next/link";
import { Equipe, VARIANTES, type Variante } from "@/components/equipe/equipe";
import "@/components/equipe/equipe.css";

export const metadata: Metadata = {
  title: "Equipe",
  description: "A coordenação e as pessoas voluntárias do Coletivo Travestigênere Frente Trans de Londrina.",
};

// lê ?v= a cada visita (o projeto usa prerender por padrão)
export const instant = false;

export default async function EquipePage({ searchParams }: PageProps<"/equipe">) {
  const q = (await searchParams).v;
  const v: Variante = typeof q === "string" && q in VARIANTES ? (q as Variante) : "C";
  return (
    <>
      <Equipe v={v} />
      {process.env.VERCEL_ENV !== "production" ? (
        <nav className="eq-sw" aria-label="Versões da coordenação">
          <span>Coordenação</span>
          {(Object.keys(VARIANTES) as Variante[]).map((k) => (
            <Link key={k} href={`/equipe?v=${k}#eq-coord`} aria-current={k === v ? "page" : undefined}>{k} · {VARIANTES[k]}</Link>
          ))}
        </nav>
      ) : null}
    </>
  );
}
