// PROTÓTIPO A · Cartaz: o muro da cidade. O herói é o muro com o índice em cartazinhos colados; cada projeto é
// um cartaz grande com composição tirada do próprio conteúdo (datas da Jornada, vaga-lumes, carimbos dos
// conselhos, capa do livro, letreiro da Mostra), sempre com resumo, ficha, fontes e o texto completo ao lado.
import type { CSSProperties, ReactNode } from "react";
import { PROJETOS, FOTOS_JORNADA_2025, type Projeto } from "@/content/projetos";
import { Credito, Ficha, Fontes, Recorte, Selo, TextoCompleto } from "./partes";

const POR_ID = Object.fromEntries(PROJETOS.map((p) => [p.id, p])) as Record<string, Projeto>;
const COR: Record<string, string> = { jornada: "azul", vagalumes: "noite", incidencia: "rosa", travessias: "papel", trava: "vinho" };

function Info({ p, extra }: { p: Projeto; extra?: ReactNode }) {
  return (
    <div className="pA-info">
      <h2 id={`${p.id}-h`} className="pA-nome">{p.nome}</h2>
      <p className="pA-resumo">{p.resumo}</p>
      <Ficha p={p} className="pA-ficha" />
      <Credito p={p} />
      {extra}
      <Fontes fontes={p.fontes} />
      <TextoCompleto p={p} />
    </div>
  );
}

function Cartaz({ p, arte, extra }: { p: Projeto; arte: ReactNode; extra?: ReactNode }) {
  return (
    <section id={p.id} className={`pA-sec pA-${COR[p.id]}`} aria-labelledby={`${p.id}-h`}>
      <div className="in pA-grid">
        <div className="pA-arte">{arte}</div>
        <Info p={p} extra={extra} />
      </div>
    </section>
  );
}

const VAGALUMES = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 37 + 11) % 96, y: (i * 53 + 7) % 92, s: 4 + ((i * 7) % 9), d: (i * 0.37) % 4,
}));

export function ProjetosCartaz() {
  const [jornada, vagalumes, incidencia, travessias, trava] = ["jornada", "vagalumes", "incidencia", "travessias", "trava"].map((k) => POR_ID[k]);
  return (
    <div className="pA">
      <section className="pA-muro" aria-labelledby="pA-h">
        <div className="in pA-muro-in">
          <h1 id="pA-h" className="pA-titulo" aria-label="Das demandas, os projetos.">
            <Recorte texto="Das demandas," />
            <span className="pA-titulo-2">os projetos.</span>
          </h1>
          <p className="pA-lead">
            {PROJETOS.length} frentes de trabalho, próprias e em parceria, a partir das demandas da população trans de
            Londrina e região.
          </p>
          <nav className="pA-indice" aria-label="Projetos nesta página">
            {PROJETOS.map((p, i) => (
              <a key={p.id} href={`#${p.id}`} className={`pA-mini pA-${COR[p.id]}`} style={{ "--r": `${[-3, 2.5, -1.5, 3, -2.5][i]}deg` } as CSSProperties}>
                <span className="pA-mini-area">{p.area}</span>
                <span className="pA-mini-nome">{p.curto}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <Cartaz
        p={jornada}
        arte={
          <div className="pA-jornada" aria-hidden="true">
            <Recorte texto="Jornada" />
            <p className="pA-tira"><b>16–31</b> jan · 2025</p>
            <p className="pA-tira pA-tira-2"><b>23/3–8/4</b> 2026</p>
            <p className="pA-gratis">Gratuita e aberta</p>
          </div>
        }
        extra={<a className="pA-link" href={FOTOS_JORNADA_2025} target="_blank" rel="noopener noreferrer">Ver as fotos da Jornada 2025 <span aria-hidden="true">↗</span></a>}
      />

      <Cartaz
        p={vagalumes}
        arte={
          <div className="pA-vaga" aria-hidden="true">
            {VAGALUMES.map((v, i) => (
              <i key={i} style={{ left: `${v.x}%`, top: `${v.y}%`, width: v.s, height: v.s, animationDelay: `${v.d}s` } as CSSProperties} />
            ))}
            <p className="pA-vaga-nome">Vaga<br />lumes</p>
            <p className="pA-vaga-sub">Saúde mental</p>
          </div>
        }
      />

      <Cartaz
        p={incidencia}
        arte={
          <div className="pA-conselhos" aria-hidden="true">
            <div className="pA-carimbo pA-c1"><b>Londrina</b><span>Conselho Municipal</span><em>gestão 2026</em></div>
            <div className="pA-carimbo pA-c2"><b>Paraná</b><span>Comitê LGBTI+</span><em>2026–2028</em></div>
            <p className="pA-uel">Cotas trans na UEL<span>desde nov · 2024</span></p>
          </div>
        }
      />

      <Cartaz
        p={travessias}
        arte={
          <div className="pA-livro" aria-hidden="true">
            <div className="pA-capa">
              <span className="pA-capa-selo">Frente Trans Londrina</span>
              <span className="pA-capa-t">Travessias<br />Encruzilhadas</span>
              <span className="pA-capa-n"><b>10</b> pessoas trans</span>
            </div>
            <Selo p={travessias} className="pA-livro-selo" />
          </div>
        }
      />

      <Cartaz
        p={trava}
        arte={
          <div className="pA-letreiro" aria-hidden="true">
            <p className="pA-letreiro-t">TRAVA</p>
            <p className="pA-letreiro-s">Mostra de Arte · 2022 · Concha Acústica</p>
          </div>
        }
      />
    </div>
  );
}
