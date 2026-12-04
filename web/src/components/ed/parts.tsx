import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Jit } from "../proto/jit";

/*
 * Cabeçalho único de seção. A estrutura (título, lead, linha de fontes, faixa da bandeira)
 * é a mesma em todas as páginas internas; só a voz do título muda:
 * - "padrao": miolo rigoroso (Quem somos, História, Equipe, Projetos);
 * - "cartaz": o mesmo título com stop-motion (Links, o acervo);
 * - "zine": letras recortadas, reservadas a capa e contracapa (Contatos).
 */
type Voz = "padrao" | "cartaz" | "zine";

function Recorte({ titulo }: { titulo: string }) {
  let i = 0;
  return (
    <>
      {titulo.split(" ").map((w, wi) => (
        <span key={wi} className="ed-w" aria-hidden="true">
          {w.split("").map((c) => <span key={i} className={`ed-L ed-L${i++ % 6}`}>{c}</span>)}
        </span>
      ))}
    </>
  );
}

export type Tema = "creme" | "azulc" | "rosac" | "rosa" | "azul" | "vinho";

/* Primeiro quadro de cada página: cor, título, lead e uma "arte" própria à direita.
 * Todas compartilham a família (tipografia, paleta do Luca, faixa da bandeira na base),
 * mas cada uma tem a sua composição. */
export function HeadSecao({ titulo, lead, fontes, voz = "padrao", tema = "creme", arte }: { titulo: string; lead?: ReactNode; fontes?: string; voz?: Voz; tema?: Tema; arte?: ReactNode }) {
  return (
    <header className={`ed-hero ed-hero-${tema} ed-head ed-head-${voz}`}>
      <div className="ed-in ed-hero-in">
        <div className="ed-head-txt">
          <h1 aria-label={voz === "padrao" ? undefined : titulo}>
            {voz === "zine" ? <Recorte titulo={titulo} /> : voz === "cartaz" ? <Jit text={titulo} /> : titulo}
          </h1>
          {lead ? <p className="ed-lead">{lead}</p> : null}
          {fontes ? <p className="ed-fontes">{fontes}</p> : null}
        </div>
        {arte}
      </div>
      <div className="ed-flagfull" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    </header>
  );
}

/* Logo em cartão com fita adesiva (Quem somos). */
export function LogoLateral() {
  return (
    <figure className="ed-head-fig">
      <span className="ed-tp t1" aria-hidden="true" /><span className="ed-tp t2" aria-hidden="true" />
      <Image src="/logo-frente-trans.png" alt="Logo da Frente Trans Londrina: símbolo trans com um punho fechado ao centro" width={500} height={391} priority />
      <figcaption className="ed-sticker">desde janeiro de 2021</figcaption>
    </figure>
  );
}

/* Espaço reservado para foto real. Some quando houver imagem; a legenda e o crédito entram junto. */
export function FotoVaga({ rotulo }: { rotulo: string }) {
  return (
    <figure className="ed-foto">
      <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
        <path d="M6 15h9l3-5h12l3 5h9v23H6z" /><circle cx="24" cy="26" r="7" />
      </svg>
      <figcaption><b>Espaço para foto</b><span>{rotulo}</span></figcaption>
    </figure>
  );
}

/* Bandeira trans em grande: cinco faixas, a do meio carrega a frase. */
export function BandeiraGrande({ children }: { children: ReactNode }) {
  return (
    <section className="ed-bandeira" aria-label="Bandeira trans">
      <div className="ed-bd">
        <i /><i /><i><span>{children}</span></i><i /><i />
      </div>
    </section>
  );
}

export function Voltar({ para, children }: { para: string; children: ReactNode }) {
  return <Link href={para} className="ed-pill">{children} <span aria-hidden="true">→</span></Link>;
}

export const dominio = (u: string) => new URL(u).hostname.replace(/^www\./, "");
