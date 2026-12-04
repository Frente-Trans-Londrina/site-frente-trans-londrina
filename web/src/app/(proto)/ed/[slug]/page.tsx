import { notFound } from "next/navigation";
import { PAGINAS } from "@/components/ed";

export const instant = false;

export function generateStaticParams() {
  return Object.keys(PAGINAS).map((slug) => ({ slug }));
}

export default async function Page({ params }: PageProps<"/ed/[slug]">) {
  const { slug } = await params;
  const Tela = PAGINAS[slug];
  if (!Tela) notFound();
  return <Tela />;
}
