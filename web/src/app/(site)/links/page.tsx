import { PageFx } from "@/components/page-fx";
import type { Metadata } from "next";
import { Note, Phi } from "@/components/placeholders";

export const metadata: Metadata = { title: "Links" };

export default function Links() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="gelatina" />
        <div className="in hero-in">
          <span className="eyebrow">Links</span>
          <h1>Onde a galera conversa.</h1>
          <p className="lead">
            Grupos para dialogar sobre coisas, sentimentos e sensações, e indicações para quem está começando.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <div className="gcards">
            <article className="bub">
              <span className="kick">Grupo</span>
              <h2>Frente Trans</h2>
              <p>O grupo geral da frente, para conversar com a galera.</p>
              <span className="lk">Entrar no grupo <Phi>link a inserir</Phi></span>
            </article>
            <article className="bub b">
              <span className="kick">Grupo</span>
              <h2>Transmasculinidades</h2>
              <p>Um espaço para quem vive as transmasculinidades.</p>
              <span className="lk">Entrar no grupo <Phi>link a inserir</Phi></span>
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <span className="kick">Por onde começar</span>
          <h2>Primeiros passos.</h2>
          <p className="sub">
            O primeiro passo mais comum é iniciar o acompanhamento com um psicólogo. Alguns projetos da frente
            oferecem vagas gratuitas de atendimento para pessoas trans.
          </p>
          <Note tag="Entra com o tempo" tilt={-1.2}>
            Fluxo no ambulatório de Londrina: onde ir e em que ordem, para quem busca a hormonização.
          </Note>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <span className="kick">Quero ler mais</span>
          <h2>Quem já explicou bem.</h2>
          <p className="sub">
            Quando um tema já está bem coberto fora daqui, a gente indica a página ou o vídeo em vez de reescrever.
          </p>
          <div className="refs">
            <div className="lrow"><span>Página de referência</span><Phi>link a inserir</Phi></div>
            <div className="lrow"><span>Vídeo explicativo</span><Phi>link a inserir</Phi></div>
          </div>
        </div>
      </section>
    </>
  );
}
