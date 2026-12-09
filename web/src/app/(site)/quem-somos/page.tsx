import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FechoGuarda } from "@/components/fecho-guarda";
import { Frentes } from "@/components/frentes";
import { Reveal } from "@/components/reveal";
import { comSigla } from "@/components/sigla";
import { Stickers } from "@/components/stickers";
import { Words } from "@/components/words";
import { ASSENTOS, PARCEIROS, VEICULOS } from "@/content/home";
import { CANAIS } from "@/content/links";

export const metadata: Metadata = {
  title: "Quem somos",
  description: "Coletivo Travestigênere Frente Trans de Londrina, fundado em janeiro de 2021.",
};

const INSTAGRAM = CANAIS.find((c) => c.url.includes("instagram.com"))?.url ?? "https://www.instagram.com/frentetranslondrina/";

export default function QuemSomos() {
  return (
    <>
      <section className="qshero scene">
        <div className="in qs-in">
          <div className="qs-copy">
            <span className="eyebrow">Quem somos</span>
            <h1 className="qs-title">
              <span className="qs-t1"><Words text="Uma entidade," /></span>{" "}
              <span className="qs-t2"><Words text="muitas ações." start={2} /></span>
            </h1>
            <p className="lead">
              Coletivo Travestigênere Frente Trans de Londrina, fundado em janeiro de 2021. Atua a partir das demandas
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
            <a href="#qs-porque">Por que existimos</a>
            <a href="#qs-fazemos">O que fazemos</a>
            <a href="#qs-reconhecimento">Onde temos voz</a>
            <a href="#qs-rede">Parcerias</a>
            <a href="#qs-caminhos">Como participar</a>
          </nav>
        </div>
      </section>

      {/* Por que existimos: uma frase e uma ficha para ler num relance */}
      <span id="qs-porque" className="anchor" />
      <section className="mf scene" aria-labelledby="mf-h">
        <div className="in mf-in">
          <h2 id="mf-h" className="mf-h">Por que existimos</h2>
          <Reveal>
            <p className="mf-say">Das demandas da população trans nascem os <span>projetos.</span></p>
          </Reveal>
        </div>
        <div className="mf-ribbon" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="in mf-in">
          <Reveal as="dl" className="mf-ficha" delay={120}>
            <div><dt>Desde</dt><dd>Janeiro de 2021</dd></div>
            <div><dt>Onde</dt><dd>Londrina e região</dd></div>
            <div><dt>Quem</dt><dd>Pessoas trans, travestis, transmasculinas e não binárias</dd></div>
          </Reveal>
          <Link className="mf-link" href="/historia">Ver a trajetória ano a ano <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <Frentes />

      {/* Da cidade ao estado: os assentos como uma escala que cresce, com fonte oficial */}
      <span id="qs-reconhecimento" className="anchor" />
      <section className="qv scene" aria-labelledby="qv-h">
        <div className="in">
          <Reveal className="qv-head">
            <h2 id="qv-h">Da cidade ao estado.</h2>
            <p>Onde a Frente tem assento e voz nas decisões públicas, com fonte oficial para conferir.</p>
          </Reveal>
          <ol className="qv-route">
            {ASSENTOS.map((a, i) => (
              <Reveal as="li" key={a.nome} delay={i * 120} className="qv-stop">
                <p className="qv-place" aria-hidden="true">{a.esfera === "Municipal" ? "Londrina" : "Paraná"}</p>
                <div className="qv-info">
                  <p className="qv-tag">{a.esfera}</p>
                  <h3>{comSigla(a.nome)}</h3>
                  <p>{a.detalhe}</p>
                  <a href={a.fonte.url} target="_blank" rel="noopener noreferrer">
                    Fonte oficial: {a.fonte.label} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Quem caminha junto: os parceiros como um mural de etiquetas, a imprensa como faixa */}
      <span id="qs-rede" className="anchor" />
      <section className="qr scene" aria-labelledby="qr-h">
        <div className="in">
          <Reveal className="qr-head">
            <h2 id="qr-h">Quem caminha junto.</h2>
            <p>Instituições com projeto, edital ou cooperação documentados junto da Frente.</p>
          </Reveal>
          <ul className="qr-list" aria-label="Parceiros e interlocutores">
            {PARCEIROS.map((p, i) => <li key={p} style={{ "--k": i } as React.CSSProperties}>{p}</li>)}
          </ul>
        </div>
        <div className="qr-press">
          <p className="in qr-press-h">Saiu na imprensa</p>
          <div className="outlets" aria-hidden="true">
            <div className="row">{[...VEICULOS, ...VEICULOS].map((v, i) => <span key={i}>{v}</span>)}</div>
          </div>
          <div className="in">
            <Link className="textlink" href="/noticias#publicacoes">Ver as publicações da imprensa e de fontes oficiais →</Link>
          </div>
        </div>
      </section>

      {/* Fecho: dois caminhos, cada um com a sua ação */}
      <span id="qs-caminhos" className="anchor" />
      <section id="qs-fecho" className="qc scene" aria-labelledby="qc-h">
        <FechoGuarda alvo="qs-fecho" />
        <h2 id="qc-h" className="sr-only">Como participar</h2>
        <div className="qc-side qc-com">
          <p className="qc-who">Sou da comunidade</p>
          <h3>Precisa de apoio?</h3>
          <p>O Projeto Vagalumes garante atendimento psicológico em condições acessíveis. E é pelo Instagram que a Frente compartilha suas ações.</p>
          <div className="qc-acts">
            <Link className="pillbig" href="/projetos#vagalumes">Conhecer o Vagalumes <span aria-hidden="true">→</span></Link>
            <a className="pillbig alt" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Seguir no Instagram <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="qc-side qc-ins">
          <p className="qc-who">Represento uma instituição</p>
          <h3>Vamos construir juntos?</h3>
          <p>A Frente desenvolve projetos com instituições públicas, universidades, sociedade civil, profissionais, empresas e agentes culturais.</p>
          <div className="qc-acts">
            <Link className="pillbig inv" href="/contatos">Falar com a Frente <span aria-hidden="true">→</span></Link>
            <Link className="pillbig ghost" href="/projetos">Ver os projetos <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
