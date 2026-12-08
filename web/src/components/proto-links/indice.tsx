"use client";
// PROTÓTIPO B · Arquivo: o acervo como catálogo. Filtros por tipo, ano e veículo (com contagem) e a lista densa,
// uma linha por registro: data, veículo, título.
import { useState } from "react";
import { ACERVO, ANOS, TIPO_NOME, type Tipo } from "@/content/links";
import { comSigla } from "@/components/sigla";
import { Canais, Externo, Seta } from "./partes";

const TIPOS = Object.keys(TIPO_NOME) as Tipo[];

function contar<T extends string>(xs: T[]) {
  const m = new Map<T, number>();
  xs.forEach((x) => m.set(x, (m.get(x) ?? 0) + 1));
  return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
const FONTES = contar(ACERVO.map((e) => e.source));

function Filtro({ on, onClick, n, children }: { on: boolean; onClick: () => void; n: number; children: React.ReactNode }) {
  return (
    <button type="button" className="pl-b-f" aria-pressed={on} onClick={onClick}>
      <span>{children}</span>
      <i>{n}</i>
    </button>
  );
}

export function LinksIndice() {
  const [tipo, setTipo] = useState<Tipo | null>(null);
  const [ano, setAno] = useState<string | null>(null);
  const [fonte, setFonte] = useState<string | null>(null);
  const lista = ACERVO.filter((e) => (!tipo || e.tipo === tipo) && (!ano || e.ano === ano) && (!fonte || e.source === fonte));
  const algum = tipo || ano || fonte;

  return (
    <div className="pl-b">
      <section className="pl-b-capa" aria-labelledby="pl-b-h">
        <div className="in pl-b-capa-in">
          <h1 id="pl-b-h">O acervo da Frente, em links.</h1>
          <p className="pl-lead">
            Reportagens, entrevistas, registros institucionais e pesquisas sobre a Frente Trans de Londrina, desde a
            fundação, em janeiro de 2021. Filtre por tipo, ano ou veículo.
          </p>
        </div>
      </section>

      <section className="pl-b-arquivo" aria-label="Acervo">
        <div className="in pl-b-in">
          <aside className="pl-b-filtros" aria-label="Filtros">
            <div className="pl-b-grupo">
              <h2>Tipo</h2>
              {TIPOS.map((t) => (
                <Filtro key={t} on={tipo === t} onClick={() => setTipo(tipo === t ? null : t)} n={ACERVO.filter((e) => e.tipo === t).length}>
                  {TIPO_NOME[t]}
                </Filtro>
              ))}
            </div>
            <div className="pl-b-grupo pl-b-anos">
              <h2>Ano</h2>
              {ANOS.map((a) => (
                <Filtro key={a} on={ano === a} onClick={() => setAno(ano === a ? null : a)} n={ACERVO.filter((e) => e.ano === a).length}>
                  {a}
                </Filtro>
              ))}
            </div>
            <div className="pl-b-grupo pl-b-fontes">
              <h2>Veículo</h2>
              {FONTES.map(([f, n]) => (
                <Filtro key={f} on={fonte === f} onClick={() => setFonte(fonte === f ? null : f)} n={n}>
                  {f}
                </Filtro>
              ))}
            </div>
          </aside>

          <div className="pl-b-res">
            <div className="pl-b-topo">
              <p aria-live="polite">
                <b>{lista.length}</b> de {ACERVO.length} registros
              </p>
              {algum ? (
                <button type="button" className="pl-b-limpa" onClick={() => { setTipo(null); setAno(null); setFonte(null); }}>
                  Limpar filtros
                </button>
              ) : null}
            </div>
            {lista.length ? (
              <ol className="pl-b-lista">
                {lista.map((e) => (
                  <li key={e.url}>
                    <Externo href={e.url} className="pl-b-row">
                      <span className="pl-b-data">{e.date}</span>
                      <span className="pl-b-fonte">
                        {e.source}
                        {e.tipo !== "midia" ? <i>{TIPO_NOME[e.tipo]}</i> : null}
                      </span>
                      <span className="pl-b-ttl">
                        {comSigla(e.title)}
                        {e.kind ? <em> · {e.kind}</em> : null}
                      </span>
                      <Seta />
                    </Externo>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="pl-b-vazio">Nenhum registro com esses filtros. Tire um deles para ver mais.</p>
            )}
          </div>
        </div>
      </section>

      <div className="pl-b-canais-w">
        <div className="in">
          <Canais />
        </div>
      </div>
    </div>
  );
}
