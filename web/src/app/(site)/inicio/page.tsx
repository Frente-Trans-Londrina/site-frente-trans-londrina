import Link from "next/link";
import { FlagCanvas } from "@/components/flag-canvas";
import { FlagMarquee } from "@/components/flag-marquee";

const BAND = ["Projetos e parcerias", "Trabalho em Londrina", "Grupos para conversar", "Caminhos para começar", "Quem somos"];

export default function Home() {
  return (
    <>
      {/* O degradê é o fundo de reserva: aparece no primeiro paint e sem WebGL. */}
      <section className="phero big stripes">
        <FlagCanvas />
        <div className="in hero-in">
          <span className="eyebrow">Londrina · Paraná</span>
          <h1>Londrina também é trans.</h1>
          <p className="lead">
            Projetos, parcerias e caminhos práticos para pessoas trans em Londrina: onde ir, com quem
            conversar, que oportunidades existem.
          </p>
          <div className="cta">
            <Link className="btn main" href="/links">Por onde começar</Link>
            <Link className="btn ghost" href="/projetos">Ver projetos</Link>
          </div>
        </div>
      </section>

      <div className="band" aria-hidden="true">
        <div className="row">{[...BAND, ...BAND].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>

      <section className="sec">
        <div className="in">
          <p className="manip">
            Aqui você encontra <Link href="/projetos">projetos e parcerias</Link> da frente,{" "}
            <Link href="/historia">a nossa história</Link>, <Link href="/links">links</Link> para quem está
            começando e <Link href="/equipe">a equipe</Link> que faz tudo acontecer. Sem glossário: só o que
            ajuda a dar o próximo passo.
          </p>
        </div>
      </section>

      <section className="flagsec" aria-labelledby="flh">
        <div className="in head">
          <span className="eyebrow">Comunidade</span>
          <h2 id="flh">Bandeiras que caminham juntas</h2>
          <p>Cada identidade tem a sua. A frente caminha com todas.</p>
        </div>
        <FlagMarquee />
      </section>

      <div className="cband">
        <div className="in">
          <h2>Ninguém precisa chegar sem apoio.</h2>
          <p>Comece pelos links ou fale com a gente para conversar.</p>
          <Link className="btn grad" href="/contatos">Falar com a frente</Link>
        </div>
      </div>
    </>
  );
}
