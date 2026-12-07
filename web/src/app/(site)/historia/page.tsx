import type { Metadata } from "next";
import { PageFx } from "@/components/page-fx";
import { Reveal } from "@/components/reveal";
import { MARCOS } from "@/content/historia";
import { comSigla } from "@/components/sigla";
import { Words } from "@/components/words";

export const metadata: Metadata = {
  title: "História",
  description: "A trajetória da Frente Trans de Londrina de 2021 a 2026, com fontes públicas.",
};

export default function Historia() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="pulso" />
        <div className="in hero-in">
          <span className="eyebrow">História</span>
          <h1><Words text="Nossa trajetória, de 2021 a 2026." /></h1>
          <p className="lead">Marcos da atuação da Frente, cada um com a fonte pública para conferir.</p>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <ol className="timeline">
            {MARCOS.map((m, i) => {
              const novoAno = i === 0 || MARCOS[i - 1].ano !== m.ano;
              return (
                <Reveal as="li" key={m.titulo} className={`marco${novoAno ? " first" : ""}`}>
                  <span className="ano" aria-hidden={!novoAno}>{novoAno ? m.ano : ""}</span>
                  <div className="body">
                    <span className="meta">{m.quando ? `${m.quando} de ${m.ano}`.replace(/ de \d{4} de \d{4}/, ` de ${m.ano}`) : m.ano}</span>
                    <h3>{m.titulo}</h3>
                    {m.texto ? <p>{comSigla(m.texto)}</p> : null}
                    {m.fonte ? (
                      <a className="src" href={m.fonte.url} target="_blank" rel="noopener noreferrer">
                        Fonte: {m.fonte.label} <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
