import { inject, data, gameKit, packArt, NAMES, gameCss } from './_game-helpers.mjs';

function mount(out, h) {
  const K = gameKit(out, h, 'shelf-test-game', 'Shelf test'), E = K.E, FE = { colour: 'Its own colour', type: 'Big type', shape: 'Its own shape', plain: 'Nothing special' }, OC = { colour: '#f33fab', type: '#fde047', shape: '#38bdf8', plain: '#cbd5e1' };
  const PAL = ['#fde047', '#38bdf8', '#f33fab', '#bef264', '#fdba74', '#ffffff', '#c4b5fd'], SH = ['pouch', 'box', 'jar', 'can', 'bottle'];
  let G = null;
  // one shelf. Only the asked-for pack has the feature being tested, so the timings can be compared.
  const shelf = (f, n, r) => {
    const nm = K.shuffle(NAMES, r), pal = K.shuffle(PAL, r), sh = K.shuffle(SH, r), pick = a => a[Math.floor(r() * a.length)], D = pal.slice(0, 3), S = f === 'shape' ? [sh[0]] : sh.slice(0, 3);
    const t = { name: nm[0], c: f === 'colour' ? pal[3] : pick(D), shape: f === 'shape' ? sh[1] : pick(S), big: f === 'type', m: Math.floor(r() * 6) }, a = [t];
    for (let i = 1; i < n; i++) a.push({ name: nm[i], c: f !== 'colour' && i < 4 ? t.c : pick(D), shape: f !== 'shape' && (i === 1 || i === 5) ? t.shape : pick(S), big: false, m: Math.floor(r() * 6) });
    return { f, t, a: K.shuffle(a, r) };
  };
  const mid = a => { const s = a.slice().sort((x, y) => x - y), k = s.length >> 1; return !s.length ? 0 : s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2; };
  function home() {
    const c = K.link(), b = K.get('best-timed', null), r = K.rng(7), demo = shelf('colour', 12, r).a;
    K.show(`<div class="gm-start"><div>${c ? `<p class="gm-dare">Your friend took ${(c.score / 10).toFixed(1)} seconds. Same 12 shelves.</p>` : ''}<h2>Find the pack. Fast.</h2><ol><li>We show you one pack to look for.</li><li>The shelf opens. Tap that pack.</li><li>After 12 shelves, see which kind of pack your eye catches first.</li></ol>
<fieldset class="gm-opts"><legend>How do you want to play?</legend><label><input type="radio" name="md" value="timed" checked><span>Against the clock</span></label><label><input type="radio" name="md" value="calm"><span>Relaxed, no clock</span></label></fieldset>
<div class="gm-btns" style="margin-top:0"><button type="button" class="btn" data-go>Start</button>${b != null ? `<span class="note">Your best: ${(b / 10).toFixed(1)} s</span>` : ''}</div></div><div class="sf" aria-hidden="true" style="--n:6;--m:4">${demo.map(p => `<span>${packArt(p)}</span>`).join('')}</div></div>`, true);
    K.$('[data-go]').onclick = () => begin(K.$('[name=md]:checked').value, c);
  }
  function begin(mode, c) {
    const seed = c ? c.seed : K.seed(), r = K.rng(seed), q = [];
    for (const n of [12, 16, 24]) for (const f of K.shuffle(['colour', 'type', 'shape', 'plain'], r)) q.push(shelf(f, n, r));
    G = { mode, seed, q, i: 0, t: { colour: [], type: [], shape: [], plain: [] }, total: 0, miss: 0, first: 0, dare: c }; brief();
  }
  function brief() {
    const Q = G.q[G.i];
    K.show(`<div class="gm-hud"><span>Shelf <b>${G.i + 1}</b> of 12</span>${G.mode === 'timed' ? `<span>Time so far <b>${G.total.toFixed(1)} s</b></span>` : `<span>First-tap finds <b>${G.first}</b></span>`}</div><div class="sf-b"><div>${packArt(Q.t)}</div><div><h2 tabindex="-1" data-f>Look for ${E(Q.t.name)}</h2><p>${Q.a.length} packs on this shelf. Take as long as you like before you open it.</p><button type="button" class="btn" data-open>Open the shelf</button></div></div>`);
    K.$('[data-open]').onclick = play; K.$('[data-open]').focus({ preventScroll: true });
  }
  function play() {
    const Q = G.q[G.i], n = Q.a.length; let pen = 0, miss = 0, done = false, tick, at = 0;
    K.show(`<div class="gm-hud"><span>Find <b>${E(Q.t.name)}</b></span>${G.mode === 'timed' ? '<span><b data-clock>0.0 s</b></span>' : `<span>Shelf <b>${G.i + 1}</b> of 12</span>`}</div><div class="sf live" role="group" aria-label="Shelf. Arrow keys move between packs." style="--n:${Math.min(8, n / 2)};--m:4">${Q.a.map((p, i) => `<button type="button" data-i="${i}" tabindex="${i ? -1 : 0}" aria-label="${E(p.name)}">${packArt(p)}</button>`).join('')}</div><div class="gm-btns"><button type="button" class="btn w" data-skip>Can’t find it</button><span class="note" data-msg role="status"></span></div>`);
    const bs = K.$$('.sf button'), t0 = performance.now(), el = () => (performance.now() - t0) / 1000 + pen; bs[0].focus({ preventScroll: true });
    const end = ok => {
      if (done) return; done = true; clearInterval(tick); const s = ok ? Math.min(15, el()) : 15; G.t[Q.f].push(s); G.total += s; G.miss += miss; if (ok && !miss) G.first++;
      const hit = bs[Q.a.indexOf(Q.t)]; hit.classList.add('hit'); bs.forEach(b => { b.disabled = true; });
      const m = { colour: 'It was the only pack in that colour.', type: 'It was the only pack with big type.', shape: 'It was the only pack in that shape.', plain: 'Same colours, shape and type size as its neighbours, so you had to read names.' }[Q.f];
      K.$('.gm-btns').innerHTML = `<button type="button" class="btn" data-next>${G.i < 11 ? 'Next pack' : 'See your result'}</button><span class="note"><b>${ok ? (G.mode === 'timed' ? s.toFixed(1) + ' s. ' : 'Found it. ') : 'There it is. '}</b>${m}</span>`;
      K.say((ok ? 'Found. ' : 'Shown on the shelf. ') + m); const nx = K.$('[data-next]'); nx.focus({ preventScroll: true }); nx.onclick = () => { G.i++; G.i < 12 ? brief() : finish(); };
    };
    if (G.mode === 'timed') tick = setInterval(() => { const c = K.$('[data-clock]'); if (!c) return clearInterval(tick); const e = el(); c.textContent = e.toFixed(1) + ' s'; if (e >= 15) end(false); }, 100);
    bs.forEach((b, i) => { b.onclick = () => { if (done) return; if (Q.a[i] === Q.t) return end(true); miss++; if (G.mode === 'timed') pen += 2; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); K.$('[data-msg]').textContent = `That’s ${Q.a[i].name}.${G.mode === 'timed' ? ' Two seconds added.' : ' Keep looking.'}`; }; });
    K.$('.sf').onkeydown = e => { const w = getComputedStyle(K.$('.sf')).gridTemplateColumns.split(' ').length, d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: w, ArrowUp: -w }[e.key]; if (!d) return; e.preventDefault(); const j = at + d; if (j < 0 || j >= n) return; bs[at].tabIndex = -1; at = j; bs[at].tabIndex = 0; bs[at].focus(); };
    bs.forEach((b, i) => b.addEventListener('focus', () => { at = i; })); K.$('[data-skip]').onclick = () => end(false);
  }
  function finish() {
    const md = Object.keys(G.t).map(f => ({ f, v: mid(G.t[f]) })).sort((a, b) => a.v - b.v), top = Math.max(...md.map(x => x.v), 0.1), fast = md[0], slow = md[3], score = Math.round(G.total * 10), timed = G.mode === 'timed', b = K.best(timed ? 'timed' : 'calm', timed ? score : G.first, timed);
    const bars = md.map(x => ({ label: FE[x.f], text: x.v.toFixed(1) + ' s', v: x.v / top, c: OC[x.f] })), x = slow.v / Math.max(fast.v, 0.1);
    const say = { colour: 'a colour nobody else had', type: 'big type', shape: 'an odd shape', plain: 'no special feature at all' }, times = x >= 1.15 ? `You found packs with ${say[fast.f]} quickest, ${x.toFixed(1)} times faster than packs with ${say[slow.f]}.` : 'Your eye was about as quick with every kind of pack.';
    const dare = G.dare && timed ? (score < G.dare.score ? 'You beat your friend. ' : score === G.dare.score ? 'Dead heat with your friend. ' : 'Your friend keeps the title. ') : '';
    K.result({ kicker: dare || (b.win ? 'New best' : 'Your result'), big: timed ? (score / 10).toFixed(1) + ' seconds' : G.first + ' of 12', line: (timed ? '12 shelves done. ' : 'Found with the first tap. ') + times, bars, bg: '#38bdf8', seed: G.seed, score,
      html: `<h3>Your middle time for each kind of pack</h3><div class="gm-bars">${bars.map(b => `<div><span>${b.label}<b>${b.text}</b></span><i><u style="width:${b.v * 100}%;background:${b.c}"></u></i></div>`).join('')}</div><p class="note">Three shelves of each kind, so treat this as a taste, not a lab result.${timed ? ` Best so far: ${(b.best / 10).toFixed(1)} s.` : ''}</p>`,
      share: `I got through 12 crowded shelves in ${(score / 10).toFixed(1)} seconds. My eye catches ${say[fast.f]} first.`, dare: 'Same shelves, your turn', onAgain: home });
  }
  home();
}

