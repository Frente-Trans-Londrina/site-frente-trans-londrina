import { PageFx } from "@/components/page-fx";
import type { Metadata } from "next";
import Link from "next/link";
import { Note, Phi, Skel } from "@/components/placeholders";

export const metadata: Metadata = { title: "História" };

const ATIVIDADES = [-2, 1.6, -1, 2.2, -1.8];

export default function Historia() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="pulso" />
        <div className="in hero-in">
          <span className="eyebrow">História</span>
          <h1>De onde viemos.</h1>
          <p className="lead">A trajetória da Frente Trans em Londrina e o que já fizemos pela cidade.</p>
        </div>
      </section>

      <section className="bsec blue" style={{ marginTop: 0 }}>
        <div className="in origin">
          <div className="otext">
            <span className="kick">01 · Onde nasceu</span>
            <h2>Como tudo começou.</h2>
            <Note tag="A preencher" wide lines={5} tilt={-1}>
              Como a Frente Trans começou em Londrina: quem estava lá, o que motivou, o primeiro encontro.
            </Note>
          </div>
          <figure className="pola" style={{ "--r": "-4deg" } as React.CSSProperties}>
            <div className="pimg"><b>foto</b></div>
            <figcaption>o começo (exemplo)</figcaption>
          </figure>
        </div>
      </section>

      <section className="sec">
        <div className="in" style={{ gap: 10 }}>
          <span className="kick">02 · O que já fizemos</span>
          <h2>Atividades e <span className="wv">projetos</span>.</h2>
          <span className="hand">arraste para o lado →</span>
        </div>
        <div className="strip" tabIndex={0} role="region" aria-label="Atividades da frente (exemplo)">
          {ATIVIDADES.map((r, i) => (
            <figure className="frame" key={i} style={{ "--r": `${r}deg` } as React.CSSProperties}>
              <div className="pimg"><b>foto</b></div>
              <figcaption>
                <span className="yr"><Phi>ano</Phi></span>
                <b className="ft">Nome da atividade</b>
                <Skel lines={2} />
              </figcaption>
              <span className="ftag">Exemplo</span>
            </figure>
          ))}
        </div>
        <div className="in">
          <p>Os projetos têm página própria: <Link href="/projetos"><b>ver projetos →</b></Link></p>
        </div>
      </section>
    </>
  );
}
