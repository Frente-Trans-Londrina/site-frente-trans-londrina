"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { CANAIS } from "@/content/links";
import { ED_NAV } from "./nav";

const FITA = "★ desde janeiro de 2021 ★ Londrina, Paraná ★ pessoas trans, travestis, transmasculinas e não binárias ★ saúde · educação · cultura · participação política ";

export function EdHeader() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { menu.current?.removeAttribute("open"); }, [path]);
  const cur = (h: string) => (h === path ? ("page" as const) : undefined);
  return (
    <header className="ed-top">
      <Link href="/ed" className="ed-brand">♥ Frente Trans</Link>
      <details ref={menu} className="ed-menu">
        <summary>Sumário</summary>
        <nav className="ed-panel" aria-label="Principal">
          <Link href="/ed" className="ed-panel-capa" aria-current={cur("/ed")}>Capa · Início</Link>
          <ol>{ED_NAV.slice(1).map((n) => <li key={n.href}><Link href={n.href} aria-current={cur(n.href)}>{n.label}</Link></li>)}</ol>
        </nav>
      </details>
      <nav className="ed-nav" aria-label="Principal">
        {ED_NAV.map((n) => <Link key={n.href} href={n.href} aria-current={cur(n.href)}>{n.label}</Link>)}
      </nav>
    </header>
  );
}

// Virada de página: a mesma saída no fim de toda seção interna, na ordem do sumário.
export function EdVirar() {
  const path = usePathname();
  const i = ED_NAV.findIndex((n) => n.href === path);
  if (i <= 0) return null;
  const ant = ED_NAV[i - 1];
  const prox = ED_NAV[i + 1] ?? { href: "/ed", label: "Voltar à capa" };
  return (
    <nav className="ed-virar" aria-label="Seções vizinhas">
      <div className="ed-in ed-virar-in">
        <Link href={prox.href} className="ed-virar-prox">
          <span className="ed-virar-r">{ED_NAV[i + 1] ? "Próxima seção" : "Fim da edição"}</span>
          <span className="ed-virar-t">{prox.label} <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square"><path d="M3 12h17M13 5l7 7-7 7" /></svg></span></span>
        </Link>
        <Link href={ant.href} className="ed-virar-ant"><span aria-hidden="true">←</span> {ant.label}</Link>
      </div>
    </nav>
  );
}

export function EdFooter() {
  return (
    <footer className="ed-foot">
      <div className="ed-fita" aria-hidden="true"><div className="ed-run"><span>{FITA}</span><span>{FITA}</span><span>{FITA}</span></div></div>
      <div className="ed-in ed-foot-in">
        <p className="ed-foot-name">Frente Trans<br />de Londrina</p>
        <ul>
          {ED_NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
        </ul>
        <p className="ed-foot-note">Coletivo Tranvestigênere, fundado em janeiro de 2021.<br />Londrina, Paraná.<br /><a href={CANAIS[0].url} target="_blank" rel="noopener noreferrer">Instagram ↗</a></p>
      </div>
    </footer>
  );
}
