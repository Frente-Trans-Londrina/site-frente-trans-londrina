"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HeartLogo } from "./heart-logo";
import { NAV } from "./site-nav";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Fecha o menu ao trocar de rota e trava a rolagem do fundo enquanto ele cobre a tela.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`top${open ? " menu-open" : ""}`}>
      <div className="in">
        <Link className="brand" href="/inicio" aria-label="Frente Trans Londrina, página inicial">
          <HeartLogo id="hc-top" />
        </Link>
        <button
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
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
