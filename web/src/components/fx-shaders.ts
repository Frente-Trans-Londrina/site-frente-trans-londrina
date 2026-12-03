// Shaders dos fundos animados, portados do protótipo aprovado na reunião.
// O cabeçalho (HEAD) traz as cores da bandeira e as funções de ruído; cada fundo é só o corpo do fragment shader.
// Uniforms: R = resolução, T = tempo, M = ponteiro (x, y) e intensidade (z).

export const HEAD = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R; uniform float T; uniform vec4 M;
const vec3 BL=vec3(.357,.808,.98); const vec3 PK=vec3(.961,.663,.722); const vec3 WH=vec3(1.);
vec3 stripe(float k){ k=mod(k,5.); return k<1.?BL:(k<2.?PK:(k<3.?WH:(k<4.?PK:BL))); }
vec3 flagSoft(float s){ float i=floor(s); float f=fract(s); return mix(stripe(i),stripe(i+1.),smoothstep(.78,1.,f)); }
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
float fbm(vec2 p){ float s=0.; float a=.5; for(int i=0;i<4;i++){ s+=a*noise(p); p=p*2.03+vec2(7.1,3.7); a*=.5; } return s*1.06; }
vec2 mp(){ return (M.xy-.5)*vec2(R.x/R.y,1.); }
vec3 post(vec3 c){ vec2 uv=gl_FragCoord.xy/R; float v=smoothstep(1.2,.3,length(uv-.5)); c*=mix(.9,1.,v); c+=(hash(gl_FragCoord.xy+fract(T))-.5)*.03; return clamp(c,0.,1.); }
`;

export type FxKind = "cromo" | "aurora" | "pulso" | "gelatina" | "coracoes";

export const FX: Record<FxKind, string> = {
  // Bandeira de seda ondulando, com luz e brilho.
  cromo: `float Hf(vec2 p){ float t=T*.85; float x=p.x;
  float amp=.1+.11*smoothstep(-.9,1.4,x);
  float h=sin(x*3.1-t*2.3+p.y*1.5)*amp+sin(x*5.8-t*3.2-p.y*2.2+1.7)*amp*.45+sin(x*10.2-t*4.6+p.y*3.3)*amp*.15;
  h+=.05*fbm(vec2(x*2.2+t*.7,p.y*2.-t*.35));
  vec2 d=p-mp(); h+=M.z*.1*exp(-dot(d,d)*4.)*sin(length(d)*11.-T*5.);
  return h; }
void main(){ vec2 p=(gl_FragCoord.xy-.5*R)/R.y; float e=.004; float h=Hf(p);
  vec2 g=vec2(Hf(p+vec2(e,0.))-h,Hf(p+vec2(0.,e))-h)/e;
  vec3 n=normalize(vec3(-g*.85,1.)); vec3 L=normalize(vec3(-.35,.45,.8));
  float dif=clamp(dot(n,L),0.,1.);
  float v=p.y*1.12+p.x*.07+h*.5; float sc=v*5.+2.5; float fi=floor(sc); float ff=fract(sc);
  vec3 base=mix(stripe(fi),stripe(fi+1.),smoothstep(.965,1.,ff));
  float weave=.975+.025*sin(gl_FragCoord.x*1.7)*sin(gl_FragCoord.y*1.7);
  float shade=.66+.5*dif; vec3 col=base*shade*weave;
  float sp=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),36.)*.22; col+=sp;
  col+=.035*smoothstep(.55,1.,sin(p.x*6.5-T*2.6+p.y*2.))*(.4+.6*dif);
  gl_FragColor=vec4(post(col),1.); }`,

  // Cinco faixas de cor serpenteando sobre fundo claro.
  aurora: `void main(){ vec2 uv=gl_FragCoord.xy/R; vec2 p=(gl_FragCoord.xy-.5*R)/R.y;
  vec3 col=mix(vec3(.90,.96,1.),vec3(1.,.93,.96),uv.y);
  for(int i=0;i<5;i++){ float fi=float(i); vec3 lc=stripe(fi); float x=p.x;
    float y=.17*(fi-2.)+.12*sin(x*(1.2+.25*fi)+T*(.3+.06*fi)+fi*1.7)+.07*fbm(vec2(x*1.6+T*.1,fi*3.1))+M.z*.1*exp(-pow(x-mp().x,2.)*5.)*sin(T*2.+fi);
    float dy=p.y-y; float band=smoothstep(.1,.088,abs(dy)); float edge=smoothstep(.1,.088,abs(dy))-smoothstep(.088,.07,abs(dy));
    col=mix(col,lc*(1.-.06*edge),band); }
  gl_FragColor=vec4(post(col),1.); }`,

  // Anéis que se espalham do centro, como uma onda.
  pulso: `float ring(vec2 p,vec2 c,float t){ float d=length(p-c); float w=fract(t); float r=w*1.8; return exp(-pow((d-r)*10.,2.))*(1.-w)*(1.-w); }
