/* LETTO, the snack brand simulator, part 4 of 4: the game on the page. Screens, buttons, sounds, saving.
   Needs three.js, snack-rules.js, snack-art.js and snack-3d.js before it. */
(function (root) {
'use strict';
const R = root.SnackRules, A = root.SnackArt, { create, COLS, HEX, SIZES, PICS, FINS, SHAPES, SHOPS, MONTHS, BATCH, ACTS, STAR, clamp } = R, { FONT, INK, CREAM, box, dot, poly, text, starPath } = A;
const SLUG = 'snack-brand-simulator', URL_ = 'https://mrpentool.com/tools/' + SLUG, FEE = { INR: 1, USD: 0.08, GBP: 0.05 }, LOC = { INR: 'en-IN', USD: 'en-US', GBP: 'en-GB' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get(k, d) { try { const x = localStorage.getItem('hop-snack3-' + k); return x == null ? d : JSON.parse(x); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('hop-snack3-' + k, JSON.stringify(v)); } catch (e) { /* private window: play on without saving */ } } };
try { if (!localStorage.getItem('hop-snack3-stars') && localStorage.getItem('hop-snack2-stars')) localStorage.setItem('hop-snack3-stars', localStorage.getItem('hop-snack2-stars')); } catch (e) { /* nothing to carry over */ }
const mon = m => MONTHS[Math.min(11, m)], cap = s => s[0].toUpperCase() + s.slice(1);
const PARTY = ['#e2303a', '#f7b548', '#6ea8ea', '#9be33a', '#ffffff'], RED = '#e2303a', YEL = '#f7b548', BLUE = '#6ea8ea', GRN = '#9be33a';
/* ---------- sounds and a small tune, all made in code ---------- */
function sounds() {
  let ac = null, on = store.get('sound', true), mg, mus, run = 0, beat = 0, nextAt = 0, lvl = -1;
  const note = (f, t0, dur, type, vol, to, bus) => { if (!ac || !on) return; const t = bus ? t0 : ac.currentTime + (t0 || 0), o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.05, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(bus || mg); o.start(t); o.stop(t + dur + 0.02); };
  let hiss = null; const thud = (vol, f, dur, at, type) => { if (!ac || !on) return; if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate * 0.4 | 0, ac.sampleRate); const a = hiss.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; } const t = at || ac.currentTime, s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); l.type = type || 'lowpass'; l.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.buffer = hiss; s.connect(l).connect(g).connect(at ? mus : mg); s.start(t); s.stop(t + dur + 0.02); };
  const hz = n => 220 * Math.pow(2, n / 12), BASS = [0, 0, 7, 0, -4, -4, 3, -4, -2, -2, 5, -2, 3, 3, 10, 5], TOP = [12, 15, 19, 24, 12, 15, 20, 24, 10, 14, 17, 22, 15, 19, 22, 27];
  // a quiet tune while the street is open
  const tune = () => { if (!ac || !on || lvl < 0 || ac.state !== 'running') return; const st = 60 / (lvl > 4 ? 138 : 112) / 2; if (nextAt < ac.currentTime) nextAt = ac.currentTime + 0.05; while (nextAt < ac.currentTime + 0.14) { const b = beat % 16, bar = Math.floor(beat / 16) % 2; if (b % 4 === 0) note(110, nextAt, 0.13, 'sine', 0.5, 42, mus); if (b % 2 === 0) note(hz(BASS[b] - 12), nextAt, st * 1.6, 'triangle', 0.24, 0, mus); if (lvl > 0 && b % 2) thud(0.09, 7000, 0.04, nextAt, 'highpass'); if (lvl > 1 && b % 8 === 4) thud(0.22, 1800, 0.12, nextAt, 'bandpass'); if (lvl > 1 ? b % 2 === (b > 7 ? 1 : 0) : b % 8 === 0) note(hz(TOP[(b + bar * 3) % 16]), nextAt, st * 0.9, 'square', 0.04, 0, mus); if (lvl > 2) note(hz(TOP[(b * 5 + bar) % 16] + 12), nextAt, st * 0.6, 'triangle', 0.05, 0, mus); beat++; nextAt += st; } };
  setInterval(tune, 45);
  return {
    get on() { return on; }, tune(l) { lvl = l; },
    wake() { if (!ac) { const X = root.AudioContext || root.webkitAudioContext; if (!X) return; try { ac = new X(); mg = ac.createGain(); mg.gain.value = 0.9; mg.connect(ac.destination); mus = ac.createGain(); mus.gain.value = 0.4; mus.connect(ac.destination); } catch (e) { ac = null; } } else if (ac.state === 'suspended') ac.resume(); },
    sleep() { if (ac && ac.state === 'running') ac.suspend(); }, toggle() { on = !on; store.set('sound', on); return on; },
    coin(s) { run = Math.min(s == null ? run + 1 : s, 22); const f = 560 * Math.pow(1.04, run); note(f, 0, 0.07, 'square', 0.034); note(f * 1.5, 0.05, 0.13, 'square', 0.034); }, iou(s) { note(300 * Math.pow(1.035, Math.min(22, s || 0)), 0, 0.1, 'triangle', 0.08, 440); }, miss() { run = 0; note(190, 0, 0.2, 'sawtooth', 0.045, 95); },
    ring() { [0, 0.12, 0.36, 0.48].forEach(t => note(1180, t, 0.09, 'square', 0.03, 1320)); }, tap() { note(480, 0, 0.05, 'triangle', 0.09, 640); }, drop() { thud(0.3, 420, 0.16); note(120, 0, 0.12, 'sine', 0.16, 60); }, go() { note(294, 0, 0.07, 'square', 0.028); note(294, 0.1, 0.09, 'square', 0.028); },
    make() { for (let i = 0; i < 4; i++) setTimeout(() => thud(0.16, 900, 0.07), i * 90); },
    till() { [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.07, 0.16, 'triangle', 0.09)); }, bad() { [392, 330, 262].forEach((f, i) => note(f, i * 0.13, 0.22, 'sawtooth', 0.04)); }, fan() { [523, 523, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * 0.11, 0.2, 'square', 0.045)); }, star(k) { note(700 + k * 180, 0, 0.3, 'triangle', 0.13, 1400 + k * 200); }, lose() { [330, 262, 208, 165].forEach((f, i) => note(f, i * 0.2, 0.34, 'triangle', 0.1)); }, card() { note(440, 0, 0.06, 'triangle', 0.08, 880); }, pop() { note(660, 0, 0.09, 'triangle', 0.12, 1320); },
  };
}
const icon = k => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${{ pause: '<path d="M8 5v14M16 5v14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', on: '<path d="M4 9v6h4l5 4V5L8 9ZM17 9q2 3 0 6M20 6.500q4 5.500 0 11"/>', off: '<path d="M4 9v6h4l5 4V5L8 9ZM17 9.500l5 5M22 9.500l-5 5"/>', eye: '<path d="M2 12q10-12 20 0-10 12-20 0Z"/><circle cx="12" cy="12" r="2.500"/>', cam: '<path d="M3 8h11v9H3ZM14 11l7-3v9l-7-3"/>' }[k]}</svg>`;

/* ==================== THE GAME ==================== */
function SnackGame(out) {
  const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches, snd = sounds(), phone = matchMedia('(pointer: coarse)').matches;
  out.innerHTML = `<div class="sg" tabindex="-1"><div class="sg-sky"></div><canvas class="sg-3d" role="img" aria-label="A 3D street with your factory, a delivery truck and four shops. Your pack stands beside three rivals on each shelf."></canvas><canvas class="sg-fx" aria-hidden="true"></canvas><div class="sg-lids" aria-hidden="true"><i></i><i></i></div>
