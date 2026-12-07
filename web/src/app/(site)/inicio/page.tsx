import Link from "next/link";
import { FlagCanvas } from "@/components/flag-canvas";
import { FlagMarquee } from "@/components/flag-marquee";
import { PageFx } from "@/components/page-fx";
import { Reveal } from "@/components/reveal";
import { Stickers } from "@/components/stickers";
import { Words } from "@/components/words";
import { ASSENTOS, NUMEROS } from "@/content/home";

// Mesma sequência do protótipo aprovado: herói da bandeira, faixa de frases, manifesto com palavras
// que levam às páginas, bandeiras da comunidade e chamada final. O resto vive em Quem somos.
const FAIXA = ["Saúde", "Educação", "Cultura", "Participação política", "Londrina e região", "Desde 2021"];
const PROJETOS = NUMEROS.find((n) => n.rotulo === "projetos em andamento")?.valor ?? 0;

export default function Inicio() {
  return (
    <>
      <section className="phero big stripes">
        <FlagCanvas />
        <Stickers />
        <div className="in hero-in">
          <span className="eyebrow">Frente Trans de Londrina · Londrina, Paraná</span>
          <h1><Words text="Londrina também é trans." /></h1>
          <p className="lead">
            Organização de pessoas trans, travestis, transmasculinas e não binárias que atua em saúde, educação,
            cultura e participação política desde 2021.
          </p>
          <div className="cta">
            <Link className="btn main" href="/projetos">Conhecer os projetos</Link>
            <Link className="btn ghost" href="/quem-somos">Quem somos</Link>
          </div>
        </div>
      </section>

      <div className="band" aria-hidden="true">
        <div className="row">{[...FAIXA, ...FAIXA].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>

      <section className="mani">
        <div className="in">
          <p className="manip">
            Desde 2021, a Frente atua em <Link href="/projetos#vagalumes">saúde</Link>,{" "}
            <Link href="/projetos#incidencia">educação</Link>, <Link href="/projetos#travessias">cultura</Link> e{" "}
            <Link href="/quem-somos#qs-reconhecimento">participação política</Link>. São {PROJETOS} projetos em
            andamento e {ASSENTOS.length} assentos em conselhos. <Link href="/quem-somos">Conheça quem somos.</Link>
          </p>
        </div>
      </section>

      <section className="flagsec" aria-labelledby="flh">
        <div className="in">
          <Reveal className="head">
            <span className="eyebrow">Comunidade</span>
            <h2 id="flh">Bandeiras que caminham juntas</h2>
            <p>Cada identidade tem a sua. A Frente caminha com todas.</p>
          </Reveal>
        </div>
        <FlagMarquee />
      </section>

      <div className="cband">
        <PageFx kind="coracoes" />
        <div className="in">
          <Reveal className="sechead center">
            <h2>Vem conversar com a Frente.</h2>
            <p className="sub">Para propor uma parceria, pedir uma entrevista ou participar das atividades.</p>
          </Reveal>
          <div className="cta">
            <Link className="btn grad" href="/contatos">Falar com a Frente</Link>
            <Link className="btn ghost" href="/projetos">Ver os projetos</Link>
          </div>
        </div>
      </div>
    </>
  );
}
