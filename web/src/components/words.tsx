// Título que entra palavra por palavra, como no protótipo aprovado. É só CSS (sem JavaScript):
// com "reduzir movimento" ou com o movimento pausado no site, o título já aparece inteiro.
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="wd" style={{ "--i": start + i } as React.CSSProperties}>{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
