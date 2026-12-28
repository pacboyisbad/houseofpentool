/* Box folding test: which box does the flat sheet make? Runs on /tools/fold-the-box-puzzle */
(function () {
  'use strict';
  var K = HOP('fold-the-box-puzzle', 'Box folding test'), F = window.FOLDKIT(), C = ['#fde047', '#38bdf8', '#f957b4', '#bef264', '#fdba74', '#c4b5fd'];
  var SET = { cube: 'Cubes', carton: 'Real cartons', mix: 'Mixed' }, LV = ['Warm-up', 'Watch which way up', 'Tricky'];
  var NM = { dot: 'spot', ring: 'ring', star: 'star', plus: 'plus', gem: 'diamond', sun: 'sun', arrow: 'arrow', leaf: 'leaf', R: 'letter R', cup: 'cup' };
  var PIC = { dot: '<circle r=".22"/>', ring: '<path d="M.26 0A.26.26 0 1 1-.26 0 .26.26 0 1 1 .26 0ZM.13 0A.13.13 0 1 0-.13 0 .13.13 0 1 0 .13 0Z" fill-rule="evenodd"/>', star: '<path d="M0-.32.09-.09.32 0 .09.09 0 .32-.09.09-.32 0-.09-.09Z"/>', plus: '<path d="M-.09-.28h.18v.19h.19v.18h-.19v.19h-.18v-.19h-.19v-.18h.19Z"/>', gem: '<path d="M0-.3.3 0 0 .3-.3 0ZM0-.14-.14 0 0 .14.14 0Z" fill-rule="evenodd"/>', sun: '<circle r=".13"/><path d="M0-.32V-.2M0 .2V.32M-.32 0H-.2M.2 0H.32M-.23-.23-.14-.14M.14.14.23.23M.23-.23.14-.14M-.14.14-.23.23" stroke="#000" stroke-width=".07"/>', arrow: '<path d="M0-.32.24-.04H.09V.3H-.09V-.04H-.24Z"/>', leaf: '<path d="M-.2.3C-.36-.06-.06-.3.28-.3.3.06.1.26-.12.2L-.16.32Z"/>', R: '<path d="M-.18.3V-.3H.05Q.22-.3.22-.12.22.02.08.05L.24.3H.08L-.05.07V.3ZM-.05-.06H.03Q.09-.06.09-.12T.03-.18H-.05Z" fill-rule="evenodd"/>', cup: '<path d="M-.24-.2H.14V-.12H.2Q.32-.12.32 0T.2.12H.14V.16Q.14.24.06.24H-.16Q-.24.24-.24.16ZM.14-.04V.04H.2Q.24.04.24 0T.2-.04Z" fill-rule="evenodd"/>' };
  K.box.innerHTML = '<div class="fg"><div class="fg-h"><div class="gs-tabs" role="group" aria-label="How to play"><button type="button" data-m="practice">Practice</button><button type="button" data-m="time">60 seconds</button><button type="button" data-m="exam">Exam</button></div><i></i>' + K.muteBtn() + '</div><div class="fg-s"><span data-l></span><span data-c></span><span data-r></span></div><div class="fg-m"><div class="fg-3" tabindex="0" role="img"></div><p class="fg-t" data-tip></p><label class="fg-f"><span data-fl>Peek: fold it halfway</span><input type="range" min="0" max="100" value="0" aria-label="Fold the sheet"></label></div><div class="fg-o" role="group" aria-label="Pick a box"></div><div class="fg-a" data-a></div></div><div class="fg-bits"><canvas class="full"></canvas></div>';
  var S = K.canvas(K.$('.fg-bits canvas')), view = K.$('.fg-3'), sl = K.$('.fg-f input'), G = null, M = null, still = K.still;

  /* ---------- drawing the choices ---------- */
  function face(f, m) { return '<g transform="matrix(' + m.map(function (x) { return x.toFixed(4); }).join(' ') + ')"><rect width="' + f.w + '" height="' + f.h + '" fill="' + C[f.c] + '" stroke="#000" stroke-width=".045"/><g transform="translate(' + f.w / 2 + ' ' + f.h / 2 + ') rotate(' + (f.q || 0) * 90 + ')">' + PIC[f.a] + '</g>' + (m.dim ? '<rect width="' + f.w + '" height="' + f.h + '" fill="#1e0a46" opacity="' + m.dim + '"/>' : '') + '</g>'; }
  function pj(v) { return [(v[0] - v[2]) * 0.866, v[1] + (v[0] + v[2]) * 0.5]; }
  function solid(v) {
    var b = [1e9, 1e9, -1e9, -1e9], ks = Object.keys(v); ks.forEach(function (k) { var f = v[k]; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (c) { var p = pj(f.O.map(function (o, j) { return o + f.U[j] * f.w * c[0] + f.V[j] * f.h * c[1]; })); b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); });
    return '<svg viewBox="' + [b[0] - 0.06, b[1] - 0.06, b[2] - b[0] + 0.12, b[3] - b[1] + 0.12].join(' ') + '" aria-hidden="true" stroke-linejoin="round">' + ks.map(function (k) { var f = v[k], m = pj(f.U).concat(pj(f.V), pj(f.O)); m.dim = { right: 0.2, front: 0.05, top: 0 }[k]; return face(f, m); }).join('') + '</svg>';
  }
  function flapAt(P, q) { var p = P.o[q.p]; return q.s === 'l' ? [p.X - q.w, p.Y] : q.s === 'r' ? [p.X + p.w, p.Y] : q.s === 't' ? [p.X, p.Y - q.h] : [p.X, p.Y + p.h]; }
  function cut(q) { var w = q.w, g = q.h, i = Math.min(w, g) * 0.35; return q.s === 'l' ? 'M' + w + ' 0L0 ' + i + 'V' + (g - i) + 'L' + w + ' ' + g + 'Z' : q.s === 't' ? 'M0 ' + g + 'L' + i + ' 0H' + (w - i) + 'L' + w + ' ' + g + 'Z' : 'M0 0L' + i + ' ' + g + 'H' + (w - i) + 'L' + w + ' 0Z'; }
  function bounds(P) { var a = [1e9, 1e9, -1e9, -1e9]; function put(x, y, w, g) { a = [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x + w), Math.max(a[3], y + g)]; } Object.keys(P.o).forEach(function (k) { var f = P.o[k]; put(f.X, f.Y, f.w, f.h); }); (P.ps.flaps || []).forEach(function (q) { var p = flapAt(P, q); put(p[0], p[1], q.w, q.h); }); return a; }

  /* ---------- the sheet itself: real nested panels turning on their creases ---------- */
  function mul(a, b) { var r = []; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) r.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]); return r; }
  function rot(ax, d) { var c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return ax === 'X' ? [1, 0, 0, 0, c, -s, 0, s, c] : [c, 0, s, 0, 1, 0, -s, 0, c]; }
  /* the turn that brings the finished box round to match the right answer, as an axis and an angle */
  function match(P) {
    var v = P.show.filter(function (z) { return z.ok; })[0].v.front, f = P.o[v.id], m = [], i, j; function n(q) { return [q.U[1] * q.V[2] - q.U[2] * q.V[1], q.U[2] * q.V[0] - q.U[0] * q.V[2], q.U[0] * q.V[1] - q.U[1] * q.V[0]]; } var a = [v.U, v.V, n(v)], b = [f.U, f.V, n(f)];
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) m.push(a[0][i] * b[0][j] + a[1][i] * b[1][j] + a[2][i] * b[2][j]);
    var w = Math.acos(K.clamp((m[0] + m[4] + m[8] - 1) / 2, -1, 1)), x = [m[7] - m[5], m[2] - m[6], m[3] - m[1]]; if (w < 0.01) return [0, 1, 0, 0]; if (w > 3.1) { x = [0, 4, 8].map(function (k) { return Math.sqrt(Math.max(0, (m[k] + 1) / 2)); }); if (x[0] > 0.1) { x[1] *= m[1] < 0 ? -1 : 1; x[2] *= m[2] < 0 ? -1 : 1; } else if (x[1] > 0.1) x[2] *= m[5] < 0 ? -1 : 1; }
    var l = Math.hypot(x[0], x[1], x[2]); return [x[0] / l, x[1] / l, x[2] / l, w * 180 / Math.PI];
  }
  function about(q, d) { var a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), k = 1 - c, x = q[0], y = q[1], z = q[2]; return [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k]; }
  function model(P) {
    view.innerHTML = '<div class="fg-g"></div><div class="fg-r"></div>'; var root = view.lastChild, ground = view.firstChild, b = bounds(P), W = view.clientWidth, H = view.clientHeight, s = Math.min(W * 0.9 / (b[2] - b[0]), (H - 16) * 0.92 / (b[3] - b[1])), all = [], dom = {};
    function mk(q, inner, flap) {
      var d = document.createElement('div'), w = q.w * s, g = q.h * s, p = q.p == null ? null : P.o[q.p], bx = 'viewBox="0 0 ' + q.w + ' ' + q.h + '"', sh = flap ? '<path d="' + cut(q) + '" class="sh"/>' : '<rect width="' + q.w + '" height="' + q.h + '" class="sh"/>';
      d.style.cssText = 'width:' + w + 'px;height:' + g + 'px;' + (!p ? '' : q.s === 'r' ? 'left:' + p.w * s + 'px;top:0;transform-origin:0 0' : q.s === 'l' ? 'left:' + -w + 'px;top:0;transform-origin:100% 0' : q.s === 't' ? 'left:0;top:' + -g + 'px;transform-origin:0 100%' : 'left:0;top:' + p.h * s + 'px;transform-origin:0 0');
      d.innerHTML = '<svg ' + bx + '>' + inner + sh + '</svg><svg ' + bx + '>' + (flap ? '<path d="' + cut(q) + '" fill="#d9c5a7" stroke="#000" stroke-width=".035"/>' : '<rect width="' + q.w + '" height="' + q.h + '" fill="#e7d8c3" stroke="#000" stroke-width=".045"/>') + sh + '</svg>';
      var n = { d: d, s: q.s, a: flap ? 97 : 90, up: q.p == null ? null : dom[q.p], sh: d.querySelectorAll('.sh') }; all.push(n); return n;
    }
    P.ps.forEach(function (q) { var n = mk(q, face({ w: q.w, h: q.h, a: P.art[q.id].a, c: P.art[q.id].c, q: P.art[q.id].q }, [1, 0, 0, 1, 0, 0])); dom[q.id] = n; (n.up ? n.up.d : root).appendChild(n.d); });
    (P.ps.flaps || []).forEach(function (q) { var n = mk(q, '<path d="' + cut(q) + '" fill="#e7d8c3" stroke="#000" stroke-width=".035"/>', true); n.up.d.appendChild(n.d); });
    var fc = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, 0], bc = [0, 1, 2].map(function (k) { return Object.keys(P.o).reduce(function (a, i) { var f = P.o[i]; return a + f.O[k] + f.U[k] * f.w / 2 + f.V[k] * f.h / 2; }, 0) / 6; });
    var grow = Math.min(P.kind === 'cube' ? 1.9 : 1.55, (H * 0.6) / (s * (P.kind === 'cube' ? 1.45 : 2.3)));
    return { t: 0, yaw: 0, tip: 0, ax: match(P), set: function () {
      var t = this.t, rx = -26 * t + this.tip, ry = -38 * t + this.yaw, q = this.ax, tn = q[3] * K.ease((t - 0.5) * 2), R = mul(mul(rot('X', rx), rot('Y', ry)), about(q, tn)), z = 1 + (grow - 1) * t;
      root.style.transform = 'scale(' + z.toFixed(3) + ') rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) rotate3d(' + q.slice(0, 3).map(function (n) { return n.toFixed(4); }).join() + ',' + tn.toFixed(2) + 'deg) translate3d(' + fc.map(function (c, k) { return (-(c + (bc[k] - c) * t) * s).toFixed(1) + 'px'; }).join() + ')';
      ground.style.transform = 'translate(-50%,-50%) translateY(' + (s * z * (P.kind === 'cube' ? 0.95 : 1.4)).toFixed(0) + 'px) scale(' + (0.4 + 0.6 * t).toFixed(2) + ')'; ground.style.opacity = t * 0.5;
      all.forEach(function (n) { var r = R; if (n.s && n.up) { var ax = n.s === 'r' || n.s === 'l' ? 'Y' : 'X', a = (n.s === 'r' || n.s === 't' ? 1 : -1) * n.a * t; n.d.style.transform = 'rotate' + ax + '(' + a.toFixed(2) + 'deg)'; r = mul(n.up.R, rot(ax, a)); } n.R = r; var l = r[2] * -0.35 + r[5] * -0.62 + r[8] * 0.7, lit = K.clamp(0.42 - l * 0.45, 0, 0.42) * t; n.sh[0].style.opacity = lit.toFixed(3); n.sh[1].style.opacity = (0.12 + 0.3 * t).toFixed(3); });
    } };
  }
  function show() { if (M) M.set(); }
  /* move the fold to a point over time */
  var run = 0;
  function foldTo(to, ms, done) { var id = ++run, a = M.t, a0 = performance.now(); if (still) { M.t = to; sl.value = to * 100; show(); if (done) done(); return; } (function f(n) { if (id !== run) return; var u = K.clamp((n - a0) / ms, 0, 1), e = K.ease(u); M.t = a + (to - a) * e; sl.value = M.t * 100; show(); if (u < 1) requestAnimationFrame(f); else if (done) done(); })(a0); }

  /* ---------- questions ---------- */
  function make(i) { var kind = G.set === 'mix' ? (i % 2 ? 'carton' : 'cube') : G.set, lv = G.mode === 'time' ? (i < 4 ? 0 : i < 9 ? 1 : 2) : i < 3 ? 0 : i < 6 ? 1 : 2; return F.puzzle(kind, lv, G.r); }
  function begin(mode, set, dare) {
    var c = dare || null; G = { mode: mode, set: set, seed: c ? c.seed : K.seed(), dare: c, i: 0, ok: 0, streak: 0, top: 0, score: 0, log: [], q: [], st: 'ask', left: 60, t0: 0, all: 0 }; G.r = K.rng(G.seed); K.set('mode', mode); K.set('set', set); K.close();
    K.$$('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === mode); }); if (mode === 'exam') for (var i = 0; i < 10; i++) G.q.push(make(i)); ask();
  }
  function why(P, x) { function n(id) { return NM[P.art[id].a]; } var w = x.why; return w.t === 'turn' ? 'The ' + n(w.id) + ' is on the right panel but turned the wrong way.' : w.t === 'mirror' ? 'Right pictures, wrong way round. Go clockwise round that corner and the order is flipped.' : 'The ' + n(w.id) + ' and the ' + n(w.o) + ' end up on opposite sides, so you can’t see both.'; }
  function ask() {
    var P = G.q[G.i] || (G.q[G.i] = make(G.i)); G.st = 'ask'; G.t0 = 0; G.peek = false; run++; sl.max = 45; sl.value = 0; sl.disabled = false; K.$('.fg-f').hidden = G.mode !== 'practice'; K.$('[data-fl]').textContent = 'Peek: fold it halfway'; K.$('.fg').className = 'fg ' + G.mode;
    M = model(P); show(); if (!still) { view.classList.remove('in'); void view.offsetWidth; view.classList.add('in'); }
    view.setAttribute('aria-label', 'Flat ' + (P.kind === 'cube' ? 'net of six squares' : 'carton with four walls, a lid, a base and glue flaps') + ': ' + P.ps.map(function (p) { return NM[P.art[p.id].a] + (p.p == null ? ' at the start' : ' ' + { r: 'right of', l: 'left of', t: 'above', b: 'below' }[p.s] + ' ' + NM[P.art[p.p].a]); }).join(', '));
    K.$('.fg-o').innerHTML = P.show.map(function (x, i) { return '<button type="button" data-i="' + i + '" style="--d:' + i * 0.05 + 's" aria-label="Box ' + 'ABCD'[i] + ': front ' + NM[x.v.front.a] + ', right side ' + NM[x.v.right.a] + ', top ' + NM[x.v.top.a] + '"><b>' + 'ABCD'[i] + '</b>' + solid(x.v) + '</button>'; }).join('');
    K.$$('.fg-o button').forEach(function (b, i) { b.onclick = function () { answer(i); }; });
    tip(G.i === 0 ? 'Which box does this fold into?' : LV[P.level] + (P.level === 1 ? '' : '')); K.$('[data-a]').innerHTML = G.mode === 'practice' && G.i === 0 ? '<div class="gs-tabs" role="group" aria-label="Kind of box">' + Object.keys(SET).map(function (k) { return '<button type="button" data-set="' + k + '" aria-pressed="' + (k === G.set) + '">' + SET[k] + '</button>'; }).join('') + '</div>' : ''; K.$$('[data-set]').forEach(function (b) { b.onclick = function () { begin(G.mode, b.dataset.set); }; }); hud();
  }
  function tip(t) { K.$('[data-tip]').textContent = t; }
  function hud() {
    var l = K.$('[data-l]'), c = K.$('[data-c]'), r = K.$('[data-r]'), fl = G.streak > 1 ? '<b class="fire">' + G.streak + ' in a row</b>' : '';
    if (G.mode === 'practice') { l.innerHTML = 'Box <b>' + (G.i + 1) + '</b>'; c.innerHTML = fl; r.innerHTML = 'Right <b>' + G.ok + '</b>'; }
    else if (G.mode === 'time') { l.innerHTML = '<b class="clk' + (G.left < 10 ? ' low' : '') + '">' + Math.ceil(G.left) + 's</b>'; c.innerHTML = fl; r.innerHTML = '<b>' + G.score.toLocaleString('en-IN') + '</b>'; }
    else { l.innerHTML = 'Question <b>' + Math.min(10, G.i + 1) + '</b> of 10'; c.innerHTML = ''; r.innerHTML = '<b>' + clock(G.all) + '</b>'; }
  }
  function clock(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function mark(P, i) { K.$$('.fg-o button').forEach(function (b, j) { b.disabled = true; if (P.show[j].ok) b.classList.add('ok'); else if (j === i) b.classList.add('no'); }); }
  function answer(i) {
    if (G.st !== 'ask') return; var P = G.q[G.i], x = P.show[i], ok = x.ok; G.log.push({ i: i, ok: ok, t: G.t0, lv: P.level });
    if (G.mode === 'exam') { if (ok) G.ok++; K.snd.tap(); G.i++; if (G.i < 10) ask(); else finish(); return; }
    G.st = 'told'; mark(P, i); if (ok) { G.ok++; if (!G.peek) G.streak++; G.top = Math.max(G.top, G.streak); K.snd.good(G.streak); K.buzz(15); var b = K.$$('.fg-o button')[i].getBoundingClientRect(), z = K.root.getBoundingClientRect(); K.bits(14 + Math.min(20, G.streak * 3), b.left - z.left + b.width / 2, b.top - z.top + b.height / 2, 300); } else { G.streak = 0; K.snd.bad(); K.buzz([30, 30, 30]); view.classList.remove('sk'); void view.offsetWidth; view.classList.add('sk'); }
    if (G.mode === 'time') { G.score += ok ? 100 * Math.min(5, G.streak) : 0; G.left = Math.min(60, G.left + (ok ? 3 : -4)); tip(ok ? '+' + 100 * Math.min(5, G.streak) + ' and 3 seconds' : 'Minus 4 seconds'); hud(); var n = G; foldTo(1, ok ? 450 : 900, function () { setTimeout(function () { if (G === n && G.st === 'told') { G.i++; ask(); } }, ok ? 200 : 650); }); return; }
    explain(P, i, ok); if (G.ok > 0) K.best(G.set + '-run', G.top);
  }
  function explain(P, i, ok) {
    var right = 'ABCD'[P.show.findIndex(function (z) { return z.ok; })], t = ok ? 'It’s ' + right + '.' : i < 0 ? 'The answer is ' + right + '.' : why(P, P.show[i]) + ' It’s ' + right + '.', rest = P.show.map(function (z, j) { return z.ok || j === i ? '' : '<li><b>' + 'ABCD'[j] + '.</b> ' + why(P, z) + '</li>'; }).join('');
    K.$('[data-a]').innerHTML = '<div class="fg-w ' + (ok ? 'ok' : 'no') + '"><p><b>' + (ok ? 'Right.' : 'Not that one.') + '</b> ' + t + '</p><details><summary>Why not the others?</summary><ul>' + rest + '</ul></details></div><button type="button" class="btn go" data-next>' + (G.st === 'review' ? 'Results' : 'Next box') + '</button>';
    K.say((ok ? 'Right. ' : 'Not that one. ') + t); var n = K.$('[data-next]'); n.onclick = function () { if (G.st === 'review') { finish(); return; } G.i++; ask(); }; if (K.root.classList.contains('kb')) n.focus({ preventScroll: true });
    K.$('.fg-f').hidden = false; sl.max = 100; K.$('[data-fl]').textContent = 'Fold and unfold it'; tip('Drag the box to turn it'); hud(); foldTo(1, 1200);
  }
  function finish() {
    G.st = 'done'; if (G.mode === 'exam') {
      var tm = G.log.reduce(function (a, l) { return a + l.t; }, 0), b = K.best('exam-' + G.set, G.ok), slow = G.log.slice().sort(function (a, c) { return c.t - a.t; })[0], slowN = G.log.indexOf(slow) + 1;
      K.result({ kicker: (G.dare ? (G.ok > G.dare.score ? 'You beat your friend' : G.ok === G.dare.score ? 'Level with your friend' : 'Your friend stays ahead') : b.win ? 'New best' : SET[G.set]), big: G.ok + ' of 10', line: 'Done in ' + clock(tm) + ', about ' + Math.round(tm / 10) + ' seconds each. Question ' + slowN + ' slowed you down most.', seed: G.seed, score: G.ok, opt: 'exam' + G.set, bg: '#bef264', again: 'New paper', onAgain: function () { begin('exam', G.set); }, art: art, share: 'Box folding test: ' + G.ok + ' of 10 in ' + clock(tm) + ' (' + SET[G.set].toLowerCase() + ').', dare: 'Same paper, your turn',
        html: '<p class="fg-rv">Tap a question to see why.</p><div class="fg-q">' + G.log.map(function (l, i) { return '<button type="button" data-rv="' + i + '" class="' + (l.ok ? 'ok' : 'no') + '" aria-label="Question ' + (i + 1) + ', ' + (l.ok ? 'right' : 'wrong') + '. See why.">' + (i + 1) + '<small>' + Math.round(l.t) + 's</small></button>'; }).join('') + '</div>' });
      K.$$('[data-rv]').forEach(function (e) { e.onclick = function () { K.close(); G.i = +e.dataset.rv; ask(); G.st = 'review'; var l = G.log[G.i]; mark(G.q[G.i], l.i); explain(G.q[G.i], l.i, l.ok); }; });
    } else {
      var b2 = K.best('time-' + G.set, G.score), a = G.log.length; K.snd[b2.win ? 'win' : 'end']();
      K.result({ kicker: G.dare ? (G.score > G.dare.score ? 'You beat your friend' : G.score === G.dare.score ? 'Level with your friend' : 'Your friend stays ahead') : b2.win ? 'New best' : 'Time’s up', big: G.score.toLocaleString('en-IN'), line: G.ok + ' of ' + a + ' boxes right, best run ' + G.top + '. ' + (G.ok >= 15 ? 'You think in cardboard.' : G.ok >= 8 ? 'A box maker would hire you.' : 'Look for opposite panels first. It clears two answers fast.'), seed: G.seed, score: G.score, opt: 'time' + G.set, bg: '#fde047', onAgain: function () { begin('time', G.set); }, art: art, share: 'Box folding, 60 seconds: ' + G.score.toLocaleString('en-IN') + ' points, ' + G.ok + ' right.', dare: 'Same boxes, your turn', html: '<p class="gs-note">Your best: ' + b2.best.toLocaleString('en-IN') + '</p>' });
    }
  }
  /* share card picture: one of the boxes you folded, drawn from the same shapes */
  function art(q, w, h) {
    q.fillStyle = '#0f8a6b'; q.fillRect(0, 0, w, h); q.strokeStyle = 'rgba(255,255,255,.25)'; q.lineWidth = 2; for (var i = 0; i < w; i += 46) { q.beginPath(); q.moveTo(i, 0); q.lineTo(i, h); q.moveTo(0, i); q.lineTo(w, i); q.stroke(); }
    G.q.slice(0, 3).forEach(function (P, n) { var v = P.show.filter(function (s) { return s.ok; })[0].v, s = P.kind === 'cube' ? h * 0.24 : h * 0.17; Object.keys(v).forEach(function (k) { var f = v[k], u = pj(f.U), d = pj(f.V), o = pj(f.O), c0 = [0, 0]; ['front', 'right', 'top'].forEach(function (z) { var g = v[z], m = pj(g.O.map(function (y, j) { return y + g.U[j] * g.w / 2 + g.V[j] * g.h / 2; })); c0[0] += m[0] / 3; c0[1] += m[1] / 3; }); q.save(); q.translate(w * (0.2 + n * 0.3), h * 0.5); q.scale(s, s); q.transform(u[0], u[1], d[0], d[1], o[0] - c0[0], o[1] - c0[1]); q.fillStyle = C[f.c]; q.fillRect(0, 0, f.w, f.h); q.lineWidth = 0.05; q.strokeStyle = '#000'; q.strokeRect(0, 0, f.w, f.h); q.translate(f.w / 2, f.h / 2); q.rotate((f.q || 0) * Math.PI / 2); q.fillStyle = '#000'; var re = /d="([^"]+)"/.exec(PIC[f.a]), ci = /<circle r="([^"]+)"/.exec(PIC[f.a]); if (ci) { q.beginPath(); q.arc(0, 0, +ci[1], 0, 7); q.fill(); } if (re) { var p = new Path2D(re[1]); if (f.a === 'sun') { q.lineWidth = 0.07; q.stroke(p); } else q.fill(p, 'evenodd'); } q.restore(); }); });
  }

  /* ---------- input ---------- */
  K.$$('[data-m]').forEach(function (b) { b.onclick = function () { K.focusStage(); if (b.dataset.m === 'time') { K.over('<h2 tabindex="-1" data-f>60 seconds</h2><p>Right adds 3 seconds, wrong costs 4. Every one in a row is worth more.</p><div class="gs-tabs" style="margin-top:14px">' + tabs() + '</div><div class="gs-btns"><button type="button" class="btn go" data-go>Go</button><button type="button" class="gs-link" data-no>Not now</button></div>'); wire('time'); } else if (b.dataset.m === 'exam') { K.over('<h2 tabindex="-1" data-f>Practice paper</h2><p>10 questions, no answers until the end. Then see why for each one, and where you lost time.</p><div class="gs-tabs" style="margin-top:14px">' + tabs() + '</div><div class="gs-btns"><button type="button" class="btn go" data-go>Start the paper</button><button type="button" class="gs-link" data-no>Not now</button></div>'); wire('exam'); } else begin('practice', G.set); }; });
  function tabs() { return Object.keys(SET).map(function (k) { return '<button type="button" data-ps="' + k + '" aria-pressed="' + (k === G.set) + '">' + SET[k] + '</button>'; }).join(''); }
  function wire(mode, dare) { var set = G.set; hold = true; K.$$('[data-ps]').forEach(function (b) { b.onclick = function () { set = b.dataset.ps; K.$$('[data-ps]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); }; }); K.$('[data-go]').onclick = function () { hold = false; begin(mode, set, dare); }; K.$('[data-no]').onclick = function () { hold = false; K.close(); }; }
  var hold = false, drag = null;
  sl.oninput = function () { run++; if (G.st === 'ask') G.peek = true; M.t = sl.value / 100; show(); };
  view.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, yaw: M.yaw, tip: M.tip }; try { view.setPointerCapture(e.pointerId); } catch (er) { /* fine */ } });
  view.addEventListener('pointermove', function (e) { if (!drag) return; var k = M.t > 0.02 ? 1 : 0.25; M.yaw = drag.yaw + (e.clientX - drag.x) * 0.7 * k; M.tip = K.clamp(drag.tip - (e.clientY - drag.y) * 0.5 * k, -50, 60); if (M.t < 0.02) { M.yaw = K.clamp(M.yaw, -35, 35); M.tip = K.clamp(M.tip, -30, 30); } show(); });
  function drop() { drag = null; } view.addEventListener('pointerup', drop); view.addEventListener('pointercancel', drop);
  view.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]; if (!d || M.t < 0.02) return; e.preventDefault(); M.yaw += d[0]; M.tip = K.clamp(M.tip + d[1], -50, 60); show(); });
  K.root.addEventListener('keydown', function (e) { if (K.$('.gs-over') || e.ctrlKey || e.metaKey || !e.key || e.key.length !== 1) return; var i = 'abcd'.indexOf(e.key.toLowerCase()); if (i < 0) i = '1234'.indexOf(e.key); if (i >= 0) answer(i); });
  addEventListener('keydown', function (e) { if (document.activeElement === document.body && G && G.st === 'ask' && !K.$('.gs-over') && /^[a-d1-4]$/i.test(e.key) && !e.ctrlKey && !e.metaKey) { var i = 'abcd'.indexOf(e.key.toLowerCase()); answer(i < 0 ? +e.key - 1 : i); } });
  var wide = 0; if (window.ResizeObserver) new ResizeObserver(function () { if (!M || !G || view.clientWidth === wide) return; wide = view.clientWidth; var o = M; M = model(G.q[G.i]); M.t = o.t; M.yaw = o.yaw; M.tip = o.tip; show(); }).observe(view);
  K.onhide = function () { if (G.mode === 'time' && G.st === 'ask' && !K.$('.gs-over')) { hold = true; K.over('<h2 tabindex="-1" data-f>Paused</h2><p>Your clock is waiting.</p><div class="gs-btns"><button type="button" class="btn go" data-on>Carry on</button></div>', 'solid'); K.$('[data-on]').onclick = function () { hold = false; K.close(); }; } };
  K.loop(function (dt) {
    if (S.w) { S.x.clearRect(0, 0, S.w, S.h); K.drawBits(S, dt); } if (!G || hold) return; if (G.st === 'ask') { G.t0 += dt; G.all += dt; }
    if (G.mode === 'time' && G.st === 'ask') { var a = Math.ceil(G.left); G.left -= dt; if (Math.ceil(G.left) !== a) { if (G.left < 10) K.snd.tick(); hud(); } if (G.left <= 0) { G.left = 0; hud(); finish(); } } else if (G.mode === 'exam' && G.st === 'ask' && Math.floor(G.all) !== G.sec) { G.sec = Math.floor(G.all); hud(); }
  });
  K.root.hopGame = { get G() { return G; }, F: F };
  var c = K.link(), m = c && /^(time|exam)(cube|carton|mix)$/.exec(c.opt), set = K.get('set', 'cube'); if (!SET[set]) set = 'cube';
  begin('practice', m ? m[2] : set); if (m) { K.over('<p class="gs-dare">Your friend got ' + c.score.toLocaleString('en-IN') + (m[1] === 'exam' ? ' of 10' : ' points') + '.</p><h2 tabindex="-1" data-f>Your turn</h2><p>' + (m[1] === 'exam' ? 'Same 10 questions.' : '60 seconds, same boxes.') + '</p><div class="gs-btns"><button type="button" class="btn go" data-go>Take it on</button><button type="button" class="gs-link" data-no>Practise first</button></div>'); wire(m[1], c); }
})();
