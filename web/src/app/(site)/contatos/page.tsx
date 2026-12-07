import type { Metadata } from "next";
import { PageFx } from "@/components/page-fx";
import { CANAIS } from "@/content/links";
import { Words } from "@/components/words";

export const metadata: Metadata = {
  title: "Contatos",
  description: "Canais oficiais da Frente Trans de Londrina para parcerias, imprensa e participação.",
};

export default function Contatos() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="aurora" />
        <div className="in hero-in">
          <span className="eyebrow">Contatos</span>
          <h1><Words text="Contatos." /></h1>
          <p className="lead">Canais oficiais para parcerias institucionais, imprensa e participação nas atividades.</p>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <span className="kick">Canais oficiais</span>
          <div className="gcards">
            {CANAIS.map((c, i) => (
              <a key={c.url} className={`bub${i % 2 ? " b" : ""} bublink`} href={c.url} target="_blank" rel="noopener noreferrer">
                <h3>{c.name}</h3>
                <p>{c.note}</p>
                <span className="go">Abrir <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
          <p className="sub">Londrina, Paraná.</p>
        </div>
      </section>
    </>
  );
}
