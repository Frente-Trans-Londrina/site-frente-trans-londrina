import Image from "next/image";
import Link from "next/link";
import { Jit } from "./jit";
import "./cartaz.css";

type P = { cls: string; href: string; tag: string; linhas: string[]; pe: string; rea?: boolean };
const CARTAZES: P[] = [
  { cls: "p1", href: "/projetos#jornada", tag: "23 mar → 8 abr · 2026", linhas: ["Jornada", "pela visibilidade", "trans"], pe: "Oficinas, cultura ballroom e Transassembleia sobre cotas na UEL", rea: true },
  { cls: "p4", href: "/projetos#incidencia", tag: "UEL · 2025→26", linhas: ["Cotas trans na UEL"], pe: "Carta pública, Grupo de Trabalho da Reitoria e discussão no conselho" },
  { cls: "p3", href: "/projetos#trava", tag: "Londrina · 2022", linhas: ["Mostra de arte", "TRAVA"], pe: "Curtas produzidos e protagonizados por pessoas trans e travestis", rea: true },
  { cls: "p5", href: "/historia", tag: "Sáb. 26 set · 2026", linhas: ["Oficinas", "gratuitas"], pe: "Poesia, expressão corporal e currículo" },
  { cls: "p2", href: "/historia", tag: "Janeiro · 2026", linhas: ["Marcha trans pelo bem viver"], pe: "Londrina ocupada em defesa de direitos e contra a transfobia" },
  { cls: "p7", href: "/historia", tag: "Jan. · 2025", linhas: ["Cine Diversidade", "Indianara"], pe: "Documentário exibido em parceria com a Frente" },
];
const NAV = [["Quem somos", "/quem-somos"], ["História", "/historia"], ["Equipe", "/equipe"], ["Projetos", "/projetos"], ["Links", "/links"], ["Contatos", "/contatos"]];
const FITA = "★ desde janeiro de 2021 ★ Londrina, Paraná ★ pessoas trans, travestis, transmasculinas e não binárias ★ saúde · educação · cultura · participação política ";

export function Cartaz() {
  return (
    <main className="c1">
      <header className="top">
        <Link href="/inicio" className="tag-brand">♥ Frente Trans</Link>
        <nav className="stickers" aria-label="Principal">{NAV.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</nav>
      </header>

      <div className="wall">
        {CARTAZES.map((c, i) => (
          <Link key={c.cls} href={c.href} className={`pz ${c.cls}`} style={{ animationDelay: `${i * 0.1}s` }}>
            <span className="tg">{c.tag}</span>
            <span className="ti">{c.linhas.map((l) => <Jit key={l} text={l} className="ln" />)}</span>
            <span className="pe">{c.pe}</span>
            {c.rea ? <span className="rea">Realização · Frente Trans de Londrina</span> : null}
          </Link>
        ))}
        <Link href="/quem-somos" className="pz p6" style={{ animationDelay: ".7s" }} aria-label="Quem somos">
          <span className="tp t1" aria-hidden="true" /><span className="tp t2" aria-hidden="true" />
          <Image src="/logo-frente-trans.png" alt="Logo da Frente Trans Londrina: símbolo trans com um punho fechado ao centro" width={500} height={391} priority />
        </Link>
      </div>

      <div className="fita" aria-hidden="true"><div className="run"><span>{FITA}</span><span>{FITA}</span><span>{FITA}</span></div></div>
      <h1 className="mark"><Jit text="Frente Trans de Londrina" /></h1>
    </main>
  );
}
