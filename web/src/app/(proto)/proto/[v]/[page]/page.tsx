import { notFound } from "next/navigation";
import { Chrome, Foot } from "@/components/proto/chrome";
import { PAGES, SLUGS } from "@/components/proto/data";
import { Dawn } from "@/components/proto/dawn";
import { Rosette } from "@/components/proto/rosette";
import { Hero, Sections } from "@/components/proto/sections";

export const instant = false;

export function generateStaticParams() {
  return ["a", "b"].flatMap((v) => SLUGS.map((page) => ({ v, page })));
}

export default async function ProtoRoute({ params }: { params: Promise<{ v: string; page: string }> }) {
  const { v, page } = await params;
  const data = PAGES[page];
  if (!data || (v !== "a" && v !== "b")) notFound();
  const hero = data.sections.find((s) => s.kind === "hero")!;
  const rest = data.sections.filter((s) => s.kind !== "hero");
  return (
    <div className={`px v${v}`}>
      {v === "b" && <Dawn />}
      <Chrome v={v} page={page} />
      <main id="conteudo">
        <Hero s={hero as Extract<typeof hero, { kind: "hero" }>} v={v}>{v === "a" ? <Rosette /> : <div className="ruler" aria-hidden="true" />}</Hero>
        <Sections sections={rest} v={v} />
      </main>
      <Foot v={v} />
    </div>
  );
}
