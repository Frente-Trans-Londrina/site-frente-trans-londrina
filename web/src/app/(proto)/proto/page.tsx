import Link from "next/link";
import { CONCEITOS } from "@/components/proto";

export default function ProtoIndex() {
  return (
    <main className="pidx">
      <p className="pidx-k">Protótipo geral</p>
      <h1>Edição: o site inteiro, em três linguagens.</h1>
      <p style={{ marginBottom: 24 }}><Link href="/ed" style={{ display: "inline-flex", padding: "14px 22px", border: "2px solid var(--ink)", background: "var(--blue)", fontWeight: 800, textDecoration: "none" }}>Abrir o protótipo geral →</Link></p>
      <p className="pidx-k">Linhas que o originaram</p>
      <ol>
        {CONCEITOS.map((c, i) => (
          <li key={c.slug}>
            <Link href={`/proto/${c.slug}`}>
              <b>{i + 1}</b>
              <span><strong>{c.nome}</strong><em>{c.ideia}</em></span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
