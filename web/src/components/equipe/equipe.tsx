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
import { Anton, Shrikhand, Source_Serif_4 } from "next/font/google";

// PROTÓTIPO: a coordenação tem quatro versões (C, recortes, é a padrão), alternadas por ?v= (barra só fora da produção).
export type Variante = "A" | "B" | "C" | "D";
export const VARIANTES: Record<Variante, string> = { A: "Faixas", B: "Colagem", C: "Recortes", D: "Carimbos" };

// fontes do bilhete recortado (as mesmas do título do Início)
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const shri = Shrikhand({ variable: "--font-shrikhand", subsets: ["latin"], weight: "400" });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], weight: "800" });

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

// B, C e D: a coordenação em papéis com fita, como as voluntáries, cada uma com sua ousadia
function Recorte({ texto }: { texto: string }) {
  return (
    <span className="eq-ransom" aria-hidden="true">
      {[...texto.toUpperCase()].map((ch, i) => <span key={i} className={`L L${(i * 5 + texto.length) % 6}`}>{ch}</span>)}
    </span>
  );
}

function Selo({ texto, n }: { texto: string; n: number }) {
  const id = `eq-arc-${n}`;
  return (
    <svg className="eq-selo" viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id={id} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" /></defs>
      <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <text className="eq-selo-arc"><textPath href={`#${id}`} textLength="470" lengthAdjust="spacing">{`${texto} · Frente Trans · `}</textPath></text>
      <text x="100" y="116" textAnchor="middle" className="eq-selo-n">{String(n).padStart(2, "0")}</text>
    </svg>
  );
}

function CoordPapeis({ v }: { v: Exclude<Variante, "A"> }) {
  return (
    <section className={`eq-cp eq-cp-${v}`} id="eq-coord" aria-labelledby="eq-cp-h">
      <div className="in">
        <div className="eq-vol-cab">
          <span className="eyebrow">Coordenação</span>
          <h2 id="eq-cp-h">Quem puxa a <span className="eq-marca">fila.</span></h2>
        </div>
        <ul className="eq-cp-lista">
          {COORDENACAO.map((p, i) => (
            <li key={p.slug} className="eq-cp-item" style={{ "--r": `${GIRO[i % GIRO.length] * 0.8}deg` } as React.CSSProperties}>
              {v === "B" ? <span className="eq-eco" aria-hidden="true">{p.nome.split(" ")[0]}</span> : null}
              <div className="eq-papel">
                <span className="eq-fita" aria-hidden="true" />
                <span className="eq-papel-foto">
                  <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 760px) 86vw, 400px" />
                </span>
                {v === "C" ? <Recorte texto={p.nome.split(" ")[0]} /> : null}
                <h3 className={v === "C" ? "eq-nome" : undefined}>{p.nome}</h3>
                {p.funcao && v !== "D" ? <p className="eq-tarja">{p.funcao}</p> : null}
                {p.funcao && v === "D" ? <p className="eq-sr">{p.funcao}</p> : null}
                <Instagram u={p.instagram} />
                {v === "D" && p.funcao ? <Selo texto={p.funcao} n={i + 1} /> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Equipe({ v = "C" }: { v?: Variante }) {
  return (
    <div className={`eq ${anton.variable} ${shri.variable} ${serif.variable}`}>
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

      {v === "A" ? <FaixasPresas id="eq-coord" titulo="Coordenação" faixas={COORDENACAO.map(faixa)} className="eq-faixas" /> : <CoordPapeis v={v} />}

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
                <Recorte texto={p.nome.split(" ")[0]} />
                <h3 className="eq-nome">{p.nome}</h3>
                {p.frente ? <p className="eq-tarja">{p.frente}</p> : null}
                {p.aConfirmar ? <span className="eq-confirmar">{p.frente ? "a confirmar" : "frente a confirmar"}</span> : null}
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
    </div>
  );
}
