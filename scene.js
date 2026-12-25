// हेडर का 3D गाँव (WebGL2, कोई बाहरी लाइब्रेरी नहीं)।
// एक ही गाँव में तीन जगह हैं: खेत और पंचायत घर (मेरी योजना), गलियाँ (सभी योजनाएँ), मंडी (मंडी भाव)।
// टैब बदलने पर कैमरा वहाँ उड़कर जाता है, स्क्रॉल करने पर घूमता है और सुबह से रात होती है।
// WebGL2 न हो तो हेडर का सादा चित्र (SVG) ही रहता है।
(() => {
"use strict";
const head = document.querySelector("header"), cv = document.getElementById("scene");
const calm = matchMedia("(prefers-reduced-motion:reduce)");

// ---------- स्क्रॉल पर पूरे ऐप की रात ----------
// शाम तक पन्ना गरम रंग लेता है, सूरज डूबते ही एक झटके में रात का रंग (ताकि बीच में लिखाई फीकी न पड़े), फिर काला होता जाता है
const root = document.documentElement, bar = document.querySelector("meta[name=theme-color]");
const goal = () => { const h = root.scrollHeight - innerHeight; return h < 40 ? 0 : Math.min(1, Math.max(0, scrollY / Math.min(h, 2600))); };
let shown = "", raat = false;
function page() {
  const p = goal(); raat = raat ? p > .62 : p > .7;
  const k = Math.round((raat ? Math.max(0, p - .7) / .24 : Math.max(0, p - .38) / .32) * 12) / 12, key = raat + "" + Math.min(1, k);
  if (key === shown) return; shown = key;
  const rgb = (a, b) => "rgb(" + a.map((x, i) => Math.round(x + (b[i] - x) * Math.min(1, k))).join() + ")";
  root.classList.toggle("raat", raat);
  root.style.setProperty("--bg", raat ? rgb([24, 27, 38], [3, 4, 6]) : rgb([243, 246, 241], [250, 228, 204]));
  root.style.setProperty("--card", raat ? rgb([38, 43, 56], [18, 21, 27]) : rgb([255, 255, 255], [255, 246, 234]));
  if (bar) bar.content = raat ? "#070b16" : "#17613f";
}
addEventListener("scroll", page, {passive: true}); addEventListener("resize", page); page();

const gl = cv.getContext("webgl2", {antialias: true, alpha: false, powerPreference: "low-power"});
if (!gl) return;

// ---------- गणित ----------
const {sin, cos, PI, max, min, abs, floor, hypot, exp} = Math;
const clamp = (x, a = 0, b = 1) => min(b, max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, soft = t => t * t * (3 - 2 * t);
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => { const l = hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
function mul(a, b) {
  const r = new Array(16);
  for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) r[c * 4 + i] = a[i] * b[c * 4] + a[4 + i] * b[c * 4 + 1] + a[8 + i] * b[c * 4 + 2] + a[12 + i] * b[c * 4 + 3];
  return r;
}
const mats = (...m) => m.reduce(mul);
const T = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const S = (x, y = x, z = x) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1];
const RX = a => [1, 0, 0, 0, 0, cos(a), sin(a), 0, 0, -sin(a), cos(a), 0, 0, 0, 0, 1];
const RY = a => [cos(a), 0, -sin(a), 0, 0, 1, 0, 0, sin(a), 0, cos(a), 0, 0, 0, 0, 1];
const RZ = a => [cos(a), sin(a), 0, 0, -sin(a), cos(a), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const persp = (f, asp, n, r) => { const t = 1 / Math.tan(f / 2); return [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0]; };
const ortho = (s, n, r) => [1 / s, 0, 0, 0, 0, 1 / s, 0, 0, 0, 0, -2 / (r - n), 0, 0, 0, -(r + n) / (r - n), 1];
function look(eye, tgt) {
  const z = norm(sub(eye, tgt)), x = norm(cross([0, 1, 0], z)), y = cross(z, x);
  return {m: [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1], x, y, z};
}
let seed = 7;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const R = (a, b) => a + (b - a) * rnd();
const C = h => [16, 8, 0].map(s => ((h >> s & 255) / 255) ** 2.2);
const shade = (c, k) => c.map(x => x * k);

// ---------- आकार बनाना ----------
// रंग का चौथा अंक: >0 रात में जलता है, -1..0 हवा में हिलता है, -2 झंडा
let V = [], m = I;
const at = (M, fn) => { const o = m; m = mul(m, M); fn(); m = o; };
const P = p => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];
const N = n => norm([m[0] * n[0] + m[4] * n[1] + m[8] * n[2], m[1] * n[0] + m[5] * n[1] + m[9] * n[2], m[2] * n[0] + m[6] * n[1] + m[10] * n[2]]);
const put = (p, n, c, f) => V.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], f);
function tri(a, b, c, k, f = 0, n) {
  a = P(a); b = P(b); c = P(c);
  if (n) n = n.map(N); else { const q = norm(cross(sub(b, a), sub(c, a))); n = [q, q, q]; }
  put(a, n[0], k, f); put(b, n[1], k, f); put(c, n[2], k, f);
}
const quad = (a, b, c, d, k, f = 0, n) => { tri(a, b, c, k, f, n && [n[0], n[1], n[2]]); tri(a, c, d, k, f, n && [n[0], n[2], n[3]]); };
function box(x, y, z, w, h, d, k, f = 0) { // y = नीचे का तल
  const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, t = y + h;
  quad([a, y, e], [b, y, e], [b, t, e], [a, t, e], k, f); quad([b, y, c], [a, y, c], [a, t, c], [b, t, c], k, f);
  quad([b, y, e], [b, y, c], [b, t, c], [b, t, e], k, f); quad([a, y, c], [a, y, e], [a, t, e], [a, t, c], k, f);
  quad([a, t, e], [b, t, e], [b, t, c], [a, t, c], k, f);
}
function tube(a, b, r0, r1, k, n = 8, f = 0, flat = false) {
  const d = norm(sub(b, a)), u = norm(cross(d, abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), w = cross(d, u), ring = [];
  for (let i = 0; i <= n; i++) { const t = i / n * 2 * PI + PI / 4, q = [0, 1, 2].map(j => cos(t) * u[j] + sin(t) * w[j]); ring.push([q, a.map((x, j) => x + q[j] * r0), b.map((x, j) => x + q[j] * r1)]); }
  for (let i = 0; i < n; i++) {
    const [p, pa, pb] = ring[i], [q, qa, qb] = ring[i + 1];
    quad(pa, qa, qb, pb, k, f, flat ? null : [p, q, q, p]);
    if (r1 > .02) tri(b, pb, qb, k, f, flat ? null : [d, d, d]);
    if (r0 > .02) tri(a, qa, pa, k, f, flat ? null : [d, d, d].map(x => shade(x, -1)));
  }
}
const cyl = (x, y, z, r0, r1, h, k, n, f, flat) => tube([x, y, z], [x, y + h, z], r0, r1, k, n, f, flat);
function ball(x, y, z, rx, ry, rz, k, {s = 10, r = 7, jit = 0, f = 0, flat = false} = {}) {
  const g = [];
  for (let j = 0; j <= r; j++) { const row = [], a = j / r * PI; for (let i = 0; i < s; i++) { const b = i / s * 2 * PI, q = j % r ? 1 + jit * (rnd() - .5) : 1; row.push([sin(a) * cos(b) * q, cos(a) * q, sin(a) * sin(b) * q]); } row.push(row[0]); g.push(row); }
  const p = q => [x + q[0] * rx, y + q[1] * ry, z + q[2] * rz], n = q => [q[0] / rx, q[1] / ry, q[2] / rz];
  for (let j = 0; j < r; j++) for (let i = 0; i < s; i++) {
    const a = g[j][i], b = g[j][i + 1], c = g[j + 1][i + 1], d = g[j + 1][i], v = flat ? shade(k, R(.86, 1.12)) : k;
    if (j) tri(p(a), p(b), p(c), v, f, flat ? null : [n(a), n(b), n(c)]);
    if (j < r - 1) tri(p(a), p(c), p(d), v, f, flat ? null : [n(a), n(c), n(d)]);
  }
}

// ---------- गाँव की चीज़ें ----------
const K = {skin: C(0x9c6a45), skin2: C(0x7d5233), white: C(0xf4f0e4), wood: C(0x7a4f2c), wood2: C(0x5a3820), straw: C(0xcfa451), straw2: C(0xb58a3c), mud: C(0xc98d5c), mud2: C(0xdba873), lime: C(0xf2e3c6), brick: C(0xb0492d), tile: C(0xc2552f), black: C(0x1c1a19), horn: C(0x3b2c22), hoof: C(0x2b211b), leaf: C(0x3f8a3a), leaf2: C(0x2f7338), leaf3: C(0x68a545), soil: C(0x7a4c2b), soil2: C(0x8f5d36), path: C(0xd9b483), stone: C(0xb9b2a4), steel: C(0x8f9aa3), blue: C(0x2f6fae), jute: C(0xc9a26b), jute2: C(0xb48a52), glow: C(0xffc861), red: C(0xc8372d), green: C(0x2f9a4a), saffron: C(0xf58a1f), pink: C(0xd8437f), yellow: C(0xf6c22d), teal: C(0x1f8f86), purple: C(0x7a3f8f)};
const lamps = []; // रात की रोशनी: x, y, z, आकार
const lamp = (x, y, z, s = 1) => lamps.push([...P([x, y, z]), s]);

function tree(x, z, h, k = K.leaf) {
  at(mats(T(x, 0, z), RY(R(0, 6))), () => {
    tube([0, -.1, 0], [.1, h * .5, 0], h * .055, h * .038, K.wood, 7);
    tube([.08, h * .38, 0], [h * .2, h * .62, .1], h * .028, h * .018, K.wood, 5);
    tube([.08, h * .42, 0], [-h * .18, h * .62, -.1], h * .028, h * .018, K.wood, 5);
    const o = {s: 9, r: 6, jit: .28, f: -.3, flat: true};
    ball(0, h * .8, 0, h * .3, h * .25, h * .29, k, o);
    ball(h * .23, h * .66, h * .08, h * .22, h * .18, h * .21, shade(k, .88), o);
    ball(-h * .22, h * .67, -h * .05, h * .23, h * .19, h * .22, shade(k, .94), o);
    ball(.02, h * .64, h * .2, h * .2, h * .16, h * .19, shade(k, 1.08), o);
    ball(.05, h * .95, -.05, h * .19, h * .15, h * .18, shade(k, 1.15), o);
  });
}
function banyan(x, z) {
  at(T(x, 0, z), () => {
    tube([0, -.1, 0], [0, 2.4, 0], .62, .44, K.wood, 9);
    for (const [a, l] of [[.3, 2.4], [1.7, 2.1], [2.9, 2.5], [4.3, 2], [5.4, 2.3]]) {
      const e = [cos(a) * l, 3.3, sin(a) * l * .8];
      tube([0, 2.1, 0], e, .26, .12, K.wood, 6);
      tube([e[0] * .85, 3.1, e[2] * .85], [e[0] * .9, 0, e[2] * .9], .035, .05, K.wood2, 4);
    }
    const o = {s: 10, r: 7, jit: .26, f: -.22, flat: true};
    for (const [a, b, c, r, q] of [[0, 4.7, 0, 1.9, 1.08], [2, 4.1, .4, 1.45, .95], [-2.1, 4.1, .2, 1.5, .9], [.4, 3.9, 1.6, 1.3, 1.02], [-.7, 4, -1.5, 1.4, .85], [1, 5.2, -.4, 1.3, 1.16], [-1.1, 5.1, .3, 1.25, 1.12]])
      ball(a, b, c, r, r * .72, r * .95, shade(K.leaf2, q), o);
    cyl(0, 0, 0, 1.9, 1.8, .42, K.stone, 14, 0, true); cyl(0, .42, 0, 1.82, 1.82, .06, K.lime, 14, 0, true);
  });
}
function palm(x, z, h) {
  at(mats(T(x, 0, z), RY(R(0, 6))), () => {
    let a = [0, 0, 0];
    for (let i = 1; i <= 5; i++) { const b = [.05 * i * i, h * i / 5, 0]; tube(a, b, .17 - i * .014, .155 - i * .014, i % 2 ? K.wood : shade(K.wood, 1.15), 7, -.04); a = b; }
    for (let i = 0; i < 9; i++) at(mats(T(...a), RY(i * .7 + .2)), () => {
      const g = shade(K.leaf, i % 2 ? 1.05 : .85), q = [[0, .02], [.8, .38], [1.6, .16], [2.2, -.55]];
      for (let j = 0; j < 3; j++) { const [p, y] = q[j], [r, w] = q[j + 1], c = [.1, .28, .24, 0][j], d = [.1, .28, .24, 0][j + 1]; quad([p, y, 0], [r, w, 0], [r, w - .12, d], [p, y - .12, c], g, -.3); quad([p, y, 0], [r, w, 0], [r, w - .12, -d], [p, y - .12, -c], shade(g, .85), -.3); }
    });
    for (const b of [0, 2, 4]) ball(a[0] + cos(b) * .2, a[1] - .15, sin(b) * .2, .14, .16, .14, K.wood2, {s: 6, r: 5});
  });
}
function hut(x, z, ry, tiled) {
  at(mats(T(x, 0, z), RY(ry)), () => {
    const wall = tiled ? K.lime : K.mud2;
    box(0, 0, 0, 4.4, .22, 3.9, K.mud); box(0, .22, 0, 3.8, 2.1, 3.2, wall); box(0, .22, 0, 3.86, .5, 3.26, tiled ? K.brick : K.mud);
    box(0, .22, 1.62, .95, 1.65, .06, K.wood2); box(0, .22, 1.655, .8, 1.52, .04, K.teal); box(-.02, .22, 1.68, .04, 1.52, .02, K.wood2);
    for (const s of [-1.25, 1.25]) { box(s, 1.05, 1.61, .72, .72, .05, K.wood); box(s, 1.12, 1.64, .56, .58, .03, K.glow, 1); box(s, 1.12, 1.66, .05, .58, .02, K.wood); lamp(s, 1.4, 1.75, 1.1); }
    for (let i = 0; i < 9; i++) box(-1.76 + i * .44, .8, 1.61, .1, .1, .02, i % 2 ? K.white : K.red); // दीवार की चित्रकारी
    if (tiled) {
      for (const s of [1, -1]) for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) {
        const a = -2.25 + i * .5, y0 = 3.45 - j * .33, y1 = y0 - .36, z0 = s * j * .53, z1 = s * (j + 1.08) * .53;
        quad([a, y0, z0], [a + .48, y0, z0], [a + .48, y1, z1], [a, y1, z1], shade(K.tile, R(.78, 1.15)));
      }
      tube([-2.3, 3.47, 0], [2.3, 3.47, 0], .1, .1, K.brick, 6);
      for (const s of [-1.88, 1.88]) tri([s, 2.32, -1.6], [s, 2.32, 1.6], [s, 3.38, 0], wall);
    } else at(mats(T(0, 2.15, 0), S(1.12, 1, 1)), () => {
      cyl(0, 0, 0, 2.85, 1.5, .95, K.straw, 11, 0, true); cyl(0, .82, 0, 1.72, .12, 1.15, K.straw2, 11, 0, true); cyl(0, 1.9, 0, .2, .05, .28, K.wood, 6);
    });
  });
}
// अनाज या सब्ज़ी का बोरा; खुला हो तो ऊपर ढेर दिखता है
function sack(x, z, k, h = .72) { const j = shade(K.jute, R(.88, 1.12)); cyl(x, 0, z, .36, .4, h * .5, j, 10); cyl(x, h * .5, z, .4, .34, h * .42, j, 10); if (k) { tube([x, h * .88, z], [x, h, z], .37, .39, K.jute2, 10); ball(x, h * .95, z, .33, .2, .33, k, {s: 9, r: 6}); } else { cyl(x, h * .92, z, .3, .08, .14, j, 8); cyl(x, h * 1.04, z, .06, .13, .13, K.jute2, 7); } }
const lying = (x, y, z, ry = 0) => at(mats(T(x, y, z), RY(ry)), () => { ball(0, .2, 0, .58, .22, .32, shade(K.jute, R(.86, 1.1)), {s: 9, r: 6}); box(.0, .3, 0, .06, .125, .4, K.jute2); });
function basket(x, y, z, k, n = 9, r = .11) {
  cyl(x, y, z, .3, .44, .26, K.straw2, 12); tube([x, y + .24, z], [x, y + .3, z], .46, .46, K.wood, 12);
  for (let i = 0; i < n; i++) { const a = i * 2.4, q = .3 * Math.sqrt(i / n); ball(x + cos(a) * q, y + .36 + (.3 - q) * .5, z + sin(a) * q, r, r * .92, r, shade(k, R(.82, 1.15)), {s: 7, r: 5}); }
}
function stall(x, z, a, b) {
  at(T(x, 0, z), () => {
    for (const sx of [-1.7, 1.7]) { cyl(sx, 0, 1.1, .06, .05, 2.35, K.wood, 6); cyl(sx, 0, -1.1, .06, .05, 2.9, K.wood, 6); }
    for (let i = 0; i < 8; i++) { const u = -2 + i * .5, k = i % 2 ? a : b; quad([u, 2.95, -1.35], [u + .5, 2.95, -1.35], [u + .5, 2.32, 1.5], [u, 2.32, 1.5], k); quad([u, 2.32, 1.5], [u + .5, 2.32, 1.5], [u + .46, 1.98, 1.55], [u + .04, 1.98, 1.55], shade(k, .85), -.12); }
    box(0, 0, .45, 3.3, .82, 1.1, K.wood); box(0, .82, .45, 3.5, .07, 1.3, shade(K.wood, 1.35));
    cyl(0, 2.05, .4, .02, .02, .4, K.black, 4); ball(0, 1.98, .4, .1, .13, .1, K.glow, {s: 8, r: 6, f: 1}); lamp(0, 1.98, .4, 2.6);
  });
}
// खड़ा इंसान; o: कुर्ता, नीचे का कपड़ा, सिर; औरत साड़ी में, सिर पर मटका
function person(o) {
  const {shirt = K.white, low = K.white, cap = K.saffron, saree, pot, skin = K.skin, arms = 1, legs = true} = o;
  if (saree) {
    cyl(0, 0, 0, .34, .2, .92, saree, 12); cyl(0, .02, 0, .35, .345, .07, K.yellow, 12); cyl(0, .9, 0, .2, .23, .42, shade(saree, .9), 10); ball(0, 1.32, 0, .24, .12, .17, shade(saree, .9));
    quad([-.2, 1.36, .15], [-.04, 1.4, .15], [.24, .8, .23], [.08, .76, .23], K.yellow);
    ball(0, 1.58, 0, .135, .155, .14, skin); ball(0, 1.62, -.045, .17, .185, .16, shade(saree, 1.1)); cyl(0, 1.2, -.12, .2, .15, .4, shade(saree, 1.05), 8);
  } else {
    if (legs) { cyl(-.1, 0, 0, .075, .11, .8, low, 7); cyl(.1, 0, 0, .075, .11, .8, low, 7); }
    cyl(0, .62, 0, .245, .2, .3, low, 10); cyl(0, .78, 0, .23, .235, .52, shirt, 10); ball(0, 1.3, 0, .245, .12, .17, shirt);
    cyl(0, 1.34, 0, .06, .06, .12, skin, 6); ball(0, 1.56, 0, .135, .16, .145, skin); box(0, 1.47, .135, .13, .035, .03, K.black);
    ball(0, 1.66, 0, .19, .1, .19, cap); ball(.05, 1.73, .02, .13, .08, .13, shade(cap, 1.12)); quad([-.05, 1.62, -.17], [.06, 1.62, -.17], [.1, 1.2, -.26], [-.02, 1.2, -.26], cap, -.1);
  }
  const s = saree ? shade(saree, .9) : shirt;
  if (arms === 1) for (const a of [-1, 1]) { tube([a * .23, 1.3, 0], [a * .31, 1.02, .03], .065, .055, s, 6); tube([a * .31, 1.02, .03], [a * .27, .78, .12], .045, .04, skin, 6); }
  if (arms === 2) for (const a of [-1, 1]) { tube([a * .22, 1.3, .02], [a * .24, 1.05, .22], .065, .055, s, 6); tube([a * .24, 1.05, .22], [a * .2, 1.02, .5], .045, .045, skin, 6); }
  if (pot) { tube([.23, 1.3, 0], [.38, 1.55, 0], .06, .05, s, 6); tube([.38, 1.55, 0], [.17, 1.92, 0], .045, .04, skin, 6); cyl(0, 1.78, 0, .11, .1, .05, K.red, 8); ball(0, 2, 0, .22, .2, .22, K.steel); cyl(0, 2.14, 0, .1, .13, .1, K.steel, 9); }
}
const stand = (x, z, ry, o, h = 1) => at(mats(T(x, 0, z), RY(ry), S(h)), () => person(o));

