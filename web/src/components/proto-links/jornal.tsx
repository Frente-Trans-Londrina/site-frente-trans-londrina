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
              <span>Coletivo Travestigênere Frente Trans de Londrina</span>
              <span>Ano VI</span>
              <span>Acervo atualizado em dezembro de 2026</span>
            </p>
            <div className="pl-c-orelhas">
              <p className="pl-c-orelha pl-c-o1">
                Londrina, Paraná
                <b>Desde janeiro de 2021</b>
              </p>
              <h1 className="pl-c-tit">
                Acervo <em>Frente Trans</em>
              </h1>
              <p className="pl-c-orelha pl-c-o2">
                {ACERVO.length} registros
                <b>de {de} a {ate}</b>
              </p>
            </div>
            <p className="pl-c-sub">A trajetória da Frente Trans de Londrina contada por reportagens, entrevistas, registros e pesquisas.</p>
            <div className="pl-c-fita" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <div className="pl-c-barra">
              {modo === "jornal" ? (
                <nav className="pl-c-secoes" aria-label="Seções do jornal">
                  <a href="#pl-c-midia">Na mídia</a>
                  <a href="#pl-c-reg">Registros</a>
                  <a href="#pl-c-ac">Pesquisa</a>
                </nav>
              ) : (
                <p className="pl-c-secoes pl-c-dica">Filtre por tipo, ano ou veículo, ou busque uma palavra.</p>
              )}
              <div className="pl-modo" role="group" aria-label="Modo de leitura">
                {MODOS.map((m) => (
                  <button key={m.k} type="button" aria-pressed={modo === m.k} onClick={() => setModo(m.k)}>
                    <b>{m.nome}</b>
                    <span>{m.dica}</span>
                  </button>
                ))}
              </div>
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
