// Bateria de QA do site: cada página × cada tamanho × cada navegador.
// Uso (precisa de `pnpm build` antes; sem --base ela sobe o próprio `next start`):
//   pnpm qa                         matriz completa (Chromium + Firefox + WebKit) + desempenho
//   pnpm qa --base https://www.frentetranslondrina.com.br   testa o site no ar
//   pnpm qa --browsers chromium --only fhd,iphone-390 --routes /,/historia --no-perf
// Saída em qa-report/: report.html (folha de contato), report.json e prints.
import { chromium, firefox, webkit } from "playwright-core";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const AXE = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

// ---------- opções ----------
const argv = process.argv.slice(2);
const opt = (nome, padrao) => {
  const i = argv.indexOf(`--${nome}`);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : padrao;
};
const flag = (nome) => argv.includes(`--${nome}`);

const OUT = resolve(opt("out", "qa-report"));
const PORT = opt("port", "3060");
let BASE = opt("base", "");
const BROWSERS = opt("browsers", "chromium,firefox,webkit").split(",");
const ROTAS = opt("routes", "/,/quem-somos,/historia,/equipe,/projetos,/noticias,/contatos,/rota-que-nao-existe").split(",");
const SO = opt("only", "").split(",").filter(Boolean);
const CONCORRENCIA = Number(opt("jobs", "4"));

// Tamanhos: celulares, tablets, notebooks e telões/projetores. `grupo` define quais checagens se aplicam.
const TODOS_VP = [
  { id: "phone-360", w: 360, h: 640, dpr: 3, grupo: "celular" },
  { id: "iphone-se-375", w: 375, h: 667, dpr: 2, grupo: "celular" },
  { id: "iphone-390", w: 390, h: 844, dpr: 3, grupo: "celular" },
  { id: "android-412", w: 412, h: 915, dpr: 2.6, grupo: "celular" },
  { id: "tablet-768", w: 768, h: 1024, dpr: 2, grupo: "tablet" },
  { id: "tablet-1024-deitado", w: 1024, h: 768, dpr: 2, grupo: "tablet" },
  { id: "laptop-1366", w: 1366, h: 768, dpr: 1, grupo: "desktop" },
  { id: "laptop-1440", w: 1440, h: 900, dpr: 2, grupo: "desktop" },
  { id: "projetor-1280x720", w: 1280, h: 720, dpr: 1, grupo: "telao" },
  { id: "projetor-4x3-1024", w: 1024, h: 768, dpr: 1, grupo: "telao" },
  { id: "fhd", w: 1920, h: 1080, dpr: 1, grupo: "telao" },
  { id: "fhd-zoom125", w: 1536, h: 864, dpr: 1.25, grupo: "telao" },
  { id: "ultrawide-2560x1080", w: 2560, h: 1080, dpr: 1, grupo: "telao" },
  { id: "4k", w: 3840, h: 2160, dpr: 1, grupo: "telao" },
];
const VPS = SO.length ? TODOS_VP.filter((v) => SO.some((s) => v.id.includes(s))) : TODOS_VP;

