/* Snack brand simulator, part 2 of 4: flat drawings. Packs, little faces and the artwork that wraps the 3D packs. */
(function (root) {
'use strict';
const { HEX, FLAVS, SHAPES, seen, inkOn, mix, clamp } = root.SnackRules;
const FONT = '"Plus Jakarta Sans",Arial,sans-serif', INK = '#111';
const SKIN = ['#f2c79f', '#d99a6c', '#b5764a', '#8d5633', '#6b3f25'], WEAR = ['#38bdf8', '#fb7185', '#fde047', '#a3e635', '#c4b5fd', '#fdba74', '#5eead4', '#f9a8d4', '#ffffff'];
function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function box(c, x, y, w, h, r, fill, lw) { rr(c, x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); } }
function dot(c, x, y, r, fill, lw) { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); } }
function poly(c, pts, fill, lw) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke(); } }
function text(c, s, x, y, size, fill, align, weight) { c.font = `${weight || 800} ${size}px ${FONT}`; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillStyle = fill || INK; c.fillText(s, x, y); }
function starPath(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.46 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }

/* One pack on a 60 x 80 grid, feet at (0,0), centred. */
function outline(c, sh) {
  c.beginPath();
  if (sh === 'bag') { c.moveTo(-27, -78); for (let i = 0; i < 9; i++) { c.lineTo(-24 + i * 6, i % 2 ? -78 : -80); } c.lineTo(27, -78); c.quadraticCurveTo(23, -40, 27, -2); for (let i = 8; i >= 0; i--) c.lineTo(-24 + i * 6, i % 2 ? -2 : 0); c.lineTo(-27, -2); c.quadraticCurveTo(-23, -40, -27, -78); }
  else if (sh === 'pouch') { c.moveTo(-23, -80); c.lineTo(23, -80); c.lineTo(28, -8); c.quadraticCurveTo(0, 5, -28, -8); }
  else if (sh === 'can') { c.moveTo(-21, -74); c.quadraticCurveTo(0, -82, 21, -74); c.lineTo(21, -4); c.quadraticCurveTo(0, 4, -21, -4); }
  else { c.moveTo(-25, -76); c.lineTo(25, -76); c.lineTo(25, 0); c.lineTo(-25, 0); }
  c.closePath();
}
function chip(c, x, y, r, a) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.ellipse(0, 0, r, r * 0.72, 0, 0, 7); c.fillStyle = '#fbbf24'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(-r * 0.1, r * 0.2, r * 0.62, 3.6, 5.6); c.strokeStyle = '#b45309'; c.lineWidth = 1.3; c.stroke(); c.restore(); }
function pic(c, id, y, k, ink, body) {
  c.save(); c.translate(0, y); c.scale(k, k);
  if (id === 'food') { chip(c, -9, 3, 9, -0.5); chip(c, 9, 4, 9, 0.6); chip(c, 0, -3, 10, 0.1); }
  else if (id === 'face') { box(c, -13, -11, 26, 22, 10, '#fff', 2); dot(c, -5, -2, 2.4, INK); dot(c, 5, -2, 2.4, INK); c.beginPath(); c.arc(0, 1, 5, 0.2, 2.9); c.closePath(); c.fillStyle = '#e11d48'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(-8, -10); c.lineTo(-11, -17); c.lineTo(-3, -11); c.moveTo(8, -10); c.lineTo(11, -17); c.lineTo(3, -11); c.fillStyle = '#fff'; c.fill(); c.stroke(); }
  else if (id === 'window') { c.beginPath(); c.ellipse(0, 0, 15, 11, 0, 0, 7); c.fillStyle = '#fff7e0'; c.fill(); c.save(); c.clip(); chip(c, -8, 4, 8, -0.4); chip(c, 7, 5, 8, 0.7); chip(c, 0, -3, 8, 0); c.restore(); c.beginPath(); c.ellipse(0, 0, 15, 11, 0, 0, 7); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(-3, -1, 9, 3.6, 4.5); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); }
  c.restore();
}
function rawPack(c, d, flat) {
  const body = seen(d), ink = inkOn(body), sh = d.shape || 'bag', tw = sh === 'can' ? 34 : sh === 'pouch' ? 38 : 40;
  c.save(); if (flat) { c.fillStyle = body; c.fillRect(-31, -82, 62, 86); } else { outline(c, sh); c.fillStyle = body; c.fill(); outline(c, sh); c.clip(); }
  if (d.pic === 'pattern') { c.fillStyle = mix(body, ink === '#ffffff' ? '#ffffff' : '#000000', 0.2); for (let i = -4; i < 6; i++) { c.beginPath(); c.moveTo(-34, i * 18 - 40); c.lineTo(34, i * 18 - 62); c.lineTo(34, i * 18 - 53); c.lineTo(-34, i * 18 - 31); c.fill(); } }
  if (d.fin === 'kraft') { c.fillStyle = 'rgba(80,50,20,.22)'; for (let i = 0; i < 26; i++) c.fillRect(-28 + i * 23 % 56, -78 + i * 31 % 76, 3, 1); }
  if (d.fin === 'foil' && !flat) { const g = c.createLinearGradient(-28, -80, 28, 0); [[0, 0.55], [0.25, 0], [0.42, 0.65], [0.6, 0.05], [0.8, 0.5], [1, 0]].forEach(s => g.addColorStop(s[0], `rgba(255,255,255,${s[1]})`)); c.fillStyle = g; c.fillRect(-30, -82, 60, 86); }
  if (sh === 'can' && !flat) { const g = c.createLinearGradient(-21, 0, 21, 0); g.addColorStop(0, 'rgba(0,0,0,.22)'); g.addColorStop(0.35, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); c.fillStyle = g; c.fillRect(-30, -82, 60, 86); c.fillStyle = '#fff'; c.fillRect(-30, -84, 60, 14); c.fillStyle = INK; c.fillRect(-30, -71, 60, 2); }
  if (sh === 'box' && !flat) { c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(17, -80, 10, 84); }
  if (sh === 'bag') { c.fillStyle = 'rgba(0,0,0,.13)'; c.fillRect(-30, -80, 60, 7); c.fillRect(-30, -7, 60, 8); }
  if (sh === 'pouch') { c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(-30, -80, 60, 5); c.beginPath(); c.moveTo(-30, -14); c.quadraticCurveTo(0, 0, 30, -14); c.lineTo(30, 6); c.lineTo(-30, 6); c.fill(); }
  // name: big ones split over two lines and push the picture down
  const n = (d.name || '').toUpperCase(), top = sh === 'can' ? -64 : -68, fit = (s, mx) => { c.font = `800 10px ${FONT}`; return Math.min(mx, tw / c.measureText(s).width * 10); };
  let py;
  if (d.size === 2 && n.length > 3) { const h = Math.ceil(n.length / 2), a = n.slice(0, h), b = n.slice(h), f = Math.min(fit(a, 27), fit(b, 27)); text(c, a, sh === 'box' && !flat ? -4 : 0, top + f * 0.55, f, ink); text(c, b, sh === 'box' && !flat ? -4 : 0, top + f * 1.45, f, ink); py = -15; }
  else { const f = fit(n, d.size === 0 ? 6.2 : d.size === 1 ? 13 : 24); text(c, n, sh === 'box' && !flat ? -4 : 0, top + 7, f, ink); py = d.size === 2 ? -22 : -28; }
  if (d.pic !== 'pattern') pic(c, d.pic, py, d.size === 2 ? 0.86 : 1.25, ink, body);
  if (d.fin === 'gloss' && !flat) { c.fillStyle = 'rgba(255,255,255,.42)'; c.beginPath(); c.moveTo(-23, -74); c.lineTo(-15, -74); c.lineTo(-19, -8); c.lineTo(-24, -8); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(17, -70, 3, 30); }
  if (d.fest) { c.fillStyle = '#7f1d1d'; c.fillRect(-30, -13, 60, 9); for (let i = -2; i < 3; i++) dot(c, i * 11, -8.5, 2.2, '#fde047'); }
  if (d.flav && d.pic !== 'pattern') { const f = FLAVS.find(x => x.id === d.flav); if (f) { c.save(); c.translate(sh === 'can' ? 11 : 16, d.size === 2 ? -9 : -14); c.rotate(-0.2); dot(c, 0, 0, 6.6, f.hex, 1.4); text(c, { salt: 'SALT', spice: 'HOT', cheese: 'CHZ', lime: 'LIME' }[d.flav], 0, 0.4, d.flav === 'spice' ? 4.4 : 3.9, INK); c.restore(); } }
  c.restore(); if (flat) return; outline(c, sh); c.lineWidth = 2.6; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke();
}
// packs are drawn once, then stamped
const sprites = new Map();
function pack(c, d, x, y, k, sx, sy) {
  const res = c.getTransform().a * k, q = Math.max(1, Math.ceil(res * 2) / 2), key = [d.shape, d.col, d.name, d.size, d.pic, d.fin, d.fest ? 1 : 0, d.flav, q].join();
  let s = sprites.get(key); if (!s) { if (sprites.size > 90) sprites.clear(); s = document.createElement('canvas'); s.width = 66 * q; s.height = 90 * q; const z = s.getContext('2d'); z.scale(q, q); z.translate(33, 84); rawPack(z, d); sprites.set(key, s); }
  const w = 66 * k * (sx || 1), h = 90 * k * (sy || 1); c.drawImage(s, x - w / 2, y - h * 84 / 90, w, h);
}

