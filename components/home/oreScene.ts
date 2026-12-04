import * as THREE from "three";
import { FAMILIES } from "@/data/home";

function disposeObject(root: THREE.Object3D) {
  root.traverse((o: any) => {
    if (o.geometry) o.geometry.dispose();
    const m = o.material;
    if (m) (Array.isArray(m) ? m : [m]).forEach((x: any) => x.dispose());
  });
}

export class OreScene {
  cv2: HTMLCanvasElement;
  r2: any = null;
  io2: any = null;
  scene: any = null;
  raf2 = 0;
  dead = false;
  offs: (() => void)[] = [];
  draw2: any = null;

  constructor(cv: HTMLCanvasElement) {
    this.cv2 = cv;
  }

  start() {
    this.init2(THREE);
  }

  dispose() {
    this.dead = true;
    cancelAnimationFrame(this.raf2);
    this.offs.forEach((f) => f());
    this.offs = [];
    if (this.io2) this.io2.disconnect();
    if (this.scene) disposeObject(this.scene);
    if (this.r2) this.r2.dispose();
  }

  on(el: any, ev: string, fn: any) {
    el.addEventListener(ev, fn);
    this.offs.push(() => el.removeEventListener(ev, fn));
  }

  init2(T: typeof THREE) {
  const cv = this.cv2, box = cv.parentNode;
  const r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); this.r2 = r; r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 80); cam.position.set(0, 9.6, 17); cam.lookAt(0, 0, 0.2);
  this.scene = scene;
  scene.fog = new T.Fog(0x0A0D0B, 24, 42);
  scene.add(new T.HemisphereLight(0xffffff, 0x2a3a28, 0.7));
  const key = new T.DirectionalLight(0xffffff, 1.05); key.position.set(4, 8, 6); scene.add(key);
  const rim = new T.DirectionalLight(0x8CC63F, 0.9); rim.position.set(-6, 3, -6); scene.add(rim);
  const rnd = (s) => { const x = Math.sin(s * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
  const mat = (c: number, o?: any) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.7, metalness: 0.1, flatShading: true }, o || {}));
  const rock = (seed: number, sx: number, sy: number, sz: number, m: any, det?: number, amp?: number, bands?: any) => {
  const g = new T.IcosahedronGeometry(1, det), p: any = g.attributes.position, cols = bands ? new Float32Array(p.count * 3) : null;
  const c1 = bands ? new T.Color(bands[0]) : null, c2 = bands ? new T.Color(bands[1]) : null;
  for (let i = 0; i < p.count; i++) {
  const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 19.3) * 43758.5453, k = 1 + ((h - Math.floor(h)) - 0.5) * (amp || 0.5);
  p.setXYZ(i, x * k * sx, y * k * sy, z * k * sz);
  if (bands) { const t = 0.5 + 0.5 * Math.sin(y * 7 + x * 2); cols[i * 3] = c1.r * t + c2.r * (1 - t); cols[i * 3 + 1] = c1.g * t + c2.g * (1 - t); cols[i * 3 + 2] = c1.b * t + c2.b * (1 - t); }
  }
  g.computeVertexNormals(); if (bands) g.setAttribute('color', new T.BufferAttribute(cols, 3));
  return new T.Mesh(g, m);
  };
  const grp = (...ms) => { const g = new T.Group(); ms.forEach((m) => g.add(m)); return g; };
  const at = (m: any, x: number, y: number, z: number, rx?: number, ry?: number, rz?: number) => { m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, rz || 0); return m; };
  const cyl = (rt, rb, h, seg, m) => new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg), m);
  const bx = (w, h, d, m) => new T.Mesh(new T.BoxGeometry(w, h, d), m);
  const sph = (r2: number, m: any, sx?: number, sy?: number, sz?: number) => { const s = new T.Mesh(new T.SphereGeometry(r2, 12, 10), m); s.scale.set(sx || 1, sy || 1, sz || 1); return s; };
  const GREEN = 0x8CC63F;
  const B = {
  'Iron ore': () => grp(rock(1, 1, 0.8, 0.9, mat(0x444a46, { metalness: 0.5, roughness: 0.45 }), 1, 0.55), at(rock(2, 0.5, 0.4, 0.45, mat(0x555c57, { metalness: 0.5, roughness: 0.4 }), 1, 0.5), 0.9, -0.3, 0.4)),
  'Coal': () => grp(rock(3, 1, 0.85, 1, mat(0x1c201e, { roughness: 0.22, metalness: 0.25 }), 0, 0.7), at(rock(4, 0.55, 0.5, 0.5, mat(0x0e1110, { roughness: 0.22, metalness: 0.25 }), 0, 0.7), 1, -0.3, 0.3), at(rock(5, 0.4, 0.4, 0.4, mat(0x161a18, { roughness: 0.22, metalness: 0.25 }), 0, 0.7), -0.8, -0.4, 0.5)),
  'Manganese': () => { const g = new T.Group(), m = mat(0x4f5651, { flatShading: false, roughness: 0.35, metalness: 0.3 }); for (let i = 0; i < 8; i++) g.add(at(rock(10 + i, 0.4 + rnd(i) * 0.25, 0.4 + rnd(i + 9) * 0.2, 0.4 + rnd(i + 3) * 0.2, m, 2, 0.35), (rnd(i + 1) - 0.5) * 1.4, (rnd(i + 5) - 0.5) * 0.9, (rnd(i + 7) - 0.5) * 1.2)); return g; },
  'Chrome': () => grp(rock(21, 1, 0.9, 0.8, mat(0xa3aba5, { metalness: 0.75, roughness: 0.28 }), 1, 0.6), at(rock(22, 0.45, 0.4, 0.4, mat(0xb8c0ba, { metalness: 0.75, roughness: 0.25 }), 1, 0.6), -0.9, -0.3, 0.3)),
  'Magnetite': () => { const g = new T.Group(), m = mat(0x343a36, { metalness: 0.6, roughness: 0.25 }); [[0, 0, 0, 0.55], [0.6, -0.1, 0.3, 0.38], [-0.55, 0.1, 0.25, 0.34], [0.1, 0.35, -0.4, 0.3]].forEach((q, i) => { const o = new T.Mesh(new T.OctahedronGeometry(q[3]), m); o.position.set(q[0], q[1], q[2]); o.rotation.set(rnd(i) * 3, rnd(i + 4) * 3, rnd(i + 8) * 3); g.add(o); }); return g; },
  'Copper': () => grp(rock(31, 1, 0.85, 0.85, mat(0xffffff, { vertexColors: true, roughness: 0.5 }), 1, 0.5, [0x7fb03a, 0x2f5a1a]), at(rock(32, 0.4, 0.35, 0.35, mat(0xffffff, { vertexColors: true, roughness: 0.5 }), 1, 0.5, [0x8CC63F, 0x2f5a1a]), 0.85, -0.3, 0.3)),
  'Cobalt': () => { const g = new T.Group(); g.add(rock(41, 1, 0.8, 0.85, mat(0x2f3a33, { roughness: 0.55, metalness: 0.2 }), 1, 0.55)); const w = mat(0xe4e9e1, { roughness: 0.35 }); for (let i = 0; i < 6; i++) g.add(at(rock(50 + i, 0.14, 0.14, 0.14, w, 0, 0.4), (rnd(i + 2) - 0.5) * 1.3, (rnd(i + 6) - 0.2) * 0.7, (rnd(i + 11) - 0.2) * 0.9)); return g; },
  'Lithium': () => { const g = new T.Group(), m = mat(0xf2f1ec, { roughness: 0.3 }); for (let i = 0; i < 6; i++) { const c = cyl(0.12, 0.12, 0.9 + rnd(i) * 0.5, 6, m); c.position.set((rnd(i + 3) - 0.5) * 0.9, (rnd(i + 5) - 0.5) * 0.5, (rnd(i + 8) - 0.5) * 0.7); c.rotation.set(rnd(i + 2) * 2.4, rnd(i + 4) * 3, rnd(i + 6) * 2.4); g.add(c); } return g; },
  'Cement and lime': () => grp(rock(61, 1, 0.75, 0.9, mat(0xe6e8e2, { roughness: 0.95 }), 1, 0.4), at(rock(62, 0.5, 0.4, 0.45, mat(0xd9dcd5, { roughness: 0.95 }), 1, 0.4), 0.9, -0.3, 0.3), at(rock(63, 0.35, 0.3, 0.3, mat(0xf2f3ee, { roughness: 0.95 }), 1, 0.4), -0.8, -0.35, 0.4)),
  'Steel': () => { const g = new T.Group(), m = mat(0xbac1bb, { metalness: 0.55, roughness: 0.32, flatShading: false }); const o = new T.Mesh(new T.CylinderGeometry(0.8, 0.8, 0.7, 40, 1, true), m); const inn = new T.Mesh(new T.CylinderGeometry(0.36, 0.36, 0.7, 28, 1, true), mat(0x6b736d, { side: T.BackSide, flatShading: false })); g.add(o, inn); [0.35, -0.35].forEach((y) => { const rg = new T.Mesh(new T.RingGeometry(0.36, 0.8, 40), mat(0xd5dbd5, { side: T.DoubleSide, metalness: 0.5, roughness: 0.3, flatShading: false })); rg.rotation.x = -Math.PI / 2; rg.position.y = y; g.add(rg); }); [-0.2, 0, 0.2].forEach((y) => { const t = new T.Mesh(new T.TorusGeometry(0.8, 0.012, 6, 48), mat(0x7e8780, { flatShading: false })); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); }); g.rotation.x = 0.5; return g; },
  'Automotive': () => { const g = new T.Group(), body = mat(0xf2f1ec, { roughness: 0.35, metalness: 0.2 }), dk = mat(0x131715, { roughness: 0.5 }); g.add(bx(1.8, 0.36, 0.8, body), at(bx(0.95, 0.34, 0.7, mat(0x1c2220, { roughness: 0.2, metalness: 0.4 })), -0.1, 0.34, 0), at(bx(0.9, 0.05, 0.72, body), -0.1, 0.53, 0), at(bx(1.82, 0.05, 0.82, mat(GREEN, { roughness: 0.4 })), 0, 0.02, 0)); [[-0.58, 0.4], [0.58, 0.4], [-0.58, -0.4], [0.58, -0.4]].forEach((q) => g.add(at(cyl(0.2, 0.2, 0.14, 14, dk), q[0], -0.2, q[1], Math.PI / 2))); return g; },
  'Containers': () => { const g = new T.Group(), m = mat(GREEN, { roughness: 0.55, flatShading: false }), d = mat(0x4d7a1e, { roughness: 0.6, flatShading: false }); g.add(bx(1.7, 0.72, 0.72, m)); for (let i = 0; i < 12; i++) g.add(at(bx(0.04, 0.68, 0.76, d), -0.75 + i * 0.136, 0, 0)); g.add(at(bx(0.06, 0.74, 0.74, mat(0x0A0D0B, { flatShading: false })), 0.86, 0, 0)); [[-0.85, 0.36, 0.36], [0.85, 0.36, 0.36], [-0.85, 0.36, -0.36], [0.85, 0.36, -0.36]].forEach((q) => g.add(at(bx(0.1, 0.1, 0.1, mat(0xdfe4dc)), q[0], q[1], q[2]))); return g; },
  'Fuel': () => { const g = new T.Group(), m = mat(0x1a1f1c, { roughness: 0.4, metalness: 0.4, flatShading: false }); g.add(cyl(0.45, 0.45, 0.95, 28, m)); [-0.28, 0, 0.28].forEach((y) => { const t = new T.Mesh(new T.TorusGeometry(0.455, 0.025, 6, 32), mat(GREEN, { flatShading: false })); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); }); g.add(at(cyl(0.38, 0.38, 0.03, 24, mat(0x2b322e, { flatShading: false })), 0, 0.49, 0)); g.add(at(cyl(0.06, 0.06, 0.06, 10, mat(GREEN)), 0.15, 0.52, 0.1)); return g; },
  'Chemicals': () => { const g = new T.Group(), m = mat(0xeef0ea, { roughness: 0.35, flatShading: false }); g.add(sph(0.62, m)); const t = new T.Mesh(new T.TorusGeometry(0.62, 0.02, 6, 40), mat(GREEN, { flatShading: false })); t.rotation.x = Math.PI / 2; g.add(t); [[0.35, 0.35], [-0.35, 0.35], [0.35, -0.35], [-0.35, -0.35]].forEach((q) => g.add(at(cyl(0.04, 0.04, 0.5, 6, mat(0x8C958E)), q[0], -0.62, q[1]))); return g; },
  'Timber': () => { const g = new T.Group(), bark = mat(0x4b4f47, { roughness: 0.9 }), endM = mat(0xdcd8c6, { roughness: 0.8, flatShading: false }); [[0, 0.22, 0], [0.4, -0.18, 0], [-0.4, -0.18, 0]].forEach((q) => { const lg = new T.Group(); lg.add(cyl(0.32, 0.32, 1.5, 12, bark)); [0.76, -0.76].forEach((y) => { const e = new T.Mesh(new T.CircleGeometry(0.31, 20), endM); e.rotation.x = y > 0 ? -Math.PI / 2 : Math.PI / 2; e.position.y = y; lg.add(e); const rg = new T.Mesh(new T.RingGeometry(0.12, 0.14, 20), mat(0x8a8672, { side: T.DoubleSide, flatShading: false })); rg.rotation.x = e.rotation.x; rg.position.y = y * 1.002; lg.add(rg); }); lg.rotation.z = Math.PI / 2; lg.position.set(0, q[1], q[0]); g.add(lg); }); return g; },
  'Maize and wheat': () => { const g = new T.Group(), m = mat(0xe4e2bd, { roughness: 0.5, flatShading: false }); for (let i = 0; i < 16; i++) g.add(at(sph(0.2, m, 1, 1.3, 1), (rnd(i) - 0.5) * 1.1, (rnd(i + 3) - 0.5) * 0.9, (rnd(i + 6) - 0.5) * 0.9, rnd(i + 9) * 3, rnd(i + 2) * 3, 0)); return g; },
  'Barley': () => { const g = new T.Group(), m = mat(0xcfcca4, { roughness: 0.5, flatShading: false }); for (let i = 0; i < 14; i++) g.add(at(sph(0.17, m, 2.2, 0.8, 0.8), (rnd(i + 4) - 0.5) * 1.1, (rnd(i + 5) - 0.5) * 0.8, (rnd(i + 7) - 0.5) * 0.9, rnd(i + 2) * 3, rnd(i + 8) * 3, rnd(i + 1) * 3)); return g; },
  'Malt': () => { const g = new T.Group(), m = mat(0x8e8d6c, { roughness: 0.6, flatShading: false }); for (let i = 0; i < 14; i++) g.add(at(sph(0.17, m, 2, 0.85, 0.85), (rnd(i + 14) - 0.5) * 1.1, (rnd(i + 15) - 0.5) * 0.8, (rnd(i + 17) - 0.5) * 0.9, rnd(i + 12) * 3, rnd(i + 18) * 3, rnd(i + 11) * 3)); return g; },
  'Hops': () => { const g = new T.Group(), m = mat(GREEN, { roughness: 0.5 }), d = mat(0x5b8a22, { roughness: 0.5 }); [[0, 0, 0, 1], [0.5, -0.1, 0.2, 0.8], [-0.45, -0.05, 0.15, 0.85], [0.05, 0.1, -0.45, 0.75]].forEach((q, i) => { const c = new T.Mesh(new T.ConeGeometry(0.28 * q[3], 0.8 * q[3], 8), i % 2 ? d : m); c.rotation.x = Math.PI; c.position.set(q[0], q[1], q[2]); c.rotation.z = (rnd(i) - 0.5) * 0.6; g.add(c); g.add(at(cyl(0.015, 0.015, 0.25, 5, mat(0x2f5a1a)), q[0], q[1] + 0.5 * q[3], q[2])); }); return g; },
  'Fruit': () => { const g = new T.Group(); g.add(sph(0.62, mat(0xa8d957, { roughness: 0.35, flatShading: false }))); g.add(at(cyl(0.03, 0.03, 0.3, 6, mat(0x3b4a2a)), 0, 0.68, 0, 0.2)); const l = sph(0.2, mat(0x5b8a22, { flatShading: false }), 1.6, 0.18, 1); l.position.set(0.22, 0.78, 0); l.rotation.z = 0.4; g.add(l); return g; },
  'FMCG': () => { const g = new T.Group(), w = mat(0xf2f1ec, { roughness: 0.5 }), gr = mat(GREEN, { roughness: 0.5 }); g.add(at(bx(0.9, 0.5, 0.65, w), -0.35, -0.25, 0), at(bx(0.92, 0.12, 0.67, gr), -0.35, -0.25, 0), at(bx(0.8, 0.45, 0.6, w), 0.45, -0.27, 0.1), at(bx(0.82, 0.1, 0.62, gr), 0.45, -0.27, 0.1), at(bx(0.75, 0.42, 0.55, w), 0.0, 0.2, 0, 0, 0.3), at(bx(0.77, 0.09, 0.57, gr), 0.0, 0.2, 0, 0, 0.3)); return g; },
  'Paper': () => { const g = new T.Group(), m = mat(0xf2f1ec, { roughness: 0.7, flatShading: false }); g.add(cyl(0.7, 0.7, 0.9, 40, m)); const h = cyl(0.22, 0.22, 0.92, 20, mat(0x1b201d, { flatShading: false })); g.add(h); [-0.3, 0, 0.3].forEach((y) => { const t = new T.Mesh(new T.TorusGeometry(0.7, 0.006, 4, 48), mat(0xb5bab3, { flatShading: false })); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); }); g.rotation.x = 0.7; return g; }
  };
  const names = FAMILIES.flatMap((f) => f[1]), objs = [], lem = (a, th) => { const s = Math.sin(th), c = Math.cos(th), d = 1 + s * s; return [a * c / d, 1.9 * a * s * c / d]; };
  const A = 7.4;
  names.forEach((nm, i) => {
  const inner = B[nm](), bb = new T.Box3().setFromObject(inner), sz = new T.Vector3(), ct = new T.Vector3(); bb.getSize(sz); bb.getCenter(ct);
  const k = 1.3 / Math.max(sz.x, sz.y, sz.z); inner.scale.setScalar(k); inner.position.copy(ct).multiplyScalar(-k);
  const o = new T.Group(); o.add(inner); o.userData = { name: nm, fam: FAMILIES.find((f) => f[1].indexOf(nm) >= 0)[0], gi: i, mats: [] };
  inner.traverse((c) => { if (c.material && c.material.emissive) { c.material.emissiveIntensity = 0; c.material.emissive = new T.Color(GREEN); o.userData.mats.push(c.material); } });
  scene.add(o); objs.push(o);
  });
  const pts = []; for (let i = 0; i <= 300; i++) { const q = lem(A, i / 300 * Math.PI * 2); pts.push(new T.Vector3(q[0], 0, q[1])); }
  scene.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), new T.LineBasicMaterial({ color: GREEN, transparent: true, opacity: 0.22 })));
  const rc = new T.Raycaster(), ndc = new T.Vector2(); let hov = -1;
  const cap = box.querySelector('[data-cap]') as HTMLElement | null, def = (window.matchMedia && window.matchMedia('(hover: none)').matches) ? 'TAP A COMMODITY TO READ ITS NAME' : 'HOVER A COMMODITY TO READ ITS NAME';
  const setCap = (i) => { if (!cap) return; cap.textContent = i < 0 ? def : (objs[i].userData.name + ' · ' + objs[i].userData.fam).toUpperCase(); cap.style.color = i < 0 ? '#8C958E' : '#8CC63F'; };
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < 900 ? 25 : 17; cam.updateProjectionMatrix(); if (still && this.draw2) this.draw2(0, true); };
  this.on(window, 'resize', size);
  const pick = (e) => { const b = cv.getBoundingClientRect(); ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); rc.setFromCamera(ndc, cam); const h = rc.intersectObjects(objs, true); let n = -1; if (h.length) { let q = h[0].object; while (q && q.userData.gi === undefined) q = q.parent; if (q) n = q.userData.gi; } if (n !== hov) { hov = n; setCap(n); cv.style.cursor = n >= 0 ? 'pointer' : 'default'; } if (still) this.draw2(0, true); };
  const leave = (e?: any) => { if (e && e.pointerType === 'touch') return; hov = -1; setCap(-1); cv.style.cursor = 'default'; if (still) this.draw2(0, true); };
  cv.style.touchAction = 'pan-y'; setCap(-1); this.on(cv, 'pointermove', (e) => { if (e.pointerType !== 'touch') pick(e); }); this.on(cv, 'pointerdown', pick); this.on(cv, 'pointerleave', leave);
  let vis2 = true, last = performance.now(); const t0 = last;
  const draw2 = (x, force) => {
  const now = performance.now(), dt = force ? 1 : Math.min(0.05, (now - last) / 1000); last = now; const t = still ? 2 : (now - t0) / 1000, k = still ? 1 : 1 - Math.exp(-dt * 8);
  objs.forEach((o, i) => { const th = t * 0.11 + i * (Math.PI * 2 / objs.length), q = lem(A, th), isH = i === hov; o.position.set(q[0], Math.sin(th * 2 + i) * 0.55 + Math.sin(t * 0.8 + i * 1.7) * 0.12, q[1]); o.rotation.y = t * 0.5 + i; o.rotation.x = Math.sin(t * 0.3 + i) * 0.5; const ts = isH ? 1.45 : 1; const s = o.scale.x + (ts - o.scale.x) * k; o.scale.setScalar(s); o.userData.mats.forEach((m) => { m.emissiveIntensity += ((isH ? 0.55 : 0) - m.emissiveIntensity) * k; }); });
  r.render(scene, cam);
  };
  this.draw2 = draw2;
  this.io2 = new IntersectionObserver((es) => { vis2 = es[0].isIntersecting; }, { threshold: 0 }); this.io2.observe(box); this.offs.push(() => this.io2.disconnect());
  size();
  const loop = () => { if (this.dead) return; this.raf2 = requestAnimationFrame(loop); if (!vis2 || document.hidden) { last = performance.now(); return; } draw2(0, false); };
  if (still) draw2(0, true); else loop();
  }
}
