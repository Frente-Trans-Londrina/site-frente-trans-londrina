// Equipe, montada com a linguagem das outras páginas:
//   herói rosa como o de Quem somos ("Uma Frente, / muitas mãos."), foto do grupo colada com fita e adesivos;
//   manifesto escuro com a fita da bandeira e a ficha (mesmo bloco de "Por que existimos");
//   coordenação nas faixas presas do "O que fazemos" (uma listra por pessoa, abrindo com a rolagem);
//   voluntáries em papéis com fita sobre o quadriculado creme, e o cartão "Tem lugar na faixa".
// Conteúdo em src/content/equipe.ts (documento da Úrsula, 07/12/2026); fotos no Vercel Blob, em cor.
import Image from "next/image";
import Link from "next/link";
import { FOTO_GRUPO, COORDENACAO, VOLUNTARIES, type Pessoa } from "@/content/equipe";
import { FaixasPresas, type Faixa } from "@/components/faixas-presas";
import { Reveal } from "@/components/reveal";
import { Stickers } from "@/components/stickers";
import { Words } from "@/components/words";

// as listras da bandeira, na ordem, e o vinho fechando (como no "O que fazemos")
const CORES = [
  { bg: "#5bcefa", fg: "#14172b" },
  { bg: "#f5a9b8", fg: "#14172b" },
  { bg: "#ffffff", fg: "#14172b" },
  { bg: "#f5a9b8", fg: "#14172b" },
  { bg: "#5bcefa", fg: "#14172b" },
  { bg: "#412126", fg: "#fde4ea" },
];
const GIRO = [-3, 2.5, -2, 3, -2.5, 2];

function Instagram({ u, className = "eq-ig" }: { u?: string; className?: string }) {
  return u ? (
    <a className={className} href={`https://www.instagram.com/${u}/`} target="_blank" rel="noopener noreferrer">
      @{u} <span aria-hidden="true">↗</span>
    </a>
  ) : null;
}

function faixa(p: Pessoa, i: number): Faixa {
  return {
    chave: p.slug,
    nome: p.nome,
    peek: p.funcao ?? "",
    ...CORES[i % CORES.length],
    corpo: (
      <div className="eq-fx">
        <figure className="eq-fx-foto" style={{ "--r": `${GIRO[i % GIRO.length]}deg` } as React.CSSProperties}>
          <span className="eq-fita" aria-hidden="true" />
          <span className="eq-fx-img">
            <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 860px) 120px, 260px" />
          </span>
        </figure>
        <div className="eq-fx-txt">
          {p.funcao ? <p className="fx-title">{p.funcao}</p> : null}
          <Instagram u={p.instagram} className="fx-go" />
        </div>
      </div>
    ),
  };
}

export function Equipe() {
  return (
    <>
      <section className="qshero scene eq-hero">
        <div className="in qs-in">
          <div className="qs-copy">
            <span className="eyebrow">Equipe</span>
            <h1 className="qs-title">
              <span className="qs-t1"><Words text="Uma Frente," /></span>{" "}
              <span className="qs-t2"><Words text="muitas mãos." start={2} /></span>
            </h1>
            <p className="lead">
              Quem coordena e quem soma no Coletivo Travestigênere Frente Trans de Londrina: {COORDENACAO.length} pessoas
              na coordenação e {VOLUNTARIES.length} voluntáries.
            </p>
          </div>
          <figure className="eq-grupo">
            <span className="eq-fita" aria-hidden="true" />
            <Image src={FOTO_GRUPO} alt="Integrantes da Frente Trans Londrina reunidos numa foto de grupo" width={759} height={603} sizes="(min-width: 960px) 560px, 86vw" priority />
            <Stickers />
          </figure>
          <nav className="qsnav" aria-label="Nesta página">
            <span className="kick">Nesta página</span>
            <a href="#eq-coord">Coordenação</a>
            <a href="#eq-voluntaries">Voluntáries</a>
            <a href="#eq-somar">Como somar</a>
          </nav>
        </div>
      </section>

      <section className="mf scene" aria-labelledby="eq-mf-h">
        <div className="in mf-in">
          <h2 id="eq-mf-h" className="mf-h">Quem faz</h2>
          <Reveal>
            <p className="mf-say">Por trás de cada ação, tem <span>gente.</span></p>
          </Reveal>
        </div>
        <div className="mf-ribbon" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="in mf-in">
          <Reveal as="dl" className="mf-ficha" delay={120}>
            <div><dt>Coordenação</dt><dd>{COORDENACAO.length} pessoas</dd></div>
            <div><dt>Voluntáries</dt><dd>{VOLUNTARIES.length} pessoas</dd></div>
            <div><dt>Desde</dt><dd>Janeiro de 2021</dd></div>
          </Reveal>
          <a className="mf-link" href="#eq-coord">Conhecer a coordenação <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <FaixasPresas id="eq-coord" titulo="Coordenação" faixas={COORDENACAO.map(faixa)} className="eq-faixas" />

      <section className="eq-vol" id="eq-voluntaries" aria-labelledby="eq-vol-h">
        <div className="in">
          <div className="eq-vol-cab">
            <span className="eyebrow">Voluntáries</span>
            <h2 id="eq-vol-h">E quem chega <span className="eq-marca">junto.</span></h2>
          </div>
          <ul className="eq-papeis">
            {VOLUNTARIES.map((p, i) => (
              <li key={p.slug} className="eq-papel" style={{ "--r": `${GIRO[(i + 1) % GIRO.length] * 0.7}deg` } as React.CSSProperties}>
                <span className="eq-fita" aria-hidden="true" />
                <span className="eq-papel-foto">
                  <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 760px) 80vw, 300px" />
                </span>
                <h3>{p.nome}</h3>
                <Instagram u={p.instagram} />
              </li>
            ))}
            <li className="eq-papel eq-convite" id="eq-somar" style={{ "--r": "1.6deg" } as React.CSSProperties}>
              <span className="eq-fita" aria-hidden="true" />
              <p className="eq-convite-t">Tem lugar na faixa.</p>
              <p>A Frente se faz com quem chega. Fale com a gente pelos canais oficiais.</p>
              <Link className="eq-cta" href="/contatos">Quero somar <span aria-hidden="true">→</span></Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
