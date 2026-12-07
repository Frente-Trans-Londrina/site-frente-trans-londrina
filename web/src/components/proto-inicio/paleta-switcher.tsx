"use client";
// PROTÓTIPO: barra para alternar a paleta por ?paleta= (Início e História). Só em desenvolvimento.
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const PALETAS = [
  { k: "A", nome: "Atual (marinho)" },
  { k: "B", nome: "Luca (vinho + acentos)" },
  { k: "C", nome: "Luca intensa" },
];

export function PaletaSwitcher({ atual }: { atual: string }) {
  const router = useRouter();
  const path = usePathname();
  const idx = Math.max(0, PALETAS.findIndex((v) => v.k === atual));
  const ir = (d: number) => router.replace(`${path}?paleta=${PALETAS[(idx + d + PALETAS.length) % PALETAS.length].k}`, { scroll: false });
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
    <div className="proto-sw" role="toolbar" aria-label="Protótipo: paletas">
      <button type="button" onClick={() => ir(-1)} aria-label="Paleta anterior">←</button>
      <span>{PALETAS[idx].k} · {PALETAS[idx].nome}</span>
      <button type="button" onClick={() => ir(1)} aria-label="Próxima paleta">→</button>
    </div>
  );
}
