import Link from "next/link";
import { HeartLogo } from "./heart-logo";
import { NAV } from "./site-nav";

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
              <li><a href="https://www.instagram.com/frentetranslondrina/" target="_blank" rel="noopener noreferrer">Instagram @frentetranslondrina ↗</a></li>
              <li><a href="https://londrinacultura.londrina.pr.gov.br/agente/2699/" target="_blank" rel="noopener noreferrer">Londrina Cultura ↗</a></li>
              <li>Londrina, Paraná</li>
            </ul>
          </div>
        </div>
        <p className="fine">
          Coletivo Tranvestigênere Frente Trans de Londrina, fundado em janeiro de 2021. As cores seguem a
          bandeira trans, criada por Monica Helms em 1999.
        </p>
      </div>
    </footer>
  );
}
