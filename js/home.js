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

  /* ---------- hero: he draws the pack, then the artwork fills it ---------- */
  const PACKS = {"premium":{"w":605,"h":880,"d":"M0 4L604 20L603 71L598 87L593 127L585 154L562 201L556 241L559 348L575 470L575 514L565 619L553 659L558 680L572 708L585 770L596 811L604 830L604 860L0 875L0 843L9 816L16 752L24 727L37 702L36 688L30 669L30 656L37 618L38 234L34 213L35 195L32 184L21 163L11 125L7 72L1 49Z","a":[[0,4],[604,20],[593,127],[556,241],[575,514],[553,659],[604,860],[0,875],[16,752],[37,702],[38,234]]},"veg":{"w":605,"h":880,"d":"M0 4L604 20L603 71L598 87L595 118L586 151L562 203L557 237L560 284L559 345L575 467L575 517L566 613L561 635L554 651L554 665L558 679L572 707L586 773L595 807L603 826L604 859L0 875L1 841L8 823L16 753L23 730L37 704L37 691L31 672L31 651L36 627L38 599L38 233L35 217L35 193L21 162L12 128L8 76L2 56Z","a":[[0,4],[604,20],[595,118],[557,237],[575,517],[554,665],[604,859],[0,875],[16,753],[37,704],[38,233]]},"lite":{"w":611,"h":880,"d":"M1 15L609 4L609 56L603 74L598 118L589 147L564 195L560 213L560 239L568 291L568 333L576 419L578 497L569 561L569 612L560 646L559 669L564 687L576 713L587 772L600 822L609 843L609 874L540 875L1 865L1 832L10 801L16 735L36 684L30 662L35 610L32 379L34 197L31 187L21 172L11 137L6 81L7 70L2 67Z","a":[[1,15],[609,4],[598,118],[560,213],[578,497],[559,669],[609,874],[1,865],[16,735],[36,684],[34,197],[11,137]]}};
  const LOOK = [['premium', '#fb7185'], ['veg', '#38bdf8'], ['lite', '#f33fab']];
  const stage = $('#stage'), pack = $('#pack'), img = $('img', pack), svg = $('svg', pack);
  if (moving) {
    LOOK.slice(1).forEach(([n]) => { new Image().src = `images/home/pack-${n}.webp`; });
    let k = -1, t0 = 0, scene, seen = true, frame = 0, last = 0;
    const DRAW = 2100, FILL = 650, HOLD = 2300, OUT = 380;
    const set = () => {
      k = (k + 1) % LOOK.length;
      const [name, colour] = LOOK[k], p = PACKS[name];
      stage.style.backgroundColor = colour;
      img.src = `images/home/pack-${name}.webp`; img.style.clipPath = 'inset(114% -12% -12% -12%)';
      svg.setAttribute('viewBox', `0 0 ${p.w} ${p.h}`); svg.replaceChildren(); svg.style.opacity = 1;
      pack.style.translate = '0 0'; pack.style.rotate = '0deg';
      const path = make('path', { d: p.d, class: 'out', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, svg);
      const len = path.getTotalLength(), pts = [];
      for (let i = 0; i <= 260; i++) pts.push(path.getPointAtLength(len * i / 260));
      const nodes = p.a.map(([x, y]) => {
        let at = 0, best = 1e9;
        pts.forEach((q, i) => { const d = (q.x - x) ** 2 + (q.y - y) ** 2; if (d < best) { best = d; at = i; } });
        const a = pts[Math.max(0, at - 3)], b = pts[Math.min(260, at + 3)], m = Math.hypot(b.x - a.x, b.y - a.y) || 1, dx = (b.x - a.x) / m * 62, dy = (b.y - a.y) / m * 62;
        const g = make('g', { class: 'a' }, svg);
        make('line', { x1: x - dx, y1: y - dy, x2: x + dx, y2: y + dy, class: 'hnd' }, g);
        make('circle', { cx: x - dx, cy: y - dy, r: 7, class: 'knob' }, g); make('circle', { cx: x + dx, cy: y + dy, r: 7, class: 'knob' }, g);
        make('rect', { x: x - 11, y: y - 11, width: 22, height: 22, class: 'dot' }, g);
        return { g, at: at / 260 };
      });
      scene = { path, len, nodes, man: penMan(215, svg) };
    };
    const tick = now => {
      frame = 0;
      if (!seen || document.hidden) return;
      const dt = Math.min(now - last, 60); last = now; t0 += dt;           // time only passes while visible
      if (!scene) { set(); t0 = 0; }
      const d = clamp(t0 / DRAW), e = ease(d), f = clamp((t0 - DRAW) / FILL), o = clamp((t0 - DRAW - FILL - HOLD) / OUT);
      scene.path.setAttribute('stroke-dashoffset', 1 - e);
      const q = scene.path.getPointAtLength(scene.len * e);
      const hop = f * (1 - f) * 260, wob = d < 1 ? Math.sin(t0 / 70) * 3 : 0;
      scene.man.setAttribute('transform', `translate(${q.x} ${q.y - hop}) rotate(${wob})`);
      scene.nodes.forEach(n => n.g.classList.toggle('on', d < 1 && e >= n.at && e - n.at < .3));
      img.style.clipPath = f >= 1 ? 'inset(-12%)' : `inset(${(1 - ease(f)) * 126 - 12}% -12% -12% -12%)`;
      if (f >= 1) scene.path.style.opacity = 0;
      if (o > 0) { pack.style.translate = `0 ${o * o * 130}%`; pack.style.rotate = `${o * 9}deg`; }
      if (o >= 1) { set(); t0 = 0; }
      frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame && seen && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(stage);
    document.addEventListener('visibilitychange', wake);
    setTimeout(wake, root.classList.contains('intro') ? 1700 : 300);
    seen = false; setTimeout(() => { seen = true; wake(); }, root.classList.contains('intro') ? 1700 : 300);
    if (matchMedia('(hover:hover)').matches) {
      const hero = $('.hm-hero');
      hero.addEventListener('pointermove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; pack.style.transform = `translate(${x * -26}px,${y * -20}px) rotate(${x * 5}deg)`; });
      hero.addEventListener('pointerleave', () => { pack.style.transform = ''; });
    }
  }

  /* ---------- services: one curve through the three icons ---------- */
  const serv = $('#serv'), wire = $('.hm-wire'), icons = $$('.hm-ico'), words = $$('#say .w'), say = $('#say');
  let W = null;
  const layout = () => {
    const box = serv.getBoundingClientRect(), w = box.width, h = serv.offsetHeight, small = w < 768;
    const c = icons.map(i => { let x = i.offsetWidth / 2, y = i.offsetHeight / 2, e = i; while (e && e !== serv) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; });
    const P = [[w * (small ? .92 : .88), -20], ...c, [w * .5, h + 20]];
    let d = `M${P[0]}`;
    for (let i = 1; i < P.length; i++) { const k = (P[i][1] - P[i - 1][1]) * .55; d += `C${P[i - 1][0]} ${P[i - 1][1] + k} ${P[i][0]} ${P[i][1] - k} ${P[i]}`; }
    wire.setAttribute('viewBox', `0 0 ${w} ${h}`); wire.replaceChildren(); wire.style.setProperty('--sw', small ? '8px' : '16px');
    make('path', { d, class: 'ghost' }, wire);
    const edge = make('path', { d, class: 'edge' }, wire), ink = make('path', { d, class: 'ink' }, wire), len = ink.getTotalLength();
    [edge, ink].forEach(p => { p.style.strokeDasharray = len; });
    const reach = small ? 46 : 105, nodes = c.map(([x, y], i) => {
      const g = make('g', { class: 'nd' }, wire), r = icons[i].offsetHeight / 2 + reach;
      make('line', { x1: x, y1: y - r, x2: x, y2: y + r }, g);
      [-r, r].forEach(o => make('circle', { cx: x, cy: y + o, r: small ? 5 : 8, class: 'kn' }, g));
      return { g, y };
    });
    /* table of height -> distance along the curve, so the tip tracks the scroll position */
    const map = []; for (let i = 0; i <= 300; i++) map.push(ink.getPointAtLength(len * i / 300).y);
    W = { h, len, edge, ink, nodes, map, man: penMan(small ? 74 : 150, wire) };
    scroll();
  };
  const scroll = () => {
    if (!moving) { W && (W.man.style.display = 'none', W.nodes.forEach(n => n.g.classList.add('on'))); return; }
    if (W) {
      const y = innerHeight * .62 - serv.getBoundingClientRect().top;
      let i = 0; while (i < 300 && W.map[i] < y) i++;
      const at = W.len * i / 300, q = W.ink.getPointAtLength(at);
      W.edge.style.strokeDashoffset = W.ink.style.strokeDashoffset = W.len - at;
      W.man.setAttribute('transform', `translate(${q.x} ${q.y})`);
      W.nodes.forEach(n => n.g.classList.toggle('on', y > n.y - 30));
    }
    const r = say.getBoundingClientRect(), n = clamp((innerHeight * .82 - r.top) / (r.height + innerHeight * .22)) * words.length;
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  };
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; scroll(); }); } }, { passive: true });
  new ResizeObserver(layout).observe(serv);
  document.fonts && document.fonts.ready.then(layout);
})();
