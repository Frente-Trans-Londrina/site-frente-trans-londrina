"use client";
// Botão que copia o e-mail. O aviso vai por aria-live e volta ao normal depois de 2,5 s.
import { useState } from "react";

export function CopiarEmail({ email }: { email: string }) {
  const [ok, setOk] = useState(false);
  const copia = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setOk(true);
      setTimeout(() => setOk(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button type="button" className="ct-btn ct-btn-main" onClick={copia}>
      <span aria-live="polite">{ok ? "E-mail copiado" : "Copiar e-mail"}</span>
    </button>
  );
}
