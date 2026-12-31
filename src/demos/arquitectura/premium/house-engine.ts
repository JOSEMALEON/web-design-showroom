/**
 * Maqueta solar: una casa de prismas dibujada en WebGL 2 sin librerías.
 * Las sombras son reales (un rayo por muestra contra cada prisma), así que
 * responden a la hora, al giro y a la planta elegida.
 */
export type HouseType = 'planta' | 'dos' | 'patio';
export type Wall = 'cal' | 'tapial' | 'ladrillo' | 'madera';
export interface HouseState { type: HouseType; wall: Wall; water: boolean; hour: number; yaw: number; open: number }
type V3 = [number, number, number];
interface Box { a: V3; b: V3; m: number; g: number }

const MAX = 84;
const M = { wall: 0, base: 1, floor: 2, door: 3, glass: 4, water: 5, leaf: 6, trunk: 7, roof: 8 } as const;
const WALLS: Record<Wall, string> = { cal: '#f4f1e9', tapial: '#cf9a63', ladrillo: '#b86d51', madera: '#b58a5a' };
const lin = (hex: string): V3 => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2) as V3;
type Op = [from: number, to: number, sill: number, head: number, door?: boolean];

function build(type: HouseType, water: boolean): { boxes: Box[]; lamps: V3[]; h: number } {
  const boxes: Box[] = [];
  const T = 0.32;
  const add = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, m: number, g = 0) => boxes.push({ a: [x0, y0, z0], b: [x1, y1, z1], m, g });
  /** Muro con huecos; along = 'x' o 'z'. */
  const wall = (along: 'x' | 'z', s: number, e: number, at: number, y: number, h: number, g: number, ops: Op[] = []) => {
    const put = (s0: number, e0: number, y0: number, y1: number, m: number, inset = 0) => {
      if (e0 - s0 < 0.01 || y1 - y0 < 0.01) return;
      along === 'x' ? add(s0, y0, at + inset, e0, y1, at + T - inset, m, g) : add(at + inset, y0, s0, at + T - inset, y1, e0, m, g);
    };
    let c = s;
    for (const [f, t, sill, head, door] of ops) {
      put(c, s + f, y, y + h, M.wall);
      put(s + f, s + t, y, y + sill, M.wall);
      put(s + f, s + t, y + head, y + h, M.wall);
      put(s + f, s + t, y + sill, y + head, door ? M.door : M.glass, 0.13);
      c = s + t;
    }
    put(c, e, y, y + h, M.wall);
  };
  const room = (x0: number, z0: number, x1: number, z1: number, y: number, h: number, g: number, o: { n?: Op[]; s?: Op[]; e?: Op[]; w?: Op[] }) => {
    wall('x', x0, x1, z0, y, h, g, o.n); wall('x', x0, x1, z1 - T, y, h, g, o.s);
    wall('z', z0 + T, z1 - T, x0, y, h, g, o.w); wall('z', z0 + T, z1 - T, x1 - T, y, h, g, o.e);
  };
  const tree = (x: number, z: number, k = 1) => {
    add(x - 0.13, 0, z - 0.13, x + 0.13, 1.5 * k, z + 0.13, M.trunk);
    add(x - 1 * k, 1.2 * k, z - 0.8 * k, x + 0.7 * k, 2.4 * k, z + 0.9 * k, M.leaf);
    add(x - 0.5 * k, 1.9 * k, z - 1 * k, x + 1.05 * k, 3 * k, z + 0.45 * k, M.leaf);
  };
  const cypress = (x: number, z: number, h: number) => { add(x - 0.42, 0.25, z - 0.42, x + 0.42, h * 0.72, z + 0.42, M.leaf); add(x - 0.26, 0, z - 0.26, x + 0.26, h, z + 0.26, M.leaf); };

  add(-9, -0.7, -7, 9, 0, 7, M.base);
  let lamps: V3[]; let h = 6;
  if (type === 'dos') {
    add(-5.2, 0, -3.6, 3.4, 0.12, 2.6, M.floor);
    room(-5.2, -3.6, 3.4, 2.6, 0.12, 2.9, 0, { s: [[1, 2.1, 0, 2.4, true], [4.2, 7.9, 0, 2.4]], e: [[1.2, 4.2, 0.7, 2.4]], w: [[1.5, 3.5, 0.9, 2.3]], n: [[2, 4, 1.2, 2.3]] });
    add(-1.6, 0.12, -3.28, -1.4, 3.02, -0.6, M.wall);
    add(-5.2, 3.02, -3.6, 3.4, 3.3, 2.6, M.roof, 1);
    add(-2.4, 3.3, -3.1, 5.4, 3.45, 3.5, M.floor, 1);
    room(-2.4, -3.1, 5.4, 3.5, 3.45, 2.7, 1, { s: [[0.8, 3.1, 0.7, 2.1], [4.4, 7.1, 0, 2.2]], e: [[1.5, 4.5, 0.6, 2.1]], w: [[2, 4.2, 0.8, 2.1]] });
    add(-2.4, 6.15, -3.1, 5.4, 6.4, 3.5, M.roof, 2);
    lamps = [[1.4, 1.9, 0.6], [-3.4, 1.9, -0.4], [2, 5.1, 0.6]]; h = 6.4;
  } else if (type === 'planta') {
    add(-6.4, 0, -3.4, 5.8, 0.12, 1.6, M.floor); add(1.8, 0, 1.6, 5.8, 0.12, 4.8, M.floor);
    room(-6.4, -3.4, 5.8, 1.6, 0.12, 3, 0, { s: [[0.9, 2, 0, 2.4, true], [3, 7.6, 0, 2.5]], w: [[1, 3, 0.8, 2.3]], n: [[2, 4.5, 1.2, 2.3], [7, 10, 1.2, 2.3]], e: [[1, 3, 0.8, 2.3]] });
    room(1.8, 1.28, 5.8, 4.8, 0.12, 3, 0, { s: [[0.7, 3.3, 0, 2.4]], w: [[0.5, 2.4, 0, 2.4]] });
    add(-2.6, 0.12, -3.1, -2.4, 3.12, 0, M.wall);
    add(-6.9, 3.12, -3.7, 6.1, 3.4, 2.7, M.roof, 1); add(1.6, 3.12, 2.7, 6.1, 3.4, 5.1, M.roof, 1);
    lamps = [[-0.6, 1.9, -0.8], [-4.6, 1.9, -0.8], [3.8, 1.9, 3]]; h = 4.4;
  } else {
    add(-5.6, 0, -4.8, 5.6, 0.12, 4.8, M.floor);
    room(-5.6, -4.8, 5.6, 4.8, 0.12, 3.1, 0, { s: [[1.4, 2.6, 0, 2.5, true], [6.6, 9.6, 0.9, 2.3]], e: [[3, 6, 0.8, 2.3]], w: [[3, 6, 0.8, 2.3]], n: [[2, 4.5, 1.1, 2.3]] });
    room(-2.4, -1.9, 2.4, 1.9, 0.12, 3.1, 0, { s: [[0.8, 4, 0, 2.5]], n: [[0.8, 4, 0, 2.5]], e: [[0.6, 2.6, 0, 2.5]], w: [[0.6, 2.6, 0, 2.5]] });
    add(-5.8, 3.22, -5, 5.8, 3.48, -1.6, M.roof, 1); add(-5.8, 3.22, 1.6, 5.8, 3.48, 5, M.roof, 1);
    add(-5.8, 3.22, -1.6, -2.1, 3.48, 1.6, M.roof, 1); add(2.1, 3.22, -1.6, 5.8, 3.48, 1.6, M.roof, 1);
    tree(0, 0, 1.05);
    lamps = [[-3.9, 1.9, 0], [3.9, 1.9, 0], [0, 2.1, 3.3]]; h = 4.4;
  }
  if (water) type === 'patio' ? add(-5, 0, 5.4, 3.4, 0.07, 6.4, M.water) : type === 'dos' ? add(-6.4, 0, 4.3, 3.6, 0.07, 6.1, M.water) : add(-6.4, 0, 3.4, 0.4, 0.07, 5.6, M.water);
  if (type !== 'patio') tree(7.2, 5.1, 1.15); else tree(7.4, 4.4, 0.85);
  cypress(-7.8, -4.6, 4.8); cypress(-7.8, -2.6, 4.1);
  if (type !== 'planta') cypress(7.6, -5.2, 4.4);
  add(-8.8, 0, -6.7, 4.5, 1.1, -6.42, M.wall);
  return { boxes, lamps, h };
}

