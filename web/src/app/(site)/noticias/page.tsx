// Notícias (antes Links; rota /noticias, /links redireciona): os canais da Frente em faixas grandes e, abaixo, tudo o que já saiu sobre ela, por ano, com busca e filtro.
// A versão anterior (Jornal/Arquivo) está no histórico do git e na branch proto/links-variantes. Conteúdo em src/content/links.ts.
import type { Metadata } from "next";
import { Links } from "@/components/links/links";
import "@/components/links/links.css";

export const metadata: Metadata = {
  title: "Notícias",
  description: "Onde encontrar a Frente Trans de Londrina e as reportagens, registros institucionais e pesquisas sobre ela.",
};

export default function LinksPage() {
  return <Links />;
}