function keeper(c, i, mood, t, still) {
  const y = still ? 0 : Math.sin(t * 2.2 + i) * 0.8; c.save(); c.translate(0, y);
  box(c, -13, 4, 26, 30, 9, ['#fff', '#f33fab', '#38bdf8', '#92400e'][i], 2); if (i === 3) box(c, -8, 12, 16, 22, 3, '#fde68a', 1.6);
  dot(c, 0, -4, 10.5, SKIN[(i * 2 + 1) % 5], 2);
  if (i === 0) { c.fillStyle = '#e5e7eb'; c.beginPath(); c.arc(0, -5, 10.5, Math.PI * 1.02, -0.06); c.quadraticCurveTo(0, -12, -10, -5); c.fill(); c.stroke(); box(c, -6.5, 0.5, 13, 3.4, 1.7, '#e5e7eb', 1.4); }
  if (i === 1) { c.lineWidth = 2.6; c.strokeStyle = INK; c.beginPath(); c.arc(0, -4, 12.4, 3.3, 6.1); c.stroke(); box(c, -14.5, -6, 5, 9, 2, '#a3e635', 1.6); box(c, 9.5, -6, 5, 9, 2, '#a3e635', 1.6); }
  if (i === 2) { c.fillStyle = '#1c1917'; c.beginPath(); c.arc(0, -5, 10.5, Math.PI, 0); c.quadraticCurveTo(4, -10, -10, -5); c.fill(); dot(c, 0, -15, 4.4, '#1c1917', 1.6); }
  if (i === 3) { c.fillStyle = '#7c2d12'; c.beginPath(); c.ellipse(0, -13, 13, 4.6, -0.12, 0, 7); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.lineWidth = 1.6; c.beginPath(); c.arc(-3.6, -3, 3, 0, 7); c.moveTo(6.6, -3); c.arc(3.6, -3, 3, 0, 7); c.stroke(); }
  dot(c, -3.6, -3, 1.4, INK); dot(c, 3.6, -3, 1.4, INK); c.lineWidth = 1.8; c.strokeStyle = INK; c.beginPath(); if (mood < 0) { c.arc(0, 5.6, 3.2, 3.7, 5.7); c.moveTo(-7, -8); c.lineTo(-2, -6); c.moveTo(7, -8); c.lineTo(2, -6); } else c.arc(0, 0.6, 3.4, 0.3, 2.8); c.stroke(); c.restore();
}
function face(cv2, k, S) {
  const c = cv2.getContext('2d'); c.scale(150 / 50, 150 / 50); c.translate(25, 25); box(c, -23.5, -23.5, 47, 47, 3, { keeper: '#fde9c8', phone: '#fbcfe8', suit: '#e0f2fe', roll: '#e2e8f0', rival: '#fecaca', rain: '#94a3b8', label: '#fef9c3', lamp: '#4c1d95', bank: '#d9f99d' }[k], 2);
  if (k === 'keeper') { c.save(); c.translate(0, 4); c.scale(1.35, 1.35); keeper(c, 0, 1, 0, true); c.restore(); } else if (k === 'suit') { c.save(); c.translate(0, 4); c.scale(1.35, 1.35); keeper(c, 2, 1, 0, true); c.restore(); box(c, 8, 4, 12, 15, 1.5, '#fff', 1.6); }
  else if (k === 'phone') { box(c, -11, -20, 22, 40, 4, '#111', 2); c.fillStyle = '#f9a8d4'; c.fillRect(-9, -16, 18, 31); pack(c, S.design, 0, 11, 0.3); dot(c, 13, -12, 6, '#fb7185', 1.8); text(c, '9k', 13, -11.6, 6.4, INK); }
  else if (k === 'roll') { box(c, -16, -10, 30, 22, 3, HEX[S.design.col], 2); c.beginPath(); c.ellipse(14, 1, 5, 11, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); dot(c, 14, 1, 2, INK); poly(c, [[-14, -20], [-6, -13], [-22, -13]], '#e11d48'); }
  else if (k === 'rival') { pack(c, { ...S.shops[0].riv[0], name: S.shops[0].riv[0].name }, -9, 18, 0.42); pack(c, S.design, 10, 18, 0.42); }
  else if (k === 'rain') { dot(c, -7, -6, 8, '#f1f5f9'); dot(c, 6, -8, 10, '#f1f5f9'); c.fillStyle = '#f1f5f9'; c.fillRect(-10, -6, 20, 8); c.strokeStyle = '#1e3a8a'; c.lineWidth = 2; for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(i * 6, 6); c.lineTo(i * 6 - 3, 14); c.stroke(); } }
  else if (k === 'label') { box(c, -15, -17, 30, 34, 2, '#fff', 2); c.fillStyle = '#94a3b8'; for (let i = 0; i < 4; i++) c.fillRect(-11, -12 + i * 6, 22 - i * 3, 2.4); box(c, -11, 9, 22, 5, 1, '#fb7185', 1.4); }
  else { dot(c, 0, -6, 13, 'rgba(253,224,71,.35)'); c.beginPath(); c.ellipse(0, -7, 4, 9, 0, 0, 7); c.fillStyle = '#fde047'; c.fill(); c.beginPath(); c.moveTo(-16, 3); c.quadraticCurveTo(0, 20, 16, 3); c.closePath(); c.fillStyle = '#f97316'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
}

// Artwork for a 3D pack: the front fills the top of the picture, and a strip of plain swatches at the bottom colours the sides, lid and base.
function skin(d, q) {
  const k = document.createElement('canvas'), z = q || 4; k.width = 64 * z; k.height = 88 * z; const c = k.getContext('2d'); c.scale(z, z); const body = seen(d);
  c.save(); c.beginPath(); c.rect(0, 0, 64, 82); c.clip(); c.translate(32, 81); c.scale(64 / 60, 1); rawPack(c, d, true); c.restore();
  [body, mix(body, '#000000', 0.28), '#f8fafc', '#cbd5e1'].forEach((h, i) => { c.fillStyle = h; c.fillRect(i * 16, 82, 16, 6); }); return k;
}
root.SnackArt = { FONT, INK, SKIN, WEAR, rr, box, dot, poly, text, starPath, outline, rawPack, pack, keeper, face, skin, clearSprites: () => sprites.clear() };
})(typeof window === 'undefined' ? globalThis : window);
