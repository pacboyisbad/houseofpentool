/* Load the van: a packing puzzle. Runs on /tools/truck-loading-puzzle-game */
(function () {
  'use strict';
  var K = HOP('truck-loading-puzzle-game', 'Load the van'), P = window.PACKS;
  /* each level: cells wide, cells high, boxes, one full answer, how far the weight may sit from the middle.
     box "213gs1" = 2 wide, 1 high, weight 3 (heavy), g fragile, u this way up, s1 first stop. answer "02013" = box 0 at column 2, row 0, 1 wide, 3 high */
  var LEVELS = [
    [4,3,'212 232 112 213','00021 20111 32021 11132'],
    [4,3,'312 123 112 222 122','00031 13012 22111 30122 42221'],
    [5,3,'211 123 212 213 322','00012 11012 32012 21221 43023'],
    [5,3,'132 311 323 112 122','00013 11013 22032 32211 43221'],
    [5,4,'133 131 322 313 212 212','00013 12013 23023 31013 40321 53321'],
    [5,4,'322 221 133 211 121 312','00032 10222 23013 32212 54013 43321'],
    [4,4,'311g 211 121 123 222 212','00013 11012 21212 32012 53012 42222'],
    [5,3,'131g 211 233 121 112','00013 11012 22023 44011 34112'],
    [5,4,'313 311g 123 121 123 231g','00031 10113 21112 32112 43021 53123'],
    [5,4,'131g 222 313 222 121g 132','00013 11022 23013 31222 54013 43321'],
    [6,4,'221g 133 311g 133 233 113 212','10013 21013 32013 43032 03222 50311 65212'],
    [6,4,'313 211g 221g 133 131g 213 232','00031 10112 33013 51121 21222 64023 43331'],
    [5,3,'213u 313 212 131g 122 122u','00021 12031 20121 42121 30231 54112'],
    [5,4,'213u 311gu 322u 212 313 213','00021 22032 32221 40113 51112 11331'],
    [5,4,'313u 111 133u 221g 313u 212 132u','00031 23013 13311 40131 30222 52212 64013'],
    [6,4,'322u 233 123u 121u 112 211g 311gu','00032 13023 25012 30212 42211 51212 62331'],
    [6,4,'121gu 223 122u 123 311gu 222 233u','10022 00212 21212 32021 52122 64023 42331'],
    [6,4,'133 312u 213u 121g 313u 312u 111g 133u 223','00013 41031 22121 32212 60311 71113 84022 13231 53331'],
    [6,3,'132 212 211 311 212 213','00013 11021 21121 33013 44012 55012',0.45],
    [6,3,'122 132 222 221g 112 211','00012 11013 22022 42211 54021 34122',0.4],
    [6,4,'122 121 221g 132 231 313','00012 10212 21022 53031 33113 44123',0.35],
    [6,4,'211 131g 131g 121 132 133 133 122','00021 10113 21113 34012 42013 53013 65013 72321',0.3],
    [6,5,'112 233 221g 212 133 131gu 322u 211','00011 11023 21322 43031 50113 63132 33321 73421',0.25],
    [6,4,'223 121g 133u 122 123 321g 312u','00022 10212 25013 41212 62031 32112 53123',0.25],
    [6,3,'211s1 132s1 322s2 111s1 313s1','02021 14013 20023 32111 45013'],
    [6,3,'211s2 131s1 121s1 122s1 322s2 211s1','02021 14013 22112 35012 40023 53112'],
    [6,4,'132s1 232s2 121gs1 233s1 312s2 112s1','03013 10023 20321 34023 42013 52311'],
    [6,5,'122s2 213s2 313s2 123s1 311gs2 322s1 212s2 121gs1 122us2 122us2','00012 11021 23031 33112 40213 54123 61121 73312 81212 92212'],
    [6,4,'212s2 212s2 133s1 321gs1 211gs2 122s1 132s2 122s1','00021 10121 23013 40221 54021 34123 62013 72321'],
    [6,5,'321s2 223s2 312s1 212s1 211gus1 223s2 121gs2 122us1 122us1 113s1','00023 12022 22213 33212 54022 60312 74212 43421 95211 85312']
  ];
  var RULES = ['Heavy goes low. Never put a box on a lighter one.', 'Glass on board. Nothing goes on top of it.', 'Arrows mean this way up. Those boxes can’t turn.', 'Keep the weight in the middle, or the van tips.', 'Two stops. Stop 1 comes out first, so keep its way to the door clear.'];
  var CH = ['Heavy at the bottom', 'Mind the glass', 'This way up', 'Balance the load', 'Two deliveries'];
  var FACTS = ['Every empty corner is air you pay to move.', 'Real loaders work the same way: biggest and heaviest first.', 'A carton is strongest when its corners sit on the corners below.', 'A pack a few millimetres slimmer can add a whole row to the van.', 'Cartons that hang over an edge lose strength, so real loads are built flush.', 'Fragile cartons go last because nothing can sit on them. That costs space.', 'If your carton can lie on its side, it gives the loader twice the choices.', 'Loading in reverse order of delivery saves unpacking the van in the rain.'];
  var KIND = { 3: ['#a8632f', '#7c4520', '#c98350', 'HEAVY'], 2: ['#dfa262', '#b77b40', '#f0c08b', 'MEDIUM'], 1: ['#f7e3bf', '#d4b98a', '#fff4dd', 'LIGHT'] };
  var LV = LEVELS.map(function (l) { return { W: l[0], H: l[1], bal: l[4] || 0, b: l[2].split(' ').map(function (s) { return { w: +s[0], h: +s[1], k: +s[2], g: s.indexOf('g') > 0, u: s.indexOf('u') > 0, s: s.indexOf('s') > 0 ? +s[s.indexOf('s') + 1] : 0 }; }), sol: l[3].split(' ').map(function (s) { return { i: +s[0], x: +s[1], y: +s[2], w: +s[3], h: +s[4] }; }) }; });
  var IC = { undo: 'M4 9h10a6 6 0 0 1 0 12H8v-3h6a3 3 0 0 0 0-6H4zM10 3v14L2 10.5z', hint: 'M12 2a7 7 0 0 0-4 12.7V18h8v-3.3A7 7 0 0 0 12 2zM8.5 19.5h7V22h-7z', redo: 'M12 4a8 8 0 1 0 8 8h-3a5 5 0 1 1-5-5v4l7-5.5L12 0z', list: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z' };
  function btn(k, l) { return '<button type="button" class="gs-ic" data-' + k + ' aria-label="' + l + '" title="' + l + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[k] + '"/></svg></button>'; }
  K.box.innerHTML = '<canvas tabindex="0" role="application" aria-label="Van loading puzzle. Number keys pick a box, left and right choose where, R turns it, Enter drops it, U takes the last one out, H gives a hint."></canvas><div class="tk-h"><b data-n></b>' + btn('list', 'All levels') + '<i></i>' + btn('undo', 'Take the last box out') + btn('hint', 'Hint') + btn('redo', 'Start this level again') + K.muteBtn() + '</div><p class="tk-r" data-rule></p>';
  var cv = K.$('canvas'), S = K.canvas(cv, layout), x = S.x, L = null, G = null, still = K.still, clock = 0;
  var stars = K.get('stars', []);

  /* ---------- rules ---------- */
  function grid(skip) { var g = {}; G.pl.forEach(function (p) { if (p.i === skip) return; for (var a = 0; a < p.w; a++) for (var b = 0; b < p.h; b++) g[(p.x + a) + ',' + (p.y + b)] = p.i; }); return g; }
  /* where box i lands in column cx, and why it can't if it can't */
  function land(i, cx, w, h) {
    var g = grid(i), V = G.V, y = 0, a, t, bad = '', B = V.b[i];
    for (a = cx; a < cx + w; a++) { for (t = V.H; t > 0 && g[a + ',' + (t - 1)] == null; t--); y = Math.max(y, t); }
    if (y) for (a = cx; a < cx + w; a++) { var u = g[a + ',' + (y - 1)]; if (u == null) bad = bad || 'It would tip over. Leave no gap underneath.'; else if (V.b[u].g) bad = 'That’s glass. Nothing goes on top.'; else if (V.b[u].k < B.k) bad = bad && bad[0] === 'T' ? bad : 'Too heavy for the box under it.'; }
    if (y + h > V.H) bad = 'No room. It won’t fit under the roof.';
    return { x: cx, y: y, w: w, h: h, bad: bad };
  }
  function covered(i) { var p = at(i); return G.pl.some(function (q) { return q.y === p.y + p.h && q.x < p.x + p.w && q.x + q.w > p.x; }); }
  function at(i) { return G.pl.filter(function (p) { return p.i === i; })[0]; }
  function lean() { var m = 0, t = 0; G.pl.forEach(function (p) { var k = G.V.b[p.i].k * p.w * p.h; m += (p.x + p.w / 2) * k; t += k; }); return t ? m / t - G.V.W / 2 : 0; }
  function blocked() { var r = null; G.pl.forEach(function (p) { G.pl.forEach(function (q) { if (G.V.b[p.i].s && G.V.b[p.i].s < G.V.b[q.i].s && ((q.x >= p.x + p.w && q.y < p.y + p.h && q.y + q.h > p.y) || (q.y >= p.y + p.h && q.x < p.x + p.w && q.x + q.w > p.x))) r = r || [p.i, q.i]; }); }); return r; }
  function used() { return Math.round(G.pl.reduce(function (a, p) { return a + p.w * p.h; }, 0) / (G.V.W * G.V.H) * 100); }

  /* ---------- level start ---------- */
  function start(n) {
    G = { n: n, V: LV[n], pl: [], bx: LV[n].b.map(function (b) { return { w: b.w, h: b.h, x: 0, y: 0, s: 0.5, vy: 0, wob: 0 }; }), sel: 0, col: 0, outs: 0, hints: 0, drag: null, fall: null, st: 'play', tilt: 0, msg: '', mt: 0, drive: 0, dust: [], idle: 0, keys: false, door: 1 };
    K.set('last', n); K.close(); K.root.classList.add('play'); var c = Math.floor(n / 6); K.$('[data-n]').textContent = 'Level ' + (n + 1); K.$('[data-rule]').textContent = RULES[c]; K.$('[data-rule]').classList.toggle('new', n % 6 === 0); if (S.w) layout(); G.bx.forEach(function (b, i) { var s = slot(i); b.x = s.x + (still ? 0 : S.w * 0.6 + i * 30); b.y = s.y; b.s = s.s; });
    K.say('Level ' + (n + 1) + '. ' + RULES[c] + ' ' + G.V.b.length + ' boxes. ' + G.V.b.map(name).join(', '));
  }
  function name(b, i) { return (i + 1) + ': ' + KIND[b.k][3].toLowerCase() + ' ' + b.w + ' by ' + b.h + (b.g ? ' glass' : '') + (b.u ? ' this way up' : '') + (b.s ? ' stop ' + b.s : ''); }
  /* ---------- layout ---------- */
  function layout() {
    if (!G) return; var ph = S.w < 640, V = G.V, top = ph ? 104 : 104, W = S.w, trayH = Math.max(ph ? 210 : 170, S.h * (ph ? 0.33 : 0.27)), vh = S.h - top - trayH - (ph ? 54 : 62), cab = ph ? 0.2 : 0.17;
    var c = Math.min((W * (1 - cab) - (ph ? 26 : 120)) / V.W, vh / (V.H + 0.35), ph ? 62 : 82), bw = c * V.W, cw = ph ? Math.min(W * cab, c * 1.7) : c * 1.75, left = (W - bw - cw) / 2 + cw;
    L = { ph: ph, c: c, x: left, floor: top + vh - 2, cab: cw, ty: S.h - trayH, th: trayH, top: top, road: top + vh + (ph ? 40 : 48) };
    /* waiting area: shrink the boxes until they all fit */
    var pad = ph ? 12 : 30, gap = ph ? 10 : 18, tc, ok;
    for (tc = c * 0.86; tc > 8; tc -= 0.5) { var X = pad, Y = L.ty + 26, row = 0; ok = true; L.slots = []; for (var i = 0; i < V.b.length; i++) { var m = Math.max(V.b[i].w, V.b[i].h), sw = (V.b[i].u ? V.b[i].w : m) * tc, sh = (V.b[i].u ? V.b[i].h : m) * tc; if (X + sw > W - pad) { X = pad; Y += row + gap; row = 0; } L.slots.push({ x: X, y: Y, w: sw, h: sh }); row = Math.max(row, sh); X += sw + gap; } if (Y + row <= S.h - 14) break; }
    L.tc = tc; /* centre each row */
    var rows = {}; L.slots.forEach(function (s) { (rows[s.y] = rows[s.y] || []).push(s); }); Object.keys(rows).forEach(function (y) { var r = rows[y], e = r[r.length - 1], d = (W - pad - e.x - e.w) / 2, mh = Math.max.apply(0, r.map(function (s) { return s.h; })); r.forEach(function (s) { s.x += d; s.mh = mh; }); });
    scene();
  }
  function slot(i) { var s = L.slots[i], b = G.bx[i]; return { x: s.x + (s.w - b.w * L.tc) / 2, y: s.y + s.mh - b.h * L.tc, s: L.tc }; }
  function spot(p) { return { x: L.x + p.x * L.c, y: L.floor - (p.y + p.h) * L.c, s: L.c }; }

  /* ---------- drawing ---------- */
  var bg = null;
  function scene() { /* sky, warehouse and road, painted once */
    var d = S.d, q, i, W = S.w, r = K.rng(4); bg = K.off(W * d, S.h * d); q = bg.getContext('2d'); q.scale(d, d);
    var g = q.createLinearGradient(0, 0, 0, L.road); g.addColorStop(0, '#7dd6fb'); g.addColorStop(1, '#e6f8ff'); q.fillStyle = g; q.fillRect(0, 0, W, S.h);
    q.fillStyle = '#fff'; [[0.12, 0.5, 26], [0.8, 0.42, 34], [0.5, 0.36, 20]].forEach(function (c) { var X = W * c[0], Y = L.top + (L.floor - L.top) * c[1] * 0.5, z = c[2]; q.globalAlpha = 0.8; q.beginPath(); q.arc(X, Y, z, 0, 7); q.arc(X + z, Y + 6, z * 0.8, 0, 7); q.arc(X - z, Y + 8, z * 0.7, 0, 7); q.fill(); q.globalAlpha = 1; });
    for (i = 0; i < W / 58 + 1; i++) { var h = 50 + r() * 110; q.fillStyle = ['#9ccfe8', '#b7dcef', '#86bfdd'][i % 3]; q.fillRect(i * 58 - 12, L.road - 14 - h, 60, h); q.fillStyle = 'rgba(255,255,255,.55)'; for (var j = 0; j < h / 22 - 1; j++) for (var k = 0; k < 3; k++) if (r() < 0.7) q.fillRect(i * 58 - 4 + k * 16, L.road - 6 - h + j * 22, 8, 11); }
    q.fillStyle = '#5b5670'; q.fillRect(0, L.road - 14, W, L.ty - L.road + 14); q.fillStyle = '#000'; q.fillRect(0, L.road - 16, W, 3); q.fillStyle = '#fde047'; for (i = 0; i < W; i += 64) q.fillRect(i, L.ty - 9, 34, 4);
    q.fillStyle = '#efe7f6'; q.fillRect(0, L.ty, W, L.th); q.fillStyle = '#000'; q.fillRect(0, L.ty - 1, W, 4); q.strokeStyle = 'rgba(80,40,120,.13)'; q.lineWidth = 2; for (i = 0; i < W; i += 70) { q.beginPath(); q.moveTo(i, L.ty + 3); q.lineTo(i, S.h); q.stroke(); } q.font = '800 13px ' + K.FONT; q.fillStyle = '#5b4a78'; q.textBaseline = 'middle'; q.fillText('WAITING TO LOAD', L.ph ? 12 : 30, L.ty + 15);
  }
  function sym(q, n, s) { /* small printed marks, about s tall, centred */
    q.save(); q.scale(s / 24, s / 24); q.fillStyle = q.strokeStyle = '#000'; q.lineWidth = 2.6; q.lineJoin = q.lineCap = 'round'; q.beginPath();
    if (n === 'kg') { q.arc(0, -7, 4.6, 0, 7); q.stroke(); q.beginPath(); q.moveTo(-7, -4); q.lineTo(7, -4); q.lineTo(11, 11); q.lineTo(-11, 11); q.closePath(); q.fill(); }
    else if (n === 'glass') { q.moveTo(-8, -12); q.lineTo(8, -12); q.quadraticCurveTo(8, 2, 0, 3); q.quadraticCurveTo(-8, 2, -8, -12); q.closePath(); q.fill(); q.moveTo(0, 2); q.lineTo(0, 11); q.moveTo(-6, 11); q.lineTo(6, 11); q.stroke(); q.beginPath(); q.moveTo(2, -12); q.lineTo(-2, -7); q.lineTo(2, -4); q.strokeStyle = '#fff'; q.lineWidth = 2; q.stroke(); }
    else if (n === 'up') { [-6, 6].forEach(function (X) { q.moveTo(X, 9); q.lineTo(X, -8); q.moveTo(X - 4.5, -3); q.lineTo(X, -9); q.lineTo(X + 4.5, -3); }); q.moveTo(-11, 12.5); q.lineTo(11, 12.5); q.stroke(); }
    else { q.arc(0, 0, 8, -2.5, 1.4); q.stroke(); q.beginPath(); q.moveTo(-3, 11); q.lineTo(6, 9); q.lineTo(1, 3); q.closePath(); q.fill(); }
    q.restore();
  }
  function carton(X, Y, b, w, h, c, o) { /* one box with a lit top and a dark side */
    o = o || {}; var k = KIND[b.k], W = w * c, H = h * c, d = Math.max(3, c * 0.15), col = b.g ? ['#ffd3e6', '#e08db4', '#fff0f7'] : k, z; x.lineJoin = 'round'; x.lineWidth = Math.max(1.6, c * 0.048); x.strokeStyle = '#000';
    P.poly(x, [X + W, Y, X + W + d, Y - d, X + W + d, Y + H - d, X + W, Y + H]); x.fillStyle = col[1]; x.fill(); x.stroke(); P.poly(x, [X, Y, X + d, Y - d, X + W + d, Y - d, X + W, Y]); x.fillStyle = col[2]; x.fill(); x.stroke();
    x.fillStyle = col[0]; x.fillRect(X, Y, W, H); x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(X + W / 2 - c * 0.13, Y, c * 0.26, Math.min(H, c * 0.34)); x.fillStyle = 'rgba(0,0,0,.09)'; x.fillRect(X, Y + H - c * 0.13, W, c * 0.13); x.strokeRect(X, Y, W, H);
    /* marks: weight as one, two or three weights, then glass or arrows */
    var list = []; for (z = 0; z < b.k; z++) list.push('kg'); if (b.g) list = ['glass']; if (b.u) list.push('up');
    var s = Math.min(c * 0.44, W * 0.9 / list.length, H * 0.56), cy = Y + H * (H > c * 1.2 ? 0.56 : 0.54), vert = W < c * 1.3 && H > c * 1.5; if (vert) s = Math.min(c * 0.46, H * 0.8 / list.length);
    list.forEach(function (n, j) { x.save(); var o_ = (j - (list.length - 1) / 2) * s * 1.05; x.translate(X + W / 2 + (vert ? 0 : o_), cy + (vert ? o_ : 0)); sym(x, n, s * 0.86); x.restore(); });
    if (w > 1 && h > 1) { x.globalAlpha = 0.6; word(P.NAMES[(w * 7 + h * 3 + b.k * 11 + (b.s || 0) * 5 + (b.g ? 4 : 0)) % 40], X + W - c * 0.12, Y + H - c * 0.24, c * 0.2, '#000', 'right'); x.globalAlpha = 1; }
    if (b.s) { var f = Math.max(11, c * 0.3); x.fillStyle = b.s === 1 ? '#bef264' : '#c4b5fd'; x.fillRect(X + 1, Y + 1, f * 1.2, f * 1.2); x.lineWidth = 1.5; x.strokeRect(X + 1, Y + 1, f * 1.2, f * 1.2); word(String(b.s), X + 1 + f * 0.6, Y + 1.5 + f * 0.62, f, '#000', 'center'); }
    if (o.turn) { x.beginPath(); x.arc(X + W - 2, Y + 2, 10, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 2; x.stroke(); x.save(); x.translate(X + W - 2, Y + 2); sym(x, 'turn', 13); x.restore(); }
    if (o.ring) { x.lineWidth = 7; x.strokeStyle = '#000'; x.strokeRect(X - 3, Y - 3, W + 6, H + 6); x.lineWidth = 3.5; x.strokeStyle = '#f33fab'; x.strokeRect(X - 3, Y - 3, W + 6, H + 6); }
  }
  function word(s, X, Y, z, c, al, edge) { x.font = '800 ' + z + 'px ' + K.FONT; x.textAlign = al || 'left'; x.textBaseline = 'middle'; if (edge) { x.lineJoin = 'round'; x.lineWidth = z * 0.24; x.strokeStyle = '#000'; x.strokeText(s, X, Y); } x.fillStyle = c || '#000'; x.fillText(s, X, Y); }
  function wheel(X, Y, r, a) { x.beginPath(); x.arc(X, Y, r, 0, 7); x.fillStyle = '#17141f'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#000'; x.stroke(); x.beginPath(); x.arc(X, Y, r * 0.55, 0, 7); x.fillStyle = '#e2e8f0'; x.fill(); x.stroke(); x.save(); x.translate(X, Y); x.rotate(a); x.fillStyle = '#000'; for (var i = 0; i < 5; i++) { x.rotate(1.2566); x.beginPath(); x.arc(0, -r * 0.33, r * 0.09, 0, 7); x.fill(); } x.restore(); }
  function van(back) {
    var c = L.c, V = G.V, X = L.x, F = L.floor, W = V.W * c, H = V.H * c, t = Math.max(6, c * 0.13), i;
    if (back) { /* inside of the load space */
      var g = x.createLinearGradient(0, F - H, 0, F); g.addColorStop(0, '#6a5f86'); g.addColorStop(1, '#a79cc4'); x.fillStyle = g; x.fillRect(X, F - H, W + 4, H); x.strokeStyle = 'rgba(255,255,255,.17)'; x.lineWidth = 1.5; for (i = 1; i < V.W; i++) { x.beginPath(); x.moveTo(X + i * c, F - H); x.lineTo(X + i * c, F); x.stroke(); } for (i = 1; i < V.H; i++) { x.beginPath(); x.moveTo(X, F - i * c); x.lineTo(X + W, F - i * c); x.stroke(); }
      x.fillStyle = 'rgba(20,0,50,.22)'; x.fillRect(X, F - H, W, c * 0.22); return;
    }
    x.lineWidth = 3.5; x.strokeStyle = '#000'; x.lineJoin = 'round';
    /* roof, floor, front wall */
    x.fillStyle = '#fff'; P.rr(x, X - t, F - H - t, W + t + 6, t, 3); x.fill(); x.stroke(); x.fillStyle = '#c98142'; x.fillRect(X - t, F, W + t + 6, t); x.strokeRect(X - t, F, W + t + 6, t); x.fillStyle = '#f33fab'; x.fillRect(X - t, F - H, t, H); x.strokeRect(X - t, F - H, t, H);
    /* cab */
    var cw = L.cab - t, ch = Math.min(H * 0.92, c * 3.1), cx = X - t - cw, cy = F + t; x.beginPath(); x.moveTo(X - t, cy - ch); x.lineTo(cx + cw * 0.42, cy - ch); x.quadraticCurveTo(cx + cw * 0.25, cy - ch, cx + cw * 0.15, cy - ch * 0.62); x.lineTo(cx + 2, cy - ch * 0.46); x.quadraticCurveTo(cx - 3, cy - ch * 0.4, cx - 3, cy - 4); x.lineTo(cx - 3, cy + c * 0.12); x.lineTo(X - t, cy + c * 0.12); x.closePath(); x.fillStyle = '#f33fab'; x.fill(); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(cx, cy - ch * 0.4, cw, 5); x.stroke();
    P.poly(x, [X - t - cw * 0.16, cy - ch * 0.9, cx + cw * 0.46, cy - ch * 0.9, cx + cw * 0.27, cy - ch * 0.5, X - t - cw * 0.16, cy - ch * 0.5]); x.fillStyle = '#c9f0ff'; x.fill(); x.stroke();
    x.save(); x.clip(); P.face(x, cx + cw * 0.62, cy - ch * 0.58, ch / 128); x.restore(); x.beginPath(); x.arc(cx + 5, cy - ch * 0.26, Math.max(4, c * 0.11), 0, 7); x.fillStyle = '#fde047'; x.fill(); x.stroke(); x.lineWidth = 2.5; x.beginPath(); x.moveTo(X - t - cw * 0.16, cy - ch * 0.38); x.lineTo(X - t - cw * 0.34, cy - ch * 0.38); x.stroke();
    /* chassis and back door */
    x.lineWidth = 3.5; x.fillStyle = '#2b2440'; x.fillRect(cx + 4, cy + c * 0.12, W + cw + t, Math.max(6, c * 0.14)); var dr = G.door, dx = X + W + 6; if (dr > 0.02) { P.poly(x, [dx, F - H - t, dx + c * 0.42 * dr, F - H - t - c * 0.12 * dr, dx + c * 0.42 * dr, F + t + c * 0.12 * dr, dx, F + t]); x.fillStyle = '#ff8ccb'; x.fill(); x.stroke(); }
    if (dr < 0.98) { x.fillStyle = '#f33fab'; x.globalAlpha = 1 - dr; x.fillRect(X - 2, F - H, W + 8, H); x.strokeRect(X - 2, F - H, W + 8, H); if (dr < 0.3) { word('PACKED', X + W / 2, F - H / 2 - c * 0.24, c * 0.72, '#fff', 'center', 1); word(used() + '% full', X + W / 2, F - H / 2 + c * 0.5, c * 0.4, '#000', 'center'); } x.globalAlpha = 1; }
    if (G.V.bal) gauge();
  }
  function gauge() { var c = L.c, V = G.V, y = L.floor - V.H * c - Math.max(14, c * 0.3), W = V.W * c, m = L.x + W / 2, l = lean(), ok = Math.abs(l) <= V.bal + 1e-9; x.lineWidth = 2.5; x.strokeStyle = '#000'; x.fillStyle = '#fb7185'; x.fillRect(L.x + W * 0.16, y - 8, W * 0.68, 13); x.fillStyle = '#7ad957'; x.fillRect(m - V.bal * c, y - 8, V.bal * 2 * c, 13); x.strokeRect(L.x + W * 0.16, y - 8, W * 0.68, 13); G.nd = (G.nd || 0) + (l - (G.nd || 0)) * 0.16; var n = m + K.clamp(G.nd * c, -W * 0.34, W * 0.34); P.poly(x, [n, y + 7, n - 9, y - 15, n + 9, y - 15]); x.fillStyle = G.pl.length ? (ok ? '#fff' : '#fde047') : '#fff'; x.fill(); x.stroke(); }
  function say(m, bad) { G.msg = m; G.mt = 2.6; G.bad = bad; K.say(m); }

  function draw(dt) {
    if (!L || !G || !bg) return; clock += dt; var W = S.w, V = G.V, i, D = G.drag; x.clearRect(0, 0, W, S.h); x.drawImage(bg, 0, 0, W, S.h);
    /* the springs: more on one side, more lean */
    var want = V.bal && G.pl.length ? K.clamp(lean() * 0.035, -0.045, 0.045) : 0; G.tilt += (want - G.tilt) * Math.min(1, dt * 6); G.bump = Math.max(0, (G.bump || 0) - dt * 5); G.idle += dt;
    var r = Math.max(13, L.c * 0.36), dx = G.st === 'won' && !still ? -9999 : 0; if (G.st === 'drive') { G.drive += dt; G.door = Math.max(0, 1 - G.drive * 3); var u = Math.max(0, G.drive - 0.75); dx = u < 0.25 ? u * 24 : -(Math.pow(u - 0.25, 2) * W * 1.7) + 6; if (still) dx = 0; if (u > 0 && !G.vroom) { G.vroom = 1; K.noise(160, 1, 0.5, 0, 420); K.note(70, 1, 'sawtooth', 0.13, 0, 150); } if (G.drive > (still ? 0.9 : 1.85)) { G.st = 'won'; won(); } }
    x.save(); x.translate(dx, (still ? 0 : Math.sin(G.bump * 9) * G.bump * 5)); var px = L.x + V.W * L.c / 2, py = L.road; x.translate(px, py); x.rotate(G.tilt); x.translate(-px, -py); van(true);
    var lit = null; if (G.st === 'play' && (D || G.keys)) lit = ghost();
    G.pl.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; }).forEach(function (p) { if (D && D.i === p.i) return; box(p.i, dt); });
    if (lit) { var gx = L.x + lit.x * L.c, gy = L.floor - (lit.y + lit.h) * L.c; x.fillStyle = lit.bad ? 'rgba(232,50,47,.4)' : 'rgba(190,242,100,.55)'; x.fillRect(gx, gy, lit.w * L.c, lit.h * L.c); x.setLineDash([7, 5]); x.lineWidth = 3; x.strokeStyle = lit.bad ? '#7f1111' : '#000'; x.strokeRect(gx + 1.5, gy + 1.5, lit.w * L.c - 3, lit.h * L.c - 3); x.setLineDash([]); if (lit.bad) word('✕', gx + lit.w * L.c / 2, gy + lit.h * L.c / 2, L.c * 0.6, '#fff', 'center', 1); }
    van(false); x.restore(); [L.x - L.cab * 0.42, L.x + V.W * L.c * 0.76].forEach(function (X) { wheel(X + dx, L.road - r * 0.45, r, dx / r); });
    if (V.b[0].s && G.st === 'play') { word('OUT', L.x + V.W * L.c + (L.ph ? 14 : 48), L.floor - V.H * L.c * 0.5, L.ph ? 11 : 18, '#000', 'center'); }
    if (dx < -4) for (i = 0; i < 2; i++) G.dust.push({ x: L.x + V.W * L.c + dx, y: L.road - 12, u: 60 + Math.random() * 70, r: 6, t: 0.6 });
    G.dust = G.dust.filter(function (d) { return (d.t -= dt) > 0; }); G.dust.forEach(function (d) { d.x += d.u * dt; d.r += 22 * dt; x.globalAlpha = Math.min(0.7, d.t); x.beginPath(); x.arc(d.x, d.y, d.r, 0, 7); x.fillStyle = '#fff'; x.fill(); x.globalAlpha = 1; });
    G.bx.forEach(function (b, j) { if (!at(j) && !(D && D.i === j)) { var s = L.slots[j]; x.fillStyle = 'rgba(60,20,90,.16)'; x.beginPath(); x.ellipse(b.x + b.w * b.s / 2 + 5, b.y + b.h * b.s, b.w * b.s * 0.55, 6, 0, 0, 7); x.fill(); box(j, dt, s); } });
    if (D) { b = G.bx[D.i]; var b, k = L.c; b.s += (k - b.s) * Math.min(1, dt * 18); b.x = D.x - b.w * b.s * D.fx; b.y = D.y - b.h * b.s * D.fy - (D.touch ? 46 : 0); x.save(); x.shadowColor = 'rgba(20,0,50,.4)'; x.shadowBlur = 14; x.shadowOffsetY = 12; carton(b.x, b.y, V.b[D.i], b.w, b.h, b.s); x.restore(); }
    /* level 1 shows what to do with a moving finger */
    if (G.n === 0 && !G.pl.length && !D && G.st === 'play' && !G.keys) { var q = still ? 0.5 : (clock * 0.55) % 1, e = K.ease(q * 1.5), s0 = L.slots[0], fx = s0.x + s0.w / 2, fy = s0.y + s0.mh / 2, X2 = fx + (L.x + L.c - fx) * e, Y2 = fy + (L.floor - L.c * 0.6 - fy) * e; x.globalAlpha = q > 0.88 ? (1 - q) * 8 : 0.95; x.save(); x.translate(X2, Y2); x.rotate(-0.35); P.rr(x, -10, -6, 20, 46, 10); x.fillStyle = '#ffcf9f'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#000'; x.stroke(); P.rr(x, -14, 34, 28, 16, 5); x.fillStyle = '#f33fab'; x.fill(); x.stroke(); x.restore(); x.globalAlpha = 1; word('Drag it in', W / 2, L.top + 24, 25, '#fff', 'center', 1); }
    if (G.mt > 0) { G.mt -= dt; var z = L.ph ? 15.5 : 19, sc = Math.min(1, K.pop((2.6 - G.mt) * 6)); x.font = '800 ' + z + 'px ' + K.FONT; var mw = Math.min(x.measureText(G.msg).width + 28, W - 16); while (x.measureText(G.msg).width > W - 34) { z -= 0.5; x.font = '800 ' + z + 'px ' + K.FONT; } x.save(); x.translate(W / 2, L.top + 22); x.scale(sc, sc); x.fillStyle = '#000'; x.fillRect(-mw / 2 + 4, -15, mw, 38); x.fillStyle = G.bad ? '#fb7185' : '#bef264'; x.fillRect(-mw / 2, -19, mw, 38); x.lineWidth = 3; x.strokeStyle = '#000'; x.strokeRect(-mw / 2, -19, mw, 38); word(G.msg, 0, 1, z, '#000', 'center'); x.restore(); }
    K.drawBits(S, dt);
  }
  function box(i, dt, inTray) { /* slides or falls to where it belongs */
    var b = G.bx[i], p = at(i), t = p ? spot(p) : slot(i), e = Math.min(1, dt * 14);
    if (p && b.fall) { b.x += (t.x - b.x) * Math.min(1, dt * 30); b.s = t.s; b.vy += 5200 * dt; b.y += b.vy * dt; if (b.y >= t.y) { b.y = t.y; b.x = t.x; b.fall = false; K.snd.thud(G.V.b[i].k); K.buzz(12); G.bump = 1; for (var d = 0; d < 6; d++) G.dust.push({ x: t.x + Math.random() * b.w * L.c, y: t.y + b.h * L.c - 4, u: Math.random() * 90 - 45, r: 3, t: 0.35 }); if (G.pl.length === G.V.b.length) check(); } }
    else if (still) { b.x = t.x; b.y = t.y; b.s = t.s; } else { b.x += (t.x - b.x) * e; b.y += (t.y - b.y) * e; b.s += (t.s - b.s) * e; }
    b.wob = Math.max(0, b.wob - dt * 2.5); x.save(); var mx = b.x + b.w * b.s / 2, my = b.y + b.h * b.s / 2; if (b.wob && !still) { x.translate(mx, my); x.rotate(Math.sin(b.wob * 34) * b.wob * 0.16); x.translate(-mx, -my); } if (b.spin > 0) { b.spin = Math.max(0, b.spin - dt * 7); x.translate(mx, my); x.rotate(-b.spin * 1.57); x.translate(-mx, -my); }
    var B = G.V.b[i]; carton(b.x, b.y, B, b.w, b.h, b.s, { turn: inTray && !B.u && B.w !== B.h, ring: inTray && G.sel === i && G.keys || (G.blk && G.blk.indexOf(i) >= 0 && Math.sin(clock * 9) > 0) }); x.restore();
  }
  function ghost() { var i = G.drag ? G.drag.i : G.sel, b = G.bx[i], cx; if (i == null || (!G.drag && at(i))) return null; if (G.drag) { if (b.y + b.h * b.s * 0.5 > L.floor + L.c * 0.8) return null; cx = Math.round((b.x - L.x) / L.c); if (cx < -1 || cx > G.V.W) return null; } else cx = G.col; cx = K.clamp(cx, 0, G.V.W - b.w); if (b.w > G.V.W) return null; G.col = cx; return land(i, cx, b.w, b.h); }

  /* ---------- moves ---------- */
  function place(i, g) { var b = G.bx[i]; G.blk = null; if (g.bad) { b.wob = 1; K.snd.bad(); say(g.bad, true); return false; } G.pl = G.pl.filter(function (p) { return p.i !== i; }); G.pl.push({ i: i, x: g.x, y: g.y, w: b.w, h: b.h }); b.fall = true; b.vy = 300; b.y = Math.min(b.y, L.floor - (g.y + g.h) * L.c - 1); if (G.keys) { b.x = L.x + g.x * L.c; b.y = L.floor - G.V.H * L.c - b.h * L.c * 0.5; b.s = L.c; } var n = G.V.b.findIndex(function (q, j) { return !at(j); }); G.sel = n < 0 ? null : n; K.say(name(G.V.b[i], i) + ' loaded in column ' + (g.x + 1) + '. ' + (G.V.b.length - G.pl.length) + ' left.'); return true; }
  function turn(i) { var b = G.bx[i], B = G.V.b[i]; if (at(i)) return; if (B.u) { b.wob = 1; K.snd.bad(); say('This way up. It can’t turn.', true); return; } if (B.w === B.h) { b.wob = 0.5; return; } var t = b.w; b.w = b.h; b.h = t; b.spin = still ? 0 : 1; K.snd.tap(); G.col = Math.min(G.col, G.V.W - b.w); if (!still) { b.x = slot(i).x; b.y = slot(i).y; } }
  function takeOut(i) { G.pl = G.pl.filter(function (p) { return p.i !== i; }); G.outs++; G.sel = i; G.blk = null; K.noise(900, 0.1, 0.25); }
  function undo() { if (G.st !== 'play' || G.drag) return; var p = G.pl[G.pl.length - 1]; if (p) { takeOut(p.i); K.say('Took out the last box.'); } }
  function hint() { /* compare with the stored answer; lift out what blocks it, or load the next box */
    if (G.st !== 'play' || G.drag || G.bx.some(function (b) { return b.fall; })) return; var V = G.V, left = V.sol.slice(), wrong = null, B = V.b; G.hints++;
    function same(a, b) { var p = B[a], q = B[b]; return p.k === q.k && p.g === q.g && p.u === q.u && p.s === q.s && ((p.w === q.w && p.h === q.h) || (!p.u && p.w === q.h && p.h === q.w)); }
    G.pl.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (p) { var j = left.findIndex(function (s) { return s.x === p.x && s.y === p.y && s.w === p.w && s.h === p.h && same(s.i, p.i); }); if (j >= 0) left.splice(j, 1); else wrong = wrong || p; });
    if (wrong) { while (G.pl.some(function (p) { return p.i !== wrong.i && p.y === wrong.y + wrong.h && p.x < wrong.x + wrong.w && p.x + p.w > wrong.x; })) { var up = G.pl.filter(function (p) { return p.y > wrong.y; }).sort(function (a, b) { return b.y - a.y; })[0]; takeOut(up.i); } takeOut(wrong.i); G.bx[wrong.i].wob = 1; say('That one was in the way. Try it somewhere else.'); return; }
    left.sort(function (a, b) { return a.y - b.y; }); var s = left[0]; if (!s) return; var i = B.findIndex(function (q, j) { return !at(j) && same(j, s.i); }); if (i < 0) return; var b = G.bx[i]; b.w = s.w; b.h = s.h; say('This one goes here.'); if (place(i, land(i, s.x, s.w, s.h)) && !still) { b.x = L.x + s.x * L.c; b.y = L.floor - V.H * L.c - b.h * L.c; b.s = L.c; }
  }
  function check() {
    if (G.V.bal && Math.abs(lean()) > G.V.bal + 1e-9) { K.snd.bad(); say('Everything’s in, but the ' + (lean() < 0 ? 'front' : 'back') + ' is too heavy.', true); return; }
    var b = blocked(); if (b) { G.blk = b; K.snd.bad(); say('Stop 2 is blocking a stop 1 box. Swap them.', true); return; }
    G.st = 'drive'; K.snd.win(); K.bits(50, L.x + G.V.W * L.c / 2, L.floor - G.V.H * L.c * 0.6, 420);
  }
  function rate() { return G.hints ? 1 : G.outs <= 2 ? 3 : 2; }
  function total() { return stars.reduce(function (a, s) { return a + (s || 0); }, 0); }
  function starRow(n) { return '<p class="tk-s" role="img" aria-label="' + n + ' of 3 stars">' + [1, 2, 3].map(function (i) { return '<svg viewBox="-13 -13 26 26" style="--d:' + i * 0.16 + 's"><path d="M0-11 3.2-3.8 11-3.2 5 2 7 10 0 5.5-7 10-5 2-11-3.2-3.2-3.8Z" fill="' + (i <= n ? '#fde047' : '#e2e8f0') + '" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/></svg>'; }).join('') + '</p>'; }
  function won() {
    var n = G.n, r = rate(), last = n === 29, u = used(); if ((stars[n] || 0) < r) { stars[n] = r; for (var i = 0; i < 30; i++) stars[i] = stars[i] || 0; K.set('stars', stars); } K.root.classList.remove('play');
    [1, 2, 3].slice(0, r).forEach(function (k) { K.note(523 * Math.pow(1.26, k - 1), 0.25, 'triangle', 0.35, k * 0.16); });
    K.over(starRow(r) + '<h2 tabindex="-1" data-f>' + (r === 3 ? 'Perfect load' : 'Van loaded') + '</h2><p>' + u + '% full. ' + FACTS[n % 8] + '</p>' + (r < 3 ? '<p class="gs-note">' + (G.hints ? 'Finish without a hint for more stars.' : 'Take out two boxes or fewer for the third star.') + '</p>' : '') + '<div class="gs-btns">' + (last ? '' : '<button type="button" class="btn go" data-next>Next van</button>') + '<button type="button" class="btn w" data-re>Again</button><button type="button" class="btn w" data-all>Levels</button><button type="button" class="btn w" data-sh>Share</button></div>', 'win');
    var b = K.$('[data-next]'); if (b) { b.onclick = function () { start(n + 1); cv.focus({ preventScroll: true }); }; } K.$('[data-re]').onclick = function () { start(n); }; K.$('[data-all]').onclick = levels; K.$('[data-sh]').onclick = share;
  }
  function share() { /* the card draws the load you just built */
    var u = used(), V = G.V, pl = G.pl.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; }), r = rate(), n = G.n; K.result({ kicker: total() + ' of 90 stars so far', big: 'Level ' + (n + 1) + ', ' + r + (r === 1 ? ' star' : ' stars'), line: V.b.length + ' boxes in, ' + u + '% of the van filled.' + (G.hints ? '' : ' No hints.'), seed: n + 1, score: r, bg: '#bef264', again: n < 29 ? 'Next van' : 'Play again', onAgain: function () { start(n < 29 ? n + 1 : n); }, share: 'I loaded van ' + (n + 1) + ' of 30: ' + V.b.length + ' boxes, ' + u + '% full, ' + '★★★'.slice(0, r) + '☆☆☆'.slice(r), dare: 'Can you pack it',
      art: function (q, w, h) { q.fillStyle = '#a79cc4'; q.fillRect(0, 0, w, h); var c = Math.min(w * 0.8 / V.W, (h - 70) / V.H), X = (w - c * V.W) / 2, old = x; x = q; q.fillStyle = '#c98142'; q.fillRect(0, h - 44, w, 44); pl.forEach(function (p) { carton(X + p.x * c, h - 44 - (p.y + p.h) * c, V.b[p.i], p.w, p.h, c); }); x = old; } }); }
  function levels() {
    var far = 0; stars.forEach(function (s, i) { if (s) far = i + 1; }); K.root.classList.remove('play');
    K.over('<h2 tabindex="-1" data-f>Pick a van</h2><p>' + total() + ' of 90 stars</p>' + CH.map(function (c, k) { return '<h3>' + c + '</h3><div class="tk-g">' + [0, 1, 2, 3, 4, 5].map(function (j) { var n = k * 6 + j, s = stars[n] || 0, open = n <= far + 1 || j === 0; return '<button type="button" data-lv="' + n + '"' + (open ? '' : ' disabled') + ' aria-label="Level ' + (n + 1) + ', ' + (open ? s + ' stars' : 'locked') + '"' + (G && G.n === n ? ' class="on"' : '') + '><b>' + (n + 1) + '</b><span aria-hidden="true">' + '★★★'.slice(0, s) + '<i>' + '★★★'.slice(s) + '</i></span></button>'; }).join('') + '</div>'; }).join('') + '<div class="gs-btns"><button type="button" class="btn w" data-x>Back to the van</button></div>', 'lvls');
    K.$$('[data-lv]').forEach(function (b) { b.onclick = function () { start(+b.dataset.lv); cv.focus({ preventScroll: true }); }; }); K.$('[data-x]').onclick = function () { if (G.st === 'won') start(G.n); K.close(); K.root.classList.add('play'); };
  }

  /* ---------- input ---------- */
  function pickAt(X, Y) { var f = null; G.pl.forEach(function (p) { var s = spot(p); if (X > s.x && X < s.x + p.w * L.c && Y > s.y && Y < s.y + p.h * L.c) f = p.i; }); if (f != null) return f; G.bx.forEach(function (b, i) { if (at(i)) return; var s = L.slots[i]; if (X > s.x - 6 && X < s.x + Math.max(s.w, 40) + 6 && Y > s.y + s.mh - Math.max(s.h, 40) - 6 && Y < s.y + s.mh + 8) f = i; }); return f; }
  var down = null;
  cv.addEventListener('pointerdown', function (e) {
    if (!G || G.st !== 'play') return; var q = K.at(e, cv), i = pickAt(q.x, q.y); K.focusStage(); e.preventDefault(); cv.focus({ preventScroll: true });
    if (i == null) { if (G.keys && G.sel != null && q.y < L.floor && q.y > L.floor - G.V.H * L.c - 20 && q.x > L.x && q.x < L.x + G.V.W * L.c) { var b = G.bx[G.sel], cx = K.clamp(Math.floor((q.x - L.x) / L.c - (b.w - 1) / 2), 0, G.V.W - b.w); G.col = cx; place(G.sel, land(G.sel, cx, b.w, b.h)); } return; }
    if (at(i) && covered(i)) { G.bx[i].wob = 0.6; say('Something’s on top of that one.', true); K.snd.bad(); return; }
    try { cv.setPointerCapture(e.pointerId); } catch (er) { /* fine without it */ }
    var o = G.bx[i]; down = { i: i, x: q.x, y: q.y, touch: e.pointerType !== 'mouse', fx: K.clamp((q.x - o.x) / (o.w * o.s), 0, 1), fy: K.clamp((q.y - o.y) / (o.h * o.s), 0, 1) };
  });
  cv.addEventListener('pointermove', function (e) { if (!G) return; var q = K.at(e, cv); if (down && !G.drag && Math.hypot(q.x - down.x, q.y - down.y) > 7) { if (at(down.i)) takeOut(down.i); G.drag = { i: down.i, fx: down.fx, fy: down.fy, touch: down.touch }; G.keys = false; G.sel = down.i; K.snd.tap(); } if (G.drag) { G.drag.x = q.x; G.drag.y = q.y; } else if (!down) cv.style.cursor = pickAt(q.x, q.y) != null ? 'grab' : ''; });
  function up() { if (!G) return; if (G.drag) { var g = ghost(), i = G.drag.i; G.drag = null; if (g) place(i, g); else K.snd.tap(); } else if (down && !at(down.i)) { if (G.sel === down.i && G.keys || !G.V.b[down.i].u) turn(down.i); G.sel = down.i; G.keys = true; } down = null; }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', function () { G.drag = null; down = null; });
  cv.addEventListener('keydown', function (e) {
    if (!G || G.st !== 'play' || e.ctrlKey || e.metaKey) return; var k = e.key, V = G.V, n = V.b.length, b;
    if (/^[0-9]$/.test(k)) { var i = k === '0' ? 9 : +k - 1; if (i < n) { G.keys = true; if (at(i)) { if (covered(i)) say('Something’s on top of that one.', true); else takeOut(i); } G.sel = i; K.say(name(V.b[i], i)); } }
    else if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); if (G.sel == null) return; G.keys = true; b = G.bx[G.sel]; G.col = K.clamp(G.col + (k === 'ArrowLeft' ? -1 : 1), 0, V.W - b.w); var g = land(G.sel, G.col, b.w, b.h); K.say('Column ' + (G.col + 1) + '. ' + (g.bad || 'It fits.')); K.snd.tick(); }
    else if (k === 'ArrowUp' || k === 'ArrowDown') { e.preventDefault(); G.keys = true; var s = G.sel == null ? 0 : G.sel; for (var j = 0; j < n; j++) { s = (s + (k === 'ArrowDown' ? 1 : n - 1)) % n; if (!at(s)) break; } if (!at(s)) { G.sel = s; K.say(name(V.b[s], s)); K.snd.tick(); } }
    else if (k === 'r' || k === 'R') { if (G.sel != null) { G.keys = true; turn(G.sel); } } else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (G.sel != null && !at(G.sel)) { G.keys = true; b = G.bx[G.sel]; G.col = Math.min(G.col, V.W - b.w); place(G.sel, land(G.sel, G.col, b.w, b.h)); } }
    else if (k === 'u' || k === 'U') undo(); else if (k === 'h' || k === 'H') hint();
  });
  K.$('[data-undo]').onclick = undo; K.$('[data-hint]').onclick = hint; K.$('[data-redo]').onclick = function () { if (G.st === 'play') start(G.n); }; K.$('[data-list]').onclick = function () { if (G.st === 'play' && !K.$('.gs-over')) levels(); };
  K.root.hopGame = { get G() { return G; }, get L() { return L; }, LV: LV, start: start };
  var c = K.link(), first = c && c.seed >= 1 && c.seed <= 30 ? c.seed - 1 : K.clamp(K.get('last', 0), 0, 29); if (!c && stars[first] && first < 29) first++;
  S.fit(); start(first); K.fonts(function () { if (S.w) scene(); }); K.loop(draw);
})();