<div class="sg-hud"><div class="sg-mo"><b data-mo></b><i><u data-bar></u></i></div><div class="sg-n cash"><small>Cash</small><b data-cash></b></div><div class="sg-n owed"><small>Owed</small><b data-owed></b></div><div class="sg-n crl"><small>Crates left</small><b data-crl></b></div><div class="sg-bt"><button type="button" data-mute></button><button type="button" data-pause aria-label="Pause">${icon('pause')}</button><button type="button" data-quit aria-label="Leave the game">${icon('x')}</button></div></div>
<button type="button" class="sg-cam" data-cam hidden></button><div class="sg-tags"></div><div class="sg-over" hidden></div><div class="sg-panel"></div><div class="sr" role="status" aria-live="polite"></div></div>`;
  const el = out.firstChild, $ = q => el.querySelector(q), $$ = q => [...el.querySelectorAll(q)], panel = $('.sg-panel'), over = $('.sg-over'), cv = $('.sg-3d'), fxc = $('.sg-fx'), c = fxc.getContext('2d'), live = $('[role=status]'), tags = $('.sg-tags'), sky = $('.sg-sky');
  const W = root.SnackWorld.create(cv, { still: STILL, low: phone && (navigator.deviceMemory || 4) < 3, sky: s => { sky.style.background = s; } });
  let G = null, attract = null, cfg, view = 'title', cur = 'INR', w = 0, h = 0, dpr = 1, acc = 0, paused = false, speed = 1, cashShown = 0, owedShown = 0, stock = 0, fx = [], squint = false, pics = [], tips = store.get('tips', {}), hint = null, des = null, desShop = 0, last = 0, seenIt = true, ended = false;
  const E = () => G || attract, say = t => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 60); }, buzz = n => { if (phone && snd.on && navigator.vibrate) try { navigator.vibrate(n); } catch (e) { /* not allowed */ } };
  const cash = x => { const r = Math.round(x * FEE[cur]); return (r < 0 ? '−' : '') + Math.abs(r).toLocaleString(LOC[cur], { style: 'currency', currency: cur, maximumFractionDigits: 0 }); };
  const small = x => { const v = x * FEE[cur]; return v.toLocaleString(LOC[cur], { style: 'currency', currency: cur, minimumFractionDigits: cur === 'INR' && Math.abs(v - Math.round(v)) < 0.05 ? 0 : cur === 'INR' ? 1 : 2, maximumFractionDigits: cur === 'INR' ? 1 : 2 }); };
  const does = p => p.id === 'machine' ? `Each pack costs ${small(1.4)} less to make.` : p.d;
  const mute = () => { const b = $('[data-mute]'); b.innerHTML = icon(snd.on ? 'on' : 'off'); b.setAttribute('aria-label', snd.on ? 'Turn sound off' : 'Turn sound on'); b.setAttribute('aria-pressed', String(!snd.on)); };

  /* ---------- size and framing ---------- */
  const wide = () => w >= 900;
  function resize() { const r = el.getBoundingClientRect(); if (!r.width || !r.height) return; w = r.width; h = r.height; dpr = Math.min(2, root.devicePixelRatio || 1); fxc.width = Math.round(w * dpr); fxc.height = Math.round(h * dpr); W.size(w, h); el.classList.toggle('narrow', W.narrow()); frameIt(); }
  function frameIt() { // tell the camera which part of the screen is free
    const side = wide() && panel.classList.contains('side'), ph = panel.offsetHeight || 0, top = view === 'title' ? 12 : view === 'run' ? (W.narrow() ? 142 : 70) : view === 'design' ? 112 : 66; W.view(view === 'run' || view === 'title' || view === 'design' || view === 'hq' || view === 'show' || view === 'end' ? view : 'plan', { shop: desShop, inset: side ? [top, 14, 22, panel.offsetWidth + 34] : [top, 0, view === 'run' ? (W.narrow() ? ph + 64 : ph - 26) : ph + 12, 0] });
  }
  const put = (html, cls, focus) => { panel.className = 'sg-panel ' + (cls || ''); panel.innerHTML = html; panel.scrollTop = 0; const f = panel.querySelector('[data-f]'); if (f && focus !== false) f.focus({ preventScroll: true }); frameIt(); };
  const go = v => { view = v; el.dataset.view = v; over.hidden = true; hint = null; if (v !== 'run') { tags.innerHTML = ''; snd.tune(-1); } if (v !== 'design') { squint = false; el.classList.remove('squint'); } camBtn(); };
  const ANG = ['All shops', 'Close up', 'Ride along'], camBtn = () => { const b = $('[data-cam]'); b.hidden = view !== 'run'; b.innerHTML = icon('cam') + '<span>' + ANG[W.angle()] + '</span>'; b.setAttribute('aria-label', 'Change the camera. Now: ' + ANG[W.angle()]); };
  const full = on => { const f = on && innerWidth < 760; el.classList.toggle('full', f); document.documentElement.style.overflow = f ? 'hidden' : ''; if (on && innerWidth >= 760) { const y = el.getBoundingClientRect().top; if (y < 70 || y > 130) scrollTo({ top: Math.max(0, scrollY + y - 108), behavior: STILL ? 'auto' : 'smooth' }); } resize(); };
  const head = () => { $('[data-mo]').textContent = mon(G.S.m); $('[data-bar]').style.width = '0'; };

  /* ---------- words and bubbles drawn over the 3D ---------- */
  const spot = q => { const a = $(q).getBoundingClientRect(), b = el.getBoundingClientRect(); return [a.left + a.width / 2 - b.left, a.top + a.height / 2 - b.top]; }, pulse = q => { const n = $(q); n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); };
  const word = (s, x, y, z, col, bg) => x > -30 && x < w + 30 && fx.push({ k: 'txt', t: 0, d: 1.05, s, x: clamp(x, 60, w - 60), y, z: z || 15, c: col || INK, bg });
  const paid = (q, end) => setTimeout(() => { pulse(q); if (end) end(); }, 260);
  function overlay(dt) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); const e = E(), T = e && e.T, K = clamp(h / 640, 0.8, 1.15);
    if (view === 'run' || view === 'title') {
      for (const p of T.live) { const base = W.shops[p.i] && personAt(p); if (!base) continue; const [x, y] = base; if (x < -20 || x > w + 20) continue;
        if (p.st === 'look' && p.t > 0.1) { const fan = p.c < e.S.shops[p.i].fans, see = p.a <= Math.max(T.q[p.i].look, fan ? 0.93 : 0); if (see) { const b = clamp((p.t - 0.1) * 9); c.save(); c.translate(x, y); c.scale(b * K, b * K); dot(c, 0, 0, 10, fan ? RED : GRN, 2.4); if (fan) { c.beginPath(); c.moveTo(0, 5); c.bezierCurveTo(-8, -1, -4, -7, 0, -3); c.bezierCurveTo(4, -7, 8, -1, 0, 5); c.fillStyle = '#fff'; c.fill(); } else text(c, '!', 0, 0.8, 15, INK); c.restore(); } }
        if (p.st === 'out' && p.t < 0.9 && /empty|dear|meh/.test(p.res)) tag_(p.res === 'empty' ? 'None left' : p.res === 'dear' ? 'Too dear' : 'Hmm', x, y, p.res === 'empty' ? RED : p.res === 'dear' ? YEL : '#fff', 13 * K * clamp(p.t * 8)); }
    }
    if (hint && view === 'run') { const [x, y] = hint.at(), b = STILL ? 0 : Math.sin(performance.now() / 160) * 5; c.font = `400 15px ${FONT}`; const tw = c.measureText(hint.t).width + 26, hx = clamp(x, tw / 2 + 6, w - tw / 2 - 6), up = hint.up ? -1 : 1, yy = y + (up > 0 ? 40 : -44) + b; poly(c, [[x - 10, yy - 14 * up], [x + 10, yy - 14 * up], [x, yy - 30 * up]], RED, 3); box(c, hx - tw / 2, yy - 16, tw, 32, 5, RED, 3); text(c, hint.t, hx, yy + 1, 15, INK); }
    if (fx.length > 150) fx.splice(0, fx.length - 150);
    for (const f of fx) { f.t += dt / f.d; if (f.t < 0) continue; const t = Math.min(1, f.t);
      { const e_ = 1 - Math.pow(1 - t, 3), b = Math.min(1, t * 9) * (t < 0.12 ? 1.25 - t : 1); c.globalAlpha = clamp((1 - t) * 3); if (f.bg) tag_(f.s, f.x, f.y - e_ * 34, f.bg, f.z * b); else { c.font = `400 ${f.z * b}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = f.z * 0.34; c.strokeStyle = CREAM; c.strokeText(f.s, f.x, f.y - e_ * 34); c.fillStyle = f.c; c.fillText(f.s, f.x, f.y - e_ * 34); } c.globalAlpha = 1; }
    }
    fx = fx.filter(f => f.t < 1);
  }
  function tag_(s, x, y, bg, z) { if (z < 2) return; c.font = `400 ${z}px ${FONT}`; const m = c.measureText(s).width + z * 1.1; if (m > w - 24) { z *= (w - 24) / m; c.font = `400 ${z}px ${FONT}`; } const tw = Math.min(m, w - 24); box(c, x - tw / 2, y - z * 0.85, tw, z * 1.7, 4, bg, 2.4); text(c, s, x, y + 0.6, z, INK); }
  const personAt = p => { const v = W.head(p.key); return v && W.at(v); };

  /* ---------- the rules tell the screen what happened ---------- */
  function hear(e) {
    e.on = (k, p) => {
      const quiet = view === 'title', i = p.i, T = e.T;
      if (k === 'buy') { const s = W.slot(i), at = W.at(s); W.squash(i, 0.55); W.burst(s, quiet ? 3 : 6, [YEL, HEX[e.S.design.col], '#ffffff'], 2.4); if (quiet) return; const lag = G.lag(i); paid(lag ? '.owed' : '.cash'); word('+' + cash(p.money), at[0], at[1] - 26, 18, lag ? '#334155' : INK); if (lag) snd.iou(4); else snd.coin(); if (hint && e.S.shops[i].shelf > 2) hint = null; }
      else if (k === 'empty') { if (quiet) return; W.shake(0.4); snd.miss(); buzz(60); nudge('van', 'Shelf empty. Tap to send the truck', () => W.at(W.slot(i))); }
      else if (k === 'drop') { const s = W.slot(i); W.throw(W.vanAt(0), s, p.n, () => { W.squash(i, 1); W.burst(s, 10, ['#d6a567', '#ffffff', HEX[e.S.design.col]], 3); if (!quiet) snd.drop(); }); hint = null; }
      else if (quiet) return;
      else if (k === 'ring') { snd.ring(); say(`Party order at ${low(SHOPS[i].name)}. Three crates, cash.`); nudge('party', 'Party order! Tap to send 3 crates', () => W.at(W.slot(i))); } else if (k === 'late') { snd.miss(); hint = null; const a = W.at(W.top(i)); word('Too late', a[0], a[1] + 40, 18, '#be123c'); }
      else if (k === 'order') { const s = W.slot(i), a = W.at(s); W.burst(s, 40, PARTY, 5); paid('.cash', () => snd.till()); word('Party! +' + cash(p.money), a[0], a[1] - 40, 22, INK, YEL); W.shake(0.3); learnt('party'); }
      else if (k === 'go') snd.go(); else if (k === 'nostock') toast('No crates left in the factory');
      if (view === 'run') dayButtons();
    };
  }
  const nudge = (id, t, at, up) => { if (tips[id] || (hint && hint.id !== id)) return; hint = { id, t, at, up }; }, learnt = id => { if (tips[id]) return; tips[id] = 1; store.set('tips', tips); if (hint && hint.id === id) hint = null; };
  const low = n => /^Quickit/.test(n) ? n : 'the ' + n.toLowerCase();
  let toastT = 0; const toast = (t, cls) => { over.hidden = false; over.className = 'sg-over toast ' + (cls || ''); over.innerHTML = `<span>${t}</span>`; clearTimeout(toastT); toastT = setTimeout(() => { if (over.classList.contains('toast')) over.hidden = true; }, cls ? 2600 : 1600); };

  /* ---------- the clock ---------- */
  function frame(ts) {
    requestAnimationFrame(frame); const raw = ts - last || 16, dt = Math.min(0.05, raw / 1000); last = ts; if (document.hidden || paused || !w || !(seenIt || el.classList.contains('full'))) return; const e = E(); if (!e) return; if (raw < 200) W.pace(raw);
    if (view === 'run' || view === 'title') { acc += dt * (view === 'run' && speed > 1 ? 1.2 : view === 'run' ? 0.62 * speed : 0.62); while (acc >= 0.02) { acc -= 0.02; e.step(0.02); } if (view === 'run') dayTick(e); else if (e.T.done) demo(); }
    if (pics.length) { const [id, k] = pics.shift(); if (k.isConnected) W.picture(id, k); } stock += (e.stock() - stock) * Math.min(1, dt * 7); if (Math.abs(e.stock() - stock) < 0.6) stock = e.stock();
    const D = view === 'design' ? des : e.S.design; W.des = des; W.prices(SHOPS.map((s, i) => ({ s: small(SHAPES[D.shape].prices[D.price] - (e.S.cut > 0 && e.S.matched ? 4 : 0)), c: '#ffffff' })));
    W.post(mon(e.S.over ? Math.max(0, e.S.m - 1) : e.S.m), e.stock(), e.stock() < 4); W.frame(dt, e, stock); overlay(dt); placeTags();
    if (G) { const ow = G.owedAll(); cashShown += (G.S.cash - cashShown) * Math.min(1, dt * 8); owedShown += (ow - owedShown) * Math.min(1, dt * 8); $('[data-cash]').textContent = cash(Math.abs(G.S.cash - cashShown) < 30 ? G.S.cash : cashShown); $('[data-owed]').textContent = cash(Math.abs(ow - owedShown) < 30 ? ow : owedShown); $('.cash').classList.toggle('low', G.S.cash < G.bills()); { const n = G.stock(), t = n + ''; if ($('[data-crl]').textContent !== t) { $('[data-crl]').textContent = t; pulse('.crl'); } $('.crl').classList.toggle('low', n < 4); } }
  }
  function demo() { attract = create({ seed: 11 + Math.floor(Math.random() * 50), mode: 'easy', design: { ...cfg.design, name: cfg.name } }); const S = attract.S; S.shops.forEach(s => { s.open = true; s.shelf = 6; }); S.up = { shelf: 1, sign: 1 }; S.cash = 1e6; S.m = 2 + Math.floor(Math.random() * 3); attract.run(55); attract.T.wait = 0.3; stock = 40; hear(attract); W.reset(); }
  const save = () => { if (G && (!G.S.over || (G.S.at === 'tally' && G.S.over === 'broke' && G.canLoan()))) store.set('run5', { seed: G.seed, mode: G.mode, daily: cfg.daily || 0, dare: cfg.dare || null, S: G.S, name: cfg.name }); else store.set('run5', null); };
  const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const link = () => { const m = /^#c=(\d{1,9})-(\d{1,7})-([enh])([0-3])$/.exec(location.hash); return m ? { seed: +m[1], score: +m[2], mode: { e: 'easy', n: 'normal', h: 'hard' }[m[3]], shape: Object.keys(SHAPES)[+m[4]] } : null; };
  const starsAll = () => Object.values(store.get('stars', {})).reduce((a, b) => a + b, 0);

  /* ---------- first screen ---------- */
  function title() {
    full(false); G = null; paused = false; fx = []; const dare = link(), run = store.get('run5', null), total = starsAll(), dd = store.get('daily', {}), done = dd.day === today();
    cfg = store.get('cfg', { name: 'Munjo', shape: 'bag', mode: 'normal', cur: /India|Calcutta|Kolkata/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '') ? 'INR' : 'USD' }); cfg.daily = 0; cfg.dare = null; if (total < SHAPES[cfg.shape].need) cfg.shape = 'bag'; cur = cfg.cur; cfg.design = store.get('design', { col: 'pink', size: 2, pic: 'food', fin: 'gloss', price: 1 }); delete cfg.design.flav; cfg.design.shape = cfg.shape; go('title'); demo(); mute();
    put(`<div class="sg-logo">${A.logo()}<p><b>Snack street</b>Get noticed. Don’t go broke.</p></div>${dare ? `<p class="sg-dare">Your friend scored ${dare.score}. Same street, same luck. Beat it.</p>` : ''}<h2 class="sr">LETTO, the snack brand game</h2><div class="sg-row"><label class="sg-name"><span>Your brand</span><input maxlength="9" value="${esc(cfg.name)}" autocomplete="off" spellcheck="false"></label><button type="button" class="btn sg-go" data-go>${dare ? 'Take the dare' : run ? 'New game' : 'Play'}</button></div>
<div class="sg-row two">${run && !dare ? `<button type="button" class="btn sg-res" data-res>Carry on: ${mon(run.S.m)}</button>` : ''}<button type="button" class="btn w" data-day>${done ? `Today: ${dd.stars} star${dd.stars === 1 ? '' : 's'}` : 'Today’s street'}</button><label class="sg-set"><span class="sr">Level</span><select data-mode>${[['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']].map(m => `<option value="${m[0]}"${m[0] === cfg.mode ? ' selected' : ''}>${m[1]}</option>`).join('')}</select></label><label class="sg-set"><span class="sr">Money</span><select data-cur>${[['INR', '₹ INR'], ['USD', '$ USD'], ['GBP', '£ GBP']].map(m => `<option value="${m[0]}"${m[0] === cur ? ' selected' : ''}>${m[1]}</option>`).join('')}</select></label></div>
<fieldset class="sg-packs"><legend>Pack <small>${total} star${total === 1 ? '' : 's'} earned</small></legend>${Object.keys(SHAPES).map(k => `<label class="${total < SHAPES[k].need ? 'no' : ''}"><input type="radio" name="sg-shape" value="${k}"${k === cfg.shape ? ' checked' : ''}${total < SHAPES[k].need ? ' disabled' : ''}><span><canvas width="120" height="150" data-pk="${k}"></canvas><b>${total < SHAPES[k].need ? SHAPES[k].need + ' stars' : SHAPES[k].name}</b></span></label>`).join('')}</fieldset>`, 'title side', false);
    const thumbs = () => $$('[data-pk]').forEach(k => { const z = k.getContext('2d'); z.setTransform(1, 0, 0, 1, 0, 0); z.clearRect(0, 0, 120, 150); z.translate(60, 142); z.scale(1.62, 1.62); A.rawPack(z, { ...cfg.design, shape: k.dataset.pk, name: cfg.name, fin: 'gloss' }); }); thumbs(); if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('20px Anton'), document.fonts.load('20px Anton', '₹'), document.fonts.load('600 16px "Barlow SC"')]).then(() => { A.clearSprites(); W.redo(); if (view === 'title') thumbs(); }, () => {});
    const read = () => { cfg.name = $('.sg-name input').value.replace(/[<>&"]/g, '').trim().slice(0, 9) || 'Munjo'; const s = $('[name=sg-shape]:checked'); if (s) cfg.shape = s.value; cfg.mode = $('[data-mode]').value; cur = cfg.cur = $('[data-cur]').value; cfg.design.shape = cfg.shape; attract.S.design = { ...cfg.design, name: cfg.name }; thumbs(); };
    panel.oninput = read; const begin = f => { read(); panel.oninput = null; store.set('cfg', { name: cfg.name, shape: cfg.shape, mode: cfg.mode, cur: cfg.cur }); snd.wake(); snd.tap(); f(); };
    $('[data-go]').onclick = () => begin(() => { if (dare) { cfg.dare = dare; start(dare.seed, dare.mode, dare.shape); } else start(Math.floor(Math.random() * 1e6), cfg.mode, cfg.shape); }); $('[data-day]').onclick = () => begin(() => { cfg.daily = today(); start(cfg.daily, 'normal', 'bag'); });
    if ($('[data-res]')) $('[data-res]').onclick = () => begin(() => { cfg.daily = run.daily; cfg.dare = run.dare; cfg.name = run.name; G = create({ seed: run.seed, mode: run.mode, state: run.S }); ready(); });
  }
  function ready() { G.fmt = cash; hear(G); cashShown = G.S.cash; owedShown = G.owedAll(); stock = G.stock(); W.reset(); view = 'plan'; full(true); head(); if (G.S.at === 'tally') afterTally(); else if (G.S.at === 'move') move(); else if (G.S.evDone) batch(); else month(); }
  function start(seed, mode, shape) {
    // the first pack blends in on purpose: it takes the colour of a rival
    G = create({ seed, mode, design: { shape, col: 'red', size: 0, pic: 'food', fin: 'gloss', price: 1, name: cfg.name } }); G.S.design.col = G.S.shops[0].riv[0].col; G.fmt = cash; hear(G); cashShown = G.S.cash; owedShown = 0; stock = 0; fx = []; W.reset(); view = 'plan'; full(true); head(); designer(() => month(), true);
  }

  /* ---------- pack designer ---------- */
  function designer(next, first) {
    des = { ...G.S.design }; let step = 0; const open = G.S.shops.map((s, i) => i).filter(i => G.S.shops[i].open); desShop = open[0]; go('design'); head();
    const STEPS = ['Colour', 'Name', 'Picture', 'Finish', 'Price'], ASK = ['Which colour does nobody else have?', 'How big is your name?', 'What’s on the front?', 'What does it feel like? Drag the pack to turn it', 'What’s printed as the price?'], key = ['col', 'size', 'pic', 'fin', 'price'];
    const opts = () => step === 0 ? COLS.map(([n, x]) => ({ v: n, on: des.col === n, html: `<i style="background:${x}"></i>`, label: n })) : step === 1 ? SIZES.map((n, v) => ({ v, on: des.size === v, t: n, d: ['Neat, and hard to read', 'Easy to read up close', 'Read it from the door'][v] })) : step === 2 ? PICS.map(p => ({ v: p.id, on: des.pic === p.id, t: p.name, d: { food: 'They know what’s inside', face: 'Brings people back', pattern: 'Loud, but what is it?', window: 'Honest. Goes stale sooner' }[p.id] })) : step === 3 ? FINS.map(f => ({ v: f.id, on: des.fin === f.id, t: f.name, d: { gloss: 'Bright. Glares under tube lights', matte: `Soft, no glare. +${small(0.5)}`, kraft: `Earthy, dulls colour. +${small(0.6)}`, foil: `Fancy and shiny. +${small(1.6)}` }[f.id] })) : SHAPES[des.shape].prices.map((p, v) => ({ v, on: des.price === v, t: small(p), d: ['Easy yes, thin profit', 'What people expect', 'Needs a pack that looks worth it'][v] }));
    // the live reading: how many in 100 would spot this pack on this shelf
    const meter = () => { const m = $('.sg-meter'); if (!m) return; const a = Math.round(G.look(desShop, des).notice * 100); m.innerHTML = `<div><span>Shoppers who notice it</span><i><u style="width:${a}%"></u></i><b>${a}%</b></div>`; };
    const show = foc => {
      put(`<div class="sg-tabs" role="tablist">${STEPS.map((s, i) => `<button type="button" role="tab" aria-selected="${i === step}" data-tab="${i}">${s}</button>`).join('')}</div><h2 tabindex="-1" ${foc ? '' : 'data-f'}>${ASK[step]}</h2><div class="sg-op ${step ? '' : 'cols'}">${opts().map(x => `<button type="button" data-v="${x.v}" aria-pressed="${x.on}"${x.label ? ` aria-label="${x.label}"` : ''}>${x.html || `<b>${x.t}</b><small>${x.d}</small>`}</button>`).join('')}</div><div class="sg-dfoot"><div class="sg-meter" aria-live="polite"></div><button type="button" class="btn" data-next>${step < 4 ? 'Next' : first ? 'Start selling' : 'Print the new pack'}</button></div>`, 'design'); meter();
      over.hidden = false; over.className = 'sg-over tools'; over.innerHTML = `<div class="sg-sh">${open.length > 1 ? open.map(i => `<button type="button" data-sh="${i}" aria-pressed="${i === desShop}">${SHOPS[i].name}</button>`).join('') : `<span>${SHOPS[open[0]].name}</span>`}</div><button type="button" class="sq" data-sq aria-pressed="${squint}">${icon('eye')}${squint ? 'Open eyes' : 'Squint'}</button>`;
      over.querySelectorAll('[data-sh]').forEach(b => { b.onclick = () => { desShop = +b.dataset.sh; snd.tap(); show(true); }; }); over.querySelector('[data-sq]').onclick = () => { squint = !squint; el.classList.toggle('squint', squint); snd.tap(); show(true); };
      $$('.sg-op button').forEach(b => b.onclick = () => { const v = b.dataset.v; des[key[step]] = step === 1 || step === 4 ? +v : v; W.pop(); snd.pop(); $$('.sg-op button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); meter(); });
      $$('[data-tab]').forEach(b => b.onclick = () => { step = +b.dataset.tab; snd.tap(); show(); }); $('[data-next]').onclick = () => { snd.tap(); if (step < 4) { step++; return show(); } G.redesign(des); store.set('design', { col: des.col, size: des.size, pic: des.pic, fin: des.fin, price: des.price }); next(); };
      if (foc) { const b = $('.sg-op [aria-pressed=true]'); if (b) b.focus({ preventScroll: true }); }
    }; show();
  }

  /* ---------- a month ---------- */
  function month() {
    go('plan'); const got = G.open(), S = G.S; head(); S.evDone = false; S.at = null;
    if (got > 0) { paid('.cash', () => snd.till()); setTimeout(() => toast(`${cash(got)} of old bills got paid`), 200); }
    const e = G.event(); if (!e) return batch();
    put(`<div class="sg-ev"><canvas width="640" height="240" data-face></canvas><div><h2 tabindex="-1" data-f>${esc(e.t)}</h2><p>${esc(e.d)}</p></div></div><div class="sg-op big">${e.a.map((a, i) => `<button type="button" data-a="${i}"${a.off ? ' disabled' : ''}><b>${esc(a.t)}</b><small>${esc(a.d)}</small></button>`).join('')}</div>`, 'event card'); A.face($('[data-face]'), e.face, S); snd.till();
    $$('[data-a]').forEach(b => b.onclick = () => { snd.tap(); const n = S.shops.map(s => s.open); G.answer(+b.dataset.a); S.shops.forEach((s, i) => { if (s.open && !n[i]) snd.fan(); }); if (S.redo) designer(() => batch()); else batch(); });
  }
  // one question a month: how many crates
  function batch() {
    const S = G.S, L = S.log[S.log.length - 1], have = G.stock(), onShelf = S.shops.reduce((a, s) => a + s.shelf, 0); go('plan'); S.evDone = true; save();
    const tip = !L ? 'Nobody knows you yet. Most first months sell 5 to 15 crates.' : S.m === 9 ? `It’s festival month. Last month ${L.sold + L.missed} crates were wanted, and this one is far busier.` : `Last month people wanted <b>${L.sold + L.missed} crates</b>.${S.reel > 1 ? ' The reel will bring more.' : ''}${S.m === 8 ? ' The festival is next month.' : ''}`;
    put(`<h2 tabindex="-1" data-f>How many crates will you make?</h2><p>${tip}${have + onShelf ? ` You still have ${have + onShelf}.` : ''}</p><div class="sg-op big sg-q">${BATCH.map(q => { const c = G.batchCost(q); return `<button type="button" data-q="${q}"${c > S.cash ? ' disabled' : ''}><b>${q}</b><small>${cash(c)}</small></button>`; }).join('')}</div><div class="sg-foot"><button type="button" class="lnk" data-q="0">Make none</button><span>Bills this month: <b>${cash(G.bills())}</b></span></div>`, 'side card make');
    $$('[data-q]').forEach(b => b.onclick = () => { const q = +b.dataset.q; if (!q && !have && !onShelf && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Sure? You have nothing to sell'; return; } if (!G.run(q)) return; if (q) { snd.make(); W.press(3); W.burst(W.facTop(), 14, ['#f7b548', '#ffffff'], 3.5); } day(); });
  }
  function day() {
    acc = 0; ended = false; const S = G.S, op = S.shops.map((s, i) => i).filter(i => S.shops[i].open), T = G.T; go('run'); T.wait = S.m === 0 ? 2.6 : 1.5;
    put(`<div class="sg-live"><span data-live></span><button type="button" data-speed aria-pressed="${speed > 1}">${speed > 1 ? 'Normal speed' : 'Faster'}</button></div>`, 'day', false);
    tags.innerHTML = op.map(i => `<button type="button" data-send="${i}"><b>${SHOPS[i].name}</b><span class="num"></span><span class="pips"></span><em hidden></em></button>`).join(''); $$('[data-send]').forEach(b => b.onclick = () => tapShop(+b.dataset.send));
    $('[data-speed]').onclick = e => { speed = speed === 1 ? 2 : 1; e.currentTarget.setAttribute('aria-pressed', String(speed > 1)); e.currentTarget.textContent = speed > 1 ? 'Normal speed' : 'Faster'; snd.tap(); }; dayButtons(); el.focus({ preventScroll: true }); if (S.m === 9) toast('Festival rush!'); snd.tune(1);
    if (!tips.van) hint = { id: 'van', t: 'Tap the shop to fill the shelf', at: () => W.at(W.slot(op[0])) }; W.focus(op[0]);
  }
  function dayTick(e) {
    const T = e.T; $('[data-bar]').style.width = clamp(T.t / T.len) * 100 + '%';
    for (const o of T.orders) if (o.st === 1) { const b = $(`[data-send="${o.i}"] em`); if (b) { b.hidden = false; b.style.setProperty('--k', 1 - o.t / o.len); b.textContent = 'Party! 3 crates, cash'; } } $$('[data-send] em').forEach(b => { if (!b.hidden && !T.orders.some(o => o.st === 1 && o.i === +b.parentNode.dataset.send)) b.hidden = true; });
    if (T.done && !ended) { ended = true; snd.tune(-1); tally(); }
  }
  function dayButtons() {
    const S = G && G.S, T = G && G.T; if (!T || view !== 'run') return; const cp = G.shelfCap(); $$('[data-send]').forEach(b => { const i = +b.dataset.send, n = S.shops[i].shelf; b.className = (n < 2 ? 'low ' : '') + (T.queue.includes(i) || (T.van.to === i && T.van.st === 'go') ? 'on' : ''); const q = b.querySelector('.pips'), k = n + '/' + cp; if (q.dataset.k !== k) { q.dataset.k = k; b.querySelector('.num').textContent = k; q.innerHTML = Array.from({ length: cp }, (_, j) => `<i${j < n ? ' class="y"' : ''}></i>`).join(''); } b.setAttribute('aria-label', `Send the truck to ${low(SHOPS[i].name)}. ${n} crates on the shelf.`); });
    const l = $('[data-live]'); if (l) l.innerHTML = `Sold <b>${T.sold}</b>${T.missed ? ` <span>Missed <b class="r">${T.missed}</b></span>` : ''}`;
  }
  function placeTags() { if (view !== 'run') return; const t = $$('[data-send]'); t.forEach(b => b.classList.toggle('here', W.angle() !== 0 && W.looking() === +b.dataset.send)); if (W.narrow()) { t.forEach(b => { b.style.transform = ''; }); return; } const row = W.angle() !== 0; tags.classList.toggle('row', row); if (row) { t.forEach((b, k) => { b.style.transform = `translate(${w / 2 + (k - (t.length - 1) / 2) * 148}px,${h - 76}px) translate(-50%,-100%)`; }); return; } t.forEach(b => { const [x, y] = W.at(W.top(+b.dataset.send)), bw = b.offsetWidth / 2 + 3; b.style.transform = `translate(${clamp(x, bw, w - bw)}px,${Math.max(100, y)}px) translate(-50%,-100%)`; }); }
  function tapShop(i) { if (view !== 'run' || paused) return; if (!G.S.shops[i].open) return toast('You don’t sell there yet'); W.focus(i); if (G.send(i)) { snd.tap(); W.squash(i, 0.35); learnt('van'); } dayButtons(); }

  /* ---------- month end ---------- */
  // one bar for every rupee: each cost starts where the last one stopped
  const barRow = (t, l, w_, c_, v) => `<div class="gr"><span>${t}</span><i><u class="${c_}" style="left:${l.toFixed(1)}%;width:${Math.max(0.8, w_).toFixed(1)}%"></u></i><b>${v}</b></div>`;
  function money(logs, year) {
    const sum = f => logs.reduce((a, l) => a + (f(l) || 0), 0), inn = sum(l => l.got + l.inCash), make = sum(l => l.makeCost), bills = sum(l => l.bills), left = inn - make - bills, span = Math.max(inn, make + bills, 1), z = Math.max(0, -left), pc = x => x / span * 100;
    return `<div class="sg-gr">${barRow('Money in', pc(z), pc(inn), 'g', cash(inn))}${make ? barRow('Making packs', pc(inn + z - make), pc(make), 'c', cash(-make)) : ''}${barRow('Rent and wages', pc(inn + z - make - bills), pc(bills), 'c', cash(-bills))}${year ? '' : barRow(left < 0 ? 'Cash down by' : 'Cash up by', 0, pc(Math.abs(left)), left < 0 ? 'x' : 'p', cash(Math.abs(left)))}</div>`;
  }
  // who walked away, and the one thing that would help most
  function lost(logs) {
    const by = SHOPS.map((s, i) => logs.reduce((a, l) => { const b = l.by[i]; a.n += b.n; a.eye += b.n - b.saw; a.dear += b.dear; a.empty += b.empty; a.meh += b.saw - b.dear - b.empty - b.sold; return a; }, { n: 0, eye: 0, dear: 0, empty: 0, meh: 0 })), tot = k => by.reduce((a, b) => a + b[k], 0), n = tot('n'), K = [['eye', 'Didn’t notice it', 'x'], ['meh', 'Put it back', 'c'], ['dear', 'Found it too dear', 'c'], ['empty', 'Shelf was empty', 'x']], top = Math.max(1, ...K.map(k => tot(k[0])));
    const worst = K.slice().sort((a, b) => tot(b[0]) - tot(a[0]))[0][0], w_ = tot(worst), si = by.reduce((a, b, i) => b[worst] > by[a][worst] ? i : a, 0), name = low(SHOPS[si].name), c_ = by[si][worst], who_ = `${c_} ${c_ === 1 ? 'person' : 'people'}`, last = logs[logs.length - 1];
    const line = w_ < 3 ? '' : `<b>Your biggest leak:</b> ` + { eye: `${who_} walked past your pack at ${name}. Try a colour no rival there has, or a bigger name.`, meh: `${who_} at ${name} picked it up and put it back. Show the snack on the pack, or buy the better recipe.`, dear: `${who_} at ${name} put it back over the price. Drop the price, or make the pack look worth it.`, empty: `${who_} found your shelf empty at ${name}. ${last.stale || G.stock() ? 'Send the truck before the light turns red.' : 'Make a bigger batch.'}` }[worst];
    return { n, line, html: `<div class="sg-gr s">${K.map(k => barRow(k[1], 0, tot(k[0]) / top * 100, k[2], tot(k[0]))).join('')}</div>` };
  }
  function tally() {
    const L = G.close(), S = G.S; go('tally'); fx = []; if (L.cash >= 0) snd.till(); else snd.bad(); S.evDone = false; S.at = 'tally'; save(); const leak = lost([L]), ow = G.owedAll();
    const first = S.shops.map((s, i) => i).filter(i => S.shops[i].open && L.by[i].n)[0], good = first == null ? '' : `<b>${SHOPS[first].name}:</b> ${G.review(first).good}`;
    put(`<h2 tabindex="-1" data-f>${mon(L.m)}: ${L.sold} crate${L.sold === 1 ? '' : 's'} sold</h2><h3>Where your money went</h3>${money([L])}${ow || L.stale ? `<p>${ow ? `Shops still owe you <b>${cash(ow)}</b>. ` : ''}${L.stale ? `<b>${L.stale} crates</b> went stale.` : ''}</p>` : ''}<h3>Shoppers you lost, out of ${leak.n}</h3>${leak.html}<p class="sg-why">${leak.line || good}</p><button type="button" class="btn sg-next" data-n>Next</button>`, 'tally side card');
    say(`${mon(L.m)}. ${L.sold} crates sold. Cash ${cash(S.cash)}.`); $('[data-n]').onclick = () => { snd.tap(); afterTally(); };
  }
  function bank() {
    go('plan'); snd.bad(); put(`<div class="sg-ev"><canvas width="640" height="240" data-face></canvas><div><h2 tabindex="-1" data-f>You’re ${cash(-G.S.cash)} short</h2><p>The bank will lend ${cash(40000)} once. You pay back ${cash(8000)} a month for six months. ${G.owedAll() > -G.S.cash ? `Shops owe you ${cash(G.owedAll())}, but not today.` : ''}</p></div></div><div class="sg-op big"><button type="button" data-l="1"><b>Take the loan</b><small>One more chance</small></button><button type="button" data-l="0"><b>Close the shop</b><small>See what went wrong</small></button></div>`, 'event card'); A.face($('[data-face]'), 'suit', G.S);
    $$('[data-l]').forEach(b => b.onclick = () => { snd.tap(); if (b.dataset.l === '1') { G.loan(); const a = G.S.m % 4 === 0 && G.S.m < 12; if (G.S.over) return end(); if (a && G.S.acts.length < G.S.m / 4) G.S.acts.push(false); move(); } else end(); });
  }
  // what comes after the month-end screen; also where a saved game picks up if the page was closed there
  function afterTally() { const S = G.S, L = S.log[S.log.length - 1]; if (S.over === 'broke') return G.canLoan() ? bank() : end(); if (L.act) return curtain(L.act); move(); }
  function curtain(a) {
    if (G.S.over === 'won') return end(); go('plan'); const goal = ACTS[a.a].goal, nx = ACTS[a.a + 1], pk = a.ok ? G.perks() : []; if (a.ok) { snd.fan(); for (let i = 0; i < 5; i++) setTimeout(() => W.firework(), i * 240); }
    put(`<h2 tabindex="-1" data-f>${a.ok ? `Act ${a.a + 1} done: ${a.sold} crates` : `Act ${a.a + 1}: ${a.sold} of ${goal} crates`}</h2><p>${pk.length ? 'You beat the goal. Take one of these for free.' : a.ok ? 'You beat the goal.' : 'You missed the goal, so no gift this time. You’re still open.'}</p>${pk.length ? `<div class="sg-op big">${pk.map(p => `<button type="button" data-p="${p.id}"><b>${p.t}</b><small>${esc(does(p))}</small></button>`).join('')}</div>` : ''}<p class="sg-act"><b>${nx.name}.</b> Sell ${nx.goal} crates by the end of ${mon(a.a * 4 + 7)}.</p>${pk.length ? '' : '<button type="button" class="btn sg-next" data-n>Next</button>'}`, 'event card');
    const on = () => { G.S.log[G.S.log.length - 1].act = null; move(); }; $$('[data-p]').forEach(b => b.onclick = () => { snd.till(); G.buy(b.dataset.p, true); on(); }); if ($('[data-n]')) $('[data-n]').onclick = () => { snd.tap(); on(); };
  }
  // pictures are taken in the real 3D street, one a frame
  const paint = () => { pics = $$('[data-pic]').map(k => [k.dataset.pic, k]); }, name_ = m => m.kind === 'shop' ? 'Sell at ' + low(m.t) : m.t;
  // one move between months, or keep the cash
  function move() {
    const S = G.S; head(); go('hq'); S.evDone = false; S.at = 'move'; const mv = G.moves(), a = Math.floor(S.m / 4), sold = S.log.slice(a * 4).reduce((x, l) => x + l.sold, 0), g = ACTS[a]; save();
    put(`<h2 tabindex="-1" data-f>One move before ${mon(S.m)}</h2><p>You have <b>${cash(S.cash)}</b>. Next bills are ${cash(G.bills())}. Tap one to see it.</p><div class="sg-shop">${mv.map((m, i) => `<button type="button" data-i="${i}" class="k-${m.kind}"><header><em>${cash(m.cost)}</em></header><canvas width="320" height="200" data-pic="${m.id}"></canvas><b>${name_(m)}</b></button>`).join('')}</div><p class="sg-goal"><span style="width:${clamp(sold / g.goal) * 100}%"></span><b>Goal by ${mon(a * 4 + 3)}: ${sold} of ${g.goal} crates</b></p><button type="button" class="btn sg-next" data-n>Keep the cash</button>`, 'move side card'); paint();
    $('[data-n]').onclick = () => { snd.tap(); month(); }; $$('[data-i]').forEach(b => b.onclick = () => { snd.card(); peek(mv[+b.dataset.i]); });
  }
  // the camera goes to the real thing, already in place, before you pay
  function peek(m) {
    const S = G.S, left = S.cash - m.cost, can = left >= 0; go('show'); W.show(m.id);
    put(`<h2 tabindex="-1" data-f>${name_(m)}</h2><p>${esc(does(m))}</p><p class="sg-left">${can ? `After this you’d have <b class="${left < G.bills() ? 'low' : ''}">${cash(left)}</b>. Next bills are ${cash(G.bills())}.` : `You have ${cash(S.cash)}.`}</p><div class="sg-row"><button type="button" class="btn sg-go" data-buy${can ? '' : ' disabled'}>${can ? `Buy for ${cash(m.cost)}` : `Costs ${cash(m.cost)}`}</button><button type="button" class="btn w" data-back>Back</button></div>`, 'peek side card');
    $('[data-back]').onclick = () => { snd.tap(); move(); };
    $('[data-buy]').onclick = () => { if (!G.buy(m.id)) return; head(); snd.fan(); buzz(25); if (m.id === 'design') return designer(() => month()); const at = W.lookingAt(); for (let n = 0; n < 3; n++) setTimeout(() => W.burst(at, 26, PARTY, 4.5), n * 200); toast(m.kind === 'shop' ? SHOPS[m.i].name + ' is open' : 'Bought: ' + m.t); $('.sg-row').remove(); setTimeout(() => { if (view === 'show') month(); }, STILL ? 500 : 1500); };
  }

  /* ---------- the ending ---------- */
  function end() {
    const S = G.S, won = S.over === 'won', st = G.stars(), wo = G.worth(), score = Math.max(0, Math.round(won ? wo / 1000 : S.m * 3)), code = { easy: 'e', normal: 'n', hard: 'h' }[G.mode], all = store.get('stars', {}), k0 = starsAll(), sk = cfg.daily ? 'd' + cfg.daily : G.mode + S.design.shape; store.set('run5', null);
    if (st > (all[sk] || 0)) { all[sk] = st; store.set('stars', all); } const k1 = starsAll(), fresh = Object.keys(SHAPES).filter(k => SHAPES[k].need > k0 && SHAPES[k].need <= k1); if (cfg.daily) { const d = store.get('daily', {}); if (d.day !== cfg.daily || d.stars < st) store.set('daily', { day: cfg.daily, stars: st }); }
    go('end'); if (won) { snd.fan(); [0, 1, 2].forEach(i => { if (i < st) setTimeout(() => { snd.star(i); W.firework(); W.firework(); }, 500 + i * 420); }); if (st > 1 && !STILL) for (let i = 0; i < 14; i++) setTimeout(() => { if (view === 'end') W.firework(); }, 2000 + i * 520); } else snd.lose();
    const by = SHOPS.map((s, i) => S.log.reduce((a, l) => { a.n += l.by[i].n; a.saw += l.by[i].saw; return a; }, { i, n: 0, saw: 0 })).filter(b => b.n), nt = Math.round(by.reduce((a, b) => a + b.saw, 0) / Math.max(1, by.reduce((a, b) => a + b.n, 0)) * 100), sold = S.log.reduce((a, l) => a + l.sold, 0), missed = S.log.reduce((a, l) => a + l.missed, 0), owed = G.owedAll(), stale = S.log.reduce((a, l) => a + l.stale, 0);
    const why = won ? (st === 3 ? `Your brand is worth ${cash(wo)}. You started with ${cash(G.start)}.` : `Your brand is worth ${cash(wo)}. ${cash(G.start * STAR[st - 1])} gets you ${st === 2 ? 'three' : 'two'} stars.`) : owed > -S.cash ? `You were ${cash(-S.cash)} short while shops owed you ${cash(owed)}. You ran out of cash, not customers.` : stale + G.stock() > 15 ? `${stale + G.stock()} crates never got sold. Your cash was sitting in boxes.` : nt < 45 ? `Only ${nt} in 100 shoppers noticed your pack. You can’t sell what nobody sees.` : 'The bills came to more than your sales. You needed another shop, or a dearer pack.';
    const rev = by.map(b => G.review(b.i)), clash = rev.filter(r => r.bad && /too close|sits next/.test(r.bad.t)), nm = r => low(SHOPS[r.i].name), bc = G.bestColour(), li = (t, ok) => `<li class="${ok ? 'ok' : ''}">${t}</li>`;
    let notes = clash.length > 1 ? li(`<b>${S.design.col === 'sky' ? 'Sky blue' : cap(S.design.col)} was already taken</b> at ${clash.slice(0, -1).map(nm).join(', ')} and ${nm(clash[clash.length - 1])}. Two packs in one colour read as one block.`) : ''; const told = {};
    rev.forEach(r => { if (clash.length > 1 && clash.includes(r)) { r = { ...r, bad: r.all.filter(x => !/too close|sits next/.test(x.t))[0] }; if (!r.bad) return; } const t = r.bad ? r.bad.t + ' ' + r.bad.fix : r.good; if (told[t]) return; told[t] = 1; notes += li(`<b>${SHOPS[r.i].name}.</b> ${t}`, !r.bad); }); notes += bc.same || bc.n - bc.mine < 4 ? li(`<b>Your colour was right for this street.</b> About ${bc.mine} in 100 strangers would spot it.`, true) : li(`<b>Try ${bc.col} on this street.</b> About ${bc.n} in 100 strangers would spot it. Yours gets ${bc.mine}.`, true);
    const dare = cfg.dare ? (score > cfg.dare.score ? 'You beat your friend. ' : score === cfg.dare.score ? 'Level with your friend. ' : `Your friend still leads with ${cfg.dare.score}. `) : '';
    put(`<div class="sg-stars" role="img" aria-label="${st} of 3 stars">${[0, 1, 2].map(i => `<svg viewBox="0 0 40 40" class="${i < st ? 'y' : ''}" style="animation-delay:${0.5 + i * 0.42}s"><path d="M20 3l5 11 12 1.500-9 8 2.500 12L20 29.500 9.500 35.500 12 23.500 3 15.500 15 14Z"/></svg>`).join('')}</div><h2 tabindex="-1" data-f>${won ? ['', 'You stayed open', 'A proper brand', 'King of the street'][st] : `Shut in ${mon(S.m - 1)}`}</h2><p>${dare}${why}</p><p class="sg-sc"><span><b>${score}</b> points</span><span><b>${sold}</b> crates</span><span><b>${nt}%</b> noticed you</span>${missed ? `<span><b>${missed}</b> found it empty</span>` : ''}</p>${fresh.length ? `<p class="sg-dare">New pack ready: ${SHAPES[fresh[0]].name}</p>` : ''}
<div class="sg-row"><button type="button" class="btn" data-again>Play again</button><button type="button" class="btn w" data-same>Same street</button><button type="button" class="btn w" data-copy>Copy dare</button><button type="button" class="btn w" data-img>Save picture</button></div><div class="sg-msg" role="status"></div><h3>Where all your money went</h3>${money(S.log, true)}${(() => { const q = lost(S.log); return `<h3>Shoppers you lost, out of ${q.n}</h3>${q.html}${q.line ? `<p class="sg-why">${q.line}</p>` : ''}`; })()}<h3>Your pack, looked at by a designer</h3><ul>${notes}</ul>`, 'end side card');
    const url = `${URL_}#c=${G.seed}-${score}-${code}${Object.keys(SHAPES).indexOf(S.design.shape)}`, share = `${cfg.daily ? 'Today’s snack street' : 'LETTO'}: ${'★'.repeat(st)}${'☆'.repeat(3 - st)} ${won ? `${S.design.name} is worth ${cash(wo)}` : `${S.design.name} went bust in ${mon(S.m - 1)}`}. ${nt}% of shoppers noticed my pack.\nSame street, your turn: ${url}`, msg = $('.sg-msg'), seed = G.seed, mode = G.mode, shp = S.design.shape;
    $('[data-again]').onclick = () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); snd.tap(); title(); }; $('[data-same]').onclick = () => { snd.tap(); start(seed, mode, shp); };
    $('[data-copy]').onclick = () => (navigator.clipboard ? navigator.clipboard.writeText(share) : Promise.reject()).then(() => { msg.textContent = 'Copied. Paste it to a friend.'; }, () => { msg.innerHTML = `<textarea readonly aria-label="Your result, ready to copy">${esc(share)}</textarea>`; msg.firstChild.select(); });
    $('[data-img]').onclick = () => card({ st, won, wo, nt, sold, score }).toBlob(b => { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = 'letto.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); msg.textContent = 'Saved to your downloads'; }, 'image/png');
    say(`${won ? st + ' stars.' : 'Your brand closed.'} ${why}`);
  }
  // a picture to share: the shelf in 3D, then the score
  function card(o) {
    const k = document.createElement('canvas'); k.width = 1080; k.height = 1350; const z = k.getContext('2d'), S = G.S; z.fillStyle = o.won ? YEL : RED; z.fillRect(0, 0, 1080, 1350); z.fillStyle = INK; z.fillRect(76, 76, 948, 1130); z.fillStyle = CREAM; z.fillRect(60, 60, 948, 1130);
    const sh = S.shops.map((s, i) => i).filter(i => S.shops[i].open).pop(), over_ = S.over; des = { ...S.design }; W.des = des; S.over = null; W.size(948, 610); W.view('design', { shop: sh, inset: [30, 20, 60, 20] }); W.snap(); W.frame(0.001, G, G.stock()); { const g = z.createLinearGradient(0, 60, 0, 670); g.addColorStop(0, RED); g.addColorStop(1, YEL); z.fillStyle = g; } z.fillRect(60, 60, 948, 610); z.drawImage(cv, 60, 60, 948, 610); S.over = over_; resize(); W.snap();
    z.lineWidth = 10; z.strokeStyle = INK; z.strokeRect(60, 60, 948, 1130); z.fillStyle = INK; z.fillRect(60, 666, 948, 8); for (let i = 0; i < 3; i++) { starPath(z, 158 + i * 118, 760, 52); z.fillStyle = i < o.st ? YEL : '#e5e7eb'; z.fill(); z.lineWidth = 7; z.lineJoin = 'round'; z.stroke(); }
    const fit = (s, x, y, f, m) => { z.font = `400 ${f}px ${FONT}`; const q = Math.min(1, m / z.measureText(s).width); text(z, s, x, y, f * q, INK, 'left'); }; fit(o.won ? `${S.design.name} is worth ${cash(o.wo)}` : `${S.design.name} shut in ${mon(S.m - 1)}`, 104, 880, 68, 860); fit(`${o.nt} in 100 shoppers noticed the pack`, 104, 968, 42, 860); fit(`${o.sold} crates sold. ${o.score} points${G.mode === 'hard' ? ' on hard' : ''}.`, 104, 1032, 42, 860); fit(cfg.daily ? 'Today’s street, ' + String(cfg.daily).replace(/(\d{4})(\d\d)(\d\d)/, '$3/$2/$1') : 'Same street, your turn', 104, 1110, 36, 860); fit('mrpentool.com', 60, 1262, 46, 600); fit('LETTO, a snack brand game by House of Pentool', 60, 1310, 32, 800); return k;
  }

  /* ---------- controls ---------- */
  const pause = on => { if (view !== 'run') return; paused = on; if (on) { snd.tune(-1); over.hidden = false; over.className = 'sg-over pause'; over.innerHTML = '<button type="button" class="btn">Paused. Tap to go on</button>'; const b = over.firstChild; b.onclick = () => pause(false); b.focus({ preventScroll: true }); } else { over.hidden = true; el.focus({ preventScroll: true }); snd.wake(); } };
  let drag = null;
  const target = (x, y) => view === 'run' && G && G.T ? W.shopAt(x, y) : -1;
  const act = (x, y) => { const t = target(x, y); if (t >= 0) tapShop(t); }, xy = ev => { const r = cv.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }; let walk = null;
  cv.addEventListener('pointerdown', ev => { const [x, y] = xy(ev); if (view === 'design' || (view === 'run' && W.angle() === 1)) { try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* fine */ } } if (view === 'design') { drag = ev.clientX; return; } if (paused || view !== 'run') return; if (W.angle() === 1) walk = { x, y, x0: x, far: 0 }; else act(x, y); });
  cv.addEventListener('pointermove', ev => { const [x, y] = xy(ev); if (drag != null) { W.spin((ev.clientX - drag) * 0.012); drag = ev.clientX; return; } if (walk) { walk.far = Math.max(walk.far, Math.abs(x - walk.x0)); if (walk.far > 9) W.walk(x - walk.x, true); walk.x = x; return; } if (ev.pointerType === 'mouse') { W.mouse(x / w * 2 - 1, 1 - y / h * 2); cv.style.cursor = view === 'run' ? (target(x, y) >= 0 ? 'pointer' : '') : view === 'design' ? 'grab' : ''; } });
  ['pointerup', 'pointercancel'].forEach(e => cv.addEventListener(e, () => { drag = null; if (walk) { const q = walk; walk = null; if (q.far > 9) W.walk(0, false); else if (e === 'pointerup' && !paused) act(q.x, q.y); } }));
  $('[data-cam]').onclick = () => { snd.tap(); W.angle((W.angle() + 1) % 3); camBtn(); };
  $('[data-mute]').onclick = () => { snd.wake(); snd.toggle(); mute(); snd.tap(); }; $('[data-pause]').onclick = () => pause(!paused); $('[data-quit]').onclick = () => { if (view === 'title') return; if (view !== 'end') { const b = $('[data-quit]'); if (!b.dataset.sure) { b.dataset.sure = 1; toast(store.get('run5', null) ? 'Tap again to leave. This month is saved.' : 'Tap again to leave this game'); setTimeout(() => { delete b.dataset.sure; }, 2200); return; } delete b.dataset.sure; } title(); };
  document.addEventListener('keydown', ev => {
    if (view === 'title' || ev.ctrlKey || ev.metaKey || ev.altKey || /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName) || !(el.contains(ev.target) || ev.target === document.body)) return; const k = ev.key.toLowerCase();
    if (k === 'm') $('[data-mute]').click(); else if (k === 'p' && view === 'run') pause(!paused); else if (view === 'run' && k === 'v') $('[data-cam]').click();
    else if (/^[1-9]$/.test(k)) { const b = $$(view === 'run' ? '[data-send]' : '.sg-op button, .sg-shop button')[+k - 1]; if (b && !b.disabled) { if (view !== 'run') b.focus({ preventScroll: true }); b.click(); } } else if (/^arrow/.test(k) && view !== 'run' && $$('.sg-op button').length) { const a = $$('.sg-op button:not(:disabled)'), i = a.indexOf(document.activeElement), n = a[(i + (/right|down/.test(k) ? 1 : -1) + a.length) % a.length]; if (n) { n.focus({ preventScroll: true }); ev.preventDefault(); } }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(true); snd.sleep(); } else if (view !== 'run') snd.wake(); });
  if (root.IntersectionObserver) new IntersectionObserver(a => { seenIt = a[a.length - 1].isIntersecting; if (!seenIt && view === 'run' && !paused && !el.classList.contains('full')) pause(true); }).observe(el); if (root.ResizeObserver) { new ResizeObserver(() => { const r = el.getBoundingClientRect(); if (Math.abs(r.width - w) > 1 || Math.abs(r.height - h) > 1) resize(); }).observe(el); new ResizeObserver(() => frameIt()).observe(panel); }
  cv.addEventListener('webglcontextlost', ev => { ev.preventDefault(); save(); put('<h2>The 3D picture stopped</h2><p>Your phone took the graphics back. Reload the page and press Carry on.</p>', 'event card'); });
  if (root.__SNACKTEST) root.__SNACKTEST({ get G() { return G; }, get view() { return view; }, set speed(v) { speed = v; }, W, card, end, tally });
  resize(); title(); requestAnimationFrame(frame);
}
const host = document.getElementById('game'); if (host) { if (root.SnackWorld && root.SnackWorld.ok()) SnackGame(host); else host.innerHTML = '<p class="gs-load"><span>This game is drawn in 3D, and this browser has 3D switched off. Try it in Chrome, Safari or Firefox, or play the <a href="shelf-test-game">supermarket shelf game</a>.</span></p>'; }
})(window);