const VS = `#version 300 es
uniform vec4 uA[${MAX}];uniform vec4 uB[${MAX}];uniform mat4 uV;out vec3 p;flat out vec3 n;flat out int id;
void main(){int f=gl_VertexID/6,c=gl_VertexID%6,x=f>>1;float s=(f&1)==1?1.:0.;
vec2 q=c==0||c==3?vec2(0):c==1?vec2(1,0):c==2||c==4?vec2(1):vec2(0,1);vec3 t;t[x]=s;t[(x+1)%3]=q.x;t[(x+2)%3]=q.y;
n=vec3(0);n[x]=s*2.-1.;id=gl_InstanceID;p=mix(uA[id].xyz,uB[id].xyz,t);gl_Position=uV*vec4(p,1);}`;
const FS = `#version 300 es
precision highp float;uniform vec4 uA[${MAX}];uniform vec4 uB[${MAX}];uniform vec3 uC[9];uniform int uN,uS;uniform vec3 uSun,uSC,uSky,uEye,uL[3];uniform float uNight;
in vec3 p;flat in vec3 n;flat in int id;out vec4 o;
float h(vec2 v){return fract(52.9829189*fract(dot(v,vec2(.06711056,.00583715))));}
bool hit(vec3 r,vec3 d,float T){vec3 i=1./d;for(int k=0;k<uN;k++){if(uA[k].w==4.)continue;vec3 a=(uA[k].xyz-r)*i,b=(uB[k].xyz-r)*i,m=min(a,b),x=max(a,b);float e=max(max(m.x,m.y),m.z),f=min(min(x.x,x.y),x.z);if(f>max(e,0.)&&e<T&&e>0.)return true;}return false;}
vec3 mir(vec3 r,vec3 d){vec3 i=1./d;float t=1e3;int g=-1;for(int k=1;k<uN;k++){vec3 a=(uA[k].xyz-r)*i,b=(uB[k].xyz-r)*i,m=min(a,b),x=max(a,b);float e=max(max(m.x,m.y),m.z),f=min(min(x.x,x.y),x.z);if(f>e&&e>0.&&e<t){t=e;g=k;}}
if(g<0)return uSky*1.5;int m=int(uA[g].w);return m==4?mix(uSky*.5,vec3(1.,.55,.2),uNight):uC[m]*(uSky*.8+uSC*.35);}
void main(){int m=int(uA[id].w);vec3 c=uC[m],r=p+n*.012;float z=h(gl_FragCoord.xy);
float nl=max(dot(n,uSun),0.),sh=0.,ao=0.;vec3 t=normalize(abs(n.y)>.5?vec3(1,0,0):vec3(0,1,0)),b=cross(n,t);
vec3 st=normalize(cross(uSun,vec3(.3,1.,.2))),sb=cross(uSun,st);
for(int k=0;k<uS;k++){float u=fract(z+float(k)*.61803),v=fract(z*7.31+float(k)*.7548),a=6.2832*u,q=sqrt(v);
if(nl>0.&&uSC.r>.001&&!hit(r,normalize(uSun+(st*cos(a)+sb*sin(a))*q*.018),60.))sh+=1.;
if(!hit(r,normalize((t*cos(a)+b*sin(a))*q+n*sqrt(1.-v)+1e-4),5.))ao+=1.;}
sh/=float(uS);ao/=float(uS);float up=.55+.45*n.y;
vec3 L=uSC*nl*sh+uSky*mix(.6,1.,up)*(.25+.75*ao)+uSC*.09*(1.-ao*.5);
if(uNight>.01)for(int k=0;k<3;k++){vec3 d=uL[k]-r;float l=length(d);d/=l;float w=max(dot(n,d),0.);if(w>0.&&!hit(r,d,l))L+=vec3(1.,.5,.19)*w*uNight*9./(1.+l*l);}
c*=L;
if(m==4)c=mix(uSky*.22+uSC*nl*sh*.12,vec3(1.,.56,.22)*1.1,uNight*.9);
if(m==5)c=mix(uC[5]*(uSky+uSC*sh*nl*.5),mir(r,reflect(uEye,n)),.5);
c=1.-exp(-c*.8);o=vec4(pow(c,vec3(.4545)),1);}`;