// बैल: मुँह +x की ओर, पैर अलग हिस्से हैं ताकि चल सकें
function ox(k = K.white) {
  ball(0, 1.12, 0, .98, .46, .42, k, {s: 14, r: 10}); ball(.55, 1.22, 0, .5, .48, .38, k, {s: 12, r: 9}); ball(-.65, 1.2, 0, .45, .43, .4, k, {s: 12, r: 9}); ball(.52, 1.66, 0, .27, .25, .19, k);
  tube([.8, 1.3, 0], [1.3, 1.62, 0], .32, .2, k, 10); ball(1.02, 1.05, 0, .2, .4, .07, shade(k, .92));
  ball(1.36, 1.66, 0, .21, .2, .18, k); tube([1.38, 1.62, 0], [1.76, 1.38, 0], .17, .11, k, 9); ball(1.77, 1.37, 0, .12, .11, .125, C(0x5b4a43));
  for (const s of [-1, 1]) {
    ball(1.46, 1.7, s * .155, .035, .04, .03, K.black, {s: 6, r: 5}); ball(1.25, 1.68, s * .3, .07, .05, .16, shade(k, .85));
    tube([1.32, 1.8, s * .1], [1.34, 2.05, s * .27], .055, .042, K.horn, 7); tube([1.34, 2.05, s * .27], [1.48, 2.3, s * .24], .042, .02, s > 0 ? K.red : K.blue, 7);
  }
  tube([-1.02, 1.35, 0], [-1.2, .85, 0], .045, .03, k, 6); tube([-1.2, .85, 0], [-1.2, .55, 0], .07, .02, K.black, 6);
  tube([.86, 1.5, 0], [1.02, 1.02, 0], .37, .3, K.red, 12); ball(1.14, .93, 0, .08, .09, .08, K.yellow); // गले की पट्टी और घंटी
}
function cartBody() {
  box(0, .92, 0, 2.9, .1, 1.5, K.wood); for (const s of [-.75, .75]) { box(0, 1.02, s, 2.9, .1, .07, shade(K.wood, 1.3)); box(0, 1.4, s, 2.9, .08, .07, shade(K.wood, 1.3)); for (let i = 0; i < 6; i++) cyl(-1.35 + i * .54, 1.02, s, .03, .03, .42, K.wood2, 5); }
  tube([0, .72, -.95], [0, .72, .95], .06, .06, K.wood2, 6); box(0, .72, 0, .2, .22, 1.1, K.wood2);
  tube([1.3, .95, .45], [3.9, 1.5, .12], .055, .05, K.wood, 6); tube([1.3, .95, -.45], [3.9, 1.5, -.12], .055, .05, K.wood, 6); tube([3.85, 1.62, -.95], [3.85, 1.62, .95], .07, .07, K.wood2, 7);
  for (const [x, y, z] of [[-.9, 1.02, -.35], [.2, 1.02, -.35], [-.9, 1.02, .35], [.2, 1.02, .35], [-.4, 1.4, 0], [.6, 1.38, 0]]) lying(x, y, z, R(-.2, .2));
  at(mats(T(1.05, .82, 0), S(.95)), () => { person({shirt: K.teal, cap: K.pink, arms: 2, legs: false}); }); // गाड़ीवान
}
function wheel() {
  for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, b = (i + 1) / 16 * 2 * PI; tube([cos(a) * .7, sin(a) * .7, 0], [cos(b) * .7, sin(b) * .7, 0], .07, .07, K.wood2, 6); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; tube([0, 0, 0], [cos(a) * .68, sin(a) * .68, 0], .05, .035, K.wood, 5); }
  tube([0, 0, -.14], [0, 0, .14], .13, .13, K.brick, 8);
}

