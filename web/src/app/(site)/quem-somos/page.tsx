import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Stickers } from "@/components/stickers";
import { Words } from "@/components/words";
import { AREAS, ASSENTOS, FUNDACAO, PARCEIROS, VEICULOS } from "@/content/home";

export const metadata: Metadata = {
  title: "Quem somos",
  description: "Coletivo Tranvestigênere Frente Trans de Londrina, fundado em janeiro de 2021.",
};

const FATOS = [
  { r: "Fundação", v: "Janeiro de 2021" },
  { r: "Território", v: "Londrina e região, Paraná" },
  { r: "Atuação", v: "Saúde, educação, cultura e participação política" },
  { r: "Público", v: "Pessoas trans, travestis, transmasculinas e não binárias" },
  { r: "Formato", v: "Projetos próprios e em parceria com instituições públicas, universidades, sociedade civil, profissionais, empresas e agentes culturais" },
];

export default function QuemSomos() {
  return (
    <>
      <section className="qshero">
        <div className="in qs-in">
          <div className="qs-copy">
            <span className="eyebrow">Quem somos</span>
            <h1 className="qs-title">
              <span className="qs-t1"><Words text="Uma entidade," /></span>{" "}
              <span className="qs-t2"><Words text="muitas ações." start={2} /></span>
            </h1>
            <p className="lead">
              Coletivo Tranvestigênere Frente Trans de Londrina, fundado em janeiro de 2021. Atua a partir das demandas
              da população trans de Londrina e região.
            </p>
          </div>
          <div className="qs-seal">
            <span className="qs-disc">
              <Image
                src="/logo-frente-trans-sem-fundo.png"
                alt="Logo da Frente Trans Londrina: símbolo trans com um punho fechado ao centro"
                width={500}
                height={391}
                sizes="(min-width: 960px) 520px, 70vw"
                priority
              />
            </span>
            <Stickers />
          </div>
          <nav className="qsnav" aria-label="Nesta página">
            <span className="kick">Nesta página</span>
            <a href="#qs-resumo">Em poucas palavras</a>
            <a href="#qs-origem">Onde nasceu</a>
            <a href="#qs-fazemos">O que fazemos</a>
            <a href="#qs-reconhecimento">Reconhecimento</a>
          </nav>
        </div>
      </section>

      <section className="sec" id="qs-resumo">
        <div className="in summary">
          <Reveal>
            <h2 className="statement">
              Desenvolvemos <span className="mk">projetos próprios e em parceria</span>, fundamentados nas demandas da
              população que representamos.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <dl className="facts-dl">
              {FATOS.map((f) => (
                <div key={f.r}><dt>{f.r}</dt><dd>{f.v}</dd></div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="bsec sky" id="qs-origem">
        <div className="in origin2">
          <Reveal className="otext">
            <span className="kick">01 · Onde nasceu</span>
            <h2 className="giant">De onde viemos.</h2>
            <p className="sub">
              {FUNDACAO.texto}, em Londrina, a partir das demandas da população trans da cidade e da região.
            </p>
            <Link className="textlink" href="/historia">Ver a trajetória ano a ano →</Link>
          </Reveal>
          <Reveal className="bigyear" delay={120}><span aria-hidden="true">{FUNDACAO.ano}</span></Reveal>
        </div>
      </section>

      <section className="sec" id="qs-fazemos">
        <div className="in">
          <Reveal className="sechead">
            <span className="kick">02 · O que fazemos</span>
            <h2 className="giant">Quatro frentes, <span className="wv">com nome e fonte</span>.</h2>
          </Reveal>
          <div className="idx">
            {AREAS.map((a, i) => (
              <Reveal key={a.titulo} delay={i * 70}>
                <Link className="irow" href={a.href} style={{ "--c": i % 2 ? "var(--pink)" : "var(--blue)" } as React.CSSProperties}>
                  <span className="n" aria-hidden="true">0{i + 1}</span>
                  <span className="rt">
                    <span className="kick">{a.area}</span>
                    <h3>{a.titulo}</h3>
                    <span className="rp">{a.resultado}</span>
                  </span>
                  <span className="go" aria-hidden="true">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bsec blue" id="qs-reconhecimento">
        <div className="in">
          <Reveal className="sechead">
            <span className="kick">03 · Reconhecimento</span>
            <h2 className="giant">Onde a Frente tem assento.</h2>
            <p className="sub">Participação formal em políticas públicas, com fonte oficial para conferir.</p>
          </Reveal>
          <div className="seats">
            {ASSENTOS.map((s, i) => (
              <Reveal as="article" key={s.nome} delay={i * 100} className="seat">
                <span className="tagk">{s.esfera}</span>
                <h3>{s.nome}</h3>
                <p>{s.detalhe}</p>
                <a className="src" href={s.fonte.url} target="_blank" rel="noopener noreferrer">
                  Fonte oficial: {s.fonte.label} <span aria-hidden="true">↗</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <Reveal className="sechead">
            <span className="kick">Com quem trabalhamos</span>
            <h2 className="giant">Parcerias e interlocução.</h2>
          </Reveal>
        </div>
        <div className="partners" aria-label="Instituições parceiras e interlocutoras">
          {PARCEIROS.map((p) => <span key={p}>{p}</span>)}
        </div>
        <div className="outlets" aria-hidden="true">
          <div className="row">{[...VEICULOS, ...VEICULOS].map((v, i) => <span key={i}>{v}</span>)}</div>
        </div>
        <div className="in" style={{ marginTop: 22 }}>
          <Link className="textlink" href="/links#midia">Ver o acervo de registros na imprensa →</Link>
        </div>
      </section>

      <section className="sec">
        <div className="in twocol">
          <div style={{ display: "grid", gap: 16 }}>
            <span className="kick">Continue</span>
            <h2 className="giant">Quer saber mais?</h2>
          </div>
          <div className="join">
            <Link className="pillbig" href="/historia">Nossa trajetória <span aria-hidden="true">→</span></Link>
            <Link className="pillbig alt" href="/projetos">Projetos <span aria-hidden="true">→</span></Link>
            <Link className="pillbig alt" href="/equipe">Equipe <span aria-hidden="true">→</span></Link>
            <Link className="pillbig alt" href="/contatos">Contatos <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
