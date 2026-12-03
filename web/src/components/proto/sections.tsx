"use client";

// PROTÓTIPO: esqueleto institucional compartilhado pelas duas propostas (hero, seções numeradas, linhas
// ruladas, linha do tempo). O que muda entre A e B é a assinatura visual e o movimento, não a estrutura.
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { CountUp } from "../count-up";
import { Reveal } from "../reveal";
import { Band } from "./rosette";
import type { Link as L, Row, Section } from "./data";
import { Letters, Rich } from "./rich";

const pad = (n: number) => String(n + 1).padStart(2, "0");
const inProto = (v: string, href: string) => (href.startsWith("/") ? `/proto/${v}${href.split("#")[0]}` : href);

function Go({ l, v, className, children }: { l: L; v?: string; className?: string; children?: ReactNode }) {
  const href = v ? inProto(v, l.href) : l.href;
  const inner = children ?? <>{l.label} <span aria-hidden="true">{l.ext ? "↗" : "→"}</span></>;
  return l.ext ? (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <Link className={className} href={href}>{inner}</Link>
  );
}

export function Hero({ s, v, children }: { s: Extract<Section, { kind: "hero" }>; v: string; children?: ReactNode }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{s.kicker}</p>
          <h1 className="h1"><Letters text={s.title} /></h1>
          <p className="lead">{s.lead}</p>
          {s.ctas && (
            <div className="ctas">
              {s.ctas.map((c, i) => <Go key={c.href} l={c} v={v} className={`btn${i === 0 ? " primary" : ""}`} />)}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

function RowItem({ r, i, style }: { r: Row; i: number; style: string }) {
  const link = r.link && <Go l={r.link} className="rgo" />;
  if (style === "timeline") {
    return (
      <Reveal as="li" className="row tl">
        <span className="yr" aria-hidden={!r.year}>{r.year}</span>
        <span className="rm">{r.meta}</span>
        <div className="rb">
          <h3>{r.title}</h3>
          {r.body && <p>{r.body}</p>}
          {r.src && <a className="src" href={r.src.href} target="_blank" rel="noopener noreferrer">{r.src.label} ↗</a>}
        </div>
      </Reveal>
    );
  }
  if (style === "press") {
    return (
      <Reveal as="li" className="row pr">
        <span className="rm">{r.meta}</span>
        <div className="rb"><h3>{r.link ? <Go l={r.link} className="stretch">{r.title}</Go> : r.title}</h3>{r.body && <p>{r.body}</p>}</div>
        <span className="arrow" aria-hidden="true">{r.link?.ext ? "↗" : "→"}</span>
      </Reveal>
    );
  }
  return (
    <Reveal as="li" className="row">
      <span className="ix">{pad(i)}</span>
      <div className="rt">{r.kicker && <span className="rk">{r.kicker}</span>}<h3>{r.title}</h3></div>
      <div className="rb">
        {r.body && <p>{r.body}</p>}
        {r.src && <a className="src" href={r.src.href} target="_blank" rel="noopener noreferrer">{r.src.label} ↗</a>}
      </div>
      {link}
    </Reveal>
  );
}

function Rail({ num, kicker }: { num: string; kicker: string }) {
  return (
    <div className="rail">
      <span className="num">§ {num}</span>
      <span className="kick">{kicker}</span>
      <i className="trail" aria-hidden="true"><b /></i>
    </div>
  );
}

function Body({ s, v }: { s: Section; v: string }) {
  if (s.kind === "stats") {
    return (
      <section className="stats" aria-label={s.label}>
        <div className="wrap">
          <p className="kick">{s.label}</p>
          <dl className="nums">
            {s.items.map((n, i) => (
              <Reveal key={n.rotulo} delay={i * 90} className="stat">
                <dt>{n.rotulo}</dt>
                <dd><b>{n.valor > 1000 ? n.valor : <CountUp to={n.valor} />}</b><span>{n.detalhe}</span></dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    );
  }
  if (s.kind === "cta") {
    return (
      <section className="cta">
        <div className="wrap">
          <Reveal className="cta-in">
            <h2 className="h2"><Rich text={s.title} /></h2>
            <p className="intro">{s.body}</p>
            <Go l={s.link} v={v} className="btn primary" />
          </Reveal>
        </div>
      </section>
    );
  }
  if (s.kind === "hero") return null;
  return (
    <section className="sec" id={s.id}>
      <div className="wrap sec-grid">
        <Rail num={s.num} kicker={s.kicker} />
        <div className="main">
          <Reveal><h2 className={`h2${s.kind === "text" ? " big" : ""}`}><Rich text={s.title} /></h2></Reveal>
          {s.kind === "rows" && (
            <>
              {s.intro && <Reveal delay={80}><p className="intro">{s.intro}</p></Reveal>}
              <ul className={`rows rows-${s.style}`}>{s.rows.map((r, i) => <RowItem key={r.title + i} r={r} i={i} style={s.style} />)}</ul>
              {s.link && <Reveal><Go l={s.link} className="more" /></Reveal>}
            </>
          )}
          {s.kind === "text" && s.body?.map((p) => <Reveal key={p} delay={80}><p className="intro">{p}</p></Reveal>)}
          {s.kind === "facts" && (
            <dl className="facts">
              {s.items.map((f) => <Reveal key={f.k} className="fact"><dt>{f.k}</dt><dd>{f.v}</dd></Reveal>)}
            </dl>
          )}
          {s.kind === "chips" && (
            <Reveal><ul className="credits">{s.chips.map((c) => <li key={c}>{c}</li>)}</ul></Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

const prog = (el: Element, a: number, b: number) => {
  const r = el.getBoundingClientRect();
  const vh = innerHeight;
  return Math.min(1, Math.max(0, (vh * a - r.top) / (r.height + vh * a - vh * b)));
};

export function Sections({ sections, v }: { sections: Section[]; v: string }) {
  const root = useRef<HTMLDivElement>(null);

  // Linha lateral de cada seção se preenche conforme a leitura avança.
  useEffect(() => {
    const secs = Array.from(root.current?.querySelectorAll<HTMLElement>(".sec") ?? []);
    let raf = 0;
    const tick = () => {
      for (const el of secs) el.style.setProperty("--sp", prog(el, 0.8, 0.3).toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="secs" ref={root}>
      {sections.map((s, i) => (
        <div key={i} className="blk">
          {i > 0 && (v === "a" ? <Band /> : <div className="win" aria-hidden="true" />)}
          <Body s={s} v={v} />
        </div>
      ))}
    </div>
  );
}
