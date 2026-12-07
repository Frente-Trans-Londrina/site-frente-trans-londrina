import { Fragment, type ReactNode } from "react";

// Marca a sigla LGBT (LGBTI+, LGBTQIAPN+...) com um sublinhado fino nas seis cores do arco-íris.
// A letra continua na cor do texto; só o traço é colorido.
const SIGLA = /(LGBT[A-Z]*\+?)/;

export function comSigla(texto: string): ReactNode {
  const partes = texto.split(SIGLA);
  if (partes.length === 1) return texto;
  return partes.map((p, i) => (i % 2 ? <span key={i} className="lgbt">{p}</span> : <Fragment key={i}>{p}</Fragment>));
}
