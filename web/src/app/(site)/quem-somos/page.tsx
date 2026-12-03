import type { Metadata } from "next";
import Link from "next/link";
import { PageFx } from "@/components/page-fx";
import { Reveal } from "@/components/reveal";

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
      <section className="phero stripes">
        <PageFx kind="cromo" />
        <div className="in hero-in">
          <span className="eyebrow">Quem somos</span>
          <h1 className="h1-long">Coletivo Tranvestigênere Frente Trans de Londrina.</h1>
          <p className="lead">Fundado em janeiro de 2021, atua a partir das demandas da população trans de Londrina e região.</p>
        </div>
      </section>

      <section className="sec">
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

      <section className="sec">
        <div className="in twocol">
          <div style={{ display: "grid", gap: 16 }}>
            <span className="kick">Continue lendo</span>
            <h2>Trajetória, projetos e equipe.</h2>
          </div>
          <div className="join">
            <Link className="pillbig" href="/historia">Nossa trajetória <span aria-hidden="true">→</span></Link>
            <Link className="pillbig alt" href="/projetos">Projetos <span aria-hidden="true">→</span></Link>
            <Link className="pillbig alt" href="/equipe">Equipe <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
