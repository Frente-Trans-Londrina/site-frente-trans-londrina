"use client";
// Abertura da História: "a cidade acende". Cena presa à rolagem, filmada como um curta; rolar conduz a caneta.
// Linguagem de impressão em risografia, a mesma do zine do site: papel (tinta escura à noite, creme de dia) com grão,
// duas tintas (rosa e azul) chapadas e em retícula de meio-tom, com leve desencontro de registro entre elas.
// A fita é tinta chapada com as listras da bandeira (azul, rosa 3/5, branco 1/5), sem brilho.
// Planos:
//  1. noite: estrelas mínimas, uma lua em retícula no ponto exato onde o anel vai nascer, e a cidade impressa em duas
//     camadas (torres escalonadas, caixas d'água, antenas, telhados, varandas). Antes da primeira rolagem, a fita dança
//     no ar como fita de ginástica rítmica (laçadas em oito e espirais que mudam devagar) e as janelas acendem por onde
//     ela passa; ao rolar, a dança se transforma, ponto a ponto, no traço que vai virar o símbolo.
//  2. câmera perto (zoom ~2,2×) segue a ponta com mola; por onde a fita passa, as janelas acendem.
//  3. a câmera recua enquanto o símbolo se desenha sobre a geometria EXATA da logo da Frente.
//  4. clímax por TEMPO: explosão de retícula, a logo real cai como carimbo (com falhas de tinta), dois pulsos com tranco;
//     cada pulso solta uma onda de anel duplo (a rotatória); a segunda varre a cidade inteira, que acende nas cores
//     da bandeira, e fogos de fita sobem dos telhados e estouram em confete. Depois amanhece: o papel creme abre em
//     íris e a mesma impressão passa a ser tinta sobre papel claro.
//  5. a fita se solta da logo, chicoteia e vira a corda do varal, em S: prende NOSSA da direita para a esquerda,
//     faz uma curva larga e redonda na margem, prende TRAJETÓRIA, contorna pela direita e por baixo do texto e desce
//     pela margem esquerda para a linha do tempo. A cidade desbota enquanto isso.
// Tudo é medido em "unidades de logo" (o raio do anel), então a cena tem a mesma forma no celular.
// Movimento pausado/reduzido: sem cena, o varal já montado.
// A cidade é composição, não mapa: não afirma geografia (o vetor de Londrina do Luca ainda não existe).
import { useEffect, useRef } from "react";
import { alisar, bezier, reamostrar, type P } from "./curva";

// Logo oficial (public/logo-frente-trans-sem-fundo.png, 500×391), medida por raios a partir do centro do anel:
// linha central do anel a 93 px; braço NE a -42,6° (ponta 226); NO a -137,6° (cruz 147, ponta 230);
// S com a cruz a 150 (meia barra 58) e ponta a 211.
const LOGO = { w: 500, h: 391, cx: 259, cy: 178, anel: 93 };
const NE = -42.6, NO = 222.4;
// Clímax, em segundos desde que o símbolo fecha
// (curto o bastante para caber entre duas roladas/dedadas: medido em 07/12, 2,6 s era atropelado no celular)
const C = { logo: 0.12, pulso1: 0.45, pulso2: 0.8, iris: 1.3, irisDur: 0.8, solta: 1.9 };
// Ritmo da rolagem (fração da cena): o símbolo se desenha até T_SYM; o clímax segura até VARAL; a corda do varal vai
// de VARAL a FIM_VARAL. O trecho em que a fita viaja fora da tela (da logo até a borda) recebe só FLOR da rolagem do
// varal, para nenhuma rolada passar sem mudar nada.
const T_SYM = 0.4, VARAL = 0.5, FIM_VARAL = 0.96, FLOR = 0.18;

// prédio: silhueta (um ou mais polígonos), antenas e faixas de varanda; janelas no intervalo [j0, j1)
type Predio = { x: number; w: number; formas: P[][]; antenas: [number, number, number][]; varandas: [number, number, number][]; j0: number; j1: number };
// img: a camada impressa uma vez (retícula, registro, antenas, furos de janelas e varandas), redesenhada só se a paleta muda
type Camada = { z: number; tinta: "azul" | "rosa"; predios: Predio[]; img?: HTMLCanvasElement; chave?: string; caixa?: [number, number, number, number] };
type Cena = {
  W: number; H: number; base: number; larg: number; zoom: number; chao: number;
  pts: P[]; acc: number[];
  Lrest: number; Lcirc: number; Lsym: number; Lvar: number; Ltot: number;
  pinos: number[];
  centro: P; r: number; u: number;
  estrelas: { x: number; y: number; z: number; f: number; cor: number }[];
  lua: HTMLCanvasElement | null; luaCor: string;
  repouso: P; // onde a fita dança antes da primeira rolagem
  camadas: Camada[];
  jan: { x: Float32Array; y: Float32Array; w: number; h: number; cor: Uint8Array; luz: Float32Array; piso: Float32Array };
};
type Faixa = { x: number; y: number; vx: number; vy: number; a: number; va: number; len: number; cor: number };
type Fogo = { em: number; x: number; y: number; vx: number; vy: number; rastro: P[]; estouro: number; faiscas: { x: number; y: number; vx: number; vy: number; cor: number }[] };
type RGB = [number, number, number];
type Cores = { azul: string; rosa: string; creme: string; noite: string; tinta: string; rgb: Record<"azul" | "rosa" | "creme" | "noite", RGB> };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fase = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const suave = (x: number) => x * x * (3 - 2 * x);
const saida = (x: number) => 1 - (1 - x) ** 3;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgbDe = (hex: string): RGB => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? [...h].map((ch) => ch + ch).join("") : h.slice(0, 6), 16);
  return Number.isNaN(n) ? [20, 23, 43] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

// Catmull-Rom centrípeta: curva redonda, "à mão", que passa por todos os pontos sem laçadas falsas
function spline(c: P[], por = 18): P[] {
  const out: P[] = [c[0]];
  const pts = [c[0], ...c, c[c.length - 1]];
  const tj = (a: P, b: P) => Math.sqrt(Math.hypot(b.x - a.x, b.y - a.y)) || 1e-4;
  for (let i = 1; i < pts.length - 2; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1], pts[i], pts[i + 1], pts[i + 2]];
    const t1 = tj(p0, p1), t2 = t1 + tj(p1, p2), t3 = t2 + tj(p2, p3);
    for (let k = 1; k <= por; k++) {
      const t = t1 + ((t2 - t1) * k) / por;
      const L = (a: P, b: P, ta: number, tb: number) => ({ x: ((tb - t) * a.x + (t - ta) * b.x) / (tb - ta), y: ((tb - t) * a.y + (t - ta) * b.y) / (tb - ta) });
      const A1 = L(p0, p1, 0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
      const B1 = L(A1, A2, 0, t2), B2 = L(A2, A3, t1, t3);
      out.push(L(B1, B2, t1, t2));
    }
  }
  return out;
}

// vão de corda entre dois apoios: cede com o peso, mais quanto maior o vão
function vao(a: P, b: P, out: P[], peso = 0.07) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const flecha = (4 / 3) * Math.min(80, Math.max(3, Math.abs(dx) * peso));
  out.push(...bezier(a, { x: a.x + dx / 3, y: a.y + dy / 3 + flecha }, { x: b.x - dx / 3, y: b.y - dy / 3 + flecha }, b, Math.max(8, Math.round(Math.abs(dx) / 10))).slice(1));
}

// caminho liso: quadráticas pelos pontos médios (sem facetas, mesmo com a câmera perto)
function liso(x: CanvasRenderingContext2D, pts: P[], dx = 0, dy = 0) {
  x.beginPath();
  x.moveTo(pts[0].x + dx, pts[0].y + dy);
  for (let i = 1; i < pts.length - 1; i++) x.quadraticCurveTo(pts[i].x + dx, pts[i].y + dy, (pts[i].x + pts[i + 1].x) / 2 + dx, (pts[i].y + pts[i + 1].y) / 2 + dy);
  const z = pts[pts.length - 1];
  x.lineTo(z.x + dx, z.y + dy);
}

