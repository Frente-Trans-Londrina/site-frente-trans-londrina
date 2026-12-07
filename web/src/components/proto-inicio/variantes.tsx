// PROTÓTIPO (descartável): três linguagens para o Início, em /inicio?v=A|B|C.
// Rodada 2 (07/12): a 1ª rodada foi rejeitada por parecer o Quem somos por baixo (blocos chapados).
// Aqui cada variante tem herói, credenciais e fecho próprios, com bandeira, cor e vida.
// A Bandeira viva: a bandeira ondula atrás da página inteira; cada credencial é um recorte de papel colado.
// B Lambe-lambe: as credenciais viram cartazes de rua nas cores da bandeira, num muro organizado.
// C Passeata: as credenciais vêm escritas em faixas de manifestação que cruzam a tela.
// D Cinco faixas (07/12): a página é a bandeira lida de cima para baixo; cada faixa é um capítulo com cena própria,
//   e faixas de passeata costuram um capítulo no outro. (A mistura anterior "A + C" foi rejeitada e apagada.)
import Link from "next/link";
import { CountUp } from "@/components/count-up";
import { FlagCanvas } from "@/components/flag-canvas";
import { comSigla } from "@/components/sigla";
import { Adesivo } from "@/components/stickers";
import { CANAIS } from "@/content/links";
import { CREDENCIAIS, type Credencial } from "./dados";
import { Carimbo, Fonte, Gancho } from "./partes";

const INSTAGRAM = CANAIS.find((x) => x.url.includes("instagram.com"))?.url ?? "https://www.instagram.com/frentetranslondrina/";
const FORMAS = ["coracao", "estrela", "borboleta"] as const;

function Grande({ c }: { c: Credencial }) {
  if (c.numero === undefined) return <>{c.grande}</>;
  return <><CountUp to={c.numero} />{c.grande.replace(String(c.numero), "")}</>;
}

