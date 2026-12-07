// Equipe em três atos, presos ao motivo do site (a fita/faixa da bandeira):
//   1. abertura: a foto do grupo colada no muro, a faixa atravessando — "Ninguém segura a faixa sozinha."
//   2. coordenação: um cartaz por pessoa; ao rolar, cada cartaz é colado por cima do anterior (lambe-lambe)
//   3. voluntáries e um cartaz em branco, "Tem lugar na faixa", que leva a Contatos
// Conteúdo em src/content/equipe.ts (documento da Úrsula, 07/12/2026); fotos no Vercel Blob, em cor, como cada pessoa mandou.
import Image from "next/image";
import Link from "next/link";
import { FOTO_GRUPO, COORDENACAO, VOLUNTARIES, type Pessoa } from "@/content/equipe";

const GIRO = [-1.6, 1.2, -0.8, 1.8, -1.3, 0.9, -2, 1.5, -0.6];
const FAIXA = ["Frente Trans Londrina", "Quem faz a Frente", "Coletivo Travestigênere"];

function Instagram({ u }: { u?: string }) {
  return u ? (
    <a className="eq-ig" href={`https://www.instagram.com/${u}/`} target="_blank" rel="noopener noreferrer">
      @{u} <span aria-hidden="true">↗</span>
    </a>
  ) : null;
}

function Faixa() {
  const trilho = (k: string) => (
    <div className="eq-faixa-trilho" key={k}>
      {[...FAIXA, ...FAIXA].map((t, i) => (
        <span key={i}>{t}<i>✦</i></span>
      ))}
    </div>
  );
  return <div className="eq-faixa" aria-hidden="true">{trilho("a")}{trilho("b")}</div>;
}

function Cartaz({ p, i, total }: { p: Pessoa; i: number; total: number }) {
  return (
    <li className={`eq-cartaz c${i % 3}`} style={{ "--r": `${GIRO[i % GIRO.length]}deg`, "--i": i } as React.CSSProperties}>
      <article className="eq-cartaz-in" aria-labelledby={`eq-p-${p.slug}`}>
        <div className="eq-cartaz-foto">
          <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 760px) 86vw, 44vw" />
        </div>
        <div className="eq-cartaz-txt">
          <span className="eq-num" aria-hidden="true">{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <h3 id={`eq-p-${p.slug}`}>{p.nome}</h3>
          {p.funcao ? <p className="eq-papel">{p.funcao}</p> : null}
          <Instagram u={p.instagram} />
        </div>
      </article>
    </li>
  );
}

function Voluntarie({ p, i }: { p: Pessoa; i: number }) {
  return (
    <li className="eq-vcard" style={{ "--r": `${GIRO[(i + 6) % GIRO.length]}deg` } as React.CSSProperties}>
      <div className="eq-vfoto">
        <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 760px) 80vw, 280px" />
      </div>
      <h3>{p.nome}</h3>
      <Instagram u={p.instagram} />
    </li>
  );
}

export function Equipe() {
  return (
    <div className="eq">
      <section className="eq-abre">
        <div className="in eq-abre-in">
          <div className="eq-abre-txt">
            <p className="eq-kick">Equipe</p>
            <h1>Ninguém segura a faixa <em>sozinha.</em></h1>
            <p className="eq-lead">
              {COORDENACAO.length} pessoas na coordenação, {VOLUNTARIES.length} voluntáries e todo mundo que chega junto.
            </p>
            <a className="eq-desce" href="#coordenacao">Conheça quem está na frente <span aria-hidden="true">↓</span></a>
          </div>
          <figure className="eq-grupo">
            <Image src={FOTO_GRUPO} alt="Integrantes da Frente Trans Londrina reunidos numa foto de grupo" width={759} height={603} sizes="(max-width: 760px) 92vw, 46vw" priority />
          </figure>
        </div>
        <Faixa />
      </section>

      <section id="coordenacao" className="eq-coord" aria-labelledby="eq-coord-h">
        <header className="in eq-cab">
          <p className="eq-kick">Coordenação</p>
          <h2 id="eq-coord-h">Quem puxa a fila.</h2>
        </header>
        <ol className="in eq-pilha">
          {COORDENACAO.map((p, i) => <Cartaz key={p.slug} p={p} i={i} total={COORDENACAO.length} />)}
        </ol>
      </section>

      <section className="eq-vol" aria-labelledby="eq-vol-h">
        <div className="in">
          <header className="eq-cab">
            <p className="eq-kick">Voluntáries</p>
            <h2 id="eq-vol-h">E quem chega junto.</h2>
          </header>
          <ul className="eq-vlista">
            {VOLUNTARIES.map((p, i) => <Voluntarie key={p.slug} p={p} i={i} />)}
            <li className="eq-vazio">
              <p className="eq-vazio-t">Tem lugar na faixa.</p>
              <p>A Frente se faz com quem chega. Fale com a gente pelos canais oficiais.</p>
              <Link className="eq-cta" href="/contatos">Quero somar <span aria-hidden="true">→</span></Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