// faixa de largura variável como polígono preenchido (borda nítida, sem "contas" de trechos sobrepostos)
function faixaVar(x: CanvasRenderingContext2D, pts: P[], w: (i: number) => number, dx = 0, dy = 0) {
  const n = pts.length;
  const esq: P[] = [], dir: P[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L, h = w(i) / 2;
    esq.push({ x: pts[i].x + nx * h + dx, y: pts[i].y + ny * h + dy });
    dir.push({ x: pts[i].x - nx * h + dx, y: pts[i].y - ny * h + dy });
  }
  x.beginPath();
  x.moveTo(esq[0].x, esq[0].y);
  for (let i = 1; i < n; i++) x.lineTo(esq[i].x, esq[i].y);
  const fimA = Math.atan2(esq[n - 1].y - dir[n - 1].y, esq[n - 1].x - dir[n - 1].x);
  x.arc(pts[n - 1].x + dx, pts[n - 1].y + dy, w(n - 1) / 2, fimA, fimA + Math.PI, true);
  for (let i = n - 1; i >= 0; i--) x.lineTo(dir[i].x, dir[i].y);
  const iniA = Math.atan2(dir[0].y - esq[0].y, dir[0].x - esq[0].x);
  x.arc(pts[0].x + dx, pts[0].y + dy, w(0) / 2, iniA, iniA + Math.PI, true);
  x.fill();
}

// a fita: contorno em tinta, azul, rosa (3/5) e branco (1/5) — as mesmas camadas e proporções da fita da linha do
// tempo (FitaVaral: 40/34/20,4/6,8), para a corda do herói e a da linha do tempo serem uma fita só
function tracar(x: CanvasRenderingContext2D, pts: P[], larg: number | ((i: number) => number), cor: Cores, contorno = true) {
  if (pts.length < 2) return;
  const passes: [string, number, number][] = [[cor.azul, 1, 0], [cor.rosa, 0.6, 0], ["#ffffff", 0.2, 0]];
  if (contorno) passes.unshift([cor.tinta, 40 / 34, 0]);
  x.lineCap = "round";
  x.lineJoin = "round";
  for (const [c, f, dy] of passes) {
    const dx = dy ? 3 : 0;
    if (typeof larg === "number") {
      x.strokeStyle = c;
      x.lineWidth = larg * f;
      liso(x, pts, dx, dy);
      x.stroke();
    } else {
      x.fillStyle = c;
      faixaVar(x, pts, (i) => Math.max(0.6, larg(i) * f), dx, dy);
    }
  }
}

const pulso = (s: number, em: number, amp: number) => { const k = fase(s, em, em + 0.32); return k > 0 && k < 1 ? amp * Math.sin(Math.PI * k) * (1 - k) * 2.6 : 0; };

