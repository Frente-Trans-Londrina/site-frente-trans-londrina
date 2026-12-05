// Mapa de Londrina como papel recortado, com pontos marcados. Provisório: o time de
// design ainda está desenhando as formas oficiais, então fica isolado neste arquivo.

const INK = "#14172b";

// Contorno do município de Londrina (IBGE, malha municipal 4113700).
const LONDRINA =
  "M-512197,-235874l162,-20l58,-80l-47,-115l-120,-4l16,-228l45,-127l-71,-246l-49,-124l41,-122l-102,-151l-86,26l-72,-164l1,-131l271,-191l194,-105l139,19l87,-142l57,-12l167,155l47,-28l71,60l99,33l-8,119l340,39l-16,48l-229,161l-161,-3l-52,80l252,96l134,-91l65,-5l186,-110l105,17l111,-46l107,15l67,-47l-7,-118l85,-25l85,-91l40,33l154,-86l112,87l256,-42l10,127l76,-47l254,-38l65,47l233,-63l84,77l-113,159l-78,12l-22,122l172,144l69,-11l150,66l-25,133l-72,58l-238,6l-105,102l-18,263l-81,117l-32,188l-124,17l-48,205l106,-20l45,31l51,192l-113,190l-112,58l45,208l27,125l-6,145l150,78l34,41l16,174l26,65l-55,93h-53l-122,-107l-180,-26l-13,95l97,112l28,240l-51,47l-122,-79l-77,7l-109,103l-63,135l40,69l-21,95l-109,100l-57,128l91,59l142,-93l58,83l3,82l-84,-39l-220,81l-176,-4l-175,-72l-141,103l-117,-17l-101,83l0,48l-109,296l-17,15l-29,250l-106,284l-156,15l-89,-19l6,166l-387,32l6,242l1,247l-358,1l-23,-89l11,-112l142,-181l-32,-72l108,-236l-73,-26l-161,35l-132,-38l-218,-165l-34,-81l201,-271l161,-120l-189,-184l12,-52l-71,-87l-78,-168l-20,-169l-143,-8l-39,-45l11,-115l-45,-66l-135,78l-84,-18l-18,61l-191,8l-93,-321l30,-143l-46,-32l38,-269l58,-14l23,-100l79,-763l40,-3l75,-159l52,54l60,-55l266,48l75,-55l81,102l136,-40l31,-114l55,-42l-55,-133Z";

// Limites do SVG do IBGE, em graus. Usados para projetar latitude e longitude.
const BBOX = { lon: -51.3211, lat: 23.1714, w: 0.4448, h: 0.6077 };

// PONTOS DE LONDRINA. Locais de exemplo: a frente deve trocar por lugares que
// importam para ela (o ambulatório, a reitoria, o lugar das reuniões etc.).
// Só aparecem em telas largas.
// Coordenadas do OpenStreetMap (Nominatim), conferidas em 20/11/2026: o contorno
// do IBGE coincide 98% com o limite do município no OSM, e cada ponto cai dentro
// dos dois (a 2 km ou mais da borda).
// dx/dy: para onde o rótulo vai em relação ao ponto (em unidades do cartaz),
// porque os pontos ficam muito perto uns dos outros.
const PONTOS = [
  { nome: "UEL", lat: -23.32497, lon: -51.2018, dx: -9, dy: -9 },
  { nome: "Centro (Catedral)", lat: -23.31206, lon: -51.15955, dx: 8, dy: -10 },
  { nome: "Lago Igapó", lat: -23.31856, lon: -51.1851, dx: -9, dy: 8 },
  { nome: "Aeroporto", lat: -23.33302, lon: -51.13135, dx: 9, dy: 8 },
] as const;

const pos = (p: (typeof PONTOS)[number]) => ({
  left: `${((p.lon - BBOX.lon) / BBOX.w) * 100}%`,
  top: `${((-p.lat - BBOX.lat) / BBOX.h) * 100}%`,
});

const u = (n: number) => `calc(var(--u) * ${n})`;

export function LondrinaMap({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg viewBox="-513211 231714 4448 6077" aria-hidden>
        <path
          d={LONDRINA}
          transform="scale(1,-1)"
          fill="#ffffff"
          stroke={INK}
          strokeWidth={3}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ul className="poster-pins" aria-label="Pontos de Londrina">
        {PONTOS.map((p) => {
          const len = Math.hypot(p.dx, p.dy);
          const ang = (Math.atan2(p.dy, p.dx) * 180) / Math.PI;
          return (
            <li key={p.nome} className="pin" style={pos(p)}>
              <i className="pin-line" style={{ width: u(len), transform: `rotate(${ang}deg)` }} />
              <span className="pin-dot" aria-hidden />
              <span
                className="pin-label"
                data-lado={p.dx < 0 ? "esq" : "dir"}
                style={{ left: u(p.dx + 1.1), top: u(p.dy + 1.1) }}
              >
                {p.nome}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
