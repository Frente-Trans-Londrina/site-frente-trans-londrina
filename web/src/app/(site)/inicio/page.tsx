import Link from "next/link";
import { CountUp } from "@/components/count-up";
import { FlagCanvas } from "@/components/flag-canvas";
import { FlagMarquee } from "@/components/flag-marquee";
import { Reveal } from "@/components/reveal";
import { AREAS, ASSENTOS, DESTAQUES_IMPRENSA, NUMEROS, PARCEIROS, VEICULOS } from "@/content/home";

// Estrutura pensada para a leitura de 6 segundos: quem somos e onde atuamos (herói),
// prova em números, resultado por área, reconhecimento institucional, imprensa e contato.
export default function Inicio() {
  return (
    <>
      <section className="phero big stripes">
        <FlagCanvas />
        <div className="in hero-in">
          <span className="eyebrow">Coletivo Tranvestigênere · Londrina, Paraná · desde janeiro de 2021</span>
          <h1>Frente Trans de Londrina</h1>
          <p className="hero-lead">
            Organização de pessoas trans, travestis, transmasculinas e não binárias que atua em{" "}
            <b>saúde</b>, <b>educação</b>, <b>cultura</b> e <b>participação política</b>, em Londrina e região.
          </p>
          <div className="cta">
            <Link className="btn main" href="/projetos">Conhecer os projetos</Link>
            <Link className="btn ghost" href="/links">Ver a trajetória</Link>
            <Link className="btn ghost" href="/contatos">Falar com a Frente</Link>
          </div>
          <span className="hand hero-hand" aria-hidden="true">Londrina também é trans ♥</span>
        </div>
      </section>

      <section className="statband" aria-label="A Frente em números">
        <div className="in stats">
          {NUMEROS.map((n, i) => (
            <Reveal key={n.rotulo} delay={i * 90} className="stat">
              <b className="num">{n.valor > 1000 ? n.valor : <CountUp to={n.valor} />}</b>
              <span className="lab">{n.rotulo}</span>
              <span className="det">{n.detalhe}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec" id="atuacao">
        <div className="in">
          <Reveal className="sechead">
            <span className="kick">Atuação</span>
            <h2>O que a Frente entrega, por área.</h2>
            <p className="sub">Quatro frentes permanentes, cada uma com projeto, parceria ou instância formal por trás.</p>
          </Reveal>
          <div className="areas">
            {AREAS.map((a, i) => (
              <Reveal as="article" key={a.titulo} delay={i * 80} className="area">
                <span className="kick">{a.area}</span>
                <h3>{a.titulo}</h3>
                <p>{a.resultado}</p>
                <Link className="more" href={a.href}>Ver o projeto <span aria-hidden="true">→</span></Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bsec blue" id="reconhecimento">
        <div className="in">
          <Reveal className="sechead">
            <span className="kick">Reconhecimento institucional</span>
            <h2>Onde a Frente tem assento.</h2>
            <p className="sub">Participação formal na construção de políticas públicas, com fonte oficial para conferir.</p>
          </Reveal>
          <div className="seats">
            {ASSENTOS.map((s, i) => (
              <Reveal as="article" key={s.nome} delay={i * 100} className="seat">
                <span className="tagk">{s.esfera}</span>
                <h3>{s.nome}</h3>
                <p>{s.detalhe}</p>
                <a className="src" href={s.fonte.url} target="_blank" rel="noopener noreferrer">
                  Fonte oficial: {s.fonte.label} <span aria-hidden="true">↗</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="parcerias">
        <div className="in">
          <Reveal className="sechead">
            <span className="kick">Parcerias e interlocução</span>
            <h2>Com quem a Frente trabalha.</h2>
          </Reveal>
        </div>
        <div className="partners" aria-label="Instituições parceiras e interlocutoras">
          {PARCEIROS.map((p) => <span key={p}>{p}</span>)}
        </div>
      </section>

      <section className="sec" id="imprensa">
        <div className="in">
          <Reveal className="sechead">
            <span className="kick">Na imprensa</span>
            <h2>Cobertura recente.</h2>
          </Reveal>
          <ul className="acervo">
            {DESTAQUES_IMPRENSA.map((it, i) => (
              <Reveal as="li" key={it.url} delay={i * 80}>
                <a href={it.url} target="_blank" rel="noopener noreferrer">
                  <span className="meta"><b>{it.source}</b> · {it.date}</span>
                  <span className="ttl">{it.title}</span>
                  {it.note ? <span className="note-l">{it.note}</span> : null}
                </a>
              </Reveal>
            ))}
          </ul>
          <Link className="textlink" href="/links#midia">Ver todo o acervo de registros →</Link>
        </div>
        <div className="outlets" aria-hidden="true">
          <div className="row">{[...VEICULOS, ...VEICULOS].map((v, i) => <span key={i}>{v}</span>)}</div>
        </div>
      </section>

      <section className="flagsec" aria-label="Bandeiras da comunidade">
        <FlagMarquee />
      </section>

      <div className="cband">
        <div className="in">
          <Reveal className="sechead center">
            <h2>Parcerias, imprensa e participação.</h2>
            <p className="sub">Para propor uma parceria institucional, pedir uma entrevista ou participar das atividades, fale com a Frente.</p>
          </Reveal>
          <Link className="btn main" href="/contatos">Ir para contatos</Link>
        </div>
      </div>
    </>
  );
}
