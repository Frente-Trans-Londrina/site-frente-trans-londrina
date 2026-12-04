"use client";

import { useId, useState } from "react";
import { configurado, enviar, type Voto } from "./enviar";
import "./avaliar.css";

const OPCOES: { v: Voto; t: string }[] = [
  { v: "gostei", t: "Gostei" },
  { v: "ajustes", t: "Gostei, com ajustes" },
  { v: "nao", t: "Não é isso" },
];

export function FormAvaliacao({ pagina, aoEnviar }: { pagina: string; aoEnviar?: () => void }) {
  const id = useId();
  const [voto, setVoto] = useState<Voto | null>(null);
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "erro">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website") || !voto) return; // campo-isca preenchido = robô
    setEstado("enviando");
    try {
      await enviar({ pagina, voto, comentario: String(f.get("comentario") ?? "").trim(), nome: String(f.get("nome") ?? "").trim() });
      setEstado("ok");
      aoEnviar?.();
    } catch {
      setEstado("erro");
    }
  }

  if (estado === "ok") return <p className="av-fb-ok" role="status">Obrigado! Sua avaliação foi registrada.</p>;

  return (
    <form className="av-fb-form" onSubmit={submit}>
      <fieldset>
        <legend>O que você achou?</legend>
        <div className="av-fb-opcoes">
          {OPCOES.map((o) => (
            <label key={o.v} className={voto === o.v ? "on" : ""}>
              <input type="radio" name={`voto-${id}`} value={o.v} checked={voto === o.v} onChange={() => setVoto(o.v)} required />
              <span>{o.t}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="av-fb-campo">Comentário (opcional)
        <textarea name="comentario" rows={3} maxLength={1000} placeholder="O que funciona, o que incomoda, o que mudaria…" />
      </label>
      <label className="av-fb-campo">Seu nome (opcional)
        <input name="nome" maxLength={80} autoComplete="off" />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="av-fb-isca" />
      <button type="submit" className="av-fb-enviar" disabled={!configurado || !voto || estado === "enviando"}>
        {estado === "enviando" ? "Enviando…" : "Enviar avaliação"}
      </button>
      {!configurado ? <p className="av-fb-aviso" role="status">O envio ainda não está configurado neste ambiente.</p> : null}
      {estado === "erro" ? <p className="av-fb-aviso" role="alert">Não foi possível enviar agora. Tente de novo em instantes.</p> : null}
    </form>
  );
}