export default {
  slug: 'shelf-test-game', short: 'Supermarket shelf game', card: 'Find the right pack on a crowded shelf, then see which design trick your eye fell for.',
  group: 'play', region: ['any'], color: 'sun', wide: true, form: false, inputs: [],
  title: 'Supermarket Shelf Game: Find the Product, Beat the Clock',
  desc: 'Free find-the-product game. Spot the right pack on a crowded supermarket shelf, beat your time, and see whether colour, type or shape catches your eye.',
  h1: ['Find the product', 'shelf game.'],
  intro: 'One pack to find, up to 24 on the shelf. Your own times show what makes a pack easy to spot.',
  style: gameCss + `.sf{display:grid;grid-template-columns:repeat(var(--m),minmax(0,1fr));gap:0;background:#f1f5f9;border:3px solid #000}@media(min-width:768px){.sf{grid-template-columns:repeat(var(--n),minmax(0,1fr))}}
.sf>*{display:block;border:0;border-bottom:9px solid #000;background:none;padding:8px 6px 0;margin:0;font:inherit}.sf svg{display:block;width:100%;height:auto;max-height:150px}.sf button{cursor:pointer}.sf button:focus-visible{outline:4px solid #000;outline-offset:-4px}.sf button:hover{background:#fff}.sf .hit{background:#bef264;box-shadow:inset 0 0 0 5px #000}.sf .no{animation:sfn .3s}@keyframes sfn{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.sf-b{display:grid;grid-template-columns:120px minmax(0,1fr);gap:24px;align-items:center;min-height:300px}.sf-b svg{width:100%}@media(min-width:768px){.sf-b{grid-template-columns:200px minmax(0,1fr);gap:48px;min-height:380px}}`,
  mount: inject(mount, gameKit, packArt, data('NAMES', NAMES)),
  learn: `<h2>What this game is really testing</h2>
<p>Every shelf hides a small experiment. On some rounds the pack you want is the only one in its colour. On others it’s the only one with big type, or the only one with that outline. And on a quarter of the rounds it has no advantage at all: same colours, same shapes and same small lettering as everything around it. You weren’t told which was which. That last group is your control, and for most packs in a real shop it’s normal life.</p>
<p>When a pack has a colour to itself, you don’t have to read anything. Your eye lands on it and you check the name afterwards. When nothing sets it apart, you read names one by one, which is why those rounds drag as the shelf fills up.</p>
<h2>What researchers have found</h2>
<p>A 2024 study in Attention, Perception, &amp; Psychophysics split searching into two jobs. Colour did most of the work of steering people towards the right object. Shape helped more with the second job, confirming that they’d found it. A Copenhagen Business School study of people in real shops saw contrast and shape take over in the first moments of a search.</p>
<h2>How to use it on your own pack</h2>
<ol><li>Photograph the shelf you’ll sit on and count the colours. Look for one that’s missing or rare.</li><li>Put that colour on most of the front, not on a thin band.</li><li>Make the brand name readable from two steps away. Stacking a six-letter name in two rows nearly doubles the letter size.</li><li>Change the outline only if your filling line and your budget can take it.</li></ol>
<p>Then print it, tape it to a box, put it on a real shelf and time a friend. Our <a href="{{root}}tools/thumbnail-test">thumbnail test</a> does the same job for shopping apps.</p>`,
  faqs: [['How is the time worked out?', 'The clock starts when the shelf opens and stops when you tap the right pack. A wrong tap adds two seconds. If you haven’t found it in 15 seconds the shelf shows you where it was and counts 15.'], ['Can I play without a timer?', 'Yes. Pick “Relaxed, no clock” on the start screen. There’s no limit, and your score is how many packs you found with the first tap. The page still notes your pace quietly so it can draw the comparison at the end.'], ['Does this replace proper shelf testing?', 'No. Twelve quick rounds on one screen tell you about your own eye today. A brand making a big decision should test its real design with real shoppers, beside its real rivals.'], ['Are these real brands?', 'No. Every name and pack here is made up and drawn in code for the game.']],
  sources: [{ name: 'Attention, Perception, & Psychophysics (2024): colour and form in visual search', url: 'https://link.springer.com/article/10.3758/s13414-024-02899-2' }, { name: 'Copenhagen Business School: how package design features affect attention in store', url: 'https://research.cbs.dk/en/publications/understanding-consumers-in-store-visual-perception-the-influence-' }], checked: '29 December 2026',
  related: ['thumbnail-test', 'colour-memory-shelf', 'pack-colour-contrast-checker'],
  cta: ['Want to be the pack they find first?', 'We design food, drink and home packs around the shelf they’ll actually sit on.'],
};
