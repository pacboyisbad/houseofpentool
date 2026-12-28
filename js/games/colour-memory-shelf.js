/* Colour memory: see a pack, lose it, mix it back. Runs on /tools/colour-memory-shelf */
(function () {
  'use strict';
  var K = HOP('colour-memory-shelf', 'Colour memory'), P = window.PACKS, N = 5, still = K.still, LOOK = 4;
  /* nearest of these gives each colour a nickname [name, hue, strength, lightness] */
  var NICK = [['Post box', 2, 82, 45], ['Brick kiln', 14, 58, 40], ['Marigold', 36, 92, 52], ['Old taxi', 48, 90, 50], ['Haldi', 42, 78, 42], ['Mango peel', 28, 88, 58], ['Raw lime', 72, 70, 50], ['Curry leaf', 108, 48, 36], ['Parrot', 128, 62, 48], ['Pond', 158, 58, 38], ['Mint tin', 162, 55, 62], ['Monsoon teal', 182, 66, 36], ['Swimming pool', 190, 78, 54], ['Airmail', 208, 78, 54], ['School shirt', 214, 62, 66], ['Ink pot', 226, 72, 42], ['Night bus', 244, 58, 40], ['Jamun', 272, 52, 38], ['Lilac soap', 268, 58, 66], ['Beetroot', 318, 62, 38], ['Rani pink', 328, 84, 52], ['Bubblegum', 336, 78, 68], ['Rose syrup', 346, 76, 54], ['Terracotta', 20, 62, 54], ['Olive jar', 66, 46, 36], ['Pista', 96, 48, 64], ['Peacock', 200, 82, 38], ['Wild orchid', 292, 58, 54]];

  /* CIEDE2000, the colour difference formula used in printing. In: two Lab colours. Out: one number. */
  function dE00(p, q) {
    var R = Math.PI / 180, L1 = p[0], a1 = p[1], b1 = p[2], L2 = q[0], a2 = q[1], b2 = q[2], C7 = Math.pow((Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2, 7), G_ = 0.5 * (1 - Math.sqrt(C7 / (C7 + 6103515625))), x1 = (1 + G_) * a1, x2 = (1 + G_) * a2, C1 = Math.hypot(x1, b1), C2 = Math.hypot(x2, b2);
    function hue(b, a) { if (!a && !b) return 0; var t = Math.atan2(b, a) / R; return t < 0 ? t + 360 : t; } var h1 = hue(b1, x1), h2 = hue(b2, x2), z = C1 * C2 === 0, dh = z ? 0 : h2 - h1; if (dh > 180) dh -= 360; if (dh < -180) dh += 360;
    var dL = L2 - L1, dC = C2 - C1, dH = 2 * Math.sqrt(C1 * C2) * Math.sin(dh / 2 * R), Lm = (L1 + L2) / 2, Cm = (C1 + C2) / 2, hm = h1 + h2; if (!z) hm = Math.abs(h1 - h2) <= 180 ? hm / 2 : hm < 360 ? (hm + 360) / 2 : (hm - 360) / 2;
    var T = 1 - 0.17 * Math.cos((hm - 30) * R) + 0.24 * Math.cos(2 * hm * R) + 0.32 * Math.cos((3 * hm + 6) * R) - 0.2 * Math.cos((4 * hm - 63) * R), c7 = Math.pow(Cm, 7), l = (Lm - 50) * (Lm - 50), SL = 1 + 0.015 * l / Math.sqrt(20 + l), SC = 1 + 0.045 * Cm, SH = 1 + 0.015 * Cm * T, RT = -2 * Math.sqrt(c7 / (c7 + 6103515625)) * Math.sin(60 * Math.exp(-Math.pow((hm - 275) / 25, 2)) * R);
    return Math.sqrt(Math.pow(dL / SL, 2) + Math.pow(dC / SC, 2) + Math.pow(dH / SH, 2) + RT * dC / SC * dH / SH);
  }
  function rgb(c) { var H = c[0], s = c[1] / 100, L = c[2] / 100; function f(n) { var k = (n + H / 30) % 12, a = s * Math.min(L, 1 - L); return Math.round(255 * (L - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); } return [f(0), f(8), f(4)]; }
  function lab(c) { var v = rgb(c).map(function (n) { n /= 255; return n <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4); }), r = v[0], g = v[1], b = v[2]; function f(t) { return t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116; } var x = f((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047), y = f(0.2126729 * r + 0.7151522 * g + 0.072175 * b), z = f((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; }
  function css(c) { return 'rgb(' + rgb(c).join() + ')'; }
  function ink(c) { return lab(c)[0] > 58 ? '#000' : '#fff'; }
  function nick(c) { var b = null, d = 1e9; NICK.forEach(function (n) { var e = dE00(lab(c), lab([n[1], n[2], n[3]])); if (e < d) { d = e; b = n[0]; } }); return b; }
  function word(c) { var n = c[1] < 14 ? 'grey' : ['red', 'orange', 'yellow', 'lime', 'green', 'mint', 'teal', 'sky blue', 'blue', 'purple', 'pink', 'rose'][Math.round(c[0] / 30) % 12]; return (c[2] < 38 ? 'dark ' : c[2] > 68 ? 'pale ' : '') + n; }
  function points(d) { return Math.round(100 * Math.exp(-Math.pow(d / 26, 1.25))); }

  K.box.innerHTML = '<canvas class="full" role="img" aria-label="A pack on a stand"></canvas><div class="cg-h"><span data-l></span><span data-d aria-hidden="true"></span><span data-r></span>' + K.muteBtn() + '</div><div class="cg-b" data-b></div>';
  var cv = K.$('canvas'), S = K.canvas(cv), x = S.x, G = { st: 'idle', t: 0, u: 0 }, body = K.$('[data-b]');

  /* ---------- the day ---------- */
  var now = new Date(), day = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate(), dayText = now.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'][now.getMonth()];
  function dayNo(d) { return Math.round(Date.UTC(Math.floor(d / 10000), Math.floor(d / 100) % 100 - 1, d % 100) / 864e5); }
  function streak() { var s = K.get('streak', { d: 0, n: 0 }); return s.d && dayNo(day) - dayNo(s.d) <= 1 ? s.n : 0; }
  /* one colour from each fifth of the wheel, so a round never repeats a shade */
  function pick(r) { var o = Math.floor(r() * 72); return K.shuffle([0, 1, 2, 3, 4], r).map(function (k) { return [Math.round(o + k * 72 + r() * 40) % 360, Math.round(42 + r() * 52), Math.round(32 + r() * 38)]; }); }

  /* ---------- drawing ---------- */
  function pack(X, Y, s, c, o) { o = o || {}; x.save(); x.translate(X, Y); x.scale(s, s); P.draw(x, { shape: o.shape || G.sh[G.i], c: o.c || css(c), c2: '#fff', cap: '#fff', capd: true, name: o.name === undefined ? G.nm[G.i] : o.name, flat: true, ink: o.ink || ink(c), shade: o.shade }); x.restore(); }
  function plinth(X, Y, w, dim) { x.lineWidth = 3; x.strokeStyle = '#000'; x.fillStyle = dim ? '#4d4a63' : '#d9d6e0'; x.beginPath(); x.moveTo(X - w, Y); x.lineTo(X - w, S.h + 5); x.lineTo(X + w, S.h + 5); x.lineTo(X + w, Y); x.fill(); x.stroke(); x.beginPath(); x.ellipse(X, Y, w, w * 0.16, 0, 0, 7); x.fillStyle = dim ? '#6b678a' : '#fff'; x.fill(); x.stroke(); }
  /* one fold of the curtain, painted once and repeated */
  var pleat = K.off(48, 4); (function () { var q = pleat.getContext('2d'), g = q.createLinearGradient(0, 0, 48, 0); g.addColorStop(0, '#5a1030'); g.addColorStop(0.45, '#d3246c'); g.addColorStop(1, '#6d1338'); q.fillStyle = g; q.fillRect(0, 0, 48, 4); })();
  function curtain(open) { var W = S.w, i, n = 7, w = W * 0.5 * (1 - open) / n; if (w < 0.6) return; [0, 1].forEach(function (sd) { for (i = 0; i < n; i++) { var X = sd ? W - w * (i + 1) : w * i; x.drawImage(pleat, X, 0, w + 1, S.h); } x.fillStyle = '#000'; var E = sd ? W - w * n : w * n; x.fillRect(E - 1.5, 0, 3, S.h); }); }
  function size() { var ph = S.w < 640; return { ph: ph, s: Math.min(S.w * 0.0066, S.h * (G.st === 'mix' ? (ph ? 0.0022 : 0.0034) : 0.0036), 3), x: G.st === 'mix' && !ph ? S.w * 0.27 : G.st === 'idle' && !ph ? S.w * 0.31 : S.w / 2, y: G.st === 'mix' ? (ph ? S.h * 0.435 : S.h * 0.86) : S.h * (ph ? 0.68 : 0.8) }; }
  function draw(dt) {
    if (!S.w) return; G.t += dt; var W = S.w, H = S.h, z = size(), i, g; x.clearRect(0, 0, W, H); if (!G.pos) G.pos = { x: z.x, y: z.y, s: z.s }; var e = still ? 1 : Math.min(1, dt * 9); G.pos.x += (z.x - G.pos.x) * e; G.pos.y += (z.y - G.pos.y) * e; G.pos.s += (z.s - G.pos.s) * e; var p = G.pos;
    if (G.st === 'show') { reveal(dt, z); K.drawBits(S, dt); return; }
    if (G.st === 'mix') { x.fillStyle = '#8f8f94'; x.fillRect(0, 0, W, H); g = x.createRadialGradient(p.x, p.y - 60 * p.s, 10, p.x, p.y - 60 * p.s, H * 0.7); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(1, 'rgba(0,0,0,.12)'); x.fillStyle = g; x.fillRect(0, 0, W, H); plinth(p.x, p.y, 72 * p.s, false); pack(p.x, p.y + 1, p.s, G.v); return; }
    /* theatre: dark room, one beam of light */
    g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b1230'); g.addColorStop(1, '#38255e'); x.fillStyle = g; x.fillRect(0, 0, W, H); var lit = G.st === 'gone' ? K.clamp(1 - G.u * 1.2, 0, 1) : 1;
    x.globalAlpha = 0.9 * lit; g = x.createLinearGradient(0, 0, 0, p.y); g.addColorStop(0, 'rgba(255,250,225,.62)'); g.addColorStop(1, 'rgba(255,250,225,.16)'); x.fillStyle = g; P.poly(x, [p.x - 26, 0, p.x + 26, 0, p.x + 92 * p.s, p.y, p.x - 92 * p.s, p.y]); x.fill(); x.globalAlpha = 1; plinth(p.x, p.y, 72 * p.s, lit < 0.5);
    if (G.st === 'idle') { /* five packs parade under the lamp, changing colour as they go */ var q = still ? 0 : G.t * 0.35, n = Math.floor(q) % 5, f = q % 1, sh = ['pouch', 'jar', 'box', 'can', 'tube'], hs = [[338, 88, 58], [48, 95, 55], [200, 85, 48], [120, 55, 44], [268, 60, 60]], off = still ? 0 : (f < 0.14 ? (1 - K.ease(f / 0.14)) * W * 0.8 : f > 0.88 ? -K.ease((f - 0.88) / 0.12) * W * 0.8 : 0); pack(p.x + off, p.y + 1, p.s, hs[n], { shape: sh[n], name: 'ZUBBO' }); curtain(0.8); return; }
    var t = G.t2 = (G.t2 || 0) + dt;
    if (G.st === 'look') {
      var o = still ? 1 : K.ease(t / 0.6), left = Math.max(0, LOOK - Math.max(0, t - 0.6)), c = G.tg[G.i]; pack(p.x, p.y + 1 - (still ? 0 : Math.sin(Math.min(1, t * 1.6) * 3.14) * 14), p.s, c); curtain(0.84 * o);
      if (!G.calm && t > 0.5) { var r = z.ph ? 27 : 36, X = W - r - 18, Y = (z.ph ? 58 : 66) + r + 8; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#000'; x.stroke(); x.beginPath(); x.moveTo(X, Y); x.arc(X, Y, r - 5, -1.571, -1.571 + 6.283 * left / LOOK); x.closePath(); x.fillStyle = '#f33fab'; x.fill(); txt(String(Math.ceil(left)), X, Y + 1, r, '#000'); if (Math.ceil(left) !== G.tk) { G.tk = Math.ceil(left); if (left > 0) K.snd.tick(); } if (left <= 0) drain(); }
    } else { /* gone: the colour runs out of the pack like paint */
      G.u += dt / (still ? 0.05 : 0.95); var u = K.ease(G.u); pack(p.x, p.y + 1, p.s, G.tg[G.i], { c: '#e9e7ee', ink: '#8a8794' }); x.save(); x.beginPath(); var yy = p.y - 145 * p.s + u * 152 * p.s; x.moveTo(p.x - 60 * p.s, p.y + 10); for (i = 0; i <= 12; i++) x.lineTo(p.x - 60 * p.s + i * 10 * p.s, yy + Math.sin(i * 1.3 + G.u * 9) * 7 * p.s * (1 - u) + (i % 3 ? 0 : 8 * p.s * u)); x.lineTo(p.x + 60 * p.s, p.y + 10); x.clip(); pack(p.x, p.y + 1, p.s, G.tg[G.i]); x.restore(); if (G.u > 0.6) { x.beginPath(); x.ellipse(p.x, p.y + 3, 60 * p.s * (G.u - 0.6) * 2, 9 * p.s * (G.u - 0.6) * 2, 0, 0, 7); x.fillStyle = css(G.tg[G.i]); x.globalAlpha = K.clamp(1.2 - G.u, 0, 1); x.fill(); x.globalAlpha = 1; } curtain(0.84); if (G.u >= 1.1) mix();
    }
  }
  function txt(s, X, Y, z, c, al, edge) { x.font = '800 ' + z + 'px ' + K.FONT; x.textAlign = al || 'center'; x.textBaseline = 'middle'; if (edge) { x.lineJoin = 'round'; x.lineWidth = z * 0.2; x.strokeStyle = '#000'; x.strokeText(s, X, Y); } x.fillStyle = c; x.fillText(s, X, Y); }
  /* The room fills with both colours. Each half of the pack sits on the other half's colour, so a perfect match makes the pack melt away. */
  function reveal(dt, z) {
    var W = S.w, H = S.h, R = G.log[G.log.length - 1], t = G.u += dt, a = still ? 1 : K.ease(t / 0.75), m = W / 2, k = H * 0.1, s = z.s * (z.ph ? 0.88 : 0.86), Y = H * (z.ph ? 0.71 : 0.8), T = css(R.t), V = css(R.v);
    x.fillStyle = '#8f8f94'; x.fillRect(0, 0, W, H);
    x.fillStyle = T; P.poly(x, [0, 0, m * a + k * a, 0, m * a - k * a, H, 0, H]); x.fill(); x.fillStyle = V; P.poly(x, [W, 0, W - m * a + k * a, 0, W - m * a - k * a, H, W, H]); x.fill();
    if (a >= 0.6) { var b = still ? 1 : K.pop((t - 0.5) / 0.4); [[0, V, R.v, R.t], [1, T, R.t, R.v]].forEach(function (h) { x.save(); x.beginPath(); if (h[0]) P.poly(x, [m + k, 0, W, 0, W, H, m - k, H]); else P.poly(x, [0, 0, m + k, 0, m - k, H, 0, H]); x.clip(); x.translate(m, Y); x.scale(s * b, s * b); P.body(x, G.sh[G.i]); x.fillStyle = h[1]; x.fill(); x.lineWidth = 1.2; x.strokeStyle = 'rgba(0,0,0,' + (0.25) + ')'; x.stroke(); x.restore(); }); }
    var f = z.ph ? 15 : 20, ty = z.ph ? 76 : 90; if (a > 0.9) { txt('THE PACK', 16, ty, f, ink(R.t), 'left'); txt(R.n, 16, ty + f * 1.35, f * 1.1, ink(R.t), 'left'); txt('YOUR MEMORY', W - 16, ty, f, ink(R.v), 'right'); }
    /* count the score up */
    var c = still ? 1 : K.clamp((t - 0.95) / 0.9, 0, 1), sc = Math.round(R.p * (1 - Math.pow(1 - c, 3))); if (c > 0) { txt(String(sc), m, H * (z.ph ? 0.23 : 0.23), z.ph ? 92 : 110, '#fff', 'center', 1); if (c < 1 && Math.floor(sc / 6) !== G.beat) { G.beat = Math.floor(sc / 6); K.note(260 + sc * 6, 0.05, 'triangle', 0.16); } }
    if (c >= 1 && !G.told) { G.told = true; told(R); }
  }

  /* ---------- playing ---------- */
  function hud() { var s = G.log.reduce(function (a, l) { return a + l.p; }, 0); K.$('[data-l]').innerHTML = G.st === 'idle' ? '<b>Colour memory</b>' : G.daily ? '<b>' + dayText + '</b>' : '<b>Free play</b>'; K.$('[data-d]').innerHTML = G.st === 'idle' ? '' : [0, 1, 2, 3, 4].map(function (i) { var l = G.log[i]; return '<i style="background:' + (l ? css(l.t) : i === G.i ? '#000' : '#fff') + '"></i>'; }).join(''); K.$('[data-r]').innerHTML = G.st === 'idle' ? '' : '<b>' + s + '</b>'; }
  function begin(daily, c, calm) {
    var seed = daily ? day : c ? c.seed : K.seed(), r = K.rng(seed * 7 + 13); G = { st: 'look', t: 0, u: 0, daily: daily, seed: seed, dare: c, calm: calm, i: 0, log: [], tg: pick(r), sh: K.shuffle(['pouch', 'box', 'jar', 'can', 'tube', 'pillow', 'squeeze', 'gable', 'tub'], r).slice(0, N), nm: K.shuffle(P.NAMES, r).slice(0, N), s0: [0, 1, 2, 3, 4].map(function () { return Math.floor(r() * 360); }) };
    K.close(); K.focusStage(); look();
  }
  function look() { G.st = 'look'; G.t2 = 0; G.tk = 0; G.u = 0; G.told = false; K.root.classList.remove('play'); body.innerHTML = '<p class="cg-t">Remember this colour</p>' + (G.calm ? '<button type="button" class="btn go" data-ok>Hide it, I’m ready</button>' : ''); if (G.calm) { K.$('[data-ok]').onclick = drain; if (K.root.classList.contains('kb')) K.$('[data-ok]').focus({ preventScroll: true }); } K.snd.whoosh(); K.say('Pack ' + (G.i + 1) + ' of 5. Remember this colour.'); hud(); }
  function drain() { if (G.st !== 'look') return; G.st = 'gone'; G.u = 0; body.innerHTML = ''; K.note(620, 0.8, 'sine', 0.3, 0, 130); K.noise(900, 0.8, 0.16, 0, 200); }
  function mix() {
    G.st = 'mix'; G.v = [G.s0[G.i], 55, 50]; K.root.classList.add('play');
    body.innerHTML = '<div class="cg-m"><p class="cg-q">Drag to mix it back</p><div class="cg-p" tabindex="0" role="application" aria-label="Colour field. Left and right change the colour, up and down change how light it is."><canvas></canvas><i></i></div><label class="cg-s"><span>Dull</span><input type="range" min="0" max="100" value="55" aria-label="Strength of the colour"><span>Strong</span></label><button type="button" class="btn go" data-ok>That’s it</button></div>';
    var pad = K.$('.cg-p'), c = pad.firstChild, knob = pad.lastChild, sl = K.$('.cg-s input'), q = c.getContext('2d'); c.width = 72; c.height = 40;
    function up(say) { var im = q.createImageData(72, 40), n = 0; if (up.s !== G.v[1]) { up.s = G.v[1]; for (var j = 0; j < 40; j++) for (var i = 0; i < 72; i++) { var k = rgb([i * 5, G.v[1], 92 - j / 39 * 84]); im.data[n++] = k[0]; im.data[n++] = k[1]; im.data[n++] = k[2]; im.data[n++] = 255; } q.putImageData(im, 0, 0); } knob.style.left = G.v[0] / 360 * 100 + '%'; knob.style.top = (92 - G.v[2]) / 84 * 100 + '%'; knob.style.background = css(G.v); sl.style.setProperty('--g', 'linear-gradient(90deg,' + css([G.v[0], 0, G.v[2]]) + ',' + css([G.v[0], 50, G.v[2]]) + ',' + css([G.v[0], 100, G.v[2]]) + ')'); if (say) K.say(word(G.v) + ', lightness ' + G.v[2]); }
    function at(e) { var b = pad.getBoundingClientRect(); G.v[0] = Math.round(K.clamp((e.clientX - b.left) / b.width, 0, 0.9972) * 360); G.v[2] = Math.round(92 - K.clamp((e.clientY - b.top) / b.height, 0, 1) * 84); up(); }
    var on = false; pad.addEventListener('pointerdown', function (e) { on = true; try { pad.setPointerCapture(e.pointerId); } catch (er) { /* fine */ } at(e); }); pad.addEventListener('pointermove', function (e) { if (on) at(e); }); pad.addEventListener('pointerup', function () { on = false; }); pad.addEventListener('pointercancel', function () { on = false; });
    pad.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, 2], ArrowDown: [0, -2] }[e.key]; if (e.key === 'Enter') { lock(); return; } if (!d) return; e.preventDefault(); G.v[0] = (G.v[0] + d[0] + 360) % 360; G.v[2] = K.clamp(G.v[2] + d[1], 8, 92); up(true); });
    sl.oninput = function () { G.v[1] = +sl.value; up(); }; K.$('[data-ok]').onclick = lock; up(); if (K.root.classList.contains('kb')) pad.focus({ preventScroll: true }); K.say('Mix the colour back from memory.');
  }
  function lock() {
    if (G.st !== 'mix') return; var t = G.tg[G.i], v = G.v.slice(), A = lab(t), B = lab(v), d = dE00(A, B); function ch(q) { return Math.hypot(q[1], q[2]); } var dl = B[0] - A[0], dc = ch(B) - ch(A), dh = Math.sqrt(Math.max(0, Math.pow(A[1] - B[1], 2) + Math.pow(A[2] - B[2], 2) - dc * dc)), big = Math.max(Math.abs(dl), Math.abs(dc), dh);
    G.log.push({ t: t, v: v, d: d, p: points(d), dl: dl, dc: dc, n: nick(t), tip: d < 2 ? 'The pack has melted into the wall. Same colour.' : big === Math.abs(dl) ? 'You remembered it ' + (dl > 0 ? 'lighter' : 'darker') + ' than it was.' : big === Math.abs(dc) ? 'You remembered it ' + (dc > 0 ? 'stronger' : 'duller') + ' than it was.' : word(t) === word(v) ? 'Right family, slightly the wrong shade.' : 'You slid from ' + word(t) + ' towards ' + word(v) + '.' });
    G.st = 'show'; G.u = 0; G.told = false; K.root.classList.remove('play'); body.innerHTML = ''; K.snd.whoosh(); K.buzz(15);
  }
  function told(R) {
    hud(); if (R.p >= 85) { K.snd.win(); K.bits(60, S.w / 2, S.h * 0.3, 460); } else if (R.p >= 50) K.snd.good(3); else K.snd.bad();
    body.innerHTML = '<div class="cg-w"><p><b>' + (R.p >= 90 ? 'Printer’s eye.' : R.p >= 70 ? 'Close.' : R.p >= 45 ? 'In the area.' : 'That one got away.') + '</b> Off by ' + R.d.toFixed(1) + ' ΔE. ' + R.tip + '</p><button type="button" class="btn go" data-next>' + (G.i < N - 1 ? 'Next pack' : 'See your score') + '</button></div>'; K.say(R.p + ' points. ' + R.tip);
    var b = K.$('[data-next]'); b.onclick = function () { G.i++; if (G.i < N) look(); else finish(); }; if (K.root.classList.contains('kb')) b.focus({ preventScroll: true });
  }
  function sq(p) { return p >= 85 ? '🟩' : p >= 60 ? '🟨' : p >= 35 ? '🟧' : '🟥'; }
  function finish() {
    var sc = G.log.reduce(function (a, l) { return a + l.p; }, 0); G.i = N - 1;
    if (G.daily) { var s = K.get('streak', { d: 0, n: 0 }), done = K.get('day', null); if (!done || done.d !== day) { K.set('day', { d: day, s: sc, log: G.log }); K.set('streak', { d: day, n: s.d && dayNo(day) - dayNo(s.d) === 1 ? s.n + 1 : 1 }); } }
    result(sc);
  }
  function result(sc) {
    var b = K.best('score', sc), n = streak(), dl = 0, dc = 0, av = 0; G.log.forEach(function (l) { dl += l.dl / N; dc += l.dc / N; av += l.d / N; });
    var hab = Math.max(Math.abs(dl), Math.abs(dc)) < 4 ? 'No steady habit: some too light, some too dark.' : Math.abs(dl) > Math.abs(dc) ? 'Your habit: you remember colours ' + (dl > 0 ? 'lighter' : 'darker') + ' than they are.' : 'Your habit: you remember colours ' + (dc > 0 ? 'stronger' : 'duller') + ' than they are.', grid = G.log.map(function (l) { return sq(l.p); }).join('');
    var d = G.dare ? (sc > G.dare.score ? 'You beat your friend' : sc === G.dare.score ? 'Level with your friend' : 'Your friend stays ahead') : '';
    K.result({ kicker: d || (G.daily ? dayText + (n > 1 ? ', day ' + n + ' in a row' : '') : b.win ? 'New best' : 'Free play'), big: sc + ' of 500', line: 'Off by ' + av.toFixed(1) + ' ΔE on average. ' + hab, seed: G.daily ? null : G.seed, score: sc, bg: '#f33fab', again: G.daily ? 'Free play' : 'Play again', onAgain: function () { begin(false, null, G.calm); },
      html: '<div class="cg-all">' + G.log.map(function (l) { return '<div><i style="background:' + css(l.t) + '"></i><i style="background:' + css(l.v) + '"></i><b>' + l.p + '</b></div>'; }).join('') + '</div><p class="gs-note">Top is the pack, bottom is yours.' + (G.daily ? ' New colours at midnight.' : '') + '</p>',
      art: function (q, w, h) { G.log.forEach(function (l, i) { q.fillStyle = css(l.t); q.fillRect(w * i / 5, 0, w / 5 + 1, h / 2 + 1); q.fillStyle = css(l.v); q.fillRect(w * i / 5, h / 2, w / 5 + 1, h / 2); q.save(); q.translate(w * (i + 0.5) / 5, h * 0.72); q.scale(h * 0.0036, h * 0.0036); q.scale(0.62, 0.62); [[0, l.v], [1, l.t]].forEach(function (k) { q.save(); q.beginPath(); var mid = -h * 0.22 / (h * 0.0036 * 0.62); q.rect(-90, k[0] ? mid : -300, 180, 400); q.clip(); P.body(q, G.sh[i]); q.fillStyle = css(k[1]); q.fill(); q.restore(); }); P.body(q, G.sh[i]); q.lineWidth = 3; q.strokeStyle = '#000'; q.stroke(); q.restore(); }); },
      share: 'Colour memory' + (G.daily ? ', ' + dayText : '') + ': ' + sc + '/500\n' + grid + (G.daily && n > 1 ? '\nStreak: ' + n + ' days' : ''), dare: G.daily ? 'Same five colours for everyone today' : 'Same five colours, your turn' });
  }
  function home() {
    var c = K.link(), done = K.get('day', null), played = done && done.d === day, n = streak(), calm = false; G = { st: 'idle', t: 0, u: 0, log: [], i: 0 }; body.innerHTML = ''; hud(); K.root.classList.remove('play');
    K.over((c ? '<p class="gs-dare">Your friend scored ' + c.score + '. Same five colours.</p>' : '') + '<h2>' + (played && !c ? 'Done for today' : 'See it. Lose it. Mix it.') + '</h2><p>' + (played && !c ? 'You scored ' + done.s + ' today. New colours at midnight.' : 'You get ' + LOOK + ' seconds with each pack. Then paint its colour back from memory.') + '</p>' + (n ? '<p class="gs-note">' + n + (n === 1 ? ' day' : ' days') + ' in a row' + (played ? '' : '. Play today to keep it going') + '.</p>' : '') + '<div class="gs-btns">' + (c ? '<button type="button" class="btn go" data-c>Take it on</button>' : played ? '<button type="button" class="btn go" data-fr>Free play</button><button type="button" class="btn w" data-res>Today’s result</button>' : '<button type="button" class="btn go" data-day>Today’s five</button><button type="button" class="btn w" data-fr>Free play</button>') + '</div><label class="cg-c"><input type="checkbox" data-calm> No countdown, let me look as long as I like</label>', 'low');
    function on(q, f) { var b = K.$('[data-' + q + ']'); if (b) b.onclick = f; } K.$('[data-calm]').onchange = function (e) { calm = e.target.checked; };
    on('c', function () { begin(false, c, calm); }); on('day', function () { begin(true, null, calm); }); on('fr', function () { begin(false, null, calm); });
    on('res', function () { var r = K.rng(day * 7 + 13); pick(r); G = { st: 'idle', t: 0, u: 0, daily: true, log: done.log, i: 4, sh: K.shuffle(['pouch', 'box', 'jar', 'can', 'tube', 'pillow', 'squeeze', 'gable', 'tub'], r).slice(0, N) }; result(done.s); });
  }
  K.root.hopGame = { get G() { return G; }, dE00: dE00 };
  K.onhide = function () { if (G.st === 'look' && !G.calm) { G.t2 = 0; } };
  home(); K.loop(draw);
})();
