"use client";

import { useEffect, useRef, useState } from "react";
import { isStill, MOTION_EVENT } from "@/lib/motion";

// Faixas da bandeira empilhadas numa seção presa: a rolagem (vertical e nativa, sem mudar a velocidade)
// abre uma faixa de cada vez. Com o movimento pausado (botão do site ou "reduzir movimento"), todas
// ficam abertas, em lista. Usada em "O que fazemos" (Quem somos) e na coordenação (Equipe).
export type Faixa = {
  chave: string;
  nome: string;
  peek: string; // o que aparece na faixa fechada, à direita
  corpo: React.ReactNode; // o que aparece quando ela abre
  bg: string;
  fg: string;
};

export function FaixasPresas({ id, titulo, faixas, className }: { id: string; titulo: string; faixas: Faixa[]; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [ativa, setAtiva] = useState(0);
  const [parado, setParado] = useState(false);
  const n = faixas.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      setParado(isStill());
      const r = el.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -r.top / range)) : 0;
      setAtiva(Math.min(n - 1, Math.floor(p * n)));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener(MOTION_EVENT, schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener(MOTION_EVENT, schedule);
    };
  }, [n]);

  const abrir = (i: number) => {
    const el = ref.current;
    if (!el) return;
    if (isStill()) {
      document.getElementById(`${id}-${i}`)?.scrollIntoView({ block: "start" });
      return;
    }
    // Leva a rolagem ao meio do trecho da faixa i.
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (range * (i + 0.5)) / n, behavior: "smooth" });
  };

  return (
    <section ref={ref} className={`fx ${className ?? ""}`} id={id} aria-labelledby={`${id}-h`} style={{ "--n": n } as React.CSSProperties}>
      <div className="fx-pin">
        <header className="fx-top">
          <h2 id={`${id}-h`}>{titulo}</h2>
          {!parado ? (
            <p className="fx-dica" aria-hidden="true">
              {ativa < n - 1 ? "Role para abrir a próxima" : "Siga rolando"} <span>↓</span>
            </p>
          ) : null}
          <ol className="fx-prog" aria-hidden="true">
            {faixas.map((f, i) => (
              <li key={f.chave} data-on={parado || i <= ativa || undefined} style={{ "--c": f.bg } as React.CSSProperties} />
            ))}
          </ol>
        </header>
        <div className="fx-bands">
          {faixas.map((f, i) => {
            const aberta = parado || ativa === i;
            return (
              <article
                key={f.chave}
                id={`${id}-${i}`}
                className="fx-band"
                data-on={aberta || undefined}
                style={{ "--bg": f.bg, "--fg": f.fg } as React.CSSProperties}
              >
                <h3 className="fx-name">
                  <button type="button" aria-expanded={aberta} aria-controls={`${id}-${i}-txt`} onClick={() => abrir(i)}>
                    {f.nome}
                  </button>
                </h3>
                <p className="fx-peek" aria-hidden="true">{f.peek}</p>
                <div className="fx-body" id={`${id}-${i}-txt`}>{f.corpo}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
