import Image from "next/image";
import Link from "next/link";
import { AREAS, ASSENTOS, NUMEROS, PARCEIROS, VEICULOS } from "@/content/home";
import { MIDIA } from "@/content/links";
import { ED_NAV } from "./nav";
import { BandeiraGrande } from "./parts";

const todos = MIDIA.flatMap((g) => g.items);
const manchete = (trecho: string) => {
  const it = todos.find((x) => x.title.includes(trecho));
  if (!it) throw new Error(`Manchete não encontrada: ${trecho}`);
  return it;
};
// Recortes reais de imprensa: título, veículo e data vêm do acervo de Links, sem alteração.
const RECORTES = [
  { cls: "ed-r1", it: manchete("Somos gente"), big: true },
  { cls: "ed-r2", it: manchete("A treta é sobre território") },
  { cls: "ed-r3", it: manchete("O afeto contra a violência") },
  { cls: "ed-r4", it: manchete("Rua de Londrina ganha faixa") },
  { cls: "ed-r5", it: manchete("Mais de 200 entidades") },
];
const LETRAS = "FRENTE TRANS".split("");
const MAIS_IMPRENSA = todos.filter((t) => !RECORTES.some((r) => r.it === t)).slice(0, 6);
const ID_AREA = ["vagalumes", "incidencia", "travessias", "incidencia"];

export function Inicio() {
  return (
    <main id="conteudo">
      <section className="ed-capa" aria-label="Capa">
        <h1 className="ed-masthead" aria-label="Frente Trans de Londrina">
          {LETRAS.map((l, i) => (l === " " ? <br key={i} /> : <span key={i} className={`ed-L ed-L${i % 6}`} style={{ animationDelay: `${i * 0.05}s` }} aria-hidden="true">{l}</span>))}
          <span className="ed-dymo" aria-hidden="true">de Londrina · desde 2021</span>
        </h1>

        {RECORTES.map(({ cls, it, big }, i) => {
          const [titulo, ...resto] = it.title.split(": ");
          return (
            <a key={it.url} href={it.url} target="_blank" rel="noopener noreferrer" className={`ed-rec ${cls}${big ? " big" : ""}`} style={{ animationDelay: `${0.5 + i * 0.12}s` }}>
              <span className="v">{it.source} · {it.date}</span>
              <q>{titulo}</q>
              {resto.length ? <span className="deck">{resto.join(": ")}</span> : null}
            </a>
          );
        })}

        <figure className="ed-logo">
          <span className="ed-tp t1" aria-hidden="true" /><span className="ed-tp t2" aria-hidden="true" />
          <Image src="/logo-frente-trans.png" alt="Logo da Frente Trans Londrina: símbolo trans com um punho fechado ao centro" width={500} height={391} priority />
        </figure>

        <aside className="ed-sumario">
          <p>nesta edição</p>
          <ol>{ED_NAV.slice(1).map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ol>
        </aside>
      </section>

      <BandeiraGrande>Pessoas trans, travestis, transmasculinas e não binárias</BandeiraGrande>

      <section className="ed-sec" aria-labelledby="num">
        <div className="ed-in">
          <h2 id="num" className="ed-h2">Cinco anos de atuação, todos com fonte.</h2>
          <ul className="ed-stamps">
            {NUMEROS.map((n) => (
              <li key={n.rotulo}><b>{n.valor}</b><span>{n.rotulo}</span><small>{n.detalhe}</small></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ed-sec ed-band" aria-labelledby="areas">
        <div className="ed-in">
          <h2 id="areas" className="ed-h2">O que a Frente entrega, por área.</h2>
          <ul className="ed-areas">
            {AREAS.map((a, i) => (
              <li key={a.titulo}>
                <Link href={`/ed/projetos#${ID_AREA[i]}`}>
                  <span className="ed-tag">{a.area}</span>
                  <b>{a.titulo}</b>
                  <span className="t">{a.resultado}</span>
                  <span className="go">Ver o projeto →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ed-sec" aria-labelledby="assentos">
        <div className="ed-in ed-two">
          <h2 id="assentos" className="ed-h2">Onde a Frente tem assento.</h2>
          <ol className="ed-led word">
            {ASSENTOS.map((s) => (
              <li key={s.nome}>
                <a href={s.fonte.url} target="_blank" rel="noopener noreferrer">
                  <span className="n">{s.esfera}</span>
                  <span className="a">{s.nome}</span>
                  <span className="d"><b>Fonte oficial</b><small>{s.fonte.label}</small></span>
                  <span className="go" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ed-sec ed-band" aria-labelledby="imp">
        <div className="ed-in">
          <h2 id="imp" className="ed-h2">Mais recortes da edição.</h2>
          <ul className="ed-strip">
            {MAIS_IMPRENSA.map((it) => (
              <li key={it.url}>
                <a href={it.url} target="_blank" rel="noopener noreferrer"><span className="v">{it.source} · {it.date}</span><q>{it.title.split(": ")[0]}</q></a>
              </li>
            ))}
          </ul>
          <p className="ed-credits"><b>Veículos:</b> {VEICULOS.join(" · ")}</p>
          <Link href="/ed/links" className="ed-pill">Todo o acervo <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="ed-sec" aria-labelledby="parc">
        <div className="ed-in">
          <h2 id="parc" className="ed-h2">Com quem a Frente trabalha.</h2>
          <p className="ed-credits big">{PARCEIROS.join(" · ")}</p>
        </div>
      </section>

      <section className="ed-contra" aria-label="Contracapa">
        <div className="ed-in">
          <p className="ed-hand">quer participar?</p>
          <h2>Fale com a Frente.</h2>
          <Link href="/ed/contatos" className="ed-pill alt">Contatos <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
  );
}
