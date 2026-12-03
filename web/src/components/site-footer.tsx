import Link from "next/link";
import { HeartLogo } from "./heart-logo";
import { NAV } from "./site-nav";
import { Phi } from "./placeholders";

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="in">
        <div className="fbars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="fgrid">
          <div>
            <Link className="brand" href="/inicio" aria-label="Frente Trans Londrina, página inicial">
              <HeartLogo id="hc-foot" />
            </Link>
            <p style={{ color: "var(--muted)", marginTop: 14, maxWidth: "34ch" }}>
              Frente Trans de Londrina: projetos, parcerias e caminhos para pessoas trans.
            </p>
          </div>
          <div>
            <h4>Navegar</h4>
            <ul>{NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Contato</h4>
            <ul>
              <li><Phi>e-mail a inserir</Phi></li>
              <li>Londrina, Paraná</li>
              <li><Phi>rede social a inserir</Phi></li>
            </ul>
          </div>
        </div>
        <p className="fine">
          Versão zero, em construção: o que estiver marcado como exemplo, a preencher ou a inserir será
          trocado pelo conteúdo da frente. As cores seguem a bandeira trans, criada por Monica Helms em 1999.
        </p>
      </div>
    </footer>
  );
}
