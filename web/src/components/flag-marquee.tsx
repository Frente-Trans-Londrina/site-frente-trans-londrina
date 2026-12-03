// Uma fileira só, como combinado na reunião de 11/11 (eram duas no protótipo).
// Bandeiras listradas desenhadas em CSS: sem imagens e sem peso extra.
const FLAGS: { name: string; colors: string[] }[] = [
  { name: "Trans", colors: ["#5BCEFA", "#F5A9B8", "#FFFFFF", "#F5A9B8", "#5BCEFA"] },
  { name: "Arco-íris", colors: ["#E40303", "#FF8C00", "#FFED00", "#008026", "#004CFF", "#750787"] },
  { name: "Não binária", colors: ["#FCF434", "#FFFFFF", "#9C59D1", "#2C2C2C"] },
  { name: "Gênero fluido", colors: ["#FF76A4", "#FFFFFF", "#C011D7", "#000000", "#2F3CBE"] },
  { name: "Agênero", colors: ["#000000", "#BABABA", "#FFFFFF", "#BAF484", "#FFFFFF", "#BABABA", "#000000"] },
  { name: "Bissexual", colors: ["#D60270", "#D60270", "#9B4F96", "#0038A8", "#0038A8"] },
  { name: "Pansexual", colors: ["#FF218C", "#FFD800", "#21B1FF"] },
  { name: "Lésbica", colors: ["#D52D00", "#EF7627", "#FF9A56", "#FFFFFF", "#D162A4", "#B55690", "#A30262"] },
  { name: "Gay", colors: ["#078D70", "#26CEAA", "#98E8C1", "#FFFFFF", "#7BADE2", "#5049CC", "#3D1A78"] },
  { name: "Assexual", colors: ["#000000", "#A3A3A3", "#FFFFFF", "#800080"] },
];

function gradient(colors: string[]) {
  const step = 100 / colors.length;
  return `linear-gradient(${colors.map((c, i) => `${c} ${i * step}% ${(i + 1) * step}%`).join(", ")})`;
}

function Track({ hidden }: { hidden?: boolean }) {
  return (
    <div className="track" aria-hidden={hidden || undefined}>
      {FLAGS.map((f, i) => (
        <figure className="fcard" key={f.name} style={{ "--d": `${-i * 0.7}s` } as React.CSSProperties}>
          <span className="fl" role="img" aria-label={`Bandeira ${f.name}`} style={{ background: gradient(f.colors) }} />
          <figcaption>{f.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function FlagMarquee() {
  return (
    <div className="fmq">
      <Track />
      <Track hidden />
    </div>
  );
}
