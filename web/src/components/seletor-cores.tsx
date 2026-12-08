"use client";
// Seletor de cores do site: Marinho (A), Vinho (B) ou Rosa intenso (C, a padrão). Cada opção é uma amostra com as
// cores de verdade (rosa, azul e tinta), não um rótulo: dá para escolher olhando. É um grupo de botões de rádio
// (setas do teclado funcionam e o leitor de tela anuncia "1 de 3"). Vale para o site inteiro e fica salvo no
// aparelho. Aparece no rodapé e no menu do celular; no topo do desktop cobria os títulos (crítica de 07/12).
import { useId, useSyncExternalStore, type CSSProperties } from "react";

export const PALETA_KEY = "ftl-paleta";
// as cores de cada amostra são fixas (a página só tem uma paleta ligada por vez); iguais às de site.css
const PALETAS = [
  { k: "A", nome: "Marinho", rosa: "#f5a9b8", azul: "#5bcefa", tinta: "#14172b" },
  { k: "B", nome: "Vinho", rosa: "#f5a9b8", azul: "#5bcefa", tinta: "#412126" },
  { k: "C", nome: "Rosa intenso", rosa: "#ff5c93", azul: "#5bcefa", tinta: "#2a0b22" },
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

export function SeletorCores({ className = "" }: { className?: string }) {
  const atual = useSyncExternalStore(assinar, ler, () => "C");
  const grupo = useId(); // dois seletores na página (menu e rodapé) não podem dividir o mesmo grupo de rádio
  return (
    <fieldset className={`cores ${className}`}>
      <legend>Cores do site</legend>
      <div className="cores-ops">
        {PALETAS.map((p) => (
          <label key={p.k} className="cor" style={{ "--p-rosa": p.rosa, "--p-azul": p.azul, "--p-tinta": p.tinta } as CSSProperties}>
            <input type="radio" name={grupo} value={p.k} checked={atual === p.k} onChange={() => aplicar(p.k)} />
            <span className="cor-amostra" aria-hidden="true"><b>Aa</b></span>
            <span className="cor-nome">{p.nome}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
