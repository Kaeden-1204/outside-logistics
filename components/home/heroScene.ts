import * as THREE from "three";
import { STATIONS, OVERVIEW } from "@/data/home";

function disposeObject(root: THREE.Object3D) {
  root.traverse((o: any) => {
    if (o.geometry) o.geometry.dispose();
    const m = o.material;
    if (m) (Array.isArray(m) ? m : [m]).forEach((x: any) => x.dispose());
  });
}

export class HeroScene {
  cv: HTMLCanvasElement;
  root: any = null;
  r: any = null;
  io: any = null;
  scene: any = null;
  raf = 0;
  dead = false;
  cur = -1;
  auto = true;
  vis = true;
  offs: (() => void)[] = [];
  mx = 0;
  my = 0;
  still = false;
  draw: any = null;
  onR: any = null;
  nextAt = 0;
  resumeAt = 0;

  constructor(cv: HTMLCanvasElement) {
    this.cv = cv;
  }

  start() {
    this.init(THREE);
  }

  dispose() {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.offs.forEach((f) => f());
    this.offs = [];
    if (this.io) this.io.disconnect();
    if (this.scene) disposeObject(this.scene);
    if (this.r) this.r.dispose();
  }

  on(el: any, ev: string, fn: any) {
    el.addEventListener(ev, fn);
    this.offs.push(() => el.removeEventListener(ev, fn));
  }

