import Link from "next/link";
import { AREAS } from "@/content/home";
import { comSigla } from "@/components/sigla";

// "O que fazemos": as quatro frentes como faixas da bandeira, todas abertas, em lista.
// (Antes era uma seção presa à rolagem; travava em computadores e celulares mais fracos, crítica do Luca em 08/12.)
const CORES = [
  { bg: "#5bcefa", fg: "#14172b" },
  { bg: "#f5a9b8", fg: "#14172b" },
  { bg: "#ffffff", fg: "#14172b" },
  { bg: "var(--ink)", fg: "#fde4ea" },
];

export function Frentes() {
  return (
    <section className="fx" id="qs-fazemos" aria-labelledby="qs-fazemos-h">
      <h2 id="qs-fazemos-h" className="fx-top">O que fazemos</h2>
      {AREAS.map((a, i) => (
        <article key={a.area} className="fx-band" style={{ "--bg": CORES[i].bg, "--fg": CORES[i].fg } as React.CSSProperties}>
          <h3 className="fx-name">{a.area}</h3>
          <div className="fx-body">
            <p className="fx-title">{a.titulo}</p>
            <p className="fx-res">{comSigla(a.resultado)}</p>
            <Link className="fx-go" href={a.href}>Ver o projeto <span aria-hidden="true">→</span></Link>
          </div>
        </article>
      ))}
    </section>
  );
}