// ---------- पूरा गाँव ----------
const ZX = [0, 46, 92], part = {};
// महीने के हिसाब से खेत: 0 सरसों (नवंबर-फ़रवरी), 1 गेहूँ (मार्च-मई), 2 धान (जून-अक्टूबर)
const seasonOf = mo => mo >= 10 || mo < 2 ? 0 : mo < 5 ? 1 : 2;
let season = seasonOf(new Date().getMonth());
const FIELD = [[0x6f9a37, 0xd9b92e, 0x86a83e], [0xd8aa48, 0xc99a3c, 0xb7a14a], [0x3f9a4a, 0x57ad4f, 0x3d8f58]];
function plant(x, z, k = 1) {
  const h = R(.55, .85) * k, g = [C(0x5c8f33), C(0xc79a3e), C(0x4fae48)][season], a = R(0, 6);
  for (let i = 0; i < 3; i++) { const b = a + i * 2.1, u = cos(b), w = sin(b), q = season === 2 ? .3 : .16; tri([x + w * .05, 0, z - u * .05], [x - w * .05, 0, z + u * .05], [x + u * q, h * R(.75, 1), z + w * q], shade(g, R(.8, 1.15)), -1); }
  if (season === 0) for (let i = 0; i < 3; i++) { const b = a + i * 2.1; ball(x + cos(b) * .13, h * R(.88, 1.12), z + sin(b) * .13, .1, .09, .1, shade(K.yellow, R(.85, 1.12)), {s: 4, r: 3, f: -1, flat: true}); }
  if (season === 1) for (let i = 0; i < 2; i++) { const b = a + i * 3; tube([x + cos(b) * .1, h * .8, z + sin(b) * .1], [x + cos(b) * .17, h * 1.15, z + sin(b) * .17], .045, .01, shade(K.yellow, R(.72, .9)), 4, -1, true); }
}
function section(name, fn) { const a = V.length / 10; fn(); part[name] = [a, V.length / 10 - a]; }
function build() {
  V = []; m = I; seed = 7; lamps.length = 0;
  const f = FIELD[season].map(C), grass = C([0x7d9c4a, 0xa39a55, 0x5b9a4b][season]);
  section("land", () => {
    quad([-160, 0, 60], [260, 0, 60], [260, 0, -160], [-160, 0, -160], grass);
    for (let i = -8; i < 20; i++) for (let j = 0; j < 5; j++) { const x = i * 9 + (j % 2) * 4, z = -26 - j * 8.5; quad([x, .03, z], [x + 8.4, .03, z], [x + 8.4, .03, z - 7.9], [x, .03, z - 7.9], shade(f[floor(rnd() * 3)], R(.8, 1.1))); }
    const o = {s: 14, r: 8, jit: .22, flat: true};
    for (let i = 0; i < 16; i++) { const x = -70 + i * 15 + R(-4, 4); ball(x, -2, R(-78, -70), R(13, 19), R(4.5, 7.5), 9, shade(C(0x5f8f58), R(.85, 1.1)), o); }
    for (let i = 0; i < 12; i++) ball(-80 + i * 21 + R(-6, 6), -3, -112, R(20, 28), R(9.5, 15), 10, shade(C(0x6a8b86), R(.9, 1.1)), o);
    for (let i = 0; i < 34; i++) { const x = -45 + i * 5.6 + R(-2, 2); if (i % 5 === 3) palm(x, R(-34, -24), R(5.5, 7.5)); else tree(x, R(-40, -22), R(3.6, 6), [K.leaf, K.leaf2, K.leaf3][i % 3]); }
  });
  section("z0", () => { // खेत और पंचायत घर
    quad([-22, .03, 8.4], [22, .03, 8.4], [22, .03, 2.7], [-22, .03, 2.7], K.soil);
    for (let z = 3; z < 8.3; z += .55) for (let x = -22; x < 22; x += 4) tube([x, -.03, z + R(-.04, .04)], [x + 4.02, -.03, z], .15, .15, shade(z % 1.1 < .5 ? K.soil : K.soil2, R(.9, 1.1)), 6);
    quad([-22, .02, 2.7], [22, .02, 2.7], [22, .02, -3.4], [-22, .02, -3.4], shade(f[0], .55));
    if (season === 2) quad([-22, .035, 2.6], [22, .035, 2.6], [22, .035, -3.3], [-22, .035, -3.3], C(0x6fa6a8));
    quad([2, .045, 2.7], [4.4, .045, 2.7], [4.4, .045, -5.6], [2, .045, -5.6], K.path);
    for (let x = -21; x < 21; x += .5) for (let z = -3; z < 2.5; z += .62) if (x < 1.6 || x > 4.8) plant(x + R(-.17, .17), z + R(-.2, .2));
    for (let x = -13; x < 13; x += .55) for (const z of [9.2, 9.9]) plant(x + R(-.2, .2), z + R(-.2, .2), .8);
    at(T(3.2, 0, -8.6), () => { // पंचायत घर
      box(0, 0, .5, 9.4, .45, 6.2, K.stone); box(0, 0, 3.9, 2.6, .3, .5, K.stone); box(0, 0, 4.25, 2.9, .15, .5, K.stone);
      box(0, .45, -.4, 8.4, 3, 4, K.lime); box(0, .45, -.4, 8.46, .7, 4.06, C(0x3f8f7a)); box(0, 3.45, .35, 9.2, .22, 5.8, K.white); box(0, 3.67, 3.12, 9.2, .5, .18, K.lime); box(-4.5, 3.67, .35, .18, .5, 5.7, K.lime); box(4.5, 3.67, .35, .18, .5, 5.7, K.lime);
      box(0, 3.62, 3.2, 5.2, 1.05, .16, C(0x17613f)); box(0, 4.67, 3.2, 5.4, .1, .24, K.yellow);
      for (const x of [-4.1, -1.6, 1.6, 4.1]) { cyl(x, .45, 2.8, .2, .17, 2.8, K.white, 10); box(x, .45, 2.8, .52, .22, .52, K.brick); box(x, 3.22, 2.8, .5, .23, .5, K.brick); }
      box(0, .45, 1.62, 1.3, 2.2, .06, K.wood2); box(-.32, .5, 1.66, .56, 2.05, .05, K.blue); box(.32, .5, 1.66, .56, 2.05, .05, K.blue);
      for (const x of [-2.9, 2.9]) { box(x, 1.45, 1.61, 1.4, 1.15, .06, K.wood); box(x, 1.53, 1.65, 1.2, .98, .04, K.glow, 1); for (const q of [-.3, 0, .3]) box(x + q, 1.53, 1.68, .04, .98, .02, K.wood2); lamp(x, 2, 1.9, 1.8); }
      ball(0, 3.05, 2.6, .11, .13, .11, K.glow, {s: 8, r: 6, f: 1}); lamp(0, 3, 2.7, 3);
    });
    banyan(-6.4, -7.2);
    cyl(-2.6, 0, -5.3, .5, .42, .3, K.stone, 10); cyl(-2.6, .3, -5.3, .055, .04, 5.5, K.white, 7); ball(-2.6, 5.85, -5.3, .09, .09, .09, K.yellow, {s: 6, r: 5});
    stand(-5, -4.8, .5, {shirt: K.white, cap: K.white}); stand(-5.9, -4.6, 1.1, {shirt: K.blue, cap: K.red}); stand(-4.4, -5.6, -.6, {saree: K.pink}); stand(2.3, -4.3, .3, {saree: K.saffron}); stand(4, -3.6, -2.4, {shirt: K.yellow, cap: K.white, low: K.blue});
    hut(-15, -9, .5); hut(15, -8, -.45, true); hut(23, -12, -.3); tree(10.6, -9.5, 5.4, K.leaf3); tree(-11, -10.5, 5, K.leaf); palm(12.4, -6.2, 6); palm(-19, -7, 6.6);
  });
  section("z1", () => at(T(ZX[1], 0, 0), () => { // गलियाँ
    const cx = z => sin(z * .17) * 1.5, W = 1.75;
    for (let z = 18; z > -34; z -= 1) quad([cx(z) - W, .045, z], [cx(z) + W, .045, z], [cx(z - 1) + W, .045, z - 1], [cx(z - 1) - W, .045, z - 1], shade(K.path, R(.93, 1.05)));
    quad([-12, .03, 8], [12, .03, 8], [12, .03, -28], [-12, .03, -28], C(0xb99a63));
    hut(-5.4, -2.6, .55); hut(5.6, -4.2, -.6, true); hut(-6.4, -10.5, .75, true); hut(6.1, -12, -.7); hut(-4.6, -18.5, .4); hut(6.6, -20, -.4, true); hut(-12.6, -5, .4, true); hut(13, -7, -.4); hut(-14, -15, .5); hut(14, -17, -.5, true);
    at(T(2.7, 0, 2.6), () => { cyl(0, 0, 0, .95, .95, .14, K.stone, 12, 0, true); cyl(0, .14, 0, .09, .09, .75, K.green, 8); cyl(0, .8, 0, .14, .12, .4, K.green, 8); tube([0, 1.02, 0], [-.42, .92, .1], .055, .05, K.green, 6); tube([0, 1.2, 0], [.68, 1.42, 0], .035, .035, K.steel, 5); cyl(-.45, .14, .12, .17, .2, .34, K.steel, 9); cyl(-.45, .42, .12, .16, .16, .02, C(0x7cc4e0), 9); });
    at(T(-3.1, 0, 3.2), () => { for (let i = 0; i < 12; i++) at(RY(i / 12 * 2 * PI), () => box(.92, 0, 0, .28, .72, .5, shade(K.stone, R(.8, 1.1)))); cyl(0, .02, 0, .8, .8, .3, C(0x2d5b6b), 12); for (const s of [-1, 1]) cyl(s, 0, 0, .07, .06, 2, K.wood, 6); tube([-1.1, 2, 0], [1.1, 2, 0], .06, .06, K.wood2, 6); tube([0, 2, -.08], [0, 2, .08], .2, .2, K.wood, 10); tube([.18, 1.95, 0], [.18, .9, 0], .015, .015, K.jute, 4); cyl(.18, .68, 0, .12, .16, .25, K.steel, 8); });
    at(mats(T(-3.4, 0, -.1), RY(.35)), () => { for (const [x, z] of [[-.9, -.4], [.9, -.4], [-.9, .4], [.9, .4]]) cyl(x, 0, z, .05, .05, .5, K.wood, 5); box(0, .44, 0, 1.9, .07, .85, K.jute); for (let i = 0; i < 7; i++) box(-.75 + i * .25, .51, 0, .06, .012, .8, i % 2 ? K.red : K.white); }); // चारपाई
    stand(3.7, 2.4, -1.2, {saree: K.purple}); stand(-3.4, -.9, .4, {shirt: K.white, cap: K.red}); stand(4, -1.2, -.5, {shirt: K.green, cap: K.white, low: K.wood}); stand(3.4, -1.6, .4, {shirt: K.yellow, cap: K.black, low: K.blue}, .68); stand(-2.6, -6.5, .8, {saree: K.teal});
    tree(-9.3, -2.2, 5.6, K.leaf2); tree(9.6, -3.4, 5.2, K.leaf3); tree(3.2, -16.6, 5.4); tree(-9.8, -14, 6.2, K.leaf3); palm(-2.7, -14.6, 6.8); palm(9.2, -9, 7.2); palm(10.6, -9.8, 5.8);
    for (const [x, z] of [[-2.7, -4.6], [2.5, -9], [-1.5, 5.4]]) { cyl(x, 0, z, .05, .04, 3, K.steel, 6); tube([x, 3, z], [x + .5, 3.1, z], .03, .03, K.steel, 5); ball(x + .52, 3, z, .11, .09, .11, K.glow, {s: 8, r: 5, f: 1}); lamp(x + .52, 2.96, z, 3); }
    for (let i = 0; i < 5; i++) at(mats(T(R(-1.6, 1.6) + .4, 0, R(1.5, 5)), RY(R(0, 6)), S(.9)), () => { const k = i % 2 ? K.white : K.brick; ball(0, .22, 0, .17, .13, .11, k); ball(.14, .38, 0, .06, .07, .055, k); tube([.19, .38, 0], [.26, .36, 0], .02, .005, K.yellow, 4); ball(.14, .46, 0, .05, .03, .015, K.red, {s: 6, r: 4}); tube([-.1, .26, 0], [-.27, .42, 0], .07, .02, shade(k, .6), 5); cyl(0, 0, .04, .012, .012, .12, K.yellow, 4); cyl(0, 0, -.04, .012, .012, .12, K.yellow, 4); }); // मुर्गियाँ
  }));
  section("z2", () => at(T(ZX[2], 0, 0), () => { // मंडी
    quad([-15, .03, 9], [15, .03, 9], [15, .03, -16], [-15, .03, -16], C(0xc9a473));
    at(T(0, 0, -11.5), () => { // गोदाम
      box(0, 0, 0, 19, 3.6, 5, C(0xe8d3aa)); box(0, 0, 0, 19.06, .7, 5.06, C(0x3f7fa8));
      for (const s of [1, -1]) for (let i = 0; i < 20; i++) quad([-10 + i, 5.1, 0], [-9 + i, 5.1, 0], [-9 + i, 3.45, s * 3], [-10 + i, 3.45, s * 3], shade(C(0x3b7fb0), i % 2 ? 1 : .82));
      for (const x of [-7, 0, 7]) { box(x, 0, 2.52, 2.6, 2.7, .06, C(0x6a7b86)); for (let i = 0; i < 7; i++) box(x, .2 + i * .36, 2.56, 2.5, .05, .03, C(0x4f5f69)); }
    });
    for (const s of [-4.9, 4.9]) { box(s, 0, -6.6, .5, 4.7, .5, K.brick); box(s, 4.7, -6.6, .7, .2, .7, K.lime); } box(0, 3.75, -6.6, 10, 1.15, .3, C(0x17613f)); box(0, 4.9, -6.6, 10.3, .12, .42, K.yellow);
    stall(-6.2, -3.2, K.red, K.white); stall(6.2, -3.4, K.green, K.white); stall(-12, -4, K.saffron, K.white); stall(12, -4.2, K.blue, K.white);
    const veg = [C(0xd8362a), C(0xb98a52), C(0x9a3f73), C(0x4f9a3a), C(0xf08a24), C(0x6b3f8f)];
    for (const [x, z, o] of [[-6.2, -3.2, 0], [6.2, -3.4, 3], [-12, -4, 2], [12, -4.2, 1]]) for (let i = 0; i < 4; i++) basket(x - 1.25 + i * .83, .89, z + .5, veg[(i + o) % 6], 9, .1);
    basket(-2.5, 0, .4, veg[0], 14, .13); basket(-1.4, 0, .75, veg[2], 14, .12); basket(-2.1, 0, 1.4, veg[1], 14, .13); basket(-3.4, 0, 1.2, veg[3], 12, .14); basket(-.4, 0, 1.5, veg[4], 12, .13);
    const grain = [C(0xd9a441), C(0xf3ead2), C(0xc07a2c), C(0xe6c25a), 0, C(0x8a5317)];
    for (let i = 0; i < 6; i++) sack(2.9 + (i % 3) * .95, .2 - floor(i / 3) * .95, grain[i]);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4 - i; j++) lying(8 + j * 1.05 + i * .52, i * .36, -.2, R(-.1, .1)); for (let i = 0; i < 3; i++) for (let j = 0; j < 3 - i; j++) lying(-9.6 + j * 1.05 + i * .52, i * .36, .1, R(-.1, .1));
    at(T(1.1, 0, 1.6), () => { for (const a of [0, 2.1, 4.2]) tube([cos(a) * .7, 0, sin(a) * .7], [0, 2.3, 0], .05, .04, K.wood, 6); }); // तराज़ू की तिपाई
    at(mats(T(4.9, 0, 1.5), RY(-.4)), () => { for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) box(-.4 + i * .2, j * .13, 0, .17, .12, .34, shade(C(0xa8652a), R(.85, 1.2))); }); // गुड़ की भेलियाँ
    stand(-6.7, -4.4, .1, {shirt: K.blue, cap: K.white, arms: 2}); stand(6.6, -4.6, -.1, {saree: K.pink}); stand(-4.2, -.4, 1.5, {shirt: K.white, cap: K.saffron}); stand(1.9, 1.2, -1.2, {shirt: K.saffron, cap: K.white, arms: 2}); stand(.4, .6, .6, {saree: K.green}); stand(4, -2.2, .4, {shirt: K.white, cap: K.pink}); stand(-1.2, -3.2, 2.4, {saree: K.saffron}); stand(-11.5, -5, 0, {shirt: K.teal, cap: K.yellow, arms: 2});
    tree(-15.5, -7, 6, K.leaf2); tree(15.5, -8, 6.4); palm(-10.8, -7.6, 7.4); palm(11, -8, 6.8);
  }));
  section("ox", () => ox());
  section("cow", () => ox(C(0xb8794a)));
  section("leg", () => { tube([0, .1, 0], [0, -.42, 0], .13, .08, K.white, 7); tube([0, -.42, 0], [0, -.86, 0], .075, .06, K.white, 7); tube([0, -.84, 0], [0, -1, 0], .07, .085, K.hoof, 7); });
  section("yoke", () => { // जुआ और हल
    tube([.72, 1.72, -1], [.72, 1.72, 1], .07, .07, K.wood2, 7); for (const s of [-.85, -.3, .3, .85]) tube([.72, 1.72, s], [.76, 1.15, s], .03, .03, K.wood, 5);
    tube([.75, 1.68, 0], [-2.3, .42, 0], .065, .07, K.wood, 7); tube([-2.2, .5, 0], [-2.62, .02, 0], .12, .1, K.wood2, 7); tube([-2.7, .1, 0], [-2.2, -.12, 0], .11, .02, K.steel, 7); tube([-2.45, .3, 0], [-2.95, 1.12, 0], .05, .045, K.wood, 6); tube([-2.95, 1.12, -.2], [-2.95, 1.12, .2], .035, .035, K.wood2, 6);
    for (const s of [-.62, .62]) tube([1.72, 1.4, s], [-2.95, 1.18, s * .25], .012, .012, K.jute, 4);
  });
  section("farmer", () => at(RY(PI / 2), () => person({shirt: K.red, cap: K.yellow, arms: 2, legs: false})));
  section("walker", () => at(RY(PI / 2), () => person({shirt: K.white, cap: K.pink, legs: false})));
  section("limb", () => { tube([0, .06, 0], [.02, -.42, 0], .11, .085, K.white, 7); tube([.02, -.4, 0], [0, -.76, 0], .06, .05, K.skin, 6); box(.04, -.8, 0, .22, .06, .1, K.skin2); });
  section("lady", () => person({saree: K.red, pot: true}));
  section("cart", () => cartBody());
  section("wheel", () => wheel());
  section("beam", () => { tube([-1.05, 0, 0], [1.05, 0, 0], .035, .035, K.steel, 6); ball(0, 0, 0, .08, .08, .08, K.brick, {s: 7, r: 5}); });
  section("pan", () => { for (const a of [0, 2.1, 4.2]) tube([0, 0, 0], [cos(a) * .4, -.95, sin(a) * .4], .012, .012, K.jute, 4); cyl(0, -1.02, 0, .3, .44, .08, K.steel, 14); for (let i = 0; i < 7; i++) ball(cos(i * 2.4) * .06 * i ** .8, -.86 + (i < 2 ? .08 : 0), sin(i * 2.4) * .06 * i ** .8, .1, .09, .1, C(0xb98a52), {s: 6, r: 5}); });
  section("flag", () => { const s = 12, c = [C(0xf26a12), K.white, C(0x138808)]; for (let j = 0; j < 3; j++) for (let i = 0; i < s; i++) { const a = i / s * 2.1, b = (i + 1) / s * 2.1; quad([a, -j * .46, 0], [b, -j * .46, 0], [b, -(j + 1) * .46, 0], [a, -(j + 1) * .46, 0], c[j], -2); } for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI, b = (i + 1) / 12 * 2 * PI; for (const z of [.012, -.012]) quad([1.05 + cos(a) * .19, -.69 + sin(a) * .19, z], [1.05 + cos(b) * .19, -.69 + sin(b) * .19, z], [1.05 + cos(b) * .15, -.69 + sin(b) * .15, z], [1.05 + cos(a) * .15, -.69 + sin(a) * .15, z], C(0x000080), -2); } });
  section("bird", () => { ball(0, 0, 0, .3, .08, .08, K.black, {s: 6, r: 5}); });
  section("wing", () => { quad([-.14, 0, 0], [.16, 0, 0], [.02, .05, .55], [-.16, .05, .5], K.black); tri([.02, .05, .55], [-.16, .05, .5], [-.22, -.02, .95], K.black); });
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); api.verts = V.length / 10; V = [];
  gl.bindBuffer(gl.ARRAY_BUFFER, glowBuf); const g = []; for (const l of lamps) g.push(...l, 0); for (let i = 0; i < 60; i++) g.push(R(-14, 108), R(.4, 2.4), R(-6, 7), .22, 1 + rnd()); glowN = g.length / 5; gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g), gl.STATIC_DRAW);
}

