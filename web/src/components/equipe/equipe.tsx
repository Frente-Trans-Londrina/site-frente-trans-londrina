// Equipe, montada com a linguagem das outras páginas:
//   herói rosa como o de Quem somos ("Uma Frente, / muitas mãos."), foto do grupo colada com fita e adesivos;
//   bloco escuro contínuo: o manifesto com a fita da bandeira e a ficha levam direto à coordenação;
//   voluntáries no quadriculado creme e o cartão "Tem lugar na faixa".
// Cada pessoa é um papel com fita; o primeiro nome vem em letras recortadas, como o título do Início.
// Conteúdo em src/content/equipe.ts (documento da Úrsula, 07/12/2026); fotos no Vercel Blob, em cor.
import Image from "next/image";
import Link from "next/link";
import { Anton, Shrikhand, Source_Serif_4 } from "next/font/google";
import { FOTO_GRUPO, COORDENACAO, VOLUNTARIES, type Pessoa } from "@/content/equipe";
import { Reveal } from "@/components/reveal";
import { Stickers } from "@/components/stickers";
import { Words } from "@/components/words";

// fontes do bilhete recortado (as mesmas do título do Início)
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const shri = Shrikhand({ variable: "--font-shrikhand", subsets: ["latin"], weight: "400" });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], weight: "800" });

const GIRO = [-2.4, 2, -1.6, 2.4, -2, 1.6];

function Recorte({ texto }: { texto: string }) {
  return (
    <span className="eq-ransom" aria-hidden="true">
      {[...texto.toUpperCase()].map((ch, i) => <span key={i} className={`L L${(i * 5 + texto.length) % 6}`}>{ch}</span>)}
    </span>
  );
}

function Papel({ p, i }: { p: Pessoa; i: number }) {
  const papel = p.funcao ?? p.frente;
  return (
    <li className="eq-papel" style={{ "--r": `${GIRO[i % GIRO.length]}deg` } as React.CSSProperties}>
      <span className="eq-fita" aria-hidden="true" />
      <span className="eq-papel-foto">
        <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 600px) 86vw, (max-width: 960px) 44vw, 380px" />
      </span>
      <Recorte texto={p.nome.split(" ")[0]} />
      <h3 className="eq-nome">{p.nome}</h3>
      {papel ? <p className="eq-tarja">{papel}</p> : null}
      {p.aConfirmar ? <span className="eq-confirmar">{papel ? "a confirmar" : "frente a confirmar"}</span> : null}
      {p.instagram ? (
        <a className="eq-ig" href={`https://www.instagram.com/${p.instagram}/`} target="_blank" rel="noopener noreferrer">
          @{p.instagram} <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </li>
  );
}

export function Equipe() {
  return (
    <div className={`eq ${anton.variable} ${shri.variable} ${serif.variable}`}>
      <section className="qshero scene eq-hero">
        <div className="in qs-in">
          <div className="qs-copy">
            <span className="eyebrow">Equipe</span>
            <h1 className="qs-title">
              <span className="qs-t1"><Words text="Uma Frente," /></span>{" "}
              <span className="qs-t2"><Words text="muitas mãos." start={2} /></span>
            </h1>
            <p className="lead">
              Quem coordena e quem soma no Coletivo Travestigênere Frente Trans de Londrina: {COORDENACAO.length} pessoas
              na coordenação e {VOLUNTARIES.length} voluntáries.
            </p>
          </div>
          <figure className="eq-grupo">
            <span className="eq-fita" aria-hidden="true" />
            <Image src={FOTO_GRUPO} alt="Integrantes da Frente Trans Londrina reunidos numa foto de grupo" width={759} height={603} sizes="(min-width: 960px) 560px, 86vw" priority />
            <Stickers />
          </figure>
          <nav className="qsnav" aria-label="Nesta página">
            <span className="kick">Nesta página</span>
            <a href="#eq-coord">Coordenação</a>
            <a href="#eq-voluntaries">Voluntáries</a>
            <a href="#eq-somar">Como somar</a>
          </nav>
        </div>
      </section>

      {/* um bloco escuro só: o manifesto e a ficha desembocam na coordenação, sem vão entre os dois */}
      <section className="mf scene eq-escuro" aria-labelledby="eq-mf-h">
        <div className="in mf-in">
          <h2 id="eq-mf-h" className="mf-h">Quem faz</h2>
          <Reveal>
            <p className="mf-say">Por trás de cada ação, tem <span>gente.</span></p>
          </Reveal>
        </div>
        <div className="mf-ribbon" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="in mf-in">
          <Reveal as="dl" className="mf-ficha" delay={120}>
            <div><dt>Coordenação</dt><dd>{COORDENACAO.length} pessoas</dd></div>
            <div><dt>Voluntáries</dt><dd>{VOLUNTARIES.length} pessoas</dd></div>
            <div><dt>Desde</dt><dd>Janeiro de 2021</dd></div>
          </Reveal>
        </div>
      </section>
      <section className="eq-cp" id="eq-coord" aria-labelledby="eq-cp-h">
        <div className="in">
          <div className="eq-cab">
            <span className="eyebrow">Coordenação</span>
            <h2 id="eq-cp-h">Quem puxa a <span className="eq-marca">fila.</span></h2>
          </div>
          <ul className="eq-lista eq-lista-3">
            {COORDENACAO.map((p, i) => <Papel key={p.slug} p={p} i={i} />)}
          </ul>
        </div>
      </section>

      <section className="eq-vol" id="eq-voluntaries" aria-labelledby="eq-vol-h">
        <div className="in">
          <div className="eq-cab">
            <span className="eyebrow">Voluntáries</span>
            <h2 id="eq-vol-h">E quem chega <span className="eq-marca">junto.</span></h2>
          </div>
          <ul className="eq-lista eq-lista-4">
            {VOLUNTARIES.map((p, i) => <Papel key={p.slug} p={p} i={i + 1} />)}
            <li className="eq-papel eq-convite" id="eq-somar" style={{ "--r": "1.6deg" } as React.CSSProperties}>
              <span className="eq-fita" aria-hidden="true" />
              <p className="eq-convite-t">Tem lugar na faixa.</p>
              <p>A Frente se faz com quem chega. Fale com a gente pelos canais oficiais.</p>
              <Link className="eq-cta" href="/contatos">Quero somar <span aria-hidden="true">→</span></Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