/* ================= A · Bandeira viva + recortes ================= */
export function VarianteA() {
  return (
    <div className="pv">
      <div className="pv-bg" aria-hidden="true"><FlagCanvas /></div>

      <section className="pv-hero">
        <div className="in pv-hero-in">
          <h1 className="pv-title">
            <span className="pv-strip s1">Londrina</span>
            <span className="pv-strip s2">também é</span>
            <span className="pv-strip s3">trans.</span>
          </h1>
          <p className="pv-lead">
            Organização de pessoas trans, travestis, transmasculinas e não binárias, desde 2021. O que fazemos está
            registrado, e você pode conferir.
          </p>
          <p className="pv-hand" aria-hidden="true">role e confira ↓</p>
          <Adesivo uid="pvh1" forma="borboleta" className="pv-stk h1" />
          <Adesivo uid="pvh2" forma="coracao" className="pv-stk h2" />
        </div>
      </section>

      <h2 className="sr-only">Credenciais da Frente</h2>
      {CREDENCIAIS.map((c, i) => (
        <section key={c.id} className={`pv-row ${i % 2 ? "r" : "l"}`} aria-labelledby={`pv-h-${c.id}`}>
          <article className="pv-cut" style={{ "--rot": `${i % 2 ? 1.6 : -1.8}deg` } as React.CSSProperties}>
            <span className="pv-tape" aria-hidden="true" />
            <p className="pv-big" aria-hidden="true"><Grande c={c} /></p>
            <h3 id={`pv-h-${c.id}`}><mark>{comSigla(c.titulo)}</mark></h3>
            <p>{c.texto}</p>
            <div className="pia-links"><Fonte c={c} /><Gancho c={c} /></div>
            <div className="pv-seal"><Carimbo c={c} /></div>
            <Adesivo uid={`pv${i}`} forma={FORMAS[i % 3]} className="pv-stk c" />
          </article>
          <p className="pv-note" aria-hidden="true">{c.nota}</p>
        </section>
      ))}

      <section className="pv-end" aria-labelledby="pv-end-h">
        <div className="in">
          <h2 id="pv-end-h" className="pv-title small"><span className="pv-strip s1">Chega mais.</span></h2>
          <div className="pv-tickets">
            <div className="pv-ticket pink">
              <p className="pv-who">Sou da comunidade</p>
              <h3>Precisa de apoio?</h3>
              <p>O Projeto Vagalumes garante atendimento psicológico em condições acessíveis.</p>
              <div className="pia-links">
                <Link className="pi-hook" href="/projetos#vagalumes">Conhecer o Vagalumes <span aria-hidden="true">→</span></Link>
                <a className="pi-src" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Seguir no Instagram ↗</a>
              </div>
            </div>
            <div className="pv-ticket blue">
              <p className="pv-who">Represento uma instituição</p>
              <h3>Vamos construir juntos?</h3>
              <p>Projetos com instituições públicas, universidades, sociedade civil, empresas e agentes culturais.</p>
              <div className="pia-links">
                <Link className="pi-hook" href="/contatos">Falar com a Frente <span aria-hidden="true">→</span></Link>
                <Link className="pi-src" href="/projetos">Ver os projetos</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ================= B · Lambe-lambe ================= */
const CORES_B = ["blue", "pink", "white", "flag", "pink", "blue"];
const SPAN_B = ["w4", "w4", "w4", "w6", "w3", "w3"];

export function VarianteB() {
  return (
    <div className="pl">
      <section className="pl-hero">
        <div className="in pl-hero-in">
          <div className="pl-poster pl-main flag">
            <h1>Londrina também é trans.</h1>
            <p>Organização de pessoas trans, travestis, transmasculinas e não binárias. Desde 2021, em Londrina e região.</p>
            <Adesivo uid="plh1" forma="coracao" className="pl-stk a" />
            <Adesivo uid="plh2" forma="estrela" className="pl-stk b" />
          </div>
          <div className="pl-poster pl-side pink" aria-hidden="true"><p>Saúde<br />Educação<br />Cultura<br />Política</p></div>
          <div className="pl-poster pl-side2 blue" aria-hidden="true"><p>Desde<br />2021</p><Adesivo uid="plh3" forma="borboleta" className="pl-stk d" /></div>
        </div>
      </section>

      <section className="pl-wall" aria-labelledby="pl-h">
        <div className="in">
          <h2 id="pl-h" className="pl-wall-h">Está nos registros.</h2>
          <ul className="pl-grid">
            {CREDENCIAIS.map((c, i) => (
              <li key={c.id} className={`pl-poster ${CORES_B[i]} ${SPAN_B[i]}`} style={{ "--r": `${[-1.2, 0.8, -0.6, 0.5, 1.1, -0.9][i]}deg` } as React.CSSProperties}>
                <p className="pl-big" aria-hidden="true"><Grande c={c} /></p>
                <h3>{comSigla(c.titulo)}</h3>
                <div className="pia-links"><Fonte c={c} /><Gancho c={c} /></div>
                {i % 2 === 0 && <Adesivo uid={`pl${i}`} forma={FORMAS[(i / 2) % 3]} className="pl-stk c" />}
                <span className="pl-fringe" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pl-end" aria-labelledby="pl-end-h">
        <div className="in pl-end-in">
          <h2 id="pl-end-h" className="sr-only">Como participar</h2>
          <div className="pl-poster pink">
            <p className="pv-who">Sou da comunidade</p>
            <h3 className="pl-big">Precisa de apoio?</h3>
            <p>O Projeto Vagalumes garante atendimento psicológico em condições acessíveis.</p>
            <div className="pia-links">
              <Link className="pi-hook" href="/projetos#vagalumes">Conhecer o Vagalumes <span aria-hidden="true">→</span></Link>
              <a className="pi-src" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Seguir no Instagram ↗</a>
            </div>
          </div>
          <div className="pl-poster blue">
            <p className="pv-who">Represento uma instituição</p>
            <h3 className="pl-big">Vamos construir juntos?</h3>
            <p>Projetos com instituições públicas, universidades, sociedade civil, empresas e agentes culturais.</p>
            <div className="pia-links">
              <Link className="pi-hook" href="/contatos">Falar com a Frente <span aria-hidden="true">→</span></Link>
              <Link className="pi-src" href="/projetos">Ver os projetos</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ================= C · Passeata ================= */
const CORES_C = ["blue", "pink", "white", "pink", "blue", "ink"];

export function VarianteC() {
  return (
    <div className="pp">
      <section className="pp-hero">
        <div className="pp-flag" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="in pp-hero-in">
          <h1>Londrina também é trans.</h1>
          <p className="pp-lead">Desde 2021, a Frente ocupa a rua, os conselhos e a universidade. Cada faixa abaixo tem a sua prova.</p>
        </div>
      </section>

      <h2 className="sr-only">Credenciais da Frente</h2>
      {CREDENCIAIS.map((c, i) => {
        const linha = `${c.grande}  ✦  ${c.titulo.replace(/\.$/, "")}  ✦  `;
        return (
          <section key={c.id} className={`pp-row ${i % 2 ? "r" : "l"}`} aria-labelledby={`pp-h-${c.id}`}>
            <div className={`pp-banner ${CORES_C[i]}`} aria-hidden="true">
              
              <p className="pp-run"><span>{linha.repeat(3)}</span></p>
            </div>
            <div className="in pp-tag-wrap">
              <div className="pp-tag">
                <p className="pp-big"><Grande c={c} /></p>
                <h3 id={`pp-h-${c.id}`}>{comSigla(c.titulo)}</h3>
                <p>{c.texto}</p>
                <div className="pia-links"><Fonte c={c} /><Gancho c={c} /></div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="pp-end" aria-labelledby="pp-end-h">
        <h2 id="pp-end-h" className="sr-only">Como participar</h2>
        <div className="pp-banner pink x1" aria-hidden="true"><p className="pp-run"><span>{"Precisa de apoio?  ✦  ".repeat(6)}</span></p></div>
        <div className="pp-banner blue x2" aria-hidden="true"><p className="pp-run"><span>{"Vamos construir juntos?  ✦  ".repeat(6)}</span></p></div>
        <div className="in pp-end-in">
          <div className="pp-tag">
            <p className="pv-who">Sou da comunidade</p>
            <h3>Precisa de apoio?</h3>
            <p>O Projeto Vagalumes garante atendimento psicológico em condições acessíveis.</p>
            <div className="pia-links">
              <Link className="pi-hook" href="/projetos#vagalumes">Conhecer o Vagalumes <span aria-hidden="true">→</span></Link>
              <a className="pi-src" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Seguir no Instagram ↗</a>
            </div>
          </div>
          <div className="pp-tag">
            <p className="pv-who">Represento uma instituição</p>
            <h3>Vamos construir juntos?</h3>
            <p>Projetos com instituições públicas, universidades, sociedade civil, empresas e agentes culturais.</p>
            <div className="pia-links">
              <Link className="pi-hook" href="/contatos">Falar com a Frente <span aria-hidden="true">→</span></Link>
              <Link className="pi-src" href="/projetos">Ver os projetos</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

