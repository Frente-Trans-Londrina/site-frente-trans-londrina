import { PageFx } from "@/components/page-fx";
import type { Metadata } from "next";
import Link from "next/link";
import { Phi } from "@/components/placeholders";

export const metadata: Metadata = { title: "Contatos" };

export default function Contatos() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="aurora" />
        <div className="in hero-in">
          <span className="eyebrow">Contatos</span>
          <h1>Fale com a gente.</h1>
          <p className="lead">Dúvidas, parcerias ou vontade de participar: é por aqui.</p>
        </div>
      </section>

      <section className="sec">
        <div className="in twocol">
          <div className="refs" style={{ maxWidth: "none" }}>
            <div className="lrow"><span>E-mail</span><Phi>a inserir</Phi></div>
            <div className="lrow"><span>Rede social</span><Phi>a inserir</Phi></div>
            <div className="lrow"><span>Cidade</span><span>Londrina, Paraná</span></div>
          </div>
          <div className="join">
            <span className="hand">prefere conversar?</span>
            <Link className="pillbig" href="/links">Ver os grupos <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
