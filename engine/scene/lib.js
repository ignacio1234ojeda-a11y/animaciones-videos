// Cartoon engine lib.js v3 (2026-11-11): full v2 library + yawn-short helpers at the end
'use strict';
const W = 1080, H = 1920;
const INK = '#1c1c1e', OUT = 7;
const WHITE = '#ffffff', SHADE = '#e4e8ee';
const CAP = '#e8413a', SKIN_PINK = '#ff8fa3';
const F_SKIN = '#ffc978', F_SHADE = '#f2ad52';

let _id = 0;
const uid = (p) => p + (++_id);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, u) => a + (b - a) * u;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const eio = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const eo = (u) => 1 - Math.pow(1 - u, 3);
const ei = (u) => u * u * u;
const D2R = Math.PI / 180;
const n = (v) => Math.round(v * 100) / 100;

function pop(t, t0, f = 2.0, d = 7) {
  if (t < t0) return 0;
  const x = t - t0;
  return 1 - Math.exp(-d * x) * Math.cos(2 * Math.PI * f * x);
}
function wob(t, t0, amp, f = 3, d = 5) {
  if (t < t0) return 0;
  const x = t - t0;
  return amp * Math.exp(-d * x) * Math.sin(2 * Math.PI * f * x);
}
function rng(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
const rot = (x, y, deg) => {
  const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R);
  return [x * c - y * s, x * s + y * c];
};
const txt = (x, y, str, size, fill, o = {}) =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${o.anchor || 'middle'}" font-family="Inter" font-weight="900" font-size="${size}" letter-spacing="${o.ls || 0}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}${o.op !== undefined ? ` opacity="${n(o.op)}"` : ''}>${str}</text>`;
const popG = (x, y, sc, inner, r = 0) => sc <= 0.01 ? '' : `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(sc)})">${inner}</g>`;

function star(cx, cy, r, ang) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r;
    const a = (ang + i * 36 - 90) * D2R;
    d += (i ? 'L' : 'M') + n(cx + rr * Math.cos(a)) + ',' + n(cy + rr * Math.sin(a));
  }
  return `<path d="${d}Z" fill="#ffd23f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
}
function impactLines(x, y, t, t0, dir = 180, len = 60, r0 = 30, count = 5, spread = 120, w = 7) {
  const u = prog(t, t0, t0 + 0.28);
  if (u <= 0 || u >= 1) return '';
  let s = '';
  for (let i = 0; i < count; i++) {
    const a = (dir - spread / 2 + (spread * i) / (count - 1)) * D2R;
    const a0 = r0 + u * 40, a1 = a0 + len * (1 - u);
    s += `<line x1="${n(x + a0 * Math.cos(a))}" y1="${n(y + a0 * Math.sin(a))}" x2="${n(x + a1 * Math.cos(a))}" y2="${n(y + a1 * Math.sin(a))}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  return s;
}
function tears(ex, ey, t, side, on) {
  if (!on) return '';
  let s = '';
  for (let i = 0; i < 3; i++) {
    const ph = ((t * 2.2 + i / 3) % 1);
    const x = ex + side * (14 + ph * 46), y = ey - 6 - 30 * ph + 70 * ph * ph;
    const r = 7 * (1 - ph * 0.5);
    s += `<path d="M${n(x)},${n(y - r * 1.6)} C${n(x + r)},${n(y - r * 0.4)} ${n(x + r)},${n(y + r)} ${n(x)},${n(y + r)} C${n(x - r)},${n(y + r)} ${n(x - r)},${n(y - r * 0.4)} ${n(x)},${n(y - r * 1.6)} Z" fill="#8fd3ff" stroke="${INK}" stroke-width="3"/>`;
  }
  return s;
}

// ------------------------------------------------------------------ the guy (round head), facing left
function noodle(sx, sy, hx, hy, bend, col = WHITE) {
  const mx = (sx + hx) / 2, my = (sy + hy) / 2;
  let px = -(hy - sy), py = hx - sx;
  const L = Math.hypot(px, py) || 1;
  px /= L; py /= L;
  const cx = mx + px * bend, cy = my + py * bend;
  const d = `M${n(sx)},${n(sy)} Q${n(cx)},${n(cy)} ${n(hx)},${n(hy)}`;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>` +
    `<path d="${d}" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round"/>`;
}
function hand(x, y, col = WHITE, point = null) {
  let s = '';
  if (point !== null) {
    const [dx, dy] = [Math.cos(point * D2R), Math.sin(point * D2R)];
    const fx = x + dx * 30, fy = y + dy * 30;
    s += `<line x1="${n(x)}" y1="${n(y)}" x2="${n(fx)}" y2="${n(fy)}" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>`;
    s += `<line x1="${n(x)}" y1="${n(y)}" x2="${n(fx)}" y2="${n(fy)}" stroke="${col}" stroke-width="10" stroke-linecap="round"/>`;
  }
  return s + `<circle cx="${n(x)}" cy="${n(y)}" r="16" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
}
function guyHead(o) {
  const c = uid('gh');
  const skin = o.skin || WHITE, shade = o.shade || SHADE;
  let s = `<defs><clipPath id="${c}"><circle cx="0" cy="-300" r="72"/></clipPath></defs>
    <circle cx="0" cy="-300" r="72" fill="${skin}"/>
    <g clip-path="url(#${c})"><circle cx="38" cy="-282" r="62" fill="${shade}"/><circle cx="-6" cy="-310" r="70" fill="${skin}"/></g>
    ${o.rim ? rimHead(c, o.rim) : ''}<circle cx="0" cy="-300" r="72" fill="none" stroke="${INK}" stroke-width="${OUT}"/>`;
  if (o.tuft) s += `<path d="M-6,-370 C-2,-400 22,-404 26,-384 C14,-392 6,-386 4,-371" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  return s + guyFace(o);
}
// v4 (2026-11-27): optional o.legL/o.legR [ankleX, ankleY] + o.kneeL/o.kneeR (walk/run/jump legs), o.headTilt (deg, neck pivot),
// o.wear:'captain' (coat tails + collar + cap drawn ON the body, with o.capRot/o.capLift/o.coatSwing secondary motion),
// o.glass (spyglass at the eye), o.sweat, o.headWear (svg in head space). STYLE.cel: one-tone cel shadow + rim light.
function guyLegs(o, skin, legs) {
  const L = o.legL || [-26, -14], R = o.legR || [22, -14];
  const path = (hx, hy, f, k) => `M${hx},${hy} Q${n((hx + f[0]) / 2 - (k || 0))},${n((hy + f[1]) / 2)} ${n(f[0])},${n(f[1])}`;
  const d = path(-22, -96, L, o.kneeL) + ' ' + path(22, -96, R, o.kneeR);
  let s = `<path d="${d}" fill="none" stroke="${INK}" stroke-width="32" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${legs}" stroke-width="18" stroke-linecap="round"/>`;
  for (const [f, r] of [[L, o.footRotL || 0], [R, o.footRotR || 0]]) s += `<ellipse cx="${n(f[0] - 14)}" cy="${n(f[1] + 5)}" rx="28" ry="13" fill="${skin}" stroke="${INK}" stroke-width="6"${r ? ` transform="rotate(${n(r)} ${n(f[0])} ${n(f[1])})"` : ''}/>`;
  return s;
}
function coatTails(sw, col, fl = 0) {
  let s = '';
  for (const [sd, px] of [[1, 30], [-1, -32]]) {
    const a = sw * (sd < 0 ? 1 : 0.75) - sd * fl;
    s += `<g transform="rotate(${n(a)} ${px} -106)"><path d="M${px - 24},-110 Q${px - 30 + 4 * sd},-72 ${px - 26 + 10 * sd},-40 Q${px + 2 + 6 * sd},-30 ${px + 24 + 10 * sd},-42 Q${px + 26},-76 ${px + 22},-110 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M${px - 18 + 8 * sd},-96 Q${px - 20 + 8 * sd},-70 ${px - 16 + 10 * sd},-46" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="7" stroke-linecap="round"/></g>`;
  }
  return s;
}
function guy(o) {
  const skin = o.skin || WHITE, shade = o.shade || SHADE, body = o.body || skin, legs = o.legs || body, bshade = o.body ? 'rgba(0,0,0,0.14)' : shade;
  const cel = (window.STYLE || {}).cel !== 0;
  const capt = o.wear === 'captain';
  let s = '';
  if (capt) s += coatTails(o.coatSwing || 0, body, o.coatFlare || 0);
  if (o.legL || o.legR) s += guyLegs(o, skin, legs);
  else {
    s += `<path d="M-22,-96 L-26,-14 M22,-96 L22,-14" fill="none" stroke="${INK}" stroke-width="32" stroke-linecap="round"/>`;
    s += `<path d="M-22,-96 L-26,-14 M22,-96 L22,-14" fill="none" stroke="${legs}" stroke-width="18" stroke-linecap="round"/>`;
    s += `<ellipse cx="-40" cy="-9" rx="28" ry="13" fill="${skin}" stroke="${INK}" stroke-width="6"/>`;
    s += `<ellipse cx="8" cy="-9" rx="28" ry="13" fill="${skin}" stroke="${INK}" stroke-width="6"/>`;
  }
  const bc = uid('gb');
  const bd = 'M-46,-214 C-60,-160 -64,-112 -52,-88 Q0,-70 52,-88 C64,-112 60,-160 46,-214 Q0,-236 -46,-214 Z';
  s += `<defs><clipPath id="${bc}"><path d="${bd}"/></clipPath></defs>`;
  if (cel) {
    // one-tone cel shadow (crescent, light from upper-left) + thin rim light on the lit edge
    s += `<path d="${bd}" fill="${body}"/><g clip-path="url(#${bc})"><rect x="-80" y="-250" width="160" height="200" fill="${bshade}"/>` +
      `<path d="${bd}" fill="${body}" transform="translate(-17 -10)"/>` +
      `<path d="${bd}" fill="none" stroke="#fff" stroke-opacity="${o.body ? 0.32 : 0}" stroke-width="10" transform="translate(7 6)"/>${o.rim ? rimPath(bd, o.rim) : ''}</g>`;
  } else s += `<path d="${bd}" fill="${body}"/><g clip-path="url(#${bc})"><ellipse cx="54" cy="-150" rx="30" ry="90" fill="${bshade}"/></g>`;
  s += `<path d="${bd}" fill="none" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  if (capt) s += captainCoat(0, 0, 1);
  const L = o.armL || [-64, -118], R = o.armR || [64, -118];
  s += noodle(40, -196, R[0], R[1], o.bendR === undefined ? 18 : o.bendR, body);
  let hd = guyHead(o);
  if (capt) hd += captainCap(0, -(o.capLift || 0), 1, o.capRot || 0);
  if (o.headWear) hd += o.headWear;
  if (o.glass) { const lx = o.lookX || 0, ly = o.lookY || 0; hd += (lx >= 4 || o.glassBack) ? spyglass(8 + lx, -306 + ly, 0.55, -10) : `<g transform="translate(${n(-34 + lx - 8)} ${n(-306 + ly)}) scale(-1 1)">${spyglass(0, 0, 0.55, -10)}</g>`; }
  if (o.sweat) { const u = ((o.t || 0) * 1.6) % 1; hd += `<path d="M58,${n(-372 + 40 * u)} q14,22 0,30 q-14,-8 0,-30 Z" fill="#8fd3ff" stroke="${INK}" stroke-width="4" opacity="${n(1 - u * 0.6)}"/>`; }
  s += o.headTilt ? `<g transform="rotate(${n(o.headTilt)} 0 -228)">${hd}</g>` : hd;
  s += noodle(-40, -196, L[0], L[1], o.bendL === undefined ? -18 : o.bendL, body);
  if (o.propBehind) s = o.propBehind + s;
  if (o.prop) s += o.prop;
  s += hand(L[0], L[1], skin, o.pointL === undefined ? null : o.pointL) + hand(R[0], R[1], skin, o.pointR === undefined ? null : o.pointR);
  if (o.propFront) s += o.propFront;
  return `<g transform="rotate(${n(o.lean || 0)}) scale(${n(o.sx || 1)} ${n(o.sy || 1)})">${s}</g>`;
}
function shadow(x, y, rx, ry = 14, op = 0.26) {
  return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${ry}" fill="rgba(72,54,42,${op})" filter="url(#soft)"/>`;
}
function brain(cx, cy, r) {
  let s = `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(r / 100)})">`;
  s += `<path d="M-95,10 C-110,-40 -70,-85 -25,-80 C-5,-105 45,-100 60,-70 C100,-70 115,-20 95,10 C110,50 70,85 30,75 C10,95 -40,95 -55,70 C-90,75 -110,40 -95,10 Z" fill="#f7a8c1" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-60,-40 q20,-20 40,0 M10,-55 q25,-10 35,15 M-70,25 q25,-15 45,5 M5,10 q20,25 50,5 M-20,55 q20,-15 35,5" fill="none" stroke="#d6698f" stroke-width="7" stroke-linecap="round"/>`;
  return s + `</g>`;
}
function xray(cx, cy, r, sc) {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(sc)})">
    <circle r="${n(r)}" fill="#203154" stroke="${INK}" stroke-width="${OUT}"/>
    <circle r="${n(r * 0.86)}" fill="none" stroke="#e9f1ff" stroke-width="${n(Math.max(5, r * 0.07))}" opacity="0.9"/>
  </g>`;
}
function cloud(cx, cy, rx, ry, sc, tail = null) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(sc)})">`;
  const bumps = 11;
  let d = '';
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * 2 * Math.PI;
    const x = rx * Math.cos(a), y = ry * Math.sin(a);
    if (i === 0) d += `M${n(x)},${n(y)}`;
    else {
      const am = ((i - 0.5) / bumps) * 2 * Math.PI;
      d += ` Q${n(rx * 1.22 * Math.cos(am))},${n(ry * 1.25 * Math.sin(am))} ${n(x)},${n(y)}`;
    }
  }
  s += `<path d="${d}Z" fill="#fff" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  s += `</g>`;
  if (tail) {
    const [tx, ty] = tail;
    for (let i = 0; i < 3; i++) {
      const u = 0.25 + i * 0.25;
      const x = lerp(cx, tx, u), y = lerp(cy + ry * 0.8 * sc, ty, u);
      s += `<circle cx="${n(x)}" cy="${n(y)}" r="${n((16 - i * 4) * sc)}" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    }
  }
  return s;
}
function drop(x, y, r, col = '#8fd3ff') {
  return `<path d="M${n(x)},${n(y - r * 1.7)} C${n(x + r)},${n(y - r * 0.4)} ${n(x + r)},${n(y + r)} ${n(x)},${n(y + r)} C${n(x - r)},${n(y + r)} ${n(x - r)},${n(y - r * 0.4)} ${n(x)},${n(y - r * 1.7)} Z" fill="${col}" stroke="${INK}" stroke-width="4"/>`;
}
function stamp(x, y, sc, label, col, ang) {
  return popG(x, y, sc, `<rect x="-230" y="-80" width="460" height="160" rx="24" fill="none" stroke="${col}" stroke-width="16"/>` + txt(0, 34, label, 104, col, { ls: 8 }), ang);
}
function check(x, y, sc, ok) {
  const inner = ok
    ? `<circle r="56" fill="#5cc96b" stroke="${INK}" stroke-width="8"/><path d="M-26,0 L-6,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<circle r="56" fill="#ff5a4e" stroke="${INK}" stroke-width="8"/><path d="M-20,-20 L20,20 M20,-20 L-20,20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`;
  return popG(x, y, sc, inner);
}
function camAt(keys, t) {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], k: keys[0][3] };
  for (let i = 1; i < keys.length; i++) {
    const [t1, x1, y1, k1] = keys[i];
    const [t0, x0, y0, k0] = keys[i - 1];
    if (t <= t1) {
      const u = eio(prog(t, t0, t1));
      return { x: lerp(x0, x1, u), y: lerp(y0, y1, u), k: Math.exp(lerp(Math.log(k0), Math.log(k1), u)) };
    }
  }
  const L = keys[keys.length - 1];
  return { x: L[1], y: L[2], k: L[3] };
}
function layer(cam, Z, content, blur = 0) {
  const camZ = 1000 - 1000 / cam.k;
  const d = Z - camZ;
  if (d < 300) return '';
  const k = 1000 / d;
  const tr = `translate(540 960) scale(${n(k * 1000) / 1000}) translate(${n(-cam.x)} ${n(-cam.y)})`;
  const inner = `<g transform="${tr}">${content}</g>`;
  if (blur > 0.05) return `<g filter="url(#blur${Math.round(blur * 10)})">${inner}</g>`;
  return inner;
}
const T = window.T;

const FLOOR = 1450;
function livingWall() {
  let s = `<rect x="-3000" y="-2000" width="9000" height="${FLOOR + 2000}" fill="#ffe2ad"/>`;
  for (let x = -2000; x < 4000; x += 120) s += `<rect x="${x}" y="-2000" width="50" height="${FLOOR + 2000}" fill="#ffd796" opacity="0.7"/>`;
  s += `<rect x="40" y="560" width="300" height="380" rx="10" fill="#9fdcff" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<circle cx="120" cy="650" r="34" fill="#fff6b0"/>`;
  s += `<path d="M60,880 Q130,800 210,860 Q260,820 320,860 L320,930 L60,930 Z" fill="#8cd16a"/>`;
  s += `<line x1="190" y1="560" x2="190" y2="940" stroke="${INK}" stroke-width="${OUT}"/><line x1="40" y1="750" x2="340" y2="750" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<rect x="20" y="935" width="340" height="26" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="880" y="640" width="230" height="180" rx="8" fill="#fff" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<rect x="898" y="658" width="194" height="144" fill="#bfe7ff"/><path d="M898,802 L960,720 L1010,770 L1040,740 L1092,802 Z" fill="#7cbf5a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<line x1="1240" y1="${FLOOR}" x2="1240" y2="1000" stroke="${INK}" stroke-width="12"/><path d="M1180,1000 L1300,1000 L1270,900 L1210,900 Z" fill="#ffd23f" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  s += `<rect x="-3000" y="${FLOOR - 40}" width="9000" height="40" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  return s;
}
function livingFloor() {
  let s = `<rect x="-3000" y="${FLOOR}" width="9000" height="3000" fill="#d39a62"/>`;
  s += `<line x1="-3000" y1="${FLOOR}" x2="6000" y2="${FLOOR}" stroke="${INK}" stroke-width="6"/>`;
  for (let y = FLOOR + 70; y < FLOOR + 900; y += 90) s += `<line x1="-3000" y1="${y}" x2="6000" y2="${y}" stroke="#b98149" stroke-width="6"/>`;
  s += `<ellipse cx="560" cy="${FLOOR + 40}" rx="330" ry="46" fill="#7fb8e6" stroke="${INK}" stroke-width="6"/>`;
  s += `<ellipse cx="560" cy="${FLOOR + 40}" rx="270" ry="32" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="14 12"/>`;
  return s;
}
function plant(x, y, sc) {
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-10,-120 C-60,-200 -120,-210 -140,-190 C-110,-180 -60,-150 -20,-110 Z" fill="#5aa13d" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M10,-120 C40,-230 110,-250 130,-230 C100,-210 60,-170 22,-112 Z" fill="#6cb24a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M0,-120 C-10,-240 20,-300 40,-310 C40,-270 30,-200 12,-118 Z" fill="#4b8f32" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-70,-130 L70,-130 L54,0 L-54,0 Z" fill="#e8834a" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>
    <rect x="-80" y="-150" width="160" height="34" rx="8" fill="#f09a63" stroke="${INK}" stroke-width="${OUT}"/></g>`;
}
const ICE = '#cdefff', ICE_D = '#8fd3ff', COLD = '#4fb3f0';
const ART = '#e8413a';
function label(x, y, sc, str, bg, fg = INK, size = 50) {
  return popG(x, y, sc, `<rect x="${-(str.length * size * 0.36 + 34)}" y="${-size * 0.95}" width="${str.length * size * 0.72 + 68}" height="${size * 1.65}" rx="18" fill="${bg}" stroke="${INK}" stroke-width="${OUT}"/>` + txt(0, size * 0.33, str, size, fg, { ls: 3 }));
}
function snowflake(x, y, r, ang, col = '#fff') {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)})"><path d="M${-r},0 L${r},0 M0,${-r} L0,${r} M${n(-r * 0.7)},${n(-r * 0.7)} L${n(r * 0.7)},${n(r * 0.7)} M${n(-r * 0.7)},${n(r * 0.7)} L${n(r * 0.7)},${n(-r * 0.7)}" stroke="${col}" stroke-width="${n(r * 0.22)}" stroke-linecap="round"/></g>`;
}
function thermometer(x, y, sc, level, labelTxt) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-34" y="-300" width="68" height="300" rx="34" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  s += `<circle cx="0" cy="20" r="56" fill="${CAP}" stroke="${INK}" stroke-width="8"/>`;
  s += `<rect x="-16" y="${n(-20 - 260 * level)}" width="32" height="${n(260 * level + 30)}" rx="12" fill="${CAP}"/>`;
  for (let i = 0; i < 6; i++) s += `<line x1="14" y1="${-60 - i * 40}" x2="34" y2="${-60 - i * 40}" stroke="${INK}" stroke-width="5"/>`;
  s += txt(0, 130, labelTxt, 60, INK);
  return s + `</g>`;
}


// ====================================================== (rest of the original lib.js pieces)
const FEATHER_C = '#ff6fae', FEATHER_D = '#d94a8c';
const CB = '#b98cf0', CB_D = '#8f62d1';
function spiralEye(cx, cy, r, t) {
  let d = '';
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const a = u * 2.4 * 2 * Math.PI + t * 9;
    d += (i ? 'L' : 'M') + n(cx + u * r * Math.cos(a)) + ',' + n(cy + u * r * Math.sin(a));
  }
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
}
function feather(x, y, ang, len = 100, flutter = 0) {
  const L = len;
  const f = flutter;
  const vane = `M${n(L * 0.18)},0 C${n(L * 0.35)},${n(-L * 0.24 + f)} ${n(L * 0.85)},${n(-L * 0.22 + f)} ${n(L * 1.02)},${n(f * 1.4)} C${n(L * 0.85)},${n(L * 0.2 + f)} ${n(L * 0.35)},${n(L * 0.22 + f)} ${n(L * 0.18)},0 Z`;
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)})">`;
  s += `<path d="${vane}" fill="${FEATHER_C}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  for (let i = 1; i <= 4; i++) {
    const px = L * (0.3 + i * 0.15), off = f * (0.3 + i * 0.2);
    s += `<path d="M${n(px)},${n(off * 0.5)} L${n(px + L * 0.08)},${n(-L * 0.13 + off)} M${n(px)},${n(off * 0.5)} L${n(px + L * 0.08)},${n(L * 0.13 + off)}" stroke="${FEATHER_D}" stroke-width="3.5" stroke-linecap="round"/>`;
  }
  s += `<path d="M0,0 Q${n(L * 0.5)},${n(f * 0.4)} ${n(L)},${n(f * 1.3)}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  s += `</g>`;
  return s;
}
function wiggles(x, y, t, amp, ang = 0) {
  if (amp <= 0.02) return '';
  let s = '';
  for (let i = 0; i < 3; i++) {
    const a = (ang - 50 + i * 50) * D2R;
    const r0 = 34 + 6 * Math.sin(t * 20 + i);
    const cx = x + r0 * Math.cos(a), cy = y + r0 * Math.sin(a);
    const L = 26 * amp;
    const ph = t * 30 + i * 2;
    let d = '';
    for (let k = 0; k <= 8; k++) {
      const u = k / 8;
      const px = cx + Math.cos(a) * L * u + Math.cos(a + Math.PI / 2) * 6 * amp * Math.sin(ph + u * 9);
      const py = cy + Math.sin(a) * L * u + Math.sin(a + Math.PI / 2) * 6 * amp * Math.sin(ph + u * 9);
      d += (k ? 'L' : 'M') + n(px) + ',' + n(py);
    }
    s += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return s;
}
function haBurst(cx, cy, t, t0, t1, every = 0.16, big = 1, seed = 1) {
  let s = '';
  const cols = ['#ffd23f', '#ff6fae', '#5cc9ff', '#7ee07a'];
  for (let i = 0; ; i++) {
    const ts = t0 + i * every;
    if (ts > t || ts > t1) break;
    const age = t - ts;
    if (age > 0.85) continue;
    const r = rng(seed * 100 + i);
    const side = i % 2 ? 1 : -1;
    const x = cx + side * (70 + r() * 110) + side * age * 60;
    const y = cy - 30 - r() * 90 - age * 170;
    const sc = clamp(pop(t, ts, 2.6, 8), 0, 1.3) * big * (0.75 + r() * 0.5) * (1 - prog(age, 0.6, 0.85));
    s += popG(x, y, sc, txt(0, 0, 'HA', 70, cols[i % 4], { stroke: INK, sw: 9 }), side * (8 + r() * 14));
  }
  return s;
}
function guyFace(o) {
  const lx = o.lookX || 0, ly = o.lookY || 0;
  const skin = o.skin || WHITE;
  const e1 = [-34 + lx, -306 + ly], e2 = [0 + lx, -306 + ly];
  let s = '';
  const ex = o.expr || 'curious';
  const eye = (x, y, big = 1) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(9 * big)}" ry="${n(13 * big)}" fill="${INK}"/><circle cx="${n(x + 3)}" cy="${n(y - 5)}" r="3.2" fill="#fff"/>`;
  const lid = (x, y) => `<path d="M${n(x - 12)},${n(y + 1)} L${n(x - 12)},${n(y - 16)} L${n(x + 12)},${n(y - 16)} L${n(x + 12)},${n(y + 1)} Z" fill="${skin}"/><line x1="${n(x - 12)}" y1="${n(y + 1)}" x2="${n(x + 12)}" y2="${n(y)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  const brow = (x, y, tilt, lift = 0) => `<path d="M${n(x - 13)},${n(y - 24 - lift + tilt)} Q${n(x)},${n(y - 32 - lift)} ${n(x + 13)},${n(y - 24 - lift - tilt)}" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>`;
  const mx = -17 + lx * 0.6, my = -262 + ly * 0.4;
  if (ex === 'cry') {
    for (const [x, y] of [e1, e2]) s += `<path d="M${n(x - 12)},${n(y - 4)} Q${n(x)},${n(y + 9)} ${n(x + 12)},${n(y - 4)}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    s += brow(e1[0], e1[1], 8, 10) + brow(e2[0], e2[1], -8, 10);
    const w = 20, h = 26 * (o.mouthOpen === undefined ? 1 : o.mouthOpen);
    s += `<path d="M${n(mx - w)},${n(my + 6)} Q${n(mx)},${n(my - 14)} ${n(mx + w)},${n(my + 6)} Q${n(mx + w - 4)},${n(my + 6 + h)} ${n(mx)},${n(my + 8 + h)} Q${n(mx - w + 4)},${n(my + 6 + h)} ${n(mx - w)},${n(my + 6)} Z" fill="${INK}"/>`;
    s += `<ellipse cx="${n(mx)}" cy="${n(my + 2 + h)}" rx="9" ry="${n(Math.max(2, h * 0.16))}" fill="${SKIN_PINK}"/>`;
    return s;
  }
  if (ex === 'laugh') {
    for (const [x, y] of [e1, e2]) s += `<path d="M${n(x - 11)},${n(y + 5)} Q${n(x)},${n(y - 12)} ${n(x + 11)},${n(y + 5)}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    s += brow(e1[0], e1[1], 5, 8) + brow(e2[0], e2[1], -5, 8);
    const w = 24, h = 34 * (o.mouthOpen === undefined ? 1 : o.mouthOpen);
    s += `<path d="M${n(mx - w)},${n(my - 8)} Q${n(mx)},${n(my - 12)} ${n(mx + w)},${n(my - 8)} Q${n(mx + w - 2)},${n(my - 8 + h)} ${n(mx)},${n(my - 6 + h)} Q${n(mx - w + 2)},${n(my - 8 + h)} ${n(mx - w)},${n(my - 8)} Z" fill="${INK}"/>`;
    s += `<ellipse cx="${n(mx + 2)}" cy="${n(my - 10 + h * 0.85)}" rx="${n(13)}" ry="${n(Math.max(2, h * 0.18))}" fill="${SKIN_PINK}"/>`;
    s += `<path d="M${n(mx - w + 6)},${n(my - 8)} L${n(mx + w - 6)},${n(my - 8)}" stroke="#fff" stroke-width="5"/>`;
    s += `<ellipse cx="${n(e1[0] - 8)}" cy="${n(e1[1] + 22)}" rx="11" ry="6" fill="#ffb3c2" opacity="0.8"/>`;
    s += tears(e1[0] - 6, e1[1] + 2, o.t || 0, -1, o.tears) + tears(e2[0] + 6, e2[1] + 2, (o.t || 0) + 0.21, 1, o.tears);
  } else if (ex === 'flat') {
    s += eye(e1[0], e1[1]) + eye(e2[0], e2[1]) + lid(e1[0], e1[1]) + lid(e2[0], e2[1]);
    s += brow(e1[0], e1[1], 0, -2) + brow(e2[0], e2[1], 0, -2);
    s += `<line x1="${n(mx - 13)}" y1="${n(my)}" x2="${n(mx + 13)}" y2="${n(my)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  } else if (ex === 'smug') {
    s += eye(e1[0], e1[1]) + eye(e2[0], e2[1]) + lid(e1[0], e1[1]) + lid(e2[0], e2[1]);
    s += brow(e1[0], e1[1], 2, 2) + brow(e2[0], e2[1], -6, 6);
    s += `<path d="M${n(mx - 14)},${n(my - 2)} Q${n(mx + 2)},${n(my + 10)} ${n(mx + 16)},${n(my - 7)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  } else if (ex === 'surprised') {
    s += eye(e1[0], e1[1], 1.3) + eye(e2[0], e2[1], 1.3);
    s += brow(e1[0], e1[1], 0, 12) + brow(e2[0], e2[1], 0, 12);
    s += `<ellipse cx="${n(mx)}" cy="${n(my + 2)}" rx="9" ry="13" fill="${INK}"/>`;
  } else {
    const big = ex === 'worried' ? 1.15 : 1;
    s += eye(e1[0], e1[1], big) + eye(e2[0], e2[1], big);
    if (ex === 'curious') {
      s += brow(e1[0], e1[1], 0, 6) + brow(e2[0], e2[1], 0, 6);
      s += `<ellipse cx="${n(mx)}" cy="${n(my)}" rx="7" ry="9" fill="${INK}"/>`;
    } else if (ex === 'determined') {
      s += brow(e1[0], e1[1], -5, -2) + brow(e2[0], e2[1], 5, -2);
      s += `<path d="M${n(mx - 14)},${n(my - 3)} Q${n(mx)},${n(my + 9)} ${n(mx + 14)},${n(my - 3)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    } else if (ex === 'confused') {
      s += brow(e1[0], e1[1], 0, 10) + brow(e2[0], e2[1], 4, -2);
      s += `<line x1="${n(mx - 12)}" y1="${n(my + 4)}" x2="${n(mx + 10)}" y2="${n(my - 3)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    } else {
      s += brow(e1[0], e1[1], 0, 2) + brow(e2[0], e2[1], 0, 2);
      s += `<path d="M${n(mx - 14)},${n(my - 3)} Q${n(mx)},${n(my + 10)} ${n(mx + 14)},${n(my - 3)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    }
  }
  return s;
}
function guyPt(gx, gy, o, lx, ly) {
  const [rx, ry] = rot(lx * (o.sx || 1), ly * (o.sy || 1), o.lean || 0);
  return [gx + rx, gy + ry + (o.hop || 0)];
}
const PIT = [50, -188];
function selfTickle(o, t, amp = 1) {
  o.armR = [96, -330 + 4 * Math.sin(t * 3)];
  o.bendR = -24;
  const ph = t * 2 * Math.PI * 5.5;
  const k = 6 * amp * Math.sin(ph);
  const ang = -38;
  const [dx, dy] = [Math.cos(ang * D2R), Math.sin(ang * D2R)];
  const len = 92;
  const hx = PIT[0] - dx * (len + 6) + dx * k, hy = PIT[1] - dy * (len + 6) + dy * k;
  o.armL = [hx, hy];
  o.bendL = 20;
  o.prop = feather(hx, hy, ang, len, 7 * amp * Math.sin(ph * 1.3));
  return o;
}
function laughPose(o, t, x, power = 1) {
  o.expr = 'laugh'; o.tears = x > 0.25; o.t = t;
  const s = Math.min(1, x / 0.25) * power;
  o.lean = 9 * s + 5 * s * Math.sin(2 * Math.PI * 5.2 * t);
  o.sy = 1 + 0.05 * s * Math.sin(2 * Math.PI * 10.4 * t);
  o.sx = 1 - 0.03 * s * Math.sin(2 * Math.PI * 10.4 * t);
  o.hop = -26 * s * Math.abs(Math.sin(2 * Math.PI * 2.6 * t));
  o.mouthOpen = 0.75 + 0.25 * Math.abs(Math.sin(2 * Math.PI * 5.2 * t));
  const j = 8 * Math.sin(2 * Math.PI * 10.4 * t);
  o.armL = [-42, -128 + j]; o.armR = [46, -124 - j];
  o.bendL = -22; o.bendR = 22;
  o.prop = '';
  return o;
}
function cerebellum(cx, cy, r, mood, t, o = {}) {
  if (r <= 0.5) return '';
  const c = uid('cb');
  let s = `<g transform="translate(${n(cx)} ${n(cy)}) rotate(${n(o.rot || 0)}) scale(${n(r / 100)})">`;
  s += `<defs><clipPath id="${c}"><ellipse rx="100" ry="70"/></clipPath></defs>`;
  s += `<ellipse rx="100" ry="70" fill="${CB}"/>`;
  s += `<g clip-path="url(#${c})"><path d="M-110,-38 Q0,-20 110,-38 M-110,-6 Q0,12 110,-6 M-110,32 Q0,50 110,32" fill="none" stroke="${CB_D}" stroke-width="9"/><ellipse cx="30" cy="40" rx="90" ry="40" fill="${CB_D}" opacity="0.35"/></g>`;
  s += `<ellipse rx="100" ry="70" fill="none" stroke="${INK}" stroke-width="9"/>`;
  const lx = (o.lookX || 0) * 10, ly = (o.lookY || 0) * 10;
  for (const ex of [-30, 30]) {
    const x = ex + lx, y = -8 + ly;
    if (mood === 'spiral') { s += spiralEye(x, y, 18, t + ex * 0.01).replace('stroke-width="4.5"', 'stroke-width="6"'); continue; }
    const big = mood === 'wide' ? 1.3 : 1;
    s += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(12 * big)}" ry="${n(17 * big)}" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    s += `<circle cx="${n(x + lx * 0.4)}" cy="${n(y + 3 + ly * 0.4)}" r="${n(7 * big)}" fill="${INK}"/>`;
    if (mood === 'smug') s += `<path d="M${n(x - 15)},${n(y - 2)} L${n(x - 15)},${n(y - 22)} L${n(x + 15)},${n(y - 22)} L${n(x + 15)},${n(y - 2)} Z" fill="${CB}"/><line x1="${n(x - 15)}" y1="${n(y - 2)}" x2="${n(x + 15)}" y2="${n(y - 3)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (mood === 'confused') s += `<path d="M-46,-38 Q-30,-48 -14,-40 M14,-46 Q30,-36 46,-44" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  if (mood === 'smug') s += `<path d="M-12,30 Q4,42 20,26" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  else if (mood === 'wide' || mood === 'spiral') s += `<ellipse cx="2" cy="34" rx="12" ry="14" fill="${INK}"/>`;
  else if (mood === 'confused') s += `<path d="M-14,34 q7,-8 14,0 q7,8 14,0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  else s += `<path d="M-14,28 Q2,38 18,28" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  s += `</g>`;
  return s;
}
function gauge(cx, cy, r, needle, sc, label = '') {
  if (sc <= 0.01) return '';
  const arc = (a0, a1, col) => {
    const p = (a) => [cx + r * Math.cos((a - 90) * D2R), cy + r * Math.sin((a - 90) * D2R)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `<path d="M${n(x0)},${n(y0)} A${r},${r} 0 0 1 ${n(x1)},${n(y1)}" fill="none" stroke="${col}" stroke-width="${n(r * 0.25)}"/>`;
  };
  let s = `<g transform="translate(${cx} ${cy}) scale(${n(sc)}) translate(${-cx} ${-cy})">`;
  s += `<path d="M${n(cx - r - r * 0.23)},${n(cy + r * 0.13)} A${n(r * 1.23)},${n(r * 1.23)} 0 0 1 ${n(cx + r + r * 0.23)},${n(cy + r * 0.13)} Z" fill="#fff" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  s += arc(-88, -30, '#5cc96b') + arc(-30, 30, '#ffd23f') + arc(30, 88, '#ff5a4e');
  const [nx, ny] = [cx + (r - 6) * Math.cos((needle - 90) * D2R), cy + (r - 6) * Math.sin((needle - 90) * D2R)];
  s += `<line x1="${cx}" y1="${cy}" x2="${n(nx)}" y2="${n(ny)}" stroke="${INK}" stroke-width="${n(r * 0.08)}" stroke-linecap="round"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${n(r * 0.12)}" fill="${CAP}" stroke="${INK}" stroke-width="6"/>`;
  if (label) s += txt(cx, cy - r * 1.4, label, n(r * 0.36), INK, { ls: 3 });
  s += `</g>`;
  return s;
}
function knob(cx, cy, r, v, sc) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(sc)})">`;
  s += `<rect x="${n(-r * 1.55)}" y="${n(-r * 1.75)}" width="${n(r * 3.1)}" height="${n(r * 3.35)}" rx="30" fill="#f4f1ea" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += txt(0, -r * 1.25, 'TICKLE', n(r * 0.42), INK, { ls: 4 });
  for (let i = 0; i <= 10; i++) {
    const a = (-135 + i * 27 - 90) * D2R;
    const r0 = r * 1.08, r1 = r * (i % 5 ? 1.2 : 1.3);
    s += `<line x1="${n(r0 * Math.cos(a))}" y1="${n(r0 * Math.sin(a))}" x2="${n(r1 * Math.cos(a))}" y2="${n(r1 * Math.sin(a))}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  }
  s += txt(-r * 1.05, r * 1.32, '0', n(r * 0.3), INK) + txt(r * 1.05, r * 1.32, 'MAX', n(r * 0.3), CAP);
  const a0 = -135, a1 = -135 + 270 * clamp(v);
  if (v > 0.01) {
    const p = (a) => [r * 0.88 * Math.cos((a - 90) * D2R), r * 0.88 * Math.sin((a - 90) * D2R)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    s += `<path d="M${n(x0)},${n(y0)} A${n(r * 0.88)},${n(r * 0.88)} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${n(x1)},${n(y1)}" fill="none" stroke="${FEATHER_C}" stroke-width="${n(r * 0.16)}" stroke-linecap="round"/>`;
  }
  s += `<circle r="${n(r * 0.72)}" fill="#cfd6df" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<circle r="${n(r * 0.55)}" fill="#e6ebf1"/>`;
  const a = (a1 - 90) * D2R;
  s += `<line x1="${n(r * 0.15 * Math.cos(a))}" y1="${n(r * 0.15 * Math.sin(a))}" x2="${n(r * 0.6 * Math.cos(a))}" y2="${n(r * 0.6 * Math.sin(a))}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
  return s + `</g>`;
}
function stopwatch(cx, cy, r, t, t0, sc) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(sc)})">`;
  s += `<rect x="-14" y="${n(-r - 30)}" width="28" height="26" rx="6" fill="#cfd6df" stroke="${INK}" stroke-width="6"/>`;
  s += `<circle r="${r}" fill="#fff" stroke="${INK}" stroke-width="${OUT + 2}"/>`;
  for (let i = 0; i < 12; i++) {
    const a = i * 30 * D2R;
    s += `<line x1="${n(r * 0.78 * Math.sin(a))}" y1="${n(-r * 0.78 * Math.cos(a))}" x2="${n(r * 0.9 * Math.sin(a))}" y2="${n(-r * 0.9 * Math.cos(a))}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  }
  const sweep = clamp((t - t0) / 1.4) * 72;
  const a0 = -90 * D2R, a1 = (sweep - 90) * D2R;
  if (sweep > 1) s += `<path d="M0,0 L${n(r * 0.7 * Math.cos(a0))},${n(r * 0.7 * Math.sin(a0))} A${n(r * 0.7)},${n(r * 0.7)} 0 0 1 ${n(r * 0.7 * Math.cos(a1))},${n(r * 0.7 * Math.sin(a1))} Z" fill="#ffd23f" opacity="0.8"/>`;
  s += `<line x1="0" y1="0" x2="${n(r * 0.72 * Math.cos(a1))}" y2="${n(r * 0.72 * Math.sin(a1))}" stroke="${CAP}" stroke-width="9" stroke-linecap="round"/>`;
  s += `<circle r="10" fill="${INK}"/>`;
  return s + `</g>`;
}

const RAISIN = '#6e3a52', RAISIN_D = '#4a2235';
const NERVE = '#ffd23f';
const WATER = '#8fd3ff', WATER_D = '#5fb8ec';
const FINGERS = [[-54, -34, 112], [-18, -42, 132], [18, -40, 124], [54, -30, 100]];
function fingerTip(i, sc = 1) { const [fx, fy, L] = FINGERS[i]; return [fx * sc, (fy - L) * sc]; }
function bigHand(x, y, sc, ang, o = {}) {
  const skin = o.skin || WHITE, shade = o.shade || SHADE;
  const wr = o.wr || 0, rz = o.raisin || 0;
  let outl = '', fill = '';
  const cap = (x1, y1, x2, y2, w) => {
    outl += `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round"/>`;
    fill += `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${skin}" stroke-width="${w}" stroke-linecap="round"/>`;
  };
  if (!o.noArm) cap(0, 60, 0, 620, 104);
  outl += `<rect x="-86" y="-50" width="172" height="150" rx="56" fill="${INK}" stroke="${INK}" stroke-width="14"/>`;
  fill += `<rect x="-86" y="-50" width="172" height="150" rx="56" fill="${skin}"/>`;
  fill += `<ellipse cx="44" cy="40" rx="30" ry="50" fill="${shade}"/>`;
  for (const [fx, fy, L] of FINGERS) cap(fx, fy, fx, fy - L, 34);
  const ta = -128 * D2R;
  cap(-70, 34, -70 + 84 * Math.cos(ta), 34 + 84 * Math.sin(ta), 38);
  let s = outl + fill;
  if (rz > 0.01) {
    for (const [fx, fy, L] of FINGERS) s += `<line x1="${fx}" y1="${n(fy - L)}" x2="${fx}" y2="${n(fy - L * 0.45)}" stroke="${RAISIN}" stroke-width="34" stroke-linecap="round" opacity="${n(rz)}"/>`;
    s += `<line x1="-70" y1="34" x2="${n(-70 + 84 * Math.cos(ta))}" y2="${n(34 + 84 * Math.sin(ta))}" stroke="${RAISIN}" stroke-width="38" stroke-linecap="round" opacity="${n(rz * 0.8)}"/>`;
  }
  if (wr > 0.01) {
    const col = rz > 0.5 ? RAISIN_D : '#b39aa2';
    FINGERS.forEach(([fx, fy, L], i) => {
      const k = 5;
      for (let j = 0; j < k; j++) {
        const yy = fy - L + 10 + j * (L * 0.62 / k);
        const sg = (i + j) % 2 ? 1 : -1;
        s += `<path d="M${fx - 13},${n(yy)} Q${fx},${n(yy + sg * 7)} ${fx + 13},${n(yy)}" fill="none" stroke="${col}" stroke-width="${n(4.5)}" stroke-linecap="round" opacity="${n(wr)}"/>`;
      }
    });
    for (let j = 0; j < 3; j++) {
      const u = 0.35 + j * 0.2;
      const px = -70 + 84 * u * Math.cos(ta), py = 34 + 84 * u * Math.sin(ta);
      s += `<path d="M${n(px - 12)},${n(py - 6)} Q${n(px)},${n(py + 4)} ${n(px + 10)},${n(py + 10)}" fill="none" stroke="${col}" stroke-width="4.5" stroke-linecap="round" opacity="${n(wr)}"/>`;
    }
  }
  if ((o.nerve || 0) > 0.01) {
    const nv = o.nerve;
    const cutY = 250;
    const branch = (fx, fy, L) => `M0,40 Q${n(fx * 0.6)},${n(fy + 10)} ${fx},${n(fy - 10)} L${fx},${n(fy - L + 22)}`;
    let paths = `M0,560 L0,40 ` + FINGERS.map(([fx, fy, L]) => branch(fx, fy, L)).join(' ') + ` M0,40 Q-40,40 -60,20 L${n(-70 + 70 * Math.cos(ta))},${n(34 + 70 * Math.sin(ta))}`;
    const col = o.cut ? '#b9bec6' : NERVE;
    s += `<path d="${paths}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" opacity="${n(nv)}"/>`;
    s += `<path d="${paths}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="${n(nv)}"/>`;
    if (o.cut) {
      s += `<path d="M0,560 L0,${cutY + 16}" fill="none" stroke="${NERVE}" stroke-width="7" stroke-linecap="round" opacity="${n(nv)}"/>`;
      s += `<rect x="-14" y="${cutY - 16}" width="28" height="30" fill="${skin}"/>`;
      s += `<path d="M-10,${cutY - 18} l6,6 l-6,6 M10,${cutY + 16} l-6,-6 l6,-6" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    }
    if (o.pulse !== undefined && !o.cut) {
      const u = o.pulse % 1;
      const py = lerp(560, -80, u);
      s += `<circle cx="0" cy="${n(Math.max(py, 40))}" r="11" fill="#fff6b0" stroke="${INK}" stroke-width="4" opacity="${n(nv)}"/>`;
    }
  }
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">${s}</g>`;
}
function raisin(x, y, sc, ang = 0) {
  return popG(x, y, sc, `<path d="M-40,-30 C-10,-55 35,-45 45,-10 C55,25 25,50 -10,45 C-45,40 -60,0 -40,-30 Z" fill="${RAISIN}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-28,-18 q14,-10 26,2 M-6,8 q16,-8 30,4 M-30,18 q10,8 22,4" fill="none" stroke="${RAISIN_D}" stroke-width="6" stroke-linecap="round"/>`, ang);
}
function duck(x, y, sc, t) {
  const b = 6 * Math.sin(t * 2.4);
  return `<g transform="translate(${n(x)} ${n(y + b)}) rotate(${n(4 * Math.sin(t * 2))}) scale(${sc})">
    <ellipse cx="0" cy="0" rx="62" ry="38" fill="#ffd23f" stroke="${INK}" stroke-width="7"/>
    <path d="M30,-10 Q60,-30 70,-6" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-30" cy="-46" r="32" fill="#ffd23f" stroke="${INK}" stroke-width="7"/>
    <path d="M-60,-46 L-86,-38 L-60,-32 Z" fill="#ff8a3d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="-40" cy="-54" r="6" fill="${INK}"/></g>`;
}
function pill(x, y, sc, label, col) {
  return popG(x, y, sc, `<rect x="-${label.length * 22 + 40}" y="-56" width="${label.length * 44 + 80}" height="96" rx="22" fill="${col}" stroke="${INK}" stroke-width="${OUT}"/>` + txt(0, 18, label, 58, '#fff', { ls: 4 }));
}
function doctor(o) {
  let s = guy(o);
  const extra = `<path d="M-62,-322 Q0,-352 62,-322" fill="none" stroke="${INK}" stroke-width="8"/>
    <circle cx="-30" cy="-358" r="26" fill="#cfe6ff" stroke="${INK}" stroke-width="7"/><circle cx="-36" cy="-364" r="8" fill="#fff"/>
    <path d="M-30,-210 Q-36,-150 -6,-140 Q24,-150 22,-210" fill="none" stroke="#57606b" stroke-width="8"/>
    <circle cx="-6" cy="-138" r="13" fill="#b9bec6" stroke="${INK}" stroke-width="5"/>`;
  return s.replace(/<\/g>$/, extra + '</g>');
}
function magnifier(x, y, sc, ang) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">
    <line x1="0" y1="0" x2="0" y2="150" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><line x1="0" y1="10" x2="0" y2="150" stroke="#c08a52" stroke-width="20" stroke-linecap="round"/>
    <circle cx="0" cy="-70" r="72" fill="#dff3ff" fill-opacity="0.45" stroke="${INK}" stroke-width="16"/><circle cx="0" cy="-70" r="72" fill="none" stroke="#b9bec6" stroke-width="7"/>
    <path d="M-30,-110 Q-46,-84 -40,-60" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`;
}
function labWall() {
  let s = `<rect x="-3000" y="-2000" width="9000" height="${FLOOR + 2000}" fill="#e3f4f1"/>`;
  for (let x = -2000; x < 4000; x += 110) s += `<line x1="${x}" y1="-2000" x2="${x}" y2="${FLOOR}" stroke="#c6e4de" stroke-width="5"/>`;
  for (let y = -1980; y < FLOOR; y += 110) s += `<line x1="-3000" y1="${y}" x2="6000" y2="${y}" stroke="#c6e4de" stroke-width="5"/>`;
  s += `<rect x="-400" y="1120" width="2000" height="34" fill="#9aa8b8" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<rect x="-400" y="1154" width="2000" height="${FLOOR - 1154}" fill="#b8c4d2" stroke="${INK}" stroke-width="${OUT}"/>`;
  const flask = (x, col, h) => `<path d="M${x - 14},${1120 - h} L${x - 14},${1120 - h * 0.55} L${x - 46},1120 L${x + 46},1120 L${x + 14},${1120 - h * 0.55} L${x + 14},${1120 - h} Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${x - 36},1108 L${x - 22},${1120 - h * 0.32} L${x + 22},${1120 - h * 0.32} L${x + 36},1108 Z" fill="${col}"/>`;
  s += flask(70, '#7ee07a', 130) + flask(160, '#ff6fae', 100) + flask(980, '#5cc9ff', 140);
  s += `<rect x="560" y="440" width="300" height="110" rx="16" fill="#203154" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += txt(710, 513, 'TICKLE LAB', 46, '#e9f1ff', { ls: 3 });
  return s;
}
function labFloor() {
  return `<rect x="-3000" y="${FLOOR}" width="9000" height="3000" fill="#a9b8c8"/><line x1="-3000" y1="${FLOOR}" x2="6000" y2="${FLOOR}" stroke="${INK}" stroke-width="6"/>`;
}
const TUB_TOP = 1310, TUB_L = 120, TUB_R = 1000;
function bathWall() {
  let s = `<rect x="-3000" y="-2000" width="9000" height="5000" fill="#d6eefa"/>`;
  for (let x = -2000; x < 4000; x += 100) s += `<line x1="${x}" y1="-2000" x2="${x}" y2="1500" stroke="#fff" stroke-width="6"/>`;
  for (let y = -1980; y < 1500; y += 100) s += `<line x1="-3000" y1="${y}" x2="6000" y2="${y}" stroke="#fff" stroke-width="6"/>`;
  s += `<rect x="160" y="520" width="260" height="320" rx="130" fill="#eaf7ff" stroke="${INK}" stroke-width="${OUT}"/><path d="M220,620 L280,560 M230,690 L330,590" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`;
  s += `<rect x="700" y="560" width="220" height="16" rx="8" fill="#b9bec6" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M720,570 L900,570 L890,860 L730,860 Z" fill="#ff8fa3" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/><path d="M730,800 L890,800" stroke="#fff" stroke-width="10"/>`;
  s += `<rect x="-3000" y="1500" width="9000" height="2000" fill="#9fc6dd"/><line x1="-3000" y1="1500" x2="6000" y2="1500" stroke="${INK}" stroke-width="6"/>`;
  return s;
}
function tubBack() {
  return `<path d="M${TUB_L},${TUB_TOP} L${TUB_R},${TUB_TOP} L${TUB_R - 10},${TUB_TOP - 30} L${TUB_L + 10},${TUB_TOP - 30} Z" fill="#f4f6f9" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>
    <rect x="${TUB_R - 90}" y="${TUB_TOP - 150}" width="26" height="120" rx="8" fill="#b9bec6" stroke="${INK}" stroke-width="6"/>
    <path d="M${TUB_R - 77},${TUB_TOP - 150} q0,-50 -60,-50 l-20,0" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${TUB_R - 77},${TUB_TOP - 150} q0,-50 -60,-50 l-20,0" fill="none" stroke="#c9ced6" stroke-width="10" stroke-linecap="round"/>`;
}
function tubFront(t) {
  let s = `<ellipse cx="560" cy="${TUB_TOP + 2}" rx="430" ry="26" fill="${WATER}" opacity="0.9"/>`;
  const r = rng(5);
  for (let i = 0; i < 26; i++) {
    const bx = TUB_L + 40 + r() * (TUB_R - TUB_L - 80), by = TUB_TOP - 6 - r() * 26;
    const rr = 16 + r() * 22 + 2 * Math.sin(t * 3 + i);
    s += `<circle cx="${n(bx)}" cy="${n(by)}" r="${n(rr)}" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  }
  s += `<path d="M${TUB_L},${TUB_TOP} L${TUB_R},${TUB_TOP} Q${TUB_R + 10},${TUB_TOP + 220} ${TUB_R - 120},${TUB_TOP + 230} L${TUB_L + 120},${TUB_TOP + 230} Q${TUB_L - 10},${TUB_TOP + 220} ${TUB_L},${TUB_TOP} Z" fill="#fff" stroke="${INK}" stroke-width="${OUT + 1}" stroke-linejoin="round"/>`;
  s += `<path d="M${TUB_L + 60},${TUB_TOP + 60} Q${TUB_L + 70},${TUB_TOP + 160} ${TUB_L + 160},${TUB_TOP + 190}" fill="none" stroke="${SHADE}" stroke-width="14" stroke-linecap="round"/>`;
  s += `<rect x="${TUB_L - 16}" y="${TUB_TOP - 14}" width="${TUB_R - TUB_L + 32}" height="28" rx="14" fill="#fff" stroke="${INK}" stroke-width="${OUT}"/>`;
  for (const fx of [TUB_L + 150, TUB_R - 150]) s += `<path d="M${fx - 30},${TUB_TOP + 226} L${fx + 30},${TUB_TOP + 226} L${fx + 16},${TUB_TOP + 270} L${fx - 16},${TUB_TOP + 270} Z" fill="#ffd23f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  return s;
}
const KFLOOR = 1450, COUNTER = 1330;
function kitchenWall() {
  let s = `<rect x="-3000" y="-2000" width="9000" height="5000" fill="#fff1d6"/>`;
  s += `<rect x="-3000" y="${COUNTER - 330}" width="9000" height="330" fill="#d8efe6"/>`;
  for (let x = -2000; x < 4000; x += 80) s += `<line x1="${x}" y1="${COUNTER - 330}" x2="${x}" y2="${COUNTER}" stroke="#fff" stroke-width="5"/>`;
  for (let y = COUNTER - 330; y < COUNTER; y += 80) s += `<line x1="-3000" y1="${y}" x2="6000" y2="${y}" stroke="#fff" stroke-width="5"/>`;
  s += `<rect x="-200" y="420" width="1500" height="360" fill="#f7c873" stroke="${INK}" stroke-width="${OUT}"/>`;
  for (let x = -200; x < 1300; x += 300) s += `<rect x="${x + 20}" y="440" width="260" height="320" rx="14" fill="#fbd68f" stroke="${INK}" stroke-width="5"/><circle cx="${x + 250}" cy="610" r="10" fill="${INK}"/>`;
  s += `<line x1="900" y1="780" x2="900" y2="830" stroke="${INK}" stroke-width="6"/><circle cx="900" cy="900" r="70" fill="#57606b" stroke="${INK}" stroke-width="${OUT}"/><circle cx="900" cy="900" r="50" fill="#6c7682"/>`;
  return s;
}
function counterFront() {
  let s = `<rect x="-3000" y="${COUNTER}" width="9000" height="40" fill="#e6e1d6" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<rect x="-3000" y="${COUNTER + 40}" width="9000" height="800" fill="#7fb8e6" stroke="${INK}" stroke-width="${OUT}"/>`;
  for (let x = -2000; x < 4000; x += 300) s += `<rect x="${x + 20}" y="${COUNTER + 70}" width="260" height="500" rx="14" fill="#8fc4ee" stroke="${INK}" stroke-width="5"/><rect x="${x + 110}" y="${COUNTER + 100}" width="80" height="14" rx="7" fill="${INK}"/>`;
  return s;
}
function ik(sx, sy, tx, ty, l1, l2, flip = 1) {
  const dx = tx - sx, dy = ty - sy;
  let d = Math.hypot(dx, dy);
  d = Math.min(d, l1 + l2 - 1);
  const a = Math.atan2(dy, dx);
  const c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
  const a1 = a - flip * Math.acos(c);
  const ex = sx + l1 * Math.cos(a1), ey = sy + l1 * Math.sin(a1);
  const ex2 = sx + dx / Math.hypot(dx, dy) * d, ey2 = sy + dy / Math.hypot(dx, dy) * d;
  return { e: [ex, ey], h: [ex2, ey2] };
}
function robot(o, t) {
  let s = '';
  const blink = Math.sin(t * 2 * Math.PI * 1.2) > 0.6;
  s += `<line x1="0" y1="-300" x2="0" y2="-360" stroke="${INK}" stroke-width="8"/>`;
  s += `<circle cx="0" cy="-370" r="16" fill="${blink ? '#ffd23f' : CAP}" stroke="${INK}" stroke-width="6"/>`;
  s += `<ellipse cx="-50" cy="-26" rx="34" ry="26" fill="#57606b" stroke="${INK}" stroke-width="6"/><ellipse cx="50" cy="-26" rx="34" ry="26" fill="#57606b" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-90" y="-300" width="180" height="250" rx="30" fill="#cfd6df" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<rect x="-90" y="-120" width="180" height="70" rx="0" fill="#b7c0cb" opacity="0.6"/>`;
  s += `<rect x="-66" y="-276" width="132" height="96" rx="16" fill="#203154" stroke="${INK}" stroke-width="6"/>`;
  const face = o.face || 'calm';
  for (const ex of [-28, 28]) {
    if (face === 'busy') s += `<rect x="${ex - 14}" y="-236" width="28" height="8" rx="4" fill="#5cf2ff"/>`;
    else s += `<ellipse cx="${ex}" cy="-232" rx="11" ry="${face === 'wide' ? 17 : 14}" fill="#5cf2ff"/>`;
  }
  s += `<path d="M-20,-204 Q0,-${face === 'happy' ? 190 : 200} 20,-204" fill="none" stroke="#5cf2ff" stroke-width="6" stroke-linecap="round"/>`;
  s += `<circle cx="-40" cy="-90" r="10" fill="${CAP}" stroke="${INK}" stroke-width="4"/><circle cx="-8" cy="-90" r="10" fill="#ffd23f" stroke="${INK}" stroke-width="4"/>`;
  const sh = [80, -200];
  const { e, h } = ik(sh[0], sh[1], o.target[0], o.target[1], 175, 165, -1);
  const seg = (a, b) => `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="#aeb8c4" stroke-width="20" stroke-linecap="round"/>`;
  s += seg(sh, e) + seg(e, h);
  s += `<circle cx="${sh[0]}" cy="${sh[1]}" r="20" fill="#8b96a3" stroke="${INK}" stroke-width="6"/><circle cx="${n(e[0])}" cy="${n(e[1])}" r="18" fill="#8b96a3" stroke="${INK}" stroke-width="6"/>`;
  const fa = o.featherAng;
  s += feather(h[0], h[1], fa, 100, o.flutter || 0);
  s += `<circle cx="${n(h[0])}" cy="${n(h[1])}" r="20" fill="#8b96a3" stroke="${INK}" stroke-width="6"/>`;
  return `<g transform="scale(${n(o.sx || 1)} ${n(o.sy || 1)})">${s}</g>`;
}
function spongeFinger(x, y, sc, puff, t, wr = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc * (1 + 0.12 * puff))} ${n(sc * (1 + 0.05 * puff))})">`;
  s += `<rect x="-80" y="-200" width="160" height="380" rx="80" fill="#ffe27a" stroke="${INK}" stroke-width="9"/>`;
  s += `<path d="M-50,-170 Q-20,-200 20,-185" fill="none" stroke="#fff6c8" stroke-width="12" stroke-linecap="round"/>`;
  const r = rng(11);
  for (let i = 0; i < 14; i++) {
    const hx = -55 + r() * 110, hy = -160 + r() * 310, rr = 7 + r() * 9;
    s += `<ellipse cx="${n(hx)}" cy="${n(hy)}" rx="${n(rr)}" ry="${n(rr * 0.8)}" fill="#e3b941"/>`;
  }
  s += `<path d="M-80,60 L80,60" stroke="${INK}" stroke-width="5" opacity="0.4"/>`;
  s += `<rect x="-60" y="-210" width="120" height="70" rx="30" fill="#ffffff" stroke="${INK}" stroke-width="6" opacity="0.9"/>`;
  s += `</g>`;
  return s;
}
function scissors(x, y, sc, open) {
  const a = 8 + 26 * open;
  const blade = (sg) => `<g transform="rotate(${n(sg * a)})"><path d="M0,0 L-150,${sg * -6} L-150,${sg * 8} Z" fill="#cfd6df" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="54" cy="${sg * 24}" r="28" fill="none" stroke="${INK}" stroke-width="18"/><circle cx="54" cy="${sg * 24}" r="28" fill="none" stroke="${CAP}" stroke-width="9"/><line x1="0" y1="0" x2="34" y2="${sg * 16}" stroke="${CAP}" stroke-width="16" stroke-linecap="round"/></g>`;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">${blade(1)}${blade(-1)}<circle r="9" fill="${INK}"/></g>`;
}
function tire(cx, cy, r, ang, treads) {
  let s = `<g transform="translate(${n(cx)} ${n(cy)}) rotate(${n(ang)})">`;
  s += `<circle r="${r}" fill="#2e2e35" stroke="${INK}" stroke-width="${OUT}"/>`;
  if (treads) {
    for (let i = 0; i < 18; i++) {
      const a = i * 20;
      s += `<g transform="rotate(${a})"><path d="M${r - 34},-10 L${r + 2},-16 L${r + 2},4 L${r - 34},10 Z" fill="#1c1c1e" stroke="#57606b" stroke-width="3"/></g>`;
      s += `<g transform="rotate(${a + 10})"><path d="M${r - 30},-4 L${r - 4},-6 L${r - 4},6 L${r - 30},4 Z" fill="#57606b"/></g>`;
    }
  } else {
    s += `<circle r="${r - 16}" fill="none" stroke="#3d3d46" stroke-width="10"/>`;
  }
  s += `<circle r="${n(r * 0.55)}" fill="#b9bec6" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 5; i++) { const a = (i * 72) * D2R; s += `<circle cx="${n(r * 0.3 * Math.cos(a))}" cy="${n(r * 0.3 * Math.sin(a))}" r="9" fill="#57606b"/>`; }
  s += `<circle r="18" fill="#8b96a3" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
const BONE = '#f4ead2', BONE_D = '#d9caa6', FLUID = 'rgba(120,200,255,0.45)';
function crackText(x, y, t, t0, size = 1, word = 'CRACK!') {
  const sc = clamp(pop(t, t0, 2.6, 8), 0, 1.25) * (1 - prog(t, t0 + 0.5, t0 + 0.7)) * size;
  return popG(x, y - 40 * prog(t, t0, t0 + 0.7), sc, txt(0, 0, word, 72, '#ffd23f', { stroke: INK, sw: 10 }), -8);
}
function hazard(x, y, sc, label) {
  return popG(x, y, sc, `<path d="M0,-150 L140,90 L-140,90 Z" fill="#ffd23f" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` +
    txt(0, 50, '!', 150, INK) + `<rect x="-230" y="110" width="460" height="92" rx="20" fill="${CAP}" stroke="${INK}" stroke-width="${OUT}"/>` + txt(0, 174, label, 56, '#fff', { ls: 3 }));
}
function handKnot(x, y, sc, skin = WHITE) {
  let s = '';
  const pts = [[-26, -20], [-8, -26], [10, -24], [28, -16], [-20, 8], [0, 12], [20, 10]];
  for (const [px, py] of pts) s += `<circle cx="${px}" cy="${py}" r="17" fill="${INK}"/>`;
  for (const [px, py] of pts) s += `<circle cx="${px}" cy="${py}" r="11.5" fill="${skin}"/>`;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">${s}</g>`;
}
function joint(cx, cy, sc, gap, o = {}) {
  const style = o.style || 'xray';
  const boneF = style === 'mri' ? '#c9ced6' : BONE, boneS = style === 'mri' ? '#8b96a3' : BONE_D;
  const fluidF = style === 'mri' ? '#3a4458' : FLUID;
  let s = `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(sc)})">`;
  const half = gap / 2;
  s += `<ellipse cx="0" cy="0" rx="${n(150 + half)}" ry="190" fill="${fluidF}" stroke="${style === 'mri' ? '#8b96a3' : '#9fdcff'}" stroke-width="6" stroke-dasharray="${style === 'diagram' ? '0' : '14 10'}"/>`;
  const bone = (sg) => {
    const x0 = sg * half;
    const x1 = sg * (half + 560);
    const head = `<ellipse cx="${n(x0 + sg * 66)}" cy="0" rx="62" ry="118" fill="${boneF}" stroke="${INK}" stroke-width="9"/>`;
    const shaft = `<rect x="${n(Math.min(x0 + sg * 60, x1))}" y="-80" width="${n(Math.abs(x1 - (x0 + sg * 60)))}" height="160" fill="${boneF}" stroke="${INK}" stroke-width="9"/>`;
    const shade = `<rect x="${n(Math.min(x0 + sg * 80, x1))}" y="30" width="${n(Math.abs(x1 - (x0 + sg * 80)))}" height="40" fill="${boneS}" opacity="0.6"/>`;
    return shaft + shade + head + `<ellipse cx="${n(x0 + sg * 70)}" cy="0" rx="50" ry="104" fill="${boneF}"/>`;
  };
  s += bone(-1) + bone(1);
  s += `<path d="M${n(-half - 4)},-100 Q${n(-half + 12)},0 ${n(-half - 4)},100" fill="none" stroke="#b8e2ff" stroke-width="10" stroke-linecap="round"/>`;
  s += `<path d="M${n(half + 4)},-100 Q${n(half - 12)},0 ${n(half + 4)},100" fill="none" stroke="#b8e2ff" stroke-width="10" stroke-linecap="round"/>`;
  if ((o.bubble || 0) > 0.5) {
    const r = o.bubble;
    s += `<circle cx="0" cy="0" r="${n(r)}" fill="${style === 'mri' ? '#0d111a' : 'rgba(255,255,255,0.75)'}" stroke="${style === 'mri' ? '#e9f1ff' : INK}" stroke-width="6"/>`;
    if (style !== 'mri') s += `<path d="M${n(-r * 0.5)},${n(-r * 0.3)} Q${n(-r * 0.3)},${n(-r * 0.6)} ${n(0)},${n(-r * 0.6)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
function xrayBg() {
  let s = `<rect width="${W}" height="${H}" fill="#16233f"/>`;
  for (let x = 0; x <= W; x += 90) s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#1e3156" stroke-width="3"/>`;
  for (let y = 0; y <= H; y += 90) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#1e3156" stroke-width="3"/>`;
  return s;
}
function soda(x, y, sc, open, t) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-60,0 L-60,-200 Q-60,-250 -24,-280 L-24,-330 L24,-330 L24,-280 Q60,-250 60,-200 L60,0 Q60,20 40,20 L-40,20 Q-60,20 -60,0 Z" fill="#7ee07a" fill-opacity="0.85" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<rect x="-60" y="-170" width="120" height="70" fill="#fff" stroke="${INK}" stroke-width="6"/>` + txt(0, -122, 'FIZZ', 34, CAP);
  const cu = clamp(open);
  s += `<rect x="-30" y="${n(-360 - 260 * cu)}" width="60" height="34" rx="8" fill="${CAP}" stroke="${INK}" stroke-width="6" transform="rotate(${n(200 * cu)} 0 ${n(-343 - 260 * cu)})"/>`;
  if (open > 0.05) {
    const r = rng(9);
    for (let i = 0; i < 14; i++) {
      const ph = ((t * 1.3 + r()) % 1);
      const bx = -40 + r() * 80 + 10 * Math.sin(t * 6 + i), by = -20 - ph * 380;
      s += `<circle cx="${n(bx)}" cy="${n(by)}" r="${n(6 + 6 * r())}" fill="#fff" stroke="${INK}" stroke-width="3" opacity="${n(1 - ph * 0.6)}"/>`;
    }
  }
  return s + `</g>`;
}
const ON_SKIN = '#d9a066', ON_SKIN_D = '#b97d45', ON_FLESH = '#f6efe0', ON_RING = '#e6d9bd';
const GAS = '#9be15d', GAS_D = '#6fbf3a';
function onion(x, y, sc, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(o.rot || 0)}) scale(${n(sc * (o.sx || 1))} ${n(sc * (o.sy || 1))})">`;
  const body = 'M0,-250 C20,-200 130,-190 140,-100 C150,-20 80,0 0,0 C-80,0 -150,-20 -140,-100 C-130,-190 -20,-200 0,-250 Z';
  s += `<path d="${body}" fill="${ON_SKIN}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  s += `<path d="M-60,-190 C-100,-140 -100,-60 -50,-12 M60,-190 C100,-140 100,-60 50,-12 M0,-232 C-14,-150 -14,-60 0,-4" fill="none" stroke="${ON_SKIN_D}" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M90,-170 C120,-140 130,-90 118,-50" fill="none" stroke="#f0c48c" stroke-width="12" stroke-linecap="round"/>`;
  s += `<path d="M0,-250 C-6,-290 8,-310 22,-320 M0,-250 C10,-285 -6,-300 -20,-308" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<path d="M-30,0 l-8,18 M-10,0 l-2,20 M10,0 l3,20 M30,0 l8,16" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  const f = o.face;
  if (f) {
    const ey = -110;
    if (f === 'evil') {
      for (const ex of [-42, 42]) s += `<ellipse cx="${ex}" cy="${ey}" rx="15" ry="19" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${ex + (o.look || 0) * 6}" cy="${ey + 4}" r="8" fill="${INK}"/>`;
      s += `<path d="M-66,-146 L-20,-128 M66,-146 L20,-128" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
      s += `<path d="M-40,-60 Q0,-30 46,-70" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M30,-62 L36,-48 L42,-66" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    } else if (f === 'cold') {
      for (const ex of [-42, 42]) s += `<path d="M${ex - 14},${ey} L${ex + 2},${ey + 8} L${ex - 14},${ey + 16}" transform="scale(${ex < 0 ? 1 : -1} 1) translate(${ex < 0 ? 0 : -2 * ex} 0)" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<path d="M-30,-60 l10,-8 l10,8 l10,-8 l10,8 l10,-8 l10,8" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<path d="M-120,-40 Q0,0 120,-40 L118,-10 Q0,30 -118,-10 Z" fill="${CAP}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M60,-20 L80,60 L50,62 L40,-10 Z" fill="${CAP}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    } else {
      for (const ex of [-42, 42]) s += `<ellipse cx="${ex}" cy="${ey}" rx="12" ry="16" fill="${INK}"/><circle cx="${ex + 4}" cy="${ey - 5}" r="4" fill="#fff"/>`;
      s += `<path d="M-30,-66 Q0,-44 30,-66" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    }
  }
  return s + `</g>`;
}
function onionHalf(x, y, sc) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-140,0 A140,140 0 0 1 140,0 Z" fill="${ON_FLESH}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  for (let r = 110; r > 10; r -= 30) s += `<path d="M${-r},0 A${r},${r} 0 0 1 ${r},0" fill="none" stroke="${ON_RING}" stroke-width="7"/>`;
  s += `<path d="M-140,0 A140,140 0 0 1 140,0" fill="none" stroke="${ON_SKIN}" stroke-width="12"/>`;
  return s + `</g>`;
}
function knife(x, y, sc, ang) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">
    <rect x="-26" y="-130" width="52" height="130" rx="18" fill="#3d3d46" stroke="${INK}" stroke-width="7"/>
    <circle cx="0" cy="-90" r="6" fill="#c9ced6"/><circle cx="0" cy="-40" r="6" fill="#c9ced6"/>
    <path d="M-30,0 L30,0 L30,260 Q10,300 -30,320 Z" fill="#e3e9f1" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-16,30 L-16,250" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/></g>`;
}
function bigEye(x, y, sc, open, lookX = 0, red = 0) {
  const c = uid('eye');
  const h = 110 * clamp(open, 0.04, 1);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<defs><clipPath id="${c}"><path d="M-200,0 Q0,${n(-h * 1.6)} 200,0 Q0,${n(h * 1.6)} -200,0 Z"/></clipPath></defs>`;
  s += `<path d="M-200,0 Q0,${n(-h * 1.6)} 200,0 Q0,${n(h * 1.6)} -200,0 Z" fill="#fff"/>`;
  s += `<g clip-path="url(#${c})">`;
  if (red > 0.01) s += `<path d="M-180,10 l40,-10 l20,14 M170,-6 l-40,8 l-16,-16 M-150,-30 l30,6 M150,30 l-34,-8" fill="none" stroke="#ff5a4e" stroke-width="6" stroke-linecap="round" opacity="${n(red)}"/>`;
  s += `<circle cx="${n(lookX * 40)}" cy="0" r="78" fill="#7a5230"/><circle cx="${n(lookX * 40)}" cy="0" r="78" fill="none" stroke="#5a3a1e" stroke-width="10"/>`;
  s += `<circle cx="${n(lookX * 40)}" cy="0" r="36" fill="${INK}"/><circle cx="${n(lookX * 40 + 24)}" cy="-26" r="14" fill="#fff"/>`;
  s += `</g>`;
  s += `<path d="M-200,0 Q0,${n(-h * 1.6)} 200,0 Q0,${n(h * 1.6)} -200,0 Z" fill="none" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>`;
  for (let i = 0; i < 5; i++) {
    const u = 0.2 + i * 0.15;
    const px = lerp(-200, 200, u), py = -2 * u * (1 - u) * h * 1.6;
    s += `<line x1="${n(px)}" y1="${n(py)}" x2="${n(px + (u - 0.5) * 40)}" y2="${n(py - 34)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
function gasCloud(x, y, sc, t, face = true) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  const blobs = [[-70, 10, 70], [0, -30, 85], [70, 10, 68], [-30, 40, 60], [40, 40, 62]];
  for (const [bx, by, r] of blobs) s += `<circle cx="${bx + 4 * Math.sin(t * 3 + bx)}" cy="${by + 4 * Math.cos(t * 2.5 + by)}" r="${r + 7}" fill="${INK}"/>`;
  for (const [bx, by, r] of blobs) s += `<circle cx="${bx + 4 * Math.sin(t * 3 + bx)}" cy="${by + 4 * Math.cos(t * 2.5 + by)}" r="${r}" fill="${GAS}"/>`;
  s += `<circle cx="-40" cy="-50" r="26" fill="#c9f59a"/>`;
  if (face) {
    s += `<path d="M-46,-6 L-18,6 M46,-6 L18,6" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
    s += `<ellipse cx="-30" cy="18" rx="9" ry="12" fill="${INK}"/><ellipse cx="30" cy="18" rx="9" ry="12" fill="${INK}"/>`;
    s += `<path d="M-28,56 Q0,76 30,52" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
function wisp(x, y, t, t0, amp = 1, n0 = 3) {
  let s = '';
  for (let i = 0; i < n0; i++) {
    const ph = ((t - t0) * 0.6 + i / n0) % 1;
    if (t < t0) break;
    const px = x + (i - 1) * 40 * amp + 30 * Math.sin(ph * 6 + i), py = y - ph * 300 * amp;
    const op = Math.sin(Math.PI * ph);
    let d = '';
    for (let k = 0; k <= 10; k++) { const u = k / 10; d += (k ? 'L' : 'M') + n(px + 14 * amp * Math.sin(u * 7 + t * 4 + i)) + ',' + n(py - u * 90 * amp); }
    s += `<path d="${d}" fill="none" stroke="${GAS_D}" stroke-width="${n(14 * amp)}" stroke-linecap="round" opacity="${n(op)}"/>`;
  }
  return s;
}
function tearStreams(ex, ey, t, amp, side) {
  if (amp <= 0.02) return '';
  let s = '';
  for (let i = 0; i < 9; i++) {
    const ph = ((t * 2.6 + i / 9) % 1);
    const x = ex + side * (10 + 170 * ph * amp), y = ey - 30 * amp * ph + 260 * ph * ph * amp;
    s += drop(x, y, 9 * amp * (1 - ph * 0.3));
  }
  return s;
}
function chemBlob(x, y, sc, col, name, mood, t) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-70,10 C-80,-50 -30,-80 0,-78 C40,-80 80,-50 72,8 C80,60 30,78 0,76 C-40,78 -80,58 -70,10 Z" fill="${col}" stroke="${INK}" stroke-width="8"/>`;
  if (mood === 'angry') {
    s += `<path d="M-40,-30 L-12,-18 M40,-30 L12,-18" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    s += `<circle cx="-24" cy="-2" r="9" fill="${INK}"/><circle cx="24" cy="-2" r="9" fill="${INK}"/><path d="M-20,34 Q0,24 20,34" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  } else {
    s += `<path d="M-34,-6 Q-24,-18 -12,-6 M12,-6 Q24,-18 34,-6" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-26,22 Q0,48 26,22" fill="${INK}"/>`;
  }
  s += txt(0, 110, name, 40, INK, { ls: 2 });
  return s + `</g>`;
}
const FISH = '#ff8a2a', FISH_D = '#e0631a', FISH_L = '#ffb46a';
const AQUA = '#9fe0f5', AQUA_D = '#6cc6e6';
function goldfish(x, y, sc, o = {}) {
  const dir = o.dir || 1;
  const t = o.t || 0;
  const tw = 12 * Math.sin(t * 9 + (o.tail || 0));
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc * dir)} ${n(sc)}) rotate(${n(o.rot || 0)})">`;
  s += `<g transform="translate(-90 0) rotate(${n(tw)})"><path d="M0,0 C-40,-70 -110,-90 -120,-60 C-100,-20 -100,20 -120,60 C-110,90 -40,70 0,0 Z" fill="${FISH_L}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-20,0 L-95,-45 M-20,0 L-100,0 M-20,0 L-95,45" stroke="${FISH}" stroke-width="5" stroke-linecap="round"/></g>`;
  s += `<path d="M-50,-62 C-30,-110 30,-110 40,-66 Z" fill="${FISH_L}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-20,60 C-10,95 30,95 30,62 Z" fill="${FISH_L}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<ellipse cx="0" cy="0" rx="110" ry="74" fill="${FISH}" stroke="${INK}" stroke-width="8"/>`;
  s += `<ellipse cx="-10" cy="34" rx="70" ry="26" fill="${FISH_L}" opacity="0.8"/>`;
  s += `<path d="M-40,-20 q14,14 0,28 M-14,-26 q16,18 0,36 M12,-22 q14,14 0,28" fill="none" stroke="${FISH_D}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M10,20 C-10,50 -30,60 -40,50 C-30,40 -10,30 10,20 Z" fill="${FISH_L}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" transform="rotate(${n(10 * Math.sin(t * 7))} 10 20)"/>`;
  const ex = 58, ey = -14;
  const eye = o.eye || 'open';
  s += `<circle cx="${ex}" cy="${ey}" r="26" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  if (eye === 'blank') s += `<circle cx="${ex}" cy="${ey}" r="5" fill="${INK}"/>`;
  else if (eye === 'shut' || eye === 'happy') s += `<path d="M${ex - 14},${ey + (eye === 'happy' ? 4 : 0)} Q${ex},${ey + (eye === 'happy' ? -12 : 10)} ${ex + 14},${ey + (eye === 'happy' ? 4 : 0)}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  else {
    s += `<circle cx="${ex + 6 + (o.lookX || 0) * 6}" cy="${ey + 2 + (o.lookY || 0) * 6}" r="13" fill="${INK}"/><circle cx="${ex + 10}" cy="${ey - 4}" r="4.5" fill="#fff"/>`;
    if (eye === 'smug') s += `<path d="M${ex - 28},${ey} L${ex - 28},${ey - 30} L${ex + 28},${ey - 30} L${ex + 28},${ey} Z" fill="${FISH}"/><line x1="${ex - 26}" y1="${ey}" x2="${ex + 26}" y2="${ey - 2}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  }
  const mo = o.mouth || 0;
  if (mo > 0.05) s += `<ellipse cx="104" cy="18" rx="${n(8 + 6 * mo)}" ry="${n(4 + 12 * mo)}" fill="${INK}"/>`;
  else s += `<path d="M90,22 Q100,30 110,20" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  if (o.glasses) s += `<g transform="translate(${ex} ${ey})"><rect x="-34" y="-16" width="64" height="32" rx="12" fill="${INK}"/><line x1="-34" y1="-6" x2="-90" y2="-14" stroke="${INK}" stroke-width="6"/><path d="M-20,-8 L-6,-8" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.6"/></g>`;
  return s + `</g>`;
}
function bubbles(x, y, t, n0 = 4, spread = 40, speed = 160, seed = 1) {
  let s = '';
  const r = rng(seed);
  for (let i = 0; i < n0; i++) {
    const off = r(), ph = ((t * speed / 300 + off) % 1);
    const bx = x + (r() - 0.5) * spread + 8 * Math.sin(t * 4 + i), by = y - ph * 300;
    s += `<circle cx="${n(bx)}" cy="${n(by)}" r="${n(6 + 6 * r())}" fill="#e9fbff" stroke="${INK}" stroke-width="3" opacity="${n(1 - ph)}"/>`;
  }
  return s;
}
function fishbowl(cx, cy, r, inner, t) {
  const c = uid('bowl');
  let s = `<defs><clipPath id="${c}"><circle cx="${cx}" cy="${cy}" r="${r - 6}"/></clipPath></defs>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#eefbff" opacity="0.6"/>`;
  s += `<g clip-path="url(#${c})"><rect x="${cx - r}" y="${n(cy - r * 0.62 + 6 * Math.sin(t * 2))}" width="${2 * r}" height="${2 * r}" fill="${AQUA}"/>`;
  s += `<path d="M${cx - r},${cy + r * 0.75} Q${cx},${cy + r * 0.55} ${cx + r},${cy + r * 0.75} L${cx + r},${cy + r} L${cx - r},${cy + r} Z" fill="#f2d08a"/>`;
  s += inner + `</g>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="9"/>`;
  s += `<ellipse cx="${cx}" cy="${cy - r * 0.86}" rx="${r * 0.52}" ry="${r * 0.08}" fill="#eefbff" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M${cx - r * 0.7},${cy - r * 0.35} Q${cx - r * 0.78},${cy} ${cx - r * 0.62},${cy + r * 0.35}" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity="0.8"/>`;
  return s;
}
function aquarium(x0, y0, w, h, inner, t) {
  const c = uid('aq');
  let s = `<defs><clipPath id="${c}"><rect x="${x0 + 6}" y="${y0 + 6}" width="${w - 12}" height="${h - 12}"/></clipPath></defs>`;
  s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#eefbff"/>`;
  s += `<g clip-path="url(#${c})"><rect x="${x0}" y="${n(y0 + 60 + 5 * Math.sin(t * 2))}" width="${w}" height="${h}" fill="${AQUA}"/>`;
  s += `<rect x="${x0}" y="${y0 + h - 60}" width="${w}" height="60" fill="#f2d08a"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M${x0 + 80 + i * 160},${y0 + h - 50} q-20,-80 ${10 + 10 * Math.sin(t * 2 + i)},-160" fill="none" stroke="#5aa13d" stroke-width="14" stroke-linecap="round"/>`;
  s += inner + `</g>`;
  s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="10" rx="10"/>`;
  s += `<rect x="${x0 - 14}" y="${y0 - 16}" width="${w + 28}" height="26" rx="8" fill="#57606b" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="${x0 - 14}" y="${y0 + h - 10}" width="${w + 28}" height="30" rx="8" fill="#57606b" stroke="${INK}" stroke-width="6"/>`;
  s += `<path d="M${x0 + 30},${y0 + 60} L${x0 + 30},${y0 + h - 80}" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="0.6"/>`;
  return s;
}
function lever(x, y, sc, pressed, locked, t) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-30" y="-20" width="60" height="70" rx="10" fill="#57606b" stroke="${INK}" stroke-width="6"/>`;
  const a = lerp(-30, 25, pressed);
  s += `<g transform="rotate(${n(a)})"><line x1="0" y1="0" x2="0" y2="-110" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="-110" stroke="#c9ced6" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-118" r="22" fill="${CAP}" stroke="${INK}" stroke-width="6"/></g>`;
  if (locked > 0.01) s += popG(40, 40, locked, `<path d="M-18,-6 L-18,-24 Q-18,-44 0,-44 Q18,-44 18,-24 L18,-6" fill="none" stroke="${INK}" stroke-width="9"/><rect x="-28" y="-8" width="56" height="44" rx="8" fill="#ffd23f" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="12" r="6" fill="${INK}"/>`);
  return s + `</g>`;
}
function dispenser(x, y, sc) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-70" y="-120" width="140" height="120" rx="16" fill="#e3e9f1" stroke="${INK}" stroke-width="7"/>
    ${txt(0, -48, 'FOOD', 34, CAP, { ls: 2 })}<path d="M-26,0 L26,0 L16,40 L-16,40 Z" fill="#b9bec6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`;
}
function pellets(x, yTop, yBottom, t, t0, nP = 6) {
  let s = '';
  for (let i = 0; i < nP; i++) {
    const ts = t0 + i * 0.06;
    if (t < ts) continue;
    const dt = t - ts;
    const y = Math.min(yBottom, yTop + 220 * dt + 900 * dt * dt * (dt < 0.2 ? 1 : 0.3));
    s += `<circle cx="${n(x + (i % 3 - 1) * 16 + 6 * Math.sin(dt * 8 + i))}" cy="${n(y)}" r="9" fill="#a0522d" stroke="${INK}" stroke-width="3"/>`;
  }
  return s;
}
function wallClock(cx, cy, r, ang, openArc, sc) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(sc)})">`;
  s += `<circle r="${r}" fill="#fff" stroke="${INK}" stroke-width="10"/>`;
  if (openArc > 0.01) {
    const a0 = -90 * D2R, a1 = (-90 + 60 * openArc) * D2R;
    s += `<path d="M0,0 L${n(r * 0.86 * Math.cos(a0))},${n(r * 0.86 * Math.sin(a0))} A${n(r * 0.86)},${n(r * 0.86)} 0 0 1 ${n(r * 0.86 * Math.cos(a1))},${n(r * 0.86 * Math.sin(a1))} Z" fill="#7ee07a" opacity="0.85"/>`;
  }
  for (let i = 0; i < 12; i++) { const a = i * 30 * D2R; s += `<line x1="${n(r * 0.78 * Math.sin(a))}" y1="${n(-r * 0.78 * Math.cos(a))}" x2="${n(r * 0.9 * Math.sin(a))}" y2="${n(-r * 0.9 * Math.cos(a))}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`; }
  const hA = (ang - 90) * D2R, mA = (ang * 12 - 90) * D2R;
  s += `<line x1="0" y1="0" x2="${n(r * 0.48 * Math.cos(hA))}" y2="${n(r * 0.48 * Math.sin(hA))}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  s += `<line x1="0" y1="0" x2="${n(r * 0.72 * Math.cos(mA))}" y2="${n(r * 0.72 * Math.sin(mA))}" stroke="${CAP}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<circle r="12" fill="${INK}"/>`;
  return s + `</g>`;
}
function fov(x, y, sc, t, speed) {
  const c = uid('fov');
  const sp = t * speed;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-260" y="40" width="520" height="70" rx="20" fill="#57606b" stroke="${INK}" stroke-width="8"/>`;
  for (const wx of [-180, 180]) s += `<g transform="translate(${wx} 120) rotate(${n(sp)})"><circle r="56" fill="#2e2e35" stroke="${INK}" stroke-width="8"/><circle r="24" fill="#b9bec6" stroke="${INK}" stroke-width="5"/><line x1="-24" y1="0" x2="24" y2="0" stroke="${INK}" stroke-width="5"/></g>`;
  s += `<line x1="200" y1="40" x2="200" y2="-330" stroke="${INK}" stroke-width="12"/><rect x="170" y="-370" width="70" height="50" rx="10" fill="#2e2e35" stroke="${INK}" stroke-width="6"/><circle cx="240" cy="-345" r="12" fill="#5cf2ff" stroke="${INK}" stroke-width="4"/>`;
  s += `<defs><clipPath id="${c}"><rect x="-230" y="-250" width="410" height="286" rx="20"/></clipPath></defs>`;
  s += `<rect x="-230" y="-250" width="410" height="286" rx="20" fill="#eefbff"/>`;
  s += `<g clip-path="url(#${c})"><rect x="-240" y="${n(-200 + 6 * Math.sin(t * 5))}" width="440" height="300" fill="${AQUA}"/>`;
  s += goldfish(-30, -90, 0.8, { dir: 1, t, eye: 'open', glasses: t >= (T.tank || 0) - 0.1, rot: -4 });
  s += `</g><rect x="-230" y="-250" width="410" height="286" rx="20" fill="none" stroke="${INK}" stroke-width="9"/>`;
  return s + `</g>`;
}
const ART_D = '#b52a24';
const SCOOP = '#ff9ec4', SCOOP_D = '#e8749f', CONE = '#e8b46a', CONE_D = '#c98d3f';
function iceCream(x, y, sc, ang = 0, bites = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<path d="M-60,0 L60,0 L0,170 Z" fill="${CONE}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-40,20 L20,110 M-10,10 L36,70 M40,20 L-20,110 M10,10 L-36,70" stroke="${CONE_D}" stroke-width="5"/>`;
  const big = 1 - 0.35 * bites;
  s += `<path d="M-70,6 C-90,-40 -60,${n(-110 * big)} 0,${n(-112 * big)} C60,${n(-110 * big)} 90,-40 70,6 C50,22 30,4 10,18 C-10,4 -40,24 -70,6 Z" fill="${SCOOP}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-30,${n(-80 * big)} Q-10,${n(-96 * big)} 14,${n(-86 * big)}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="0.8"/>`;
  s += `<circle cx="${n(4)}" cy="${n(-118 * big)}" r="14" fill="${CAP}" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
function iceBlock(x0, y0, w, h, sc) {
  if (sc <= 0.01) return '';
  const cx = x0 + w / 2, cy = y0 + h;
  let s = `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(sc)}) translate(${n(-cx)} ${n(-cy)})">`;
  s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="${ICE}" fill-opacity="0.62" stroke="${INK}" stroke-width="9"/>`;
  s += `<path d="M${x0 + 40},${y0 + 60} L${x0 + 40},${y0 + h * 0.5} M${x0 + 70},${y0 + 40} L${x0 + 70},${y0 + 140}" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity="0.85"/>`;
  s += `<path d="M${x0 + w - 60},${y0 + h - 160} l30,-40 M${x0 + w - 90},${y0 + h - 90} l50,-60" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.7"/>`;
  for (let i = 0; i < 6; i++) { const ix = x0 + 40 + i * (w - 80) / 5; s += `<path d="M${n(ix - 16)},${y0 + 4} L${n(ix + 16)},${y0 + 4} L${n(ix)},${y0 + 50 + (i % 2) * 24} Z" fill="#eaf8ff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`; }
  return s + `</g>`;
}
function profileHead(x, y, sc, o) {
  const t = o.t || 0;
  const c = uid('ph');
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-120,250 L-120,420 C-320,440 -420,520 -440,700 L380,700 C360,520 260,440 120,420 L120,250 Z" fill="${WHITE}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<defs><clipPath id="${c}"><circle cx="0" cy="0" r="330"/></clipPath></defs>`;
  s += `<circle cx="0" cy="0" r="330" fill="${WHITE}"/>`;
  s += `<g clip-path="url(#${c})">`;
  s += `<circle cx="70" cy="40" r="300" fill="${SHADE}" opacity="0.0"/>`;
  s += `<path d="M-280,-200 Q0,-330 280,-200 L330,330 L-330,330 Z" fill="#fff4f0"/>`;
  s += `<g transform="translate(-40 6) scale(0.88)">`;
  s += `<path d="M-250,-60 C-280,-170 -170,-270 -40,-268 C90,-275 230,-200 230,-90 C240,-30 170,0 80,-6 C20,10 -80,10 -140,-4 C-210,4 -250,-20 -250,-60 Z" fill="#f7a8c1" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-180,-150 q30,-30 60,0 M-60,-200 q40,-20 60,20 M60,-180 q36,-10 50,30 M-140,-70 q40,-24 70,6 M20,-90 q34,30 80,6" fill="none" stroke="#d6698f" stroke-width="7" stroke-linecap="round"/>`;
  s += `</g>`;
  const av = o.artVis || 0;
  if (av > 0.01) {
    const sw = o.artery || 0;
    const wdt = lerp(16, 46, sw);
    const P = 'M40,340 C40,260 60,200 90,150 C130,90 170,20 150,-70 C130,-140 60,-170 -10,-190';
    s += `<path d="${P}" fill="none" stroke="${INK}" stroke-width="${n(wdt + 14)}" stroke-linecap="round" opacity="${n(av)}"/>`;
    s += `<path d="${P}" fill="none" stroke="${ART}" stroke-width="${n(wdt)}" stroke-linecap="round" opacity="${n(av)}"/>`;
    s += `<path d="${P}" fill="none" stroke="#ff8a7e" stroke-width="${n(wdt * 0.3)}" stroke-linecap="round" stroke-dasharray="10 40" stroke-dashoffset="${n(-t * (60 + 300 * sw))}" opacity="${n(av)}"/>`;
    if (sw > 0.2) {
      for (let i = 0; i < 2; i++) {
        const ph = ((t * 2 + i / 2) % 1);
        s += `<circle cx="150" cy="-50" r="${n(30 + 70 * ph)}" fill="none" stroke="${ART}" stroke-width="${n(6 * (1 - ph))}" opacity="${n(sw * (1 - ph))}"/>`;
      }
    }
  }
  const tongueUp = o.tongue || 0;
  s += `<path d="M340,120 C250,70 120,70 0,110 C-60,130 -80,170 -60,210 C40,230 200,230 340,200 Z" fill="#8a2f3c" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  const coldA = o.cold || 0;
  s += `<path d="M330,110 C240,64 120,66 0,108" fill="none" stroke="${coldA > 0.02 ? COLD : '#ff9fae'}" stroke-width="${n(14 + 6 * coldA)}" stroke-linecap="round"/>`;
  const ty = lerp(0, -70, tongueUp);
  s += `<path d="M330,${n(205 + ty * 0.5)} C250,${n(150 + ty)} 120,${n(140 + ty)} 0,${n(170 + ty * 0.7)} C-40,${n(190 + ty * 0.4)} -40,240 0,250 L330,250 Z" fill="#ff8fa3" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M260,${n(175 + ty * 0.9)} C200,${n(160 + ty)} 140,${n(158 + ty)} 90,${n(165 + ty)}" fill="none" stroke="#e8667f" stroke-width="6" stroke-linecap="round"/>`;
  if ((o.warm || 0) > 0.02) {
    const w = o.warm;
    for (let i = 0; i < 3; i++) {
      const ph = ((t * 1.2 + i / 3) % 1);
      s += `<path d="M${120 + i * 60},${n(150 + ty - ph * 40)} q10,-14 0,-28 q-10,-14 0,-28" fill="none" stroke="#ff9a3d" stroke-width="7" stroke-linecap="round" opacity="${n(w * (1 - ph))}"/>`;
    }
  }
  if (coldA > 0.02) {
    for (let i = 0; i < 3; i++) {
      const ph = ((t * 1.4 + i / 3) % 1);
      const r = 40 + 160 * ph;
      s += `<path d="M${n(170 - r)},${n(80 - r * 0.25)} Q170,${n(80 - r * 1.1)} ${n(170 + r)},${n(80 - r * 0.25)}" fill="none" stroke="${COLD}" stroke-width="${n(9 * (1 - ph))}" stroke-linecap="round" opacity="${n(coldA * (1 - ph))}"/>`;
    }
  }
  s += `</g>`;
  s += `<circle cx="0" cy="0" r="330" fill="none" stroke="${INK}" stroke-width="10"/>`;
  s += `<path d="M-280,-200 Q0,-330 280,-200" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="16 12" opacity="0.5"/>`;
  s += `<path d="M318,-10 Q380,30 326,70" fill="${WHITE}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const pain = o.pain || 0;
  s += `<circle cx="230" cy="-60" r="34" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  if (pain > 0.5) s += `<path d="M212,-58 L246,-70 M212,-58 L246,-46" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  else s += `<circle cx="244" cy="-58" r="14" fill="${INK}"/><circle cx="248" cy="-64" r="5" fill="#fff"/>`;
  s += `<path d="M196,${n(-110 + 14 * pain)} Q236,${n(-126 + 4 * pain)} 270,${n(-104 - 6 * pain)}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  const sc2 = o.scoop || 0;
  if (sc2 > 0.01) s += iceCream(lerp(620, 300, sc2), 140, 1.05, -96, 0);
  return s + `</g>`;
}
function cup(x, y, sc, t, level) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-50,-140 L50,-140 L40,0 L-40,0 Z" fill="#eefbff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  const ly = lerp(-30, -120, level);
  s += `<path d="M${n(-44 + (ly + 140) * 0.07)},${n(ly)} L${n(44 - (ly + 140) * 0.07)},${n(ly)} L40,-4 L-40,-4 Z" fill="${ICE_D}" opacity="0.8"/>`;
  for (const [ix, iy, r] of [[-18, ly + 18, 0], [16, ly + 30, 20]]) s += `<rect x="${ix - 14}" y="${n(iy - 14)}" width="28" height="28" rx="6" fill="#fff" stroke="${INK}" stroke-width="4" transform="rotate(${r} ${ix} ${n(iy)})"/>`;
  return s + `</g>`;
}
function monitor(x, y, w, h, t, spike) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#2e2e35" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<rect x="${x + 20}" y="${y + 20}" width="${w - 40}" height="${h - 40}" rx="12" fill="#0b1220"/>`;
  let d = '';
  const N = 60;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const tt0 = t - (1 - u) * 2;
    const base = 0.25 + 0.5 * clamp((tt0 - spike) / 0.3) * (tt0 > spike ? 1 : 0);
    const v = base + 0.08 * Math.sin(tt0 * 2 * Math.PI * 1.3) * (1 + (tt0 > spike ? 1.5 : 0));
    const px = x + 30 + u * (w - 60), py = y + h - 30 - v * (h - 60);
    d += (i ? 'L' : 'M') + n(px) + ',' + n(py);
  }
  s += `<path d="${d}" fill="none" stroke="#ff5a4e" stroke-width="6" stroke-linejoin="round"/>`;
  s += txt(x + 40, y + 62, 'BLOOD FLOW', 30, '#9fb2c8', { anchor: 'start', ls: 3 });
  return s;
}

// ====================================================== SHELL: shake, subtitles, defs, renderAt
function shakeAt(t) {
  let A = 0;
  for (const [t0, a, d] of (window.HITS || [])) if (t >= t0) A += a * Math.exp(-d * (t - t0));
  return [
    A * (Math.sin(2 * Math.PI * 13.3 * t) + 0.6 * Math.sin(2 * Math.PI * 7.1 * t + 1)) / 1.6,
    A * (Math.sin(2 * Math.PI * 11.7 * t + 2) + 0.5 * Math.sin(2 * Math.PI * 5.3 * t)) / 1.5,
  ];
}
const CAP_Y = 1796, CAP_SIZE = 76;
function captions(t) {
  if ((window.STYLE || {}).captions === 'historias') return captionsHC(t);
  for (const c of (window.CAPTIONS || [])) {
    if (t >= c.t0 && t < c.t1) {
      const str = c.text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
      // pop-in: each 2-3 word chunk springs in (0.82 -> 1.08 -> 1) so the eye keeps getting a new "beat"
      const u = clamp((t - c.t0) / 0.16, 0, 1);
      const s2 = u < 1 ? lerp(0.82, 1.08, Math.min(1, u / 0.6)) - (u > 0.6 ? 0.08 * (u - 0.6) / 0.4 : 0) : 1;
      const base = `x="0" y="0" text-anchor="middle" font-family="Poppins" font-weight="700" font-style="italic" font-size="${CAP_SIZE}" letter-spacing="1.5"`;
      return `<g transform="translate(540 ${CAP_Y}) scale(${n(s2)})">` +
        `<text ${base} transform="translate(4 6)" fill="${INK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round">${str}</text>` +
        `<text ${base} fill="#f8f20f" stroke="${INK}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${str}</text></g>`;
    }
  }
  return '';
}
function defs() {
  let d = `<defs>
    <radialGradient id="studio" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stop-color="#f3ecff"/><stop offset="1" stop-color="#d9c8ff"/></radialGradient>
    <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe9ff"/><stop offset="1" stop-color="#eef7ff"/></linearGradient>
    <linearGradient id="aquaBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4f1fb"/><stop offset="1" stop-color="#f0fbff"/></linearGradient>
    <linearGradient id="iceBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff4ff"/><stop offset="1" stop-color="#f4fbff"/></linearGradient>
    <radialGradient id="mint" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stop-color="#eafaf3"/><stop offset="1" stop-color="#bfe8d6"/></radialGradient>
    <radialGradient id="purple" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stop-color="#f1e6ff"/><stop offset="1" stop-color="#cdb6f2"/></radialGradient>
    <clipPath id="frameClip"><rect x="0" y="0" width="1080" height="1920"/></clipPath>
    <clipPath id="clipTop"><rect x="-100" y="-100" width="1280" height="1060"/></clipPath>
    <clipPath id="clipBot"><rect x="-100" y="960" width="1280" height="1100"/></clipPath>
    <clipPath id="screenClip"><rect x="80" y="340" width="920" height="1100" rx="20"/></clipPath>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
    <radialGradient id="vig4" cx="0.5" cy="0.45" r="0.78"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a1030" stop-opacity="0.17"/></radialGradient>
    <radialGradient id="lift4" cx="0.5" cy="0.42" r="0.55"><stop offset="0" stop-color="#fff" stop-opacity="0.28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="skyDay4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc0fb"/><stop offset="0.62" stop-color="#bfe6ff"/><stop offset="0.78" stop-color="#e9f7ff"/></linearGradient>
    <radialGradient id="sunGlow4"><stop offset="0.3" stop-color="#fff3a6" stop-opacity="0.95"/><stop offset="1" stop-color="#fff3a6" stop-opacity="0"/></radialGradient>
    <linearGradient id="skyNight4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121733"/><stop offset="0.75" stop-color="#2c3766"/></linearGradient>
    <radialGradient id="moonGlow4"><stop offset="0.35" stop-color="#fff8d6" stop-opacity="0.55"/><stop offset="1" stop-color="#fff8d6" stop-opacity="0"/></radialGradient>
    <radialGradient id="space4" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stop-color="#262c62"/><stop offset="1" stop-color="#0b0e22"/></radialGradient>
    <radialGradient id="nebA4"><stop offset="0" stop-color="#9a6cff" stop-opacity="0.38"/><stop offset="1" stop-color="#9a6cff" stop-opacity="0"/></radialGradient>
    <radialGradient id="nebB4"><stop offset="0" stop-color="#2fd0e6" stop-opacity="0.26"/><stop offset="1" stop-color="#2fd0e6" stop-opacity="0"/></radialGradient>
    <radialGradient id="spot4" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="floorSh4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1030" stop-opacity="0.16"/><stop offset="1" stop-color="#1a1030" stop-opacity="0"/></linearGradient>`;
  for (let b = 1; b <= 40; b++) d += `<filter id="blur${b}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="1480" height="2320"><feGaussianBlur stdDeviation="${b / 10}"/></filter>`;
  // v4: horizontal motion blur for whip pans (whip1..whip8)
  for (let b = 1; b <= 8; b++) d += `<filter id="whip${b}" filterUnits="userSpaceOnUse" x="-1300" y="-100" width="3700" height="2120"><feGaussianBlur stdDeviation="${b * 9} 0"/></filter>`;
  // v4: cel(svg) filter for odd props (heavier to render: use on one hero prop; native celShape() is the cheap way)
  for (let r = 4; r <= 24; r += 2) d += `<filter id="cel${r}" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="${n(r * 0.7)}" result="bl"/>
    <feComponentTransfer in="bl" result="in"><feFuncA type="linear" slope="14" intercept="-12.6"/></feComponentTransfer>
    <feOffset in="in" dx="${-Math.round(r * 0.6) - 10}" dy="${-Math.round(r * 0.5) - 7}" result="o1"/><feComposite in="in" in2="o1" operator="out" result="b1"/>
    <feFlood flood-color="#2b1d5c" flood-opacity="0.2"/><feComposite in2="b1" operator="in" result="sh"/>
    <feOffset in="in" dx="5" dy="5" result="o2"/><feComposite in="in" in2="o2" operator="out" result="b2"/>
    <feFlood flood-color="#ffffff" flood-opacity="0.45"/><feComposite in2="b2" operator="in" result="rim"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="rim"/></feMerge></filter>`;
  return d + `</defs>`;
}
// v4 style switches (spec STYLE = dict(...) overrides): cel shading on the guy, paper grain overlay, line boil
window.STYLE = Object.assign({ cel: 1, grain: 1, boil: 0 }, window.STYLE || {});
// paper grain is composited by render.py (ffmpeg overlay / PIL) from grain.png - free at render time
// v4 line boil: hand-drawn wobble. Every path point gets a tiny offset that changes 8x per second and cycles through
// 3 'drawings' (classic boil). Pure string work on the SVG = almost free. Paths with arcs are left alone.
function ell2path(cx, cy, rx, ry) {
  const k = 0.5523, a = rx * k, b = ry * k;
  return `M${n(cx + rx)},${n(cy)} C${n(cx + rx)},${n(cy + b)} ${n(cx + a)},${n(cy + ry)} ${n(cx)},${n(cy + ry)} C${n(cx - a)},${n(cy + ry)} ${n(cx - rx)},${n(cy + b)} ${n(cx - rx)},${n(cy)} C${n(cx - rx)},${n(cy - b)} ${n(cx - a)},${n(cy - ry)} ${n(cx)},${n(cy - ry)} C${n(cx + a)},${n(cy - ry)} ${n(cx + rx)},${n(cy - b)} ${n(cx + rx)},${n(cy)} Z`;
}
function boilSvg(svg, seed, amp) {
  let pi = 0;
  svg = svg.replace(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([\d.]+)"/g, (m, x, y, r) => +r < 6 ? m : `<path d="${ell2path(+x, +y, +r, +r)}"`)
    .replace(/<ellipse cx="([-\d.]+)" cy="([-\d.]+)" rx="([\d.]+)" ry="([\d.]+)"/g, (m, x, y, rx, ry) => Math.min(+rx, +ry) < 6 ? m : `<path d="${ell2path(+x, +y, +rx, +ry)}"`);
  return svg.replace(/ d="([^"]*)"/g, (m, d) => {
    pi++;
    if (/[Aa]/.test(d)) return m;
    const base = pi * 7919 + seed * 104729, parts = d.split(/(-?\d*\.?\d+(?:e-?\d+)?)/);
    const idx = []; for (let i = 1; i < parts.length; i += 2) idx.push(i);
    const jit = idx.map((i, k) => { const h = Math.sin((base + (k + 1) * 374.761) * 12.9898) * 43758.5453; return n(parseFloat(parts[i]) + (h - Math.floor(h) - 0.5) * 2 * amp); });
    const L = idx.length;
    if (L >= 4 && parts[idx[L - 2]] === parts[idx[0]] && parts[idx[L - 1]] === parts[idx[1]]) { jit[L - 2] = jit[0]; jit[L - 1] = jit[1]; }
    idx.forEach((i, k) => { parts[i] = jit[k]; });
    return ' d="' + parts.join('') + '"';
  });
}
let _defs = null;
window.renderAt = function (t) {
  _id = 0;
  if (!_defs) _defs = defs();
  const shots = window.SHOTS || [];
  let fn = shots.length ? shots[0][1] : (() => '');
  for (const [t0, f] of shots) if (t >= t0) fn = f;
  const body = fn(t);
  const [sx, sy] = shakeAt(t);
  const bg = window.BG || '#ffe2ad';
  const bo = +(window.STYLE.boil || 0);
  // boil: spec runtime boils only characters/props (window.BOIL_ITEMS); other scene code boils the whole frame
  const scene = `<g transform="translate(${n(sx)} ${n(sy)})"><rect x="-60" y="-60" width="${W + 120}" height="${H + 120}" fill="${bg}"/>${bo > 0 && !window.BOIL_ITEMS ? boilSvg(body, Math.floor(t * 8) % 3, 1.1 * bo) : body}</g>`;
  const sceneEl = document.getElementById('scene'), capEl = document.getElementById('caps');
  if (sceneEl && capEl) {
    sceneEl.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${_defs}${scene}</svg>`;
    capEl.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${captions(t)}</svg>`;
  } else document.getElementById('stage').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${_defs}${scene}${captions(t)}</svg>`;
};

// ====================================================== HELPERS from the yawn short (v3)
// guy expr 'yawn' (o.yawn 0..1), yawnAmt(t,t0,dur), stretch(o,y), moodBrain(cx,cy,r,heat,'hot'|'cool',t), steam(x,y,t,amp,col),
// flowPath(d,w,col,flowCol,t,speed,op), torso(HX,HY,HS), bigHead(HX,HY,HS,o), tank(x,y,sc) O2 tank, pack(hot,t,dropT) bag on head (guy prop), counter(x,y,k,tk,t,col)
// ---------------------------------------------------------------- yawn face for the guy rig: o.expr = 'yawn', o.yawn 0..1
const _guyFace = guyFace;
guyFace = function (o) {
  if (o.expr !== 'yawn') return _guyFace(o);
  const y = clamp(o.yawn || 0);
  const lx = o.lookX || 0, ly = o.lookY || 0;
  const e1 = [-34 + lx, -308 + ly], e2 = [0 + lx, -308 + ly];
  let s = '';
  for (const [x, yy] of [e1, e2]) {
    if (y > 0.3) s += `<path d="M${n(x - 12)},${n(yy + 3)} Q${n(x)},${n(yy - 9)} ${n(x + 12)},${n(yy + 3)}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    else s += `<ellipse cx="${n(x)}" cy="${n(yy)}" rx="9" ry="${n(13 * (1 - y))}" fill="${INK}"/><circle cx="${n(x + 3)}" cy="${n(yy - 5)}" r="3.2" fill="#fff"/>`;
    const lift = 4 + 10 * y;
    s += `<path d="M${n(x - 13)},${n(yy - 24 - lift)} Q${n(x)},${n(yy - 33 - lift)} ${n(x + 13)},${n(yy - 24 - lift)}" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>`;
  }
  const mx = -17 + lx * 0.6, my = -262 + ly * 0.4;
  if (y < 0.06) {
    s += `<path d="M${n(mx - 12)},${n(my - 2)} Q${n(mx)},${n(my + 8)} ${n(mx + 12)},${n(my - 2)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  } else {
    const rx = 8 + 12 * y, ry = 4 + 25 * y, cy = my - 2 + 6 * y;
    s += `<ellipse cx="${n(mx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${INK}"/>`;
    if (y > 0.3) s += `<ellipse cx="${n(mx)}" cy="${n(cy + ry * 0.55)}" rx="${n(rx * 0.6)}" ry="${n(ry * 0.3)}" fill="${SKIN_PINK}"/>`;
  }
  return s;
};
function yawnAmt(t, t0, dur = 1.3) {
  return eo(prog(t, t0, t0 + 0.35)) * (1 - eio(prog(t, t0 + dur - 0.35, t0 + dur)));
}
function stretch(o, y) {
  o.armL = [lerp(-64, -100, y), lerp(-118, -410, y)];
  o.armR = [lerp(64, 100, y), lerp(-118, -410, y)];
  o.bendL = lerp(-18, 30, y); o.bendR = lerp(18, -30, y);
  return o;
}
const BRAIN_D = 'M-95,10 C-110,-40 -70,-85 -25,-80 C-5,-105 45,-100 60,-70 C100,-70 115,-20 95,10 C110,50 70,85 30,75 C10,95 -40,95 -55,70 C-90,75 -110,40 -95,10 Z';
// brain with heat tint and a face; mood 'hot' | 'cool'
function moodBrain(cx, cy, r, heat, mood, t) {
  let s = brain(cx, cy, r);
  let g = '';
  if (heat > 0.01) g += `<path d="${BRAIN_D}" fill="#ff4a3a" opacity="${n(0.6 * heat)}"/><path d="${BRAIN_D}" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  if (heat < 0.6 && mood === 'cool') g += `<path d="${BRAIN_D}" fill="#8fd3ff" opacity="${n(0.35 * (1 - heat))}"/><path d="${BRAIN_D}" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  if (mood === 'hot') {
    g += `<ellipse cx="-26" cy="-6" rx="10" ry="14" fill="${INK}"/><ellipse cx="26" cy="-6" rx="10" ry="14" fill="${INK}"/>`;
    g += `<path d="M-40,-30 L-14,-24 M40,-30 L14,-24" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    g += `<ellipse cx="0" cy="${n(32 + 2 * Math.sin(t * 14))}" rx="14" ry="${n(11 + 3 * Math.sin(t * 14))}" fill="${INK}"/><ellipse cx="0" cy="40" rx="8" ry="4" fill="${SKIN_PINK}"/>`;
    g += drop(78, -50 + 6 * ((t * 1.5) % 1) * 4, 9) + drop(-82, -30 + 6 * ((t * 1.5 + 0.5) % 1) * 4, 8);
  } else {
    g += `<path d="M-38,-4 Q-26,-18 -14,-4 M14,-4 Q26,-18 38,-4" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    g += `<path d="M-20,24 Q0,42 20,24" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  }
  s += `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(r / 100)})">${g}</g>`;
  return s;
}
function steam(x, y, t, amp, col = '#ff8a3d') {
  if (amp <= 0.02) return '';
  let s = '';
  for (let i = 0; i < 3; i++) {
    const ph = ((t * 0.9 + i / 3) % 1);
    const px = x + (i - 1) * 60 * amp, py = y - ph * 120 * amp;
    let d = '';
    for (let k = 0; k <= 10; k++) { const u = k / 10; d += (k ? 'L' : 'M') + n(px + 12 * amp * Math.sin(u * 7 + t * 5 + i)) + ',' + n(py - u * 80 * amp); }
    s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${n(10 * amp)}" stroke-linecap="round" opacity="${n(Math.sin(Math.PI * ph))}"/>`;
  }
  return s;
}
function flowPath(d, w, col, flowCol, t, speed, op = 1) {
  if (op <= 0.01) return '';
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round" opacity="${n(op)}"/>` +
    `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${n(op)}"/>` +
    `<path d="${d}" fill="none" stroke="${flowCol}" stroke-width="${n(w * 0.4)}" stroke-linecap="round" stroke-dasharray="14 34" stroke-dashoffset="${n(-t * speed)}" opacity="${n(op)}"/>`;
}
function torso(HX, HY, HS) {
  const k = HS / 3;
  return `<path d="M${n(HX - 330 * k)},${n(HY + 1100)} C${n(HX - 330 * k)},${n(HY + 330 * k)} ${n(HX - 140 * k)},${n(HY + 180 * k)} ${HX},${n(HY + 180 * k)} C${n(HX + 140 * k)},${n(HY + 180 * k)} ${n(HX + 330 * k)},${n(HY + 330 * k)} ${n(HX + 330 * k)},${n(HY + 1100)} Z" fill="${WHITE}" stroke="${INK}" stroke-width="${OUT}"/>`;
}
const bigHead = (HX, HY, HS, o) => `<g transform="translate(${HX} ${HY}) scale(${HS}) translate(0 300)">${guyHead(o)}</g>`;
function tank(x, y, sc) {
  let s = `<g transform="translate(${x} ${y}) scale(${sc})">`;
  s += `<rect x="-75" y="-470" width="150" height="470" rx="60" fill="#5cc96b" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<rect x="45" y="-430" width="18" height="380" rx="9" fill="#8fe39a"/>`;
  s += `<rect x="-75" y="-320" width="150" height="110" fill="#fff" stroke="${INK}" stroke-width="6"/>` + txt(0, -238, 'O2', 72, '#2f9e44');
  s += `<rect x="-24" y="-520" width="48" height="56" rx="8" fill="#b9bec6" stroke="${INK}" stroke-width="6"/>`;
  s += `<circle cx="0" cy="-540" r="26" fill="${CAP}" stroke="${INK}" stroke-width="6"/>`;
  return s + `</g>`;
}
function pack(hot, t, drop0) {
  const d = eo(prog(t, drop0, drop0 + 0.3));
  if (d <= 0) return '';
  const dy = lerp(-420, 0, d) + wob(t, drop0 + 0.3, 6, 4, 6);
  let s = `<g transform="translate(0 ${n(dy)})">`;
  s += `<path d="M-80,-366 Q-90,-410 -40,-420 L40,-420 Q90,-410 80,-366 Q0,-350 -80,-366 Z" fill="${hot ? '#ff6b5e' : ICE_D}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<rect x="-14" y="-436" width="28" height="20" rx="5" fill="${hot ? '#b52a24' : '#4f8fbf'}" stroke="${INK}" stroke-width="5"/>`;
  s += txt(0, -373, hot ? 'HOT' : 'ICE', 30, '#fff', { ls: 2 });
  s += `</g>`;
  if (d >= 1) s += hot ? steam(0, -440, t, 0.6) : snowflake(70, -440, 16, t * 80, '#fff') + snowflake(-70, -430, 12, -t * 80, '#fff');
  return s;
}
function counter(x, y, k, tk, t, col) {
  let s = txt(x, y - 120, 'YAWNS', 44, INK, { ls: 4 });
  const sc = k > 0 ? clamp(pop(t, tk, 2.6, 8), 0, 1.25) : 1;
  s += popG(x, y + 30, sc, txt(0, 0, String(k), 160, col, { stroke: INK, sw: 12 }));
  return s;
}
// ---------------------------------------------------------------- reusable pieces (bull, cape, arena)
const BULL = '#6b4a3a', BULL_D = '#4e3326', BULL_L = '#8a6450', MUZ = '#e3a08f';
const SAND = '#f2c98a', SAND_D = '#e0b06c';
function mixHex(a, b, u) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join('');
}
function bull(x, y, sc, o = {}) {
  const t = o.t || 0, run = o.run || 0, mood = o.mood || 'calm';
  const ph = t * (o.speed || 6) * 2 * Math.PI;
  const leg = (lx, k, col) => {
    const sw = run * 30 * Math.sin(ph + k);
    return `<path d="M${lx},-120 L${n(lx + sw)},-16" stroke="${INK}" stroke-width="36" stroke-linecap="round"/>` +
      `<path d="M${lx},-120 L${n(lx + sw)},-16" stroke="${col}" stroke-width="22" stroke-linecap="round"/>` +
      `<ellipse cx="${n(lx + sw - 4)}" cy="-8" rx="22" ry="12" fill="#2b2b2b" stroke="${INK}" stroke-width="5"/>`;
  };
  let s = leg(-60, Math.PI, BULL_D) + leg(110, 0, BULL_D);
  const bob = run * 9 * Math.abs(Math.sin(ph)) + (o.bob || 0);
  let b = '';
  const tw = 12 * Math.sin(t * 5);
  b += `<path d="M185,-205 C235,-195 225,-140 ${n(238 + tw)},-100" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  b += `<path d="M185,-205 C235,-195 225,-140 ${n(238 + tw)},-100" fill="none" stroke="${BULL}" stroke-width="6" stroke-linecap="round"/>`;
  b += `<circle cx="${n(238 + tw)}" cy="-92" r="15" fill="${BULL_D}" stroke="${INK}" stroke-width="5"/>`;
  const body = 'M-110,-250 C-40,-292 120,-272 190,-215 C222,-180 212,-122 170,-105 C80,-90 -40,-90 -110,-115 C-150,-140 -150,-222 -110,-250 Z';
  b += `<path d="${body}" fill="${BULL}"/>`;
  b += `<ellipse cx="30" cy="-120" rx="95" ry="20" fill="${BULL_L}"/>`;
  b += `<path d="${body}" fill="none" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  s += `<g transform="translate(0 ${n(-bob)})">${b}</g>`;
  s += leg(-90, 0, BULL) + leg(140, Math.PI, BULL);
  // head
  const lower = o.charge ? 26 : 0;
  let h = '';
  const horn = (m) => `<path d="M${-28 * m},-38 C${-60 * m},-78 ${-92 * m},-98 ${-104 * m},-80 C${-84 * m},-80 ${-58 * m},-62 ${-14 * m},-46 Z" fill="${BONE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  h += horn(1) + horn(-1);
  h += `<ellipse cx="-70" cy="-22" rx="28" ry="14" transform="rotate(-20 -70 -22)" fill="${BULL}" stroke="${INK}" stroke-width="6"/>`;
  h += `<ellipse cx="70" cy="-22" rx="28" ry="14" transform="rotate(20 70 -22)" fill="${BULL}" stroke="${INK}" stroke-width="6"/>`;
  h += `<ellipse cx="0" cy="0" rx="64" ry="66" fill="${BULL}" stroke="${INK}" stroke-width="${OUT}"/>`;
  h += `<path d="M-14,-62 C-4,-80 14,-74 8,-60 C18,-70 26,-58 16,-52" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  const lx = o.lookX || 0, ly = o.lookY || 0;
  const red = mood === 'angry' ? (o.red === undefined ? 1 : o.red) : 0;
  const eye = (ex) => {
    let e = `<circle cx="${ex}" cy="-10" r="16" fill="${mixHex('#ffffff', '#ff9a8e', red)}" stroke="${INK}" stroke-width="5"/>`;
    e += `<circle cx="${n(ex + lx)}" cy="${n(-8 + ly)}" r="${mood === 'angry' ? 6 : 8}" fill="${INK}"/>`;
    if (mood === 'meh') e += `<path d="M${ex - 17},-12 A17,17 0 0 1 ${ex + 17},-12 Z" fill="${BULL}" stroke="${INK}" stroke-width="5"/>`;
    return e;
  };
  h += eye(-26) + eye(24);
  if (mood === 'angry') h += `<path d="M-50,-38 L-12,-22 M48,-38 L10,-22" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  if (mood === 'confused') h += `<path d="M-42,-40 Q-26,-50 -10,-40 M8,-30 L40,-30" stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  if (mood === 'calm') h += `<path d="M-40,-36 Q-26,-42 -12,-36 M10,-36 Q24,-42 38,-36" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"/>`;
  h += `<ellipse cx="-4" cy="46" rx="56" ry="34" fill="${MUZ}" stroke="${INK}" stroke-width="6"/>`;
  h += `<ellipse cx="-24" cy="44" rx="8" ry="11" fill="${INK}"/><ellipse cx="16" cy="44" rx="8" ry="11" fill="${INK}"/>`;
  h += `<circle cx="-4" cy="74" r="14" fill="none" stroke="#ffd23f" stroke-width="7"/>`;
  const st = o.steam || 0;
  if (st > 0.01) for (const nx of [-24, 16]) for (let i = 0; i < 3; i++) {
    const p = (t * 1.6 + i / 3 + (nx > 0 ? 0.15 : 0)) % 1;
    h += `<circle cx="${n(nx + (nx < 0 ? -1 : 1) * p * 70)}" cy="${n(60 + p * 40)}" r="${n((10 + p * 22) * st)}" fill="#fff" fill-opacity="${n(1 - p)}" stroke="${INK}" stroke-width="4" stroke-opacity="${n(1 - p)}"/>`;
  }
  s += `<g transform="translate(-150 ${n(-205 + lower - bob)}) rotate(${n((o.tilt || 0) - (o.charge ? 12 : 0))})">${h}</g>`;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc * (o.flip ? -1 : 1))} ${n(sc)})">${s}</g>`;
}
function cape(x, y, sc, col, t, amp = 1, ang = 0) {
  const w = (k, f) => n(amp * 34 * Math.sin(t * f + k));
  let s = `<path d="M-120,0 L120,0 C${130 + +w(0, 7)},80 ${140 + +w(1, 6)},160 ${120 + +w(2, 8)},230 Q60,${n(250 + +w(3, 9) * 0.5)} 0,236 Q-60,${n(222 + +w(4, 7) * 0.5)} ${-120 + +w(5, 6)},230 C-130,150 -126,80 -120,0 Z" fill="${col}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  s += `<path d="M-40,10 Q${-30 + +w(6, 7) * 0.4},120 -44,220 M50,10 Q${60 + +w(7, 6) * 0.4},120 46,222" fill="none" stroke="${INK}" stroke-width="4" opacity="0.25"/>`;
  s += `<line x1="-140" y1="0" x2="140" y2="0" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><line x1="-140" y1="0" x2="140" y2="0" stroke="#a5713f" stroke-width="9" stroke-linecap="round"/>`;
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">${s}</g>`;
}
function arenaBg(sky = '#ffd9a0') {
  let s = `<rect x="-60" y="-60" width="${W + 120}" height="${H + 120}" fill="${sky}"/>`;
  s += `<rect x="-60" y="1080" width="${W + 120}" height="190" fill="#c8322c" stroke="${INK}" stroke-width="7"/>`;
  for (let x = 60; x < W + 60; x += 150) s += `<line x1="${x}" y1="1100" x2="${x}" y2="1270" stroke="#9e2420" stroke-width="6"/>`;
  s += `<rect x="-60" y="1060" width="${W + 120}" height="30" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-60" y="1270" width="${W + 120}" height="800" fill="${SAND}"/><line x1="-60" y1="1270" x2="${W + 60}" y2="1270" stroke="${INK}" stroke-width="7"/>`;
  s += `<ellipse cx="540" cy="1560" rx="700" ry="150" fill="none" stroke="${SAND_D}" stroke-width="8"/>`;
  for (const [dx, dy] of [[120, 1400], [880, 1470], [330, 1650], [760, 1690]]) s += `<ellipse cx="${dx}" cy="${dy}" rx="26" ry="7" fill="${SAND_D}"/>`;
  return s;
}
function crowd(t, y0, rows, cheer = 0, seed = 3) {
  let s = '', k = seed;
  const r = () => { k = (k * 9301 + 49297) % 233280; return k / 233280; };
  const cols = ['#ffd23f', '#5fb8ec', '#ff8fa3', '#7ee07a', '#b98cf0', '#ff8a3d', '#ffffff'];
  for (let j = 0; j < rows; j++) {
    const yy = y0 + j * 120;
    s += `<rect x="-60" y="${yy + 40}" width="${W + 120}" height="80" fill="${j % 2 ? '#d9b98a' : '#cfae7d'}" stroke="${INK}" stroke-width="5"/>`;
    for (let x = -20 + (j % 2) * 45; x < W + 60; x += 90) {
      const c = cols[Math.floor(r() * cols.length)], p = r() * 6;
      const hop = cheer * 18 * Math.abs(Math.sin(t * 7 + p));
      s += `<path d="M${x - 30},${yy + 70 - hop} Q${x},${yy - 10 - hop} ${x + 30},${yy + 70 - hop} Z" fill="${c}" stroke="${INK}" stroke-width="5"/>`;
      if (cheer > 0.3) s += `<path d="M${x - 24},${yy + 20 - hop} L${x - 40},${yy - 40 - hop} M${x + 24},${yy + 20 - hop} L${x + 40},${yy - 40 - hop}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
      s += `<circle cx="${x}" cy="${yy - 10 - hop}" r="26" fill="${WHITE}" stroke="${INK}" stroke-width="5"/>`;
      s += `<circle cx="${x - 8}" cy="${yy - 14 - hop}" r="4" fill="${INK}"/><circle cx="${x + 8}" cy="${yy - 14 - hop}" r="4" fill="${INK}"/>`;
      s += cheer > 0.3 ? `<ellipse cx="${x}" cy="${yy - hop}" rx="8" ry="7" fill="#8a2f3c"/>` : `<path d="M${x - 7},${yy - 2 - hop} Q${x},${yy + 3 - hop} ${x + 7},${yy - 2 - hop}" fill="none" stroke="${INK}" stroke-width="3"/>`;
    }
  }
  return s;
}
// a coloured shirt + trousers drawn over guy()
function outfit(col) {
  return `<path d="M-22,-96 L-26,-14 M22,-96 L22,-14" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/>` +
    `<path d="M-22,-96 L-26,-30 M22,-96 L22,-30" fill="none" stroke="${col}" stroke-width="20" stroke-linecap="round"/>` +
    `<path d="M-48,-200 C-60,-160 -64,-112 -52,-88 Q0,-70 52,-88 C64,-112 60,-160 48,-200 Q0,-214 -48,-200 Z" fill="${col}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
}
const sc1 = (t, t0, f = 2.4, d = 7, mx = 1.15) => clamp(pop(t, t0, f, d), 0, mx);

// ---------------------------------------------------------------- camel short (2026-11-13): camel rig + desert pieces
// camel(x,y,sc,{t,mood:'calm'|'happy'|'sad'|'surprised',full,flop,squish,inner:'water'|'xray'|'lunch',level,cap,capPop,open,headDown,belly,walk,chew,vessels}), desertBg(sky), cactus, flame, waterBottle, bucket, zoomG
// ---------------------------------------------------------------- camel rig (side view, faces right, feet at y 0)
const CAMEL = '#d9a45b', CAMEL_D = '#b8833f', CAMEL_L = '#ecc184', FAT = '#ffe58a', FAT_D = '#f2c53d';
function humpPath(full, flop) {
  const L = [-150, -398], R = [110, -414];
  const Hh = 40 + 180 * full;
  const px = -20 - 200 * flop, py = lerp(-420 - Hh, -360, flop);
  return `M${L[0]},${L[1]} C${n(L[0] + 10 - 60 * flop)},${n(L[1] - 40 * (1 - flop))} ${n(px - 70)},${n(py)} ${n(px)},${n(py)} ` +
    `C${n(px + 90)},${n(py)} ${R[0]},${n(R[1] - 70 * (1 - flop))} ${R[0]},${R[1]} Z`;
}
function camelHead(o) {
  const mood = o.mood || 'calm', t = o.t || 0;
  let h = '';
  h += `<ellipse cx="-44" cy="-38" rx="16" ry="24" transform="rotate(-25 -44 -38)" fill="${CAMEL_D}" stroke="${INK}" stroke-width="6"/>`;
  h += `<path d="M-60,-30 C-60,-62 20,-66 70,-40 C104,-22 108,22 76,32 C30,46 -50,44 -62,10 Z" fill="${CAMEL}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  h += `<path d="M58,-30 C84,-24 100,-6 96,14" fill="none" stroke="${CAMEL_D}" stroke-width="8" stroke-linecap="round"/>`;
  h += `<path d="M78,-12 q10,4 6,14" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  const chew = o.chew ? 5 * Math.sin(t * 9) : 0;
  const mo = o.mouth || 0;
  if (mo > 0.05) h += `<ellipse cx="78" cy="${n(26 + chew * 0.3)}" rx="${n(14 + 6 * mo)}" ry="${n(4 + 14 * mo)}" fill="${INK}"/>`;
  else if (mood === 'happy') h += `<path d="M48,22 Q72,40 96,20" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  else if (mood === 'sad') h += `<path d="M52,34 Q74,20 96,30" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  else h += `<path d="M52,${n(26 + chew)} Q74,${n(32 + chew)} 96,${n(24 + chew)}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  const ex = 6, ey = -14, lx = o.lookX || 0;
  if (mood === 'happy') {
    h += `<path d="M${ex - 15},${ey + 4} Q${ex},${ey - 14} ${ex + 15},${ey + 4}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  } else {
    const r = mood === 'surprised' ? 19 : 16;
    h += `<circle cx="${ex}" cy="${ey}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    h += `<circle cx="${n(ex + 4 + lx)}" cy="${ey + 2}" r="${mood === 'surprised' ? 6 : 8}" fill="${INK}"/>`;
    if (mood === 'calm' || mood === 'sad') {
      const lid = mood === 'sad' ? 2 : -2;
      h += `<path d="M${ex - r - 2},${ey + lid} A${r + 2},${r + 2} 0 0 1 ${ex + r + 2},${ey + lid} Z" fill="${CAMEL_D}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    }
    if (mood === 'sad') h += `<path d="M${ex - 18},${ey - 34} L${ex + 16},${ey - 24}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    if (mood === 'surprised') h += `<path d="M${ex - 16},${ey - 34} Q${ex},${ey - 44} ${ex + 16},${ey - 34}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  }
  return h;
}
// o: t, mood, full (hump 0..1), flop 0..1, squish, inner 'water'|'xray'|'lunch'|null, level, cap, headDown 0..1, mouth, chew, walk, belly
function camel(x, y, sc, o = {}) {
  const t = o.t || 0, walk = o.walk || 0;
  const ph = t * 5 * 2 * Math.PI;
  const leg = (lx, k, col) => {
    const sw = walk * 22 * Math.sin(ph + k);
    const kx = lx + sw * 0.4;
    return `<path d="M${lx},-320 L${n(kx)},-150 L${n(lx + sw)},-16" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M${lx},-320 L${n(kx)},-150 L${n(lx + sw)},-16" fill="none" stroke="${col}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="${n(kx)}" cy="-150" r="15" fill="${col}" stroke="${INK}" stroke-width="5"/>` +
      `<ellipse cx="${n(lx + sw + 4)}" cy="-8" rx="26" ry="11" fill="${CAMEL_D}" stroke="${INK}" stroke-width="5"/>`;
  };
  let s = leg(-140, Math.PI, CAMEL_D) + leg(110, 0, CAMEL_D);
  const bob = walk * 6 * Math.abs(Math.sin(ph)) + 4 * Math.sin(t * 2.2);
  let b = '';
  const tw = 10 * Math.sin(t * 4);
  b += `<path d="M-196,-360 C-226,-330 -222,-290 ${n(-226 + tw)},-250" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  b += `<path d="M-196,-360 C-226,-330 -222,-290 ${n(-226 + tw)},-250" fill="none" stroke="${CAMEL}" stroke-width="6" stroke-linecap="round"/>`;
  b += `<path d="M${n(-226 + tw)},-250 l-8,26 l16,-4 Z" fill="${CAMEL_D}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  // neck + head
  const hd = o.headDown || 0;
  const hx = lerp(290, 330, hd), hy = lerp(-600, -250, hd);
  const neck = `M120,-370 C210,-380 ${n(lerp(250, 340, hd))},${n(lerp(-470, -380, hd))} ${n(hx - 20)},${n(hy + 14)}`;
  b += `<path d="${neck}" fill="none" stroke="${INK}" stroke-width="${70 + 2 * OUT}" stroke-linecap="round"/>`;
  b += `<path d="${neck}" fill="none" stroke="${CAMEL}" stroke-width="70" stroke-linecap="round"/>`;
  // hump
  const sq = o.squish || 0;
  const hp = humpPath(o.full === undefined ? 1 : o.full, o.flop || 0);
  const cid = uid('hump');
  let hm = `<defs><clipPath id="${cid}"><path d="${hp}"/></clipPath></defs>`;
  const inner = o.inner;
  hm += `<path d="${hp}" fill="${inner === 'xray' ? '#9fc2e0' : CAMEL}"/>`;
  hm += `<g clip-path="url(#${cid})">`;
  if (inner === 'water') {
    const lv = -420 - 150 * (o.level === undefined ? 0.75 : o.level);
    const wv = (k) => n(lv + 12 * Math.sin(t * 6 + k));
    hm += `<path d="M-260,${wv(0)} Q-150,${wv(1.4)} -40,${wv(2.1)} T180,${wv(3)} L180,-300 L-260,-300 Z" fill="${WATER}"/>`;
    hm += `<path d="M-260,${wv(0)} Q-150,${wv(1.4)} -40,${wv(2.1)} T180,${wv(3)}" fill="none" stroke="#fff" stroke-width="8" opacity="0.8"/>`;
    for (let i = 0; i < 4; i++) { const p = (t * 0.7 + i / 4) % 1; hm += `<circle cx="${-100 + i * 55}" cy="${n(-410 - p * 120)}" r="${8 + i * 2}" fill="none" stroke="#fff" stroke-width="4" opacity="${n(1 - p)}"/>`; }
  } else if (inner === 'xray') {
    const g = o.glow || 0;
    for (const [fx, fy, r] of [[-70, -470, 48], [-10, -520, 56], [50, -470, 46], [-20, -440, 40], [-110, -430, 30], [80, -432, 28]]) {
      const pr = r * (1 + 0.05 * Math.sin(t * 5 + fx));
      hm += `<circle cx="${fx}" cy="${fy}" r="${n(pr * (0.6 + 0.4 * g))}" fill="${FAT}" stroke="${FAT_D}" stroke-width="6"/>`;
    }
  } else {
    hm += `<ellipse cx="60" cy="-470" rx="50" ry="110" fill="${CAMEL_D}" opacity="0.45"/>`;
  }
  hm += `</g>`;
  hm += `<path d="${hp}" fill="none" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  let ov = '';
  if (inner === 'lunch') {
    const op = o.open || 0;
    ov += `<path d="M-146,-440 Q-20,-470 106,-450" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="14 10"/>`;
    ov += `<rect x="-36" y="-462" width="40" height="34" rx="6" fill="#c9ced6" stroke="${INK}" stroke-width="5"/>`;
    if (op > 0.01) ov += `<g transform="translate(-18 ${n(-650 - 70 * op)}) scale(${n(op)})">` +
      `<path d="M-70,10 Q0,-40 70,10 Z" fill="#f2c27b" stroke="${INK}" stroke-width="6"/>` +
      `<path d="M-74,10 Q-40,24 0,14 Q40,26 74,10 L70,22 L-70,22 Z" fill="#7ee07a" stroke="${INK}" stroke-width="5"/>` +
      `<rect x="-70" y="22" width="140" height="16" fill="#e8413a" stroke="${INK}" stroke-width="5"/>` +
      `<path d="M-70,38 L70,38 Q60,58 0,58 Q-60,58 -70,38 Z" fill="#f2c27b" stroke="${INK}" stroke-width="6"/></g>`;
    const hy2 = -660 + 30 * op;
    ov += `<path d="M-90,${hy2 + 70} C-90,${hy2 - 20} 50,${hy2 - 20} 50,${hy2 + 70}" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/>`;
    ov += `<path d="M-90,${hy2 + 70} C-90,${hy2 - 20} 50,${hy2 - 20} 50,${hy2 + 70}" fill="none" stroke="#e8413a" stroke-width="12" stroke-linecap="round"/>`;
  }
  if (o.cap) {
    const cy = -640 - (o.capPop || 0) * 120;
    ov += `<path d="M-160,-410 C-150,-560 60,-600 120,-420" fill="none" stroke="${INK}" stroke-width="22"/><path d="M-160,-410 C-150,-560 60,-600 120,-420" fill="none" stroke="#5a8f3a" stroke-width="12"/>`;
    ov += `<rect x="-46" y="${n(cy)}" width="52" height="44" rx="8" fill="#9aa3ad" stroke="${INK}" stroke-width="6" transform="rotate(${n(25 * (o.capPop || 0))} -20 ${n(cy + 20)})"/>`;
  }
  b += `<g transform="translate(-20 -420) scale(${n(1 + 0.08 * sq)} ${n(1 - 0.12 * sq)}) translate(20 420)">${hm}</g>`;
  // body
  const belly = o.belly || 0;
  const body = `M-200,-350 C-200,-420 -120,-440 0,-436 C130,-432 200,-410 200,-350 C200,${n(-290 + belly * 40)} 120,${n(-262 + belly * 60)} 0,${n(-262 + belly * 60)} C-120,${n(-262 + belly * 40)} -200,-290 -200,-350 Z`;
  b += `<path d="${body}" fill="${CAMEL}"/>`;
  b += `<ellipse cx="10" cy="${n(-290 + belly * 40)}" rx="140" ry="18" fill="${CAMEL_L}"/>`;
  b += `<path d="${body}" fill="none" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  if (o.vessels) b += o.vessels;
  b += `<g transform="translate(-20 -420) scale(${n(1 + 0.08 * sq)} ${n(1 - 0.12 * sq)}) translate(20 420)">${ov}</g>`;
  b += `<g transform="translate(${n(hx)} ${n(hy)}) rotate(${n(lerp(0, 50, hd))})">${camelHead(o)}</g>`;
  s += `<g transform="translate(0 ${n(-bob)})">${b}</g>`;
  s += leg(-100, 0, CAMEL) + leg(150, Math.PI, CAMEL);
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc * (o.flip ? -1 : 1))} ${n(sc)})">${s}</g>`;
}
function desertBg(sky = '#ffe2ad') {
  let s = `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="${sky}"/>`;
  s += `<circle cx="860" cy="330" r="120" fill="#ffd23f" stroke="${INK}" stroke-width="7"/>`;
  s += `<path d="M-200,1260 Q150,1120 460,1250 T1280,1200 L1280,2200 L-200,2200 Z" fill="${SAND_D}" stroke="${INK}" stroke-width="7"/>`;
  s += `<path d="M-200,1450 Q300,1380 700,1440 T1300,1420 L1300,2200 L-200,2200 Z" fill="${SAND}" stroke="${INK}" stroke-width="7"/>`;
  for (const [dx, dy] of [[140, 1560], [820, 1600], [420, 1680], [960, 1720]]) s += `<ellipse cx="${dx}" cy="${dy}" rx="30" ry="8" fill="${SAND_D}"/>`;
  return s;
}
function cactus(x, y, sc) {
  const p = 'M-22,0 L-22,-200 Q-22,-232 0,-232 Q22,-232 22,-200 L22,0 Z M22,-110 L54,-110 L54,-160 Q54,-180 70,-180 Q86,-180 86,-160 L86,-96 Q86,-78 66,-78 L22,-78 Z M-22,-90 L-50,-90 L-50,-130 Q-50,-148 -64,-148 Q-78,-148 -78,-130 L-78,-74 Q-78,-58 -60,-58 L-22,-58 Z';
  return `<g transform="translate(${x} ${y}) scale(${sc})"><path d="${p}" fill="#5fae4a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
}
function zoomG(cx, cy, k, inner) { return `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(k)}) translate(${n(-cx)} ${n(-cy)})">${inner}</g>`; }
function flame(x, y, sc, t, k = 0) {
  const f = 1 + 0.15 * Math.sin(t * 18 + k);
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)} ${n(sc * f)})"><path d="M0,0 C-34,0 -40,-40 -18,-70 C-14,-48 -4,-46 0,-90 C16,-60 40,-40 30,-14 C26,-4 14,0 0,0 Z" fill="#ff8a3d" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0,-6 C-14,-6 -16,-26 -4,-40 C2,-30 14,-24 10,-12 Z" fill="#ffd23f"/></g>`;
}
function waterBottle(x, y, sc) {
  return `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-40" y="-150" width="80" height="150" rx="22" fill="#cfefff" stroke="${INK}" stroke-width="7"/>` +
    `<rect x="-40" y="-90" width="80" height="90" rx="22" fill="${WATER}"/><rect x="-40" y="-150" width="80" height="150" rx="22" fill="none" stroke="${INK}" stroke-width="7"/>` +
    `<rect x="-22" y="-182" width="44" height="34" rx="6" fill="#5fb8ec" stroke="${INK}" stroke-width="6"/></g>`;
}
function bucket(x, y, sc, level, t) {
  const cid = uid('bk');
  const p = 'M-110,-150 L110,-150 L84,0 L-84,0 Z';
  const ly = -150 + 140 * (1 - level);
  return `<g transform="translate(${x} ${y}) scale(${sc})"><defs><clipPath id="${cid}"><path d="${p}"/></clipPath></defs>` +
    `<path d="${p}" fill="#b0b8c4"/><g clip-path="url(#${cid})"><path d="M-130,${n(ly + 6 * Math.sin(t * 7))} Q0,${n(ly - 8)} 130,${n(ly + 6 * Math.cos(t * 7))} L130,10 L-130,10 Z" fill="${WATER}"/></g>` +
    `<path d="${p}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="0" cy="-150" rx="110" ry="16" fill="none" stroke="${INK}" stroke-width="7"/></g>`;
}

// ---- banana short pieces
const LEAF = '#7ccf4a', LEAF_D = '#4f9e2c', STEM = '#a9d36a', STEM_D = '#7fae45';
const BAN = '#ffd84a', BAN_D = '#f0b52a', BUD = '#8a3a6e';

// ---------------------------------------------------------------- new drawing pieces
function bananaLeaf(ang, len, flap, t) {
  const w = len * 0.26;
  const a = ang + flap * Math.sin(t * 2.2 + ang);
  return `<g transform="rotate(${n(a)})">
    <path d="M0,0 C${n(len * 0.2)},${n(-w)} ${n(len * 0.8)},${n(-w * 1.1)} ${n(len)},${n(-w * 0.15)} C${n(len * 0.8)},${n(w * 0.8)} ${n(len * 0.2)},${n(w * 0.7)} 0,0 Z" fill="${LEAF}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>
    <path d="M0,0 C${n(len * 0.4)},${n(-w * 0.25)} ${n(len * 0.75)},${n(-w * 0.25)} ${n(len)},${n(-w * 0.15)}" fill="none" stroke="${LEAF_D}" stroke-width="7" stroke-linecap="round"/>
    <path d="M${n(len * 0.45)},${n(w * 0.55)} l${n(len * 0.04)},${n(-w * 0.4)} M${n(len * 0.65)},${n(w * 0.45)} l${n(len * 0.04)},${n(-w * 0.35)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>`;
}
function bananaFruit(x, y, sc, ang = 0, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<path d="M-150,-30 C-90,80 90,80 150,-30 C120,-10 90,20 0,22 C-90,20 -120,-10 -150,-30 Z" fill="${BAN}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-110,6 C-60,50 60,50 110,6" fill="none" stroke="${BAN_D}" stroke-width="9" stroke-linecap="round"/>`;
  s += `<path d="M150,-30 l14,-26 l12,6 l-12,24 Z" fill="#7a9a3a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<circle cx="-150" cy="-30" r="9" fill="#5a3a22"/>`;
  if (o.face) {
    for (const ex of [-34, 22]) s += `<ellipse cx="${ex}" cy="20" rx="9" ry="12" fill="${INK}"/><circle cx="${ex + 3}" cy="15" r="3" fill="#fff"/>`;
    if (o.face === 'proud') s += `<path d="M-22,42 Q-6,58 12,42" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    else s += `<ellipse cx="-6" cy="48" rx="10" ry="12" fill="${INK}"/>`;
  }
  return s + `</g>`;
}
function bananaBunch(x, y, sc, t) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M0,0 C30,60 40,180 30,300" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M0,0 C30,60 40,180 30,300" fill="none" stroke="${STEM_D}" stroke-width="12" stroke-linecap="round"/>`;
  for (let r = 0; r < 3; r++) for (let i = -1; i <= 1; i++) s += bananaFruit(30 + i * 34, 80 + r * 70, 0.32, -70 + i * 22);
  s += `<path d="M30,300 C0,320 0,390 30,420 C60,390 60,320 30,300 Z" fill="${BUD}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  return s + `</g>`;
}
// origin = ground centre; o.h stem height, o.cut (y of cut, 0 = none), o.fall deg, o.grow sy
function bananaPlant(x, y, sc, t, o = {}) {
  const h = o.h || 700;
  const top = (o.fall !== undefined || o.cut) ? '' : '';
  const stem = (y0, y1) => {
    const wb = 52 - 16 * (y0 / -h), wt = 52 - 16 * (y1 / -h);
    let p = `<path d="M${n(-wb)},${y0} L${n(-wt)},${y1} L${n(wt)},${y1} L${n(wb)},${y0} Z" fill="${STEM}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
    for (let yy = y0 - 70; yy > y1 + 20; yy -= 90) p += `<path d="M${n(-wb + 8)},${yy + 30} Q0,${yy} ${n(wb - 8)},${yy - 26}" fill="none" stroke="${STEM_D}" stroke-width="6" stroke-linecap="round"/>`;
    return p;
  };
  const crown = () => {
    let c = '';
    const L = [[-160, 420], [-120, 460], [-60, 380], [-20, 460], [30, 420], [-200, 330]];
    for (const [a, len] of L) c += `<g transform="translate(0 ${-h})">${bananaLeaf(a, len, 3, t)}</g>`;
    c += bananaBunch(10, -h + 40, 0.9, t);
    return c;
  };
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)} ${n(sc * (o.grow || 1))})">`;
  if (o.cut) {
    s += stem(0, -o.cut);
    s += `<ellipse cx="0" cy="${-o.cut}" rx="${n(52 - 16 * (o.cut / h))}" ry="14" fill="#dff0b8" stroke="${INK}" stroke-width="6"/>`;
    s += `<g transform="translate(46 ${-o.cut}) rotate(${n(o.fall || 0)}) translate(-46 ${o.cut})">${stem(-o.cut, -h)}${crown()}</g>`;
  } else s += stem(0, -h) + crown();
  if (o.crown) s += popG(0, -h - 120, o.crown, `<path d="M-70,0 L-80,-80 L-35,-40 L0,-100 L35,-40 L80,-80 L70,0 Z" fill="#ffd23f" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`);
  return s + `</g>`;
}
function axe(x, y, sc, ang) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">
    <rect x="-14" y="-260" width="28" height="290" rx="12" fill="#b97d45" stroke="${INK}" stroke-width="7"/>
    <path d="M-12,-250 L-12,-200 C-60,-196 -100,-170 -110,-130 C-130,-190 -120,-260 -100,-290 C-80,-260 -40,-252 -12,-250 Z" fill="#c9ced6" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-104,-270 C-118,-230 -118,-180 -108,-150" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;
}
function crossSection(cx, cy, r, t, t0) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${STEM}" stroke="${INK}" stroke-width="10"/>`;
  const N = 7;
  for (let i = 0; i < N; i++) {
    const rr = r * (1 - (i + 1) / (N + 1));
    const k = clamp(pop(t, t0 + i * 0.09, 2.6, 7), 0, 1.1);
    if (k < 0.02) continue;
    s += `<circle cx="${cx}" cy="${cy}" r="${n(rr * k)}" fill="${i % 2 ? '#dff0b8' : '#bfe08a'}" stroke="${STEM_D}" stroke-width="6"/>`;
  }
  return s;
}
function herbPot(x, y, sc, kind) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  const lf = kind === 'mint' ? '#5fd38b' : '#4fae3a';
  const P = kind === 'mint' ? [[-30, -150, -30], [30, -160, 30], [0, -200, 0], [-40, -100, -50], [40, -105, 50]] : [[-36, -140, -40], [36, -140, 40], [0, -190, 0], [-20, -100, -70], [24, -96, 70]];
  s += `<path d="M0,-60 L0,-190" stroke="${INK}" stroke-width="14"/><path d="M0,-60 L0,-190" stroke="${LEAF_D}" stroke-width="6"/>`;
  for (const [lx, ly, a] of P) s += `<ellipse cx="${lx}" cy="${ly}" rx="${kind === 'mint' ? 30 : 34}" ry="${kind === 'mint' ? 22 : 24}" transform="rotate(${a} ${lx} ${ly})" fill="${lf}" stroke="${INK}" stroke-width="6"/>`;
  s += `<path d="M-80,-70 L80,-70 L60,0 L-60,0 Z" fill="#d9774a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="-90" y="-90" width="180" height="30" rx="8" fill="#e88a5a" stroke="${INK}" stroke-width="7"/>`;
  return s + `</g>`;
}
function blender(x, y, sc, t, spin, fill) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-110,0 L110,0 L95,-130 L-95,-130 Z" fill="#e8413a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="0" cy="-64" r="26" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  const lv = -150 - 300 * fill;
  const c = uid('bl');
  s += `<defs><clipPath id="${c}"><path d="M-90,-130 L-120,-480 L120,-480 L90,-130 Z"/></clipPath></defs>`;
  s += `<g clip-path="url(#${c})"><rect x="-130" y="${n(lv)}" width="260" height="${n(-lv)}" fill="#d6e86a"/>`;
  for (let i = 0; i < 4; i++) {
    const a = t * spin * 7 + i * 1.6;
    s += `<ellipse cx="${n(60 * Math.cos(a))}" cy="${n(lv + 60 + 80 * i * fill)}" rx="34" ry="12" fill="${i % 2 ? '#9fd35a' : '#ffe27a'}" opacity="0.9"/>`;
  }
  s += `</g><path d="M-90,-130 L-120,-480 L120,-480 L90,-130 Z" fill="#cfefff" fill-opacity="0.25" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-80,-180 L-100,-420" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.8"/>`;
  s += `<rect x="-132" y="-510" width="264" height="40" rx="14" fill="#3d3d46" stroke="${INK}" stroke-width="8"/>`;
  return s + `</g>`;
}
function jungleBg() {
  let s = `<rect width="${W}" height="${H}" fill="url(#sky2)"/>`;
  s += `<circle cx="880" cy="300" r="110" fill="#ffe27a"/>`;
  s += `<path d="M0,1180 C200,1080 420,1150 600,1090 C800,1030 950,1120 1080,1080 L1080,1500 L0,1500 Z" fill="#b8e39a"/>`;
  s += `<rect x="0" y="1460" width="${W}" height="460" fill="#8fcf5f"/><line x1="0" y1="1460" x2="${W}" y2="1460" stroke="${INK}" stroke-width="6"/>`;
  return s;
}
const zoom = (cx, cy, z, inner) => `<g transform="translate(${n(cx)} ${n(cy)}) scale(${n(z)}) translate(${n(-cx)} ${n(-cy)})">${inner}</g>`;


// ---- lightning short pieces: sunFace, boltShape, stormCloud, degreeCounter, shockRings, nightBg, dayBg, flashAt
const SUN = '#ffcf3a', SUN_D = '#ff9f1c', BOLT = '#fff27a', BOLT_D = '#ffd23f', STORM = '#3a4466', STORM_D = '#2a3150';
function sunFace(x, y, sc, t, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (let i = 0; i < 12; i++) {
    const a = i * 30 + t * 20, L = 60 + 14 * Math.sin(t * 6 + i);
    s += `<g transform="rotate(${n(a)})"><path d="M-22,-150 L0,${n(-170 - L)} L22,-150 Z" fill="${o.rays || SUN_D}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
  }
  s += `<circle r="150" fill="${o.fill || SUN}" stroke="${INK}" stroke-width="9"/><circle cx="-40" cy="-50" r="80" fill="${o.fill ? '#fff' : '#ffe27a'}" opacity="0.6"/>`;
  const m = o.mood || 'happy';
  if (o.shades) {
    s += `<path d="M-110,-40 L110,-40 L100,-10 Q70,30 25,0 L-25,0 Q-70,30 -100,-10 Z" fill="${INK}"/><path d="M-80,-30 L-50,-30" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
  } else {
    for (const ex of [-50, 50]) s += m === 'shock' ? `<circle cx="${ex}" cy="-20" r="22" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="${ex}" cy="-20" r="9" fill="${INK}"/>` : `<ellipse cx="${ex}" cy="-20" rx="14" ry="20" fill="${INK}"/><circle cx="${ex + 5}" cy="-27" r="5" fill="#fff"/>`;
  }
  if (m === 'shock') s += `<ellipse cx="0" cy="60" rx="24" ry="30" fill="${INK}"/>`;
  else if (m === 'smug') s += `<path d="M-40,50 Q10,80 50,40" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  else s += `<path d="M-50,40 Q0,95 50,40 Z" fill="${INK}"/><path d="M-26,62 Q0,80 26,62" fill="${SKIN_PINK}"/>`;
  s += `<circle cx="-95" cy="40" r="20" fill="#ff8a3d" opacity="0.5"/><circle cx="95" cy="40" r="20" fill="#ff8a3d" opacity="0.5"/>`;
  return s + `</g>`;
}
function boltShape(x, y, sc, ang = 0, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  if (o.glow) s += `<path d="M30,-220 L-80,20 L-10,20 L-50,220 L90,-40 L15,-40 L60,-220 Z" fill="${BOLT}" opacity="${n(0.35 * o.glow)}" transform="scale(1.35)"/>`;
  s += `<path d="M30,-220 L-80,20 L-10,20 L-50,220 L90,-40 L15,-40 L60,-220 Z" fill="${BOLT}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  s += `<path d="M38,-190 L-40,0" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
  if (o.face) {
    s += `<ellipse cx="-10" cy="-40" rx="10" ry="14" fill="${INK}"/><ellipse cx="34" cy="-40" rx="10" ry="14" fill="${INK}"/>`;
    s += `<path d="M-30,-70 L0,-58 M54,-70 L24,-58" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    s += o.face === 'grin' ? `<path d="M-14,-10 Q12,14 40,-10 Z" fill="${INK}"/>` : `<path d="M-10,-6 Q12,4 34,-6" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
function stormCloud(x, y, sc, t) {
  let s = `<g transform="translate(${n(x + 6 * Math.sin(t * 1.3))} ${n(y)}) scale(${n(sc)})">`;
  for (const [cx, cy, r] of [[-150, 20, 100], [-50, -40, 130], [80, -20, 120], [170, 30, 90], [0, 40, 120]]) s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${STORM}" stroke="${INK}" stroke-width="9"/>`;
  for (const [cx, cy, r] of [[-150, 20, 92], [-50, -40, 122], [80, -20, 112], [170, 30, 82], [0, 40, 112]]) s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${STORM}"/>`;
  s += `<path d="M-120,-30 Q-50,-90 20,-60" fill="none" stroke="#56628a" stroke-width="14" stroke-linecap="round"/>`;
  return s + `</g>`;
}
function degreeCounter(x, y, sc, val, col) {
  return popG(x, y, sc, txt(0, 0, Math.round(val).toLocaleString('en-US') + '°F', 120, col, { stroke: INK, sw: 12 }));
}
function shockRings(x, y, t, t0, n0 = 4, maxR = 700) {
  let s = '';
  for (let i = 0; i < n0; i++) {
    const u = prog(t, t0 + i * 0.25, t0 + i * 0.25 + 1.1);
    if (u <= 0 || u >= 1) continue;
    s += `<circle cx="${x}" cy="${y}" r="${n(40 + maxR * eo(u))}" fill="none" stroke="#fff" stroke-width="${n(26 * (1 - u))}" opacity="${n(1 - u)}"/>`;
  }
  return s;
}
const nightBg = (flash = 0) => `<rect width="${W}" height="${H}" fill="${flash > 0.5 ? '#c9d4ff' : '#26304f'}"/><rect x="0" y="1480" width="${W}" height="440" fill="#3c5a3a"/><line x1="0" y1="1480" x2="${W}" y2="1480" stroke="${INK}" stroke-width="6"/>`;
const flashAt = (t, t0) => (t > t0 && t < t0 + 0.12) || (t > t0 + 0.2 && t < t0 + 0.27) ? 1 : 0;
const dayBg = () => `<rect width="${W}" height="${H}" fill="url(#sky2)"/><rect x="0" y="1480" width="${W}" height="440" fill="#8fcf5f"/><line x1="0" y1="1480" x2="${W}" y2="1480" stroke="${INK}" stroke-width="6"/>`;


// ---- space pieces (venus short): planet, orbitRing, calendarPage, cake, arrowCurve
function planet(x, y, r, col, t, o = {}) {
  const c = uid('pl');
  let s = `<g transform="translate(${n(x)} ${n(y)})"><defs><clipPath id="${c}"><circle r="${r}"/></clipPath></defs>`;
  s += `<circle r="${r}" fill="${col}" stroke="${INK}" stroke-width="${n(Math.max(6, r * 0.05))}"/>`;
  s += `<g clip-path="url(#${c})">`;
  const spin = (o.spin || 0) * t;
  for (let i = -3; i <= 3; i++) {
    const yy = i * r * 0.28, off = ((spin * r + i * 37) % (2 * r)) - r;
    s += `<path d="M${n(-r * 1.2 + off)},${n(yy)} q${n(r * 0.4)},${n(-r * 0.08)} ${n(r * 0.8)},0 t${n(r * 0.8)},0 t${n(r * 0.8)},0" fill="none" stroke="${o.band || '#000'}" stroke-opacity="0.13" stroke-width="${n(r * 0.1)}"/>`;
  }
  s += `<circle cx="${n(r * 0.35)}" cy="${n(r * 0.25)}" r="${n(r)}" fill="#000" opacity="0.12"/></g>`;
  s += `<circle cx="${n(-r * 0.4)}" cy="${n(-r * 0.4)}" r="${n(r * 0.18)}" fill="#fff" opacity="0.5"/>`;
  if (o.face) {
    const e = r * 0.09;
    s += `<ellipse cx="${n(-r * 0.25)}" cy="${n(-r * 0.05)}" rx="${n(e)}" ry="${n(e * 1.4)}" fill="${INK}"/><ellipse cx="${n(r * 0.25)}" cy="${n(-r * 0.05)}" rx="${n(e)}" ry="${n(e * 1.4)}" fill="${INK}"/>`;
    if (o.face === 'sleepy') s = s.replace(/<ellipse cx="[^"]*" cy="[^"]*" rx="[^"]*" ry="[^"]*" fill="#1c1c1e"\/>/g, '') + `<path d="M${n(-r * 0.35)},${n(-r * 0.05)} q${n(r * 0.1)},${n(r * 0.08)} ${n(r * 0.2)},0 M${n(r * 0.15)},${n(-r * 0.05)} q${n(r * 0.1)},${n(r * 0.08)} ${n(r * 0.2)},0" fill="none" stroke="${INK}" stroke-width="${n(r * 0.04)}" stroke-linecap="round"/>`;
    s += o.face === 'happy' || o.face === 'sleepy' ? `<path d="M${n(-r * 0.2)},${n(r * 0.2)} Q0,${n(r * 0.38)} ${n(r * 0.2)},${n(r * 0.2)}" fill="none" stroke="${INK}" stroke-width="${n(r * 0.05)}" stroke-linecap="round"/>` : `<ellipse cx="0" cy="${n(r * 0.28)}" rx="${n(r * 0.08)}" ry="${n(r * 0.11)}" fill="${INK}"/>`;
  }
  return s + `</g>`;
}
function orbitRing(cx, cy, rx, ry, u = 1) {
  const len = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="6" stroke-dasharray="18 16" stroke-dashoffset="0" pathLength="${n(len)}" style="stroke-dasharray:${n(len * u)} ${n(len)}"/>`;
}
function calendarPage(x, y, sc, big, small, col = '#e8413a', ang = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<rect x="-130" y="-150" width="260" height="290" rx="22" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M-130,-128 Q-130,-150 -108,-150 L108,-150 Q130,-150 130,-128 L130,-70 L-130,-70 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<circle cx="-70" cy="-150" r="12" fill="${INK}"/><circle cx="70" cy="-150" r="12" fill="${INK}"/>`;
  s += txt(0, -94, small, 40, '#fff') + txt(0, 60, big, Math.min(120, 360 / big.length), INK);
  return s + `</g>`;
}
function cake(x, y, sc, t, lit = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<ellipse cx="0" cy="10" rx="170" ry="30" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M-130,0 L-130,-130 L130,-130 L130,0 Z" fill="#f7b2c8" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M-130,-130 Q-110,-90 -90,-130 Q-70,-90 -50,-130 Q-30,-90 -10,-130 Q10,-90 30,-130 Q50,-90 70,-130 Q90,-90 110,-130 Q120,-100 130,-130" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  for (const cx of [-60, 0, 60]) {
    s += `<rect x="${cx - 9}" y="-200" width="18" height="70" fill="#8fd3ff" stroke="${INK}" stroke-width="6"/>`;
    if (lit > 0.05) s += `<path d="M${cx},${n(-246 - 6 * Math.sin(t * 14 + cx))} Q${cx + 16},-218 ${cx},-206 Q${cx - 16},-218 ${cx},${n(-246 - 6 * Math.sin(t * 14 + cx))} Z" fill="#ffb347" stroke="${INK}" stroke-width="5" transform="scale(1 ${n(lit)})" transform-origin="${cx} -206"/>`;
  }
  return s + `</g>`;
}
function arrowCurve(cx, cy, r, a0, a1, col = '#ffd23f') {
  const p = (a) => [cx + r * Math.cos(a * D2R), cy + r * Math.sin(a * D2R)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  const big = Math.abs(a1 - a0) > 180 ? 1 : 0, sw = a1 > a0 ? 1 : 0;
  const tang = (a1 + (sw ? 90 : -90));
  const h = (d) => [x1 + 34 * Math.cos((tang + d) * D2R), y1 + 34 * Math.sin((tang + d) * D2R)];
  const [ha, hb] = [h(150), h(-150)];
  return `<path d="M${n(x0)},${n(y0)} A${r},${r} 0 ${big} ${sw} ${n(x1)},${n(y1)}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${n(x0)},${n(y0)} A${r},${r} 0 ${big} ${sw} ${n(x1)},${n(y1)}" fill="none" stroke="${col}" stroke-width="11" stroke-linecap="round"/><path d="M${n(ha[0])},${n(ha[1])} L${n(x1)},${n(y1)} L${n(hb[0])},${n(hb[1])}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
}


// ---- batch 2026-11-16: snowman, mountain, greatWall, skyscraper, coin, radioWaves, molecules, tvSet, shadeHalf, tiltAxis
function snowman(x, y, sc, t) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<circle cy="-90" r="110" fill="#fff" stroke="${INK}" stroke-width="8"/><circle cy="-260" r="80" fill="#fff" stroke="${INK}" stroke-width="8"/><circle cy="-390" r="60" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  s += `<circle cx="-20" cy="-400" r="8" fill="${INK}"/><circle cx="20" cy="-400" r="8" fill="${INK}"/><path d="M0,-385 L50,-375 L0,-370 Z" fill="#ff8a3d" stroke="${INK}" stroke-width="4"/>`;
  s += `<path d="M-50,-445 L50,-445 L40,-520 L-40,-520 Z" fill="${INK}"/><rect x="-62" y="-452" width="124" height="14" rx="6" fill="${INK}"/>`;
  s += `<path d="M-78,-250 L-170,${n(-310 - 15 * Math.sin(t * 5))}" stroke="#7a4a2a" stroke-width="10" stroke-linecap="round"/><path d="M78,-250 L170,-300" stroke="#7a4a2a" stroke-width="10" stroke-linecap="round"/>`;
  s += `<path d="M-58,-330 Q0,-300 58,-330" fill="none" stroke="#e8413a" stroke-width="22" stroke-linecap="round"/>`;
  return s + `</g>`;
}
function mountain(x, baseY, w, h, col = '#8a7f74', snow = true, o = {}) {
  const top = baseY - h, hw = w / 2;
  let s = `<path d="M${n(x - hw)},${n(baseY)} L${n(x - hw * 0.35)},${n(baseY - h * 0.55)} L${n(x - hw * 0.15)},${n(baseY - h * 0.5)} L${n(x)},${n(top)} L${n(x + hw * 0.3)},${n(baseY - h * 0.6)} L${n(x + hw * 0.45)},${n(baseY - h * 0.52)} L${n(x + hw)},${n(baseY)} Z" fill="${col}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  if (snow) s += `<path d="M${n(x - hw * 0.22)},${n(top + h * 0.25)} L${n(x)},${n(top)} L${n(x + hw * 0.2)},${n(top + h * 0.22)} L${n(x + hw * 0.08)},${n(top + h * 0.28)} L${n(x - hw * 0.04)},${n(top + h * 0.2)} L${n(x - hw * 0.12)},${n(top + h * 0.3)} Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  if (o.flag) s += `<line x1="${n(x)}" y1="${n(top)}" x2="${n(x)}" y2="${n(top - 90)}" stroke="${INK}" stroke-width="7"/><path d="M${n(x)},${n(top - 90)} L${n(x + 60)},${n(top - 72)} L${n(x)},${n(top - 54)} Z" fill="${o.flag}" stroke="${INK}" stroke-width="5"/>`;
  return s;
}
function greatWall(y, t, col = '#c9a46a', amp = 60) {
  let p = '', q = '';
  for (let i = 0; i <= 24; i++) { const xx = -40 + i * 48, yy = y + amp * Math.sin(i * 0.6); p += `${i ? 'L' : 'M'}${n(xx)},${n(yy)} `; q = `L${n(xx)},${n(yy + 40)} ` + q; }
  let s = `<path d="${p}${q}Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  for (let i = 0; i <= 24; i += 2) { const xx = -40 + i * 48, yy = y + amp * Math.sin(i * 0.6); s += `<rect x="${n(xx - 12)}" y="${n(yy - 22)}" width="24" height="24" fill="${col}" stroke="${INK}" stroke-width="5"/>`; }
  for (const i of [4, 12, 20]) { const xx = -40 + i * 48, yy = y + amp * Math.sin(i * 0.6); s += `<rect x="${n(xx - 34)}" y="${n(yy - 70)}" width="68" height="100" fill="${col}" stroke="${INK}" stroke-width="7"/><rect x="${n(xx - 10)}" y="${n(yy - 45)}" width="20" height="30" fill="${INK}"/>`; }
  return s;
}
function skyscraper(x, baseY, sc) {
  let s = `<g transform="translate(${n(x)} ${n(baseY)}) scale(${n(sc)})">`;
  s += `<rect x="-130" y="-700" width="260" height="700" fill="#b8c2d6" stroke="${INK}" stroke-width="9"/><rect x="-90" y="-900" width="180" height="200" fill="#c9d1e2" stroke="${INK}" stroke-width="9"/>`;
  s += `<rect x="-55" y="-1040" width="110" height="140" fill="#d6dcea" stroke="${INK}" stroke-width="9"/><path d="M-30,-1040 L0,-1130 L30,-1040 Z" fill="#d6dcea" stroke="${INK}" stroke-width="8"/><line x1="0" y1="-1130" x2="0" y2="-1250" stroke="${INK}" stroke-width="10"/>`;
  for (let r = 0; r < 12; r++) for (let c = 0; c < 4; c++) s += `<rect x="${-105 + c * 58}" y="${-670 + r * 55}" width="34" height="30" fill="${(r * 3 + c) % 5 ? '#ffe27a' : '#6b7896'}" stroke="${INK}" stroke-width="3"/>`;
  return s + `</g>`;
}
function coin(x, y, r, flip = 0) {
  const sy = Math.abs(Math.cos(flip)) * 0.85 + 0.15;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(1 ${n(sy)})"><circle r="${n(r)}" fill="#c8743a" stroke="${INK}" stroke-width="${n(Math.max(5, r * 0.08))}"/><circle r="${n(r * 0.75)}" fill="none" stroke="#8f4f22" stroke-width="${n(r * 0.06)}"/><text x="0" y="${n(r * 0.28)}" text-anchor="middle" font-family="Arial Black, sans-serif" font-weight="900" font-size="${n(r * 0.8)}" fill="#8f4f22">1¢</text></g>`;
}
function radioWaves(x, y, t, dir = 1, col = '#ffd23f') {
  let s = '';
  for (let i = 0; i < 3; i++) { const u = (t * 1.2 + i / 3) % 1, r = 30 + 90 * u; s += `<path d="M${n(x + dir * r * 0.5)},${n(y - r)} Q${n(x + dir * r * 1.1)},${n(y)} ${n(x + dir * r * 0.5)},${n(y + r)}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" opacity="${n(1 - u)}"/>`; }
  return s;
}
function molecules(x, y, nn, gap, t, amp = 22, col = '#8fd3ff') {
  let s = '';
  for (let i = 0; i < nn; i++) { const ph = t * 6 - i * 0.9, dx = amp * Math.max(0, Math.sin(ph)); s += `<circle cx="${n(x + i * gap + dx)}" cy="${n(y)}" r="38" fill="${col}" stroke="${INK}" stroke-width="7"/><circle cx="${n(x + i * gap + dx - 12)}" cy="${n(y - 12)}" r="9" fill="#fff" opacity="0.7"/>`; }
  return s;
}
function tvSet(x, y, w, h, inner = '') {
  return `<g transform="translate(${n(x)} ${n(y)})"><rect x="${n(-w / 2 - 30)}" y="${n(-h / 2 - 30)}" width="${n(w + 60)}" height="${n(h + 60)}" rx="30" fill="#5a4636" stroke="${INK}" stroke-width="9"/><rect x="${n(-w / 2)}" y="${n(-h / 2)}" width="${n(w)}" height="${n(h)}" rx="16" fill="#101624" stroke="${INK}" stroke-width="7"/>${inner}<path d="M-60,${n(h / 2 + 30)} L-100,${n(h / 2 + 100)} M60,${n(h / 2 + 30)} L100,${n(h / 2 + 100)}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/></g>`;
}
function shadeHalf(x, y, r, ang = 0, op = 0.7) {
  const c = uid('sh');
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)})"><defs><clipPath id="${c}"><circle r="${n(r)}"/></clipPath></defs><rect x="0" y="${n(-r)}" width="${n(r)}" height="${n(2 * r)}" fill="#0b1030" opacity="${n(op)}" clip-path="url(#${c})"/></g>`;
}
function tiltAxis(x, y, r, ang = 23.4) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)})"><line x1="0" y1="${n(-r * 1.35)}" x2="0" y2="${n(r * 1.35)}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><line x1="0" y1="${n(-r * 1.35)}" x2="0" y2="${n(r * 1.35)}" stroke="#ff8a3d" stroke-width="6" stroke-linecap="round" stroke-dasharray="20 14"/></g>`;
}

// ====================================================== HELPERS from the safety-coffin short (2026-11-16)
// graveBg(t, night) cut-away ground, tombstone(x,y,sc,text), coffin(x,y,sc,t,{awake}), bell(x,y,sc,swing),
// pullString(x0,y0,x1,y1,tug), airTube(x,yTop,yBot), flag(x,y,sc,up,t), boxingGlove(x,y,sc,ang,col), boxRing(t)
function graveBg(t, night = 0, gy = 900) {
  const sky = night ? '#2a2f55' : '#bfe3ff';
  let s = `<rect width="${W}" height="${H}" fill="${sky}"/>`;
  if (night) for (let i = 0; i < 30; i++) { const r = rng(i * 7 + 3); s += `<circle cx="${n(r() * W)}" cy="${n(r() * gy * 0.8)}" r="${n(2 + r() * 3)}" fill="#fff" opacity="${n(0.4 + 0.5 * Math.abs(Math.sin(t * 1.3 + i)))}"/>`; }
  s += `<rect x="0" y="${gy}" width="${W}" height="${H - gy}" fill="#7a5233"/>`;
  for (let i = 0; i < 26; i++) { const r = rng(i * 11 + 1); s += `<ellipse cx="${n(r() * W)}" cy="${n(gy + 60 + r() * (H - gy - 80))}" rx="${n(10 + r() * 22)}" ry="${n(7 + r() * 12)}" fill="#5e3d24" opacity="0.8"/>`; }
  s += `<rect x="0" y="${gy - 30}" width="${W}" height="44" fill="#4caf50" stroke="${INK}" stroke-width="7"/>`;
  return s;
}
function tombstone(x, y, sc, text = 'RIP', ang = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<path d="M-110,0 L-110,-200 Q-110,-300 0,-300 Q110,-300 110,-200 L110,0 Z" fill="#b8bec9" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M70,-40 L70,-190 Q70,-250 10,-262" fill="none" stroke="#9aa1ad" stroke-width="10" stroke-linecap="round"/>`;
  s += txt(0, -150, text, 70, '#5b6270');
  return s + `</g>`;
}
function coffin(x, y, sc, t, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-300,-20 L-250,-90 L260,-90 L300,0 L260,90 L-250,90 Z" fill="#a0612e" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  s += `<path d="M-255,-50 L-220,-60 L235,-60 L262,0 L235,60 L-220,60 L-255,40 Z" fill="#3a2414"/>`;
  // occupant head (cut-away)
  const hx = -170;
  s += `<circle cx="${hx}" cy="0" r="52" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  if (o.awake) {
    const by = (t % 2.6) > 2.45;
    for (const ex of [-18, 18]) s += by ? `<path d="M${hx + ex - 9},-8 L${hx + ex + 9},-8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` : `<ellipse cx="${hx + ex}" cy="-8" rx="8" ry="12" fill="${INK}"/><circle cx="${hx + ex + 2}" cy="-12" r="3" fill="#fff"/>`;
    s += `<ellipse cx="${hx}" cy="24" rx="9" ry="11" fill="${INK}"/>`;
  } else {
    for (const ex of [-18, 18]) s += `<path d="M${hx + ex - 10},-8 L${hx + ex + 10},-8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  }
  s += `<path d="M-115,-40 Q60,-55 200,-30 L200,40 Q60,55 -115,40 Z" fill="#e6e9ef" stroke="${INK}" stroke-width="6"/>`;
  return s + `</g>`;
}
function bell(x, y, sc, swing = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-6" y="-150" width="12" height="160" fill="#6b4a2b" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-90,-150 L90,-150" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
  s += `<g transform="translate(60 -150) rotate(${n(swing)})">`;
  s += `<path d="M0,0 L0,14" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M-42,80 Q-40,14 0,12 Q40,14 42,80 L54,92 L-54,92 Z" fill="#f5c542" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-22,70 Q-20,32 -4,26" fill="none" stroke="#fff3b0" stroke-width="7" stroke-linecap="round"/>`;
  s += `<circle cx="${n(-swing * 0.3)}" cy="100" r="11" fill="${INK}"/></g>`;
  return s + `</g>`;
}
function pullString(x0, y0, x1, y1, tug = 0) {
  const mx = (x0 + x1) / 2 + 40 * (1 - tug), my = (y0 + y1) / 2;
  return `<path d="M${n(x0)},${n(y0)} Q${n(mx)},${n(my)} ${n(x1)},${n(y1)}" fill="none" stroke="#f3e6c8" stroke-width="8" stroke-linecap="round"/><path d="M${n(x0)},${n(y0)} Q${n(mx)},${n(my)} ${n(x1)},${n(y1)}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="6 10"/>`;
}
function airTube(x, yTop, yBot) {
  return `<rect x="${n(x - 18)}" y="${n(yTop)}" width="36" height="${n(yBot - yTop)}" fill="#9aa1ad" stroke="${INK}" stroke-width="7"/><path d="M${n(x - 18)},${n(yTop)} L${n(x - 18)},${n(yTop - 40)} Q${n(x - 18)},${n(yTop - 70)} ${n(x + 30)},${n(yTop - 70)}" fill="none" stroke="${INK}" stroke-width="7"/><path d="M${n(x + 18)},${n(yTop)} L${n(x + 18)},${n(yTop - 34)} L${n(x + 30)},${n(yTop - 34)}" fill="none" stroke="${INK}" stroke-width="7"/><rect x="${n(x - 18)}" y="${n(yTop - 70)}" width="50" height="36" fill="#9aa1ad"/><path d="M${n(x - 18)},${n(yTop - 70)} L${n(x + 32)},${n(yTop - 70)} M${n(x - 18)},${n(yTop - 34)} L${n(x + 32)},${n(yTop - 34)} M${n(x - 18)},${n(yTop - 70)} L${n(x - 18)},${n(yTop)} M${n(x + 18)},${n(yTop - 34)} L${n(x + 18)},${n(yTop)}" stroke="${INK}" stroke-width="7" fill="none"/>`;
}
function flag(x, y, sc, up, t, col = '#e8413a') {
  const h = 260 * sc, fy = y - lerp(40, h - 10, clamp(up));
  const w = Math.sin(t * 8) * 10;
  return `<line x1="${n(x)}" y1="${n(y)}" x2="${n(x)}" y2="${n(y - h)}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M${n(x)},${n(fy)} Q${n(x + 60 * sc)},${n(fy - 14 + w)} ${n(x + 120 * sc)},${n(fy + 6)} L${n(x + 120 * sc)},${n(fy + 76 * sc)} Q${n(x + 60 * sc)},${n(fy + 60 * sc + w)} ${n(x)},${n(fy + 70 * sc)} Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
}
function boxingGlove(x, y, sc, ang = 0, col = '#e8413a') {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<rect x="-70" y="60" width="140" height="90" rx="20" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M-90,70 Q-120,-40 -60,-110 Q0,-150 70,-110 Q120,-70 100,0 Q90,60 60,70 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-100,20 Q-150,0 -130,-50 Q-110,-80 -70,-50" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-40,-90 Q10,-115 50,-85" fill="none" stroke="#ff9a90" stroke-width="12" stroke-linecap="round"/>`;
  return s + `</g>`;
}
function boxRing(t) {
  let s = `<rect width="${W}" height="${H}" fill="#2b2140"/>`;
  s += `<path d="M0,0 L540,0 L380,1300 Z" fill="#fff" opacity="0.06"/><path d="M1080,0 L540,0 L700,1300 Z" fill="#fff" opacity="0.06"/>`;
  s += `<rect x="0" y="1300" width="${W}" height="620" fill="#3d7bd9"/>`;
  for (const [yy, c] of [[1000, '#e8413a'], [1110, '#fff'], [1220, '#e8413a']]) s += `<rect x="-10" y="${yy}" width="${W + 20}" height="22" fill="${c}" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="60" y="900" width="40" height="420" fill="#ccc" stroke="${INK}" stroke-width="7"/><rect x="980" y="900" width="40" height="420" fill="#ccc" stroke="${INK}" stroke-width="7"/>`;
  return s;
}

// ====================================================== HELPERS from the old-times batch (2026-11-16)
// brickRow(t, night, gy) street of houses, window(x,y,sc,lit), longPole(x0,y0,len,ang), lobster(x,y,sc,t,ang,col),
// prisonBars(x,y,w,h), plate(x,y,sc), bicorne(x,y,sc,ang), heightChart(x,y,sc), penny(x,y,r), peaShot(x0,y0,x1,y1,u)
function brickRow(t, night = 1, gy = 1300) {
  let s = `<rect width="${W}" height="${H}" fill="${night ? '#24294d' : '#bfe3ff'}"/>`;
  if (night) for (let i = 0; i < 25; i++) { const r = rng(i * 5 + 9); s += `<circle cx="${n(r() * W)}" cy="${n(r() * 300)}" r="${n(2 + r() * 3)}" fill="#fff" opacity="${n(0.4 + 0.5 * Math.abs(Math.sin(t * 1.4 + i)))}"/>`; }
  s += `<rect x="0" y="340" width="${W}" height="${gy - 340}" fill="#a5523a" stroke="${INK}" stroke-width="8"/>`;
  for (let y = 380; y < gy; y += 60) for (let x = (y / 60) % 2 ? 0 : 60; x < W; x += 120) s += `<rect x="${x}" y="${y}" width="110" height="50" fill="none" stroke="#8a4230" stroke-width="5"/>`;
  s += `<path d="M-20,340 L540,170 L1100,340 Z" fill="#4a3b52" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<rect x="0" y="${gy}" width="${W}" height="${H - gy}" fill="#6b6f7a"/><line x1="0" y1="${gy}" x2="${W}" y2="${gy}" stroke="${INK}" stroke-width="8"/>`;
  return s;
}
function window_(x, y, sc, lit = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-90" y="-120" width="180" height="240" fill="${lit ? '#ffe28a' : '#2b3a5c'}" stroke="${INK}" stroke-width="9"/>`;
  s += `<path d="M0,-120 L0,120 M-90,0 L90,0" stroke="${INK}" stroke-width="8"/><rect x="-104" y="118" width="208" height="20" fill="#ddd" stroke="${INK}" stroke-width="6"/>`;
  return s + `</g>`;
}
function longPole(x0, y0, len, ang) {
  const x1 = x0 + len * Math.cos(ang * D2R), y1 = y0 + len * Math.sin(ang * D2R);
  return `<line x1="${n(x0)}" y1="${n(y0)}" x2="${n(x1)}" y2="${n(y1)}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><line x1="${n(x0)}" y1="${n(y0)}" x2="${n(x1)}" y2="${n(y1)}" stroke="#d9b36b" stroke-width="10" stroke-linecap="round"/><circle cx="${n(x1)}" cy="${n(y1)}" r="16" fill="#8a5a2b" stroke="${INK}" stroke-width="6"/>`;
}
function peaShot(x0, y0, x1, y1, u) {
  if (u <= 0 || u >= 1) return '';
  const x = lerp(x0, x1, u), y = lerp(y0, y1, u) - 80 * Math.sin(Math.PI * u);
  return `<circle cx="${n(x)}" cy="${n(y)}" r="14" fill="#7bc043" stroke="${INK}" stroke-width="5"/>`;
}
function lobster(x, y, sc, t, ang = 0, col = '#e8413a') {
  const w = Math.sin(t * 6) * 8;
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  for (const sd of [-1, 1]) {
    for (let i = 0; i < 3; i++) s += `<path d="M${sd * 30},${-10 + i * 30} L${sd * 90},${10 + i * 34}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
    s += `<path d="M${sd * 30},-60 Q${sd * 90},-110 ${sd * 80},-170" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="round"/><path d="M${sd * 30},-60 Q${sd * 90},-110 ${sd * 80},-170" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round" opacity="0" />`;
    s += `<g transform="translate(${sd * 80} -190) rotate(${n(sd * (10 + w))})"><path d="M0,30 Q${sd * -50},-10 ${sd * -20},-70 L0,-20 L${sd * 10},-75 Q${sd * 50},-20 0,30 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g>`;
    s += `<path d="M${sd * 14},-110 Q${sd * 60},-260 ${sd * 140},-300" fill="none" stroke="${INK}" stroke-width="5"/>`;
  }
  s += `<path d="M-40,-80 Q-48,30 -30,90 L30,90 Q48,30 40,-80 Q0,-120 -40,-80 Z" fill="${col}" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M-30,90 L-26,130 L26,130 L30,90 M-26,130 L-22,165 L22,165 L26,130 M-22,165 L-40,210 L40,210 L22,165" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<circle cx="-16" cy="-70" r="9" fill="${INK}"/><circle cx="16" cy="-70" r="9" fill="${INK}"/><circle cx="-13" cy="-73" r="3" fill="#fff"/><circle cx="19" cy="-73" r="3" fill="#fff"/>`;
  return s + `</g>`;
}
function prisonBars(x, y, w, h) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="10"/>`;
  for (let bx = x + 60; bx < x + w; bx += 90) s += `<rect x="${bx - 9}" y="${y}" width="18" height="${h}" fill="#7d8592" stroke="${INK}" stroke-width="5"/>`;
  s += `<rect x="${x}" y="${y + h * 0.3}" width="${w}" height="20" fill="#7d8592" stroke="${INK}" stroke-width="5"/>`;
  return s;
}
function plate(x, y, sc) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><ellipse cx="0" cy="0" rx="230" ry="70" fill="#fff" stroke="${INK}" stroke-width="8"/><ellipse cx="0" cy="-4" rx="160" ry="44" fill="none" stroke="#d5dbe4" stroke-width="6"/></g>`;
}
function bicorne(x, y, sc, ang = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><path d="M-170,20 Q-120,-30 -60,-80 Q0,-120 60,-80 Q120,-30 170,20 Q0,-10 -170,20 Z" fill="#1f2433" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="40" cy="-40" r="22" fill="#3d7bd9" stroke="#fff" stroke-width="6"/><circle cx="40" cy="-40" r="8" fill="#e8413a"/></g>`;
}
function heightChart(x, y, sc) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-60" y="-1000" width="120" height="1000" fill="#fff8e6" stroke="${INK}" stroke-width="7"/>`;
  for (let i = 0; i <= 20; i++) { const yy = -i * 50; s += `<line x1="-60" y1="${yy}" x2="${i % 2 ? -25 : 0}" y2="${yy}" stroke="${INK}" stroke-width="5"/>`; }
  return s + `</g>`;
}
function penny(x, y, r) { return coin(x, y, r, 0); }

// ====================================================== HELPERS: vikings + pirates (2026-11-16)
// Head-wear sits on guy(x, y, sc): pass (x, y, sc) of the guy.
// hornHelmet(x,y,sc,horns=1), ironHelmet(x,y,sc), eyePatch(x,y,sc,side) side 1 = right eye, -1 = left eye,
// bandana(x,y,sc,col), operaStage(t, open), shipDeck(t, dark), lantern(x,y,sc,t)
function hornHelmet(gx, gy, sc, horns = 1) {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)}) translate(0 -24)">`;
  if (horns) for (const sd of [-1, 1]) s += `<path d="M${sd * 60},-340 Q${sd * 120},-350 ${sd * 125},-430 Q${sd * 128},-470 ${sd * 110},-490 Q${sd * 100},-420 ${sd * 50},-372 Z" fill="#f3ead2" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-78,-318 Q-80,-392 0,-396 Q80,-392 78,-318 Z" fill="#9aa1ad" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<rect x="-84" y="-330" width="168" height="22" rx="8" fill="#7d8592" stroke="${INK}" stroke-width="7"/>`;
  s += `<path d="M-40,-385 Q-20,-394 0,-394" fill="none" stroke="#d5dbe4" stroke-width="8" stroke-linecap="round"/>`;
  return s + `</g>`;
}
function ironHelmet(gx, gy, sc) {
  let s = hornHelmet(gx, gy, sc, 0);
  s += `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)}) translate(0 -24)"><rect x="-26" y="-316" width="16" height="44" rx="6" fill="#7d8592" stroke="${INK}" stroke-width="6"/><path d="M0,-394 L0,-332" stroke="${INK}" stroke-width="6"/></g>`;
  return s;
}
function eyePatch(gx, gy, sc, side = 1) {
  const ex = side > 0 ? 0 : -34;
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-72,-338 L${ex},-306 L72,-280" fill="none" stroke="${INK}" stroke-width="7"/><ellipse cx="${ex}" cy="-304" rx="22" ry="20" fill="${INK}"/></g>`;
}
function bandana(gx, gy, sc, col = '#e8413a') {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-74,-320 Q-76,-382 0,-384 Q76,-382 74,-320 Q0,-344 -74,-320 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M70,-330 L110,-300 L96,-350 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="-30" cy="-362" r="7" fill="#fff"/><circle cx="20" cy="-366" r="7" fill="#fff"/></g>`;
}
function operaStage(t, open = 1) {
  let s = `<rect width="${W}" height="${H}" fill="#2b1a2e"/>`;
  s += `<ellipse cx="540" cy="1500" rx="420" ry="90" fill="#fff6c9" opacity="0.25"/>`;
  s += `<rect x="0" y="1480" width="${W}" height="440" fill="#7a4a2a" stroke="${INK}" stroke-width="8"/>`;
  const cw = lerp(540, 200, clamp(open));
  for (const sd of [0, 1]) {
    const x0 = sd ? W - cw : 0;
    s += `<rect x="${n(x0)}" y="0" width="${n(cw)}" height="1500" fill="#c0283a" stroke="${INK}" stroke-width="8"/>`;
    for (let i = 1; i < 5; i++) s += `<line x1="${n(x0 + cw * i / 5)}" y1="0" x2="${n(x0 + cw * i / 5)}" y2="1500" stroke="#8e1b2a" stroke-width="10"/>`;
  }
  s += `<path d="M0,0 L${W},0 L${W},150 Q810,220 540,150 Q270,220 0,150 Z" fill="#a51f30" stroke="${INK}" stroke-width="8"/>`;
  return s;
}
function shipDeck(t, dark = 0) {
  if (dark) {
    let s = `<rect width="${W}" height="${H}" fill="#1a1410"/>`;
    for (let y = 300; y < H; y += 110) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#2c2018" stroke-width="10"/>`;
    return s;
  }
  let s = `<rect width="${W}" height="${H}" fill="#9fd6ff"/><circle cx="880" cy="440" r="90" fill="#ffe14d" stroke="${INK}" stroke-width="7"/>`;
  s += `<path d="M0,900 Q135,${n(870 + 10 * Math.sin(t * 2))} 270,900 T540,900 T810,900 T1080,900 L1080,1000 L0,1000 Z" fill="#3d7bd9"/>`;
  s += `<rect x="0" y="1000" width="${W}" height="920" fill="#a0612e" stroke="${INK}" stroke-width="8"/>`;
  for (let y = 1080; y < H; y += 90) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#7a4a22" stroke-width="7"/>`;
  s += `<rect x="0" y="960" width="${W}" height="50" fill="#7a4a22" stroke="${INK}" stroke-width="8"/>`;
  return s;
}
function lantern(x, y, sc, t) {
  const g = 0.5 + 0.15 * Math.sin(t * 9);
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><circle cx="0" cy="40" r="140" fill="#ffd27a" opacity="${n(g * 0.35)}"/><path d="M-40,-20 L40,-20 L30,100 L-30,100 Z" fill="#ffe28a" stroke="${INK}" stroke-width="7"/><rect x="-48" y="-40" width="96" height="24" fill="#555" stroke="${INK}" stroke-width="6"/><path d="M-20,-40 Q0,-80 20,-40" fill="none" stroke="${INK}" stroke-width="6"/></g>`;
}

// ---- ostrich short (2026-11-18) ----
const OST_SK = '#f4a6a0', OST_BK = '#2b2b30', OST_WH = '#fbf7ef';
function ostrich(x, y, sc, o = {}) {
  // feet at (x,y), faces right. o: t, dip 0..1 (head down into a hole at +300,0), run 0..1, kick 0..1, mood calm|smug|scared|gasp, flip
  const t = o.t || 0, dip = clamp(o.dip || 0), run = o.run || 0, kick = clamp(o.kick || 0), mood = o.mood || 'calm';
  const SK = o.skin || OST_SK, BK = o.body || OST_BK, WH = o.plume || OST_WH, WG = o.wing || '#45454c', BK1 = o.beak || '#f0b04a', BK2 = o.beak2 || '#e79a35';
  const ph = t * 7 * 2 * Math.PI;
  const bob = run * 12 * Math.abs(Math.sin(ph)) + 4 * Math.sin(t * 2.2) * (1 - run);
  const leg = (hx, k, front) => {
    let sw = run * 70 * Math.sin(ph + k), fy = -run * 30 * Math.max(0, Math.sin(ph + k + 1.5));
    let kx = hx + 26 + sw * 0.4, ky = -150 - bob * 0.5, fx = hx + sw, fyy = fy;
    if (front && kick > 0) { kx = lerp(kx, hx + 120, kick); ky = lerp(ky, -230, kick); fx = lerp(fx, hx + 250, kick); fyy = lerp(fyy, -170, kick); }
    let s = `<path d="M${hx},${n(-270 - bob)} L${n(kx)},${n(ky)}" stroke="${INK}" stroke-width="58" stroke-linecap="round"/><path d="M${hx},${n(-270 - bob)} L${n(kx)},${n(ky)}" stroke="${SK}" stroke-width="44" stroke-linecap="round"/>`;
    s += `<path d="M${n(kx)},${n(ky)} L${n(fx)},${n(fyy - 10)}" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M${n(kx)},${n(ky)} L${n(fx)},${n(fyy - 10)}" stroke="${SK}" stroke-width="17" stroke-linecap="round"/>`;
    const fa = front ? -60 * kick : 0;
    s += `<g transform="translate(${n(fx)} ${n(fyy - 6)}) rotate(${n(fa)})"><path d="M-14,0 Q10,-18 52,-4 Q60,8 44,10 L-14,10 Z" fill="${SK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M50,-2 L64,4 L50,10" fill="#fff" stroke="${INK}" stroke-width="4"/></g>`;
    return s;
  };
  let s = leg(-40, Math.PI, false);
  // body
  let b = '';
  const fl = [];
  for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; fl.push(`${n(150 * Math.cos(a))},${n(-330 + 100 * Math.sin(a) * (i % 2 ? 1.12 : 1))}`); }
  b += `<path d="M-150,-330 C-150,-430 140,-450 165,-340 C175,-280 120,-240 40,-238 L-20,-240 Q-60,-215 -90,-245 Q-120,-225 -140,-262 Q-175,-262 -160,-300 Z" fill="${BK}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  // tail plume + wing
  const tw = 6 * Math.sin(t * 4);
  b += `<path d="M-140,-380 Q-230,${n(-430 + tw)} -235,${n(-360 + tw)} Q-215,-350 -232,-320 Q-200,-300 -150,-312 Z" fill="${WH}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const wf = run ? 14 * Math.sin(ph * 0.5) : 0;
  b += `<path d="M-60,-370 Q30,${n(-395 - wf)} 110,-330 Q60,-300 20,-305 Q0,-280 -30,-300 Q-60,-285 -70,-320 Z" fill="${WG}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  b += `<path d="M60,-312 Q90,-300 110,-330 Q100,-296 78,-290 Z" fill="${WH}" stroke="${INK}" stroke-width="5"/>`;
  if (o.bodyX) b += o.bodyX;
  s += `<g transform="translate(0 ${n(-bob)})">${b}</g>`;
  s += leg(40, 0, true);
  // neck + head
  const n0x = 130, n0y = -370 - bob;
  const hxU = 205, hyU = -690 - bob + 6 * Math.sin(t * 2.5), hxD = 300, hyD = 52;
  const hx = lerp(hxU, hxD, eio(dip)), hy = lerp(hyU, hyD, eio(dip));
  const cx = lerp(200, 330, dip), cy = lerp(-470, -420, dip);
  const neck = `M${n0x},${n(n0y)} Q${n(cx)},${n(cy)} ${n(hx)},${n(hy)}`;
  s += `<path d="${neck}" fill="none" stroke="${INK}" stroke-width="44" stroke-linecap="round"/><path d="${neck}" fill="none" stroke="${SK}" stroke-width="30" stroke-linecap="round"/>`;
  s += `<path d="M${n0x - 10},${n(n0y + 6)} Q${n0x + 10},${n(n0y - 30)} ${n0x + 34},${n(n0y - 4)}" fill="${WH}" stroke="${INK}" stroke-width="5"/>`;
  const ha = 95 * eio(dip);
  let h = `<ellipse cx="0" cy="0" rx="44" ry="38" fill="${SK}" stroke="${INK}" stroke-width="${OUT}"/>`;
  h += `<path d="M-20,-34 q6,-22 14,-4 q8,-22 14,0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  const open = mood === 'gasp' ? 16 : 0;
  h += `<path d="M28,-4 Q80,-2 92,10 Q70,18 30,14 Z" fill="${BK1}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  h += `<path d="M30,14 Q66,${18 + open} 88,${12 + open * 0.6} Q66,${26 + open} 28,22 Z" fill="${BK2}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const er = mood === 'scared' || mood === 'gasp' ? 22 : 19, pr = mood === 'scared' ? 5 : 9;
  h += `<circle cx="6" cy="-6" r="${er}" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="12" cy="-5" r="${pr}" fill="${INK}"/><circle cx="15" cy="-9" r="3" fill="#fff"/>`;
  h += `<path d="M-6,${-6 - er} l-6,-12 M4,${-6 - er} l0,-13 M14,${-6 - er} l6,-11" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  if (mood === 'smug') h += `<path d="M${6 - er},-8 A${er},${er} 0 0 1 ${6 + er},-8 Z" fill="${SK}" stroke="${INK}" stroke-width="5"/>`;
  if (mood === 'mad') h += `<path d="M-16,-34 L28,-20" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  if (o.hat) h += o.hat;
  if (dip < 0.9) s += `<g transform="translate(${n(hx)} ${n(hy)}) rotate(${n(ha)}) scale(${n(1 - clamp((dip - 0.6) / 0.3))})">${h}</g>`;
  const fx = o.flip ? -1 : 1;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc * fx)} ${n(sc)})">${shadow(0, 0, 150, 18)}${s}</g>`;
}
function ostEgg(x, y, sc, ang = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><ellipse cx="0" cy="0" rx="34" ry="42" fill="#fff6dc" stroke="${INK}" stroke-width="6"/><ellipse cx="-10" cy="-14" rx="8" ry="12" fill="#fff"/><circle cx="12" cy="10" r="3" fill="#e9d7a8"/><circle cx="4" cy="20" r="2.5" fill="#e9d7a8"/></g>`;
}
function nestHole(x, y, sc, part, t = 0, turn = 0) {
  // part 'back' (hole + eggs) or 'front' (sand lip). Draw the ostrich between them.
  if (part === 'front') return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-200,6 Q0,64 200,6 Q216,40 170,58 Q0,92 -170,58 Q-216,40 -200,6 Z" fill="#f2cf8a" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/><ellipse cx="-90" cy="56" rx="22" ry="6" fill="#d9ad62"/><ellipse cx="80" cy="62" rx="26" ry="6" fill="#d9ad62"/></g>`;
  let s = `<ellipse cx="0" cy="0" rx="200" ry="52" fill="#8a5a2b" stroke="${INK}" stroke-width="${OUT}"/><ellipse cx="0" cy="8" rx="170" ry="36" fill="#6b4220"/>`;
  [[-110, 4], [-40, 14], [40, 10], [112, 2]].forEach(([ex, ey], i) => { s += ostEgg(ex, ey - 18, 0.85, turn * 25 * Math.sin(t * 3 + i * 1.7)); });
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">${s}</g>`;
}
function lion(x, y, sc, o = {}) {
  // feet at (x,y), faces left. o: t, mood calm|angry|scared, fly 0..1 (launched away up-right, spinning)
  const t = o.t || 0, mood = o.mood || 'angry', fly = o.fly || 0;
  const LI = '#e8a64a', MA = '#b8622a';
  let s = '';
  const lg = (lx) => `<path d="M${lx},-120 L${lx},-10" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M${lx},-120 L${lx},-10" stroke="${LI}" stroke-width="26" stroke-linecap="round"/>`;
  s += lg(60) + lg(150);
  s += `<path d="M190,-170 Q260,-190 ${n(250 + 10 * Math.sin(t * 5))},-260" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><circle cx="${n(250 + 10 * Math.sin(t * 5))}" cy="-266" r="16" fill="${MA}" stroke="${INK}" stroke-width="5"/>`;
  s += `<ellipse cx="100" cy="-150" rx="120" ry="70" fill="${LI}" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += lg(20) + lg(120);
  let m = '';
  for (let i = 0; i < 14; i++) { const a = i * Math.PI * 2 / 14; m += `${i ? 'L' : 'M'}${n(-60 + 108 * Math.cos(a))},${n(-230 + 108 * Math.sin(a))} L${n(-60 + 86 * Math.cos(a + 0.22))},${n(-230 + 86 * Math.sin(a + 0.22))} `; }
  s += `<path d="${m}Z" fill="${MA}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  s += `<circle cx="-60" cy="-230" r="66" fill="${LI}" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<circle cx="-110" cy="-284" r="18" fill="${LI}" stroke="${INK}" stroke-width="5"/><circle cx="-10" cy="-284" r="18" fill="${LI}" stroke="${INK}" stroke-width="5"/>`;
  const eyeR = mood === 'scared' ? 18 : 13;
  for (const ex of [-88, -40]) {
    s += `<circle cx="${ex}" cy="-244" r="${eyeR}" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${ex - 3}" cy="-243" r="${mood === 'scared' ? 4 : 7}" fill="${INK}"/>`;
    if (mood === 'angry') s += `<path d="M${ex - 18},${ex < -60 ? -268 : -262} L${ex + 16},${ex < -60 ? -260 : -268}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  }
  s += `<ellipse cx="-66" cy="-208" rx="14" ry="10" fill="${INK}"/>`;
  s += mood === 'scared' ? `<ellipse cx="-66" cy="-180" rx="16" ry="14" fill="#7a1f1f" stroke="${INK}" stroke-width="5"/>`
    : `<path d="M-96,-186 Q-80,-172 -66,-190 Q-52,-172 -36,-186" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-88,-182 l6,14 l6,-12 M-50,-182 l-6,14 l-6,-12" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  const fx = x + fly * 900, fy = y - fly * 1300 + fly * fly * 300, rot = fly * 540;
  return `<g transform="translate(${n(fx)} ${n(fy)}) rotate(${n(rot)} 0 -150) scale(${n(sc)})">${fly ? '' : shadow(60, 0, 150, 16)}${s}</g>`;
}
function speedLines(x, y, sc, t) {
  let s = '';
  for (let i = 0; i < 6; i++) { const yy = -340 + i * 60, off = ((t * 900 + i * 137) % 300); s += `<line x1="${n(-260 - off)}" y1="${yy}" x2="${n(-120 - off)}" y2="${yy}" stroke="${INK}" stroke-width="8" stroke-linecap="round" opacity="0.5"/>`; }
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">${s}</g>`;
}

// ---- bat / bird / gum shorts (2026-11-18) ----
function bat(x, y, sc, o = {}) {
  // centered on the body. o: t, flap 0..1, eyes 'big'|'shades'|'normal', shout 0..1, col
  const t = o.t || 0, col = o.col || '#5b4a72', dk = '#3d3150', flap = o.flap === undefined ? 1 : o.flap;
  const f = flap * Math.sin(t * 14);
  const wing = (m) => `<g transform="scale(${m} 1) rotate(${n(-25 * f)} 30 -20)"><path d="M30,-30 L235,-110 Q215,-55 185,-48 Q170,-10 135,-16 Q118,22 78,14 Q58,30 30,20 Z" fill="${dk}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/><path d="M40,-20 L200,-80 M45,-10 L140,-20 M42,0 L80,12" stroke="${col}" stroke-width="5"/></g>`;
  let s = wing(1) + wing(-1);
  s += `<ellipse cx="0" cy="0" rx="55" ry="72" fill="${col}" stroke="${INK}" stroke-width="${OUT}"/><ellipse cx="0" cy="14" rx="30" ry="40" fill="#8a77a3"/>`;
  s += `<path d="M-50,-110 L-62,-190 L-14,-128 Z M50,-110 L62,-190 L14,-128 Z" fill="${col}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  s += `<path d="M-46,-124 L-54,-168 L-24,-132 Z M46,-124 L54,-168 L24,-132 Z" fill="#f2a7c3"/>`;
  s += `<circle cx="0" cy="-95" r="60" fill="${col}" stroke="${INK}" stroke-width="${OUT}"/>`;
  const ey = o.eyes || 'normal';
  if (ey === 'shades') s += `<path d="M-52,-112 L52,-112 L46,-86 Q26,-74 8,-90 L-8,-90 Q-26,-74 -46,-86 Z" fill="${INK}"/><path d="M-36,-106 L-24,-106" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  else { const r = ey === 'big' ? 22 : 14; for (const ex of [-24, 24]) s += `<circle cx="${ex}" cy="-102" r="${r}" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${ex + 3}" cy="-100" r="${r * 0.5}" fill="${INK}"/><circle cx="${ex + 7}" cy="-106" r="${r * 0.18}" fill="#fff"/>`; }
  s += `<ellipse cx="0" cy="-72" rx="9" ry="6" fill="${INK}"/>`;
  const sh = clamp(o.shout || 0);
  s += sh > 0 ? `<ellipse cx="0" cy="-50" rx="${n(16 + 8 * sh)}" ry="${n(8 + 16 * sh)}" fill="#7a1f1f" stroke="${INK}" stroke-width="5"/>`
    : `<path d="M-18,-56 Q0,-42 18,-56" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-10,-52 l4,9 l4,-8 M2,-52 l4,9 l4,-8" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  return `<g transform="translate(${n(x)} ${n(y + 10 * Math.sin(t * 3))}) scale(${n(sc)})">${s}</g>`;
}
function mango(x, y, sc, ang = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><path d="M0,-70 C60,-70 80,10 40,60 C10,90 -50,70 -55,10 C-60,-40 -40,-70 0,-70 Z" fill="#ffb02e" stroke="${INK}" stroke-width="${OUT}"/><path d="M10,-60 C40,-50 52,-10 40,20" fill="none" stroke="#ff7a2e" stroke-width="14" stroke-linecap="round" opacity="0.6"/><path d="M0,-70 Q30,-110 70,-100 Q40,-70 0,-70 Z" fill="#5fae4a" stroke="${INK}" stroke-width="5"/></g>`;
}
function bug(x, y, sc, t = 0) {
  const w = 0.5 + 0.5 * Math.abs(Math.sin(t * 40));
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><ellipse cx="-14" cy="-22" rx="22" ry="${n(14 * w)}" fill="#dff3ff" stroke="${INK}" stroke-width="4" opacity="0.85"/><ellipse cx="14" cy="-22" rx="22" ry="${n(14 * w)}" fill="#dff3ff" stroke="${INK}" stroke-width="4" opacity="0.85"/><ellipse cx="0" cy="0" rx="20" ry="26" fill="#3a3a3a" stroke="${INK}" stroke-width="5"/><circle cx="-7" cy="-8" r="5" fill="#fff"/><circle cx="7" cy="-8" r="5" fill="#fff"/></g>`;
}
function birdie(x, y, sc, o = {}) {
  // feet at (x,y), faces right. o: t, baby, col, open 0..1 (beak), flap 0..1, mood 'happy'|'sniff'|'worried', flip
  const t = o.t || 0, col = o.col || (o.baby ? '#ffd86b' : '#5b9bd5'), bel = o.baby ? '#fff2b8' : '#f6e7c8';
  const hop = o.hop ? 14 * Math.abs(Math.sin(t * 6)) : 0;
  let s = '';
  if (!o.baby) s += `<path d="M-6,-20 L-14,0 M14,-20 L22,0" stroke="#e79a35" stroke-width="8" stroke-linecap="round"/>`;
  s += `<path d="M-70,-70 L-125,-95 L-115,-55 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<circle cx="0" cy="-80" r="80" fill="${col}" stroke="${INK}" stroke-width="${OUT}"/><ellipse cx="18" cy="-52" rx="50" ry="40" fill="${bel}"/>`;
  if (o.baby) s += `<path d="M-6,-158 q-8,-30 6,-34 M6,-158 q4,-34 20,-30 M-14,-156 q-26,-20 -18,-36" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  const fl = (o.flap || 0) * Math.sin(t * 16);
  s += `<ellipse cx="-20" cy="-70" rx="46" ry="30" transform="rotate(${n(-20 - 40 * fl)} 10 -80)" fill="${mixHex(col, '#000000', 0.15)}" stroke="${INK}" stroke-width="6"/>`;
  const op = clamp(o.open || 0);
  s += `<path d="M66,-112 L118,${n(-100 - 8 * op)} L70,-92 Z" fill="#ff9f2e" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M70,-92 L${n(112 - 6 * op)},${n(-88 + 22 * op)} L66,-78 Z" fill="#f0861e" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const mood = o.mood || 'happy', er = o.baby ? 17 : 14;
  s += `<circle cx="34" cy="-114" r="${er}" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${mood === 'sniff' ? 30 : 38}" cy="-112" r="${er * 0.55}" fill="${INK}"/><circle cx="41" cy="-117" r="3" fill="#fff"/>`;
  if (mood === 'worried') s += `<path d="M18,-140 L48,-132" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  if (mood === 'sniff') s += `<path d="M${18},-118 A16,16 0 0 1 50,-118 Z" fill="${col}" stroke="${INK}" stroke-width="5"/>`;
  if (o.baby || mood === 'happy') s += `<ellipse cx="-4" cy="-86" rx="14" ry="8" fill="#ff9aa8" opacity="0.7"/>`;
  return `<g transform="translate(${n(x)} ${n(y - hop)}) scale(${n(o.flip ? -sc : sc)} ${n(sc)})">${s}</g>`;
}
function birdNest(x, y, sc, part) {
  // 'back' then chicks then 'front'. (x,y) = rim center.
  if (part === 'front') {
    let s = `<path d="M-190,0 Q-180,110 0,120 Q180,110 190,0 Q0,40 -190,0 Z" fill="#a0703f" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
    for (let i = 0; i < 7; i++) s += `<path d="M${-170 + i * 50},${20 + (i % 2) * 20} q30,${30 + (i % 3) * 10} 70,10" fill="none" stroke="#6b4423" stroke-width="7" stroke-linecap="round"/>`;
    return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">${s}</g>`;
  }
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><ellipse cx="0" cy="0" rx="190" ry="44" fill="#6b4423" stroke="${INK}" stroke-width="${OUT}"/></g>`;
}
function branch(x, y, len, sc = 1) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M0,0 L${len},-30" stroke="${INK}" stroke-width="54" stroke-linecap="round"/><path d="M0,0 L${len},-30" stroke="#8a5a2b" stroke-width="40" stroke-linecap="round"/>` +
    [0.3, 0.7].map((u) => `<ellipse cx="${n(len * u)}" cy="${n(-30 * u - 50)}" rx="44" ry="20" transform="rotate(-30 ${n(len * u)} ${n(-30 * u - 50)})" fill="#5fae4a" stroke="${INK}" stroke-width="6"/>`).join('') + `</g>`;
}
function gumBall(x, y, sc, t = 0, mood = 'happy') {
  const sq = 1 + 0.05 * Math.sin(t * 6);
  let s = `<path d="M-62,0 C-66,-44 -30,-58 0,-52 C34,-60 70,-40 62,4 C60,44 20,54 -6,50 C-40,54 -60,36 -62,0 Z" fill="#ff8fc8" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<ellipse cx="-26" cy="-26" rx="16" ry="9" fill="#ffd1ea"/>`;
  for (const ex of [-18, 20]) s += `<circle cx="${ex}" cy="-6" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="${ex + 2}" cy="-5" r="5" fill="${INK}"/>`;
  s += mood === 'worried' ? `<path d="M-12,26 Q2,16 16,26" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
    : `<path d="M-12,18 Q2,32 16,18" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc * sq)} ${n(sc / sq)})">${s}</g>`;
}
const GUT_PTS = [[0, -640], [0, -400], [40, -330], [130, -300], [120, -230], [20, -200], [-130, -160], [130, -120], [-130, -70], [130, -20], [-130, 30], [0, 80], [0, 230]];
function gutPt(u) {
  const P = GUT_PTS, L = [];
  let tot = 0;
  for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
  let r = clamp(u) * tot;
  for (let i = 0; i < L.length; i++) { if (r <= L[i]) { const a = r / L[i]; return [lerp(P[i][0], P[i + 1][0], a), lerp(P[i][1], P[i + 1][1], a)]; } r -= L[i]; }
  return P[P.length - 1];
}
function gutMap(x, y, sc, t, u = -1) {
  // body outline with esophagus, stomach and intestines; u in 0..1 places a gum ball along the path (u<0 = none)
  let s = `<path d="M-230,300 L-230,-380 Q-230,-470 -120,-500 L-70,-520 L-70,-700 Q0,-760 70,-700 L70,-520 L120,-500 Q230,-470 230,-380 L230,300 Z" fill="#dff3ff" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  s += `<circle cx="0" cy="-830" r="150" fill="#fff" stroke="${INK}" stroke-width="${OUT}"/><circle cx="-50" cy="-850" r="16" fill="${INK}"/><circle cx="50" cy="-850" r="16" fill="${INK}"/><path d="M-50,-780 Q0,${u > 0.9 ? -740 : -770} 50,-780" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  const d = 'M' + GUT_PTS.slice(5, 12).map((p) => p.join(',')).join(' L');
  s += flowPath(d, 34, '#f7a8a8', '#ffd6d6', t, 60);
  s += flowPath('M0,-650 L0,-390', 26, '#f7a8a8', '#ffd6d6', t, 60);
  s += `<path d="M-10,-400 C-20,-340 40,-300 110,-320 C160,-330 170,-250 120,-215 C70,-180 0,-200 -20,-240 Z" fill="#f48ba0" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<path d="M10,-360 C40,-320 90,-310 120,-300" fill="none" stroke="#d96a82" stroke-width="6" stroke-linecap="round"/>`;
  if (u >= 0) { const [gx, gy] = gutPt(u); s += gumBall(gx, gy, 0.7, t); }
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">${s}</g>`;
}

// ---- 2026-11-19 pieces
// strike(x0,y0,x1,y1,t,times,{flash,col}) jagged lightning bolt from cloud to target, visible 0.3 s after each time in `times`.
function strike(x0, y0, x1, y1, t, times, o = {}) {
  let s = '';
  for (const t0 of [].concat(times)) {
    const u = t - t0; if (u < 0 || u > 0.3) continue;
    const a = 1 - u / 0.3, r = rng(Math.floor(t0 * 97) + 3), seg = 7;
    let d = `M${n(x0)},${n(y0)}`;
    for (let i = 1; i < seg; i++) { const f = i / seg; d += ` L${n(x0 + (x1 - x0) * f + (r() - 0.5) * 110)},${n(y0 + (y1 - y0) * f)}`; }
    d += ` L${n(x1)},${n(y1)}`;
    if (o.flash !== false) s += `<rect x="-200" y="-200" width="1480" height="2320" fill="#fff" opacity="${n(0.3 * a)}"/>`;
    s += `<path d="${d}" fill="none" stroke="${o.col || '#fff6a8'}" stroke-width="${n(34 * a + 6)}" stroke-linejoin="round" stroke-linecap="round" opacity="${n(0.55 * a)}"/>`;
    s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="${n(12 * a + 3)}" stroke-linejoin="round" stroke-linecap="round" opacity="${n(a)}"/>`;
  }
  return s;
}
// times(t0, n, gap) -> [t0, t0+gap, ...] helper for strike()
function times(t0, k, gap) { const a = []; for (let i = 0; i < k; i++) a.push(t0 + i * gap); return a; }
// rangerHat(x, y, sc) taking the guy's (x, y, sc): park-ranger hat
function rangerHat(x, y, sc) {
  const hx = x, hy = y - sc * 318;
  return `<g transform="translate(${n(hx)} ${n(hy)}) scale(${n(sc * 0.62)})"><ellipse cx="0" cy="40" rx="190" ry="34" fill="#a8743a" stroke="${INK}" stroke-width="9"/><path d="M-95,40 L-80,-60 Q0,-95 80,-60 L95,40 Z" fill="#c08a48" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-30,-70 L0,-40 L30,-70" fill="none" stroke="${INK}" stroke-width="7"/><rect x="-92" y="10" width="184" height="22" fill="#5a3a1a"/></g>`;
}
// dog(x,y,sc,{t,mood:'happy'|'sniff'|'confused',flip,col,tail}) feet-anchored, faces right; tongue out when happy.
function dog(x, y, sc, o = {}) {
  const t = o.t || 0, col = o.col || '#d9a066', dk = '#9a6534', mood = o.mood || 'happy';
  const wag = Math.sin(t * (o.tail || 14)) * 22, bob = Math.abs(Math.sin(t * 4)) * 6;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n((o.flip ? -1 : 1) * sc)} ${n(sc)})">`;
  s += `<ellipse cx="0" cy="8" rx="170" ry="22" fill="#000" opacity="0.18"/>`;
  s += `<path d="M-140,-170 Q-200,${n(-240 - wag)} -215,${n(-280 - wag * 1.4)}" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M-140,-170 Q-200,${n(-240 - wag)} -215,${n(-280 - wag * 1.4)}" fill="none" stroke="${col}" stroke-width="20" stroke-linecap="round"/>`;
  const celD = (window.STYLE || {}).cel !== 0;
  for (const lx of [-110, -60, 60, 110]) s += celD ? celShape({ x: lx - 18, y: -110, w: 36, h: 110, rx: 16 }, lx < 0 ? dk : col, { sw: 8, k: 0.8 }) : `<rect x="${lx - 18}" y="-110" width="36" height="110" rx="16" fill="${lx < 0 ? dk : col}" stroke="${INK}" stroke-width="8"/>`;
  s += celD ? celShape({ cx: 0, cy: -150 - bob * 0.3, rx: 165, ry: 85 }, col, { sw: 9 }) : `<ellipse cx="0" cy="${n(-150 - bob * 0.3)}" rx="165" ry="85" fill="${col}" stroke="${INK}" stroke-width="9"/>`;
  s += `<ellipse cx="-40" cy="${n(-170 - bob * 0.3)}" rx="55" ry="35" fill="${dk}" opacity="0.6"/>`;
  const hy = -270 - bob, ear = mood === 'confused' ? 25 : 0;
  s += `<g transform="translate(150 ${n(hy)}) rotate(${mood === 'confused' ? -14 : mood === 'sniff' ? 18 : 0})">`;
  s += `<path d="M-60,-40 Q-120,${-10 + ear} -95,90 Q-60,60 -35,0 Z" fill="${dk}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += celD ? celShape({ cx: 0, cy: 0, r: 85 }, col, { sw: 9 }) : `<circle cx="0" cy="0" r="85" fill="${col}" stroke="${INK}" stroke-width="9"/>`;
  s += (celD ? celShape({ cx: 85, cy: 30, rx: 62, ry: 44 }, '#f0c896', { sw: 8, k: 0.8 }) : `<ellipse cx="85" cy="30" rx="62" ry="44" fill="#f0c896" stroke="${INK}" stroke-width="8"/>`) + `<ellipse cx="138" cy="14" rx="20" ry="15" fill="${INK}"/>`;
  if (mood === 'happy') s += `<path d="M70,62 Q80,120 105,112 Q120,100 108,64 Z" fill="#ff7a9a" stroke="${INK}" stroke-width="6"/>`;
  s += `<path d="M60,60 Q90,${mood === 'happy' ? 80 : 66} 120,56" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  const blink = (t % 3.1) < 0.12 ? 0.15 : 1;
  s += `<ellipse cx="30" cy="-20" rx="15" ry="${n(19 * blink)}" fill="${INK}"/><circle cx="35" cy="-27" r="5" fill="#fff"/>`;
  if (o.shades) s += `<path d="M-15,-45 L110,-45 L104,-10 Q90,8 66,4 Q54,-6 48,-22 L38,-22 Q30,0 6,0 Q-14,-4 -15,-45 Z" fill="#1c1c1e"/><path d="M0,-38 L22,-38" stroke="#fff" stroke-width="5" opacity="0.6"/>`;
  if (o.grey) s += `<path d="M40,40 Q60,80 90,72 Q120,80 130,40" fill="#e8e8e8" stroke="${INK}" stroke-width="5"/><path d="M10,-50 L50,-46" stroke="#e8e8e8" stroke-width="10" stroke-linecap="round"/>`;
  if (mood === 'confused') s += `<path d="M10,-55 L50,-45" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M-25,-75 Q-10,-130 25,-90" fill="${dk}" stroke="${INK}" stroke-width="8"/>`;
  s += `</g></g>`;
  return s;
}
// toyBall(x,y,r,col) shiny toy ball
function toyBall(x, y, r, col) {
  return `<g><ellipse cx="${n(x)}" cy="${n(y + r * 0.95)}" rx="${n(r * 0.9)}" ry="${n(r * 0.18)}" fill="#000" opacity="0.18"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${col}" stroke="${INK}" stroke-width="8"/><path d="M${n(x - r * 0.95)},${n(y)} Q${n(x)},${n(y + r * 0.5)} ${n(x + r * 0.95)},${n(y)}" fill="none" stroke="#fff" stroke-width="7" opacity="0.7"/><circle cx="${n(x - r * 0.35)}" cy="${n(y - r * 0.4)}" r="${n(r * 0.18)}" fill="#fff" opacity="0.8"/></g>`;
}
// dogVision(inner, id) wraps SVG so it looks like a dog sees it (red/green collapse to yellow-brown, blue stays).
function dogVision(inner, id = 'dv') {
  return `<defs><filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"/></filter></defs><g filter="url(#${id})">${inner}</g>`;
}
// greyVision(inner, id) black-and-white version (the myth)
function greyVision(inner, id = 'gv') {
  return `<defs><filter id="${id}"><feColorMatrix type="saturate" values="0"/></filter></defs><g filter="url(#${id})">${inner}</g>`;
}
// grassField(x, y, w, h) rounded green lawn patch
function grassField(x, y, w, h) {
  let s = `<rect x="${n(x - w / 2)}" y="${n(y - h / 2)}" width="${n(w)}" height="${n(h)}" rx="40" fill="#4caf50" stroke="${INK}" stroke-width="9"/>`;
  for (let i = 0; i < 14; i++) { const gx = x - w / 2 + 30 + (i * 97) % (w - 60), gy = y - h / 2 + 40 + (i * 61) % (h - 80); s += `<path d="M${gx},${gy} l-8,-22 M${gx},${gy} l0,-26 M${gx},${gy} l8,-22" stroke="#2e7d32" stroke-width="5" stroke-linecap="round"/>`; }
  return s;
}
// skinSlice(y, h) skin cross-section band across the screen (top edge at y) with follicles at xs[]
function skinSlice(y, h, xs = []) {
  let s = `<rect x="-20" y="${n(y)}" width="1120" height="${n(h)}" fill="#f2c7a5" stroke="${INK}" stroke-width="9"/><rect x="-20" y="${n(y + h * 0.45)}" width="1120" height="${n(h * 0.55)}" fill="#e9a98a"/>`;
  for (const x of xs) s += `<path d="M${n(x - 22)},${n(y)} L${n(x - 26)},${n(y + h * 0.6)} Q${n(x)},${n(y + h * 0.8)} ${n(x + 26)},${n(y + h * 0.6)} L${n(x + 22)},${n(y)}" fill="#d98d74" stroke="${INK}" stroke-width="6"/><circle cx="${n(x)}" cy="${n(y + h * 0.62)}" r="20" fill="#c06a55" stroke="${INK}" stroke-width="6"/>`;
  return s;
}
// hairStrand(x, baseY, len, w, blunt, col) one hair growing up from baseY; blunt=true -> flat cut tip, else tapered point
function hairStrand(x, baseY, len, w = 26, blunt = false, col = '#3a2a1e') {
  if (len <= 1) return '';
  const top = baseY - len, hw = w / 2;
  const d = blunt
    ? `M${n(x - hw)},${n(baseY)} L${n(x - hw)},${n(top)} L${n(x + hw)},${n(top)} L${n(x + hw)},${n(baseY)} Z`
    : `M${n(x - hw)},${n(baseY)} Q${n(x - hw)},${n(top + len * 0.35)} ${n(x)},${n(top)} Q${n(x + hw)},${n(top + len * 0.35)} ${n(x + hw)},${n(baseY)} Z`;
  return `<path d="${d}" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
}
// razor(x, y, sc, ang) safety razor, head centered at (x,y)
function razor(x, y, sc, ang = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-22" y="20" width="44" height="300" rx="20" fill="#4fa3e0" stroke="${INK}" stroke-width="9"/><rect x="-130" y="-40" width="260" height="70" rx="18" fill="#d6dcea" stroke="${INK}" stroke-width="9"/><rect x="-118" y="18" width="236" height="14" fill="#9aa4b8" stroke="${INK}" stroke-width="5"/><path d="M-100,-10 L100,-10" stroke="#fff" stroke-width="6" opacity="0.7"/></g>`;
}
// ---- Captain Curious (channel host, 2026-11-19). Both take the guy's (x, y, sc).
// captainCap: white captain hat with navy band, black visor and gold anchor badge
function captainCap(gx, gy, sc, ang = 0) {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)}) rotate(${n(ang)} 0 -360)">`;
  s += `<path d="M-4,-356 Q58,-358 104,-342 Q66,-334 -4,-342 Z" fill="${INK}"/>`;
  s += `<path d="M-74,-376 Q-96,-424 -6,-430 Q92,-434 86,-382 Z" fill="#fbfbf7" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-72,-382 L82,-382 L78,-354 L-68,-354 Z" fill="#1f3a68" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-58,-382 L70,-382" stroke="#e8b923" stroke-width="5"/>`;
  s += `<g transform="translate(10 -368) scale(0.8)"><circle r="16" fill="#e8b923" stroke="${INK}" stroke-width="5"/><path d="M0,-9 L0,9 M-7,-3 L7,-3 M-9,3 Q0,12 9,3" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;
  s += `<path d="M-44,-416 Q-10,-423 26,-420" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.9"/>`;
  return s + `</g>`;
}
// captainCoat(gx, gy, sc) gold buttons + collar for the guy wearing body '#1f3a68' (draw after the guy, before the arms matter little)
function captainCoat(gx, gy, sc) {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  s += `<path d="M-30,-224 L0,-196 L30,-224" fill="none" stroke="#fbfbf7" stroke-width="10" stroke-linejoin="round"/>`;
  for (const y of [-180, -150, -120]) s += `<circle cx="6" cy="${y}" r="7" fill="#e8b923" stroke="${INK}" stroke-width="4"/>`;
  return s + `</g>`;
}
// spyglass(x, y, sc, ang) brass telescope, eyepiece at (x,y), pointing along ang (deg, 0 = right)
function spyglass(x, y, sc, ang = -20) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="0" y="-16" width="80" height="32" rx="6" fill="#b8862f" stroke="${INK}" stroke-width="7"/><rect x="74" y="-21" width="80" height="42" rx="6" fill="#d9a441" stroke="${INK}" stroke-width="7"/><rect x="148" y="-27" width="70" height="54" rx="6" fill="#e8b923" stroke="${INK}" stroke-width="7"/><rect x="212" y="-31" width="14" height="62" rx="4" fill="#8a5a1a" stroke="${INK}" stroke-width="6"/><path d="M158,-15 L205,-15" stroke="#fff3c4" stroke-width="6" stroke-linecap="round"/></g>`;
}
// ---- dancing plague pieces (2026-11-20) ----
// dancer(x,y,sc,t,col,ph,expr,o2) feet-anchored guy dancing (arms swing, bob, sway); ph = phase offset
function dancer(x, y, sc, t, col = '#e8413a', ph = 0, expr = 'laugh', o2 = {}) {
  if (sc <= 0.01) return '';
  const a = Math.sin(t * 8 + ph), b = -Math.abs(Math.sin(t * 8 + ph)) * 34;
  const o = Object.assign({ expr, t, body: col, legs: '#5a4636', armL: [-110, -290 + 95 * a], armR: [110, -290 - 95 * a], lean: 12 * Math.sin(t * 4 + ph) }, o2);
  return shadow(x, y + 4, 46 * sc) + `<g transform="translate(${n(x)} ${n(y + b * sc)}) scale(${n(sc)})">${guy(o)}</g>`;
}
// danceCrowd(t,y,cnt,sc,seed,k) many dancers between y and y+260 (back rows smaller)
function danceCrowd(t, y, cnt, sc, seed = 5, k = 1) {
  const r = rng(seed), cols = ['#e8413a', '#4fa3e0', '#7ee07a', '#ffd23f', '#b98cf0', '#ff8a3d', '#f7b2c8'];
  const it = [];
  for (let i = 0; i < cnt; i++) it.push({ x: 90 + r() * 900, d: r(), c: cols[Math.floor(r() * cols.length)], p: r() * 6, e: r() });
  it.sort((a, b) => a.d - b.d);
  return it.map(o => dancer(o.x, y + o.d * 260, sc * (0.6 + 0.5 * o.d) * k, t, o.c, o.p, o.e > 0.7 ? 'surprised' : 'laugh')).join('');
}
// fallenDancer(x,y,sc,t,col) exhausted dancer lying on the ground, head to the left
function fallenDancer(x, y, sc, t, col = '#4fa3e0') {
  if (sc <= 0.01) return '';
  return shadow(x - 150 * sc, y + 4, 200 * sc) + `<g transform="translate(${n(x)} ${n(y - 70 * sc)}) scale(${n(sc)}) rotate(-90)">${guy({ expr: 'cry', t, body: col, legs: '#5a4636', armL: [-120, -170], armR: [120, -200] })}</g>` + drop(x - 330 * sc, y - 170 * sc, 14 * sc) + drop(x - 250 * sc, y - 190 * sc, 11 * sc);
}
// musicNotes(x,y,sc,t,col) notes floating up from (x,y)
function musicNotes(x, y, sc, t, col = '#ffd23f') {
  let s = '';
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.6 + i / 4) % 1, op = Math.sin(ph * Math.PI);
    const nx = x + (i % 2 ? 1 : -1) * (40 + 90 * ph) * sc + 20 * Math.sin(t * 3 + i) * sc, ny = y - 280 * ph * sc;
    s += `<g transform="translate(${n(nx)} ${n(ny)}) scale(${n(sc * (0.7 + 0.3 * op))})" opacity="${n(op)}"><ellipse cx="0" cy="0" rx="22" ry="16" fill="${col}" stroke="${INK}" stroke-width="6" transform="rotate(-20)"/><path d="M18,-4 L18,-80 Q40,-70 46,-50" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>`;
  }
  return s;
}
// drum(x,y,sc,t) drum with sticks hitting
function drum(x, y, sc, t) {
  if (sc <= 0.01) return '';
  const h = Math.abs(Math.sin(t * 8));
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-40,${n(-80 - 40 * h)} L-120,${n(-150 - 40 * h)} M40,${n(-80 - 40 * (1 - h))} L120,${n(-150 - 40 * (1 - h))}" stroke="#8a5a1a" stroke-width="14" stroke-linecap="round"/><rect x="-90" y="-60" width="180" height="120" fill="#c0283a" stroke="${INK}" stroke-width="8"/><path d="M-90,-50 L-45,50 L0,-50 L45,50 L90,-50" fill="none" stroke="#ffd23f" stroke-width="7"/><ellipse cx="0" cy="60" rx="90" ry="26" fill="#c0283a" stroke="${INK}" stroke-width="8"/><rect x="-86" y="-56" width="172" height="112" fill="#c0283a"/><path d="M-90,-50 L-45,50 L0,-50 L45,50 L90,-50" fill="none" stroke="#ffd23f" stroke-width="7"/><line x1="-90" y1="-60" x2="-90" y2="60" stroke="${INK}" stroke-width="8"/><line x1="90" y1="-60" x2="90" y2="60" stroke="${INK}" stroke-width="8"/><ellipse cx="0" cy="-60" rx="90" ry="26" fill="#f4e6c8" stroke="${INK}" stroke-width="8"/></g>`;
}
// trumpet(x,y,sc,ang) brass horn, mouthpiece at (x,y)
function trumpet(x, y, sc, ang = -20) {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="0" y="-10" width="170" height="20" rx="6" fill="#e8b923" stroke="${INK}" stroke-width="6"/><path d="M160,-14 L240,-55 L240,55 L160,14 Z" fill="#f2c94c" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="60" y="-36" width="16" height="26" fill="#d9a441" stroke="${INK}" stroke-width="5"/><rect x="90" y="-36" width="16" height="26" fill="#d9a441" stroke="${INK}" stroke-width="5"/></g>`;
}
// wagon(x,y,sc,t,spin) wooden cart, y = ground, wheels roll with t
function wagon(x, y, sc, t, spin = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-240,-110 L-380,-140" stroke="#6b4a2a" stroke-width="16" stroke-linecap="round"/>`;
  s += `<rect x="-240" y="-200" width="480" height="110" fill="#a8743f" stroke="${INK}" stroke-width="8"/>`;
  for (const yy of [-165, -130]) s += `<line x1="-236" y1="${yy}" x2="236" y2="${yy}" stroke="#7d5229" stroke-width="5"/>`;
  for (const wx of [-150, 150]) {
    s += `<g transform="translate(${wx} -60) rotate(${n(t * 220 * spin)})"><circle r="60" fill="#d9b98a" stroke="${INK}" stroke-width="8"/>`;
    for (let i = 0; i < 6; i++) s += `<line x1="0" y1="0" x2="${n(60 * Math.cos(i * Math.PI / 3))}" y2="${n(60 * Math.sin(i * Math.PI / 3))}" stroke="${INK}" stroke-width="6"/>`;
    s += `<circle r="12" fill="${INK}"/></g>`;
  }
  return s + `</g>`;
}
// redShoes(x,y,sc,t) pair of red shoes with little crosses
function redShoes(x, y, sc, t = 0) {
  if (sc <= 0.01) return '';
  const shoe = (dx, f) => `<g transform="translate(${dx} 0) scale(${f} 1)"><path d="M-70,0 L-70,-50 Q-60,-72 -30,-62 L10,-30 Q60,-22 82,-10 Q94,0 82,6 L-70,6 Z" fill="#d6283a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-30,-62 Q-10,-30 10,-30" fill="none" stroke="${INK}" stroke-width="5"/><path d="M28,-30 l0,-22 M18,-42 l20,0" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/><rect x="-74" y="2" width="158" height="12" rx="4" fill="#5a2a1a" stroke="${INK}" stroke-width="5"/></g>`;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)}) rotate(${n(4 * Math.sin(t * 3))})">` + shoe(-95, -1) + shoe(95, 1) + `</g>`;
}
// ---- corpse-medicine pieces (2026-11-20) ----
// mummy(x,y,sc,t,o) feet-anchored bandaged mummy, ~400 tall; o.mood 'worried'|'happy'|'surprised', o.goo (0..1 black goo drips), o.arms (0..1 raised)
function mummy(x, y, sc, t, o = {}) {
  if (sc <= 0.01) return '';
  const B = '#efe3c4', D = '#cdbb94', mood = o.mood || 'worried', ar = o.arms === undefined ? 0.6 : o.arms, sw = Math.sin(t * 3);
  let s = shadow(x, y + 4, 70 * sc) + `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)}) rotate(${n(2 * sw)})">`;
  s += `<path d="M-26,-130 L-30,-8 M26,-130 L28,-8" stroke="${INK}" stroke-width="44" stroke-linecap="round"/><path d="M-26,-130 L-30,-8 M26,-130 L28,-8" stroke="${B}" stroke-width="30" stroke-linecap="round"/>`;
  for (const lx of [-30, 28]) for (let i = 0; i < 4; i++) s += `<line x1="${lx - 14}" y1="${-120 + i * 30}" x2="${lx + 14}" y2="${-110 + i * 30}" stroke="${D}" stroke-width="5"/>`;
  const ay = -250 - 90 * ar;
  for (const sd of [-1, 1]) s += `<path d="M${sd * 50},-240 L${sd * 120},${n(ay + 8 * sw * sd)}" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M${sd * 50},-240 L${sd * 120},${n(ay + 8 * sw * sd)}" stroke="${B}" stroke-width="26" stroke-linecap="round"/>`;
  s += `<path d="M-62,-270 Q-70,-180 -56,-118 Q0,-100 56,-118 Q70,-180 62,-270 Q0,-292 -62,-270 Z" fill="${B}" stroke="${INK}" stroke-width="${OUT}" stroke-linejoin="round"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M-62,${-250 + i * 24} Q0,${-238 + i * 24 + (i % 2 ? 10 : -6)} 62,${-256 + i * 24}" fill="none" stroke="${D}" stroke-width="6"/>`;
  s += `<circle cx="0" cy="-350" r="74" fill="${B}" stroke="${INK}" stroke-width="${OUT}"/>`;
  for (let i = 0; i < 5; i++) if (i !== 2) s += `<path d="M-70,${-400 + i * 26} Q0,${-392 + i * 26 + (i % 2 ? 8 : -6)} 70,${-404 + i * 26}" fill="none" stroke="${D}" stroke-width="6"/>`;
  s += `<rect x="-58" y="-366" width="116" height="34" rx="14" fill="#2b2320"/>`;
  const er = mood === 'surprised' ? 13 : 10;
  s += `<circle cx="-24" cy="-349" r="${er}" fill="#fff"/><circle cx="24" cy="-349" r="${er}" fill="#fff"/><circle cx="-22" cy="-348" r="5" fill="${INK}"/><circle cx="26" cy="-348" r="5" fill="${INK}"/>`;
  if (mood === 'worried') s += `<path d="M-40,-372 L-12,-364 M40,-372 L12,-364" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  s += mood === 'happy' ? `<path d="M-20,-306 Q0,-288 20,-306" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` : mood === 'surprised' ? `<ellipse cx="0" cy="-302" rx="12" ry="15" fill="${INK}"/>` : `<path d="M-18,-298 Q0,-310 18,-298" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  const g = o.goo || 0;
  if (g > 0) for (const [gx, gy] of [[-40, -250], [20, -200], [-10, -150], [45, -390]]) { const dl = 20 + 30 * g * (0.5 + 0.5 * Math.sin(t * 2 + gx)); s += `<path d="M${gx - 10},${gy} Q${gx},${gy + dl} ${gx + 10},${gy} Z" fill="#1c1410"/><circle cx="${gx}" cy="${n(gy + dl)}" r="${n(8 * g)}" fill="#1c1410"/>`; }
  return s + `</g>`;
}
// mumiaJar(x,y,sc,txt,col) apothecary jar (centre at x,y)
function mumiaJar(x, y, sc, lab = 'MUMIA', col = '#d9773a') {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-70,-90 Q-110,-60 -110,10 Q-110,110 -70,120 L70,120 Q110,110 110,10 Q110,-60 70,-90 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><rect x="-60" y="-120" width="120" height="34" rx="8" fill="#6b4a2a" stroke="${INK}" stroke-width="7"/><path d="M-75,-14 L75,-14 L75,46 L-75,46 Z" fill="#fff6dc" stroke="${INK}" stroke-width="6"/>` + txt(0, 28, lab, 32, INK) + `<path d="M-90,-50 Q-96,0 -86,40" fill="none" stroke="#fff" stroke-width="8" opacity="0.4" stroke-linecap="round"/></g>`;
}
// mortar(x,y,sc,t) mortar and pestle grinding (centre of bowl at x,y)
function mortar(x, y, sc, t) {
  if (sc <= 0.01) return '';
  const a = 18 * Math.sin(t * 7);
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><g transform="rotate(${n(a)} 0 -10)"><rect x="-18" y="-190" width="36" height="190" rx="16" fill="#b9a68a" stroke="${INK}" stroke-width="8"/></g><path d="M-130,-30 L130,-30 Q120,90 0,100 Q-120,90 -130,-30 Z" fill="#9a8f84" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="0" cy="-30" rx="130" ry="26" fill="#6e655c" stroke="${INK}" stroke-width="8"/><ellipse cx="0" cy="-30" rx="100" ry="14" fill="#c9a77a"/><rect x="-60" y="96" width="120" height="24" rx="8" fill="#7d736a" stroke="${INK}" stroke-width="7"/></g>`;
}
// skull(x,y,sc) cartoon skull (centre)
function skull(x, y, sc) {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-70,10 Q-80,-80 0,-86 Q80,-80 70,10 Q66,40 40,46 L40,76 L-40,76 L-40,46 Q-66,40 -70,10 Z" fill="#f4efe2" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="-30" cy="-6" rx="20" ry="24" fill="${INK}"/><ellipse cx="30" cy="-6" rx="20" ry="24" fill="${INK}"/><path d="M0,22 L-10,40 L10,40 Z" fill="${INK}"/><path d="M-20,60 L-20,76 M0,60 L0,76 M20,60 L20,76" stroke="${INK}" stroke-width="5"/></g>`;
}
// crown(x,y,sc) gold crown, (x,y) = bottom centre; on a guy use crown(gx, gy - 360*sc, sc)
function crown(x, y, sc) {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-62,0 L-70,-70 L-36,-38 L0,-84 L36,-38 L70,-70 L62,0 Z" fill="#f2c94c" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="0" cy="-22" r="10" fill="#e8413a" stroke="${INK}" stroke-width="4"/><circle cx="-36" cy="-16" r="7" fill="#4fa3e0" stroke="${INK}" stroke-width="4"/><circle cx="36" cy="-16" r="7" fill="#4fa3e0" stroke="${INK}" stroke-width="4"/></g>`;
}
// ---- ketchup-medicine pieces (2026-11-21) ----
// tomato(x,y,sc,t,mood) round tomato with face; mood 'happy'|'worried'|'none'
function tomato(x, y, sc, t = 0, mood = 'happy') {
  if (sc <= 0.01) return '';
  const b = 4 * Math.sin(t * 4);
  let s = `<g transform="translate(${n(x)} ${n(y + b)}) scale(${n(sc)})"><path d="M-100,0 Q-104,-86 0,-90 Q104,-86 100,0 Q96,84 0,88 Q-96,84 -100,0 Z" fill="#e8413a" stroke="${INK}" stroke-width="8"/><path d="M-62,-48 Q-50,-64 -30,-66" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.6"/>`;
  s += `<path d="M0,-86 L-34,-112 L-12,-92 L-40,-80 L-6,-82 L0,-110 L8,-82 L42,-82 L14,-92 L34,-112 Z" fill="#5aa84a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0,-96 L4,-130" stroke="#3d7a32" stroke-width="10" stroke-linecap="round"/>`;
  if (mood !== 'none') {
    s += `<circle cx="-32" cy="-10" r="11" fill="${INK}"/><circle cx="32" cy="-10" r="11" fill="${INK}"/><circle cx="-28" cy="-14" r="4" fill="#fff"/><circle cx="36" cy="-14" r="4" fill="#fff"/>`;
    s += mood === 'happy' ? `<path d="M-30,24 Q0,52 30,24" fill="#7a1a1a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` : `<path d="M-24,38 Q0,22 24,38" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
// ketchupBottle(x,y,sc,t,lab,squirt) glass sauce bottle, (x,y)=bottom centre; squirt 0..1 draws a red stream from the top
function ketchupBottle(x, y, sc, t = 0, lab = 'KETCHUP', squirt = 0) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  if (squirt > 0) s += `<path d="M0,-380 Q${n(30 * Math.sin(t * 9))},${n(-380 - 120 * squirt)} 0,${n(-380 - 220 * squirt)}" fill="none" stroke="#c0283a" stroke-width="22" stroke-linecap="round"/>`;
  s += `<path d="M-70,0 L-70,-200 Q-70,-250 -30,-280 L-30,-350 L30,-350 L30,-280 Q70,-250 70,-200 L70,0 Z" fill="#c0283a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<rect x="-36" y="-385" width="72" height="40" rx="8" fill="#f4efe2" stroke="${INK}" stroke-width="7"/><rect x="-70" y="-170" width="140" height="90" fill="#fff6dc" stroke="${INK}" stroke-width="6"/>` + txt(0, -112, lab, 24, INK) + tomato(0, -140, 0.16, 0, 'none').replace(/translate\([^)]*\)/, 'translate(0 -150)');
  s += `<path d="M-52,-220 L-52,-40" stroke="#fff" stroke-width="10" opacity="0.35" stroke-linecap="round"/></g>`;
  return s;
}
// capsule(x,y,sc,ang,col) two-tone pill capsule
function capsule(x, y, sc, ang = -30, col = '#e8413a') {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><path d="M0,-34 L-60,-34 A34,34 0 0 0 -60,34 L0,34 Z" fill="${col}" stroke="${INK}" stroke-width="7"/><path d="M0,-34 L60,-34 A34,34 0 0 1 60,34 L0,34 Z" fill="#f4efe2" stroke="${INK}" stroke-width="7"/><path d="M-70,-18 L-30,-18" stroke="#fff" stroke-width="8" opacity="0.5" stroke-linecap="round"/></g>`;
}
// newspaper(x,y,sc,ang,head,sub) newspaper page with a headline
function newspaper(x, y, sc, ang = -4, head = 'NEWS', sub = '') {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-200" y="-260" width="400" height="520" fill="#f4efe2" stroke="${INK}" stroke-width="8"/><rect x="-176" y="-236" width="352" height="40" fill="#2b2320"/>` + txt(0, -205, 'DAILY GAZETTE', 28, '#f4efe2') + txt(0, -130, head, head.length > 9 ? 40 : 56, INK);
  if (sub) s += txt(0, -80, sub, 28, '#c0283a');
  for (let i = 0; i < 7; i++) s += `<rect x="-176" y="${-40 + i * 38}" width="${i % 3 === 2 ? 220 : 352}" height="14" rx="6" fill="#c9bfae"/>`;
  return s + `</g>`;
}
// horseHead(x,y,sc,t) laughing horse head (centre)
function horseHead(x, y, sc, t = 0) {
  if (sc <= 0.01) return '';
  const j = 6 * Math.abs(Math.sin(t * 10));
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)}) rotate(${n(-8 + 3 * Math.sin(t * 5))})"><path d="M-40,-120 L-56,-180 L-14,-140 Z M30,-124 L40,-184 L60,-130 Z" fill="#a8743f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-70,-110 Q-40,-160 40,-130 Q90,-100 150,20 Q170,70 120,90 Q80,100 40,60 Q-60,20 -70,-110 Z" fill="#a8743f" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-60,-130 Q-90,-60 -80,20" fill="none" stroke="#5a3a1a" stroke-width="22" stroke-linecap="round"/><circle cx="10" cy="-80" r="12" fill="${INK}"/><path d="M80,${n(60 + j)} Q120,${n(80 + j)} 150,50" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="130" cy="20" r="6" fill="${INK}"/></g>`;
}
// ---- flat-earth pieces (2026-11-22) ----
// globe(x,y,r,t,spin) round Earth with drifting continents
function globe(x, y, r, t = 0, spin = 1) {
  if (r <= 1) return '';
  const c = uid('gl'), off = ((t * 40 * spin) % 400);
  let s = `<g transform="translate(${n(x)} ${n(y)})"><defs><clipPath id="${c}"><circle r="${n(r)}"/></clipPath></defs><circle r="${n(r)}" fill="#4fa3e0"/><g clip-path="url(#${c})"><g transform="scale(${n(r / 100)})">`;
  for (const k of [-400, 0]) {
    const dx = k + off;
    s += `<path d="M${n(dx - 80)},-60 Q${n(dx - 40)},-90 ${n(dx - 10)},-50 Q${n(dx + 10)},-10 ${n(dx - 30)},20 Q${n(dx - 60)},40 ${n(dx - 70)},0 Z" fill="#7ec850" stroke="${INK}" stroke-width="4"/>`;
    s += `<path d="M${n(dx + 40)},-20 Q${n(dx + 90)},-40 ${n(dx + 110)},10 Q${n(dx + 100)},70 ${n(dx + 60)},80 Q${n(dx + 30)},40 ${n(dx + 40)},-20 Z" fill="#7ec850" stroke="${INK}" stroke-width="4"/>`;
    s += `<path d="M${n(dx + 150)},-70 Q${n(dx + 200)},-80 ${n(dx + 230)},-40 Q${n(dx + 200)},-10 ${n(dx + 160)},-30 Z" fill="#7ec850" stroke="${INK}" stroke-width="4"/>`;
  }
  s += `</g><path d="M${n(-r)},${n(-r * 0.2)} A${n(r)},${n(r)} 0 0 0 ${n(r * 0.3)},${n(r)} L${n(r)},${n(r)} L${n(r)},${n(-r)} Z" fill="rgba(0,0,40,0.12)" transform="rotate(30)"/></g>`;
  s += `<circle r="${n(r)}" fill="none" stroke="${INK}" stroke-width="${n(Math.max(6, r * 0.05))}"/><path d="M${n(-r * 0.6)},${n(-r * 0.45)} Q${n(-r * 0.45)},${n(-r * 0.7)} ${n(-r * 0.15)},${n(-r * 0.75)}" fill="none" stroke="#fff" stroke-width="${n(r * 0.07)}" stroke-linecap="round" opacity="0.5"/></g>`;
  return s;
}
// sailShip(x,y,sc,t,tilt) small caravel, (x,y) = waterline centre
function sailShip(x, y, sc, t = 0, tilt = 0) {
  if (sc <= 0.01) return '';
  const b = 6 * Math.sin(t * 3), r = tilt + 3 * Math.sin(t * 2.4);
  return `<g transform="translate(${n(x)} ${n(y + b * sc)}) rotate(${n(r)}) scale(${n(sc)})"><line x1="0" y1="0" x2="0" y2="-230" stroke="${INK}" stroke-width="10"/><path d="M8,-215 Q90,-160 8,-90 Z" fill="#f4efe2" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-8,-200 Q-80,-150 -8,-95 Z" fill="#f4efe2" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M0,-230 L40,-240 L0,-250 Z" fill="#e8413a" stroke="${INK}" stroke-width="5"/><path d="M-130,-60 L130,-60 Q110,10 70,20 L-70,20 Q-110,10 -130,-60 Z" fill="#a8743f" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><line x1="-118" y1="-30" x2="118" y2="-30" stroke="#7d5229" stroke-width="5"/></g>`;
}
// flatEarth(x,y,sc,t) flat disc world with a waterfall over the edge (centre of disc top)
function flatEarth(x, y, sc, t = 0) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (let i = 0; i < 9; i++) { const fx = -340 + i * 85, ph = (t * 1.5 + i * 0.37) % 1; s += `<path d="M${fx},40 L${fx},${n(140 + 160 * ph)}" stroke="#8fd0ff" stroke-width="22" stroke-linecap="round" opacity="${n(1 - ph)}"/>`; }
  s += `<path d="M-400,0 L-400,60 Q0,150 400,60 L400,0 Z" fill="#8a6a4a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<ellipse cx="0" cy="0" rx="400" ry="90" fill="#4fa3e0" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M-180,-30 Q-120,-60 -60,-30 Q-40,0 -110,20 Q-180,20 -180,-30 Z M60,-10 Q120,-50 200,-20 Q220,20 140,30 Q70,30 60,-10 Z" fill="#7ec850" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
// book(x,y,sc,col,drawing) open book; drawing 'globe' draws a little round Earth on the right page
function book(x, y, sc, col = '#8a3a2a', drawing = 'globe') {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-250,-150 L0,-120 L250,-150 L250,130 L0,160 L-250,130 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-230,-140 Q-110,-150 0,-110 L0,140 Q-110,100 -230,120 Z" fill="#f4efe2" stroke="${INK}" stroke-width="6"/><path d="M230,-140 Q110,-150 0,-110 L0,140 Q110,100 230,120 Z" fill="#f4efe2" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M-200,${-90 + i * 36} Q-110,${-96 + i * 36} -30,${-74 + i * 36}" fill="none" stroke="#b9ab94" stroke-width="6"/>`;
  if (drawing === 'globe') s += `<circle cx="115" cy="0" r="70" fill="none" stroke="#5a4a3a" stroke-width="6"/><ellipse cx="115" cy="0" rx="30" ry="70" fill="none" stroke="#5a4a3a" stroke-width="4"/><line x1="45" y1="0" x2="185" y2="0" stroke="#5a4a3a" stroke-width="4"/>`;
  return s + `</g>`;
}
// ---- gladiator pieces (2026-11-23) ----
// gladiatorSword(x,y,sc,ang) short sword, (x,y) = hilt
function gladiatorSword(x, y, sc, ang = -40) {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><path d="M-14,-20 L-14,-190 L0,-230 L14,-190 L14,-20 Z" fill="#dfe6ee" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><line x1="0" y1="-30" x2="0" y2="-190" stroke="#aab4c0" stroke-width="5"/><rect x="-44" y="-26" width="88" height="20" rx="8" fill="#e8b923" stroke="${INK}" stroke-width="6"/><rect x="-10" y="-6" width="20" height="56" rx="6" fill="#6b4a2a" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="56" r="14" fill="#e8b923" stroke="${INK}" stroke-width="5"/></g>`;
}
// romanShield(x,y,sc,col) curved rectangular scutum (centre)
function romanShield(x, y, sc, col = '#c0283a') {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-90" y="-140" width="180" height="280" rx="34" fill="${col}" stroke="${INK}" stroke-width="8"/><rect x="-70" y="-120" width="140" height="240" rx="24" fill="none" stroke="#e8b923" stroke-width="7"/><circle r="34" fill="#e8b923" stroke="${INK}" stroke-width="7"/><path d="M0,-120 L0,-34 M0,34 L0,120" stroke="#e8b923" stroke-width="7"/></g>`;
}
// perfumeBottle(x,y,sc,lab) small round perfume flask, (x,y)=bottom centre
function perfumeBottle(x, y, sc, lab = 'SWEAT') {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-22,-150 L-22,-120 Q-90,-110 -90,-50 Q-90,0 0,0 Q90,0 90,-50 Q90,-110 22,-120 L22,-150 Z" fill="#c9e8ff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-80,-50 Q-80,-6 0,-8 Q80,-6 80,-50 Z" fill="#e8d27a" opacity="0.85"/><rect x="-30" y="-190" width="60" height="44" rx="10" fill="#b98cf0" stroke="${INK}" stroke-width="7"/><rect x="-62" y="-92" width="124" height="42" rx="6" fill="#fff6dc" stroke="${INK}" stroke-width="5"/>` + txt(0, -62, lab, 26, INK) + `</g>`;
}
// gladiator(x,y,sc,expr,pose,shieldCol) items for spec: use as art: guy + ironHelmet + shield + sword
function gladiatorArt(x, y, sc, t, expr = 'determined', shieldCol = '#c0283a') {
  return guy_at(x, y, sc, { expr, t, body: '#b5651d', legs: '#e9c9a0', armL: [-120, -260], armR: [110, -330] }) + ironHelmet(x, y, sc) + gladiatorSword(x + 120 * sc, y - 330 * sc, sc * 0.9, 20) + romanShield(x - 120 * sc, y - 190 * sc, sc * 0.75, shieldCol);
}
function guy_at(x, y, sc, o) { return shadow(x, y + 4, 46 * sc) + `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">${guy(o)}</g>`; }
// ---- old-age pieces (2026-11-24) ----
// elderBeard(gx,gy,sc) white beard + eyebrows on a guy at (gx,gy,sc) (draw after the guy)
function elderBeard(gx, gy, sc) {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-62,-262 Q-60,-170 0,-150 Q60,-170 62,-262 Q40,-236 0,-240 Q-40,-236 -62,-262 Z" fill="#f4f4f4" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-26,-246 Q0,-262 26,-246" fill="none" stroke="#f4f4f4" stroke-width="14" stroke-linecap="round"/><path d="M-26,-246 Q0,-262 26,-246" fill="none" stroke="${INK}" stroke-width="3" opacity="0.4"/><path d="M-44,-332 L-14,-326 M44,-332 L14,-326" stroke="#f4f4f4" stroke-width="12" stroke-linecap="round"/></g>`;
}
// cane(x,y,sc) walking cane, (x,y) = tip on the ground
function cane(x, y, sc) {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M0,0 L0,-200 Q0,-240 -36,-240 Q-62,-240 -62,-214" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M0,0 L0,-200 Q0,-240 -36,-240 Q-62,-240 -62,-214" fill="none" stroke="#8a5a1a" stroke-width="12" stroke-linecap="round"/></g>`;
}
// baby(x,y,sc,t) swaddled baby (centre)
function baby(x, y, sc, t = 0) {
  if (sc <= 0.01) return '';
  const w = 3 * Math.sin(t * 4);
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(w)}) scale(${n(sc)})"><path d="M-70,-10 Q-80,90 0,110 Q80,90 70,-10 Q0,-30 -70,-10 Z" fill="#a8d8f0" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="0" cy="-40" r="52" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="-18" cy="-44" r="6" fill="${INK}"/><circle cx="18" cy="-44" r="6" fill="${INK}"/><ellipse cx="0" cy="-20" rx="8" ry="6" fill="#e8413a"/><path d="M-6,-92 Q4,-104 10,-88" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>`;
}
// speechBubble(x,y,sc,txtS,w) rounded speech bubble with text, tail pointing down-left
function speechBubble(x, y, sc, s1 = '...', w = 360) {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M${-w / 2},-70 Q${-w / 2},-110 ${-w / 2 + 40},-110 L${w / 2 - 40},-110 Q${w / 2},-110 ${w / 2},-70 L${w / 2},10 Q${w / 2},50 ${w / 2 - 40},50 L-40,50 L-90,110 L-80,50 L${-w / 2 + 40},50 Q${-w / 2},50 ${-w / 2},10 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + txt(0, -14, s1, 40, INK) + `</g>`;
}
// ---- blood colour pieces (2026-11-25) ----
// forearm(x,y,sc,t,veinCol) forearm seen from the inside with veins, wrist at left; (x,y) = centre
function forearm(x, y, sc, t = 0, veinCol = '#5a7fd6') {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-360,-70 Q0,-110 380,-90 L380,90 Q0,110 -360,70 Z" fill="#f6d2b8" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-360,-70 Q-430,-80 -470,-30 Q-490,10 -470,40 Q-430,80 -360,70" fill="#f6d2b8" stroke="${INK}" stroke-width="8"/><path d="M-340,-10 Q-150,-40 0,-15 Q160,10 360,-30 M-120,-28 Q-40,30 60,40 Q200,50 360,40 M100,-12 Q160,-60 300,-70" fill="none" stroke="${veinCol}" stroke-width="12" stroke-linecap="round" opacity="0.85"/></g>`;
}
// bloodTube(x,y,sc,col,ang) lab test tube filled with liquid (centre)
function bloodTube(x, y, sc, col = '#b3122a', ang = 0) {
  if (sc <= 0.01) return '';
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><path d="M-40,-160 L-40,120 Q-40,170 0,170 Q40,170 40,120 L40,-160 Z" fill="#eef6ff" stroke="${INK}" stroke-width="8"/><path d="M-32,-40 L-32,120 Q-32,162 0,162 Q32,162 32,120 L32,-40 Z" fill="${col}"/><rect x="-52" y="-190" width="104" height="36" rx="10" fill="#7fb3d9" stroke="${INK}" stroke-width="7"/><path d="M-24,-120 L-24,100" stroke="#fff" stroke-width="8" opacity="0.5" stroke-linecap="round"/></g>`;
}
// octopus(x,y,sc,t,col) cartoon octopus (head centre)
function octopus(x, y, sc, t = 0, col = '#e8789a') {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (let i = 0; i < 6; i++) { const ax = -100 + i * 40, w = 30 * Math.sin(t * 4 + i); s += `<path d="M${ax},40 Q${n(ax + w)},120 ${n(ax - w)},200" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M${ax},40 Q${n(ax + w)},120 ${n(ax - w)},200" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="round"/>`; }
  s += `<path d="M-130,40 Q-140,-150 0,-150 Q140,-150 130,40 Q0,70 -130,40 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="-45" cy="-30" r="22" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="45" cy="-30" r="22" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-40" cy="-26" r="10" fill="${INK}"/><circle cx="50" cy="-26" r="10" fill="${INK}"/><path d="M-20,14 Q0,30 20,14" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// horseshoeCrab(x,y,sc,t) top view horseshoe crab with tail spike (centre)
function horseshoeCrab(x, y, sc, t = 0) {
  if (sc <= 0.01) return '';
  const w = 8 * Math.sin(t * 3);
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(w)}) scale(${n(sc)})"><path d="M0,60 L${n(10 * Math.sin(t * 5))},300" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M0,60 L${n(10 * Math.sin(t * 5))},300" stroke="#8a6a3a" stroke-width="12" stroke-linecap="round"/><path d="M-120,40 L-90,120 L90,120 L120,40 Z" fill="#9a7a44" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-200,60 Q-200,-180 0,-180 Q200,-180 200,60 Q100,20 0,30 Q-100,20 -200,60 Z" fill="#b08a4a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-110,-60 Q0,-110 110,-60" fill="none" stroke="#7d5f2e" stroke-width="7"/><circle cx="-70" cy="-90" r="12" fill="${INK}"/><circle cx="70" cy="-90" r="12" fill="${INK}"/></g>`;
}
// lightRay(x0,y0,x1,y1,col,p) light arrow drawn from (x0,y0) toward (x1,y1), p 0..1 progress
function lightRay(x0, y0, x1, y1, col = '#4f7fe0', p = 1) {
  if (p <= 0.01) return '';
  const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p, a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
  return `<path d="M${n(x0)},${n(y0)} L${n(x)},${n(y)}" stroke="${col}" stroke-width="16" stroke-linecap="round" stroke-dasharray="30 18"/><g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})"><path d="M0,0 L-40,-24 L-40,24 Z" fill="${col}" stroke="${INK}" stroke-width="5"/></g>`;
}
// ---- hair & nails after death pieces (2026-11-25) ----
// nailFinger(x,y,sc,shrink) big upright finger with a nail; shrink 0..1 pulls the skin back, showing more nail. (x,y)=finger base
function nailFinger(x, y, sc, shrink = 0) {
  if (sc <= 0.01) return '';
  const top = -520, sk = -330 + 70 * shrink;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-110,0 L-110,${top + 110} Q-110,${top} 0,${top} Q110,${top} 110,${top + 110} L110,0 Z" fill="#f6d2b8" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  s += `<path d="M-80,${top + 130} Q-80,${top + 20} 0,${top + 20} Q80,${top + 20} 80,${top + 130} L80,${n(sk)} Q0,${n(sk - 30)} -80,${n(sk)} Z" fill="#ffe6ee" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-80,${top + 130} Q-80,${top + 20} 0,${top + 20} Q80,${top + 20} 80,${top + 130} L80,${top + 150} Q0,${top + 120} -80,${top + 150} Z" fill="#fff" stroke="${INK}" stroke-width="5" opacity="0.9"/>`;
  s += `<path d="M-96,${n(sk + 6)} Q0,${n(sk - 26)} 96,${n(sk + 6)}" fill="none" stroke="#d9a88a" stroke-width="10" stroke-linecap="round"/>`;
  for (const yy of [-200, -150]) s += `<path d="M-60,${yy} Q0,${yy + 14} 60,${yy}" fill="none" stroke="#d9a88a" stroke-width="7" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// stubble(gx,gy,sc,amt) stubble dots on a guy's chin at (gx,gy,sc); amt 0..1 makes them bigger/darker
function stubble(gx, gy, sc, amt = 0.5) {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  const r = rng(77);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.15 + 0.7 * r()), d = 50 + 22 * r(); s += `<circle cx="${n(Math.cos(a) * d)}" cy="${n(-300 + Math.sin(a) * d)}" r="${n(2 + 3 * amt)}" fill="#3a2a1e" opacity="${n(0.4 + 0.6 * amt)}"/>`; }
  return s + `</g>`;
}
// wildHair(x,y,sc,t,len,dir) long wavy myth hair growing out from a point (x,y), len 0..1
function wildHair(x, y, sc, t, len = 1, dir = -Math.PI / 2) {
  if (len <= 0.01) return '';
  let s = '';
  for (let i = 0; i < 9; i++) {
    const a = dir + (i - 4) * 0.32, L = 260 * len * sc, w = 26 * sc * Math.sin(t * 3 + i);
    const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, mx = x + Math.cos(a) * L * 0.5 + w, my = y + Math.sin(a) * L * 0.5;
    s += `<path d="M${n(x)},${n(y)} Q${n(mx)},${n(my)} ${n(ex)},${n(ey)}" fill="none" stroke="#3a2a1e" stroke-width="${n(14 * sc)}" stroke-linecap="round"/>`;
  }
  return s;
}

// ====================================================== ENGINE v4 (2026-11-27): art finish + effects
// cel(svg, r) one-tone cel shadow + rim light on any prop (r = its outline width in px, 4..24). Not on backgrounds.
function cel(svg, r = 10) { const k = Math.max(4, Math.min(24, 2 * Math.round(r / 2))); return `<g filter="url(#cel${k})">${svg}</g>`; }
// celShape(shape, fill, o) cheap vector cel look: fill + one shadow tone (crescent, light from upper-left) + rim light + ink outline.
// shape: {cx,cy,r} | {cx,cy,rx,ry} | {x,y,w,h,rx} | {d, size}. o: {sw: outline width, shade: overlay colour, k: shadow depth 0..1, rim: 0..1}
// Use it when drawing NEW props so they match the characters (STYLE.cel = 0 -> flat fill + outline).
function celShape(sh, fill, o = {}) {
  const sw = o.sw === undefined ? 8 : o.sw;
  const el = (a) => sh.d ? `<path d="${sh.d}" ${a}/>` : sh.r !== undefined ? `<circle cx="${n(sh.cx)}" cy="${n(sh.cy)}" r="${n(sh.r)}" ${a}/>`
    : sh.w === undefined ? `<ellipse cx="${n(sh.cx)}" cy="${n(sh.cy)}" rx="${n(sh.rx)}" ry="${n(sh.ry)}" ${a}/>` : `<rect x="${n(sh.x)}" y="${n(sh.y)}" width="${n(sh.w)}" height="${n(sh.h)}" rx="${n(sh.rx || 0)}" ${a}/>`;
  const line = el(`fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"`);
  if ((window.STYLE || {}).cel === 0) return el(`fill="${fill}"`) + line;
  const size = sh.size || (sh.r !== undefined ? sh.r : sh.w === undefined && sh.rx !== undefined ? Math.min(sh.rx, sh.ry) : Math.min(sh.w || 60, sh.h || 60) / 2);
  const k = o.k === undefined ? 1 : o.k, dx = -(0.28 * size + sw * 0.6) * k, dy = -(0.2 * size + sw * 0.5) * k, id = uid('cs');
  return `<defs><clipPath id="${id}">${el('')}</clipPath></defs>` + el(`fill="${fill}"`) +
    `<g clip-path="url(#${id})">${el(`fill="${o.shade || 'rgba(40,22,90,0.2)'}"`)}${el(`fill="${fill}" transform="translate(${n(dx)} ${n(dy)})"`)}` +
    `${el(`fill="none" stroke="#fff" stroke-opacity="${n(0.5 * (o.rim === undefined ? 1 : o.rim))}" stroke-width="${n(sw * 0.9)}" transform="translate(${n(sw * 0.6)} ${n(sw * 0.5)})"`)}</g>` + line;
}
// twinkle(x,y,r,ang,col) 4-point sparkle star
function twinkle(x, y, r, ang = 0, col = '#fff6a8') {
  if (r <= 0.5) return '';
  const q = r * 0.18;
  return `<path transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)})" d="M0,${n(-r)} Q${n(q)},${n(-q)} ${n(r)},0 Q${n(q)},${n(q)} 0,${n(r)} Q${n(-q)},${n(q)} ${n(-r)},0 Q${n(-q)},${n(-q)} 0,${n(-r)} Z" fill="${col}" stroke="${INK}" stroke-width="${n(Math.max(2, r * 0.12))}" stroke-linejoin="round"/>`;
}
// sparkleBurst(x,y,t,t0,sc,count,col) twinkles fly out and fade over 0.9 s (reveals)
function sparkleBurst(x, y, t, t0, sc = 1, cnt = 8, col = '#fff6a8') {
  const u = (t - t0) / 0.9;
  if (u < 0 || u > 1) return '';
  const r = rng(Math.round(Math.abs(x * 7 + y * 3 + t0 * 100)) + 1);
  let s = '';
  for (let i = 0; i < cnt; i++) {
    const a = (i / cnt) * 2 * Math.PI + r() * 0.6, d = (70 + 130 * r()) * sc * eo(Math.min(1, u * 1.4));
    const sz = (16 + 20 * r()) * sc * Math.sin(Math.PI * Math.min(1, u * 1.15 + 0.05)) * (i % 3 === 0 ? 1.3 : 1);
    s += twinkle(x + Math.cos(a) * d, y + Math.sin(a) * d, sz, u * 120 + i * 20, i % 2 ? '#ffffff' : col);
  }
  return s;
}
// confetti(x,y,t,t0,sc,count,seed) celebration burst, 1.8 s
function confetti(x, y, t, t0, sc = 1, cnt = 22, seed = 3) {
  const u = t - t0;
  if (u < 0 || u > 1.8) return '';
  const r = rng(seed), cols = ['#e8413a', '#ffd23f', '#4fa3e0', '#7ee07a', '#b98cf0', '#ff8a3d'];
  let s = '';
  for (let i = 0; i < cnt; i++) {
    const vx = (r() - 0.5) * 900 * sc, vy = -(500 + r() * 700) * sc, sp = (r() - 0.5) * 900, c = cols[i % cols.length];
    const drag = 1 - Math.exp(-2.2 * u);
    const px = x + vx * drag / 2.2 + 30 * sc * Math.sin(u * 7 + i), py = y + vy * drag / 2.2 + 520 * sc * u * u;
    const op = u > 1.4 ? 1 - (u - 1.4) / 0.4 : 1;
    s += `<rect x="${n(-9 * sc)}" y="${n(-5 * sc)}" width="${n(18 * sc)}" height="${n(10 * sc * Math.abs(Math.cos(u * 9 + i)) + 2)}" rx="2" fill="${c}" stroke="${INK}" stroke-width="2.5" opacity="${n(op)}" transform="translate(${n(px)} ${n(py)}) rotate(${n(sp * u)})"/>`;
  }
  return s;
}
// dust(x,y,t,t0,sc) little puffs at the feet (landings, run starts), 0.5 s
function dust(x, y, t, t0, sc = 1) {
  const u = (t - t0) / 0.5;
  if (u < 0 || u > 1) return '';
  let s = '';
  for (const [dx, r0] of [[-60, 18], [-28, 24], [26, 22], [58, 16]]) {
    const e = eo(u), rr = r0 * sc * (0.6 + 0.9 * e);
    s += `<circle cx="${n(x + dx * sc * (0.6 + 0.8 * e))}" cy="${n(y - 10 * sc - 18 * sc * e)}" r="${n(rr)}" fill="#efe6d6" stroke="${INK}" stroke-width="${n(3 * sc)}" opacity="${n(0.9 * (1 - u))}"/>`;
  }
  return s;
}
// speedStreaks(x,y,t,sc,dir) motion lines behind a runner (dir 1 = moving right)
function speedStreaks(x, y, t, sc = 1, dir = 1) {
  let s = '';
  for (let i = 0; i < 4; i++) {
    const yy = y - (80 + i * 70) * sc, ph = (t * 6 + i * 0.37) % 1, L = (90 + 40 * (i % 2)) * sc;
    const x0 = x - dir * (90 + 60 * ph) * sc;
    s += `<line x1="${n(x0)}" y1="${n(yy)}" x2="${n(x0 - dir * L)}" y2="${n(yy)}" stroke="${INK}" stroke-width="${n(6 * sc)}" stroke-linecap="round" opacity="${n(0.55 * (1 - ph))}"/>`;
  }
  return s;
}

// ---- v4 layered backgrounds (parallax). bgLayers(name, t) -> [[factor, svg], ...]; factor 0 = fixed to the screen,
// 1 = moves with the characters. Wide enough (x -900..1980) for pans and zoom-outs. Horizon/floor line stays at y 1480.
const BGX0 = -900, BGX1 = 1980;
function hex6(c) { return /^#[0-9a-f]{3}$/i.test(c) ? '#' + c.slice(1).split('').map((h) => h + h).join('') : c; }
// glowRings(cx,cy,r,col,n,op,ry) soft glow made of flat concentric discs (cheap, cel-style; radial gradients are slow)
function glowRings(cx, cy, r, col, cnt = 4, op = 0.1, ry = null) {
  let s = '';
  for (let i = 0; i < cnt; i++) { const u = 1 - i / cnt; s += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(r * u)}" ry="${n((ry || r) * u)}" fill="${col}" opacity="${op}"/>`; }
  return s;
}
function bgHills(y, amp, col, seed, cnt = 6, edge = 0.35) {
  const r = rng(seed), step = (BGX1 - BGX0) / cnt;
  let d = `M${BGX0},${H + 300} L${BGX0},${n(y)}`;
  for (let i = 1; i <= cnt; i++) d += ` Q${n(BGX0 + (i - 0.5) * step)},${n(y - amp * (0.5 + 0.9 * r()))} ${n(BGX0 + i * step)},${n(y + amp * 0.12 * (r() - 0.5))}`;
  d += ` L${BGX1},${H + 300} Z`;
  return `<path d="${d}" fill="${col}" stroke="${INK}" stroke-opacity="${edge}" stroke-width="5" stroke-linejoin="round"/>`;
}
function bgCloud(x, y, sc, op = 0.95) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})" opacity="${op}"><ellipse cx="0" cy="18" rx="120" ry="26" fill="#d6ecfb"/>` +
    `<path d="M-120,20 Q-130,-20 -80,-22 Q-70,-70 -15,-60 Q10,-100 60,-70 Q110,-70 112,-25 Q140,-10 120,20 Z" fill="#ffffff"/>` +
    `<path d="M-112,14 Q0,26 116,12" fill="none" stroke="#c4def4" stroke-width="8" stroke-linecap="round"/></g>`;
}
function bgTree(x, y, sc, col = '#5fae54', trunk = '#8a5a34') {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-10" y="-70" width="20" height="72" rx="6" fill="${trunk}" stroke="${INK}" stroke-width="5" stroke-opacity="0.5"/>` +
    `<circle cx="0" cy="-110" r="62" fill="${col}" stroke="${INK}" stroke-width="5" stroke-opacity="0.5"/><circle cx="-34" cy="-80" r="40" fill="${col}"/><circle cx="34" cy="-84" r="42" fill="${col}"/>` +
    `<circle cx="22" cy="-104" r="40" fill="#000" opacity="0.08"/></g>`;
}
function groundTex(y, base, tuft, seed = 5, cnt = 70) {
  const r = rng(seed);
  let s = `<rect x="${BGX0}" y="${y}" width="${BGX1 - BGX0}" height="${H + 300 - y}" fill="${base}"/>`;
  s += `<rect x="${BGX0}" y="${y}" width="${BGX1 - BGX0}" height="90" fill="url(#floorSh4)"/>`;
  for (let i = 0; i < 5; i++) s += `<ellipse cx="${n(BGX0 + r() * (BGX1 - BGX0))}" cy="${n(y + 120 + r() * 300)}" rx="${n(160 + r() * 200)}" ry="${n(22 + r() * 20)}" fill="${tuft}" opacity="0.18"/>`;
  let d = '';
  for (let i = 0; i < cnt; i++) {
    const gx = BGX0 + r() * (BGX1 - BGX0), gy = y + 30 + Math.pow(r(), 1.4) * 420, k = 0.6 + (gy - y) / 420;
    d += `M${n(gx)},${n(gy)} l${n(-6 * k)},${n(-14 * k)} M${n(gx)},${n(gy)} l0,${n(-18 * k)} M${n(gx)},${n(gy)} l${n(6 * k)},${n(-14 * k)} `;
  }
  s += `<path d="${d}" stroke="${tuft}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  return s + `<line x1="${BGX0}" y1="${y}" x2="${BGX1}" y2="${y}" stroke="${INK}" stroke-width="6"/>`;
}
function stars4(t, cnt, seed, rMax, speed = 1.5) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < cnt; i++) {
    const x = BGX0 + r() * (BGX1 - BGX0), y = -200 + r() * 1700, rr = 1.5 + r() * rMax, op = 0.35 + 0.6 * Math.abs(Math.sin(t * speed + i * 1.7));
    s += rr > rMax * 0.8 ? twinkle(x, y, rr * 2.4, 0, '#ffffff').replace(`stroke="${INK}"`, 'stroke="none"').replace('<path ', `<path opacity="${n(op)}" `) : `<circle cx="${n(x)}" cy="${n(y)}" r="${n(rr)}" fill="#fff" opacity="${n(op)}"/>`;
  }
  return s;
}
const BG4 = {
  studio: (t) => [
    [0, `<rect width="${W}" height="${H}" fill="url(#studio)"/>`],
    [0.25, glowRings(540, 760, 620, '#ffffff', 4, 0.1, 760) +
      [-560, -180, 200, 580, 960, 1340].map((x) => `<rect x="${x}" y="260" width="300" height="1060" rx="40" fill="#cdb8f6" opacity="0.45" stroke="#b9a0ee" stroke-width="6" stroke-opacity="0.5"/>`).join('') +
      Array.from({ length: 7 }, (_, i) => `<circle cx="${(i * 233 + 90) % 1600 - 260}" cy="${200 + (i * 151) % 900}" r="${10 + (i * 7) % 18}" fill="#fff" opacity="${n(0.25 + 0.15 * Math.sin(t * 1.3 + i))}"/>`).join('')],
    [1, (() => { let s = `<rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="740" fill="#c9b6f2"/><rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="80" fill="url(#floorSh4)"/>`;
      for (const y of [1560, 1660, 1790]) s += `<line x1="${BGX0}" y1="${y}" x2="${BGX1}" y2="${y}" stroke="#b49deb" stroke-width="5"/>`;
      for (let x = BGX0 + 120; x < BGX1; x += 260) s += `<line x1="${x}" y1="1560" x2="${x + 40}" y2="1660" stroke="#b49deb" stroke-width="4"/><line x1="${x + 130}" y1="1660" x2="${x + 190}" y2="1790" stroke="#b49deb" stroke-width="4"/>`;
      return s + `<line x1="${BGX0}" y1="1480" x2="${BGX1}" y2="1480" stroke="${INK}" stroke-width="6"/>`; })()],
  ],
  day: (t) => [
    [0, `<rect width="${W}" height="${H}" fill="url(#skyDay4)"/>`],
    [0.08, glowRings(860, 330, 200, '#fff6b0', 4, 0.22) + `<circle cx="860" cy="330" r="74" fill="#ffe066" stroke="${INK}" stroke-width="6" stroke-opacity="0.35"/>` +
      bgCloud(((80 + t * 14) % 1900) - 400, 480, 1.0) + bgCloud(((900 + t * 9) % 1900) - 400, 300, 0.75, 0.85) + bgCloud(((1500 + t * 11) % 1900) - 400, 640, 0.6, 0.8)],
    [0.3, bgHills(1300, 260, '#a9d9a0', 4, 5, 0.25)],
    [0.55, bgHills(1420, 150, '#86c777', 9, 7, 0.4) + [-520, -150, 330, 760, 1180, 1600].map((x, i) => bgTree(x, 1405 - (i % 2) * 18, 0.65 + 0.12 * (i % 3), i % 2 ? '#62b35a' : '#4f9f4a')).join('')],
    [1, groundTex(1480, '#8fcf5f', '#6db446', 7, 46)],
  ],
  night: (t) => [
    [0, `<rect width="${W}" height="${H}" fill="url(#skyNight4)"/>`],
    [0.06, stars4(t, 70, 21, 3) + glowRings(820, 360, 200, '#fff8d6', 4, 0.08) + `<circle cx="820" cy="360" r="78" fill="#fff6d5" stroke="${INK}" stroke-width="6" stroke-opacity="0.4"/><circle cx="792" cy="340" r="16" fill="#efe2b8"/><circle cx="842" cy="392" r="11" fill="#efe2b8"/>`],
    [0.3, bgHills(1320, 240, '#28385a', 6, 5, 0.3)],
    [0.55, bgHills(1430, 140, '#2f4a45', 12, 7, 0.4)],
    [1, groundTex(1480, '#3c5a3a', '#2c472b', 8, 46)],
  ],
  space: (t) => [
    [0, `<rect width="${W}" height="${H}" fill="url(#space4)"/>`],
    [0.06, glowRings(220, 520, 620, '#9a6cff', 4, 0.07, 420) + glowRings(900, 1300, 560, '#2fd0e6', 4, 0.05, 480) + stars4(t, 90, 13, 2.2, 1.1)],
    [0.3, stars4(t, 26, 31, 4.5, 1.8)],
  ],
  paper: () => [[0, (() => { let s = `<rect width="${W}" height="${H}" fill="#fff8e6"/>`; for (let y = 120; y < H; y += 90) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#ecdfc0" stroke-width="4"/>`; return s + `<line x1="130" y1="0" x2="130" y2="${H}" stroke="#f4b6b0" stroke-width="4"/>`; })()]],
  // plain colour backdrop: soft centre light + vignette + faint distant shapes
  color: (t, c) => {
    const col = hex6(c), ok = /^#[0-9a-f]{6}$/i.test(col);
    if (!ok) return [[0, `<rect width="${W}" height="${H}" fill="${c}"/>`]];
    const r = rng(parseInt(col.slice(1), 16) % 9973 + 1), tint = mixHex(col, '#ffffff', 0.35), deep = mixHex(col, '#1c1c3a', 0.07);
    let far = '';
    for (let i = 0; i < 7; i++) far += `<circle cx="${n(BGX0 + 200 + r() * 2400)}" cy="${n(150 + r() * 1500)}" r="${n(90 + r() * 220)}" fill="${i % 3 ? tint : deep}" opacity="${n(i % 3 ? 0.28 + 0.15 * r() : 0.12)}"/>`;
    return [[0, `<rect width="${W}" height="${H}" fill="${col}"/>` + glowRings(540, 820, 760, '#ffffff', 3, 0.07, 900)], [0.2, far]];
  },
};
function bgLayers(b, t) {
  if (BG4[b] && b !== 'color') return BG4[b](t);
  if (typeof b === 'string' && b[0] === '#') return BG4.color(t, b);
  return [[0, `<rect width="${W}" height="${H}" fill="${b}"/>`]];
}

// ---- Great Emu War pieces (2026-11-27) ----
// emu(x,y,sc,{t,run,mood:'calm'|'smug'|'scared'|'gasp'|'mad',flip,helmet,dip}) shaggy brown emu, feet at (x,y), faces right
function emu(x, y, sc, o = {}) {
  let shag = '';
  for (let i = 0; i < 11; i++) { const xx = -130 + i * 26, yy = -262 + 10 * Math.sin(i * 1.7); shag += `<path d="M${xx},${n(yy - 40)} q-6,30 -16,${n(46 + 8 * (i % 3))}" fill="none" stroke="#3e2a1b" stroke-width="6" stroke-linecap="round"/>`; }
  for (let i = 0; i < 6; i++) shag += `<path d="M${-100 + i * 40},-380 q10,26 -4,52" fill="none" stroke="#8a6a48" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;
  const hat = o.helmet ? `<g transform="translate(-4 -18) rotate(-8)"><ellipse cx="0" cy="0" rx="66" ry="14" fill="#5d6236" stroke="${INK}" stroke-width="6"/><path d="M-42,-2 Q-40,-56 0,-58 Q40,-56 42,-2 Z" fill="#737a44" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-26,-30 Q-10,-46 12,-44" fill="none" stroke="#9aa264" stroke-width="6" stroke-linecap="round"/></g>` : '';
  return ostrich(x, y, sc, Object.assign({ skin: '#7f8aa0', body: '#5e4330', plume: '#6e5036', wing: '#4a3424', beak: '#4a4a52', beak2: '#3a3a40', bodyX: shag, hat }, o));
}
// emuHerd(t,y,cnt,sc,seed,run,spread) a mob of emus; spread>0 makes them scatter outward over time (dir alternates)
function emuHerd(t, y, cnt, sc, seed = 7, run = 0, spread = 0) {
  const r = rng(seed), it = [];
  for (let i = 0; i < cnt; i++) it.push({ x: 60 + r() * 960, d: r(), p: r() * 3, f: r() > 0.5 });
  it.sort((a, b) => a.d - b.d);
  return it.map(e => { const dir = e.f ? -1 : 1, xx = e.x + dir * spread * (400 + 300 * e.d);
    return emu(xx, y + e.d * 240, sc * (0.55 + 0.55 * e.d), { t: t + e.p, run, flip: e.f, mood: run ? 'gasp' : 'calm' }); }).join('');
}
// wheatField(t,y,h,dense,eaten) golden wheat stalks swaying, tops at y, bottom at y+h; eaten 0..1 removes heads
function wheatField(t, y, h = 260, dense = 34, eaten = 0) {
  const r = rng(11);
  let s = `<rect x="-60" y="${n(y + h * 0.35)}" width="${W + 120}" height="${n(h)}" fill="#d9a83c"/>`;
  for (let i = 0; i < dense; i++) {
    const x = -30 + i * (W + 60) / dense + r() * 20, hh = h * (0.7 + 0.3 * r()), sw = 10 * Math.sin(t * 2 + i * 0.6), top = y + h - hh;
    s += `<path d="M${n(x)},${n(y + h)} Q${n(x + sw * 0.4)},${n(top + hh * 0.5)} ${n(x + sw)},${n(top)}" fill="none" stroke="#b9862a" stroke-width="7" stroke-linecap="round"/>`;
    if (r() > eaten) s += `<g transform="translate(${n(x + sw)} ${n(top)}) rotate(${n(sw * 0.8)})"><ellipse cx="0" cy="-24" rx="13" ry="34" fill="#f2c94c" stroke="${INK}" stroke-width="5"/><path d="M-12,-36 L-22,-62 M0,-56 L0,-84 M12,-36 L22,-62" stroke="#c99a2e" stroke-width="4" stroke-linecap="round"/></g>`;
  }
  return s;
}
// lewisGun(x,y,sc,ang,fire,t,jam) WWI machine gun on a bipod, (x,y) = bipod feet, barrel points right; fire 0..1 muzzle flash; jam smoke
function lewisGun(x, y, sc, ang = 0, fire = 0, t = 0, jam = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M60,0 L110,-120 M160,0 L110,-120" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
  s += `<g transform="translate(110 -130) rotate(${n(ang)})">`;
  s += `<path d="M-170,-10 L-260,30 L-250,62 L-150,26 Z" fill="#8a5a2b" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += celShape({ x: -170, y: -34, w: 120, h: 56, rx: 10 }, '#4a4f55', { sw: 8 });
  s += celShape({ x: -60, y: -40, w: 230, h: 68, rx: 22 }, '#5c636b', { sw: 8 });
  for (let i = 0; i < 6; i++) s += `<line x1="${-40 + i * 36}" y1="-34" x2="${-40 + i * 36}" y2="22" stroke="#3a3f45" stroke-width="5"/>`;
  s += `<rect x="168" y="-18" width="70" height="24" rx="6" fill="#3a3f45" stroke="${INK}" stroke-width="7"/>`;
  s += `<ellipse cx="-110" cy="-52" rx="74" ry="18" fill="#3a3f45" stroke="${INK}" stroke-width="7"/><ellipse cx="-110" cy="-58" rx="22" ry="6" fill="#5c636b"/>`;
  if (fire > 0.02 && Math.sin(t * 60) > -0.2) { const f = fire * (0.8 + 0.4 * Math.abs(Math.sin(t * 37))); s += `<g transform="translate(250 -6) scale(${n(f)})"><path d="M0,0 L60,-40 L50,-10 L110,0 L50,10 L60,40 Z" fill="#ffd23f" stroke="#ff8a3d" stroke-width="6" stroke-linejoin="round"/><circle cx="18" cy="0" r="16" fill="#fff6a8"/></g>`; }
  if (jam > 0.02) for (let i = 0; i < 4; i++) { const u = (t * 0.7 + i / 4) % 1; s += `<circle cx="${n(-60 + 30 * Math.sin(u * 9 + i))}" cy="${n(-70 - u * 260)}" r="${n((20 + u * 40) * jam)}" fill="#9aa0a6" opacity="${n(0.75 * (1 - u))}"/>`; }
  return s + `</g></g>`;
}
// armyTruck(x,groundY,sc,t,bump,gun) 1930s army truck facing right; bump 0..1 bounces it; gun=1 puts a Lewis gun in the back
function armyTruck(x, y, sc, t, bump = 0, gun = 1, fire = 0) {
  const b = bump * 16 * Math.abs(Math.sin(t * 9)), tilt = bump * 2.5 * Math.sin(t * 7);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">${shadow(0, 0, 300, 20)}`;
  s += `<g transform="translate(0 ${n(-b)}) rotate(${n(tilt)} 0 -120)">`;
  if (gun) s += lewisGun(-150, -230, 0.62, -6 + 8 * bump * Math.sin(t * 11), fire, t);
  s += celShape({ x: -290, y: -230, w: 330, h: 120, rx: 10 }, '#6f7442', { sw: 9 });
  for (const xx of [-230, -160, -90, -20]) s += `<line x1="${xx}" y1="-226" x2="${xx}" y2="-114" stroke="#4f5330" stroke-width="6"/>`;
  s += celShape({ d: 'M40,-110 L40,-290 L170,-290 L215,-200 L290,-190 Q306,-186 306,-170 L306,-110 Z', size: 90 }, '#7c8249', { sw: 9 });
  s += `<path d="M60,-270 L150,-270 L182,-206 L60,-206 Z" fill="#bfe3f2" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<circle cx="296" cy="-160" r="12" fill="#fff6a8" stroke="${INK}" stroke-width="5"/>`;
  s += `<rect x="-300" y="-118" width="610" height="22" rx="8" fill="#3a3d28" stroke="${INK}" stroke-width="7"/></g>`;
  for (const wx of [-190, 200]) {
    s += `<g transform="translate(${wx} -62) rotate(${n(t * 400)})"><circle r="62" fill="#2b2b30" stroke="${INK}" stroke-width="8"/><circle r="28" fill="#8a8f96" stroke="${INK}" stroke-width="6"/>`;
    for (let i = 0; i < 5; i++) s += `<line x1="0" y1="0" x2="${n(28 * Math.cos(i * 1.2566))}" y2="${n(28 * Math.sin(i * 1.2566))}" stroke="${INK}" stroke-width="5"/>`;
    s += `</g>`;
  }
  if (bump > 0) s += dust(-320, -10, (t * 2) % 1, 0, 1.4);
  return s + `</g>`;
}
// slouchHat(gx,gy,sc) Australian army slouch hat (left brim pinned up) on a guy at (gx,gy,sc)
function slouchHat(gx, gy, sc) {
  return `<g transform="translate(${n(gx)} ${n(gy - sc * 318)}) scale(${n(sc * 0.62)})"><path d="M-200,38 Q0,66 190,38 Q200,24 180,18 L-60,22 Z" fill="#8a7650" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-90,30 L-150,-80 Q-160,-110 -120,-90 L-60,20 Z" fill="#8a7650" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-80,30 L-70,-60 Q0,-100 80,-60 L92,30 Z" fill="#a08a5e" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M0,-80 L0,-50" stroke="${INK}" stroke-width="6"/><rect x="-86" y="2" width="176" height="22" fill="#4a3a22"/><circle cx="-128" cy="-60" r="14" fill="#d9b04a" stroke="${INK}" stroke-width="5"/></g>`;
}
// bullet(x,y,sc,ang) one rifle cartridge; bulletRow(x,y,sc,cnt,gap,k) a row that pops in one by one with k (0..1)
function bullet(x, y, sc, ang = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-16" y="-20" width="32" height="70" rx="5" fill="#d9a83c" stroke="${INK}" stroke-width="6"/><path d="M-16,-20 Q-16,-70 0,-80 Q16,-70 16,-20 Z" fill="#c0703a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-10" y="-10" width="6" height="52" fill="#f2d27a"/></g>`;
}
function bulletRow(x, y, sc, cnt, gap = 80, k = 1) {
  let s = ''; const m = Math.ceil(cnt * clamp(k));
  for (let i = 0; i < m; i++) s += bullet(x + (i - (cnt - 1) / 2) * gap * sc, y, sc, -6 + 12 * (i % 2));
  return s;
}

// ---- swim-after-eating pieces (2026-11-28) ----
// pool(t,y,part) swimming pool, water surface at y. part 'back' (tiled wall, deck, water) then draw swimmers, then part 'front' (water over their bodies)
function pool(t, y, part = 'back') {
  const wav = (yy, a, ph) => { let d = `M-60,${n(yy)}`; for (let x = -60; x <= W + 60; x += 60) d += ` Q${x + 30},${n(yy - a * Math.sin(t * 3 + x * 0.02 + ph))} ${x + 60},${n(yy)}`; return d; };
  if (part === 'front') {
    let s = `<path d="${wav(y + 40, 10, 1)} L${W + 60},1920 L-60,1920 Z" fill="#4fb6e8" opacity="0.82"/>`;
    s += `<path d="${wav(y + 40, 10, 1)}" fill="none" stroke="#e8f8ff" stroke-width="10" stroke-linecap="round"/>`;
    for (let i = 0; i < 7; i++) { const x = (i * 170 + t * 40) % (W + 100) - 50, yy = y + 140 + (i % 3) * 120; s += `<path d="M${n(x)},${yy} q30,-14 60,0" fill="none" stroke="#bfeaff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`; }
    return s;
  }
  let s = `<rect x="-60" y="${n(y - 120)}" width="${W + 120}" height="${n(1980 - y)}" fill="#7fd0f2"/>`;
  for (let x = -60; x < W + 60; x += 60) s += `<line x1="${x}" y1="${n(y - 120)}" x2="${x}" y2="1920" stroke="#9fe0fa" stroke-width="4"/>`;
  for (let yy = y - 60; yy < 1920; yy += 60) s += `<line x1="-60" y1="${n(yy)}" x2="${W + 60}" y2="${n(yy)}" stroke="#9fe0fa" stroke-width="4"/>`;
  s += `<rect x="-60" y="${n(y - 170)}" width="${W + 120}" height="56" fill="#f4efe6" stroke="${INK}" stroke-width="8"/>`;
  for (let x = -40; x < W + 60; x += 120) s += `<rect x="${x}" y="${n(y - 164)}" width="56" height="44" fill="#2f7fc1" opacity="0.85"/>`;
  s += `<path d="${wav(y, 8, 0)} L${W + 60},1920 L-60,1920 Z" fill="#3aa3dc" opacity="0.55"/>`;
  return s;
}
// poolLadder(x,y,sc) chrome ladder, (x,y) = deck top
function poolLadder(x, y, sc) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (const lx of [-50, 50]) s += `<path d="M${lx},260 L${lx},-40 Q${lx},-110 ${lx + 60},-110" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M${lx},260 L${lx},-40 Q${lx},-110 ${lx + 60},-110" fill="none" stroke="#d8dde3" stroke-width="10" stroke-linecap="round"/>`;
  for (const yy of [40, 120, 200]) s += `<rect x="-50" y="${yy}" width="100" height="14" rx="6" fill="#d8dde3" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
// sandwich(x,y,sc,ang,bite) big sandwich centred at (x,y); bite 0..1 takes a bite out of the right corner
function sandwich(x, y, sc, ang = 0, bite = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<defs><clipPath id="swb${Math.round(x)}${Math.round(y)}"><path d="M-200,-200 L200,-200 L200,200 L-200,200 Z${bite > 0.02 ? ` M${n(150 - 10 * bite)},-60 a${n(60 * bite)},${n(60 * bite)} 0 1 0 0.1,0 Z` : ''}" clip-rule="evenodd"/></clipPath></defs><g clip-path="url(#swb${Math.round(x)}${Math.round(y)})">`;
  s += celShape({ d: 'M-150,30 Q-160,70 -120,74 L120,74 Q160,70 150,30 Z', size: 40 }, '#e8b56a', { sw: 7 });
  s += `<path d="M-160,10 Q-120,40 -80,12 Q-40,42 0,12 Q40,42 80,12 Q120,40 160,10 L150,34 L-150,34 Z" fill="#7ac943" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<rect x="-150" y="-12" width="300" height="26" rx="10" fill="#e8413a" stroke="${INK}" stroke-width="6"/>`;
  s += `<path d="M-150,-14 L150,-14 L130,-34 L-120,-34 Z" fill="#ffd23f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += celShape({ d: 'M-155,-30 Q-170,-110 -60,-118 Q0,-130 60,-118 Q170,-110 155,-30 Z', size: 50 }, '#f2c27a', { sw: 7 });
  for (const [sx, sy] of [[-70, -80], [-20, -95], [40, -85], [90, -70]]) s += `<ellipse cx="${sx}" cy="${sy}" rx="7" ry="4" fill="#fff6dc"/>`;
  return s + `</g></g>`;
}
// lifeRing(x,y,sc,t) red/white lifebuoy, bobbing
function lifeRing(x, y, sc, t = 0) {
  const b = 8 * Math.sin(t * 3);
  let s = `<g transform="translate(${n(x)} ${n(y + b)}) rotate(${n(6 * Math.sin(t * 2))}) scale(${n(sc)})">`;
  s += `<circle r="110" fill="#fbfbf7" stroke="${INK}" stroke-width="9"/>`;
  for (let i = 0; i < 4; i++) { const a0 = i * Math.PI / 2 + 0.3, a1 = a0 + 0.7; s += `<path d="M${n(110 * Math.cos(a0))},${n(110 * Math.sin(a0))} A110,110 0 0 1 ${n(110 * Math.cos(a1))},${n(110 * Math.sin(a1))} L${n(55 * Math.cos(a1))},${n(55 * Math.sin(a1))} A55,55 0 0 0 ${n(55 * Math.cos(a0))},${n(55 * Math.sin(a0))} Z" fill="#e8413a" stroke="${INK}" stroke-width="6"/>`; }
  s += `<circle r="55" fill="none" stroke="${INK}" stroke-width="9"/>`;
  return s + `</g>`;
}
// bottle(x,y,sc,col,lab,ang) glass drink bottle, (x,y) = bottom centre
function bottle(x, y, sc, col = '#5a8a3a', lab = 'BEER', ang = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ d: 'M-60,0 L-60,-200 Q-60,-250 -24,-280 L-24,-360 L24,-360 L24,-280 Q60,-250 60,-200 L60,0 Z', size: 50 }, col, { sw: 8 });
  s += `<rect x="-30" y="-384" width="60" height="28" rx="6" fill="#ffd23f" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-52" y="-170" width="104" height="90" rx="10" fill="#fbf2d8" stroke="${INK}" stroke-width="6"/>`;
  s += `<text x="0" y="-112" text-anchor="middle" font-family="Poppins, Arial Black, sans-serif" font-weight="900" font-size="${lab.length > 6 ? 18 : lab.length > 5 ? 22 : 30}" fill="${INK}">${lab}</text>`;
  s += `<path d="M-40,-220 Q-44,-120 -40,-30" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.4"/>`;
  return s + `</g>`;
}
// bloodFlow(gx,gy,sc,t,belly) red dots flowing from the chest of a guy at (gx,gy,sc): a big stream to the belly, smaller ones to arms/legs
function bloodFlow(gx, gy, sc, t, belly = 1) {
  const p0 = [0, -190], tg = [[[0, -105], 4, 9 * belly], [[-95, -150], 3, 6], [[95, -150], 3, 6], [[-35, -20], 3, 6], [[35, -20], 3, 6]];
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  for (const [[ex, ey], cnt, r] of tg) for (let i = 0; i < cnt; i++) { const u = (t * 0.9 + i / cnt) % 1; s += `<circle cx="${n(lerp(p0[0], ex, u))}" cy="${n(lerp(p0[1], ey, u))}" r="${n(r)}" fill="#e8413a" stroke="${INK}" stroke-width="2"/>`; }
  s += `<path d="M-14,-200 C-14,-214 0,-214 0,-202 C0,-214 14,-214 14,-200 C14,-188 0,-180 0,-172 C0,-180 -14,-188 -14,-200 Z" fill="#e8413a" stroke="${INK}" stroke-width="3"/>`;
  return s + `</g>`;
}

// ==== Historias Club (2026-11-29): phase 0.6 lighting, 0.8 bg "office1940", spy wear. =============================
// Nothing below draws unless a spec calls it, so Culture With Data renders stay byte-identical.
// LIGHTING. light() registers a light for the current frame (returns ''); the runtime then lays a darkness overlay over the
// shot with a soft hole per light + an additive glow, and a screen vignette. Stamps/pops/counts/checks go above the dark.
//   light(x, y, r, col, o)  o: {k: strength 0..1, flicker: 0..1 (candle/bulb noise), sway: px | {amp, t0, decay, hz, deg}
//     (swinging lamp; with t0 it starts at t0 and dies out), cone: [angleDeg (90 = down), widthDeg] (lamp/flashlight beam),
//     spill: 0..1 radius of the soft round spill around a cone (0.6), spillK: its strength (0.8), spillAt: [dx, dy] shift of
//     the spill centre (light bounced off the wall behind the subject), glow: 0..1 (0.3),
//     cut: y below which the light does not reach (a lamp on a desk does not light the desk front), t}
//   darkness(alpha = 0.82, col = '#05070f') sets the overlay (any light turns it on)   vignette(s = 0.7) corners (0 = off)
//   Faster: STYLE = dict(..., vignette=0.8) bakes the vignette into the static grain overlay (then vignette() is not needed)
//   castShadow(svg, lx, ly, len = 1.6, {lie, op, blur, col}) dark blurred copy of svg on the wall, away from the light
//     (len = size on the wall). lie = taller and wrong-shaped (fear beats). guy(..., cast=(lx, ly, len[, lie])) does it
//     for a rigged character + its wear; guy(..., rim=(col, lx, ly)) adds a rim light on the side facing the light.
//   fx above the darkness: redClue(svg) slow red pulse + glow, eyesInDark(x, y), dustMotes(x, y, r), rainStreaks(density)
//   atmosphere (normal layer): fogBand(y, speed)
const LX = { lights: [], fx: [], dark: null, vig: null, t: 0 };
const LIGHT_TOP = { stamp: 1, pop: 1, count: 1, check: 1, sparkle: 1 };
function lightReset(t) { LX.lights.length = 0; LX.fx.length = 0; LX.dark = null; LX.vig = null; LX.t = t; }
function flickerK(t, amt, seed = 0) {
  if (!amt) return 1;
  const w = 0.05 * Math.sin(t * 23.7 + seed) + 0.035 * Math.sin(t * 41.3 + 1.3 + seed) + 0.03 * Math.sin(t * 7.3 + 2 * seed);
  return 1 + amt * (w - 0.25 * Math.pow(Math.max(0, Math.sin(t * 1.3 + seed)), 60));   // rare short dips (bad bulb)
}
function light(x, y, r, col = '#ffb347', o = {}) {
  const t = o.t === undefined ? LX.t : o.t;
  let dx = 0, ang = o.cone ? o.cone[0] : 90;
  if (o.sway) {
    const s = typeof o.sway === 'number' ? { amp: o.sway } : o.sway, u = t - (s.t0 || 0);
    if (u >= 0) { const e = s.t0 === undefined ? 1 : Math.exp(-(s.decay || 0.7) * u), w = Math.sin(u * 2 * Math.PI * (s.hz || 0.55)) * e; dx = s.amp * w; ang -= w * (s.deg || 12); }
  }
  const f = flickerK(t, o.flicker || 0, x * 0.013 + y * 0.007);
  LX.lights.push({ x: x + dx, y, r: r * (1 + (f - 1) * 0.5), col, k: (o.k === undefined ? 1 : o.k) * f, cone: o.cone ? [ang, o.cone[1]] : null,
    spill: o.spill === undefined ? 0.6 : o.spill, spillK: o.spillK === undefined ? 0.8 : o.spillK, spillAt: o.spillAt || [0, 0], glow: o.glow === undefined ? 0.3 : o.glow, cut: o.cut, soft: !!o.soft });
  return '';
}
function darkness(alpha = 0.82, col = '#05070f') { LX.dark = { alpha, col }; return ''; }
function vignette(s = 0.7) { LX.vig = s; return ''; }
function lightFx(svg) { LX.fx.push(svg); return ''; }
const LSTOPS = [[0, 1], [0.3, 0.95], [0.55, 0.74], [0.8, 0.34], [1, 0]];
function lightGrad(id, x, y, r, col, k) {
  return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(1, r))}">` +
    LSTOPS.map(([o, a]) => `<stop offset="${o}" stop-color="${col}" stop-opacity="${n(clamp(a * k))}"/>`).join('') + `</radialGradient>`;
}
function coneD(x, y, r, ang, w) {
  const a0 = (ang - w / 2) * D2R, a1 = (ang + w / 2) * D2R;
  return `M${n(x + 30 * Math.cos(a0))},${n(y + 30 * Math.sin(a0))} L${n(x + r * Math.cos(a0))},${n(y + r * Math.sin(a0))} A${n(r)},${n(r)} 0 0 1 ${n(x + r * Math.cos(a1))},${n(y + r * Math.sin(a1))} L${n(x + 30 * Math.cos(a1))},${n(y + 30 * Math.sin(a1))} Z`;
}
// called by the runtime once per shot after its items are drawn; null = the shot uses no lighting (old specs).
// The darkness is painted on a small canvas (1/6 res; it is a smooth gradient) and drawn scaled: ~5x cheaper than an SVG mask.
const LCV = { c: null, x: null, c2: null, x2: null, sc: 1 / 6 };
function lightGradC(x, cx, cy, r, k) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(1, r));
  for (const [o, a] of LSTOPS) g.addColorStop(o, `rgba(0,0,0,${n(clamp(a * k))})`);
  return g;
}
function darkImage(d, BX, BY, BW, BH) {
  const sc = LCV.sc, w = Math.round(BW * sc), h = Math.round(BH * sc);
  if (!LCV.c) { LCV.c = document.createElement('canvas'); LCV.x = LCV.c.getContext('2d'); }
  const c = LCV.c, x = LCV.x;
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none'; x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
  x.clearRect(0, 0, w, h); x.fillStyle = d.col; x.globalAlpha = clamp(d.alpha); x.fillRect(0, 0, w, h); x.globalAlpha = 1;
  x.globalCompositeOperation = 'destination-out';
  for (const l of LX.lights) {
    const k = clamp(l.k, 0, 1.2);
    x.save(); x.setTransform(sc, 0, 0, sc, -BX * sc, -BY * sc);
    if (l.cut !== undefined) { x.beginPath(); x.rect(BX, BY, BW, l.cut - BY); x.clip(); }
    if (l.cone) {
      const a0 = (l.cone[0] - l.cone[1] / 2) * D2R, a1 = (l.cone[0] + l.cone[1] / 2) * D2R;
      x.filter = 'blur(4px)'; x.fillStyle = lightGradC(x, l.x, l.y, l.r, k);
      x.beginPath(); x.moveTo(l.x + 30 * Math.cos(a0), l.y + 30 * Math.sin(a0)); x.arc(l.x, l.y, l.r, a0, a1); x.lineTo(l.x + 30 * Math.cos(a1), l.y + 30 * Math.sin(a1)); x.closePath(); x.fill();
      x.filter = 'none';
      const rs = l.r * l.spill;
      if (rs > 1) { const sx = l.x + l.spillAt[0], sy = l.y + l.spillAt[1]; x.fillStyle = lightGradC(x, sx, sy, rs, k * l.spillK); x.fillRect(sx - rs, sy - rs, 2 * rs, 2 * rs); }
    } else { x.fillStyle = lightGradC(x, l.x, l.y, l.r, k); x.fillRect(l.x - l.r, l.y - l.r, 2 * l.r, 2 * l.r); }
    x.restore();
  }
  return c.toDataURL('image/png');
}
// additive glow of every light (warm colour), same small canvas trick, drawn with mix-blend-mode: screen
function glowImage(BX, BY, BW, BH) {
  const sc = LCV.sc, w = Math.round(BW * sc), h = Math.round(BH * sc);
  if (!LCV.c2) { LCV.c2 = document.createElement('canvas'); LCV.x2 = LCV.c2.getContext('2d'); }
  const c = LCV.c2, x = LCV.x2;
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none'; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h);
  x.globalCompositeOperation = 'lighter';
  const grad = (cx, cy, r, col, k) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(1, r)), rgb = hex6(col).slice(1).match(/../g).map((q) => parseInt(q, 16)).join(',');
    for (const [o, a] of LSTOPS) g.addColorStop(o, `rgba(${rgb},${n(clamp(a * k))})`); return g; };
  let any = false;
  for (const l of LX.lights) {
    if (!(l.glow > 0)) continue;
    any = true;
    const k = clamp(l.k, 0, 1.2);
    x.save(); x.setTransform(sc, 0, 0, sc, -BX * sc, -BY * sc);
    if (l.cut !== undefined) { x.beginPath(); x.rect(BX, BY, BW, l.cut - BY); x.clip(); }
    if (l.cone) {
      const a0 = (l.cone[0] - l.cone[1] / 2) * D2R, a1 = (l.cone[0] + l.cone[1] / 2) * D2R;
      x.filter = 'blur(4px)'; x.fillStyle = grad(l.x, l.y, l.r, l.col, l.glow * k);
      x.beginPath(); x.moveTo(l.x + 30 * Math.cos(a0), l.y + 30 * Math.sin(a0)); x.arc(l.x, l.y, l.r, a0, a1); x.lineTo(l.x + 30 * Math.cos(a1), l.y + 30 * Math.sin(a1)); x.closePath(); x.fill();
      x.filter = 'none';
      const rs = l.r * l.spill;
      if (rs > 1) { const sx = l.x + l.spillAt[0], sy = l.y + l.spillAt[1]; x.fillStyle = grad(sx, sy, rs, l.col, l.glow * 0.7 * k); x.fillRect(sx - rs, sy - rs, 2 * rs, 2 * rs); }
    } else { const r = l.r * 0.85; x.fillStyle = grad(l.x, l.y, r, l.col, l.glow * k); x.fillRect(l.x - r, l.y - r, 2 * r, 2 * r); }
    x.restore();
  }
  return any ? c.toDataURL('image/png') : null;
}
function lightPass() {
  if (!LX.lights.some((l) => !l.soft) && !LX.dark && !LX.fx.length && LX.vig === null) return null;   // soft lights (host phone) never darken a shot alone
  const d = Object.assign({ alpha: 0.82, col: '#05070f' }, LX.dark || {});
  const BX = -420, BY = -420, BW = 1920, BH = 2760;   // visible area at any camera move (zoom >= 1, pans)
  const gi = glowImage(BX, BY, BW, BH);
  const world = `<image href="${darkImage(d, BX, BY, BW, BH)}" x="${BX}" y="${BY}" width="${BW}" height="${BH}" preserveAspectRatio="none"/>` +
    (gi ? `<image href="${gi}" x="${BX}" y="${BY}" width="${BW}" height="${BH}" preserveAspectRatio="none" style="mix-blend-mode:screen"/>` : '') + LX.fx.join('');
  const v = LX.vig === null ? ((window.STYLE || {}).vignette ? 0 : 0.7) : LX.vig, vg = uid('lvg');   // STYLE.vignette = baked into the grain overlay
  const screen = v > 0 ? `<defs><radialGradient id="${vg}" gradientUnits="userSpaceOnUse" cx="540" cy="900" r="1160"><stop offset="0.48" stop-color="${d.col}" stop-opacity="0"/>` +
    `<stop offset="0.78" stop-color="${d.col}" stop-opacity="${n(v * 0.42)}"/><stop offset="1" stop-color="${d.col}" stop-opacity="${n(v)}"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#${vg})"/>` : '';
  return { world, screen };
}
function castShadow(svg, lx, ly, len = 1.6, o = {}) {
  const op = o.op === undefined ? 0.72 : o.op, col = o.col || '#05060c';
  const sx = o.lie ? len * 0.88 : len, sy = o.lie ? len * 1.35 : len, sk = o.lie ? -10 : (o.skew || 0);
  // silhouette = the same drawing with every fill/stroke in the shadow colour (no filter: cheap on every frame)
  const sil = svg.replace(/ (fill|stroke)="(?!none)[^"]*"/g, ` $1="${col}"`).replace(/ (opacity|fill-opacity|stroke-opacity)="[^"]*"/g, '').replace(/<defs>[\s\S]*?<\/defs>/g, (d) => d);
  return `<g opacity="${op}"><g transform="translate(${n(lx)} ${n(ly)}) skewX(${sk}) scale(${n(sx)} ${n(sy)}) translate(${n(-lx)} ${n(-ly)})">${sil}</g></g>`;
}
// rim light (guy()/guyHead() call these only when o.rim is set): a light-coloured band inside the edge facing the light
function rimOf(it, R) {
  const r = it.rim, hx = R.X, hy = R.Y - 300 * it.sc; let ux = r[1] - hx, uy = r[2] - hy; const L = Math.hypot(ux, uy) || 1;
  return { col: r[0], op: r[3] === undefined ? 0.9 : r[3], ux: (ux / L) * R.face, uy: uy / L };
}
function rimPath(d, rim) { return `<path d="${d}" fill="none" stroke="${rim.col}" stroke-opacity="${rim.op}" stroke-width="11" transform="translate(${n(-rim.ux * 10)} ${n(-rim.uy * 10)})"/>`; }
function rimHead(clipId, rim) { return `<g clip-path="url(#${clipId})"><circle cx="0" cy="-300" r="72" fill="none" stroke="${rim.col}" stroke-opacity="${rim.op}" stroke-width="11" transform="translate(${n(-rim.ux * 10)} ${n(-rim.uy * 10)})"/></g>`; }
// redClue(svg, {x, y, r}) the story's key object: slow red pulse + glow above the dark; centre read from its first translate()
function redClue(svg, o = {}) {
  const m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(svg), sm = /scale\(([-\d.]+)/.exec(svg);
  const x = o.x !== undefined ? o.x : m ? +m[1] : 540, y = o.y !== undefined ? o.y : m ? +m[2] : 960, r = o.r || 190 * (sm ? +sm[1] : 1);
  const p = 0.5 + 0.5 * Math.sin(LX.t * 2.2), id = uid('rc');
  LX.lights.push({ x, y, r: r * 1.1, col: '#d7263d', k: 0.5, cone: null, spill: 0, spillK: 0, spillAt: [0, 0], glow: 0 });
  lightFx(`<defs><radialGradient id="${id}"><stop offset="0" stop-color="#ff3b52" stop-opacity="0.55"/><stop offset="0.55" stop-color="#d7263d" stop-opacity="0.22"/><stop offset="1" stop-color="#d7263d" stop-opacity="0"/></radialGradient></defs>` +
    `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r * (1 + 0.08 * p))}" ry="${n(r * 0.62 * (1 + 0.08 * p))}" fill="url(#${id})" opacity="${n(0.45 + 0.35 * p)}" style="mix-blend-mode:screen"/>`);
  return svg;
}
// eyesInDark(x, y, sc, {gap, col, seed}) two glints in the dark that blink now and then
function eyesInDark(x, y, sc = 1, o = {}) {
  const g = (o.gap || 46) * sc, col = o.col || '#fff3c4', t = LX.t, ph = ((t + (o.seed || 0) * 1.7) % 3.4) / 3.4, b = ph > 0.93 ? Math.abs(Math.cos((ph - 0.93) / 0.07 * Math.PI)) : 1;
  return lightFx([-1, 1].map((s) => `<ellipse cx="${n(x + s * g / 2)}" cy="${n(y)}" rx="${n(9 * sc)}" ry="${n(6 * sc * b + 0.5)}" fill="${col}"/>` + glowRings(x + s * g / 2, y, 26 * sc, col, 3, 0.08)).join(''));
}
// dustMotes(x, y, r, {cnt, seed, col}) specks drifting inside a light pool / cone (drawn lit)
function dustMotes(x, y, r, o = {}) {
  const rr = rng(o.seed || 17), t = LX.t, col = o.col || '#ffe7b0';
  let s = '';
  for (let i = 0; i < (o.cnt || 26); i++) {
    const a = rr() * 6.283, d = Math.sqrt(rr()) * r, px = x + Math.cos(a) * d + 18 * Math.sin(t * 0.4 + i), py = y + Math.sin(a) * d - ((t * (8 + 10 * rr()) + i * 40) % 80) + 40;
    s += `<circle cx="${n(px)}" cy="${n(py)}" r="${n(1.6 + 2.2 * rr())}" fill="${col}" opacity="${n(0.25 + 0.45 * Math.abs(Math.sin(t * 1.1 + i * 2.3)))}"/>`;
  }
  return lightFx(s);
}
// rainStreaks(density, {col, ang, speed}) slanted rain over the whole frame (mafia nights), above the dark, faint
function rainStreaks(density = 1, o = {}) {
  const rr = rng(23), t = LX.t, col = o.col || '#9fc3ff', ang = (o.ang || 12) * D2R, sp = o.speed || 1900;
  let d = '';
  for (let i = 0; i < 90 * density; i++) {
    const x0 = -200 + rr() * 1500, y0 = ((rr() * 2400 + t * sp * (0.8 + 0.4 * rr())) % 2400) - 300, L = 40 + 50 * rr();
    d += `M${n(x0 - Math.sin(ang) * y0 * 0.3)},${n(y0)} l${n(-Math.sin(ang) * L)},${n(Math.cos(ang) * L)} `;
  }
  return lightFx(`<path d="${d}" stroke="${col}" stroke-width="3" stroke-linecap="round" opacity="0.28"/>`);
}
// fogBand(y, speed, {h, op, col}) slow drifting fog band (normal layer: it shows where the light is)
function fogBand(y, speed = 20, o = {}) {
  const h = o.h || 220, op = o.op || 0.16, col = o.col || '#a9bccf', t = LX.t;
  let s = '';
  for (let i = 0; i < 7; i++) { const x = ((i * 430 + t * speed * (0.7 + 0.1 * i)) % 3000) - 1100; s += `<ellipse cx="${n(x)}" cy="${n(y + 30 * Math.sin(i * 1.9))}" rx="${n(420 + 60 * (i % 3))}" ry="${n(h / 2)}" fill="${col}" opacity="${n(op * (0.6 + 0.4 * (i % 2)))}"/>`; }
  return s;
}

// ---- spy archetype wear (make.py spy() attaches these to the guy, so they ride his hops, leans and flips) ----
// trenchCoat(gx, gy, sc, col) popped collar, lapels, double buttons, belt + long skirt on a guy whose body is col
function trenchCoat(gx, gy, sc, col = '#8c7a5a') {
  const dk = mixHex(col, '#000000', 0.3), lt = mixHex(col, '#ffffff', 0.14);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  s += `<path d="M-54,-98 L-72,-32 Q0,-20 72,-32 L54,-98 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M4,-94 L8,-26" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-61,-124 Q0,-110 61,-124 L59,-104 Q0,-92 -59,-104 Z" fill="${dk}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-12" y="-121" width="26" height="22" rx="4" fill="none" stroke="#c9a24a" stroke-width="5"/>`;
  s += `<path d="M-34,-226 L-4,-148 L-42,-188 Z M30,-226 L4,-148 L40,-188 Z" fill="${lt}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  for (const [bx, by] of [[-18, -170], [18, -170], [-18, -140], [18, -140]]) s += `<circle cx="${bx}" cy="${by}" r="5.5" fill="${dk}" stroke="${INK}" stroke-width="3"/>`;
  s += `<path d="M-44,-216 Q-70,-230 -72,-260 Q-52,-250 -26,-234 Z M44,-216 Q70,-230 72,-260 Q52,-250 26,-234 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M-42,-224 Q-60,-236 -64,-252 M42,-224 Q60,-236 64,-252" fill="none" stroke="${dk}" stroke-width="5" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// fedora(gx, gy, sc, col) fedora with a pinched crown; the brim sits low and throws a shadow over the eyes
function fedora(gx, gy, sc, col = '#2c2c36') {
  const lt = mixHex(col, '#ffffff', 0.2), c = uid('fd');
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  s += `<defs><clipPath id="${c}"><circle cx="0" cy="-300" r="72"/></clipPath></defs><g clip-path="url(#${c})"><path d="M-80,-372 L80,-372 L80,-316 Q0,-298 -80,-316 Z" fill="#0b0d18" opacity="0.5"/></g>`;
  s += `<ellipse cx="-10" cy="-350" rx="100" ry="19" fill="${col}" stroke="${INK}" stroke-width="7" transform="rotate(-5 -10 -350)"/>`;
  s += `<path d="M-64,-356 Q-70,-404 -50,-424 Q-30,-432 -10,-422 Q10,-432 30,-424 Q48,-404 42,-358 Q-10,-346 -64,-356 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-10,-421 Q-12,-404 -10,-392" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M-66,-374 Q-10,-362 44,-376 L42,-358 Q-10,-346 -64,-356 Z" fill="#141420"/>`;
  s += `<path d="M-52,-390 Q-52,-410 -38,-418" fill="none" stroke="${lt}" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
  return s + `</g>`;
}

// ---- 1940s office props ----
// desk1940(y, o) big wooden desk seen from the front; y = front edge of the top, o.depth = top depth (120).
// Draw it AFTER the character standing behind it. o: {top, wood, x0, x1, depth}
function desk1940(y = 1330, o = {}) {
  const x0 = o.x0 === undefined ? -140 : o.x0, x1 = o.x1 === undefined ? W + 140 : o.x1, dp = o.depth || 120;
  const top = o.top || '#7a5538', wood = o.wood || '#5a3b28', dk = mixHex(wood, '#000000', 0.3), r = rng(41);
  let s = `<path d="M${x0 + 70},${y - dp} L${x1 - 70},${y - dp} L${x1},${y} L${x0},${y} Z" fill="${top}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  for (let i = 0; i < 10; i++) {
    const yy = y - dp + 10 + r() * (dp - 18), xa = x0 + 120 + r() * (x1 - x0 - 500);
    s += `<path d="M${n(xa)},${n(yy)} q${n(120 + r() * 160)},${n(-4 + r() * 8)} ${n(260 + r() * 220)},0" fill="none" stroke="${mixHex(top, '#000000', 0.2)}" stroke-width="3" stroke-linecap="round" opacity="0.75"/>`;
  }
  s += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="30" fill="${mixHex(top, '#000000', 0.24)}" stroke="${INK}" stroke-width="7"/>`;
  s += `<rect x="${x0}" y="${y + 30}" width="${x1 - x0}" height="${H + 300 - y}" fill="${wood}" stroke="${INK}" stroke-width="7"/>`;
  const pw = 300;
  for (const px of [x0 + 170, x1 - 170 - pw]) for (let i = 0; i < 3; i++) {
    const py = y + 64 + i * 150;
    s += `<rect x="${px}" y="${py}" width="${pw}" height="124" rx="6" fill="${mixHex(wood, '#ffffff', 0.07)}" stroke="${dk}" stroke-width="6"/>`;
    s += `<rect x="${px + pw / 2 - 36}" y="${py + 54}" width="72" height="16" rx="8" fill="#b8862f" stroke="${INK}" stroke-width="4"/>`;
  }
  s += `<rect x="${x0 + 170 + pw + 40}" y="${y + 64}" width="${x1 - x0 - 2 * (170 + pw + 40)}" height="420" rx="6" fill="${dk}" opacity="0.6"/>`;
  return s;
}
// deskLamp(x, y, sc, o) banker's lamp standing on a desk at (x, y) (base centre). Its bulb is at (x, y - 146*sc):
// light it with light(x, y - 146*sc, r, '#ffb347', {cone: [90, 110], cut: deskFrontY}). o: {shade, on}
function deskLamp(x, y, sc = 1, o = {}) {
  const sh = o.shade || '#2f6b52', on = o.on === undefined ? 1 : o.on;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<ellipse cx="0" cy="-6" rx="74" ry="16" fill="#7a5a22" stroke="${INK}" stroke-width="6"/><path d="M-62,-8 Q-62,-36 0,-38 Q62,-36 62,-8 Z" fill="#b8862f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<rect x="-9" y="-150" width="18" height="116" fill="#c9973a" stroke="${INK}" stroke-width="5"/><path d="M46,-146 L46,-100" stroke="#c9973a" stroke-width="3"/><circle cx="46" cy="-96" r="6" fill="#c9973a" stroke="${INK}" stroke-width="2"/>`;
  s += `<path d="M-124,-150 Q-122,-216 0,-226 Q122,-216 124,-150 Z" fill="${sh}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-92,-172 Q-62,-206 12,-212" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="9" stroke-linecap="round"/>`;
  s += `<path d="M-126,-150 L126,-150" stroke="#c9973a" stroke-width="11" stroke-linecap="round"/>`;
  if (on) s += `<ellipse cx="0" cy="-143" rx="100" ry="9" fill="#fff4cf" opacity="${n(0.95 * on)}"/>`;
  return s + `</g>`;
}
// telegram(x, y, sc, ang, o) telegram form lying flat on a desk (low angle), centre (x, y). o: {col (red = key clue), flat, head}
function telegram(x, y, sc = 1, ang = -6, o = {}) {
  const col = o.col || '#d7263d', fl = o.flat === undefined ? 0.48 : o.flat, tape = '#f2efe6', ns = 'vector-effect="non-scaling-stroke"';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)} ${n(sc * fl)}) rotate(${n(ang)})">`;
  s += `<rect x="-170" y="-115" width="340" height="230" rx="8" fill="${col}" stroke="${INK}" stroke-width="6" ${ns}/>`;
  s += `<rect x="-150" y="-98" width="300" height="46" rx="4" fill="${mixHex(col, '#000000', 0.25)}"/>`;
  s += `<text x="0" y="-62" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="34" fill="${tape}" letter-spacing="4">${o.head || 'TELEGRAMA'}</text>`;
  const r = rng(5);
  for (let i = 0; i < 3; i++) {
    const yy = -30 + i * 44, w = 250 - i * 50;
    s += `<rect x="-140" y="${yy}" width="${w}" height="30" fill="${tape}"/>`;
    let d = ''; for (let xx = -130; xx < -140 + w - 14;) { const L = 10 + r() * 30; d += `M${n(xx)},${yy + 15} h${n(L)} `; xx += L + 10; }
    s += `<path d="${d}" stroke="${INK}" stroke-width="9"/>`;
  }
  s += `<circle cx="112" cy="58" r="34" fill="none" stroke="${mixHex(col, '#000000', 0.45)}" stroke-width="6" ${ns}/>`;
  return s + `</g>`;
}
// ashtray(x, y, sc, t) glass ashtray with a burning cigarette and a curling smoke wisp (atmosphere)
function ashtray(x, y, sc = 1, t = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<ellipse cx="0" cy="0" rx="62" ry="18" fill="#3b4652" stroke="${INK}" stroke-width="6"/><ellipse cx="0" cy="-4" rx="44" ry="10" fill="#222a33"/>`;
  s += `<path d="M10,-8 L74,-26" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M10,-8 L74,-26" stroke="#f2efe6" stroke-width="7" stroke-linecap="round"/><circle cx="76" cy="-27" r="5" fill="#ff8a3d"/>`;
  let d = `M76,-30`;
  for (let i = 1; i <= 6; i++) d += ` q${n(18 * Math.sin(t * 1.2 + i))},-30 ${n(10 * Math.sin(t * 0.9 + i * 1.7))},-60`;
  s += `<path d="${d}" fill="none" stroke="#c9d3dd" stroke-width="10" stroke-linecap="round" opacity="0.28"/><path d="${d}" fill="none" stroke="#e6edf3" stroke-width="4" stroke-linecap="round" opacity="0.4"/>`;
  return s + `</g>`;
}
// folderStack(x, y, sc, cnt) manila folders lying on a desk (low angle), centre (x, y)
function folderStack(x, y, sc = 1, cnt = 3) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (let i = 0; i < cnt; i++) {
    const yy = -i * 12, a = (i % 2 ? 3 : -2);
    s += `<g transform="rotate(${a})"><path d="M-130,${yy} L-118,${yy - 40} L120,${yy - 40} L132,${yy} Z" fill="${i % 2 ? '#c4a66e' : '#b8995e'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="-130" y="${yy}" width="262" height="10" fill="#8f7444" stroke="${INK}" stroke-width="4"/></g>`;
  }
  return s + `</g>`;
}

// ---- bg "office1940": 1940s office at night (wallpaper, wainscot, blinds window, framed map, wall calendar, cabinet).
// Mid-value colours on purpose: the darkness overlay turns them into the night palette; the light pool shows them warm.
function officeWindow(x, y, sc = 1, t = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-150" y="-230" width="300" height="460" fill="#5b3d2b" stroke="${INK}" stroke-width="8"/><rect x="-130" y="-210" width="260" height="420" fill="#1b2a44"/>`;
  s += `<path d="M-130,120 L-90,120 L-90,60 L-40,60 L-40,140 L10,140 L10,90 L60,90 L60,40 L100,40 L100,110 L130,110 L130,210 L-130,210 Z" fill="#0f1828"/>`;
  for (const [wx, wy] of [[-70, 90], [30, 112], [80, 70], [-20, 160]]) s += `<rect x="${wx}" y="${wy}" width="10" height="12" fill="#e9c46a" opacity="0.55"/>`;
  for (let yy = -206; yy < 30; yy += 22) s += `<rect x="-130" y="${yy}" width="260" height="14" fill="#8f846e" stroke="${INK}" stroke-opacity="0.35" stroke-width="2"/>`;
  s += `<rect x="-138" y="28" width="276" height="16" fill="#7d725e" stroke="${INK}" stroke-width="4"/><path d="M0,-210 L0,210 M-130,40 L130,40" stroke="#5b3d2b" stroke-width="10"/>`;
  s += `<rect x="-166" y="226" width="332" height="22" fill="#6b4a33" stroke="${INK}" stroke-width="6"/>`;
  return s + `</g>`;
}
function framedMap(x, y, sc = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-170" y="-125" width="340" height="250" fill="#4a3122" stroke="${INK}" stroke-width="8"/><rect x="-150" y="-105" width="300" height="210" fill="#cdb98e"/>`;
  s += `<path d="M-150,-20 Q-120,-60 -80,-50 Q-60,-90 -10,-80 Q20,-100 50,-70 Q90,-80 100,-40 Q140,-30 150,-50 L150,105 L60,105 Q40,60 0,70 Q-30,40 -60,60 Q-100,40 -110,80 L-150,80 Z" fill="#a8946a" stroke="#6e5c3c" stroke-width="3"/>`;
  s += `<path d="M-90,10 Q-40,-20 10,0 Q60,20 90,-10" fill="none" stroke="#6e5c3c" stroke-width="4" stroke-dasharray="10 8"/>`;
  for (const [px, py] of [[-90, 10], [10, 0], [90, -10]]) s += `<circle cx="${px}" cy="${py}" r="6" fill="#3b3226"/>`;
  return s + `</g>`;
}
function wallCalendar(x, y, sc = 1, mon = 'DIC', year = '1941') {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M0,-96 L0,-80" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="-98" r="5" fill="${INK}"/>`;
  s += `<rect x="-62" y="-80" width="124" height="160" rx="4" fill="#e9e1cf" stroke="${INK}" stroke-width="6"/><rect x="-62" y="-80" width="124" height="38" fill="#3e4a5c" stroke="${INK}" stroke-width="6"/>`;
  s += `<text x="0" y="-52" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="24" fill="#e9e1cf">${mon}</text>`;
  s += `<text x="0" y="0" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="34" fill="${INK}">${year}</text>`;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) s += `<rect x="${-48 + j * 20}" y="${16 + i * 15}" width="12" height="8" fill="#8a8272"/>`;
  return s + `</g>`;
}
function fileCabinet(x, y, sc = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-110" y="-500" width="220" height="500" rx="6" fill="#59626c" stroke="${INK}" stroke-width="8"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="-94" y="${-484 + i * 120}" width="188" height="106" rx="4" fill="#66707b" stroke="${INK}" stroke-width="5"/><rect x="-30" y="${-450 + i * 120}" width="60" height="14" rx="6" fill="#b9c0c8" stroke="${INK}" stroke-width="3"/><rect x="-22" y="${-474 + i * 120}" width="44" height="18" fill="#e9e1cf" stroke="${INK}" stroke-width="3"/>`;
  return s + `</g>`;
}
BG4.office1940 = (t) => {
  const wall = '#4d7183', wall2 = '#456878', wood = '#6a4630', wood2 = '#5a3b28', rail = '#7a5538';
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="${wall}"/>`;
  for (let x = BGX0; x < BGX1; x += 76) w += `<rect x="${x}" y="-600" width="30" height="1730" fill="${wall2}"/>`;
  let dots = '';
  for (let x = BGX0 + 53; x < BGX1; x += 76) for (let y = 240; y < 1100; y += 96) dots += `M${x},${y + ((x / 76) % 2 ? 48 : 0)} l8,10 l-8,10 l-8,-10 Z `;
  w += `<path d="${dots}" fill="#58808f" opacity="0.6"/>`;
  w += `<rect x="${BGX0}" y="196" width="${BGX1 - BGX0}" height="22" fill="${rail}" stroke="${INK}" stroke-width="5"/>`;
  w += `<rect x="${BGX0}" y="1120" width="${BGX1 - BGX0}" height="380" fill="${wood}"/>`;
  for (let x = BGX0 + 30; x < BGX1; x += 260) w += `<rect x="${x}" y="1172" width="210" height="276" rx="6" fill="${wood2}" stroke="${INK}" stroke-opacity="0.45" stroke-width="5"/>`;
  w += `<rect x="${BGX0}" y="1104" width="${BGX1 - BGX0}" height="30" fill="${rail}" stroke="${INK}" stroke-width="6"/>`;
  w += officeWindow(790, 560, 0.95, t) + framedMap(250, 600, 1) + wallCalendar(520, 400, 0.85) + fileCabinet(-260, 1480, 1) + fileCabinet(1340, 1480, 1);
  let f = `<rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="740" fill="#4a3324"/>`;
  for (let y = 1530; y < 2200; y += 70) f += `<line x1="${BGX0}" y1="${y}" x2="${BGX1}" y2="${y}" stroke="#3a281c" stroke-width="5"/>`;
  f += `<line x1="${BGX0}" y1="1480" x2="${BGX1}" y2="1480" stroke="${INK}" stroke-width="6"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.85, w], [1, f]];
};

// ---- Historias Club captions (phase 0.4): STYLE.captions = 'historias' (spec: CAPTIONS_STYLE = "historias").
// Poppins 800 upright, cream fill, ink stroke + drop, the chunk's key word (c.key) in the signature red; calm pop-in.
function captionsHC(t) {
  for (const c of (window.CAPTIONS || [])) {
    if (t < c.t0 || t >= c.t1) continue;
    const ws = c.text.split(' ').map((w) => w.replace(/&/g, '&amp;').replace(/</g, '&lt;'));
    const u = clamp((t - c.t0) / 0.18, 0, 1), s2 = u < 1 ? lerp(0.9, 1.04, Math.min(1, u / 0.6)) - (u > 0.6 ? 0.04 * (u - 0.6) / 0.4 : 0) : 1;
    const size = ws.join(' ').length > 15 ? 70 : 78;
    const base = `x="0" y="0" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${size}" letter-spacing="1"`;
    const span = (col) => ws.map((w, i) => `<tspan${col ? ` fill="${col(i)}"` : ''}>${i ? ' ' : ''}${w}</tspan>`).join('');
    return `<g transform="translate(540 ${CAP_Y}) scale(${n(s2)})">` +
      `<text ${base} transform="translate(3 6)" fill="#05070f" stroke="#05070f" stroke-width="9" stroke-linejoin="round" opacity="0.85">${span(null)}</text>` +
      `<text ${base} stroke="${INK}" stroke-width="9" stroke-linejoin="round" paint-order="stroke">${span((i) => (i === c.key ? '#d7263d' : '#f2efe6'))}</text></g>`;
  }
  return '';
}

// ---- Historias Club host (phase 0.7): the narrator kid. Orange hoodie, jeans, red headphones, phone in his hand.
// Spec: host(x, y, sc, expr, pose, ch=[...]) in make.py = a rigged guy with wear 'host' (talks, blinks, poses, walks like
// captain()); in dark shots his phone screen is a soft light on his face. Static drawing for art(): host(x, y, sc, expr, o).
const HOST = { hood: '#ff8a3d', jeans: '#2b3a67', phones: '#e8413a', screen: '#bfe9ff' };
function hostPhones() {
  const d = 'M-62,-300 Q-70,-380 0,-388 Q70,-380 62,-300';
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${HOST.phones}" stroke-width="7" stroke-linecap="round"/>` +
    `<rect x="-80" y="-318" width="28" height="48" rx="10" fill="${HOST.phones}" stroke="${INK}" stroke-width="6"/><rect x="52" y="-318" width="28" height="48" rx="10" fill="${HOST.phones}" stroke="${INK}" stroke-width="6"/>`;
}
function hostPhone(x, y, s = 0.9) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)}) rotate(-8)"><rect x="-34" y="-58" width="68" height="116" rx="14" fill="#2b2b30" stroke="${INK}" stroke-width="7"/>` +
    `<rect x="-26" y="-46" width="52" height="88" rx="6" fill="${HOST.screen}"/><rect x="-20" y="-38" width="40" height="8" rx="3" fill="#fff"/><rect x="-20" y="-24" width="32" height="6" rx="3" fill="#7fb8d8"/>` +
    `<rect x="-20" y="-12" width="38" height="6" rx="3" fill="#7fb8d8"/><rect x="-20" y="0" width="26" height="6" rx="3" fill="#7fb8d8"/></g>`;
}
const hostPhonePt = (o) => { const R = o.armR || [64, -118]; return [R[0] + 14, R[1] - 16]; };
// hostWear(o, phone) dresses a guy option object as the host (called by the runtime for wear 'host' / 'hostNoPhone')
function hostWear(o, phone = true) {
  o.headWear = (o.headWear || '') + hostPhones();
  o.prop = (o.prop || '') + `<path d="M-30,-212 Q0,-196 30,-212" fill="none" stroke="#c96a26" stroke-width="7" stroke-linecap="round"/><path d="M-12,-204 L-14,-176 M12,-204 L14,-176" stroke="#f2efe6" stroke-width="5" stroke-linecap="round"/>`;
  if (phone) { const [px, py] = hostPhonePt(o); o.propFront = (o.propFront || '') + hostPhone(px, py, 0.9); }
  return o;
}
function host(x, y, sc = 1, expr = 'curious', o2 = {}) {
  const o = Object.assign({ expr, body: HOST.hood, legs: HOST.jeans, armR: [120, -236], bendR: -30, armL: [-70, -130], lookX: 6, lookY: -2 }, o2);
  return guy_at(x, y, sc, hostWear(o, o2.phone !== false));
}

// ---- more Historias Club backgrounds (phase 0.8). Mid-value colours: darkness() + one light() make them night.
// Each bg's main light source position is in BG_LIGHT[name] = [x, y] (screen coords at camera 1), e.g.
//   art("light(...BG_LIGHT.street, 1000, '#ffd27a', {cone: [90, 80], spill: 0.6})")
const BG_LIGHT = { office1940: [790, 1175], nightRoom: [700, 520], forest: [760, 330], street: [790, 520], bar: [540, 330], bunker: [540, 300] };
function bgFloor(y, base, line, step = 70) {
  let f = `<rect x="${BGX0}" y="${y}" width="${BGX1 - BGX0}" height="${H + 300 - y}" fill="${base}"/>`;
  for (let yy = y + 50; yy < H + 300; yy += step) f += `<line x1="${BGX0}" y1="${yy}" x2="${BGX1}" y2="${yy}" stroke="${line}" stroke-width="5"/>`;
  return f + `<line x1="${BGX0}" y1="${y}" x2="${BGX1}" y2="${y}" stroke="${INK}" stroke-width="6"/>`;
}
function bgDoor(x, y, sc = 1, ajar = 0, col = '#7a5538') {   // (x, y) = bottom centre; ajar 0..1 shows a dark gap
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-130" y="-560" width="260" height="560" fill="#2a1d16" stroke="${INK}" stroke-width="8"/>`;
  const w = 240 * (1 - 0.35 * ajar);
  s += `<rect x="-120" y="-550" width="${n(w)}" height="550" fill="${col}" stroke="${INK}" stroke-width="7"/>`;
  s += `<rect x="-96" y="-520" width="${n(w - 48)}" height="200" rx="6" fill="${mixHex(col, '#000000', 0.15)}"/><rect x="-96" y="-280" width="${n(w - 48)}" height="230" rx="6" fill="${mixHex(col, '#000000', 0.15)}"/>`;
  return s + `<circle cx="${n(-120 + w - 26)}" cy="-280" r="11" fill="#c9a24a" stroke="${INK}" stroke-width="4"/></g>`;
}
BG4.nightRoom = (t) => {
  const wall = '#5c6b8f', wall2 = '#56658a';
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="${wall}"/>`;
  for (let x = BGX0; x < BGX1; x += 120) w += `<rect x="${x}" y="-600" width="4" height="2080" fill="${wall2}"/>`;
  w += `<rect x="${BGX0}" y="1420" width="${BGX1 - BGX0}" height="60" fill="#e9e1cf" stroke="${INK}" stroke-width="6"/>`;
  // window with moon + curtains, door slightly ajar on the left, a picture frame, a dresser
  w += `<g transform="translate(700 520)"><rect x="-170" y="-230" width="340" height="420" fill="#20305a" stroke="${INK}" stroke-width="9"/>` + glowRings(60, -110, 120, '#dfe9ff', 3, 0.12) +
    `<circle cx="60" cy="-110" r="52" fill="#eef3ff" stroke="${INK}" stroke-width="5"/><path d="M0,-230 L0,190 M-170,-20 L170,-20" stroke="${INK}" stroke-width="9"/>` +
    `<path d="M-200,-260 Q-150,-30 -210,220 L-150,220 Q-110,0 -140,-260 Z M200,-260 Q150,-30 210,220 L150,220 Q110,0 140,-260 Z" fill="#7a4a6a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<rect x="-230" y="-276" width="460" height="22" rx="10" fill="#4a3324" stroke="${INK}" stroke-width="6"/></g>`;
  w += bgDoor(170, 1480, 1, 0.25) + `<g transform="translate(470 470)"><rect x="-80" y="-100" width="160" height="200" fill="#4a3324" stroke="${INK}" stroke-width="8"/><rect x="-62" y="-82" width="124" height="164" fill="#a8b4c8"/><circle cx="0" cy="-20" r="34" fill="#7d8aa0"/><path d="M-50,82 Q0,10 50,82 Z" fill="#7d8aa0"/></g>`;
  const fur = `<g transform="translate(980 1480)"><rect x="-170" y="-330" width="340" height="330" rx="10" fill="#7a5538" stroke="${INK}" stroke-width="8"/>` +
    [0, 1, 2].map((i) => `<rect x="-150" y="${-310 + i * 104}" width="300" height="88" rx="6" fill="#6a4630" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="${-266 + i * 104}" r="9" fill="#c9a24a"/>`).join('') +
    `<rect x="-90" y="-400" width="40" height="70" fill="#d9c9a8" stroke="${INK}" stroke-width="5"/><path d="M-110,-400 L-30,-400 L-50,-450 L-90,-450 Z" fill="#e9dcc0" stroke="${INK}" stroke-width="5"/></g>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.85, w + fur], [1, bgFloor(1480, '#5a3e2c', '#4a3324')]];
};
function pineTree(x, y, sc, col, trunk = '#3a2a22') {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-14" y="-80" width="28" height="84" fill="${trunk}"/>` +
    `<path d="M0,-520 L-90,-330 L-50,-330 L-140,-170 L-80,-170 L-180,-60 L180,-60 L80,-170 L140,-170 L50,-330 L90,-330 Z" fill="${col}" stroke="${INK}" stroke-opacity="0.45" stroke-width="6" stroke-linejoin="round"/></g>`;
}
BG4.forest = (t) => {
  const r = rng(61);
  let sky = `<rect width="${W}" height="${H}" fill="#3d5470"/>` + glowRings(760, 330, 260, '#dfe9ff', 4, 0.08) + `<circle cx="760" cy="330" r="70" fill="#eef3ff" stroke="${INK}" stroke-width="5" stroke-opacity="0.4"/>`;
  let far = '', mid = '', near = '';
  for (let x = BGX0; x < BGX1; x += 150) far += pineTree(x + r() * 60, 1320 - r() * 40, 0.9 + r() * 0.3, '#3b5660');
  for (let x = BGX0 + 60; x < BGX1; x += 230) mid += pineTree(x + r() * 80, 1430 - r() * 30, 1.3 + r() * 0.4, '#2f4a4e');
  for (const [x, w] of [[-60, 120], [1080, 140], [-420, 110], [1500, 130]]) near += `<rect x="${x}" y="-500" width="${w}" height="2000" fill="#4a3a30" stroke="${INK}" stroke-width="8"/><path d="M${x + 20},200 q20,60 0,120 M${x + w - 30},700 q-16,50 0,110" stroke="#3a2c24" stroke-width="8" fill="none"/>`;
  let g = `<rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="740" fill="#3e4a36"/><path d="M380,1480 Q520,1600 300,1920 L800,1920 Q640,1600 700,1480 Z" fill="#6b5a44"/>` +
    `<line x1="${BGX0}" y1="1480" x2="${BGX1}" y2="1480" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 40; i++) { const x = BGX0 + r() * (BGX1 - BGX0), y = 1500 + r() * 380; g += `<path d="M${n(x)},${n(y)} l-8,-18 M${n(x)},${n(y)} l0,-22 M${n(x)},${n(y)} l8,-18" stroke="#2f3a2a" stroke-width="5" stroke-linecap="round"/>`; }
  return [[0, sky], [0.25, far], [0.55, mid], [1, g + near]];
};
function lampPost(x, y, sc = 1) {   // (x, y) = foot; lamp head ~(x + 70*sc, y - 960*sc)
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-26" y="-40" width="52" height="40" fill="#2d3238" stroke="${INK}" stroke-width="6"/><rect x="-12" y="-940" width="24" height="900" fill="#3a4048" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M0,-930 Q0,-990 70,-990" fill="none" stroke="#3a4048" stroke-width="18"/><path d="M40,-990 L100,-990 L116,-950 L24,-950 Z" fill="#2d3238" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="70" cy="-948" rx="40" ry="8" fill="#fff2c4"/></g>`;
}
BG4.street = (t) => {
  const r = rng(77);
  let b = `<rect width="${W}" height="${H}" fill="#2a3550"/>`;
  let far = '';
  for (let x = BGX0; x < BGX1; x += 260) { const h = 700 + r() * 500; far += `<rect x="${x}" y="${n(1300 - h)}" width="250" height="${n(h + 200)}" fill="#3a4766"/>`; for (let wy = 1300 - h + 60; wy < 1250; wy += 110) for (let wx = x + 30; wx < x + 230; wx += 70) if (r() < 0.25) far += `<rect x="${wx}" y="${n(wy)}" width="34" height="46" fill="#e9c46a" opacity="0.5"/>`; }
  let fac = `<rect x="${BGX0}" y="80" width="${1050 - BGX0}" height="1400" fill="#8a5a46"/>`;   // brick building on the left/centre
  for (let y = 100; y < 1480; y += 34) fac += `<line x1="${BGX0}" y1="${y}" x2="1050" y2="${y}" stroke="#7a4c3a" stroke-width="4"/>`;
  for (const [wx, wy, lit] of [[-500, 300, 0], [-220, 300, 1], [80, 300, 0], [380, 300, 0], [-500, 760, 0], [-220, 760, 0], [80, 760, 1], [380, 760, 0]]) fac += `<rect x="${wx}" y="${wy}" width="170" height="250" fill="${lit ? '#e2b85c' : '#26304a'}" stroke="${INK}" stroke-width="8"/><path d="M${wx + 85},${wy} L${wx + 85},${wy + 250} M${wx},${wy + 125} L${wx + 170},${wy + 125}" stroke="${INK}" stroke-width="6"/><rect x="${wx - 12}" y="${wy + 250}" width="194" height="18" fill="#6e6a64" stroke="${INK}" stroke-width="5"/>`;
  fac += `<rect x="640" y="1120" width="240" height="360" fill="#3a2a22" stroke="${INK}" stroke-width="8"/><rect x="600" y="1090" width="320" height="34" fill="#6e6a64" stroke="${INK}" stroke-width="6"/>`;
  fac += `<rect x="1050" y="80" width="${BGX1 - 1050}" height="1400" fill="#4a4f5e"/>` + lampPost(720 - 0, 1480, 1);
  let g = `<rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="90" fill="#6e6a64" stroke="${INK}" stroke-width="6"/><rect x="${BGX0}" y="1570" width="${BGX1 - BGX0}" height="700" fill="#2f3440"/>`;
  g += `<ellipse cx="790" cy="1700" rx="160" ry="34" fill="#ffd27a" opacity="0.28"/><rect x="760" y="1590" width="60" height="320" fill="#ffd27a" opacity="0.12"/>`;   // wet reflection of the lamp
  for (let i = 0; i < 7; i++) g += `<ellipse cx="${n(-200 + r() * 1500)}" cy="${n(1620 + r() * 260)}" rx="${n(80 + r() * 120)}" ry="${n(10 + r() * 10)}" fill="#55607a" opacity="0.6"/>`;
  return [[0, b], [0.3, far], [0.85, fac], [1, g]];
};
BG4.bar = (t) => {
  const r = rng(88);
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="#8a4f3a"/>`;
  for (let y = -580; y < 1480; y += 34) { const off = (Math.round((y + 600) / 34) % 2) * 45; for (let x = BGX0 - 45 + off; x < BGX1; x += 90) w += `<rect x="${x}" y="${y}" width="86" height="30" fill="${r() < 0.5 ? '#94573f' : '#824835'}"/>`; }
  w += `<rect x="-60" y="520" width="1200" height="560" fill="#3a2a22" stroke="${INK}" stroke-width="8"/><rect x="40" y="560" width="1000" height="240" fill="#56708a" opacity="0.55"/>`;   // back bar + mirror
  for (const sy of [800, 960]) { w += `<rect x="-60" y="${sy + 70}" width="1200" height="22" fill="#6a4630" stroke="${INK}" stroke-width="5"/>`;
    for (let x = -20; x < 1120; x += 58) { const h = 80 + r() * 50, col = ['#3f6b4a', '#8a5a2a', '#b8862f', '#4a3a6a'][Math.floor(r() * 4)]; w += `<rect x="${x}" y="${n(sy + 70 - h)}" width="34" height="${n(h)}" rx="8" fill="${col}" stroke="${INK}" stroke-width="4"/><rect x="${x + 11}" y="${n(sy + 50 - h)}" width="12" height="24" fill="${col}" stroke="${INK}" stroke-width="3"/>`; } }
  w += `<path d="M540,-600 L540,250" stroke="${INK}" stroke-width="6"/><path d="M450,330 Q540,240 630,330 Z" fill="#b8862f" stroke="${INK}" stroke-width="7"/><ellipse cx="540" cy="332" rx="70" ry="9" fill="#fff2c4"/>`;
  let c = `<rect x="${BGX0}" y="1180" width="${BGX1 - BGX0}" height="40" rx="10" fill="#7a5538" stroke="${INK}" stroke-width="8"/><rect x="${BGX0}" y="1220" width="${BGX1 - BGX0}" height="260" fill="#5a3b28" stroke="${INK}" stroke-width="7"/>`;
  for (let x = BGX0 + 40; x < BGX1; x += 200) c += `<rect x="${x}" y="1250" width="160" height="200" rx="8" fill="#4e3322" stroke="${INK}" stroke-opacity="0.5" stroke-width="5"/>`;
  c += `<rect x="${BGX0}" y="1450" width="${BGX1 - BGX0}" height="14" fill="#b8862f"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.85, w], [1, c + bgFloor(1480, '#3e2a1e', '#33231a', 90)]];
};
BG4.bunker = (t) => {
  const r = rng(99);
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="#7d8378"/>`;
  for (let x = BGX0; x < BGX1; x += 300) w += `<line x1="${x}" y1="-600" x2="${x}" y2="1480" stroke="#6b7166" stroke-width="6"/>`;
  for (let y = 100; y < 1480; y += 300) w += `<line x1="${BGX0}" y1="${y}" x2="${BGX1}" y2="${y}" stroke="#6b7166" stroke-width="6"/>`;
  for (let i = 0; i < 30; i++) w += `<circle cx="${n(BGX0 + r() * (BGX1 - BGX0))}" cy="${n(-200 + r() * 1600)}" r="${n(3 + r() * 6)}" fill="#6b7166"/>`;
  w += `<rect x="${BGX0}" y="120" width="${BGX1 - BGX0}" height="34" fill="#5a5f57" stroke="${INK}" stroke-width="6"/><rect x="${BGX0}" y="170" width="${BGX1 - BGX0}" height="22" fill="#6a5040" stroke="${INK}" stroke-width="5"/>`;   // pipes
  w += `<path d="M540,154 L540,250" stroke="${INK}" stroke-width="5"/><g transform="translate(540 300)"><path d="M-34,-50 L34,-50 L40,30 L-40,30 Z" fill="none" stroke="#3a3f38" stroke-width="7"/><path d="M-36,-10 L36,-10 M0,-50 L0,30" stroke="#3a3f38" stroke-width="5"/><circle cx="0" cy="0" r="22" fill="#fff2c4"/></g>`;
  w += `<g transform="translate(560 720)"><rect x="-330" y="-230" width="660" height="460" fill="#4a3a2a" stroke="${INK}" stroke-width="8"/><rect x="-306" y="-206" width="612" height="412" fill="#c9b98e"/>` +
    `<path d="M-306,-40 Q-200,-120 -80,-90 Q20,-160 140,-100 Q240,-140 306,-60 L306,206 L120,206 Q60,120 -20,140 Q-120,100 -200,160 L-306,160 Z" fill="#9c8a5e" stroke="#6e5c3c" stroke-width="3"/>` +
    `<path d="M-200,40 L-40,0 L120,30" fill="none" stroke="#6e5c3c" stroke-width="6" stroke-dasharray="14 10"/>` + [[-200, 40], [-40, 0], [120, 30], [220, -40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#3b3226" stroke="${INK}" stroke-width="3"/>`).join('') + `</g>`;
  w += `<g transform="translate(-140 1480)"><rect x="-120" y="-640" width="240" height="640" fill="#5a5f57" stroke="${INK}" stroke-width="9"/><circle cx="0" cy="-330" r="60" fill="none" stroke="${INK}" stroke-width="12"/><path d="M-60,-330 L60,-330 M0,-390 L0,-270" stroke="${INK}" stroke-width="10"/></g>`;
  let f = bgFloor(1480, '#5f645c', '#555a52', 120);
  for (let x = BGX0; x < BGX1; x += 130) f += `<ellipse cx="${x + 65}" cy="1460" rx="72" ry="38" fill="#9c8a5e" stroke="${INK}" stroke-width="6"/><path d="M${x + 25},1460 L${x + 105},1460" stroke="#6e5c3c" stroke-width="4"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.85, w], [1, f]];
};

// labelHC(x, y, k, str, col, size) Historias Club label (used for label() when CAPTIONS_STYLE = "historias"): dark night
// tag with a thin cream border, upright Poppins 800 cream text. col keeps its colour as the tag fill unless it is the
// default yellow (e.g. col="#d7263d" for the twist label = the one red item).
function labelHC(x, y, sc, str, col, size = 64) {
  const fill = !col || col === '#ffd23f' ? '#0d1326' : col, fg = '#f2efe6', w = str.length * size * 0.62 + 70, h = size * 1.5;
  const e = String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return popG(x, y, sc, `<rect x="${n(-w / 2 + 5)}" y="${n(-h * 0.62 + 7)}" width="${n(w)}" height="${n(h)}" rx="12" fill="#05070f" opacity="0.6"/>` +
    `<rect x="${n(-w / 2)}" y="${n(-h * 0.62)}" width="${n(w)}" height="${n(h)}" rx="12" fill="${fill}" opacity="0.94" stroke="${fg}" stroke-opacity="0.8" stroke-width="4"/>` +
    `<text x="0" y="${n(size * 0.33)}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${size}" letter-spacing="2" fill="${fg}">${e}</text>`);
}

// ---- Historias Club: Garbo story pieces (2026-11-29). Generic insignia only (no real regime symbols). ----
// moustache(gx,gy,sc,col) / glassesRound(gx,gy,sc) / officerCap(gx,gy,sc,col) / uniformTunic(gx,gy,sc,col) / helmet(gx,gy,sc,col):
// wear drawn at a guy's own (x, y, sc); make.py attaches them (spy(..., moustache=True), officer(...)).
function moustache(gx, gy, sc, col = '#2a1d16') {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-49,-271 Q-42,-290 -17,-282 Q8,-290 15,-271 Q0,-277 -17,-270 Q-34,-277 -49,-271 Z" fill="${col}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
}
function glassesRound(gx, gy, sc) {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><circle cx="-36" cy="-306" r="21" fill="#dfe9ff" fill-opacity="0.18" stroke="${INK}" stroke-width="5"/><circle cx="4" cy="-306" r="21" fill="#dfe9ff" fill-opacity="0.18" stroke="${INK}" stroke-width="5"/><path d="M-15,-308 Q-16,-314 -17,-308 M-57,-310 L-72,-316 M25,-310 L60,-318" stroke="${INK}" stroke-width="5" fill="none"/></g>`;
}
function officerCap(gx, gy, sc, col = '#4a5044') {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-82,-372 Q-80,-418 -14,-424 Q56,-420 64,-376 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<rect x="-76" y="-384" width="134" height="20" fill="${mixHex(col, '#000000', 0.35)}" stroke="${INK}" stroke-width="5"/><path d="M-62,-366 Q-14,-342 42,-366 L36,-356 Q-14,-334 -58,-356 Z" fill="#1a1a20" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-24,-402 L-14,-410 L-4,-402 L-14,-394 Z" fill="#c9a24a" stroke="${INK}" stroke-width="3"/></g>`;
}
function uniformTunic(gx, gy, sc, col = '#5d6352') {
  const dk = mixHex(col, '#000000', 0.3);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-30,-228 L0,-200 L30,-228 L24,-238 L0,-214 L-24,-238 Z" fill="${dk}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M-61,-124 Q0,-110 61,-124 L59,-106 Q0,-94 -59,-106 Z" fill="#2a2420" stroke="${INK}" stroke-width="5"/><rect x="-10" y="-122" width="20" height="16" rx="3" fill="#c9a24a" stroke="${INK}" stroke-width="3"/>`;
  for (const by of [-190, -164, -140]) s += `<circle cx="0" cy="${by}" r="5" fill="#c9a24a" stroke="${INK}" stroke-width="2.5"/>`;
  s += `<rect x="18" y="-198" width="30" height="10" fill="#8a4a3a" stroke="${INK}" stroke-width="2.5"/><rect x="18" y="-188" width="30" height="10" fill="#3e5a7a" stroke="${INK}" stroke-width="2.5"/>`;
  s += `<rect x="-50" y="-176" width="28" height="18" rx="3" fill="${dk}" stroke="${INK}" stroke-width="3"/><rect x="22" y="-158" width="28" height="18" rx="3" fill="${dk}" stroke="${INK}" stroke-width="3"/>`;
  return s + `</g>`;
}
function helmet(gx, gy, sc, col = '#4e5444') {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-92,-338 Q-90,-430 -14,-434 Q64,-430 66,-338 Q-14,-326 -92,-338 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-70,-392 Q-50,-420 -14,-422" fill="none" stroke="#fff" stroke-opacity="0.25" stroke-width="7" stroke-linecap="round"/></g>`;
}
// medal(x, y, sc, o) generic medal on a ribbon, centre (x, y) = the disc. o: {col (disc), ribbon: [c1, c2], star: 1}
function medal(x, y, sc = 1, o = {}) {
  const col = o.col || '#b8bcc4', r1 = (o.ribbon || ['#3e5a7a', '#c9a24a'])[0], r2 = (o.ribbon || ['#3e5a7a', '#c9a24a'])[1];
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-46,-210 L46,-210 L30,-70 L-30,-70 Z" fill="${r1}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-12,-210 L12,-210 L6,-70 L-6,-70 Z" fill="${r2}"/>`;
  s += celShape({ cx: 0, cy: 0, r: 78 }, col, { sw: 7 }) + `<circle cx="0" cy="0" r="58" fill="none" stroke="${mixHex(col, '#000000', 0.3)}" stroke-width="6"/>`;
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 18 : 44; d += (i ? 'L' : 'M') + n(rr * Math.cos(a)) + ',' + n(rr * Math.sin(a)); }
  return s + `<path d="${d}Z" fill="${mixHex(col, '#000000', 0.22)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
}
// typewriter(x, y, sc, t, lines) 1940s typewriter on a desk (x, y = front bottom centre); paper shows `lines` (0..6) typed rows
function typewriter(x, y, sc = 1, t = 0, lines = 3) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-120" y="-300" width="240" height="190" fill="#efe6cf" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < Math.floor(lines); i++) s += `<rect x="-96" y="${-276 + i * 26}" width="${150 + 40 * Math.sin(i * 2.1)}" height="9" fill="#5a5040"/>`;
  const fr = lines % 1; if (fr > 0) s += `<rect x="-96" y="${-276 + Math.floor(lines) * 26}" width="${n(190 * fr)}" height="9" fill="#5a5040"/>`;
  s += `<rect x="-170" y="-140" width="340" height="40" rx="18" fill="#2d2f36" stroke="${INK}" stroke-width="7"/><path d="M-180,-100 L180,-100 L210,0 L-210,0 Z" fill="#3a3d46" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9 - r; k++) { const kx = -140 + r * 16 + k * 34, ky = -80 + r * 24, down = Math.sin(t * 17 + k * 3 + r) > 0.8 ? 3 : 0; s += `<circle cx="${kx}" cy="${ky + down}" r="10" fill="#e9e1cf" stroke="${INK}" stroke-width="3"/>`; }
  return s + `</g>`;
}
// coinRain(t, t0, x, y, w, cnt) coins fall from the top into a pile at (x, y) after t0
function coinRain(t, t0, x, y, w = 400, cnt = 22) {
  const r = rng(9); let s = '';
  for (let i = 0; i < cnt; i++) {
    const dl = i * 0.08, u = clamp((t - t0 - dl) / 0.7), cx = x - w / 2 + r() * w, fy = y - 20 - r() * 60;
    if (u <= 0) continue;
    s += coin(cx, lerp(-100, fy, eo(u)), 34, t * 8 + i);
  }
  return s;
}
// spyGrid(t, t0, cnt, ghost, x0, y0) cnt small spy silhouettes pop in one by one from t0 (2 s); ghost 0..1 = dashed, see-through
function spyGrid(t, t0, cnt = 27, ghost = 0, x0 = 140, y0 = 640) {
  let s = '';
  for (let i = 0; i < cnt; i++) {
    const col = i % 7, row = Math.floor(i / 7), x = x0 + col * 133 + (row % 2) * 30, y = y0 + row * 210, k = clamp((t - t0 - i * 0.07) / 0.18);
    if (k <= 0) continue;
    const op = 1 - 0.75 * ghost, dash = ghost > 0.05 ? ' stroke-dasharray="10 8"' : '';
    s += `<g transform="translate(${n(x)} ${n(y)}) scale(${n(0.62 * Math.min(1.1, k))})" opacity="${n(op)}"><path d="M-48,0 L-56,-120 Q-58,-170 -30,-180 L30,-180 Q58,-170 56,-120 L48,0 Z" fill="${ghost > 0.5 ? 'none' : '#1b1e2a'}" stroke="#f2efe6" stroke-width="5"${dash}/>` +
      `<circle cx="0" cy="-214" r="36" fill="${ghost > 0.5 ? 'none' : '#1b1e2a'}" stroke="#f2efe6" stroke-width="5"${dash}/><path d="M-62,-238 L62,-238 M-34,-238 Q-32,-282 0,-284 Q32,-282 34,-238" fill="none" stroke="#f2efe6" stroke-width="6"${dash}/></g>`;
  }
  return s;
}
// photoFrame(x, y, sc, ang, q) photo of nobody: an empty silhouette with a "?" (fake widow), sepia
function photoFrame(x, y, sc = 1, ang = 4, q = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-150" y="-190" width="300" height="380" fill="#f2efe6" stroke="${INK}" stroke-width="7"/><rect x="-124" y="-164" width="248" height="290" fill="#b9a988"/>`;
  s += `<circle cx="0" cy="-60" r="56" fill="none" stroke="#7a6a4e" stroke-width="7" stroke-dasharray="14 10"/><path d="M-92,126 Q-90,20 0,14 Q90,20 92,126" fill="none" stroke="#7a6a4e" stroke-width="7" stroke-dasharray="14 10"/>`;
  if (q > 0.01) s += `<text x="0" y="-22" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${n(120 * q)}" fill="#3a2f25">?</text>`;
  return s + `</g>`;
}
// newsClip(x, y, sc, ang, head, sub) old newspaper page (sepia, no red)
function newsClip(x, y, sc = 1, ang = -4, head = 'NOTICIAS', sub = '') {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-230" y="-290" width="460" height="580" fill="#e8dcc0" stroke="${INK}" stroke-width="8"/><rect x="-200" y="-262" width="400" height="10" fill="#3a2f25"/>`;
  s += `<text x="0" y="-180" text-anchor="middle" font-family="DejaVu Serif, serif" font-weight="700" font-size="74" fill="#2a2420">${head}</text>`;
  if (sub) s += `<text x="0" y="-112" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="34" fill="#4a3f30">${sub}</text>`;
  s += `<rect x="-200" y="-84" width="190" height="150" fill="#b9a988"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${i < 5 ? 10 : -200}" y="${-80 + i * 34 + (i >= 5 ? 0 : 0)}" width="${i < 5 ? 190 : 400}" height="12" rx="5" fill="#a89a7c"/>`;
  return s + `</g>`;
}
// soldierRow(t, y, cnt, sc, seed) rows of small waiting soldiers (generic helmets), back rows smaller, idle sway
function soldierRow(t, y, cnt = 12, sc = 0.55, seed = 4) {
  const r = rng(seed), it = [];
  for (let i = 0; i < cnt; i++) it.push({ x: 60 + (i % 7) * 160 + r() * 30, d: Math.floor(i / 7), p: r() * 6 });
  it.sort((a, b) => a.d - b.d);
  return it.map((o) => { const s2 = sc * (1 - 0.18 * (1 - o.d)), yy = y - (1 - o.d) * 150;
    return guy_at(o.x, yy, s2, { expr: 'flat', t: t + o.p, body: '#5d6352', legs: '#3e4236', skin: '#d9c3a6', lookX: 6 * Math.sin(t * 0.7 + o.p), armL: [-60, -112], armR: [60, -112] }) + helmet(o.x, yy, s2); }).join('');
}
// mapInsert(t, o) stylised sepia map (England, France, Iberia: generic shapes) with places and animated dashed arrows.
// o: {arrows: [[from, to, u0, u1]] (u = 0..1 drawing progress range in seconds), cross: [place, t0], trap: [place, t0], dday: t0}
const MAPP = { LISBOA: [190, 1340], MADRID: [390, 1300], LONDRES: [610, 690], CALAIS: [720, 900], 'NORMANDÍA': [470, 980], BERLÍN: [930, 760] };
function mapInsert(t, o = {}) {
  let s = `<rect x="110" y="380" width="860" height="1060" rx="10" fill="#d8c8a0" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M110,380 L970,380 L970,1440 L110,1440 Z" fill="#a9c0c4" opacity="0.35"/>`;   // sea tint
  const land = '#c8b585', edge = '#7a6a4e';
  s += `<path d="M470,460 Q540,420 600,470 Q640,520 620,600 Q700,640 690,720 Q640,760 560,750 Q500,780 470,740 Q430,690 470,640 Q420,600 450,540 Q430,500 470,460 Z" fill="${land}" stroke="${edge}" stroke-width="5"/>`;   // england
  s += `<path d="M970,800 L760,860 Q720,880 700,910 Q640,930 560,960 Q520,940 480,960 Q440,930 420,970 Q400,1010 330,1020 Q290,1080 320,1150 Q300,1210 330,1250 L970,1250 Z" fill="${land}" stroke="${edge}" stroke-width="5"/>`;   // france + europe
  s += `<path d="M330,1250 Q260,1240 200,1270 Q150,1300 150,1360 L150,1440 L620,1440 Q600,1330 540,1270 Q440,1240 330,1250 Z" fill="${land}" stroke="${edge}" stroke-width="5"/>`;   // iberia
  for (const [nm, [px, py]] of Object.entries(MAPP)) {
    if (o.only && !o.only.includes(nm)) continue;
    s += `<circle cx="${px}" cy="${py}" r="10" fill="#3a2f25"/><text x="${px + (px > 800 ? -18 : 18)}" y="${py - 14}" text-anchor="${px > 800 ? 'end' : 'start'}" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#2a2420">${nm}</text>`;
  }
  for (const a of o.arrows || []) s += mapArrow(t, ...a);
  if (o.cross && t >= o.cross[1]) { const [px, py] = MAPP[o.cross[0]], k = clamp((t - o.cross[1]) / 0.2) * 46; s += `<path d="M${px - k},${py - k} L${px + k},${py + k} M${px + k},${py - k} L${px - k},${py + k}" stroke="#2a2420" stroke-width="12" stroke-linecap="round"/>`; }
  if (o.trap && t >= o.trap[1]) { const [px, py] = MAPP[o.trap[0]]; s += `<g transform="translate(${px} ${py + 70}) rotate(-6)"><rect x="-110" y="-30" width="220" height="56" fill="none" stroke="#2a2420" stroke-width="6"/><text x="0" y="12" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="34" fill="#2a2420">¿TRAMPA?</text></g>`; }
  return s;
}
// ---- bg "dossier": top-down dark desk with an open sepia folder (evidence inserts; light it with one light from above) ----
BG4.dossier = (t) => {
  const r = rng(52);
  let s = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="3200" fill="#5a3b28"/>`;
  for (let i = 0; i < 26; i++) { const y = -500 + r() * 2900; s += `<path d="M${BGX0},${n(y)} q900,${n(-20 + r() * 40)} ${BGX1 - BGX0},0" fill="none" stroke="#4a3122" stroke-width="${n(3 + r() * 5)}" opacity="0.7"/>`; }
  s += `<rect x="70" y="300" width="940" height="1200" rx="14" fill="#c9a86e" stroke="${INK}" stroke-width="8"/><rect x="100" y="340" width="880" height="1130" rx="6" fill="#e6d8b8" stroke="${INK}" stroke-opacity="0.5" stroke-width="4"/>`;
  for (let y = 420; y < 1450; y += 58) s += `<line x1="140" y1="${y}" x2="940" y2="${y}" stroke="#d6c6a2" stroke-width="3"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [1, s]];
};
BG_LIGHT.dossier = [540, 600];

// mapArrow(t, from, to, t0, t1, col) curved arrow between two MAPP places, drawn from t0 to t1 (use with mapInsert)
function mapArrow(t, from, to, t0, t1, col = '#1c1c1e') {
  const [p, q] = [MAPP[from], MAPP[to]], u = clamp((t - t0) / Math.max(0.05, t1 - t0));
  if (u <= 0) return '';
  const mx = (p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.25, my = (p[1] + q[1]) / 2 - (q[0] - p[0]) * 0.25, L = Math.hypot(q[0] - p[0], q[1] - p[1]) * 1.15;
  let s = `<path d="M${p[0]},${p[1]} Q${n(mx)},${n(my)} ${q[0]},${q[1]}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${n(L * u)} ${n(L)}"/>`;
  if (u >= 1) { const ang = Math.atan2(q[1] - my, q[0] - mx); s += `<path d="M${q[0]},${q[1]} l${n(-34 * Math.cos(ang - 0.45))},${n(-34 * Math.sin(ang - 0.45))} M${q[0]},${q[1]} l${n(-34 * Math.cos(ang + 0.45))},${n(-34 * Math.sin(ang + 0.45))}" stroke="${col}" stroke-width="9" stroke-linecap="round"/>`; }
  return s;
}

// ---- Historias Club: "la mujer del ropero" pieces (2026-11-29) ----
// oshiire(x0, y0, w, h, open, o) Japanese closet with two levels of sliding paper doors (fusuma). open 0..1 slides the
// upper-right door left. o: {peek: red cloth corner in the upper seam (clue), inside: svg drawn in the upper compartment,
// lowOpen: 0..1 lower door}. Upper compartment = y0 .. y0 + 0.46 h.
function oshiire(x0, y0, w = 440, h = 1070, open = 0, o = {}) {
  const wood = '#6a4a32', paper = '#d9ccae', uh = h * 0.46, c = uid('osh');
  let s = `<rect x="${x0 - 22}" y="${y0 - 22}" width="${w + 44}" height="${h + 22}" fill="${wood}" stroke="${INK}" stroke-width="7"/>`;
  s += `<rect x="${x0}" y="${y0}" width="${w}" height="${uh}" fill="#17110d"/><rect x="${x0}" y="${y0 + uh + 26}" width="${w}" height="${h - uh - 26}" fill="#17110d"/>`;
  if (o.inside) s += `<defs><clipPath id="${c}"><rect x="${x0}" y="${y0}" width="${w}" height="${uh}"/></clipPath></defs><g clip-path="url(#${c})">${o.inside}</g>`;
  const door = (x, y, dw, dh) => `<rect x="${n(x)}" y="${n(y)}" width="${n(dw)}" height="${n(dh)}" fill="${paper}" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="${n(x + 14)}" y="${n(y + 14)}" width="${n(dw - 28)}" height="${n(dh - 28)}" fill="none" stroke="#b8a888" stroke-width="4"/>` +
    `<path d="M${n(x + 30)},${n(y + dh * 0.62)} q${n(dw * 0.2)},-40 ${n(dw * 0.42)},-8 t${n(dw * 0.34)},-20" fill="none" stroke="#a89878" stroke-width="5"/>` +
    `<ellipse cx="${n(x + (x < x0 + w / 2 ? dw - 34 : 34))}" cy="${n(y + dh / 2)}" rx="12" ry="20" fill="#2a2420"/>`;
  const dw = w / 2, sl = open * dw * 0.95, lo = (o.lowOpen || 0) * dw * 0.95;
  s += door(x0, y0, dw, uh) + door(x0 + dw - sl, y0, dw, uh);   // upper: left fixed, right slides over it
  if (o.peek && open < 0.2) s += `<path d="M${x0 + dw - sl - 8},${y0 + uh - 120} l64,80 l-54,52 Z" fill="#d7263d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<rect x="${x0 - 22}" y="${y0 + uh}" width="${w + 44}" height="26" fill="${wood}" stroke="${INK}" stroke-width="6"/>`;
  s += door(x0, y0 + uh + 26, dw, h - uh - 26) + door(x0 + dw - lo, y0 + uh + 26, dw, h - uh - 26);
  return s;
}
// closetNest(x, y, sc, o) what was in the upper shelf: a (red) mattress, bottles, a curled-up woman. o: {woman: 1, eyes: 0..1 open, look}
function closetNest(x, y, sc = 1, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-200" y="-40" width="400" height="56" rx="20" fill="#d7263d" stroke="${INK}" stroke-width="6"/><path d="M-180,-30 Q0,-44 180,-30" fill="none" stroke="#a81c2e" stroke-width="5"/>`;
  for (const [bx, h] of [[150, 90], [176, 70], [200, 84]]) s += `<rect x="${bx}" y="${-40 - h}" width="22" height="${h}" rx="7" fill="#9fc3d8" fill-opacity="0.75" stroke="${INK}" stroke-width="4"/>`;
  if (o.woman !== 0) s += womanCurled(-30, -30, 1, o);
  return s + `</g>`;
}
// womanCurled(x, y, sc, o) a woman lying curled on her side (knees up), long dark hair, eyes wide. (x, y) = where she lies
function womanCurled(x, y, sc = 1, o = {}) {
  const eo2 = o.eyes === undefined ? 1 : o.eyes, lk = o.look || 0, skin = '#d9c3a6';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-40,0 Q-60,-80 10,-96 Q90,-104 120,-60 Q150,-30 140,0 Z" fill="#7a6a7a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;   // body + knees
  s += `<path d="M30,-70 Q70,-50 60,-12" fill="none" stroke="#5e505e" stroke-width="6" stroke-linecap="round"/>`;
  s += `<path d="M-150,-10 Q-170,-110 -100,-130 Q-40,-136 -30,-70 Q-28,-20 -60,0 Z" fill="#241c18" stroke="${INK}" stroke-width="6"/>`;   // hair behind
  s += `<circle cx="-88" cy="-62" r="50" fill="${skin}" stroke="${INK}" stroke-width="6"/>`;
  s += `<path d="M-140,-70 Q-130,-122 -84,-118 Q-44,-114 -36,-80 Q-70,-100 -108,-86 Q-126,-80 -140,-70 Z" fill="#241c18"/>`;   // fringe
  for (const ex of [-104, -70]) s += `<ellipse cx="${ex}" cy="-60" rx="10" ry="${n(12 * eo2 + 0.6)}" fill="#fff" stroke="${INK}" stroke-width="3"/>` + (eo2 > 0.2 ? `<circle cx="${ex + 3 * lk}" cy="-58" r="4" fill="${INK}"/>` : '');
  s += `<path d="M-96,-30 Q-88,-34 -80,-30" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M-40,-40 Q-10,-30 0,-10" fill="none" stroke="${skin}" stroke-width="16" stroke-linecap="round"/>`;   // arm hugging knees
  return s + `</g>`;
}
// longHair(gx, gy, sc, col) long straight hair framing the face, for a guy at (gx, gy, sc) (wear, attached by make.py)
function longHair(gx, gy, sc, col = '#2a2420') {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-84,-292 Q-92,-386 -14,-382 Q70,-384 66,-292 L70,-214 L44,-214 L46,-300 Q30,-344 -14,-346 Q-62,-344 -66,-300 L-62,-212 L-90,-212 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M-66,-332 Q-30,-356 10,-338" fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="7" stroke-linecap="round"/></g>`;
}
// fridge(x, y, sc, open, o) fridge standing on the floor at (x, y) (bottom centre). open 0..1 swings the door; o.missing 0..1
// takes items away (food disappearing). Interior light: light(x - 10*sc, y - 560*sc, 650, '#dfefff', {k: open})
function fridge(x, y, sc = 1, open = 0, o = {}) {
  const miss = o.missing || 0;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-150" y="-880" width="300" height="880" rx="22" fill="#cfd6dc" stroke="${INK}" stroke-width="8"/>`;
  s += `<line x1="-150" y1="-560" x2="150" y2="-560" stroke="${INK}" stroke-width="6"/>`;
  if (open > 0.02) {
    s += `<rect x="-132" y="-862" width="264" height="844" rx="12" fill="#eef4f8" stroke="${INK}" stroke-width="5"/>`;
    for (const sy of [-700, -560, -420, -280]) s += `<rect x="-132" y="${sy}" width="264" height="12" fill="#b8c8d4" stroke="${INK}" stroke-width="3"/>`;
    const items = [[-90, -700, 50, 90, '#e9c46a'], [-20, -700, 60, 60, '#f2efe6'], [60, -700, 44, 110, '#7fb069'], [-80, -560, 90, 50, '#e8915a'], [30, -560, 70, 80, '#f2efe6'],
      [-90, -420, 60, 70, '#c9a86e'], [0, -420, 50, 100, '#9fc3d8'], [70, -420, 50, 60, '#e9c46a'], [-60, -280, 110, 60, '#7fb069'], [70, -280, 50, 90, '#e8915a']];
    items.forEach(([ix, iy, iw, ih, col], i) => { if (i / items.length < 1 - miss) s += `<rect x="${ix - iw / 2}" y="${iy - ih}" width="${iw}" height="${ih}" rx="8" fill="${col}" stroke="${INK}" stroke-width="4"/>`; });
    const dw = 300 * open;   // door swung toward the viewer, seen edge-on as it opens
    s += `<path d="M150,-880 L${n(150 + dw * 0.55)},-${n(900 + 40 * open)} L${n(150 + dw * 0.55)},${n(20 + 40 * open)} L150,0 Z" fill="#dfe5ea" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  } else s += `<rect x="110" y="-760" width="16" height="140" rx="8" fill="#9aa6b0" stroke="${INK}" stroke-width="4"/><rect x="110" y="-500" width="16" height="200" rx="8" fill="#9aa6b0" stroke="${INK}" stroke-width="4"/>`;
  return s + `</g>`;
}
// securityCam(x, y, sc, ang, t) small wall camera with a blinking green LED
function securityCam(x, y, sc = 1, ang = 20, t = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-14" y="-60" width="28" height="60" fill="#3a3f48" stroke="${INK}" stroke-width="5"/>` +
    `<g transform="rotate(${n(ang)})"><rect x="-70" y="-10" width="150" height="70" rx="14" fill="#e6e8ea" stroke="${INK}" stroke-width="6"/><circle cx="70" cy="25" r="26" fill="#1c1c1e" stroke="${INK}" stroke-width="5"/><circle cx="76" cy="19" r="8" fill="#9fc3ff"/>` +
    `<circle cx="-46" cy="12" r="7" fill="${Math.sin(t * 5) > 0 ? '#6ad36a' : '#2f5a2f'}"/></g></g>`;
}
// phoneFeed(x, y, sc, t, o) phone held up close showing the live security-camera feed (grainy B/W).
// o: {ghost: 0..1 position of a dark figure walking across (null = empty room), alert: 0..1 notification banner, time: 'CAM 1 14:32'}
function phoneFeed(x, y, sc = 1, t = 0, o = {}) {
  const c = uid('pf'), r = rng(Math.floor(t * 12) + 3);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-300" y="-560" width="600" height="1120" rx="60" fill="#1f2126" stroke="${INK}" stroke-width="10"/>`;
  s += `<defs><clipPath id="${c}"><rect x="-268" y="-500" width="536" height="1000" rx="20"/></clipPath></defs><g clip-path="url(#${c})">`;
  s += `<rect x="-268" y="-500" width="536" height="1000" fill="#6e7278"/><rect x="-268" y="160" width="536" height="340" fill="#5a5e63"/>`;   // room: wall + floor
  s += `<rect x="20" y="-330" width="230" height="500" fill="#7c8086" stroke="#3a3d42" stroke-width="6"/><line x1="135" y1="-330" x2="135" y2="170" stroke="#3a3d42" stroke-width="5"/><line x1="20" y1="-110" x2="250" y2="-110" stroke="#3a3d42" stroke-width="8"/>`;   // closet
  s += `<rect x="-230" y="-330" width="160" height="240" fill="#8a8e94" stroke="#3a3d42" stroke-width="6"/>`;   // window
  if (o.ghost !== undefined && o.ghost !== null) {
    const gx = lerp(-240, 160, o.ghost), bob = 6 * Math.sin(t * 9);
    s += `<g transform="translate(${n(gx)} ${n(180 + bob)})" opacity="0.92"><path d="M-40,0 L-46,-150 Q-46,-200 0,-206 Q46,-200 46,-150 L40,0 Z" fill="#1a1b1e"/><circle cx="0" cy="-246" r="40" fill="#1a1b1e"/><path d="M-44,-246 Q-40,-300 0,-296 Q40,-300 44,-246 L46,-190 L-46,-190 Z" fill="#111214"/></g>`;
  }
  for (let i = 0; i < 260; i++) s += `<rect x="${n(-268 + r() * 536)}" y="${n(-500 + r() * 1000)}" width="3" height="3" fill="${r() < 0.5 ? '#fff' : '#000'}" opacity="0.35"/>`;
  for (let yy = -500; yy < 500; yy += 8) s += `<line x1="-268" y1="${yy}" x2="268" y2="${yy}" stroke="#000" stroke-opacity="0.08" stroke-width="2"/>`;
  s += `<text x="-244" y="-456" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="34" fill="#f2efe6">${o.time || 'CAM 1  14:32'}</text>`;
  s += `<circle cx="226" cy="-466" r="12" fill="#f2efe6" opacity="${n(0.4 + 0.6 * (Math.sin(t * 5) > 0))}"/>`;
  const al = clamp(o.alert || 0);
  if (al > 0) s += `<g transform="translate(0 ${n(-560 + 120 * eo(al))})"><rect x="-250" y="-20" width="500" height="110" rx="22" fill="#2a2d33" stroke="#f2efe6" stroke-width="4"/><circle cx="-196" cy="35" r="22" fill="#e9c46a"/><text x="-158" y="22" font-family="Poppins" font-weight="800" font-size="30" fill="#f2efe6">MOVIMIENTO</text><text x="-158" y="62" font-family="Poppins" font-weight="800" font-size="30" fill="#f2efe6">DETECTADO</text></g>`;
  return s + `</g></g>`;
}
// futonSleeper(x, y, sc, t, o) a person asleep on a futon on the floor (x, y = futon centre). o: {glasses}
function futonSleeper(x, y, sc = 1, t = 0, o = {}) {
  const br = 1 + 0.03 * Math.sin(t * 1.6);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-300" y="-30" width="600" height="80" rx="24" fill="#e6e8ea" stroke="${INK}" stroke-width="7"/>`;
  s += `<rect x="-280" y="-80" width="140" height="64" rx="28" fill="#f2efe6" stroke="${INK}" stroke-width="6"/>`;
  s += `<circle cx="-200" cy="-96" r="56" fill="#e0c9ad" stroke="${INK}" stroke-width="6"/><path d="M-226,-100 Q-214,-92 -202,-100 M-188,-100 Q-176,-92 -164,-100" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  if (o.glasses) s += `<circle cx="-214" cy="-100" r="16" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="-176" cy="-100" r="16" fill="none" stroke="${INK}" stroke-width="4"/>`;
  s += `<g transform="translate(60 -20) scale(1 ${n(br)})"><path d="M-200,0 Q-180,-80 -40,-84 Q140,-92 230,-40 Q250,0 230,20 L-200,20 Z" fill="#5c7fa3" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-120,-60 Q0,-40 140,-70" fill="none" stroke="#4a6a8c" stroke-width="6"/></g>`;
  return s + `</g>`;
}
// bg "japanRoom": Japanese-style room at night (plaster, wood beams, shoji window with the moon, tatami). Put oshiire() in front.
BG4.japanRoom = (t) => {
  const plaster = '#b5a587', wood = '#6a4a32';
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2080" fill="${plaster}"/>`;
  for (const px of [-300, 40, 1040, 1380]) w += `<rect x="${px}" y="-600" width="44" height="2080" fill="${wood}" stroke="${INK}" stroke-width="6"/>`;
  w += `<rect x="${BGX0}" y="300" width="${BGX1 - BGX0}" height="34" fill="${wood}" stroke="${INK}" stroke-width="6"/><rect x="${BGX0}" y="1420" width="${BGX1 - BGX0}" height="40" fill="${wood}" stroke="${INK}" stroke-width="6"/>`;
  w += `<g transform="translate(110 420)"><rect x="0" y="0" width="360" height="640" fill="#7a5538" stroke="${INK}" stroke-width="8"/><rect x="16" y="16" width="328" height="608" fill="#dcd3bc"/>` +
    [1, 2, 3].map((i) => `<line x1="${16 + i * 82}" y1="16" x2="${16 + i * 82}" y2="624" stroke="#7a5538" stroke-width="7"/>`).join('') +
    [1, 2, 3, 4, 5].map((i) => `<line x1="16" y1="${16 + i * 101}" x2="344" y2="${16 + i * 101}" stroke="#7a5538" stroke-width="7"/>`).join('') +
    glowRings(190, 200, 90, '#eef3ff', 3, 0.1) + `</g>`;
  let f = `<rect x="${BGX0}" y="1460" width="${BGX1 - BGX0}" height="800" fill="#a39a68"/>`;
  for (const yy of [1460, 1640, 1860]) f += `<rect x="${BGX0}" y="${yy}" width="${BGX1 - BGX0}" height="16" fill="#3a3a2a"/>`;
  for (const xx of [-200, 300, 800, 1300]) f += `<line x1="${xx}" y1="1460" x2="${xx + (xx - 540) * 0.4}" y2="2200" stroke="#8a8256" stroke-width="5"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.88, w], [1, f]];
};
// bg "kitchen": small kitchen at night (tiles, cabinets, counter, window). Put fridge() at the right.
BG4.kitchen = (t) => {
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2080" fill="#8fa3a8"/>`;
  for (let y = 560; y < 1180; y += 60) w += `<line x1="${BGX0}" y1="${y}" x2="${BGX1}" y2="${y}" stroke="#7f9398" stroke-width="4"/>`;
  for (let x = BGX0; x < BGX1; x += 60) w += `<line x1="${x}" y1="560" x2="${x}" y2="1180" stroke="#7f9398" stroke-width="4"/>`;
  w += `<rect x="-200" y="200" width="820" height="320" fill="#c9b48a" stroke="${INK}" stroke-width="7"/>` + [0, 1, 2, 3].map((i) => `<rect x="${-180 + i * 200}" y="220" width="180" height="280" rx="6" fill="#bda57a" stroke="${INK}" stroke-width="5"/><rect x="${-40 + i * 200}" y="440" width="34" height="12" rx="6" fill="#6a5a4a"/>`).join('');
  w += `<rect x="140" y="600" width="300" height="240" fill="#22304a" stroke="${INK}" stroke-width="8"/><path d="M290,600 L290,840 M140,720 L440,720" stroke="${INK}" stroke-width="7"/>` + glowRings(380, 650, 40, '#eef3ff', 2, 0.1);
  let c = `<rect x="${BGX0}" y="1180" width="${620 - BGX0}" height="44" fill="#7a6a5a" stroke="${INK}" stroke-width="7"/><rect x="${BGX0}" y="1224" width="${620 - BGX0}" height="256" fill="#c9b48a" stroke="${INK}" stroke-width="7"/>`;
  for (let x = -300; x < 600; x += 230) c += `<rect x="${x}" y="1250" width="200" height="200" rx="6" fill="#bda57a" stroke="${INK}" stroke-width="5"/>`;
  c += `<path d="M260,1180 Q260,1100 320,1100" fill="none" stroke="#9aa6b0" stroke-width="12"/>`;
  let f = `<rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="800" fill="#6e6a64"/>`;
  for (let x = BGX0; x < BGX1; x += 120) f += `<line x1="${x}" y1="1480" x2="${x + (x - 540) * 0.3}" y2="2200" stroke="#5e5a54" stroke-width="5"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.88, w], [1, c + f]];
};
BG_LIGHT.japanRoom = [290, 720]; BG_LIGHT.kitchen = [740, 900];
// andon(x, y, sc, on) Japanese paper floor lamp (x, y = foot); its light source is at (x, y - 150*sc)
function andon(x, y, sc = 1, on = 1) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-60,0 L-60,-40 M60,0 L60,-40" stroke="#4a3122" stroke-width="10"/><rect x="-66" y="-250" width="132" height="210" fill="${on ? '#ffe3a8' : '#d9ccae'}" stroke="${INK}" stroke-width="7"/>` +
    `<path d="M-66,-180 L66,-180 M-66,-110 L66,-110 M0,-250 L0,-40" stroke="#6a4a32" stroke-width="6"/><rect x="-76" y="-262" width="152" height="18" fill="#4a3122" stroke="${INK}" stroke-width="5"/></g>`;
}

// ---- coffee myth pieces (2026-11-29) ----
// coffeeMug(x,y,sc,t,steamOn) big mug, (x,y) = bottom centre, handle on the right
function coffeeMug(x, y, sc, t = 0, st = 1, col = '#e8413a') {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M70,-170 Q150,-170 150,-110 Q150,-50 70,-50" fill="none" stroke="${INK}" stroke-width="34"/><path d="M70,-170 Q150,-170 150,-110 Q150,-50 70,-50" fill="none" stroke="${col}" stroke-width="18"/>`;
  s += celShape({ d: 'M-90,-220 L90,-220 L80,-12 Q78,0 64,0 L-64,0 Q-78,0 -80,-12 Z', size: 80 }, col, { sw: 9 });
  s += `<ellipse cx="0" cy="-220" rx="90" ry="20" fill="#6b3e1f" stroke="${INK}" stroke-width="8"/><ellipse cx="-20" cy="-224" rx="30" ry="6" fill="#9a6a3c"/>`;
  if (st) for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1, xx = -40 + i * 40 + 14 * Math.sin(t * 3 + i * 2); s += `<path d="M${n(xx)},${n(-250 - u * 160)} q-18,-30 0,-60 q18,-30 0,-60" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${n(0.8 * (1 - u))}"/>`; }
  return s + `</g>`;
}
// milkCarton(x,y,sc,ang,pour) (x,y) = bottom centre; pour 0..1 tips it and draws a stream to the left
function milkCarton(x, y, sc, ang = 0, pour = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang - 70 * pour)}) scale(${n(sc)})">`;
  s += celShape({ x: -60, y: -200, w: 120, h: 200, rx: 6 }, '#fbfbf7', { sw: 8 });
  s += `<path d="M-60,-200 L0,-260 L60,-200 Z" fill="#e8f2ff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><rect x="-14" y="-286" width="28" height="30" fill="#5fb8ec" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-60" y="-150" width="120" height="70" fill="#5fb8ec"/><text x="0" y="-102" text-anchor="middle" font-family="Poppins, Arial Black, sans-serif" font-weight="900" font-size="34" fill="#fff">MILK</text>`;
  if (pour > 0.3) s += `<path d="M0,-280 Q-60,-300 -90,-340" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity="${n(clamp((pour - 0.3) / 0.3))}"/>`;
  return s + `</g>`;
}
// cerealBox(x,y,sc,label,col) (x,y) = bottom centre
function cerealBox(x, y, sc, lab = 'FLAKES', col = '#ffd23f') {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += celShape({ x: -110, y: -320, w: 220, h: 320, rx: 8 }, col, { sw: 9 });
  s += `<rect x="-90" y="-296" width="180" height="70" rx="10" fill="#e8413a" stroke="${INK}" stroke-width="6"/><text x="0" y="-248" text-anchor="middle" font-family="Poppins, Arial Black, sans-serif" font-weight="900" font-size="${lab.length > 6 ? 30 : 40}" fill="#fff">${lab}</text>`;
  s += `<ellipse cx="0" cy="-110" rx="80" ry="40" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  for (const [fx, fy] of [[-40, -125], [0, -135], [35, -120], [-15, -110], [20, -105]]) s += `<ellipse cx="${fx}" cy="${fy}" rx="16" ry="10" fill="#e8a64a" stroke="${INK}" stroke-width="4"/>`;
  return s + `</g>`;
}
// bone(x,y,sc,ang,glow) a cartoon bone
function bone(x, y, sc, ang = 0, glow = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  if (glow) s += `<ellipse cx="0" cy="0" rx="260" ry="110" fill="#fff6a8" opacity="${n(0.35 * glow)}"/>`;
  s += `<path d="M-150,-24 L150,-24 Q170,-70 200,-50 Q230,-30 205,0 Q230,30 200,50 Q170,70 150,24 L-150,24 Q-170,70 -200,50 Q-230,30 -205,0 Q-230,-30 -200,-50 Q-170,-70 -150,-24 Z" fill="#fbf4e2" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  return s + `</g>`;
}

// ---- Historias Club #3: "el yakuza del hígado" pieces (2026-11-30) ----
// Wear (make.py attaches them to the guy drawn at the same x, y, sc): sunglasses, slickHair, suitTie, monkRobe,
// prayerBeads, scrubCap. Guy space: feet (0,0), head circle (0,-300) r72, eyes ~(-36,-306)/(4,-306), neck ~-236.
function sunglasses(gx, gy, sc) {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-62,-326 L-18,-326 Q-20,-292 -40,-289 Q-60,-293 -62,-326 Z M-11,-326 L32,-326 Q30,-292 10,-289 Q-9,-293 -11,-326 Z" fill="#0d0f16" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-18,-321 L-11,-321 M-62,-323 L-72,-328 M32,-323 L62,-330" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-52,-318 L-42,-300 M-1,-318 L9,-300" stroke="#fff" stroke-opacity="0.4" stroke-width="4" stroke-linecap="round"/></g>`;
}
// slickHair(gx, gy, sc, col) slicked-back hair (one trait for a boss)
function slickHair(gx, gy, sc, col = '#16161c') {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-73,-318 Q-74,-382 -4,-382 Q66,-380 76,-304 L71,-272 Q62,-330 24,-348 Q-30,-360 -66,-312 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M-42,-362 Q8,-372 50,-336 M-30,-348 Q18,-358 58,-318" fill="none" stroke="#fff" stroke-opacity="0.22" stroke-width="5" stroke-linecap="round"/></g>`;
}
// suitTie(gx, gy, sc, col, tie) jacket lapels + white shirt + thin tie on a guy whose body is col
function suitTie(gx, gy, sc, col = '#1c1d24', tie = '#2a2a33') {
  const lt = mixHex(col, '#ffffff', 0.18), dk = mixHex(col, '#000000', 0.45);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-27,-234 L0,-150 L27,-234 Z" fill="#eeeae0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M-7,-228 L7,-228 L10,-166 L0,-150 L-10,-166 Z" fill="${tie}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  s += `<path d="M-31,-238 L-3,-146 L-42,-192 L-32,-204 Z M31,-238 L3,-146 L42,-192 L32,-204 Z" fill="${lt}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  for (const by of [-122, -94]) s += `<circle cx="0" cy="${by}" r="5" fill="${dk}" stroke="${INK}" stroke-width="2.5"/>`;
  return s + `</g>`;
}
// monkRobe(gx, gy, sc, col, sash) long robe skirt + white collar + patchwork kesa sash (body/legs = col)
function monkRobe(gx, gy, sc, col = '#5f5a66', sash = '#8a6a3a') {
  const dk = mixHex(sash, '#000000', 0.3);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-56,-104 L-74,-6 Q0,6 74,-6 L56,-104 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-20,-96 L-26,-12 M24,-96 L30,-12" stroke="${mixHex(col, '#000000', 0.25)}" stroke-width="5"/>`;
  s += `<path d="M-30,-236 L2,-168 L32,-236" fill="none" stroke="#eeeae0" stroke-width="11" stroke-linejoin="round"/>`;
  s += `<path d="M-60,-214 L-38,-238 L70,-58 L52,-30 Z" fill="${sash}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-30,-190 L-14,-206 M-6,-150 L10,-166 M18,-110 L34,-126 M40,-72 L56,-88" stroke="${dk}" stroke-width="5"/>`;
  return s + `</g>`;
}
// prayerBeads(gx, gy, sc, col) loop of beads hanging on the chest (the twist object: red)
function prayerBeads(gx, gy, sc, col = '#d7263d') {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; s += `<circle cx="${n(4 + 30 * Math.sin(a))}" cy="${n(-170 + 56 * Math.cos(a))}" r="7.5" fill="${col}" stroke="${INK}" stroke-width="3"/>`; }
  s += `<path d="M4,-114 L4,-96" stroke="${col}" stroke-width="6"/><circle cx="4" cy="-92" r="9" fill="${col}" stroke="${INK}" stroke-width="3"/>`;
  return s + `</g>`;
}
// scrubCap(gx, gy, sc, col) surgeon cap + face mask
function scrubCap(gx, gy, sc, col = '#3f8f8a') {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-76,-318 Q-78,-392 -2,-392 Q74,-390 78,-314 Q-2,-334 -76,-318 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M74,-330 Q96,-334 100,-318 M74,-322 Q92,-312 98,-298" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-66,-290 Q-16,-300 38,-290 L34,-254 Q-16,-232 -62,-254 Z" fill="#cfe3e6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-54,-276 Q-16,-284 26,-276 M-54,-262 Q-16,-270 26,-262" fill="none" stroke="#9fbfc4" stroke-width="3"/><path d="M38,-286 L68,-300 M34,-258 L66,-270" stroke="#e8eef0" stroke-width="3"/></g>`;
}
// hospitalBed(x, y, sc, t, o) patient lying in a hospital bed, side view, (x, y) = floor centre. o: {awake: 0|1 (eyes open,
// smug), hair: 1 (slicked hair), skin, blanket}
function hospitalBed(x, y, sc = 1, t = 0, o = {}) {
  const skin = o.skin || '#e0c9ad', bl = o.blanket || '#9fb8c8', br = 1 + 0.035 * Math.sin(t * 1.5);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-300,-150 L-300,-30 M300,-150 L300,-30" stroke="#8a929c" stroke-width="16"/><circle cx="-300" cy="-16" r="16" fill="#2a2a33" stroke="${INK}" stroke-width="5"/><circle cx="300" cy="-16" r="16" fill="#2a2a33" stroke="${INK}" stroke-width="5"/>`;
  s += `<rect x="-330" y="-170" width="660" height="34" rx="8" fill="#b8c0c8" stroke="${INK}" stroke-width="6"/><rect x="-350" y="-400" width="34" height="270" rx="10" fill="#b8c0c8" stroke="${INK}" stroke-width="6"/><rect x="310" y="-300" width="30" height="170" rx="10" fill="#b8c0c8" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-318" y="-232" width="636" height="66" rx="20" fill="#eef0f0" stroke="${INK}" stroke-width="6"/><rect x="-300" y="-292" width="150" height="66" rx="28" fill="#f7f7f2" stroke="${INK}" stroke-width="6"/>`;
  s += `<circle cx="-214" cy="-308" r="58" fill="${skin}" stroke="${INK}" stroke-width="6"/>`;
  if (o.hair) s += `<path d="M-272,-300 Q-282,-360 -230,-370 Q-180,-372 -160,-330 Q-200,-346 -236,-336 Q-262,-326 -272,-300 Z" fill="#16161c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  if (o.awake) s += `<circle cx="-226" cy="-306" r="7" fill="${INK}"/><circle cx="-192" cy="-306" r="7" fill="${INK}"/><path d="M-230,-282 Q-210,-272 -190,-284" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  else s += `<path d="M-238,-306 Q-228,-298 -218,-306 M-202,-306 Q-192,-298 -182,-306" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<g transform="translate(70 -232) scale(1 ${n(br)})"><path d="M-230,0 Q-214,-86 -60,-90 Q140,-96 250,-50 Q268,-6 250,14 L-230,14 Z" fill="${bl}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-150,-66 Q0,-46 160,-72" fill="none" stroke="${mixHex(bl, '#000000', 0.15)}" stroke-width="6"/></g>`;
  return s + `</g>`;
}
// ivPole(x, y, sc, t) IV stand with a drip bag (x, y) = foot
function ivPole(x, y, sc = 1, t = 0) {
  const dy = ((t * 1.3) % 1) * 40;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-50,0 L50,0 M0,0 L0,-720 M-44,-720 L44,-720" stroke="#8a929c" stroke-width="10" stroke-linecap="round"/>` +
    `<rect x="-46" y="-700" width="70" height="120" rx="16" fill="#dfeff2" fill-opacity="0.85" stroke="${INK}" stroke-width="5"/><rect x="-38" y="-650" width="54" height="62" rx="10" fill="#bfe0e6"/><rect x="-18" y="-578" width="16" height="50" rx="4" fill="#eef6f8" stroke="${INK}" stroke-width="3"/>` +
    `<circle cx="-10" cy="${n(-570 + dy)}" r="4" fill="#9fd0da"/><path d="M-10,-528 Q-12,-300 -160,-260" fill="none" stroke="#cfe3e6" stroke-width="5"/></g>`;
}
// heartMonitor(x, y, sc, t, o) bedside ECG monitor on a stand, (x, y) = foot. o: {flat: 1 flatline, bpm}
function heartMonitor(x, y, sc = 1, t = 0, o = {}) {
  const bpm = o.bpm || 72, col = '#5dffa0';
  let d = '';
  for (let i = 0; i <= 60; i++) {
    const u = i / 60, ph = (((t - (1 - u) * 2.2) * bpm / 60) % 1 + 1) % 1;
    let v = 0;
    if (!o.flat) v = ph < 0.04 ? -ph * 300 : ph < 0.08 ? -12 + (ph - 0.04) * 1600 : ph < 0.12 ? 52 - (ph - 0.08) * 1300 : 0;
    d += `${i ? 'L' : 'M'}${n(-96 + u * 192)},${n(-410 + v * 0.9)} `;
  }
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M0,0 L0,-330 M-50,0 L50,0" stroke="#8a929c" stroke-width="10" stroke-linecap="round"/><rect x="-120" y="-500" width="240" height="180" rx="16" fill="#2e2e35" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="-104" y="-484" width="208" height="148" rx="8" fill="#08140e"/><path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-linejoin="round"/><text x="92" y="-350" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="26" fill="${col}">${o.flat ? '0' : bpm}</text></g>`;
}
// organCooler(x, y, sc, o) transplant cooler (the red signature object), (x, y) = bottom centre. o: {col, text}
function organCooler(x, y, sc = 1, o = {}) {
  const col = o.col || '#d7263d', dk = mixHex(col, '#000000', 0.3);
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-150" y="-200" width="300" height="200" rx="18" fill="${col}" stroke="${INK}" stroke-width="7"/><rect x="-150" y="-60" width="300" height="20" fill="${dk}"/>` +
    `<rect x="-160" y="-236" width="320" height="52" rx="14" fill="#f2efe6" stroke="${INK}" stroke-width="7"/><path d="M-50,-236 L-50,-262 Q-50,-276 -36,-276 L36,-276 Q50,-276 50,-262 L50,-236" fill="none" stroke="${INK}" stroke-width="12"/>` +
    `<path d="M-14,-176 h28 v28 h28 v28 h-28 v28 h-28 v-28 h-28 v-28 h28 Z" fill="#f2efe6" stroke="${INK}" stroke-width="4"/>` +
    `<text x="0" y="-12" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="24" fill="#f2efe6">${o.text || 'ÓRGANO'}</text></g>`;
}
// liverOrgan(x, y, sc, o) textbook-style liver (two lobes), centre (x, y). o: {col, sick: 0..1 (dark spots + cracks)}
function liverOrgan(x, y, sc = 1, o = {}) {
  const col = o.col || '#d7263d', dk = mixHex(col, '#000000', 0.35), sick = o.sick || 0;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-250,-40 Q-260,-150 -120,-160 Q40,-170 200,-120 Q270,-96 250,-40 Q220,40 120,70 Q-20,110 -120,90 Q-240,60 -250,-40 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-30,-150 Q-10,-40 -50,96" fill="none" stroke="${dk}" stroke-width="7"/><path d="M-200,-110 Q-150,-140 -80,-136" fill="none" stroke="#fff" stroke-opacity="0.3" stroke-width="10" stroke-linecap="round"/>`;
  if (sick > 0) {
    const r = rng(17); let sp = '';
    for (let i = 0; i < 9; i++) sp += `<ellipse cx="${n(-200 + r() * 400)}" cy="${n(-100 + r() * 150)}" rx="${n(12 + r() * 20)}" ry="${n(8 + r() * 14)}" fill="#3a1418"/>`;
    s += `<g opacity="${n(sick)}">${sp}<path d="M-160,-60 l30,20 l-10,30 l30,24 M110,-90 l-20,30 l26,16 l-14,34" fill="none" stroke="#2a0e10" stroke-width="6" stroke-linecap="round"/></g>`;
  }
  return s + `</g>`;
}
// passport(x, y, sc, ang, o) open passport, centre (x, y). o: {name: text under the photo}
function passport(x, y, sc = 1, ang = -4, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-330" y="-230" width="660" height="460" rx="20" fill="#2f4a3a" stroke="${INK}" stroke-width="8"/>`;
  s += `<rect x="-310" y="-210" width="300" height="420" rx="6" fill="#ece3cc" stroke="${INK}" stroke-width="4"/><rect x="10" y="-210" width="300" height="420" rx="6" fill="#efe7d2" stroke="${INK}" stroke-width="4"/>`;
  s += `<rect x="-280" y="-170" width="130" height="170" fill="#b9a988" stroke="${INK}" stroke-width="4"/><circle cx="-215" cy="-110" r="34" fill="#7a6a4e"/><path d="M-270,0 Q-266,-52 -215,-56 Q-164,-52 -160,0 Z" fill="#7a6a4e"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="-130" y="${-160 + i * 44}" width="${100 - i * 10}" height="14" fill="#c9bb98"/>`;
  for (let i = 0; i < 5; i++) s += `<rect x="-280" y="${40 + i * 34}" width="${230 - (i % 2) * 60}" height="12" fill="#c9bb98"/>`;
  s += `<text x="160" y="-150" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="34" fill="#4a3f30">PASAPORTE</text>`;
  if (o.name) s += `<text x="-215" y="30" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="26" fill="#3a2f25">${o.name}</text>`;
  return s + `</g>`;
}
// pacificMap(t, o) sepia map of the Pacific (Japan left, US west coast right) for bg "dossier". o: {arrow: [t0, t1] dashed
// arc Tokyo -> Los Angeles with a small plane, cross: t0 (an X over the US), only: ['TOKIO'] places to show}
const PACP = { 'TOKIO': [290, 820], 'LOS ÁNGELES': [830, 1060] };
function pacificMap(t, o = {}) {
  let s = `<rect x="110" y="380" width="860" height="1060" rx="10" fill="#a9c0c4" stroke="${INK}" stroke-width="8"/>`;
  const land = '#c8b585', edge = '#7a6a4e';
  s += `<path d="M110,560 Q170,600 190,660 Q230,700 250,760 Q300,790 320,830 Q300,880 250,900 Q220,960 170,1000 Q140,1050 110,1060 Z" fill="${land}" stroke="${edge}" stroke-width="5"/>`;   // asia edge
  s += `<path d="M240,600 Q270,620 262,680 Q300,720 300,790 Q330,820 312,856 Q270,880 250,940 Q226,960 214,930 Q240,880 262,840 Q250,780 230,730 Q216,660 240,600 Z" fill="#d6c494" stroke="${edge}" stroke-width="5"/>`;   // japan
  s += `<path d="M970,520 L860,540 Q820,600 830,680 Q800,760 812,860 Q800,950 830,1040 Q860,1120 900,1180 Q930,1240 970,1260 Z" fill="${land}" stroke="${edge}" stroke-width="5"/>`;   // north america
  for (const [nm, [px, py]] of Object.entries(PACP)) {
    if (o.only && !o.only.includes(nm)) continue;
    const r = px > 600; s += `<circle cx="${px}" cy="${py}" r="11" fill="#3a2f25"/><text x="${px + (r ? -20 : 20)}" y="${py + (r ? 52 : -18)}" text-anchor="${r ? 'end' : 'start'}" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="32" fill="#2a2420">${nm}</text>`;
  }
  s += `<text x="540" y="560" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#5a7478" letter-spacing="6">OCÉANO PACÍFICO</text>`;
  if (o.arrow) {
    const [p, q] = [PACP['TOKIO'], PACP['LOS ÁNGELES']], u = clamp((t - o.arrow[0]) / Math.max(0.05, o.arrow[1] - o.arrow[0]));
    const mx = (p[0] + q[0]) / 2, my = Math.min(p[1], q[1]) - 260;
    const bz = (v) => [(1 - v) * (1 - v) * p[0] + 2 * (1 - v) * v * mx + v * v * q[0], (1 - v) * (1 - v) * p[1] + 2 * (1 - v) * v * my + v * v * q[1]];
    if (u > 0) { let d = ''; for (let i = 0; i <= 40; i++) { const [bx, by] = bz(u * i / 40); d += `${i ? 'L' : 'M'}${n(bx)},${n(by)} `; } s += `<path d="${d}" fill="none" stroke="#1c1c1e" stroke-width="8" stroke-dasharray="18 14" stroke-linecap="round"/>`; }
    if (u > 0 && u < 1.0) {
      const bx = (1 - u) * (1 - u) * p[0] + 2 * (1 - u) * u * mx + u * u * q[0], by = (1 - u) * (1 - u) * p[1] + 2 * (1 - u) * u * my + u * u * q[1];
      const ang = Math.atan2(2 * (1 - u) * (my - p[1]) + 2 * u * (q[1] - my), 2 * (1 - u) * (mx - p[0]) + 2 * u * (q[0] - mx)) * 180 / Math.PI;
      s += `<g transform="translate(${n(bx)} ${n(by)}) rotate(${n(ang)}) scale(1.3)"><path d="M-34,0 L30,0 Q40,0 40,4 Q40,8 30,8 L-34,8 Z M-6,4 L-24,-30 L-12,-30 L14,4 Z M-6,6 L-24,40 L-12,40 L14,6 Z M-30,4 L-40,-14 L-32,-14 L-20,4 Z" fill="#f2efe6" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></g>`;
    }
  }
  if (o.cross !== undefined && t >= o.cross) { const k = clamp((t - o.cross) / 0.2) * 90, [px, py] = [880, 860]; s += `<path d="M${px - k},${py - k} L${px + k},${py + k} M${px + k},${py - k} L${px - k},${py + k}" stroke="#2a2420" stroke-width="16" stroke-linecap="round"/>`; }
  return s;
}
// peopleGrid(t, t0, cnt, o) grid of small person icons; each one darkens (dies) one after another from t0 to o.t1
function peopleGrid(t, t0, cnt = 186, o = {}) {
  const cols = o.cols || 12, t1 = o.t1 || t0 + 3, x0 = o.x0 || 150, y0 = o.y0 || 560, dx = o.dx || 71, dy = o.dy || 64;
  let s = '';
  for (let i = 0; i < cnt; i++) {
    const c = i % cols, r = Math.floor(i / cols), x = x0 + c * dx, y = y0 + r * dy, gone = t >= t0 + (t1 - t0) * (i / cnt);
    const f = gone ? 'none' : '#f2efe6', op = gone ? 0.45 : 0.95;
    s += `<g transform="translate(${x} ${y})" opacity="${op}"><circle cx="0" cy="-34" r="11" fill="${f}" stroke="#f2efe6" stroke-width="3"/><path d="M-16,0 Q-16,-20 0,-20 Q16,-20 16,0 Z" fill="${f}" stroke="#f2efe6" stroke-width="3"/></g>`;
  }
  return s;
}
// fileFolder(x, y, sc, ang, o) manila case file. o: {title, open: 0..1 (opens to show EMPTY pages), stampCol}
function fileFolder(x, y, sc = 1, ang = -3, o = {}) {
  const op = clamp(o.open || 0), title = o.title || 'CONFIDENCIAL';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  if (op < 1) s += `<g opacity="${n(1 - op)}"><path d="M-240,-170 L-240,-200 Q-240,-210 -230,-210 L-90,-210 L-70,-180 L240,-180 L240,180 L-240,180 Z" fill="#c9a86e" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<rect x="-200" y="-90" width="400" height="70" fill="none" stroke="#2a2420" stroke-width="5"/><text x="0" y="-42" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="36" fill="#2a2420">${title}</text>` +
    [0, 1, 2].map((i) => `<rect x="-180" y="${30 + i * 40}" width="${300 - i * 60}" height="12" fill="#a8895a"/>`).join('') + `</g>`;
  if (op > 0) s += `<g opacity="${n(op)}"><rect x="-300" y="-200" width="600" height="400" rx="8" fill="#c9a86e" stroke="${INK}" stroke-width="7"/><line x1="0" y1="-200" x2="0" y2="200" stroke="#a8895a" stroke-width="6"/>` +
    `<rect x="-280" y="-182" width="262" height="364" fill="#f4efe2" stroke="${INK}" stroke-width="4"/><rect x="18" y="-182" width="262" height="364" fill="#f4efe2" stroke="${INK}" stroke-width="4"/>` +
    `<text x="-149" y="-140" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="24" fill="#4a3f30">${title}</text></g>`;
  return s + `</g>`;
}
// doorSign(x, y, sc, text) small brass plate (put it on bgDoor)
function doorSign(x, y, sc = 1, text = 'FBI') {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-90" y="-34" width="180" height="68" rx="8" fill="#c9a24a" stroke="${INK}" stroke-width="5"/><text x="0" y="14" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="40" fill="#2a2420">${text}</text></g>`;
}
// incense(x, y, sc, t) bowl with three sticks and slow smoke, (x, y) = bowl bottom
function incense(x, y, sc = 1, t = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-60,-40 Q-60,0 0,0 Q60,0 60,-40 Z" fill="#6a4a32" stroke="${INK}" stroke-width="6"/><rect x="-66" y="-48" width="132" height="12" rx="6" fill="#4a3122" stroke="${INK}" stroke-width="4"/>`;
  for (const [dx, a] of [[-20, -10], [0, 0], [20, 10]]) {
    s += `<g transform="translate(${dx} -46) rotate(${a})"><path d="M0,0 L0,-120" stroke="#8a5a3a" stroke-width="5"/><circle cx="0" cy="-122" r="5" fill="#ff9a3d"/>`;
    let d = 'M0,-126'; for (let k = 1; k <= 10; k++) d += ` L${n(14 * Math.sin(t * 1.2 + k * 0.7 + dx) * (k / 10) * 2)},${-126 - k * 34}`;
    s += `<path d="${d}" fill="none" stroke="#e8e4da" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round"/></g>`;
  }
  return s + `</g>`;
}
// memoirBook(x, y, sc, ang, title) hardcover book lying on the desk (dossier inserts)
function memoirBook(x, y, sc = 1, ang = -6, title = 'MEMORIAS') {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-190" y="-260" width="380" height="520" rx="10" fill="#23232e" stroke="${INK}" stroke-width="8"/><rect x="-190" y="-260" width="34" height="520" fill="#15151c"/>` +
    `<rect x="-130" y="-170" width="290" height="4" fill="#c9a24a"/><text x="15" y="-100" text-anchor="middle" font-family="DejaVu Serif, serif" font-weight="700" font-size="50" fill="#f2efe6">${title}</text><rect x="-130" y="-70" width="290" height="4" fill="#c9a24a"/>` +
    `<circle cx="15" cy="80" r="70" fill="none" stroke="#c9a24a" stroke-width="5"/><path d="M-25,80 Q15,20 55,80 Q15,140 -25,80 Z" fill="none" stroke="#c9a24a" stroke-width="5"/></g>`;
}
// bg "hospital": hospital room at night (pale walls, blinds with moonlight, curtain rail, tiled floor). Light: ceiling lamp 540,250
BG4.hospital = (t) => {
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2080" fill="#8fa8a4"/><rect x="${BGX0}" y="1150" width="${BGX1 - BGX0}" height="330" fill="#7a9490"/><rect x="${BGX0}" y="1140" width="${BGX1 - BGX0}" height="18" fill="#6a8480" stroke="${INK}" stroke-width="5"/>`;
  w += `<g transform="translate(620 380)"><rect x="0" y="0" width="380" height="520" fill="#22304a" stroke="${INK}" stroke-width="8"/>` + [...Array(13)].map((_, i) => `<rect x="10" y="${12 + i * 39}" width="360" height="20" fill="#c9d3d8" opacity="0.85"/>`).join('') + glowRings(260, 140, 50, '#eef3ff', 2, 0.08) + `</g>`;
  w += `<rect x="${BGX0}" y="200" width="${BGX1 - BGX0}" height="12" fill="#5a6a70"/><path d="M-300,212 Q-240,700 -280,1440 L60,1440 Q30,800 80,212 Z" fill="#b9c9c2" stroke="${INK}" stroke-width="7"/><path d="M-160,212 Q-120,800 -150,1440 M-30,212 Q0,800 -20,1440" stroke="#a3b5ad" stroke-width="8" fill="none"/>`;
  w += `<rect x="1180" y="560" width="140" height="70" rx="10" fill="#cfd8da" stroke="${INK}" stroke-width="5"/><path d="M1250,560 L1250,520" stroke="#5a6a70" stroke-width="8"/>`;
  let f = `<rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="800" fill="#7d8a94"/>`;
  for (let x = BGX0; x < BGX1; x += 140) f += `<line x1="${x}" y1="1480" x2="${x + (x - 540) * 0.35}" y2="2200" stroke="#6d7a84" stroke-width="5"/>`;
  for (const yy of [1560, 1680, 1840]) f += `<line x1="${BGX0}" y1="${yy}" x2="${BGX1}" y2="${yy}" stroke="#6d7a84" stroke-width="5"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.88, w], [1, `<rect x="${BGX0}" y="1460" width="${BGX1 - BGX0}" height="24" fill="#5a6a70"/>` + f]];
};
BG_LIGHT.hospital = [540, 250];

// ---- Added 2026-11-30 (five-second rule myth) ----
// fallY(t,t0,y,h,dur) y of something dropped from h px above y, lands at t0+dur with a small bounce
function fallY(t, t0, y, h = 900, dur = 0.55) {
  const u = (t - t0) / dur;
  if (u <= 0) return y - h;
  if (u < 1) return y - h * (1 - u * u);
  const b = (t - t0 - dur) / 0.3;
  return b < 1 ? y - 40 * Math.sin(Math.PI * b) : y;
}
// floorPatch(x,y,w,h,kind) kind 'tile'|'wood'|'steel'|'carpet'; (x,y) = top-left
function floorPatch(x, y, w, h, kind = 'tile') {
  const id = uid('fp');
  let s = `<defs><clipPath id="${id}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="14"/></clipPath></defs><g clip-path="url(#${id})">`;
  if (kind === 'tile') {
    s += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#e9f1f6"/>`;
    for (let i = 0; i * 110 < w + 110; i++) for (let j = 0; j * 110 < h + 110; j++) if ((i + j) % 2) s += `<rect x="${n(x + i * 110)}" y="${n(y + j * 110)}" width="110" height="110" fill="#bcd3e2"/>`;
    for (let i = 0; i * 110 < w; i++) s += `<line x1="${n(x + i * 110)}" y1="${n(y)}" x2="${n(x + i * 110)}" y2="${n(y + h)}" stroke="#8aa6b8" stroke-width="4"/>`;
    for (let j = 0; j * 110 < h; j++) s += `<line x1="${n(x)}" y1="${n(y + j * 110)}" x2="${n(x + w)}" y2="${n(y + j * 110)}" stroke="#8aa6b8" stroke-width="4"/>`;
  } else if (kind === 'wood') {
    s += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#c98d52"/>`;
    for (let j = 0; j * 60 < h; j++) { s += `<line x1="${n(x)}" y1="${n(y + j * 60)}" x2="${n(x + w)}" y2="${n(y + j * 60)}" stroke="#8a5a2e" stroke-width="5"/>`; const o = (j * 137) % 220; s += `<line x1="${n(x + o + 60)}" y1="${n(y + j * 60)}" x2="${n(x + o + 60)}" y2="${n(y + j * 60 + 60)}" stroke="#8a5a2e" stroke-width="4"/><path d="M${n(x + o + 120)},${n(y + j * 60 + 30)} q40,-12 80,0" stroke="#a8713d" stroke-width="4" fill="none"/>`; }
  } else if (kind === 'steel') {
    s += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#c9d0d8"/>`;
    for (let i = -4; i < 8; i++) s += `<line x1="${n(x + i * 90)}" y1="${n(y + h)}" x2="${n(x + i * 90 + h * 0.6)}" y2="${n(y)}" stroke="#eef2f6" stroke-width="18" opacity="0.6"/>`;
  } else {
    s += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#b0453f"/>`;
    const r = rng(Math.round(x + y) + 5);
    for (let i = 0; i < w * h / 900; i++) { const px = x + r() * w, py = y + r() * h; s += `<path d="M${n(px)},${n(py)} l${n(4 - 8 * r())},-14" stroke="${r() < 0.5 ? '#d4625a' : '#8a2f2a'}" stroke-width="5" stroke-linecap="round"/>`; }
    s += `<rect x="${n(x + 18)}" y="${n(y + 18)}" width="${n(w - 36)}" height="${n(h - 36)}" rx="10" fill="none" stroke="#ffd23f" stroke-width="8" stroke-dasharray="26 16" opacity="0.8"/>`;
  }
  return s + `</g><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="14" fill="none" stroke="${INK}" stroke-width="8"/>`;
}
// germ(x,y,sc,t,col,mood) cute bacterium blob with legs/cilia and a face; mood 'happy'|'evil'|'jump'
function germ(x, y, sc, t = 0, col = '#7ee07a', mood = 'evil') {
  const w = 1 + 0.08 * Math.sin(t * 9 + x), hh = 1 - 0.08 * Math.sin(t * 9 + x);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc * w)} ${n(sc * hh)})">`;
  for (let i = 0; i < 8; i++) { const a = i * 45 * D2R + 0.2 * Math.sin(t * 8 + i); s += `<line x1="${n(Math.cos(a) * 30)}" y1="${n(Math.sin(a) * 26)}" x2="${n(Math.cos(a) * 52)}" y2="${n(Math.sin(a) * 46)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`; }
  s += celShape({ cx: 0, cy: 0, rx: 40, ry: 34 }, col, { sw: 6 });
  s += `<circle cx="-18" cy="10" r="5" fill="${mixHex(col, '#000000', 0.25)}"/><circle cx="20" cy="14" r="4" fill="${mixHex(col, '#000000', 0.25)}"/>`;
  s += `<circle cx="-12" cy="-8" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="12" cy="-8" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="-10" cy="-7" r="4.5" fill="${INK}"/><circle cx="14" cy="-7" r="4.5" fill="${INK}"/>`;
  if (mood === 'evil') s += `<path d="M-22,-22 L-4,-15 M22,-22 L4,-15" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-14,8 Q0,20 14,8" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  else if (mood === 'jump') s += `<ellipse cx="0" cy="12" rx="9" ry="11" fill="${INK}"/>`;
  else s += `<path d="M-12,8 Q0,18 12,8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// germJump(x0,y0,x1,y1,t,t0,cnt,spread,sc,seed,dur) germs hop one by one from a floor area (x0,y0) onto a food at (x1,y1)
function germJump(x0, y0, x1, y1, t, t0, cnt = 8, spread = 90, sc = 0.6, seed = 7, dur = 1.0) {
  const r = rng(seed), cols = ['#7ee07a', '#b98cf0', '#5fb8ec', '#ff8a3d'];
  let s = '';
  for (let i = 0; i < cnt; i++) {
    const sx = x0 + (r() - 0.5) * 360, sy = y0 + (r() - 0.5) * 60, ex = x1 + (r() - 0.5) * spread * 2, ey = y1 + (r() - 0.5) * spread;
    const c = cols[i % 4], st = t0 + (i / cnt) * dur, u = clamp((t - st) / 0.35);
    if (t < t0 - 0.2) continue;
    const xx = sx + (ex - sx) * u, yy = sy + (ey - sy) * u - Math.sin(Math.PI * u) * 180;
    s += germ(xx, yy, sc * (u > 0 && u < 1 ? 1.1 : 1), t, c, u > 0 && u < 1 ? 'jump' : 'evil');
  }
  return s;
}
// watermelonSlice(x,y,sc,ang) (x,y) = middle of the rind
function watermelonSlice(x, y, sc, ang = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<path d="M-170,0 L0,-250 L170,0 Z" fill="#7ac943" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  s += celShape({ d: 'M-140,-16 L0,-222 L140,-16 Z', size: 90 }, '#ff5a6e', { sw: 0 });
  s += `<path d="M-150,-14 L150,-14" stroke="#e9ffd6" stroke-width="12"/>`;
  for (const [sx, sy] of [[-60, -60], [0, -90], [55, -55], [-25, -140], [25, -150], [0, -40]]) s += `<ellipse cx="${sx}" cy="${sy}" rx="7" ry="12" fill="${INK}"/>`;
  for (const [dx, dy] of [[-90, -30], [70, -100]]) s += `<path d="M${dx},${dy} q-8,22 0,30 q8,-8 0,-30" fill="#9fe2ff" stroke="${INK}" stroke-width="3"/>`;
  return s + `</g>`;
}
// gummyBear(x,y,sc,col) (x,y) = feet
function gummyBear(x, y, sc, col = '#ff8a3d') {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})" opacity="0.95">`;
  s += `<ellipse cx="-38" cy="-24" rx="26" ry="24" fill="${col}" stroke="${INK}" stroke-width="6"/><ellipse cx="38" cy="-24" rx="26" ry="24" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
  s += `<ellipse cx="-58" cy="-100" rx="20" ry="26" fill="${col}" stroke="${INK}" stroke-width="6"/><ellipse cx="58" cy="-100" rx="20" ry="26" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
  s += celShape({ cx: 0, cy: -80, rx: 58, ry: 66 }, col, { sw: 7 });
  s += `<circle cx="-36" cy="-200" r="20" fill="${col}" stroke="${INK}" stroke-width="6"/><circle cx="36" cy="-200" r="20" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
  s += celShape({ cx: 0, cy: -165, rx: 54, ry: 46 }, col, { sw: 7 });
  s += `<circle cx="-18" cy="-170" r="6" fill="${INK}"/><circle cx="18" cy="-170" r="6" fill="${INK}"/><path d="M-10,-148 Q0,-140 10,-148" stroke="${INK}" stroke-width="4" fill="none"/>`;
  s += `<ellipse cx="-24" cy="-110" rx="10" ry="22" fill="#fff" opacity="0.45"/>`;
  return s + `</g>`;
}
// cookie(x,y,sc,bite) chocolate chip cookie centred at (x,y); bite 0..1 takes a bite out of the top right
function cookie(x, y, sc, bite = 0) {
  const id = uid('ck');
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  if (bite > 0) s += `<defs><mask id="${id}"><rect x="-200" y="-200" width="400" height="400" fill="#fff"/><circle cx="90" cy="-80" r="${n(70 * bite)}" fill="#000"/><circle cx="40" cy="-110" r="${n(46 * bite)}" fill="#000"/></mask></defs><g mask="url(#${id})">`;
  s += celShape({ cx: 0, cy: 0, r: 120 }, '#e0a35a', { sw: 8 });
  for (const [cx, cy, r] of [[-50, -40, 16], [30, -60, 13], [55, 20, 17], [-20, 40, 14], [-70, 30, 11], [10, -5, 12], [80, -20, 10]]) s += `<path d="M${cx - r},${cy} Q${cx},${cy - r * 1.4} ${cx + r},${cy} Q${cx},${cy + r} ${cx - r},${cy} Z" fill="#5a3418"/>`;
  if (bite > 0) s += `</g>`;
  return s + `</g>`;
}
// breadSlice(x,y,sc,butter) toast slice centred at (x,y)
function breadSlice(x, y, sc, butter = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-110,90 L-110,-40 Q-150,-70 -130,-110 Q-100,-150 0,-150 Q100,-150 130,-110 Q150,-70 110,-40 L110,90 Z" fill="#c9843d" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += celShape({ d: 'M-90,74 L-90,-48 Q-122,-72 -108,-100 Q-84,-130 0,-130 Q84,-130 108,-100 Q122,-72 90,-48 L90,74 Z', size: 90 }, '#fbe3a9', { sw: 0 });
  if (butter) s += `<rect x="-40" y="-50" width="80" height="54" rx="10" fill="#fff27a" stroke="${INK}" stroke-width="5" transform="rotate(-8)"/>`;
  return s + `</g>`;
}

// ---- Historias Club #4: Victor Lustig, el hombre que vendió la Torre Eiffel (2026-12-01) ----
// eiffelTower(x, y, sc, o) generic lattice tower, (x, y) = base centre, ~1110*sc tall. o: {col, rust: 0..1 orange rust spots,
// lit: 0..1 warm edge light}
function eiffelTower(x, y, sc = 1, o = {}) {
  const col = o.col || '#4a4038', lt = mixHex(col, '#ffffff', 0.25), c = uid('eif');
  const shape = 'M-280,0 Q-170,-300 -95,-620 Q-45,-860 -16,-1000 L16,-1000 Q45,-860 95,-620 Q170,-300 280,0 L190,0 Q120,-205 0,-225 Q-120,-205 -190,0 Z';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><defs><clipPath id="${c}"><path d="${shape}"/></clipPath></defs>`;
  s += `<path d="${shape}" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><g clip-path="url(#${c})">`;
  for (let k = -1100; k < 600; k += 46) s += `<path d="M-300,${k} L300,${k + 300} M300,${k} L-300,${k + 300}" stroke="${lt}" stroke-width="5" opacity="0.4"/>`;
  if (o.rust) { const r = rng(17); for (let i = 0; i < 26; i++) { const yy = -40 - r() * 900, xx = (r() - 0.5) * (300 - Math.abs(yy) * 0.26) * 1.6;
    s += `<ellipse cx="${n(xx)}" cy="${n(yy)}" rx="${n(18 + r() * 30)}" ry="${n(12 + r() * 20)}" fill="#b5562a" opacity="${n(clamp(o.rust) * 0.85)}"/>`; } }
  if (o.lit) s += `<path d="M-280,0 Q-170,-300 -95,-620 Q-45,-860 -16,-1000" fill="none" stroke="#ffd27a" stroke-width="14" opacity="${n(clamp(o.lit) * 0.7)}"/>`;
  s += `</g><rect x="-215" y="-330" width="430" height="34" fill="${col}" stroke="${INK}" stroke-width="7"/><rect x="-128" y="-648" width="256" height="26" fill="${col}" stroke="${INK}" stroke-width="7"/>`;
  s += `<rect x="-30" y="-1046" width="60" height="50" rx="6" fill="${col}" stroke="${INK}" stroke-width="7"/><path d="M0,-1046 L0,-1112" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  for (let i = -190; i <= 190; i += 38) s += `<path d="M${i},-330 l0,-22" stroke="${INK}" stroke-width="4"/>`;
  return s + `</g>`;
}
// cigar(gx, gy, sc) fat cigar in the mouth with a glowing tip and a thin smoke curl (wear: one trait for a mob boss)
function cigar(gx, gy, sc) {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><g transform="rotate(-12 -30 -258)"><rect x="-110" y="-270" width="84" height="22" rx="10" fill="#6b4a2e" stroke="${INK}" stroke-width="5"/>` +
    `<rect x="-52" y="-270" width="14" height="22" fill="#c9a24a" stroke="${INK}" stroke-width="3"/><circle cx="-110" cy="-259" r="9" fill="#ff7a2a"/><circle cx="-110" cy="-259" r="4" fill="#ffe08a"/></g>` +
    `<path d="M-124,-252 q-18,-30 4,-52 q20,-22 -2,-50" fill="none" stroke="#d8dbe4" stroke-opacity="0.45" stroke-width="6" stroke-linecap="round"/></g>`;
}
// cashStack(x, y, sc, o) bundles of banknotes stacked, (x, y) = bottom centre. o: {n: bundles (1..8), col, band, sym: '$' | '£'}
function cashStack(x, y, sc = 1, o = {}) {
  const cnt = o.n || 4, col = o.col || '#7fa86a', band = o.band || '#e8dcc0', dk = mixHex(col, '#000000', 0.3);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (let i = 0; i < cnt; i++) {
    const cx = (i % 2 ? 70 : -70) + (i % 3) * 6, cy = -Math.floor(i / 2) * 58 - 30;
    s += `<rect x="${cx - 120}" y="${cy - 28}" width="240" height="56" rx="6" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
    s += `<path d="M${cx - 112},${cy - 10} L${cx + 112},${cy - 10} M${cx - 112},${cy + 8} L${cx + 112},${cy + 8}" stroke="${dk}" stroke-width="3"/>`;
    s += `<rect x="${cx - 20}" y="${cy - 28}" width="40" height="56" fill="${band}" stroke="${INK}" stroke-width="5"/><text x="${cx - 80}" y="${cy + 8}" font-family="Poppins" font-weight="800" font-size="30" fill="${dk}">${o.sym || '$'}</text>`;
  }
  return s + `</g>`;
}
// wallSafe(x, y, sc, o) steel safe, (x, y) = bottom centre. o: {open: 0..1 swings the door (hinge left), cash: show cash inside}
function wallSafe(x, y, sc = 1, o = {}) {
  const op = clamp(o.open || 0), st = '#5e6672', dk = '#3a4049';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-190" y="-420" width="380" height="420" rx="18" fill="${st}" stroke="${INK}" stroke-width="9"/>`;
  s += `<rect x="-150" y="-380" width="300" height="340" rx="10" fill="#12141a" stroke="${INK}" stroke-width="6"/>`;
  if (o.cash !== 0) s += cashStack(0, -50, 0.55, { n: 6 });
  const w = 300 * (1 - op * 0.85);
  s += `<g transform="translate(-150 0) scale(${n(Math.max(0.15, 1 - op * 0.85))} 1)"><rect x="0" y="-380" width="300" height="340" rx="10" fill="${dk}" stroke="${INK}" stroke-width="7" vector-effect="non-scaling-stroke"/>`;
  s += `<circle cx="150" cy="-210" r="54" fill="#9aa2ad" stroke="${INK}" stroke-width="6" vector-effect="non-scaling-stroke"/><circle cx="150" cy="-210" r="14" fill="${INK}"/>`;
  for (let a = 0; a < 12; a++) s += `<path d="M${n(150 + 42 * Math.cos(a * 0.52))},${n(-210 + 42 * Math.sin(a * 0.52))} L${n(150 + 52 * Math.cos(a * 0.52))},${n(-210 + 52 * Math.sin(a * 0.52))}" stroke="${INK}" stroke-width="4"/>`;
  s += `<rect x="236" y="-250" width="26" height="80" rx="8" fill="#9aa2ad" stroke="${INK}" stroke-width="5" vector-effect="non-scaling-stroke"/></g>`;
  s += `<rect x="-160" y="-6" width="56" height="20" fill="${dk}" stroke="${INK}" stroke-width="5"/><rect x="104" y="-6" width="56" height="20" fill="${dk}" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
// sheetRope(x, y, len, t, o) knotted bedsheets hanging from (x, y) downwards, swaying. o: {sway: amplitude, col}
function sheetRope(x, y, len = 900, t = 0, o = {}) {
  const col = o.col || '#eeeae0', sh = mixHex(col, '#7a86a0', 0.35), amp = o.sway === undefined ? 16 : o.sway, seg = 120;
  let s = '';
  for (let i = 0; i * seg < len; i++) {
    const y0 = y + i * seg, y1 = Math.min(y + len, y0 + seg), k0 = (i * seg) / len, k1 = (y1 - y) / len;
    const x0 = x + amp * k0 * Math.sin(t * 1.6), x1 = x + amp * k1 * Math.sin(t * 1.6), w = 30 + (i % 2) * 6;
    s += `<path d="M${n(x0 - w)},${n(y0)} Q${n((x0 + x1) / 2 - w - 10)},${n((y0 + y1) / 2)} ${n(x1 - w * 0.8)},${n(y1)} L${n(x1 + w * 0.8)},${n(y1)} Q${n((x0 + x1) / 2 + w - 6)},${n((y0 + y1) / 2)} ${n(x0 + w)},${n(y0)} Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    s += `<path d="M${n(x0 - w * 0.3)},${n(y0 + 14)} Q${n((x0 + x1) / 2 - 8)},${n((y0 + y1) / 2)} ${n(x1 - w * 0.2)},${n(y1 - 14)}" fill="none" stroke="${sh}" stroke-width="5"/>`;
    if (y1 < y + len) s += `<ellipse cx="${n(x1)}" cy="${n(y1)}" rx="${n(w * 1.1)}" ry="20" fill="${col}" stroke="${INK}" stroke-width="6"/><path d="M${n(x1 - 8)},${n(y1 + 14)} l-24,34 M${n(x1 + 8)},${n(y1 + 14)} l22,30" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  }
  return s;
}
MAPP['PARÍS'] = [640, 1010]; MAPP['AUSTRIA'] = [930, 1070];
// ---- TV-eyes myth pieces (2026-12-01) ----
// retroTV(x, y, sc, t, o) 1960s wooden console TV on legs with rabbit-ear antenna, (x, y) = floor centre.
// o: {screen:'cartoon'|'static'|'off'|'tired', xray: 0..1 green X-ray rays leaking out, glow: 0..1 screen glow, shake: 0..1}
function retroTV(x, y, sc = 1, t = 0, o = {}) {
  const sh = (o.shake || 0) * 6 * Math.sin(t * 40), xr = clamp(o.xray || 0), gl = o.glow === undefined ? 0.6 : o.glow;
  let s = `<g transform="translate(${n(x + sh)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-150,-60 L-180,0 M150,-60 L180,0" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  s += `<path d="M-30,-470 L-150,-640 M30,-470 L150,-650" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle cx="-150" cy="-640" r="13" fill="#c9cdd4" stroke="${INK}" stroke-width="6"/><circle cx="150" cy="-650" r="13" fill="#c9cdd4" stroke="${INK}" stroke-width="6"/>`;
  s += `<ellipse cx="0" cy="-468" rx="60" ry="22" fill="#3a3330" stroke="${INK}" stroke-width="7"/>`;
  if (xr > 0) {
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI / 2 + (i - 4) * 0.36, ph = (t * 1.4 + i * 0.37) % 1, r0 = 230 + ph * 260 * xr;
      s += `<path d="M${n(Math.cos(a) * r0)},${n(-270 + Math.sin(a) * r0 * 0.8)} l${n(Math.cos(a) * 60)},${n(Math.sin(a) * 48)}" stroke="#7dff6a" stroke-width="12" stroke-linecap="round" opacity="${n(xr * (1 - ph))}"/>`;
    }
    s += `<ellipse cx="0" cy="-270" rx="${n(300 + 40 * Math.sin(t * 9))}" ry="${n(250 + 30 * Math.sin(t * 9))}" fill="#7dff6a" opacity="${n(0.18 * xr)}"/>`;
  }
  s += celShape({ x: -250, y: -470, w: 500, h: 420, rx: 34 }, '#9a6a3e', { sw: 10 });
  s += `<path d="M-230,-120 L230,-120" stroke="#6e4a2a" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${-210 + i * 26}" y="-104" width="12" height="40" rx="5" fill="#6e4a2a"/>`;
  s += `<circle cx="150" cy="-86" r="22" fill="#e9dcc2" stroke="${INK}" stroke-width="6"/><circle cx="205" cy="-86" r="16" fill="#e9dcc2" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-210" y="-440" width="420" height="300" rx="60" fill="#1b2230" stroke="${INK}" stroke-width="9"/>`;
  const scr = o.screen || 'cartoon', id = uid('tvc');
  s += `<defs><clipPath id="${id}"><rect x="-196" y="-426" width="392" height="272" rx="52"/></clipPath></defs><g clip-path="url(#${id})">`;
  if (scr === 'cartoon') {
    s += `<rect x="-200" y="-430" width="400" height="280" fill="#8fd3ff" opacity="${n(0.5 + gl * 0.5)}"/><rect x="-200" y="-220" width="400" height="80" fill="#6cc46a"/>`;
    const bx = 60 * Math.sin(t * 3), by = -Math.abs(Math.sin(t * 6)) * 60;
    s += `<circle cx="${n(bx)}" cy="${n(-250 + by)}" r="40" fill="#ff7b54" stroke="${INK}" stroke-width="5"/><circle cx="${n(bx - 12)}" cy="${n(-258 + by)}" r="6" fill="${INK}"/><circle cx="${n(bx + 12)}" cy="${n(-258 + by)}" r="6" fill="${INK}"/><path d="M${n(bx - 14)},${n(-238 + by)} Q${n(bx)},${n(-226 + by)} ${n(bx + 14)},${n(-238 + by)}" fill="none" stroke="${INK}" stroke-width="5"/>`;
  } else if (scr === 'static') {
    s += `<rect x="-200" y="-430" width="400" height="280" fill="#9aa3ad"/>`;
    for (let i = 0; i < 70; i++) { const r = rng(i * 7 + Math.floor(t * 20)); s += `<rect x="${n(-200 + r() * 400)}" y="${n(-430 + r() * 280)}" width="${n(10 + r() * 40)}" height="6" fill="${r() > 0.5 ? '#fff' : '#3a3f47'}"/>`; }
  } else if (scr === 'xray') {
    s += `<rect x="-200" y="-430" width="400" height="280" fill="#1f4a2a"/><text x="0" y="-262" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="88" fill="#7dff6a">☢</text>`;
  }
  s += `<path d="M-170,-410 Q-120,-428 -60,-414" stroke="#fff" stroke-width="10" fill="none" opacity="0.45" stroke-linecap="round"/></g>`;
  if (gl > 0 && scr !== 'off') s += `<rect x="-210" y="-440" width="420" height="300" rx="60" fill="#bfe9ff" opacity="${n(0.08 * gl)}"/>`;
  return s + `</g>`;
}
// eyeChart(x, y, sc, o) Snellen eye chart on a stand board, (x, y) = top centre. o: {hi: row index to highlight 0..6, ok: green tick rows}
function eyeChart(x, y, sc = 1, o = {}) {
  const rows = ['E', 'F P', 'T O Z', 'L P E D', 'P E C F D', 'E D F C Z P', 'F E L O P Z D'];
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">` + celShape({ x: -210, y: 0, w: 420, h: 620, rx: 16 }, '#fbfaf3', { sw: 9 });
  let yy = 120;
  rows.forEach((r, i) => {
    const fs = 110 - i * 14;
    if (o.hi === i) s += `<rect x="-190" y="${n(yy - fs * 0.85)}" width="380" height="${n(fs * 1.05)}" rx="10" fill="#ffd23f" opacity="0.7"/>`;
    s += `<text x="0" y="${n(yy)}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${fs}" fill="${INK}" letter-spacing="${n(6 - i)}">${r}</text>`;
    yy += fs * 0.8 + 14;
  });
  return s + `</g>`;
}
// sofa(x, y, sc, col) comfy couch, (x, y) = floor centre, seat top ~ y-210*sc
function sofa(x, y, sc = 1, col = '#d9574a') {
  const dk = mixHex(col, '#000000', 0.25);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-260,-40 L-270,0 M260,-40 L270,0" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  s += celShape({ x: -280, y: -380, w: 560, h: 230, rx: 50 }, dk, { sw: 9 });
  s += celShape({ x: -300, y: -210, w: 600, h: 180, rx: 40 }, col, { sw: 9 });
  s += `<path d="M0,-205 L0,-60" stroke="${dk}" stroke-width="7"/>`;
  s += celShape({ x: -340, y: -280, w: 100, h: 250, rx: 46 }, col, { sw: 9 }) + celShape({ x: 240, y: -280, w: 100, h: 250, rx: 46 }, col, { sw: 9 });
  return s + `</g>`;
}
// ---- Cicero / Operation Bernhard pieces (2026-12-01) ----
// bowTie(gx, gy, sc, col, bow) valet / butler jacket front on a guy whose body is col: lapels, white shirt, bow tie (wear)
function bowTie(gx, gy, sc, col = '#ece6d8', bow = '#16161c') {
  const lt = mixHex(col, '#ffffff', 0.3), dk = mixHex(col, '#000000', 0.35);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-27,-234 L0,-150 L27,-234 Z" fill="#fbfaf5" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M-31,-238 L-3,-146 L-42,-192 L-32,-204 Z M31,-238 L3,-146 L42,-192 L32,-204 Z" fill="${lt}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M-32,-240 L-5,-226 L-32,-210 Z M32,-240 L5,-226 L32,-210 Z" fill="${bow}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-226" r="8" fill="${bow}" stroke="${INK}" stroke-width="3"/>`;
  for (const by of [-122, -94]) s += `<circle cx="0" cy="${by}" r="6" fill="#c9a24a" stroke="${INK}" stroke-width="2.5"/>`;
  return s + `</g>`;
}
// spyCamera(x, y, sc, ang) small 1940s 35 mm camera, no logo; (x, y) = centre. Pair with a light() k-pulse for the flash
function spyCamera(x, y, sc = 1, ang = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<rect x="-96" y="-84" width="44" height="22" rx="4" fill="#9aa2ad" stroke="${INK}" stroke-width="5"/><rect x="50" y="-82" width="38" height="20" rx="4" fill="#9aa2ad" stroke="${INK}" stroke-width="5"/>`;
  s += celShape({ x: -130, y: -66, w: 260, h: 120, rx: 18 }, '#2a2a30', { sw: 7 });
  s += `<rect x="-130" y="-66" width="260" height="34" rx="12" fill="#b8bcc4" stroke="${INK}" stroke-width="6"/><rect x="-108" y="-58" width="34" height="18" rx="3" fill="#3a4a5a"/><rect x="70" y="-58" width="30" height="18" rx="3" fill="#3a4a5a"/>`;
  s += `<circle cx="8" cy="0" r="50" fill="#9aa2ad" stroke="${INK}" stroke-width="7"/><circle cx="8" cy="0" r="34" fill="#1a1d26" stroke="${INK}" stroke-width="5"/><circle cx="-4" cy="-12" r="9" fill="#fff" opacity="0.6"/>`;
  return s + `</g>`;
}
// filmRoll(x, y, sc, ang, len) 35 mm film canister with a strip of negatives pulled out to the right (len px)
function filmRoll(x, y, sc = 1, ang = 0, len = 260) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<rect x="20" y="-46" width="${n(len)}" height="92" fill="#3a2a1e" stroke="${INK}" stroke-width="6"/>`;
  for (let xx = 34; xx < 20 + len - 14; xx += 30) s += `<rect x="${xx}" y="-38" width="14" height="12" rx="2" fill="#e8dcc0"/><rect x="${xx}" y="26" width="14" height="12" rx="2" fill="#e8dcc0"/>`;
  for (let xx = 40; xx < 20 + len - 60; xx += 78) s += `<rect x="${xx}" y="-20" width="62" height="40" fill="#6a5040" stroke="#2a1d16" stroke-width="3"/>`;
  s += celShape({ x: -70, y: -90, w: 110, h: 180, rx: 16 }, '#2f3036', { sw: 7 }) + `<rect x="-56" y="-108" width="82" height="22" rx="6" fill="#9aa2ad" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
// poundNote(x, y, sc, ang, o) old white British banknote (generic, no real logo). o: {val: '£5', col, words: 'LIBRAS ESTERLINAS'}
function poundNote(x, y, sc = 1, ang = -4, o = {}) {
  const col = o.col || '#f1ede2', val = o.val || '£5', ink = '#2a2a33';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-260" y="-140" width="520" height="280" rx="6" fill="${col}" stroke="${INK}" stroke-width="7"/>`;
  s += `<rect x="-236" y="-116" width="472" height="232" fill="none" stroke="#8a8478" stroke-width="4"/><rect x="-228" y="-108" width="456" height="216" fill="none" stroke="#b5ad9c" stroke-width="2"/>`;
  s += `<text x="-200" y="-30" font-family="DejaVu Serif, serif" font-weight="700" font-size="92" fill="${ink}">${val}</text>`;
  s += `<text x="40" y="-60" text-anchor="middle" font-family="DejaVu Serif, serif" font-style="italic" font-size="30" fill="${ink}">${o.words || 'Libras Esterlinas'}</text>`;
  s += `<path d="M-40,-10 q20,-18 40,0 t40,0 t40,0 t40,0 t40,0 M-40,24 q20,-18 40,0 t40,0 t40,0 t40,0 M-190,64 q20,-18 40,0 t40,0 t40,0" fill="none" stroke="#5a5650" stroke-width="4"/>`;
  s += `<path d="M110,60 q16,-34 40,-6 q14,20 34,-12 q10,-14 24,4" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
  s += `<text x="-200" y="104" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="22" fill="#5a5650">B/224  0${n(48213 + (o.seed || 0))}</text>`;
  return s + `</g>`;
}
// keyMold(x, y, sc, k) wax block with a key imprint; the brass key lifts off as k goes 0..1 (copying a key in secret)
function keyMold(x, y, sc = 1, k = 1) {
  const lift = clamp(k);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">` + celShape({ x: -230, y: -110, w: 460, h: 220, rx: 30 }, '#c98a3a', { sw: 8 });
  s += `<g opacity="${n(lift)}"><circle cx="-120" cy="0" r="46" fill="none" stroke="#8a5a22" stroke-width="16"/><path d="M-74,0 L170,0 M120,0 L120,40 M150,0 L150,30 M90,0 L90,28" stroke="#8a5a22" stroke-width="16" stroke-linecap="round"/></g>`;
  s += `<g transform="translate(${n(40 * lift)} ${n(-150 * lift)}) rotate(${n(-14 * lift)})"><circle cx="-120" cy="0" r="46" fill="none" stroke="${INK}" stroke-width="26"/><circle cx="-120" cy="0" r="46" fill="none" stroke="#e0b24a" stroke-width="14"/>`;
  s += `<path d="M-74,0 L170,0 M120,0 L120,40 M150,0 L150,30 M90,0 L90,28" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M-74,0 L170,0 M120,0 L120,40 M150,0 L150,30 M90,0 L90,28" stroke="#e0b24a" stroke-width="14" stroke-linecap="round"/></g>`;
  return s + `</g>`;
}
// printPress(x, y, sc, t, o) old cylinder printing press, (x, y) = floor centre: flywheel spins, notes slide out to the right.
// o: {on: 0..1 speed, note: banknote fill colour}
function printPress(x, y, sc = 1, t = 0, o = {}) {
  const on = o.on === undefined ? 1 : o.on, a = t * 2.4 * on, col = o.note || '#f1ede2';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-230,0 L-200,-200 M230,0 L200,-200" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M-230,0 L-200,-200 M230,0 L200,-200" stroke="#4a4f58" stroke-width="12" stroke-linecap="round"/>`;
  s += celShape({ x: -250, y: -330, w: 500, h: 150, rx: 14 }, '#4a4f58', { sw: 8 });
  s += `<rect x="200" y="-250" width="200" height="22" rx="6" fill="#6a6f78" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 3; i++) {
    const u = ((t * 0.7 * on + i / 3) % 1), nx = 150 + u * 220;
    s += `<g opacity="${n(Math.min(1, (1 - u) * 4))}"><rect x="${n(nx - 70)}" y="-270" width="140" height="40" rx="3" fill="${col}" stroke="${INK}" stroke-width="4"/><text x="${n(nx - 56)}" y="-240" font-family="DejaVu Serif, serif" font-weight="700" font-size="24" fill="#2a2a33">£</text></g>`;
  }
  s += `<g transform="translate(40 -330)"><circle r="78" fill="#6a6f78" stroke="${INK}" stroke-width="8"/><g transform="rotate(${n(a * 57.3)})"><path d="M-70,0 L70,0 M0,-70 L0,70" stroke="#3a3f47" stroke-width="10"/></g><circle r="18" fill="#9aa2ad" stroke="${INK}" stroke-width="5"/></g>`;
  s += `<g transform="translate(-170 -230)"><circle r="96" fill="none" stroke="${INK}" stroke-width="24"/><circle r="96" fill="none" stroke="#7a7f88" stroke-width="12"/><g transform="rotate(${n(-a * 40)})">`;
  for (let k = 0; k < 6; k++) s += `<path d="M0,0 L${n(92 * Math.cos(k * 1.047))},${n(92 * Math.sin(k * 1.047))}" stroke="${INK}" stroke-width="10"/>`;
  s += `</g><circle r="16" fill="#9aa2ad" stroke="${INK}" stroke-width="5"/></g>`;
  return s + `</g>`;
}
// barbedWire(y, x0, x1, sc) camp fence: wooden posts every 240 px, four wires with barbs; (y) = post feet
function barbedWire(y, x0 = -200, x1 = 1280, sc = 1) {
  let s = '';
  for (let x = x0; x <= x1; x += 240 * sc) s += `<rect x="${n(x - 12 * sc)}" y="${n(y - 520 * sc)}" width="${n(24 * sc)}" height="${n(520 * sc)}" fill="#4a3a2c" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 4; i++) {
    const yy = y - (110 + i * 120) * sc;
    s += `<path d="M${x0},${n(yy)} L${x1},${n(yy)}" stroke="#9aa2ad" stroke-width="${n(4 * sc)}"/>`;
    let b = ''; for (let x = x0 + 40; x < x1; x += 60 * sc) b += `M${n(x - 8 * sc)},${n(yy - 8 * sc)} l${n(16 * sc)},${n(16 * sc)} M${n(x + 8 * sc)},${n(yy - 8 * sc)} l${n(-16 * sc)},${n(16 * sc)} `;
    s += `<path d="${b}" stroke="#9aa2ad" stroke-width="${n(3.5 * sc)}"/>`;
  }
  return s;
}
// watchTower(x, y, sc) wooden guard tower on stilts with a hut, (x, y) = feet centre; lamp at ~(x, y - 760*sc)
function watchTower(x, y, sc = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-110,0 L-70,-640 M110,0 L70,-640 M-100,-160 L90,-380 M100,-160 L-90,-380 M-90,-380 L80,-600 M90,-380 L-80,-600" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M-110,0 L-70,-640 M110,0 L70,-640" stroke="#5a4636" stroke-width="10"/>`;
  s += celShape({ x: -130, y: -820, w: 260, h: 190, rx: 6 }, '#5a4636', { sw: 8 }) + `<rect x="-100" y="-790" width="200" height="70" fill="#1a1d26" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-160,-820 L0,-900 L160,-820 Z" fill="#3a2e24" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="0" cy="-760" r="20" fill="#fff0c0" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
// mapEast(t, o) sepia map of central/eastern Europe, Turkey and the Middle East (Berlin -> Tehran). o: {only: [...], arrows:
// [[from, to, t0, t1]], ping: [[name, t0]] (expanding ring), dim: 0..1}. Places live in MAPE (add more with MAPE['X'] = [x, y]).
const MAPE = { 'BERLÍN': [211, 647], 'MÚNICH': [177, 757], 'ANKARA': [576, 962], 'ESTAMBUL': [503, 935], 'TEHERÁN': [922, 1067], 'EL CAIRO': [544, 1210] };
function mapEast(t, o = {}) {
  const P = (lon, lat) => `${n(110 + (lon - 8) * 18.7)},${n(1260 - (lat - 28) * 25)}`;
  const poly = (pts) => 'M' + pts.map(([a, b]) => P(a, b)).join(' L') + ' Z';
  const sea = '#9fb8bc', land = '#d2bf8e', edge = '#7a6a4e';
  let s = `<rect x="110" y="380" width="860" height="1060" rx="10" fill="${land}" stroke="${INK}" stroke-width="8"/>`;
  const seas = [
    [[8, 44], [10, 44.2], [12.5, 42], [15.5, 40.2], [18.5, 40.2], [16, 41.8], [13.5, 43.6], [12.4, 45.6], [13.8, 45.6], [17, 43.2], [19.5, 41.8], [20, 39.6], [22.4, 36.8], [24, 38.4], [23, 40.4], [26.2, 40.8], [26.4, 39], [27.2, 37], [29, 36.6], [32, 36.2], [36, 36.6], [35.4, 33], [34.2, 31.2], [32, 31.1], [30, 31.4], [25, 31.8], [20, 30.6], [15, 32.6], [11, 33.6], [10, 37], [8, 37.4]],
    [[28, 41.3], [28.5, 43.5], [29.6, 45.2], [31, 46.6], [33.4, 46], [33.6, 44.4], [36.5, 45.3], [39.6, 47], [38, 44.6], [41.6, 41.5], [37, 41.1], [33, 42], [30, 41.2]],
    [[47, 46], [50, 47], [53, 46.6], [53, 42], [54, 40], [53.6, 37], [50.6, 36.8], [49, 38.4], [49.6, 40.4], [48, 42], [47.4, 44]],
    [[32.4, 29.9], [34.6, 28], [35.6, 24], [37, 20.8], [38.6, 20.8], [36.2, 24.2], [34.9, 28.6], [33, 30]],
    [[47.8, 30], [50.2, 29.2], [51.6, 27.6], [54, 24.6], [54, 20.8], [56, 20.8], [56, 26.6], [52, 27.4], [49, 28.6]],
    [[8, 53.6], [8.8, 55], [8.2, 57], [10.6, 57.8], [12.4, 56], [10.8, 54.6], [14, 54], [19, 54.6], [21.2, 55.6], [21, 57.2], [23.4, 59.4], [30, 60], [23, 60.4], [21, 61.6], [17.4, 61.4], [19, 59.4], [16.4, 56.4], [12.6, 56.2], [11, 58], [8, 58.6]],
  ];
  for (const p of seas) s += `<path d="${poly(p)}" fill="${sea}" stroke="${edge}" stroke-width="5" stroke-linejoin="round"/>`;
  for (const [txt, lon, lat] of [['ALEMANIA', 11, 51], ['TURQUÍA', 34, 39], ['IRÁN', 52, 33], ['EGIPTO', 29, 27]])
    s += `<text x="${P(lon, lat).split(',')[0]}" y="${P(lon, lat).split(',')[1]}" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="26" fill="#7a6a4e" letter-spacing="4">${txt}</text>`;
  for (const [nm, [px, py]] of Object.entries(MAPE)) {
    if (o.only && !o.only.includes(nm)) continue;
    s += `<circle cx="${px}" cy="${py}" r="11" fill="#3a2f25"/><text x="${px + (px > 800 ? -18 : 18)}" y="${py - 16}" text-anchor="${px > 800 ? 'end' : 'start'}" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="32" fill="#2a2420">${nm}</text>`;
  }
  for (const [nm, t0] of o.ping || []) {
    if (t < t0) continue;
    const [px, py] = MAPE[nm], u = ((t - t0) % 1.2) / 1.2;
    s += `<circle cx="${px}" cy="${py}" r="${n(14 + 70 * u)}" fill="none" stroke="#2a2420" stroke-width="${n(7 * (1 - u))}" opacity="${n(1 - u)}"/>`;
  }
  for (const [a, b, t0, t1, col] of o.arrows || []) {
    const [p, q] = [MAPE[a], MAPE[b]], u = clamp((t - t0) / Math.max(0.05, t1 - t0));
    if (u <= 0) continue;
    const mx = (p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.25, my = (p[1] + q[1]) / 2 - (q[0] - p[0]) * 0.25, L = Math.hypot(q[0] - p[0], q[1] - p[1]) * 1.15, c = col || '#1c1c1e';
    s += `<path d="M${p[0]},${p[1]} Q${n(mx)},${n(my)} ${q[0]},${q[1]}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${n(L * u)} ${n(L)}"/>`;
    if (u >= 1) { const ang = Math.atan2(q[1] - my, q[0] - mx); s += `<path d="M${q[0]},${q[1]} l${n(-34 * Math.cos(ang - 0.45))},${n(-34 * Math.sin(ang - 0.45))} M${q[0]},${q[1]} l${n(-34 * Math.cos(ang + 0.45))},${n(-34 * Math.sin(ang + 0.45))}" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`; }
  }
  return s;
}
// buildingSketch(x, y, sc, label, k) blueprint-style drawing of a small hotel, drawn in as k goes 0..1, (x, y) = base centre
function buildingSketch(x, y, sc = 1, label = 'HOTEL', k = 1) {
  const L = 4200, u = clamp(k), ln = '#2a4a6a';
  let d = 'M-260,0 L260,0 L260,-560 L-260,-560 Z M-300,-560 L0,-700 L300,-560 M-50,0 L-50,-130 L50,-130 L50,0 ';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) d += `M${-210 + c * 116},${-220 - r * 120} h70 v70 h-70 Z `;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="${d}" fill="none" stroke="${ln}" stroke-width="7" stroke-linejoin="round" stroke-dasharray="${n(L * u)} ${L}"/>`;
  s += `<rect x="-130" y="-640" width="260" height="56" fill="none" stroke="${ln}" stroke-width="5" opacity="${n(u)}"/><text x="0" y="-600" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="40" fill="${ln}" opacity="${n(u)}">${label}</text>`;
  return s + `</g>`;
}
// ---- Added 2026-12-01 (bumblebee flight myth) ----
// bumbleBee(x, y, sc, t, o) chubby cartoon bumblebee, (x, y) = body centre, faces right (~420*sc wide).
// o: {mood:'happy'|'worried'|'smug'|'dizzy'|'surprised', wing:'blur'|'stiff'|'sweep', flip, hover (0..1, default 1)}
function bumbleBee(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const hv = o.hover === undefined ? 1 : o.hover, yy = y + hv * 14 * Math.sin(t * 5.5), mood = o.mood || 'happy', wm = o.wing || 'blur';
  let s = `<g transform="translate(${n(x)} ${n(yy)}) scale(${n(o.flip ? -sc : sc)} ${n(sc)})">`;
  // back wing
  const wing = (ax, ay, ang, op, big) => `<ellipse cx="${n(ax - 40 * big)}" cy="${n(ay - 80 * big)}" rx="${n(50 * big)}" ry="${n(92 * big)}" transform="rotate(${n(ang)} ${n(ax)} ${n(ay)})" fill="#dff3ff" fill-opacity="${n(0.75 * op)}" stroke="${INK}" stroke-opacity="${n(op)}" stroke-width="7"/>`;
  const wings = (front) => {
    const ax = front ? 10 : -20, ay = -92, big = front ? 1 : 0.9;
    if (wm === 'stiff') return wing(ax, ay, front ? 12 : -4, 1, big);
    if (wm === 'sweep') { const a = 38 * Math.sin(t * 7 + (front ? 0 : 0.5)), tw = 1 - 0.35 * Math.abs(Math.cos(t * 7)); return `<g transform="translate(${n(ax)} ${n(ay)}) scale(${n(tw)} 1) translate(${n(-ax)} ${n(-ay)})">${wing(ax, ay, a, 1, big)}</g>`; }
    let w = ''; for (let i = 0; i < 4; i++) w += wing(ax, ay, -30 + i * 22 + 8 * Math.sin(t * 60 + i), i === 1 ? 0.9 : 0.35, big);
    return w;
  };
  s += wings(false);
  // legs
  for (let i = 0; i < 3; i++) { const lx = -70 + i * 55; s += `<path d="M${lx},90 q${-8 + 4 * Math.sin(t * 6 + i)},40 ${-20 + i * 6},52" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/>`; }
  // stinger
  s += `<path d="M-185,10 L-235,22 L-182,40 Z" fill="#3a2f2a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  // body with stripes
  const id = uid('bee');
  s += `<defs><clipPath id="${id}"><ellipse cx="-30" cy="18" rx="160" ry="112"/></clipPath></defs>`;
  s += celShape({ cx: -30, cy: 18, rx: 160, ry: 112 }, '#ffc928', { sw: 9 });
  s += `<g clip-path="url(#${id})"><rect x="-120" y="-100" width="46" height="240" fill="#2a2320" transform="rotate(8 -97 18)"/><rect x="-30" y="-100" width="48" height="240" fill="#2a2320" transform="rotate(6 -6 18)"/><rect x="62" y="-100" width="40" height="240" fill="#2a2320" transform="rotate(4 82 18)"/>`;
  s += `<ellipse cx="-50" cy="-40" rx="70" ry="28" fill="#fff" opacity="0.25"/></g><ellipse cx="-30" cy="18" rx="160" ry="112" fill="none" stroke="${INK}" stroke-width="9"/>`;
  // fuzz on top
  for (let i = 0; i < 7; i++) s += `<path d="M${-140 + i * 36},${-78 - 10 * Math.sin(i)} q6,-14 12,0" stroke="${INK}" stroke-width="5" fill="none"/>`;
  // head
  s += celShape({ cx: 135, cy: -6, r: 82 }, '#2a2320', { sw: 9, shade: 'rgba(0,0,0,0.25)' });
  // antennae
  const aw = 6 * Math.sin(t * 4);
  s += `<path d="M120,-80 Q110,-150 ${n(80 + aw)},-175 M160,-76 Q190,-150 ${n(215 + aw)},-165" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="${n(80 + aw)}" cy="-175" r="14" fill="#2a2320"/><circle cx="${n(215 + aw)}" cy="-165" r="14" fill="#2a2320"/>`;
  // face
  const ey = mood === 'dizzy' ? 0 : 1, er = mood === 'surprised' ? 30 : 26;
  [[118, -22], [170, -24]].forEach(([ex, eyy], i) => {
    s += `<circle cx="${ex}" cy="${eyy}" r="${er}" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    if (mood === 'dizzy') s += `<path d="M${ex - 12},${eyy} a12,12 0 1,1 12,12 a6,6 0 1,1 -6,-6" stroke="${INK}" stroke-width="5" fill="none"/>`;
    else s += `<circle cx="${ex + 7}" cy="${eyy + 3}" r="${mood === 'surprised' ? 10 : 13}" fill="${INK}"/><circle cx="${ex + 11}" cy="${eyy - 2}" r="4" fill="#fff"/>`;
    if (mood === 'worried') s += `<path d="M${ex - 22},${eyy - 34 + (i ? -8 : 0)} L${ex + 18},${eyy - 34 + (i ? 0 : -8)}" stroke="#ffc928" stroke-width="7" stroke-linecap="round"/>`;
    if (mood === 'smug') s += `<path d="M${ex - 26},${eyy - 8} L${ex + 26},${eyy - 8}" stroke="#2a2320" stroke-width="16"/>`;
  });
  s += `<circle cx="104" cy="22" r="13" fill="#ff8aa0" opacity="0.8"/><circle cx="196" cy="20" r="13" fill="#ff8aa0" opacity="0.8"/>`;
  const m = { happy: 'M128,30 Q150,52 172,30', smug: 'M130,36 Q156,46 176,28', worried: 'M130,44 Q150,30 172,44', dizzy: 'M128,40 q11,-10 22,0 q11,10 22,0', surprised: '' }[mood] || 'M128,30 Q150,52 172,30';
  s += m ? `<path d="${m}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>` : `<ellipse cx="150" cy="40" rx="12" ry="16" fill="#fff"/>`;
  s += wings(true);
  return s + `</g>`;
}
// propPlane(x, y, sc, t, o) small cartoon propeller plane side view, faces right, (x, y) = fuselage centre (~620*sc wide).
// o: {col, stiff: draws a dashed 'STIFF' highlight around the wing}
function propPlane(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const col = o.col || '#e8413a';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)}) rotate(${n(2 * Math.sin(t * 2))})">`;
  s += celShape({ d: 'M-300,-40 L-330,-150 L-250,-150 L-200,-50 Z', size: 50 }, mixHex(col, '#000000', 0.15), { sw: 8 });
  s += celShape({ d: 'M-310,-30 Q-280,-75 -100,-80 L200,-75 Q300,-60 300,0 Q300,55 200,65 L-100,60 Q-280,50 -310,-30 Z', size: 70 }, col, { sw: 9 });
  for (let i = 0; i < 3; i++) s += `<circle cx="${-40 + i * 80}" cy="-20" r="24" fill="#bfe6ff" stroke="${INK}" stroke-width="6"/>`;
  s += `<path d="M300,-40 Q340,0 300,40" fill="#cfd6df" stroke="${INK}" stroke-width="7"/>`;
  const pr = 70 * Math.abs(Math.cos(t * 30));
  s += `<ellipse cx="345" cy="0" rx="10" ry="${n(Math.max(12, pr))}" fill="#3a3f47" stroke="${INK}" stroke-width="5"/><ellipse cx="345" cy="0" rx="8" ry="90" fill="#9aa3ad" opacity="0.25"/>`;
  s += celShape({ d: 'M-90,20 L120,20 L60,120 L-150,120 Z', size: 50 }, '#fbfbf7', { sw: 8 });
  if (o.stiff) s += `<path d="M-110,0 L150,0 L80,145 L-180,145 Z" fill="none" stroke="#ffd23f" stroke-width="8" stroke-dasharray="20 14"/>`;
  return s + `</g>`;
}
// vortexSwirl(x, y, sc, t, col) mini tornado / leading-edge vortex: spinning spiral (~260*sc wide)
function vortexSwirl(x, y, sc = 1, t = 0, col = '#8fd3ff') {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (let j = 0; j < 3; j++) {
    let d = '';
    for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * 9 + t * 7 + j * 2.1, r = 20 + u * 120; d += (i ? 'L' : 'M') + n(Math.cos(a) * r) + ',' + n(Math.sin(a) * r * 0.55); }
    s += `<path d="${d}" stroke="${INK}" stroke-width="${12 - j * 2}" fill="none" stroke-linecap="round" opacity="0.9"/><path d="${d}" stroke="${col}" stroke-width="${7 - j * 2}" fill="none" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
// flower(x, y, sc, t, col) daisy on a stem, (x, y) = ground point, head ~ y-330*sc
function flower(x, y, sc = 1, t = 0, col = '#ff8ac0') {
  if (sc <= 0.01) return '';
  const sw = 6 * Math.sin(t * 2 + x);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M0,0 Q${n(-20 + sw)},-170 ${n(sw)},-330" stroke="#3f8f3a" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-6,-120 q-70,-40 -90,10 q60,20 90,-10 Z" fill="#6cc46a" stroke="${INK}" stroke-width="6"/>`;
  s += `<g transform="translate(${n(sw)} -330) rotate(${n(sw * 2)})">`;
  for (let i = 0; i < 8; i++) s += `<ellipse cx="0" cy="-58" rx="30" ry="52" transform="rotate(${i * 45})" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
  s += celShape({ cx: 0, cy: 0, r: 40 }, '#ffd23f', { sw: 7 }) + `</g></g>`;
  return s;
}
// chalkboard(x, y, sc, lines, cross) green board with chalk lines (array of strings), (x, y) = centre (~700*sc wide);
// cross 0..1 draws a big red X over it.
function chalkboard(x, y, sc = 1, lines = [], cross = 0) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">` + celShape({ x: -360, y: -230, w: 720, h: 460, rx: 14 }, '#a8743e', { sw: 9 });
  s += `<rect x="-330" y="-200" width="660" height="400" rx="8" fill="#2f5b46" stroke="${INK}" stroke-width="6"/>`;
  lines.forEach((l, i) => { s += `<text x="-300" y="${-130 + i * 78}" font-family="Poppins" font-weight="700" font-size="54" fill="#f4f1e6" opacity="0.92">${l}</text>`; });
  if (cross > 0) {
    const c = clamp(cross * 2), c2 = clamp(cross * 2 - 1);
    s += `<path d="M-290,-170 L${n(-290 + 580 * c)},${n(-170 + 340 * c)}" stroke="#e8413a" stroke-width="30" stroke-linecap="round"/>`;
    if (c2 > 0) s += `<path d="M290,-170 L${n(290 - 580 * c2)},${n(-170 + 340 * c2)}" stroke="#e8413a" stroke-width="30" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
// robotWing(x, y, sc, t, o) giant robot arm flapping a wing inside a tank of oil, (x, y) = tank floor centre (~600*sc wide, ~760*sc tall).
// o: {swirl: 0..1 shows a vortex over the wing}
function robotWing(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-300" y="-560" width="600" height="560" rx="20" fill="#f2c76b" fill-opacity="0.55" stroke="${INK}" stroke-width="10"/>`;
  s += `<path d="M-300,-500 Q0,${n(-520 + 8 * Math.sin(t * 3))} 300,-500" stroke="#c99a3a" stroke-width="8" fill="none"/>`;
  // arm from above
  s += celShape({ x: -60, y: -760, w: 120, h: 90, rx: 14 }, '#9aa3ad', { sw: 8 });
  const a = 40 * Math.sin(t * 3.2), rad = a * D2R, jx = Math.sin(rad) * 230, jy = -670 + Math.cos(rad) * 230;
  s += `<path d="M0,-680 L${n(jx)},${n(jy)}" stroke="${INK}" stroke-width="44" stroke-linecap="round"/><path d="M0,-680 L${n(jx)},${n(jy)}" stroke="#cfd6df" stroke-width="30" stroke-linecap="round"/>`;
  s += `<circle cx="0" cy="-680" r="26" fill="#3a3f47" stroke="${INK}" stroke-width="6"/><circle cx="${n(jx)}" cy="${n(jy)}" r="22" fill="#3a3f47" stroke="${INK}" stroke-width="6"/>`;
  const tw = 1 - 0.5 * Math.abs(Math.cos(t * 3.2));
  s += `<g transform="translate(${n(jx)} ${n(jy)}) rotate(${n(-a * 0.6)}) scale(${n(tw)} 1)"><ellipse cx="0" cy="130" rx="70" ry="140" fill="#dff3ff" fill-opacity="0.85" stroke="${INK}" stroke-width="9"/><path d="M0,20 L0,250 M0,120 L-40,200 M0,120 L40,200" stroke="#9bc7e0" stroke-width="6"/></g>`;
  if (o.swirl) s += `<g opacity="${n(clamp(o.swirl))}">` + vortexSwirl(jx + 110, jy + 60, 1.0, t, '#ffd23f') + `</g>`;
  // bubbles
  for (let i = 0; i < 6; i++) { const ph = (t * 0.4 + i / 6) % 1; s += `<circle cx="${-240 + i * 90}" cy="${n(-20 - ph * 460)}" r="${8 + (i % 3) * 4}" fill="none" stroke="#fff" stroke-width="4" opacity="${n(1 - ph)}"/>`; }
  s += `<rect x="-300" y="-560" width="600" height="560" rx="20" fill="none" stroke="${INK}" stroke-width="10"/><path d="M-260,-520 L-260,-60" stroke="#fff" stroke-width="12" opacity="0.4" stroke-linecap="round"/>`;
  return s + `</g>`;
}

// ---- 2026-12-02 Historias Club #6 (D. B. Cooper): plane cabin, stormy sky, riverbank, 727, bomb case, parachute...
// BG "cabin": 1970s airliner cabin seen down the aisle toward the rear door (vanishing point 540, 860). Ceiling light strip
// at y ~380 (BG_LIGHT.cabin). The rear door sits at (540, 1040) bottom centre, 140 wide: aftDoor() draws it opening.
BG4.cabin = (t) => {
  const VX = 540, VY = 860;
  let s = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2900" fill="#6c7784"/>`;
  s += `<path d="M${BGX0},-600 L${BGX1},-600 L700,700 L380,700 Z" fill="#8a949f"/>`;   // ceiling
  s += `<path d="M${BGX0},2300 L${BGX1},2300 L700,1040 L380,1040 Z" fill="#3b4866"/><path d="M-150,2300 L1230,2300 L585,1040 L495,1040 Z" fill="#53607f"/>`;   // carpet + aisle
  s += `<path d="M${BGX0},180 L380,720 L380,700 L${BGX0},-80 Z M${BGX1},180 L700,720 L700,700 L${BGX1},-80 Z" fill="#a7afb8" stroke="${INK}" stroke-width="6"/>`;   // bin edges
  s += `<path d="M${BGX0},-80 L380,700 L${VX - 70},700 L${VX - 70},-600 L${BGX0},-600 Z M${BGX1},-80 L700,700 L${VX + 70},700 L${VX + 70},-600 L${BGX1},-600 Z" fill="#7d8792" opacity="0.6"/>`;
  s += `<path d="M${VX - 40},-600 L${VX - 12},700 L${VX + 12},700 L${VX + 40},-600 Z" fill="#fff4d6" opacity="0.55"/>`;   // light strip
  s += `<rect x="380" y="700" width="320" height="340" fill="#59636f" stroke="${INK}" stroke-width="6"/><rect x="470" y="760" width="140" height="280" fill="#48515c" stroke="${INK}" stroke-width="5"/>` +
    `<rect x="505" y="790" width="70" height="44" rx="10" fill="#1a2540" stroke="${INK}" stroke-width="4"/><rect x="488" y="726" width="104" height="26" rx="4" fill="#2a2e36"/><text x="540" y="746" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="18" fill="#9fe0a8">SALIDA</text>`;
  for (const side of [-1, 1]) {   // windows on the side walls
    for (let d = 6; d >= 1.15; d -= 0.55) {
      const f = 1 / d, cx = VX + side * 640 * f, cy = VY - 250 * f, w = 70 * f, h = 105 * f;
      s += `<rect x="${n(cx - w / 2)}" y="${n(cy - h / 2)}" width="${n(w)}" height="${n(h)}" rx="${n(28 * f)}" fill="#1a2540" stroke="${INK}" stroke-width="${n(Math.max(2, 7 * f))}"/>`;
      s += `<path d="M${n(cx - w * 0.2)},${n(cy - h * 0.3)} l${n(-6 * f)},${n(30 * f)} M${n(cx + w * 0.15)},${n(cy - h * 0.1)} l${n(-6 * f)},${n(30 * f)}" stroke="#9fc3ff" stroke-opacity="0.5" stroke-width="${n(Math.max(1, 4 * f))}"/>`;
    }
  }
  for (let d = 8; d >= 1.55; d -= 0.7) {   // seat rows facing the camera, far to near
    const f = 1 / d, fy = VY + 620 * f, hh = 430 * f;
    for (const [a, b] of [[-560, -95], [95, 560]]) {
      const x0 = VX + a * f, x1 = VX + b * f, sw = Math.max(2, 7 * f);
      s += `<rect x="${n(x0)}" y="${n(fy - hh)}" width="${n(x1 - x0)}" height="${n(hh * 0.78)}" rx="${n(26 * f)}" fill="#46658a" stroke="${INK}" stroke-width="${n(sw)}"/>`;
      for (let k = 0; k < 3; k++) { const sx = x0 + (x1 - x0) * (k + 0.5) / 3; s += `<rect x="${n(sx - 50 * f)}" y="${n(fy - hh + 10 * f)}" width="${n(100 * f)}" height="${n(70 * f)}" rx="${n(10 * f)}" fill="#e6dfcc" stroke="${INK}" stroke-width="${n(sw * 0.7)}"/>`; }
      s += `<rect x="${n(x0 - 6 * f)}" y="${n(fy - hh * 0.3)}" width="${n(x1 - x0 + 12 * f)}" height="${n(hh * 0.3)}" rx="${n(16 * f)}" fill="#3a5576" stroke="${INK}" stroke-width="${n(sw)}"/>`;
    }
  }
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [1, s]];
};
BG_LIGHT.cabin = [540, 380];
// aftDoor(open, t) the cabin's rear door (bg "cabin") opening onto the night: dark gap, rain blowing in, cold light
function aftDoor(open = 1, t = 0) {
  const w = 140 * open;
  let s = `<rect x="${n(470 + 140 - w)}" y="760" width="${n(w)}" height="280" fill="#05070f"/>`;
  for (let i = 0; i < 7; i++) { const ph = (t * 2.3 + i / 7) % 1; s += `<path d="M${n(480 + 140 - w + (i * 37) % Math.max(1, w))},${n(770 + ph * 260)} l-10,24" stroke="#9fc3ff" stroke-width="3" opacity="${n(0.7 * open)}"/>`; }
  return s + `<rect x="${n(470 + 140 - w - 30)}" y="760" width="30" height="280" fill="#48515c" stroke="${INK}" stroke-width="5" opacity="${n(Math.min(1, open * 3))}"/>`;
}
// BG "stormSky": night storm, layered cloud banks, dark forest at the bottom (y > 1700). Pair with rainStreaks + strike()
BG4.stormSky = (t) => {
  const r = rng(305);
  let far = '', mid = '', trees = '';
  for (let x = BGX0; x < BGX1; x += 190) far += `<circle cx="${n(x + r() * 80)}" cy="${n(420 + r() * 160)}" r="${n(150 + r() * 90)}" fill="#26344d"/>`;
  for (let x = BGX0; x < BGX1; x += 240) mid += `<circle cx="${n(x + r() * 90)}" cy="${n(1180 + r() * 180)}" r="${n(170 + r() * 90)}" fill="#2e3e59" stroke="${INK}" stroke-opacity="0.35" stroke-width="6"/>`;
  for (let x = BGX0; x < BGX1; x += 95) trees += pineTree(x + r() * 40, 1980 - r() * 60, 0.75 + r() * 0.35, '#141e26', '#10161c');
  return [[0, `<rect width="${W}" height="${H}" fill="#1a2438"/><rect y="1300" width="${W}" height="700" fill="#1f2b40"/>`], [0.2, far], [0.45, mid], [0.8, trees]];
};
// BG "riverBank": grey overcast day on a sandy river bank (the one daylight contrast shot). Sand from y ~1250.
BG4.riverBank = (t) => {
  const r = rng(1980);
  let sky = `<rect width="${W}" height="${H}" fill="#a9b6c0"/>` + glowRings(760, 300, 300, '#eef2f4', 3, 0.12);
  let far = '';
  for (let x = BGX0; x < BGX1; x += 120) far += pineTree(x + r() * 50, 960 - r() * 30, 0.42 + r() * 0.2, '#5d7466', '#4a5a50');
  let water = `<rect x="${BGX0}" y="940" width="${BGX1 - BGX0}" height="340" fill="#7d97a6"/>`;
  for (let i = 0; i < 14; i++) { const x = ((i * 310 + t * 40) % 2900) - 900; water += `<path d="M${n(x)},${n(990 + (i % 5) * 55)} h${n(120 + (i % 3) * 60)}" stroke="#dfe8ee" stroke-opacity="0.55" stroke-width="6" stroke-linecap="round"/>`; }
  let sand = `<path d="M${BGX0},1280 Q200,1230 540,1262 T${BGX1},1250 L${BGX1},2300 L${BGX0},2300 Z" fill="#c9b48a" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 26; i++) { const x = BGX0 + r() * (BGX1 - BGX0), y = 1330 + r() * 520; sand += `<path d="M${n(x)},${n(y)} q30,-10 60,0" stroke="#a8946c" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  sand += `<path d="M-60,1420 L330,1380 L338,1412 L-50,1456 Z" fill="#8a6f52" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;   // driftwood
  return [[0, sky], [0.3, far], [0.6, water], [1, sand]];
};
// jet727(x, y, sc, t, o) side view of a 1970s three-engine jet with a T-tail, nose to the right ((x, y) = fuselage centre,
// ~1050*sc long). o: {stair: 0..1 lowers the rear airstair under the tail, vane: 1 shows the red locking vane at its hinge,
// lit: window glow (default 1), flip: nose left, gear: 1 wheels down, jolt: tail kick 0..1, man: tiny figure on the stair}
function jet727(x, y, sc = 1, t = 0, o = {}) {
  const lit = o.lit === undefined ? 1 : o.lit, st = o.stair || 0, jo = o.jolt || 0;
  const top = '#e6e4de', low = '#b9bdc6', str = '#3a5a8a';
  let s = `<g transform="translate(${n(x)} ${n(y + 6 * Math.sin(t * 1.4))}) scale(${n(o.flip ? -sc : sc)} ${n(sc)}) rotate(${n(0.8 * Math.sin(t * 0.9) - 4 * jo)})">`;
  // far wing + far engine
  s += `<path d="M70,-10 L-40,-14 L-210,-90 L-160,-92 Z" fill="#9aa0aa" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  // T-tail fin + stabiliser
  s += `<path d="M-330,-60 L-470,-330 L-540,-330 L-520,-40 Z" fill="${top}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-560,-338 L-430,-338 L-440,-316 L-590,-312 Z" fill="${low}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-500,-250 L-455,-250 M-505,-210 L-440,-210" stroke="${str}" stroke-width="10"/>`;
  // rear airstair (hinge under the fuselage at -360, 50), drops toward the tail
  s += `<g transform="translate(-360 48) rotate(${n(-38 * st)})"><rect x="-175" y="-4" width="175" height="20" fill="#7d838e" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 1; i < 6; i++) s += `<path d="M${-i * 29},-4 l0,20" stroke="${INK}" stroke-width="3"/>`;
  if (o.man) s += `<g transform="translate(-150 -8)"><circle cx="0" cy="-58" r="13" fill="#0d0f16"/><path d="M-12,-44 L12,-44 L14,-6 L-14,-6 Z M-10,-6 l-4,24 M10,-6 l4,24" fill="#0d0f16" stroke="#0d0f16" stroke-width="7"/></g>`;
  s += `</g>`;
  if (o.vane) s += glowRings(-352, 66, 60, '#d7263d', 3, 0.3) + `<path d="M-366,50 L-338,50 L-332,96 L-360,96 Z" fill="#d7263d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  // fuselage
  s += `<path d="M-540,-30 Q-470,-72 -380,-72 L380,-72 Q470,-70 505,-12 Q492,42 420,56 L-380,56 Q-470,52 -540,8 Z" fill="${top}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  s += `<path d="M-520,6 L420,6 Q480,4 500,-2 Q490,42 420,56 L-380,56 Q-470,52 -520,6 Z" fill="${low}"/><path d="M-500,-6 L470,-6" stroke="${str}" stroke-width="12"/>`;
  // engines on the rear fuselage + centre intake
  s += `<path d="M-330,-82 Q-330,-108 -300,-108 L-410,-108 Q-440,-104 -440,-82 Q-440,-58 -410,-56 L-300,-56 Q-330,-58 -330,-82 Z" fill="#cfd2d8" stroke="${INK}" stroke-width="7"/><ellipse cx="-312" cy="-82" rx="10" ry="24" fill="#2a2e36"/>`;
  s += `<path d="M-340,-72 Q-330,-118 -380,-122 L-440,-118" fill="none" stroke="${INK}" stroke-width="7"/>`;
  // windows
  for (let wx = -290; wx < 330; wx += 34) s += `<rect x="${wx}" y="-38" width="16" height="22" rx="7" fill="${lit ? '#ffd27a' : '#2a3550'}" stroke="${INK}" stroke-width="3"/>`;
  if (lit) s += `<rect x="-300" y="-50" width="640" height="46" fill="#ffd27a" opacity="0.12"/>`;
  s += `<path d="M410,-48 L448,-48 L470,-22 L420,-22 Z" fill="#1a2540" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  // near wing
  s += `<path d="M110,20 L-60,20 L-250,110 L-190,114 Z" fill="#cfd2d8" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  if (o.gear) s += `<path d="M-40,50 l0,46 M380,50 l0,40" stroke="${INK}" stroke-width="10"/><circle cx="-40" cy="104" r="16" fill="#1c1d24" stroke="${INK}" stroke-width="5"/><circle cx="380" cy="96" r="13" fill="#1c1d24" stroke="${INK}" stroke-width="5"/>`;
  const blink = (t * 1.2) % 1 < 0.12;
  if (blink) s += glowRings(-540, -338, 40, '#ffffff', 3, 0.35) + `<circle cx="-540" cy="-338" r="7" fill="#fff"/>`;
  s += `<circle cx="-200" cy="110" r="7" fill="#7dffa0"/>`;
  return s + `</g>`;
}
// bombCase(x, y, sc, o) open attaché case seen from above, (x, y) = bottom centre (~420*sc wide). Inside: a battery, wires and
// two rows of four RED cylinders (the story's red clue). o: {open: 0..1 lid}
function bombCase(x, y, sc = 1, o = {}) {
  const op = o.open === undefined ? 1 : o.open;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="${-200}" y="${n(-170 - 250 * op)}" width="400" height="${n(250 * op + 10)}" rx="14" fill="#4a3a2e" stroke="${INK}" stroke-width="8"/><rect x="-180" y="${n(-155 - 250 * op)}" width="360" height="${n(Math.max(0, 250 * op - 20))}" rx="8" fill="#6a5240"/>`;
  s += `<rect x="-210" y="-175" width="420" height="180" rx="16" fill="#3a2c22" stroke="${INK}" stroke-width="8"/><rect x="-190" y="-158" width="380" height="146" rx="8" fill="#5a4636"/>`;
  for (let r2 = 0; r2 < 2; r2++) for (let i = 0; i < 4; i++) {
    const cx = -168 + i * 40, cy = -150 + r2 * 70;
    s += `<rect x="${cx}" y="${cy}" width="32" height="62" rx="12" fill="#d7263d" stroke="${INK}" stroke-width="5"/><path d="M${cx + 8},${cy + 8} l0,44" stroke="#fff" stroke-opacity="0.35" stroke-width="5" stroke-linecap="round"/>`;
  }
  s += `<rect x="20" y="-140" width="150" height="110" rx="8" fill="#2a2e36" stroke="${INK}" stroke-width="6"/><rect x="40" y="-152" width="26" height="14" fill="#c9a24a" stroke="${INK}" stroke-width="4"/><text x="95" y="-70" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="40" fill="#9aa0aa">+</text>`;
  s += `<path d="M53,-150 Q20,-200 -40,-152 M150,-140 Q120,-210 -120,-152 M100,-30 Q40,10 -60,-24" fill="none" stroke="#e0b23a" stroke-width="6"/><path d="M130,-30 Q60,30 -140,-24" fill="none" stroke="#4a86c8" stroke-width="6"/>`;
  if (op < 1) s += `<rect x="-210" y="-175" width="420" height="${n(180 * (1 - op))}" rx="16" fill="#4a3a2e" stroke="${INK}" stroke-width="8"/>`;
  s += `<rect x="-40" y="-8" width="80" height="20" rx="8" fill="#c9a24a" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
// parachute(x, y, sc, t, o) canopy (x, y) = canopy centre, lines down to a small dark figure ~330*sc below.
// o: {col, man: 1 (default), op: opacity, open: 0..1 inflation, pack: 1 -> a packed chute (backpack) instead, sway}
function parachute(x, y, sc = 1, t = 0, o = {}) {
  const col = o.col || '#d9d2bd', dk = mixHex(col, '#000000', 0.25), op = o.op === undefined ? 1 : o.op;
  if (o.pack) return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-90" y="-130" width="180" height="230" rx="30" fill="${col}" stroke="${INK}" stroke-width="8"/>` +
    `<rect x="-70" y="-110" width="140" height="80" rx="14" fill="${dk}" stroke="${INK}" stroke-width="5"/><path d="M-60,30 L60,30 M-60,60 L60,60" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-70" r="12" fill="#c9a24a" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M-90,-90 Q-130,-20 -96,80 M90,-90 Q130,-20 96,80" fill="none" stroke="#4a4a40" stroke-width="12"/></g>`;
  const w = 0.35 + 0.65 * (o.open === undefined ? 1 : o.open), sw = o.sway === undefined ? 6 : o.sway;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)}) rotate(${n(sw * Math.sin(t * 1.3))})" opacity="${n(op)}">`;
  for (const lx of [-210, -105, 0, 105, 210]) s += `<path d="M${n(lx * w)},8 L0,300" stroke="#c9c2ad" stroke-width="3"/>`;
  s += `<path d="M${n(-230 * w)},0 Q${n(-230 * w)},-180 0,-185 Q${n(230 * w)},-180 ${n(230 * w)},0 Q${n(172 * w)},-24 ${n(115 * w)},6 Q${n(57 * w)},-24 0,8 Q${n(-57 * w)},-24 ${n(-115 * w)},6 Q${n(-172 * w)},-24 ${n(-230 * w)},0 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M${n(-115 * w)},6 Q${n(-120 * w)},-120 0,-185 M${n(115 * w)},6 Q${n(120 * w)},-120 0,-185" fill="none" stroke="${dk}" stroke-width="5"/>`;
  if (o.man !== 0) s += `<circle cx="0" cy="290" r="16" fill="#0d0f16"/><path d="M-14,306 L14,306 L16,350 L-16,350 Z M-12,350 l-8,36 M12,350 l8,36 M-14,312 l-20,-24 M14,312 l20,-24" fill="#0d0f16" stroke="#0d0f16" stroke-width="8" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// clipTie(x, y, sc, ang) black clip-on tie with a gold tie clip (mother-of-pearl dot), (x, y) = centre
function clipTie(x, y, sc = 1, ang = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><path d="M-30,-250 L30,-250 L24,-195 L-24,-195 Z" fill="#1c1d24" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<path d="M-22,-195 L22,-195 L62,170 L0,240 L-62,170 Z" fill="#16161c" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-6,-180 L-30,160" stroke="#fff" stroke-opacity="0.15" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M-18,-262 L-60,-300 M18,-262 L60,-300" stroke="#9aa0aa" stroke-width="5" stroke-linecap="round"/>` +
    `<rect x="-88" y="-18" width="176" height="26" rx="8" fill="#d9b44a" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-5" r="17" fill="#efe9de" stroke="${INK}" stroke-width="5"/><circle cx="-5" cy="-10" r="6" fill="#fff" opacity="0.8"/></g>`;
}
// planeTicket(x, y, sc, ang, o) 1970s paper ticket, no airline logo. o: {name, route, pay, flight}
function planeTicket(x, y, sc = 1, ang = -4, o = {}) {
  const mono = 'font-family="DejaVu Sans Mono, monospace" font-weight="700"';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-300" y="-150" width="600" height="300" rx="12" fill="#efe7d2" stroke="${INK}" stroke-width="8"/>`;
  s += `<rect x="-300" y="-150" width="600" height="64" rx="12" fill="#3a5a8a" stroke="${INK}" stroke-width="8"/><text x="-270" y="-104" ${mono} font-size="34" fill="#f2efe6">PASAJE · ${o.flight || 'VUELO 305'}</text>`;
  s += `<path d="M150,-86 L150,150" stroke="#8a7a5a" stroke-width="4" stroke-dasharray="12 10"/>`;
  s += `<text x="-270" y="-34" ${mono} font-size="26" fill="#6a5a40">NOMBRE</text><text x="-270" y="10" ${mono} font-size="44" fill="#2a2420">${o.name || 'DAN COOPER'}</text>`;
  s += `<text x="-270" y="64" ${mono} font-size="28" fill="#2a2420">${o.route || 'PORTLAND → SEATTLE'}</text><text x="-270" y="116" ${mono} font-size="28" fill="#2a2420">${o.pay || 'PAGO: EFECTIVO'}</text>`;
  s += `<text x="225" y="-20" text-anchor="middle" ${mono} font-size="30" fill="#2a2420">ASIENTO</text><text x="225" y="50" text-anchor="middle" ${mono} font-size="64" fill="#2a2420">${o.seat || '18E'}</text>`;
  return s + `</g>`;
}
// moneyBag(x, y, sc, o) canvas money sack tied with a rope, (x, y) = bottom centre (~300*sc tall). o: {col, sym}
function moneyBag(x, y, sc = 1, o = {}) {
  const col = o.col || '#c9b48a', dk = mixHex(col, '#000000', 0.25);
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-60,-230 Q-160,-150 -150,-60 Q-140,0 0,0 Q140,0 150,-60 Q160,-150 60,-230 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M-60,-230 L-90,-290 L-30,-262 L0,-300 L30,-262 L90,-290 L60,-230 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-70,-236 Q0,-212 70,-236" fill="none" stroke="#6a4e2e" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M-110,-70 Q-100,-20 -40,-10" fill="none" stroke="${dk}" stroke-width="6"/><text x="0" y="-70" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="110" fill="${dk}">${o.sym || '$'}</text></g>`;
}
// notepad(x, y, sc, ang, lines, o) reporter's spiral notepad with typed lines. o: {strike: index crossed out, circle: index
// circled in red (the red clue), size}
function notepad(x, y, sc = 1, ang = -3, lines = [], o = {}) {
  const fs = o.size || 46;
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-260" y="-320" width="520" height="640" rx="10" fill="#f4eed8" stroke="${INK}" stroke-width="8"/>`;
  for (let ly = -200; ly < 300; ly += 70) s += `<path d="M-230,${ly} L230,${ly}" stroke="#9fb8d8" stroke-width="3"/>`;
  s += `<path d="M-180,-320 L-180,320" stroke="#e8a0a0" stroke-width="3"/>`;
  for (let i = 0; i < 9; i++) s += `<circle cx="${-220 + i * 55}" cy="-320" r="16" fill="none" stroke="#7d838e" stroke-width="7"/>`;
  lines.forEach((tx, i) => {
    const ly = -214 + i * 140;
    s += `<text x="-160" y="${ly}" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="${fs}" fill="#2a2420">${tx}</text>`;
    if (o.strike === i) s += `<path d="M-170,${ly - fs * 0.3} L${-150 + tx.length * fs * 0.62},${ly - fs * 0.36}" stroke="#2a2420" stroke-width="8" stroke-linecap="round"/>`;
    if (o.circle === i) s += `<ellipse cx="${-160 + (o.circleW || 2.6) * fs * 0.31}" cy="${ly - fs * 0.33}" rx="${(o.circleW || 2.6) * fs * 0.42}" ry="${fs * 0.75}" fill="none" stroke="#d7263d" stroke-width="8" transform="rotate(-4 -100 ${ly})"/>`;
  });
  return s + `</g>`;
}
// wantedPoster(x, y, sc, ang, o) FBI-style "SE BUSCA" poster with a pencil composite sketch (slick hair, dark glasses, tie).
// o: {name, sub, head}
function wantedPoster(x, y, sc = 1, ang = -2, o = {}) {
  const g = '#4a4640';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><rect x="-270" y="-370" width="540" height="740" fill="#e8dcc0" stroke="${INK}" stroke-width="8"/><rect x="-250" y="-350" width="500" height="700" fill="none" stroke="#8a7a5a" stroke-width="4"/>`;
  s += `<text x="0" y="-262" text-anchor="middle" font-family="DejaVu Serif, serif" font-weight="700" font-size="88" fill="#2a2420">${o.head || 'SE BUSCA'}</text>`;
  s += `<rect x="-170" y="-230" width="340" height="380" fill="#f2ead6" stroke="${g}" stroke-width="5"/>`;
  s += `<path d="M-80,-60 Q-86,-170 0,-172 Q86,-170 80,-60 Q76,10 0,22 Q-76,10 -80,-60 Z" fill="#e9dfc8" stroke="${g}" stroke-width="6"/>`;
  s += `<path d="M-82,-90 Q-84,-186 0,-184 Q82,-184 84,-100 Q60,-150 0,-148 Q-50,-146 -82,-90 Z" fill="${g}"/>`;
  s += `<path d="M-64,-86 L-12,-86 Q-14,-52 -38,-50 Q-62,-54 -64,-86 Z M12,-86 L64,-86 Q62,-52 38,-50 Q14,-54 12,-86 Z" fill="#1c1d24"/><path d="M-12,-82 L12,-82" stroke="#1c1d24" stroke-width="6"/>`;
  s += `<path d="M-4,-40 Q-12,-14 4,-12 M-26,-2 Q0,8 26,-2" fill="none" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M-40,22 L-40,52 M40,22 L40,52 M-150,150 Q-140,60 -40,52 L0,110 L40,52 Q140,60 150,150" fill="none" stroke="${g}" stroke-width="6"/><path d="M-12,56 L12,56 L16,140 L0,150 L-16,140 Z" fill="#2a2a33"/>`;
  for (let i = 0; i < 10; i++) s += `<path d="M${-150 + i * 30},${130 - (i % 3) * 8} l18,-30" stroke="${g}" stroke-opacity="0.35" stroke-width="3"/>`;
  s += `<text x="0" y="232" text-anchor="middle" font-family="DejaVu Serif, serif" font-weight="700" font-size="64" fill="#2a2420">${o.name || 'D. B. COOPER'}</text>`;
  s += `<text x="0" y="300" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="34" fill="#4a3f30">${o.sub || 'FBI · 1971'}</text>`;
  return s + `</g>`;
}
// lowball(x, y, sc) short glass of bourbon with ice, (x, y) = bottom centre
function lowball(x, y, sc = 1) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-60,-130 L60,-130 L52,0 L-52,0 Z" fill="#cfe3ef" fill-opacity="0.35" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<path d="M-56,-70 L56,-70 L52,-4 L-52,-4 Z" fill="#c98a2e" opacity="0.85"/><rect x="-36" y="-92" width="34" height="30" rx="6" fill="#eaf4fa" stroke="${INK}" stroke-width="4" transform="rotate(-12 -20 -78)"/><rect x="4" y="-86" width="30" height="28" rx="6" fill="#eaf4fa" stroke="${INK}" stroke-width="4" transform="rotate(10 20 -72)"/>` +
    `<path d="M-44,-118 L-40,-20" stroke="#fff" stroke-opacity="0.6" stroke-width="6" stroke-linecap="round"/></g>`;
}
// rake(x, y, sc, ang) garden rake standing on its teeth at (x, y), handle up-left; ang swings it
function rake(x, y, sc = 1, ang = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><path d="M0,0 L-160,-420" stroke="#8a6a44" stroke-width="16" stroke-linecap="round"/><path d="M0,0 L-160,-420" stroke="${INK}" stroke-width="22" stroke-linecap="round" opacity="0.25"/>` +
    `<rect x="-70" y="-16" width="140" height="18" rx="6" fill="#7d838e" stroke="${INK}" stroke-width="5"/>` + [-60, -36, -12, 12, 36, 60].map((tx) => `<path d="M${tx},2 l0,26" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`).join('') + `</g>`;
}
// rottenBills(x, y, sc) three bundles of old, rotting $20 bills half buried in sand, (x, y) = centre
function rottenBills(x, y, sc = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><ellipse cx="0" cy="40" rx="330" ry="70" fill="#b39e74"/>`;
  for (const [bx, by, a] of [[-150, 0, -8], [40, -24, 6], [170, 18, -3]]) {
    s += `<g transform="translate(${bx} ${by}) rotate(${a})"><rect x="-110" y="-40" width="220" height="80" rx="8" fill="#8f9468" stroke="${INK}" stroke-width="6"/><path d="M-100,-20 L100,-20 M-100,0 L100,0 M-100,20 L100,20" stroke="#6e7250" stroke-width="3"/>` +
      `<rect x="-36" y="-30" width="72" height="60" rx="10" fill="#a6aa80" stroke="#5a5e40" stroke-width="3"/><text x="-90" y="12" font-family="Poppins" font-weight="800" font-size="28" fill="#5a5e40">20</text>` +
      `<path d="M60,-40 Q80,-10 110,-30 L110,40 L80,40 Q70,20 50,40 Z" fill="#b39e74"/></g>`;
  }
  return s + `<path d="M-330,60 Q-200,20 -80,64 Q60,30 200,70 Q270,50 330,64 L330,110 L-330,110 Z" fill="#c9b48a"/></g>`;
}
// planeSeat(x, y, sc, o) 1970s airliner seat, (x, y) = bottom centre (~330*sc wide, ~560*sc tall). o: {back: 1 -> seen from
// behind (seat-back pocket, no cushion): put it AFTER a guy to hide his body below the chest = he is "sitting" behind it}
function planeSeat(x, y, sc = 1, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-155" y="-560" width="310" height="${o.back ? 560 : 440}" rx="40" fill="#46658a" stroke="${INK}" stroke-width="8"/>`;
  s += `<rect x="-95" y="-548" width="190" height="96" rx="16" fill="#e6dfcc" stroke="${INK}" stroke-width="6"/>`;
  if (o.back) s += `<rect x="-120" y="-330" width="240" height="150" rx="14" fill="#3a5576" stroke="${INK}" stroke-width="5"/><path d="M-110,-300 L110,-300" stroke="#2c4462" stroke-width="5"/>`;
  else s += `<rect x="-170" y="-170" width="340" height="80" rx="24" fill="#3a5576" stroke="${INK}" stroke-width="8"/><path d="M-120,-90 L-120,0 M120,-90 L120,0" stroke="#2a2e36" stroke-width="14"/>`;
  return s + `</g>`;
}
// Added 2026-12-02 (taller in the morning): spineStack(x, y, sc, t, {n, squash -0.5..1, drip -1..1, face}) stack of vertebrae with
// blue jelly discs, (x,y) = bottom centre, ~200*sc wide, height ~ n*70 + (n-1)*42*(1-0.6*squash) (*sc). squash>0 flattens + bulges the
// discs, <0 stretches them (space); drip>0 water drops squirt out of the discs, drip<0 drops flow back in. face=1 cute faces on discs.
function spineStack(x, y, sc = 1, t = 0, o = {}) {
  const N = o.n || 6, sq = o.squash || 0, dr = o.drip || 0, vh = 70, dh = 42 * (1 - 0.6 * sq);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`, yy = 0;
  for (let i = 0; i < N; i++) {
    s += `<path d="M-100,${n(yy - vh * 0.7)} L-150,${n(yy - vh * 0.5)} L-150,${n(yy - vh * 0.3)} L-100,${n(yy - vh * 0.3)} M100,${n(yy - vh * 0.7)} L150,${n(yy - vh * 0.5)} L150,${n(yy - vh * 0.3)} L100,${n(yy - vh * 0.3)}" fill="#e6d6b4" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    s += celShape({ x: -100, y: yy - vh, w: 200, h: vh, rx: 22 }, '#f1e4c8', { sw: 7 });
    yy -= vh;
    if (i < N - 1) {
      const cy = yy - dh / 2, rx = 104 + 22 * Math.max(0, sq), ry = Math.max(8, dh / 2 + 4);
      s += celShape({ cx: 0, cy, rx, ry }, '#7fc8f0', { sw: 6 });
      s += `<ellipse cx="-30" cy="${n(cy - ry * 0.35)}" rx="30" ry="${n(Math.max(3, ry * 0.22))}" fill="#fff" opacity="0.6"/>`;
      if (o.face) s += `<circle cx="-18" cy="${n(cy)}" r="5" fill="${INK}"/><circle cx="18" cy="${n(cy)}" r="5" fill="${INK}"/>` + (sq > 0.4 ? `<path d="M-10,${n(cy + 7)} Q0,${n(cy + 2)} 10,${n(cy + 7)}" fill="none" stroke="${INK}" stroke-width="4"/>` : `<path d="M-10,${n(cy + 4)} Q0,${n(cy + 11)} 10,${n(cy + 4)}" fill="none" stroke="${INK}" stroke-width="4"/>`);
      if (Math.abs(dr) > 0.01) for (const sd of [-1, 1]) for (let j = 0; j < 2; j++) {
        const u = (t * 1.3 + i * 0.27 + j * 0.5) % 1, off = dr > 0 ? 115 + 130 * u : 245 - 130 * u, op = Math.abs(dr) * (dr > 0 ? 1 - u : u);
        s += `<g opacity="${n(op)}">${drop(sd * off, cy - 10 * Math.sin(u * 3.14) * (dr > 0 ? 1 : -1) + 6, 13, '#8fd3ff')}</g>`;
      }
      yy -= dh;
    }
  }
  return s + `</g>`;
}
// spaceHelmet(gx, gy, sc) glass bubble helmet worn by a guy/captain (pass the guy's own x, y, sc so it follows him)
function spaceHelmet(gx, gy, sc) {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><circle cx="0" cy="-330" r="150" fill="#cfeeff" fill-opacity="0.22" stroke="${INK}" stroke-width="8"/><path d="M-100,-400 Q-80,-450 -30,-462" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="0.8"/><rect x="-80" y="-196" width="160" height="30" rx="12" fill="#c8ccd4" stroke="${INK}" stroke-width="6"/></g>`;
}
// heightMark(x, y, w, col, text) horizontal dashed height line with a tag on the right end (x = left end)
function heightMark(x, y, w, col = '#e8413a', text = '') {
  let s = `<line x1="${n(x)}" y1="${n(y)}" x2="${n(x + w)}" y2="${n(y)}" stroke="${col}" stroke-width="10" stroke-dasharray="26 14" stroke-linecap="round"/>`;
  if (text) s += `<rect x="${n(x + w + 8)}" y="${n(y - 34)}" width="${n(28 * text.length + 30)}" height="68" rx="16" fill="${col}" stroke="${INK}" stroke-width="6"/>` + `<text x="${n(x + w + 23 + 14 * text.length)}" y="${n(y + 15)}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">${text}</text>`;
  return s;
}

// ---- Historias Club #7 Al Capone pieces (2026-12-02) ----
// ledger(x, y, sc, ang, {open, circle, cover, left, right, rows}) accounting book. open 0 = closed red cover (the clue),
// 1 = open cream pages with handwritten rows; the key line (left + right text) sits on row 4; circle 0..1 draws a red ring around it.
function ledger(x, y, sc = 1, ang = -4, o = {}) {
  const op = clamp(o.open || 0), cv = o.cover || '#d7263d', hand = 'DejaVu Serif, serif';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  if (op < 1) s += `<g opacity="${n(1 - op)}"><rect x="-200" y="-260" width="400" height="520" rx="12" fill="${cv}" stroke="${INK}" stroke-width="8"/>` +
    `<rect x="-200" y="-260" width="56" height="520" rx="10" fill="${mixHex(cv, '#000000', 0.3)}" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="-110" y="-150" width="250" height="110" rx="6" fill="#f2e6c8" stroke="${INK}" stroke-width="6"/>` +
    `<text x="15" y="-110" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#2a2420">${o.title || 'CUENTAS'}</text>` +
    `<text x="15" y="-62" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#2a2420">${o.year || '1926'}</text>` +
    `<path d="M-130,180 L170,180 M-130,210 L170,210" stroke="${mixHex(cv, '#000000', 0.35)}" stroke-width="6"/></g>`;
  if (op > 0) {
    s += `<g opacity="${n(op)}"><rect x="-380" y="-260" width="760" height="520" rx="10" fill="#5a3b28" stroke="${INK}" stroke-width="8"/>`;
    for (const px of [-366, 6]) {
      s += `<rect x="${px}" y="-246" width="360" height="492" fill="#f3ead2" stroke="${INK}" stroke-width="5"/>`;
      for (let ry = -190; ry < 240; ry += 48) s += `<line x1="${px + 10}" y1="${ry}" x2="${px + 350}" y2="${ry}" stroke="#9fb8d8" stroke-width="3"/>`;
      s += `<line x1="${px + 250}" y1="-236" x2="${px + 250}" y2="236" stroke="#e8a0a0" stroke-width="3"/>`;
    }
    s += `<line x1="0" y1="-246" x2="0" y2="246" stroke="#3a281c" stroke-width="8"/>`;
    const r = rng(o.seed || 31), rows = o.rows || 9;
    for (let i = 0; i < rows; i++) {
      const ry = -200 + i * 48;
      if (i === 4) continue;
      for (const px of [-356, 16]) {
        let d = `M${px + 10},${ry} `;
        for (let k = 0; k < 7; k++) d += `q${n(8 + r() * 6)},${n(-14 - r() * 8)} ${n(16 + r() * 10)},0 `;
        s += `<path d="${d}" fill="none" stroke="#3a3a5a" stroke-width="3.5" stroke-linecap="round" opacity="0.75"/>`;
        s += `<text x="${px + 340}" y="${ry - 6}" text-anchor="end" font-family="${hand}" font-style="italic" font-size="26" fill="#3a3a5a">${Math.floor(200 + r() * 9000)}</text>`;
      }
    }
    const ky = -200 + 4 * 48;
    s += `<text x="-350" y="${ky - 8}" font-family="${hand}" font-style="italic" font-weight="700" font-size="40" fill="#1e1e3a">${o.left || 'Frank pagó'}</text>`;
    s += `<text x="22" y="${ky - 8}" font-family="${hand}" font-style="italic" font-weight="700" font-size="40" fill="#1e1e3a">${o.right || '$17.500 por Al'}</text>`;
    const c = clamp(o.circle || 0);
    if (c > 0) s += `<ellipse cx="0" cy="${ky - 22}" rx="372" ry="46" fill="none" stroke="#d7263d" stroke-width="10" pathLength="1" stroke-dasharray="${n(c)} 1" transform="rotate(-2 0 ${ky - 22})"/>`;
    s += `</g>`;
  }
  return s + `</g>`;
}
// juryBox(x, y, sc, t, {swap, n}) wooden jury box (x = centre, y = bottom of the front panel) with two rows of 6 jurors.
// swap 0..1: the bribed jurors (eyes sideways) slide out left and a new jury slides in from the right.
function juryBox(x, y, sc = 1, t = 0, o = {}) {
  const sw = eio(clamp(o.swap || 0)), oldC = ['#6a5a4a', '#4a5160', '#5a4a5e', '#3f5a4a', '#6b4a3a', '#4a4a52'], newC = ['#a8775a', '#5f7fa0', '#8a6a9a', '#6f9a6a', '#b0865a', '#7a8a96'];
  const juror = (jx, jy, col, side, seed) => {
    const bob = Math.sin(t * 2.2 + seed) * 3, skin = ['#e6cfb4', '#d9b99a', '#c9a07e', '#ecd6bd'][seed % 4], hair = ['#2a2420', '#6a4a30', '#8a8a8a', '#3a2a22'][(seed * 3) % 4];
    let g = `<g transform="translate(${n(jx)} ${n(jy + bob)})"><path d="M-62,0 Q-62,-70 0,-74 Q62,-70 62,0 Z" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
    g += `<circle cx="0" cy="-112" r="44" fill="${skin}" stroke="${INK}" stroke-width="6"/><path d="M-44,-118 Q-42,-162 0,-160 Q42,-162 44,-118 Q20,-140 -44,-118 Z" fill="${hair}" stroke="${INK}" stroke-width="4"/>`;
    const ex = side * 9;
    g += `<circle cx="${-15 + ex}" cy="-110" r="6" fill="${INK}"/><circle cx="${15 + ex}" cy="-110" r="6" fill="${INK}"/>`;
    g += side ? `<path d="M-12,-86 Q4,-80 16,-90" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` : `<path d="M-12,-88 L12,-88" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    return g + `</g>`;
  };
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-470" y="-420" width="940" height="200" fill="#4a3324" stroke="${INK}" stroke-width="7"/>`;   // back rail
  for (const [row, ry] of [[0, -250], [1, -150]]) {
    for (let i = 0; i < 6; i++) {
      const jx = -375 + i * 150 + (row ? 0 : 0), k = row * 6 + i;
      if (sw < 1) s += `<g opacity="${n(1 - sw * 0.6)}">${juror(jx - 1300 * sw, ry, oldC[(i + row * 2) % 6], 1, k)}</g>`;
      if (sw > 0) s += juror(jx + 1300 * (1 - sw), ry, newC[(i + row * 3) % 6], 0, k + 5);
    }
    if (!row) s += `<rect x="-480" y="-230" width="960" height="26" fill="#6a4630" stroke="${INK}" stroke-width="6"/>`;
  }
  s += `<rect x="-490" y="-150" width="980" height="150" fill="#6a4630" stroke="${INK}" stroke-width="8"/><rect x="-500" y="-166" width="1000" height="26" rx="6" fill="#7a5538" stroke="${INK}" stroke-width="7"/>`;
  for (let i = 0; i < 5; i++) s += `<rect x="${-460 + i * 188}" y="-124" width="160" height="104" rx="6" fill="#5a3b28" stroke="${INK}" stroke-opacity="0.5" stroke-width="5"/>`;
  return s + `</g>`;
}
// gavel(x, y, sc, ang) judge's wooden gavel lying on its sound block; (x, y) = block centre; ang lifts the head (0 = resting, -35 = raised)
function gavel(x, y, sc = 1, ang = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><ellipse cx="0" cy="10" rx="110" ry="26" fill="#3a281c" stroke="${INK}" stroke-width="6"/><rect x="-110" y="-12" width="220" height="22" fill="#6a4630" stroke="${INK}" stroke-width="6"/>`;
  s += `<g transform="translate(150 -40) rotate(${n(ang)})"><rect x="-250" y="-10" width="250" height="20" rx="8" fill="#8a5a3a" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-300" y="-46" width="90" height="92" rx="12" fill="#7a4a2e" stroke="${INK}" stroke-width="7"/><rect x="-300" y="-30" width="90" height="12" fill="#c9a24a"/><rect x="-300" y="18" width="90" height="12" fill="#c9a24a"/></g>`;
  return s + `</g>`;
}
// judgeBench(x, y, sc) tall wooden judge's bench, (x, y) = bottom centre; the judge stands behind it (draw him first)
function judgeBench(x, y, sc = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-400" y="-540" width="800" height="540" fill="#5a3b28" stroke="${INK}" stroke-width="8"/>`;
  s += `<rect x="-430" y="-570" width="860" height="44" rx="8" fill="#7a5538" stroke="${INK}" stroke-width="8"/>`;
  for (let i = 0; i < 3; i++) s += `<rect x="${-360 + i * 250}" y="-480" width="220" height="430" rx="8" fill="#4e3322" stroke="${INK}" stroke-opacity="0.55" stroke-width="6"/>`;
  s += `<circle cx="0" cy="-300" r="74" fill="#c9a24a" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="-300" r="52" fill="none" stroke="#8a6a2a" stroke-width="6"/><path d="M0,-340 L12,-312 L42,-312 L18,-294 L27,-266 L0,-283 L-27,-266 L-18,-294 L-42,-312 L-12,-312 Z" fill="#8a6a2a"/>`;
  return s + `</g>`;
}
// badge(x, y, sc, ang, text) gold agent shield with a star (generic, no real insignia)
function badge(x, y, sc = 1, ang = -6, text = 'AGENTE') {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<path d="M0,-150 Q70,-110 130,-120 Q140,40 0,150 Q-140,40 -130,-120 Q-70,-110 0,-150 Z" fill="#e0b84a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M0,-120 Q55,-92 104,-98 Q110,30 0,118 Q-110,30 -104,-98 Q-55,-92 0,-120 Z" fill="none" stroke="#a8862a" stroke-width="6"/>`;
  s += `<path d="M0,-70 L17,-26 L64,-26 L26,2 L40,46 L0,20 L-40,46 L-26,2 L-64,-26 L-17,-26 Z" fill="#c9a24a" stroke="${INK}" stroke-width="5"/>`;
  s += `<rect x="-86" y="56" width="172" height="40" rx="8" fill="#f2e6c8" stroke="${INK}" stroke-width="5"/><text x="0" y="86" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="26" fill="#2a2420">${text}</text>`;
  return s + `<path d="M-90,-90 Q-60,-100 -40,-96" fill="none" stroke="#fff6c8" stroke-width="8" stroke-linecap="round" opacity="0.8"/></g>`;
}
// roomKey(x, y, sc, ang, num) old hotel key on a brass tag with the room number
function roomKey(x, y, sc = 1, ang = -10, num = '724') {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<path d="M-40,-60 L40,-60 L70,120 Q0,170 -70,120 Z" fill="#c9a24a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="0" cy="-30" r="14" fill="#2a2420" stroke="${INK}" stroke-width="4"/>`;
  s += `<text x="0" y="90" text-anchor="middle" font-family="DejaVu Serif, serif" font-weight="700" font-size="64" fill="#2a2420">${num}</text>`;
  s += `<path d="M0,-44 Q-30,-120 0,-150" fill="none" stroke="#8a8f98" stroke-width="8"/>`;
  s += `<g transform="translate(10 -160) rotate(-60)"><circle cx="0" cy="0" r="40" fill="none" stroke="#b9a06a" stroke-width="14"/><rect x="36" y="-8" width="200" height="16" fill="#b9a06a" stroke="${INK}" stroke-width="4"/><path d="M196,8 L196,44 L216,44 L216,26 L236,26 L236,8 Z" fill="#b9a06a" stroke="${INK}" stroke-width="4"/></g>`;
  return s + `</g>`;
}
// greyhound(x, y, sc, t, o) lean racing dog running right, (x, y) = feet; o.col; legs cycle with t
function greyhound(x, y, sc = 1, t = 0, o = {}) {
  const col = o.col || '#9a9aa6', ph = t * 14 + (o.ph || 0), a = Math.sin(ph) * 32, b = Math.cos(ph) * 28, bob = Math.abs(Math.sin(ph)) * 8;
  let s = `<g transform="translate(${n(x)} ${n(y - bob)}) scale(${n(sc)})">`;
  const leg = (lx, ly, ang, len) => `<path d="M${lx},${ly} l${n(Math.sin(ang * D2R) * len)},${n(Math.cos(ang * D2R) * len)}" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M${lx},${ly} l${n(Math.sin(ang * D2R) * len)},${n(Math.cos(ang * D2R) * len)}" stroke="${col}" stroke-width="9" stroke-linecap="round"/>`;
  s += leg(-90, -110, -40 + a, 100) + leg(70, -110, 40 - b, 100);
  s += `<path d="M-130,-150 Q-60,-210 40,-170 Q90,-150 110,-120 Q60,-90 -10,-100 Q-90,-90 -130,-120 Z" fill="${col}" stroke="${INK}" stroke-width="7"/>`;
  s += `<path d="M-128,-140 Q-190,-170 -230,-120" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-128,-140 Q-190,-170 -230,-120" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M90,-150 Q120,-200 150,-205 L215,-190 Q215,-176 150,-170 Q120,-150 110,-120 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M150,-205 L135,-232 L165,-210" fill="${mixHex(col, '#000000', 0.25)}" stroke="${INK}" stroke-width="5"/><circle cx="172" cy="-194" r="5" fill="${INK}"/>`;
  s += leg(-80, -110, -20 - a, 104) + leg(60, -112, 20 + b, 104);
  s += `<rect x="-20" y="-178" width="70" height="46" rx="6" fill="${o.vest || '#e8dcc0'}" stroke="${INK}" stroke-width="5"/><text x="15" y="-145" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="30" fill="#2a2420">${o.num || '3'}</text>`;
  return s + `</g>`;
}
// sigCards(t, t0, t1, {match, cols, rows, x0, y0}) grid of signature cards; a magnifier sweeps them from t0 to t1,
// then card #match lights gold (the handwriting matches)
function sigCards(t, t0, t1, o = {}) {
  const cols = o.cols || 4, rows = o.rows || 5, x0 = o.x0 || 225, y0 = o.y0 || 600, dx = o.dx || 210, dy = o.dy || 150, m = o.match === undefined ? 13 : o.match;
  const N = cols * rows, u = prog(t, t0, t1), cur = Math.min(N - 1, Math.floor(u * (m + 1))), done = t >= t1;
  let s = '';
  for (let i = 0; i < N; i++) {
    const c = i % cols, r = Math.floor(i / cols), x = x0 + c * dx, y = y0 + r * dy, rr = rng(100 + i), hit = done && i === m;
    s += `<g transform="translate(${x} ${y}) rotate(${n((rr() - 0.5) * 8)})"><rect x="-90" y="-55" width="180" height="110" rx="6" fill="${hit ? '#fff2c4' : '#f2ead6'}" stroke="${hit ? '#e0b84a' : INK}" stroke-width="${hit ? 10 : 5}"/>`;
    let d = `M-70,${n(5 + rr() * 10)} `;
    for (let k = 0; k < 5; k++) d += `q${n(8 + rr() * 8)},${n(-20 - rr() * 16)} ${n(18 + rr() * 8)},${n((rr() - 0.5) * 10)} `;
    s += `<path d="${d}" fill="none" stroke="#2a2a4a" stroke-width="4" stroke-linecap="round"/><line x1="-70" y1="30" x2="70" y2="30" stroke="#9a8f7a" stroke-width="3"/></g>`;
  }
  if (!done && u > 0) { const c = cur % cols, r = Math.floor(cur / cols); s += magnifier(x0 + c * dx + 40, y0 + r * dy + 40, 0.8, -30); }
  return s;
}
// BG4.courtroom: 1930s courtroom at night (wood panels, tall dark windows, flag-less wall), light: hanging lamp (540, 300)
BG4.courtroom = (t) => {
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="#6b5a48"/>`;
  for (let x = BGX0; x < BGX1; x += 120) w += `<rect x="${x}" y="-600" width="10" height="2100" fill="#5e4e3e"/>`;
  for (const wx of [-380, 100, 820, 1300]) w += `<rect x="${wx}" y="120" width="200" height="560" rx="90" fill="#1d2a40" stroke="${INK}" stroke-width="9"/><path d="M${wx + 100},120 L${wx + 100},680 M${wx},420 L${wx + 200},420" stroke="${INK}" stroke-width="7"/><rect x="${wx - 14}" y="680" width="228" height="22" fill="#7a5538" stroke="${INK}" stroke-width="5"/>`;
  w += `<rect x="${BGX0}" y="880" width="${BGX1 - BGX0}" height="600" fill="#4e3322"/>`;
  for (let x = BGX0 + 20; x < BGX1; x += 230) w += `<rect x="${x}" y="930" width="190" height="500" rx="8" fill="#5a3b28" stroke="${INK}" stroke-opacity="0.45" stroke-width="5"/>`;
  w += `<rect x="${BGX0}" y="862" width="${BGX1 - BGX0}" height="30" fill="#7a5538" stroke="${INK}" stroke-width="6"/>`;
  w += `<path d="M540,-600 L540,250" stroke="${INK}" stroke-width="6"/><path d="M440,330 Q540,230 640,330 Z" fill="#3f5a4a" stroke="${INK}" stroke-width="7"/><ellipse cx="540" cy="332" rx="80" ry="10" fill="#fff2c4"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.85, w], [1, bgFloor(1480, '#3a2a20', '#2f2219', 80)]];
};
BG_LIGHT.courtroom = [540, 330];
// BG4.hotelHall: 1930s hotel corridor (striped wallpaper, wainscot, red-brown carpet); put doors with bgDoor + doorSign. Light: sconce (540, 520)
BG4.hotelHall = (t) => {
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="#5e6a4e"/>`;
  for (let x = BGX0; x < BGX1; x += 64) w += `<rect x="${x}" y="-600" width="24" height="1700" fill="#55603f"/>`;
  w += `<rect x="${BGX0}" y="1060" width="${BGX1 - BGX0}" height="420" fill="#4a3324"/><rect x="${BGX0}" y="1044" width="${BGX1 - BGX0}" height="26" fill="#7a5538" stroke="${INK}" stroke-width="6"/>`;
  for (let x = BGX0 + 20; x < BGX1; x += 200) w += `<rect x="${x}" y="1100" width="160" height="340" rx="6" fill="#55392a" stroke="${INK}" stroke-opacity="0.45" stroke-width="5"/>`;
  for (const sx of [540, -260, 1340]) w += `<rect x="${sx - 14}" y="560" width="28" height="50" fill="#c9a24a" stroke="${INK}" stroke-width="5"/><path d="M${sx - 46},560 Q${sx},470 ${sx + 46},560 Z" fill="#f2d79a" stroke="${INK}" stroke-width="6"/>`;
  let f = `<rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="740" fill="#3a2a20"/><rect x="${BGX0}" y="1520" width="${BGX1 - BGX0}" height="300" fill="#6a2a26"/>`;
  for (let x = BGX0; x < BGX1; x += 90) f += `<path d="M${x},1540 l30,30 l-30,30 l-30,-30 Z" fill="#7d3a30"/>`;
  f += `<line x1="${BGX0}" y1="1480" x2="${BGX1}" y2="1480" stroke="${INK}" stroke-width="6"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.85, w], [1, f]];
};
BG_LIGHT.hotelHall = [540, 540];

// ---- Added 2026-12-02 evening (sneeze myth) ----
// cartoonHeart(x, y, sc, t, o) cute beating heart character, centre (x, y), ~320*sc wide.
// o: {mood:'happy'|'worried'|'surprised'|'love'|'calm', bpm (default 72, 0 = still), pause:[t0,t1] no beat in that window,
//     squeeze 0..1 (pinched thinner), arms 1 (little arms up), col}
function cartoonHeart(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const bpm = o.bpm === undefined ? 72 : o.bpm, col = o.col || '#e8413a', mood = o.mood || 'happy';
  let beat = 0;
  const inPause = o.pause && t >= o.pause[0] && t <= o.pause[1];
  if (bpm > 0 && !inPause) { const ph = ((t * bpm / 60) % 1 + 1) % 1; beat = ph < 0.12 ? Math.sin(ph / 0.12 * Math.PI) : ph < 0.24 ? 0.5 * Math.sin((ph - 0.12) / 0.12 * Math.PI) : 0; }
  const sq = o.squeeze || 0, sx = (1 + 0.1 * beat) * (1 - 0.22 * sq), sy = (1 + 0.07 * beat) * (1 + 0.08 * sq);
  const d = 'M0,150 C-80,90 -160,30 -160,-50 C-160,-115 -110,-150 -65,-150 C-30,-150 -8,-128 0,-100 C8,-128 30,-150 65,-150 C110,-150 160,-115 160,-50 C160,30 80,90 0,150 Z';
  let s = `<g transform="translate(${n(x)} ${n(y + 4 * Math.sin(t * 2.2))}) scale(${n(sc * sx)} ${n(sc * sy)})">`;
  if (o.arms) s += `<path d="M-150,-20 Q-215,-80 -200,-150 M150,-20 Q215,-80 200,-150" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  s += celShape({ d, size: 150 }, col, { sw: 9 });
  s += `<path d="M-120,-80 Q-120,-125 -78,-128" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="14" stroke-linecap="round"/>`;
  // face
  const ey = -30, blink = ((t % 3.1) < 0.12) ? 0.15 : 1;
  if (mood === 'love') {
    for (const ex of [-52, 52]) s += `<path transform="translate(${ex} ${ey}) scale(0.9)" d="M0,18 C-12,8 -24,0 -24,-10 C-24,-20 -14,-24 -8,-24 C-3,-24 0,-20 0,-16 C0,-20 3,-24 8,-24 C14,-24 24,-20 24,-10 C24,0 12,8 0,18 Z" fill="#ff9fc0" stroke="${INK}" stroke-width="5"/>`;
  } else {
    const r = mood === 'surprised' ? 24 : 20;
    for (const ex of [-52, 52]) s += `<ellipse cx="${ex}" cy="${ey}" rx="${r * 0.8}" ry="${n(r * blink)}" fill="${INK}"/><circle cx="${ex + 6}" cy="${ey - 7 * blink}" r="6" fill="#fff"/>`;
    if (mood === 'worried') s += `<path d="M-78,-72 L-30,-60 M78,-72 L30,-60" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  }
  s += `<ellipse cx="-92" cy="12" rx="20" ry="11" fill="#ff8fa3" opacity="${mood === 'love' ? 0.95 : 0.55}"/><ellipse cx="92" cy="12" rx="20" ry="11" fill="#ff8fa3" opacity="${mood === 'love' ? 0.95 : 0.55}"/>`;
  if (mood === 'worried') s += `<path d="M-30,40 Q0,22 30,40" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  else if (mood === 'surprised') s += `<ellipse cx="0" cy="34" rx="18" ry="24" fill="#5a1010" stroke="${INK}" stroke-width="6"/>`;
  else if (mood === 'calm') s += `<path d="M-24,30 L24,30" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  else s += `<path d="M-38,20 Q0,62 38,20 Z" fill="#5a1010" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="0" cy="40" rx="14" ry="7" fill="#ff7b8a"/>`;
  return s + `</g>`;
}
// ecgStrip(x, y, w, h, t, o) wide ECG screen (top-left x, y) with a scrolling green trace and BPM readout.
// o: {bpm, pause: time (s) when one beat comes late (the trace stays flat for o.gap s, default 0.55), label, col}
function ecgStrip(x, y, w, h, t, o = {}) {
  const bpm = o.bpm || 75, col = o.col || '#5dffa0', gap = o.gap === undefined ? 0.55 : o.gap;
  const warp = (tt) => (o.pause === undefined || tt < o.pause) ? tt : tt - Math.min(tt - o.pause, gap);
  let d = '';
  const N = 140, span = 3.0;
  for (let i = 0; i <= N; i++) {
    const u = i / N, tt = warp(t - (1 - u) * span), ph = ((tt * bpm / 60) % 1 + 1) % 1;
    const v = ph < 0.03 ? -ph * 400 : ph < 0.06 ? -12 + (ph - 0.03) * 2600 : ph < 0.09 ? 66 - (ph - 0.06) * 2600 : ph < 0.11 ? -12 + (ph - 0.09) * 600 : ph > 0.3 && ph < 0.42 ? 10 * Math.sin((ph - 0.3) / 0.12 * Math.PI) : 0;
    d += `${i ? 'L' : 'M'}${n(x + 30 + u * (w - 60))},${n(y + h * 0.62 - v * h / 160)} `;
  }
  const hx = x + w - 30, ph0 = ((warp(t) * bpm / 60) % 1 + 1) % 1;
  let s = `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="24" fill="#2e2e35" stroke="${INK}" stroke-width="${OUT}"/>`;
  s += `<rect x="${n(x + 18)}" y="${n(y + 18)}" width="${n(w - 36)}" height="${n(h - 36)}" rx="12" fill="#06140d"/>`;
  for (let gx = x + 50; gx < x + w - 30; gx += 60) s += `<line x1="${n(gx)}" y1="${n(y + 24)}" x2="${n(gx)}" y2="${n(y + h - 24)}" stroke="#123824" stroke-width="2"/>`;
  s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += `<circle cx="${n(hx)}" cy="${n(y + h * 0.62)}" r="${n(10 + (ph0 < 0.1 ? 10 : 0))}" fill="${col}" opacity="0.9"/>`;
  s += txt(x + 44, y + 64, o.label || 'HEART RATE', 30, '#9fe8bf', { anchor: 'start', ls: 3 });
  s += txt(x + w - 44, y + 64, `♥ ${bpm}`, 36, col, { anchor: 'end' });
  return s;
}
// sneezeBlast(x, y, sc, t, t0, dir) sneeze spray from a mouth at (x, y) starting at t0: droplet cone + puff lines, dir 1 = right, -1 = left.
function sneezeBlast(x, y, sc = 1, t = 0, t0 = 0, dir = 1) {
  const a = t - t0;
  if (a < 0 || a > 2.2) return '';
  const r = rng(31), fade = clamp(1 - (a - 1.2) / 1.0);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc * dir)} ${n(sc)})" opacity="${n(fade)}">`;
  for (let i = 0; i < 5; i++) { const ang = (-24 + i * 12) * Math.PI / 180, l0 = 40 + a * 300, l1 = l0 + 90; s += `<path d="M${n(Math.cos(ang) * l0)},${n(Math.sin(ang) * l0)} L${n(Math.cos(ang) * l1)},${n(Math.sin(ang) * l1)}" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.8"/>`; }
  for (let i = 0; i < 46; i++) {
    const ang = (r() - 0.5) * 0.9, sp = 300 + r() * 900, dist = sp * Math.min(a, 0.9) * (1 - 0.3 * Math.min(a, 0.9));
    const px = Math.cos(ang) * dist, py = Math.sin(ang) * dist + 60 * a * a, rr = 5 + r() * 12;
    s += `<circle cx="${n(px)}" cy="${n(py)}" r="${n(rr)}" fill="#bfe9ff" stroke="${INK}" stroke-width="3"/>`;
  }
  return s + `</g>`;
}
// soulGhost(x, y, sc, t, o) cute little ghost/soul with wavy hem, centre (x, y). o: {mood:'happy'|'surprised', wave 1 (waves bye)}
function soulGhost(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const w = Math.sin(t * 5);
  let hem = '';
  for (let i = 0; i <= 6; i++) { const hx = -90 + i * 30; hem += `${i ? 'Q' + n(hx - 15) + ',' + n(110 + (i % 2 ? 22 : -4) + 8 * w) + ' ' : ''}${n(hx)},${n(100 + 6 * Math.sin(t * 6 + i))} `; }
  const d = `M-90,100 L-90,-20 Q-90,-120 0,-120 Q90,-120 90,-20 L90,100 ` + hem.replace(/^-90,[^ ]+ /, '').split(' ').reverse().join(' ') + ' Z';
  const body = `M-90,-20 Q-90,-120 0,-120 Q90,-120 90,-20 L90,100 Q75,${n(126 + 8 * w)} 60,100 Q45,${n(126 - 8 * w)} 30,100 Q15,${n(126 + 8 * w)} 0,100 Q-15,${n(126 - 8 * w)} -30,100 Q-45,${n(126 + 8 * w)} -60,100 Q-75,${n(126 - 8 * w)} -90,100 Z`;
  let s = `<g transform="translate(${n(x)} ${n(y + 10 * Math.sin(t * 2.6))}) scale(${n(sc)})" opacity="0.95">`;
  s += `<path d="${body}" fill="#f4f8ff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-62,-40 Q-62,-92 -20,-98" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>`;
  s += `<ellipse cx="-30" cy="-20" rx="13" ry="18" fill="${INK}"/><ellipse cx="30" cy="-20" rx="13" ry="18" fill="${INK}"/>`;
  s += (o.mood === 'surprised') ? `<ellipse cx="0" cy="30" rx="14" ry="18" fill="${INK}"/>` : `<path d="M-22,22 Q0,44 22,22" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  if (o.wave) s += `<path d="M86,10 Q130,${n(-30 + 20 * w)} 140,${n(-70 + 14 * w)}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M86,10 Q130,${n(-30 + 20 * w)} 140,${n(-70 + 14 * w)}" fill="none" stroke="#f4f8ff" stroke-width="10" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// squeezeArrows(x, y, r, t, amt, col) four fat arrows pushing in on (x, y) from distance r (amt 0..1 pushes them closer + pulses).
function squeezeArrows(x, y, r = 260, t = 0, amt = 1, col = '#ff8a3d') {
  if (amt <= 0.01) return '';
  const rr = r * (1 - 0.18 * amt) - 10 * Math.abs(Math.sin(t * 6)) * amt;
  let s = '';
  for (const a of [0, 90, 180, 270]) s += `<g transform="translate(${n(x)} ${n(y)}) rotate(${a}) translate(${n(rr)} 0)" opacity="${n(amt)}"><path d="M70,-26 L20,-26 L20,-52 L-40,0 L20,52 L20,26 L70,26 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g>`;
  return s;
}

// ---- Historias Club #8 paso Diátlov pieces (2026-12-03) ----
// pineSnow(x, y, sc, col, trunk) pineTree with snow on every tier (foot at (x, y)).
function pineSnow(x, y, sc, col = '#36506c', trunk = '#3a2a22') {
  return pineTree(x, y, sc, col, trunk) + `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})" fill="#e6edf5">` +
    `<path d="M0,-520 L-44,-428 Q-20,-416 0,-432 Q22,-414 44,-428 Z"/>` +
    `<ellipse cx="-66" cy="-334" rx="28" ry="10"/><ellipse cx="66" cy="-334" rx="28" ry="10"/>` +
    `<ellipse cx="-108" cy="-174" rx="36" ry="11"/><ellipse cx="108" cy="-174" rx="36" ry="11"/>` +
    `<ellipse cx="-118" cy="-64" rx="62" ry="12"/><ellipse cx="118" cy="-64" rx="62" ry="12"/><ellipse cx="0" cy="-66" rx="44" ry="10"/></g>`;
}
// BG "snowSlope": night on a bare, wind-swept snowy mountain slope (Urals 1959): stars, moon (800, 330), jagged far ridges, the
// rounded "dead mountain" dome, snow ground from y ~1470 (rises gently to the right). Mid values: light(moon) + darkness().
BG4.snowSlope = (t) => {
  const r = rng(1959);
  let sky = `<rect width="${W}" height="${H}" fill="#2b3b5c"/><rect y="760" width="${W}" height="1200" fill="#364a6e" opacity="0.7"/>`;
  for (let i = 0; i < 70; i++) sky += `<circle cx="${n(r() * W)}" cy="${n(r() * 900)}" r="${n(1.5 + r() * 3)}" fill="#eef3ff" opacity="${n(0.35 + 0.55 * r())}"/>`;
  sky += glowRings(800, 330, 250, '#dfe9ff', 4, 0.08) + `<circle cx="800" cy="330" r="60" fill="#eef3ff" stroke="${INK}" stroke-width="5" stroke-opacity="0.4"/>`;
  const pk = [[-560, 980], [-150, 900], [260, 940], [640, 920], [1080, 930], [1560, 960]];
  let far = `<path d="M${BGX0},1120 L-560,980 L-380,1060 L-150,900 L60,1030 L260,940 L430,1040 L640,920 L860,1010 L1080,930 L1300,1040 L1560,960 L${BGX1},1060 L${BGX1},1600 L${BGX0},1600 Z" fill="#7287aa"/>`;
  for (const [px, py] of pk) far += `<path d="M${px - 62},${py + 52} L${px},${py} L${px + 62},${py + 48} L${px + 30},${py + 38} L${px + 10},${py + 56} L${px - 20},${py + 40} Z" fill="#dfe7f2"/>`;
  let mid = `<path d="M${BGX0},1330 Q-300,1200 0,1240 Q300,1060 620,1120 Q900,1060 1200,1180 Q1500,1260 ${BGX1},1250 L${BGX1},1800 L${BGX0},1800 Z" fill="#aebdd4" stroke="${INK}" stroke-opacity="0.35" stroke-width="6"/>`;
  for (let i = 0; i < 9; i++) { const x = -400 + r() * 2000, y = 1190 + r() * 110; mid += `<path d="M${n(x)},${n(y)} l22,-26 l28,6 l14,24 Z" fill="#4e5668" opacity="0.8"/>`; }
  let g = `<path d="M${BGX0},1540 Q100,1500 540,1470 Q1000,1440 ${BGX1},1390 L${BGX1},2300 L${BGX0},2300 Z" fill="#d6dfeb" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 36; i++) { const x = BGX0 + r() * (BGX1 - BGX0), y = 1530 + r() * 420; g += `<path d="M${n(x)},${n(y)} q40,-9 84,0" stroke="#b4c3d8" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  return [[0, sky], [0.25, far], [0.5, mid], [1, g]];
};
BG_LIGHT.snowSlope = [800, 330];
// BG "snowForest": snowy pine forest edge at night, moon (760, 300), snow ground from y ~1470, two dark trunks at the sides.
BG4.snowForest = (t) => {
  const r = rng(1502);
  let sky = `<rect width="${W}" height="${H}" fill="#304464"/>` + glowRings(760, 300, 240, '#dfe9ff', 4, 0.08) + `<circle cx="760" cy="300" r="60" fill="#eef3ff" stroke="${INK}" stroke-width="5" stroke-opacity="0.4"/>`;
  let far = '', mid = '';
  for (let x = BGX0; x < BGX1; x += 140) far += pineSnow(x + r() * 60, 1330 - r() * 40, 0.85 + r() * 0.3, '#4a6282');
  for (let x = BGX0 + 60; x < BGX1; x += 260) mid += pineSnow(x + r() * 90, 1450 - r() * 30, 1.3 + r() * 0.4, '#36506c');
  let g = `<path d="M${BGX0},1480 Q540,1450 ${BGX1},1490 L${BGX1},2300 L${BGX0},2300 Z" fill="#d3dce8" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 30; i++) { const x = BGX0 + r() * (BGX1 - BGX0), y = 1520 + r() * 380; g += `<path d="M${n(x)},${n(y)} q40,-8 80,0" stroke="#b4c3d8" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  for (const [x, w] of [[-80, 110], [1060, 130], [-460, 100], [1520, 120]]) g += `<rect x="${x}" y="-500" width="${w}" height="2000" fill="#3e3128" stroke="${INK}" stroke-width="8"/><rect x="${x + w - 30}" y="-500" width="16" height="2000" fill="#c9d4e2" opacity="0.55"/>`;
  return [[0, sky], [0.25, far], [0.55, mid], [1, g]];
};
BG_LIGHT.snowForest = [760, 300];
// BG "tentInside": inside the long canvas tent at night, looking down its length: sloping walls, ridge pole, blankets on the floor.
// Light: a lantern under the ridge (BG_LIGHT.tentInside = [540, 560]). Pair with tentSlits(t, u) for the knife cuts (right wall).
BG4.tentInside = (t) => {
  let w = `<path d="M-300,-300 L540,-300 L540,640 L380,1000 L-300,1760 Z" fill="#9a8660" stroke="${INK}" stroke-width="7"/>` +
    `<path d="M1380,-300 L540,-300 L540,640 L700,1000 L1380,1760 Z" fill="#8c7956" stroke="${INK}" stroke-width="7"/>` +
    `<path d="M540,640 L380,1000 L700,1000 Z" fill="#6e5e40" stroke="${INK}" stroke-width="6"/>`;
  for (const u of [0.25, 0.5, 0.75]) w += `<line x1="${n(540 - 840 * u)}" y1="-300" x2="${n(540 - 160 * u)}" y2="${n(640 + 360 * u)}" stroke="#7e6c4a" stroke-width="5"/><line x1="${n(540 + 840 * u)}" y1="-300" x2="${n(540 + 160 * u)}" y2="${n(640 + 360 * u)}" stroke="#74633f" stroke-width="5"/>`;
  w += `<line x1="540" y1="-300" x2="540" y2="640" stroke="#4a3a2a" stroke-width="16"/>`;
  let f = `<path d="M380,1000 L700,1000 L1380,1760 L1380,2300 L-300,2300 L-300,1760 Z" fill="#4e4236" stroke="${INK}" stroke-width="6"/>`;
  const bl = ['#5a3e34', '#3e4a56', '#4e4e3a', '#4a3a4a', '#3a4a40'];
  for (let i = 0; i < 5; i++) { const a = 400 + i * 56, b = -300 + i * 336; f += `<path d="M${a},1000 L${a + 56},1000 L${b + 336},2300 L${b},2300 Z" fill="${bl[i]}" opacity="0.85"/>`; }
  return [[0, `<rect width="${W}" height="${H}" fill="#0b0d12"/>`], [0.9, w], [1, f]];
};
BG_LIGHT.tentInside = [540, 560];
// tentSlits(t, u, o) knife cuts opening in the right wall of BG "tentInside": u 0..1 opens three slits one after another (cold
// moonlit snow shows through). o: {col (default cold blue)}
function tentSlits(t, u = 1, o = {}) {
  const col = o.col || '#d6e6ff', S = [[[760, 520], [900, 900]], [[880, 420], [1040, 820]], [[700, 820], [820, 1120]]];
  let s = '';
  S.forEach(([a, b], i) => {
    const v = clamp(u * 3 - i); if (v <= 0) return;
    const ex = a[0] + (b[0] - a[0]) * v, ey = a[1] + (b[1] - a[1]) * v, dx = ey - a[1], dy = -(ex - a[0]), L = Math.hypot(dx, dy) || 1, w = (40 + 10 * Math.sin(t * 3 + i)) * Math.min(1, v * 2);
    const mx = (a[0] + ex) / 2 + dx / L * w, my = (a[1] + ey) / 2 + dy / L * w, mx2 = (a[0] + ex) / 2 - dx / L * w * 0.6, my2 = (a[1] + ey) / 2 - dy / L * w * 0.6;
    s += `<path d="M${a[0]},${a[1]} Q${n(mx)},${n(my)} ${n(ex)},${n(ey)} Q${n(mx2)},${n(my2)} ${a[0]},${a[1]} Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  });
  return s;
}
// tent1959(x, y, sc, t, o) long canvas ridge tent seen 3/4 from the front-left, sunk in snow; (x, y) = front bottom centre (spans
// x-300..x+700 at sc 1). o: {cut 0..1 knife slits open on the long side (red-edged: the clue), sag 0..1 collapsed under snow,
// lit 0..1 lantern glow through the canvas, snow 0..1 snow on the roof}
function tent1959(x, y, sc = 1, t = 0, o = {}) {
  const sag = o.sag || 0, cut = clamp(o.cut || 0), lit = o.lit || 0, sn = o.snow === undefined ? 0.4 : o.snow;
  const C = [-40, -230 + 95 * sag], D = [470, -300 + 150 * sag], A = [-200, 0], B = [120, 0], E = [600, -70];
  const P = (p) => `${n(p[0])},${n(p[1])}`, L = (p, q, u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
  const Q = (u, v) => L(L(C, D, u), L(B, E, u), v);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M${P(C)} L-320,40 M${P(D)} L720,-250 M${P(C)} L-150,60" stroke="#4a3d2e" stroke-width="4"/>`;
  s += celShape({ d: `M${P(C)} L${P(D)} L${P(E)} L${P(B)} Z`, size: 120 }, '#b8a47a', { sw: 7 });
  for (const u of [0.2, 0.4, 0.6, 0.8]) { const p = L(C, D, u), q = L(B, E, u); s += `<line x1="${n(p[0])}" y1="${n(p[1])}" x2="${n(q[0])}" y2="${n(q[1])}" stroke="#8f7d56" stroke-width="4"/>`; }
  s += celShape({ d: `M${P(A)} L${P(B)} L${P(C)} Z`, size: 90 }, '#9c8a60', { sw: 7 });
  s += `<path d="M${P(C)} L-40,0 M-40,-120 l-22,10 M-40,-70 l22,10" stroke="#6e5e40" stroke-width="5" fill="none"/>`;
  if (lit > 0.01) s += `<path d="M${P(C)} L${P(D)} L${P(E)} L${P(B)} Z M${P(A)} L${P(B)} L${P(C)} Z" fill="#ffd27a" opacity="${n(0.4 * lit * (0.92 + 0.08 * Math.sin(t * 9)))}"/>`;
  for (const p of [C, D]) s += `<line x1="${n(p[0])}" y1="${n(p[1] - 40)}" x2="${n(p[0])}" y2="${n(p[1] + 4)}" stroke="#2e2e36" stroke-width="9" stroke-linecap="round"/>`;
  if (sn > 0.01) { const a = L(C, B, 0.16 * sn + 0.04), b = L(D, E, 0.16 * sn + 0.04); s += `<path d="M${P(C)} L${P(D)} L${P(b)} Q${n((a[0] + b[0]) / 2)},${n((a[1] + b[1]) / 2 + 14)} ${P(a)} Z" fill="#e9eff6" stroke="${INK}" stroke-width="4" stroke-opacity="0.5"/>`; }
  [[0.32, 0.18], [0.52, 0.12], [0.72, 0.22]].forEach(([u, v0], i) => {
    const k = clamp(cut * 3 - i); if (k <= 0) return;
    const p = Q(u, v0), q = Q(u + 0.04, v0 + 0.62 * k);
    s += `<path d="M${P(p)} L${P(q)}" stroke="#d7263d" stroke-width="22" stroke-linecap="round"/><path d="M${P(p)} L${P(q)}" stroke="#101219" stroke-width="11" stroke-linecap="round"/>`;
  });
  s += `<path d="M-330,22 Q-120,-34 120,-8 Q380,-96 700,-56 L700,60 L-330,60 Z" fill="#dfe7f1" stroke="${INK}" stroke-width="5" stroke-opacity="0.6"/>`;
  return s + `</g>`;
}
// footprints(x0, y0, x1, y1, u, o) trail of bare / sock footprints in the snow from (x0, y0) (near, big) to (x1, y1) (far, small);
// u 0..1 = how much of the trail shows. o: {n pairs (default 12), s0, s1 print scale near/far, col}
function footprints(x0, y0, x1, y1, u = 1, o = {}) {
  const N = o.n || 12, s0 = o.s0 || 1, s1 = o.s1 || 0.35, col = o.col || '#7f93b2';
  const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90, px = -(y1 - y0), py = x1 - x0, L = Math.hypot(px, py) || 1;
  let s = '';
  for (let i = 0; i < N * 2; i++) {
    const v = i / (N * 2 - 1); if (v > u) break;
    const sc = s0 + (s1 - s0) * v, side = i % 2 ? 1 : -1, cx = x0 + (x1 - x0) * v + side * 22 * sc * px / L, cy = y0 + (y1 - y0) * v + side * 22 * sc * py / L;
    s += `<g transform="translate(${n(cx)} ${n(cy)}) rotate(${n(ang)}) scale(${n(sc)} ${n(sc * 0.75)})" fill="${col}"><ellipse cx="0" cy="6" rx="15" ry="27"/>` +
      `<circle cx="-10" cy="-29" r="5.5"/><circle cx="-1" cy="-33" r="5"/><circle cx="8" cy="-31" r="4.5"/><circle cx="15" cy="-25" r="4"/></g>`;
  }
  return s;
}
// campfire(x, y, sc, t, o) crossed logs in the snow, (x, y) = ground centre. o: {lit 0..1 flames, smoke 0..1 thin smoke (remains)}
function campfire(x, y, sc = 1, t = 0, o = {}) {
  const lit = o.lit || 0, sm = o.smoke === undefined ? 1 - lit : o.smoke;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><ellipse cx="0" cy="6" rx="130" ry="28" fill="#6b7890" opacity="0.6"/><ellipse cx="0" cy="0" rx="92" ry="18" fill="#2a2420"/>`;
  for (const [a, c] of [[-18, '#5a4030'], [16, '#4a3426'], [-4, '#3c2a1e']]) s += `<rect x="-95" y="-14" width="190" height="26" rx="12" fill="${c}" stroke="${INK}" stroke-width="6" transform="rotate(${a})"/>`;
  for (let i = 0; i < 6; i++) s += `<circle cx="${-60 + i * 24}" cy="${-4 + (i % 2) * 6}" r="5" fill="#ff8a3d" opacity="${n((lit > 0 ? 0.9 : 0.35 * sm) * (0.6 + 0.4 * Math.sin(t * 4 + i * 1.7)))}"/>`;
  if (lit > 0.01) s += flame(-24, -8, 1.1 * lit, t, 0) + flame(26, -6, 0.9 * lit, t, 2) + flame(0, -14, 1.45 * lit, t, 4);
  if (sm > 0.01) for (let i = 0; i < 6; i++) { const ph = (t * 0.32 + i / 6) % 1; s += `<circle cx="${n(12 * Math.sin(t * 0.8 + i) + ph * 50)}" cy="${n(-40 - ph * 400)}" r="${n(16 + ph * 44)}" fill="#9aa6b8" opacity="${n((1 - ph) * 0.45 * sm)}"/>`; }
  return s + `</g>`;
}
// geiger(x, y, sc, t, o) 1950s Geiger counter: box with a dial (needle jitters around o.level 0..1, red zone at the top end),
// trefoil plate and a probe on a cable to the right. (x, y) = box centre (~340*sc wide).
function geiger(x, y, sc = 1, t = 0, o = {}) {
  const lv = clamp((o.level || 0) + (o.level ? 0.06 * Math.sin(t * 37) + 0.05 * Math.sin(t * 23) : 0)), a = (-60 + 120 * lv) * D2R;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-120,-150 Q-120,-236 0,-236 Q120,-236 120,-150" fill="none" stroke="#2a2a30" stroke-width="20" stroke-linecap="round"/>`;
  s += `<path d="M170,40 Q260,150 330,40 Q370,-20 360,-80" fill="none" stroke="#2a2a30" stroke-width="10"/><rect x="330" y="-240" width="56" height="170" rx="20" fill="#8a929c" stroke="${INK}" stroke-width="6" transform="rotate(10 358 -155)"/>`;
  s += celShape({ x: -170, y: -160, w: 340, h: 270, rx: 22 }, '#c9b27a', { sw: 8 });
  s += `<rect x="-132" y="-132" width="264" height="146" rx="12" fill="#f2efe6" stroke="${INK}" stroke-width="6"/>`;
  const R = (r, ang) => `${n(r * Math.sin(ang))},${n(-5 - r * Math.cos(ang))}`;
  s += `<path d="M${R(105, -60 * D2R)} A105,105 0 0 1 ${R(105, 60 * D2R)}" fill="none" stroke="${INK}" stroke-width="5"/><path d="M${R(105, 30 * D2R)} A105,105 0 0 1 ${R(105, 60 * D2R)}" fill="none" stroke="#d7263d" stroke-width="12"/>`;
  for (let i = 0; i <= 10; i++) { const g = (-60 + 12 * i) * D2R; s += `<path d="M${R(92, g)} L${R(106, g)}" stroke="${INK}" stroke-width="4"/>`; }
  s += `<path d="M0,-5 L${R(98, a)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-5" r="11" fill="${INK}"/>`;
  s += `<circle cx="0" cy="62" r="30" fill="#ffd23f" stroke="${INK}" stroke-width="5"/>`;
  for (let k = 0; k < 3; k++) { const a0 = (k * 120 - 120) * D2R, a1 = a0 + 60 * D2R, p = (r, g) => `${n(r * Math.cos(g))},${n(62 + r * Math.sin(g))}`; s += `<path d="M${p(8, a0)} L${p(25, a0)} A25,25 0 0 1 ${p(25, a1)} L${p(8, a1)} A8,8 0 0 0 ${p(8, a0)} Z" fill="${INK}"/>`; }
  s += `<circle cx="0" cy="62" r="4.5" fill="${INK}"/><circle cx="-110" cy="62" r="18" fill="#2a2a30" stroke="${INK}" stroke-width="4"/><circle cx="110" cy="62" r="18" fill="#2a2a30" stroke="${INK}" stroke-width="4"/>`;
  return s + `</g>`;
}
// slopeSection(x, y, sc, t, o) diagram: cross-section of the snowy slope with the tent dug into a cut (the 2021 explanation),
// centre (x, y), ~1040*sc wide. o: {load 0..1 wind-blown snow piling above the cut, wind 0..1 arrows + flying snow, crack 0..1,
// slide 0..1 the slab drops onto the tent (it flattens), sleepers 1 little heads in the tent, angle 1 dashed horizontal + arc}
function slopeSection(x, y, sc = 1, t = 0, o = {}) {
  const ld = clamp(o.load || 0), sl = eio(clamp(o.slide || 0)), cr = clamp(o.crack || 0), wd = o.wind || 0;
  const Y = (X) => 200 - 0.4 * (X + 480), cL = -230, cR = -20, py = Y(cL);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-520,${Y(-520)} L${cL},${py} L${cR},${py} L${cR},${Y(cR)} L520,${Y(520)} L520,420 L-520,420 Z" fill="#e3eaf3" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-520,${Y(-520) + 125} L520,${Y(520) + 125} L520,420 L-520,420 Z" fill="#5d667a" stroke="${INK}" stroke-width="5"/>`;
  if (o.angle) s += `<path d="M-500,${Y(-500)} L-180,${Y(-500)}" stroke="#ffd27a" stroke-width="6" stroke-dasharray="20 12"/><path d="M-330,${Y(-500)} A170,170 0 0 0 ${n(-500 + 170 * Math.cos(0.38))},${n(Y(-500) - 170 * Math.sin(0.38))}" fill="none" stroke="#ffd27a" stroke-width="7"/>`;
  const ax = -125, ay = py - 112 + 80 * sl;
  s += `<path d="M-215,${py} L${n(ax - 30 * sl)},${n(ay)} L-35,${py} Z" fill="#b8a47a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  if (o.sleepers) ['#3f6f8a', '#8a5a3a', '#5a7a3a'].forEach((c, i) => { const hx = -170 + i * 45; s += `<circle cx="${hx}" cy="${py - 12}" r="12" fill="#e3cbb0" stroke="${INK}" stroke-width="4"/><path d="M${hx - 13},${py - 15} Q${hx},${py - 34} ${hx + 13},${py - 15} Z" fill="${c}" stroke="${INK}" stroke-width="3"/>`; });
  if (ld > 0.02) {
    const Lw = 330, p0 = [cR, Y(cR)], p1 = [cR + Lw, Y(cR + Lw)], dx = -175 * sl, dy = 95 * sl * sl + 35 * sl;
    const top = [[cR + Lw, Y(cR + Lw) - 8 * ld], [cR + 60, Y(cR + 60) - 64 * ld], [cR - 6 * ld, Y(cR) - 56 * ld]];
    if (sl > 0.01) s += `<path d="M${p0[0]},${p0[1]} L${p1[0]},${p1[1]}" stroke="#b9c6d8" stroke-width="12"/>`;
    s += `<g transform="translate(${n(dx)} ${n(dy)}) rotate(${n(-12 * sl)} ${cR} ${Y(cR)})"><path d="M${p0[0]},${n(p0[1] + 22)} L${p1[0]},${n(p1[1] + 22)} L${n(top[0][0])},${n(top[0][1])} L${n(top[1][0])},${n(top[1][1])} L${n(top[2][0])},${n(top[2][1])} Z" fill="#f6f9fd" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    if (cr > 0) s += `<path d="M${cR + Lw - 10},${n(Y(cR + Lw - 10) - 8)} l-12,14 l10,8 l-14,16" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="${n(60 * cr)} 80"/><path d="M${cR + 10},${n(Y(cR + 10) + 20)} L${cR + Lw - 20},${n(Y(cR + Lw - 20) + 20)}" stroke="${INK}" stroke-width="4" stroke-dasharray="${n(16 * cr)} 12"/>`;
    s += `</g>`;
  }
  if (wd > 0.01) {
    for (let i = 0; i < 3; i++) { const ph = (t * 0.7 + i / 3) % 1, X = 480 - 420 * ph, yy = Y(X) - 90 - i * 55; s += `<g transform="translate(${n(X)} ${n(yy)}) rotate(${n(-21.8 + 180)})" opacity="${n(wd * Math.sin(ph * Math.PI))}"><path d="M-70,0 L50,0 M50,0 L28,-16 M50,0 L28,16" stroke="#9fc3ff" stroke-width="9" stroke-linecap="round" fill="none"/></g>`; }
    const r = rng(7);
    for (let i = 0; i < 26; i++) { const ph = (t * (0.5 + 0.3 * r()) + r()) % 1, X = 500 - 520 * ph, yy = Y(X) - 20 - r() * 170 + 60 * ph; s += `<circle cx="${n(X)}" cy="${n(yy)}" r="${n(3 + r() * 4)}" fill="#ffffff" opacity="${n(wd * 0.8)}"/>`; }
  }
  return s + `</g>`;
}
// simScreen(x, y, sc, t, o) computer monitor (2021) running a particle snow simulation: a block of white particles slides down
// a slope onto a little tent. (x, y) = screen centre (~660*sc wide). o: {u 0..1 slide progress (default loops with t), code 1
// shows scrolling code lines instead, title}
function simScreen(x, y, sc = 1, t = 0, o = {}) {
  const u = o.u === undefined ? (t * 0.3) % 1 : clamp(o.u);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-40,206 L-64,290 L64,290 L40,206 Z" fill="#33343c" stroke="${INK}" stroke-width="6"/><rect x="-150" y="284" width="300" height="24" rx="10" fill="#33343c" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-330" y="-222" width="660" height="432" rx="22" fill="#26272e" stroke="${INK}" stroke-width="8"/><rect x="-302" y="-194" width="604" height="376" rx="8" fill="#0d2238"/>`;
  if (o.code) {
    const r = rng(11), cols = ['#7fd1ff', '#9fe8bf', '#ffd27a', '#c9b8ff'];
    for (let i = 0; i < 12; i++) { const yy = -160 + i * 30 - (t * 30) % 30; if (yy < -175 || yy > 165) continue; let xx = -270 + (i % 3) * 30; for (let j = 0; j < 3; j++) { const w = 40 + r() * 120; s += `<rect x="${n(xx)}" y="${n(yy)}" width="${n(w)}" height="14" rx="6" fill="${cols[(i + j) % 4]}" opacity="0.85"/>`; xx += w + 16; } }
  } else {
    for (let gx = -280; gx < 300; gx += 56) s += `<line x1="${gx}" y1="-190" x2="${gx}" y2="178" stroke="#183450" stroke-width="2"/>`;
    const Ys = (X) => 150 - (X + 280) * 0.375;
    s += `<path d="M-300,${n(Ys(-300))} L300,${n(Ys(300))} L300,178 L-300,178 Z" fill="#1d3f60"/><path d="M-300,${n(Ys(-300))} L300,${n(Ys(300))}" stroke="#7fd1ff" stroke-width="4"/>`;
    s += `<path d="M-232,${n(Ys(-232))} L-200,${n(Ys(-200) - 40)} L-168,${n(Ys(-168))} Z" fill="#ffd27a" stroke="#ffd27a" stroke-width="2" opacity="0.9"/>`;
    const r = rng(2021);
    for (let i = 0; i < 130; i++) {
      const a = r(), b = r(), r1 = r(), r2 = r();
      let X = -10 + a * 190 - 240 * eio(u) * (0.85 + 0.3 * r1); const pile = -228 + 70 * r2;
      let h = b * 38 * (1 - 0.4 * u); if (X < pile) { h = Math.max(0, (X - pile) * -0.2) * 0 + b * 30 * (0.4 + 0.6 * r2) + 6; X = pile; }
      s += `<circle cx="${n(X)}" cy="${n(Ys(X) - 5 - h)}" r="5" fill="#eaf4ff"/>`;
    }
  }
  s += `<text x="-280" y="-160" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="24" fill="#7fd1ff">${o.title || 'SIM · NIEVE'}</text>`;
  s += `<path d="M-302,-194 L-120,-194 L-302,40 Z" fill="#ffffff" opacity="0.05"/>`;
  return s + `</g>`;
}
// crashCar(x, y, sc, t, o) 1970s crash-test sedan (side view, nose right) against a striped barrier; (x, y) = ground under the car
// centre. o: {drive 0..1 approach from the left (eased), crush 0..1 the front crumples against the wall + debris}
function crashCar(x, y, sc = 1, t = 0, o = {}) {
  const cr = clamp(o.crush || 0), dv = o.drive === undefined ? 1 : clamp(o.drive), off = -560 * (1 - eo(dv));
  const Rr = -320 + 95 * cr + off, N = 300 + off, Ln = N - Rr, cid = uid('cb');
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><line x1="-700" y1="0" x2="520" y2="0" stroke="${INK}" stroke-width="6"/>`;
  s += `<defs><clipPath id="${cid}"><rect x="306" y="-330" width="100" height="330"/></clipPath></defs><rect x="306" y="-330" width="100" height="330" fill="#ffd23f"/><g clip-path="url(#${cid})">`;
  for (let i = 0; i < 8; i++) s += `<path d="M306,${-330 + i * 60} l100,-60 l0,30 l-100,60 Z" fill="${INK}"/>`;
  s += `</g><rect x="306" y="-330" width="100" height="330" fill="none" stroke="${INK}" stroke-width="7"/>`;
  const hood = N - 140 + 60 * cr, zig = cr > 0.02 ? Array.from({ length: 6 }, (_, i) => `L${n(hood + (N - hood) * (i + 1) / 6)},${n(-150 + (i % 2 ? -14 : 10) * cr)}`).join(' ') : `L${n(N)},-150`;
  s += celShape({ d: `M${n(Rr)},-50 L${n(Rr)},-140 Q${n(Rr)},-160 ${n(Rr + 30)},-160 L${n(Rr + 0.22 * Ln)},-160 L${n(Rr + 0.32 * Ln)},-250 L${n(Rr + 0.62 * Ln)},-250 L${n(hood - 10)},-160 L${n(hood)},-150 ${zig} L${n(N)},-60 Q${n(N)},-50 ${n(N - 20)},-50 Z`, size: 90 }, '#7a9cb8', { sw: 7 });
  s += `<path d="M${n(Rr + 0.35 * Ln)},-236 L${n(Rr + 0.46 * Ln)},-236 L${n(Rr + 0.46 * Ln)},-168 L${n(Rr + 0.27 * Ln)},-168 Z M${n(Rr + 0.5 * Ln)},-236 L${n(Rr + 0.6 * Ln)},-236 L${n(Rr + 0.68 * Ln)},-168 L${n(Rr + 0.5 * Ln)},-168 Z" fill="#a9c6db" stroke="${INK}" stroke-width="5"/>`;
  for (const [cx, cy] of [[Rr + 0.42 * Ln, -110], [Rr + 0.48 * Ln, -258]]) s += `<circle cx="${n(cx)}" cy="${cy}" r="22" fill="#ffd23f" stroke="${INK}" stroke-width="4"/><path d="M${n(cx)},${cy} L${n(cx)},${cy - 22} A22,22 0 0 1 ${n(cx + 22)},${cy} Z M${n(cx)},${cy} L${n(cx)},${cy + 22} A22,22 0 0 1 ${n(cx - 22)},${cy} Z" fill="${INK}"/>`;
  for (const wx of [Rr + 0.2 * Ln, Rr + 0.8 * Ln]) s += `<circle cx="${n(wx)}" cy="-42" r="44" fill="#2a2a30" stroke="${INK}" stroke-width="6"/><circle cx="${n(wx)}" cy="-42" r="18" fill="#9aa2ac"/>`;
  if (cr > 0.05) { const r = rng(5); for (let i = 0; i < 9; i++) { const k = clamp(cr * 1.3), dx = (r() * 160 - 40) * k, dy = (-r() * 200) * k + 120 * k * k; s += `<rect x="${n(N - 10 + dx)}" y="${n(-150 + dy)}" width="${n(10 + r() * 14)}" height="${n(6 + r() * 8)}" fill="#c9d4e2" stroke="${INK}" stroke-width="3" transform="rotate(${n(r() * 90)} ${n(N + dx)} ${n(-150 + dy)})"/>`; } }
  return s + `</g>`;
}
// clapper(x, y, sc, t, o) film clapperboard, (x, y) = slate centre (~420*sc wide); red/white striped sticks (the red clue).
// o: {open 0..1 stick angle (0 = shut), title, sub, take}
function clapper(x, y, sc = 1, t = 0, o = {}) {
  const ang = -30 * (o.open === undefined ? 0.6 : clamp(o.open)), c1 = uid('cl'), c2 = uid('cl');
  const stripes = (y0, h) => Array.from({ length: 9 }, (_, i) => `<path d="M${-230 + i * 56},${y0} l30,0 l-30,${h} l-30,0 Z" fill="#d7263d"/>`).join('');
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += celShape({ x: -210, y: -120, w: 420, h: 280, rx: 12 }, '#24262c', { sw: 8 });
  s += `<path d="M-190,-14 L190,-14 M-190,74 L190,74 M0,74 L0,150" stroke="#e8e4da" stroke-width="4"/>`;
  s += `<text x="0" y="-38" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="62" fill="#f2efe6">${o.title || 'FROZEN'}</text>`;
  s += `<text x="-95" y="126" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="32" fill="#e8e4da">${o.sub || '2013'}</text><text x="95" y="126" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="32" fill="#e8e4da">${o.take || 'NIEVE'}</text>`;
  s += `<defs><clipPath id="${c1}"><rect x="-210" y="-162" width="420" height="42"/></clipPath><clipPath id="${c2}"><rect x="-210" y="-206" width="420" height="42"/></clipPath></defs>`;
  s += `<rect x="-210" y="-162" width="420" height="42" fill="#f2efe6"/><g clip-path="url(#${c1})">${stripes(-162, 42)}</g><rect x="-210" y="-162" width="420" height="42" fill="none" stroke="${INK}" stroke-width="7"/>`;
  s += `<g transform="rotate(${n(ang)} -210 -164)"><rect x="-210" y="-206" width="420" height="42" fill="#f2efe6"/><g clip-path="url(#${c2})">${stripes(-206, 42)}</g><rect x="-210" y="-206" width="420" height="42" fill="none" stroke="${INK}" stroke-width="7"/></g>`;
  return s + `<circle cx="-198" cy="-164" r="10" fill="#9aa2ac" stroke="${INK}" stroke-width="4"/></g>`;
}
// ribXray(x, y, sc, t, o) x-ray film of a rib cage (no gore): pale ribs on blue-black film; o.crack 0..1 draws fracture zig-zags
// (with a warm marker ring) on two ribs. (x, y) = film centre (~520*sc wide).
function ribXray(x, y, sc = 1, t = 0, o = {}) {
  const cr = clamp(o.crack || 0), bone = '#cfe6f5';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><rect x="-260" y="-330" width="520" height="660" rx="16" fill="#0e1a2a" stroke="${INK}" stroke-width="8"/><rect x="-236" y="-306" width="472" height="612" rx="10" fill="#14304a"/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="-15" y="${-262 + i * 46}" width="30" height="36" rx="9" fill="${bone}" opacity="0.85"/>`;
  s += `<path d="M-16,-236 Q-110,-268 -200,-244 M16,-236 Q110,-268 200,-244" fill="none" stroke="${bone}" stroke-width="14" stroke-linecap="round"/>`;
  for (let i = 0; i < 7; i++) { const y0 = -200 + i * 58; s += `<path d="M-18,${y0} C-120,${y0 - 34} -206,${y0 + 6} -192,${y0 + 72} M18,${y0} C120,${y0 - 34} 206,${y0 + 6} 192,${y0 + 72}" fill="none" stroke="${bone}" stroke-width="13" stroke-linecap="round" opacity="${n(0.95 - i * 0.05)}"/>`; }
  if (cr > 0) for (const [cx, cy] of [[-176, -60], [168, 58]]) {
    s += `<path d="M${cx - 14},${cy - 16} l10,8 l-8,7 l12,6 l-6,10" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-dasharray="${n(70 * cr)} 90"/>`;
    if (cr > 0.6) s += `<circle cx="${cx}" cy="${cy}" r="${n(40 + 4 * Math.sin(t * 5))}" fill="none" stroke="#ffd27a" stroke-width="6" stroke-dasharray="14 10" opacity="${n((cr - 0.6) / 0.4)}"/>`;
  }
  return s + `<text x="-212" y="-268" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="28" fill="${bone}" opacity="0.7">1959</text></g>`;
}
// uralMap(t, o) sepia map insert of the northern Urals (generic shapes, no flags): mountain chain, river, places. o: {route [t0, t1]
// draws the route Sverdlovsk -> Ivdel -> Vizhai -> the pass between t0 and t1, pin t0 (pin + rings at the pass)}
const MAPU = { SVERDLOVSK: [610, 1300], IVDEL: [600, 840], VIZHAI: [660, 700], OTORTEN: [400, 470], PASS: [430, 590] };
function uralMap(t, o = {}) {
  let s = `<rect x="110" y="380" width="860" height="1060" rx="10" fill="#d8c8a0" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M760,400 Q700,560 740,700 Q790,860 700,1000 Q640,1120 730,1300 Q760,1380 740,1440" fill="none" stroke="#8fb0bc" stroke-width="9"/><path d="M600,840 Q660,900 700,1000" fill="none" stroke="#8fb0bc" stroke-width="6"/>`;
  for (let i = 0; i < 18; i++) { const yy = 440 + i * 54, xx = 410 + 40 * Math.sin(i * 0.55) + Math.max(0, i - 9) * 10; s += `<path d="M${n(xx - 32)},${n(yy + 22)} L${n(xx)},${n(yy - 24)} L${n(xx + 32)},${n(yy + 22)}" fill="#b9a678" stroke="#6a5a40" stroke-width="5" stroke-linejoin="round"/>`; }
  s += `<text x="0" y="0" transform="translate(290 930) rotate(-90)" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="36" fill="#4a3f30">MONTES URALES</text>`;
  for (const nm of ['SVERDLOVSK', 'IVDEL', 'VIZHAI', 'OTORTEN']) { const [px, py] = MAPU[nm]; s += `<circle cx="${px}" cy="${py}" r="10" fill="#3a2f25"/><text x="${px + 20}" y="${py + 10}" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#2a2420">${nm}</text>`; }
  if (o.route) {
    const pts = ['SVERDLOVSK', 'IVDEL', 'VIZHAI', 'PASS'].map((k) => MAPU[k]); let Ltot = 0;
    for (let i = 1; i < pts.length; i++) Ltot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const u = clamp((t - o.route[0]) / Math.max(0.05, o.route[1] - o.route[0]));
    if (u > 0) s += `<path d="M${pts.map((p) => p.join(',')).join(' L')}" fill="none" stroke="#1c1c1e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${n(Ltot * u)} ${n(Ltot)}"/>`;
  }
  if (o.pin !== undefined && t >= o.pin) {
    const [px, py] = MAPU.PASS, k = clamp((t - o.pin) / 0.25), ph = ((t - o.pin) * 0.8) % 1;
    s += `<circle cx="${px}" cy="${py}" r="${n(20 + 90 * ph)}" fill="none" stroke="#d7263d" stroke-width="5" opacity="${n(1 - ph)}"/>`;
    s += `<g transform="translate(${px} ${py}) scale(${n(k)})"><path d="M0,0 L-18,-44 A24,24 0 1 1 18,-44 Z" fill="#d7263d" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-58" r="9" fill="#f2efe6"/></g>`;
  }
  return s;
}
// valenki(x, y, sc, ang, col) Russian felt winter boot, (x, y) = sole centre
function valenki(x, y, sc = 1, ang = 0, col = '#5e5248') {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">` + celShape({ d: 'M-40,-200 L40,-200 L44,-40 Q92,-30 100,0 L100,20 L-44,20 Q-54,0 -46,-40 Z', size: 50 }, col, { sw: 7 }) +
    `<path d="M-38,-190 L38,-190" stroke="${mixHex(col, '#ffffff', 0.3)}" stroke-width="10"/></g>`;
}
// parkaPile(x, y, sc, col) a winter coat left folded on the floor (fur collar), (x, y) = bottom centre
function parkaPile(x, y, sc = 1, col = '#4a5a6a') {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">` + celShape({ d: 'M-150,0 Q-170,-60 -120,-90 Q-40,-120 60,-100 Q150,-90 160,-30 L150,0 Z', size: 70 }, col, { sw: 7 }) +
    `<path d="M-120,-88 Q-60,-140 10,-112 Q-40,-96 -110,-70 Z" fill="#d9c9a8" stroke="${INK}" stroke-width="5"/><path d="M40,-60 Q100,-70 140,-20 M-60,-40 L-60,-4" fill="none" stroke="${mixHex(col, '#000000', 0.3)}" stroke-width="6" stroke-linecap="round"/>` +
    `<circle cx="-20" cy="-60" r="7" fill="#c9a24a" stroke="${INK}" stroke-width="3"/><circle cx="-20" cy="-30" r="7" fill="#c9a24a" stroke="${INK}" stroke-width="3"/></g>`;
}
// knitHat(gx, gy, sc, col) wool beanie with a pompom for a guy at (gx, gy, sc) (wear, attached by make.py)
function knitHat(gx, gy, sc, col = '#3f6f8a') {
  const lt = mixHex(col, '#ffffff', 0.35), dk = mixHex(col, '#000000', 0.25);
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-76,-330 Q-80,-404 0,-406 Q80,-404 78,-326 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M-40,-392 Q-44,-366 -40,-344 M0,-404 L0,-344 M40,-392 Q44,-366 40,-344" stroke="${dk}" stroke-width="4" fill="none"/>` +
    `<rect x="-82" y="-350" width="164" height="30" rx="13" fill="${lt}" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-414" r="22" fill="${lt}" stroke="${INK}" stroke-width="6"/></g>`;
}
// snowFall(density, o) wind-blown snow over the whole frame (drawn above the darkness, like rainStreaks).
// o: {wind px/s sideways (default -260), speed px/s down (default 260), col}
function snowFall(density = 1, o = {}) {
  const rr = rng(29), t = LX.t, col = o.col || '#eef3ff', wind = o.wind === undefined ? -260 : o.wind, sp = o.speed || 260;
  let s = '';
  for (let i = 0; i < 80 * density; i++) {
    const z = 0.5 + rr(), x0 = rr() * 2400, y0 = rr() * 2200;
    const y = ((y0 + t * sp * z) % 2200) - 140, x = ((x0 + t * wind * z + 30 * Math.sin(t * 1.3 + i)) % 2400 + 2400) % 2400 - 660;
    s += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(2.2 * z + 1)}"/>`;
  }
  return lightFx(`<g fill="${col}" opacity="0.75">${s}</g>`);
}
// ---- added 2026-12-03 (elephant + mouse myth) ----
// elephant(x,y,sc,t,o) cartoon elephant, (x,y) = feet on the ground, faces right, ~700*sc wide, head top ~y-570*sc.
// o: {mood:'happy'|'scared'|'worried'|'smug'|'calm', flip, walk 0..1 (leg swing), trunk 0..1 (0 down, 1 raised trumpet),
//     lift 0..1 (rears up on the back legs), col}
function elephant(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const mood = o.mood || 'happy', fl = o.flip ? -1 : 1, up = clamp(o.trunk || 0), walk = o.walk || 0, lift = o.lift || 0;
  const col = o.col || '#9ea7bb', dark = mixHex(col, '#000000', 0.2), ph = t * 7, bob = walk * Math.abs(Math.sin(ph)) * 8;
  const shiver = mood === 'scared' ? Math.sin(t * 60) * 3 : 0;
  let s = `<g transform="translate(${n(x + shiver)} ${n(y)}) scale(${n(sc * fl)} ${n(sc)})"><g transform="rotate(${n(-lift * 16)} -200 0)">`;
  const leg = (lx, phs, c) => {
    const a = walk * Math.sin(ph + phs) * 16;
    let g = `<g transform="rotate(${n(a)} ${lx} -250)">` + celShape({ x: lx - 50, y: -270, w: 100, h: 272, rx: 34 }, c, { sw: 8 });
    for (const dx of [-26, 0, 26]) g += `<ellipse cx="${lx + dx}" cy="-12" rx="11" ry="8" fill="#f4efe4" stroke="${INK}" stroke-width="3"/>`;
    return g + `</g>`;
  };
  const tl = Math.sin(t * 4) * 10;
  s += `<path d="M-280,-400 q${n(-50 + tl)},60 ${n(-34 + tl)},150" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`;
  s += `<path d="M${n(-314 + tl * 1.6)},-258 l-16,34 l30,-6 z" fill="${INK}"/>`;
  s += leg(-140, 0, dark) + leg(150, Math.PI, dark);
  s += `<g transform="translate(0 ${n(-bob)})">`;
  s += celShape({ cx: -20, cy: -370, rx: 280, ry: 195 }, col, { sw: 9 });
  s += `<path d="M-180,-300 q20,14 40,0 M-60,-250 q20,14 40,0" fill="none" stroke="${dark}" stroke-width="5" stroke-linecap="round"/></g>`;
  s += leg(-205, Math.PI, col) + leg(85, 0, col);
  s += `<g transform="translate(0 ${n(-bob)})">`;
  s += celShape({ cx: 255, cy: -430, r: 140 }, col, { sw: 9 });
  // trunk: base under the face, tip moves from down to raised
  const sw = Math.sin(t * 3) * 14 * (1 - up), tx = 395 + 120 * up + sw, ty = -80 - 600 * up;
  const c1x = 410 + 40 * up, c1y = -300 - 150 * up, c2x = 380 + 160 * up + sw * 0.5, c2y = -170 - 400 * up;
  const tp = `M335,-400 C${n(c1x)},${n(c1y)} ${n(c2x)},${n(c2y)} ${n(tx)},${n(ty)}`;
  s += `<path d="${tp}" fill="none" stroke="${INK}" stroke-width="80" stroke-linecap="round"/><path d="${tp}" fill="none" stroke="${col}" stroke-width="62" stroke-linecap="round"/>`;
  s += `<ellipse cx="${n(tx)}" cy="${n(ty)}" rx="30" ry="18" fill="${dark}" stroke="${INK}" stroke-width="6" transform="rotate(${n(-60 * up)} ${n(tx)} ${n(ty)})"/>`;
  for (let i = 1; i < 4; i++) { const u = 0.25 + i * 0.15, px = 335 + (c1x - 335) * u * 2 * (1 - u) + (c2x - 335) * u * u, py = -400 + (c1y + 400) * u * 2 * (1 - u) + (c2y + 400) * u * u; s += `<path d="M${n(px - 22)},${n(py)} q22,10 44,0" fill="none" stroke="${dark}" stroke-width="5" stroke-linecap="round"/>`; }
  s += `<path d="M318,-352 q40,40 92,26 q-48,-6 -74,-42 z" fill="#fbf7ea" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  // ear (flaps)
  const fx = 1 + 0.08 * Math.sin(t * (mood === 'scared' ? 16 : 3));
  s += `<g transform="translate(175 -430) scale(${n(fx)} 1)">` + celShape({ d: 'M10,-130 C-110,-150 -140,10 -90,90 C-60,140 20,130 30,70 Z', size: 110 }, col, { sw: 9 });
  s += `<path d="M-10,-100 C-95,-105 -110,10 -70,70 C-45,100 5,90 10,55 Z" fill="${mixHex(col, '#f29bb0', 0.45)}"/></g>`;
  // face
  const ex = 300, ey = -470;
  if (mood === 'scared') {
    s += `<circle cx="${ex}" cy="${ey}" r="30" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="${ex + 6}" cy="${ey + 2}" r="7" fill="${INK}"/>`;
    s += `<path d="M${ex - 30},${ey - 50} q30,-22 60,-4" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    s += `<path d="M${ex + 56},${ey - 40} q10,22 0,30 q-10,-8 0,-30" fill="#9fe2ff" stroke="${INK}" stroke-width="3"/>`;
    s += `<ellipse cx="300" cy="-338" rx="16" ry="20" fill="${INK}"/>`;
  } else {
    s += `<circle cx="${ex}" cy="${ey}" r="20" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${ex + 5}" cy="${ey + 2}" r="9" fill="${INK}"/><circle cx="${ex + 8}" cy="${ey - 2}" r="3" fill="#fff"/>`;
    if (mood === 'smug' || mood === 'calm') s += `<path d="M${ex - 22},${ey - 4} L${ex + 22},${ey - 6}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${ex - 22},${ey - 6} Q${ex},${ey - 30} ${ex + 22},${ey - 8} Z" fill="${col}"/>`;
    if (mood === 'worried') s += `<path d="M${ex - 26},${ey - 40} q26,-8 52,8" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    s += mood === 'worried' ? `<path d="M285,-336 q15,-10 30,0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
      : `<path d="M282,-345 q18,16 36,0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  }
  s += `<ellipse cx="${ex - 40}" cy="${ey + 40}" rx="16" ry="9" fill="#f29bb0" opacity="0.6"/>`;
  return s + `</g></g></g>`;
}
// mouse(x,y,sc,t,o) little grey mouse, (x,y) = feet, faces right, ~300*sc wide. o: {mood:'happy'|'smug'|'scared'|'peek', run, flip, col}
function mouse(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const mood = o.mood || 'happy', col = o.col || '#b6b6c6', run = o.run ? 1 : 0, bob = run * Math.abs(Math.sin(t * 22)) * 10;
  let s = `<g transform="translate(${n(x)} ${n(y - bob)}) scale(${n((o.flip ? -1 : 1) * sc)} ${n(sc)})">`;
  const tw = Math.sin(t * 6) * 14;
  s += `<path d="M-62,-34 C-130,-20 ${n(-140 + tw)},-100 ${n(-205 + tw)},-80" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M-62,-34 C-130,-20 ${n(-140 + tw)},-100 ${n(-205 + tw)},-80" fill="none" stroke="#f2a7b8" stroke-width="4" stroke-linecap="round"/>`;
  for (const [lx, p] of [[-35, 0], [35, Math.PI]]) { const d = run * Math.sin(t * 22 + p) * 14; s += `<ellipse cx="${n(lx + d)}" cy="-6" rx="16" ry="8" fill="#f2a7b8" stroke="${INK}" stroke-width="4"/>`; }
  s += `<circle cx="38" cy="-112" r="30" fill="${col}" stroke="${INK}" stroke-width="6"/><circle cx="38" cy="-112" r="17" fill="#f2a7b8"/>`;
  s += celShape({ cx: 0, cy: -48, rx: 72, ry: 46 }, col, { sw: 7 });
  s += celShape({ d: 'M40,-100 C80,-108 120,-74 132,-58 C110,-40 70,-30 44,-36 C20,-50 22,-90 40,-100 Z', size: 36 }, col, { sw: 7 });
  s += `<circle cx="78" cy="-118" r="32" fill="${col}" stroke="${INK}" stroke-width="6"/><circle cx="78" cy="-118" r="19" fill="#f2a7b8"/>`;
  s += `<circle cx="134" cy="-58" r="10" fill="#ff7fa0" stroke="${INK}" stroke-width="4"/>`;
  for (const dy of [-10, 2]) s += `<path d="M118,${-56 + dy} l40,${dy * 1.5 - 6}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  if (mood === 'scared') s += `<circle cx="88" cy="-74" r="13" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="91" cy="-74" r="5" fill="${INK}"/><ellipse cx="104" cy="-42" rx="7" ry="9" fill="${INK}"/>`;
  else {
    s += `<circle cx="90" cy="-74" r="8" fill="${INK}"/><circle cx="92" cy="-77" r="2.5" fill="#fff"/>`;
    if (mood === 'smug') s += `<path d="M78,-80 L102,-80" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M96,-44 q12,6 18,-6" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    else s += `<path d="M94,-46 q10,10 20,0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
// dungBall(x,y,sc,t,lift) lumpy ball of elephant poop with straw + two orbiting flies, (x,y) = bottom centre; lift 0..1 raises it
function dungBall(x, y, sc = 1, t = 0, lift = 0) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y - lift * 150 * sc)}) scale(${n(sc)})">`;
  s += celShape({ d: 'M-110,-40 C-130,-120 -60,-200 10,-196 C90,-200 140,-120 118,-40 C110,0 60,6 0,4 C-60,6 -104,0 -110,-40 Z', size: 110 }, '#7a5230', { sw: 8 });
  for (const [a, b, c, d] of [[-70, -120, -30, -100], [20, -160, 60, -140], [-20, -60, 30, -70], [50, -80, 90, -100], [-90, -70, -60, -50]]) s += `<path d="M${a},${b} L${c},${d}" stroke="#e1c066" stroke-width="7" stroke-linecap="round"/>`;
  for (const [cx, cy] of [[-40, -150], [70, -50], [-80, -100]]) s += `<circle cx="${cx}" cy="${cy}" r="14" fill="#5e3d22"/>`;
  for (let i = 0; i < 2; i++) { const a = t * 6 + i * 3.1, fx = Math.cos(a) * 150, fy = -230 + Math.sin(a * 1.3) * 40; s += `<ellipse cx="${n(fx - 6)}" cy="${n(fy - 10)}" rx="9" ry="6" fill="#dff4ff" stroke="${INK}" stroke-width="2"/><circle cx="${n(fx)}" cy="${n(fy)}" r="8" fill="${INK}"/>`; }
  return s + `</g>`;
}
// beehiveFence(x0,y,w,t,o) farm fence of posts + wire with box beehives hanging between them and bees buzzing, y = ground.
// o: {hives (default by width), buzz 0..1}
function beehiveFence(x0, y, w, t = 0, o = {}) {
  const gap = 300, cnt = Math.max(2, Math.round(w / gap)), buzz = o.buzz === undefined ? 1 : o.buzz;
  let s = '';
  for (let i = 0; i <= cnt; i++) { const px = x0 + i * w / cnt; s += celShape({ x: px - 18, y: y - 380, w: 36, h: 380, rx: 6 }, '#9a6534', { sw: 6 }); }
  s += `<path d="M${x0},${y - 330} L${x0 + w},${y - 330}" stroke="${INK}" stroke-width="6"/><path d="M${x0},${y - 180} L${x0 + w},${y - 180}" stroke="${INK}" stroke-width="4" stroke-dasharray="14 10"/>`;
  const r = rng(11);
  for (let i = 0; i < cnt; i++) {
    const hx = x0 + (i + 0.5) * w / cnt, sw = Math.sin(t * 2 + i) * 4;
    s += `<g transform="rotate(${n(sw)} ${n(hx)} ${y - 330})"><line x1="${n(hx - 40)}" y1="${y - 330}" x2="${n(hx - 40)}" y2="${y - 290}" stroke="${INK}" stroke-width="4"/><line x1="${n(hx + 40)}" y1="${y - 330}" x2="${n(hx + 40)}" y2="${y - 290}" stroke="${INK}" stroke-width="4"/>`;
    s += celShape({ x: hx - 70, y: y - 290, w: 140, h: 110, rx: 8 }, '#f2c14e', { sw: 6 });
    s += `<rect x="${n(hx - 80)}" y="${y - 300}" width="160" height="22" rx="5" fill="#c98a2b" stroke="${INK}" stroke-width="5"/><rect x="${n(hx - 20)}" y="${y - 205}" width="40" height="10" rx="4" fill="${INK}"/></g>`;
    for (let b = 0; b < 4; b++) {
      const a = t * (3 + r()) + b * 1.6 + i, bx = hx + Math.cos(a) * (90 + 30 * r()) * buzz, by = y - 240 + Math.sin(a * 1.7) * 70 * buzz - 40 * buzz;
      s += `<ellipse cx="${n(bx - 4)}" cy="${n(by - 12)}" rx="9" ry="6" fill="#e8f7ff" stroke="${INK}" stroke-width="2"/><ellipse cx="${n(bx)}" cy="${n(by)}" rx="13" ry="9" fill="#ffd23f" stroke="${INK}" stroke-width="3"/><line x1="${n(bx)}" y1="${n(by - 8)}" x2="${n(bx)}" y2="${n(by + 8)}" stroke="${INK}" stroke-width="4"/>`;
    }
  }
  return s;
}
// visionCone(x,y,len,ang,spread,col,op) translucent sight cone from an eye at (x,y), ang in degrees (0 = right, 90 = down)
function visionCone(x, y, len, ang, spread = 40, col = '#7ee0ff', op = 0.35) {
  const a0 = (ang - spread / 2) * D2R, a1 = (ang + spread / 2) * D2R;
  return `<path d="M${n(x)},${n(y)} L${n(x + Math.cos(a0) * len)},${n(y + Math.sin(a0) * len)} A${n(len)},${n(len)} 0 0 1 ${n(x + Math.cos(a1) * len)},${n(y + Math.sin(a1) * len)} Z" fill="${col}" fill-opacity="${op}" stroke="${col}" stroke-width="6" stroke-dasharray="18 12"/>`;
}
// ---- 2026-12-03 Historias Club #9 (Frank Abagnale / "Atrápame si puedes"): pilot, lab coat, kepi, cheque, inmate card,
// typed sheet, archive box; bgs "cell", "archive", "cinema" (+ screenSky for the film on its screen) ----
// pilotCap(gx, gy, sc, col) airline captain's cap: navy crown, gold braid, black visor, winged badge (wear)
function pilotCap(gx, gy, sc, col = '#1d2a4a') {
  const dk = mixHex(col, '#000000', 0.35), lt = mixHex(col, '#ffffff', 0.18);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  s += `<path d="M-88,-372 Q-96,-424 -8,-432 Q86,-430 82,-374 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-60,-414 Q-10,-426 40,-418" fill="none" stroke="${lt}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<rect x="-80" y="-388" width="156" height="22" fill="${dk}" stroke="${INK}" stroke-width="5"/><path d="M-74,-377 L70,-377" stroke="#e0b84a" stroke-width="5" stroke-dasharray="10 5"/>`;
  s += `<path d="M-66,-367 Q-6,-340 64,-367 L58,-354 Q-6,-330 -60,-354 Z" fill="#111116" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<g transform="translate(-4 -404)"><path d="M-8,-2 Q-28,-14 -52,-8 Q-34,4 -8,6 Z M8,-2 Q28,-14 52,-8 Q34,4 8,6 Z" fill="#e0b84a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle r="10" fill="#e0b84a" stroke="${INK}" stroke-width="3"/></g>`;
  return s + `</g>`;
}
// pilotJacket(gx, gy, sc, col) pilot uniform front on a guy whose body is col: lapels, white shirt, black tie, gold wings + buttons (wear)
function pilotJacket(gx, gy, sc, col = '#1d2a4a') {
  let s = suitTie(gx, gy, sc, col, '#121218') + `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  s += `<g transform="translate(-40 -206)"><path d="M-4,-2 Q-16,-10 -30,-6 Q-20,2 -4,4 Z M4,-2 Q16,-10 30,-6 Q20,2 4,4 Z" fill="#e0b84a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle r="6" fill="#e0b84a" stroke="${INK}" stroke-width="2.5"/></g>`;
  for (const by of [-122, -94]) s += `<circle cx="0" cy="${by}" r="6" fill="#e0b84a" stroke="${INK}" stroke-width="2.5"/>`;
  return s + `</g>`;
}
// labCoat(gx, gy, sc, tie) doctor's white coat front (wide lapels, shirt + tie, stethoscope, pen in the pocket) on a white body (wear)
function labCoat(gx, gy, sc, tie = '#3e5a7a') {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-27,-234 L0,-150 L27,-234 Z" fill="#cfdde8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M-7,-228 L7,-228 L10,-166 L0,-150 L-10,-166 Z" fill="${tie}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  s += `<path d="M-34,-240 L-3,-138 L-50,-186 L-38,-204 Z M34,-240 L3,-138 L50,-186 L38,-204 Z" fill="#ffffff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M-40,-234 Q-54,-176 -24,-132 M40,-234 Q56,-184 42,-150 Q32,-124 36,-106" fill="none" stroke="#2a2a33" stroke-width="7" stroke-linecap="round"/>`;
  s += `<circle cx="36" cy="-96" r="13" fill="#b8c0c8" stroke="${INK}" stroke-width="5"/><circle cx="-24" cy="-128" r="6" fill="#b8c0c8" stroke="${INK}" stroke-width="3"/>`;
  s += `<rect x="-56" y="-178" width="30" height="26" rx="3" fill="#f4f4f0" stroke="#9aa2ac" stroke-width="4"/><path d="M-47,-190 L-47,-166" stroke="#3e5a7a" stroke-width="6" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// kepi(gx, gy, sc, col) French police kepi: tall flat-topped cap, gold band and button, black visor (wear)
function kepi(gx, gy, sc, col = '#1f2a44') {
  const dk = mixHex(col, '#000000', 0.35), lt = mixHex(col, '#ffffff', 0.15);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  s += `<path d="M-72,-364 L-62,-452 Q-4,-464 56,-452 L66,-364 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<ellipse cx="-3" cy="-454" rx="59" ry="11" fill="${lt}" stroke="${INK}" stroke-width="5"/><path d="M-50,-440 L-56,-378" stroke="${lt}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<rect x="-71" y="-390" width="136" height="22" fill="${dk}" stroke="${INK}" stroke-width="5"/><path d="M-64,-404 L58,-404" stroke="#e0b84a" stroke-width="5"/>`;
  s += `<path d="M-66,-366 Q-8,-340 60,-366 L54,-353 Q-8,-330 -60,-353 Z" fill="#111116" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="-3" cy="-424" r="9" fill="#e0b84a" stroke="${INK}" stroke-width="3"/>`;
  return s + `</g>`;
}
// bankCheck(x, y, sc, ang, o) 1960s bank cheque, generic bank (no logo), (x, y) = centre (~620*sc wide).
// o: {amount, to, words, bank, num, red: 1 (red paper = the red clue), sign 0..1 (signature drawn), paper}
function bankCheck(x, y, sc = 1, ang = -4, o = {}) {
  const red = !!o.red, paper = red ? '#c92a3e' : (o.paper || '#dfe8d6'), ink = red ? '#fff1ee' : '#2a3a34', line = red ? '#f08a96' : '#9fb4a4';
  const sg = o.sign === undefined ? 1 : clamp(o.sign);
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ x: -310, y: -140, w: 620, h: 280, rx: 10 }, paper, { sw: 7 });
  for (let i = 0; i < 7; i++) s += `<path d="M-300,${-116 + i * 36} Q-150,${-134 + i * 36} 0,${-116 + i * 36} T300,${-116 + i * 36}" fill="none" stroke="${line}" stroke-width="2" opacity="0.55"/>`;
  s += `<text x="-282" y="-92" font-family="DejaVu Serif, serif" font-weight="700" font-size="32" fill="${ink}">${o.bank || 'BANCO NACIONAL'}</text>`;
  s += `<text x="282" y="-96" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="24" fill="${ink}">N.º ${o.num || '0417'}</text>`;
  s += `<text x="-282" y="-24" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="20" fill="${ink}">PÁGUESE A</text><path d="M-150,-20 L110,-20" stroke="${ink}" stroke-width="3"/>`;
  s += `<text x="-140" y="-28" font-family="DejaVu Serif, serif" font-style="italic" font-size="34" fill="${ink}">${o.to || 'Frank W.'}</text>`;
  s += `<rect x="128" y="-62" width="164" height="52" rx="6" fill="#fbfaf4" stroke="${INK}" stroke-width="4"/><text x="210" y="-25" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="28" fill="#2a2420">${o.amount || '$ 1.200'}</text>`;
  s += `<text x="-276" y="36" font-family="DejaVu Serif, serif" font-style="italic" font-size="28" fill="${ink}">${o.words || 'mil doscientos dólares'}</text><path d="M-282,46 L292,46" stroke="${ink}" stroke-width="3"/>`;
  s += `<path d="M60,108 L292,108" stroke="${ink}" stroke-width="3"/>`;
  if (sg > 0) s += `<path d="M74,98 q18,-44 30,-6 t26,-14 q10,34 30,-10 t30,4 q16,-20 44,-4" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" pathLength="1" stroke-dasharray="${n(sg)} 2"/>`;
  s += `<text x="-282" y="118" font-family="DejaVu Sans Mono, monospace" font-size="24" fill="${ink}" opacity="0.75">0417 · 2207 · 19</text>`;
  return s + `</g>`;
}
// inmateCard(x, y, sc, ang, o) 1960s prison record card (sepia): dark header, mugshot (slick hair, number board, height
// lines), typed fields. (x, y) = centre (~600*sc wide, 780 tall). o: {num, name, in, out, place, head, sub, hi 0..1 (red ring
// drawn around the dates - the clue), photo: 0 hides the mugshot}
function inmateCard(x, y, sc = 1, ang = -3, o = {}) {
  const hi = clamp(o.hi || 0), mono = 'DejaVu Sans Mono, monospace', ink = '#2a2420';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ x: -300, y: -390, w: 600, h: 780, rx: 8 }, o.paper || '#e9dfc6', { sw: 8, k: 0.5 });
  s += `<rect x="-296" y="-386" width="592" height="96" fill="#3a3f48"/><text x="0" y="-346" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="34" fill="#f2efe6">${o.head || 'ESTADO DE NUEVA YORK'}</text>`;
  s += `<text x="0" y="-306" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="22" fill="#cfc6b2">${o.sub || 'DEPARTAMENTO DE PRISIONES'}</text>`;
  if (o.photo !== 0) {
    s += `<rect x="-270" y="-266" width="250" height="300" fill="#c9cdd0" stroke="${INK}" stroke-width="5"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M-270,${-246 + i * 46} l26,0 M-46,${-246 + i * 46} l26,0" stroke="#8a9096" stroke-width="3"/>`;
    s += `<path d="M-250,34 Q-246,-60 -145,-66 Q-44,-60 -40,34 Z" fill="#6a7078" stroke="${INK}" stroke-width="5"/>`;
    s += `<circle cx="-145" cy="-140" r="62" fill="#e8d4bc" stroke="${INK}" stroke-width="5"/><path d="M-207,-150 Q-210,-214 -145,-214 Q-82,-212 -80,-150 Q-92,-190 -140,-192 Q-188,-190 -207,-150 Z" fill="#3a2a1e" stroke="${INK}" stroke-width="4"/>`;
    s += `<circle cx="-168" cy="-142" r="6" fill="${INK}"/><circle cx="-122" cy="-142" r="6" fill="${INK}"/><path d="M-160,-108 L-128,-108" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<rect x="-215" y="-58" width="140" height="44" fill="#1c1d24" stroke="${INK}" stroke-width="3"/><text x="-145" y="-26" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="28" fill="#f2efe6">${o.num || '25367'}</text>`;
  }
  const fx = 0, row = (yy, k, v, fs = 30) => `<text x="${fx}" y="${yy}" font-family="${mono}" font-weight="700" font-size="20" fill="#7a6a54">${k}</text><text x="${fx}" y="${yy + 36}" font-family="${mono}" font-weight="700" font-size="${fs}" fill="${ink}">${v}</text>`;
  s += row(-238, 'RECLUSO N.º', o.num || '25367', 52) + row(-150, 'NOMBRE', o.name || 'ABAGNALE, FRANK', 25) + row(-64, 'PRISIÓN', o.place || 'GREAT MEADOW', 25);
  s += `<path d="M-270,74 L270,74" stroke="#a89878" stroke-width="3"/>`;
  s += row(110, 'INGRESO', o.in || '26 · 07 · 1965', 40) + row(214, 'SALIDA', o.out || '24 · 12 · 1968', 40);
  for (let i = 0; i < 3; i++) s += `<rect x="${-270 + i * 60}" y="${300 + (i % 2) * 6}" width="${380 - i * 90}" height="10" fill="#c2b494"/>`;
  if (hi > 0) {
    const len = 1500;
    s += `<ellipse cx="150" cy="184" rx="168" ry="122" fill="none" stroke="#d7263d" stroke-width="9" pathLength="${len}" stroke-dasharray="${n(len * hi)} ${len}" transform="rotate(-6 150 184)"/>`;
  }
  return s + `</g>`;
}
// typedSheet(x, y, sc, ang, o) typed record sheet on paper (generic records): header, typed lines (or grey bars), optional
// empty highlighted row. (x, y) = centre (~560*sc wide, 720 tall). o: {head, sub, lines: [...], bars: n (grey bars instead of
// text), gap: index of a blank row outlined (the missing entry), paper}
function typedSheet(x, y, sc = 1, ang = -3, o = {}) {
  const mono = 'DejaVu Sans Mono, monospace', ink = '#2a2420';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ x: -280, y: -360, w: 560, h: 720, rx: 6 }, o.paper || '#efe7d2', { sw: 8, k: 0.5 });
  s += `<text x="0" y="-284" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="38" fill="${ink}">${o.head || 'REGISTRO'}</text>`;
  if (o.sub) s += `<text x="0" y="-240" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="24" fill="#6a5a44">${o.sub}</text>`;
  s += `<path d="M-250,-220 L250,-220 M-250,-212 L250,-212" stroke="${ink}" stroke-width="3"/>`;
  const L = o.lines || [], nb = o.bars || 0;
  for (let i = 0; i < Math.max(L.length, nb); i++) {
    const yy = -160 + i * 62;
    if (o.gap === i) { s += `<rect x="-250" y="${yy - 36}" width="500" height="50" fill="none" stroke="#8a7a5a" stroke-width="4" stroke-dasharray="14 10"/>`; continue; }
    if (L[i]) s += `<text x="-240" y="${yy}" font-family="${mono}" font-weight="700" font-size="30" fill="${ink}">${L[i]}</text>`;
    else s += `<rect x="-240" y="${yy - 20}" width="${n(220 + ((i * 97) % 230))}" height="16" fill="#b9ab8c"/><rect x="${n(80 + ((i * 53) % 60))}" y="${yy - 20}" width="110" height="16" fill="#c9bb9c"/>`;
  }
  return s + `</g>`;
}
// archiveBox(x, y, sc, ang, label) cardboard records box with a typed label, (x, y) = bottom centre (~300*sc wide)
function archiveBox(x, y, sc = 1, ang = 0, label = 'REGISTROS') {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ x: -150, y: -200, w: 300, h: 200, rx: 6 }, '#b8955e', { sw: 7 });
  s += `<path d="M-150,-170 L150,-170" stroke="#8a6a3e" stroke-width="4"/><rect x="-40" y="-192" width="80" height="16" rx="8" fill="#6a4e2a"/>`;
  s += `<rect x="-110" y="-136" width="220" height="84" fill="#f2ecdc" stroke="${INK}" stroke-width="4"/><text x="0" y="-84" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#2a2420">${label}</text>`;
  return s + `</g>`;
}
// BG "cell": 1960s prison cell at night: painted block wall, small barred window high right (moonlight), steel bunk on the left
// wall. Put prisonBars() in front for the view from the corridor. Light: window (BG_LIGHT.cell = [780, 430])
BG4.cell = (t) => {
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="#7f8a96"/><rect x="${BGX0}" y="1040" width="${BGX1 - BGX0}" height="440" fill="#6c7682"/>`;
  for (let r = 0, y = -560; y < 1480; y += 70, r++) {
    w += `<line x1="${BGX0}" y1="${y}" x2="${BGX1}" y2="${y}" stroke="#6f7984" stroke-width="4"/>`;
    for (let x = BGX0 + (r % 2) * 80; x < BGX1; x += 160) w += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 70}" stroke="#6f7984" stroke-width="4"/>`;
  }
  w += `<rect x="${BGX0}" y="1030" width="${BGX1 - BGX0}" height="14" fill="#5a636e" stroke="${INK}" stroke-width="4"/>`;
  w += `<g transform="translate(780 430)"><rect x="-120" y="-100" width="240" height="200" fill="#1d2a48" stroke="${INK}" stroke-width="9"/>` + glowRings(40, -30, 70, '#dfe9ff', 2, 0.12) +
    `<circle cx="40" cy="-30" r="30" fill="#eef3ff"/>` + [-60, -20, 20, 60].map((bx) => `<rect x="${bx - 6}" y="-100" width="12" height="200" fill="#5a636e" stroke="${INK}" stroke-width="3"/>`).join('') + `</g>`;
  w += `<g transform="translate(-60 1250)"><path d="M-260,0 L380,0" stroke="#4a525c" stroke-width="16"/><rect x="-260" y="-56" width="640" height="56" rx="10" fill="#8f98a3" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M-200,-56 Q60,-80 340,-56" fill="none" stroke="#6c7682" stroke-width="10"/><rect x="250" y="-92" width="120" height="40" rx="16" fill="#d8d8d0" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M-240,0 L-240,230 M360,0 L360,230" stroke="#4a525c" stroke-width="14"/><path d="M-240,-56 L-300,-420 M360,-56 L300,-420" stroke="#4a525c" stroke-width="6"/></g>`;
  const f = bgFloor(1480, '#5d636b', '#545a62', 120);
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.88, w], [1, f]];
};
BG_LIGHT.cell = [780, 430];
// BG "archive": state records archive: metal shelves full of cardboard boxes, a bare bulb hanging in the middle
// (BG_LIGHT.archive = [540, 300])
BG4.archive = (t) => {
  const r = rng(7);
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="#5e6168"/>`;
  for (let x0 = BGX0 + 40; x0 < BGX1; x0 += 520) {
    w += `<rect x="${x0}" y="140" width="16" height="1340" fill="#8a9098" stroke="${INK}" stroke-width="4"/><rect x="${x0 + 460}" y="140" width="16" height="1340" fill="#8a9098" stroke="${INK}" stroke-width="4"/>`;
    for (const sy of [440, 760, 1080, 1400]) {
      let bx = x0 + 24;
      while (bx < x0 + 440) {
        const bw = 90 + r() * 60, bh = 170 + r() * 90;
        if (bx + bw > x0 + 456) break;
        w += `<rect x="${n(bx)}" y="${n(sy - bh)}" width="${n(bw)}" height="${n(bh)}" fill="${['#a8875a', '#b8955e', '#9c7c50'][Math.floor(r() * 3)]}" stroke="${INK}" stroke-width="4"/>` +
          `<rect x="${n(bx + bw * 0.2)}" y="${n(sy - bh * 0.62)}" width="${n(bw * 0.6)}" height="${n(bh * 0.22)}" fill="#e9e2d0" stroke="${INK}" stroke-width="2"/>`;
        bx += bw + 6;
      }
      w += `<rect x="${x0}" y="${sy}" width="476" height="18" fill="#8a9098" stroke="${INK}" stroke-width="4"/>`;
    }
  }
  w += `<path d="M540,-600 L540,250" stroke="${INK}" stroke-width="5"/><path d="M500,250 L580,250 L560,290 L520,290 Z" fill="#3a3f44" stroke="${INK}" stroke-width="5"/><circle cx="540" cy="306" r="20" fill="#fff2c4"/>`;
  const f = bgFloor(1480, '#4f5258', '#474a50', 120);
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.88, w], [1, f]];
};
BG_LIGHT.archive = [540, 300];
// BG "cinema": dark movie theatre: big screen (x 110..970, y 300..900, flat pale), dark-blue side curtains, rows of audience
// heads in silhouette at the bottom. Light: the screen (BG_LIGHT.cinema = [540, 600]). Put screenSky() / guys on the screen.
BG4.cinema = (t) => {
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="#1a1f2e"/>`;
  w += `<rect x="90" y="280" width="900" height="640" fill="#0d1018" stroke="${INK}" stroke-width="8"/><rect x="110" y="300" width="860" height="600" fill="#dfe4ea"/>`;
  for (const [x0, dir] of [[-260, 1], [1340, -1]]) {
    w += `<path d="M${x0},-600 L${x0 + dir * 370},-600 Q${x0 + dir * 300},400 ${x0 + dir * 360},1480 L${x0},1480 Z" fill="#26365a" stroke="${INK}" stroke-width="7"/>`;
    for (let i = 1; i < 5; i++) w += `<path d="M${x0 + dir * i * 70},-600 Q${x0 + dir * (i * 70 - 30)},400 ${x0 + dir * i * 72},1480" fill="none" stroke="#1c2946" stroke-width="10"/>`;
  }
  let f = `<rect x="${BGX0}" y="1180" width="${BGX1 - BGX0}" height="1200" fill="#10131c"/>`;
  const r = rng(5);
  for (const [ry, rs] of [[1330, 0.8], [1520, 1.0], [1740, 1.25]]) {
    for (let x = BGX0 + 60 + r() * 80; x < BGX1; x += 150 * rs + r() * 40) {
      f += `<ellipse cx="${n(x)}" cy="${n(ry - 70 * rs)}" rx="${n(46 * rs)}" ry="${n(54 * rs)}" fill="#07090f"/><path d="M${n(x - 80 * rs)},${n(ry + 60 * rs)} Q${n(x - 70 * rs)},${n(ry - 20 * rs)} ${n(x)},${n(ry - 22 * rs)} Q${n(x + 70 * rs)},${n(ry - 20 * rs)} ${n(x + 80 * rs)},${n(ry + 60 * rs)} Z" fill="#07090f"/>`;
    }
    f += `<rect x="${BGX0}" y="${n(ry + 40 * rs)}" width="${BGX1 - BGX0}" height="${n(80 * rs)}" fill="#151a26"/>`;
  }
  return [[0, `<rect width="${W}" height="${H}" fill="#06080d"/>`], [0.92, w], [1, f]];
};
BG_LIGHT.cinema = [540, 600];
// screenSky(t, o) the film on the cinema screen (bg "cinema" screen rect): sky gradient + drifting clouds, or a night street;
// o: {night: 1, title, sub} title = big film title card instead of the sky. Draw guys / a jet727 after it, inside the screen.
function screenSky(t, o = {}) {
  const id = uid('ss'), cid = uid('sc');
  let s = `<defs><clipPath id="${cid}"><rect x="110" y="300" width="860" height="600"/></clipPath><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">` +
    (o.night ? `<stop offset="0" stop-color="#22304f"/><stop offset="1" stop-color="#46587a"/>` : `<stop offset="0" stop-color="#7fb0e0"/><stop offset="1" stop-color="#d8ecf8"/>`) + `</linearGradient></defs>`;
  s += `<g clip-path="url(#${cid})"><rect x="110" y="300" width="860" height="600" fill="url(#${id})"/>`;
  if (o.title) {
    s += `<rect x="110" y="300" width="860" height="600" fill="#151821"/><text x="540" y="590" text-anchor="middle" font-family="DejaVu Serif, serif" font-weight="700" font-size="${o.size || 72}" fill="#f2efe6" letter-spacing="4">${o.title}</text>`;
    if (o.sub) s += `<text x="540" y="680" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="40" fill="#c9bfa8">${o.sub}</text>`;
    s += `<path d="M330,520 L750,520 M330,710 L750,710" stroke="#c9a24a" stroke-width="4"/>`;
  } else if (o.night) {
    s += `<rect x="110" y="780" width="860" height="120" fill="#2a3346"/><rect x="760" y="440" width="14" height="340" fill="#1c2232"/><circle cx="767" cy="440" r="26" fill="#ffe7a8" opacity="0.9"/>`;
  } else {
    for (let i = 0; i < 5; i++) {
      const cx = ((i * 260 - t * 60 * (1 + (i % 2) * 0.5)) % 1260 + 1260) % 1260 - 100, cy = 380 + (i * 97) % 380;
      s += `<g opacity="0.9"><ellipse cx="${n(cx)}" cy="${n(cy)}" rx="90" ry="34" fill="#ffffff"/><ellipse cx="${n(cx + 50)}" cy="${n(cy - 20)}" rx="56" ry="30" fill="#ffffff"/></g>`;
    }
  }
  s += `<rect x="110" y="300" width="860" height="600" fill="#ffffff" opacity="${n(0.03 + 0.03 * Math.sin(t * 37))}"/></g>`;
  return s;
}
// Added 2026-12-03 evening (tongue map myth)
// tongue(x,y,sc,t,o) cute cartoon tongue character seen from above, tip pointing down, (x,y) = centre, ~620*sc wide, ~800*sc tall
// (top ~y-380*sc, tip ~y+410*sc). o: {map 0..1 old school taste zones + labels, cross 0..1 red X over it, buds 0..1 taste-bud dots,
// mood:'happy'|'surprised'|'sour'|'smug', face (default 1), glow 0..1 all-over sparkle tint}
function tongue(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const d = 'M-300,-340 C-330,-90 -310,190 -190,330 C-100,430 100,430 190,330 C310,190 330,-90 300,-340 Q0,-410 -300,-340 Z', id = uid('tg');
  const wob = Math.sin(t * 2.4) * 2;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)}) rotate(${n(wob)})"><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>`;
  s += celShape({ d, size: 300 }, '#f07a8e', { sw: 10 });
  s += `<g clip-path="url(#${id})">`;
  const m = o.map || 0;
  if (m > 0) {
    s += `<g opacity="${n(0.85 * m)}"><rect x="-340" y="-420" width="680" height="210" fill="#8e5bd6"/>`;
    s += `<rect x="-340" y="-210" width="190" height="250" fill="#ffd23f"/><rect x="150" y="-210" width="190" height="250" fill="#ffd23f"/>`;
    s += `<rect x="-340" y="40" width="190" height="220" fill="#4fb3ff"/><rect x="150" y="40" width="190" height="220" fill="#4fb3ff"/>`;
    s += `<rect x="-340" y="260" width="680" height="200" fill="#ff4f8b"/></g>`;
  }
  const b = o.buds || 0;
  if (b > 0) { const r = rng(7); const cnt = Math.round(160 * b); for (let i = 0; i < cnt; i++) { const px = (r() * 2 - 1) * 290, py = -360 + r() * 740; s += `<circle cx="${n(px)}" cy="${n(py)}" r="${n(7 + 4 * r())}" fill="#ffd0d8" stroke="#c9566c" stroke-width="2"/>`; } }
  s += `</g><path d="M0,-330 Q-8,-40 0,230" stroke="#c9566c" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  if (m > 0.2) {
    const tx = (tx_, ty, txt, sz) => `<text x="${tx_}" y="${ty}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${sz}" fill="#fff" stroke="${INK}" stroke-width="6" paint-order="stroke" opacity="${n(m)}">${txt}</text>`;
    s += tx(0, -265, 'BITTER', 54) + tx(-225, -70, 'SOUR', 40) + tx(225, -70, 'SOUR', 40) + tx(-222, 165, 'SALTY', 38) + tx(222, 165, 'SALTY', 38) + tx(0, 355, 'SWEET', 54);
  }
  if (o.face !== 0) {
    const mood = o.mood || 'happy', bl = (t % 3.1) < 0.12 ? 0.15 : 1;
    if (mood === 'sour') s += `<path d="M-120,-70 L-70,-45 L-120,-20 M120,-70 L70,-45 L120,-20" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-50,70 Q-25,50 0,70 Q25,90 50,70" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    else {
      const er = mood === 'surprised' ? 34 : 28;
      for (const ex of [-85, 85]) s += `<ellipse cx="${ex}" cy="-45" rx="${er}" ry="${n(er * 1.15 * bl)}" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="${ex + 4}" cy="-40" r="${n(13 * bl)}" fill="${INK}"/>`;
      if (mood === 'smug') s += `<path d="M-130,-95 L-50,-80 M130,-95 L50,-80" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
      s += mood === 'surprised' ? `<ellipse cx="0" cy="75" rx="30" ry="40" fill="#7a1f33" stroke="${INK}" stroke-width="7"/>` : `<path d="M-55,50 Q0,${mood === 'smug' ? 80 : 110} 55,50" fill="#7a1f33" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
      s += `<ellipse cx="-140" cy="25" rx="30" ry="16" fill="#ff4f6b" opacity="0.5"/><ellipse cx="140" cy="25" rx="30" ry="16" fill="#ff4f6b" opacity="0.5"/>`;
    }
  }
  if (o.glow > 0) { for (let i = 0; i < 6; i++) { const a = t * 1.5 + i; s += twinkle(Math.cos(a * 1.3 + i) * 240, -300 + ((i * 130 + t * 60) % 680), 22 * o.glow, t * 40); } }
  const c = o.cross || 0;
  if (c > 0) {
    const c1 = clamp(c * 2), c2 = clamp(c * 2 - 1);
    s += `<path d="M-330,-360 L${n(-330 + 660 * c1)},${n(-360 + 760 * c1)}" stroke="#e8413a" stroke-width="44" stroke-linecap="round"/>`;
    if (c2 > 0) s += `<path d="M330,-360 L${n(330 - 660 * c2)},${n(-360 + 760 * c2)}" stroke="#e8413a" stroke-width="44" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
// saltShaker(x,y,sc,ang,pour,t) glass salt shaker, (x,y) = centre, ~150*sc wide, ~300*sc tall, cap up at ang 0;
// pour=1 + ang ~150..200 -> grains stream down out of the cap (falls ~380*sc)
function saltShaker(x, y, sc = 1, ang = 0, pour = 0, t = 0) {
  if (sc <= 0.01) return '';
  let s = '';
  if (pour > 0) {
    const a = ang * Math.PI / 180, cx = x + 150 * sc * Math.sin(a), cy = y - 150 * sc * Math.cos(a), r = rng(5);
    for (let i = 0; i < 22; i++) { const u = (t * 1.6 + r()) % 1, gx = cx + (r() - 0.5) * 50 * sc + (r() - 0.5) * 40 * sc * u, gy = cy + u * 380 * sc; s += `<rect x="${n(gx)}" y="${n(gy)}" width="${n(9 * sc)}" height="${n(9 * sc)}" fill="#fff" stroke="${INK}" stroke-width="${n(2 * sc)}" opacity="${n(pour * (1 - u * 0.5))}"/>`; }
  }
  s += `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ d: 'M-62,-90 L62,-90 L76,130 Q76,150 56,150 L-56,150 Q-76,150 -76,130 Z', size: 70 }, '#dff1ff', { sw: 7 });
  s += `<path d="M-60,-20 L60,-20 L70,140 L-70,140 Z" fill="#ffffff" opacity="0.95"/>`;
  s += `<path d="M-44,-60 L-40,110" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.8"/>`;
  s += celShape({ d: 'M-66,-90 L-60,-140 Q0,-170 60,-140 L66,-90 Z', size: 50 }, '#b8c2cc', { sw: 7 });
  for (const hx of [-24, 0, 24]) s += `<circle cx="${hx}" cy="-142" r="6" fill="${INK}"/>`;
  return s + `</g>`;
}
// lemon(x,y,sc,ang,o) whole cartoon lemon, (x,y) = centre, ~260*sc wide. o: {face: 'smug'|'evil'|0, squirt 0..1 juice drops to the right}
function lemon(x, y, sc = 1, ang = 0, o = {}) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ d: 'M-130,0 Q-150,-12 -112,-30 C-90,-100 90,-100 112,-30 Q150,-12 130,0 Q150,12 112,30 C90,100 -90,100 -112,30 Q-150,12 -130,0 Z', size: 90 }, '#ffe14a', { sw: 8 });
  for (const [a, b] of [[-60, -30], [20, -50], [50, 20], [-30, 35], [80, -10]]) s += `<circle cx="${a}" cy="${b}" r="4" fill="#e0b820"/>`;
  s += `<path d="M95,-60 Q120,-100 160,-96 Q140,-60 95,-60 Z" fill="#5cbf4a" stroke="${INK}" stroke-width="6"/>`;
  if (o.face === 'smug' || o.face === 'evil') {
    s += `<path d="M-60,-30 L-20,-18 M60,-30 L20,-18" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="-38" cy="-4" r="9" fill="${INK}"/><circle cx="38" cy="-4" r="9" fill="${INK}"/>`;
    s += `<path d="M-30,30 Q0,${o.face === 'evil' ? 55 : 45} 30,30" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  }
  if (o.squirt > 0) for (let i = 0; i < 6; i++) { const u = clamp(o.squirt * 1.4 - i * 0.08); if (u > 0) s += `<ellipse cx="${n(140 + u * (60 + i * 30))}" cy="${n(-20 - u * 40 + u * u * 70 + (i % 2) * 14)}" rx="10" ry="7" fill="#fff59a" stroke="${INK}" stroke-width="3"/>`; }
  return s + `</g>`;
}
// tasteBud(x,y,sc,t,o) cross-section of one taste bud: onion-shaped bulb with 5 coloured receptor cells (sweet pink, salty blue,
// sour yellow, bitter purple, umami brown) and a taste pore with hairs on top. (x,y) = centre, ~360*sc wide, ~460*sc tall.
// o: {lit: 0..5 how many cells light up (in that order), face: 1}
function tasteBud(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const cols = ['#ff4f8b', '#4fb3ff', '#ffd23f', '#8e5bd6', '#a8683a'], lit = o.lit === undefined ? 5 : o.lit;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-220" y="-250" width="440" height="40" rx="12" fill="#f07a8e" stroke="${INK}" stroke-width="7"/>`;
  s += celShape({ d: 'M-30,-215 C-150,-190 -190,-40 -170,80 C-150,190 -70,230 0,230 C70,230 150,190 170,80 C190,-40 150,-190 30,-215 Z', size: 170 }, '#ffd6dd', { sw: 8 });
  for (let i = 0; i < 5; i++) {
    const a = -0.9 + i * 0.45, cx = Math.sin(a) * 95, on = clamp(lit - i), pulse = on > 0 ? 1 + 0.05 * Math.sin(t * 6 + i) : 1;
    s += `<g transform="translate(${n(cx)} 20) rotate(${n(a * 30)}) scale(${n(pulse)})"><path d="M0,-190 C-34,-120 -40,60 -12,170 Q0,190 12,170 C40,60 34,-120 0,-190 Z" fill="${on > 0 ? cols[i] : '#e9b4bf'}" stroke="${INK}" stroke-width="5" opacity="${n(0.55 + 0.45 * on)}"/></g>`;
  }
  for (let i = -2; i <= 2; i++) s += `<path d="M${i * 9},-205 Q${i * 9 + Math.sin(t * 5 + i) * 8},-235 ${i * 12},-262" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  if (o.face !== 0) s += `<circle cx="-50" cy="110" r="12" fill="${INK}"/><circle cx="50" cy="110" r="12" fill="${INK}"/><path d="M-25,145 Q0,170 25,145" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// ---- Historias Club #10 Alcatraz (2026-12-04): bg "bay", alcatraz island, sinkWall (dug vent), spoon, drill, dummyHead,
// dummyBed, soapBar, toiletRoll, accordion, raft, paddle, handLetter, bayMap, oldPhoto ----
// BG "bay": San Francisco Bay at night: starry navy sky, moon high right, far city lights on the horizon (y 900), dark water
// with moving ripples and a moon path. Put alcatraz() / raft() on it. Light: the moon (BG_LIGHT.bay = [800, 300])
BG4.bay = (t) => {
  const r = rng(11);
  let sky = `<rect width="${W}" height="${H}" fill="#0c1428"/><rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="1100" fill="#0f1830"/>` +
    `<rect x="${BGX0}" y="500" width="${BGX1 - BGX0}" height="420" fill="#16223e"/><rect x="${BGX0}" y="760" width="${BGX1 - BGX0}" height="160" fill="#1c2a4a"/>`;
  for (let i = 0; i < 70; i++) sky += `<circle cx="${n(BGX0 + r() * (BGX1 - BGX0))}" cy="${n(-500 + r() * 1200)}" r="${n(1.5 + r() * 2.5)}" fill="#dfe9ff" opacity="${n(0.3 + 0.5 * Math.abs(Math.sin(t * 1.3 + i)))}"/>`;
  sky += glowRings(800, 300, 150, '#dfe9ff', 3, 0.08) + `<circle cx="800" cy="300" r="52" fill="#eef3ff"/><circle cx="782" cy="288" r="10" fill="#d6deea"/><circle cx="816" cy="318" r="7" fill="#d6deea"/>`;
  let far = `<path d="M${BGX0},905 L${BGX0},850 L-500,846 L-430,830 L-300,836 L-200,820 L-120,842 L-40,880 L120,896 L700,900 L900,880 L1100,850 L1300,830 L1500,846 L1700,834 L${BGX1},850 L${BGX1},905 Z" fill="#141c30"/>`;
  let x = -880;
  while (x < -40) {
    const bw = 30 + r() * 40, bh = 20 + r() * 90;
    far += `<rect x="${n(x)}" y="${n(880 - bh)}" width="${n(bw)}" height="${n(bh + 25)}" fill="#1a2238"/>`;
    for (let k = 0; k < 4; k++) if (r() < 0.6) far += `<rect x="${n(x + 6 + r() * (bw - 12))}" y="${n(890 - bh + r() * bh)}" width="4" height="4" fill="#ffd27a" opacity="0.85"/>`;
    x += bw + 4;
  }
  for (let i = 0; i < 26; i++) far += `<circle cx="${n(1100 + r() * 800)}" cy="${n(850 + r() * 45)}" r="2.5" fill="#ffd27a" opacity="0.7"/>`;
  let wat = `<rect x="${BGX0}" y="900" width="${BGX1 - BGX0}" height="${H + 400 - 900}" fill="#0f1b2e"/>`;
  for (let row = 0, y = 920; y < H + 300; row++, y += 22 + row * 5) {
    const len = 30 + row * 9, gap = 90 + row * 14, sh = ((t * (14 + row * 3)) % gap) - gap;
    for (let xx = BGX0 + sh + (row % 2) * gap * 0.5; xx < BGX1; xx += gap) wat += `<path d="M${n(xx)},${n(y)} q${n(len / 2)},-${n(3 + row * 0.6)} ${n(len)},0" fill="none" stroke="#2a3e5c" stroke-width="${n(2 + row * 0.35)}" stroke-linecap="round"/>`;
  }
  for (let i = 0; i < 16; i++) { const y = 920 + i * i * 4.2, w = 20 + i * 6, j = Math.sin(t * 2 + i * 1.7) * (8 + i * 2); wat += `<rect x="${n(800 - w / 2 + j)}" y="${n(y)}" width="${n(w)}" height="${n(3 + i * 0.4)}" rx="2" fill="#cfdcf2" opacity="${n(0.5 - i * 0.022)}"/>`; }
  return [[0, sky], [0.9, far], [1, wat]];
};
BG_LIGHT.bay = [800, 300];
// alcatraz(x, y, sc, t, o) Alcatraz island at night: rock, the long cellhouse on top (rows of small windows, some lit), the
// lighthouse (left, lamp at local (-240, -350)) and the water tower (right). (x, y) = waterline centre, ~780*sc wide.
// o: {lit 0..1 = share of lit windows (0 = closed for good), lamp 0..1}
function alcatraz(x, y, sc = 1, t = 0, o = {}) {
  const lit = o.lit === undefined ? 0.45 : o.lit, lamp = o.lamp === undefined ? 1 : o.lamp, r = rng(23);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-390,4 L-350,-50 L-300,-84 L-230,-104 L-150,-140 L-60,-158 L60,-168 L170,-152 L250,-124 L320,-84 L372,-34 L400,4 Z" fill="#2b302e" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M-330,-40 L-280,-20 M-200,-90 L-170,-50 M-80,-130 L-60,-90 M120,-140 L100,-96 M260,-100 L280,-60 M-120,-70 L-90,-30 M200,-60 L230,-20" stroke="#3c4240" stroke-width="5"/>`;
  s += `<rect x="-120" y="-150" width="90" height="46" fill="#4a4f56" stroke="${INK}" stroke-width="5"/><rect x="190" y="-150" width="80" height="40" fill="#4a4f56" stroke="${INK}" stroke-width="5"/>`;
  s += `<rect x="-180" y="-262" width="350" height="112" fill="#5c626a" stroke="${INK}" stroke-width="6"/><path d="M-192,-262 L182,-262 L168,-286 L-178,-286 Z" fill="#3e434a" stroke="${INK}" stroke-width="5"/>`;
  for (let j = 0; j < 2; j++) for (let i = 0; i < 10; i++) {
    const on = r() < lit, fl = on ? 0.75 + 0.25 * Math.sin(t * 3 + i * 2.1 + j) : 1;
    s += `<rect x="${-164 + i * 33}" y="${-246 + j * 44}" width="17" height="28" fill="${on ? '#ffd27a' : '#1c2230'}" opacity="${n(fl)}"/>`;
  }
  s += `<path d="M228,-152 L236,-236 M292,-152 L284,-236 M232,-196 L288,-196" stroke="#3e434a" stroke-width="7"/><rect x="214" y="-300" width="92" height="66" rx="8" fill="#6a7078" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-264,-104 L-252,-330 L-228,-330 L-216,-104 Z" fill="#d6d3c8" stroke="${INK}" stroke-width="5"/><rect x="-262" y="-374" width="44" height="44" fill="${lamp > 0 ? '#fff2c4' : '#3a3f48'}" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-270,-374 L-240,-398 L-210,-374 Z" fill="#3e434a" stroke="${INK}" stroke-width="5"/>`;
  if (lamp > 0) s += glowRings(-240, -352, 70, '#fff2c4', 3, 0.18 * lamp);
  s += `<path d="M-420,6 Q-330,-6 -240,6 T-60,6 T120,6 T300,6 T440,6" fill="none" stroke="#6f8aa8" stroke-width="5" opacity="0.55"/>`;
  return s + `</g>`;
}
// sinkWall(x, y, sc, o) the cell's back wall under the sink: porcelain sink + tap, and the small air vent grille (x, y) =
// vent centre. o: {hole 0..1 = concrete chipped away around the grille (dark crumbly ring), open 0..1 = grille pulled out
// (black hole behind), card: 1 = grille is painted cardboard, stuck 0..1 = grille jitters (won't come out)}
function sinkWall(x, y, sc = 1, o = {}) {
  const hole = clamp(o.hole || 0), open = clamp(o.open || 0), st = o.stuck ? Math.sin(LX.t * 60) * 4 * o.stuck : 0;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-30,-300 L-30,-200 Q-30,-170 0,-170 L150,-170 L150,-40" fill="none" stroke="#5f6772" stroke-width="16"/>`;
  s += celShape({ x: -180, y: -330, w: 360, h: 96, rx: 34 }, '#e8eae4', { sw: 7 });
  s += `<path d="M-150,-322 Q0,-300 150,-322" stroke="#c7cbc4" stroke-width="6" fill="none"/><path d="M-20,-330 L-20,-372 L44,-372 L44,-350" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M-20,-330 L-20,-372 L44,-372 L44,-350" fill="none" stroke="#a2aab4" stroke-width="10" stroke-linecap="round"/>`;
  if (hole > 0 || open > 0) {
    const k = 1 + 0.32 * Math.max(hole, open), pts = [];
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, j = (i % 2 ? 0.9 : 1.06); pts.push(`${n(Math.cos(a) * 128 * k * j)},${n(Math.sin(a) * 92 * k * j)}`); }
    s += `<path d="M${pts.join(' L')} Z" fill="${open > 0 ? '#05070c' : '#3a3f46'}" stroke="${INK}" stroke-width="5"/>`;
    if (open <= 0) s += `<path d="M${pts.join(' L')} Z" fill="#05070c" opacity="${n(hole * 0.55)}" transform="scale(0.82)"/>`;
  }
  s += `<rect x="-96" y="-66" width="192" height="132" fill="#05070c"/>`;
  const gx = -280 * open + st, gy = 160 * open, ga = -24 * open, gc = o.card ? '#8f8a7c' : '#8a929c';
  s += `<g transform="translate(${n(gx)} ${n(gy)}) rotate(${n(ga)})"><rect x="-96" y="-66" width="192" height="132" rx="4" fill="${gc}" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="-78" y="${-52 + i * 20}" width="156" height="10" rx="3" fill="${o.card ? '#5e5a50' : '#3e4650'}"/>`;
  s += `</g>`;
  if (hole > 0) for (let i = 0; i < 9; i++) s += `<path d="M${-120 + i * 30},${n(150 + (i % 3) * 8)} l12,-10 l12,8 l-6,10 Z" fill="#9aa1aa" stroke="${INK}" stroke-width="3" opacity="${n(clamp(hole * 2 - i * 0.1))}"/>`;
  return s + `</g>`;
}
// spoon(x, y, sc, ang) steel spoon with a filed (sharpened) bowl edge; (x, y) = handle end, bowl points up before rotate
function spoon(x, y, sc = 1, ang = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><path d="M0,0 L0,-180" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="M0,0 L0,-180" stroke="#b9c0c8" stroke-width="16" stroke-linecap="round"/>` +
    celShape({ cx: 0, cy: -236, rx: 38, ry: 60 }, '#d3d9df', { sw: 7 }) + `<path d="M-30,-270 Q0,-300 30,-270" stroke="#f4f7fa" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-12,-236 L-8,-200" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.7"/></g>`;
}
// drill(x, y, sc, ang, t, o) home-made drill: a vacuum-cleaner motor (grey can with vents), handle, steel bit to the right,
// trailing cable. (x, y) = motor centre. o: {on: 1 = buzzing (jitter + dust puffs at the bit tip)}
function drill(x, y, sc = 1, ang = 0, t = 0, o = {}) {
  const on = o.on ? 1 : 0, j = on ? Math.sin(t * 95) * 3 : 0;
  let s = `<g transform="translate(${n(x + j)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<path d="M-130,0 Q-220,40 -260,140" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<rect x="-70" y="40" width="58" height="110" rx="14" fill="#3a3f46" stroke="${INK}" stroke-width="6"/>`;
  s += celShape({ x: -140, y: -70, w: 230, h: 140, rx: 46 }, '#7a828c', { sw: 7 });
  for (let i = 0; i < 4; i++) s += `<rect x="${-110 + i * 30}" y="-40" width="12" height="80" rx="6" fill="#4a525c"/>`;
  s += `<path d="M90,-46 L150,-22 L150,22 L90,46 Z" fill="#5a626c" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<rect x="150" y="-9" width="170" height="18" fill="#c9ced4" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${168 + i * 22 + (on ? (t * 300) % 22 : 0)},-9 l-10,18" stroke="#7d848c" stroke-width="4"/>`;
  if (on) for (let i = 0; i < 6; i++) { const u = ((t * 2.2 + i / 6) % 1); s += `<circle cx="${n(330 + u * 60 + Math.sin(i * 3) * 20)}" cy="${n(-10 - u * 70 + Math.cos(i * 2) * 14)}" r="${n(8 + u * 18)}" fill="#b9bfc6" opacity="${n(0.6 * (1 - u))}"/>`; }
  return s + `</g>`;
}
// dummyHead(x, y, sc, ang, o) the escapees' fake head (soap + toilet-paper papier-mâché, painted, real hair), sleeping face.
// (x, y) = head centre (~170*sc wide). o: {paint 0..1 (white plaster -> painted skin), hair 0..1, skin}
function dummyHead(x, y, sc = 1, ang = 0, o = {}) {
  const p = o.paint === undefined ? 1 : clamp(o.paint), h = o.hair === undefined ? 1 : clamp(o.hair), hc = o.hairCol || '#3a2a1e';
  const skin = mixHex('#eceae2', o.skin || '#e0b597', p);
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ cx: 0, cy: 0, rx: 80, ry: 94 }, skin, { sw: 7 });
  s += `<g opacity="${n(clamp(p * 1.4))}"><path d="M-48,-4 q17,12 34,0 M14,-4 q17,12 34,0" fill="none" stroke="#3a2a22" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M-50,-30 q18,-8 34,0 M16,-30 q18,-8 34,0" fill="none" stroke="${hc}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M0,4 q12,26 -6,32" fill="none" stroke="#9a6a50" stroke-width="5" stroke-linecap="round"/><path d="M-20,54 q20,8 40,0" fill="none" stroke="#a85a50" stroke-width="6" stroke-linecap="round"/>` +
    `<ellipse cx="-50" cy="24" rx="14" ry="8" fill="#e08a7a" opacity="0.45"/><ellipse cx="50" cy="24" rx="14" ry="8" fill="#e08a7a" opacity="0.45"/></g>`;
  if (h > 0.55) s += `<path d="M-84,-26 Q-90,-112 0,-114 Q90,-112 84,-26 Q74,-74 0,-78 Q-74,-74 -84,-26 Z" fill="${hc}" stroke="${INK}" stroke-width="5" opacity="${n(clamp((h - 0.55) / 0.35))}"/>`;
  const ns = Math.round(26 * h);
  for (let i = 0; i < ns; i++) { const a = -Math.PI * (0.08 + 0.84 * (i / 25)), cx = Math.cos(a) * 84, cy = Math.sin(a) * 98; s += `<path d="M${n(cx)},${n(cy)} q${n(Math.cos(a) * 10 + 6)},${n(Math.sin(a) * 18)} ${n(Math.cos(a) * 14 - 4)},${n(Math.sin(a) * 26)}" stroke="${hc}" stroke-width="6" fill="none" stroke-linecap="round"/>`; }
  return s + `</g>`;
}
// dummyBed(x, y, sc, t, o) side view of a cell bunk: steel frame, mattress, grey blanket over a body-shaped lump (towels), pillow
// on the right with the dummy head lying on it. (x, y) = floor under the bunk centre (~880*sc wide).
// o: {head: 0 = no head, fall 0..1 = the head rolls off the pillow onto the floor in front of the bunk, hairCol}
function dummyBed(x, y, sc = 1, t = 0, o = {}) {
  const f = clamp(o.fall || 0), ease = f * f * (3 - 2 * f);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-440,0 L-440,-214 M400,0 L400,-214" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M-440,0 L-440,-214 M400,0 L400,-214" stroke="#5a626c" stroke-width="12" stroke-linecap="round"/>`;
  s += `<rect x="-470" y="-224" width="900" height="26" rx="6" fill="#6a727c" stroke="${INK}" stroke-width="6"/>`;
  s += celShape({ x: -460, y: -272, w: 880, h: 54, rx: 14 }, '#c9c3b0', { sw: 6 });
  s += celShape({ cx: 270, cy: -300, rx: 110, ry: 40 }, '#ecebe4', { sw: 6 });
  const hx = lerp(255, 340, ease), hy = lerp(-334, -64, ease) - Math.sin(Math.PI * f) * 110, ha = -70 + 300 * ease;
  if (o.head !== 0 && f < 0.02) s += dummyHead(hx, hy, 0.72, ha, { hairCol: o.hairCol });
  s += celShape({ d: 'M-470,-262 Q-470,-340 -330,-350 Q-150,-376 60,-352 Q170,-340 200,-306 L212,-262 Z', size: 300 }, '#6d7784', { sw: 7 });
  s += `<path d="M-380,-300 Q-200,-330 -40,-318 M-20,-344 Q60,-330 120,-300" stroke="#58616d" stroke-width="7" fill="none"/>`;
  s += `<path d="M190,-310 L212,-262" stroke="#58616d" stroke-width="7"/><rect x="150" y="-330" width="70" height="72" rx="10" fill="#7a8492" stroke="${INK}" stroke-width="5"/>`;
  if (o.head !== 0 && f >= 0.02) s += dummyHead(hx, hy, 0.72, ha, { hairCol: o.hairCol });
  return s + `</g>`;
}
// soapBar(x, y, sc, ang) bar of prison soap; toiletRoll(x, y, sc) roll of toilet paper; (x, y) = centre
function soapBar(x, y, sc = 1, ang = -8) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">` + celShape({ x: -90, y: -44, w: 180, h: 88, rx: 26 }, '#efe6c8', { sw: 7 }) +
    `<path d="M-60,-24 Q0,-36 60,-24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.8"/></g>`;
}
function toiletRoll(x, y, sc = 1) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">` + celShape({ x: -80, y: -90, w: 160, h: 180, rx: 12 }, '#f4f2ec', { sw: 7 }) +
    `<ellipse cx="0" cy="-90" rx="80" ry="22" fill="#ffffff" stroke="${INK}" stroke-width="6"/><ellipse cx="0" cy="-90" rx="26" ry="8" fill="#b9a988" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M80,40 Q96,90 70,140 L20,150 Q50,100 40,60 Z" fill="#f4f2ec" stroke="${INK}" stroke-width="5"/></g>`;
}
// accordion(x, y, sc, t, o) small concertina used as a bellows: two dark wooden end boards and pleated bellows that squeeze
// in and out (o.speed, o.k 0..1 amplitude). (x, y) = centre, ~420*sc wide
function accordion(x, y, sc = 1, t = 0, o = {}) {
  const k = o.k === undefined ? 1 : o.k, w = 150 + 70 * k * Math.sin(t * (o.speed || 5));
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  const nf = 9;
  let d = `M${n(-w)},-110`;
  for (let i = 1; i <= nf; i++) { const xx = -w + (2 * w * i) / nf; d += ` L${n(xx - w / nf)},${i % 2 ? -124 : -110} L${n(xx)},-110`; }
  s += `<rect x="${n(-w)}" y="-110" width="${n(2 * w)}" height="220" fill="#d8cdb2" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 1; i < nf; i++) { const xx = -w + (2 * w * i) / nf; s += `<path d="M${n(xx)},-110 L${n(xx)},110" stroke="${i % 2 ? '#8a7f66' : '#f2ead6'}" stroke-width="${i % 2 ? 6 : 4}"/>`; }
  for (const sgn of [-1, 1]) {
    const bx = sgn * w;
    s += `<g transform="translate(${n(bx)} 0)">` + celShape({ x: sgn < 0 ? -70 : 0, y: -130, w: 70, h: 260, rx: 14 }, '#2e3a34', { sw: 7 });
    for (let i = 0; i < 4; i++) s += `<circle cx="${sgn < 0 ? -35 : 35}" cy="${-84 + i * 56}" r="11" fill="#e9e2cc" stroke="${INK}" stroke-width="3"/>`;
    s += `</g>`;
  }
  return s + `</g>`;
}
// raft(x, y, sc, t, o) the raincoat raft: a fat rubber tube ring (dark, stitched seams and patches). (x, y) = waterline centre,
// ~680*sc wide. o: {part: 'back' | 'front' | 'both' (default), water: 0 = no water band (on a floor), inflate 0..1, bob: 0 off}
// On water: draw part 'back', then the riders (guys), then part 'front' (its water band hides their legs).
function raft(x, y, sc = 1, t = 0, o = {}) {
  const part = o.part || 'both', inf = o.inflate === undefined ? 1 : clamp(o.inflate), bob = o.bob === 0 ? 0 : 1;
  const dy = bob * 7 * Math.sin(t * 1.9), rot = bob * 2.2 * Math.sin(t * 1.3), th = 16 + 40 * inf, col = '#454a3e';
  let s = `<g transform="translate(${n(x)} ${n(y + dy)}) rotate(${n(rot)}) scale(${n(sc)})">`;
  if (part !== 'front') s += `<path d="M-300,-10 Q-300,-80 -190,-84 L190,-84 Q300,-80 300,-10" fill="none" stroke="${INK}" stroke-width="${n(th + 12)}" stroke-linecap="round"/><path d="M-300,-10 Q-300,-80 -190,-84 L190,-84 Q300,-80 300,-10" fill="none" stroke="#3a3e34" stroke-width="${n(th)}" stroke-linecap="round"/>`;
  if (part !== 'back') {
    s += `<rect x="-340" y="${n(-th * 0.6)}" width="680" height="${n(th * 1.5)}" rx="${n(th * 0.75)}" fill="${col}" stroke="${INK}" stroke-width="7"/>`;
    s += `<path d="M-300,${n(-th * 0.3)} Q0,${n(-th * 0.5)} 300,${n(-th * 0.3)}" stroke="#6a705e" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M${-280 + i * 70},${n(-th * 0.55)} l0,${n(th * 1.35)}" stroke="#2c3028" stroke-width="4" stroke-dasharray="8 7"/>`;
    s += `<rect x="-160" y="${n(-th * 0.2)}" width="90" height="${n(th * 0.8)}" rx="8" fill="#50564a" stroke="${INK}" stroke-width="4"/><rect x="120" y="${n(-th * 0.25)}" width="70" height="${n(th * 0.7)}" rx="8" fill="#3a3f34" stroke="${INK}" stroke-width="4"/>`;
    if (o.water !== 0) {
      s += `<rect x="-1200" y="${n(th * 0.55)}" width="2400" height="900" fill="#0f1b2e"/>`;
      for (let i = 0; i < 5; i++) s += `<path d="M${n(-420 + i * 190 + Math.sin(t * 2 + i) * 20)},${n(th * 0.62 + (i % 2) * 6)} q40,-10 80,0" stroke="#7f9cc0" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.6"/>`;
    }
  }
  return s + `</g>`;
}
// paddle(x, y, sc, ang) home-made plywood paddle; (x, y) = centre, ~460*sc long, horizontal before rotate
function paddle(x, y, sc = 1, ang = -10) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})"><path d="M-230,0 L60,0" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M-230,0 L60,0" stroke="#b08a58" stroke-width="18" stroke-linecap="round"/>` +
    celShape({ d: 'M50,-40 L210,-56 Q240,0 210,56 L50,40 Z', size: 120 }, '#c49a62', { sw: 7 }) + `<path d="M90,-20 L190,-28 M90,20 L190,28" stroke="#9a7444" stroke-width="5"/><path d="M200,-50 l14,24 l-10,20 l12,22" fill="none" stroke="${INK}" stroke-width="5"/></g>`;
}
// handLetter(x, y, sc, ang, o) handwritten letter on lined paper. (x, y) = centre (~540*sc wide, 720 tall). o: {lines: [...]
// (handwritten text, rest = scribble lines), n: number of scribble lines, write 0..1 (lines appear in order), sign, red: 1 =
// red paper with cream ink (the clue: wrap in redClue), head (small date line top right)}
function handLetter(x, y, sc = 1, ang = -4, o = {}) {
  const red = !!o.red, paper = red ? '#c92a3e' : '#f1ead6', ink = red ? '#fff1ee' : '#23304a', rule = red ? '#e57a88' : '#b9c4d6';
  const L = o.lines || [], tot = Math.max(L.length + (o.n === undefined ? 5 : o.n), 1), wr = o.write === undefined ? 1 : clamp(o.write);
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ x: -270, y: -360, w: 540, h: 720, rx: 6 }, paper, { sw: 8, k: 0.5 });
  for (let i = 0; i < 11; i++) s += `<path d="M-236,${-250 + i * 52} L236,${-250 + i * 52}" stroke="${rule}" stroke-width="3"/>`;
  s += `<path d="M-200,-340 L-200,340" stroke="${red ? '#f0a0aa' : '#e8a0a0'}" stroke-width="3"/>`;
  if (o.head) s += `<text x="230" y="-296" text-anchor="end" font-family="DejaVu Serif, serif" font-style="italic" font-size="28" fill="${ink}">${o.head}</text>`;
  for (let i = 0; i < tot; i++) {
    const u = clamp(wr * tot - i), yy = -262 + i * 52;
    if (u <= 0) break;
    if (L[i]) s += `<text x="-186" y="${yy}" font-family="DejaVu Serif, serif" font-style="italic" font-size="32" fill="${ink}" opacity="${n(u)}">${L[i]}</text>`;
    else { const w = 300 + ((i * 83) % 120); s += `<path d="M-186,${yy - 8} q20,-16 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="${ink}" stroke-width="4" pathLength="1" stroke-dasharray="${n(u * w / 400)} 2" opacity="0.85"/>`; }
  }
  if (o.sign && wr >= 1) s += `<text x="210" y="320" text-anchor="end" font-family="DejaVu Serif, serif" font-style="italic" font-weight="700" font-size="44" fill="${ink}">${o.sign}</text>`;
  return s + `</g>`;
}
// bayMap(x, y, sc, t, o) sepia map card of San Francisco Bay: city (bottom left), Marin (top left), East Bay (right), Angel
// Island (top middle), Alcatraz (small, centre). (x, y) = centre (~900*sc). o: {arrow 0..1 dashed escape route Alcatraz ->
// Angel Island, ping 0..1 rings at Angel Island, q: 1 = '?' at the arrow head}
function bayMap(x, y, sc = 1, t = 0, o = {}) {
  const ar = clamp(o.arrow || 0), mono = 'DejaVu Sans Mono, monospace';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += celShape({ x: -450, y: -450, w: 900, h: 900, rx: 10 }, '#e9dfc6', { sw: 8, k: 0.5 });
  s += `<rect x="-420" y="-420" width="840" height="840" fill="#a9bcc6" stroke="#6a7a84" stroke-width="4"/>`;
  const land = (d) => `<path d="${d}" fill="#d9c9a3" stroke="#6a5a44" stroke-width="5" stroke-linejoin="round"/>`;
  s += land('M-420,140 L-320,120 L-220,150 L-100,176 L0,236 L40,420 L-420,420 Z');
  s += land('M-420,-420 L-40,-420 L-70,-300 L-170,-206 L-270,-130 L-420,-70 Z');
  s += land('M420,-420 L270,-420 L220,-250 L250,-60 L190,120 L230,420 L420,420 Z');
  s += land('M-10,-300 Q40,-330 90,-300 Q120,-250 80,-200 Q30,-180 -10,-210 Q-40,-250 -10,-300 Z');
  s += `<path d="M-80,-36 Q-60,-50 -40,-36 Q-36,-16 -60,-10 Q-82,-16 -80,-36 Z" fill="#4a4640" stroke="${INK}" stroke-width="4"/>`;
  s += `<text x="-230" y="310" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="34" fill="#3a2f25">SAN FRANCISCO</text>`;
  s += `<text x="-60" y="38" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="30" fill="#1c1d24">ALCATRAZ</text>`;
  s += `<text x="40" y="-342" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="30" fill="#3a2f25">ISLA ÁNGEL</text>`;
  s += `<text x="-390" y="40" font-family="${mono}" font-weight="700" font-size="22" fill="#4a5a64" transform="rotate(-90 -390 40)">GOLDEN GATE</text>`;
  if (ar > 0) { const P = []; for (let i = 0; i <= 24; i++) { const u = ar * i / 24, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; P.push(`${n(a * -54 + b * -40 + c * 10)},${n(a * -52 + b * -140 + c * -196)}`); }
    s += `<path d="M${P.join(' L')}" fill="none" stroke="#1c1c1e" stroke-width="9" stroke-dasharray="22 14" stroke-linecap="round"/>`; }
  if (ar >= 1) s += `<path d="M10,-196 l-34,6 M10,-196 l-8,32" stroke="#1c1c1e" stroke-width="9" stroke-linecap="round"/>`;
  if (o.ping > 0) for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3) % 1; s += `<circle cx="40" cy="-250" r="${n(30 + u * 120)}" fill="none" stroke="#3a2f25" stroke-width="5" opacity="${n(clamp(o.ping) * (1 - u))}"/>`; }
  if (o.q && ar >= 1) s += `<text x="120" y="-150" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="120" fill="#2a2420">?</text>`;
  return s + `</g>`;
}
// oldPhoto(x, y, sc, ang, o) faded 1970s snapshot with a white border: two men standing side by side on a farm in the sun
// (palm, mound), faces too blurry to be sure. (x, y) = centre (~440*sc wide, 540 tall). o: {cap: caption on the border, q 0..1}
function oldPhoto(x, y, sc = 1, ang = 3, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ x: -220, y: -270, w: 440, h: 540, rx: 6 }, '#f4f0e6', { sw: 7, k: 0.5 });
  s += `<rect x="-190" y="-240" width="380" height="380" fill="#d9c49a"/><rect x="-190" y="40" width="380" height="100" fill="#a88a5a"/>`;
  s += `<path d="M90,40 Q120,-60 150,40 Z" fill="#8a6a44"/><path d="M-160,40 L-150,-120" stroke="#6a5034" stroke-width="10"/><path d="M-150,-120 q-50,-10 -70,20 M-150,-120 q40,-30 70,-6 M-150,-120 q-20,-40 10,-60" stroke="#6a7a44" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  for (const [mx, hc] of [[-50, '#5a4430'], [40, '#4a3828']]) {
    s += `<path d="M${mx - 40},140 L${mx - 34},0 Q${mx},-20 ${mx + 34},0 L${mx + 40},140 Z" fill="#7a6a54" stroke="#4a3a2a" stroke-width="4"/>`;
    s += `<circle cx="${mx}" cy="-38" r="30" fill="#c8a07a" stroke="#4a3a2a" stroke-width="4"/><path d="M${mx - 30},-46 Q${mx},-80 ${mx + 30},-46 Q${mx},-60 ${mx - 30},-46 Z" fill="${hc}"/>`;
    s += `<path d="M${mx - 14},-38 l8,0 M${mx + 6},-38 l8,0" stroke="#4a3a2a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`;
  }
  s += `<rect x="-190" y="-240" width="380" height="380" fill="#e8d4a8" opacity="0.22"/>`;
  if (o.cap) s += `<text x="0" y="214" text-anchor="middle" font-family="DejaVu Serif, serif" font-style="italic" font-size="38" fill="#3a2f25">${o.cap}</text>`;
  if (o.q > 0) s += `<text x="0" y="-130" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${n(130 * clamp(o.q))}" fill="#2a2420" opacity="0.85">?</text>`;
  return s + `</g>`;
}
// BG "police2013": the office1940 room with the wall calendar set to JUN 2013 (modern police station scenes)
BG4.police2013 = (t) => {
  const L = BG4.office1940(t), cal = wallCalendar(520, 400, 0.85);
  return L.map(([p, s]) => [p, s.replace(cal, wallCalendar(520, 400, 0.85, 'JUN', '2013'))]);
};
BG_LIGHT.police2013 = BG_LIGHT.office1940;
// ---- Water myth (2026-12-04): waterGlass, waterDrop, thirstGauge, markerSwipe
// waterGlass(x,y,sc,t,o) tall drinking glass, (x,y) = bottom centre, ~230*sc wide, ~320*sc tall.
// o: {fill 0..1 water level, face: 'happy'|'surprised'|'worried'|'smug' (on the glass), slosh 0..1 wave size, tilt deg, col water colour}
function waterGlass(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const f = o.fill === undefined ? 0.8 : clamp(o.fill), sl = (o.slosh === undefined ? 0.3 : o.slosh) * 12, wc = o.col || '#6fc8ff';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(o.tilt || 0)}) scale(${n(sc)})">`;
  s += `<path d="M-115,-320 L-88,0 L88,0 L115,-320 Z" fill="#eaf8ff" opacity="0.55"/>`;
  if (f > 0.01) {
    const wy = -12 - f * 290, wx = 88 + 27 * (-wy / 320);
    let top = `M${n(-wx)},${n(wy)}`;
    for (let i = 1; i <= 8; i++) { const xx = -wx + (2 * wx * i) / 8; top += ` L${n(xx)},${n(wy + Math.sin(t * 7 + i * 1.3) * sl)}`; }
    s += celShape({ d: `${top} L86,-10 L-86,-10 Z`, size: 120 }, wc, { sw: 0 });
    s += `<path d="${top}" stroke="#ffffff" stroke-width="6" fill="none" opacity="0.8"/>`;
  }
  s += `<path d="M-115,-320 L-88,0 L88,0 L115,-320" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  s += `<ellipse cx="0" cy="-320" rx="115" ry="16" fill="none" stroke="${INK}" stroke-width="7"/>`;
  s += `<path d="M-80,-280 L-64,-50" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.75"/>`;
  if (o.face) {
    const m = o.face, fy = -130;
    if (m === 'smug') s += `<path d="M-48,${fy - 14} L-20,${fy - 6} M48,${fy - 14} L20,${fy - 6}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    s += `<circle cx="-34" cy="${fy}" r="${m === 'surprised' ? 14 : 10}" fill="${INK}"/><circle cx="34" cy="${fy}" r="${m === 'surprised' ? 14 : 10}" fill="${INK}"/>`;
    if (m === 'surprised') s += `<ellipse cx="0" cy="${fy + 48}" rx="16" ry="22" fill="${INK}"/>`;
    else if (m === 'worried') s += `<path d="M-24,${fy + 52} Q0,${fy + 34} 24,${fy + 52}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    else s += `<path d="M-26,${fy + 36} Q0,${fy + 60} 26,${fy + 36}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
// waterDrop(x,y,sc,t,mood) cute water droplet character, (x,y) = centre of the round part, ~120*sc wide. mood: 'happy'|'surprised'|'none'
function waterDrop(x, y, sc = 1, t = 0, mood = 'happy') {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += celShape({ d: 'M0,-110 C25,-60 60,-30 60,10 C60,45 33,62 0,62 C-33,62 -60,45 -60,10 C-60,-30 -25,-60 0,-110 Z', size: 70 }, '#5fc1ff', { sw: 7 });
  s += `<path d="M-30,-10 Q-34,20 -18,36" stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.8"/>`;
  if (mood !== 'none') {
    s += `<circle cx="-18" cy="8" r="7" fill="${INK}"/><circle cx="18" cy="8" r="7" fill="${INK}"/>`;
    s += mood === 'surprised' ? `<ellipse cx="0" cy="34" rx="8" ry="11" fill="${INK}"/>` : `<path d="M-14,28 Q0,40 14,28" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}
// thirstGauge(x,y,sc,v,t,label) round car-style dial (EMPTY..FULL arc red->green), needle at v 0..1 (0 = left/red),
// alarm bulb on top blinks red when v < 0.25. (x,y) = dial centre, ~420*sc wide.
function thirstGauge(x, y, sc = 1, v = 0.5, t = 0, lab = 'THIRST') {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += celShape({ cx: 0, cy: 0, r: 210 }, '#2b3448', { sw: 10 });
  s += `<circle cx="0" cy="0" r="180" fill="#f4efe2" stroke="${INK}" stroke-width="6"/>`;
  const cols = ['#e8413a', '#ff8a3d', '#ffd23f', '#9ad94a', '#4fc36e'];
  for (let i = 0; i < 5; i++) {
    const a0 = Math.PI * (1 + i / 5), a1 = Math.PI * (1 + (i + 1) / 5), r = 150;
    s += `<path d="M${n(Math.cos(a0) * r)},${n(Math.sin(a0) * r)} A${r},${r} 0 0 1 ${n(Math.cos(a1) * r)},${n(Math.sin(a1) * r)}" stroke="${cols[i]}" stroke-width="26" fill="none"/>`;
  }
  s += txt(-112, 50, 'E', 44, '#e8413a') + txt(112, 50, 'F', 44, '#2e9a4f') + txt(0, 110, lab, 40, INK);
  const a = Math.PI * (1 + clamp(v)) + Math.sin(t * 20) * 0.02;
  s += `<path d="M0,0 L${n(Math.cos(a) * 140)},${n(Math.sin(a) * 140)}" stroke="#d7263d" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="0" r="22" fill="${INK}"/>`;
  const on = v < 0.25 && Math.floor(t * 4) % 2 === 0;
  s += `<rect x="-30" y="-262" width="60" height="40" rx="8" fill="#555" stroke="${INK}" stroke-width="6"/>`;
  s += `<circle cx="0" cy="-262" r="34" fill="${on ? '#ff3b30' : '#8a2a25'}" stroke="${INK}" stroke-width="7"/>`;
  if (on) s += `<circle cx="0" cy="-262" r="70" fill="#ff3b30" opacity="0.25"/>`;
  return s + `</g>`;
}
// markerSwipe(x,y,w,h,p,col) highlighter stroke sweeping left->right over text, (x,y) = top-left, p 0..1 progress
function markerSwipe(x, y, w, h, p = 1, col = '#fff04a') {
  if (p <= 0) return '';
  return `<rect x="${n(x)}" y="${n(y)}" width="${n(w * clamp(p))}" height="${n(h)}" rx="${n(h * 0.3)}" fill="${col}" opacity="0.55"/>`;
}
// ---- Historias Club #11: el robo de la Mona Lisa (2026-12-04): bgs "louvre", "stairs", "office1911", "office1913"; monaLisa, woodTrunk,
// woodTable, thumbPrint, printCard, workSmock, beret, sailorStripes (wear: workSmock, beret, sailorStripes)
// BG "louvre": museum gallery at night: deep red damask walls, gilded cornice, generic framed landscapes at the sides, dark
// wainscot, parquet floor, skylight at the top. The centre wall (x 300..780, y 300..1100) is plain: hang monaLisa(540, 700, ...).
BG4.louvre = (t) => {
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="#8a3a38"/>`;
  for (let r = 0, y = 230; y < 1120; y += 96, r++)
    for (let x = BGX0 + (r % 2) * 48; x < BGX1; x += 96) w += `<path d="M${x},${y} l14,18 l-14,18 l-14,-18 Z" fill="#7a3230"/>`;
  w += `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="780" fill="#3e3640"/>`;
  w += `<rect x="250" y="-200" width="580" height="300" fill="#a9c0d8" stroke="${INK}" stroke-width="9"/>`;
  for (const gx of [395, 540, 685]) w += `<path d="M${gx},-200 L${gx},100" stroke="${INK}" stroke-width="7"/>`;
  w += `<path d="M250,-50 L830,-50" stroke="${INK}" stroke-width="7"/>`;
  w += `<rect x="${BGX0}" y="168" width="${BGX1 - BGX0}" height="44" fill="#b8903e" stroke="${INK}" stroke-width="6"/><path d="M${BGX0},196 L${BGX1},196" stroke="#8a6a2a" stroke-width="5"/>`;
  const land = (cx, cy, fw, fh, k) => {
    let s = `<rect x="${cx - fw / 2}" y="${cy - fh / 2}" width="${fw}" height="${fh}" fill="#b8903e" stroke="${INK}" stroke-width="7"/>`;
    s += `<rect x="${cx - fw / 2 + 26}" y="${cy - fh / 2 + 26}" width="${fw - 52}" height="${fh - 52}" fill="${['#8aa0a8', '#9aa88a', '#a8987a'][k % 3]}" stroke="${INK}" stroke-width="4"/>`;
    s += `<path d="M${cx - fw / 2 + 26},${cy + fh * 0.12} Q${cx - fw * 0.1},${cy - fh * 0.12} ${cx + fw * 0.12},${cy + fh * 0.06} T${cx + fw / 2 - 26},${cy} L${cx + fw / 2 - 26},${cy + fh / 2 - 26} L${cx - fw / 2 + 26},${cy + fh / 2 - 26} Z" fill="${['#5e7050', '#6a6a48', '#4e6058'][k % 3]}"/>`;
    return s + `<circle cx="${cx + fw * 0.22}" cy="${cy - fh * 0.2}" r="${fw * 0.06}" fill="#e8dcae"/>`;
  };
  w += land(40, 640, 300, 380, 0) + land(1040, 600, 280, 420, 1) + land(-420, 660, 360, 300, 2) + land(1500, 640, 340, 340, 0);
  w += land(40, 980, 200, 150, 1) + land(1040, 990, 220, 160, 2);
  w += `<rect x="${BGX0}" y="1120" width="${BGX1 - BGX0}" height="360" fill="#4a2a22"/><rect x="${BGX0}" y="1108" width="${BGX1 - BGX0}" height="24" fill="#b8903e" stroke="${INK}" stroke-width="6"/>`;
  for (let x = BGX0 + 30; x < BGX1; x += 240) w += `<rect x="${x}" y="1170" width="200" height="270" rx="6" fill="#55302a" stroke="${INK}" stroke-opacity="0.45" stroke-width="5"/>`;
  let f = `<rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="740" fill="#7a5434"/>`;
  for (let r = 0, y = 1480; y < 2200; y += 60, r++)
    for (let x = BGX0 + (r % 2) * 60; x < BGX1; x += 120) f += `<path d="M${x},${y} l60,0 l0,60 l-60,0 Z" fill="${r % 2 ? '#6e4a2e' : '#83603e'}" stroke="#5a3c24" stroke-width="3"/>`;
  f += `<line x1="${BGX0}" y1="1480" x2="${BGX1}" y2="1480" stroke="${INK}" stroke-width="6"/>`;
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.88, w], [1, f]];
};
BG_LIGHT.louvre = [540, 230];
// BG "stairs": stone service stairwell (blocks, a flight of steps rising left -> right with an iron railing, a small high window,
// a wall lamp at (300, 560) = BG_LIGHT.stairs). Steps: the landing is y 1480; the flight rises from x 520 (y 1480) to x 1080 (y 1000).
BG4.stairs = (t) => {
  let w = `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="2100" fill="#8d877b"/>`;
  for (let r = 0, y = -560; y < 1480; y += 80, r++) {
    w += `<line x1="${BGX0}" y1="${y}" x2="${BGX1}" y2="${y}" stroke="#77716a" stroke-width="5"/>`;
    for (let x = BGX0 + (r % 2) * 110; x < BGX1; x += 220) w += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 80}" stroke="#77716a" stroke-width="5"/>`;
  }
  w += `<rect x="700" y="200" width="160" height="230" rx="70" fill="#22304a" stroke="${INK}" stroke-width="9"/><path d="M780,200 L780,430 M700,320 L860,320" stroke="${INK}" stroke-width="6"/>`;
  w += `<path d="M280,560 L320,560 L330,610 L270,610 Z" fill="#3a3f44" stroke="${INK}" stroke-width="5"/><circle cx="300" cy="546" r="18" fill="#fff2c4"/><path d="M300,610 L300,660" stroke="${INK}" stroke-width="6"/>`;
  let st = '';
  for (let i = 0; i < 8; i++) {
    const x0 = 520 + i * 70, y0 = 1480 - i * 60;
    st += `<path d="M${x0},${y0} L${x0},${y0 - 60} L${BGX1},${y0 - 60} L${BGX1},${y0} Z" fill="${i % 2 ? '#a39b8c' : '#9a9282'}" stroke="${INK}" stroke-width="5"/>`;
  }
  st += `<path d="M500,1250 L1100,730" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M500,1250 L1100,730" stroke="#3a3f44" stroke-width="6" stroke-linecap="round"/>`;
  for (let i = 0; i < 8; i++) st += `<path d="M${540 + i * 70},${1216 - i * 60} L${540 + i * 70},${1424 - i * 60}" stroke="#3a3f44" stroke-width="7"/>`;
  const f = bgFloor(1480, '#7e786c', '#706a60', 110);
  return [[0, `<rect width="${W}" height="${H}" fill="#0b111c"/>`], [0.9, w + st], [1, f]];
};
BG_LIGHT.stairs = [300, 560];
// BG "office1913": the office1940 room with the wall calendar set to DIC 1913 (Florence art dealer's office)
BG4.office1913 = (t) => {
  const L = BG4.office1940(t), cal = wallCalendar(520, 400, 0.85);
  return L.map(([p, s]) => [p, s.replace(cal, wallCalendar(520, 400, 0.85, 'DIC', '1913'))]);
};
BG_LIGHT.office1913 = BG_LIGHT.office1940;
// BG "office1911": the office1940 room with the wall calendar set to SEP 1911 (Paris police, 1911)
BG4.office1911 = (t) => {
  const L = BG4.office1940(t), cal = wallCalendar(520, 400, 0.85);
  return L.map(([p, s]) => [p, s.replace(cal, wallCalendar(520, 400, 0.85, 'SEP', '1911'))]);
};
BG_LIGHT.office1911 = BG_LIGHT.office1940;
// monaLisa(x, y, sc, o) cartoon of Leonardo's portrait (public domain): woman with dark centre-parted hair, dark dress, folded
// hands, hazy landscape with a winding road, yellowed varnish. (x, y) = centre; painting 360x520 (*sc), the gilded frame adds 40.
// o: {frame: 0 = bare panel, glass: 1 = glass case glare, pegs: 1 = four iron pegs on the wall, empty: 1 = ONLY the pegs and the
// paler patch where it hung, frameOnly: 1 = only the empty gilded frame, smile 0..1, ang}
function monaLisa(x, y, sc = 1, o = {}) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(o.ang || 0)}) scale(${n(sc)})">`;
  const pegs = (o.pegs || o.empty) ? [[-150, -300], [150, -300], [-150, 300], [150, 300]].map(([px, py]) => `<rect x="${px - 9}" y="${py - 9}" width="18" height="18" fill="#2a2a30" stroke="${INK}" stroke-width="4"/><path d="M${px},${py} l0,${py < 0 ? 22 : -22}" stroke="#2a2a30" stroke-width="6"/>`).join('') : '';
  if (o.empty) {
    s += `<rect x="-200" y="-280" width="400" height="560" fill="#9a4a46" opacity="0.6"/><rect x="-200" y="-280" width="400" height="560" fill="none" stroke="#6a2a28" stroke-width="4" stroke-dasharray="14 10"/>`;
    return s + pegs + `</g>`;
  }
  if (o.frameOnly) return s + celShape({ d: 'M-220,-300 L220,-300 L220,300 L-220,300 Z M-180,-260 L-180,260 L180,260 L180,-260 Z', size: 40 }, '#c9a04a', { sw: 8 }) + `</g>`;
  if (o.frame !== 0) s += celShape({ x: -220, y: -300, w: 440, h: 600, rx: 6 }, '#c9a04a', { sw: 8 }) +
    `<rect x="-200" y="-280" width="400" height="560" fill="none" stroke="#8a6a2a" stroke-width="8"/><rect x="-210" y="-290" width="420" height="580" fill="none" stroke="#f0d78a" stroke-width="3" opacity="0.7"/>`;
  s += `<rect x="-180" y="-260" width="360" height="520" fill="#8fa08c" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-180" y="-260" width="360" height="200" fill="#a8b4a0"/>`;
  s += `<path d="M-180,-60 Q-140,-120 -100,-90 Q-60,-130 -30,-80 L-30,40 L-180,40 Z" fill="#6e8070"/><path d="M180,-90 Q140,-140 100,-100 Q60,-120 40,-70 L40,40 L180,40 Z" fill="#748468"/>`;
  s += `<path d="M-170,-30 Q-130,-50 -120,-10 Q-110,20 -150,40" fill="none" stroke="#c4aa72" stroke-width="10" stroke-linecap="round"/><path d="M120,-60 Q150,-30 130,0" fill="none" stroke="#c4aa72" stroke-width="8"/>`;
  s += `<path d="M-180,260 L-180,90 Q-150,40 -90,30 Q0,10 90,30 Q150,40 180,90 L180,260 Z" fill="#3a3324" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-70,40 Q0,90 70,40" fill="#cfa877" stroke="${INK}" stroke-width="4"/><path d="M-90,30 Q0,110 90,30" fill="none" stroke="#c8a24a" stroke-width="4" opacity="0.7"/>`;
  s += `<path d="M-30,10 L-28,42 L28,42 L30,10 Z" fill="#d6ad78"/>`;
  s += `<path d="M-80,-120 Q-92,-200 0,-206 Q92,-200 80,-120 Q92,-40 120,40 Q90,50 60,30 Q40,-60 0,-60 Q-40,-60 -60,30 Q-90,50 -120,40 Q-92,-40 -80,-120 Z" fill="#2e2418" stroke="${INK}" stroke-width="5"/>`;
  s += `<ellipse cx="0" cy="-104" rx="56" ry="76" fill="#dcb37c" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-56,-130 Q0,-200 56,-130 Q30,-168 0,-170 Q-30,-168 -56,-130 Z" fill="#2e2418"/>`;
  s += `<path d="M-30,-112 q10,-6 20,0 M10,-112 q10,-6 20,0" stroke="#3a2a1a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="-20" cy="-106" rx="7" ry="5" fill="#3a2a1a"/><ellipse cx="20" cy="-106" rx="7" ry="5" fill="#3a2a1a"/>`;
  s += `<path d="M0,-100 Q-4,-80 4,-74" stroke="#a8804e" stroke-width="3" fill="none"/>`;
  const sm = o.smile === undefined ? 0.6 : o.smile;
  s += `<path d="M-18,-56 Q0,${n(-56 + 8 * sm)} 18,-56" stroke="#7a4a32" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-90,210 Q-40,170 30,190 Q70,200 90,230 Q40,250 -20,240 Q-70,238 -90,210 Z" fill="#d9b07a" stroke="${INK}" stroke-width="4"/>`;
  s += `<path d="M-10,196 Q30,180 80,206 M0,214 Q40,200 76,222" stroke="#a8804e" stroke-width="3" fill="none"/>`;
  s += `<rect x="-180" y="-260" width="360" height="520" fill="#c9a24a" opacity="0.16"/>`;
  if (o.glass) s += `<rect x="-196" y="-276" width="392" height="552" fill="#dfefff" opacity="0.08" stroke="#dfefff" stroke-opacity="0.5" stroke-width="4"/><path d="M-160,-150 L-40,-270 M-120,-90 L40,-250 M80,250 L170,160" stroke="#ffffff" stroke-width="10" opacity="0.35" stroke-linecap="round"/>`;
  return s + pegs + `</g>`;
}
// woodTrunk(x, y, sc, o) old wooden travel trunk with iron bands, (x, y) = bottom centre, ~440*sc wide, 250 tall.
// o: {open 0..1 (lid swings up and back), show: 1 = the Mona Lisa panel rises inside (wrap the call in redClue for the twist)}
function woodTrunk(x, y, sc = 1, o = {}) {
  if (sc <= 0.01) return '';
  const op = clamp(o.open || 0);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  if (op > 0.02) {
    const lh = 200 * op;
    s += `<path d="M-220,-210 L-236,${n(-210 - lh)} L236,${n(-210 - lh)} L220,-210 Z" fill="#5a3c24" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
      `<path d="M-200,-216 L-212,${n(-204 - lh)} L212,${n(-204 - lh)} L200,-216 Z" fill="#8a2a2a" opacity="0.55"/>`;
    s += `<rect x="-204" y="-210" width="408" height="30" fill="#1c1410"/>`;
    if (o.show) s += monaLisa(10, -300, 0.42, { frame: 0, ang: -6 });
  }
  s += celShape({ x: -220, y: -210, w: 440, h: 210, rx: 8 }, '#7a5434', { sw: 8 });
  for (const bx of [-120, 120]) s += `<rect x="${bx - 10}" y="-210" width="20" height="210" fill="#3a3f44" stroke="${INK}" stroke-width="4"/>`;
  s += `<path d="M-220,-150 L220,-150" stroke="#5a3c24" stroke-width="6"/><rect x="-26" y="-196" width="52" height="58" rx="6" fill="#c9a04a" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-166" r="8" fill="${INK}"/>`;
  for (const [cx, cy] of [[-220, -210], [220, -210], [-220, 0], [220, 0]]) s += `<rect x="${cx - 16}" y="${cy - 16}" width="32" height="32" fill="#3a3f44" stroke="${INK}" stroke-width="4"/>`;
  if (op <= 0.02) s += `<path d="M-220,-210 L-220,-240 Q0,-290 220,-240 L220,-210 Z" fill="#83603e" stroke="${INK}" stroke-width="7"/><path d="M-120,-210 L-120,-262 M120,-210 L120,-262" stroke="#3a3f44" stroke-width="16"/>`;
  return s + `</g>`;
}
// woodTable(x, y, sc, o) plain wooden table, (x, y) = floor centre, top at y - 300*sc, ~580*sc wide. Draw a woodTrunk under it
// first (trunk at the same x, y, sc 0.9 fits between the legs). o: {cloth: col (short tablecloth), items}
function woodTable(x, y, sc = 1, o = {}) {
  if (sc <= 0.01) return '';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (const lx of [-260, 240]) s += celShape({ x: lx, y: -290, w: 26, h: 290, rx: 4 }, '#6a4a2e', { sw: 6 });
  s += celShape({ x: -300, y: -330, w: 600, h: 44, rx: 6 }, '#8a6440', { sw: 7 });
  if (o.cloth) s += `<path d="M-300,-330 L300,-330 L310,-250 Q150,-236 0,-254 Q-150,-236 -310,-250 Z" fill="${o.cloth}" stroke="${INK}" stroke-width="6"/>`;
  return s + `</g>`;
}
// thumbPrint(x, y, sc, o) a fingerprint (whorl of broken ridges), (x, y) = centre, ~130x170 *sc. o: {col, p 0..1 drawn, ang}
function thumbPrint(x, y, sc = 1, o = {}) {
  if (sc <= 0.01) return '';
  const col = o.col || '#2a2420', p = o.p === undefined ? 1 : clamp(o.p);
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(o.ang || 0)}) scale(${n(sc)})">`;
  for (let i = 0; i < 8; i++) {
    const rx = 8 + i * 8, ry = 12 + i * 10.5, g = (i * 47) % 360;
    const len = Math.PI * (rx + ry);
    s += `<ellipse cx="0" cy="${n(i * 1.5)}" rx="${rx}" ry="${n(ry)}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" pathLength="${n(len)}" ` +
      `stroke-dasharray="${n(len * 0.82 * p)} ${n(len)}" transform="rotate(${g} 0 ${n(i * 1.5)})"/>`;
  }
  return s + `</g>`;
}
// printCard(x, y, sc, ang, o) 1909 police record card: dark header, front mugshot (moustache), typed name, and a row of five
// finger boxes with prints. (x, y) = centre (~620*sc wide, 820 tall). o: {head, sub, name, year, hi 0..1 (red ring around the
// thumb box = the match), paper}
function printCard(x, y, sc = 1, ang = -3, o = {}) {
  const mono = 'DejaVu Sans Mono, monospace', ink = '#2a2420', hi = clamp(o.hi || 0);
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ x: -310, y: -410, w: 620, h: 820, rx: 8 }, o.paper || '#e9dfc6', { sw: 8, k: 0.5 });
  s += `<rect x="-306" y="-406" width="612" height="96" fill="#3a3f48"/><text x="0" y="-366" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="34" fill="#f2efe6">${o.head || 'POLICÍA DE PARÍS'}</text>`;
  s += `<text x="0" y="-326" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="22" fill="#cfc6b2">${o.sub || 'FICHA DE IDENTIFICACIÓN'}</text>`;
  s += `<rect x="-280" y="-284" width="250" height="300" fill="#c9cdd0" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-260,16 Q-256,-78 -155,-84 Q-54,-78 -50,16 Z" fill="#5a5048" stroke="${INK}" stroke-width="5"/>`;
  s += `<circle cx="-155" cy="-158" r="62" fill="#e8d4bc" stroke="${INK}" stroke-width="5"/><path d="M-217,-168 Q-220,-232 -155,-232 Q-92,-230 -90,-168 Q-102,-208 -150,-210 Q-198,-208 -217,-168 Z" fill="#2a2018" stroke="${INK}" stroke-width="4"/>`;
  s += `<circle cx="-178" cy="-160" r="6" fill="${INK}"/><circle cx="-132" cy="-160" r="6" fill="${INK}"/><path d="M-186,-128 Q-170,-142 -155,-132 Q-140,-142 -124,-128 Q-140,-134 -155,-126 Q-170,-134 -186,-128 Z" fill="#2a1d16"/>`;
  const row = (yy, k, v, fs = 30) => `<text x="10" y="${yy}" font-family="${mono}" font-weight="700" font-size="20" fill="#7a6a54">${k}</text><text x="10" y="${yy + 36}" font-family="${mono}" font-weight="700" font-size="${fs}" fill="${ink}">${v}</text>`;
  s += row(-250, 'NOMBRE', o.name || 'PERUGGIA, V.', 30) + row(-160, 'NACIONALIDAD', o.nat || 'ITALIANA', 28) + row(-70, 'AÑO', o.year || '1909', 40);
  s += `<text x="0" y="74" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="22" fill="#7a6a54">HUELLAS DACTILARES</text>`;
  for (let i = 0; i < 5; i++) {
    const bx = -280 + i * 114;
    s += `<rect x="${bx}" y="96" width="104" height="150" fill="#f4eee0" stroke="${INK}" stroke-width="4"/>` + thumbPrint(bx + 52, 172, 0.55, { col: '#4a4038', ang: (i - 2) * 6 });
  }
  for (let i = 0; i < 3; i++) s += `<rect x="${-280 + i * 60}" y="${300 + (i % 2) * 8}" width="${400 - i * 100}" height="10" fill="#c2b494"/>`;
  if (hi > 0) {
    const len = 1000;
    s += `<ellipse cx="-228" cy="171" rx="84" ry="108" fill="none" stroke="#d7263d" stroke-width="9" pathLength="${len}" stroke-dasharray="${n(len * hi)} ${len}"/>`;
  }
  return s + `</g>`;
}
// workSmock(gx, gy, sc) workman's white smock front (round collar, buttons, chest pocket) on a guy whose body is white (wear)
function workSmock(gx, gy, sc) {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-40,-224 Q0,-196 40,-224 L30,-206 Q0,-186 -30,-206 Z" fill="#e6e2d8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M0,-200 L0,-96" stroke="#c9c4b8" stroke-width="4"/>`;
  for (const by of [-180, -150, -120]) s += `<circle cx="0" cy="${by}" r="5" fill="#b8b2a4" stroke="${INK}" stroke-width="3"/>`;
  s += `<path d="M18,-176 L44,-176 L44,-150 L18,-150 Z" fill="none" stroke="#c9c4b8" stroke-width="4"/>`;
  return s + `</g>`;
}
// beret(gx, gy, sc, col) painter's flat beret tilted to one side, with a small stalk (wear)
function beret(gx, gy, sc, col = '#2a2a3a') {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-84,-338 Q-96,-392 -10,-400 Q78,-404 92,-352 Q60,-336 0,-340 Q-50,-344 -84,-338 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M0,-400 l4,-16" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-60,-380 Q-10,-394 50,-382" stroke="#fff" stroke-opacity="0.2" stroke-width="6" fill="none"/></g>`;
}
// sailorStripes(gx, gy, sc, col) horizontal navy stripes on a guy's white torso (a striped sailor shirt) (wear)
function sailorStripes(gx, gy, sc, col = '#26365a') {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  for (let y = -200; y <= -100; y += 22) {
    const hw = y < -160 ? 46 + (y + 214) * 0.26 : y < -112 ? 60 : 52 + (y + 88) * -0.4;
    s += `<path d="M${n(-hw + 6)},${y} L${n(hw - 6)},${y}" stroke="${col}" stroke-width="9" stroke-linecap="round"/>`;
  }
  return s + `</g>`;
}

// ---- Added 2026-12-04 evening (stress turns hair gray myth)
// puffyHair(gx, gy, sc, gray, t) short curly hair on a guy (wear at the guy's own x,y,sc). gray 0..1 turns the puffs grey one by one.
function puffyHair(gx, gy, sc, gray = 0, t = 0) {
  const P = [[-70, -318, 30], [-52, -356, 34], [-14, -376, 36], [26, -364, 34], [56, -330, 28], [-34, -380, 26], [6, -392, 24], [-82, -286, 20], [62, -296, 18]];
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  P.forEach(([x, y, r], i) => {
    const g = clamp(gray * 1.4 - (((i * 37) % 9) / 9) * 0.5);
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${mixHex('#4a3020', '#dcdce2', g)}" stroke="${INK}" stroke-width="6"/>`;
  });
  P.forEach(([x, y, r], i) => { const g = clamp(gray * 1.4 - (((i * 37) % 9) / 9) * 0.5); s += `<circle cx="${x}" cy="${y}" r="${r - 6}" fill="${mixHex('#4a3020', '#dcdce2', g)}"/>`; });
  s += `<path d="M-40,-372 Q-20,-384 0,-378" fill="none" stroke="#fff" stroke-opacity="0.25" stroke-width="6" stroke-linecap="round"/></g>`;
  return s;
}
// hairRoot(x, y, sc, t, o) cross-section of skin with ONE hair and its root (bulb) at (x, y + 200*sc); (x, y) = skin surface centre,
// ~900*sc wide, hair rises to y - (520 + grow)*sc. o: {gray 0..1 new hair colour near the root, cells 0..1 pigment cells left (5 cute
// brown cells around the bulb), nerve 0..1 yellow nerve from the left with travelling pulses + green "panic" droplets, dead 0..1 grey
// "DEAD" tint on the part above the skin, grow px, face 1}
function hairRoot(x, y, sc, t, o = {}) {
  const gray = o.gray || 0, cells = o.cells === undefined ? 1 : o.cells, nerve = o.nerve || 0, grow = o.grow || 0;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-460" y="0" width="920" height="330" rx="26" fill="#f2c7a5" stroke="${INK}" stroke-width="9"/><rect x="-451" y="120" width="902" height="200" rx="18" fill="#e9a98a"/>`;
  s += `<path d="M-460,22 Q-230,4 0,22 T460,22" fill="none" stroke="#d89a7c" stroke-width="7"/>`;
  // follicle tube + bulb
  s += `<path d="M-40,0 L-46,170 Q-80,250 0,262 Q80,250 46,170 L40,0" fill="#d98d74" stroke="${INK}" stroke-width="7"/>`;
  // hair shaft: top (old) part dark, part near the root coloured by gray
  const top = -520 - grow, mid = -140;
  s += `<path d="M-16,${top + 30} Q0,${top} 16,${top + 30} L18,${mid} L-18,${mid} Z" fill="#3a2a1e" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="-18" y="${mid}" width="36" height="${-mid + 200}" fill="${mixHex('#3a2a1e', '#e4e4ea', gray)}" stroke="${INK}" stroke-width="6"/>`;
  s += `<path d="M-6,${top + 50} L-6,${mid - 10}" stroke="#fff" stroke-opacity="0.25" stroke-width="6" stroke-linecap="round"/>`;
  if (o.dead) s += `<rect x="-22" y="${top + 10}" width="44" height="${-top - 10}" fill="#9aa0a8" opacity="${n(0.55 * o.dead)}"/>`;
  s += `<circle cx="0" cy="212" r="40" fill="${mixHex('#7a4a2a', '#c9b9b0', gray)}" stroke="${INK}" stroke-width="6"/>`;
  // pigment cells
  const CP = [[-92, 170], [-84, 250], [0, 300], [84, 250], [92, 170]];
  CP.forEach(([cx, cy], i) => {
    const k = clamp((cells * 5 - i) * 1.0);
    if (k <= 0.02) { if (cells < 1) s += `<g opacity="0.5"><path d="M${cx - 12},${cy - 12} L${cx + 12},${cy + 12} M${cx + 12},${cy - 12} L${cx - 12},${cy + 12}" stroke="#8a6a60" stroke-width="5" stroke-linecap="round"/></g>`; return; }
    const r = 26 * k, wob = Math.sin(t * 5 + i) * 2;
    s += celShape({ cx, cy: cy + wob, r }, '#8b5a2b', { sw: 5 });
    if (o.face !== 0 && k > 0.6) {
      const scared = nerve > 0.3;
      s += `<circle cx="${cx - 8}" cy="${cy - 4 + wob}" r="${scared ? 4.5 : 3.5}" fill="${INK}"/><circle cx="${cx + 8}" cy="${cy - 4 + wob}" r="${scared ? 4.5 : 3.5}" fill="${INK}"/>`;
      s += scared ? `<ellipse cx="${cx}" cy="${cy + 9 + wob}" rx="5" ry="6" fill="${INK}"/>` : `<path d="M${cx - 7},${cy + 7 + wob} Q${cx},${cy + 13 + wob} ${cx + 7},${cy + 7 + wob}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    }
  });
  // nerve
  if (nerve > 0.01) {
    const nd = `M-460,190 C-360,120 -300,280 -200,200 C-150,160 -120,230 -100,215`;
    s += `<path d="${nd}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round" opacity="${n(nerve)}"/><path d="${nd}" fill="none" stroke="#ffd23f" stroke-width="12" stroke-linecap="round" opacity="${n(nerve)}"/>`;
    for (let i = 0; i < 3; i++) {
      const u = (t * 1.6 + i / 3) % 1, px = -460 + u * 360, py = 190 + Math.sin(u * Math.PI * 2.2) * 40;
      s += `<circle cx="${n(px)}" cy="${n(py)}" r="${n(14 * nerve)}" fill="#fff8c0" stroke="#ff9f1a" stroke-width="4"/>`;
    }
    for (let i = 0; i < 7; i++) {
      const u = (t * 0.9 + i / 7) % 1, a = i * 0.9 + t * 0.6, rr = 50 + u * 90;
      s += `<circle cx="${n(-60 + Math.cos(a) * rr * 0.8)}" cy="${n(220 + Math.sin(a) * rr * 0.5)}" r="${n(10 * nerve * (1 - u * 0.5))}" fill="#7be35a" stroke="${INK}" stroke-width="3" opacity="${n(nerve * (1 - u * 0.6))}"/>`;
    }
  }
  return s + `</g>`;
}
// beachScene(t, y) sand + sea + sun + palm for a vacation shot (draw before characters; y = sand line, ~1480)
function beachScene(t, y = 1480) {
  let s = `<rect x="0" y="0" width="1080" height="${y - 260}" fill="#8fd6ff"/><circle cx="860" cy="380" r="110" fill="#ffe25a" stroke="${INK}" stroke-width="8"/>`;
  s += `<rect x="0" y="${y - 260}" width="1080" height="260" fill="#2fa6d9"/>`;
  for (let i = 0; i < 6; i++) { const wx = ((i * 220 + t * 40) % 1300) - 110; s += `<path d="M${n(wx)},${y - 180 + (i % 2) * 70} q30,-18 60,0 q30,18 60,0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`; }
  s += `<path d="M0,${y} Q540,${y - 40} 1080,${y} L1080,1920 L0,1920 Z" fill="#f4d58d" stroke="${INK}" stroke-width="8"/>`;
  // palm
  const px = 150, sw = Math.sin(t * 1.5) * 6;
  s += `<path d="M${px - 20},${y + 20} Q${px + 10},${y - 300} ${px + 60 + sw},${y - 560}" fill="none" stroke="${INK}" stroke-width="44" stroke-linecap="round"/><path d="M${px - 20},${y + 20} Q${px + 10},${y - 300} ${px + 60 + sw},${y - 560}" fill="none" stroke="#a8743f" stroke-width="30" stroke-linecap="round"/>`;
  for (let i = 0; i < 5; i++) { const a = -2.6 + i * 0.75 + Math.sin(t * 2 + i) * 0.05, cx = px + 60 + sw, cy = y - 560; s += `<path d="M${cx},${cy} Q${n(cx + Math.cos(a) * 120)},${n(cy + Math.sin(a) * 120 - 40)} ${n(cx + Math.cos(a) * 240)},${n(cy + Math.sin(a) * 240 + 40)} Q${n(cx + Math.cos(a) * 110)},${n(cy + Math.sin(a) * 110 + 10)} ${cx},${cy} Z" fill="#3fae4f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`; }
  return s;
}
// ---- Historias Club #12 Anastasia / Anna Anderson (2026-12-05): bgs "canal" (Berlin canal at night), "office1927"; dressSkirt,
// clocheHat (wear), portraitPhoto, familyPhoto, grenade, sampleJar, dnaGel, urn, digPit ----
// BG "canal": a Berlin canal at night (1920s): starry navy sky, far rooftops with lit windows, a dark iron bridge (deck y 630-700,
// a wide arch over the water), dark water y 900-1390 with ripples and lamp reflections, a cobbled quay in front (curb at y 1380;
// stand guys with their feet at 1480-1720) with a lamp post. Light: the quay lamp (BG_LIGHT.canal = [790, 520]).
BG4.canal = (t) => {
  const r = rng(31);
  let sky = `<rect width="${W}" height="${H}" fill="#0b1226"/><rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="1520" fill="#101a32"/><rect x="${BGX0}" y="560" width="${BGX1 - BGX0}" height="380" fill="#16223e"/>`;
  for (let i = 0; i < 50; i++) sky += `<circle cx="${n(BGX0 + r() * (BGX1 - BGX0))}" cy="${n(-500 + r() * 900)}" r="${n(1.5 + r() * 2.2)}" fill="#dfe9ff" opacity="${n(0.3 + 0.45 * Math.abs(Math.sin(t * 1.1 + i)))}"/>`;
  let far = '';
  for (let x = BGX0; x < BGX1;) {
    const bw = 150 + r() * 130, bh = 240 + r() * 300, top = 930 - bh, peak = top - 50 - r() * 30;
    far += `<path d="M${n(x)},${n(top)} L${n(x + bw / 2)},${n(peak)} L${n(x + bw)},${n(top)} L${n(x + bw)},960 L${n(x)},960 Z" fill="${r() < 0.5 ? '#1a2440' : '#1e2a4a'}" stroke="#0e1428" stroke-width="4"/>`;
    if (r() < 0.6) far += `<rect x="${n(x + bw * 0.68)}" y="${n(top - 66)}" width="22" height="56" fill="#141c34"/>`;
    for (let wy = top + 40; wy < 880; wy += 70) for (let wx = x + 22; wx < x + bw - 30; wx += 52) {
      const lit = r() < 0.3;
      far += `<rect x="${n(wx)}" y="${n(wy)}" width="24" height="34" fill="${lit ? '#ffd27a' : '#26324f'}" opacity="${lit ? 0.85 : 1}"/>`;
    }
    x += bw + 8;
  }
  let br = `<path d="M${BGX0},630 L${BGX1},630 L${BGX1},980 L1320,980 Q1300,724 540,716 Q-220,724 -240,980 L${BGX0},980 Z" fill="#1e2638" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  br += `<path d="M${BGX0},600 L${BGX1},600" stroke="#2c3650" stroke-width="10"/>`;
  for (let x = BGX0; x < BGX1; x += 38) br += `<rect x="${x}" y="600" width="9" height="30" fill="#2c3650"/>`;
  for (let x = -300; x < 1400; x += 70) br += `<circle cx="${x}" cy="666" r="5" fill="#2c3650"/>`;
  for (const lx of [180, 900]) br += `<rect x="${lx - 6}" y="500" width="12" height="130" fill="#2c3650"/>` + glowRings(lx, 494, 60, '#ffd27a', 3, 0.12) + `<circle cx="${lx}" cy="494" r="14" fill="#ffe7a8"/>`;
  let wat = `<rect x="${BGX0}" y="900" width="${BGX1 - BGX0}" height="${H + 400 - 900}" fill="#0e1a2c"/>`;
  for (let row = 0, y = 916; y < 1400; row++, y += 20 + row * 4) {
    const len = 30 + row * 9, gap = 90 + row * 14, sh = ((t * (12 + row * 3)) % gap) - gap;
    for (let xx = BGX0 + sh + (row % 2) * gap * 0.5; xx < BGX1; xx += gap) wat += `<path d="M${n(xx)},${n(y)} q${n(len / 2)},-${n(3 + row * 0.6)} ${n(len)},0" fill="none" stroke="#24385a" stroke-width="${n(2 + row * 0.35)}" stroke-linecap="round"/>`;
  }
  for (const [lx, a] of [[180, 0.35], [900, 0.35], [790, 0.5]]) for (let i = 0; i < 12; i++) {
    const y = 910 + i * i * 3.4, w = 14 + i * 4, j = Math.sin(t * 2 + i * 1.7 + lx) * (6 + i * 1.5);
    wat += `<rect x="${n(lx - w / 2 + j)}" y="${n(y)}" width="${n(w)}" height="${n(3 + i * 0.35)}" rx="2" fill="#ffd27a" opacity="${n(a - i * 0.022)}"/>`;
  }
  let q = `<rect x="${BGX0}" y="1380" width="${BGX1 - BGX0}" height="44" fill="#6e6a64" stroke="${INK}" stroke-width="6"/><rect x="${BGX0}" y="1424" width="${BGX1 - BGX0}" height="900" fill="#343a46"/>`;
  for (let row = 0, y = 1452; y < 2200; row++, y += 40 + row * 4) for (let x = BGX0 + (row % 2) * 45; x < BGX1; x += 92) q += `<ellipse cx="${x}" cy="${y}" rx="${36 + row * 2}" ry="${12 + row}" fill="#3e4552" stroke="#2a2f3a" stroke-width="3"/>`;
  q += `<path d="M120,1400 L120,1330 Q155,1308 190,1330 L190,1400 Z" fill="#2a2f38" stroke="${INK}" stroke-width="6"/><ellipse cx="790" cy="1620" rx="170" ry="34" fill="#ffd27a" opacity="0.2"/>` + lampPost(720, 1480, 1);
  return [[0, sky], [0.3, far], [0.55, br], [0.9, wat], [1, q]];
};
BG_LIGHT.canal = [790, 520];
// BG "office1927": the office1940 room with the wall calendar set to MAR 1927 (the detective's office)
BG4.office1927 = (t) => {
  const L = BG4.office1940(t), cal = wallCalendar(520, 400, 0.85);
  return L.map(([p, s]) => [p, s.replace(cal, wallCalendar(520, 400, 0.85, 'MAR', '1927'))]);
};
BG_LIGHT.office1927 = BG_LIGHT.office1940;
// dressSkirt(gx, gy, sc, col) 1920s skirt over the guy's hips (wear: draw it at the guy's x, y, sc; body = same colour = a dress)
function dressSkirt(gx, gy, sc, col = '#5a4a6a') {
  const dk = mixHex(col, '#000000', 0.25);
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-52,-108 Q0,-96 52,-108 L72,-34 Q0,-20 -72,-34 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M-22,-100 L-30,-30 M22,-100 L30,-30" stroke="${dk}" stroke-width="5" fill="none"/></g>`;
}
// clocheHat(gx, gy, sc, col) 1920s bell-shaped women's hat pulled low, with a band and a pin (wear)
function clocheHat(gx, gy, sc, col = '#4a3a5a') {
  const dk = mixHex(col, '#000000', 0.3);
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-86,-316 Q-94,-412 -6,-414 Q82,-412 76,-316 Q-6,-300 -86,-316 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<path d="M-84,-338 Q-6,-322 74,-338" stroke="${dk}" stroke-width="14" fill="none"/><circle cx="46" cy="-338" r="12" fill="#c9a24a" stroke="${INK}" stroke-width="4"/></g>`;
}
// portraitPhoto(x, y, sc, ang, o) sepia studio portrait of a young woman on a card mount, (x, y) = centre (~360x470*sc).
// o: {hair, dress ('#f2efe6' = the white-dress princess photo), pearls, scarf (worker headscarf colour), scar 0..1 (marks on the
// forehead), cap (caption under the photo), q 0..1 (big "?"), red 0..1 (red mount = the clue), fade 0..1 (fades to a ghost)}
function portraitPhoto(x, y, sc = 1, ang = 3, o = {}) {
  const hair = o.hair || '#4a3424', dress = o.dress || '#6a5a48', red = clamp(o.red || 0), fade = clamp(o.fade || 0);
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})" opacity="${n(1 - fade * 0.85)}">`;
  s += celShape({ x: -180, y: -235, w: 360, h: 470, rx: 8 }, mixHex('#efe6d0', '#d7263d', red), { sw: 7, k: 0.5 });
  s += `<rect x="-150" y="-205" width="300" height="350" fill="#c9b48e"/><ellipse cx="0" cy="-50" rx="140" ry="160" fill="#dccaa6"/>`;
  if (!o.scarf) s += `<path d="M-74,-60 Q-92,-172 0,-178 Q92,-172 74,-60 L82,44 L-82,44 Z" fill="${hair}"/>`;
  s += `<path d="M-132,145 Q-128,40 -42,28 L42,28 Q128,40 132,145 Z" fill="${dress}" stroke="#4a3a2a" stroke-width="4"/>`;
  s += `<rect x="-18" y="-12" width="36" height="46" fill="#d2ad86"/><ellipse cx="0" cy="-72" rx="56" ry="68" fill="#e2c09a" stroke="#4a3a2a" stroke-width="4"/>`;
  if (o.scarf) s += `<path d="M-66,-70 Q-74,-160 0,-162 Q74,-160 66,-70 Q60,-120 0,-124 Q-60,-120 -66,-70 Z" fill="${o.scarf}" stroke="#4a3a2a" stroke-width="4"/><path d="M-66,-70 L-80,20 L-40,10 Z M66,-70 L80,20 L40,10 Z" fill="${o.scarf}" stroke="#4a3a2a" stroke-width="4"/>`;
  else s += `<path d="M-60,-92 Q-52,-152 0,-144 Q52,-152 60,-92 Q30,-126 0,-120 Q-30,-126 -60,-92 Z" fill="${hair}"/>`;
  s += `<ellipse cx="-20" cy="-76" rx="6" ry="8" fill="#3a2a20"/><ellipse cx="20" cy="-76" rx="6" ry="8" fill="#3a2a20"/><path d="M-32,-94 q12,-6 24,0 M8,-94 q12,-6 24,0" stroke="#4a3a2a" stroke-width="4" fill="none"/>` +
    `<path d="M-3,-62 q4,8 -2,12" stroke="#a8805a" stroke-width="3" fill="none"/><path d="M-14,-36 q14,7 28,0" stroke="#8a5a4a" stroke-width="4" fill="none"/>`;
  if (o.pearls) for (let i = 0; i < 9; i++) { const a = Math.PI * (0.15 + 0.7 * i / 8); s += `<circle cx="${n(-Math.cos(a) * 46)}" cy="${n(32 + Math.sin(a) * 22)}" r="6" fill="#f8f4ea" stroke="#8a7a5a" stroke-width="2"/>`; }
  if (o.scar > 0) s += `<g opacity="${n(clamp(o.scar))}"><path d="M14,-122 l30,12 M22,-130 l-5,18 M32,-126 l-5,18 M-40,-104 l-16,20" stroke="#7a3a2e" stroke-width="4" stroke-linecap="round"/></g>`;
  s += `<rect x="-150" y="-205" width="300" height="350" fill="#e8d4a8" opacity="0.2"/>`;
  if (o.cap) s += `<text x="0" y="200" text-anchor="middle" font-family="DejaVu Serif, serif" font-style="italic" font-size="34" fill="${red > 0.5 ? '#f2efe6' : '#3a2f25'}">${o.cap}</text>`;
  if (o.q > 0) s += `<text x="0" y="-10" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${n(230 * clamp(o.q))}" fill="#2a2420" opacity="0.82">?</text>`;
  return s + `</g>`;
}
// familyPhoto(x, y, sc, ang, o) sepia group portrait of a family of seven (father with beard, mother, four daughters in white,
// a small boy in a sailor suit), (x, y) = centre (~600x440*sc). o: {cap, fade 0..1 (all fade to ghosts), ring (index 0..6 of a
// figure to circle: 0 father, 1 mother, 2-5 daughters, 6 boy), ringCol, gone (index of a figure that is cut out / blank)}
function familyPhoto(x, y, sc = 1, ang = -3, o = {}) {
  const fade = clamp(o.fade || 0);
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ x: -300, y: -220, w: 600, h: 440, rx: 8 }, '#efe6d0', { sw: 7, k: 0.5 });
  s += `<rect x="-270" y="-192" width="540" height="330" fill="#c9b48e"/><rect x="-270" y="70" width="540" height="68" fill="#b39c74"/>`;
  const F = [[-80, -60, 1.15, '#4a4a40', '#4a3424', 1], [80, -60, 1.1, '#e8dcc0', '#6a4a30', 0], [-215, 0, 0.9, '#f2efe6', '#7a5a3a', 0], [-140, 10, 0.86, '#f2efe6', '#6a4a30', 0],
    [140, 10, 0.86, '#f2efe6', '#8a6a44', 0], [215, 0, 0.88, '#f2efe6', '#7a5a3a', 0], [0, 40, 0.72, '#e8eef2', '#6a4a30', 0]];
  F.forEach(([fx, fy, k, col, hc, beard], i) => {
    const g = `<g transform="translate(${fx} ${fy}) scale(${k})" opacity="${n(1 - fade * 0.8)}">` +
      `<path d="M-46,${n(130 / k)} L-44,10 Q0,-6 44,10 L46,${n(130 / k)} Z" fill="${col}" stroke="#4a3a2a" stroke-width="4"/>` +
      (i >= 2 && i <= 5 ? `<path d="M-30,-34 Q-36,30 -26,40 L26,40 Q36,30 30,-34 Z" fill="${hc}"/>` : '') +
      `<circle cx="0" cy="-30" r="28" fill="#e2c09a" stroke="#4a3a2a" stroke-width="4"/><path d="M-28,-36 Q-26,-66 0,-64 Q26,-66 28,-36 Q12,-52 0,-50 Q-12,-52 -28,-36 Z" fill="${hc}"/>` +
      (beard ? `<path d="M-22,-24 Q-20,6 0,8 Q20,6 22,-24 Q0,-14 -22,-24 Z" fill="${hc}"/>` : `<path d="M-8,-18 q8,4 16,0" stroke="#8a5a4a" stroke-width="3" fill="none"/>`) +
      (i === 6 ? `<path d="M-30,16 L0,34 L30,16" stroke="#3e5a7a" stroke-width="6" fill="none"/>` : '') + `</g>`;
    if (o.gone === i) s += `<g transform="translate(${fx} ${fy}) scale(${k})"><path d="M-40,128 L-40,-60 Q0,-80 40,-60 L40,128 Z" fill="#e6d8b8" stroke="#8a7a5a" stroke-width="4" stroke-dasharray="12 8"/></g>`;
    else s += g;
    if (o.ring === i) s += `<ellipse cx="${fx}" cy="${n(fy - 10)}" rx="${n(48 * k)}" ry="${n(84 * k)}" fill="none" stroke="${o.ringCol || '#f2efe6'}" stroke-width="7" stroke-dasharray="16 9"/>`;
  });
  s += `<rect x="-270" y="-192" width="540" height="330" fill="#e8d4a8" opacity="0.2"/>`;
  if (o.cap) s += `<text x="0" y="186" text-anchor="middle" font-family="DejaVu Serif, serif" font-style="italic" font-size="36" fill="#3a2f25">${o.cap}</text>`;
  return s + `</g>`;
}
// grenade(x, y, sc, ang) WWI stick grenade (metal head, wooden handle), (x, y) = centre of the head
function grenade(x, y, sc = 1, ang = 0) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">` + celShape({ x: -16, y: 30, w: 32, h: 160, rx: 8 }, '#a8784a', { sw: 6 }) +
    celShape({ x: -42, y: -44, w: 84, h: 84, rx: 14 }, '#5d6352', { sw: 6 }) + `<rect x="-42" y="-14" width="84" height="12" fill="#4a5044"/><circle cx="0" cy="196" r="10" fill="#c9a24a" stroke="${INK}" stroke-width="4"/></g>`;
}
// sampleJar(x, y, sc, o) hospital specimen jar with a typed label, (x, y) = bottom centre (~200x290*sc).
// o: {label ('MUESTRA'), sub ('1979'), red 0..1 (the label turns red = the clue)}
function sampleJar(x, y, sc = 1, o = {}) {
  const red = clamp(o.red || 0), txt = red > 0.5 ? '#f2efe6' : '#2a2420', mono = 'DejaVu Sans Mono, monospace';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-80" y="-176" width="160" height="166" rx="18" fill="#e9e2b8" opacity="0.6"/><path d="M-30,-60 Q-42,-104 -6,-108 Q30,-114 34,-80 Q40,-46 4,-44 Q-24,-42 -30,-60 Z" fill="#d8b0a0" stroke="#8a6a5a" stroke-width="4"/>`;
  s += `<rect x="-92" y="-250" width="184" height="250" rx="26" fill="#cfe3ef" fill-opacity="0.35" stroke="${INK}" stroke-width="7"/><path d="M-68,-232 L-68,-30" stroke="#fff" stroke-opacity="0.5" stroke-width="10" stroke-linecap="round"/>`;
  s += `<rect x="-102" y="-292" width="204" height="48" rx="10" fill="#4a5058" stroke="${INK}" stroke-width="7"/>`;
  s += `<rect x="-76" y="-232" width="152" height="64" rx="6" fill="${mixHex('#f2efe6', '#d7263d', red)}" stroke="${INK}" stroke-width="5"/>`;
  s += `<text x="0" y="-206" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="24" fill="${txt}">${o.label || 'MUESTRA'}</text><text x="0" y="-178" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="22" fill="${txt}">${o.sub || '1979'}</text>`;
  return s + `</g>`;
}
// dnaGel(x, y, sc, o) DNA comparison card: three lanes of glowing bands with a name under each, (x, y) = centre (~640x800*sc).
// The base lane (o.base, default 1 = the middle one) is compared with lane o.cmp: o.p 0..1 grows connector lines band by band;
// o.match = 1 -> straight red connectors + red frames on both lanes; else dashed grey lines + o.no 0..1 big X on the compared lane.
// o: {lanes: ['ROMÁNOV', 'ANNA', 'FRANZISKA'], same: [1, 2] (lanes with identical bands), head}
function dnaGel(x, y, sc = 1, o = {}) {
  const lanes = o.lanes || ['ROMÁNOV', 'ANNA', 'FRANZISKA'], same = o.same || [1, 2], base = o.base === undefined ? 1 : o.base, p = clamp(o.p || 0), lw = 120, gap = 50;
  const lx = (li) => -280 + gap + li * (lw + gap) + lw / 2, mono = 'DejaVu Sans Mono, monospace';
  const bandsOf = (li) => { const r = rng(same.includes(li) ? 101 : 202 + li), b = []; for (let i = 0; i < 8; i++) b.push(-268 + i * 64 + r() * 30); return b; };
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += celShape({ x: -320, y: -400, w: 640, h: 800, rx: 18 }, '#1c2a3a', { sw: 8, k: 0.4 });
  s += `<text x="0" y="-336" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="40" fill="#cfe3ef">${o.head || 'ADN · 1994'}</text>`;
  lanes.forEach((nm, li) => {
    const cx = lx(li);
    s += `<rect x="${n(cx - lw / 2)}" y="-300" width="${lw}" height="580" rx="8" fill="#0f1a26" stroke="#3a5068" stroke-width="4"/>`;
    for (const by of bandsOf(li)) s += `<rect x="${n(cx - lw / 2 + 14)}" y="${n(by)}" width="${lw - 28}" height="16" rx="6" fill="#9fe8ff" opacity="0.88"/>`;
    s += `<text x="${n(cx)}" y="330" text-anchor="middle" font-family="${mono}" font-weight="700" font-size="25" fill="#f2efe6">${nm}</text>`;
  });
  const c = o.cmp;
  if (c !== undefined && p > 0) {
    const A = bandsOf(base), B = bandsOf(c), dir = c > base ? 1 : -1, x0 = lx(base) + dir * (lw / 2 - 8), x1 = lx(c) - dir * (lw / 2 - 8);
    for (let i = 0; i < A.length; i++) {
      const u = clamp(p * A.length - i); if (u <= 0) break;
      const y0 = A[i] + 8, y1 = B[i] + 8;
      s += `<path d="M${n(x0)},${n(y0)} L${n(x0 + (x1 - x0) * u)},${n(y0 + (y1 - y0) * u)}" stroke="${o.match ? '#d7263d' : '#c8d2dc'}" stroke-width="${o.match ? 8 : 5}" ${o.match ? '' : 'stroke-dasharray="9 7"'} stroke-linecap="round"/>`;
    }
    if (o.match && p >= 1) for (const li of [base, c]) s += `<rect x="${n(lx(li) - lw / 2 - 10)}" y="-312" width="${lw + 20}" height="604" rx="14" fill="none" stroke="#d7263d" stroke-width="10"/>`;
  }
  if (o.no > 0 && c !== undefined) { const cx = lx(c), k = clamp(o.no); s += `<g opacity="${n(k)}"><path d="M${cx - 80},-160 L${cx + 80},120 M${cx + 80},-160 L${cx - 80},120" stroke="#f2efe6" stroke-width="22" stroke-linecap="round"/></g>`; }
  return s + `</g>`;
}
// urn(x, y, sc) plain funeral urn with a lid, (x, y) = bottom centre (~200x300*sc)
function urn(x, y, sc = 1) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">` + celShape({ d: 'M-56,0 L-66,-30 Q-112,-120 -70,-200 L-46,-222 L46,-222 L70,-200 Q112,-120 66,-30 L56,0 Z', size: 100 }, '#5a5a6a', { sw: 7 }) +
    `<rect x="-60" y="-250" width="120" height="32" rx="8" fill="#4a4a58" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-262" r="16" fill="#4a4a58" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M-90,-130 Q0,-112 90,-130" stroke="#c9a24a" stroke-width="10" fill="none"/></g>`;
}
// digPit(x, y, sc, o) excavation in the woods: dark pit with a mound of earth, stakes and a string line, (x, y) = pit centre
// (~700x260*sc). o: {box 0..1 (a small wooden case rises from the pit)}
function digPit(x, y, sc = 1, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-380,40 Q-420,-60 -300,-80 Q-200,-110 -140,-50 Z" fill="#4a3626" stroke="${INK}" stroke-width="6"/>`;
  s += `<ellipse cx="60" cy="0" rx="260" ry="80" fill="#5a4230" stroke="${INK}" stroke-width="7"/><ellipse cx="60" cy="10" rx="220" ry="58" fill="#1a120c"/>`;
  if (o.box > 0) { const b = clamp(o.box); s += `<g transform="translate(60 ${n(30 - 70 * b)})">` + celShape({ x: -70, y: -50, w: 140, h: 70, rx: 6 }, '#8a6a44', { sw: 6 }) + `</g>`; }
  for (const [sx, sy] of [[-210, -20], [330, -20], [-150, 70], [270, 70]]) s += `<path d="M${sx},${sy} L${sx},${sy - 110}" stroke="#a8784a" stroke-width="10" stroke-linecap="round"/>`;
  s += `<path d="M-210,-110 L330,-110 M-150,-20 L270,-20" stroke="#f2efe6" stroke-width="3" opacity="0.8"/>`;
  return s + `</g>`;
}
// chameleon(x,y,sc,t,o) cartoon chameleon gripping a branch, (x,y) = feet (branch top), faces right (flip = left), ~620*sc wide,
// head top ~y-260*sc, eye ~(x+235*sc, y-165*sc). o: {col body colour, col2 stripe colour, mood:'happy'|'mad'|'sad'|'smug'|'surprised',
// flip, puff 0..1 (inflates + lifts for a display), look (pupil angle rad; default wanders), wink 0..1, curl 0..1 tail wag, ring 0..1 gold mood ring}
function chameleon(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const col = o.col || '#5fbf4a', col2 = o.col2 || mixHex(col, '#fff6a0', 0.45), mood = o.mood || 'happy', puff = o.puff || 0;
  const dk = mixHex(col, '#1c1c1e', 0.35), br = Math.sin(t * 2.2) * 0.015;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n((o.flip ? -1 : 1) * sc)} ${n(sc)})">`;
  // tail spiral
  const w = Math.sin(t * 1.8) * 10 * (o.curl === undefined ? 1 : o.curl);
  const tail = `M-180,-70 C-255,-62 ${n(-300 + w)},-15 ${n(-292 + w)},38 C${n(-282 + w)},92 -222,96 -214,52 C-208,22 -242,14 -250,40`;
  s += `<path d="${tail}" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="${col}" stroke-width="26" stroke-linecap="round"/>`;
  // back legs
  const leg = (x0, y0, x1, y1) => `<path d="M${x0},${y0} Q${n((x0 + x1) / 2 - 20)},${n((y0 + y1) / 2 + 10)} ${x1},${y1}" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M${x0},${y0} Q${n((x0 + x1) / 2 - 20)},${n((y0 + y1) / 2 + 10)} ${x1},${y1}" fill="none" stroke="${dk}" stroke-width="20" stroke-linecap="round"/>` +
    `<ellipse cx="${x1 - 14}" cy="${y1 + 4}" rx="16" ry="12" fill="${dk}" stroke="${INK}" stroke-width="5"/><ellipse cx="${x1 + 16}" cy="${y1 + 4}" rx="16" ry="12" fill="${dk}" stroke="${INK}" stroke-width="5"/>`;
  s += leg(-90, -50, -70, -6) + leg(130, -50, 150, -6);
  // body
  s += `<g transform="translate(0 ${n(-40 * puff)}) scale(1 ${n(1 + 0.16 * puff + br)})">`;
  s += celShape({ d: 'M-192,-70 C-182,-172 -82,-222 8,-217 C92,-214 152,-182 172,-122 C178,-70 122,-30 42,-28 C-60,-24 -172,-20 -192,-70 Z', size: 110 }, col, { sw: 8 });
  for (const [a, b] of [[-120, -195], [-50, -212], [20, -212], [88, -196]]) s += `<path d="M${a},${b + 8} Q${a + 10},-120 ${a + 4},-38" fill="none" stroke="${col2}" stroke-width="16" stroke-linecap="round" opacity="0.85"/>`;
  s += `<path d="M-168,-62 C-80,-52 40,-50 150,-92" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity="0.55"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${-150 + i * 34},${n(-196 - Math.sin(i / 8 * Math.PI) * 26)} l12,-22 l12,22" fill="${dk}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  if (o.ring) { const r = o.ring; s += `<ellipse cx="-10" cy="-120" rx="${n(26 * r)}" ry="${n(104 * r)}" fill="none" stroke="${INK}" stroke-width="30"/><ellipse cx="-10" cy="-120" rx="${n(26 * r)}" ry="${n(104 * r)}" fill="none" stroke="#ffcf3a" stroke-width="18"/><circle cx="-10" cy="${n(-226 * r - 120 * (1 - r))}" r="${n(30 * r)}" fill="${mixHex('#ff4fa0', '#4fd0ff', (Math.sin(t * 3) + 1) / 2)}" stroke="${INK}" stroke-width="6"/>`; }
  s += `</g>`;
  // front legs
  s += leg(-40, -40, -20, -4) + leg(90, -44, 110, -4);
  // head + casque
  s += `<g transform="translate(0 ${n(-30 * puff)})">`;
  s += celShape({ d: 'M138,-168 C150,-262 228,-282 262,-228 C300,-178 334,-128 312,-96 C286,-66 196,-62 146,-92 C130,-110 128,-140 138,-168 Z', size: 80 }, col, { sw: 8 });
  s += `<path d="M150,-190 C170,-246 220,-262 250,-232" fill="none" stroke="${col2}" stroke-width="12" stroke-linecap="round"/>`;
  // mouth
  const m = mood === 'mad' || mood === 'sad' ? 'M312,-98 Q262,-112 196,-88' : mood === 'surprised' ? '' : 'M312,-98 Q260,-70 196,-92';
  if (m) s += `<path d="${m}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  else s += `<ellipse cx="292" cy="-96" rx="16" ry="20" fill="#7a2030" stroke="${INK}" stroke-width="5"/>`;
  if (mood === 'smug') s += `<path d="M196,-92 q-12,-4 -14,-16" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  // turret eye
  const ex = 228, ey = -168, la = o.look === undefined ? Math.sin(t * 1.3) * 1.6 + Math.sin(t * 3.1) * 0.6 : o.look;
  s += celShape({ cx: ex, cy: ey, r: 40 }, col, { sw: 7 });
  for (let i = 0; i < 3; i++) s += `<circle cx="${ex}" cy="${ey}" r="${28 - i * 8}" fill="none" stroke="${dk}" stroke-width="3" opacity="0.6"/>`;
  const wink = o.wink || 0, px = ex + Math.cos(la) * 15, py = ey + Math.sin(la) * 15;
  if (wink > 0.5) s += `<path d="M${ex - 24},${ey + 2} Q${ex},${ey + 16} ${ex + 24},${ey + 2}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  else s += `<circle cx="${n(px)}" cy="${n(py)}" r="${mood === 'surprised' ? 17 : 13}" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="${n(px + Math.cos(la) * 3)}" cy="${n(py + Math.sin(la) * 3)}" r="8" fill="${INK}"/><circle cx="${n(px - 3)}" cy="${n(py - 4)}" r="3" fill="#fff"/>`;
  if (mood === 'mad') s += `<path d="M${ex - 40},${ey - 50} L${ex + 30},${ey - 30}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  if (mood === 'sad') s += `<path d="M${ex - 30},${ey - 30} L${ex + 34},${ey - 50}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  s += `</g>`;
  return s + `</g>`;
}
// mossyBranch(x0,y0,x1,y1,sc,t) thick jungle branch between two points with bark lines and swaying leaves; the top surface sits ~24*sc above the line
function mossyBranch(x0, y0, x1, y1, sc = 1, t = 0) {
  const d = `M${n(x0)},${n(y0)} Q${n((x0 + x1) / 2)},${n((y0 + y1) / 2 + 30 * sc)} ${n(x1)},${n(y1)}`;
  let s = `<path d="${d}" stroke="${INK}" stroke-width="${n(64 * sc)}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#8a5a2b" stroke-width="${n(48 * sc)}" stroke-linecap="round" fill="none"/>`;
  s += `<path d="${d}" stroke="#a8743f" stroke-width="${n(12 * sc)}" stroke-linecap="round" fill="none" transform="translate(0 ${n(-12 * sc)})"/>`;
  for (let i = 1; i < 6; i++) {
    const u = i / 6, bx = x0 + (x1 - x0) * u, by = y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * 15 * sc, sw = Math.sin(t * 2 + i) * 8;
    s += `<g transform="translate(${n(bx)} ${n(by + 18 * sc)}) rotate(${n((i % 2 ? 30 : 150) + sw)}) scale(${n(sc)})"><path d="M0,0 C30,-30 90,-30 120,0 C90,30 30,30 0,0 Z" fill="#4fa43c" stroke="${INK}" stroke-width="6"/><path d="M6,0 L110,0" stroke="#2f7a28" stroke-width="4"/></g>`;
  }
  return s;
}
// jungleLeaves(t,seed,cnt) big framing leaves hanging from the top corners + side edges (draw on top of a bg)
function jungleLeaves(t = 0, seed = 5, cnt = 7) {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < cnt; i++) {
    const left = i % 2 === 0, x = left ? -20 + r() * 80 : 1100 - r() * 80, y = 80 + r() * 1300, L = 220 + r() * 160, a = (left ? 10 : 170) + (r() - 0.5) * 60 + Math.sin(t * 1.5 + i) * 5;
    const c = ['#3f8f34', '#4fa43c', '#2f7a28'][i % 3];
    s += `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})"><path d="M0,0 C${n(L * 0.3)},${n(-L * 0.35)} ${n(L * 0.8)},${n(-L * 0.3)} ${n(L)},0 C${n(L * 0.8)},${n(L * 0.3)} ${n(L * 0.3)},${n(L * 0.35)} 0,0 Z" fill="${c}" stroke="${INK}" stroke-width="7"/><path d="M8,0 L${n(L * 0.92)},0" stroke="#1f5a1c" stroke-width="5"/></g>`;
  }
  return s;
}
// crystalLattice(x,y,sc,t,{gap 0..1, label}) skin cross-section window with a grid of tiny crystals; gap 0 = packed (reflects blue),
// gap 1 = spread (reflects orange/red); white light ray comes in top-left, coloured ray bounces out top-right. (x,y) = centre, ~760x520*sc
function crystalLattice(x, y, sc = 1, t = 0, o = {}) {
  const g = clamp(o.gap || 0), sp = 46 + 34 * g, out = mixHex('#3f8cff', '#ff6a1f', g);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-380" y="-200" width="760" height="420" rx="30" fill="#ffe6b0" stroke="${INK}" stroke-width="9"/>`;
  s += `<rect x="-380" y="-200" width="760" height="60" rx="30" fill="#f7c77a" stroke="${INK}" stroke-width="6"/>`;
  s += `<clipPath id="clat"><rect x="-370" y="-130" width="740" height="340" rx="20"/></clipPath><g clip-path="url(#clat)">`;
  for (let iy = -4; iy <= 4; iy++) for (let ix = -9; ix <= 9; ix++) {
    const cx = ix * sp + (iy % 2 ? sp / 2 : 0), cy = 40 + iy * sp * 0.82, j = Math.sin(t * 5 + ix * 1.3 + iy) * 2;
    s += `<path d="M${n(cx)},${n(cy - 14 + j)} L${n(cx + 12)},${n(cy + j)} L${n(cx)},${n(cy + 14 + j)} L${n(cx - 12)},${n(cy + j)} Z" fill="#dff6ff" stroke="${INK}" stroke-width="3.5"/>`;
  }
  s += `</g>`;
  const p = (Math.sin(t * 4) + 1) / 2;
  s += `<path d="M-330,-470 L-40,-150" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M-330,-470 L-40,-150" stroke="#fffbe8" stroke-width="18" stroke-linecap="round"/>`;
  s += `<path d="M40,-150 L330,-470" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M40,-150 L330,-470" stroke="${out}" stroke-width="${n(20 + 4 * p)}" stroke-linecap="round"/>`;
  s += `<path d="M330,-470 l-70,18 l46,52 Z" fill="${out}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M-40,-150 l-12,-70 l-56,46 Z" fill="#fffbe8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  return s + `</g>`;
}
// hueHex(h,s,l) HSL (h degrees, s/l 0..1) -> '#rrggbb' (use for colour-cycling pieces that mixHex their colour)
function hueHex(h, s = 0.72, l = 0.55) {
  h = ((h % 360) + 360) % 360;
  const f = (k) => { const a = s * Math.min(l, 1 - l), kk = (k + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(kk - 3, 9 - kk, 1)))).toString(16).padStart(2, '0'); };
  return '#' + f(0) + f(8) + f(4);
}

// ---- Historias Club #13 Mata Hari (2026-12-05): headJewel (wear), glassCase, bgs "theatre" (red-curtain stage, spotlight 540,140) and "office1916" ----
// headJewel(gx, gy, sc, col, gem) dancer's gold headdress: band over the forehead, small fan, a jewel and two hanging drops
// (wear: draw it at the guy's own x, y, sc; registered in make.py WEAR)
function headJewel(gx, gy, sc, col = '#c9a24a', gem = '#2fb3a6') {
  const dk = mixHex(col, '#000000', 0.3);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  s += `<path d="M-84,-352 Q-4,-376 78,-352" stroke="${INK}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-84,-352 Q-4,-376 78,-352" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-30,-372 L-4,-436 L22,-372 Z" fill="${col}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-4,-426 L-4,-380" stroke="${dk}" stroke-width="4"/>`;
  s += `<ellipse cx="-4" cy="-370" rx="16" ry="19" fill="${gem}" stroke="${INK}" stroke-width="5"/><ellipse cx="-9" cy="-377" rx="5" ry="6" fill="#ffffff" opacity="0.7"/>`;
  for (const x of [-54, 44]) s += `<path d="M${x},-350 l0,18" stroke="${dk}" stroke-width="4"/><circle cx="${x}" cy="-326" r="7" fill="${col}" stroke="${INK}" stroke-width="3"/>`;
  return s + `</g>`;
}
// glassCase(x, y, sc, o) museum glass bell on a wooden pedestal, (x, y) = pedestal foot (~300x620*sc).
// o: {cloth 0..1 (a cloth-covered exhibit inside; fade it to 0 = the case is empty), tag (label on the pedestal)}
function glassCase(x, y, sc = 1, o = {}) {
  const cl = clamp(o.cloth === undefined ? 1 : o.cloth);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += celShape({ x: -120, y: -300, w: 240, h: 300, rx: 6 }, '#6b4a2e', { sw: 7 });
  s += celShape({ x: -150, y: -334, w: 300, h: 40, rx: 6 }, '#7a5538', { sw: 7 });
  s += `<rect x="-92" y="-236" width="184" height="70" fill="#efe6d0" stroke="${INK}" stroke-width="4"/><text x="0" y="-190" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#2a2420">${o.tag || 'N.º 1917'}</text>`;
  if (cl > 0) s += `<g opacity="${n(cl)}"><path d="M-92,-334 Q-98,-472 0,-482 Q98,-472 92,-334 Z" fill="#6a5a6a" stroke="${INK}" stroke-width="5"/><path d="M-50,-342 Q-40,-430 0,-452 M30,-342 Q36,-410 52,-422" stroke="#4a3e4a" stroke-width="5" fill="none"/></g>`;
  s += `<path d="M-130,-334 L-130,-500 Q-130,-610 0,-616 Q130,-610 130,-500 L130,-334 Z" fill="#cfe6ff" fill-opacity="0.16" stroke="#e8f3ff" stroke-width="6" stroke-opacity="0.8"/>`;
  s += `<path d="M-102,-362 L-102,-500 Q-100,-568 -42,-590" stroke="#ffffff" stroke-width="10" stroke-opacity="0.45" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="0" cy="-618" rx="22" ry="12" fill="#c9a24a" stroke="${INK}" stroke-width="4"/>`;
  return s + `</g>`;
}
// BG "theatre": the operaStage (red curtains, wooden stage, floor line y 1480) on a dark house; light it with a spotlight from (540, 140)
BG4.theatre = (t) => [[0, `<rect x="${BGX0}" y="-600" width="${BGX1 - BGX0}" height="3200" fill="#140c16"/>`], [1, operaStage(t, 1)]];
BG_LIGHT.theatre = [540, 140];
// BG "office1916": the office1940 room with the wall calendar set to DIC 1916
BG4.office1916 = (t) => {
  const L = BG4.office1940(t), cal = wallCalendar(520, 400, 0.85);
  return L.map(([p, s]) => [p, s.replace(cal, wallCalendar(520, 400, 0.85, 'DIC', '1916'))]);
};
BG_LIGHT.office1916 = BG_LIGHT.office1940;
// ---- 2026-12-05 evening (sleepwalker myth) ----
// nightcap(gx, gy, sc, col, t) floppy striped sleeping cap with a pompom, worn at a guy's own (x, y, sc)
function nightcap(gx, gy, sc, col = '#5b7fd1', t = 0) {
  const sw = 6 * Math.sin(t * 2.2);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  s += `<path d="M-84,-372 Q-80,-470 10,-480 Q110,-478 150,${n(-410 + sw)} Q170,${n(-360 + sw)} 186,${n(-330 + sw)} Q120,-380 86,-376 Z" fill="${col}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-40,-462 Q-30,-420 -20,-378 M30,-476 Q40,-430 40,-380 M100,-456 Q100,-420 80,-382" fill="none" stroke="#fff" stroke-width="10" opacity="0.55" stroke-linecap="round"/>`;
  s += `<path d="M-92,-380 Q0,-396 94,-378 L96,-352 Q0,-368 -94,-352 Z" fill="#fbfbf7" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += celShape({ cx: 190, cy: -324 + sw, r: 26 }, '#fbfbf7', { sw: 6 });
  return s + `</g>`;
}
// zzz(x, y, sc, t) three Z letters drifting up and fading (sleep)
function zzz(x, y, sc = 1, t = 0, col = '#bfe0ff') {
  let s = '';
  for (let i = 0; i < 3; i++) {
    const p = ((t * 0.55 + i / 3) % 1), sz = (40 + 26 * i) * sc;
    s += `<text x="${n(x + p * 110 * sc + i * 30 * sc)}" y="${n(y - p * 220 * sc)}" font-family="Bangers, Impact, sans-serif" font-size="${n(sz)}" fill="${col}" stroke="${INK}" stroke-width="${n(5 * sc)}" paint-order="stroke" opacity="${n(Math.min(1, (1 - p) * 2.2))}">Z</text>`;
  }
  return s;
}
// staircase(x, y, sc, steps, dir) wooden stairs going DOWN from the top landing at (x, y); dir 1 = down to the right
function staircase(x, y, sc = 1, steps = 6, dir = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc * dir)} ${n(sc)})">`;
  for (let i = 0; i < steps; i++) {
    s += celShape({ x: i * 90, y: i * 70, w: (steps - i) * 90 + 60, h: 70, rx: 4 }, i % 2 ? '#a8693b' : '#b97a48', { sw: 6 });
  }
  s += `<path d="M-10,-200 L${steps * 90},${steps * 70 - 200}" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M-10,-200 L${steps * 90},${steps * 70 - 200}" stroke="#7a4a26" stroke-width="8" stroke-linecap="round"/>`;
  for (let i = 0; i <= steps; i += 2) s += `<path d="M${i * 90 + 20},${i * 70 - 186} L${i * 90 + 20},${i * 70}" stroke="${INK}" stroke-width="8"/>`;
  return s + `</g>`;
}
// stovetop(x, y, sc, t, on) little kitchen stove with a pan, burner flames when on (x, y) = floor centre, ~360*sc wide
function stovetop(x, y, sc = 1, t = 0, on = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += celShape({ x: -180, y: -360, w: 360, h: 360, rx: 14 }, '#e8e6df', { sw: 7 });
  s += `<rect x="-130" y="-250" width="260" height="170" rx="10" fill="#3a3f48" stroke="${INK}" stroke-width="6"/>`;
  s += `<circle cx="-110" cy="-320" r="14" fill="#555" stroke="${INK}" stroke-width="4"/><circle cx="110" cy="-320" r="14" fill="#555" stroke="${INK}" stroke-width="4"/>`;
  if (on) s += flame(-40, -362, 0.7, t, 1) + flame(30, -362, 0.6, t, 2.5);
  s += `<path d="M-120,-378 L80,-378 L66,-430 L-106,-430 Z" fill="#555c66" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M80,-410 L200,-418" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  return s + `</g>`;
}

// ---- Historias Club #14 Hiroo Onoda (2026-12-06): bg "jungle" (night jungle, moon 760,330) + palmTree, fernClump; wear fieldCap,
// slungRifle, shaggyHair, packStraps (registered in make.py WEAR); rifle, leaflet, leafletRain, muzzleFlash + flashK, nipaHut,
// bulletTrain, katana, panda, yeti, phMap (Japan -> Lubang) ----
// palmTree(x, y, sc, col, trunk, t) leaning palm, foot at (x, y), crown ~(x + 32*sc, y - 520*sc)
function palmTree(x, y, sc, col = '#244a3c', trunk = '#3a3226', t = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-16,0 Q-30,-260 20,-520 L44,-516 Q2,-260 16,0 Z" fill="${trunk}" stroke="${INK}" stroke-opacity="0.45" stroke-width="5"/>`;
  for (let i = 0; i < 7; i++) {
    const a = -172 + i * 27 + Math.sin(t * 1.2 + i) * 3;
    s += `<g transform="translate(32 -520) rotate(${n(a)})"><path d="M0,0 C80,-50 200,-40 280,30 C200,10 90,12 0,0 Z" fill="${col}" stroke="${INK}" stroke-opacity="0.45" stroke-width="5"/></g>`;
  }
  return s + `</g>`;
}
// fernClump(x, y, sc, col, t) fan of big leaves growing from (x, y)
function fernClump(x, y, sc, col = '#2a5a3a', t = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (let i = 0; i < 6; i++) {
    const a = -152 + i * 25 + Math.sin(t * 1.5 + i + x * 0.01) * 3;
    s += `<g transform="rotate(${n(a)})"><path d="M0,0 C60,-26 150,-24 210,10 C150,6 60,14 0,0 Z" fill="${col}" stroke="${INK}" stroke-opacity="0.5" stroke-width="5"/></g>`;
  }
  return s + `</g>`;
}
// BG "jungle": tropical jungle at night (Lubang, Philippines): palms, ferns, muddy path, two vine-wrapped trunks at the sides. Light: moon (760, 330)
BG4.jungle = (t) => {
  const r = rng(1944);
  let sky = `<rect width="${W}" height="${H}" fill="#1f3c44"/>` + glowRings(760, 330, 260, '#dfe9ff', 4, 0.08) + `<circle cx="760" cy="330" r="66" fill="#eef3ff" stroke="${INK}" stroke-width="5" stroke-opacity="0.4"/>`;
  let far = `<path d="M${BGX0},1250 Q-400,1120 0,1180 Q300,1080 600,1150 Q900,1060 1300,1160 Q1700,1100 ${BGX1},1180 L${BGX1},1600 L${BGX0},1600 Z" fill="#2c5048"/>`;
  for (let x = BGX0; x < BGX1; x += 210) far += palmTree(x + r() * 90, 1270 - r() * 50, 0.8 + r() * 0.3, '#2f5a4c', '#33423a', t);
  let mid = '';
  for (let x = BGX0 + 80; x < BGX1; x += 300) mid += palmTree(x + r() * 120, 1460 - r() * 30, 1.25 + r() * 0.35, '#24463a', '#3a3226', t);
  for (let x = BGX0; x < BGX1; x += 170) mid += fernClump(x + r() * 80, 1480, 0.9 + r() * 0.5, '#2a5040', t);
  let g = `<rect x="${BGX0}" y="1480" width="${BGX1 - BGX0}" height="740" fill="#33402c"/><path d="M380,1480 Q520,1600 300,1920 L800,1920 Q640,1600 700,1480 Z" fill="#5a4a36"/>` +
    `<line x1="${BGX0}" y1="1480" x2="${BGX1}" y2="1480" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 40; i++) { const x = BGX0 + r() * (BGX1 - BGX0), y = 1500 + r() * 380; g += `<path d="M${n(x)},${n(y)} l-10,-22 M${n(x)},${n(y)} l0,-28 M${n(x)},${n(y)} l10,-22" stroke="#24301f" stroke-width="5" stroke-linecap="round"/>`; }
  for (const [x, w] of [[-70, 120], [1070, 140], [-430, 110], [1510, 130]]) g += `<rect x="${x}" y="-500" width="${w}" height="2000" fill="#3a3226" stroke="${INK}" stroke-width="8"/><path d="M${x + w / 2},-500 q30,500 -10,1000 q-30,400 20,1000" stroke="#2f5a3a" stroke-width="12" fill="none"/>`;
  return [[0, sky], [0.25, far], [0.55, mid], [1, g]];
};
BG_LIGHT.jungle = [760, 330];
// fieldCap(gx, gy, sc, col, flaps) soft WWII field cap with a short visor, a plain yellow star and cloth neck flaps (wear)
function fieldCap(gx, gy, sc, col = '#7d7347', flaps = 1) {
  const dk = mixHex(col, '#000000', 0.3), lt = mixHex(col, '#ffffff', 0.15);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  if (flaps) for (const sx of [-1, 1]) s += `<path d="M${-4 + sx * 66},-338 L${-4 + sx * 94},-240 Q${-4 + sx * 80},-230 ${-4 + sx * 64},-242 L${-4 + sx * 54},-332 Z" fill="${lt}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M${-4 + sx * 68},-322 L${-4 + sx * 80},-254" stroke="${dk}" stroke-width="3"/>`;
  s += `<path d="M-80,-336 Q-84,-406 -4,-410 Q76,-406 76,-334 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M-58,-392 Q-4,-414 54,-390" stroke="${lt}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.6"/>`;
  s += `<rect x="-82" y="-352" width="160" height="18" rx="6" fill="${dk}" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-56,-338 Q-4,-320 48,-338 L42,-330 Q-4,-312 -50,-330 Z" fill="#2a2a20" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 6 : 15; d += (i ? 'L' : 'M') + n(-4 + rr * Math.cos(a)) + ',' + n(-376 + rr * Math.sin(a)); }
  return s + `<path d="${d}Z" fill="#e9c46a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
}
// rifle(x, y, sc, ang, o) WWII bolt-action rifle, (x, y) = centre (~560*sc long), muzzle to the right. o: {bayonet}
function rifle(x, y, sc = 1, ang = 0, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<path d="M-280,-6 L-120,-14 L-60,-14 L-40,4 L-120,6 L-250,30 Q-286,30 -284,10 Z" fill="#7a4a26" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<rect x="-70" y="-28" width="350" height="11" rx="4" fill="#3a3c40" stroke="${INK}" stroke-width="4"/>`;
  s += `<rect x="-60" y="-19" width="250" height="19" rx="4" fill="#8a5a2e" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-40,-28 L-28,-42 L-18,-28 Z" fill="#3a3c40" stroke="${INK}" stroke-width="3"/><path d="M-52,-2 Q-58,12 -44,16" stroke="${INK}" stroke-width="5" fill="none"/>`;
  if (o.bayonet) s += `<path d="M272,-26 L392,-23 L272,-16 Z" fill="#cfd6de" stroke="${INK}" stroke-width="4"/>`;
  return s + `</g>`;
}
// slungRifle(gx, gy, sc, strap) rifle slung on the right shoulder (muzzle up past the head) + strap across the chest (wear)
function slungRifle(gx, gy, sc, strap = '#5a4a2e') {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">` + rifle(98, -290, 0.62, -78);
  s += `<path d="M44,-226 L-46,-112" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M44,-226 L-46,-112" stroke="${strap}" stroke-width="8" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// shaggyHair(gx, gy, sc, col) 1970s mop haircut with a fringe (wear)
function shaggyHair(gx, gy, sc, col = '#2a2018') {
  return `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})"><path d="M-86,-248 Q-102,-300 -84,-352 Q-60,-406 -4,-406 Q56,-406 80,-354 Q98,-300 82,-246 L66,-262 Q72,-300 62,-330 Q40,-322 20,-338 Q0,-320 -22,-336 Q-44,-320 -66,-330 Q-74,-296 -70,-262 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M-50,-384 Q-4,-398 44,-380" fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="6" stroke-linecap="round"/></g>`;
}
// packStraps(gx, gy, sc, col) backpack shoulder straps with buckles (wear; the traveller's trait)
function packStraps(gx, gy, sc, col = '#a0522d') {
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  for (const sx of [-1, 1]) s += `<path d="M${-4 + sx * 30},-230 L${-4 + sx * 40},-128" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M${-4 + sx * 30},-230 L${-4 + sx * 40},-128" stroke="${col}" stroke-width="12" stroke-linecap="round"/><rect x="${-4 + sx * 35 - 9}" y="-176" width="18" height="14" rx="3" fill="#c9a24a" stroke="${INK}" stroke-width="3"/>`;
  return s + `</g>`;
}
// leaflet(x, y, sc, ang, o) printed leaflet dropped from a plane, (x, y) = centre (~380x500*sc). o: {head, hs, lines: [...], size, red (red paper)}
function leaflet(x, y, sc = 1, ang = -4, o = {}) {
  const paper = o.red ? '#c4323f' : '#efe6cf', ink = o.red ? '#fff3dc' : '#2a2420';
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += celShape({ x: -190, y: -250, w: 380, h: 500, rx: 6 }, paper, { sw: 7 }) + `<rect x="-162" y="-222" width="324" height="444" fill="none" stroke="${ink}" stroke-opacity="0.5" stroke-width="4"/>`;
  if (o.head) s += `<text x="0" y="-150" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="${o.hs || 40}" fill="${ink}">${o.head}</text>`;
  if (o.lines) o.lines.forEach((l, i) => { s += `<text x="0" y="${-70 + i * 58}" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="${o.size || 34}" fill="${ink}">${l}</text>`; });
  else for (let i = 0; i < 6; i++) s += `<rect x="-130" y="${-60 + i * 46}" width="${260 - (i % 3) * 40}" height="14" fill="${ink}" opacity="0.35"/>`;
  return s + `</g>`;
}
// leafletRain(t, t0, cnt, o) small leaflets fluttering down over the whole frame from t0; they settle at o.floor (default 1560)
function leafletRain(t, t0, cnt = 18, o = {}) {
  if (t < t0) return '';
  const r = rng(o.seed || 45), fl = o.floor || 1560;
  let s = '';
  for (let i = 0; i < cnt; i++) {
    const x0 = 60 + r() * 960, dl = r() * 1.6, sp = 240 + r() * 160, ph = r() * 6, tt = t - t0 - dl;
    if (tt < 0) continue;
    let y = -80 + tt * sp, x = x0 + Math.sin(tt * 2.2 + ph) * 60, a = Math.sin(tt * 3 + ph) * 35, w = Math.cos(tt * 4 + ph), hh = 1;
    if (y > fl + (i % 5) * 50) { y = fl + (i % 5) * 50; x = x0; a = (ph - 3) * 12; w = 1; hh = 0.45; }
    s += `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${n(Math.max(0.15, Math.abs(w)))} ${hh})"><rect x="-28" y="-36" width="56" height="72" fill="#efe6cf" stroke="${INK}" stroke-width="4"/><rect x="-18" y="-22" width="36" height="7" fill="#2a2420" opacity="0.5"/><rect x="-18" y="-6" width="28" height="5" fill="#2a2420" opacity="0.35"/><rect x="-18" y="6" width="32" height="5" fill="#2a2420" opacity="0.35"/></g>`;
  }
  return s;
}
// flashK(t, ts, dur) 0..1 intensity of short flashes starting at the times ts (use as a light's k for gunshot flashes)
function flashK(t, ts = [], dur = 0.2) {
  let k = 0;
  for (const t0 of ts) { const u = (t - t0) / dur; if (u >= 0 && u <= 1) k = Math.max(k, 1 - u); }
  return k;
}
// muzzleFlash(x, y, sc, t, ts) off-screen gunshot: a star-shaped flash among the leaves at each time in ts (no shooter shown)
function muzzleFlash(x, y, sc, t, ts = []) {
  const k = flashK(t, ts, 0.14);
  if (k <= 0) return '';
  let d = '';
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = (i % 2 ? 40 : 110) * (0.6 + 0.4 * k); d += (i ? 'L' : 'M') + n(rr * Math.cos(a)) + ',' + n(rr * Math.sin(a)); }
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})" opacity="${n(k)}">` + glowRings(0, 0, 220, '#ffd27a', 4, 0.14) + `<path d="${d}Z" fill="#fff2b0" stroke="#ffb347" stroke-width="6"/></g>`;
}
// nipaHut(x, y, sc, o) bamboo hut on stilts with a thatched roof, (x, y) = ground centre (~620*sc wide, 700 tall). o: {lit: window glows}
function nipaHut(x, y, sc = 1, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (const px of [-200, -70, 70, 200]) s += `<rect x="${px - 12}" y="-210" width="24" height="210" fill="#6a4a2a" stroke="${INK}" stroke-width="5"/>`;
  s += celShape({ x: -240, y: -480, w: 480, h: 280, rx: 6 }, '#b08a52', { sw: 7 });
  for (let i = 1; i < 8; i++) s += `<line x1="${-240 + i * 60}" y1="-476" x2="${-240 + i * 60}" y2="-204" stroke="#8a6a3a" stroke-width="4"/>`;
  s += `<rect x="-60" y="-420" width="120" height="110" fill="${o.lit ? '#ffd27a' : '#1a1a22'}" stroke="${INK}" stroke-width="6"/><path d="M0,-420 L0,-310 M-60,-365 L60,-365" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-320,-466 L0,-700 L320,-466 Z" fill="#8a7a4a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  for (let i = 0; i < 10; i++) s += `<path d="M${-300 + i * 66},-470 l${-8 + (i % 2) * 16},30" stroke="#6a5a34" stroke-width="5"/>`;
  s += `<path d="M150,-200 L190,0 M200,-200 L240,0 M160,-150 L205,-150 M170,-100 L215,-100 M180,-50 L225,-50" stroke="#6a4a2a" stroke-width="8" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// bulletTrain(x, y, sc, t, o) 1960s bullet train side view, nose to the left, (x, y) = rail level at the nose base. o: {lit: windows lit}
function bulletTrain(x, y, sc = 1, t = 0, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-520,0 Q-640,-10 -700,-90 Q-640,-176 -470,-182 L900,-182 L900,0 Z" fill="#eef1f4" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-652,-52 Q-560,-40 -480,-40 L900,-40 L900,-64 L-470,-64 Q-560,-64 -668,-74 Z" fill="#2f5fa8"/>`;
  s += `<path d="M-640,-112 Q-600,-152 -520,-152 L-470,-152 L-492,-112 Z" fill="#2a3a52" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 17; i++) s += `<rect x="${-420 + i * 78}" y="-142" width="50" height="44" rx="8" fill="${o.lit ? '#ffe9a8' : '#3a4a62'}" stroke="${INK}" stroke-width="4"/>`;
  s += `<rect x="-600" y="0" width="1500" height="22" fill="#3a3c44" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
// katana(x, y, sc, ang) sheathed sword: wrapped handle, gold guard, dark scabbard to the right, (x, y) = guard centre
function katana(x, y, sc = 1, ang = 0) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<path d="M-14,-12 Q200,-26 440,-52 L446,-30 Q200,-4 -14,12 Z" fill="#1e1a1c" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M380,-46 L444,-52" stroke="#c9a24a" stroke-width="10"/>`;
  s += `<path d="M-24,-12 L-200,-4 L-200,16 L-24,12 Z" fill="#e8e2d0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${-40 - i * 27},-10 l-14,22" stroke="#2a2a3a" stroke-width="6"/>`;
  return s + `<ellipse cx="-18" cy="0" rx="14" ry="40" fill="#c9a24a" stroke="${INK}" stroke-width="5"/></g>`;
}
// panda(x, y, sc, t) sitting cartoon panda chewing a bamboo stalk, (x, y) = ground centre (~320*sc wide, 470 tall)
function panda(x, y, sc = 1, t = 0) {
  const b = Math.sin(t * 2) * 4, ch = Math.sin(t * 9) * 3;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<ellipse cx="-110" cy="-26" rx="70" ry="44" fill="#1e1e24" stroke="${INK}" stroke-width="6"/><ellipse cx="110" cy="-26" rx="70" ry="44" fill="#1e1e24" stroke="${INK}" stroke-width="6"/>`;
  s += celShape({ cx: 0, cy: -150, rx: 150, ry: 140 }, '#f4f2ec', { sw: 8 });
  s += `<path d="M130,-330 L150,-120" stroke="#5a9a3a" stroke-width="18" stroke-linecap="round"/><path d="M150,-300 q40,-30 70,-20 M140,-220 q-40,-20 -60,-50" stroke="#5a9a3a" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="-120" cy="-170" rx="40" ry="80" transform="rotate(25 -120 -170)" fill="#1e1e24" stroke="${INK}" stroke-width="6"/><ellipse cx="110" cy="-200" rx="40" ry="80" transform="rotate(-25 110 -200)" fill="#1e1e24" stroke="${INK}" stroke-width="6"/>`;
  s += `<g transform="translate(0 ${n(b)})"><circle cx="-80" cy="-420" r="36" fill="#1e1e24" stroke="${INK}" stroke-width="6"/><circle cx="80" cy="-420" r="36" fill="#1e1e24" stroke="${INK}" stroke-width="6"/>`;
  s += celShape({ cx: 0, cy: -340, rx: 118, ry: 104 }, '#f4f2ec', { sw: 8 });
  s += `<ellipse cx="-44" cy="-350" rx="26" ry="36" transform="rotate(30 -44 -350)" fill="#1e1e24"/><ellipse cx="44" cy="-350" rx="26" ry="36" transform="rotate(-30 44 -350)" fill="#1e1e24"/>`;
  s += `<circle cx="-40" cy="-356" r="9" fill="#fff"/><circle cx="40" cy="-356" r="9" fill="#fff"/><ellipse cx="0" cy="-306" rx="16" ry="11" fill="#1e1e24"/>`;
  s += `<path d="M-18,${n(-284 + ch)} Q0,${n(-270 + ch)} 18,${n(-284 + ch)}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  return s + `</g>`;
}
// yeti(x, y, sc, t, o) big shaggy snow creature standing, (x, y) = feet (~420*sc wide, 700 tall). o: {sil: dark silhouette with glinting eyes}
function yeti(x, y, sc = 1, t = 0, o = {}) {
  const fur = o.sil ? '#3a4660' : '#e4e8ef', face = o.sil ? '#2a3448' : '#8a94a6', br = Math.sin(t * 1.6) * 6;
  const jag = (cx, cy, rx, ry, N, j) => { let d = ''; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, rr = i % 2 ? 1 : j; d += (i ? 'L' : 'M') + n(cx + rx * rr * Math.cos(a)) + ',' + n(cy + ry * rr * Math.sin(a)); } return d + 'Z'; };
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-100,-180 L-120,0 L-30,0 L-24,-160 Z M100,-180 L120,0 L30,0 L24,-160 Z" fill="${fur}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="${jag(-150, -330 + br, 60, 190, 18, 1.18)}" fill="${fur}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="${jag(150, -330 + br, 60, 190, 18, 1.18)}" fill="${fur}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="${jag(0, -340 + br, 170, 210, 40, 1.1)}" fill="${fur}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="${jag(0, -560 + br, 100, 92, 26, 1.14)}" fill="${fur}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<ellipse cx="0" cy="${n(-540 + br)}" rx="62" ry="50" fill="${face}" stroke="${INK}" stroke-width="5"/>`;
  const bl = (Math.sin(t * 0.9) > 0.97) ? 0.2 : 1;
  s += `<ellipse cx="-24" cy="${n(-552 + br)}" rx="11" ry="${n(12 * bl)}" fill="${o.sil ? '#ffd27a' : INK}"/><ellipse cx="24" cy="${n(-552 + br)}" rx="11" ry="${n(12 * bl)}" fill="${o.sil ? '#ffd27a' : INK}"/>`;
  if (o.sil) s += glowRings(0, -552 + br, 70, '#ffd27a', 3, 0.12);
  else s += `<path d="M-22,${n(-516 + br)} Q0,${n(-506 + br)} 22,${n(-516 + br)}" stroke="${INK}" stroke-width="5" fill="none"/>`;
  return s + `</g>`;
}
// phMap(t, o) sepia map: Japan (top right), Taiwan, the Philippines and the small island of Lubang (bg "dossier").
// o: {arrow: [t0, t1] dashed arc Tokio -> Lubang with a small ship, ping: t0 (pulsing rings on Lubang), only: [...] labels}
const PHP = { 'TOKIO': [800, 610], 'MANILA': [520, 1150], 'LUBANG': [400, 1215] };
function phMap(t, o = {}) {
  let s = `<rect x="110" y="380" width="860" height="1060" rx="10" fill="#a9c0c4" stroke="${INK}" stroke-width="8"/>`;
  const land = '#c8b585', edge = '#7a6a4e';
  s += `<path d="M110,440 Q190,470 230,540 Q300,560 330,640 Q300,700 250,720 Q200,800 150,820 L110,830 Z" fill="${land}" stroke="${edge}" stroke-width="5"/>`;
  s += `<path d="M700,430 Q760,450 770,520 Q820,560 830,610 Q860,640 900,640 Q930,670 900,700 Q850,700 800,690 Q760,680 720,700 Q690,690 700,650 Q740,630 760,600 Q740,560 720,520 Q690,470 700,430 Z" fill="#d6c494" stroke="${edge}" stroke-width="5"/>`;
  s += `<path d="M640,720 Q670,730 660,760 Q640,770 625,750 Z" fill="#d6c494" stroke="${edge}" stroke-width="4"/>`;
  s += `<path d="M430,880 Q455,890 450,950 Q440,990 425,960 Q418,910 430,880 Z" fill="${land}" stroke="${edge}" stroke-width="5"/>`;
  s += `<path d="M480,1000 Q540,990 550,1050 Q560,1110 540,1160 Q590,1200 600,1250 Q570,1260 540,1230 Q500,1190 490,1140 Q460,1090 470,1040 Z" fill="#d6c494" stroke="${edge}" stroke-width="5"/>`;
  s += `<path d="M560,1290 Q620,1280 640,1320 Q600,1330 570,1320 Z M600,1340 Q680,1330 700,1380 Q670,1420 620,1410 Q590,1380 600,1340 Z" fill="#d6c494" stroke="${edge}" stroke-width="5"/>`;
  s += `<ellipse cx="${PHP.LUBANG[0]}" cy="${PHP.LUBANG[1]}" rx="18" ry="9" fill="#d6c494" stroke="${edge}" stroke-width="4"/>`;
  for (const [nm, [px, py]] of Object.entries(PHP)) {
    if (o.only && !o.only.includes(nm)) continue;
    const left = nm === 'LUBANG';
    s += `<circle cx="${px}" cy="${py}" r="10" fill="#3a2f25"/><text x="${px + (left ? -22 : 22)}" y="${py + (left ? 10 : -16)}" text-anchor="${left ? 'end' : 'start'}" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="32" fill="#3a2f25">${nm}</text>`;
  }
  s += `<text x="590" y="500" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#5a4a36" letter-spacing="4">JAPÓN</text>`;
  s += `<text x="780" y="1250" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#5a4a36" letter-spacing="4">FILIPINAS</text>`;
  if (o.arrow) {
    const [p, q] = [PHP.TOKIO, PHP.LUBANG], u = clamp((t - o.arrow[0]) / Math.max(0.05, o.arrow[1] - o.arrow[0])), mx = 820, my = 1000;
    const bz = (v) => [(1 - v) * (1 - v) * p[0] + 2 * (1 - v) * v * mx + v * v * q[0], (1 - v) * (1 - v) * p[1] + 2 * (1 - v) * v * my + v * v * q[1]];
    if (u > 0) { let d = ''; for (let i = 0; i <= 40; i++) { const [bx, by] = bz(u * i / 40); d += `${i ? 'L' : 'M'}${n(bx)},${n(by)} `; } s += `<path d="${d}" fill="none" stroke="#1c1c1e" stroke-width="8" stroke-dasharray="18 14" stroke-linecap="round"/>`; }
    if (u > 0 && u < 1) { const [bx, by] = bz(u); s += `<g transform="translate(${n(bx)} ${n(by)})"><path d="M-34,-6 L34,-6 L22,14 L-24,14 Z" fill="#3a3c44" stroke="${INK}" stroke-width="4"/><rect x="-8" y="-28" width="16" height="22" fill="#3a3c44" stroke="${INK}" stroke-width="4"/></g>`; }
  }
  if (o.ping !== undefined && t >= o.ping) for (let i = 0; i < 3; i++) { const u = ((t - o.ping) * 0.8 + i / 3) % 1; s += `<circle cx="${PHP.LUBANG[0]}" cy="${PHP.LUBANG[1]}" r="${n(20 + 90 * u)}" fill="none" stroke="#c4323f" stroke-width="${n(8 * (1 - u))}" opacity="${n(1 - u)}"/>`; }
  return s;
}
// capProp(x, y, sc, ang, col) an empty fieldCap lying on the ground (prop version, not wear), centred at (x, y)
function capProp(x, y, sc = 1, ang = 0, col = '#7d7347') {
  return `<g transform="rotate(${n(ang)} ${n(x)} ${n(y)})">` + fieldCap(x + 4 * sc, y + 370 * sc, sc, col, 0) + `</g>`;
}

// ---- Added 2026-12-06 (broken heart syndrome myth) ----
// heartCrack(x, y, sc, p, col) jagged crack splitting a cartoonHeart at the same (x, y, sc); p 0..1 = how far it has run (top -> bottom)
function heartCrack(x, y, sc = 1, p = 1, col = '#2b1b2e') {
  if (sc <= 0.01 || p <= 0.01) return '';
  const pts = [[-10, -120], [22, -70], [-18, -20], [26, 30], [-12, 80], [14, 130]], m = Math.max(1, Math.round(p * (pts.length - 1)));
  const d = 'M' + pts.slice(0, m + 1).map(q => `${q[0]},${q[1]}`).join(' L');
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="${d}" fill="none" stroke="#fff" stroke-width="22" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/><path d="${d}" fill="none" stroke="${col}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/></g>`;
}
// heartScan(x, y, sc, t, o) dark ultrasound-style screen with the heart's left ventricle; o.balloon 0..1 morphs the normal pointed
// bottom into the round "octopus pot" bulge with a narrow neck (takotsubo); o.label screen caption. (x, y) = centre, ~600x620*sc
function heartScan(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const b = clamp(o.balloon || 0), pulse = 1 + 0.025 * Math.sin(t * 7.5) * (1 - b * 0.8);
  const nk = 70 - 22 * b, wd = 120 + 70 * b, bt = 170 + 30 * b, tip = 210 - 40 * b;
  const d = `M${-nk},-200 C${-nk},-120 ${-wd},${-60 + 30 * b} ${-wd},${n(40 + 20 * b)} C${-wd},${n(bt)} ${-40 - 60 * b},${n(tip)} 0,${n(tip)} C${40 + 60 * b},${n(tip)} ${wd},${n(bt)} ${wd},${n(40 + 20 * b)} C${wd},${-60 + 30 * b} ${nk},-120 ${nk},-200`;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-300" y="-310" width="600" height="620" rx="34" fill="#11161f" stroke="${INK}" stroke-width="10"/>`;
  s += `<path d="M-250,-260 L0,250 L250,-260 Z" fill="#2a3442" opacity="0.55"/>`;
  s += `<g transform="scale(${n(pulse)})"><path d="${d}" fill="none" stroke="#cfd8e3" stroke-width="34" stroke-linecap="round" opacity="0.85"/><path d="${d}" fill="#05070b" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/></g>`;
  for (let i = 0; i < 26; i++) { const a = rng(i * 7.3), r2 = rng(i * 3.1); s += `<circle cx="${n(-230 + 460 * a)}" cy="${n(-240 + 480 * r2)}" r="${n(2 + 3 * rng(i))}" fill="#8a97a8" opacity="0.5"/>`; }
  if (o.label) s += `<text x="0" y="285" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="34" fill="#7fe0ff">${o.label}</text>`;
  return s + `</g>`;
}
// takoPot(x, y, sc, t, o) Japanese clay octopus trap pot (round belly, narrow neck, rope), o.octo 0..1 octopus peeks out of the neck,
// o.tilt degrees. (x, y) = bottom centre, ~360*sc wide, ~470*sc tall
function takoPot(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const oc = clamp(o.octo || 0);
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(o.tilt || 0)}) scale(${n(sc)})">`;
  if (oc > 0.01) {
    const up = -380 - 90 * oc;
    for (let i = 0; i < 3; i++) { const ax = -30 + i * 30, w = 26 * Math.sin(t * 4 + i * 1.7); s += `<path d="M${ax},-400 Q${n(ax + w - 70 + i * 60)},${n(-450 - 60 * oc)} ${n(ax + (i - 1) * 110 * oc)},${n(-420 - 40 * oc + w)}" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M${ax},-400 Q${n(ax + w - 70 + i * 60)},${n(-450 - 60 * oc)} ${n(ax + (i - 1) * 110 * oc)},${n(-420 - 40 * oc + w)}" fill="none" stroke="#e8789a" stroke-width="18" stroke-linecap="round"/>`; }
    s += `<path d="M-70,-380 Q-74,${n(up - 70)} 0,${n(up - 74)} Q74,${n(up - 70)} 70,-380 Z" fill="#e8789a" stroke="${INK}" stroke-width="8"/><circle cx="-26" cy="${n(up - 20)}" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="26" cy="${n(up - 20)}" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-22" cy="${n(up - 17)}" r="7" fill="${INK}"/><circle cx="30" cy="${n(up - 17)}" r="7" fill="${INK}"/>`;
  }
  s += celShape({ d: 'M-70,-400 L-62,-330 C-200,-300 -190,-20 -120,0 L120,0 C190,-20 200,-300 62,-330 L70,-400 Z', size: 170 }, '#c8743f');
  s += `<rect x="-90" y="-420" width="180" height="34" rx="12" fill="#a85a2c" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M-160,-200 Q0,-170 160,-200" fill="none" stroke="#e0b070" stroke-width="12" stroke-dasharray="20 10"/><path d="M-172,-150 Q0,-120 172,-150" fill="none" stroke="#e0b070" stroke-width="10" stroke-dasharray="20 10"/>`;
  s += `<path d="M70,-405 Q170,-470 200,-380" fill="none" stroke="#d9b878" stroke-width="12" stroke-linecap="round"/>`;
  return s + `</g>`;
}
// adrenalineRush(x, y, r, t, amt, col) yellow "A" drops streaming in from a ring of radius r toward (x, y); amt 0..1 how many
function adrenalineRush(x, y, r = 380, t = 0, amt = 1, col = '#ffd23f') {
  if (amt <= 0.01) return '';
  let s = '';
  const cnt = Math.round(14 * clamp(amt));
  for (let i = 0; i < cnt; i++) {
    const a = i * 2.4 + rng(i) * 0.6, ph = ((t * 0.9 + rng(i * 5.7)) % 1), rr = r * (1 - ph * 0.72);
    const px = x + rr * Math.cos(a), py = y + rr * Math.sin(a), op = Math.min(1, ph * 4) * (1 - Math.max(0, ph - 0.85) * 6);
    s += `<g transform="translate(${n(px)} ${n(py)})" opacity="${n(Math.max(0, op))}"><path d="M0,-34 Q24,0 22,12 A22,22 0 1 1 -22,12 Q-24,0 0,-34 Z" fill="${col}" stroke="${INK}" stroke-width="5"/><text x="0" y="24" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="26" fill="${INK}">A</text></g>`;
  }
  return s;
}

// ---- Added 2026-12-06 evening (Historias Club #15: Vuelo 19 / Triángulo de las Bermudas) ----
// seaLayers(t, o) shared open-sea background (bgs "nightSea", "daySea", "duskSea"): sky bands, moon or sun, a cloud bank, horizon
// at o.hz (1060), rows of moving wave strokes and a glittering light path under the moon/sun
function seaLayers(t, o) {
  const r = rng(o.seed || 41), hz = o.hz || 1060, X0 = BGX0, X1 = BGX1, L = o.moon || o.sun;
  let sky = `<rect width="${W}" height="${H}" fill="${o.sky0}"/><rect x="${X0}" y="${hz - 560}" width="${X1 - X0}" height="560" fill="${o.sky1}"/>` +
    `<rect x="${X0}" y="${hz - 220}" width="${X1 - X0}" height="220" fill="${o.sky2}"/>`;
  if (o.stars) for (let i = 0; i < 60; i++) sky += `<circle cx="${n(X0 + r() * (X1 - X0))}" cy="${n(-500 + r() * (hz - 200))}" r="${n(1.5 + r() * 2.5)}" fill="#dfe9ff" opacity="${n(0.25 + 0.45 * Math.abs(Math.sin(t * 1.3 + i)))}"/>`;
  if (o.moon) sky += glowRings(L[0], L[1], 160, '#dfe9ff', 3, 0.08) + `<circle cx="${L[0]}" cy="${L[1]}" r="54" fill="#eef3ff"/><circle cx="${L[0] - 18}" cy="${L[1] - 12}" r="10" fill="#d6deea"/><circle cx="${L[0] + 16}" cy="${L[1] + 18}" r="7" fill="#d6deea"/>`;
  if (o.sun) sky += glowRings(L[0], L[1], 230, o.sunCol || '#fff4d6', 4, 0.12) + `<circle cx="${L[0]}" cy="${L[1]}" r="62" fill="${o.sunCol || '#fff4d6'}" opacity="0.9"/>`;
  let cl = '';
  for (let x = X0; x < X1; x += 210) cl += `<ellipse cx="${n(x + r() * 90)}" cy="${n(hz - 250 + r() * 120)}" rx="${n(170 + r() * 110)}" ry="${n(40 + r() * 30)}" fill="${o.cloud}" opacity="0.85"/>`;
  for (let x = X0; x < X1; x += 330) cl += `<ellipse cx="${n(x + r() * 120 + ((t * 6) % 330))}" cy="${n(hz - 620 + r() * 260)}" rx="${n(150 + r() * 120)}" ry="${n(28 + r() * 22)}" fill="${o.cloud}" opacity="0.55"/>`;
  let wat = `<rect x="${X0}" y="${hz}" width="${X1 - X0}" height="${H + 400 - hz}" fill="${o.sea}"/><rect x="${X0}" y="${hz}" width="${X1 - X0}" height="14" fill="${o.sky2}" opacity="0.5"/>`;
  for (let row = 0, y = hz + 18; y < H + 300; row++, y += 22 + row * 5) {
    const len = 30 + row * 9, gap = 90 + row * 14, sh = ((t * (14 + row * 3)) % gap) - gap;
    for (let xx = X0 + sh + (row % 2) * gap * 0.5; xx < X1; xx += gap) wat += `<path d="M${n(xx)},${n(y)} q${n(len / 2)},-${n(3 + row * 0.6)} ${n(len)},0" fill="none" stroke="${o.wave}" stroke-width="${n(2 + row * 0.35)}" stroke-linecap="round"/>`;
  }
  if (L) for (let i = 0; i < 16; i++) { const y = hz + 16 + i * i * 4.2, w = 22 + i * 7, j = Math.sin(t * 2 + i * 1.7) * (8 + i * 2); wat += `<rect x="${n(L[0] - w / 2 + j)}" y="${n(y)}" width="${n(w)}" height="${n(3 + i * 0.4)}" rx="2" fill="${o.glint}" opacity="${n(0.5 - i * 0.022)}"/>`; }
  return [[0, sky], [0.3, cl], [1, wat]];
}
BG4.nightSea = (t) => seaLayers(t, { sky0: '#0b1224', sky1: '#111b33', sky2: '#1a2847', sea: '#0e1a2e', wave: '#2a3e5c', cloud: '#18233d', glint: '#cfdcf2', moon: [760, 380], stars: 1 });
BG_LIGHT.nightSea = [760, 380];
BG4.daySea = (t) => seaLayers(t, { sky0: '#8d9fb0', sky1: '#a3b3c1', sky2: '#c2ccd4', sea: '#4d6c82', wave: '#86a3b6', cloud: '#d0d8de', glint: '#eef3f6', sun: [780, 420], seed: 43 });
BG_LIGHT.daySea = [780, 420];
BG4.duskSea = (t) => seaLayers(t, { sky0: '#1c1d38', sky1: '#4a3554', sky2: '#a85d45', sea: '#232642', wave: '#4a4a6a', cloud: '#3a2c48', glint: '#ffb98a', sun: [700, 1030], sunCol: '#ffb070', seed: 47 });
BG_LIGHT.duskSea = [700, 1000];
// BG "airfield": overcast 1945 naval air station on the coast: grey sky, the sea on the horizon, palms, an arched hangar (left),
// a control tower (right), concrete apron from y ~1250 (planes and crews stand on it at y 1300-1650)
BG4.airfield = (t) => {
  const r = rng(1945);
  let sky = `<rect width="${W}" height="${H}" fill="#8a98a6"/><rect x="${BGX0}" y="500" width="${BGX1 - BGX0}" height="600" fill="#9aa7b3"/><rect x="${BGX0}" y="860" width="${BGX1 - BGX0}" height="260" fill="#aab5bf"/>`;
  for (let x = BGX0; x < BGX1; x += 260) sky += `<ellipse cx="${n(x + r() * 100)}" cy="${n(300 + r() * 380)}" rx="${n(200 + r() * 120)}" ry="${n(40 + r() * 30)}" fill="#b5bec7" opacity="0.7"/>`;
  sky += `<rect x="${BGX0}" y="1080" width="${BGX1 - BGX0}" height="70" fill="#5f7a8c"/>`;
  let far = '';
  for (let x = BGX0; x < BGX1; x += 150) far += palmTree(x + r() * 60, 1150 + r() * 10, 0.5 + r() * 0.25, '#4e5e56', '#3e3c36', t);
  far += `<path d="M-520,1250 L-520,900 Q-180,700 160,900 L160,1250 Z" fill="#6d7378" stroke="${INK}" stroke-width="8"/><path d="M-430,1250 L-430,960 Q-180,820 70,960 L70,1250 Z" fill="#3a3f46" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) far += `<path d="M${-390 + i * 85},1250 L${-390 + i * 85},${n(990 - Math.sin((i + 0.5) / 6 * Math.PI) * 110)}" stroke="#2c3036" stroke-width="5"/>`;
  far += `<rect x="830" y="760" width="90" height="490" fill="#c9c6bc" stroke="${INK}" stroke-width="7"/><path d="M800,760 L950,760 L935,690 L815,690 Z" fill="#8c949c" stroke="${INK}" stroke-width="7"/>`;
  far += `<rect x="815" y="700" width="120" height="40" fill="#2a3340" stroke="${INK}" stroke-width="5"/><path d="M875,690 L875,610" stroke="${INK}" stroke-width="6"/><circle cx="875" cy="606" r="9" fill="#ffd27a"/>`;
  for (let i = 0; i < 4; i++) far += `<rect x="852" y="${800 + i * 100}" width="46" height="34" fill="#4a5563" stroke="${INK}" stroke-width="4"/>`;
  let gr = `<rect x="${BGX0}" y="1250" width="${BGX1 - BGX0}" height="${H + 300 - 1250}" fill="#8d8f8a"/><rect x="${BGX0}" y="1250" width="${BGX1 - BGX0}" height="12" fill="${INK}" opacity="0.5"/>`;
  for (let y = 1300, k = 0; y < H + 200; y += 60 + k * 22, k++) gr += `<path d="M${BGX0},${y} L${BGX1},${y}" stroke="#7a7c77" stroke-width="${3 + k}"/>`;
  for (let i = -8; i < 18; i++) gr += `<path d="M${540 + i * 40},1262 L${540 + i * 260},${H + 200}" stroke="#7a7c77" stroke-width="4"/>`;
  return [[0, sky], [0.5, far], [1, gr]];
};
BG_LIGHT.airfield = [780, 300];
// BG "seabed": the dark sea floor 180 m down: blue-black water, faint light shafts, sand from y ~1380 with ripples and rocks,
// drifting particles ("marine snow"). Light it with a moving ROV lamp: light(x, y, r, '#cfe8ff', {cone: [...]}).
BG4.seabed = (t) => {
  const r = rng(1991);
  let wat = `<rect width="${W}" height="${H}" fill="#061a26"/><rect x="${BGX0}" y="700" width="${BGX1 - BGX0}" height="800" fill="#08222f"/>`;
  for (let i = 0; i < 5; i++) wat += `<path d="M${n(-200 + i * 330)},-100 L${n(-120 + i * 330)},-100 L${n(160 + i * 330)},1500 L${n(40 + i * 330)},1500 Z" fill="#2a5a6e" opacity="${n(0.05 + 0.03 * Math.sin(t * 0.7 + i))}"/>`;
  let snow = '';
  for (let i = 0; i < 70; i++) { const x0 = BGX0 + r() * (BGX1 - BGX0), y0 = r() * 1900; snow += `<circle cx="${n(x0 + 20 * Math.sin(t * 0.6 + i))}" cy="${n((y0 + t * 22) % 1900)}" r="${n(1.5 + r() * 2.5)}" fill="#bfe0ee" opacity="${n(0.25 + r() * 0.35)}"/>`; }
  let sand = `<path d="M${BGX0},1400 Q-300,1350 100,1385 T700,1370 T1300,1390 T${BGX1},1380 L${BGX1},2300 L${BGX0},2300 Z" fill="#33463f" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 30; i++) { const x = BGX0 + r() * (BGX1 - BGX0), y = 1430 + r() * 450; sand += `<path d="M${n(x)},${n(y)} q40,-12 80,0 q40,12 80,0" stroke="#2a3a34" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  for (let i = 0; i < 9; i++) { const x = BGX0 + r() * (BGX1 - BGX0), y = 1420 + r() * 400, w = 50 + r() * 90; sand += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w)}" ry="${n(w * 0.45)}" fill="#28332f" stroke="${INK}" stroke-width="5"/>`; }
  return [[0, wat], [0.6, snow], [1, sand]];
};
BG_LIGHT.seabed = [540, 200];
// avenger(x, y, sc, t, o) WWII Avenger torpedo bomber, side view, nose to the right; (x, y) = fuselage centre, ~700*sc long.
// o: {flip, tilt (deg), lit: 0..1 amber glow in the long glass canopy, wreck: 1 = on the sea floor (dull, crusted, bent still
// propeller, dark glass, half buried), ghost: 0..1 opacity, col: top colour}
function avenger(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const wr = o.wreck ? 1 : 0, top = o.col || (wr ? '#6f817a' : '#3d5a7c'), low = wr ? '#8a968c' : '#aab7c3', dk = mixHex(top, '#000000', 0.32);
  const bob = wr ? 0 : 7 * Math.sin(t * 1.6 + x * 0.013), rot = (o.tilt || 0) + (wr ? 0 : 1.4 * Math.sin(t * 1.1 + x * 0.01));
  let s = `<g transform="translate(${n(x)} ${n(y + bob)}) scale(${n(o.flip ? -sc : sc)} ${n(sc)}) rotate(${n(rot)})"${o.ghost !== undefined ? ` opacity="${n(o.ghost)}"` : ''}>`;
  s += `<path d="M-50,-40 L130,-40 L80,-96 L-80,-96 Z" fill="${dk}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M-305,-30 L-245,-30 L-270,-62 L-322,-62 Z" fill="${dk}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += celShape({ d: 'M-250,-46 L-292,-178 Q-318,-196 -340,-176 L-352,-34 Z', size: 50 }, top, { sw: 7 });
  s += celShape({ d: 'M-358,-26 Q-300,-48 -150,-64 L120,-72 Q232,-74 262,-52 L262,50 Q220,72 120,74 L-60,72 Q-200,54 -358,8 Z', size: 70 }, top, { sw: 8 });
  s += `<path d="M-344,6 Q-200,46 -60,60 L120,62 Q222,60 258,42 L258,50 Q220,72 120,74 L-60,72 Q-200,54 -352,12 Z" fill="${low}" opacity="0.9"/>`;
  const gl = wr ? '#1f2e33' : mixHex('#9fc3ff', '#ffd27a', clamp(o.lit || 0));
  s += `<path d="M190,-68 Q178,-120 124,-126 L-30,-124 Q-66,-120 -76,-66 Z" fill="${gl}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  for (const fx of [138, 84, 30, -24]) s += `<path d="M${fx},-124 L${fx + 4},-68" stroke="${INK}" stroke-width="5"/>`;
  if (!wr) s += `<path d="M150,-112 Q120,-118 60,-118" stroke="#ffffff" stroke-width="5" opacity="0.5" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-76,-66 Q-84,-138 -142,-138 Q-196,-134 -200,-64 Z" fill="${gl}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-140,-138 L-140,-64" stroke="${INK}" stroke-width="5"/>`;
  s += celShape({ d: 'M250,-64 Q302,-62 314,-22 L314,24 Q302,62 250,64 Z', size: 40 }, mixHex(top, '#000000', 0.12), { sw: 7 });
  s += `<path d="M262,-50 L262,50" stroke="${INK}" stroke-width="5"/><path d="M214,58 L238,58" stroke="${INK}" stroke-width="5"/>`;
  if (!wr) {
    const pr = 100 * Math.abs(Math.cos(t * 31));
    s += `<ellipse cx="326" cy="0" rx="11" ry="${n(Math.max(14, pr))}" fill="#3a3f47" stroke="${INK}" stroke-width="5"/><ellipse cx="326" cy="0" rx="9" ry="118" fill="#9aa3ad" opacity="0.22"/><circle cx="324" cy="0" r="17" fill="#cfd6df" stroke="${INK}" stroke-width="5"/>`;
  } else s += `<path d="M326,0 Q350,-60 336,-112 L322,-108 Q332,-60 318,-4 Z M326,0 Q358,50 380,74 L370,84 Q344,58 318,6 Z" fill="#5a5f58" stroke="${INK}" stroke-width="5"/><circle cx="322" cy="0" r="17" fill="#6a6f68" stroke="${INK}" stroke-width="5"/>`;
  s += celShape({ d: 'M-80,24 L160,24 L118,128 L-132,128 Z', size: 50 }, top, { sw: 8 });
  s += `<path d="M-120,112 L122,112" stroke="${low}" stroke-width="10" opacity="0.6"/>`;
  s += `<path d="M-306,4 L-238,4 L-262,50 L-334,50 Z" fill="${top}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  if (wr) {
    const r = rng(77);
    for (let i = 0; i < 26; i++) s += `<circle cx="${n(-320 + r() * 600)}" cy="${n(-60 + r() * 120)}" r="${n(4 + r() * 9)}" fill="${['#9aa486', '#a8987e', '#7f8c74'][i % 3]}" stroke="${INK}" stroke-width="2" opacity="0.85"/>`;
    s += `<path d="M-420,92 Q-200,40 0,70 Q200,40 420,90 L420,150 L-420,150 Z" fill="#33463f" stroke="${INK}" stroke-width="6"/>`;
  }
  return s + `</g>`;
}
// mariner(x, y, sc, t, o) PBM Mariner flying boat, side view, nose to the right: deep boat hull, gull wing high on top with an
// engine nacelle, a wing float, twin tail; (x, y) = hull centre, ~780*sc long. o: {flip, tilt, lit: window glow, beam: 1 = the
// nose searchlight shines (light the cone with light(..., {cone}) in the spec)}
function mariner(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const top = '#3d5a7c', low = '#aab7c3', dk = mixHex(top, '#000000', 0.32), bob = 8 * Math.sin(t * 1.4 + 0.7);
  let s = `<g transform="translate(${n(x)} ${n(y + bob)}) scale(${n(o.flip ? -sc : sc)} ${n(sc)}) rotate(${n((o.tilt || 0) + 1.2 * Math.sin(t * 0.9))})">`;
  s += `<path d="M-380,-96 L-400,-210 L-370,-214 L-340,-100 Z" fill="${dk}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M20,-80 L60,-170 L90,-170 L70,-80 Z" fill="${dk}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += celShape({ d: 'M370,-12 Q368,-62 300,-72 L-200,-80 Q-330,-90 -400,-118 L-410,-84 Q-330,-40 -200,6 L-40,52 L-36,34 L150,74 Q300,70 352,38 Q372,18 370,-12 Z', size: 70 }, top, { sw: 8 });
  s += `<path d="M-200,6 L-40,52 L-36,34 L150,74 Q300,70 352,38 Q366,24 368,10 L360,14 Q300,54 150,58 L-30,22 L-34,40 L-196,-6 Z" fill="${low}" opacity="0.9"/>`;
  s += `<path d="M330,-44 Q300,-62 250,-62 L250,-36 L326,-30 Z" fill="${mixHex('#9fc3ff', '#ffd27a', clamp(o.lit || 0))}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  for (let i = 0; i < 5; i++) s += `<circle cx="${180 - i * 70}" cy="-38" r="11" fill="${o.lit ? '#ffd27a' : '#6a8aa8'}" stroke="${INK}" stroke-width="4"/>`;
  s += `<path d="M-60,-184 L210,-184 Q236,-178 232,-164 L-70,-160 Z" fill="${top}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += celShape({ d: 'M110,-200 L290,-196 Q318,-184 300,-166 L110,-160 Z', size: 40 }, mixHex(top, '#000000', 0.1), { sw: 7 });
  const pr = 90 * Math.abs(Math.cos(t * 29));
  s += `<ellipse cx="312" cy="-180" rx="10" ry="${n(Math.max(12, pr))}" fill="#3a3f47" stroke="${INK}" stroke-width="5"/><ellipse cx="312" cy="-180" rx="8" ry="100" fill="#9aa3ad" opacity="0.2"/>`;
  s += `<path d="M-370,-104 L-388,-220 L-356,-224 L-330,-108 Z" fill="${top}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-420,-200 L-320,-204" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<path d="M60,-162 L40,40 M100,-162 L80,40" stroke="${INK}" stroke-width="6"/><path d="M-10,40 Q50,26 130,38 Q110,64 20,62 Q-6,56 -10,40 Z" fill="${top}" stroke="${INK}" stroke-width="6"/>`;
  if (o.beam) s += glowRings(362, 0, 70, '#fff6d8', 3, 0.25) + `<circle cx="364" cy="0" r="16" fill="#fff6d8" stroke="${INK}" stroke-width="4"/>`;
  return s + `</g>`;
}
// tankerShip(x, y, sc, t, o) 1940s oil tanker on the sea, bow to the right; (x, y) = waterline centre, ~920*sc long. Midship bridge,
// stern engine house + funnel, masts, catwalk. o: {lit: 0..1 window glow, flip}
function tankerShip(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const lit = o.lit === undefined ? 1 : o.lit, hull = '#262a33', sup = '#4a4f58', bob = 3 * Math.sin(t * 1.2);
  let s = `<g transform="translate(${n(x)} ${n(y + bob)}) scale(${n(o.flip ? -sc : sc)} ${n(sc)}) rotate(${n(0.6 * Math.sin(t * 0.8))})">`;
  s += `<path d="M-330,-80 L-330,-250 L-310,-250 L-310,-80 M250,-90 L250,-260 L268,-260 L268,-90" fill="#3a3f48" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-460,-84 L-446,-150 L-260,-150 L-260,-84 Z" fill="${sup}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M-400,-150 L-392,-236 L-330,-236 L-326,-150 Z" fill="#2e3138" stroke="${INK}" stroke-width="6"/><rect x="-396" y="-226" width="66" height="14" fill="#8a8f98"/>`;
  s += `<path d="M20,-84 L20,-176 L40,-196 L170,-196 L170,-84 Z" fill="${sup}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="10" y="-206" width="170" height="14" fill="#3a3f48" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-470,-84 L470,-104 L500,-110 L450,10 L-440,10 L-470,-30 Z" fill="${hull}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<path d="M-460,-60 L480,-80" stroke="#3a3f48" stroke-width="6"/><path d="M-260,-96 L20,-100 M170,-100 L460,-108" stroke="#5a5f68" stroke-width="4"/>`;
  const fl = (i) => n(lit * (0.75 + 0.25 * Math.sin(t * 3 + i * 1.9)));
  for (let i = 0; i < 5; i++) s += `<rect x="${36 + i * 26}" y="-172" width="16" height="20" fill="#ffd27a" opacity="${fl(i)}"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${-440 + i * 44}" y="-132" width="18" height="18" fill="#ffd27a" opacity="${fl(i + 5)}"/>`;
  if (lit) s += glowRings(100, -160, 110, '#ffd27a', 3, 0.07 * lit);
  s += `<path d="M-450,12 Q-300,0 -150,12 T150,12 T460,10" fill="none" stroke="#8fa8c4" stroke-width="6" opacity="0.6"/>`;
  return s + `</g>`;
}
// fireBurst(x, y, sc, t, t0) a mid-air explosion seen from far away at t0: a fireball swells (0.3 s), fades into falling sparks and a
// smoke smudge (~3 s). Pair it with light(x, y, r, '#ffb347', {k: flashK(t, [t0], 0.8)}) so it lights the night
function fireBurst(x, y, sc, t, t0) {
  const u = t - t0;
  if (u < 0 || sc <= 0.01) return '';
  const g = clamp(u / 0.3), f = clamp(1 - (u - 0.4) / 1.6), sm = clamp(u / 1.2) * clamp(1 - (u - 2.2) / 2);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  for (let i = 0; i < 5; i++) s += `<circle cx="${n(-40 + i * 22 + u * 10 * i)}" cy="${n(-u * 30 - i * 14)}" r="${n(40 + u * 26 + i * 8)}" fill="#3a3a42" opacity="${n(0.45 * sm)}"/>`;
  if (f > 0) {
    s += glowRings(0, 0, 260 * g, '#ffb347', 4, 0.22 * f);
    let d = '';
    for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9, rr = (i % 2 ? 60 : 120) * g * (1 + 0.1 * Math.sin(t * 30 + i)); d += (i ? 'L' : 'M') + n(rr * Math.cos(a)) + ',' + n(rr * Math.sin(a)); }
    s += `<path d="${d}Z" fill="#ffb347" opacity="${n(f)}"/><circle r="${n(50 * g)}" fill="#fff2c4" opacity="${n(f)}"/>`;
  }
  for (let i = 0; i < 16; i++) {
    const a = i * 2.39, v = 140 + (i * 37) % 120, px = Math.cos(a) * v * u, py = Math.sin(a) * v * u * 0.7 + 180 * u * u, op = clamp(1 - u / 2.4);
    if (op > 0) s += `<path d="M${n(px)},${n(py)} l${n(Math.cos(a) * 12)},${n(10 + Math.sin(a) * 8)}" stroke="#ffb347" stroke-width="6" stroke-linecap="round" opacity="${n(op)}"/>`;
  }
  return s + `</g>`;
}
// compassDial(x, y, sc, t, o) round aircraft compass: dark face, ticks, N E S O letters, a needle. (x, y) = centre, r ~130*sc.
// o: {head: needle angle in degrees, spin: 0..1 the needle swings wildly, lit: 0..1 amber glow, label: text under it}
function compassDial(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const sp = clamp(o.spin || 0), a = (o.head || 0) * (1 - sp) + sp * (t * 260 + 120 * Math.sin(t * 5.3) + 60 * Math.sin(t * 13.1));
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  if (o.lit) s += glowRings(0, 0, 170, '#ffd27a', 3, 0.09 * o.lit);
  s += `<circle r="132" fill="#2a2d33" stroke="${INK}" stroke-width="10"/><circle r="110" fill="#101216" stroke="#5a5f68" stroke-width="5"/>`;
  for (let i = 0; i < 36; i++) { const an = i * Math.PI / 18, l = i % 9 === 0 ? 0 : i % 3 === 0 ? 18 : 10; if (l) s += `<path d="M${n(98 * Math.sin(an))},${n(-98 * Math.cos(an))} L${n((98 - l) * Math.sin(an))},${n(-(98 - l) * Math.cos(an))}" stroke="#e9e4d6" stroke-width="4"/>`; }
  for (const [lt, an] of [['N', 0], ['E', 90], ['S', 180], ['O', 270]]) { const r2 = an * Math.PI / 180; s += `<text x="${n(84 * Math.sin(r2))}" y="${n(-84 * Math.cos(r2) + 12)}" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="34" fill="#e9e4d6">${lt}</text>`; }
  s += `<g transform="rotate(${n(a)})"><path d="M0,-74 L16,0 L-16,0 Z" fill="#f2ecd8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M0,74 L16,0 L-16,0 Z" fill="#6a6f78" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
  s += `<circle r="12" fill="#c9c2ae" stroke="${INK}" stroke-width="4"/><path d="M-70,-62 Q-30,-96 30,-92" stroke="#ffffff" stroke-width="7" fill="none" opacity="0.25" stroke-linecap="round"/>`;
  if (o.label) s += `<text x="0" y="178" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="36" fill="#e9e4d6">${o.label}</text>`;
  return s + `</g>`;
}
// cockpitPanel(x, y, sc, t, o) 1940s instrument panel seen from the pilot's seat; draw it AFTER a guy so it hides his chest.
// (x, y) = centre of its top edge, ~1060*sc wide, ~460 tall. Two compasses (o.spin 0..1), a fuel gauge (o.fuel 1 = full .. 0 = empty,
// amber warning lamp blinks under 0.25), o.lit 0..1 amber dial glow, o.frame: 1 also draws the canopy frame (posts + top bow) around it
function cockpitPanel(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const lit = o.lit === undefined ? 0.6 : o.lit, fu = o.fuel === undefined ? 0.8 : clamp(o.fuel);
  let s = '';
  if (o.frame) {
    s += `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})"><path d="M-560,60 Q-600,-500 -470,-1080 L-420,-1070 Q-540,-500 -490,60 Z M560,60 Q600,-500 470,-1080 L420,-1070 Q540,-500 490,60 Z" fill="#2c3138" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
    s += `<path d="M-470,-1080 Q0,-1240 470,-1080 L460,-1030 Q0,-1180 -460,-1030 Z" fill="#2c3138" stroke="${INK}" stroke-width="9"/><path d="M-300,-1100 L-280,-1160 M0,-1150 L0,-1200 M300,-1100 L280,-1160" stroke="${INK}" stroke-width="10"/></g>`;
  }
  s += `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<path d="M-540,60 Q-520,-30 -400,-40 L400,-40 Q520,-30 540,60 L540,480 L-540,480 Z" fill="#2b2f36" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  s += `<path d="M-400,-40 Q0,-70 400,-40" stroke="#3c424b" stroke-width="14" fill="none"/>`;
  s += compassDial(-250, 170, 0.78, t, { spin: o.spin, head: 70, lit }) + compassDial(250, 170, 0.78, t + 3.7, { spin: o.spin, head: 75, lit });
  const fa = -60 + 120 * fu;
  s += `<g transform="translate(0 190)"><circle r="92" fill="#101216" stroke="${INK}" stroke-width="8"/><path d="M-70,-40 A80,80 0 0 1 70,-40" stroke="#e9e4d6" stroke-width="5" fill="none"/>`;
  s += `<text x="-62" y="-50" text-anchor="middle" font-family="Arial Black, Arial" font-size="24" fill="#e9e4d6">0</text><text x="62" y="-50" text-anchor="middle" font-family="Arial Black, Arial" font-size="24" fill="#e9e4d6">1</text>`;
  s += `<text x="0" y="56" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="20" fill="#e9e4d6">GASOLINA</text>`;
  s += `<g transform="rotate(${n(fa)})"><path d="M0,8 L-5,0 L0,-74 L5,0 Z" fill="#f2ecd8" stroke="${INK}" stroke-width="3"/></g><circle r="9" fill="#c9c2ae"/></g>`;
  if (fu < 0.25) { const on = Math.sin(t * 10) > 0 ? 1 : 0.25; s += glowRings(0, 330, 60, '#ffb347', 3, 0.18 * on) + `<circle cx="0" cy="330" r="22" fill="#ffb347" opacity="${on}" stroke="${INK}" stroke-width="5"/>`; }
  else s += `<circle cx="0" cy="330" r="22" fill="#5a4a30" stroke="${INK}" stroke-width="5"/>`;
  for (const [gx, gy] of [[-440, 330], [440, 330], [-170, 380], [170, 380]]) {
    const na = -40 + 30 * Math.sin(t * 1.3 + gx);
    s += `<g transform="translate(${gx} ${gy})"><circle r="52" fill="#101216" stroke="${INK}" stroke-width="7"/><g transform="rotate(${n(na)})"><path d="M0,-40 L4,0 L-4,0 Z" fill="#e9e4d6"/></g><circle r="6" fill="#c9c2ae"/></g>`;
  }
  if (lit) s += glowRings(0, 220, 520, '#ffd27a', 3, 0.05 * lit);
  return s + `</g>`;
}
// radio1945(x, y, sc, t, o) 1940s radio set on a desk: metal cabinet, glowing round dial, speaker grille, knobs, a desk microphone.
// (x, y) = bottom centre, ~600*sc wide, ~420 tall. o: {on: 0..1 dial glow, talk: 1 = sound waves from the speaker, stat: 1 = static flicker}
function radio1945(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const on = (o.on === undefined ? 1 : o.on) * (o.stat ? (0.6 + 0.4 * Math.abs(Math.sin(t * 23))) : 1);
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += celShape({ x: -260, y: -380, w: 520, h: 380, rx: 18 }, '#4a5048', { sw: 8 });
  s += `<rect x="-230" y="-350" width="460" height="70" rx="8" fill="#2e332e" stroke="${INK}" stroke-width="5"/>`;
  s += `<text x="0" y="-302" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="#c9c2ae">RADIO · MARINA</text>`;
  if (on > 0.05) s += glowRings(-110, -170, 130, '#ffd27a', 3, 0.12 * on);
  s += `<circle cx="-110" cy="-170" r="78" fill="${mixHex('#2a2418', '#ffd27a', on)}" stroke="${INK}" stroke-width="7"/>`;
  for (let i = 0; i < 9; i++) { const an = (-70 + i * 17.5) * Math.PI / 180; s += `<path d="M${n(-110 + 64 * Math.sin(an))},${n(-170 - 64 * Math.cos(an))} L${n(-110 + 52 * Math.sin(an))},${n(-170 - 52 * Math.cos(an))}" stroke="#3a2f20" stroke-width="4"/>`; }
  s += `<path d="M-110,-170 L${n(-110 + 60 * Math.sin(0.4 + 0.1 * Math.sin(t)))},${n(-170 - 60 * Math.cos(0.4))}" stroke="#3a2f20" stroke-width="5"/>`;
  s += `<rect x="20" y="-250" width="200" height="160" rx="10" fill="#2e332e" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M36,${-232 + i * 22} L204,${-232 + i * 22}" stroke="#5a6058" stroke-width="7" stroke-linecap="round"/>`;
  for (const kx of [-190, -30, 70, 170]) s += `<circle cx="${kx}" cy="-48" r="22" fill="#25282a" stroke="${INK}" stroke-width="5"/><path d="M${kx},-48 L${kx},-66" stroke="#c9c2ae" stroke-width="4"/>`;
  s += `<path d="M300,0 L300,-150 Q300,-180 330,-190" stroke="#3a3f44" stroke-width="10" fill="none"/><rect x="270" y="-8" width="70" height="14" rx="5" fill="#2e332e" stroke="${INK}" stroke-width="4"/>`;
  s += `<rect x="320" y="-236" width="44" height="70" rx="20" fill="#3a3f44" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="M-260,0 Q-340,-10 -380,30" stroke="#1c1c1e" stroke-width="7" fill="none"/>`;
  if (o.talk && on > 0.3) for (let i = 0; i < 3; i++) { const u = (t * 1.4 + i / 3) % 1; s += `<path d="M${n(240 + 50 * u)},${n(-230 - 10 * u)} Q${n(270 + 70 * u)},-170 ${n(240 + 50 * u)},${n(-110 + 10 * u)}" stroke="#ffd27a" stroke-width="${n(7 * (1 - u))}" fill="none" opacity="${n(1 - u)}" stroke-linecap="round"/>`; }
  return s + `</g>`;
}
// flightHelmet(gx, gy, sc, col, gog) WWII leather flying helmet with ear flaps, chin straps and goggles pushed up on the forehead
// (wear: draw it at the guy's own x, y, sc). gog: 1 goggles (default), 0 none
function flightHelmet(gx, gy, sc, col = '#6b4a32', gog = 1) {
  const dk = mixHex(col, '#000000', 0.35), lt = mixHex(col, '#ffffff', 0.18);
  let s = `<g transform="translate(${n(gx)} ${n(gy)}) scale(${n(sc)})">`;
  for (const sx of [-1, 1]) s += `<path d="M${-4 + sx * 60},-330 Q${-4 + sx * 92},-320 ${-4 + sx * 90},-270 Q${-4 + sx * 88},-238 ${-4 + sx * 66},-236 Q${-4 + sx * 56},-260 ${-4 + sx * 56},-300 Z" fill="${col}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M-60,-240 Q-30,-214 -4,-214 Q22,-214 52,-240" stroke="${dk}" stroke-width="6" fill="none"/>`;
  s += `<path d="M-84,-318 Q-88,-396 -4,-400 Q80,-396 76,-318 Q40,-340 -4,-342 Q-48,-340 -84,-318 Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M-4,-398 L-4,-344" stroke="${dk}" stroke-width="4"/><path d="M-56,-384 Q-20,-398 30,-390" stroke="${lt}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.6"/>`;
  if (gog) {
    s += `<path d="M-86,-352 Q-4,-370 78,-352" stroke="#2a2420" stroke-width="12" fill="none"/>`;
    for (const cx of [-38, 30]) s += `<circle cx="${cx}" cy="-360" r="25" fill="#b9d6e8" stroke="${INK}" stroke-width="6"/><circle cx="${cx}" cy="-360" r="16" fill="none" stroke="#8a7a5a" stroke-width="4"/><path d="M${cx - 12},-368 Q${cx - 4},-376 ${cx + 6},-374" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.8"/>`;
    s += `<rect x="-14" y="-366" width="20" height="10" rx="4" fill="#2a2420"/>`;
  }
  return s + `</g>`;
}
// geo helper for the Florida maps: lon/lat -> map px inside the box 110..970 x 380..1440
function flGeo(lat, lon, b) { return [110 + (lon - b[0]) / (b[1] - b[0]) * 860, 380 + (b[3] - lat) / (b[3] - b[2]) * 1060]; }
// floridaMap(t, o) sepia map of south Florida, the Keys and the Bahamas (bg "dossier"). o: {route: [t0, t1] the planned training
// triangle (dashed), path: [t0, t1] the real flight (base -> east -> north -> lost -> east out to sea, off the map), keys: t0 ('?'
// ring on the Keys = where Taylor thought he was), cross: t0 (X over the Keys), here: t0 (pulsing ring on the Bahamas = where he was),
// find: t0 (ring 16 km NE of the base = the 1991 wrecks), only: [...] place labels}
function floridaMap(t, o = {}) {
  const B = [-82.5, -76.5, 23.0, 28.5], P = (la, lo) => flGeo(la, lo, B), pt = (a) => a.map(([la, lo]) => P(la, lo)).map(([px, py], i) => `${i ? 'L' : 'M'}${n(px)},${n(py)}`).join(' ');
  const land = '#d6c494', edge = '#7a6a4e', ink = '#3a2f25';
  let s = `<rect x="110" y="380" width="860" height="1060" rx="10" fill="#a9c0c4" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="${pt([[28.5, -82.5], [28.5, -80.6], [28.0, -80.55], [27.5, -80.3], [27.0, -80.1], [26.5, -80.05], [26.0, -80.12], [25.5, -80.25], [25.25, -80.35], [25.15, -80.6], [25.12, -81.1], [25.5, -81.25], [25.8, -81.45], [26.1, -81.8], [26.5, -82.0], [27.0, -82.4], [27.3, -82.5]])} Z" fill="${land}" stroke="${edge}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<ellipse cx="${n(P(26.95, -80.8)[0])}" cy="${n(P(26.95, -80.8)[1])}" rx="30" ry="38" fill="#a9c0c4" stroke="${edge}" stroke-width="4"/>`;
  for (const [la, lo, a] of [[25.05, -80.5, -40], [24.85, -80.8, -30], [24.75, -81.1, -15], [24.68, -81.45, -8], [24.58, -81.75, 0]]) { const [px, py] = P(la, lo); s += `<ellipse cx="${n(px)}" cy="${n(py)}" rx="22" ry="7" transform="rotate(${a} ${n(px)} ${n(py)})" fill="${land}" stroke="${edge}" stroke-width="3"/>`; }
  const isl = [[[26.75, -79.0], [26.7, -78.3], [26.55, -77.9], [26.5, -78.6], [26.6, -79.0]], [[27.0, -77.2], [26.5, -77.0], [25.9, -77.15], [26.3, -77.3], [26.8, -77.45]], [[25.2, -78.2], [25.0, -77.75], [24.3, -77.6], [23.75, -77.65], [24.1, -78.2], [24.7, -78.4]], [[25.1, -77.5], [25.05, -77.25], [24.98, -77.45]], [[25.75, -79.3], [25.68, -79.24], [25.7, -79.32]], [[24.9, -76.8], [24.4, -76.6], [24.0, -76.5], [24.5, -76.75]]];
  for (const q of isl) s += `<path d="${pt(q)} Z" fill="${land}" stroke="${edge}" stroke-width="4" stroke-linejoin="round"/>`;
  const PL = { 'FORT LAUDERDALE': [26.12, -80.14, -1], 'CAYOS': [24.62, -81.3, 0], 'BAHAMAS': [24.6, -77.2, 0] };
  for (const [nm, [la, lo, al]] of Object.entries(PL)) {
    if (o.only && !o.only.includes(nm)) continue;
    const [px, py] = P(la, lo);
    if (nm === 'FORT LAUDERDALE') s += `<circle cx="${n(px)}" cy="${n(py)}" r="11" fill="${ink}"/>`;
    s += `<text x="${n(al < 0 ? px - 22 : px)}" y="${n(al < 0 ? py - 18 : py + 62)}" text-anchor="${al < 0 ? 'end' : 'middle'}" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="${nm === 'FORT LAUDERDALE' ? 28 : 34}" fill="${ink}">${nm}</text>`;
  }
  s += `<text x="${n(P(27.6, -81.6)[0])}" y="${n(P(27.6, -81.6)[1])}" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="32" fill="#5a4a36" letter-spacing="4">FLORIDA</text>`;
  s += `<text x="${n(P(28.0, -78.2)[0])}" y="${n(P(28.0, -78.2)[1])}" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="28" fill="#4a6a74" letter-spacing="3">OCÉANO</text><text x="${n(P(27.7, -78.2)[0])}" y="${n(P(27.7, -78.2)[1])}" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="28" fill="#4a6a74" letter-spacing="3">ATLÁNTICO</text>`;
  const draw = (pts, tw, dash, col, w) => {
    const u = clamp((t - tw[0]) / Math.max(0.05, tw[1] - tw[0])); if (u <= 0) return '';
    const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; }
    let left = u * tot, d = `M${n(pts[0][0])},${n(pts[0][1])}`, end = pts[0];
    for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / seg[i - 1]); end = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; d += ` L${n(end[0])},${n(end[1])}`; left -= seg[i - 1]; }
    let r = `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${dash ? 'stroke-dasharray="20 14"' : ''} stroke-linecap="round" stroke-linejoin="round"/>`;
    if (u < 1) r += `<g transform="translate(${n(end[0])} ${n(end[1])})"><path d="M-20,0 L20,0 M0,-8 L0,8 M-8,12 L8,12" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`;
    return r;
  };
  const base = P(26.12, -80.14);
  if (o.route) s += draw([base, P(26.05, -79.0), P(26.0, -78.2), P(27.05, -78.45), base], o.route, true, '#5a4a36', 7);
  if (o.path) s += draw([base, P(26.05, -79.0), P(26.0, -78.2), P(26.9, -78.4), P(26.5, -78.9), P(26.9, -78.2), P(27.4, -77.6), P(27.75, -76.75)], o.path, false, '#1c1c1e', 9);
  const ring = (la, lo, t0, col) => { let r = ''; if (t0 !== undefined && t >= t0) { const [px, py] = P(la, lo); for (let i = 0; i < 3; i++) { const u = ((t - t0) * 0.8 + i / 3) % 1; r += `<circle cx="${n(px)}" cy="${n(py)}" r="${n(20 + 90 * u)}" fill="none" stroke="${col}" stroke-width="${n(8 * (1 - u))}" opacity="${n(1 - u)}"/>`; } } return r; };
  if (o.keys !== undefined && t >= o.keys) { const [px, py] = P(24.75, -81.1), k = clamp((t - o.keys) / 0.25); s += `<circle cx="${n(px)}" cy="${n(py)}" r="${n(95 * k)}" fill="none" stroke="${ink}" stroke-width="7" stroke-dasharray="14 10"/><text x="${n(px)}" y="${n(py - 110)}" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="${n(80 * k)}" fill="${ink}">?</text>`; }
  if (o.cross !== undefined && t >= o.cross) { const [px, py] = P(24.75, -81.1), k = clamp((t - o.cross) / 0.2); s += `<path d="M${n(px - 70 * k)},${n(py - 70 * k)} L${n(px + 70 * k)},${n(py + 70 * k)} M${n(px + 70 * k)},${n(py - 70 * k)} L${n(px - 70 * k)},${n(py + 70 * k)}" stroke="#1c1c1e" stroke-width="16" stroke-linecap="round"/>`; }
  s += ring(26.6, -78.4, o.here, '#1c1c1e') + ring(26.25, -79.97, o.find, '#1c1c1e');
  return s;
}
// bermudaMap(t, o) wide sepia map: Florida, Cuba, Hispaniola, Puerto Rico, the Bahamas and Bermuda (bg "dossier").
// o: {tri: [t0, t1] the triangle Miami - Bermudas - Puerto Rico draws itself, then fills dark}
function bermudaMap(t, o = {}) {
  const B = [-86, -60, 14, 36], P = (la, lo) => flGeo(la, lo, B), pt = (a) => a.map(([la, lo]) => P(la, lo)).map(([px, py], i) => `${i ? 'L' : 'M'}${n(px)},${n(py)}`).join(' ');
  const land = '#d6c494', edge = '#7a6a4e', ink = '#3a2f25';
  let s = `<rect x="110" y="380" width="860" height="1060" rx="10" fill="#a9c0c4" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="${pt([[36, -86], [36, -75.5], [35, -76.5], [34, -77.8], [33, -79.3], [32, -80.8], [30.5, -81.4], [29, -80.9], [27.5, -80.3], [26, -80.1], [25.2, -80.4], [25.3, -81.1], [26.5, -82.0], [28, -82.7], [29.8, -83.6], [30.0, -84.3], [30.2, -86]])} Z" fill="${land}" stroke="${edge}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="${pt([[21.9, -86], [22.9, -84.0], [23.1, -82.0], [23.2, -80.5], [22.5, -78.5], [21.5, -76.5], [20.5, -74.2], [19.9, -75.5], [19.9, -77.5], [20.8, -78.5], [21.6, -80.5], [22.0, -82.5], [21.6, -84.5], [21.4, -86]])} Z" fill="${land}" stroke="${edge}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="${pt([[19.9, -73.4], [19.7, -70.0], [19.0, -68.4], [18.3, -68.6], [18.2, -71.0], [18.0, -72.8], [18.4, -74.4], [19.3, -72.8]])} Z" fill="${land}" stroke="${edge}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="${pt([[18.5, -67.2], [18.45, -65.7], [18.0, -65.8], [17.95, -67.2]])} Z" fill="${land}" stroke="${edge}" stroke-width="4" stroke-linejoin="round"/>`;
  for (const [la, lo] of [[26.6, -78.4], [26.3, -77.2], [24.5, -78.0], [25.05, -77.4], [24.2, -76.4], [23.4, -75.4], [22.4, -73.9], [21.2, -71.6]]) { const [px, py] = P(la, lo); s += `<ellipse cx="${n(px)}" cy="${n(py)}" rx="12" ry="7" fill="${land}" stroke="${edge}" stroke-width="3"/>`; }
  const M = P(25.77, -80.19), Bm = P(32.3, -64.8), Pr = P(18.45, -66.1);
  s += `<ellipse cx="${n(Bm[0])}" cy="${n(Bm[1])}" rx="10" ry="6" fill="${land}" stroke="${edge}" stroke-width="3"/>`;
  if (o.tri) {
    const u = clamp((t - o.tri[0]) / Math.max(0.05, o.tri[1] - o.tri[0])), V = [M, Bm, Pr, M];
    const L = [0, 1, 2].map((i) => Math.hypot(V[i + 1][0] - V[i][0], V[i + 1][1] - V[i][1])), tot = L[0] + L[1] + L[2];
    let left = u * tot, d = `M${n(M[0])},${n(M[1])}`;
    for (let i = 0; i < 3 && left > 0; i++) { const f = Math.min(1, left / L[i]); d += ` L${n(V[i][0] + (V[i + 1][0] - V[i][0]) * f)},${n(V[i][1] + (V[i + 1][1] - V[i][1]) * f)}`; left -= L[i]; }
    const fill = clamp((t - o.tri[1]) / 0.6);
    if (fill > 0) s += `<path d="M${n(M[0])},${n(M[1])} L${n(Bm[0])},${n(Bm[1])} L${n(Pr[0])},${n(Pr[1])} Z" fill="#1c1c2a" opacity="${n(0.35 * fill)}"/>`;
    s += `<path d="${d}" fill="none" stroke="#1c1c1e" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  for (const [nm, p, dx, dy, an] of [['MIAMI', M, -20, 40, 'end'], ['BERMUDAS', Bm, 0, -30, 'middle'], ['PUERTO RICO', Pr, 0, 52, 'middle']]) s += `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="11" fill="${ink}"/><text x="${n(p[0] + dx)}" y="${n(p[1] + dy)}" text-anchor="${an}" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="32" fill="${ink}">${nm}</text>`;
  return s;
}
// sonarScreen(x, y, sc, t, o) 1990s side-scan sonar monitor: green-on-black sea-floor trace, a sweep bar, and o.hits plane-shaped
// echoes that light up one by one from o.t0 (0.35 s apart). (x, y) = centre, ~700x560*sc. o: {t0, hits (5), label, depth}
function sonarScreen(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const t0 = o.t0 === undefined ? 0 : o.t0, hits = o.hits || 5, gC = '#7dffb0';
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-350" y="-290" width="700" height="580" rx="40" fill="#2b2f36" stroke="${INK}" stroke-width="10"/><rect x="-310" y="-250" width="620" height="440" rx="24" fill="#041a10" stroke="${INK}" stroke-width="6"/>`;
  s += glowRings(0, -30, 330, gC, 2, 0.04);
  let d = 'M-300,80';
  for (let i = 0; i <= 60; i++) { const xx = -300 + i * 10; d += ` L${xx},${n(80 + 14 * Math.sin(i * 0.5 + 1.3) + 8 * Math.sin(i * 1.7))}`; }
  s += `<path d="${d}" fill="none" stroke="${gC}" stroke-width="5" opacity="0.8"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${n(-300 + rng(i * 3.3) * 600)}" cy="${n(100 + rng(i * 1.7) * 80)}" r="3" fill="${gC}" opacity="0.35"/>`;
  for (let k = 0; k < hits; k++) {
    const tk = t0 + k * 0.35; if (t < tk) continue;
    const a = clamp((t - tk) / 0.25), hx = -230 + k * 115 + (k % 2) * 14, hy = 40 - (k % 3) * 22;
    s += `<g transform="translate(${hx} ${hy}) scale(${n(0.6 + 0.4 * a)})" opacity="${n(a)}">` + glowRings(0, 0, 50, gC, 2, 0.12) +
      `<path d="M-40,0 L40,0 M-6,-30 L-6,30 M-36,-10 L-36,10" stroke="${gC}" stroke-width="9" stroke-linecap="round"/></g>`;
  }
  const sw = ((t * 0.5) % 1) * 600 - 300;
  s += `<rect x="${n(sw)}" y="-250" width="6" height="440" fill="${gC}" opacity="0.35"/>`;
  s += `<text x="-290" y="-210" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="${gC}">${o.label || 'SONAR · 1991'}</text>`;
  s += `<text x="290" y="-210" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="30" fill="${gC}">${o.depth || '-180 M'}</text>`;
  for (const kx of [-220, -120, 200]) s += `<circle cx="${kx}" cy="240" r="18" fill="#1c1f24" stroke="${INK}" stroke-width="5"/>`;
  return s + `</g>`;
}
// serialCard(x, y, sc, ang, o) typed comparison sheet: two columns of five serial numbers ('VUELO 19' vs 'HALLAZGO 1991', digits as
// grey bars) and a verdict row. o.red: 1 = a big red ≠ between the columns (the twist: wrap it in redClue). (x, y) = centre, ~660x780*sc
function serialCard(x, y, sc = 1, ang = 3, o = {}) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(ang)}) scale(${n(sc)})">`;
  s += `<rect x="-330" y="-390" width="660" height="780" fill="#efe4c8" stroke="${INK}" stroke-width="8"/><rect x="-330" y="-390" width="660" height="780" fill="#c9b48a" opacity="0.18"/>`;
  s += `<text x="0" y="-320" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="40" fill="#2a2420">N.º DE SERIE</text><path d="M-280,-296 L280,-296" stroke="#2a2420" stroke-width="4"/>`;
  s += `<text x="-160" y="-240" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="32" fill="#2a2420">VUELO 19</text><text x="160" y="-240" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="32" fill="#2a2420">HALLAZGO 1991</text>`;
  for (let i = 0; i < 5; i++) for (const cx of [-160, 160]) {
    const yy = -170 + i * 82; let bx = cx - 110;
    for (let j = 0; j < 5; j++) { const w = 28 + ((i * 7 + j * 3 + (cx > 0 ? 5 : 0)) % 4) * 4; s += `<rect x="${bx}" y="${yy - 26}" width="${w}" height="34" rx="4" fill="#5a5048" opacity="0.8"/>`; bx += w + 12; }
  }
  s += `<path d="M0,-200 L0,240" stroke="#2a2420" stroke-width="3" stroke-dasharray="10 8"/>`;
  if (o.red) s += `<g transform="translate(0 40)"><circle r="90" fill="#efe4c8" stroke="#d7263d" stroke-width="10"/><path d="M-50,-22 L50,-22 M-50,22 L50,22 M30,-62 L-30,62" stroke="#d7263d" stroke-width="18" stroke-linecap="round"/></g>`;
  return s + `</g>`;
}
// ---- 2026-12-06 evening (cats land on their feet) ----
// catChar(x,y,sc,t,o) cartoon tabby cat, (x,y) = feet, faces right, ~560*sc wide (nose ~x+265*sc), head top ~y-330*sc.
// o: {col, mood:'happy'|'smug'|'scared'|'surprised'|'calm', flip, rot (whole cat, deg, around body centre y-130*sc),
//     rotF / rotB (deg, front half = head + front legs / back half = hind legs + tail: the mid-air twist), spread 0..1
//     (legs out like a parachute), walk 0..1, kitten 1 (big head), stripes 0|1, sit 1 (sitting on haunches)}
function catChar(x, y, sc = 1, t = 0, o = {}) {
  if (sc <= 0.01) return '';
  const col = o.col || '#f2a03d', dk = mixHex(col, '#000000', 0.32), belly = '#fff3dc', mood = o.mood || 'happy';
  const rotF = o.rotF || 0, rotB = o.rotB || 0, sp = o.spread || 0, wk = o.walk || 0, kit = o.kitten ? 1 : 0, sit = o.sit ? 1 : 0;
  const leg = (hx, hy, ang, len) => { const ex = hx + Math.sin(ang) * len, ey = hy + Math.cos(ang) * len;
    return `<line x1="${n(hx)}" y1="${n(hy)}" x2="${n(ex)}" y2="${n(ey)}" stroke="${INK}" stroke-width="46" stroke-linecap="round"/><line x1="${n(hx)}" y1="${n(hy)}" x2="${n(ex)}" y2="${n(ey)}" stroke="${col}" stroke-width="31" stroke-linecap="round"/><ellipse cx="${n(ex + Math.sin(ang) * 6)}" cy="${n(ey + 4)}" rx="22" ry="14" fill="${belly}" stroke="${INK}" stroke-width="5"/>`; };
  const sw = (ph) => wk * Math.sin(t * 10 + ph) * 0.45;
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n((o.flip ? -1 : 1) * sc)} ${n(sc)})"><g transform="rotate(${n(o.rot || 0)} 0 -130)">`;
  // back half
  s += `<g transform="rotate(${n(rotB)} 0 -130)">`;
  const ts = Math.sin(t * 2.4) * 30;
  const tail = `M-140,-150 C-240,-160 ${n(-260 + ts * 0.3)},-280 ${n(-205 + ts)},-340`;
  s += `<path d="${tail}" fill="none" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="${col}" stroke-width="28" stroke-linecap="round"/>`;
  if (sit) s += celShape({ cx: -70, cy: -90, rx: 105, ry: 90 }, col, { sw: 8 }) + leg(-40, -40, 1.4, 70);
  else { s += leg(-120, -110, -sp * 1.25 + sw(0), 100) + leg(-70, -110, -sp * 0.95 + sw(3.1), 100); }
  s += celShape({ cx: -55, cy: -140, rx: 115, ry: 78 }, col, { sw: 8 });
  if (o.stripes !== 0) for (const sx of [-110, -70, -30]) s += `<path d="M${sx},-212 q10,30 -4,52" fill="none" stroke="${dk}" stroke-width="12" stroke-linecap="round"/>`;
  s += `</g>`;
  // front half
  s += `<g transform="rotate(${n(rotF)} 0 -130)">`;
  const fy = sit ? -150 : -110;
  s += leg(70, fy, sp * 0.95 + sw(1.6) - sit * 0.1, sit ? 150 : 100) + leg(115, fy, sp * 1.25 + sw(4.7) + sit * 0.05, sit ? 150 : 100);
  s += celShape({ cx: 55, cy: sit ? -175 : -140, rx: 115, ry: sit ? 95 : 80 }, col, { sw: 8 });
  s += `<ellipse cx="80" cy="${sit ? -130 : -105}" rx="62" ry="34" fill="${belly}"/>`;
  if (o.stripes !== 0) for (const sx of [10, 50]) s += `<path d="M${sx},${sit ? -262 : -214} q10,30 -4,52" fill="none" stroke="${dk}" stroke-width="12" stroke-linecap="round"/>`;
  const hs = 1 + kit * 0.3, hx = 175, hy = sit ? -300 : -240;
  s += `<g transform="translate(${hx} ${hy}) scale(${hs})">`;
  for (const [a, b, c] of [[[-62, -40], [-52, -125], [-5, -70]], [[10, -72], [62, -122], [68, -30]]]) {
    s += `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]} Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
    s += `<path d="M${n(a[0] * 0.7 + b[0] * 0.3)},${n(a[1] * 0.7 + b[1] * 0.3 + 8)} L${b[0] * 0.92},${b[1] * 0.85} L${n(c[0] * 0.7 + b[0] * 0.3)},${n(c[1] * 0.7 + b[1] * 0.3 + 6)} Z" fill="#f7a9b8"/>`;
  }
  s += celShape({ cx: 0, cy: 0, r: 88 }, col, { sw: 8 });
  if (o.stripes !== 0) s += `<path d="M-14,-86 l4,26 M6,-87 l0,24 M26,-84 l-4,24" stroke="${dk}" stroke-width="9" stroke-linecap="round"/>`;
  s += `<ellipse cx="22" cy="34" rx="46" ry="30" fill="${belly}"/>`;
  const blink = (t % 3.7) < 0.12;
  for (const ex of [-22, 42]) {
    if (mood === 'scared' || mood === 'surprised') s += `<circle cx="${ex}" cy="-14" r="22" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${ex + 3}" cy="-14" r="7" fill="${INK}"/>`;
    else if (mood === 'smug' || mood === 'calm') s += `<path d="M${ex - 18},-16 Q${ex},-4 ${ex + 18},-16" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` + (mood === 'smug' ? `<path d="M${ex - 18},-30 L${ex + 18},-26" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` : '');
    else if (blink) s += `<path d="M${ex - 16},-12 L${ex + 16},-12" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    else s += `<ellipse cx="${ex}" cy="-14" rx="17" ry="22" fill="#8bd35a" stroke="${INK}" stroke-width="5"/><ellipse cx="${ex + 2}" cy="-13" rx="6" ry="16" fill="${INK}"/><circle cx="${ex + 6}" cy="-22" r="5" fill="#fff"/>`;
  }
  s += `<path d="M12,14 L32,14 L22,28 Z" fill="#ff7fa0" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  if (mood === 'scared' || mood === 'surprised') s += `<ellipse cx="22" cy="50" rx="12" ry="15" fill="#7a2030" stroke="${INK}" stroke-width="4"/>`;
  else s += `<path d="M22,28 q-10,16 -22,6 M22,28 q10,16 22,6" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  for (const [dy, dd] of [[22, -8], [36, 6]]) s += `<path d="M58,${dy} l64,${dd}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M-14,${dy} l-62,${dd}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  s += `</g></g></g></g>`;
  return s;
}
// catFilm(x,y,sc,t,p) 1894-style film strip with 5 frames of a falling cat flipping upright (frame i shows once p passes i/5),
// (x,y) = centre, ~980*sc wide x 270*sc tall
function catFilm(x, y, sc = 1, t = 0, p = 1) {
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${n(sc)})">`;
  s += `<rect x="-490" y="-135" width="980" height="270" rx="10" fill="#2a2420" stroke="${INK}" stroke-width="8"/>`;
  for (let i = 0; i < 20; i++) s += `<rect x="${-478 + i * 49}" y="-124" width="26" height="16" rx="4" fill="#f4ecd8"/><rect x="${-478 + i * 49}" y="108" width="26" height="16" rx="4" fill="#f4ecd8"/>`;
  for (let i = 0; i < 5; i++) {
    const fx = -392 + i * 196, on = p * 5 > i, u = i / 4;
    s += `<rect x="${fx - 88}" y="-96" width="176" height="192" fill="${on ? '#efe3c4' : '#3a332c'}" stroke="${INK}" stroke-width="5"/>`;
    if (on) s += `<g opacity="0.92">` + catChar(fx - 5, 30 + 40 * u, 0.27, t, { rotF: 180 * Math.max(0, 1 - u * 1.8), rotB: 180 * Math.max(0, 1 - u * 1.25), mood: i < 4 ? 'surprised' : 'smug', stripes: 0 }) + `</g>`;
  }
  return s + `</g>`;
}
// twistArrow(x,y,r,t,col,dir) curved rotation arrow around (x,y), animated sweep (dir 1 = clockwise)
function twistArrow(x, y, r, t = 0, col = '#ffd23f', dir = 1) {
  const a0 = (t * 160 * dir) % 360, a1 = a0 + 250 * dir, R = (a) => [x + Math.cos(a * D2R) * r, y + Math.sin(a * D2R) * r];
  const [sx, sy] = R(a0), [ex, ey] = R(a1), [hx, hy] = R(a1 + 18 * dir), [bx1, by1] = [x + Math.cos(a1 * D2R) * (r - 34), y + Math.sin(a1 * D2R) * (r - 34)], [bx2, by2] = [x + Math.cos(a1 * D2R) * (r + 34), y + Math.sin(a1 * D2R) * (r + 34)];
  return `<path d="M${n(sx)},${n(sy)} A${r},${r} 0 1 ${dir > 0 ? 1 : 0} ${n(ex)},${n(ey)}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${n(sx)},${n(sy)} A${r},${r} 0 1 ${dir > 0 ? 1 : 0} ${n(ex)},${n(ey)}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"/><path d="M${n(bx1)},${n(by1)} L${n(hx)},${n(hy)} L${n(bx2)},${n(by2)} Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
}
