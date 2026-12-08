import Link from "next/link";
import { NAV } from "./site-nav";
import { PaletaRodape } from "./paleta-rodape";

// Rodapé escuro: a logo oficial como emblema grande, pintada com as listras da bandeira trans;
// ao lado, o nome em três linhas (uma cor por palavra) e os links. As listras fecham a página.
export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="in">
        <div className="ftop">
          <Link className="femblem" href="/inicio" aria-label="Frente Trans Londrina, página inicial">
            <span className="flogo" aria-hidden="true" />
          </Link>
          <div className="fmain">
            <p className="fsign" aria-hidden="true">
              <span className="fs-a">Frente</span>
              <span className="fs-b">Trans</span>
              <span className="fs-c">Londrina</span>
            </p>
          <div className="fcols">
            <nav aria-label="Rodapé">
              <h4>Navegar</h4>
              <ul className="fnav">{NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
            </nav>
            <div>
              <h4>Contato</h4>
              <ul>
                <li><a href="mailto:coletivofrentetranslondrina@gmail.com">coletivofrentetranslondrina@gmail.com</a></li>
                <li><a href="https://www.instagram.com/frentetranslondrina/" target="_blank" rel="noopener noreferrer">Instagram @frentetranslondrina <span aria-hidden="true">↗</span></a></li>
                <li><a href="https://londrinacultura.londrina.pr.gov.br/agente/2699/" target="_blank" rel="noopener noreferrer">Londrina Cultura <span aria-hidden="true">↗</span></a></li>
                <li>Londrina, Paraná</li>
              </ul>
            </div>
          </div>
          </div>
        </div>
        <div className="fine">
          <p>
            Coletivo Travestigênere Frente Trans de Londrina, fundado em janeiro de 2021. As cores seguem a
            bandeira trans, criada por Monica Helms em 1999.
          </p>
          <PaletaRodape />
        </div>
      </div>
      <div className="fflag" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    </footer>
  );
}