// ---------- servidor ----------
let servidor;
async function subir() {
  if (BASE) return;
  BASE = `http://localhost:${PORT}`;
  servidor = spawn("npx", ["next", "start", "-p", PORT], { stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("next start não respondeu; rode `pnpm build` antes");
}
const WK_NOME = "ftl-qa-webkit";
const WK_PORTA = "3201";
let wkSubiu = false;
async function subirWebkit() {
  const versao = JSON.parse(readFileSync(require.resolve("playwright-core/package.json"), "utf8")).version;
  const imagem = `mcr.microsoft.com/playwright:v${versao}-noble`;
  const docker = (...a) => spawnSync("docker", a, { encoding: "utf8" });
  if (docker("info").status !== 0) throw new Error("Docker não está rodando (o WebKit precisa dele; ou passe --webkit-ws)");
  if (!docker("ps", "-q", "-f", `name=${WK_NOME}`).stdout.trim()) {
    const r = docker("run", "-d", "--rm", "--network", "host", "--ipc=host", "--name", WK_NOME, imagem, "npx", "-y", `playwright@${versao}`, "run-server", "--port", WK_PORTA, "--host", "127.0.0.1");
    if (r.status !== 0) throw new Error(`docker run falhou: ${r.stderr.split("\n")[0]}`);
    wkSubiu = true;
  }
  for (let i = 0; i < 90; i++) {
    if (docker("logs", WK_NOME).stdout.concat(docker("logs", WK_NOME).stderr).includes("Listening")) return `ws://127.0.0.1:${WK_PORTA}/`;
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("o servidor do WebKit não ficou pronto em 90 s");
}
const parar = () => { servidor?.kill(); if (wkSubiu) { spawnSync("docker", ["stop", WK_NOME]); wkSubiu = false; } };
process.on("exit", parar);
process.on("SIGINT", () => { parar(); process.exit(130); });

// ---------- navegadores ----------
function lancador(nome) {
  if (nome === "chromium") {
    // Chrome do sistema: não depende da revisão do Playwright. Cai no Chromium do cache se não houver.
    return () => chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
  }
  if (nome === "firefox") {
    const raiz = join(homedir(), ".cache/ms-playwright");
    const pasta = existsSync(raiz) ? readdirSync(raiz).filter((d) => d.startsWith("firefox-")).sort().pop() : null;
    const exe = pasta && join(raiz, pasta, "firefox/firefox");
    return () => firefox.launch(exe && existsSync(exe) ? { executablePath: exe } : {});
  }
  // WebKit do Playwright é compilado para Ubuntu: fora dele roda num container (imagem oficial, versão igual à do playwright-core).
  // Precisa de Docker; o container sobe e desce com a bateria. --webkit-ws ws://... usa um servidor já rodando.
  if (nome === "webkit") return async () => webkit.connect(opt("webkit-ws", "") || (await subirWebkit()));
  throw new Error(`navegador desconhecido: ${nome}`);
}

// ---------- checagens dentro da página ----------
function medir({ grupo }) {
  const vw = document.documentElement.clientWidth;
  const rotulo = (el) => `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : ""}`;
  const visivel = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && Number(cs.opacity) > 0.05;
  };
  const achados = [];

  // rolagem lateral
  const sw = document.documentElement.scrollWidth;
  if (sw > vw + 1) {
    const culpados = [...document.querySelectorAll("body *")]
      .filter((el) => { const r = el.getBoundingClientRect(); return r.right > vw + 1 && r.width > 0 && visivel(el); })
      .slice(0, 4).map(rotulo);
    achados.push({ tipo: "overflow-lateral", gravidade: "alta", detalhe: `largura ${sw}px > janela ${vw}px; ex.: ${culpados.join(", ")}` });
  }

  // imagens quebradas
  const quebradas = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && visivel(i)).map((i) => i.currentSrc || i.src);
  if (quebradas.length) achados.push({ tipo: "imagem-quebrada", gravidade: "alta", detalhe: quebradas.slice(0, 3).join(" | ") });

  // texto cortado por overflow (só em elementos de texto)
  const cortados = [...document.querySelectorAll("h1,h2,h3,h4,p,li,a,button,summary,label,span")]
    .filter((el) => {
      if (!visivel(el) || !el.textContent.trim()) return false;
      const cs = getComputedStyle(el);
      if (cs.overflowX === "visible" && cs.textOverflow !== "ellipsis") return false;
      return el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 4 && el.clientHeight > 4 && cs.overflowX !== "auto" && cs.overflowX !== "scroll";
    })
    .slice(0, 4).map((el) => `${rotulo(el)} "${el.textContent.trim().slice(0, 28)}"`);
  if (cortados.length) achados.push({ tipo: "texto-cortado", gravidade: "media", detalhe: cortados.join(" | ") });

  // texto minúsculo
  const pequenos = [...document.querySelectorAll("body *")].filter((el) => {
    if (!visivel(el)) return false;
    const filhoTexto = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 2);
    return filhoTexto && parseFloat(getComputedStyle(el).fontSize) < 11;
  });
  if (pequenos.length) achados.push({ tipo: "fonte-menor-que-11px", gravidade: "baixa", detalhe: `${pequenos.length} elementos; ex.: ${pequenos.slice(0, 3).map(rotulo).join(", ")}` });

  // alvos de toque (celular e tablet): 44 px nos controles; links dentro de parágrafo ficam de fora
  if ((grupo === "celular" || grupo === "tablet") && !navigator.userAgent.includes("Firefox")) { // Firefox do teste não emula toque
    const pequenosAlvos = [...document.querySelectorAll("a[href],button,summary,[role=tab],input,select,textarea")].filter((el) => {
      if (!visivel(el)) return false;
      if (el.closest("p,li") && el.tagName === "A" && getComputedStyle(el).display === "inline") return false;
      const r = el.getBoundingClientRect();
      return Math.min(r.width, r.height) < 40;
    });
    if (pequenosAlvos.length) achados.push({ tipo: "alvo-de-toque-pequeno", gravidade: "media", detalhe: `${pequenosAlvos.length}; ex.: ${pequenosAlvos.slice(0, 3).map((e) => `${rotulo(e)} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).join(", ")}` });
  }

  // sem h1 / mais de um h1
  const h1 = document.querySelectorAll("h1").length;
  if (h1 !== 1 && !document.title.includes("404")) achados.push({ tipo: "h1", gravidade: "baixa", detalhe: `${h1} elementos h1` });

  return achados;
}

async function rolarTudo(page, vh) {
  // percorre a página inteira para disparar o que depende de rolagem (fita, revelações) e para as capturas
  const altura = () => page.evaluate(() => document.documentElement.scrollHeight);
  const total = await altura();
  for (let y = 0; y < total; y += Math.max(200, Math.round(vh * 0.7))) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(90);
  }
  return total;
}

// ---------- uma página, um tamanho ----------
async function testarPagina(contexto, nomeNav, vp, rota, pastaShots) {
  const page = await contexto.newPage();
  const erros = [];
  page.on("pageerror", (e) => erros.push(`pageerror: ${String(e.message).slice(0, 160)}`));
  page.on("console", (m) => { if (m.type() === "error" && !(rota === "/rota-que-nao-existe" && /404/.test(m.text()))) erros.push(`console: ${m.text().slice(0, 160)}`); });
  page.on("response", (r) => { if (r.status() >= 400 && !r.url().endsWith(rota)) erros.push(`HTTP ${r.status()} ${r.url().slice(0, 120)}`); });

  const resp = await page.goto(BASE + rota, { waitUntil: "load", timeout: 45000 }).catch((e) => { erros.push(`navegação: ${e.message.slice(0, 120)}`); return null; });
  await page.waitForTimeout(1500);
  const status = resp?.status() ?? 0;
  const esperado404 = rota === "/rota-que-nao-existe";
  const achados = [];
  if (status && status !== (esperado404 ? 404 : 200)) achados.push({ tipo: "status", gravidade: "alta", detalhe: `HTTP ${status}` });

  const slug = rota === "/" ? "inicio" : rota.replace(/\W+/g, "-").replace(/^-|-$/g, "");
  const arquivos = [];
  const foto = async (sufixo) => {
    const nome = `${slug}-${sufixo}.jpg`;
    await page.screenshot({ path: join(pastaShots, nome), type: "jpeg", quality: 62 }).catch(() => {});
    arquivos.push(nome);
  };

  await foto("topo");
  const total = await rolarTudo(page, vp.h);
  if (nomeNav !== "firefox") {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(total / 2));
    await page.waitForTimeout(500);
    await foto("meio");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(700);
    await foto("fim");
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  achados.push(...(await page.evaluate(medir, { grupo: vp.grupo })));

  // acessibilidade (axe): só sérios e críticos
  if (nomeNav === "chromium" && !esperado404) {
    try {
      await page.evaluate(AXE);
      // .rv = revelações presas à rolagem: a opacidade muda com a posição e o axe dá falso positivo de contraste
      const r = await page.evaluate(() => window.axe.run({ include: [["body"]], exclude: [[".rv"]] }, { resultTypes: ["violations"] }));
      for (const v of r.violations.filter((x) => x.impact === "serious" || x.impact === "critical")) {
        achados.push({ tipo: `axe:${v.id}`, gravidade: v.impact === "critical" ? "alta" : "media", detalhe: `${v.nodes.length} nós; ${v.nodes[0]?.target?.join(" ").slice(0, 80)}` });
      }
    } catch (e) { achados.push({ tipo: "axe", gravidade: "baixa", detalhe: `não rodou: ${e.message.slice(0, 80)}` }); }
  }

  for (const e of [...new Set(erros)].slice(0, 5)) achados.push({ tipo: "erro-de-console-ou-rede", gravidade: "alta", detalhe: e });
  await page.close();
  return { rota, vp: vp.id, nav: nomeNav, status, total, arquivos, achados };
}

async function rodarVariante(browser, nomeNav, vp, pastaShots, extras = {}) {
  const opcoes = {
    viewport: { width: vp.w, height: vp.h },
    deviceScaleFactor: nomeNav === "firefox" ? 1 : vp.dpr,
    hasTouch: vp.grupo === "celular" || vp.grupo === "tablet",
    ...extras,
  };
  if (nomeNav !== "firefox" && (vp.grupo === "celular" || vp.grupo === "tablet")) opcoes.isMobile = true;
  if (nomeNav === "firefox") delete opcoes.hasTouch; // Firefox não aceita emulação de toque
  const ctx = await browser.newContext(opcoes);
  const res = [];
  for (const rota of ROTAS) res.push(await testarPagina(ctx, nomeNav, vp, rota, pastaShots));
  await ctx.close();
  return res;
}

// ---------- desempenho (Chromium, CPU 4× mais lenta) ----------
async function desempenho(browser) {
  const casos = [
    { rota: "/", vp: TODOS_VP.find((v) => v.id === "fhd") },
    { rota: "/historia", vp: TODOS_VP.find((v) => v.id === "fhd") },
    { rota: "/", vp: TODOS_VP.find((v) => v.id === "iphone-390") },
    { rota: "/historia", vp: TODOS_VP.find((v) => v.id === "iphone-390") },
  ];
  const saida = [];
  for (const { rota, vp } of casos) {
    for (const rate of [1, 4]) {
      const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: vp.dpr, isMobile: vp.grupo === "celular", hasTouch: vp.grupo === "celular" });
      const page = await ctx.newPage();
      await page.addInitScript(() => {
        window.__m = { lcp: 0, cls: 0, tarefas: 0, longas: 0 };
        new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__m.lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__m.cls += e.value; }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__m.tarefas += e.duration; window.__m.longas++; } }).observe({ type: "longtask", buffered: true });
      });
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate });
      await page.goto(BASE + rota, { waitUntil: "load", timeout: 60000 });
      await page.waitForTimeout(2000);
      const carga = await page.evaluate(() => ({ lcp: window.__m.lcp, cls: window.__m.cls })); // LCP e CLS da carga, antes de rolar
      // rola a página inteira como num dedo/roda do mouse, medindo cada quadro
      const r = await page.evaluate(() => new Promise((fim) => {
        const dts = []; let ultimo = performance.now(); const t0 = ultimo;
        const passo = (agora) => {
          dts.push(agora - ultimo); ultimo = agora;
          const max = document.documentElement.scrollHeight - innerHeight;
          window.scrollBy(0, 16);
          if (scrollY >= max - 2 || agora - t0 > 25000) {
            dts.shift(); dts.sort((a, b) => a - b);
            const soma = dts.reduce((a, b) => a + b, 0);
            fim({ quadros: dts.length, fps: Math.round((dts.length / soma) * 1000), p95: Math.round(dts[Math.floor(dts.length * 0.95)] || 0), pior: Math.round(dts.at(-1) || 0), lentos: dts.filter((d) => d > 50).length });
          } else requestAnimationFrame(passo);
        };
        requestAnimationFrame(passo);
      }));
      const m = await page.evaluate(() => window.__m);
      const item = { rota, vp: vp.id, cpu: `${rate}x`, ...r, lcp: Math.round(carga.lcp), cls: Number(m.cls.toFixed(3)), tarefasLongasMs: Math.round(m.tarefas) };
      item.aviso = [];
      if (rate === 4 && r.fps < 24) item.aviso.push(`rolagem a ${r.fps} fps com CPU lenta`);
      if (r.p95 > 50 && rate === 4) item.aviso.push(`p95 de quadro ${r.p95} ms`);
      if (m.cls > 0.1) item.aviso.push(`CLS ${item.cls}`);
      if (carga.lcp > 4000 && rate === 1) item.aviso.push(`LCP ${item.lcp} ms`);
      saida.push(item);
      await ctx.close();
    }
  }
  return saida;
}

// ---------- relatório ----------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function relatorio(resultados, perf, meta) {
  const por = (n) => resultados.flatMap((r) => r.achados).filter((a) => a.gravidade === n).length;
  let h = `<!doctype html><meta charset=utf-8><title>QA · Frente Trans</title><style>
  body{font:14px/1.45 system-ui;margin:24px;background:#14172b;color:#eee}h1,h2,h3{margin:.8em 0 .3em}a{color:#8fd8ff}
  .alta{color:#ff7a90}.media{color:#ffcc66}.baixa{color:#9aa}.ok{color:#7be0a0}
  table{border-collapse:collapse}td,th{border:1px solid #334;padding:4px 8px;vertical-align:top}
  .grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}
  .cel{background:#1d2140;padding:8px;border-radius:6px}.cel img{width:100%;display:block;border-radius:4px;background:#000}
  .cel small{display:block;margin-top:4px}code{color:#ffcc66}</style>
  <h1>QA · Frente Trans Londrina</h1><p>${esc(meta.base)} · ${esc(meta.quando)} · navegadores: ${esc(meta.navegadores.join(", "))} · ${resultados.length} combinações<br>
  <b class=alta>${por("alta")} altas</b> · <b class=media>${por("media")} médias</b> · <span class=baixa>${por("baixa")} baixas</span></p>`;

  if (perf.length) {
    h += `<h2>Desempenho (rolagem completa; CPU normal e 4× mais lenta)</h2><table><tr><th>página<th>tamanho<th>CPU<th>fps<th>p95 quadro<th>pior<th>quadros &gt;50ms<th>LCP<th>CLS<th>avisos</tr>`;
    for (const p of perf) h += `<tr><td>${p.rota}<td>${p.vp}<td>${p.cpu}<td>${p.fps}<td>${p.p95} ms<td>${p.pior} ms<td>${p.lentos}<td>${p.lcp} ms<td>${p.cls}<td class=${p.aviso.length ? "media" : "ok"}>${p.aviso.join("; ") || "ok"}</tr>`;
    h += `</table>`;
  }

  h += `<h2>Problemas por tipo</h2>`;
  const grupos = {};
  for (const r of resultados) for (const a of r.achados) (grupos[`${a.gravidade}|${a.tipo}`] ??= []).push({ ...a, onde: `${r.nav} · ${r.vp} · ${r.rota}` });
  const ordem = { alta: 0, media: 1, baixa: 2 };
  const chaves = Object.keys(grupos).sort((a, b) => ordem[a.split("|")[0]] - ordem[b.split("|")[0]] || grupos[b].length - grupos[a].length);
  if (!chaves.length) h += `<p class=ok>Nenhum problema encontrado.</p>`;
  for (const k of chaves) {
    const [g, t] = k.split("|");
    h += `<details><summary class=${g}><b>${g}</b> · ${esc(t)} · ${grupos[k].length}×</summary><table>`;
    for (const a of grupos[k].slice(0, 60)) h += `<tr><td>${esc(a.onde)}<td>${esc(a.detalhe)}</tr>`;
    h += `</table>${grupos[k].length > 60 ? `<p>… e mais ${grupos[k].length - 60}</p>` : ""}</details>`;
  }

  h += `<h2>Folha de contato</h2>`;
  for (const rota of ROTAS) {
    h += `<h3>${esc(rota)}</h3><div class=grade>`;
    for (const r of resultados.filter((x) => x.rota === rota)) {
      const alt = r.achados.filter((a) => a.gravidade === "alta").length;
      const med = r.achados.filter((a) => a.gravidade === "media").length;
      const img = r.arquivos.map((f) => `shots/${r.nav}/${r.vp}/${f}`);
      h += `<div class=cel><a href="${img[0]}" target=_blank><img loading=lazy src="${img[0]}"></a><small><b>${esc(r.nav)} · ${esc(r.vp)}</b> <span class=${alt ? "alta" : med ? "media" : "ok"}>${alt ? alt + " alta(s) " : ""}${med ? med + " média(s)" : alt ? "" : "ok"}</span><br>${img.slice(1).map((s, i) => `<a href="${s}" target=_blank>${["meio", "fim"][i]}</a>`).join(" · ")}</small></div>`;
    }
    h += `</div>`;
  }
  return h;
}

// ---------- principal ----------
async function main() {
  mkdirSync(OUT, { recursive: true });
  await subir();
  console.log(`Base: ${BASE} · ${ROTAS.length} páginas × ${VPS.length} tamanhos × ${BROWSERS.join("+")}`);

  const resultados = [];
  const falhas = [];
  let perf = [];
  for (const nomeNav of BROWSERS) {
    let browser;
    try { browser = await lancador(nomeNav)(); } catch (e) { falhas.push(`${nomeNav}: não abriu (${e.message.split("\n")[0]})`); console.log(`! ${nomeNav} não abriu: ${e.message.split("\n")[0]}`); continue; }
    const fila = [...VPS];
    const trabalhador = async () => {
      while (fila.length) {
        const vp = fila.shift();
        const pasta = join(OUT, "shots", nomeNav, vp.id);
        mkdirSync(pasta, { recursive: true });
        try {
          const r = await rodarVariante(browser, nomeNav, vp, pasta);
          resultados.push(...r);
          const n = r.flatMap((x) => x.achados).filter((a) => a.gravidade !== "baixa").length;
          console.log(`  ${nomeNav} ${vp.id}: ${n ? n + " problema(s) alto/médio" : "ok"}`);
        } catch (e) { falhas.push(`${nomeNav} ${vp.id}: ${e.message.split("\n")[0]}`); console.log(`! ${nomeNav} ${vp.id}: ${e.message.split("\n")[0]}`); }
      }
    };
    await Promise.all(Array.from({ length: CONCORRENCIA }, trabalhador));
    if (nomeNav === "chromium" && !flag("no-perf")) {
      console.log("  desempenho (CPU normal e 4× mais lenta)…");
      perf = await desempenho(browser).catch((e) => { falhas.push(`desempenho: ${e.message.split("\n")[0]}`); return []; });
    }
    await browser.close();
  }

  const meta = { base: BASE, quando: new Date().toLocaleString("pt-BR"), navegadores: BROWSERS, falhas };
  writeFileSync(join(OUT, "report.json"), JSON.stringify({ meta, resultados, perf }, null, 1));
  writeFileSync(join(OUT, "report.html"), relatorio(resultados, perf, meta));

  const todos = resultados.flatMap((r) => r.achados);
  const conta = (g) => todos.filter((a) => a.gravidade === g).length;
  console.log(`\n${resultados.length} combinações · ${conta("alta")} altas · ${conta("media")} médias · ${conta("baixa")} baixas`);
  for (const p of perf.filter((x) => x.aviso.length)) console.log(`  desempenho: ${p.rota} ${p.vp} ${p.cpu}: ${p.aviso.join("; ")}`);
  for (const f of falhas) console.log(`  falha: ${f}`);
  console.log(`Relatório: ${join(OUT, "report.html")}`);
  parar();
  process.exit(conta("alta") ? 1 : 0);
}
main().catch((e) => { console.error(e); parar(); process.exit(2); });
