// Envia uma avaliação direto para a API REST do Supabase da Frente.
// A chave publicável é pública por desenho; quem protege os dados é a RLS (a tabela só aceita INSERT).
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const configurado = Boolean(URL && KEY);

export type Voto = "gostei" | "ajustes" | "nao";
export type Avaliacao = { pagina: string; voto: Voto; comentario?: string; nome?: string };

export async function enviar(a: Avaliacao) {
  const r = await fetch(`${URL}/rest/v1/avaliacoes`, {
    method: "POST",
    headers: { apikey: KEY!, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ pagina: a.pagina, voto: a.voto, comentario: a.comentario || null, nome: a.nome || null }),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
}
