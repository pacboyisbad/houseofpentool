/* Pen tool game: trace twelve shapes the way Illustrator's pen works. Runs on /tools/pen-tool-game */
(function () {
  'use strict';
  var K = HOP('pen-tool-game', 'Pen tool game'), NS = 'http://www.w3.org/2000/svg';
  /* a point is [x, y, in-x, in-y, out-x, out-y], handles measured from the point. 0 = no handle */
  var LV = [
    { n: 'A box', c: '#fde047', closed: 1, dots: 1, p: [[120, 130], [360, 130], [360, 350], [120, 350]], t: 'Click for a corner', d: 'Click each dot, one after another. Don’t drag. Then click the first dot again to close the shape.' },
    { n: 'Milk carton', c: '#38bdf8', closed: 1, dots: 1, p: [[150, 200], [190, 105], [290, 105], [330, 200], [330, 390], [150, 390]], t: 'More corners', d: 'Same thing, six clicks. Close it on the first dot.' },
    { n: 'The arch', c: '#f33fab', dots: 1, hand: 1, demo: 1, p: [[100, 330, 0, 0, 0, -190], [380, 330, 0, -190, 0, 190]], t: 'Drag for a curve', d: 'Press on the first dot and drag up before you let go. On the second dot, drag down. The handle shows which way the line is heading.' },
    { n: 'The wave', c: '#bef264', dots: 1, hand: 1, p: [[70, 240, 0, 0, 60, -120], [240, 240, -60, -120, 60, 120], [410, 240, -60, 120, 60, -120]], t: 'One drag, two sides', d: 'Drag up and right, then down and right, then up and right. One drag bends the line before the dot and the line after it.' },
    { n: 'Jar lid', c: '#fb7185', closed: 1, dots: 1, hand: 1, p: [[240, 105, -75, 0, 75, 0], [375, 240, 0, -75, 0, 75], [240, 375, 75, 0, -75, 0], [105, 240, 0, 75, 0, -75]], t: 'A circle is four points', d: 'Top, right, bottom, left. Drag each one the way you’re travelling. Pull the same length every time. To close, press the first dot and drag right.' },
    { n: 'Arch label', c: '#fde047', closed: 1, dots: 1, p: [[130, 375], [130, 230, 0, 60, 0, -60], [240, 120, -60, 0, 60, 0], [350, 230, 0, -60, 0, 60], [350, 375]], t: 'Straight, then curved', d: 'Click the bottom corner. Drag up, drag right, drag down for the curve. Then just click for the last corner.' },
    { n: 'The bowl', c: '#38bdf8', closed: 1, dots: 1, demo: 1, p: [[95, 180], [385, 180, 0, 0, 0, 95], [240, 350, 85, 0, -85, 0]], last: [0, 95], t: 'Pull a handle out of a corner', d: 'Click left, click right. Now press that right dot again and drag down. You get a handle on one side only. Then drag left at the bottom, and close by dragging up on the first dot.' },
    { n: 'The leaf', c: '#bef264', closed: 1, dots: 1, hand: 1, demo: 1, p: [[240, 105, 0, 0, 155, 85], [240, 365, 155, -85, -155, -85]], last: [-155, 85], t: 'Break the handle', d: 'Drag down and right at the top. At the bottom, drag down and left. Then press that same dot again and drag up and left. The line turns a sharp corner.' },
    { n: 'The drop', c: '#38bdf8', closed: 1, p: [[240, 75, 0, 0, 25, 85], [340, 275, 0, -58, 0, 58], [240, 380, 55, 0, -55, 0], [140, 275, 0, 58, 0, -58]], last: [-25, 85], t: 'No dots now', d: 'You choose where the points go. Put them where the shape turns: the tip, the widest sides, the bottom.' },
    { n: 'Stand-up pouch', c: '#fb7185', closed: 1, p: [[125, 80], [355, 80, 0, 0, -22, 100], [365, 385, 5, -100, -70, 25], [115, 385, 70, 25, -5, -100]], last: [22, 100], t: 'Film is never straight', d: 'A filled pouch bends in at the sides and out at the bottom. Four corners, each with its own handles.' },
    { n: 'Sauce bottle', c: '#f33fab', closed: 1, p: [[205, 65], [275, 65], [275, 140, 0, 0, 0, 55], [335, 250, 0, -55, 0, 55], [335, 405], [145, 405], [145, 250, 0, 55, 0, -55], [205, 140, 0, 55, 0, 0]], t: 'Put it all together', d: 'Straight neck, curved shoulders, straight sides. Keep the handles upright and the two sides will match.' },
    { n: 'The pen nib', c: '#fde047', closed: 1, p: [[240, 420, 0, 0, 20, -75], [335, 220, 0, 58, 0, -58], [285, 95], [195, 95], [145, 220, 0, -58, 0, 58]], last: [-20, -75], t: 'The last one', d: 'Our own logo starts with this shape. Five points are enough.' }
  ];
  var st = K.get('stars', []), pct = K.get('pct', []), cur = 0, pts = [], closed = false, done = false, tool = 'pen', drag = null, hist = [], hover = null, help = false, showing = 0;

  K.box.innerHTML = '<div class="pt"><div class="pt-t"><div class="pt-n"><b id="ptk"></b><span id="ptstar" aria-hidden="true"></span></div><h2 id="pth"></h2><p id="ptd"></p><div class="pt-r" id="ptr" hidden></div></div>' +
    '<div class="pt-b"><svg viewBox="0 0 480 480" id="pts" role="img" aria-label="Drawing board"><defs><pattern id="ptg" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#e2e8f0"/></pattern></defs><rect x="-500" y="-500" width="1480" height="1480" fill="url(#ptg)"/><g id="gt"></g><g id="gd"></g><g id="gh"></g><g id="gc"></g></svg></div>' +
    '<div class="pt-a"><div class="pt-tl"><button type="button" data-t="pen" aria-pressed="true" title="Pen (P)">Pen</button><button type="button" data-t="move" aria-pressed="false" title="Move points (A)">Move</button></div><button type="button" id="ptu" title="Undo (Ctrl or Cmd Z)">Undo</button><button type="button" id="ptx">Clear</button><button type="button" id="pts2">Show me</button><button type="button" id="ptq" aria-pressed="false">Dots</button><button type="button" id="pte" class="go" hidden>Done</button><button type="button" id="ptl">Levels</button>' + K.muteBtn() + '</div></div>';
  var $ = function (i) { return document.getElementById(i); }, svg = $('pts');

  /* ---------- paths ---------- */
  function P(a, i, L) { var o = { x: a[0], y: a[1], i: a[2] || a[3] ? [a[0] + a[2], a[1] + a[3]] : null, o: a[4] || a[5] ? [a[0] + a[4], a[1] + a[5]] : null }; if (!i && L.last) o.i = [a[0] + L.last[0], a[1] + L.last[1]]; return o; }
  function goal(L) { return L.p.map(function (a, i) { return P(a, i, L); }); }
  function segs(l, c) { var r = []; for (var i = 1; i < l.length + (c ? 1 : 0); i++) { var a = l[i - 1], b = l[i % l.length]; r.push([[a.x, a.y], a.o || [a.x, a.y], b.i || [b.x, b.y], [b.x, b.y]]); } return r; }
  function path(l, c) { if (!l.length) return ''; return 'M' + l[0].x + ' ' + l[0].y + segs(l, c).map(function (s) { return 'C' + s[1] + ' ' + s[2] + ' ' + s[3]; }).join('') + (c ? 'Z' : ''); }
  function sample(l, c) { var r = []; segs(l, c).forEach(function (s) { for (var k = 0; k <= 40; k++) { var t = k / 40, u = 1 - t, q = [0, 1].map(function (a) { return u * u * u * s[0][a] + 3 * u * u * t * s[1][a] + 3 * u * t * t * s[2][a] + t * t * t * s[3][a]; }); r.push(q); } }); return r; }
  /* even spacing, so long and short pieces count the same */
  function even(r) { var out = [r[0]], left = 4; for (var i = 1; i < r.length; i++) { var a = r[i - 1], b = r[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), at = left; while (at <= d) { out.push([a[0] + (b[0] - a[0]) * at / d, a[1] + (b[1] - a[1]) * at / d]); at += 4; } left = at - d; } return out; }
  function gap(a, b) { var s = 0; a.forEach(function (p) { var m = 1e9; b.forEach(function (q) { var d = (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]); if (d < m) m = d; }); s += Math.sqrt(m); }); return s / a.length; }
  function score() { var L = LV[cur], a = even(sample(goal(L), L.closed)), b = even(sample(pts, closed)), d = (gap(a, b) + gap(b, a)) / 2; return Math.round(K.clamp(100 - Math.max(0, d - 1) * 5, 0, 100)); }

  /* ---------- drawing ---------- */
  function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function fill(g, l) { g.textContent = ''; l.forEach(function (e) { g.appendChild(e); }); }
  function px() { var b = svg.getBoundingClientRect(); return 480 / Math.max(1, Math.min(b.width, b.height)); }
  function target() {
    var L = LV[cur], g = goal(L), l = [el('path', { d: path(g, L.closed), class: 'tg' })];
    if (L.dots || help) g.forEach(function (p, i) {
      if (L.hand || help) [p.o, i || L.closed ? p.i : null].forEach(function (h) { if (h) { l.push(el('path', { d: 'M' + p.x + ' ' + p.y + 'L' + h, class: 'hg' }), el('circle', { cx: h[0], cy: h[1], r: 4, class: 'hc' })); } });
      l.push(el('circle', { cx: p.x, cy: p.y, r: 9, class: 'dt' + (i ? '' : ' one') }));
      var n = el('text', { x: p.x + (p.x < 240 ? -20 : 20), y: p.y + (p.y < 240 ? -12 : 22), class: 'tn', 'text-anchor': 'middle' }); n.textContent = i + 1; l.push(n);
    });
    fill($('gt'), l);
  }
  function draw() {
    var s = px(), L = LV[cur], l = [el('path', { d: path(pts, closed), class: 'ln', fill: closed && done ? L.c : 'none', 'stroke-width': 3.5 * s })];
    if (!done && !closed && !drag && hover && pts.length && tool === 'pen') { var z = pts[pts.length - 1]; l.push(el('path', { d: path([z, { x: hover[0], y: hover[1] }], 0), class: 'rb', 'stroke-width': 2 * s })); }
    fill($('gd'), l); l = [];
    if (!done) pts.forEach(function (p, i) {
      var near = tool === 'move' || i >= pts.length - 2 || (closed && !i);
      if (near) ['i', 'o'].forEach(function (k) { var h = p[k]; if (!h) return; l.push(el('path', { d: 'M' + p.x + ' ' + p.y + 'L' + h, class: 'hl', 'stroke-width': 2 * s }), el('circle', { cx: h[0], cy: h[1], r: 5.5 * s, class: 'hk', 'stroke-width': 2 * s })); });
      var q = 11 * s; l.push(el('rect', { x: p.x - q / 2, y: p.y - q / 2, width: q, height: q, class: 'an' + (i === pts.length - 1 && !closed ? ' on' : ''), 'stroke-width': 2.5 * s }));
    });
    if (!done && !closed && L.closed && pts.length > 1 && hover && tool === 'pen' && Math.hypot(hover[0] - pts[0].x, hover[1] - pts[0].y) < 14 * s) l.push(el('circle', { cx: pts[0].x, cy: pts[0].y, r: 14 * s, class: 'cl', 'stroke-width': 3 * s }));
    fill($('gh'), l);
    $('ptu').disabled = !hist.length || done; $('ptx').disabled = !pts.length; $('pte').hidden = done || !(L.closed ? closed : pts.length >= 2);
  }

  /* ---------- the pen ---------- */
  function at(e) { var m = svg.getScreenCTM().inverse(), q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; q = q.matrixTransform(m); return [q.x, q.y]; }
  function copy() { return JSON.stringify([pts, closed]); }
  function keep() { hist.push(copy()); }
  function back() { if (!hist.length || done) return; var h = JSON.parse(hist.pop()); pts = h[0]; closed = h[1]; drag = null; K.snd.tap(); draw(); }
  /* a small pull towards the dots while they're showing */
  function snap(q) { var L = LV[cur], r = 11 * px(), b = q; if (L.dots || help) goal(L).forEach(function (g) { var d = Math.hypot(g.x - q[0], g.y - q[1]); if (d < r) { r = d; b = [g.x, g.y]; } }); return b; }
  function turn(p, q, e) { if (!e.shiftKey) return q; var a = Math.round(Math.atan2(q[1] - p.y, q[0] - p.x) / (Math.PI / 4)) * Math.PI / 4, d = Math.hypot(q[0] - p.x, q[1] - p.y); return [p.x + Math.cos(a) * d, p.y + Math.sin(a) * d]; }
  function down(e) {
    if (e.button || showing) { if (showing) stop(); return; } if (done) return; e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch (x) { /* old browser */ }
    var q = at(e), r = (e.pointerType === 'touch' ? 24 : 13) * px(), i, L = LV[cur]; hover = null;
    if (tool === 'move' || closed) {
      var b = null, bd = r; pts.forEach(function (p, n) { [['o', p.o], ['i', p.i], ['a', [p.x, p.y]]].forEach(function (h) { if (!h[1]) return; var d = Math.hypot(h[1][0] - q[0], h[1][1] - q[1]); if (d < bd) { bd = d; b = { m: h[0], n: n }; } }); });
      if (b) { keep(); drag = b; drag.w = q; drag.both = b.m !== 'a' && pts[b.n].i && pts[b.n].o && straight(pts[b.n]); } return;
    }
    var z = pts[pts.length - 1];
    if (L.closed && pts.length > 1 && Math.hypot(q[0] - pts[0].x, q[1] - pts[0].y) < r) { keep(); closed = true; pts[0].i = null; drag = { m: 'close', n: 0, s: q }; K.snd.good(pts.length); }
    else if (z && Math.hypot(q[0] - z.x, q[1] - z.y) < r) { keep(); z.o = null; drag = { m: 'again', n: pts.length - 1, s: q }; K.snd.tick(); }
    else { keep(); q = snap(q); if (e.shiftKey && z) q = turn(z, q, e); pts.push({ x: q[0], y: q[1], i: null, o: null }); drag = { m: 'new', n: pts.length - 1, s: q }; K.snd.tap(); }
    draw();
  }
  function straight(p) { var a = Math.atan2(p.i[1] - p.y, p.i[0] - p.x), b = Math.atan2(p.o[1] - p.y, p.o[0] - p.x), d = Math.abs(a - b); return Math.abs(d - Math.PI) < 0.06; }
  function move(e) {
    var q = at(e); if (showing) return; if (!drag) { if (e.pointerType !== 'touch') { hover = q; if (!done && !closed) draw(); } return; }
    var p = pts[drag.n], far;
    if (drag.m === 'a') { var dx = q[0] - drag.w[0], dy = q[1] - drag.w[1]; drag.w = q; p.x += dx; p.y += dy; ['i', 'o'].forEach(function (k) { if (p[k]) p[k] = [p[k][0] + dx, p[k][1] + dy]; }); }
    else if (drag.m === 'i' || drag.m === 'o') { q = turn(p, q, e); p[drag.m] = q; if (drag.both && !e.altKey) { var k = drag.m === 'i' ? 'o' : 'i', len = Math.hypot(p[k][0] - p.x, p[k][1] - p.y), d = Math.hypot(q[0] - p.x, q[1] - p.y) || 1; p[k] = [p.x - (q[0] - p.x) / d * len, p.y - (q[1] - p.y) / d * len]; } }
    else {
      far = Math.hypot(q[0] - drag.s[0], q[1] - drag.s[1]) > 7 * px(); if (!far && !drag.on) return; drag.on = 1; q = turn(p, q, e); var m = [2 * p.x - q[0], 2 * p.y - q[1]];
      if (drag.m === 'close') p.i = e.altKey ? q : m; else { p.o = q; if (drag.m === 'new' && !e.altKey && drag.n) p.i = m; }
    }
    draw();
  }
  function up() { if (!drag) return; var w = drag; drag = null; draw(); if (w.m === 'close') setTimeout(check, 260); else if (!LV[cur].closed && w.m === 'new' && pts.length === LV[cur].p.length) setTimeout(check, 420); }
  svg.addEventListener('pointerdown', down); svg.addEventListener('pointermove', move); svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', function () { if (drag) { drag = null; back(); } }); svg.addEventListener('pointerleave', function () { hover = null; if (!drag && !done) draw(); });

  /* ---------- marking ---------- */
  function tip(s, n, best) {
    if (s < 70) return help || LV[cur].dots ? 'Not quite the same line yet. Press Move and fix it, or watch how it goes.' : 'Not quite the same line yet. Turn on Dots to see where the points go.';
    if (n > best + 1) return 'You used ' + n + ' points. ' + best + ' are enough. Fewer points make a smoother line.';
    if (n < best) return 'With one or two more points you can follow the turns better.';
    if (s < 93) return 'The points are right. Now it’s only handle length. Try about a third of the curve.';
    return ['Clean line.', 'Very neat.', 'That’s print-ready.'][cur % 3] + ' ' + n + ' points, and not one extra.';
  }
  function check() {
    if (done || drag || (LV[cur].closed && !closed) || pts.length < 2) return; var L = LV[cur], s = score(), best = L.p.length, n = pts.length, k = s < 70 ? 0 : s < 85 ? 1 : s < 93 || n > best + 1 ? 2 : 3;
    done = true; draw(); if (k > (st[cur] || 0)) { st[cur] = k; K.set('stars', st); } if (s > (pct[cur] || 0)) { pct[cur] = s; K.set('pct', pct); }
    if (k) { K.snd.win(); K.buzz(20); } else K.snd.bad(); stars();
    var r = $('ptr'); r.hidden = false; r.innerHTML = '<p class="pt-s"><b>' + s + '% match</b><span>' + row(k) + '</span></p><p>' + tip(s, n, best) + '</p><div class="gs-btns"><button type="button" class="btn k" data-n>' + (k ? cur === LV.length - 1 ? 'See my result' : 'Next shape' : 'Fix it') + '</button><button type="button" class="btn w" data-r>' + (k ? 'Again' : 'Skip') + '</button></div>';
    r.querySelector('[data-n]').onclick = function () { if (!k) { done = false; r.hidden = true; setTool('move'); draw(); return; } cur === LV.length - 1 ? end() : load(cur + 1); };
    r.querySelector('[data-r]').onclick = function () { k ? load(cur) : cur === LV.length - 1 ? end() : load(cur + 1); };
    K.$('.pt').classList.add('fin'); r.querySelector('[data-n]').focus({ preventScroll: true }); K.say(s + ' percent match, ' + k + ' of 3 stars. ' + tip(s, n, best));
  }
  function row(k) { var h = ''; for (var i = 0; i < 3; i++) h += '<svg viewBox="0 0 24 24" class="' + (i < k ? 'y' : '') + '"><path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.7l-6.4 3.6 1.6-7.1L1.800 9.400 9 8.600z"/></svg>'; return h; }
  function sum() { return st.reduce(function (a, b) { return a + (b || 0); }, 0); }
  function stars() { $('ptstar').textContent = sum() + ' of 36 stars'; }

  /* ---------- show me: the same hand movements, slowly ---------- */
  function stop() { showing = 0; $('gc').textContent = ''; $('pts2').textContent = 'Show me'; pts = []; closed = false; hist = []; draw(); }
  function demo() {
    if (showing) return stop(); reset(); var me = showing = Date.now(), L = LV[cur], g = goal(L), A = [], dot = el('circle', { r: 15 * px(), class: 'fp' }), lab = el('text', { class: 'fl' }); $('pts2').textContent = 'Stop'; $('gc').appendChild(dot); $('gc').appendChild(lab);
    var pos = [240, 455];
    function word(t, q) { lab.textContent = t; lab.setAttribute('x', K.clamp(q[0], 60, 420)); lab.setAttribute('y', q[1] > 400 ? q[1] - 26 : q[1] + 42); }
    function go(a, b, ms, fn) { return new Promise(function (ok) { var t0 = performance.now(); if (K.still) ms = Math.min(ms, 60); (function f(n) { if (showing !== me) return; var t = K.ease((n - t0) / ms), q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; dot.setAttribute('cx', q[0]); dot.setAttribute('cy', q[1]); if (fn) fn(q); draw(); if (n - t0 < ms) requestAnimationFrame(f); else { pos = b; ok(); } })(t0); }); }
    function wait(ms) { return new Promise(function (ok) { setTimeout(function () { if (showing === me) ok(); }, ms); }); }
    var chain = Promise.resolve();
    g.forEach(function (p, i) {
      var c = [p.x, p.y], sm = p.i && p.o && straight(p), first = !i;
      chain = chain.then(function () { lab.textContent = ''; return go(pos, c, 550); }).then(function () {
        var n = { x: p.x, y: p.y, i: null, o: null }; pts.push(n); draw(); dot.classList.add('dn'); K.snd.tap();
        if (sm || (first && p.o)) { word('Press and drag', c); return go(c, p.o, 900, function (q) { n.o = q; if (!first) n.i = [2 * p.x - q[0], 2 * p.y - q[1]]; }).then(function () { if (!first && p.i) n.i = p.i; }); }
        if (p.i && !first) { word('Press and drag', c); var m = [2 * p.x - p.i[0], 2 * p.y - p.i[1]]; return go(c, m, 900, function (q) { n.o = q; n.i = [2 * p.x - q[0], 2 * p.y - q[1]]; }); }
        word('Click', c); return wait(420);
      }).then(function () {
        dot.classList.remove('dn'); if (first || sm || (!p.i && !p.o)) return wait(200); var n = pts[pts.length - 1];
        return wait(250).then(function () { return go(pos, c, 420); }).then(function () { dot.classList.add('dn'); n.o = null; draw(); K.snd.tick(); if (!p.o) { word('Click it again', c); return wait(500); } word('Press it again and drag', c); return go(c, p.o, 900, function (q) { n.o = q; }); }).then(function () { dot.classList.remove('dn'); return wait(200); });
      });
    });
    if (L.closed) chain = chain.then(function () { lab.textContent = ''; return go(pos, [g[0].x, g[0].y], 600); }).then(function () { dot.classList.add('dn'); closed = true; K.snd.good(3); if (!g[0].i) { word('Click to close', pos); draw(); return wait(500); } word('Press and drag to close', pos); return go(pos, [2 * g[0].x - g[0].i[0], 2 * g[0].y - g[0].i[1]], 900, function (q) { pts[0].i = [2 * g[0].x - q[0], 2 * g[0].y - q[1]]; }); });
    chain.then(function () { dot.remove(); word('Your turn', [240, 30]); return wait(1300); }).then(stop);
  }

  /* ---------- screens ---------- */
  function setTool(t) { tool = t; K.$$('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === t); }); svg.setAttribute('class', t); }
  function reset() { pts = []; closed = false; done = false; drag = null; hist = []; hover = null; $('ptr').hidden = true; K.$('.pt').classList.remove('fin'); setTool('pen'); draw(); }
  function load(i) { if (showing) stop(); cur = i; help = false; $('ptq').setAttribute('aria-pressed', !!LV[i].dots); $('ptq').hidden = !!LV[i].dots && !!LV[i].hand; var L = LV[i]; $('ptk').textContent = (i + 1) + ' of 12: ' + L.n; $('pth').textContent = L.t; $('ptd').textContent = L.d; stars(); target(); reset(); K.set('at', i); K.say(L.t + '. ' + L.d); if (L.demo && !st[i]) demo(); }
  function levels() {
    if (showing) stop(); var d = K.over('<h2 tabindex="-1" data-f>Pick a shape</h2><div class="pt-l">' + LV.map(function (L, i) { return '<button type="button" data-l="' + i + '" style="--c:' + L.c + '"><svg viewBox="40 40 400 400" aria-hidden="true"><path d="' + path(goal(L), L.closed) + '"/></svg><b>' + (i + 1) + '. ' + L.n + '</b><span aria-label="' + (st[i] || 0) + ' of 3 stars">' + row(st[i] || 0) + '</span></button>'; }).join('') + '</div><div class="gs-btns"><button type="button" class="btn w" data-x>Close</button></div>', 'res wide');
    d.onclick = function (e) { var b = e.target.closest('[data-l]'); if (b) { K.close(); load(+b.dataset.l); } else if (e.target.closest('[data-x]')) K.close(); };
  }
  function end() {
    var s = sum(), a = pct.filter(Boolean), m = a.length ? Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length) : 0, low = 0; for (var i = 1; i < 12; i++) if ((pct[i] || 0) < (pct[low] || 0)) low = i;
    function avg(f, t) { var l = pct.slice(f, t).map(function (x) { return x || 0; }); return l.length ? l.reduce(function (x, y) { return x + y; }, 0) / (t - f) : 0; }
    var B = [['Corners', 0, 2, '#fde047'], ['Curves', 2, 6, '#38bdf8'], ['Broken handles', 6, 8, '#f33fab'], ['On your own', 8, 12, '#bef264']].map(function (b) { var v = avg(b[1], b[2]); return { label: b[0], text: Math.round(v) + '%', v: v / 100, c: b[3] }; });
    K.snd.win(); K.result({ kicker: s >= 30 ? 'You’ve got it' : 'Good start', big: s + ' of 36 stars', line: 'Your average match is ' + m + '%. ' + (s === 36 ? 'Nothing left to fix. Go draw a real pack.' : 'Practise “' + LV[low].n + '” once more, that’s your weakest one.'), bars: B, bg: '#fde047', share: 'I got ' + s + ' of 36 stars in the pen tool game.', dare: 'Try it', again: 'Pick a shape', onAgain: levels, art: function (x, w, h) { x.fillStyle = '#38bdf8'; x.fillRect(0, 0, w, h); x.save(); x.translate(w / 2 - h * 0.48, h * 0.01); x.scale(h / 490, h / 490); var p = new Path2D(path(goal(LV[11]), 1)); x.fillStyle = '#fde047'; x.fill(p); x.lineWidth = 9; x.strokeStyle = '#000'; x.stroke(p); x.restore(); } });
  }
  K.$$('[data-t]').forEach(function (b) { b.onclick = function () { if (showing) stop(); setTool(b.dataset.t); draw(); }; });
  $('ptu').onclick = back; $('ptx').onclick = function () { if (showing) return stop(); reset(); }; $('pts2').onclick = demo; $('pte').onclick = check; $('ptl').onclick = levels;
  $('ptq').onclick = function () { help = !help; $('ptq').setAttribute('aria-pressed', help || !!LV[cur].dots); target(); };
  addEventListener('keydown', function (e) {
    var a = document.activeElement; if (!(K.root.contains(a) || a === document.body) || K.$('.gs-over')) return; var k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); back(); } else if (e.ctrlKey || e.metaKey) return;
    else if (k === 'p') setTool('pen'); else if (k === 'a') setTool('move'); else if (k === 'escape' && showing) stop(); else if (k === 'enter' && a === document.body) check(); else return; draw();
  });
  if (window.ResizeObserver) new ResizeObserver(function () { draw(); }).observe(svg);
  window.PENGAME = { LV: LV, goal: goal, play: function (l, c) { pts = l; closed = c; done = false; return score(); } };
  load(K.clamp(K.get('at', 0), 0, 11));
})();
