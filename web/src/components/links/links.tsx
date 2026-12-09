"use client";
// Links: duas partes. Os canais da Frente (onde achá-la) em faixas grandes no topo, e a lista de tudo o que já
// saiu sobre ela, por ano, com busca e filtro por tipo. Conteúdo em src/content/links.ts.
import { useState } from "react";
import { ACERVO, ANOS, CANAIS, GRUPOS, TIPO_NOME, type Tipo } from "@/content/links";
import { comSigla } from "@/components/sigla";

const norm = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const TIPOS = Object.keys(TIPO_NOME) as Tipo[];

function Seta() {
  return (
    <svg className="lk-seta" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6 14 14 6M7 6h7v7" />
    </svg>
  );
}

// abre em outra aba; o aviso vai para o leitor de tela
function Externo({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (abre em outra aba)</span>
    </a>
  );
}

function Canais() {
  return (
    <ul className="lk-canais" aria-label="Canais da Frente Trans">
      {CANAIS.map((c, i) => (
        <li key={c.url}>
          <Externo href={c.url} className={`lk-canal ${i === 0 ? "lk-rosa" : "lk-creme"}`}>
            <span className="in">
              <b>{c.name.split(" — ")[0]}</b>
              <span>{c.note}</span>
              <Seta />
            </span>
          </Externo>
        </li>
      ))}
      {GRUPOS.map((g) => (
        <li key={g.name}>
          <div className="lk-canal lk-noite">
            <span className="in">
              <b>Grupo no WhatsApp: {g.name}</b>
              <span>{g.note}</span>
              <em>link em breve</em>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Links() {
  const [tipo, setTipo] = useState<Tipo | "">("");
  const [busca, setBusca] = useState("");
  const lista = ACERVO.filter(
    (e) => (!tipo || e.tipo === tipo) && (!busca || norm(`${e.title} ${e.source} ${e.note ?? ""}`).includes(norm(busca))),
  );
  const contagem = (t: Tipo | "") => ACERVO.filter((e) => !t || e.tipo === t).length;
  const limpa = () => { setTipo(""); setBusca(""); };

  return (
    <div className="lk">
      <header className="lk-topo">
        <div className="in">
          <h1>Notícias</h1>
          <p className="lead">Onde encontrar a Frente Trans e tudo o que já foi publicado sobre ela.</p>
        </div>
      </header>

      <Canais />

      <section className="lk-saiu" id="publicacoes" aria-labelledby="lk-saiu-h">
        <div className="in">
          <h2 id="lk-saiu-h">O que já saiu sobre a Frente</h2>
          <p className="lk-sub">
            Reportagens, entrevistas, registros de órgãos públicos e pesquisas, de janeiro de 2021 até hoje: {ACERVO.length} publicações.
          </p>

          <div className="lk-ctl">
            <label className="lk-busca">
              <span className="sr-only">Buscar por palavra</span>
              <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por palavra" />
            </label>
            <div className="lk-tipos" role="group" aria-label="Tipo de publicação">
              {(["", ...TIPOS] as const).map((t) => (
                <button key={t || "todos"} type="button" aria-pressed={tipo === t} onClick={() => setTipo(t)}>
                  {t ? TIPO_NOME[t] : "Tudo"} <i>{contagem(t)}</i>
                </button>
              ))}
            </div>
          </div>
          <p className="lk-cont" aria-live="polite">
            {lista.length === ACERVO.length ? `${lista.length} publicações` : `${lista.length} de ${ACERVO.length} publicações`}
          </p>

          {lista.length ? (
            ANOS.filter((a) => lista.some((e) => e.ano === a)).map((a) => (
              <section key={a} className="lk-ano" aria-label={a}>
                <h3>{a}</h3>
                <ol>
                  {lista.filter((e) => e.ano === a).map((e) => (
                    <li key={e.url}>
                      <Externo href={e.url} className="lk-row">
                        <span className="lk-meta">
                          <b>{e.source}</b> · {e.date.replace(/ de \d{4}$/, "")}
                          {e.kind ? <> · {e.kind}</> : null}
                          {e.tipo !== "midia" ? <i>{TIPO_NOME[e.tipo]}</i> : null}
                        </span>
                        <span className="lk-ttl">{comSigla(e.title)}</span>
                        {e.note ? <span className="lk-nota">{e.note}</span> : null}
                        <Seta />
                      </Externo>
                    </li>
                  ))}
                </ol>
              </section>
            ))
          ) : (
            <div className="lk-vazio">
              <p>Nenhuma publicação com essa busca.</p>
              <button type="button" onClick={limpa}>Limpar busca e filtro</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
