// PROTÓTIPO (descartável) · D "Cinco faixas": a página é a bandeira trans lida de cima para baixo.
// Herói com a bandeira viva; depois azul, rosa, branco, rosa, azul, um capítulo por faixa, cada um com
// cena própria (nada de molde repetido). Faixas de passeata costuram um capítulo no outro, na divisa das cores.
import Link from "next/link";
import { Anton, Shrikhand, Source_Serif_4 } from "next/font/google";
import Image from "next/image";
import { comSigla } from "@/components/sigla";
import { Adesivo } from "@/components/stickers";
import { PARCEIROS, VEICULOS } from "@/content/home";
import { CANAIS, MIDIA } from "@/content/links";
import { BandeiraLogo } from "./bandeira-logo";
import { CREDENCIAIS } from "./dados";
import { Carimbo, Fonte } from "./partes";

const EXTENSO: Record<number, string> = { 2: "duas", 3: "três", 4: "quatro", 5: "cinco", 6: "seis", 7: "sete", 8: "oito", 9: "nove", 10: "dez" };
const C = Object.fromEntries(CREDENCIAIS.map((c) => [c.id, c]));

// Fontes do bilhete recortado e dos recortes de jornal (vindas do protótipo Zine de 03/12), só nesta página.
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const shri = Shrikhand({ variable: "--font-shrikhand", subsets: ["latin"], weight: "400" });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"], style: ["normal", "italic"] });

// Título em letras recortadas: cada letra é um pedaço de papel com cor e fonte próprias.
const TITULO = ["LONDRINA", "TAMBÉM É", "TRANS."];

// Manchetes reais do acervo de Links, sem alteração (o build quebra se uma sumir).
const todas = MIDIA.flatMap((g) => g.items);
const manchete = (trecho: string) => {
  const it = todas.find((x) => x.title.includes(trecho));
  if (!it) throw new Error(`Manchete não encontrada: ${trecho}`);
  const [titulo, ...resto] = it.title.split(": ");
  return { ...it, titulo, deck: resto.join(": ") || it.note };
};
const RECORTES = [manchete("Somos gente"), manchete("A treta é sobre território"), manchete("Rua de Londrina ganha faixa")];
const INSTAGRAM = CANAIS.find((x) => x.url.includes("instagram.com"))?.url ?? "https://www.instagram.com/frentetranslondrina/";

// Faixa de passeata na divisa entre dois capítulos. A frase aparece UMA vez, inteira e centrada (é o gancho da
// história); as estrelas dos lados dão o comprimento da faixa. Decorativa: o capítulo seguinte tem o título real.
function Costura({ cor, texto, lado }: { cor: string; texto: string; lado: "l" | "r" }) {
  return (
    <div className={`pf-seam ${cor} ${lado}`} aria-hidden="true">
      <p><span className="orn">✦ ✦ ✦ ✦ ✦ ✦</span><strong>{texto}</strong><span className="orn">✦ ✦ ✦ ✦ ✦ ✦</span></p>
    </div>
  );
}