export interface Engine { set(next: Partial<HouseState>): void; size(width: number, height: number): void }

export async function createEngine(canvas: HTMLCanvasElement | OffscreenCanvas, initial: Partial<HouseState>, view: { dpr: number; reduce: boolean }): Promise<Engine | null> {
  const gl = (canvas as HTMLCanvasElement).getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const shader = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
  // El controlador compila en otro hilo: se espera sin bloquear la página.
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  if (parallel) while (!gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) await new Promise((r) => setTimeout(r, 40));
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog); gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(gl.createVertexArray());
  const U = (name: string) => gl.getUniformLocation(prog, name);
  const loc = { A: U('uA'), B: U('uB'), V: U('uV'), C: U('uC'), N: U('uN'), S: U('uS'), sun: U('uSun'), sc: U('uSC'), sky: U('uSky'), eye: U('uEye'), L: U('uL'), night: U('uNight') };

  const target: HouseState = { type: 'dos', wall: 'cal', water: true, hour: 10, yaw: -32, open: 0, ...initial };
  const now = { hour: target.hour, yaw: target.yaw, open: target.open, wall: lin(WALLS[target.wall]) };
  let model = build(target.type, target.water);
  let frame = 0, settle = 0, before = 0;
  // Calidad adaptativa: menos rayos y menos píxeles donde no hay una GPU capaz.
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  let slow = info ? /swiftshader|llvmpipe|software/i.test(String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))) : false;
  let late = 0;
  const A = new Float32Array(MAX * 4), B = new Float32Array(MAX * 4);
  const mix = (a: V3, b: V3, t: number) => a.map((v, i) => v + (b[i]! - v) * t) as V3;
  const clamp = (v: number) => Math.min(1, Math.max(0, v));

  const draw = (samples: number) => {
    const { boxes, lamps, h } = model;
    boxes.forEach((b, i) => { const y = b.g * now.open * 3.4; A.set([b.a[0], b.a[1] + y, b.a[2], b.m], i * 4); B.set([b.b[0], b.b[1] + y, b.b[2], 0], i * 4); });
    // El sol nace al este (+x), pasa por el sur (+z) y se pone al oeste (-x).
    const day = (now.hour - 6.6) / 14.6, el = Math.sin(Math.PI * day) * 1.08, az = Math.PI * day;
    const e = Math.max(el, 0.06), sun: V3 = [Math.cos(az) * Math.cos(e), Math.sin(e), Math.sin(az) * Math.cos(e)];
    const k = clamp(el / 0.12), warm = clamp(1 - el / 0.75);
    const sc = mix([2.5, 2.35, 2.15], [2.6, 1.25, 0.5], warm).map((v) => v * k) as V3;
    const dusk = clamp((el + 0.12) / 0.3);
    const sky = mix([0.035, 0.055, 0.16], mix([0.5, 0.62, 0.86], [0.52, 0.46, 0.6], warm), dusk);
    const yaw = (now.yaw * Math.PI) / 180, pitch = 0.56, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const w = canvas.width, H = canvas.height, asp = w / H, span = Math.max(8.4 + now.open * 2.6, 11.7 / asp), mid = h * 0.32 + now.open * 2.2;
    const X = 1 / (span * asp), Y = 1 / span, Z = -1 / 60;
    // Proyección axonométrica: giro en planta y picado constante, como en un plano.
    const V = new Float32Array([
      cy * X, -sy * sp * Y, sy * cp * Z, 0,
      0, cp * Y, sp * Z, 0,
      -sy * X, -cy * sp * Y, cy * cp * Z, 0,
      0, -mid * cp * Y, 0, 1,
    ]);
    gl.viewport(0, 0, w, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform4fv(loc.A, A); gl.uniform4fv(loc.B, B); gl.uniformMatrix4fv(loc.V, false, V);
    gl.uniform3fv(loc.C, new Float32Array([now.wall, lin('#dcd6c9'), lin('#cbb898'), lin('#2a3f9d'), lin('#9fb4c8'), lin('#2f6f8f'), lin('#76855c'), lin('#7d6750'), mix(now.wall, lin('#e9e5dc'), 0.6)].flat()));
    gl.uniform1i(loc.N, boxes.length); gl.uniform1i(loc.S, samples);
    gl.uniform3fv(loc.sun, sun); gl.uniform3fv(loc.sc, sc); gl.uniform3fv(loc.sky, sky);
    gl.uniform3fv(loc.eye, [-sy * cp, -sp, -cy * cp]);
    gl.uniform3fv(loc.L, lamps.flat()); gl.uniform1f(loc.night, clamp(1 - (el + 0.02) / 0.2));
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, boxes.length);
  };

  const tick = (time: number) => {
    frame = 0;
    // Suavizado según el tiempo real: dura lo mismo en cualquier dispositivo.
    const dt = Math.min(0.5, before ? (time - before) / 1000 : 0.016);
    const t = view.reduce ? 1 : 1 - Math.exp(-dt * 8);
    let moving = false;
    for (const key of ['hour', 'yaw', 'open'] as const) {
      const d = target[key] - now[key];
      if (Math.abs(d) > 0.004) { now[key] += d * t; moving = true; } else now[key] = target[key];
    }
    const goal = lin(WALLS[target.wall]);
    if (goal.some((v, i) => Math.abs(v - now.wall[i]!) > 0.004)) { now.wall = mix(now.wall, goal, t); moving = true; }
    if (moving) {
      if (before && time - before > 55 && ++late > 6 && !slow) { slow = true; resize(); }
      before = time; settle = 0; draw(slow ? 1 : 3); request();
    } else { before = 0; if (settle++ < 1) draw(slow ? 5 : 16); }
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(tick); };

  let css: [number, number] = [0, 0];
  const resize = () => {
    const dpr = Math.min(view.dpr, slow ? 0.8 : 1.75);
    const w = Math.round(css[0] * dpr), h = Math.round(css[1] * dpr);
    if (w && h && (w !== canvas.width || h !== canvas.height)) { canvas.width = w; canvas.height = h; settle = 0; request(); }
  };

  return {
    size(width, height) { css = [width, height]; resize(); },
    set(next) {
      const rebuild = (next.type && next.type !== target.type) || (next.water !== undefined && next.water !== target.water);
      Object.assign(target, next);
      if (rebuild) model = build(target.type, target.water);
      settle = 0; request();
    },
  };
}
