// Adesivos que flutuam no herói: borboleta, coração e estrela com as listras da bandeira trans.
// Formas e proporções vêm do protótipo aprovado.
const BUTTERFLY = "M12 12C10 8 7 4 4 4.5 2.5 5 2.5 8.5 5 10.5c1.5 1.1 4 1.5 7 1.5zM12 12c-3 .5-6 1.5-6.5 4.5-.3 2.5 2.5 3.5 4.5 1.5 1.2-1.2 2-3.5 2-6zM12 12c2-4 5-8 8-7.5 1.5.5 1.5 4-1 6-1.5 1.1-4 1.5-7 1.5zM12 12c3 .5 6 1.5 6.5 4.5.3 2.5-2.5 3.5-4.5 1.5-1.2-1.2-2-3.5-2-6z";
const HEART = "M12 21s-7.5-4.6-9.5-9.2C1.2 8.2 3.3 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.7 0 5.8 3.7 4.5 7.3C19.5 16.4 12 21 12 21z";
const STAR = "M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z";
const COLORS = ["#5BCEFA", "#F5A9B8", "#FFFFFF", "#F5A9B8", "#5BCEFA"];

type Sticker = { id: string; d: string; transform: string; y: number; h: number; className: string; delay: string };

const STICKERS: Sticker[] = [
  { id: "stk-b", d: BUTTERFLY, transform: "translate(8 14) scale(10)", y: 54, h: 33.5, className: "stk s1", delay: "-1s" },
  { id: "stk-h", d: HEART, transform: "translate(20 14) scale(9)", y: 36, h: 31.1, className: "stk s2", delay: "-3.5s" },
  { id: "stk-s", d: STAR, transform: "translate(8 8) scale(10)", y: 28, h: 40.3, className: "stk s3", delay: "-5s" },
];

export function Stickers() {
  return (
    <div className="stkw" aria-hidden="true">
      {STICKERS.map((s) => (
        <svg key={s.id} className={s.className} style={{ animationDelay: s.delay }} viewBox="0 0 256 256" focusable="false">
          <defs><clipPath id={s.id}><path d={s.d} transform={s.transform} /></clipPath></defs>
          <path d={s.d} transform={s.transform} fill="#fff" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
          <g clipPath={`url(#${s.id})`}>
            {COLORS.map((c, i) => <rect key={i} x="0" y={s.y + i * s.h} width="256" height={s.h + 0.5} fill={c} />)}
          </g>
        </svg>
      ))}
    </div>
  );
}

// Um adesivo avulso (borboleta, coração ou estrela listrados), para colar em outras composições.
export function Adesivo({ uid, forma, className, style }: { uid: string; forma: "borboleta" | "coracao" | "estrela"; className?: string; style?: React.CSSProperties }) {
  const s = STICKERS[forma === "borboleta" ? 0 : forma === "coracao" ? 1 : 2];
  const id = `${s.id}-${uid}`; // id único por adesivo na página
  return (
    <svg className={className} style={style} viewBox="0 0 256 256" aria-hidden="true" focusable="false">
      <defs><clipPath id={id}><path d={s.d} transform={s.transform} /></clipPath></defs>
      <path d={s.d} transform={s.transform} fill="#fff" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        {COLORS.map((c, i) => <rect key={i} x="0" y={s.y + i * s.h} width="256" height={s.h + 0.5} fill={c} />)}
      </g>
    </svg>
  );
}
