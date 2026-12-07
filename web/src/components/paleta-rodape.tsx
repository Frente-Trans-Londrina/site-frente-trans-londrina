"use client";
// Paleta do site, escolhida no rodapé: Marinho (A), Vinho (B) ou Rosa intenso (C, a padrão). Vale para o site
// inteiro e fica salva no aparelho. Fica no rodapé de propósito: é uma preferência, não um conteúdo, e no topo
// cobria os títulos (crítica de design de 07/12).
import { useSyncExternalStore } from "react";

export const PALETA_KEY = "ftl-paleta";
const PALETAS = [
  { k: "A", nome: "Marinho" },
  { k: "B", nome: "Vinho" },
  { k: "C", nome: "Rosa intenso" },
] as const;

// Roda antes da página aparecer (no <body>), para não piscar a paleta errada: ?paleta= vence e fica salva.
export const SCRIPT_PALETA = `try{var q=new URLSearchParams(location.search).get("paleta"),v=/^[ABC]$/.test(q||"")?q:localStorage.getItem("${PALETA_KEY}");if(/^[ABC]$/.test(q||""))localStorage.setItem("${PALETA_KEY}",q);if(/^[ABC]$/.test(v||""))document.documentElement.dataset.paleta=v}catch(e){}`;

// a paleta mora no atributo data-paleta do <html>; o seletor só o lê e o troca
const ler = () => document.documentElement.dataset.paleta ?? "C";
const assinar = (avisar: () => void) => {
  const mo = new MutationObserver(avisar);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-paleta"] });
  return () => mo.disconnect();
};
function aplicar(k: string) {
  document.documentElement.dataset.paleta = k;
  try { localStorage.setItem(PALETA_KEY, k); } catch { /* sem armazenamento */ }
}

export function PaletaRodape() {
  const atual = useSyncExternalStore(assinar, ler, () => "C");
  return (
    <div className="fpal" role="group" aria-label="Cores do site">
      <span>Cores do site</span>
      {PALETAS.map((p) => (
        <button key={p.k} type="button" aria-pressed={atual === p.k} onClick={() => aplicar(p.k)}>
          <i className={`fpal-${p.k}`} aria-hidden="true" />{p.nome}
        </button>
      ))}
    </div>
  );
}
