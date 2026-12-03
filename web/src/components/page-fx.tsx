"use client";

import { useEffect, useRef } from "react";
import { FX, HEAD, type FxKind } from "./fx-shaders";

// Fundo animado em WebGL para o hero de cada página.
// Sem WebGL, o canvas some e fica o degradê de faixas definido em CSS no .phero.
// Com "reduzir movimento" ligado, desenha um quadro só. Fora da tela, não gasta GPU.
export function PageFx({ kind }: { kind: FxKind }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!canvas || !host || !gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}");
    const fs = compile(gl.FRAGMENT_SHADER, HEAD + FX[kind]);
    const prog = gl.createProgram()!;
    if (!vs || !fs) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "R");
    const uT = gl.getUniformLocation(prog, "T");
    const uM = gl.getUniformLocation(prog, "M");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const offset = Math.random() * 40;
    let mx = 0.5, my = 0.5, mz = 0, target = 0;
    let visible = true, raf = 0, clock = 0, last = performance.now();

    const resize = () => {
      // Limita os pixels desenhados: o fundo é suave e não precisa de resolução cheia.
      const w = host.clientWidth, h = host.clientHeight;
      const cap = window.innerWidth < 700 ? 420_000 : 1_300_000;
      let d = Math.min(window.devicePixelRatio || 1, 2);
      if (w * h * d * d > cap) d *= Math.sqrt(cap / (w * h * d * d));
      canvas.width = Math.max(2, Math.round(w * d));
      canvas.height = Math.max(2, Math.round(h * d));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    };
    const draw = () => {
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, clock + offset);
      gl.uniform4f(uM, mx, my, mz, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (visible && !reduce.matches) {
        clock += dt;
        mz += (target - mz) * 0.1;
        draw();
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width;
      my = 1 - (e.clientY - r.top) / r.height;
      target = 1;
    };
    const onLeave = () => { target = 0; };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(host);
    resize();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [kind]);

  return <canvas ref={ref} aria-hidden="true" />;
}
