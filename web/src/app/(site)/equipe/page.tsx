import { PageFx } from "@/components/page-fx";
import type { Metadata } from "next";
import Link from "next/link";
import { Note } from "@/components/placeholders";

export const metadata: Metadata = { title: "Equipe" };

const PESSOAS = [
  { c: "#5bcefa", r: "50%" },
  { c: "#f5a9b8", r: "50% 50% 8% 50%" },
  { c: "#14172b", r: "30%" },
  { c: "#fff", r: "50% 8% 50% 50%" },
  { c: "#f5a9b8", r: "50%" },
];

export default function Equipe() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="coracoes" />
        <div className="in hero-in">
          <span className="eyebrow">Equipe</span>
          <h1>Pessoas, <span className="wv">não logotipos</span>.</h1>
          <p className="lead">Quem faz a Frente Trans acontecer em Londrina.</p>
        </div>
      </section>

      <section className="sec">
        <div className="in twocol">
          <div style={{ display: "grid", gap: 22, justifyItems: "start" }}>
            <span className="kick">Quem faz a frente</span>
            <div className="crowd" aria-hidden="true">
              {PESSOAS.map((p, i) => <i key={i} style={{ "--c": p.c, borderRadius: p.r } as React.CSSProperties} />)}
            </div>
            <Note tag="Exemplo" tilt={1.6}>Espaço para fotos e nomes de quem quiser aparecer.</Note>
          </div>
          <div className="join">
            <span className="hand">quer fazer parte?</span>
            <Link className="pillbig" href="/links">Entrar em um grupo <span aria-hidden="true">→</span></Link>
            <Link className="pillbig alt" href="/projetos">Conhecer os projetos <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
