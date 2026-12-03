"use client";

// PROTÓTIPO B · Amanhecer. A transição como imagem: um céu que vai da madrugada ao dia conforme a página rola,
// nas cores da bandeira (azul, rosa, branco), sem as faixas literais. O sol nasce no carregamento e pulsa de leve.
// A camada é fixa; as seções são folhas de papel sólidas e, entre elas, a "janela" deixa o céu aparecer.
import { useEffect, useRef } from "react";

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R; uniform float T; uniform float P; uniform float D; uniform float U; uniform vec2 M;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
float fbm(vec2 p){ float s=0.; float a=.5; for(int i=0;i<4;i++){ s+=a*noise(p); p=p*2.03+vec2(7.1,3.7); a*=.5; } return s; }
void main(){
  vec2 uv=gl_FragCoord.xy/R; float ar=R.x/R.y;
  float m=clamp(P,0.,1.); m=m*m*(3.-2.*m);
  float hy=.30;
  float t=(uv.y-hy)/(1.-hy);
  t+=.035*(fbm(vec2(uv.x*2.2,uv.y*3.)+T*.02)-.5);
  // céu (dia): horizonte claro, rosa de aurora, azul da bandeira, azul de altura
  vec3 hL=vec3(1.,.96,.93), lL=mix(vec3(.96,.66,.72),hL,m*.6), mL=vec3(.36,.81,.98), tL=mix(vec3(.17,.40,.76),vec3(.55,.80,.97),m);
  vec3 cL=mix(hL,lL,smoothstep(0.,.2,t)); cL=mix(cL,mL,smoothstep(.15,.55,t)); cL=mix(cL,tL,smoothstep(.5,1.,t));
  // céu (noite): índigo profundo, magenta baixo, brasa no horizonte
  vec3 hD=vec3(.97,.60,.58), lD=vec3(.52,.21,.47), mD=mix(vec3(.09,.12,.40),vec3(.14,.24,.58),m), tD=mix(vec3(.015,.02,.10),vec3(.05,.09,.28),m);
  vec3 cD=mix(hD,lD,smoothstep(0.,.16,t)); cD=mix(cD,mD,smoothstep(.12,.5,t)); cD=mix(cD,tD,smoothstep(.45,1.,t));
  vec3 sky=mix(cL,cD,D);
  // sol: nasce no carregamento, sobe com a rolagem, pulsa
  float sy=hy-.07+U*(.075+.2*m);
  vec2 sp=(uv-vec2(.74+(M.x-.5)*.05,sy))*vec2(ar,1.);
  float pul=1.+.018*sin(T*1.6);
  float d=length(sp)/pul;
  vec3 sunC=mix(vec3(1.,.97,.9),vec3(1.,.78,.62),D);
  float glow=exp(-d*d*8.)*.5+exp(-d*d*70.)*.55;
  float disc=smoothstep(.06,.054,d);
  float above=smoothstep(hy-.003,hy+.003,uv.y);
  sky+=sunC*glow*mix(.5,.75,D)*above;
  sky=mix(sky,sunC,disc*above);
  // mar: espelha o horizonte e o reflexo do sol em faixas finas
  float sd=hy-uv.y;
  vec3 seaTop=mix(vec3(.98,.87,.87),vec3(.50,.24,.44),D);
  vec3 seaBot=mix(vec3(.60,.78,.96),vec3(.015,.025,.12),D);
  vec3 sea=mix(seaTop,seaBot,smoothstep(0.,hy,sd));
  float xd=abs((uv.x-.74)*ar);
  float rip=.5+.5*sin(sd*260.+fbm(vec2(uv.x*6.,sd*30.)+T*.1)*9.-T*1.2);
  float refl=exp(-xd*xd*26.)*smoothstep(0.,.05,sd)*(1.-smoothstep(.1,.3,sd))*(.35+.5*m+.3*U);
  sea+=sunC*refl*rip*mix(.55,.8,D);
  vec3 col=mix(sea,sky,above);
  col+=vec3(1.)*smoothstep(.0016,0.,abs(uv.y-hy))*mix(.45,.3,D);
  float v=length((uv-.5)*vec2(1.,1.05));
  col*=mix(1.,mix(.92,.55,D),smoothstep(.45,1.,v));
  col+=(hash(gl_FragCoord.xy+fract(T))-.5)*.032;
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const isDark = () => {
  const t = document.documentElement.dataset.theme;
  return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
};

export function Dawn() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!canvas || !gl) return;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (gl.getShaderParameter(s, gl.COMPILE_STATUS)) return s;
      console.error("shader:", gl.getShaderInfoLog(s));
      return null;
    };
    const vs = sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}");
    const fs = sh(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram()!;
    if (!vs || !fs) return;
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const [uR, uT, uP, uD, uU, uM] = ["R", "T", "P", "D", "U", "M"].map((n) => gl.getUniformLocation(prog, n));

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const st = { p: 0, tp: 0, d: isDark() ? 1 : 0, td: isDark() ? 1 : 0, mx: 0.5, my: 0.5, clock: reduce.matches ? 9 : 0, intro: reduce.matches ? 1 : 0 };
    const resize = () => {
      const w = innerWidth, h = innerHeight, cap = w < 700 ? 400_000 : 1_100_000;
      let d = Math.min(devicePixelRatio || 1, 2);
      if (w * h * d * d > cap) d *= Math.sqrt(cap / (w * h * d * d));
      canvas.width = Math.max(2, Math.round(w * d));
      canvas.height = Math.max(2, Math.round(h * d));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const theme = () => { st.td = isDark() ? 1 : 0; };
    const onScroll = () => { const max = document.documentElement.scrollHeight - innerHeight; st.tp = max > 0 ? clamp(scrollY / max) : 0; };
    const onMove = (e: PointerEvent) => { st.mx = e.clientX / innerWidth; st.my = 1 - e.clientY / innerHeight; };
    addEventListener("resize", resize);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointermove", onMove);
    addEventListener("ftl-theme", theme);
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", theme);
    resize(); onScroll(); st.p = st.tp;

    let raf = 0, prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.1);
      prev = now;
      if (!reduce.matches) {
        st.clock += dt;
        st.intro = Math.min(1, st.intro + dt / 3.4);
      }
      st.p += (st.tp - st.p) * 0.06;
      st.d += (st.td - st.d) * 0.08;
      const e = 1 - Math.pow(1 - st.intro, 3);
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, st.clock);
      gl.uniform1f(uP, st.p);
      gl.uniform1f(uD, st.d);
      gl.uniform1f(uU, e);
      gl.uniform2f(uM, st.mx, st.my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onMove);
      removeEventListener("ftl-theme", theme);
      mq.removeEventListener("change", theme);
      setTimeout(() => { if (!canvas.isConnected) gl.getExtension("WEBGL_lose_context")?.loseContext(); }, 60);
    };
  }, []);

  return <canvas ref={ref} className="dawn" aria-hidden="true" />;
}
