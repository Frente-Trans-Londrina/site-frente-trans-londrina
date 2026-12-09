"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HeartLogo } from "./heart-logo";
import { NAV } from "./site-nav";
import { SeletorCores } from "./seletor-cores";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [rota, setRota] = useState(pathname);
  const burger = useRef<HTMLButtonElement>(null);

  // Fecha o menu ao trocar de rota (ajuste de estado no render, sem efeito em cascata) e trava a rolagem do fundo
  // enquanto ele cobre a tela.
  if (rota !== pathname) {
    setRota(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  // Esc fecha o menu e devolve o foco ao botão que o abriu.
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`top${open ? " menu-open" : ""}`}>
      <div className="in">
        <Link className="brand" href="/inicio" aria-label="Frente Trans Londrina, página inicial">
          <HeartLogo id="hc-top" />
        </Link>
        <button
          ref={burger}
          className="burger"
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
        </button>
        <nav className="nav" id="nav" aria-label="Principal">
          {NAV.map((n, i) => (
            <Link key={n.href} href={n.href} style={{ "--i": i } as CSSProperties} aria-current={pathname === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <SeletorCores className="cores-menu" />
        </nav>
      </div>
      <TabBar pathname={pathname} open={open} onMenu={() => setOpen((o) => !o)} />
    </header>
  );
}

// Ícones de traço, como no protótipo: uma barra no rodapé, ao alcance do polegar, no celular.
const ICONS: Record<string, string> = {
  "/inicio": "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  "/quem-somos": "M12 21s-7.5-4.6-9.5-9.2C1.2 8.2 3.3 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.7 0 5.8 3.7 4.5 7.3C19.5 16.4 12 21 12 21z",
  "/historia": "M2 6c5 3.2 15 3.2 20 0M6 7.9V15h5V8.6M14 8.6V15h5V7.9",
  "/projetos": "M4 5h16v14H4zM4 10h16M9 5v14",
  "/noticias": "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  "/contatos": "M4 6h16v12H4zM4 7l8 6 8-6",
};
// Só as páginas concluídas ficam na barra; as demais seguem no menu completo.
const TABS = [
  { href: "/inicio", label: "Início" },
  { href: "/quem-somos", label: "Quem somos" },
  { href: "/historia", label: "História" },
];

function TabBar({ pathname, open, onMenu }: { pathname: string; open: boolean; onMenu: () => void }) {
  return (
    <nav className={`tabbar${open ? " hide" : ""}`} aria-label="Atalhos">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} aria-current={pathname === t.href ? "page" : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[t.href]} /></svg>
          <span>{t.label}</span>
        </Link>
      ))}
      <button type="button" onClick={onMenu} aria-label="Abrir menu completo">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        <span>Menu</span>
      </button>
    </nav>
  );
}
