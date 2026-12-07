import type { Metadata } from "next";
import { PageFx } from "@/components/page-fx";
import { Phi } from "@/components/placeholders";
import { ACADEMICO, CANAIS, INTRO, MIDIA, REGISTROS, REGISTROS_INTRO, type Item } from "@/content/links";
import { comSigla } from "@/components/sigla";
import { Words } from "@/components/words";

export const metadata: Metadata = {
  title: "Links",
  description: "Reportagens, entrevistas, registros institucionais e produção acadêmica sobre a Frente Trans de Londrina.",
};

function Entries({ items }: { items: Item[] }) {
  return (
    <ul className="acervo">
      {items.map((it) => (
        <li key={it.url}>
          <a href={it.url} target="_blank" rel="noopener noreferrer">
            <span className="meta">
              <b>{it.source}</b> · {it.date}
              {it.kind ? ` · ${it.kind}` : ""}
            </span>
            <span className="ttl">{comSigla(it.title)}</span>
            {it.note ? <span className="note-l">{it.note}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Links() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="gelatina" />
        <div className="in hero-in">
          <span className="eyebrow">Links</span>
          <h1><Words text="A nossa trajetória em links." /></h1>
          <p className="lead">Reportagens, entrevistas, registros e pesquisas desde a fundação, em janeiro de 2021.</p>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <p className="sub">{INTRO}</p>
          <nav className="chips" aria-label="Nesta página">
            <a href="#canais">Canais oficiais</a>
            <a href="#midia">Na mídia</a>
            <a href="#registros">Registros institucionais</a>
            <a href="#academico">Produção acadêmica</a>
            <a href="#grupos">Grupos</a>
          </nav>
        </div>
      </section>

      <section className="sec" id="canais">
        <div className="in">
          <span className="kick">01</span>
          <h2>Canais oficiais</h2>
          <div className="gcards">
            {CANAIS.map((c, i) => (
              <a key={c.url} className={`bub${i % 2 ? " b" : ""} bublink`} href={c.url} target="_blank" rel="noopener noreferrer">
                <h3>{c.name}</h3>
                <p>{c.note}</p>
                <span className="go">Abrir <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="midia">
        <div className="in">
          <span className="kick">02</span>
          <h2>Frente Trans na mídia</h2>
          {MIDIA.map((g) => (
            <div key={g.year} className="yeargrp">
              <h3 className="year">{g.year}</h3>
              <Entries items={g.items} />
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="registros">
        <div className="in">
          <span className="kick">03</span>
          <h2>Registros institucionais</h2>
          <p className="sub">{REGISTROS_INTRO}</p>
          <Entries items={REGISTROS} />
        </div>
      </section>

      <section className="sec" id="academico">
        <div className="in">
          <span className="kick">04</span>
          <h2>A Frente Trans na produção acadêmica</h2>
          <Entries items={ACADEMICO} />
        </div>
      </section>

      <section className="sec" id="grupos">
        <div className="in">
          <span className="kick">05</span>
          <h2>Grupos para conversar</h2>
          <div className="gcards">
            <article className="bub">
              <h3>Frente Trans</h3>
              <p>O grupo geral da frente, para conversar com a galera.</p>
              <span className="lk">Entrar no grupo <Phi>link a inserir</Phi></span>
            </article>
            <article className="bub b">
              <h3>Transmasculinidades</h3>
              <p>Um espaço para quem vive as transmasculinidades.</p>
              <span className="lk">Entrar no grupo <Phi>link a inserir</Phi></span>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
