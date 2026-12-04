"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { FormAvaliacao } from "./form";
import "./avaliar.css";

const ROTULOS: Record<string, string> = {
  "/ed": "Início (proposta combinada)",
  "/ed/quem-somos": "Quem somos",
  "/ed/historia": "História",
  "/ed/equipe": "Equipe",
  "/ed/projetos": "Projetos",
  "/ed/links": "Links",
  "/ed/contatos": "Contatos",
  "/proto/cartaz": "Linha Cartaz",
  "/proto/zine": "Linha Zine",
  "/proto/dossie": "Linha Dossiê",
};

/* Botão fixo "Avaliar esta página" em todas as telas do protótipo, menos na /avaliar (que tem os seus). */
export function AvaliarFlutuante() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.close(); }, [path]);
  const rotulo = ROTULOS[path];
  if (!rotulo) return null;
  const pagina = path.replace(/^\//, "");
  return (
    <>
      <button type="button" className="av-fb-fab" onClick={() => ref.current?.showModal()}>Avaliar esta página</button>
      <dialog ref={ref} className="av-fb-dialog" aria-labelledby="av-fb-t" onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
        <div className="av-fb-caixa">
          <div className="av-fb-topo">
            <h2 id="av-fb-t">Avaliar: {rotulo}</h2>
            <button type="button" className="av-fb-x" onClick={() => ref.current?.close()} aria-label="Fechar">×</button>
          </div>
          <FormAvaliacao key={pagina} pagina={pagina} aoEnviar={() => setTimeout(() => ref.current?.close(), 1600)} />
        </div>
      </dialog>
    </>
  );
}

/* Versão em linha, para os cartões da /avaliar. */
export function AvaliarCartao({ pagina, titulo }: { pagina: string; titulo: string }) {
  return (
    <details className="av-fb-inline">
      <summary>Avaliar {titulo}</summary>
      <FormAvaliacao pagina={pagina} />
    </details>
  );
}