// pular: âncora da linha do tempo, para quem quer ir direto aos marcos sem passar pela cena (crítica de 07/12)
// animada=false: mostra a cena já montada (o varal pronto), sem a rolagem presa nem a animação da cidade.
export function AberturaFita({ children, pular, animada = true }: { children: React.ReactNode; pular?: string; animada?: boolean }) {
  const stage = useRef<HTMLElement>(null);
  const tela = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // UM canvas opaco desenha a cena inteira (papel, íris, céu, cidade, logo, fita). Medido num celular em 07/12: cinco
    // camadas de tela cheia empilhadas (fundo, luz, cidade, fita, grão) limitavam a ~30 quadros/s; opaco, o navegador
    // nem pinta o que está por baixo.
    const st = stage.current, el = tela.current, cv = canvas.current;
    const ctx = cv?.getContext("2d", { alpha: false }), cx = ctx;
    if (!st || !el || !cv || !ctx || !cx) return;
    // texturas geradas uma vez: grão do papel (sobre a cena) e falhas de tinta do carimbo (máscara da logo)
    const textura = (tam: number, pinta: (d: Uint8ClampedArray, i: number, r: number) => void) => {
      const k = document.createElement("canvas"); k.width = k.height = tam;
      const g = k.getContext("2d")!, img = g.createImageData(tam, tam);
      for (let i = 0; i < tam * tam; i++) pinta(img.data, i * 4, Math.random());
      g.putImageData(img, 0, 0);
      return `url(${k.toDataURL()})`;
    };
    el.style.setProperty("--grao", textura(160, (d, i, r) => { const v = r > 0.5 ? 255 : 0; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = Math.round(Math.abs(r - 0.5) * 2 * 34); }));
    // a logo real é IMPRESSA uma vez numa imagem (listras da bandeira, falhas de tinta de carimbo, contorno de adesivo e
    // sombra) e depois só reposicionada. Medido num celular em 07/12: como elemento com filtro e máscara, o Chrome
    // refazia o filtro a cada quadro do pulso/recuo e a cena caía de ~40 para ~3 quadros/s.
    const logoPng = new Image();
    logoPng.src = "/logo-frente-trans-sem-fundo.png";
    let logoImg: HTMLCanvasElement | null = null, logoChave = "";
    const imprimirLogo = (K: Cores, u: number) => {
      const S = dpr * 1.25; // folga para o pulso e o carimbo, que passam um pouco do tamanho
      const w = Math.ceil(LOGO.w * u * S), h = Math.ceil(LOGO.h * u * S), m = Math.round(40 * u * S); // margem (40 px da logo) para a sombra
      const tela2 = (ww: number, hh: number) => { const k = document.createElement("canvas"); k.width = ww; k.height = hh; return [k, k.getContext("2d")!] as const; };
      // listras recortadas pela logo, com falhas de tinta
      const [lis, gl] = tela2(w, h);
      [K.azul, K.rosa, "#ffffff", K.rosa, K.azul].forEach((cor, i) => { gl.fillStyle = cor; gl.fillRect(0, (i * h) / 5, w, h / 5 + 1); });
      gl.globalCompositeOperation = "destination-in"; gl.drawImage(logoPng, 0, 0, w, h);
      gl.globalCompositeOperation = "destination-out"; gl.fillStyle = "#000";
      for (let i = 0; i < (w * h) / 90; i++) { const r = 0.6 + Math.random() * 1.1 * S; gl.fillRect(Math.random() * w, Math.random() * h, r, r); }
      // silhueta em tinta (para o contorno e a sombra)
      const [sil, gs] = tela2(w, h);
      gs.fillStyle = K.tinta; gs.fillRect(0, 0, w, h);
      gs.globalCompositeOperation = "destination-in"; gs.drawImage(logoPng, 0, 0, w, h);
      const [fin, gf] = tela2(w + 2 * m, h + 2 * m);
      gf.shadowColor = "rgba(20,23,43,0.35)"; gf.shadowBlur = 24 * S; gf.shadowOffsetY = 18 * S;
      gf.drawImage(sil, m, m);
      gf.shadowColor = "transparent";
      const o = 2 * S;
      for (const [dx, dy] of [[o, 0], [-o, 0], [0, o], [0, -o]]) gf.drawImage(sil, m + dx, m + dy);
      gf.drawImage(lis, m, m);
      logoImg = fin;
    };
    // retículas: um padrão de pontos por tinta e tom (cache pela cor, que muda com a paleta)
    const reticula = (g: CanvasRenderingContext2D, cor: string, cel: number, raio: number) => {
      const k = document.createElement("canvas"); k.width = k.height = cel * 2;
      const t = k.getContext("2d")!;
      t.fillStyle = cor;
      // grade a 45° (dois pontos por célula dupla), como na retícula de impressão
      for (const [a, b] of [[0.5, 0.5], [1.5, 1.5]]) { t.beginPath(); t.arc(a * cel, b * cel, raio, 0, 6.283); t.fill(); }
      return g.createPattern(k, "repeat")!;
    };
    // imprime uma camada da cidade uma vez numa imagem: no quadro a quadro, só se cola a imagem e se pintam as janelas
    // acesas (medido num celular em 07/12: redesenhar a cidade a cada quadro derrubava a cena para ~3 quadros/s)
    const imprimir = (camada: Camada, ci: number, K: Cores, chao: number) => {
      const ps = camada.predios;
      const x0 = Math.min(...ps.map((p) => p.x)) - 8, x1 = Math.max(...ps.map((p) => p.x + p.w)) + 8;
      const y0 = Math.min(...ps.flatMap((p) => [...p.formas.flat().map((q) => q.y), ...p.antenas.map((a) => a[2])])) - 6;
      const S = Math.min(dpr * 1.15, 8000 / (x1 - x0));
      const img = camada.img ?? document.createElement("canvas");
      img.width = Math.ceil((x1 - x0) * S); img.height = Math.ceil((chao - y0) * S);
      const g = img.getContext("2d")!;
      g.setTransform(S, 0, 0, S, -x0 * S, -y0 * S);
      g.clearRect(x0, y0, x1 - x0, chao - y0);
      const tinta = camada.tinta === "azul" ? K.azul : K.rosa, outra = camada.tinta === "azul" ? K.rosa : K.azul;
      const silhuetas = (dx: number, dy: number) => {
        g.beginPath();
        for (const p of ps) for (const f of p.formas) { g.moveTo(f[0].x + dx, f[0].y + dy); for (let i = 1; i < f.length; i++) g.lineTo(f[i].x + dx, f[i].y + dy); g.closePath(); }
      };
      // desencontro de registro: a outra tinta, chapada e clara, um pouco deslocada por baixo
      g.globalAlpha = ci ? 0.3 : 0.16; g.fillStyle = outra; silhuetas(ci ? -2.5 : 2, ci ? 1.5 : -1); g.fill();
      // a tinta da camada em retícula, e uma camada chapada leve por cima para dar corpo
      g.globalAlpha = 1; g.fillStyle = camada.tinta === "azul" ? reticula(g, tinta, 5, 1.9) : reticula(g, tinta, 6, 1.45); silhuetas(0, 0); g.fill();
      g.globalAlpha = ci ? 0.32 : 0.14; g.fillStyle = tinta; g.fill();
      // antenas e caixas d'água: traço fino de tinta
      g.globalAlpha = 0.9; g.strokeStyle = tinta; g.lineWidth = 1.6; g.beginPath();
      for (const p of ps) for (const [x, ya, yb] of p.antenas) { g.moveTo(x, ya); g.lineTo(x, yb); }
      g.stroke();
      // varandas e janelas: furos de verdade na tinta (o papel por baixo aparece, de noite e de dia)
      g.globalCompositeOperation = "destination-out"; g.globalAlpha = 0.8; g.fillStyle = "#000";
      const J = cena!.jan;
      for (const p of ps) {
        for (const [x, y, w] of p.varandas) g.fillRect(x, y, w, 2.2);
        for (let i = p.j0; i < p.j1; i++) g.fillRect(J.x[i], J.y[i], J.w, J.h);
      }
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      camada.img = img; camada.caixa = [x0, y0, x1 - x0, chao - y0];
    };
    let cena: Cena | null = null;
    let raf = 0;
    let dpr = 1;
    const flags = [...el.querySelectorAll<HTMLElement>(".hv-flag")];
    let cam = { x: 0, y: 0, z: 1, vx: 0, vy: 0, vz: 0 };

    const montar = () => {
      const W = el.clientWidth, H = el.clientHeight;
      // no celular, densidade 1,5 basta para traço e retícula (a tela de 2,8 custava quase 4× os pixels)
      dpr = Math.min(W <= 700 ? 1.5 : 2, devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const deitada = W > H;
      const base = W <= 700 ? 22 : 34; // a largura do azul na fita da linha do tempo
      const R = el.getBoundingClientRect();
      // prendedores pela posição de layout (as letras estão escondidas e giradas antes de a fita passar)
      const ob = flags[0]?.offsetParent?.getBoundingClientRect() ?? R;
      const pins = flags.map((f) => ({ x: ob.left - R.left + f.offsetLeft + f.offsetWidth / 2, y: ob.top - R.top + f.offsetTop - 26 + 40 * 0.32 }));

      // ---- a logo na tela ----
      const alturaLogo = deitada ? H * 0.74 : Math.min(H * 0.5, W * 0.92 * (LOGO.h / LOGO.w));
      const u = alturaLogo / LOGO.h;
      const c = { x: W * (deitada ? 0.62 : 0.5), y: H * (deitada ? 0.5 : 0.44) };
      const r = LOGO.anel * u;
      // a logo é rasterizada no tamanho final (o filtro de contorno roda uma vez; o pulso só mexe no transform)
      const Q = (x: number, y: number): P => ({ x: c.x + x * r, y: c.y + y * r });
      const pol = (deg: number, d: number) => Q(Math.cos((deg * Math.PI) / 180) * d, Math.sin((deg * Math.PI) / 180) * d);
      const desl = (p: P, deg: number, d: number) => ({ x: p.x + Math.cos((deg * Math.PI) / 180) * d * r, y: p.y + Math.sin((deg * Math.PI) / 180) * d * r });
      const arco = (a: number, b: number) => { const o: P[] = []; for (let g = a; g < b; g += 22.5) o.push(pol(g, 1)); o.push(pol(b, 1)); return o; };
      const seta = (ang: number, d: number) => {
        const T = pol(ang, d);
        return [T, desl(T, ang + 144, 0.9), desl(T, ang + 180, 0.12), desl(T, ang + 216, 0.9), T];
      };

      // 1. em repouso: um cachinho entre os prédios, embaixo à esquerda
      const ry = deitada ? 0.84 : 0.74;
      const rx = deitada ? 1 : 2.2;
      const resto = [
        { x: 0.04 * W * rx, y: (ry + 0.02) * H }, { x: 0.1 * W * rx, y: (ry - 0.04) * H }, { x: 0.17 * W * rx, y: ry * H },
        { x: 0.15 * W * rx, y: (ry + 0.07) * H }, { x: 0.09 * W * rx, y: (ry + 0.04) * H }, { x: 0.11 * W * rx, y: (ry - 0.05) * H },
      ];
      // 2. sobe por entre os prédios e dá uma volta pelo meio de onde vai nascer o anel
      const voo = [{ x: 0.24 * W * rx, y: (ry - 0.14) * H }, Q(-1.7, 1.4), Q(-0.7, 0.75), Q(0.25, 0.6), Q(0.55, 0.0), Q(0.1, -0.5), Q(-0.45, -0.25), Q(-0.6, -0.85)];
      // 3. o anel; 4. seta NE; 5. cruz S; 6. seta com cruz NO
      const circ = arco(-90, 360 + NE);
      const ne = [pol(NE, 1.45), ...seta(NE, 2.43), pol(NE, 1.5), pol(NE, 1.05)];
      const XS = Q(0, 1.61);
      const sul = [...arco(NE + 20, 90), Q(0, 1.3), XS, Q(-0.62, 1.61), XS, Q(0.62, 1.61), XS, Q(0, 2.27), Q(0.02, 1.45), Q(0, 1.03)];
      const X = pol(NO, 1.58);
      const T2 = pol(NO, 2.47);
      const no = [...arco(112.5, NO), pol(NO, 1.3), X, desl(X, NO - 90, 0.45), X, desl(X, NO + 90, 0.45), X, pol(NO, 1.9), ...seta(NO, 2.47)];

      // 7. a fita se solta da ponta da seta, passa por cima da logo e sai pela direita
      const rows: P[][] = [];
      for (const p of pins) { const row = rows.at(-1); if (row && Math.abs(row.at(-1)!.y - p.y) < 40) row.push(p); else rows.push([p]); }
      const cima = [...rows[0]].reverse(); // NOSSA, da direita para a esquerda
      const baixo = rows.slice(1).flat(); // TRAJETÓRIA, da esquerda para a direita
      const y1 = rows[0][0].y;
      const v0 = { x: W + 40, y: y1 - 50 };
      const flor = [desl(T2, 250, 0.9), { x: c.x, y: T2.y - 1.0 * r }, { x: c.x + 2.2 * r, y: T2.y - 0.6 * r }, { x: W * 0.97, y: (T2.y - 0.3 * r + v0.y) / 2 }, v0];
      const desenho = spline([...resto, ...voo, ...circ, ...ne, ...sul, ...no, ...flor]);

      // 8. o varal em S: NOSSA ← curva larga na margem esquerda → TRAJETÓRIA → contorna pela direita e por baixo do
      // texto → desce pela margem esquerda, onde a fita da linha do tempo continua
      // a mesma margem que a fita da linha do tempo usa (a das fileiras de anos), para as duas se encontrarem
      const inn = (el.closest(".hv")?.querySelector<HTMLElement>(".hv-row .in") ?? el.querySelector<HTMLElement>(".in")!).getBoundingClientRect();
      const m = Math.min(90, Math.max(12, (inn.left - R.left) * 0.55));
      const idx = el.querySelector<HTMLElement>(".hv-idx")?.getBoundingClientRect();
      const fundoTexto = idx ? idx.bottom - R.top - (el.classList.contains("fim") ? 0 : 24) : H * 0.7;
      const v: P[] = [v0];
      vao(v0, cima[0], v, 0.09);
      for (let i = 1; i < cima.length; i++) vao(cima[i - 1], cima[i], v);
      if (baixo.length) {
        const a = cima.at(-1)!, b = baixo[0];
        const xL = Math.max(base / 2 + 4, m * 0.55);
        const k = Math.max((Math.min(a.x, b.x) - xL) / 0.75, (b.y - a.y) * 0.6);
        v.push(...bezier(a, { x: a.x - k, y: a.y + 6 }, { x: b.x - k, y: b.y - 6 }, b, 40).slice(1));
        for (let i = 1; i < baixo.length; i++) vao(baixo[i - 1], baixo[i], v);
        const d = baixo.at(-1)!;
        const xR = Math.min(W - base / 2 - 6, d.x + Math.max(40, (W - d.x) * 0.6));
        const ys = Math.min(H - base, Math.max(fundoTexto + 0.05 * H, d.y + 0.15 * H));
        const P1 = { x: (xR + m) / 2, y: ys };
        v.push(...bezier(d, { x: xR + (xR - d.x) * 0.4, y: d.y + 4 }, { x: xR, y: ys }, P1, 40).slice(1));
        v.push(...bezier(P1, { x: m + (P1.x - m) * 0.4, y: ys }, { x: m, y: ys }, { x: m, y: Math.min(H + 40, ys + 0.1 * H) }, 30).slice(1));
      } else {
        const a = cima.at(-1)!;
        v.push(...bezier(a, { x: m, y: a.y }, { x: m, y: a.y + 40 }, { x: m, y: a.y + 0.2 * H }, 30).slice(1));
      }
      v.push({ x: m, y: H + 80 });

      // marcos achados no traço ANTES de alisar (o alisado encolhe as pontas das setas e enganaria a busca);
      // o alisado mantém a contagem de pontos, então os índices continuam valendo
      const d1 = reamostrar(desenho, 2);
      const v1 = reamostrar(v, 2).slice(1);
      const cru = [...d1, ...v1];
      const perto = (p: P, de = 0, ate = cru.length) => {
        let bi = de, bd = Infinity;
        for (let i = de; i < ate; i++) { const dd = (cru[i].x - p.x) ** 2 + (cru[i].y - p.y) ** 2; if (dd < bd) { bd = dd; bi = i; } }
        return bi;
      };
      const iVar = d1.length - 1;
      const iRest = perto(resto.at(-1)!, 0, iVar);
      const iCirc = perto(circ[0], iRest, iVar);
      const iSym = perto(T2, perto(no[0], iCirc + 60, iVar), iVar);
      const k = Math.max(3, Math.round((10 * r) / 170));
      const pts = alisar([...alisar(d1, k, 5), ...v1], 4, 2);
      const acc = [0];
      for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
      const pinos = pins.map((p) => acc[perto(p, iVar)]);

      // ---- a cidade: duas camadas impressas. Atrás, torres altas em retícula rosa; na frente, prédios baixos em
      // retícula azul, com janelas estreitas em grade. Silhuetas de arquitetura (sem afirmar geografia). ----
      const hash = (i: number, n: number) => { const s = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return s - Math.floor(s); };
      const esc = Math.min(W, H) / 900;
      const alto = deitada ? H : Math.min(H, W * 1.5);
      const chao = H + 6;
      const jw = Math.max(3, 5 * esc), jh = Math.max(6, 11 * esc), gx = Math.max(5, 8 * esc), gy = Math.max(6, 10 * esc);
      const jx: number[] = [], jy: number[] = [], jc: number[] = [];
      let semente = 1;
      const camadas: Camada[] = ([
        { z: 0.55, tinta: "rosa", hMin: 0.18, hMax: 0.46, wMin: 0.035, wMax: 0.075, janelas: false },
        { z: 0.85, tinta: "azul", hMin: 0.07, hMax: 0.25, wMin: 0.05, wMax: 0.11, janelas: true },
      ] as const).map(({ z, tinta, hMin, hMax, wMin, wMax, janelas }) => {
        const predios: Predio[] = [];
        for (let x = -0.9 * W; x < 1.9 * W; ) {
          const w = Math.max(28, lerp(wMin, wMax, hash(semente, 1)) * Math.max(W, 700));
          let h = lerp(hMin, hMax, hash(semente, 2) ** 1.3) * alto;
          const tipo = Math.floor(hash(semente, 6) * 4); // 0 torre escalonada, 1 caixa d'água, 2 telhado, 3 lâmina
          if (tipo === 2) h = Math.min(h, 0.12 * alto);
          const topo = chao - h;
          const formas: P[][] = [], antenas: [number, number, number][] = [], varandas: [number, number, number][] = [];
          let corpoTopo = topo;
          if (tipo === 0) {
            const d = h * 0.1, m = w * 0.16;
            formas.push([{ x, y: chao }, { x, y: topo + d }, { x: x + m, y: topo + d }, { x: x + m, y: topo }, { x: x + w - m, y: topo }, { x: x + w - m, y: topo + d }, { x: x + w, y: topo + d }, { x: x + w, y: chao }]);
            antenas.push([x + w * (0.3 + 0.4 * hash(semente, 7)), topo, topo - Math.min(60, h * 0.16)]);
            corpoTopo = topo + d;
          } else if (tipo === 1) {
            formas.push([{ x, y: chao }, { x, y: topo }, { x: x + w, y: topo }, { x: x + w, y: chao }]);
            const cw = Math.min(26, w * 0.3), ch = cw * 0.7, cx0 = x + w * (0.2 + 0.4 * hash(semente, 8));
            formas.push([{ x: cx0, y: topo - ch * 0.45 }, { x: cx0, y: topo - ch * 1.45 }, { x: cx0 + cw, y: topo - ch * 1.45 }, { x: cx0 + cw, y: topo - ch * 0.45 }]);
            antenas.push([cx0 + 3, topo, topo - ch * 0.45], [cx0 + cw - 3, topo, topo - ch * 0.45]);
          } else if (tipo === 2) {
            const cume = Math.min(w * 0.32, 40);
            formas.push([{ x, y: chao }, { x, y: topo + cume }, { x: x + w / 2, y: topo }, { x: x + w, y: topo + cume }, { x: x + w, y: chao }]);
            corpoTopo = topo + cume;
          } else {
            formas.push([{ x, y: chao }, { x, y: topo }, { x: x + w, y: topo }, { x: x + w, y: chao }]);
            for (let y = topo + 10; y < chao - 6; y += Math.max(9, 14 * esc)) varandas.push([x + 4, y, w - 8]);
          }
          const j0 = jx.length;
          if (janelas && tipo !== 3) {
            const pad = Math.max(7, w * 0.13);
            const cols = Math.max(1, Math.floor((w - 2 * pad + gx) / (jw + gx)));
            const lin = Math.max(1, Math.floor((chao - corpoTopo - pad + gy) / (jh + gy)));
            const sobra = (w - cols * (jw + gx) + gx) / 2;
            for (let a = 0; a < lin; a++) for (let b = 0; b < cols; b++) {
              if (hash(semente * 31 + a * 7 + b, 3) > 0.62) continue;
              jx.push(x + sobra + b * (jw + gx));
              jy.push(corpoTopo + pad * 0.7 + a * (jh + gy));
              jc.push(Math.floor(hash(semente * 13 + a + b * 5, 4) * 3));
            }
          }
          predios.push({ x, w, formas, antenas, varandas, j0, j1: jx.length });
          x += w + 2 + hash(semente, 5) * 8;
          semente++;
        }
        return { z, tinta, predios };
      });
      const nj = jx.length;
      const jan = { x: Float32Array.from(jx), y: Float32Array.from(jy), w: jw, h: jh, cor: Uint8Array.from(jc), luz: new Float32Array(nj), piso: new Float32Array(nj) };

      const estrelas = Array.from({ length: deitada ? 90 : 50 }, (_, i) => ({
        x: (hash(i, 11) * 1.6 - 0.3) * W, y: (hash(i, 12) * 0.9 - 0.25) * H, z: 0.25 + hash(i, 13) * 0.6, f: hash(i, 14) * 6.28, cor: Math.floor(hash(i, 15) * 3),
      }));
      const primeira = !cena;
      cena = {
        W, H, base, larg: 0.24 * r, zoom: deitada ? 1.7 : 1.5, chao, centro: c, r, u, pts, acc, pinos, estrelas, camadas, jan, lua: null, luaCor: "", repouso: pts[iRest],
        Lrest: acc[iRest], Lcirc: acc[iCirc], Lsym: acc[iSym], Lvar: acc[iVar], Ltot: acc.at(-1)!,
      };
      if (primeira) cam = { x: pts[iRest].x, y: pts[iRest].y, z: cena.zoom, vx: 0, vy: 0, vz: 0 };
    };

    let cor: Cores | null = null;
    const lerCores = (): Cores => {
      const cs = getComputedStyle(el);
      const v = (n: string, d: string) => cs.getPropertyValue(n).trim() || d;
      const azul = v("--blue", "#5bcefa"), rosa = v("--pink", "#f5a9b8"), creme = v("--cream", "#fff7f0"), noite = v("--noite", "#14172b"), tinta = v("--ink", "#14172b");
      return { azul, rosa, creme, noite, tinta, rgb: { azul: rgbDe(azul), rosa: rgbDe(rosa), creme: rgbDe(creme), noite: rgbDe(noite) } };
    };
    const indice = (c: Cena, L: number) => { const i = c.acc.findIndex((a) => a >= L); return i < 0 ? c.pts.length - 1 : i; };

    let T = 0, V = 0, ultimo = performance.now(), quadro = 0;
    let sc = -1, scAnt = -1; // segundos de clímax (relógio próprio: acelera se a pessoa segue rolando)
    let visto = false;
    let irisS = 0, someS = 1, surgeS = 0; // suavizados: voltar rolando não apaga nada de uma vez
    let hC = 0, vC = 0;
    const tranco = { x: 0, y: 0, vx: 0, vy: 0 };
    let faixas: Faixa[] = [];
    let fogos: Fogo[] = [];

    const frame = (agora: number) => {
      raf = requestAnimationFrame(frame);
      if (!cena) return;
      const c = cena;
      const R = st.getBoundingClientRect();
      if (R.bottom < 0 || R.top > innerHeight) { ultimo = agora; return; } // fora da tela: nada roda
      const parado = !animada || document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
      // estados de chegada: quem chega pela metade de baixo (voltando da linha do tempo, link de âncora, recarga) vê a
      // cena pronta; quem passa da cena antes de ela acabar (a página já rola para a linha do tempo) também
      const finalizar = (h = c.Ltot) => {
        T = 1; V = 0; sc = Math.max(sc, C.solta + 3); scAnt = sc; hC = h; vC = 0;
        cam = { x: c.W / 2, y: c.H / 2, z: 1, vx: 0, vy: 0, vz: 0 }; irisS = 1; someS = 0; faixas = []; fogos = [];
      };
      const alvoAgora = clamp(-R.top / Math.max(1, R.height - innerHeight));
      // onde a corda do varal está para uma fração t da cena
      const cordaEm = (t: number) => {
        const u = fase(t, VARAL, FIM_VARAL);
        return u < FLOR ? c.Lsym + (u / FLOR) * (c.Lvar - c.Lsym) : c.Lvar + ((u - FLOR) / (1 - FLOR)) * (c.Ltot - c.Lvar);
      };
      if (!visto) { visto = true; if (!parado && alvoAgora > VARAL) { finalizar(cordaEm(alvoAgora)); T = alvoAgora; } }
      if (!parado && R.bottom < innerHeight - 2 && (sc < C.solta || hC < c.Ltot - 4)) finalizar();
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      const s = agora / 1000;
      const tempo = parado ? 0 : s;
      let alvo = 1;
      if (!parado) {
        alvo = alvoAgora;
        V += (60 * (alvo - T) - 13 * V) * dt;
        T += V * dt;
      } else { T = 1; V = 0; }
      const t = clamp(T);
      el.dataset.t = alvo > 0.012 ? "on" : "";
      if (!cor || quadro % 30 === 0) cor = lerCores(); // a paleta pode mudar sem recarregar
      quadro++;
      const K = cor;

      // ---- quanto do traço já foi desenhado ----
      let head = c.Lrest + fase(t, 0, T_SYM) * (c.Lsym - c.Lrest);
      scAnt = sc;
      if (parado) { sc = 99; hC = c.Ltot; vC = 0; }
      else if (sc < 0 && head >= c.Lsym - 1) sc = 0;
      else if (sc >= 0 && alvo < T_SYM - 0.05) { sc = -1; faixas = []; fogos = []; c.jan.piso.fill(0); } // voltou: a cena se refaz
      else if (sc >= 0) sc += dt * (alvo > VARAL + 0.04 ? 2.5 : 1); // já rolando para o varal: o clímax se apressa
      const solta = sc >= C.solta;
      const alvoC = cordaEm(t);
      if (!parado) {
        if (!solta) { hC = c.Lsym; vC = 0; }
        else {
          const k = alvo > FIM_VARAL - 0.04 ? 140 : 38; // perto do fim da cena, a corda alcança a rolagem depressa
          vC += (k * (alvoC - hC) - 1.8 * Math.sqrt(k) * vC) * dt; hC += vC * dt; hC = clamp(hC, c.Lsym, c.Ltot);
        }
      }
      if (solta || parado) head = hC;
      const fim = indice(c, head) + 1;

      // ---- câmera ----
      const recuo = suave(fase(head, c.Lcirc - (c.Lcirc - c.Lrest) * 0.1, c.Lcirc + (c.Lsym - c.Lcirc) * 0.85));
      const ponta = c.pts[Math.min(c.pts.length - 1, fim - 1)];
      const alvoCam = parado || sc >= 0
        ? { x: c.W / 2, y: c.H / 2, z: 1 }
        : { x: lerp(ponta.x, c.W / 2, recuo), y: lerp(ponta.y, c.H / 2, recuo), z: lerp(c.zoom, 1, recuo) };
      if (parado) cam = { x: alvoCam.x, y: alvoCam.y, z: 1, vx: 0, vy: 0, vz: 0 };
      else {
        cam.vx += (28 * (alvoCam.x - cam.x) - 10.5 * cam.vx) * dt; cam.x += cam.vx * dt;
        cam.vy += (28 * (alvoCam.y - cam.y) - 10.5 * cam.vy) * dt; cam.y += cam.vy * dt;
        cam.vz += (28 * (alvoCam.z - cam.z) - 10.5 * cam.vz) * dt; cam.z += cam.vz * dt;
      }
      const chute = (em: number, f: number) => { if (!parado && sc >= em && scAnt < em) { tranco.vy += f * c.r; tranco.vx += f * c.r * 0.4; } };
      chute(C.pulso1, 1.4); chute(C.pulso2, 2.4);
      tranco.vx += (-260 * tranco.x - 22 * tranco.vx) * dt; tranco.x += tranco.vx * dt;
      tranco.vy += (-260 * tranco.y - 22 * tranco.vy) * dt; tranco.y += tranco.vy * dt;
      const Z = cam.z;
      const ox = c.W / 2 - cam.x * Z + tranco.x, oy = c.H / 2 - cam.y * Z + tranco.y;
      const projeta = (x: CanvasRenderingContext2D, e: number) => x.setTransform(Z * e, 0, 0, Z * e, ox * e, oy * e);

      const vivo = (i: number) => {
        const L = c.acc[i];
        const amp = L < c.Lcirc ? 6 : L < c.Lsym ? 1.6 : 0;
        if (!amp) return c.pts[i];
        return { x: c.pts[i].x + amp * Math.sin(tempo * 1.3 + L * 0.008), y: c.pts[i].y + amp * Math.cos(tempo * 1.1 + L * 0.011) };
      };
      // chicote: depois de solta, a fita ondula na transversal e a onda morre
      const ponto = (i: number) => {
        const p = vivo(i), L = c.acc[i];
        if (!solta || L < c.Lsym || L > c.Lvar + 200) return p;
        const tau = sc - C.solta, a = 0.5 * c.r * Math.exp(-2.6 * tau) * fase(L, c.Lsym, c.Lsym + 60) * (1 - fase(L, c.Lvar, c.Lvar + 200));
        const q = c.pts[Math.min(c.pts.length - 1, i + 1)], n = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        const w = a * Math.sin(L * 0.012 - tau * 14);
        return { x: p.x - ((q.y - p.y) / n) * w, y: p.y + ((q.x - p.x) / n) * w };
      };

      // ---- luz do dia, ondas, quanto a cidade ainda aparece ----
      const passo = 1 - Math.exp(-dt * 6);
      irisS = parado ? 1 : irisS + (saida(fase(sc, C.iris, C.iris + C.irisDur)) - irisS) * (sc >= 0 ? 1 : passo);
      const iris = irisS;
      const escuro = 1 - iris;
      const desbota = parado ? 1 : solta ? suave(fase(hC, c.Lsym, c.Lsym + (c.Ltot - c.Lsym) * 0.3)) : 0;
      const vistaCidade = 1 - desbota;
      const diag = Math.hypot(c.W, c.H);
      const ondas = parado || sc < 0 ? [] : [
        { k: fase(sc, C.pulso1, C.pulso1 + 0.6), max: 3.6 * c.r, piso: 0.55 },
        { k: fase(sc, C.pulso2, C.pulso2 + 1.25), max: diag * 1.1, piso: 0.95 },
      ].filter((o) => o.k > 0 && o.k < 1).map((o) => ({ ...o, raio: saida(o.k) * o.max }));

      // ---- janelas: acendem perto da ponta da fita e quando a onda passa; depois ficam acesas num piso ----
      // ---- a dança em repouso: a ponta segue uma roseta de laçadas (dois giros em sentidos opostos e frequências que não
      // se fecham, então a figura gira e muda devagar, como fita de ginástica), e a fita é o rastro dos últimos 5,5 s (uma volta e pouco: a figura inteira se lê) ----
      const danca = parado ? 0 : 1 - suave(fase(T, 0.002, 0.05));
      const ND = 260;
      const rastro: P[] = [];
      if (danca > 0.001) {
        const R0 = c.r * (c.W > c.H ? 0.62 : 0.85), C0 = c.repouso;
        for (let i = 0; i < ND; i++) {
          const tt = tempo * 1.3 - 5.5 * 1.3 * (1 - i / (ND - 1));
          const amp = 1 + 0.18 * Math.sin(tt * 0.23);
          rastro.push({
            x: C0.x + R0 * amp * (0.95 * Math.cos(tt) + 0.42 * Math.cos(-2.42 * tt)),
            y: C0.y + R0 * amp * (0.62 * Math.sin(tt) + 0.42 * Math.sin(-2.42 * tt)) - R0 * 0.35,
          });
        }
      }
      const J = c.jan, Rl = 1.25 * c.r, ponta2 = danca > 0.5 ? rastro[ND - 1] : ponto(Math.max(0, fim - 1));
      for (let i = 0; i < J.luz.length; i++) {
        const wx = J.x[i] + J.w / 2, wy = J.y[i] + J.h / 2;
        if (!solta && !parado) {
          const d = Math.hypot(wx - ponta2.x, wy - ponta2.y);
          if (d < Rl) { J.luz[i] = Math.max(J.luz[i], 1.15 - (d / Rl) * 0.6); J.piso[i] = Math.max(J.piso[i], 0.32); }
        }
        if (ondas.length) {
          const dc = Math.hypot(wx - c.centro.x, wy - c.centro.y);
          for (const o of ondas) if (Math.abs(dc - o.raio) < c.r * 0.6) { J.luz[i] = 1.4; J.piso[i] = Math.max(J.piso[i], o.piso); }
        }
        J.luz[i] = Math.max(J.piso[i], J.luz[i] - dt * 0.9);
      }

      // ---- o papel: tinta escura; no amanhecer, o creme abre em íris a partir do centro do símbolo ----
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.globalAlpha = 1;
      cx.fillStyle = K.noite;
      cx.fillRect(0, 0, c.W, c.H);
      const raioLuz = parado ? diag * 2 : iris * diag * 1.05 * Z;
      if (raioLuz > 0.5) {
        cx.fillStyle = K.creme;
        cx.beginPath(); cx.arc(c.centro.x * Z + ox, c.centro.y * Z + oy, raioLuz, 0, 6.283); cx.fill();
      }
      if (vistaCidade > 0.01) {
        // estrelas: pontos mínimos de tinta, sem brilho
        if (escuro > 0.01) {
          for (const e of c.estrelas) {
            const z = e.z * Z;
            const xx = ((((c.W / 2 + (e.x - cam.x) * z + tranco.x * e.z) % (c.W * 1.3)) + c.W * 1.3) % (c.W * 1.3)) - c.W * 0.15;
            const yy = c.H / 2 + (e.y - cam.y) * z + tranco.y * e.z;
            cx.globalAlpha = (0.35 + 0.35 * Math.sin(tempo * 1.3 + e.f * 3) ** 2) * escuro * vistaCidade;
            cx.fillStyle = e.cor === 0 ? K.creme : e.cor === 1 ? K.azul : K.rosa;
            cx.fillRect(xx, yy, 1.6, 1.6);
          }
        }
        // a lua em retícula: o meio-tom engrossa para o centro. Fica onde o anel vai nascer e acende no clímax.
        if (!c.lua || c.luaCor !== K.rosa) {
          const R0 = c.r * 0.86, cel = Math.max(5, c.r / 22), k = document.createElement("canvas");
          k.width = k.height = Math.ceil(R0 * 2 + cel * 2);
          const g = k.getContext("2d")!, m = k.width / 2;
          g.fillStyle = K.rosa;
          for (let y = -R0; y <= R0; y += cel) for (let x = -R0 + ((Math.round(y / cel) % 2) * cel) / 2; x <= R0; x += cel) {
            const d = Math.hypot(x, y) / R0;
            if (d > 1) continue;
            g.beginPath(); g.arc(m + x, m + y, cel * 0.5 * (1 - d * d) ** 0.6, 0, 6.283); g.fill();
          }
          c.lua = k; c.luaCor = K.rosa;
        }
        const lz = 0.3, Zl0 = 1 + (Z - 1) * lz;
        const lx0 = c.W / 2 + (c.centro.x - (c.W / 2 + (cam.x - c.W / 2) * lz)) * Zl0, ly0 = c.H / 2 + (c.centro.y - (c.H / 2 + (cam.y - c.H / 2) * lz)) * Zl0;
        const luaLuz = 0.32 + 0.68 * suave(fase(sc, 0, 0.3));
        cx.globalAlpha = luaLuz * vistaCidade * (1 - 0.6 * iris);
        cx.globalCompositeOperation = iris > 0.5 ? "multiply" : "screen";
        const lt = c.lua.width * Zl0;
        cx.drawImage(c.lua, lx0 - lt / 2 + tranco.x * lz, ly0 - lt / 2 + tranco.y * lz, lt, lt);
        cx.globalCompositeOperation = "source-over";
        // prédios: a camada impressa (cache) colada com a câmera; por cima, só as janelas acesas
        const corJan = [K.creme, K.azul, K.rosa];
        const chave = `${K.azul}|${K.rosa}|${dpr}`;
        c.camadas.forEach((camada, ci) => {
          if (camada.chave !== chave || !camada.img) { imprimir(camada, ci, K, c.chao); camada.chave = chave; }
          const Zl = 1 + (Z - 1) * camada.z;
          const lx = c.W / 2 + (cam.x - c.W / 2) * camada.z, ly = c.H / 2 + (cam.y - c.H / 2) * camada.z;
          const tx = c.W / 2 - lx * Zl + tranco.x * camada.z, ty = c.H / 2 - ly * Zl + tranco.y * camada.z;
          cx.setTransform(dpr * Zl, 0, 0, dpr * Zl, dpr * tx, dpr * ty);
          const [bx0, by0, bw, bh] = camada.caixa!;
          cx.globalAlpha = vistaCidade;
          cx.drawImage(camada.img!, bx0, by0, bw, bh);
          if (escuro <= 0.01) return;
          for (let cor = 0; cor < 3; cor++) {
            cx.fillStyle = corJan[cor];
            for (const p of camada.predios) {
              if (p.j1 === p.j0 || (p.x + p.w) * Zl + tx < -20 || p.x * Zl + tx > c.W + 20) continue;
              for (let i = p.j0; i < p.j1; i++) {
                if (J.cor[i] !== cor) continue;
                const l = Math.min(1, J.luz[i]);
                if (l < 0.05) continue;
                cx.globalAlpha = l * escuro * vistaCidade;
                cx.fillRect(J.x[i], J.y[i], J.w, J.h);
              }
            }
          }
        });
        cx.globalAlpha = 1;
        // ondas da rotatória: dois anéis pontilhados (retícula em linha) saindo do símbolo
        projeta(cx, dpr);
        cx.lineCap = "round";
        for (const o of ondas) {
          const a = (1 - o.k) ** 1.2 * vistaCidade;
          for (const [tom, dr, lw] of [[K.azul, 0, 0.5], [K.rosa, -0.4, 0.36]] as const) {
            cx.globalAlpha = a;
            cx.strokeStyle = tom;
            cx.lineWidth = c.base * lw;
            cx.setLineDash([0.1, c.base * lw * (c.W <= 700 ? 3.4 : 1.9)]); // no celular, menos pontos por anel
            cx.beginPath(); cx.arc(c.centro.x, c.centro.y, Math.max(1, o.raio + dr * c.r), 0, 6.283); cx.stroke();
          }
        }
        cx.setLineDash([]);
        cx.globalAlpha = 1;
      }

      // ---- a logo: cai como carimbo (chega grande e inclinada, bate e assenta em 0,2 s), pulsa, recua e some.
      // Desenhada no canvas da fita, por baixo dela ----
      const pulsos = sc < 0 ? 0 : pulso(sc, C.pulso1, 0.08) + pulso(sc, C.pulso2, 0.13);
      surgeS += ((sc < 0 || parado ? 0 : fase(sc, C.logo, C.logo + 0.2)) - surgeS) * (sc >= 0 || parado ? 1 : passo);
      const surge = surgeS, bate = (1 - surge) ** 2;
      if (!parado && sc >= C.logo + 0.2 && scAnt < C.logo + 0.2) tranco.vy += 1.6 * c.r; // a batida do carimbo
      const recua = solta ? suave(fase(hC, c.Lsym + 1, c.Lsym + (c.Lvar - c.Lsym) * 0.85)) : 0;
      const opLogo = parado ? 0 : Math.min(1, surge * 5) * (1 - recua);

      // ---- a fita (no mesmo canvas, por cima da cidade) ----
      projeta(ctx, dpr);
      if (opLogo > 0.005) {
        const ch = `${K.azul}|${K.rosa}|${K.tinta}|${c.u}|${dpr}`;
        if (logoChave !== ch && logoPng.complete && logoPng.naturalWidth) { imprimirLogo(K, c.u); logoChave = ch; }
        if (logoImg) {
          const e = (1 + 0.45 * bate + pulsos) * (1 - 0.35 * recua), m = 40;
          ctx.save();
          ctx.translate(c.centro.x, c.centro.y - recua * c.r * 0.8);
          ctx.rotate((-9 * bate * Math.PI) / 180);
          ctx.scale(e, e);
          ctx.globalAlpha = opLogo;
          ctx.drawImage(logoImg, -(LOGO.cx + m) * c.u, -(LOGO.cy + m) * c.u, (LOGO.w + 2 * m) * c.u, (LOGO.h + 2 * m) * c.u);
          ctx.restore();
        }
      }
      someS += ((sc < 0 ? 1 : 1 - suave(fase(sc, C.logo, C.logo + 0.35))) - someS) * (sc >= 0 ? 1 : passo); // o traço do símbolo vira a logo
      const some = someS;
      const grupos: [number, number, number][] = [
        [0, c.Lcirc, some * (1 - fase(head, c.Lcirc + (c.Lsym - c.Lcirc) * 0.15, c.Lcirc + (c.Lsym - c.Lcirc) * 0.55))],
        [c.Lcirc, c.Lsym, some],
        [c.Lsym, c.Lvar, 1 - fase(head, c.Lvar + (c.Ltot - c.Lvar) * 0.02, c.Lvar + (c.Ltot - c.Lvar) * 0.22)],
        [c.Lvar, c.Ltot, 1],
      ];
      const respira = c.larg * (1 + 0.05 * Math.sin(tempo * 1.6));
      if (danca > 0.001) {
        // a dança se transforma no traço: cada ponto do rastro vai para o ponto correspondente do que já foi desenhado
        const n = Math.max(2, fim);
        const fita = rastro.map((p, i) => {
          const q = ponto(Math.min(n - 1, Math.round((i / (ND - 1)) * (n - 1))));
          return { x: lerp(q.x, p.x, danca), y: lerp(q.y, p.y, danca) };
        });
        tracar(ctx, fita, (j: number) => respira * (0.12 + 0.88 * suave(Math.min(1, j / (ND * 0.45)))), K);
      }
      for (const [a, b, alfa] of danca > 0.001 ? [] : grupos) {
        if (alfa <= 0.01) continue;
        const i0 = indice(c, a);
        const i1 = Math.min(fim, indice(c, b) + 1);
        if (i1 - i0 < 2) continue;
        const seg: P[] = [];
        for (let i = i0; i < i1; i++) seg.push(ponto(i));
        ctx.globalAlpha = alfa;
        if (a === 0) { // a cauda afina até a ponta
          const cauda = Math.min(seg.length - 1, 45);
          tracar(ctx, seg, (j: number) => respira * (j < cauda ? 0.2 + 0.8 * suave(j / cauda) : 1), K);
        } else if (a === c.Lsym) { // a fita solta afina da largura do símbolo para a do varal
          const ate = c.Lsym + (c.Lvar - c.Lsym) * 0.6;
          tracar(ctx, seg, (j: number) => lerp(c.larg, c.base, suave(fase(c.acc[Math.min(c.acc.length - 1, i0 + j)], c.Lsym, ate))), K);
        } else tracar(ctx, seg, a === c.Lvar ? c.base : respira, K);
      }
      ctx.globalAlpha = 1;

      // ---- clímax: clarão, faixas, fogos ----
      if (sc >= 0 && !parado) {
        // explosão de retícula (no lugar de um clarão de luz): anéis de pontos que nascem do centro e afinam ao abrir
        for (const [em, dur, alcance, tom] of [[0, 0.55, 2.8, K.creme], [C.pulso2, 0.6, 4.2, K.rosa]] as const) {
          const k = fase(sc, em, em + dur);
          if (k <= 0 || k >= 1) continue;
          const R0 = saida(k) * alcance * c.r, cel = Math.max(9, c.r / 10);
          ctx.fillStyle = tom;
          const aneis = c.W <= 700 ? 5 : 9; // menos pontos no celular
          for (let anel = 1; anel <= aneis; anel++) {
            const rr = (R0 * anel) / aneis, n = Math.max(6, Math.round((6.283 * rr) / (c.W <= 700 ? cel * 1.6 : cel)));
            const pt = cel * 0.42 * (1 - anel / (aneis + 1)) * (1 - k);
            if (pt < 0.4) continue;
            ctx.beginPath();
            for (let q = 0; q < n; q++) { const ang = (q / n) * 6.283 + anel * 0.37; ctx.moveTo(c.centro.x + Math.cos(ang) * rr + pt, c.centro.y + Math.sin(ang) * rr); ctx.arc(c.centro.x + Math.cos(ang) * rr, c.centro.y + Math.sin(ang) * rr, pt, 0, 6.283); }
            ctx.fill();
          }
        }
        // tiras da bandeira saem do anel com o segundo pulso; cada telhado dispara um fogo quando a onda chega nele
        if (sc >= C.pulso2 && scAnt < C.pulso2) {
          const n = c.W > c.H ? 16 : 10;
          faixas = Array.from({ length: n }, (_, i) => {
            const ang = (i / n) * 6.283 + Math.sin(i * 9.7) * 0.25, vel = (3.5 + ((i * 37) % 10) / 3) * c.r;
            return { x: c.centro.x + Math.cos(ang) * c.r * 1.1, y: c.centro.y + Math.sin(ang) * c.r * 1.1, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel - c.r,
              a: ang, va: (i % 2 ? 1 : -1) * (4 + (i % 5)), len: c.r * (0.5 + (i % 3) * 0.2), cor: i };
          });
          const nf = c.W > c.H ? 11 : 6;
          fogos = Array.from({ length: nf }, (_, i) => {
            const x = c.W * (0.06 + (0.88 * i) / (nf - 1)) + Math.sin(i * 4.1) * c.W * 0.03;
            const y0 = c.H * (0.9 + 0.05 * Math.sin(i * 2.3));
            const apice = c.H * (0.1 + 0.28 * ((Math.sin(i * 7.7) + 1) / 2));
            const g = 1.5 * c.H;
            return { em: C.pulso2 + 0.06 + (Math.abs(x - c.centro.x) / c.W) * 0.7, x, y: y0, vx: (x - c.centro.x) * 0.12, vy: -Math.sqrt(2 * g * (y0 - apice)), rastro: [], estouro: -1, faiscas: [] };
          });
        }
        const idade = sc - C.pulso2;
        if (faixas.length && idade >= 0 && idade < 1.6) {
          ctx.globalAlpha = 1 - suave(fase(idade, 0.7, 1.6));
          for (const f of faixas) {
            f.vx *= 1 - 1.8 * dt; f.vy = f.vy * (1 - 1.8 * dt) + 5 * c.r * dt;
            f.x += f.vx * dt; f.y += f.vy * dt; f.a += f.va * dt;
            const dx = (Math.cos(f.a) * f.len) / 2, dy = (Math.sin(f.a) * f.len) / 2, curva = 0.22 * Math.sin(idade * 9 + f.cor);
            tracar(ctx, [{ x: f.x - dx, y: f.y - dy }, { x: f.x - dy * curva, y: f.y + dx * curva }, { x: f.x + dx, y: f.y + dy }], c.base * 0.7, K, false);
          }
          ctx.globalAlpha = 1;
        }
        // fogos (em coordenadas de tela: a câmera já assentou)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const g = 1.5 * c.H, corF = [K.creme, K.azul, K.rosa];
        for (const f of fogos) {
          if (sc < f.em) continue;
          if (f.estouro < 0) {
            f.vy += g * dt; f.x += f.vx * dt; f.y += f.vy * dt;
            f.rastro.push({ x: f.x, y: f.y });
            if (f.rastro.length > 16) f.rastro.shift();
            if (f.vy >= -0.05 * c.H) {
              f.estouro = sc;
              f.faiscas = Array.from({ length: 22 }, (_, i) => {
                const ang = (i / 22) * 6.283 + Math.sin(i * 3.3) * 0.2, vel = c.H * (0.22 + (0.2 * ((i * 7) % 5)) / 5);
                return { x: f.x, y: f.y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, cor: i % 3 };
              });
            }
            if (f.rastro.length > 2) {
              const n = f.rastro.length;
              tracar(ctx, f.rastro, (j: number) => c.base * 0.55 * (j / (n - 1)), K, false);
            }
          } else {
            const vida = sc - f.estouro;
            if (vida > 1.4) continue;
            const a = 1 - suave(fase(vida, 0.4, 1.4));
            // estouro em confete de impressão: pontos chapados nas três tintas, que caem e somem
            const pt = Math.max(2.2, c.base * 0.16) * (1 - 0.4 * vida);
            for (const p of f.faiscas) {
              p.vx *= 1 - 2.2 * dt; p.vy = p.vy * (1 - 2.2 * dt) + 0.28 * c.H * dt;
              p.x += p.vx * dt; p.y += p.vy * dt;
              ctx.globalAlpha = a;
              ctx.fillStyle = corF[p.cor];
              ctx.beginPath(); ctx.arc(p.x, p.y, pt, 0, 6.283); ctx.fill();
            }
            ctx.globalAlpha = 1;
          }
        }
      }


      flags.forEach((f, j) => f.classList.toggle("on", head >= c.pinos[j] - 2));
      el.classList.toggle("fim", head >= c.Ltot - 4 || parado);
      // o texto de apoio (anos, subtítulo, frase) entra quando a última letra é presa, não no último milímetro da corda
      el.classList.toggle("texto", parado || head >= Math.max(...c.pinos) + 60);
    };

    montar();
    raf = requestAnimationFrame(frame);
    let rr = 0;
    const remontar = () => { cancelAnimationFrame(rr); rr = requestAnimationFrame(montar); };
    document.fonts?.ready.then(remontar);
    const ro = new ResizeObserver(remontar);
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(rr); };
  }, [animada]);

  return (
    <section ref={stage} className={`hv-stage${animada ? "" : " est"}`}>
      <div ref={tela} className="hv-tela">
        <canvas ref={canvas} className="hv-danca" aria-hidden="true" />
        <div className="hv-grao" aria-hidden="true" />
        {children}
        <div className="hv-hint">
          <p aria-hidden="true">
            Role, e a fita conta a nossa história
            <svg viewBox="0 0 16 22" aria-hidden="true"><path d="M8 1v18M2 13l6 6 6-6" /></svg>
          </p>
          {pular ? <a className="hv-pular" href={pular}>ou pule para a linha do tempo</a> : null}
        </div>
      </div>
    </section>
  );
}
