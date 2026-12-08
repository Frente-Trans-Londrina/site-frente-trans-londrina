"use client";
// Links: um jornal só, com dois modos de leitura. "Jornal" (primeira página, para ler) e "Arquivo" (base de
// pesquisa com filtros). O cabeçalho e o expediente com os canais valem para os dois.
import { useState } from "react";
import { ACERVO } from "@/content/links";
import { ArquivoCorpo } from "./arquivo";
import { ClippingCorpo } from "./clipping";
import { Canais } from "./partes";

const MODOS = [
  { k: "jornal", nome: "Jornal", dica: "para ler" },
  { k: "arquivo", nome: "Arquivo", dica: "para pesquisar" },
] as const;

export function LinksJornal() {
  const [modo, setModo] = useState<(typeof MODOS)[number]["k"]>("jornal");
  const datados = ACERVO.filter((e) => e.mes);
  const de = datados[datados.length - 1].date;
  const ate = datados[0].date;

  return (
    <div className="pl-c">
      <div className="in">
        <div className="pl-c-folha">
          <header className="pl-c-cab">
            <p className="pl-c-ed">
              <span>Londrina, PR</span>
              <span>de {de} a {ate}</span>
              <span>{ACERVO.length} registros</span>
            </p>
            <h1 className="pl-c-tit">
              Acervo <em>Frente Trans</em>
            </h1>
            <p className="pl-c-sub">A trajetória da Frente Trans de Londrina contada por reportagens, entrevistas, registros e pesquisas.</p>
            <div className="pl-c-fita" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <div className="pl-modo" role="group" aria-label="Modo de leitura">
              {MODOS.map((m) => (
                <button key={m.k} type="button" aria-pressed={modo === m.k} onClick={() => setModo(m.k)}>
                  <b>{m.nome}</b>
                  <span>{m.dica}</span>
                </button>
              ))}
            </div>
          </header>

          {modo === "jornal" ? (
            <ClippingCorpo />
          ) : (
            <>
              <ArquivoCorpo />
              <div className="pl-c-pe pl-c-pe-so">
                <Canais titulo="Expediente: canais da Frente" className="pl-c-exp" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
