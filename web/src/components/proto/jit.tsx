import { Fragment, type CSSProperties } from "react";

// Texto em stop-motion: cada letra treme em passos, como papel recortado animado quadro a quadro.
export function Jit({ text, className }: { text: string; className?: string }) {
  const palavras = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {palavras.map((p, wi) => (
        <Fragment key={wi}>
          <span className="jw" aria-hidden="true">
            {[...p].map((c, i) => <i key={i} style={{ "--d": `${(((wi * 7 + i * 3) % 10) / 10).toFixed(1)}s` } as CSSProperties}>{c}</i>)}
          </span>
          {wi < palavras.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
