// PROTÓTIPO: variantes do Início com "credenciais monumentais" (?v=A|B|C|D). A versão anterior está no commit 15eb411.
import { ProtoSwitcher } from "@/components/proto-inicio/switcher";
import { VarianteD } from "@/components/proto-inicio/cinco-faixas";
import { VarianteA, VarianteB, VarianteC } from "@/components/proto-inicio/variantes";
import "@/components/proto-inicio/proto-inicio.css";

// Lê ?v= em tempo de requisição (o projeto usa prerender por padrão).
export const instant = false;

export default async function Inicio({ searchParams }: PageProps<"/inicio">) {
  const v = (await searchParams).v;
  const atual = typeof v === "string" && ["A", "B", "C", "D"].includes(v) ? v : "D";
  return (
    <>
      {atual === "A" && <VarianteA />}
      {atual === "B" && <VarianteB />}
      {atual === "C" && <VarianteC />}
      {atual === "D" && <VarianteD />}
      <ProtoSwitcher atual={atual} />
    </>
  );
}
