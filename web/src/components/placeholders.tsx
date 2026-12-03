import type { ReactNode } from "react";

// Marcadores do que ainda depende de conteúdo da frente. Ficam visíveis de propósito:
// quem revisa o site vê na hora o que é texto de mostra e o que é definitivo.

export function Phi({ children }: { children: ReactNode }) {
  return <span className="phi">{children}</span>;
}

export function Skel({ lines = 3 }: { lines?: number }) {
  return (
    <div className="skel" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => <i key={i} />)}
    </div>
  );
}

export function Note({
  tag, children, lines = 3, tilt = -1.2, wide = false,
}: { tag: "Exemplo" | "A preencher" | "Entra com o tempo"; children: ReactNode; lines?: number; tilt?: number; wide?: boolean }) {
  return (
    <div className={`note${wide ? " wide" : ""}`} data-ph={tag} style={{ "--r": `${tilt}deg` } as React.CSSProperties}>
      <p>{children}</p>
      <Skel lines={lines} />
    </div>
  );
}