// ---------- शेडर ----------
const H = "#version 300 es\nprecision highp float;\n";
const TONE = "vec3 tone(vec3 c){c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}";
const MOVE = "uniform mat4 M;uniform float T;vec3 place(vec3 p,float f){if(f<-1.5)p.z+=sin(p.x*3.2-T*5.)*.13*p.x;vec4 w=M*vec4(p,1.);if(f<0.&&f>-1.5){float s=sin(T*1.5+w.x*.55+w.z*.4)+.5*sin(T*2.7+w.x*1.7);w.x+=s*.06*w.y*-f;w.z+=s*.02*w.y*-f;}return w.xyz;}";
function program(vs, fs, attrs) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const x = gl.createShader(t); gl.shaderSource(x, H + s); gl.compileShader(x); gl.attachShader(p, x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); }
  attrs.forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const k = gl.getActiveUniform(p, i).name; u[k] = gl.getUniformLocation(p, k); }
  return {p, u};
}
const api = {}; let vbo, glowBuf, glowN = 0, main, dark, sky, glow, sign, rain, vao, vaoGlow, vaoSky, vaoSign, vaoRain, shTex, shFbo, signTex, SH;
function init() {
  main = program(`in vec3 p;in vec3 n;in vec4 c;uniform mat4 VP,SM;${MOVE}out vec3 W,N_,A;out float F;out vec4 Q;void main(){vec3 w=place(p,c.a);W=w;N_=mat3(M)*n;A=c.rgb;F=c.a;Q=SM*vec4(w+normalize(N_)*.05,1.);gl_Position=VP*vec4(w,1.);}`,
    `in vec3 W,N_,A;in float F;in vec4 Q;out vec4 o;uniform vec3 eye,L,sun,ambS,ambG,fog;uniform float night,dens;uniform highp sampler2DShadow sh;${TONE}
    void main(){vec3 v=normalize(eye-W),n=normalize(N_);if(dot(n,v)<0.)n=-n;float d=dot(n,L);
    vec3 q=Q.xyz*.5+.5;float s=0.;vec2 px=1./vec2(textureSize(sh,0));float b=.0012+.002*(1.-clamp(d,0.,1.));
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(sh,vec3(q.xy+vec2(i,j)*px*1.3,q.z-b));s/=9.;
    vec2 e=smoothstep(vec2(.5),vec2(.42),abs(q.xy-.5));s=mix(1.,s,e.x*e.y);
    float wrap=clamp(d*.85+.15,0.,1.),leaf=F<0.&&F>-1.5?clamp(-d,0.,1.)*.35:0.;
    float ao=mix(.62,1.,smoothstep(-.1,1.1,W.y));
    vec3 a=mix(ambG,ambS,n.y*.5+.5)*ao,c=A*(a+sun*(wrap*s+leaf*s));
    float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);c+=A*(sun*.35+ambS*.5)*rim*.5;
    if(F>0.)c=mix(c*.9,vec3(1.9,.86,.2),night);
    float z=length(eye-W)*dens;float f=1.-exp(-z*z);f*=mix(1.,.72,clamp(W.y/16.,0.,1.));
    c=mix(c,fog,f);o=vec4(tone(c),1.);}`, ["p", "n", "c"]);
  dark = program(`in vec3 p;in vec3 n;in vec4 c;uniform mat4 SM;${MOVE}void main(){gl_Position=SM*vec4(place(p,c.a),1.);}`, "void main(){}", ["p", "n", "c"]);
  sky = program(`in vec2 p;out vec2 uv;void main(){uv=p;gl_Position=vec4(p,.9999,1.);}`,
    `in vec2 uv;out vec4 o;uniform vec3 X,Y,Z,top,mid,hor,disc,sunC;uniform vec2 k;uniform float T,night,cloud;${TONE}
    float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
    void main(){vec3 d=normalize(X*uv.x*k.x+Y*uv.y*k.y-Z);float y=max(d.y,0.);float e=clamp(y*5.2,0.,1.);vec3 c=mix(mix(hor,mid,smoothstep(0.,.5,e)),top,smoothstep(.3,1.,e));
    float a=max(dot(d,disc),0.);vec2 g=vec2(atan(d.x,-d.z),asin(d.y));
    c+=sunC*(pow(a,9.)*.12+pow(a,90.)*.3+pow(a,900.)*.6)*(1.-night*.8);
    float r=acos(min(a,1.));vec3 face=mix(sunC*vec3(1.75,1.1,.5),vec3(1.1,1.15,1.05),night);
    float disk=smoothstep(.040,.037,r);if(night>.5){vec3 q=normalize(disc+X*.017+Y*.008);disk*=smoothstep(.030,.036,acos(min(dot(d,q),1.)));}
    c=mix(c,face,disk*smoothstep(-.01,.02,d.y));
    if(night>.02){vec2 p=g*70.,i=floor(p);float h=hash(i);vec2 q=fract(p)-.5-(vec2(hash(i+3.),hash(i+9.))-.5)*.7;float w=.6+.4*sin(T*(1.+h*3.)+h*40.);c+=night*smoothstep(.11*h,.0,length(q))*step(.72,h)*w*vec3(.9,.95,1.1)*smoothstep(.02,.12,d.y);}
    float f=fbm(vec2(g.x*5.+T*.012,g.y*17.))*.75+fbm(vec2(g.x*11.-T*.008,g.y*34.+3.))*.25;f=smoothstep(.56-cloud*.3,.86-cloud*.2,f)*smoothstep(.0,.07,d.y);
    c=mix(c,mix(mid,vec3(1.),.42)*(1.-night*.93)+sunC*.1*(1.-night)+hor*night*.6,f*(.62-.32*night));
    o=vec4(tone(c)+(hash(gl_FragCoord.xy)-.5)/200.,1.);}`, ["p"]);
  glow = program(`in vec4 p;in float k;uniform mat4 VP;uniform float T,h,night;out float a;void main(){vec3 w=p.xyz;a=night;if(k>.5){float q=k*37.;w+=vec3(sin(T*.5+q),sin(T*.8+q*2.)*.4,cos(T*.4+q));a*=max(0.,sin(T*1.7+q*5.));}gl_Position=VP*vec4(w,1.);gl_Position.z-=.12;gl_PointSize=min(400.,h*p.w*(k>.5?1.:2.1)/gl_Position.w);}`,
    `in float a;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float f=max(0.,1.-d);o=vec4(vec3(1.,.62,.22)*(f*f*.42+pow(f,14.)*.5)*a,1.);}`, ["p", "k"]);
  sign = program(`in vec3 p;in vec2 t;uniform mat4 VP;out vec2 uv;void main(){uv=t;gl_Position=VP*vec4(p,1.);}`, `in vec2 uv;out vec4 o;uniform sampler2D S;uniform vec3 lit;${TONE}void main(){float a=texture(S,uv).a;if(a<.04)discard;o=vec4(tone(vec3(1.,.9,.62)*lit),a);}`, ["p", "t"]);
  rain = program(`in vec4 p;uniform mat4 VP;uniform float T;uniform vec3 at;void main(){float y=mod(p.y-T*15.,16.);vec3 w=vec3(at.x+p.x+p.w*.12,y+p.w*.75,at.z+p.z);gl_Position=VP*vec4(w,1.);}`, `out vec4 o;uniform float a;void main(){o=vec4(.8,.88,.95,a);}`, ["p"]);

  const buf = (data, sizes, stride) => { const v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); if (data) gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); let o = 0; sizes.forEach((s, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, s, gl.FLOAT, false, stride * 4, o * 4); o += s; }); return [v, b]; };
  [vao, vbo] = buf(null, [3, 3, 4], 10); [vaoGlow, glowBuf] = buf(null, [4, 1], 5); [vaoSky] = buf([-1, -1, 3, -1, -1, 3], [2], 2);
  const q = (x, y, z, w, h, v0, v1) => [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].flatMap(([a, b]) => [x + a * w / 2, y + b * h / 2, z, a * .5 + .5, b > 0 ? v0 : v1]);
  [vaoSign] = buf([...q(3.2, 4.15, -5.3, 4.4, 1.1, 0, .5), ...q(ZX[2], 4.32, -6.43, 4.4, 1.1, .5, 1)], [3, 2], 5);
  const w = []; for (let i = 0; i < 420; i++) { const a = [R(-16, 16), R(0, 16), R(-12, 14)]; w.push(...a, 0, ...a, 1); } [vaoRain] = buf(w, [4], 4);
  const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = '700 172px "Nirmala UI","Noto Sans Devanagari",sans-serif'; x.fillText("पंचायत घर", 512, 136); x.fillText("मंडी", 512, 392);
  signTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, signTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  SH = min(innerWidth, innerHeight) < 600 ? 1024 : 2048;
  shTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SH, SH, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  shFbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, shFbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shTex, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  build();
}

