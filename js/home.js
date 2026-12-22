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
  const PACKS = {"oat":{"w":580,"h":786,"d":"M38 33L48 26L66 17L72 15L76 15L77 14L104 12L105 11L114 11L115 10L124 10L125 9L134 9L135 8L144 8L145 7L154 7L155 6L164 6L165 5L174 5L175 4L185 4L186 3L241 2L242 1L276 1L277 0L311 0L312 1L346 1L347 2L403 3L404 4L414 4L415 5L424 5L425 6L434 6L435 7L444 7L445 8L454 8L455 9L464 9L465 10L504 13L505 14L511 14L521 17L536 26L544 33L550 43L554 54L556 55L561 62L571 68L576 76L576 81L577 82L578 117L579 118L579 147L574 160L572 161L570 165L569 165L563 172L559 182L557 222L556 223L556 237L555 238L555 251L554 252L554 266L553 267L553 281L552 282L552 296L551 297L551 310L550 311L550 325L549 326L549 339L548 340L548 352L547 353L547 365L546 366L546 378L545 379L545 391L544 392L544 404L543 405L543 417L542 418L542 430L541 431L541 443L540 444L540 456L539 457L539 469L538 470L538 482L537 483L537 495L536 496L536 508L535 509L535 521L534 522L533 549L532 550L532 564L531 565L531 578L530 579L530 593L529 594L529 607L528 608L528 622L527 623L527 636L526 637L526 651L525 652L525 665L524 666L524 680L523 681L523 694L522 695L520 738L519 739L518 754L517 754L517 756L514 761L511 762L510 764L493 772L487 774L483 774L482 775L455 777L454 778L445 778L444 779L435 779L434 780L425 780L424 781L415 781L414 782L382 783L381 784L272 786L271 785L233 785L232 784L173 783L172 782L156 781L155 780L149 780L148 779L142 779L141 778L135 778L134 777L127 777L126 776L120 776L119 775L113 775L112 774L106 774L105 773L99 773L98 772L90 771L80 766L70 758L66 750L65 737L64 736L63 710L62 709L62 697L61 696L61 684L60 683L60 671L59 670L59 658L58 657L58 644L57 643L57 631L56 630L56 618L55 617L55 605L54 604L54 592L53 591L53 578L52 577L51 552L50 551L49 527L48 526L48 515L47 514L47 502L46 501L46 490L45 489L45 477L44 476L44 465L43 464L43 452L42 451L42 440L41 439L41 427L40 426L40 415L39 414L39 402L38 401L38 390L37 389L37 377L36 376L36 365L35 364L35 352L34 351L34 340L33 339L33 327L32 326L32 314L31 313L31 301L30 300L30 288L29 287L29 275L28 274L28 262L27 261L27 250L26 249L26 237L25 236L25 224L24 223L24 211L23 210L21 175L19 168L18 168L16 163L7 155L5 150L4 150L3 140L2 139L2 115L1 114L1 80L2 77L3 77L8 71L18 66L18 65L24 60L34 39Z","a":[[48,26],[186,3],[521,17],[574,72],[510,764],[272,786],[70,758],[21,175],[2,77]]},"truk":{"w":322,"h":684,"d":"M33 15L46 7L56 4L67 3L68 2L114 2L115 1L148 1L149 0L195 0L196 1L219 1L220 2L225 2L232 4L273 5L278 7L285 12L295 23L299 31L299 35L300 36L300 53L299 54L299 60L298 61L298 71L297 72L296 87L295 88L295 94L293 101L293 109L292 110L292 115L290 122L290 142L289 143L289 160L288 161L288 177L287 178L287 225L288 226L288 245L289 246L289 259L290 260L291 279L292 280L292 285L294 292L294 299L295 300L295 306L296 307L296 312L298 319L298 326L299 327L300 336L304 349L304 353L305 354L309 378L311 383L311 387L313 392L314 403L317 412L318 422L319 423L321 438L322 439L322 460L321 461L320 470L314 486L296 516L273 548L270 554L270 557L269 558L269 583L270 584L269 655L265 665L259 671L246 677L233 679L228 681L223 681L222 682L195 682L194 683L119 684L118 683L107 683L106 682L84 682L83 681L78 681L71 679L61 674L59 671L56 669L54 664L54 661L53 660L53 649L48 633L49 624L51 618L51 570L52 569L51 553L46 544L40 537L17 503L5 480L4 473L3 472L3 464L2 463L2 459L0 453L0 446L1 445L2 430L3 429L3 425L4 424L4 420L6 414L7 403L10 394L12 379L15 370L15 364L18 354L18 350L19 349L19 345L20 344L20 340L22 334L22 329L24 323L25 312L27 306L27 296L28 295L30 274L31 273L31 262L32 261L32 250L33 249L33 234L34 233L34 218L35 217L35 178L34 177L34 162L33 161L33 140L32 139L32 131L31 130L31 123L30 122L29 104L27 97L27 82L24 72L24 68L22 62L22 55L21 54L21 40L22 39L22 35L27 23Z","a":[[56,4],[273,5],[299,31],[288,245],[322,460],[270,554],[269,655],[246,677],[84,682],[54,664],[51,553],[0,446],[35,217],[21,40]]},"jar":{"w":511,"h":880,"d":"M58 23L62 20L68 18L68 17L73 16L73 15L76 15L79 13L87 12L87 11L100 10L100 9L113 8L114 7L126 6L127 5L148 4L149 3L165 3L166 2L181 2L181 1L205 1L205 0L267 0L267 1L311 2L312 3L361 3L361 4L384 5L391 7L399 7L399 8L406 8L407 9L413 9L419 11L424 11L424 12L428 12L442 16L442 17L444 17L444 18L447 19L447 20L450 22L451 26L452 26L453 34L454 34L454 54L455 55L456 63L457 63L459 69L460 78L461 79L461 143L460 146L452 153L452 157L457 162L463 165L463 166L465 166L465 167L468 168L468 169L472 170L472 171L479 175L479 176L484 179L484 180L496 191L498 195L499 195L499 197L500 197L501 200L502 200L503 205L504 205L508 217L508 222L509 223L509 264L508 264L507 270L504 276L503 276L503 278L502 278L500 284L500 292L501 293L501 563L500 563L501 733L500 733L500 741L501 743L502 743L505 750L506 750L508 757L509 757L510 776L511 777L511 788L510 789L509 811L508 812L508 816L505 826L504 826L504 828L499 837L498 837L493 844L489 846L487 849L484 850L484 851L481 852L481 853L479 853L479 854L457 861L446 863L437 868L428 870L428 871L421 874L421 875L418 875L417 876L373 877L373 878L364 878L364 879L220 879L220 878L162 877L161 876L145 876L145 875L131 875L131 874L121 874L121 873L110 873L109 872L98 871L98 870L92 870L91 869L68 866L68 865L63 865L63 864L59 864L59 863L52 862L52 861L49 861L43 859L43 858L38 857L38 856L36 856L27 851L24 847L20 845L20 844L12 837L6 827L6 825L4 822L4 819L3 819L3 816L2 816L1 804L0 803L0 761L1 761L1 757L2 757L2 755L5 749L6 749L7 746L11 741L11 735L10 734L10 728L9 727L9 292L10 289L9 288L8 280L7 280L3 269L2 269L2 265L1 265L1 260L0 259L0 228L1 227L2 215L4 212L5 207L6 207L6 205L7 205L12 195L13 195L27 180L33 176L36 172L41 170L41 169L43 169L43 168L48 166L48 165L52 164L52 163L57 159L56 153L55 153L51 148L47 140L47 82L48 82L49 68L52 62L53 55L54 54L54 33L55 32L55 28Z","a":[[68,17],[267,0],[452,26],[452,157],[509,223],[511,788],[479,854],[417,876],[162,877],[52,862],[6,827],[0,228],[57,159],[47,82]]}};
  const LOOK = [['oat', '#bef264'], ['truk', '#38bdf8'], ['jar', '#f33fab']];
  const stage = $('#stage'), pack = $('#pack'), img = $('img', pack), svg = $('svg', pack);
  if (moving) {
    LOOK.slice(1).forEach(([n]) => { new Image().src = `images/home/${n}.webp`; });
    let k = -1, t0 = 0, scene, seen = true, frame = 0, last = 0;
    const DRAW = 2100, FILL = 650, HOLD = 2300, OUT = 380;
    const set = () => {
      k = (k + 1) % LOOK.length;
      const [name, colour] = LOOK[k], p = PACKS[name];
      stage.style.backgroundColor = colour;
      img.src = `images/home/${name}.webp`; img.style.clipPath = 'inset(114% -12% -12% -12%)';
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
      scene = { path, len, nodes, man: penMan(p.h * .245, svg) };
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
  /* keep the floating button off the service descriptions */
  new IntersectionObserver(([e]) => $('#sticky-cta-wrapper').classList.toggle('hm-away', e.isIntersecting), { rootMargin: '-45% 0px -15% 0px' }).observe(serv);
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
