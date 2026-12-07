"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AREAS } from "@/content/home";
import { comSigla } from "@/components/sigla";
import { isStill, MOTION_EVENT } from "@/lib/motion";

// "O que fazemos": as quatro frentes são as faixas da bandeira, empilhadas. A seção fica presa
// enquanto a rolagem (vertical e nativa, sem mudar a velocidade) abre uma faixa de cada vez.
// Com o movimento pausado (botão do site ou "reduzir movimento"), todas ficam abertas, em lista.
const FAIXAS = [
  { bg: "#5bcefa", fg: "#14172b" },
  { bg: "#f5a9b8", fg: "#14172b" },
  { bg: "#ffffff", fg: "#14172b" },
  { bg: "#412126", fg: "#fde4ea" },
];

export function Frentes() {
  const ref = useRef<HTMLElement>(null);
  const [ativa, setAtiva] = useState(0);
  const [parado, setParado] = useState(false);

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
      setAtiva(Math.min(AREAS.length - 1, Math.floor(p * AREAS.length)));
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
  }, []);

  const abrir = (i: number) => {
    const el = ref.current;
    if (!el) return;
    if (isStill()) {
      document.getElementById(`faixa-${i}`)?.scrollIntoView({ block: "start" });
      return;
    }
    // Leva a rolagem ao meio do trecho da faixa i.
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (range * (i + 0.5)) / AREAS.length, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="fx" id="qs-fazemos" aria-labelledby="fx-h">
      <div className="fx-pin">
        <header className="fx-top">
          <h2 id="fx-h">O que fazemos</h2>
          <ol className="fx-prog" aria-hidden="true">
            {AREAS.map((a, i) => (
              <li key={a.area} data-on={parado || i <= ativa || undefined} style={{ "--c": FAIXAS[i].bg } as React.CSSProperties} />
            ))}
          </ol>
        </header>
        <div className="fx-bands">
          {AREAS.map((a, i) => {
            const aberta = parado || ativa === i;
            return (
              <article
                key={a.area}
                id={`faixa-${i}`}
                className="fx-band"
                data-on={aberta || undefined}
                style={{ "--bg": FAIXAS[i].bg, "--fg": FAIXAS[i].fg } as React.CSSProperties}
              >
                <h3 className="fx-name">
                  <button type="button" aria-expanded={aberta} aria-controls={`faixa-${i}-txt`} onClick={() => abrir(i)}>
                    {a.area}
                  </button>
                </h3>
                <p className="fx-peek" aria-hidden="true">{a.titulo}</p>
                <div className="fx-body" id={`faixa-${i}-txt`}>
                  <p className="fx-title">{a.titulo}</p>
                  <p className="fx-res">{comSigla(a.resultado)}</p>
                  <Link className="fx-go" href={a.href}>
                    Ver o projeto <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
