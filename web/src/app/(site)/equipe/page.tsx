import type { Metadata } from "next";
import Link from "next/link";
import { PageFx } from "@/components/page-fx";
import { Words } from "@/components/words";

export const metadata: Metadata = { title: "Equipe" };

export default function Equipe() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="coracoes" />
        <div className="in hero-in">
          <span className="eyebrow">Equipe</span>
          <h1><Words text="Equipe." /></h1>
          <p className="lead">As pessoas que conduzem a Frente Trans de Londrina e seus projetos.</p>
        </div>
      </section>

      <section className="sec">
        <div className="in twocol">
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
            <span className="kick">Apresentação da equipe</span>
            <h2>Nomes e funções, com autorização de cada pessoa.</h2>
            <p className="sub">
              A página será publicada com as pessoas que confirmarem nome, função e foto. Enquanto isso, a atuação
              da Frente está documentada em <Link className="textlink" href="/historia">Nossa trajetória</Link> e em{" "}
              <Link className="textlink" href="/projetos">Projetos</Link>.
            </p>
          </div>
          <div className="join">
            <span className="hand">quer participar?</span>
            <Link className="pillbig" href="/contatos">Falar com a Frente <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
