/* Draws made-up packs on a canvas. A pack stands on (0,0), about 100 wide and 140 tall, and is built from
   {shape, c, c2, pat, let, pic, name, big, face}. Nothing here copies a real brand. */
window.PACKS = (function () {
  'use strict';
  var FONT = '"Plus Jakarta Sans",Arial,sans-serif', K = '#000';
  /* body colour, partner colour, ink for lettering */
  var COLOURS = {
    red: ['#e8322f', '#ffd23f', '#fff'], orange: ['#ff8a1f', '#fff3d6', '#000'], yellow: ['#ffd21f', '#e8322f', '#000'], lime: ['#a8e043', '#fff', '#000'], green: ['#12905a', '#ffe071', '#fff'],
    sky: ['#46c1f5', '#fff', '#000'], blue: ['#2450d8', '#ffd21f', '#fff'], purple: ['#7b3fd1', '#ffc4f1', '#fff'], pink: ['#f957b4', '#fff3d6', '#000'], cream: ['#fbeccb', '#e8322f', '#000'], teal: ['#0fa8a0', '#fff', '#000'], black: ['#23222b', '#ffd21f', '#fff'], white: ['#ffffff', '#2450d8', '#000']
  };
  var PATTERNS = ['burst', 'stripes', 'dots', 'waves', 'check', 'zig', 'half', 'band', 'arc', 'slant'];
  var LETTERS = ['bar', 'badge', 'slant', 'stack', 'arch', 'outline'];
  var PICS = ['chilli', 'tomato', 'chip', 'corn', 'lemon', 'leaf', 'milk', 'berry', 'nut', 'garlic', 'cookie', 'mango'];
  /* front = area for the artwork [x, y, w, h]; round = shaded like a cylinder */
  var SHAPES = {
    pillow: { w: 88, h: 124, front: [-37, -106, 74, 88] }, pouch: { w: 86, h: 126, front: [-36, -102, 72, 88] }, box: { w: 84, h: 122, front: [-42, -122, 68, 122] },
    jar: { w: 70, h: 98, front: [-33, -68, 66, 56], round: 1 }, squeeze: { w: 56, h: 134, front: [-26, -88, 52, 74], round: 1 }, bottle: { w: 50, h: 138, front: [-24, -70, 48, 58], round: 1 },
    can: { w: 62, h: 104, front: [-31, -94, 62, 84], round: 1 }, tub: { w: 80, h: 78, front: [-35, -62, 70, 56], round: 1 }, gable: { w: 66, h: 134, front: [-33, -100, 54, 98] }, tube: { w: 54, h: 136, front: [-27, -118, 54, 112], round: 1 }, flask: { w: 54, h: 126, front: [-26, -84, 52, 64], round: 1 }
  };
  function rr(x, X, Y, W, H, r) { x.beginPath(); x.roundRect ? x.roundRect(X, Y, W, H, r) : x.rect(X, Y, W, H); }
  function poly(x, a) { x.beginPath(); for (var i = 0; i < a.length; i += 2) i ? x.lineTo(a[i], a[i + 1]) : x.moveTo(a[0], a[1]); x.closePath(); }
  function star(x, n, R, r) { x.beginPath(); for (var i = 0; i < n * 2; i++) { var a = Math.PI * i / n - Math.PI / 2, d = i % 2 ? r : R; x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * d, Math.sin(a) * d); } x.closePath(); }

  /* outline of the printed body */
  function body(x, s) {
    x.beginPath();
    if (s === 'pillow') { var i; x.moveTo(-41, -122); for (i = 0; i < 14; i++) x.lineTo(-41 + (i + 0.5) * 82 / 14, -124.5), x.lineTo(-41 + (i + 1) * 82 / 14, -122); x.quadraticCurveTo(37, -100, 42, -62); x.quadraticCurveTo(43, -26, 41, -2); for (i = 13; i >= 0; i--) x.lineTo(-41 + (i + 0.5) * 82 / 14, 0.5), x.lineTo(-41 + i * 82 / 14, -2); x.quadraticCurveTo(-43, -26, -42, -62); x.quadraticCurveTo(-37, -100, -41, -122); }
    else if (s === 'pouch') { x.moveTo(-38, -126); x.lineTo(38, -126); x.lineTo(39, -108); x.quadraticCurveTo(37, -60, 43, -8); x.quadraticCurveTo(42, 0, 34, 0); x.lineTo(-34, 0); x.quadraticCurveTo(-42, 0, -43, -8); x.quadraticCurveTo(-37, -60, -39, -108); }
    else if (s === 'box') x.rect(-42, -122, 68, 122);
    else if (s === 'jar') { x.moveTo(-27, -84); x.lineTo(27, -84); x.quadraticCurveTo(35, -82, 35, -70); x.lineTo(35, -10); x.quadraticCurveTo(35, 0, 25, 0); x.lineTo(-25, 0); x.quadraticCurveTo(-35, 0, -35, -10); x.lineTo(-35, -70); x.quadraticCurveTo(-35, -82, -27, -84); }
    else if (s === 'squeeze') { x.moveTo(-14, -106); x.lineTo(14, -106); x.bezierCurveTo(28, -100, 28, -84, 25, -62); x.bezierCurveTo(24, -44, 29, -26, 27, -6); x.quadraticCurveTo(26, 0, 20, 0); x.lineTo(-20, 0); x.quadraticCurveTo(-26, 0, -27, -6); x.bezierCurveTo(-29, -26, -24, -44, -25, -62); x.bezierCurveTo(-28, -84, -28, -100, -14, -106); }
    else if (s === 'bottle') { x.moveTo(-8, -124); x.lineTo(8, -124); x.lineTo(9, -100); x.bezierCurveTo(12, -86, 25, -88, 25, -68); x.lineTo(25, -7); x.quadraticCurveTo(25, 0, 18, 0); x.lineTo(-18, 0); x.quadraticCurveTo(-25, 0, -25, -7); x.lineTo(-25, -68); x.bezierCurveTo(-25, -88, -12, -86, -9, -100); }
    else if (s === 'can') { x.moveTo(-26, -104); x.lineTo(26, -104); x.lineTo(31, -96); x.lineTo(31, -8); x.lineTo(26, 0); x.lineTo(-26, 0); x.lineTo(-31, -8); x.lineTo(-31, -96); }
    else if (s === 'tub') { x.moveTo(-37, -66); x.lineTo(37, -66); x.lineTo(30, -4); x.quadraticCurveTo(29, 0, 25, 0); x.lineTo(-25, 0); x.quadraticCurveTo(-29, 0, -30, -4); }
    else if (s === 'gable') x.rect(-33, -100, 54, 100);
    else if (s === 'tube') { x.moveTo(-27, -122); x.lineTo(27, -122); x.lineTo(27, -5); x.quadraticCurveTo(0, 3, -27, -5); }
    else { x.moveTo(-10, -112); x.lineTo(10, -112); x.bezierCurveTo(12, -100, 27, -102, 27, -84); x.lineTo(27, -8); x.quadraticCurveTo(27, 0, 20, 0); x.lineTo(-20, 0); x.quadraticCurveTo(-27, 0, -27, -8); x.lineTo(-27, -84); x.bezierCurveTo(-27, -102, -12, -100, -10, -112); }
    x.closePath();
  }
  function pattern(x, p, f) {
    var X = f[0], Y = f[1], W = f[2], H = f[3], cx = X + W / 2, cy = Y + H / 2, i, j; x.fillStyle = p.c2;
    switch (p.pat) {
      case 'burst': x.globalAlpha = 0.75; for (i = 0; i < 16; i += 2) { x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, 160, i * Math.PI / 8, (i + 1) * Math.PI / 8); x.fill(); } break;
      case 'stripes': for (i = -60; i < 60; i += 14) x.fillRect(i, -150, 6, 160); break;
      case 'dots': for (i = 0; i < 9; i++) for (j = 0; j < 13; j++) { x.beginPath(); x.arc(-48 + i * 13 + (j % 2) * 6.5, -146 + j * 12, 3, 0, 7); x.fill(); } break;
      case 'waves': for (j = 0; j < 3; j++) { x.beginPath(); x.moveTo(-60, 10); x.lineTo(-60, Y + H * (0.62 + j * 0.13)); for (i = -60; i < 60; i += 20) x.quadraticCurveTo(i + 5, Y + H * (0.62 + j * 0.13) - 9, i + 10, Y + H * (0.62 + j * 0.13)), x.quadraticCurveTo(i + 15, Y + H * (0.62 + j * 0.13) + 9, i + 20, Y + H * (0.62 + j * 0.13)); x.lineTo(60, 10); x.globalAlpha = 0.45 + j * 0.25; x.fill(); } break;
      case 'check': for (i = 0; i < 11; i++) for (j = 0; j < 3; j++) if ((i + j) % 2) x.fillRect(-55 + i * 10, Y + H - 28 + j * 10, 10, 10); break;
      case 'zig': x.beginPath(); x.moveTo(-60, Y - 60); x.lineTo(-60, Y + 16); for (i = -60; i < 60; i += 12) x.lineTo(i + 6, Y + 6), x.lineTo(i + 12, Y + 16); x.lineTo(60, Y - 60); x.fill(); break;
      case 'half': x.fillRect(-60, Y + H * 0.52, 120, H); break;
      case 'band': x.fillRect(-60, Y + H * 0.34, 120, H * 0.4); break;
      case 'arc': x.beginPath(); x.arc(cx, Y + H + 14, W * 0.72, 0, 7); x.fill(); break;
      default: poly(x, [-60, Y + H * 0.95, 60, Y + H * 0.42, 60, 20, -60, 20]); x.fill();
    }
    x.globalAlpha = 1;
  }
  /* small food pictures, about 30 wide, centred on 0,0 */
  function pic(x, n) {
    x.lineWidth = 2.2; x.strokeStyle = K; x.lineJoin = x.lineCap = 'round';
    function go(c) { x.fillStyle = c; x.fill(); x.stroke(); }
    if (n === 'chilli') { x.beginPath(); x.moveTo(-13, -9); x.bezierCurveTo(-3, -15, 4, -3, 17, 9); x.bezierCurveTo(3, 13, -13, 7, -13, -9); go('#e8322f'); x.beginPath(); x.moveTo(-15, -14); x.lineTo(-10, -9); x.lineWidth = 4; x.strokeStyle = '#12905a'; x.stroke(); }
    else if (n === 'tomato') { x.beginPath(); x.ellipse(0, 2, 15, 13, 0, 0, 7); go('#f04438'); x.translate(0, -9); star(x, 5, 8, 3); go('#2fa866'); }
    else if (n === 'chip') { x.beginPath(); x.moveTo(-15, 4); x.bezierCurveTo(-13, -15, 10, -17, 15, -3); x.bezierCurveTo(16, 13, -10, 17, -15, 4); go('#ffc845'); x.beginPath(); x.moveTo(-9, 1); x.quadraticCurveTo(0, -8, 9, -2); x.stroke(); }
    else if (n === 'corn') { x.beginPath(); x.ellipse(0, -3, 8, 14, 0, 0, 7); go('#ffd21f'); x.beginPath(); x.moveTo(-3, -14); x.lineTo(-3, 6); x.moveTo(3, -14); x.lineTo(3, 6); x.lineWidth = 1.2; x.stroke(); x.lineWidth = 2.2; x.beginPath(); x.moveTo(0, 15); x.quadraticCurveTo(-15, 8, -11, -6); x.quadraticCurveTo(-3, 2, 0, 8); x.quadraticCurveTo(3, 2, 11, -6); x.quadraticCurveTo(15, 8, 0, 15); go('#5fc04a'); }
    else if (n === 'lemon') { x.rotate(-0.4); x.beginPath(); x.moveTo(-18, 0); x.quadraticCurveTo(-10, -13, 0, -12); x.quadraticCurveTo(10, -13, 18, 0); x.quadraticCurveTo(10, 13, 0, 12); x.quadraticCurveTo(-10, 13, -18, 0); go('#ffe033'); }
    else if (n === 'leaf') { x.beginPath(); x.moveTo(-12, 13); x.bezierCurveTo(-20, -8, 0, -18, 16, -14); x.bezierCurveTo(17, 5, 4, 16, -12, 13); go('#4fc36a'); x.beginPath(); x.moveTo(-12, 13); x.lineTo(7, -6); x.stroke(); }
    else if (n === 'milk') { x.beginPath(); x.moveTo(0, -17); x.bezierCurveTo(4, -7, 13, 0, 11, 7); x.bezierCurveTo(8, 18, -8, 18, -11, 7); x.bezierCurveTo(-13, 0, -4, -7, 0, -17); go('#fff'); }
    else if (n === 'berry') { x.beginPath(); x.moveTo(0, 16); x.bezierCurveTo(-20, 2, -15, -11, 0, -8); x.bezierCurveTo(15, -11, 20, 2, 0, 16); go('#f43f72'); x.translate(0, -9); star(x, 5, 8, 3); go('#2fa866'); }
    else if (n === 'nut') { x.beginPath(); x.moveTo(0, -16); x.bezierCurveTo(14, -10, 13, 14, 0, 16); x.bezierCurveTo(-13, 14, -14, -10, 0, -16); go('#c98142'); x.beginPath(); x.moveTo(0, -10); x.quadraticCurveTo(4, 2, 0, 10); x.stroke(); }
    else if (n === 'garlic') { x.beginPath(); x.moveTo(-2, -17); x.quadraticCurveTo(0, -8, 9, -3); x.bezierCurveTo(19, 6, 8, 16, 0, 14); x.bezierCurveTo(-8, 16, -19, 6, -9, -3); x.quadraticCurveTo(-3, -8, -5, -16); x.closePath(); go('#fff4e6'); x.beginPath(); x.moveTo(0, -5); x.lineTo(0, 13); x.stroke(); }
    else if (n === 'cookie') { x.beginPath(); x.arc(0, 0, 14, 0, 7); go('#dda15e'); [[-5, -5], [5, -3], [-3, 6], [7, 6]].forEach(function (d) { x.beginPath(); x.arc(d[0], d[1], 2.4, 0, 7); x.fillStyle = '#4a2a18'; x.fill(); }); }
    else { x.beginPath(); x.moveTo(-3, -13); x.bezierCurveTo(17, -15, 18, 9, 3, 14); x.bezierCurveTo(-14, 17, -19, 0, -9, -8); x.quadraticCurveTo(-7, -12, -3, -13); go('#ffab2e'); x.beginPath(); x.moveTo(-3, -13); x.quadraticCurveTo(3, -21, 11, -17); x.lineWidth = 3.6; x.strokeStyle = '#12905a'; x.stroke(); }
  }
  function size(x, t, W, max) { x.font = '800 20px ' + FONT; return Math.min(max, 20 * W / x.measureText(t).width); }
  function line(x, t, X, Y, s, fill, edge) { x.font = '800 ' + s + 'px ' + FONT; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; if (edge) { x.lineWidth = Math.max(2.4, s * 0.26); x.strokeStyle = edge; x.strokeText(t, X, Y); } x.fillStyle = fill; x.fillText(t, X, Y); }
  function word(x, p, f) {
    var W = f[2] - 8, cx = f[0] + f[2] / 2, H = f[3], n = p.name, y = f[1] + H * (H < 60 ? 0.19 : 0.27), s;
    if (p.big) { /* the shouting pack: name in two rows across most of the front */
      var k = Math.ceil(n.length / 2), a = n.slice(0, k), b = n.slice(k); s = Math.min(size(x, a, f[2] - 5, H * 0.5), size(x, b, f[2] - 5, H * 0.5));
      line(x, a, cx + 1.6, f[1] + H * 0.27 + 2, s, K, K); line(x, b, cx + 1.6, f[1] + H * 0.27 + s * 0.94 + 2, s, K, K); line(x, a, cx, f[1] + H * 0.27, s, '#fff', K); line(x, b, cx, f[1] + H * 0.27 + s * 0.94, s, '#fff', K); return;
    }
    W *= 0.86; s = size(x, n, W, 13);
    if (p.let === 'bar') { x.fillStyle = K; x.fillRect(f[0] - 2, y - s * 0.78, f[2] + 4, s * 1.56); line(x, n, cx, y + 0.6, s, '#fff'); }
    else if (p.let === 'badge') { x.beginPath(); x.ellipse(cx, y, W * 0.56, s * 1.05, 0, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 2.2; x.strokeStyle = K; x.stroke(); line(x, n, cx, y + 0.6, s * 0.84, K); }
    else if (p.let === 'slant') { x.save(); x.translate(cx, y); x.rotate(-0.17); line(x, n, 0, 0, s, '#fff', K); x.restore(); }
    else if (p.let === 'stack') { x.fillStyle = '#fff'; x.fillRect(cx - W * 0.5, y - s, W, s * 2.1); x.lineWidth = 2; x.strokeStyle = K; x.strokeRect(cx - W * 0.5, y - s, W, s * 2.1); line(x, n, cx, y - s * 0.22, s * 0.86, K); x.fillStyle = p.c; x.fillRect(cx - W * 0.36, y + s * 0.42, W * 0.72, 2.6); }
    else if (p.let === 'arch') { var i, m = n.length, at = -W / 2, wd; x.font = '800 ' + s + 'px ' + FONT; wd = x.measureText(n).width; at = -wd / 2; for (i = 0; i < m; i++) { x.font = '800 ' + s + 'px ' + FONT; var cw = x.measureText(n[i]).width, u = (at + cw / 2) / wd * 5; at += cw; x.save(); x.translate(cx + u / 5 * wd, y + u * u * 0.9 - 2); x.rotate(u * 0.11); line(x, n[i], 0, 0, s, '#fff', K); x.restore(); } }
    else line(x, n, cx, y, s, '#fff', K);
  }
  function face(x, X, Y, s) { /* a mascot stares back at you */
    x.save(); x.translate(X, Y); x.scale(s, s); x.lineWidth = 2.6; x.strokeStyle = K;
    x.beginPath(); x.arc(0, 0, 23, 0, 7); x.fillStyle = '#ffe9a8'; x.fill(); x.stroke();
    [-9, 9].forEach(function (e) { x.beginPath(); x.ellipse(e, -5, 7.5, 9, 0, 0, 7); x.fillStyle = '#fff'; x.fill(); x.stroke(); x.beginPath(); x.arc(e + (e < 0 ? 2 : -2), -3, 3.8, 0, 7); x.fillStyle = K; x.fill(); });
    x.beginPath(); x.moveTo(-10, 8); x.quadraticCurveTo(0, 21, 10, 8); x.closePath(); x.fillStyle = '#e8322f'; x.fill(); x.stroke(); x.restore();
  }
  function shade(x, s, S) {
    var g, w = S.w / 2;
    if (S.round) { g = x.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, 'rgba(10,0,40,.38)'); g.addColorStop(0.2, 'rgba(10,0,40,.05)'); g.addColorStop(0.3, 'rgba(255,255,255,.42)'); g.addColorStop(0.42, 'rgba(255,255,255,0)'); g.addColorStop(0.72, 'rgba(10,0,40,.06)'); g.addColorStop(1, 'rgba(10,0,40,.46)'); x.fillStyle = g; x.fillRect(-w - 4, -150, S.w + 8, 160); return; }
    if (s === 'pillow' || s === 'pouch') {
      g = x.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, 'rgba(10,0,40,.34)'); g.addColorStop(0.16, 'rgba(255,255,255,.34)'); g.addColorStop(0.34, 'rgba(255,255,255,0)'); g.addColorStop(0.75, 'rgba(10,0,40,0)'); g.addColorStop(0.9, 'rgba(10,0,40,.2)'); g.addColorStop(1, 'rgba(10,0,40,.4)'); x.fillStyle = g; x.fillRect(-w - 4, -150, S.w + 8, 160);
      x.lineCap = 'round'; x.lineWidth = 3; x.strokeStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.moveTo(-31, -96); x.quadraticCurveTo(-35, -70, -32, -40); x.stroke();
      x.lineWidth = 2; x.strokeStyle = 'rgba(10,0,40,.22)'; x.beginPath(); x.moveTo(30, -104); x.lineTo(20, -92); x.moveTo(34, -20); x.lineTo(24, -30); x.moveTo(-34, -12); x.lineTo(-25, -24); x.stroke();
      if (s === 'pillow') { x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(-50, -126, 100, 12); x.fillRect(-50, -11, 100, 12); x.fillStyle = 'rgba(10,0,40,.16)'; for (var i = -44; i < 44; i += 4) { x.fillRect(i, -126, 1.6, 12); x.fillRect(i, -11, 1.6, 12); } }
      else { x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(-50, -127, 100, 9); x.fillStyle = 'rgba(10,0,40,.4)'; x.fillRect(-50, -112, 100, 1.8); x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(-50, -110, 100, 1.8); x.fillStyle = 'rgba(10,0,40,.2)'; x.beginPath(); x.ellipse(0, 3, 40, 9, 0, 0, 7); x.fill(); }
      return;
    }
    g = x.createLinearGradient(0, -124, 0, 0); g.addColorStop(0, 'rgba(255,255,255,.24)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(10,0,40,.16)'); x.fillStyle = g; x.fillRect(-50, -150, 110, 160);
  }
  /* sides, lids and caps */
  function extra(x, p, s) {
    x.lineWidth = 3; x.strokeStyle = K; x.lineJoin = 'round'; var c2 = p.cap || p.c2;
    function f(c) { x.fillStyle = c; x.fill(); x.stroke(); } function dim(a) { x.fillStyle = 'rgba(10,0,40,' + a + ')'; x.fill(); }
    if (s === 'box') { poly(x, [26, -122, 42, -128, 42, -8, 26, 0]); f(p.c); dim(0.32); x.stroke(); poly(x, [-42, -122, -28, -128, 42, -128, 26, -122]); f(p.c); x.fillStyle = 'rgba(255,255,255,.35)'; x.fill(); x.stroke(); }
    else if (s === 'gable') { poly(x, [21, -100, 33, -105, 33, -7, 21, 0]); f(p.c); dim(0.32); x.stroke(); poly(x, [-33, -100, -26, -124, 27, -124, 21, -100]); f(p.c); x.fillStyle = 'rgba(255,255,255,.3)'; x.fill(); x.stroke(); poly(x, [21, -100, 27, -124, 33, -105]); f(p.c); dim(0.42); x.stroke(); rr(x, -26, -135, 53, 12, 1); f('#fff'); if (p.capd !== false) { x.beginPath(); x.ellipse(-4, -112, 9, 6.5, 0, 0, 7); f(c2); } }
    else if (s === 'jar') { rr(x, -31, -98, 62, 17, 3); f(c2); x.fillStyle = 'rgba(10,0,40,.18)'; for (var i = -26; i < 30; i += 6) x.fillRect(i, -95, 2, 12); }
    else if (s === 'squeeze') { rr(x, -15, -114, 30, 10, 2); f(c2); poly(x, [-10, -114, -4, -134, 4, -134, 10, -114]); f(c2); }
    else if (s === 'bottle') { rr(x, -11, -139, 22, 17, 2); f(c2); }
    else if (s === 'can') { x.beginPath(); x.ellipse(0, -104, 26, 5, 0, 0, 7); f('#dfe5ec'); x.beginPath(); x.ellipse(0, -104, 9, 2, 0, 0, 7); x.lineWidth = 1.8; x.stroke(); }
    else if (s === 'tub') { rr(x, -40, -77, 80, 13, 4); f(c2); }
    else if (s === 'tube') { rr(x, -29, -136, 58, 16, 4); f(c2); }
    else if (s === 'flask') { rr(x, -12, -126, 24, 15, 2); f(c2); x.fillStyle = 'rgba(10,0,40,.2)'; for (var j = -8; j < 10; j += 4) x.fillRect(j, -124, 1.6, 11); }
  }
  /* o.flat = one solid colour with only a name, used by the colour game */
  function draw(x, o) {
    var s = o.shape, S = SHAPES[s], q = COLOURS[o.col] || [o.c, o.c2 || '#fff', '#000'], p = { c: o.c || q[0], c2: o.c2 || q[1], cap: o.cap, pat: o.pat, let: o.let, name: o.name || '', big: o.big }, f = S.front;
    x.save(); x.lineJoin = 'round';
    x.save(); body(x, s); x.fillStyle = p.c; x.fill(); x.clip();
    if (!o.flat) {
      pattern(x, p, f);
      if (!o.big) { x.save(); x.translate(f[0] + f[2] / 2, f[1] + f[3] * (f[3] < 60 ? 0.69 : 0.7)); var k = Math.min(1.25, f[3] / 80, f[2] / 44); if (o.face) { x.restore(); face(x, f[0] + f[2] / 2, f[1] + f[3] * 0.7, Math.min(1.25, f[3] / 80, f[2] / 50)); } else { x.beginPath(); x.arc(0, 0, 20 * k, 0, 7); x.fillStyle = '#fff'; x.globalAlpha = 0.9; x.fill(); x.globalAlpha = 1; x.scale(k * 0.94, k * 0.94); pic(x, o.pic); x.restore(); } }
      if (p.name) word(x, p, f);
    } else if (p.name) { var z = size(x, p.name, f[2] - 14, 17); line(x, p.name, f[0] + f[2] / 2, f[1] + f[3] * 0.4, z, o.ink || '#fff'); x.fillStyle = o.ink || '#fff'; x.fillRect(f[0] + f[2] * 0.3, f[1] + f[3] * 0.4 + z * 0.8, f[2] * 0.4, 2.4); }
    if (o.shade !== false) shade(x, s, S);
    x.restore(); body(x, s); x.lineWidth = 3.2; x.strokeStyle = K; x.stroke(); extra(x, p, s); x.restore();
  }
  var NAMES = ['ZUBBO', 'PLIMBO', 'WOTTLE', 'MUNJO', 'GRIBLY', 'NOMPA', 'ODDLO', 'YUBBLE', 'KROTI', 'DAPPU', 'VIMBLE', 'SNURF', 'TOZZO', 'HAPNU', 'LUMBI', 'RUKKO', 'CHIMLI', 'BEZZO', 'FRIBBO', 'GONDU', 'WIBBIT', 'DOONKI', 'PAKARU', 'ZIMPA', 'QUINDO', 'BLORPO', 'MIZZU', 'TUPLO', 'KEFTU', 'JARBO', 'SPONDO', 'OZZLE', 'FLUNZO', 'HUMBRI', 'VOOPA', 'TRINKU', 'BOOMLI', 'GLUMPO', 'RAZZU', 'EPPLO'];
  return { draw: draw, body: body, SHAPES: SHAPES, COLOURS: COLOURS, PATTERNS: PATTERNS, LETTERS: LETTERS, PICS: PICS, NAMES: NAMES, face: face, pic: pic, rr: rr, poly: poly, star: star };
})();
