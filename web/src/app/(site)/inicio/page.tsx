// PROTÓTIPO em evolução: Início "Cinco faixas" (D), com paletas alternáveis por ?paleta=A|B|C.
// As variantes anteriores estão na branch proto/inicio-variantes.
import { VarianteD } from "@/components/proto-inicio/cinco-faixas";
import { PaletaSwitcher } from "@/components/proto-inicio/paleta-switcher";
import "@/components/proto-inicio/proto-inicio.css";

// Lê ?paleta= em tempo de requisição (o projeto usa prerender por padrão).
export const instant = false;

export default async function Inicio({ searchParams }: PageProps<"/inicio">) {
  const p = (await searchParams).paleta;
  const paleta = typeof p === "string" && ["A", "B", "C"].includes(p) ? p : "A";
  return (
    <>
      <VarianteD paleta={paleta} />
      <PaletaSwitcher atual={paleta} />
    </>
  );
}
