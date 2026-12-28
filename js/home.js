/* House of Pentool homepage motion. No libraries. */
(() => {
  window.hopMotion = true;
  const root = document.documentElement, moving = root.classList.contains('js');
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, at, parent) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); parent && parent.append(e); return e; };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  /* The character stands on his nib: the tip of the logo sits exactly on (0,0) */
  const penMan = (h, parent) => { const g = make('g', {}, parent); make('use', { href: '#penman', width: h * .436, height: h, x: -h * .2318, y: -h }, g); return g; };

  /* ---------- client logos: the row is copied here so the page itself only carries it once ---------- */
  const track = $('.hm-track'), row = track && $('ul', track);
  if (moving && row) {
    $$('img', row).forEach(i => { i.loading = 'eager'; });
    for (let i = 0; i < 5; i++) { const c = row.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $$('img', c).forEach(m => { m.alt = ''; }); track.append(c); }
    track.classList.add('run');
  }

  /* ---------- reveal on scroll ---------- */
  if (moving) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.matches('.hm-card')) setTimeout(() => e.target.classList.add('done'), 1300);
    }), { threshold: .2, rootMargin: '0px 0px -6% 0px' });
    $$('[data-in], .hm-card').forEach(e => io.observe(e));
    setTimeout(() => root.classList.add('go'), root.classList.contains('intro') ? 1500 : 60);
    setTimeout(() => root.classList.remove('intro'), 2200);
  }

  /* ---------- hero: he draws each 3D pack and its label (js/packs.js) ---------- */
  const stage = $('#stage'), pack = $('#pack'), svg = $('svg', pack);
  // 3D set-up waits until the page has painted and the phone is idle; the loop stops while the hero is off screen
  const hero3d = () => {
    const box = document.createElement('div'); box.className = 'hm-3d'; svg.before(box);
    const packs = window.hopPacks && hopPacks(box, svg, make, penMan);
    if (!packs) pack.classList.add('flat');                                 // no 3D here: the still picture stays
    else {
      const show = [...packs.names]; let k = -1, t = 0, seen = false, frame = 0, last = 0, look = 0, aim = 0;
      const next = () => { k = (k + 1) % show.length; t = 0; pack.style.translate = '0 0'; pack.style.opacity = 1; packs.start(show[k]); };
      const tick = now => {
        frame = 0; if (!seen || document.hidden) return;
        packs.pace(Math.min(now - last, 100)); t += Math.min(now - last, 60); last = now; look += (aim - look) * .08;  // time only passes while visible
        if (k < 0) next();
        if (packs.failed()) { show.splice(k, 1); if (!show.length) { box.remove(); svg.replaceChildren(); pack.classList.add('flat'); return; } k--; next(); }
        t = packs.frame(t, look);
        stage.classList.toggle('near', packs.near() > .25);
        if (t > packs.end() - 9000) packs.warm(show[(k + 1) % show.length]);    // fetch the next pack in good time
        const o = clamp((t - packs.end()) / packs.exit);
        if (o > 0) { pack.style.translate = `${o * o * 26}% 0`; pack.style.opacity = 1 - o; }
        if (o >= 1) next();
        frame = requestAnimationFrame(tick);
      };
      const wake = () => { if (!frame && seen && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); } };
      setTimeout(() => new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(stage), root.classList.contains('intro') ? 1700 : 300);
      document.addEventListener('visibilitychange', wake);
      if (matchMedia('(hover:hover)').matches) {
        const hero = $('.hm-hero');
        hero.addEventListener('pointermove', e => { aim = (e.clientX / innerWidth - .5) * .9; });
        hero.addEventListener('pointerleave', () => { aim = 0; });
      }
    }
  };
  if (moving) requestAnimationFrame(() => setTimeout(() => (window.requestIdleCallback || setTimeout)(hero3d, window.requestIdleCallback ? { timeout: 700 } : 1), 0));

  /* ---------- services: he draws one line through the three icons, left to right ---------- */
  const serv = $('#serv'), wire = $('.hm-wire'), rows = $$('.hm-row'), icons = $$('.hm-ico'), words = $$('#say .w'), say = $('#say');
  let W = null, drawn = moving ? 0 : 1, started = false;
  const layout = () => {
    const w = serv.clientWidth, h = serv.clientHeight, down = innerWidth < 768;
    const c = icons.map(i => { let x = i.offsetWidth / 2, y = i.offsetHeight / 2, e = i; while (e && e !== serv) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; });
    const box = rows[0].parentNode, right = box.offsetLeft + box.offsetWidth;
    const P = down ? [...c, [c[0][0], c[c.length - 1][1] + 125]] : [[-20, c[0][1]], ...c, [Math.max(right - 30, c[c.length - 1][0] + 90), c[c.length - 1][1]]];
    let d = `M${P[0]}`;
    for (let i = 1; i < P.length; i++) {
      const [ax, ay] = P[i - 1], [bx, by] = P[i], k = down ? 0 : (bx - ax) * .4, s = down ? 0 : Math.min(34, k * .3);
      d += down ? `L${P[i]}` : `C${ax + k} ${ay + s} ${bx - k} ${by - s} ${P[i]}`;
    }
    wire.setAttribute('viewBox', `0 0 ${w} ${h}`); wire.replaceChildren();
    make('path', { d, class: 'ghost' }, wire);
    const edge = make('path', { d, class: 'edge' }, wire), ink = make('path', { d, class: 'ink' }, wire), len = ink.getTotalLength();
    const at = c.map(([x, y]) => { let best = 1e9, f = 0; for (let i = 0; i <= 200; i++) { const q = ink.getPointAtLength(len * i / 200), m = (q.x - x) ** 2 + (q.y - y) ** 2; if (m < best) { best = m; f = i / 200; } } return f; });
    W = { len, edge, ink, at, man: penMan(down ? 78 : 104, wire) };
    show();
  };
  const show = () => {
    const at = W.len * drawn, q = W.ink.getPointAtLength(at);
    [W.edge, W.ink].forEach(p => { p.style.strokeDasharray = `${at} ${W.len + 40}`; p.style.opacity = at > 1 ? 1 : 0; });
    W.man.setAttribute('transform', `translate(${q.x} ${q.y})`);
    W.man.style.opacity = moving && !started ? 0 : 1;
    if (started) rows.forEach((r, i) => drawn >= W.at[i] - .01 && r.classList.add('in'));
  };
  if (moving) new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting || !W) return;
    io.disconnect(); started = true;
    const t0 = performance.now(), run = n => { const t = clamp((n - t0) / 2600); drawn = ease(t); show(); t < 1 && requestAnimationFrame(run); };
    requestAnimationFrame(run);
  }, { threshold: .35 }).observe(rows[0].parentNode);
  const scroll = () => {
    if (!moving) return;
    const r = say.getBoundingClientRect(), n = clamp((innerHeight * .82 - r.top) / (r.height + innerHeight * .22)) * words.length;
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  };
  scroll();
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; scroll(); }); } }, { passive: true });
  new ResizeObserver(layout).observe(serv);
  document.fonts && document.fonts.ready.then(layout);
})();
