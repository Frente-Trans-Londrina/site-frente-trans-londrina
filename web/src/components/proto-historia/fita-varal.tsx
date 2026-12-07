"use client";
// A fita da bandeira trans é a corda do varal. Um caminho só, medido no layout real: passa pelo prendedor de
// cada algarismo e marco ([data-pin]), cede entre um prendedor e outro, e no fim de cada fileira faz uma curva
// larga na margem e volta na fileira de baixo. Quatro traços do mesmo caminho: contorno em tinta (para a fita
// aparecer em qualquer fundo), azul inteiro, rosa a 3/5 e branco a 1/5 = as cinco listras.
// Com o movimento ligado, a fita se desenha acompanhando a rolagem (a ponta fica a 3/4 da altura da tela), e cada
// algarismo e cartão só aparece quando a fita chega ao prendedor dele: cai e balança até parar, como as letras do
// título. No fim, a fita vira caneta: sublinha a frase de fechamento como uma assinatura (a frase se revela junto
// com a ponta) e termina desenhando um coração.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { alisar, bezier, reamostrar, type P } from "./curva";

type Geo = { w: number; h: number; d: string; pins: P[]; assina: [P, P] | null };

function caminho(rows: P[][], lane: (lado: 1 | -1) => number, fim: number, topo: number, frase: DOMRect | null, W: number) {
  const estreito = W <= 700;
  const pts: P[] = [];
  let assina: [P, P] | null = null;
  if (!rows.length) return { d: "", assina };
  const sag = (a: P, b: P) => Math.min(42, Math.max(0, (Math.abs(b.x - a.x) - 60) * 0.1));
  const add = (a: P, b: P, c: P, d: P) => pts.push(...bezier(a, b, c, d, 40).slice(pts.length ? 1 : 0));
  const ceder = (a: P, b: P) => {
    const dx = b.x - a.x;
    const y = Math.max(a.y, b.y) + sag(a, b);
    add(a, { x: a.x + dx / 3, y }, { x: b.x - dx / 3, y }, b);
  };
  const p0 = rows[0][0];
  const L0 = lane(-1);
  // entra pela margem esquerda, vindo da abertura: começa 80 px DENTRO da cena de abertura (que fica por cima),
  // então a emenda com a corda do herói é reta, na mesma margem, e nenhuma ponta aparece
  pts.push({ x: L0, y: topo - 80 });
  add({ x: L0, y: topo }, { x: L0, y: topo + (p0.y - topo) * 0.6 }, { x: p0.x - (p0.x - L0) * 0.7, y: p0.y + 20 }, p0);
  rows.forEach((row, k) => {
    for (let i = 1; i < row.length; i++) ceder(row[i - 1], row[i]);
    const a = row[row.length - 1];
    const L = lane(k % 2 ? -1 : 1); // fileiras pares terminam à direita
    const next = rows[k + 1];
    if (next) {
      // curva larga na margem: o ponto mais externo do arco cai na faixa livre ao lado do conteúdo
      const b = next[0];
      add(a, { x: a.x + (L - a.x) / 0.75, y: a.y + 6 }, { x: b.x + (L - b.x) / 0.75, y: b.y + 6 }, b);
    } else if (frase) {
      // fecho: desce pela margem, faz um cacho e sublinha a frase da esquerda para a direita, como uma assinatura;
      // termina num coração (o da logo), sem seguir para o rodapé
      const base = frase.bottom + (estreito ? 14 : 22);
      const S = { x: frase.left - (estreito ? 4 : 30), y: base + 6 };
      const E = { x: frase.right + (estreito ? 0 : 24), y: base - 8 };
      // a assinatura começa à esquerda: se a fileira terminou à direita, a fita cruza para a margem esquerda ACIMA da
      // frase (no respiro antes dela), nunca por cima do texto
      const Le = lane(-1);
      const yCruza = frase.top - (estreito ? 46 : 70);
      if (L > Le + 1) {
        add(a, { x: (a.x + L) / 2, y: a.y + 30 }, { x: L, y: Math.min(yCruza - 60, a.y + 80) }, { x: L, y: Math.max(a.y + 60, yCruza - 40) });
        const r0 = pts[pts.length - 1];
        add(r0, { x: L, y: yCruza + 10 }, { x: L - 40, y: yCruza }, { x: (L + Le) / 2, y: yCruza });
        const r1 = pts[pts.length - 1];
        add(r1, { x: Le + 40, y: yCruza }, { x: Le, y: yCruza + 10 }, { x: Le, y: yCruza + 50 });
      } else {
        add(a, { x: (a.x + L) / 2, y: a.y + 30 }, { x: L, y: a.y + 80 }, { x: L, y: Math.max(a.y + 120, yCruza + 50) });
      }
      const q = pts[pts.length - 1];
      const cacho = estreito ? 22 : 38;
      // cacho de caneta antes de começar a assinatura
      add(q, { x: q.x, y: (q.y + S.y) / 2 }, { x: S.x - cacho * 1.6, y: S.y + cacho * 1.4 }, { x: S.x - cacho * 0.2, y: S.y + cacho });
      const c0 = pts[pts.length - 1];
      add(c0, { x: S.x + cacho * 0.9, y: S.y + cacho * 0.6 }, { x: S.x + cacho * 0.3, y: S.y - cacho * 0.9 }, { x: S.x - cacho * 0.3, y: S.y - cacho * 0.3 });
      const c1 = pts[pts.length - 1];
      add(c1, { x: S.x - cacho * 0.8, y: S.y + cacho * 0.3 }, { x: S.x - cacho * 0.2, y: S.y + 4 }, S);
      // o sublinhado: um traço só, com uma leve onda de pulso de mão
      const larg = E.x - S.x;
      add(S, { x: S.x + larg * 0.3, y: S.y + 16 }, { x: S.x + larg * 0.62, y: E.y - 14 }, E);
      assina = [S, E];
      // o coração: nasce da ponta do sublinhado e fecha na própria ponta. Ao lado, subindo, se couber na largura;
      // senão (celular), embaixo da ponta do sublinhado
      const s = estreito ? 3.4 : 5.4;
      const cabe = E.x + 36 * s < W - 8;
      const cx = cabe ? E.x + 18 * s : Math.min(E.x - 6 * s, W - 18 * s), cy = cabe ? E.y - 14 * s : E.y + 26 * s;
      const coracao: P[] = [];
      for (let t = Math.PI; t <= 3 * Math.PI + 0.001; t += Math.PI / 36) {
        coracao.push({ x: cx + 16 * Math.sin(t) ** 3 * s, y: cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s });
      }
      // embaixo: a fita desce da ponta do sublinhado contornando por fora até a ponta de baixo do coração
      if (cabe) add(E, { x: E.x + 10 * s, y: E.y }, { x: coracao[0].x - 6 * s, y: coracao[0].y + 4 * s }, coracao[0]);
      else add(E, { x: Math.min(W - 10, E.x + 14 * s), y: E.y + 8 * s }, { x: coracao[0].x + 20 * s, y: coracao[0].y + 6 * s }, coracao[0]);
      pts.push(...coracao.slice(1));
      // rabicho: a ponta sai do coração e afina
      const z = coracao[coracao.length - 1];
      add(z, { x: z.x + 2 * s, y: z.y + 6 * s }, { x: z.x + 8 * s, y: z.y + 8 * s }, { x: z.x + 14 * s, y: z.y + 5 * s });
    } else {
      add(a, { x: (a.x + L) / 2, y: a.y + 30 }, { x: L, y: a.y + 60 }, { x: L, y: fim });
    }
  });
  // alisado leve: tira os bicos das emendas sem tirar a corda dos prendedores
  const liso = alisar(reamostrar(pts, 4), 5, 3);
  return { d: "M " + liso.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L "), assina };
}

export function FitaVaral() {
  const ref = useRef<SVGSVGElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);

  useEffect(() => {
    const svg = ref.current;
    const box = svg?.parentElement;
    if (!svg || !box) return;
    let raf = 0;
    const medir = () => {
      const B = box.getBoundingClientRect();
      const W = box.clientWidth;
      // posição de layout (sem a queda/giro da animação): offsetLeft/offsetTop até a caixa
      const noLayout = (el: HTMLElement) => {
        let x = 0, y = 0, n: HTMLElement | null = el;
        while (n && n !== box) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
        return { x, y };
      };
      const pins = [...box.querySelectorAll<HTMLElement>(".hv-row [data-pin]")].map((el) => {
        // o prendedor (40 px, top: -26px, centrado no dono): a fita passa a 1/3 da altura dele
        const dono = el.parentElement!;
        const o = noLayout(dono);
        return { x: o.x + dono.offsetWidth / 2, y: o.y - 26 + 40 * 0.32 };
      });
      // agrupa em fileiras pela altura (ordem do DOM = ordem cronológica, da esquerda para a direita)
      const rows: P[][] = [];
      for (const p of pins) {
        const row = rows[rows.length - 1];
        if (row && Math.abs(row[row.length - 1].y - p.y) < 50) row.push({ ...p });
        else rows.push([{ ...p }]);
      }
      // a fita alterna o sentido a cada fileira (vai e volta), sem mudar a ordem de leitura dos cartões
      rows.forEach((r, k) => { if (k % 2) r.reverse(); });
      const inn = box.querySelector<HTMLElement>(".hv-row .in")?.getBoundingClientRect();
      const margem = inn ? inn.left - B.left : 24;
      const lane = (lado: 1 | -1) => {
        const m = Math.min(90, Math.max(12, margem * 0.55));
        return lado > 0 ? W - m : m;
      };
      const fr = box.querySelector<HTMLElement>("[data-assinatura]");
      const frase = fr ? (() => { const o = noLayout(fr); return new DOMRect(o.x, o.y, fr.offsetWidth, fr.offsetHeight); })() : null;
      const topo = (box.querySelector(".hv-stage")?.getBoundingClientRect().bottom ?? B.top) - B.top;
      const { d, assina } = caminho(rows, lane, box.scrollHeight, topo, frase, W);
      setGeo({ w: W, h: box.scrollHeight, d, pins, assina });
    };
    const agendar = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(medir); };
    medir();
    document.fonts?.ready.then(agendar);
    const ro = new ResizeObserver(agendar);
    ro.observe(box);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  // desenho preso à rolagem
  useLayoutEffect(() => {
    const svg = ref.current;
    const box = svg?.parentElement;
    const paths = svg ? [...svg.querySelectorAll<SVGPathElement>("path")] : [];
    if (!geo || !svg || !box || !paths.length) return;
    const total = paths[0].getTotalLength();
    const amostras: { l: number; x: number; y: number }[] = [];
    for (let l = 0; l <= total; l += 8) { const p = paths[0].getPointAtLength(l); amostras.push({ l, x: p.x, y: p.y }); }
    const naFita = (p: P) => { let bl = 0, bd = Infinity; for (const s of amostras) { const d = (s.x - p.x) ** 2 + (s.y - p.y) ** 2; if (d < bd) { bd = d; bl = s.l; } } return bl; };
    // cada dono de prendedor (algarismo, cartão) aparece quando a fita chega ao comprimento do seu prendedor
    const donos = [...box.querySelectorAll<HTMLElement>(".hv-row [data-pin]")].map((el) => el.parentElement!);
    const chega = geo.pins.map(naFita);
    const fr = box.querySelector<HTMLElement>("[data-assinatura]");
    const [a0, a1] = geo.assina ? [naFita(geo.assina[0]), naFita(geo.assina[1])] : [0, 0];
    paths.forEach((p) => { p.style.strokeDasharray = `${total} ${total}`; });
    let raf = 0;
    const pintar = () => {
      const parado = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.toggleAttribute("data-viva", !parado); // sem isso (sem JS ou movimento pausado), tudo fica visível
      let len = total;
      if (!parado) {
        // a fita é a continuação da corda do herói: só existe depois que ela chega ao fim (.hv-tela.fim), e enquanto
        // a borda da cena está na tela ela já vem desenhada até abaixo da borda da janela (nenhuma ponta na emenda);
        // depois, a ponta segue a 3/4 da altura da tela. No fim da página, a assinatura se completa.
        // (a espera só vale com a borda da cena na tela: quem chega por âncora, abaixo dela, vê a fita normalmente)
        const tela = box.querySelector(".hv-tela");
        const borda = box.querySelector(".hv-stage")?.getBoundingClientRect().bottom ?? -Infinity;
        const topo = box.getBoundingClientRect().top;
        const espera = tela && !tela.classList.contains("fim") && borda > 0;
        const fimDaPagina = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
        const alvo = espera ? borda - topo : Math.max(innerHeight * (fimDaPagina ? 2 : 0.75), borda + innerHeight * 0.4) - topo;
        len = 0;
        for (const s of amostras) if (s.y <= alvo && s.l > len) len = s.l;
        if (fimDaPagina) len = total;
      }
      paths.forEach((p) => { p.style.strokeDashoffset = `${total - len}`; });
      donos.forEach((d, i) => d.classList.toggle("on", len >= chega[i] - 4));
      fr?.style.setProperty("--rev", geo.assina ? Math.min(1, Math.max(0, (len - a0) / Math.max(1, a1 - a0))).toFixed(3) : "1");
    };
    const agendar = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(pintar); };
    pintar();
    addEventListener("scroll", agendar, { passive: true });
    addEventListener("resize", agendar);
    const mo = new MutationObserver(agendar);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const tela = box.querySelector(".hv-tela");
    if (tela) mo.observe(tela, { attributes: true, attributeFilter: ["class"] }); // a corda do herói chegou ao fim
    return () => { removeEventListener("scroll", agendar); removeEventListener("resize", agendar); mo.disconnect(); cancelAnimationFrame(raf); };
  }, [geo]);

  return (
    <svg ref={ref} className="hv-fita" aria-hidden="true" viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined} style={geo ? { height: geo.h } : undefined}>
      {geo ? (
        <>
          <path className="o" d={geo.d} />
          <path className="b" d={geo.d} />
          <path className="p" d={geo.d} />
          <path className="w" d={geo.d} />
        </>
      ) : null}
    </svg>
  );
}