// ---------- दिन का समय: सुबह → दोपहर → शाम → रात ----------
const DAY = [
  {t: 0, top: [.10, .34, .80], mid: [.72, .62, .66], hor: [1.7, .84, .34], fog: [.86, .62, .52], sun: [3.1, 1.8, .92], as: [.36, .44, .62], ag: [.27, .20, .13], L: [.78, .5, .42], disc: [.5, .66], n: 0, cl: .4},
  {t: .3, top: [.04, .24, .78], mid: [.18, .50, .98], hor: [.74, .92, 1.0], fog: [.42, .62, .84], sun: [2.35, 2.1, 1.65], as: [.33, .44, .62], ag: [.25, .22, .13], L: [.35, .95, .45], disc: [.5, .84], n: 0, cl: .55},
  {t: .62, top: [.12, .10, .42], mid: [.92, .30, .34], hor: [2.1, .68, .12], fog: [.78, .32, .26], sun: [3.2, 1.2, .4], as: [.36, .30, .46], ag: [.27, .16, .10], L: [-.82, .42, .42], disc: [.5, .62], n: .1, cl: .6},
  {t: .8, top: [.02, .035, .16], mid: [.10, .085, .29], hor: [.52, .19, .24], fog: [.17, .11, .20], sun: [.44, .38, .56], as: [.13, .15, .28], ag: [.08, .065, .08], L: [-.5, .55, .5], disc: [.52, .1], n: .7, cl: .4},
  {t: 1, top: [.004, .011, .05], mid: [.014, .034, .12], hor: [.05, .10, .21], fog: [.026, .05, .11], sun: [.36, .49, .84], as: [.07, .10, .20], ag: [.03, .037, .06], L: [.45, .75, .45], disc: [.56, .74], n: 1, cl: .25}
];
function daylight(t) {
  let i = 0; while (i < DAY.length - 2 && t > DAY[i + 1].t) i++;
  const a = DAY[i], b = DAY[i + 1], k = clamp((t - a.t) / (b.t - a.t)), o = {};
  for (const x in a) o[x] = Array.isArray(a[x]) ? a[x].map((v, j) => mix(v, b[x][j], k)) : mix(a[x], b[x], k);
  o.L = norm(o.L); return o;
}