  goTo(i: number, manual: boolean) {
  const now = performance.now();
  this.cur = i; this.nextAt = now + 6800;
  if (manual) { this.auto = false; this.resumeAt = now + 25000; }
  const root = this.root; if (!root) return;
  const s = i >= 0 ? STATIONS[i] : OVERVIEW;
  const set = (k, v) => { const el = root.querySelector('[data-i="' + k + '"]'); if (el) el.textContent = v; };
  set('n', s.n); set('t', s.name); set('b', s.body); set('m', s.m); set('v', s.v); set('x', s.x);
  root.querySelectorAll('[data-chip]').forEach((el) => el.setAttribute('data-on', +el.getAttribute('data-chip') === i ? '1' : '0'));
  root.querySelectorAll('[data-dk]').forEach((el) => { const on = +el.getAttribute('data-dk') === i; el.setAttribute('data-on', on ? '1' : '0'); el.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  if (this.still && this.draw) this.draw(true);
  }

  init(T: typeof THREE) {
  const cv = this.cv, root = cv.closest('section'); this.root = root;
  const r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); this.r = r;
  const pr = Math.min(window.devicePixelRatio || 1, 2); r.setPixelRatio(pr);
  const still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); this.still = still;
  const FOV = 32, scene = new T.Scene(), cam = new T.PerspectiveCamera(FOV, 1, 0.1, 80);
  this.scene = scene;
  scene.add(new T.AmbientLight(0xffffff, 0.75));
  const key = new T.DirectionalLight(0xffffff, 0.95); key.position.set(3, 8, 4); scene.add(key);
  const K = 0.36, W = (lo, la) => [(lo - 26) * K, (-la - 21) * K];
  const coast = [[12,-5.5],[24,-8],[30,-8],[34,-9.5],[40.5,-10.6],[40.6,-14.5],[37,-17.5],[36.5,-18.6],[34.9,-19.8],[35.2,-22],[35.5,-24],[33,-25.9],[32.9,-26.8],[32.4,-28.8],[31,-29.9],[29.8,-31.5],[27.9,-33],[25.6,-34],[22,-34.2],[20,-34.8],[18.4,-34],[18,-32],[16.5,-28.6],[15.2,-26.6],[14.5,-23],[11.8,-18],[11.8,-16],[13.5,-12],[13,-9]].map((q) => W(q[0], q[1]));
  const inside = (x, z) => { let c = false; for (let i = 0, j = coast.length - 1; i < coast.length; j = i++) { const a = coast[i], b = coast[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const segD = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1]; let t = ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz); t = Math.max(0, Math.min(1, t)); return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz); };
  const dist = (x, z) => { let m = 9; for (let i = 0; i < coast.length; i++) { const d = segD(x, z, coast[i], coast[(i + 1) % coast.length]); if (d < m) m = d; } return m; };
  const distN = (x, z) => { let m = 9; for (let i = 0; i < 4; i++) { const d = segD(x, z, coast[i], coast[i + 1]); if (d < m) m = d; } return m; };
  const nz = (x) => { if (x <= coast[0][0] || x >= coast[4][0]) return -99; for (let i = 0; i < 4; i++) { const a = coast[i], b = coast[i + 1]; if (x >= a[0] && x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return -99; };
  const hgt = (x, z) => { if (!inside(x, z)) return -0.1; const e = Math.min(1, dist(x, z) / 2.4), s = e * e * (3 - 2 * e); return 0.62 * s + 0.16 * s * Math.sin(x * 1.9 + z * 1.3) * Math.cos(z * 2.1 - x * 0.7) + 0.05 * s * Math.sin(x * 6 + z * 5); };
  const P = [], Lr = [], Rr = [], Fr = [], s0 = 0.085;
  for (let x = -6.1; x <= 6.3; x += s0) for (let z = -5.9; z <= 5.7; z += s0) {
  const jx = x + (Math.random() - 0.5) * 0.03, jz = z + (Math.random() - 0.5) * 0.03;
  if (inside(jx, jz)) { P.push(jx, hgt(jx, jz), jz); Lr.push(1); Rr.push(Math.random()); Fr.push(Math.min(1, distN(jx, jz) / 0.9)); }
  }
  for (let x = -6.1; x <= 6.3; x += 0.3) for (let z = -5.9; z <= 5.7; z += 0.3) {
  const jx = x + (Math.random() - 0.5) * 0.12, jz = z + (Math.random() - 0.5) * 0.12;
  if (!inside(jx, jz) && jz > nz(jx)) { P.push(jx, -0.1, jz); Lr.push(0); Rr.push(Math.random()); Fr.push(1); }
  }
  const pg = new T.BufferGeometry();
  pg.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3));
  pg.setAttribute('aL', new T.BufferAttribute(new Float32Array(Lr), 1));
  pg.setAttribute('aR', new T.BufferAttribute(new Float32Array(Rr), 1));
  pg.setAttribute('aF', new T.BufferAttribute(new Float32Array(Fr), 1));
  const U = { uTime: { value: 0 }, uPx: { value: 30 }, uMouse: { value: new T.Vector2(99, 99) }, uFocus: { value: new T.Vector3() }, uRad: { value: 6 }, uMax: { value: 6 }, uG: { value: new T.Color(0x8CC63F) } };
  const VS = 'uniform float uTime,uPx,uRad,uMax;uniform vec2 uMouse;uniform vec3 uFocus;attribute float aL,aR,aF;varying float vH,vA,vRing,vM,vL,vF;void main(){vec3 p=position;vL=aL;vF=aF;float dm=distance(p.xz,uMouse);float m=exp(-dm*dm*1.6);vM=m;float df=distance(p.xz,uFocus.xz);float ph=fract(uTime*.26);float ring=exp(-pow((df-ph*uRad)*4.2,2.))*(1.-ph);vRing=ring;if(aL<.5){p.y+=.025*sin(p.x*2.1+uTime*.9+p.z*1.7)+ring*.05;}else{p.y+=m*.2+ring*.1;}vH=position.y;vec4 mv=modelViewMatrix*vec4(p,1.);vA=-mv.z;gl_PointSize=clamp(uPx*(1.+aR*.7+m*.7+ring*.7)/(-mv.z),1.,uMax);gl_Position=projectionMatrix*mv;}';
  const FS = 'uniform vec3 uG;varying float vH,vA,vRing,vM,vL,vF;void main(){vec2 c=gl_PointCoord-.5;float d=length(c);if(d>.5)discard;float f=abs(fract(vH*7.)-.5);float band=smoothstep(.40,.5,f);vec3 land=mix(vec3(.2,.29,.23),uG,band*.95);vec3 sea=vec3(.1,.2,.25);vec3 col=mix(sea,land,vL);col=mix(col,uG*1.3,clamp(vM*.7+vRing*.6,0.,1.));float a=(1.-d*2.)*mix(.5,1.,vL)*(.6+.4*band*vL);a*=vF*clamp(1.-(vA-15.)/16.,0.,1.);a=min(1.,a+(vRing*.5+vM*.35)*vF);gl_FragColor=vec4(col,a);}';
  scene.add(new T.Points(pg, new T.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
  const cl = coast.slice(4).concat([coast[0]]);
  const coastLine = new T.Line(new T.BufferGeometry().setFromPoints(cl.map((q) => new T.Vector3(q[0], 0.01, q[1]))), new T.LineBasicMaterial({ color: 0x8CC63F, transparent: true, opacity: 0.5 })); scene.add(coastLine);
  const route = (keys) => {
  const c0 = new T.CatmullRomCurve3(keys.map((q) => { const w = W(q[0], q[1]); return new T.Vector3(w[0], 0, w[1]); }), false, 'centripetal');
  const n = Math.max(20, Math.ceil(c0.getLength() / 0.1));
  return new T.CatmullRomCurve3(c0.getSpacedPoints(n).map((p) => new T.Vector3(p.x, hgt(p.x, p.z) + 0.07, p.z)), false, 'centripetal');
  };
  const TV = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const TF = 'uniform vec3 uCol;uniform float uTime,uLen,uProg,uSpd,uAlpha;varying vec2 vUv;void main(){float f=fract(vUv.x*uLen-uTime*uSpd);float g=exp(-f*6.);float done=1.-smoothstep(uProg-.004,uProg+.004,vUv.x);float k=mix(.3,1.,done);vec3 c=uCol*(.55+g*1.7)*k;float a=(.35+g*.65)*k*uAlpha;gl_FragColor=vec4(c,a);}';
    const addRoute = (curve, col, thick, spd, alpha, main) => {
  const len = curve.getLength();
  const m = new T.ShaderMaterial({ uniforms: { uCol: { value: new T.Color(col) }, uTime: U.uTime, uLen: { value: len / 2.6 }, uProg: { value: 9 }, uSpd: { value: spd }, uAlpha: { value: alpha } }, vertexShader: TV, fragmentShader: TF, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
  scene.add(new T.Mesh(new T.TubeGeometry(curve, Math.ceil(len / 0.06), thick, 6, false), m));
  scene.add(new T.Mesh(new T.TubeGeometry(curve, Math.ceil(len / 0.12), thick * 3.2, 6, false), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: main ? 0.1 : 0.06, depthWrite: false, blending: T.AdditiveBlending })));
  return m;
  };
  const GREEN = 0x8CC63F, RUST = 0xF2F1EC;
  const mainC = route([[27.7,-12.6],[28.1,-15.2],[27.9,-18.4],[28.9,-22],[29.4,-25.2],[30.9,-27.2],[31.5,-28.3],[32.1,-28.85],[34.5,-29.4],[37.2,-29.9],[41.5,-30.6]]);
  const mainM = addRoute(mainC, GREEN, 0.034, 0.12, 1, true);
  const others = [
  [[[22.9,-27.6],[20.6,-29.3],[18.9,-31.4],[18.2,-33]], GREEN],
  [[[22.9,-27.6],[24.2,-30.2],[25.1,-32.4],[25.6,-33.7]], GREEN],
  [[[29.4,-25.2],[30.6,-25.7],[31.8,-26],[32.6,-26.1]], GREEN],
  [[[29.4,-25.2],[29.9,-27.6],[30.5,-29],[31,-29.9]], GREEN],
  [[[28.1,-15.2],[30.5,-17.4],[33,-19.2],[34.8,-19.8]], RUST],
  [[[22.9,-27.6],[25.4,-26.4],[27.6,-26],[29.4,-25.2]], GREEN]
  ].map((o) => { const c = route(o[0]); addRoute(c, o[1], 0.018, 0.1, 0.8, false); return { c, col: o[1] }; });
  const bone = new T.MeshBasicMaterial({ color: 0xF2F1EC }), gmat = new T.MeshBasicMaterial({ color: GREEN });
  [[22.9,-27.6],[29.4,-25.2]].forEach((q) => { const w = W(q[0], q[1]), y = hgt(w[0], w[1]); const m = new T.Mesh(new T.BoxGeometry(0.1, 0.1, 0.1), bone); m.position.set(w[0], y + 0.1, w[1]); scene.add(m); const b = new T.Mesh(new T.CylinderGeometry(0.01, 0.01, 0.9, 6), new T.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.3, depthWrite: false, blending: T.AdditiveBlending })); b.position.set(w[0], y + 0.5, w[1]); scene.add(b); });
  const ringsA = [];
  [[18.2,-33],[25.6,-33.7],[32.6,-26.1],[31,-29.9],[34.8,-19.8]].forEach((q) => { const w = W(q[0], q[1]); [0, 0.5].forEach((o) => { const rg = new T.Mesh(new T.TorusGeometry(0.15, 0.015, 6, 32), new T.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.6, depthWrite: false, blending: T.AdditiveBlending })); rg.rotation.x = -Math.PI / 2; rg.position.set(w[0], 0.05, w[1]); scene.add(rg); ringsA.push({ rg, o }); }); });
  const sNear = mainC.getSpacedPoints(800);
  const stn = STATIONS.map((s, i) => {
  const w = W(s.ll[0], s.ll[1]); let bi = 0, bd = 1e9;
  sNear.forEach((p, k) => { const d = (p.x - w[0]) * (p.x - w[0]) + (p.z - w[1]) * (p.z - w[1]); if (d < bd) { bd = d; bi = k; } });
  const u = bi / 800, pos = mainC.getPointAt(u);
  const g = new T.Group(); g.position.copy(pos); scene.add(g);
  const ring = new T.Mesh(new T.TorusGeometry(0.14, 0.02, 8, 36), gmat); ring.rotation.x = -Math.PI / 2; g.add(ring);
  const beamM = new T.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.4, depthWrite: false, blending: T.AdditiveBlending });
  const beam = new T.Mesh(new T.CylinderGeometry(0.008, 0.008, 1.0, 6), beamM); beam.position.y = 0.5; g.add(beam);
  const cap = new T.Mesh(new T.SphereGeometry(0.035, 12, 12), bone); cap.position.y = 1.0; g.add(cap);
  return { pos, u, g, ring, beamM, cap, s: 1, i };
  });
  const dark = new T.MeshStandardMaterial({ color: 0x2A332D, roughness: 0.8, flatShading: true });
  const rustM = new T.MeshStandardMaterial({ color: 0xF2F1EC, roughness: 0.8, flatShading: true });
  const plumM = new T.MeshStandardMaterial({ color: 0x8C958E, roughness: 0.8, flatShading: true });
  const crane = new T.Group(); const p5 = stn[4].pos;
  crane.position.set(p5.x - 0.1, p5.y, p5.z - 0.05);
  [[-0.12, 0], [0.12, 0]].forEach((q) => { const l = new T.Mesh(new T.BoxGeometry(0.02, 0.36, 0.02), gmat); l.position.set(q[0], 0.18, q[1]); crane.add(l); });
  const beamB = new T.Mesh(new T.BoxGeometry(0.5, 0.025, 0.03), gmat); beamB.position.set(0.1, 0.36, 0); crane.add(beamB); scene.add(crane);
  ([[-0.3, 0.16, 0.1, dark], [-0.18, 0.2, 0.09, rustM], [-0.38, 0.28, 0.08, plumM]] as any[][]).forEach((q) => { const c = new T.Mesh(new T.ConeGeometry(q[2], q[2] * 1.1, 7), q[3]); c.position.set(p5.x + q[0] - 0.1, p5.y + q[2] * 0.5, p5.z + q[1]); scene.add(c); });
  const p1 = stn[0].pos;
  const pit = new T.Mesh(new T.CylinderGeometry(0.2, 0.12, 0.05, 14), new T.MeshBasicMaterial({ color: 0x050605 })); pit.position.set(p1.x, p1.y - 0.02, p1.z); scene.add(pit);
  const locM = new T.MeshStandardMaterial({ color: 0x8CC63F, roughness: 0.6, flatShading: true }), wagM = new T.MeshStandardMaterial({ color: 0x3A443C, roughness: 0.8, flatShading: true });
  const wagG = new T.BoxGeometry(0.05, 0.04, 0.09), locG = new T.BoxGeometry(0.06, 0.06, 0.12), oreG = new T.BoxGeometry(0.04, 0.016, 0.07);
  const oreCols = [0xF2F1EC, 0x1A1D1B, 0x8C958E, 0xB5E07A].map((c) => new T.MeshStandardMaterial({ color: c, roughness: 0.9, flatShading: true }));
  const trains = [];
  const addTrain = (curve, off, spd, oi) => {
  const len = curve.getLength(), cars = [];
  for (let i = 0; i < 10; i++) { const m = new T.Mesh(i === 0 ? locG : wagG, i === 0 ? locM : wagM); if (i > 0) { const o = new T.Mesh(oreG, oreCols[oi % 4]); o.position.y = 0.026; m.add(o); } scene.add(m); cars.push(m); }
  trains.push({ curve, len, cars, off, spd });
  };
  addTrain(mainC, 0.02, 0.016, 0); addTrain(mainC, 0.5, 0.016, 1);
  others.forEach((o, i) => addTrain(o.c, i * 0.17, 0.034, i + 2));
  const hullS = new T.Shape(); hullS.moveTo(-0.34, 0); hullS.lineTo(0.3, 0); hullS.lineTo(0.44, 0.07); hullS.lineTo(-0.34, 0.07); hullS.closePath();
  const hullG = new T.ExtrudeGeometry(hullS, { depth: 0.14, bevelEnabled: false }); hullG.translate(0, 0, -0.07); hullG.rotateY(-Math.PI / 2);
  const ship = new T.Group(); ship.add(new T.Mesh(hullG, dark));
  [-0.18, -0.02, 0.14].forEach((z, k) => { const h = new T.Mesh(new T.BoxGeometry(0.1, 0.05, 0.12), k === 1 ? rustM : plumM); h.position.set(0, 0.095, z); ship.add(h); });
  const br = new T.Mesh(new T.BoxGeometry(0.1, 0.1, 0.07), new T.MeshStandardMaterial({ color: 0xF2F1EC, roughness: 0.7, flatShading: true })); br.position.set(0, 0.12, -0.28); ship.add(br); scene.add(ship);
  const sea = route([[32.1,-28.85],[34.5,-29.4],[37.2,-29.9],[41.5,-30.6]]);
  const tmp = new T.Vector3(), tmp2 = new T.Vector3(), rc = new T.Raycaster(), plane = new T.Plane(new T.Vector3(0, 1, 0), 0), hit = new T.Vector3(), ndc = new T.Vector2(), mouse = new T.Vector2(99, 99);
  const ovPos = new T.Vector3(0, 14.6, 10.8), ovLook = new T.Vector3(0.2, 0, 1.2), cp = ovPos.clone(), cl2 = ovLook.clone(), tp = new T.Vector3(), tl = new T.Vector3(), foc = new T.Vector3();
  const chips = [].slice.call(root.querySelectorAll('[data-chip]')), cofs = [0, 0, 0, 0, -30, 0];
  let prog = 1, last = performance.now(), W2 = 1, H2 = 1, hasM = false;
  const t0 = performance.now(); this.nextAt = t0 + 3600;
  const size = () => {
  W2 = cv.clientWidth; H2 = cv.clientHeight; if (!W2 || !H2) return;
  r.setSize(W2, H2, false); cam.aspect = W2 / H2;
  if (W2 > 880) cam.setViewOffset(W2, H2, -W2 * 0.14, 0, W2, H2); else cam.clearViewOffset();
  cam.updateProjectionMatrix();
  U.uPx.value = 0.042 * H2 * pr / (2 * Math.tan(FOV * Math.PI / 360)); U.uMax.value = 5.5 * pr;
  if (still && this.draw) this.draw(true);
  };
  this.onR = size; this.on(window, 'resize', size);
  const onMove = (e) => { const b = cv.getBoundingClientRect(); ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); this.mx = ndc.x; this.my = ndc.y; hasM = true; if (still) this.draw(true); };
  const onLeave = () => { hasM = false; this.mx = 0; this.my = 0; mouse.set(99, 99); U.uMouse.value.set(99, 99); };
  this.on(root, 'pointermove', onMove); this.on(root, 'pointerleave', onLeave);
  const draw = (force) => {
  const now = performance.now(), dt = force ? 1 : Math.min(0.05, (now - last) / 1000); last = now;
  const t = still ? 4 : (now - t0) / 1000; U.uTime.value = t;
  if (!still) {
  if (!this.auto && now > this.resumeAt) { this.auto = true; this.nextAt = now + 3000; }
  if (this.auto && now > this.nextAt) this.goTo(this.cur >= 5 ? -1 : this.cur + 1, false);
  }
  const i = this.cur, k = still ? 1 : 1 - Math.exp(-dt * 2.3);
  if (i < 0) { tp.copy(ovPos); tp.x += still ? 0 : Math.sin(t * 0.1) * 0.9; tl.copy(ovLook); foc.set(0.3, 0, 0.2); U.uRad.value += (7 - U.uRad.value) * k; }
  else { const S = stn[i], a = -0.6 + i * 0.22 + (still ? 0 : Math.sin(t * 0.14) * 0.35); tl.copy(S.pos); tl.y += 0.15; tp.set(S.pos.x + Math.sin(a) * 6.2, S.pos.y + 3.9, S.pos.z + Math.cos(a) * 6.2); foc.copy(S.pos); U.uRad.value += (3.2 - U.uRad.value) * k; }
  tp.x += this.mx * 0.5; tp.y -= this.my * 0.28;
  cp.lerp(tp, k); cl2.lerp(tl, k); cam.position.copy(cp); cam.lookAt(cl2);
  U.uFocus.value.lerp(foc, k);
  if (hasM) { rc.setFromCamera(ndc, cam); if (rc.ray.intersectPlane(plane, hit)) { mouse.x += (hit.x - mouse.x) * 0.25; mouse.y += (hit.z - mouse.y) * 0.25; if (mouse.x > 50) mouse.set(hit.x, hit.z); U.uMouse.value.copy(mouse); } }
  const progT = i < 0 ? 1.01 : stn[i].u; prog += (progT - prog) * k; mainM.uniforms.uProg.value = prog;
  stn.forEach((S, j) => { const on = j === i, tgt = on ? 1.4 : 1; S.s += (tgt - S.s) * k; S.ring.scale.setScalar(S.s * (on && !still ? 1 + 0.1 * Math.sin(t * 4) : 1)); S.beamM.opacity = on ? 0.85 : 0.35; S.cap.scale.setScalar(on ? 1.4 : 1); });
  trains.forEach((tr) => { for (let c = 0; c < tr.cars.length; c++) { const u0 = ((t * tr.spd + tr.off - c * 0.115 / tr.len) % 1 + 1) % 1, m = tr.cars[c]; tr.curve.getPointAt(u0, tmp); m.position.copy(tmp); m.position.y += 0.04; tr.curve.getPointAt(Math.min(1, u0 + 0.004), tmp2); tmp2.y += 0.04; if (tmp2.distanceToSquared(m.position) > 1e-8) m.lookAt(tmp2); } });
  const su = still ? 0.35 : (t * 0.032) % 1; sea.getPointAt(su, tmp); ship.position.set(tmp.x, tmp.y + 0.03 + Math.sin(t * 1.4) * 0.012, tmp.z); sea.getPointAt(Math.min(1, su + 0.01), tmp2); tmp2.y = ship.position.y; ship.lookAt(tmp2); const sc = still ? 1 : Math.min(1, su * 12) * Math.min(1, (1 - su) * 12); ship.scale.setScalar(Math.max(0.001, sc));
  ringsA.forEach((o) => { const ph = still ? 0.3 + o.o * 0.3 : (t * 0.35 + o.o) % 1; o.rg.scale.setScalar(1 + ph * 2.4); o.rg.material.opacity = (1 - ph) * 0.65; });
  chips.forEach((el, j) => { const S = stn[j]; tmp.copy(S.pos); tmp.y += 1.2; tmp.project(cam); const x = (tmp.x * 0.5 + 0.5) * W2, y = (-tmp.y * 0.5 + 0.5) * H2 + cofs[j]; const vis = tmp.z < 1 && x > 20 && x < W2 - 20 && y > 100 && y < H2 - 150; el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-100%)'; el.style.opacity = vis ? '1' : '0'; });
  r.render(scene, cam);
  };
  this.draw = draw;
  this.io = new IntersectionObserver((es) => { this.vis = es[0].isIntersecting; }, { threshold: 0 }); this.io.observe(root);
  size(); this.goTo(-1, false); this.nextAt = performance.now() + 3600;
  const loop = () => { if (this.dead) return; this.raf = requestAnimationFrame(loop); if (!this.vis || document.hidden) { last = performance.now(); return; } draw(false); };
  if (still) draw(true); else loop();
  }
}
