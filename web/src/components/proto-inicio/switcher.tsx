"use client";
// PROTÓTIPO (descartável): barra para alternar as variantes do Início por ?v=. Só em desenvolvimento.
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const VARIANTES = [
  { k: "A", nome: "Bandeira viva" },
  { k: "B", nome: "Lambe-lambe" },
  { k: "C", nome: "Passeata" },
  { k: "D", nome: "Cinco faixas" },
];

export function ProtoSwitcher({ atual }: { atual: string }) {
  const router = useRouter();
  const path = usePathname();
  const idx = Math.max(0, VARIANTES.findIndex((v) => v.k === atual));
  const ir = (d: number) => {
    const v = VARIANTES[(idx + d + VARIANTES.length) % VARIANTES.length];
    router.replace(`${path}?v=${v.k}`);
    window.scrollTo({ top: 0 });
  };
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
    <div className="proto-sw" role="toolbar" aria-label="Protótipo: variantes do Início">
      <button type="button" onClick={() => ir(-1)} aria-label="Variante anterior">←</button>
      <span>{VARIANTES[idx].k} · {VARIANTES[idx].nome}</span>
      <button type="button" onClick={() => ir(1)} aria-label="Próxima variante">→</button>
    </div>
  );
}