// ---------- चलती चीज़ें ----------
const draws = [];
const add = (name, M) => draws.push([part[name], M]);
function oxen(M, walk, k = 1, name = "ox") { // पैरों की चाल: आमने-सामने के पैर साथ
  add(name, mul(M, T(0, abs(sin(walk)) * .035 * k, 0)));
  [[.62, .2, 0], [.62, -.2, PI], [-.68, .2, PI], [-.68, -.2, 0]].forEach(([x, z, o]) => add("leg", mats(M, T(x, 1, z), RZ(sin(walk + o) * .42 * k))));
}
function human(name, M, walk) { add(name, mul(M, T(0, abs(cos(walk)) * .04, 0))); for (const s of [1, -1]) add("limb", mats(M, T(0, .82, s * .1), RZ(sin(walk) * .5 * s))); }
function bullockCart(M, roll) { // बैलगाड़ी: पहिये दूरी के हिसाब से घूमते हैं
  add("cart", mul(M, T(0, abs(sin(roll * 2)) * .025, 0))); for (const s of [-.92, .92]) add("wheel", mats(M, T(0, .74, s), RZ(-roll)));
  for (const s of [-.52, .52]) oxen(mats(M, T(3.1, 0, s)), roll * 1.5 + s);
}
function actors(t, cx, fast) {
  draws.length = 0; add("land", I); ZX.forEach((x, i) => { if (abs(cx - x) < 40) add("z" + i, I); });
  if (abs(cx) < 34) {
    const span = 15, u = (t * .055) % 2, k = u % 1, side = u < 1 ? 1 : -1, turn = soft(clamp((k - .93) / .07)); // खेत के सिरे पर मुड़ना
    const x = side * mix(-span / 2, span / 2, min(k / .93, 1)), a = (side > 0 ? 0 : PI) + turn * PI, z = 5.7, w = t * 4.4, M = mats(T(x + .9 * cos(a), 0, z - .9 * sin(a)), RY(a));
    for (const s of [-.62, .62]) oxen(mul(M, T(0, 0, s)), w + s); add("yoke", M); human("farmer", mul(M, T(-3.45, 0, 0)), w * .95);
    add("flag", T(-2.56, 5.7, -5.3)); oxen(mats(T(8.6, 0, -4), RY(2.6), S(.92)), 0, 0, "cow");
  }
  if (abs(cx - ZX[1]) < 34) {
    const q = z => sin(z * .17) * 1.5, z1 = 7 - (t * .75) % 30, z2 = -22 + (t * .95 + 9) % 30;
    add("lady", mats(T(ZX[1] + q(z1) + .55, abs(sin(t * 5)) * .035, z1), RY(PI + sin(t * 5) * .05))); human("walker", mats(T(ZX[1] + q(z2) - .65, 0, z2), RY(-PI / 2)), t * 5.4);
    oxen(mats(T(ZX[1] - 1.9, 0, -9.6), RY(-.7), S(.95)), 0, 0, "cow"); oxen(mats(T(ZX[1] + 4.6, 0, .4), RY(2.5), S(.9)), 0, 0);
  }
  if (abs(cx - ZX[2]) < 34) {
    const s = sin(t * 1.1) * .13, B = T(ZX[2] + 1.1, 2.3, 1.6); add("beam", mul(B, RZ(s))); for (const e of [-1, 1]) add("pan", mul(B, T(e * 1.05 * cos(s), e * 1.05 * sin(s), 0)));
    const x = (t * .9) % 46 - 23; bullockCart(T(ZX[2] + x, 0, 5), x / .74);
    human("walker", mats(T(ZX[2] - 9 + abs((t * .7) % 26 - 13), 0, -1.4), RY((t * .7) % 26 < 13 ? PI : 0)), t * 5);
  }
  if (fast !== null) bullockCart(T(cx + mix(-15, 15, fast), 0, 8.2), mix(-15, 15, fast) / .74); // भाव आने तक सामने से दौड़ती गाड़ी
}
function birds(t, cx, night) {
  if (night > .75) return;
  for (let i = 0; i < 7; i++) { const x = cx - 24 + (t * 1.7 + i * 1.5 + (i % 3)) % 54, y = 8.6 + (i * 7 % 5) * .5 + sin(t * .7 + i) * .35, z = -13 - (i % 4) * 1.6, w = sin(t * 7 + i * 1.3) * .65, M = T(x, y, z); add("bird", M); add("wing", mul(M, RX(-w))); add("wing", mats(M, S(1, 1, -1), RX(-w))); }
}

