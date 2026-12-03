import { PageFx } from "@/components/page-fx";
import type { Metadata } from "next";
import Link from "next/link";
import { Note } from "@/components/placeholders";

export const metadata: Metadata = { title: "Quem somos" };

export default function QuemSomos() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="cromo" />
        <div className="in hero-in">
          <span className="eyebrow">Quem somos</span>
          <h1>Uma entidade, muitas ações.</h1>
          <p className="lead">
            A Frente Trans de Londrina reúne pessoas trans em projetos, parcerias e atividades na cidade.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="in summary">
          <h2 className="statement">
            Somos uma entidade estruturada, com <span className="mk">projetos e parcerias</span> reais.
          </h2>
          <Note tag="A preencher" wide lines={4} tilt={1.4}>
            Texto de apresentação: a frente em um parágrafo.
          </Note>
        </div>
      </section>

      <section className="sec">
        <div className="in twocol">
          <div style={{ display: "grid", gap: 16 }}>
            <span className="kick">Continue lendo</span>
            <h2>De onde viemos e quem faz a frente.</h2>
          </div>
          <div className="join">
            <span className="hand">por onde seguir?</span>
            <Link className="pillbig" href="/historia">Nossa história <span aria-hidden="true">→</span></Link>
            <Link className="pillbig alt" href="/equipe">Conhecer a equipe <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