void main(){ vec2 p=(gl_FragCoord.xy-.5*R)/R.y; vec3 col=vec3(1.,.97,.985); vec2 c=vec2(0.); float tt=T*.28;
  col=mix(col,BL,clamp(ring(p,c,tt)*1.6,0.,1.)); col=mix(col,PK,clamp(ring(p,c,tt-.06)*1.6,0.,1.)); col=mix(col,vec3(.92,.96,1.),clamp(ring(p,c,tt-.12)*1.2,0.,1.));
  col=mix(col,BL,clamp(ring(p,c,tt+.5)*1.4,0.,1.)); col=mix(col,PK,clamp(ring(p,c,tt+.44)*1.4,0.,1.));
  float dm=length(p-mp());
  col=mix(col,BL,M.z*exp(-pow((dm-.12-.06*sin(T*5.))*14.,2.))); col=mix(col,PK,M.z*exp(-pow((dm-.2-.06*sin(T*5.-1.))*14.,2.)));
  float d0=length(p); col=mix(col,mix(PK,BL,.5+.5*sin(T)),.5*exp(-d0*4.));
  gl_FragColor=vec4(post(col),1.); }`,

  // Gotas de gelatina com as cores da bandeira se fundindo.
  gelatina: `float F(vec2 p){ float ar=R.x/R.y; float f=0.; for(int i=0;i<7;i++){ float fi=float(i);
    vec2 c=vec2(sin(T*.45+fi*1.7)*.62*ar*.7+sin(T*.2+fi)*.1,cos(T*.38+fi*2.3)*.33); vec2 d=p-c; f+=(.012+.003*mod(fi,3.))/dot(d,d); }
  vec2 d=p-mp(); f+=M.z*.03/dot(d,d); return f; }
void main(){ vec2 p=(gl_FragCoord.xy-.5*R)/R.y; float f=F(p);
  vec3 col=mix(vec3(.93,.97,1.),vec3(1.,.94,.97),gl_FragCoord.y/R.y);
  float e=.004; vec2 g=vec2(F(p+vec2(e,0.))-F(p-vec2(e,0.)),F(p+vec2(0.,e))-F(p-vec2(0.,e)));
  float rim=1.-smoothstep(1.,2.2,f); vec3 n=normalize(vec3(-normalize(g+1e-6)*rim*1.3,1.)); vec3 L=normalize(vec3(-.5,.6,.65));
  vec3 base=flagSoft(p.y*3.2+2.6+min(f,3.)*.35+T*.1); float dif=.62+.38*dot(n,L);
  float sp=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),48.);
  vec3 inside=base*dif+sp*.8+pow(1.-n.z,2.)*.25;
  col=mix(col,inside,smoothstep(.97,1.03,f)); gl_FragColor=vec4(post(col),1.); }`,

  // Corações, estrelas e outras formas subindo em camadas.
  coracoes: `float dot2(vec2 v){ return dot(v,v); }
float sdHeart(vec2 p){ p.x=abs(p.x); if(p.y+p.x>1.) return sqrt(dot2(p-vec2(.25,.75)))-sqrt(2.)/4.;
  return sqrt(min(dot2(p-vec2(0.,1.)),dot2(p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y); }
vec2 rot2(vec2 p,float a){ float c=cos(a); float s=sin(a); return vec2(c*p.x-s*p.y,s*p.x+c*p.y); }
float shapeD(float id,vec2 p){
  if(id<1.){ vec2 q=p*2.1; q.y+=.55; return sdHeart(q)/2.1; }
  if(id<2.){ float a=atan(p.y,p.x); float k=abs(fract(a*5./6.28318)-.5)*2.; return length(p)-mix(.17,.46,k); }
  if(id<3.){ vec2 q=abs(p)+vec2(.0001); return (pow(q.x,.6667)+pow(q.y,.6667)-pow(.46,.6667))*.45; }
  if(id<4.){ return abs(length(p)-.3)-.065; }
  float a2=atan(p.y,p.x); return length(p)-(.27+.13*cos(5.*a2));
}
vec3 pal(float c){ return c<1.?BL:(c<2.?PK:(c<3.?vec3(.2,.64,.9):vec3(.95,.5,.67))); }
void main(){ vec2 p=(gl_FragCoord.xy-.5*R)/R.y; vec3 col=mix(vec3(1.,.95,.97),vec3(.93,.97,1.),gl_FragCoord.y/R.y);
  for(int l=0;l<4;l++){ float fl=float(l); bool big=(l==0);
    float sc=big?.62:2.5+(fl-1.)*1.9; vec2 q=rot2(p,.35+.55*fl)*sc; q.y-=T*(big?.045:(.16+.09*(fl-1.))); q.x+=sin(T*.25+fl)*(big?.7:.35); q+=mp()*M.z*.35*(fl+1.);
    vec2 id=floor(q); vec2 f=fract(q)-.5; float h=hash(id+fl*17.);
    float on=step(big?.5:.6,h); float s=big?(.8+.2*hash(id+9.)):(.55+.45*hash(id+9.)); vec2 off=(vec2(hash(id+3.1),hash(id+7.7))-.5)*.4;
    float ang=(hash(id+5.5)-.5)*2.4+sin(T*(big?.35:.7)+h*6.28)*(big?.5:.3); vec2 pp=rot2((f-off)*(1.9/s),ang);
    float sid=floor(hash(id+3.9)*5.); float d=shapeD(sid,pp)*s/1.9;
    float tw=big?1.:(.88+.12*sin(T*2.2+h*40.)); float a=smoothstep(.012,0.,d)*(big?.5:(.92-(fl-1.)*.18))*tw;
    col=mix(col,pal(floor(hash(id+11.)*4.)),on*a); }
  gl_FragColor=vec4(post(col),1.); }`,
};