// ---------- एक फ़्रेम ----------
const state = {zone: 0, x: ZX[0], from: ZX[0], fly: 1, scroll: 0, look: 0, lookTo: 0, intro: 1, time: 20, load: null, tab: 0, q: 1};
function camera(vis, full) {
  const s = state.scroll, thin = 1 - clamp((vis - 96) / max(1, full - 96)), f = state.fly, arc = sin(PI * f), e = ease(f);
  const iv = calm.matches ? 0 : state.intro ** 3, asp = cv.clientWidth / vis;
  const x = mix(state.from, state.x, e), yaw = mix(-.16, .5, s) + state.look * .22 + iv * .7 - arc * .22 * Math.sign(state.x - state.from || 1);
  const near = mix(1, .7, thin) * mix(1.05, .92, clamp((asp - 1.4) / 2)), dist = (24 - s * 3) * near + arc * 9 + iv * 20, y = mix(2.95 + s * .5, 2.75, thin) + arc * 1.4;
  const tgt = [x, y, -1.2], eye = [x + sin(yaw) * dist, mix(4.5, 5.3, s) * mix(1, .84, thin) + arc * 6 + iv * 11, -1.2 + cos(yaw) * dist];
  return {tgt, eye, asp, x, view: look(eye, tgt), fov: .5};
}
function paint(vis, full, dpr) {
  const w = cv.width, h = max(2, Math.round(vis * dpr)), t = state.time, D = daylight(state.scroll), c = camera(vis, full), PR = persp(c.fov, c.asp, .8, 320), VP = mul(PR, c.view.m);
  actors(t, c.x, state.load);
  const LV = look([c.tgt[0] + D.L[0] * 45, D.L[1] * 45, D.L[2] * 45], [c.tgt[0], 0, 0]), SM = mul(ortho(21, 5, 95), LV.m);
  const fogK = [1.25, 1, 1.2][season] * .0068, fog = D.fog;
  gl.bindVertexArray(vao); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
  // 1) परछाई का नक्शा
  gl.bindFramebuffer(gl.FRAMEBUFFER, shFbo); gl.viewport(0, 0, SH, SH); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(dark.p); gl.uniformMatrix4fv(dark.u.SM, false, SM); gl.uniform1f(dark.u.T, t); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
  for (const [p, M] of draws) { if (p === part.land) continue; gl.uniformMatrix4fv(dark.u.M, false, M); gl.drawArrays(gl.TRIANGLES, p[0], p[1]); }
  gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  // 2) दृश्य
  birds(t, c.x, D.n);
  gl.viewport(0, 0, w, h); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT); gl.useProgram(main.p); const u = main.u;
  gl.uniformMatrix4fv(u.VP, false, VP); gl.uniformMatrix4fv(u.SM, false, SM); gl.uniform1f(u.T, t); gl.uniform1f(u.night, D.n); gl.uniform1f(u.dens, fogK);
  for (const [k, v] of [["eye", c.eye], ["L", D.L], ["sun", D.sun], ["ambS", D.as], ["ambG", D.ag], ["fog", fog]]) gl.uniform3fv(u[k], v);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.uniform1i(u.sh, 0);
  for (const [p, M] of draws) { gl.uniformMatrix4fv(u.M, false, M); gl.drawArrays(gl.TRIANGLES, p[0], p[1]); }
  // 3) आसमान
  gl.depthFunc(gl.LEQUAL); gl.useProgram(sky.p); gl.bindVertexArray(vaoSky); const y = sky.u, ty = Math.tan(c.fov / 2);
  for (const [k, v] of [["X", c.view.x], ["Y", c.view.y], ["Z", c.view.z], ["top", D.top], ["mid", D.mid], ["hor", D.hor], ["sunC", D.sun.map(x => x * .5)]]) gl.uniform3fv(y[k], v);
  gl.uniform3fv(y.disc, norm([0, 1, 2].map(i => c.view.x[i] * D.disc[0] * ty * c.asp + c.view.y[i] * D.disc[1] * ty - c.view.z[i]))); // सूरज-चाँद हमेशा फ्रेम में, पहाड़ियों के पीछे से
  gl.uniform2f(y.k, ty * c.asp, ty); gl.uniform1f(y.T, t); gl.uniform1f(y.night, D.n); gl.uniform1f(y.cloud, D.cl + (season === 2 ? .35 : 0)); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS);
  // 4) नाम-पट्ट, रोशनी, बारिश
  gl.enable(gl.BLEND); gl.depthMask(false);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(sign.p); gl.bindVertexArray(vaoSign); gl.uniformMatrix4fv(sign.u.VP, false, VP); gl.uniform3fv(sign.u.lit, D.as.map((x, i) => x + D.sun[i] * .55 + D.n * .5)); gl.bindTexture(gl.TEXTURE_2D, signTex); gl.uniform1i(sign.u.S, 0); gl.drawArrays(gl.TRIANGLES, 0, 12);
  if (season === 2) { gl.useProgram(rain.p); gl.bindVertexArray(vaoRain); gl.uniformMatrix4fv(rain.u.VP, false, VP); gl.uniform1f(rain.u.T, t); gl.uniform3fv(rain.u.at, [c.x, 0, 2]); gl.uniform1f(rain.u.a, .3 - D.n * .16); gl.drawArrays(gl.LINES, 0, 840); }
  if (D.n > .05) { gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(glow.p); gl.bindVertexArray(vaoGlow); gl.uniformMatrix4fv(glow.u.VP, false, VP); gl.uniform1f(glow.u.T, t); gl.uniform1f(glow.u.h, h / ty * .5); gl.uniform1f(glow.u.night, D.n); gl.drawArrays(gl.POINTS, 0, glowN); }
  gl.disable(gl.BLEND); gl.depthMask(true);
}

