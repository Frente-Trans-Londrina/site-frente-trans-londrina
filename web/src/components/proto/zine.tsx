import Image from "next/image";
import Link from "next/link";
import { MIDIA } from "@/content/links";
import "./zine.css";

const todos = MIDIA.flatMap((g) => g.items);
const manchete = (trecho: string) => {
  const it = todos.find((x) => x.title.includes(trecho));
  if (!it) throw new Error(`Manchete não encontrada: ${trecho}`);
  return it;
};

// Recortes reais de imprensa. Título, veículo e data vêm do acervo de Links, sem alteração.
const RECORTES = [
  { cls: "r1", it: manchete("Somos gente"), grande: true },
  { cls: "r2", it: manchete("A treta é sobre território") },
  { cls: "r3", it: manchete("O afeto contra a violência") },
  { cls: "r4", it: manchete("Rua de Londrina ganha faixa") },
  { cls: "r5", it: manchete("Mais de 200 entidades") },
];

// Cada letra do título é um pedaço de papel diferente, como em bilhete recortado.
const LETRAS = "FRENTE TRANS".split("");

const SUMARIO = [["Quem somos", "/quem-somos"], ["História", "/historia"], ["Equipe", "/equipe"], ["Projetos", "/projetos"], ["Links", "/links"], ["Contatos", "/contatos"]] as const;

export function Zine() {
  return (
    <main className="c3">
      <h1 className="capa" aria-label="Frente Trans de Londrina">
        {LETRAS.map((l, i) => (l === " " ? <br key={i} /> : <span key={i} className={`L L${i % 6}`} style={{ animationDelay: `${i * 0.05}s` }} aria-hidden="true">{l}</span>))}
        <span className="fita" aria-hidden="true">de Londrina · desde 2021</span>
      </h1>

      {RECORTES.map(({ cls, it, grande }, i) => {
        const [titulo, ...resto] = it.title.split(": ");
        return (
          <a key={it.url} href={it.url} target="_blank" rel="noopener noreferrer" className={`rec ${cls}${grande ? " big" : ""}`} style={{ animationDelay: `${0.5 + i * 0.12}s` }}>
            <span className="v">{it.source} · {it.date}</span>
            <q>{titulo}</q>
            {resto.length ? <span className="deck">{resto.join(": ")}</span> : null}
          </a>
        );
      })}

      <figure className="logo">
        <span className="tp t1" aria-hidden="true" /><span className="tp t2" aria-hidden="true" />
        <Image src="/logo-frente-trans.png" alt="Logo da Frente Trans Londrina: símbolo trans com um punho fechado ao centro" width={500} height={391} priority />
      </figure>

      <aside className="sumario">
        <p>nesta edição</p>
        <ol>
          {SUMARIO.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}
        </ol>
      </aside>
      <span className="nota n1" aria-hidden="true">recortes de 2021 a 2026 →</span>
    </main>
  );
}
