"use client";

// PROTÓTIPO: cabeçalho, alternância de conceito (← →), tema claro/escuro e rodapé.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { HeartLogo } from "../heart-logo";
import { LABELS, SLUGS } from "./data";

const CONCEPTS = [{ v: "a", name: "A · Documento" }, { v: "b", name: "B · Amanhecer" }] as const;

export function Chrome({ v, page }: { v: string; page: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const read = () => {
      const t = document.documentElement.dataset.theme;
      setTheme(t === "dark" || t === "light" ? t : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    };
    read();
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if ((e.target as HTMLElement).closest("input,textarea,select,[contenteditable]")) return;
      router.push(`/proto/${v === "a" ? "b" : "a"}/${page}`);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [v, page, router]);

  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ftl-theme", next); } catch {}
    setTheme(next);
    dispatchEvent(new Event("ftl-theme"));
  };

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className={`hd${open ? " open" : ""}${scrolled ? " on" : ""}`}>
        <Link className="hd-brand" href={`/proto/${v}/inicio`} aria-label="Frente Trans Londrina, início">
          <HeartLogo id="hc-proto" />
          <span>Frente Trans<small>Londrina</small></span>
        </Link>
        <nav className="hd-nav" id="nav" aria-label="Principal">
          {SLUGS.map((s) => (
            <Link key={s} href={`/proto/${v}/${s}`} aria-current={s === page ? "page" : undefined} onClick={() => setOpen(false)}>{LABELS[s]}</Link>
          ))}
        </nav>
        <button className="hd-btn" type="button" onClick={flip} aria-label={theme === "dark" ? "Usar tema claro" : "Usar tema escuro"} title="Tema">
          {theme === "dark" ? "☀" : "☾"}
        </button>
        <button className="hd-btn hd-burger" type="button" aria-expanded={open} aria-controls="nav" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen((o) => !o)}>
          {open ? "×" : "≡"}
        </button>
      </header>
      <div className="pbar" role="group" aria-label="Alternar protótipo">
        {CONCEPTS.map((c) => (
          <Link key={c.v} href={`/proto/${c.v}/${page}`} aria-current={c.v === v ? "true" : undefined}>{c.name}</Link>
        ))}
        <small>← →</small>
      </div>
    </>
  );
}

export function Foot({ v }: { v: string }) {
  return (
    <footer className="ft">
      <div className="ft-in">
        <p className="ft-big">Londrina também é <em>trans</em>.</p>
        <nav aria-label="Rodapé">
          {SLUGS.map((s) => <Link key={s} href={`/proto/${v}/${s}`}>{LABELS[s]}</Link>)}
        </nav>
        <p className="ft-fine">Coletivo Tranvestigênere Frente Trans de Londrina · protótipo de movimento, não publicado.</p>
      </div>
    </footer>
  );
}