function Gancho({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="pi-hook" href={href}>{children} <span aria-hidden="true">→</span></Link>;
}

export function VarianteD({ paleta = "C" }: { paleta?: string }) {
  const fitas = [VEICULOS.slice(0, Math.ceil(VEICULOS.length / 2)), VEICULOS.slice(Math.ceil(VEICULOS.length / 2))];
  return (
    <div className={`pf ${anton.variable} ${shri.variable} ${serif.variable}`} data-paleta={paleta}>
      {/* Abertura: a bandeira viva */}
      <section className="pf-hero">
        {/* Reserva sem WebGL (e texto alternativo da logo): fica embaixo do canvas, que a cobre quando funciona */}
        <Image className="pf-logo-fb" src="/logo-frente-trans-sem-fundo.png" alt="Logo da Frente Trans Londrina: símbolo trans com um punho fechado ao centro" width={500} height={391} priority />
        <BandeiraLogo />
        <div className="in pv-hero-in">
          <h1 className="pf-ransom" aria-label="Londrina também é trans.">
            {TITULO.map((w, li) => (
              <span key={w} className="pf-rl" aria-hidden="true">
                {[...w].map((ch, i) =>
                  ch === " " ? <span key={i} className="sp" /> : (
                    <span key={i} className={`L L${(li * 5 + i * 7) % 6}`} style={{ "--d": `${(li * 8 + i) * 35}ms` } as React.CSSProperties}>{ch}</span>
                  ),
                )}
              </span>
            ))}
          </h1>
          <p className="pf-fita">Frente Trans · desde 2021</p>
          <p className="pv-lead">
            Coletivo de pessoas trans, travestis, transmasculinas e não binárias que atua em{" "}
            <strong>saúde, educação, cultura e participação política</strong> em Londrina e região.
          </p>
        </div>
      </section>

      <Costura cor="ink" texto="Tudo começou na rua" lado="l" />

      {/* Azul · a origem */}
      <section className="pf-s pf-blue pf-rua" aria-labelledby="pf-rua-h">
        <p className="pf-2021" aria-hidden="true">2021</p>
        <div className="in pf-rua-in">
          <h2 id="pf-rua-h">Janeiro de 2021: as <mark className="pf-hl">primeiras mobilizações</mark> públicas.</h2>
          <p>A imprensa local registra a atuação da Frente desde o começo.</p>
          <div className="pia-links"><Fonte c={C.desde} /><Gancho href="/historia">Ver a trajetória</Gancho></div>
          <p className="pf-hand" aria-hidden="true">e seguimos</p>
        </div>
      </section>

      <Costura cor="white" texto="Da rua aos conselhos" lado="r" />

      {/* Rosa · voz nas decisões públicas: dois carimbos, cidade e estado */}
      <section className="pf-s pf-pink" aria-labelledby="pf-voz-h">
        <div className="in pf-voz-in">
          <h2 id="pf-voz-h" className="pf-h">Hoje, a Frente tem <mark className="pf-hl">voz</mark> na cidade e no estado.</h2>
          <ul className="pf-seals">
            {[C.conselho, C.comite].map((c, i) => (
              <li key={c.id} className={`pf-seal s${i}`}>
                <div className="pf-seal-img"><Carimbo c={c} /></div>
                <p className="pf-place" aria-hidden="true">{c.grande}</p>
                <h3>{c.id === "comite" ? <><strong className="pf-hl">Eleita</strong>{comSigla(c.titulo.replace(/^Eleita/, ""))}</> : comSigla(c.titulo)}</h3>
                <Fonte c={c} />
              </li>
            ))}
          </ul>
          <Gancho href="/quem-somos#qs-reconhecimento">Onde a Frente tem voz</Gancho>
        </div>
      </section>

      <Costura cor="ink" texto="Dos conselhos ao campus" lado="l" />

      {/* Branco · o centro da bandeira: universidade e cultura, dois recortes */}
      <section className="pf-s pf-white" aria-labelledby="pf-uni-h">
        <div className="in pf-uni-in">
          <h2 id="pf-uni-h" className="pf-h">Na <mark className="pf-hl">universidade</mark> e na <mark className="pf-hl">cultura</mark>.</h2>
          <div className="pf-cuts">
            {[C.uel, C.edital].map((c, i) => (
              <article key={c.id} className={`pv-cut pf-cut k${i}`} style={{ "--rot": `${i ? 2 : -2.2}deg` } as React.CSSProperties}>
                <span className="pv-tape" aria-hidden="true" />
                <p className="pv-big" aria-hidden="true">{c.grande}</p>
                <h3><mark>{comSigla(c.titulo)}</mark></h3>
                <p>{c.texto}</p>
                <Gancho href={c.gancho.href}>{c.gancho.label}</Gancho>
              </article>
            ))}
            <Adesivo uid="pfu" forma="estrela" className="pv-stk pf-star" />
          </div>
        </div>
      </section>

      <Costura cor="blue" texto="Tudo registrado" lado="r" />

      {/* Rosa · os registros: o número e a imprensa atravessando a tela */}
      <section className="pf-s pf-pink pf-reg" aria-labelledby="pf-reg-h">
        <div className="pf-ribbon a" aria-hidden="true"><p><span>{`${fitas[0].join("  ✦  ")}  ✦  `.repeat(4)}</span></p></div>
        <div className="in pf-reg-in">
          <p className="pf-num" aria-hidden="true">{C.registros.numero}</p>
          <div className="pf-reg-txt">
            <h2 id="pf-reg-h" className="pf-h">registros públicos na imprensa e em fontes oficiais.</h2>
            <p>Reportagens, entrevistas e publicações oficiais. E <strong className="pf-hl">{EXTENSO[PARCEIROS.length] ?? PARCEIROS.length} instituições</strong> têm projeto ou cooperação documentados com a Frente.</p>
            <Gancho href="/links">Abrir o acervo</Gancho>
          </div>
        </div>
        <ul className="in pf-clips" aria-label="Algumas manchetes">
          {RECORTES.map((r, i) => (
            <li key={r.url} className={`pf-clip k${i}`}>
              <a href={r.url} target="_blank" rel="noopener noreferrer">
                <span className="v">{r.source} · {r.date}</span>
                <q>{r.titulo}</q>
                {r.deck ? <span className="deck">{r.deck}</span> : null}
              </a>
            </li>
          ))}
        </ul>
        <div className="pf-ribbon b" aria-hidden="true"><p><span>{`${fitas[1].join("  ✦  ")}  ✦  `.repeat(4)}</span></p></div>
      </section>

      <Costura cor="ink" texto="Agora, com você" lado="l" />

      {/* Azul · o convite: dois ingressos */}
      <section className="pf-s pf-blue" aria-labelledby="pf-end-h">
        <div className="in pf-end-in">
          <h2 id="pf-end-h" className="pf-h">Por onde você chega?</h2>
          <div className="pv-tickets">
            <div className="pv-ticket pink">
              <p className="pv-who">Sou da comunidade</p>
              <h3>Precisa de apoio?</h3>
              <p>O Projeto Vagalumes garante atendimento psicológico em condições acessíveis.</p>
              <div className="pia-links">
                <Gancho href="/projetos#vagalumes">Conhecer o Vagalumes</Gancho>
                <a className="pi-src" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Seguir no Instagram ↗</a>
              </div>
            </div>
            <div className="pv-ticket cream">
              <p className="pv-who">Represento uma instituição</p>
              <h3>Vamos construir junto?</h3>
              <p>A Frente desenvolve projetos com instituições públicas, universidades, sociedade civil, empresas e agentes culturais.</p>
              <div className="pia-links">
                <Gancho href="/contatos">Falar com a Frente</Gancho>
                <Link className="pi-src" href="/projetos">Ver os projetos</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
