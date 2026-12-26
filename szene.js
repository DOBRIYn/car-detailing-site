// Streiflicht: die Haube. Kratzer leuchten nur aus der Richtung der Lampe, Politur wird in eine Maske gemalt.
(function () {
  const $ = K.$, H = window.HAUBE = { modus: 'lampe', gefunden: false, anteil: 0, blank: false };
  const FS = `#version 300 es
precision highp float;uniform vec2 R;uniform vec2 L;uniform float A,T,M,W;uniform vec3 B,Y;uniform sampler2D P;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+17.1));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
// Blech: sanfte Woelbung, zwei Sicken, Haubenkante
float seam(vec2 p){return p.y-(1.16+.16*p.x-.05*p.x*p.x);}
float crease(vec2 p){return p.y-(.50+.20*p.x+.03*p.x*p.x);}
float H(vec2 p){float z=-.030*p.x*p.x-.034*p.y*p.y;float k=crease(p);z+=.030*smoothstep(-.10,.10,k)+.012*exp(-k*k*60.);float e=seam(p);z-=.05*smoothstep(-.10,0.,e)*(1.-step(0.,e));z-=.05*smoothstep(.10,0.,e)*step(0.,e);return z;}
vec3 N(vec2 p){vec2 e=vec2(.002,0);return normalize(vec3(H(p-e.xy)-H(p+e.xy),H(p-e.yx)-H(p+e.yx),.004));}
// Werkstatt: Leuchtstoffroehren an der Decke, helle Wand
vec3 env(vec3 r,float b){float z=max(r.z,.02);vec2 q=r.xy/z;vec3 c=mix(vec3(.20,.22,.24),vec3(.035,.04,.045),smoothstep(0.,.8,r.z));
 float w=.05+b;for(int i=0;i<3;i++){float x=float(i)*1.15-1.0;float d=abs(q.x*.92+q.y*.25-x);float l=smoothstep(w+.030+b*.25,w-.030-b*.25,d)*smoothstep(2.6+b,2.2,abs(q.y-1.4));c+=vec3(.86,.95,1.)*l*(.62/(1.+b*9.));}
 c+=vec3(.05,.057,.064)*smoothstep(.45,.10,r.z);return c*(.10+.90*smoothstep(.02,.42,r.z));}
// ein Feld feiner Kratzer: jeder glaenzt nur, wenn er quer zum Licht liegt
vec3 field(vec2 p,float S,vec2 rad,float px,float cnt){vec2 g=p*S,ig=floor(g);vec3 a=vec3(0);
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 id=ig+vec2(x,y);for(float k=0.;k<cnt;k++){vec2 r=h2(id*1.7+k*7.13+S);vec2 ce=id+r;float an=h1(id+k*3.7+S*2.)*6.2832;vec2 d=vec2(cos(an),sin(an));vec2 q=g-ce;float u=dot(q,d),v=dot(q,vec2(-d.y,d.x));float cv=(h1(id+k*9.1)-.5)*.55;v-=cv*u*u;vec2 tg=normalize(d+vec2(-d.y,d.x)*2.*cv*u);
 float len=.35+.6*h1(id+k*5.3);float w=max(px*S*.55,.0045);float m=smoothstep(w*1.7,w*.25,abs(v))*smoothstep(len,len*.55,abs(u))*min(1.,.0062/w*1.5);
 float al=abs(dot(tg,rad));float gl=exp(-al*al*60.);float st=.35+.65*h1(id+k*2.9);vec3 hue=mix(vec3(1.),.75+.5*cos(6.28*(vec3(0.,.33,.67)+al*3.+r.x)),.28);a+=hue*m*gl*st;}}
 return a;}
float seg(vec2 p,vec2 a,vec2 b,float bow){vec2 d=b-a;float l=length(d);d/=l;vec2 q=p-a;float u=dot(q,d),v=dot(q,vec2(-d.y,d.x));v-=bow*(u/l)*(1.-u/l);float e=max(max(-u,u-l),0.);return length(vec2(v,e));}
void main(){vec2 f=gl_FragCoord.xy/R;float as=R.x/R.y;vec2 q=(f*2.-1.)*vec2(as,1.);
 float zs=as<1.?1.35:1.;vec3 ro=vec3(-.25,-1.75,2.25)*zs;vec3 fw=normalize(vec3(.06,.10,0.)-ro),rt=vec3(1,0,0),up=cross(rt,fw);vec3 rd=normalize(fw*2.35+rt*q.x+up*q.y);
 float tt=-ro.z/rd.z;vec3 p=ro+rd*tt;for(int i=0;i<3;i++){tt-=(p.z-H(p.xy))/rd.z;p=ro+rd*tt;}
 vec2 lq=(L*2.-1.)*vec2(as,1.);vec3 lr=normalize(fw*2.35+rt*lq.x+up*lq.y);float lt=-ro.z/lr.z;vec2 lp=(ro+lr*lt).xy;
 vec3 n=N(p.xy);float ed=seam(p.xy);float px=length(vec2(dFdx(p.x),dFdy(p.y)))*.75;
 vec4 mk=texture(P,f);float pol=M<0.?mk.r:M;float haze=M<0.?mk.g:0.;
 // Orangenhaut
 vec2 op=p.xy*70.;n=normalize(n+vec3(ns(op)-.5,ns(op+9.)-.5,0.)*.005*(1.-.9*pol));
 vec3 v=-rd;float nv=max(dot(n,v),0.);float F=.04+.50*pow(1.-nv,5.);
 vec3 rf=reflect(rd,n);
 // Lampe: steht dort, wo ihr Spiegelbild unter dem Finger liegt
 vec3 nl=N(lp),vl=normalize(vec3(lp,H(lp))-ro),rl=reflect(vl,nl);vec3 lpos=vec3(lp,H(lp))+rl*.95;
 vec3 tl=lpos-p;float dl=length(tl);vec3 l=tl/dl;vec3 hv=normalize(l+v);
 float dif=max(dot(n,l),0.)/(dl*dl);
 vec3 base=B;
 vec3 col=base*(.50+.95*env(n,.6)*1.2)+base*dif*A*1.05;
 float fl=pow(h1(floor(p.xy*520.)),26.);col+=Y*fl*dif*A*.10;
 // Klarlack: Spiegelung, durch Kratzer leicht stumpf
 float dull=(1.-pol)*.10+haze*.22;col+=min(env(rf,dull)*F*mix(2.2,4.6,pol),vec3(.85))*smoothstep(.0,.05,abs(ed));
 // Lampenbild: LED-Ring
 float ca=acos(clamp(dot(rf,l),-1.,1.));float rr=ca*dl;float disc=smoothstep(.085,.075,rr);float led=.72+.28*smoothstep(.2,.9,sin(rr*170.)*.5+.5);
 col+=vec3(.93,.98,1.)*disc*led*2.6*A;col+=vec3(.75,.88,1.)*(exp(-rr*rr*46.)*.17*(1.+dull*7.)+exp(-rr*5.)*.05*(1.+dull*5.))*A;
 // feine Kratzer: Kreise um das Licht entstehen nur aus der Richtung
 vec2 to=p.xy-lp;float r0=length(to);vec2 rad=to/max(r0,1e-3);
 float fall=exp(-r0*r0*2.2)*.80+exp(-r0*1.5)*.16;fall*=smoothstep(.03,.12,r0);
 float den=.55+.75*ns(p.xy*2.3+3.);vec3 sc=field(p.xy,5.,rad,px,6.)*.85+field(p.xy+3.1,9.,rad,px,7.)*.72+field(p.xy-1.7,16.,rad,px,6.)*.50+field(p.xy+5.3,27.,rad,px,4.)*.32;
 float keep=1.-pol;col+=sc*fall*den*keep*A*1.55;
 col+=vec3(.8,.9,1.)*sc*.012*keep;
 // der tiefe Kratzer bleibt
 float w=max(px*.9,.0042);float d1=seg(p.xy,vec2(.18,-.33),vec2(.74,-.06),.05);float br=.55+.45*ns(p.xy*34.);float dm=smoothstep(w*2.1,w*.5,d1)*br;
 vec2 td=normalize(vec2(.56,.27));float g2=.22+.78*exp(-pow(dot(td,rad),2.)*5.);col=mix(col,col*.35+vec3(.60,.62,.64)*(.05+fall*1.5*g2*A),dm*.92*(1.-W));
 float d2=smoothstep(w*3.4,w*1.9,d1)*(1.-dm);col*=1.-.35*d2*(1.-W);
 // Fuge
 float gp=smoothstep(.026,.016,abs(ed));col*=1.-gp*.985;
 col*=mix(.80,1.,smoothstep(1.9,.4,length(q/vec2(max(as,1.),1.))));
 col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);col=pow(clamp(col,0.,1.),vec3(1./2.2));col+=(h1(gl_FragCoord.xy+T)-.5)/255.;o=vec4(col,1);}`;
  let gl, c, s, h, t, u, m, mx, tx, L = [.16, .30], G = [.16, .30], md = true, dirty = true, beruehrt = false, laeuft = 0, intro = 0, dichte = 1.5, zeit = [], KR = [0, 0], netz = new Set(), tempo = 0;
  // Lack: Grundfarbe und Metallflocke
  const LACK = { rot: [.050, .0026, .0062, .55, .10, .12], schwarz: [.006, .0065, .0075, .3, .3, .3], blau: [.0035, .011, .046, .16, .28, .6], silber: [.115, .122, .130, .8, .8, .8] }; let F = LACK.rot, FZ = F;
  H.lack = n => { FZ = LACK[n] || LACK.rot; if (gl) { dirty = true; los() } };
  // dieselbe Stelle der Haube nach jedem Paket, mit demselben Shader in ein kleines Bild gerechnet
  H.probe = (z, stufe, tief, n) => { if (!gl || !z) return; const d = Math.min(2, devicePixelRatio || 1), b = Math.max(260, Math.round(z.clientWidth * d)), k = Math.round(b * 1.05), f = LACK[n] || LACK.rot, g = b * 2.1 | 0, v = k * 1.9 | 0, w = [c.width, c.height]; c.width = g; c.height = v; gl.viewport(0, 0, g, v); gl.uniform2f(u.R, g, v); gl.uniform2f(u.L, .60, .47); gl.uniform1f(u.A, 1); gl.uniform1f(u.T, 0); gl.uniform1f(u.M, stufe); gl.uniform1f(u.W, tief); gl.uniform3f(u.B, ...f.slice(0, 3)); gl.uniform3f(u.Y, ...f.slice(3)); gl.drawArrays(gl.TRIANGLES, 0, 3); z.width = b; z.height = k; z.getContext('2d').drawImage(c, g * .60 - b / 2, v * .53 - k / 2, b, k, 0, 0, b, k); [c.width, c.height] = w; gl.viewport(0, 0, ...w); dirty = true };
  const NX = 18, NY = 10, ruhig = K.ruhig();
  const sh = (t, x) => { const q = gl.createShader(t); gl.shaderSource(q, x); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q)); return q };
  // Wo liegt der tiefe Kratzer auf dem Schirm? gleiche Kamera wie im Shader
  function ort() { const as = c.width / c.height, z = as < 1 ? 1.35 : 1, ro = [-.25 * z, -1.75 * z, 2.25 * z], n = v => { const l = Math.hypot(...v); return v.map(x => x / l) }, x3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], fw = n([.06 - ro[0], .10 - ro[1], -ro[2]]), rt = [1, 0, 0], up = x3(rt, fw), p = [.46 - ro[0], -.195 - ro[1], .0 - ro[2]], w = d(p, fw); KR = [(d(p, rt) / w * 2.35 / as + 1) / 2, (d(p, up) / w * 2.35 + 1) / 2]; t.style.left = (KR[0] * 100) + '%'; t.style.top = ((1 - KR[1]) * 100) + '%'; t.classList.toggle('links', KR[0] > .6) }
  function groesse() { const d = Math.min(devicePixelRatio || 1, dichte), b = Math.round(s.clientWidth * d), k = Math.round(s.clientHeight * d); if (!b || (c.width === b && c.height === k)) return; c.width = b; c.height = k; gl.viewport(0, 0, b, k); ort(); dirty = true }
  function pol(x, y) { const a = s.clientWidth / s.clientHeight, r = 50; const g = mx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(255,0,0,.6)'); g.addColorStop(.72, 'rgba(255,0,0,.42)'); g.addColorStop(1, 'rgba(255,0,0,0)'); const kx = 1 / Math.max(a, .6) * 1.25; mx.save(); mx.translate(x * 512, (1 - y) * 512); mx.scale(kx, 1.25); mx.globalCompositeOperation = 'lighter'; mx.fillStyle = g; mx.beginPath(); mx.arc(0, 0, r, 0, 7); mx.fill(); mx.restore(); md = dirty = true;
    for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const dx = ((i + .5) / NX - x) * 512 / kx, dy = ((j + .5) / NY - y) * 512 / 1.25; if (dx * dx + dy * dy < r * r * .8) netz.add(i * 99 + j) } const n = netz.size / (NX * NY); if (Math.abs(n - H.anteil) > .008) { H.anteil = n; if (n > .72 && !H.blank) { H.blank = true; K.sage('Das Netz ist weg. Der tiefe Kratzer bleibt.') } H.melde && H.melde() } }
  function stell() { h.style.left = G[0] * 100 + '%'; h.style.top = (1 - G[1]) * 100 + '%' }
  const klemm = (x, y) => [K.klemm(x, .02, .98), K.klemm(y, .04, .96)];
  function hin(x, y, reiben) { const p = G; G = klemm(x, y); tempo = Math.hypot(G[0] - p[0], G[1] - p[1]); if (reiben && H.modus === 'politur') for (let i = 1; i <= 6; i++) pol(p[0] + (G[0] - p[0]) * i / 6, p[1] + (G[1] - p[1]) * i / 6); stell(); dirty = true; los() }
  const anfassen = () => { beruehrt = true };
  function los() { if (!laeuft) laeuft = requestAnimationFrame(bild) }
  function bild(n) {
    laeuft = 0; if (s.hidden || !gl) return; let weiter = false;
    if (!beruehrt && !ruhig && intro) { const k = K.klemm((n - intro - 900) / 1700, 0, 1), e = k * k * (3 - 2 * k); G = [.16 + .36 * e, .30 + .32 * Math.sin(e * 2.4)]; stell(); dirty = dirty || k > 0; weiter = k < 1 }
    const z = H.modus === 'politur' ? klemm(G[0] - .13, G[1] + .16) : G, dx = z[0] - L[0], dy = z[1] - L[1]; if (Math.abs(dx) + Math.abs(dy) > 2e-4) { const q = ruhig ? 1 : .36; L = [L[0] + dx * q, L[1] + dy * q]; dirty = weiter = true }
    const a = c.width / c.height, nah = Math.hypot((L[0] - KR[0]) * a, L[1] - KR[1]) < .36; if (nah && !H.gefunden && (beruehrt || ruhig)) { H.gefunden = true; K.sage('Ein tiefer Kratzer. Geht nicht ganz raus.'); H.melde && H.melde() } t.classList.toggle('on', H.gefunden);
    if (F.some((x, i) => Math.abs(x - FZ[i]) > 2e-4)) { F = F.map((x, i) => ruhig ? FZ[i] : x + (FZ[i] - x) * .16); dirty = weiter = true } if (dirty) { if (md) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m); md = false } gl.uniform2f(u.R, c.width, c.height); gl.uniform2f(u.L, ...L); gl.uniform1f(u.A, 1); gl.uniform1f(u.T, 0); gl.uniform1f(u.M, -1); gl.uniform1f(u.W, 0); gl.uniform3f(u.B, ...F.slice(0, 3)); gl.uniform3f(u.Y, ...F.slice(3)); gl.drawArrays(gl.TRIANGLES, 0, 3); dirty = false; if (weiter) { zeit.push(n); if (zeit.length > 24) { const d = (zeit[24] - zeit[0]) / 24; zeit = []; if (d > 24 && dichte > .75) { dichte -= .25; groesse() } } } } else zeit = [];
    motor(); if (weiter) los();
  }
  // Maschine: tiefes Summen, höher bei schneller Hand
  let ac, os, ga; function motor() { if (!ac) return; const an = H.ton && H.modus === 'politur' && greift; ga.gain.setTargetAtTime(an ? .05 : 0, ac.currentTime, .08); os.frequency.setTargetAtTime(88 + Math.min(tempo * 900, 60), ac.currentTime, .1) }
  H.tonum = () => { H.ton = !H.ton; if (H.ton && !ac) { ac = new (window.AudioContext || webkitAudioContext)(); os = ac.createOscillator(); os.type = 'sawtooth'; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; ga = ac.createGain(); ga.gain.value = 0; os.connect(f).connect(ga).connect(ac.destination); os.start() } H.melde && H.melde() };
  let greift = false;
  H.setz = x => { H.modus = x; anfassen(); s.dataset.modus = x; h.setAttribute('aria-label', x === 'lampe' ? 'Lampe. Mit den Pfeiltasten bewegen.' : 'Poliermaschine. Mit den Pfeiltasten bewegen.'); los(); H.melde && H.melde() };
  H.neu = () => { mx.globalCompositeOperation = 'source-over'; mx.fillStyle = '#000'; mx.fillRect(0, 0, 512, 512); netz.clear(); H.anteil = 0; H.blank = false; md = dirty = true; los(); H.melde && H.melde() };
  H.fuehr = (x, y, r) => { anfassen(); hin(x, y, r) }; H.wach = () => { if (!s) return; groesse(); dirty = true; los() }; H.sofort = () => { L = H.modus === 'politur' ? klemm(G[0] - .13, G[1] + .16) : [...G]; dirty = true; los() };
  H.start = () => {
    s = $('#haube'); c = $('canvas', s); h = $('#griff'); t = $('#tief'); s.dataset.modus = 'lampe';
    try { if (new URLSearchParams(location.search).has('ohne')) throw 0; gl = c.getContext('webgl2', { antialias: false, preserveDrawingBuffer: new URLSearchParams(location.search).has('test') }); if (!gl) throw 0; K.haltGL(c); const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p); u = Object.fromEntries(['R', 'L', 'A', 'T', 'M', 'W', 'B', 'Y'].map(n => [n, gl.getUniformLocation(p, n)])) } catch (e) { gl = null; H.fehlt = true; s.classList.add('ohne'); return }
    m = document.createElement('canvas'); m.width = m.height = 512; mx = m.getContext('2d'); mx.fillStyle = '#000'; mx.fillRect(0, 0, 512, 512); tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    const von = e => { const b = s.getBoundingClientRect(), hoch = e.pointerType === 'touch' && H.modus === 'lampe' ? 34 : 0; return [(e.clientX - b.left) / b.width, 1 - (e.clientY - hoch - b.top) / b.height] };
    s.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; if (e.pointerType === 'touch' && !e.target.closest('#griff')) return; anfassen(); greift = true; try { (e.target.closest('#griff') || s).setPointerCapture(e.pointerId) } catch (x) { } s.classList.add('zu'); hin(...von(e)); if (H.modus === 'politur') pol(...G) });
    s.addEventListener('pointermove', e => { if (!greift && e.pointerType !== 'mouse') return; if (e.pointerType === 'mouse' && !e.buttons && e.target.closest('button')) return; anfassen(); hin(...von(e), greift) });
    for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { greift = false; s.classList.remove('zu'); motor() });
    s.addEventListener('click', e => { if (e.target.closest('button') || greift) return; anfassen(); hin(...von(e)); if (H.modus === 'politur') pol(...G) });
    h.addEventListener('keydown', e => { const d = { ArrowLeft: [-.03, 0], ArrowRight: [.03, 0], ArrowUp: [0, .05], ArrowDown: [0, -.05] }[e.key]; if (!d) return; e.preventDefault(); anfassen(); hin(G[0] + d[0], G[1] + d[1], true); K.sage('Unter der Lampe: ' + (H.blank ? 'klarer Lack' : 'feine Kreise') + (H.gefunden ? ', ein tiefer Kratzer.' : '.')) });
    H.bereit = true; new ResizeObserver(() => { groesse(); los() }).observe(s); groesse(); stell(); intro = performance.now(); los()
  };
})();