// ---------- कब और कितना बनाना ----------
let last = 0, wake = 0, used = performance.now(), slow = 0, seen = 0, raf = 0;
function frame(now) {
  raf = requestAnimationFrame(frame);
  const quick = now < wake || state.fly < 1 || state.intro > .01 || state.load !== null; // खाली समय में कम फ़्रेम, ताकि बैटरी बचे
  if (!quick && (state.lazy || now - used > 60000)) { if (now - used > 60000) stop(); return; } // एक मिनट कोई न छुए तो दृश्य थम जाता है
  if (now - last < (quick ? 12 : 30)) return;
  const dt = min(.1, (now - last) / 1000 || .016), r = head.getBoundingClientRect(), full = r.height, vis = min(full, r.bottom); last = now;
  if (vis < 24) return;
  if (quick) { slow = mix(slow, dt, .06); if (++seen > 50 && slow > .042 && state.q > .5) { state.q *= .75; seen = 0; slow = .02; } else if (seen > 50 && slow > .07) state.lazy = true; } // धीमे फ़ोन पर बारीकी घटाना
  const dpr = min(devicePixelRatio || 1, 2) * state.q, w = Math.round(cv.clientWidth * dpr), h = Math.round(full * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const g = goal(), k = 1 - exp(-dt * 5);
  if (calm.matches) { state.fly = 1; state.intro = 0; state.look = 0; state.load = null; state.scroll = 0; }
  else { state.time += dt; state.scroll += (g - state.scroll) * k; state.look += (state.lookTo - state.look) * k; state.fly = min(1, state.fly + dt / 1.5); state.intro = max(0, state.intro - dt / 2.4); if (state.load !== null) { state.load += dt / 1.7; if (state.load >= 1) state.load = api.busy ? 0 : null; } }
  paint(vis, full, dpr);
  if (calm.matches) stop();
}
const start = () => { if (!raf && !document.hidden) { last = performance.now() - 16; raf = requestAnimationFrame(frame); } };
const stop = () => { cancelAnimationFrame(raf); raf = 0; };
const stir = (ms = 1200) => { used = performance.now(); wake = used + ms; start(); };

api.state = state; api.busy = false;
api.tab = name => { const i = {yojana: 0, all: 1, mandi: 2}[name] ?? 0; if (i === state.zone) return; const e = ease(state.fly); state.from = mix(state.from, state.x, e); state.zone = i; state.x = ZX[i]; state.fly = 0; stir(); };
api.load = on => { api.busy = on; if (on && state.load === null && !calm.matches) state.load = 0; };
api.season = i => { season = i; build(); stir(); }; // जाँच के लिए: 0 सरसों, 1 गेहूँ, 2 धान
api.still = (scroll, vis, time) => { Object.assign(state, {scroll, fly: 1, intro: 0, time: time ?? state.time}); const f = head.getBoundingClientRect().height, d = min(devicePixelRatio || 1, 2); cv.width = Math.round(cv.clientWidth * d); cv.height = Math.round(f * d); paint(vis || f, f, d); };

try { init(); } catch (e) { console.warn("3D दृश्य नहीं चला:", e.message); return; }
window.gsScene = api; head.classList.add("live");
const on = document.querySelector("nav [aria-pressed=true]"); if (on && on.dataset.tab !== "yojana") api.tab(on.dataset.tab);
addEventListener("scroll", () => stir(), {passive: true}); addEventListener("resize", () => stir()); for (const k of ["pointerdown", "keydown", "focus"]) addEventListener(k, () => stir(0), {passive: true});
head.addEventListener("pointermove", e => { state.lookTo = e.clientX / innerWidth * 2 - 1; stir(); }); head.addEventListener("pointerleave", () => { state.lookTo = 0; stir(); });
document.addEventListener("visibilitychange", () => document.hidden ? stop() : stir(0)); calm.addEventListener("change", start);
cv.addEventListener("webglcontextlost", e => { e.preventDefault(); stop(); head.classList.remove("live"); });
cv.addEventListener("webglcontextrestored", () => { init(); head.classList.add("live"); start(); });
start();
})();
