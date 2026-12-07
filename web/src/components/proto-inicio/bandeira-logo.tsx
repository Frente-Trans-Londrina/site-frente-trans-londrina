"use client";
// PROTÓTIPO (descartável): a bandeira trans ondulando com a logo da Frente ESTAMPADA no tecido.
// A logo segue a mesma ondulação do pano e recebe as mesmas sombras das dobras, como serigrafia num tecido.
// Momento único de entrada: o rodo passa da esquerda para a direita e "imprime" a logo (~0,9 s).
// Com movimento pausado ou "reduzir movimento", a logo já aparece impressa e a bandeira fica parada.
import { isStill, MOTION_EVENT } from "@/lib/motion";
import { useEffect, useRef } from "react";

const VERT = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uT;
uniform sampler2D uLogo;
uniform vec3 uBox;    // centro x, centro y (0–1, y para cima) e altura da logo (fração da altura)
uniform float uPrint; // 0 → 1: avanço do rodo da serigrafia
uniform vec3 uInk;    // cor da tinta (a mesma --ink da página)
out vec4 o;

float hash(vec2 s) { return fract(sin(dot(s, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  float x = uv.x * asp;

  float a = x * 2.2 + uT * 0.9;
  float b = x * 5.0 - uT * 1.3 + uv.y * 2.0;
  float y = uv.y + 0.045 * sin(a) + 0.018 * sin(b);
  float slope = 0.045 * 2.2 * cos(a) + 0.018 * 5.0 * cos(b);
  float shade = clamp(1.0 - 1.1 * slope, 0.78, 1.12);

  vec3 blue = vec3(0.357, 0.808, 0.980);
  vec3 pink = vec3(0.961, 0.663, 0.722);
  vec3 white = vec3(1.0);
  vec3 ink = uInk;

  float f = y * 5.0;
  vec3 c = blue;
  c = mix(c, pink, smoothstep(0.985, 1.015, f));
  c = mix(c, white, smoothstep(1.985, 2.015, f));
  c = mix(c, pink, smoothstep(2.985, 3.015, f));
  c = mix(c, blue, smoothstep(3.985, 4.015, f));

  // logo no espaço do tecido (usa o y deslocado pela onda, então ela ondula junto)
  vec2 size = vec2(uBox.z * 1.2788, uBox.z); // proporção 500 × 391 do PNG
  vec2 lu = (vec2(x, y) - vec2(uBox.x * asp, uBox.y)) / size + 0.5;
  if (lu.x > 0.0 && lu.x < 1.0 && lu.y > 0.0 && lu.y < 1.0) {
    float al = texture(uLogo, vec2(lu.x, 1.0 - lu.y)).a;
    // rodo: a borda de impressão tem um pouco de ruído, como tinta
    float edge = uPrint * 1.15 - 0.05 + (hash(floor(lu * 90.0)) - 0.5) * 0.04;
    al *= smoothstep(edge, edge - 0.03, lu.x);
    c = mix(c, ink, al * 0.93);
  }

  c *= shade;
  c += (hash(gl_FragCoord.xy + uT) - 0.5) * 0.025;
  o = vec4(c, 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

// Onde a logo fica: à direita no desktop; no alto e centralizada no celular (o título fica embaixo).
function box(w: number, h: number): [number, number, number] {
  if (w >= 900) return [0.765, 0.5, Math.min(0.66, (w * 0.4) / 1.2788 / h)];
  return [0.5, 0.69, Math.min(0.3, (w * 0.8) / 1.2788 / h)];
}

export function BandeiraLogo({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl2");
    if (!canvas || !gl) return; // sem WebGL: fica o fundo em CSS e a imagem de reserva

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uT = gl.getUniformLocation(prog, "uT");
    const uBox = gl.getUniformLocation(prog, "uBox");
    const uPrint = gl.getUniformLocation(prog, "uPrint");
    gl.uniform1f(uPrint, 0);
    // tinta da logo = --ink da página (marinho ou vinho, conforme a paleta)
    const uInk = gl.getUniformLocation(prog, "uInk");
    const hex = getComputedStyle(canvas).getPropertyValue("--ink").trim().replace("#", "") || "14172b";
    gl.uniform3f(uInk, ...([0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number]));

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    let raf = 0;
    let printStart = -1; // instante em que o rodo começa (depois que a imagem carrega)
    let ready = false;
    const PRINT_MS = 900;

    const draw = (t: number) => {
      gl.uniform1f(uT, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform3f(uBox, ...box(canvas.clientWidth, canvas.clientHeight));
      if (isStill()) draw(2.0);
    };
    const loop = (now: number) => {
      if (ready && printStart < 0) printStart = now;
      if (printStart >= 0) gl.uniform1f(uPrint, Math.min(1, (now - printStart) / PRINT_MS));
      draw(now / 1000);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (isStill()) { if (ready) gl.uniform1f(uPrint, 1); draw(2.0); }
      else raf = requestAnimationFrame(loop);
    };

    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      ready = true;
      if (isStill()) { gl.uniform1f(uPrint, 1); draw(2.0); }
    };
    img.src = "/logo-frente-trans-sem-fundo.png";

    resize();
    sync();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduce.addEventListener("change", sync);
    window.addEventListener(MOTION_EVENT, sync);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      reduce.removeEventListener("change", sync);
      window.removeEventListener(MOTION_EVENT, sync);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
