const HEART = "M12 21s-7.5-4.6-9.5-9.2C1.2 8.2 3.3 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.7 0 5.8 3.7 4.5 7.3C19.5 16.4 12 21 12 21z";
const COLORS = ["#5BCEFA", "#F5A9B8", "#FFFFFF", "#F5A9B8", "#5BCEFA"];

// Coração com as listras da bandeira trans correndo por dentro.
// Três voltas de cinco faixas, para a animação fechar o ciclo sem emenda.
export function HeartLogo({ id }: { id: string }) {
  const bands = Array.from({ length: 17 }, (_, i) => ({ y: 3 + i * 1.7, c: COLORS[i % 5] }));
  return (
    <svg className="hlogo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs><clipPath id={id}><path d={HEART} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <g className="hs">
          {bands.map((b, i) => <rect key={i} x="0" y={b.y} width="24" height="1.72" fill={b.c} />)}
        </g>
      </g>
      <path d={HEART} fill="none" stroke="#14172b" strokeWidth="1.05" strokeLinejoin="round" />
    </svg>
  );
}
