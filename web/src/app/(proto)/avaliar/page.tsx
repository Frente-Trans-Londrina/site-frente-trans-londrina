import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CONCEITOS } from "@/components/proto";
import { AvaliarCartao } from "@/components/avaliar/flutuante";

export const metadata: Metadata = { title: "Avaliar o site · Frente Trans de Londrina", robots: { index: false } };

const PROPOSTAS = [
  { ...CONCEITOS[0], pergunta: "Passa a sensação de rua, de ação?" },
  { ...CONCEITOS[1], pergunta: "Passa seriedade para quem nos avalia?" },
  { ...CONCEITOS[2], pergunta: "Passa a voz de vocês?" },
];

export default function Avaliar() {
  return (
    <main className="av">
      <header className="av-top">
        <p className="av-k">Rascunho para avaliação · não é o site final</p>
        <h1>Como o site da Frente deve parecer?</h1>
        <p className="av-lede">
          Três propostas de linguagem para a primeira tela, e uma quarta que junta as três no site inteiro. Abram cada uma no celular e no computador, vejam como se sente e comentem. A decisão sobre qual fica (ou o que sai de cada uma) é de vocês.
        </p>
        <p className="av-note">Os textos vêm do material já publicado, com fonte. A silhueta de Londrina e algumas figuras são provisórias.</p>
      </header>

      <ol className="av-list">
        {PROPOSTAS.map((p, i) => (
          <li key={p.slug} className="av-card">
            <div className="av-head">
              <b>{i + 1}</b>
              <div>
                <h2>{p.nome}</h2>
                <p>{p.ideia}</p>
              </div>
            </div>
            <div className="av-shots">
              <Image src={`/avaliar/${p.slug}-d.jpg`} alt={`${p.nome} no computador`} width={1440} height={900} className="av-d" />
              <Image src={`/avaliar/${p.slug}-m.jpg`} alt={`${p.nome} no celular`} width={780} height={1600} className="av-m" />
            </div>
            <p className="av-q">Para pensar: {p.pergunta}</p>
            <Link href={`/proto/${p.slug}`} className="av-btn">Abrir {p.nome} →</Link>
            <AvaliarCartao pagina={`proto/${p.slug}`} titulo={p.nome} />
          </li>
        ))}
      </ol>

      <section className="av-card av-ed">
        <h2>Proposta combinada: o site inteiro</h2>
        <p>Zine no Início e nos Contatos, Dossiê em Quem somos, História, Equipe e Projetos, Cartaz nos Links. Todas as páginas do menu, com a paleta definida pelo Luca.</p>
        <Link href="/ed" className="av-btn">Abrir o site combinado →</Link>
        <AvaliarCartao pagina="ed" titulo="a proposta combinada" />
      </section>

      <section className="av-card">
        <h2>Comentário geral</h2>
        <p>Algo que vale para todas as propostas, ou uma ideia que não coube nos cartões acima.</p>
        <AvaliarCartao pagina="geral" titulo="o conjunto" />
      </section>

    </main>
  );
}
