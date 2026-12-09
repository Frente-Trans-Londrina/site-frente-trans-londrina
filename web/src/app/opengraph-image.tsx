import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Frente Trans Londrina: Londrina também é trans";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STRIPES = ["#5bcefa", "#f5a9b8", "#ffffff", "#f5a9b8", "#5bcefa"];
const INK = "#14172b";

// Prévia do link (WhatsApp, Instagram, etc.), no cartaz da página inicial.
// Tudo o que importa fica na faixa central de 630px: o WhatsApp recorta a imagem
// em quadrado na prévia pequena, e o resto dos lados é só a bandeira.
export default async function Image() {
  const [font, logo] = await Promise.all([
    readFile(join(process.cwd(), "src/app/fonts/Shrikhand-Regular.ttf")),
    readFile(join(process.cwd(), "public/logo-frente-trans.png")),
  ]);
  const logoSrc = `data:image/png;base64,${Buffer.from(logo).toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", position: "relative" }}>
        {STRIPES.map((color, i) => (
          <div key={i} style={{ display: "flex", flex: 1, background: color }} />
        ))}

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: INK,
          }}
        >
          {/* Logo como folha xerocada colada com fita. */}
          <div style={{ display: "flex", position: "relative", transform: "rotate(-3deg)", marginBottom: 22 }}>
            <div style={{ position: "absolute", top: -14, left: 18, width: 80, height: 28, background: "#f5a9b8", opacity: 0.85, transform: "rotate(-6deg)" }} />
            <div style={{ position: "absolute", top: -14, right: 18, width: 80, height: 28, background: "#5bcefa", opacity: 0.85, transform: "rotate(6deg)" }} />
            <div style={{ display: "flex", background: "#fff", border: `4px solid ${INK}`, padding: 14, boxShadow: `10px 10px 0 ${INK}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logoSrc} width={230} height={180} alt="" />
            </div>
          </div>

          <div style={{ display: "flex", fontFamily: "Shrikhand", fontSize: 112, lineHeight: 1, textShadow: "6px 6px 0 #fff" }}>
            Frente Trans
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 10,
              background: INK,
              color: "#fff",
              padding: "6px 16px",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
              transform: "rotate(-2deg)",
              boxShadow: "5px 5px 0 rgba(20,23,43,0.35)",
            }}
          >
            Londrina também é trans
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Shrikhand", data: font.buffer.slice(font.byteOffset, font.byteOffset + font.byteLength) as ArrayBuffer, style: "normal", weight: 400 }] },
  );
}
