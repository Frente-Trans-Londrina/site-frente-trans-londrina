"use client";
// PROTÓTIPO: barra para alternar as variantes de Projetos por ?v= (setas ← →). Só em desenvolvimento.
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export const VARIANTES = [
  { k: "A", nome: "Cartaz" },
  { k: "B", nome: "Fichário" },
  { k: "C", nome: "Programação" },
  { k: "D", nome: "Programa ilustrado" },
];

export function VarianteSwitcher({ atual }: { atual: string }) {
  const router = useRouter();
  const path = usePathname();
  const idx = Math.max(0, VARIANTES.findIndex((v) => v.k === atual));
  const ir = (d: number) => router.replace(`${path}?v=${VARIANTES[(idx + d + VARIANTES.length) % VARIANTES.length].k}`, { scroll: false });
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, [contenteditable]")) return;
      if (e.key === "ArrowLeft") ir(-1);
      if (e.key === "ArrowRight") ir(1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="proto-sw" role="toolbar" aria-label="Protótipo: variantes de Projetos">
      <button type="button" onClick={() => ir(-1)} aria-label="Variante anterior">←</button>
      <span>{VARIANTES[idx].k} · {VARIANTES[idx].nome}</span>
      <button type="button" onClick={() => ir(1)} aria-label="Próxima variante">→</button>
    </div>
  );
}
