import Link from "next/link";
import { AREAS } from "@/content/home";
import { comSigla } from "@/components/sigla";
import { FaixasPresas } from "@/components/faixas-presas";

// "O que fazemos": as quatro frentes são as faixas da bandeira, empilhadas e abertas pela rolagem.
const CORES = [
  { bg: "#5bcefa", fg: "#14172b" },
  { bg: "#f5a9b8", fg: "#14172b" },
  { bg: "#ffffff", fg: "#14172b" },
  { bg: "var(--ink)", fg: "#fde4ea" },
];

export function Frentes() {
  return (
    <FaixasPresas
      id="qs-fazemos"
      titulo="O que fazemos"
      faixas={AREAS.map((a, i) => ({
        chave: a.area,
        nome: a.area,
        peek: a.titulo,
        ...CORES[i],
        corpo: (
          <>
            <p className="fx-title">{a.titulo}</p>
            <p className="fx-res">{comSigla(a.resultado)}</p>
            <Link className="fx-go" href={a.href}>Ver o projeto <span aria-hidden="true">→</span></Link>
          </>
        ),
      }))}
    />
  );
}
