"use client";
// Modo Arquivo do jornal: base de pesquisa. Busca por texto e três grupos de filtro (tipo, ano, veículo), cada
// um com cor própria; marcado = caixa preenchida com ✓. As contagens mostram quantos registros sobram com os
// outros filtros já aplicados, e os filtros ativos aparecem como etiquetas removíveis acima da lista.
import { useState } from "react";
import { ACERVO, ANOS, TIPO_NOME, type Entrada, type Tipo } from "@/content/links";
import { comSigla } from "@/components/sigla";
import { Externo, Seta } from "./partes";

type Chave = "tipo" | "ano" | "fonte";
type Filtros = Record<Chave, string[]>;
const VAZIO: Filtros = { tipo: [], ano: [], fonte: [] };

const GRUPOS: { k: Chave; nome: string; cor: string; opcoes: { v: string; rot: string }[] }[] = [
  { k: "tipo", nome: "Tipo", cor: "azul", opcoes: (Object.keys(TIPO_NOME) as Tipo[]).map((t) => ({ v: t, rot: TIPO_NOME[t] })) },
  { k: "ano", nome: "Ano", cor: "rosa", opcoes: ANOS.map((a) => ({ v: a, rot: a })) },
  {
    k: "fonte",
    nome: "Veículo ou instituição",
    cor: "vinho",
    opcoes: [...new Set(ACERVO.map((e) => e.source))]
      .map((v) => ({ v, n: ACERVO.filter((e) => e.source === v).length }))
      .sort((a, b) => b.n - a.n || a.v.localeCompare(b.v))
      .map(({ v }) => ({ v, rot: v })),
  },
];

const norm = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

// um registro passa quando bate com a busca e, em cada grupo (menos o ignorado), com alguma opção marcada
function casa(e: Entrada, f: Filtros, busca: string, ignora?: Chave) {
  if (busca && !norm(`${e.title} ${e.source} ${e.note ?? ""}`).includes(norm(busca))) return false;
  return (["tipo", "ano", "fonte"] as Chave[]).every((k) => k === ignora || !f[k].length || f[k].includes(k === "ano" ? e.ano : k === "tipo" ? e.tipo : e.source));
}

export function ArquivoCorpo() {
  const [f, setF] = useState<Filtros>(VAZIO);
  const [busca, setBusca] = useState("");
  const lista = ACERVO.filter((e) => casa(e, f, busca));
  const ativos = GRUPOS.flatMap((g) => f[g.k].map((v) => ({ g, v, rot: g.opcoes.find((o) => o.v === v)!.rot })));
  const algum = ativos.length > 0 || busca !== "";
  const alterna = (k: Chave, v: string) => setF((o) => ({ ...o, [k]: o[k].includes(v) ? o[k].filter((x) => x !== v) : [...o[k], v] }));
  const limpa = () => { setF(VAZIO); setBusca(""); };

  return (
    <div className="pl-b">
      <aside className="pl-b-painel" aria-label="Filtros do acervo">
        <div className="pl-b-pt">
          <h2>Filtros</h2>
          {algum ? <button type="button" onClick={limpa}>Limpar tudo</button> : null}
        </div>
        <label className="pl-b-busca">
          <span>Buscar</span>
          <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Palavra no título ou veículo" />
        </label>
        {GRUPOS.map((g) => (
          <fieldset key={g.k} className={`pl-b-g pl-b-g-${g.cor}`}>
            <legend>
              {g.nome}
              {f[g.k].length ? <b>{f[g.k].length} marcado{f[g.k].length > 1 ? "s" : ""}</b> : <i>todos</i>}
            </legend>
            <div className="pl-b-ops">
              {g.opcoes.map((o) => {
                const on = f[g.k].includes(o.v);
                const n = ACERVO.filter((e) => casa(e, f, busca, g.k) && (g.k === "ano" ? e.ano : g.k === "tipo" ? e.tipo : e.source) === o.v).length;
                return (
                  <label key={o.v} className="pl-b-op" data-on={on} data-zero={n === 0 && !on}>
                    <input type="checkbox" checked={on} disabled={n === 0 && !on} onChange={() => alterna(g.k, o.v)} />
                    <span className="pl-b-cx" aria-hidden="true">
                      <svg viewBox="0 0 16 16"><path d="m3.5 8.5 3 3 6-7" /></svg>
                    </span>
                    <span className="pl-b-rot">{o.rot}</span>
                    <i>{n}</i>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </aside>

      <div className="pl-b-res">
        <div className="pl-b-topo">
          <p aria-live="polite">
            <b>{lista.length}</b> de {ACERVO.length} registros
          </p>
          {algum ? (
            <ul className="pl-b-etiquetas" aria-label="Filtros ativos">
              {busca ? (
                <li>
                  <button type="button" className="pl-b-et pl-b-et-busca" onClick={() => setBusca("")}>
                    Busca: “{busca}” <span aria-hidden="true">×</span><span className="sr-only"> remover</span>
                  </button>
                </li>
              ) : null}
              {ativos.map(({ g, v, rot }) => (
                <li key={g.k + v}>
                  <button type="button" className={`pl-b-et pl-b-et-${g.cor}`} onClick={() => alterna(g.k, v)}>
                    {rot} <span aria-hidden="true">×</span><span className="sr-only"> remover filtro</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="pl-b-dica">Marque opções à esquerda para afinar a lista.</p>
          )}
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
          <div className="pl-b-vazio">
            <p>Nenhum registro com essa combinação.</p>
            <button type="button" onClick={limpa}>Limpar tudo</button>
          </div>
        )}
      </div>
    </div>
  );
}
