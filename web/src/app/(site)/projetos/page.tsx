import { PageFx } from "@/components/page-fx";
import type { Metadata } from "next";
import Link from "next/link";
import { Phi, Skel } from "@/components/placeholders";

export const metadata: Metadata = { title: "Projetos" };

export default function Projetos() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="aurora" />
        <div className="in hero-in">
          <span className="eyebrow">Projetos</span>
          <h1>Projetos e parcerias.</h1>
          <p className="lead">
            O que a frente faz, sozinha e junto com outras organizações, para abrir portas na cidade.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <div className="posters">
            <article className="poster vag">
              <span className="tape" />
              <span className="pk">Projeto</span>
              <h2>Vaga<wbr />lumes</h2>
              <p>Parceria com uma clínica que oferece vagas gratuitas de atendimento psicológico para pessoas trans.</p>
              <div className="ptags"><b>Atendimento psicológico</b><b>Vagas gratuitas</b></div>
              <Phi>como pedir uma vaga: a preencher</Phi>
            </article>
            <article className="poster ex" data-ph="Exemplo" style={{ "--r": "2deg" } as React.CSSProperties}>
              <span className="tape" />
              <span className="pk">Projeto</span>
              <h2>Nome do projeto</h2>
              <p>Descrição curta do projeto, em duas ou três linhas.</p>
              <Skel lines={2} />
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <h2>Com quem a frente <span className="mk">caminha</span>.</h2>
          <div className="stamps">
            <div className="stamp">
              <b>Clínica parceira</b><span>Oferece as vagas do Vagalumes</span><Phi>nome a incluir</Phi>
            </div>
            <div className="stamp">
              <b>Empresa parceira</b>
              <span>Empregabilidade na região de Londrina</span>
              <Phi>nome a confirmar</Phi>
            </div>
          </div>
          <p className="sub">
            A parceria de empregabilidade ainda está em andamento. Vagas e passo a passo entram aqui quando
            forem definidos com a frente. <Link href="/contatos"><b>Fale com a gente →</b></Link>
          </p>
        </div>
      </section>
    </>
  );
}
