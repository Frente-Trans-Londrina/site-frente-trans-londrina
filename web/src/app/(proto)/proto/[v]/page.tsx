import { notFound } from "next/navigation";
import { CONCEITOS, TELAS } from "@/components/proto";

export const instant = false;

export function generateStaticParams() {
  return CONCEITOS.map((c) => ({ v: c.slug }));
}

export default async function Conceito({ params }: PageProps<"/proto/[v]">) {
  const { v } = await params;
  const Tela = TELAS[v];
  if (!Tela) notFound();
  return <Tela />;
}
