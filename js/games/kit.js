/* Shared parts for the games: sound, saving, drawing loop, result screen, share card.
   Each game does: var K = HOP('slug', 'Name on the card'); */
window.HOP = function (slug, title) {
  'use strict';
  var root = document.getElementById('game');
  var K = { root: root, slug: slug };
  var URL_ = 'https://mrpentool.com/tools/' + slug;
  root.innerHTML = '<div class="gs-in"></div><div class="sr" role="status" aria-live="polite"></div>';
  K.box = root.firstChild;
  K.$ = function (q) { return root.querySelector(q); };
  K.$$ = function (q) { return Array.prototype.slice.call(root.querySelectorAll(q)); };
  K.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  K.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  K.FONT = '"Plus Jakarta Sans",Arial,sans-serif';

  /* tell screen readers what just happened */
  K.say = function (t) { var l = root.lastChild; l.textContent = ''; setTimeout(function () { l.textContent = t; }, 60); };

  /* ---------- saved scores ---------- */
  K.get = function (k, d) { try { var x = localStorage.getItem('hop-' + slug + '-' + k); return x == null ? d : JSON.parse(x); } catch (e) { return d; } };
  K.set = function (k, v) { try { localStorage.setItem('hop-' + slug + '-' + k, JSON.stringify(v)); } catch (e) { /* private window: play on without saving */ } };
  K.best = function (k, v) { var b = K.get('best-' + k, null), win = b == null || v > b; if (win) K.set('best-' + k, v); return { old: b, best: win ? v : b, win: win && b != null }; };

  /* ---------- random numbers that can be repeated from a seed ---------- */
  K.rng = function (s) { var a = s >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  K.shuffle = function (a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  K.pick = function (a, r) { return a[Math.floor(r() * a.length)]; };
  K.seed = function () { return Math.floor(Math.random() * 1e6); };
  /* a friend's link ends in #c=seed-score-option */
  K.link = function () { var m = /^#c=(\d{1,9})-(\d{1,7})(?:-([a-z0-9]{1,12}))?$/.exec(location.hash); return m ? { seed: +m[1], score: +m[2], opt: m[3] || '' } : null; };
  K.clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  K.ease = function (t) { t = K.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  K.pop = function (t) { t = K.clamp(t, 0, 1); return 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2); };

  /* ---------- sound: made in code, and silent until the first tap ---------- */
  var ac = null, out = null, mute = K.get('mute', false);
  function wake() {
    if (ac) { if (ac.state === 'suspended' && !document.hidden) ac.resume(); return; }
    var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    try { ac = new A(); out = ac.createGain(); out.gain.value = mute ? 0 : 0.5; out.connect(ac.destination); } catch (e) { ac = null; }
  }
  addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true);
  /* the focus ring shows for keyboard players only */
  addEventListener('pointerdown', function () { root.classList.remove('kb'); }, true); addEventListener('keydown', function () { root.classList.add('kb'); }, true);
  /* one note: pitch, length, wave, loudness, start delay, pitch to slide to */
  K.note = function (f, d, w, v, at, to) {
    if (!ac || mute || ac.state !== 'running') return;
    var t = ac.currentTime + (at || 0), o = ac.createOscillator(), g = ac.createGain();
    o.type = w || 'triangle'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.3, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + d + 0.03);
  };
  /* a puff of filtered noise: thuds, whooshes, rustles */
  var nb = null;
  K.noise = function (f, d, v, at, to, q) {
    if (!ac || mute || ac.state !== 'running') return;
    if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); var b = nb.getChannelData(0); for (var i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1; }
    var t = ac.currentTime + (at || 0), s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = nb; s.loop = true; l.type = 'bandpass'; l.Q.value = q || 0.8; l.frequency.setValueAtTime(f, t); if (to) l.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v || 0.4, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(l); l.connect(g); g.connect(out); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.03);
  };
  K.snd = {
    tap: function () { K.note(520, 0.07, 'triangle', 0.22); },
    good: function (n) { var b = 392 * Math.pow(2, Math.min(n || 0, 12) / 12); K.note(b, 0.12, 'triangle', 0.4); K.note(b * 1.5, 0.2, 'triangle', 0.38, 0.07); },
    bad: function () { K.note(170, 0.24, 'sawtooth', 0.22, 0, 90); K.noise(300, 0.14, 0.3); },
    whoosh: function () { K.noise(500, 0.34, 0.3, 0, 1900); },
    thud: function (w) { K.note(110 - (w || 0) * 16, 0.17, 'sine', 0.75, 0, 46); K.noise(260, 0.1, 0.35); },
    tick: function () { K.note(1150, 0.035, 'square', 0.07); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { K.note(f, 0.3, 'triangle', 0.36, i * 0.095); }); },
    end: function () { [523, 440, 349].forEach(function (f, i) { K.note(f, 0.28, 'triangle', 0.32, i * 0.14); }); }
  };
  var ICON = { on: '<path d="M3 9v6h4l5 4V5L7 9z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.4"/>', off: '<path d="M3 9v6h4l5 4V5L7 9z"/><path d="M15.5 9l6 6m0-6l-6 6" stroke="currentColor" stroke-width="2.6"/>' };
  K.muteBtn = function () { return '<button type="button" class="gs-ic" data-mute aria-pressed="' + mute + '" aria-label="Mute sound" title="Sound (M)"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[mute ? 'off' : 'on'] + '</svg></button>'; };
  function toggle() { mute = !mute; K.set('mute', mute); if (out) out.gain.value = mute ? 0 : 0.5; K.$$('[data-mute]').forEach(function (b) { b.setAttribute('aria-pressed', mute); b.querySelector('svg').innerHTML = ICON[mute ? 'off' : 'on']; }); }
  root.addEventListener('click', function (e) { if (e.target.closest('[data-mute]')) toggle(); });
  /* M works while the game is in use, never while someone is typing */
  addEventListener('keydown', function (e) { if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey && (root.contains(document.activeElement) || document.activeElement === document.body)) toggle(); });
  K.buzz = function (ms) { if (navigator.vibrate && !mute && !K.still) try { navigator.vibrate(ms); } catch (e) { /* not allowed here */ } };

  /* ---------- drawing ---------- */
  /* sharp canvas that fills its parent. size(w,h) runs whenever the space changes */
  K.canvas = function (cv, size) {
    var x = cv.getContext('2d'), S = { x: x, w: 0, h: 0, d: 1 };
    function fit() {
      var p = cv.parentNode, w = p.clientWidth, h = p.clientHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w || !h || (w === S.w && h === S.h && d === S.d)) return;
      S.w = w; S.h = h; S.d = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); x.setTransform(d, 0, 0, d, 0, 0); if (size) size(S);
    }
    S.fit = fit; if (window.ResizeObserver) new ResizeObserver(fit).observe(cv.parentNode); else addEventListener('resize', fit); setTimeout(fit); return S;
  };
  /* calls fn(seconds since last frame) about 60 times a second, and stops while the tab is hidden or the game is scrolled away */
  K.loop = function (fn) {
    var last = 0, on = true, id = 0, seen = true; if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; }).observe(root);
    function f(n) { if (!on) return; var dt = last ? Math.min(0.05, (n - last) / 1000) : 0; last = n; if (seen) fn(dt, n / 1000); id = requestAnimationFrame(f); }
    function vis() { cancelAnimationFrame(id); last = 0; if (document.hidden) { if (ac) ac.suspend(); if (K.onhide) K.onhide(); } else { if (ac) ac.resume(); if (on) id = requestAnimationFrame(f); } }
    document.addEventListener('visibilitychange', vis); id = requestAnimationFrame(f);
    return { stop: function () { on = false; cancelAnimationFrame(id); document.removeEventListener('visibilitychange', vis); } };
  };
  /* pointer position inside an element */
  K.at = function (e, el) { var b = el.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  K.off = function (w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  K.fonts = function (fn) { fn(); if (document.fonts && document.fonts.load) Promise.all([600, 700, 800].map(function (w) { return document.fonts.load(w + ' 40px "Plus Jakarta Sans"'); })).then(fn, function () {}); };

  /* bring the game to the top of the window when play starts */
  K.focusStage = function () { var y = root.getBoundingClientRect().top, bar = innerWidth < 768 ? 64 : 92; if (y < bar - 8 || y > bar + 90) scrollTo({ top: Math.max(0, scrollY + y - bar - (innerWidth < 768 ? 0 : 12)), behavior: K.still ? 'auto' : 'smooth' }); };

  /* ---------- confetti: K.bits(S, n, x, y) adds, K.drawBits(S, dt) draws ---------- */
  var bits = [], COL = ['#f33fab', '#bef264', '#38bdf8', '#fde047', '#fb7185', '#fff'];
  K.bits = function (n, x, y, p) { if (K.still) return; for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = (p || 260) * (0.35 + Math.random()); bits.push({ x: x, y: y, u: Math.cos(a) * v, v: Math.sin(a) * v - (p || 260) * 0.6, r: Math.random() * 6, s: 5 + Math.random() * 6, t: 0.7 + Math.random() * 0.6, c: COL[i % 6] }); } };
  K.drawBits = function (S, dt) {
    var x = S.x; bits = bits.filter(function (b) { return (b.t -= dt) > 0 && b.y < S.h + 20; });
    x.lineWidth = 1.5; x.strokeStyle = '#000';
    bits.forEach(function (b) { b.v += 900 * dt; b.x += b.u * dt; b.y += b.v * dt; b.r += 9 * dt; x.save(); x.translate(b.x, b.y); x.rotate(b.r); x.scale(1, Math.cos(b.r * 1.7)); x.fillStyle = b.c; x.fillRect(-b.s / 2, -b.s / 2, b.s, b.s); x.strokeRect(-b.s / 2, -b.s / 2, b.s, b.s); x.restore(); });
  };

  /* ---------- screens laid over the game ---------- */
  K.over = function (html, cls) { K.close(); var d = document.createElement('div'); d.className = 'gs-over ' + (cls || ''); d.innerHTML = '<div class="gs-pane">' + html + '</div>'; K.box.appendChild(d); d.scrollTop = 0; var f = d.querySelector('[data-f]'); if (f) f.focus({ preventScroll: true }); return d; };
  K.close = function () { K.$$('.gs-over').forEach(function (d) { d.remove(); }); };
  K.copy = function (t, note) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { note.textContent = 'Copied. Paste it anywhere.'; }, function () { note.innerHTML = '<textarea class="gs-ta" readonly aria-label="Your result, ready to copy">' + K.esc(t) + '</textarea>'; note.querySelector('textarea').select(); }); };

  /* o: {kicker, big, line, html, bars:[{label,text,v,c}], bg, art(x,w,h), share, seed, score, opt, dare, again, onAgain, extra:[label, fn], cls} */
  K.result = function (o) {
    var link = URL_ + (o.seed != null ? '#c=' + o.seed + '-' + o.score + (o.opt ? '-' + o.opt : '') : ''), text = o.share + '\n' + (o.dare || 'Try to beat me') + ': ' + link;
    var bars = (o.bars || []).map(function (b) { return '<div><span>' + K.esc(b.label) + '<b>' + K.esc(b.text) + '</b></span><i><u style="--v:' + (b.v * 100).toFixed(1) + '%;background:' + b.c + '"></u></i></div>'; }).join('');
    var d = K.over('<p class="gs-k">' + K.esc(o.kicker || 'Your result') + '</p><h2 tabindex="-1" data-f class="gs-big">' + K.esc(o.big) + '</h2><p class="gs-line">' + K.esc(o.line) + '</p>' + (bars ? '<div class="gs-bars">' + bars + '</div>' : '') + (o.html || '') +
      '<div class="gs-btns"><button type="button" class="btn" data-again>' + K.esc(o.again || 'Play again') + '</button>' + (o.extra ? '<button type="button" class="btn w" data-extra>' + K.esc(o.extra[0]) + '</button>' : '') + '<button type="button" class="btn w" data-share>Share</button><button type="button" class="btn w" data-save>Save picture</button></div><div class="gs-note" role="status"></div>', 'res ' + (o.cls || ''));
    var note = d.querySelector('.gs-note'), file = slug + '-result.png';
    function blob(fn) { K.card(o, function (c) { c.toBlob(fn, 'image/png'); }); }
    d.querySelector('[data-save]').onclick = function () { blob(function (b) { window.TOOLH.save(file, b, 'image/png'); note.textContent = 'Picture saved to your downloads.'; }); };
    d.querySelector('[data-share]').onclick = function () { if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ text: text }).catch(function (e) { if (e.name !== 'AbortError') K.copy(text, note); }); else K.copy(text, note); };
    d.querySelector('[data-again]').onclick = function () { if (location.hash) history.replaceState(null, '', location.pathname + location.search); K.close(); o.onAgain(); };
    if (o.extra) d.querySelector('[data-extra]').onclick = o.extra[1];
    return d;
  };
  /* the 1080 x 1350 picture people can post */
  K.card = function (o, done) {
    var c = K.off(1080, 1350), x = c.getContext('2d');
    function F(w, s) { x.font = w + ' ' + s + 'px ' + K.FONT; }
    function wrap(t, X, Y, W, L, max) { var ls = [], l = ''; String(t).split(' ').forEach(function (w) { if (l && x.measureText(l + ' ' + w).width > W) { ls.push(l); l = w; } else l = l ? l + ' ' + w : w; }); ls.push(l); ls = ls.slice(0, max); ls.forEach(function (s, i) { x.fillText(s, X, Y + i * L); }); return Y + ls.length * L; }
    K.fontsReady(function () {
      x.fillStyle = o.bg || '#bef264'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = '#000'; x.fillRect(84, 84, 936, 1106); x.fillStyle = '#fff'; x.fillRect(68, 68, 920, 1090);
      var y = 68, ah = (o.bars || []).length ? 430 : 700;
      if (o.art) { x.save(); x.beginPath(); x.rect(68, 68, 920, ah); x.clip(); x.translate(68, 68); o.art(x, 920, ah); x.restore(); x.fillStyle = '#000'; x.fillRect(68, 68 + ah, 920, 10); }
      x.lineWidth = 10; x.strokeStyle = '#000'; x.strokeRect(68, 68, 920, 1090);
      F(800, 36); var nw = x.measureText(title.toUpperCase()).width, ty = o.art ? ah + 34 : 116; x.fillStyle = '#f33fab'; x.fillRect(110, ty, nw + 44, 68); x.lineWidth = 6; x.strokeRect(110, ty, nw + 44, 68); x.fillStyle = '#000'; x.fillText(title.toUpperCase(), 132, ty + 47);
      var s = 130; F(800, s); while (x.measureText(o.big).width > 820 && s > 50) { s -= 4; F(800, s); } y = ty + 100 + s * 0.8; x.fillText(o.big, 110, y); y += 66;
      F(700, 37); y = wrap(o.line, 112, y, 830, 49, 4) + 14;
      (o.bars || []).slice(0, 5).forEach(function (b) { if (y > 1070) return; F(700, 29); x.fillStyle = '#000'; x.fillText(b.label, 112, y + 24); x.textAlign = 'right'; F(800, 29); x.fillText(b.text, 944, y + 24); x.textAlign = 'left'; x.fillStyle = '#e2e8f0'; x.fillRect(112, y + 34, 832, 22); x.fillStyle = b.c; x.fillRect(112, y + 34, 832 * K.clamp(b.v, 0.015, 1), 22); x.lineWidth = 4; x.strokeRect(112, y + 34, 832, 22); y += 74; });
      x.fillStyle = '#000'; F(800, 46); x.fillText('mrpentool.com', 68, 1272); F(600, 32); x.fillText('Free packaging games by House of Pentool', 68, 1316);
      x.fillStyle = '#f33fab'; x.fillRect(934, 1226, 78, 78); x.lineWidth = 6; x.strokeRect(934, 1226, 78, 78);
      done(c);
    });
  };
  K.fontsReady = function (fn) { if (document.fonts && document.fonts.load) Promise.all([600, 700, 800].map(function (w) { return document.fonts.load(w + ' 40px "Plus Jakarta Sans"'); })).then(fn, fn); else fn(); };
  return K;
};
