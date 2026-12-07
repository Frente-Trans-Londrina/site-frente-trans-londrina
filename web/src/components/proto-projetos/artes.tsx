// PROTÓTIPO: a arte de cada projeto, tirada do próprio conteúdo. Usada no Cartaz (A) e nos ingressos (D).
// Decorativa (aria-hidden): tudo o que ela diz está no resumo e na ficha.
import type { CSSProperties, ReactNode } from "react";
import type { Projeto } from "@/content/projetos";
import { Recorte, Selo } from "./partes";

const VAGALUMES = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 37 + 11) % 96, y: (i * 53 + 7) % 92, s: 4 + ((i * 7) % 9), d: (i * 0.37) % 4,
}));

export const ARTE: Record<string, (p: Projeto) => ReactNode> = {
  jornada: () => (
    <div className="pA-jornada" aria-hidden="true">
      <Recorte texto="Jornada" />
      <p className="pA-tira"><b>16–31</b> jan · 2025</p>
      <p className="pA-tira pA-tira-2"><b>23/3–8/4</b> 2026</p>
      <p className="pA-gratis">Gratuita e aberta</p>
    </div>
  ),
  vagalumes: () => (
    <div className="pA-vaga" aria-hidden="true">
      {VAGALUMES.map((v, i) => (
        <i key={i} style={{ left: `${v.x}%`, top: `${v.y}%`, width: v.s, height: v.s, animationDelay: `${v.d}s` } as CSSProperties} />
      ))}
      <p className="pA-vaga-nome">Vaga<br />lumes</p>
      <p className="pA-vaga-sub">Saúde mental</p>
    </div>
  ),
  incidencia: () => (
    <div className="pA-conselhos" aria-hidden="true">
      <div className="pA-carimbo pA-c1"><b>Londrina</b><span>Conselho Municipal</span><em>gestão 2026</em></div>
      <div className="pA-carimbo pA-c2"><b>Paraná</b><span>Comitê LGBTI+</span><em>2026–2028</em></div>
      <p className="pA-uel">Cotas trans na UEL<span>desde nov · 2024</span></p>
    </div>
  ),
  travessias: (p) => (
    <div className="pA-livro" aria-hidden="true">
      <div className="pA-capa">
        <span className="pA-capa-selo">Frente Trans Londrina</span>
        <span className="pA-capa-t">Travessias<br />Encruzilhadas</span>
        <span className="pA-capa-n"><b>10</b> pessoas trans</span>
      </div>
      <Selo p={p} className="pA-livro-selo" />
    </div>
  ),
  trava: () => (
    <div className="pA-letreiro" aria-hidden="true">
      <p className="pA-letreiro-t">TRAVA</p>
      <p className="pA-letreiro-s">Mostra de Arte · 2022 · Concha Acústica</p>
    </div>
  ),
};
