import type { ReactNode } from "react";

// *palavra* vira itálico serifado.
export function Rich({ text }: { text: string }): ReactNode {
  return text.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : p));
}

// Título com cada letra em máscara, para a revelação em cascata (só CSS, definida por --i).
export function Letters({ text }: { text: string }) {
  const words: { w: string; em: boolean }[] = [];
  text.split(/(\*[^*]+\*)/).forEach((seg) => {
    const em = seg.startsWith("*");
    (em ? seg.slice(1, -1) : seg).split(/\s+/).filter(Boolean).forEach((w) => words.push({ w, em }));
  });
  let n = 0;
  return (
    <>
      <span className="sr-only">{text.replace(/\*/g, "")}</span>
      <span aria-hidden="true">
        {words.map(({ w, em }, wi) => (
          <span key={wi} className={`wd${em ? " em" : ""}`}>
            {Array.from(w).map((c, ci) => (
              <span key={ci} className="ch"><span style={{ ["--i" as string]: n++ }}>{c}</span></span>
            ))}
            {" "}
          </span>
        ))}
      </span>
    </>
  );
}
