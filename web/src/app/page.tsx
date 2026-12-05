import Image from "next/image";
import { FlagCanvas } from "@/components/flag-canvas";
import { LondrinaMap } from "@/components/paper-shapes";
import "./poster.css";

const STRIPS = [
  { text: "Um espaço nosso", look: "strip-ink" },
  { text: "Notícias, guias e histórias", look: "strip-pink" },
  { text: "da comunidade trans de Londrina", look: "strip-ink" },
];

// Layout e medidas ficam em poster.css: no vertical o mapa é o palco do cartaz;
// no horizontal, logo e título ficam à esquerda e o mapa com pontos à direita.
export default function Home() {
  return (
    <main className="poster">
      <FlagCanvas className="poster-flag" />

      <div className="poster-wrap">
        <div className="poster-stage">
          <LondrinaMap className="poster-map" />

          {/* O logo como folha xerocada colada com fita. */}
          <div className="poster-logo">
            <span aria-hidden className="tape tape-pink" />
            <span aria-hidden className="tape tape-blue" />
            <div className="poster-sheet">
              <Image
                src="/logo-frente-trans.png"
                alt="Logo da Frente Trans Londrina: símbolo trans com um punho fechado ao centro"
                width={500}
                height={391}
                priority
              />
            </div>
          </div>

          <h1 className="poster-title">
            Em
            <br />
            breve.
          </h1>

          <div className="poster-strips">
            {STRIPS.map((s) => (
              <p key={s.text} className={`strip ${s.look}`}>
                {s.text}
              </p>
            ))}
          </div>

          <p className="poster-note">a gente tá chegando ♥</p>
        </div>
      </div>
    </main>
  );
}
