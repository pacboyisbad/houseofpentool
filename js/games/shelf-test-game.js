/* Shelf dash: find the pack, grab it, beat the clock. Runs on /tools/shelf-test-game */
(function () {
  'use strict';
  var K = HOP('shelf-test-game', 'Shelf dash'), P = window.PACKS;
  var AISLES = [
    { name: 'Snacks', tip: 'Find the pack on the card. Tap it.', n: 12, wall: '#ffe9b0', wall2: '#f6bf5d', wood: '#ff9f45', lip: '#e8322f', shapes: ['pillow', 'pouch', 'tube', 'box'] },
    { name: 'Sauces', tip: 'More packs. Same clock.', n: 16, wall: '#ffd9d0', wall2: '#e8836f', wood: '#c98142', lip: '#12905a', shapes: ['squeeze', 'bottle', 'jar', 'flask'] },
    { name: 'The fridge', tip: 'Glass is frosted. Rub to see through it.', n: 16, wall: '#f2fcff', wall2: '#a9dcf2', wood: '#e8f4fa', lip: '#2450d8', shapes: ['gable', 'tub', 'flask', 'can'], frost: true },
    { name: 'Night shop', tip: 'Lights out. Your finger is the torch.', n: 20, wall: '#cdbcf2', wall2: '#6e57a8', wood: '#8d6bd0', lip: '#23222b', shapes: ['box', 'can', 'jar', 'pouch'], dark: true },
    { name: 'Festival rush', tip: 'The shelf won’t stand still.', n: 24, wall: '#ffe3f4', wall2: '#f28ac4', wood: '#ffd21f', lip: '#f33fab', shapes: ['pouch', 'box', 'tub', 'bottle', 'pillow'], sway: true }
  ];
  /* colour families, so the odd colour really is the only one of its kind on the shelf */
  var FAM = { hot: ['red', 'orange'], sun: ['yellow', 'cream'], green: ['lime', 'green', 'teal'], blue: ['sky', 'blue'], berry: ['purple', 'pink'] };
  var PARTNER = { red: 'sun', orange: 'sun', yellow: 'hot', cream: 'hot', green: 'sun', lime: '', teal: '', sky: '', blue: 'sun', purple: 'berry', pink: 'sun' };
  var TRICKS = ['colour', 'type', 'shape', 'face', 'plain'];
  var LABEL = { colour: 'Only one in its colour', type: 'Huge lettering', shape: 'Odd shape', face: 'A face on the pack', plain: 'Nothing special' };
  var TINT = { colour: '#f33fab', type: '#fde047', shape: '#38bdf8', face: '#fb7185', plain: '#cbd5e1' };

  K.box.innerHTML = '<canvas tabindex="0" role="application" aria-label="Shelf game. Arrow keys move between packs, Enter grabs one, P pauses."></canvas><div class="sg-b">' + K.muteBtn() + '<button type="button" class="gs-ic" data-pause aria-label="Pause" title="Pause (P)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button></div>';
  var cv = K.$('canvas'), S = K.canvas(cv, layout), x = S.x, L = null;
  var G = { st: 'idle', t: 0, list: [], floats: [], trolley: [], ptr: { x: -999, y: -999 } }, bay = null, old = null, shake = 0;

  /* ---------- building a shelf ---------- */
  function makeBay(lv, trick, r) {
    var A = AISLES[lv % 5], n = A.n, sh = K.shuffle(A.shapes, r), odd = sh.pop(), fams = K.shuffle(Object.keys(FAM), r), cols = fams.slice(0, 3).map(function (f) { return K.pick(FAM[f], r); });
    var no = fams.slice(0, 3).concat(cols.map(function (c) { return PARTNER[c]; })), oc = fams.filter(function (f) { return no.indexOf(f) < 0; });
    if (!oc.length) { cols.pop(); no = fams.slice(0, 2).concat(cols.map(function (c) { return PARTNER[c]; })); oc = fams.filter(function (f) { return no.indexOf(f) < 0; }); }
    if (!oc.length) oc = [fams[3]];
    var oddCol = K.pick(FAM[oc[0]], r), nm = K.shuffle(P.NAMES, r), a = [];
    for (var i = 0; i < n; i++) {
      var k = i < 4 ? TRICKS[i] : 'plain', col = cols[i % cols.length];
      a.push({ trick: k, name: nm[i], shape: k === 'shape' ? odd : sh[(i >> 1) % sh.length], col: k === 'colour' ? oddCol : col, pat: K.pick(P.PATTERNS, r), let: K.pick(P.LETTERS, r), pic: K.pick(P.PICS, r), big: k === 'type', face: k === 'face', wob: r() * 6 });
    }
    var tg = trick === 'plain' ? a[4 + Math.floor(r() * (n - 4))] : a[TRICKS.indexOf(trick)];
    a = K.shuffle(a, r); return { lv: lv, A: A, packs: a, target: tg, trick: trick, frostT: 0 };
  }
  function layout() {
    var ph = S.w < 640; L = { ph: ph, top: ph ? 88 : 96, bot: ph ? 78 : 92, fas: ph ? 24 : 30 }; L.k = 0.11;
    if (bay) { place(bay); paintBay(bay); } old = null; makeFrost(); if (G.st === 'idle' && bay) drawAll(0);
  }
  function persp(X, Y) { return [S.w / 2 + (X - S.w / 2) * (1 - L.k), L.eye + (Y - L.eye) * (1 - L.k)]; }
  /* where every pack stands */
  function place(b) {
    var n = b.packs.length, rows = L.ph ? (n <= 12 ? 3 : 4) : (n <= 20 ? 2 : 3), cols = Math.ceil(n / rows), y0 = L.top + L.fas, y1 = S.h - L.bot, rh = (y1 - y0) / rows, pad = L.ph ? 14 : 34, cw = (S.w - pad * 2) / cols, lip = L.ph ? 12 : 16;
    L.eye = y0 + (y1 - y0) * 0.5; b.rows = rows; b.cols = cols; b.rh = rh; b.lip = lip; b.y0 = y0; b.scale = Math.min(cw * 0.9 / 92, (rh - lip - 10) / 143);
    b.packs.forEach(function (p, i) { var c = i % cols, r = Math.floor(i / cols); p.i = i; p.x = pad + cw * (c + 0.5); p.y = y0 + rh * (r + 1) - lip; p.y += (L.eye - p.y) * L.k * 0.32; p.cw = cw; p.rh = rh; p.s = b.scale; });
  }
  /* the same pack in shadow, for the stock at the back */
  function dusk(img) { var c = K.off(img.width, img.height), q = c.getContext('2d'); q.drawImage(img, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(30,8,70,.5)'; q.fillRect(0, 0, c.width, c.height); return c; }
  function sprite(p, s) { var d = S.d, c = K.off(108 * s * d, 152 * s * d), q = c.getContext('2d'); q.scale(s * d, s * d); q.translate(52, 146); P.draw(q, p); return c; }
  function put(q, img, X, Y, s) { q.drawImage(img, X - 52 * s, Y - 146 * s, 108 * s, 152 * s); }
  /* everything that never moves is painted once */
  function paintBay(b) {
    var d = S.d, c = K.off(S.w * d, S.h * d), q = c.getContext('2d'), A = b.A, i, g, W = S.w; q.scale(d, d);
    var y0 = b.y0, y1 = S.h - L.bot;
    g = q.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, A.wall); g.addColorStop(1, A.wall2); q.fillStyle = g; q.fillRect(0, L.top, W, S.h);
    /* side walls */
    [0, 1].forEach(function (side) { var X = side ? W : 0, a = persp(X, y0), e = persp(X, y1); P.poly(q, [X, y0, a[0], a[1], e[0], e[1], X, y1]); q.fillStyle = 'rgba(20,0,50,.26)'; q.fill(); q.lineWidth = 2; q.strokeStyle = 'rgba(0,0,0,.45)'; q.stroke(); });
    b.packs.forEach(function (p) { p.img = sprite(p, p.s); });
    for (i = 0; i < b.rows; i++) {
      var yf = y0 + b.rh * (i + 1) - b.lip, l = persp(0, yf), r = persp(W, yf);
      /* the row of stock behind, in shadow */
      var top = persp(0, yf - b.rh + b.lip); var ty = Math.max(y0, Math.min(top[1], yf - b.rh + b.lip)); g = q.createLinearGradient(0, ty, 0, l[1]); g.addColorStop(0, 'rgba(40,10,80,.42)'); g.addColorStop(0.35, 'rgba(40,10,80,.1)'); g.addColorStop(1, 'rgba(40,10,80,.04)'); q.fillStyle = g; q.fillRect(l[0], ty, r[0] - l[0], l[1] - ty);
      b.packs.forEach(function (p) { if (Math.floor(p.i / b.cols) !== i) return; var o = persp(p.x, yf); q.save(); put(q, dusk(p.img), o[0], o[1] - 1, p.s * 0.9); q.restore(); });
      /* shelf board: you see its top when it's below your eye and its underside when it's above */
      var und = l[1] > yf + b.lip; if (und) { P.poly(q, [0, yf + b.lip, W, yf + b.lip, r[0], l[1], l[0], l[1]]); q.fillStyle = 'rgba(20,0,40,.62)'; q.fill(); }
      if (l[1] < yf) { P.poly(q, [0, yf, W, yf, r[0], l[1], l[0], l[1]]); q.fillStyle = A.wood; q.fill(); g = q.createLinearGradient(0, l[1], 0, yf); g.addColorStop(0, 'rgba(20,0,40,.5)'); g.addColorStop(1, 'rgba(255,255,255,.25)'); q.fillStyle = g; q.fill(); q.lineWidth = 2; q.strokeStyle = '#000'; q.stroke(); }
      q.fillStyle = A.lip; q.fillRect(0, yf, W, b.lip); q.fillStyle = 'rgba(255,255,255,.28)'; q.fillRect(0, yf, W, 3); q.fillStyle = '#000'; q.fillRect(0, yf - 1.5, W, 3); q.fillRect(0, yf + b.lip - 1.5, W, 3);
      b.packs.forEach(function (p) { if (Math.floor(p.i / b.cols) !== i) return; var w = Math.min(p.cw * 0.52, 58); q.fillStyle = p.i % 5 === 2 ? '#fde047' : '#fff'; q.fillRect(p.x - w / 2, yf + 1, w, b.lip - 1); q.lineWidth = 1.5; q.strokeStyle = '#000'; q.strokeRect(p.x - w / 2, yf + 1, w, b.lip - 1); q.fillStyle = '#000'; q.font = '800 ' + (b.lip - 4) + 'px ' + K.FONT; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(String(10 + (p.name.charCodeAt(0) * 7 + p.i * 13) % 89), p.x, yf + b.lip / 2 + 1); });
      /* contact shadows */
      b.packs.forEach(function (p) { if (Math.floor(p.i / b.cols) !== i) return; q.fillStyle = 'rgba(15,0,40,.42)'; q.beginPath(); q.ellipse(p.x + 5 * p.s, p.y - 1, 48 * p.s, 7 * p.s, 0, 0, 7); q.fill(); });
    }
    /* sign board over the shelf */
    q.fillStyle = '#000'; q.fillRect(0, L.top - 3, W, L.fas + 6); q.fillStyle = A.lip; q.fillRect(0, L.top, W, L.fas); q.fillStyle = '#fff'; q.font = '800 ' + (L.ph ? 15 : 18) + 'px ' + K.FONT; q.textAlign = 'left'; q.textBaseline = 'middle'; q.fillText('AISLE ' + (b.lv + 1) + '  ' + A.name.toUpperCase(), L.ph ? 14 : 34, L.top + L.fas / 2 + 1);
    if (A.sway) for (i = 0; i <= 14; i++) { var bx = W * i / 14, by = L.top + L.fas + 5 + Math.abs(i % 2 - 0.5) * 8; q.beginPath(); q.arc(bx, by, 6, 0, 7); q.fillStyle = ['#ff8a1f', '#ffd21f'][i % 2]; q.fill(); q.lineWidth = 2; q.strokeStyle = '#000'; q.stroke(); }
    /* light: strip lamp at the top, darker corners */
    g = q.createRadialGradient(W / 2, y0, 10, W / 2, y0, Math.max(W, S.h) * 0.75); g.addColorStop(0, 'rgba(255,255,240,.34)'); g.addColorStop(0.45, 'rgba(255,255,240,0)'); g.addColorStop(1, 'rgba(20,0,60,.26)'); b.light = g; b.img = c;
    /* floor */
    q.fillStyle = '#2b2440'; q.fillRect(0, y1, W, L.bot); q.fillStyle = 'rgba(255,255,255,.07)'; for (i = -2; i < 12; i++) { P.poly(q, [W / 2 + (i - 5) * W * 0.14, y1, W / 2 + (i - 4.5) * W * 0.14, y1, W / 2 + (i - 4.5) * W * 0.24, S.h, W / 2 + (i - 5) * W * 0.24, S.h]); q.fill(); } q.fillStyle = '#000'; q.fillRect(0, y1 - 2, W, 4);
  }

  /* ---------- frosted glass and torch ---------- */
  var frost = null, ice = null, dark = null;
  function makeFrost() {
    var w = Math.ceil(S.w / 2), h = Math.ceil(S.h / 2), q, i; ice = K.off(w, h); q = ice.getContext('2d'); var g = q.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#eefaff'); g.addColorStop(0.5, '#cfeaf6'); g.addColorStop(1, '#eaf8ff'); q.fillStyle = g; q.fillRect(0, 0, w, h);
    var r = K.rng(5); for (i = 0; i < 900; i++) { q.fillStyle = 'rgba(255,255,255,' + (0.1 + r() * 0.4) + ')'; q.beginPath(); q.arc(r() * w, r() * h, r() * 4, 0, 7); q.fill(); }
    q.strokeStyle = 'rgba(255,255,255,.75)'; for (i = 0; i < 46; i++) { q.save(); q.translate(r() * w, r() < 0.5 ? r() * h * 0.3 : h - r() * h * 0.3); q.rotate(r() * 6); q.lineWidth = 0.8; for (var j = 0; j < 6; j++) { q.rotate(1.047); q.beginPath(); q.moveTo(0, 0); q.lineTo(9, 0); q.moveTo(5, 0); q.lineTo(7, 3); q.moveTo(5, 0); q.lineTo(7, -3); q.stroke(); } q.restore(); }
    frost = K.off(w, h); refrost(); dark = K.off(w, h);
  }
  function refrost() { if (!frost) return; var q = frost.getContext('2d'); q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, frost.width, frost.height); q.globalAlpha = 0.9; q.drawImage(ice, 0, 0); q.globalAlpha = 1; }
  function wipe(X, Y, X2, Y2) { var q = frost.getContext('2d'), n = Math.ceil(Math.hypot(X2 - X, Y2 - Y) / 14) || 1, R = (L.ph ? 46 : 62) / 2; q.globalCompositeOperation = 'destination-out'; for (var i = 1; i <= n; i++) { var a = (X + (X2 - X) * i / n) / 2, b = (Y + (Y2 - Y) * i / n) / 2, g = q.createRadialGradient(a, b, R * 0.3, a, b, R); g.addColorStop(0, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(a - R, b - R, R * 2, R * 2); } q.globalCompositeOperation = 'source-over'; }

  /* ---------- drawing ---------- */
  function swayX(b) { return b.A.sway && !K.still ? Math.sin(G.t * 1.5) * (L.ph ? 10 : 34) : 0; }
  function drawBay(b, ox, dt) {
    x.save(); x.translate(ox, 0); x.drawImage(b.img, 0, 0, S.w, S.h); var sx = swayX(b);
    b.packs.forEach(function (p) {
      if (p.gone) return; var X = p.x + sx, Y = p.y, a = 0, s = 1; if (p.no > 0) { p.no -= dt; a = Math.sin(p.no * 50) * 0.13; }
      if (G.st === 'find' && !K.still) Y -= Math.max(0, Math.sin(G.t * 1.3 + p.wob * 5) - 0.985) * 260 * p.s;
      if (p.i === G.focus && G.keys) { x.lineWidth = 8; x.strokeStyle = '#000'; x.strokeRect(X - p.cw / 2 + 2, p.y - 146 * p.s - 2, p.cw - 4, 150 * p.s); x.lineWidth = 4; x.strokeStyle = '#fde047'; x.strokeRect(X - p.cw / 2 + 2, p.y - 146 * p.s - 2, p.cw - 4, 150 * p.s); }
      if (p.show) { s = 1.08 + Math.sin(G.t * 9) * 0.04; x.save(); x.globalAlpha = 0.95; x.translate(X, Y - 66 * p.s); x.rotate(G.t * 0.7); x.fillStyle = '#fde047'; P.star(x, 12, 88 * p.s, 66 * p.s); x.fill(); x.lineWidth = 3; x.strokeStyle = '#000'; x.stroke(); x.restore(); }
      x.save(); x.translate(X, Y); x.rotate(a); x.scale(s, s); put(x, p.img, 0, 0, p.s); x.restore();
    });
    x.fillStyle = b.light; x.fillRect(0, L.top + L.fas, S.w, S.h - L.top - L.bot - L.fas); x.restore();
  }
  function clipShelf() { x.beginPath(); x.rect(0, L.top + L.fas + 3, S.w, S.h - L.top - L.fas - L.bot - 5); x.clip(); }
  function drawAll(dt) {
    if (!L || !bay || !bay.img) return; var W = S.w, H = S.h, i; x.clearRect(0, 0, W, H); x.save(); if (shake > 0) { shake -= dt; x.translate(Math.sin(shake * 70) * 5, 0); }
    var off = G.slide > 0 && old ? K.ease(1 - G.slide) : 1;
    if (off < 1) drawBay(old, -W * off, dt); drawBay(bay, off < 1 ? W * (1 - off) : 0, dt);
    var A = bay.A, px = G.ptr.x, py = G.ptr.y;
    if (A.frost && G.st !== 'idle') {
      x.save(); clipShelf(); x.globalAlpha = off; if (G.st === 'find' && dt) { var fq = frost.getContext('2d'); G.ref = (G.ref || 0) + dt; if (G.ref > 0.12) { G.ref = 0; fq.globalAlpha = 0.035; fq.drawImage(ice, 0, 0); fq.globalAlpha = 1; } }
      if (!bay.found) x.drawImage(frost, 0, 0, W, H); x.globalAlpha = 0.5; x.fillStyle = '#fff'; [[0.12, 0.06], [0.2, 0.02], [0.7, 0.09]].forEach(function (s) { P.poly(x, [W * s[0] + 120, 0, W * (s[0] + s[1]) + 120, 0, W * (s[0] + s[1]) - 120, H, W * s[0] - 120, H]); x.globalAlpha = 0.13; x.fill(); }); x.restore();
      /* door frame and handle */
      x.fillStyle = '#c9d6df'; x.strokeStyle = '#000'; x.lineWidth = 3; var fy = L.top + L.fas + 1, fh = H - L.bot - fy; [0, W - 9].forEach(function (X) { x.fillRect(X, fy, 9, fh); x.strokeRect(X, fy, 9, fh); }); P.rr(x, W - 22, fy + fh * 0.36, 11, fh * 0.28, 5); x.fillStyle = '#fff'; x.fill(); x.stroke();
    }
    if (A.dark && G.st !== 'idle' && !bay.found) {
      var q = dark.getContext('2d'), R = (L.ph ? 84 : 120) / 2; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, dark.width, dark.height); q.fillStyle = 'rgba(8,5,30,.93)'; q.fillRect(0, 0, dark.width, dark.height); q.globalCompositeOperation = 'destination-out'; var g = q.createRadialGradient(px / 2, py / 2, R * 0.35, px / 2, py / 2, R); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.7, 'rgba(0,0,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(0, 0, dark.width, dark.height);
      x.save(); clipShelf(); x.globalAlpha = off; x.drawImage(dark, 0, 0, W, H); g = x.createRadialGradient(px, py, 0, px, py, R * 2); g.addColorStop(0, 'rgba(255,240,170,.22)'); g.addColorStop(1, 'rgba(255,240,170,0)'); x.fillStyle = g; x.fillRect(px - R * 2, py - R * 2, R * 4, R * 4); x.restore();
    }
    drawTrolley(); drawGrab(dt); drawHud(); K.drawBits(S, dt);
    G.floats = G.floats.filter(function (f) { return (f.t -= dt) > 0; }); for (i = 0; i < G.floats.length; i++) { var f = G.floats[i], u = 1 - f.t / f.d; x.globalAlpha = Math.min(1, f.t * 4); txt(f.s, f.x, f.y - u * 46, f.z * Math.min(1, K.pop(u * 5)), f.c, 'center', 1); x.globalAlpha = 1; }
    if (G.st === 'intro') drawIntro(); x.restore();
  }
  function txt(s, X, Y, z, c, al, edge) { x.font = '800 ' + z + 'px ' + K.FONT; x.textAlign = al || 'left'; x.textBaseline = 'middle'; if (edge) { x.lineJoin = 'round'; x.lineWidth = z * 0.24; x.strokeStyle = '#000'; x.strokeText(s, X, Y); } x.fillStyle = c || '#000'; x.fillText(s, X, Y); }
  function trolleyAt() { return { x: S.w / 2 + (G.slide > 0 && !K.still ? Math.sin(G.slide * 3.14) * 26 : 0), y: S.h - 14 }; }
  function drawTrolley() {
    var t = trolleyAt(), k = L.ph ? 0.82 : 1, i; x.save(); x.translate(t.x, t.y); x.scale(k, k); if (G.slide > 0 && !K.still) x.rotate(-0.05 * Math.sin(G.slide * 3.14));
    G.trolley.slice(-7).forEach(function (p, j) { x.save(); x.translate(-42 + j * 14, -26 - (j % 2) * 6); x.rotate((j % 3 - 1) * 0.22); put(x, p.img, 0, 0, 0.5); x.restore(); });
    x.lineWidth = 4; x.strokeStyle = '#000'; x.lineJoin = x.lineCap = 'round'; P.poly(x, [-72, -62, 74, -62, 60, -18, -56, -18]); x.fillStyle = 'rgba(255,255,255,.34)'; x.fill(); x.lineWidth = 7; x.stroke(); x.lineWidth = 3; x.strokeStyle = '#f8fafc'; x.stroke();
    x.lineWidth = 2; for (i = -3; i < 5; i++) { x.beginPath(); x.moveTo(i * 17 - 6, -62); x.lineTo(i * 14 - 5, -18); x.stroke(); } x.beginPath(); x.moveTo(-68, -47); x.lineTo(70, -47); x.moveTo(-62, -32); x.lineTo(65, -32); x.stroke();
    x.beginPath(); x.moveTo(74, -62); x.lineTo(88, -74); x.lineTo(102, -74); x.lineWidth = 9; x.strokeStyle = '#000'; x.stroke(); x.lineWidth = 4.5; x.strokeStyle = '#f33fab'; x.stroke();
    [-42, 46].forEach(function (X) { x.beginPath(); x.arc(X, -5, 8, 0, 7); x.fillStyle = '#000'; x.fill(); x.beginPath(); x.arc(X, -5, 3, 0, 7); x.fillStyle = '#fff'; x.fill(); }); x.restore();
  }
  function hand(X, Y, s, grip) { /* a gloved hand on a long pink sleeve */
    x.save(); x.translate(X, Y); x.scale(s, s); x.lineWidth = 4; x.strokeStyle = '#000'; x.lineJoin = 'round';
    P.poly(x, [-24, 44, 24, 44, 34, 700, -34, 700]); x.fillStyle = '#f33fab'; x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.3)'; x.fillRect(-14, 50, 8, 640); P.rr(x, -29, 32, 58, 18, 5); x.fillStyle = '#fff'; x.fill(); x.stroke();
    P.rr(x, -25, -6, 50, 44, 16); x.fillStyle = '#ffcf9f'; x.fill(); x.stroke();
    for (var i = 0; i < 4; i++) { P.rr(x, -26 + i * 13, grip ? -20 : -36, 13, grip ? 30 : 44, 7); x.fillStyle = '#ffcf9f'; x.fill(); x.stroke(); }
    x.save(); x.translate(-22, 14); x.rotate(grip ? 0.5 : -0.7); P.rr(x, -9, -30, 15, 34, 7); x.fill(); x.stroke(); x.restore(); x.restore();
  }
  function drawGrab(dt) {
    var g = G.grab; if (!g) return; g.t += dt / (K.still ? 0.25 : 0.46); var t = trolleyAt(), p = g.p, X0 = g.x, Y0 = g.y, hs = L.ph ? 0.75 : 1.05, u;
    if (g.t < 0.4) { u = K.ease(g.t / 0.4); hand(t.x + (X0 - t.x) * u, S.h + 60 + (Y0 - 34 * p.s - S.h - 60) * u, hs, false); }
    else if (g.t < 1) { u = K.ease((g.t - 0.4) / 0.6); if (!g.took) { g.took = true; p.gone = true; K.noise(900, 0.09, 0.35); } var X = X0 + (t.x - X0) * u, Y = Y0 + (t.y - 20 - Y0) * u - Math.sin(u * 3.14) * 34; x.save(); x.translate(X, Y); x.rotate(-Math.sin(u * 3.14) * 0.3); put(x, p.img, 0, 0, p.s * (1 + 0.16 * Math.sin(u * 3.14)) * (1 - u) + 0.5 * u); x.restore(); hand(X, Y - 34 * p.s * (1 - u * 0.5), hs, true); }
    else { G.trolley.push(p); G.grab = null; K.noise(420, 0.12, 0.4); K.note(150, 0.1, 'sine', 0.4, 0, 80); }
  }
  function drawHud() {
    var W = S.w, h = L.top - 3, ph = L.ph; x.fillStyle = '#fff'; x.fillRect(0, 0, W, h); x.fillStyle = '#000'; x.fillRect(0, h, W, 3); if (G.st === 'idle') { txt('SHELF DASH', ph ? 14 : 34, h / 2 + 1, ph ? 34 : 46); var bs = K.get('best-timed', null); if (bs != null) { txt('Best', W - (ph ? 12 : 34), h / 2 - 14, 14, '#000', 'right'); txt(bs.toLocaleString('en-IN'), W - (ph ? 12 : 34), h / 2 + 10, 25, '#000', 'right'); } return; }
    /* the shopping card */
    var c = bay.target, n = G.st === 'find' || G.st === 'slide' || G.st === 'grab' || G.st === 'over' || G.st === 'done' ? 1 : 0, cw = ph ? 186 : 270, u = Math.min(1, K.pop(G.card * 3.4)); G.cw = cw;
    x.save(); x.translate(8 + cw / 2, h / 2); x.scale(u, u); x.fillStyle = '#000'; x.fillRect(-cw / 2 + 4, -h / 2 + 10, cw, h - 14); x.fillStyle = '#fde047'; x.fillRect(-cw / 2, -h / 2 + 6, cw, h - 14); x.lineWidth = 3; x.strokeStyle = '#000'; x.strokeRect(-cw / 2, -h / 2 + 6, cw, h - 14);
    if (n) { if (!c.card) c.card = sprite(c, 0.56 * (ph ? 0.9 : 1) * 1); var s = 0.56 * (ph ? 0.9 : 1); put(x, c.card, -cw / 2 + 36, h / 2 - 13, s); txt('FIND', -cw / 2 + 72, -13, ph ? 13 : 15); x.font = '800 24px ' + K.FONT; var z = Math.min(ph ? 23 : 34, 24 * (cw - 86) / x.measureText(c.name).width); txt(c.name, -cw / 2 + 72, 11, z); } x.restore();
    /* clock, score, combo */
    var X = 8 + cw + (ph ? 14 : 26), w = W - X - (ph ? 12 : 26);
    if (G.mode === 'timed') { var low = G.time < 6, v = K.clamp(G.time / 30, 0, 1); x.fillStyle = '#e2e8f0'; x.fillRect(X, 12, w, 16); x.fillStyle = low ? '#e8322f' : G.time > 12 ? '#5fc04a' : '#ffb01f'; x.fillRect(X, 12, w * v, 16); x.lineWidth = 3; x.strokeRect(X, 12, w, 16); txt(Math.ceil(G.time) + 's', X, h / 2 + 18, (ph ? 30 : 38) + (low ? Math.max(0, Math.sin(G.t * 12)) * 5 : 0), low ? '#c0211e' : '#000'); }
    else txt('Pack ' + Math.min(25, G.i + 1) + ' of 25', X, ph ? 24 : h / 2, ph ? 17 : 26);
    txt(Math.round(G.shown).toLocaleString('en-IN'), W - (ph ? 12 : 26), h / 2 + 18, ph ? 25 : 38, '#000', 'right');
    if (G.combo > 1) { var k = 1 + 0.35 * Math.max(0, G.cpop); x.save(); x.translate(W - (ph ? 54 : 78), L.top + L.fas / 2); x.rotate(-0.05); x.scale(k, k); x.fillStyle = '#fff'; x.fillRect(-46, -14, 92, 28); x.lineWidth = 3; x.strokeStyle = '#000'; x.strokeRect(-46, -14, 92, 28); txt('COMBO x' + G.combo, 0, 1, 15, '#000', 'center'); x.restore(); }
  }
  function drawIntro() {
    var A = bay.A, u = 1 - G.wait / 1.5, y = S.h * 0.46, k = Math.min(1, K.pop(u * 5)); x.fillStyle = 'rgba(15,8,40,' + (0.55 * Math.min(1, u * 5)) + ')'; x.fillRect(0, L.top, S.w, S.h - L.top);
    x.save(); x.translate(S.w / 2, y); x.scale(k, k); x.rotate(-0.03); var z = Math.min(S.w * 0.12, 74), w = Math.min(S.w - 24, 640); x.fillStyle = '#000'; x.fillRect(-w / 2 + 7, -62, w, 138); x.fillStyle = A.lip === '#23222b' ? '#a78bfa' : '#bef264'; x.fillRect(-w / 2, -69, w, 138); x.lineWidth = 5; x.strokeStyle = '#000'; x.strokeRect(-w / 2, -69, w, 138);
    txt('AISLE ' + (bay.lv + 1), 0, -42, 18, '#000', 'center'); txt(A.name.toUpperCase(), 0, -4, z * 0.86, '#000', 'center'); x.font = '800 17px ' + K.FONT; var q = Math.min(17, 17 * (w - 30) / x.measureText(A.tip).width); txt(A.tip, 0, 42, q, '#000', 'center'); x.restore();
  }

  /* ---------- playing ---------- */
  function next() { /* wheel the trolley to the next shelf */
    var lv = Math.floor(G.i / 5); old = bay && bay.img ? bay : null; if (old) old.packs.forEach(function (p) { p.show = false; });
    if (G.i % 5 === 0) G.order = K.shuffle(TRICKS, G.r); bay = makeBay(lv, G.order[G.i % 5], G.r); place(bay); paintBay(bay); G.focus = Math.floor(bay.cols / 2); G.card = 0; G.miss = 0;
    if (bay.A.frost) refrost(); if (bay.A.dark && !G.keys) { G.ptr.x = S.w / 2; G.ptr.y = L.eye; } if (G.keys) aim();
    if (G.i % 5 === 0) { G.trolley = []; G.st = 'intro'; G.wait = K.still ? 1.1 : 1.5; G.slide = 0; K.snd.whoosh(); K.note(392, 0.16, 'triangle', 0.3, 0.1); K.note(523, 0.22, 'triangle', 0.3, 0.22); K.say('Aisle ' + (lv + 1) + ', ' + bay.A.name + '. ' + bay.A.tip); }
    else { G.st = 'slide'; G.slide = K.still ? 0.01 : 1; K.snd.whoosh(); }
  }
  var WORD = { pillow: 'bag', pouch: 'pouch', box: 'box', jar: 'jar', squeeze: 'squeezy bottle', bottle: 'bottle', can: 'can', tub: 'tub', gable: 'carton', tube: 'tube', flask: 'bottle' };
  function desc(p) { return p.name + ', ' + p.col + ' ' + WORD[p.shape]; }
  function open() { G.st = 'find'; G.t0 = 0; K.say('Find ' + desc(bay.target)); }
  function begin(mode) {
    var c = K.link(); G.seed = c ? c.seed : K.seed(); G.dare = c; G.r = K.rng(G.seed); G.mode = mode; G.i = 0; G.time = 20; G.score = G.shown = 0; G.combo = 1; G.top = 1; G.cpop = 0; G.log = []; G.wrong = []; G.floats = []; G.trolley = []; G.keys = false; G.grab = null; G.card = 0;
    K.close(); K.root.classList.add('play'); K.focusStage(); cv.focus({ preventScroll: true }); bay = null; next();
  }
  function hit(p) {
    if (G.st !== 'find' || !p || p.gone) return; var X = p.x + swayX(bay), Y = p.y;
    if (p === bay.target) {
      var s = G.t0, gain = s < 1.2 ? 2.5 : s < 2.2 ? 2 : s < 4 ? 1 : 0.5; gain = G.miss ? 0.5 : Math.max(0.5, Math.round(gain * Math.max(0.25, 1 - Math.floor(G.i / 5) * 0.13) * 2) / 2);
      G.log.push([bay.trick, s]); if (s < 3 && !G.miss) { G.combo = Math.min(5, G.combo + 1); G.cpop = 1; } G.top = Math.max(G.top, G.combo);
      var pts = Math.round((100 + Math.max(0, 100 - s * 22)) / 10) * 10 * G.combo; G.score += pts; if (G.mode === 'timed') G.time = Math.min(30, G.time + gain);
      bay.found = true; G.grab = { p: p, x: X, y: Y, t: 0 }; G.st = 'grab'; G.wait = K.still ? 0.4 : 0.62; K.snd.good(G.combo * 2 - 2); K.buzz(18); K.bits(12 + G.combo * 3, X, Y - 70 * p.s, 240);
      G.floats.push({ s: '+' + pts, x: X, y: Y - 100 * p.s, z: L.ph ? 27 : 38, c: '#fff', t: 0.9, d: 0.9 }); if (G.mode === 'timed') G.floats.push({ s: '+' + gain + 's' + (s < 1.2 && !G.miss ? ' quick' : ''), x: G.cw + (L.ph ? 70 : 90), y: L.top + L.fas + 34, z: L.ph ? 22 : 28, c: '#bef264', t: 0.9, d: 0.9 });
      K.say('Got it. ' + s.toFixed(1) + ' seconds.');
    } else { G.miss++; G.wrong.push([p.trick, p.col === bay.target.col]); G.combo = 1; p.no = 0.4; shake = K.still ? 0 : 0.25; K.snd.bad(); K.buzz([30, 30, 30]); if (G.mode === 'timed') G.time -= 3; G.floats.push({ s: G.mode === 'timed' ? '−3s' : 'Nope', x: X, y: Y - 80 * p.s, z: L.ph ? 26 : 34, c: '#ff6b6b', t: 0.8, d: 0.8 }); K.say('That’s ' + p.name + '. Look for ' + bay.target.name + '.'); }
  }
  function packAt(X, Y) { var sx = swayX(bay), b = null; bay.packs.forEach(function (p) { if (!p.gone && Math.abs(X - p.x - sx) < p.cw / 2 && Y > p.y - bay.rh + bay.lip && Y < p.y + bay.lip + 4) b = p; }); return b; }
  var down = null;
  cv.addEventListener('pointerdown', function (e) {
    if (G.st === 'idle') return; var q = K.at(e, cv), touch = e.pointerType !== 'mouse'; G.keys = false; if (touch) { try { cv.setPointerCapture(e.pointerId); } catch (er) { /* old browser */ } }
    if (bay.A.frost && G.st === 'find') wipe(q.x, q.y, q.x, q.y); G.ptr = q; down = { x: q.x, y: q.y, far: 0 };
    if (!touch || !(bay.A.frost || bay.A.dark)) { hit(packAt(q.x, q.y)); down = null; }
  });
  cv.addEventListener('pointermove', function (e) { var q = K.at(e, cv); if (G.st === 'idle') return; if (bay.A.frost && G.st === 'find' && G.ptr.x > -99) wipe(G.ptr.x, G.ptr.y, q.x, q.y); G.ptr = q; if (down) down.far = Math.max(down.far, Math.hypot(q.x - down.x, q.y - down.y)); G.keys = false; cv.style.cursor = G.st === 'find' && packAt(q.x, q.y) ? 'pointer' : ''; });
  cv.addEventListener('pointerup', function () { if (down && down.far < 14) hit(packAt(down.x, down.y)); down = null; });
  function aim() { var p = bay.packs[G.focus]; if (!p) return; var X = p.x, Y = p.y - 60 * p.s; if (bay.A.frost) wipe(X, Y - 20, X, Y + 20); G.ptr = { x: X, y: Y }; }
  cv.addEventListener('keydown', function (e) {
    if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { pause(); return; } if (G.st !== 'find') { if (/^Arrow|^ $|^Enter$/.test(e.key)) e.preventDefault(); return; }
    var d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: bay.cols, ArrowUp: -bay.cols }[e.key];
    if (d) { e.preventDefault(); if (!G.keys) { G.keys = true; } else { var j = G.focus + d; if (j >= 0 && j < bay.packs.length) G.focus = j; } aim(); K.snd.tick(); K.say(desc(bay.packs[G.focus])); }
    else if ((e.key === 'Enter' || e.key === ' ') && G.keys) { e.preventDefault(); hit(bay.packs[G.focus]); }
  });
  function pause() { if (!/find|slide|intro|grab/.test(G.st) || G.hold) return; G.hold = true; K.over('<h2 tabindex="-1" data-f>Paused</h2><p>The clock has stopped. The shelf is hidden so nobody peeks.</p><div class="gs-btns"><button type="button" class="btn go" data-on>Carry on</button><button type="button" class="btn w" data-quit>Finish here</button></div>', 'solid'); K.$('[data-on]').onclick = function () { K.close(); G.hold = false; cv.focus({ preventScroll: true }); }; K.$('[data-quit]').onclick = function () { G.hold = false; K.close(); finish(); }; }
  K.onhide = pause; K.$('[data-pause]').onclick = pause;

  function step(dt) {
    if (!L || !bay) return; if (G.hold) return; G.t += dt; G.card = Math.min(1, G.card + dt); G.cpop = Math.max(0, (G.cpop || 0) - dt * 4); G.shown = G.shown + (G.score - G.shown) * Math.min(1, dt * 10) || 0;
    if (G.st === 'intro') { G.wait -= dt; if (G.wait <= 0) open(); }
    else if (G.st === 'slide') { G.slide -= dt / 0.42; if (G.slide <= 0) { G.slide = 0; old = null; open(); } }
    else if (G.st === 'grab') { G.wait -= dt; if (G.wait <= 0 && !G.grab) { G.i++; if (G.mode === 'calm' && G.i >= 25) finish(); else { if (G.i % 5 === 0 && G.mode === 'timed') { G.time = Math.min(30, G.time + 3); G.floats.push({ s: 'Aisle done +3s', x: S.w / 2, y: L.top + 60, z: 28, c: '#bef264', t: 1.2, d: 1.2 }); } next(); } } }
    else if (G.st === 'find') { G.t0 += dt; if (G.mode === 'timed') { var was = Math.ceil(G.time); G.time -= dt; if (G.time < 6 && Math.ceil(G.time) !== was) K.snd.tick(); if (G.time <= 0) { G.time = 0; lose(); } } }
    else if (G.st === 'over') { G.wait -= dt; if (G.wait <= 0) finish(); }
    drawAll(dt);
  }
  function lose() { G.st = 'over'; G.wait = 1.7; bay.found = true; bay.target.show = true; K.snd.end(); G.floats.push({ s: 'Time! It was here', x: S.w / 2, y: S.h * 0.42, z: L.ph ? 32 : 48, c: '#fde047', t: 1.7, d: 1.7 }); }

  function mid(a) { var s = a.slice().sort(function (p, q) { return p - q; }), k = s.length >> 1; return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2; }
  function verdict() {
    var md = TRICKS.map(function (t) { var a = G.log.filter(function (l) { return l[0] === t; }).map(function (l) { return l[1]; }); return { t: t, n: a.length, v: a.length ? mid(a) : 0 }; }).filter(function (m) { return m.n; }).sort(function (a, b) { return a.v - b.v; });
    var fell = { colour: 'Colour got you', type: 'Big letters got you', shape: 'An odd shape got you', face: 'A face got you', plain: 'You actually read names' }, how = { colour: 'a colour nobody else had', type: 'huge lettering', shape: 'an odd shape', face: 'a face on them', plain: 'nothing special about them' };
    if (G.log.length < 10 || md.length < 5) return { head: G.log.length + (G.log.length === 1 ? ' pack found' : ' packs found'), line: 'Find ten or more and we can tell you which design trick your eye falls for.', md: md };
    var a = md[0], z = md[md.length - 1], pl = md.filter(function (m) { return m.t === 'plain'; })[0], x_ = a.t === 'plain' ? z.v / Math.max(0.1, a.v) : pl.v / Math.max(0.1, a.v), line = a.t === 'plain' ? 'No trick beat a plain pack for you this time. ' : 'You found packs with ' + how[a.t] + ' in ' + a.v.toFixed(1) + ' seconds. ' + (x_ > 1.1 ? 'Plain ones took ' + x_.toFixed(1) + ' times as long.' : 'Plain ones took about the same.');
    return { head: fell[a.t], line: line, md: md, a: a };
  }
  function finish() {
    G.st = 'done'; K.root.classList.remove('play'); var v = verdict(), b = K.best(G.mode, G.score), top = Math.max.apply(0, v.md.map(function (m) { return m.v; }).concat(0.1)), same = G.wrong.filter(function (w) { return w[1]; }).length, tr = G.trolley.slice(-6);
    var dare = G.dare && G.mode === 'timed' ? (G.score > G.dare.score ? 'You beat your friend' : G.score === G.dare.score ? 'Level with your friend' : 'Your friend stays ahead') : '';
    if (b.win) K.snd.win(); var pts = G.score.toLocaleString('en-IN');
    K.result({
      kicker: dare || (b.win ? 'New best: ' + pts : pts + ' points'), big: v.head, line: v.line, seed: G.seed, score: G.score, bg: '#38bdf8', onAgain: function () { begin(G.mode); }, extra: ['Start screen', function () { home(); }],
      bars: v.md.map(function (m) { return { label: LABEL[m.t], text: m.v.toFixed(1) + ' s', v: m.v / top, c: TINT[m.t] }; }),
      html: '<p class="gs-note">' + G.log.length + ' packs, ' + (Math.floor(G.log.length / 5) + (G.log.length % 5 ? 1 : 0)) + ' aisles, best combo x' + G.top + '. Your best score is ' + b.best.toLocaleString('en-IN') + '.' + (G.wrong.length > 2 && same * 2 >= G.wrong.length ? ' ' + same + ' of your ' + G.wrong.length + ' wrong grabs were the right colour, wrong pack.' : '') + (v.a ? ' Middle time for each kind, shorter is faster.' : '') + '</p>',
      art: function (q, w, h) { q.fillStyle = '#ffe9b0'; q.fillRect(0, 0, w, h); q.fillStyle = '#ff9f45'; q.fillRect(0, h - 78, w, 20); q.fillStyle = '#e8322f'; q.fillRect(0, h - 60, w, 60); var a = (tr.length > 3 ? tr : bay.packs).slice(0, 6); a.forEach(function (p, i) { q.save(); q.translate(w * (i + 0.5) / a.length, h - 66); q.scale(1.62, 1.62); q.fillStyle = 'rgba(10,0,40,.3)'; q.beginPath(); q.ellipse(4, 0, 46, 6, 0, 0, 7); q.fill(); P.draw(q, p); q.restore(); }); },
      share: 'Shelf dash: ' + pts + ' points, ' + G.log.length + ' packs. ' + (v.a ? v.head + '.' : ''), dare: 'Same shelves, your turn'
    });
  }
  function home() {
    var c = K.link(); G.st = 'idle'; G.hold = false; G.grab = null; K.root.classList.remove('play'); bay = makeBay(0, 'plain', K.rng(29)); if (L) { place(bay); paintBay(bay); }
    K.over((c ? '<p class="gs-dare">Your friend scored ' + c.score.toLocaleString('en-IN') + ' on these shelves.</p>' : '') + '<h2>Find it. Grab it.</h2><p>We show you a pack. Spot it on the shelf before the clock runs out. Quick finds add time.</p><div class="gs-btns"><button type="button" class="btn go" data-go>Play</button><button type="button" class="gs-link" data-calm>No clock, please</button></div>', 'low');
    K.$('[data-go]').onclick = function () { begin('timed'); }; K.$('[data-calm]').onclick = function () { begin('calm'); };
  }
  K.root.hopGame = { G: G, bay: function () { return bay; }, S: S }; /* lets our own test script play the game */
  K.fonts(function () { if (G.st === 'idle') home(); }); K.loop(step);
})();
