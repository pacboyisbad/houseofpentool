import { inject, data, gameKit, packArt, NAMES, gameCss } from './_game-helpers.mjs';

// CIEDE2000, the colour difference formula used in printing. In and out: Lab arrays, one number.
export function dE00(p, q) {
  const R = Math.PI / 180, [L1, a1, b1] = p, [L2, a2, b2] = q, C7 = Math.pow((Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2, 7), G = 0.5 * (1 - Math.sqrt(C7 / (C7 + 6103515625))), x1 = (1 + G) * a1, x2 = (1 + G) * a2, C1 = Math.hypot(x1, b1), C2 = Math.hypot(x2, b2);
  const hue = (b, a) => { if (!a && !b) return 0; const t = Math.atan2(b, a) / R; return t < 0 ? t + 360 : t; }, h1 = hue(b1, x1), h2 = hue(b2, x2), z = C1 * C2 === 0; let dh = z ? 0 : h2 - h1; if (dh > 180) dh -= 360; if (dh < -180) dh += 360;
  const dL = L2 - L1, dC = C2 - C1, dH = 2 * Math.sqrt(C1 * C2) * Math.sin(dh / 2 * R), Lm = (L1 + L2) / 2, Cm = (C1 + C2) / 2; let hm = h1 + h2; if (!z) hm = Math.abs(h1 - h2) <= 180 ? hm / 2 : hm < 360 ? (hm + 360) / 2 : (hm - 360) / 2;
  const T = 1 - 0.17 * Math.cos((hm - 30) * R) + 0.24 * Math.cos(2 * hm * R) + 0.32 * Math.cos((3 * hm + 6) * R) - 0.2 * Math.cos((4 * hm - 63) * R), c7 = Math.pow(Cm, 7), l = (Lm - 50) ** 2, SL = 1 + 0.015 * l / Math.sqrt(20 + l), SC = 1 + 0.045 * Cm, SH = 1 + 0.015 * Cm * T, RT = -2 * Math.sqrt(c7 / (c7 + 6103515625)) * Math.sin(60 * Math.exp(-(((hm - 275) / 25) ** 2)) * R);
  return Math.sqrt((dL / SL) ** 2 + (dC / SC) ** 2 + (dH / SH) ** 2 + RT * dC / SC * dH / SH);
}
export function toRgb(H, S, L) { S /= 100; L /= 100; const f = n => { const k = (n + H / 30) % 12, a = S * Math.min(L, 1 - L); return L - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [f(0), f(8), f(4)].map(x => Math.round(x * 255)); }
export function toLab(rgb) { const [r, g, b] = rgb.map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }), f = t => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116, x = f((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047), y = f(0.2126729 * r + 0.7151522 * g + 0.072175 * b), z = f((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; }

function mount(out, h) {
  const K = gameKit(out, h, 'colour-memory-shelf', 'Colour memory'), N = 5, css = c => `rgb(${toRgb(...c).join()})`, ink = c => toLab(toRgb(...c))[0] > 52 ? '#000' : '#fff', SHAPES = ['pouch', 'box', 'jar', 'can', 'tube'];
  let G;
  const art = (c, i) => packArt({ shape: SHAPES[i], c: css(c), ink: ink(c), name: G ? G.nm[i] : 'ZUBBO', big: true });
  const word = c => { const [H, S, L] = c, n = S < 14 ? 'grey' : ['red', 'orange', 'yellow', 'lime', 'green', 'mint', 'teal', 'sky blue', 'blue', 'purple', 'pink', 'rose'][Math.round(H / 30) % 12]; return (L < 38 ? 'dark ' : L > 68 ? 'pale ' : '') + n; };
  // a new colour for each fifth of the wheel, so one round never repeats a shade
  const pick = r => { const o = Math.floor(r() * 72); return K.shuffle([0, 1, 2, 3, 4], r).map(k => [Math.round(o + k * 72 + r() * 40) % 360, Math.round(38 + r() * 55), Math.round(32 + r() * 40)]); };
  function home() {
    G = null; const c = K.link(), b = K.get('best-score', null), hs = [[338, 88, 58], [48, 95, 58], [200, 85, 48], [82, 70, 55], [268, 60, 62]];
    K.show(`<div class="gm-start"><div>${c ? `<p class="gm-dare">Your friend scored ${c.score}. Same five colours for you.</p>` : ''}<h2>Look. Remember. Match.</h2><ol><li>A pack appears for five seconds.</li><li>It goes blank. Mix its colour back from memory.</li><li>Five packs, up to 100 points each.</li></ol><fieldset class="gm-opts"><legend>How do you want to play?</legend><label><input type="radio" name="md" value="timed" checked><span>Five-second look</span></label><label><input type="radio" name="md" value="calm"><span>Relaxed, look as long as you like</span></label></fieldset><div class="gm-btns" style="margin-top:0"><button type="button" class="btn" data-go>Start</button>${b != null ? `<span class="note">Your best: ${b} of 500</span>` : ''}</div></div><div class="cm-row" aria-hidden="true">${hs.map((x, i) => `<span>${art(x, i)}</span>`).join('')}</div></div>`, true);
    K.$('[data-go]').onclick = () => { const seed = c ? c.seed : K.seed(), r = K.rng(seed); G = { seed, dare: c, mode: K.$('[name=md]:checked').value, t: pick(r), nm: K.shuffle(NAMES, r).slice(0, N), i: 0, log: [], s0: Array.from({ length: N }, () => Math.floor(r() * 360)) }; look(); };
  }
  const hud = () => `<div class="gm-hud"><span>Pack <b>${G.i + 1}</b> of ${N}</span><span>Points <b>${G.log.reduce((a, x) => a + x.p, 0)}</b></span></div>`;
  function look() {
    const timed = G.mode === 'timed';
    K.show(`${hud()}<div class="cm-look"><div class="cm-pack">${art(G.t[G.i], G.i)}</div><div><h2 tabindex="-1" data-f>Remember this colour</h2>${timed ? `<p>It disappears in <b data-n>5</b>.</p>` : '<p>Take your time.</p>'}<button type="button" class="btn w" data-ok>${timed ? 'I’ve got it' : 'Hide it, I’m ready'}</button></div></div>`);
    let n = 5, done = false; const go = () => { if (done) return; done = true; clearInterval(t); mix(); }, t = timed ? setInterval(() => { const e = K.$('[data-n]'); if (!e) return clearInterval(t); e.textContent = --n; if (n <= 0) go(); }, 1000) : 0; K.$('[data-ok]').onclick = go;
  }
  function mix() {
    const v = [G.s0[G.i], 50, 50];
    K.show(`${hud()}<div class="cm-look"><div class="cm-pack" data-p></div><div class="cm-mix"><h2 tabindex="-1" data-f>Mix it back</h2>${[['Colour', 359], ['Strength', 100], ['Lightness', 100]].map(([t, m], i) => `<label>${t}<input type="range" min="0" max="${m}" value="${v[i]}" data-s="${i}"></label>`).join('')}<button type="button" class="btn" data-ok>Lock it in</button></div></div>`);
    const s = K.$$('[data-s]'), up = () => { s.forEach((e, i) => { v[i] = +e.value; }); K.$('[data-p]').innerHTML = art(v, G.i); const g = (a) => `linear-gradient(90deg,${a.map(css).join()})`; s[0].style.setProperty('--g', g([0, 60, 120, 180, 240, 300, 359].map(x => [x, Math.max(v[1], 25), Math.min(75, Math.max(v[2], 25))]))); s[1].style.setProperty('--g', g([[v[0], 0, v[2]], [v[0], 50, v[2]], [v[0], 100, v[2]]])); s[2].style.setProperty('--g', g([[v[0], v[1], 0], [v[0], v[1], 50], [v[0], v[1], 100]])); s.forEach((e, i) => e.setAttribute('aria-valuetext', i ? e.value + '%' : word(v))); };
    s.forEach(e => { e.oninput = up; }); up(); K.$('[data-ok]').onclick = () => show(v);
  }
  function show(v) {
    const t = G.t[G.i], d = dE00(toLab(toRgb(...t)), toLab(toRgb(...v))), p = Math.round(100 * Math.exp(-Math.pow(d / 26, 1.25))), A = toLab(toRgb(...t)), B = toLab(toRgb(...v)), ch = x => Math.hypot(x[1], x[2]);
    const dl = B[0] - A[0], dc = ch(B) - ch(A), dh = Math.sqrt(Math.max(0, (A[1] - B[1]) ** 2 + (A[2] - B[2]) ** 2 - dc * dc)), big = Math.max(Math.abs(dl), Math.abs(dc), dh);
    const tip = d < 2 ? 'Most people would call that the same colour.' : big === Math.abs(dl) ? `You remembered it ${dl > 0 ? 'lighter' : 'darker'} than it was.` : big === Math.abs(dc) ? `You remembered it ${dc > 0 ? 'stronger' : 'duller'} than it was.` : `You slid along the rainbow, from ${word(t)} towards ${word(v)}.`; G.log.push({ d, p, dl, dc, t, v });
    K.show(`${hud()}<div class="cm-cmp"><figure>${art(t, G.i)}<figcaption>The pack</figcaption></figure><figure>${art(v, G.i)}<figcaption>Your memory</figcaption></figure><div class="cm-sw" role="img" aria-label="The two colours touching"><i style="background:${css(t)}"></i><i style="background:${css(v)}"></i></div></div><h2 tabindex="-1" data-f class="cm-h">${p} points</h2><p><b>Off by ${d.toFixed(1)}</b> on the printer’s scale (ΔE). ${tip}</p><div class="gm-btns"><button type="button" class="btn" data-next>${G.i < N - 1 ? 'Next pack' : 'See your result'}</button></div>`);
    K.$('[data-next]').onclick = () => { G.i++; G.i < N ? look() : finish(); };
  }
  function finish() {
    const sc = G.log.reduce((a, x) => a + x.p, 0), av = k => G.log.reduce((a, x) => a + x[k], 0) / N, b = K.best('score', sc), dl = av('dl'), dc = av('dc'), hab = Math.max(Math.abs(dl), Math.abs(dc)) < 4 ? 'You had no steady habit: some too light, some too dark.' : Math.abs(dl) > Math.abs(dc) ? `Your habit: you remember colours ${dl > 0 ? 'lighter' : 'darker'} than they are.` : `Your habit: you remember colours ${dc > 0 ? 'stronger' : 'duller'} than they are.`, d = G.dare ? (sc > G.dare.score ? 'You beat your friend' : sc === G.dare.score ? 'Level with your friend' : 'Your friend did better') : '';
    K.result({ kicker: d || (b.win ? 'New best' : 'Your result'), big: sc + ' of 500', line: `Off by ${av('d').toFixed(1)} on average. ${hab}`, bars: G.log.map((x, i) => ({ label: `${i + 1}. ${word(x.t)}`, text: x.p + ' points', v: x.p / 100, c: css(x.t) })), bg: '#f33fab', seed: G.seed, score: sc, onAgain: home,
      html: `<div class="cm-all">${G.log.map(x => `<div><i style="background:${css(x.t)}"></i><i style="background:${css(x.v)}"></i><b>${x.p}</b></div>`).join('')}</div><p class="note">Top: the real colour. Bottom: yours.</p>`, share: `I scored ${sc} of 500 matching pack colours from memory.`, dare: 'Same five colours, your turn' });
  }
  home();
}

export default {
  slug: 'colour-memory-shelf', short: 'Colour memory game', card: 'See a pack for five seconds, then mix its colour from memory. How far off is your eye?',
  group: 'play', region: ['any'], color: 'rose', wide: true, form: false, inputs: [],
  title: 'Colour Memory Game: Match the Color From Memory',
  desc: 'Free colour memory game. Look at a pack for five seconds, mix the colour back from memory, and get a true ΔE score that shows how far off your eye was.',
  h1: ['Colour', 'memory game.'],
  intro: 'Five packs, five seconds each. You’ll be sure you remembered the shade. Then you’ll see them side by side.',
  style: gameCss + `.cm-row{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;border:3px solid #000;border-bottom-width:10px;background:#f1f5f9;padding:18px 12px 0}.cm-row svg,.cm-pack svg,.cm-cmp svg{display:block;width:100%}
.cm-look{display:grid;gap:22px;align-items:center}.cm-pack{border:3px solid #000;border-bottom-width:10px;background:#f1f5f9;padding:16px 16px 0}.cm-pack svg{max-height:340px}@media(min-width:768px){.cm-look{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:48px}}@media(max-width:767px){.cm-pack svg{max-height:220px}}
.cm-mix label{display:block;font-weight:800;color:#000;margin-top:14px;font-size:15.5px}.gm .cm-mix input{appearance:none;-webkit-appearance:none;height:38px;border:3px solid #000;background:var(--g);margin-top:6px}.cm-mix input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:46px;background:#fff;border:4px solid #000;cursor:grab}.cm-mix input::-moz-range-thumb{width:16px;height:40px;background:#fff;border:4px solid #000;border-radius:0}.cm-mix input:focus-visible{outline:3px solid #000;outline-offset:3px}.cm-mix .btn{margin-top:22px}
.cm-cmp{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:760px}.cm-cmp figure{margin:0;border:3px solid #000;background:#f1f5f9;padding:14px 14px 0}.cm-cmp svg{max-height:220px}.cm-cmp figcaption{background:#000;color:#fff;font-weight:800;margin:0 -14px;padding:6px 12px;font-size:14.5px}.cm-sw{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;height:74px;border:3px solid #000}.cm-h{margin-top:18px}
.cm-all{display:grid;grid-template-columns:repeat(5,1fr);max-width:480px;border:3px solid #000;margin:14px 0 6px}.cm-all i{display:block;height:44px}.cm-all b{display:block;text-align:center;border-top:3px solid #000;padding:5px;color:#000}`,
  mount: inject(mount, gameKit, packArt, dE00, toRgb, toLab, data('NAMES', NAMES)),
  learn: `<h2>How your score is worked out</h2>
<p>Both colours, the pack’s and yours, are turned into numbers that follow how people see. Then we measure the gap with CIEDE2000, the difference formula colour labs and printers use. The result is called ΔE, said “delta E”. A small number means a close match. Under 1 is generally taken as too small to see. From about 3 up, most people notice when the two sit side by side.</p>
<p>In this game you’ll often be off by 10 or more, and that’s normal. You’re not comparing two colours. You’re comparing one colour with the idea of it, and ideas drift. At the end we tell you which way yours drift: lighter, darker, stronger or duller.</p>
<h2>Why printers don’t trust memory</h2>
<p>Say you’ve approved a red on Monday and the pouches arrive three weeks later. You’ll hold one up and think “looks right”. Then someone puts it next to last year’s batch on the same shelf, and the difference shouts. Nobody lied. Your memory just moved.</p>
<p>So we don’t describe a brand colour in words. We give the printer a fixed reference: a numbered spot ink, a printed swatch, and a measured value to check against. The same ink can look different on paperboard, on film and on brown corrugated, because the material soaks it up or shows through. Each one needs its own agreed sample.</p>
<h2>Three habits worth stealing</h2>
<ol><li>Approve colour on the real material, never from a phone photo.</li><li>Keep a signed swatch in a dark envelope, since printed samples can fade.</li><li>Check it under the kind of light your shop has. Two reds that agree by the window can part ways under a tube light.</li></ol>
<p>If your worry is whether the text can be read on that colour, try our <a href="{{root}}tools/pack-colour-contrast-checker">pack contrast checker</a>.</p>`,
  faqs: [['What’s a good score?', 'Anything above 350 means your eye was close on most packs. A perfect 100 on one pack takes a match that’s hard to tell from the original.'], ['Does my screen change the result?', 'Not the maths, since both colours are shown on the same screen. But night mode, a yellow tint or very low brightness makes some shades harder to tell apart, so switch those off first.'], ['Can I play if I’m colour blind?', 'Yes, though some shades will be harder to separate. Your score still counts lightness and strength, not only the colour itself. The Relaxed option gives you as long as you like to look.'], ['Is it spelled color or colour?', 'Both. We’re in India, so we write colour. It’s the same game either way.']],
  sources: [{ name: 'Gaurav Sharma, University of Rochester: CIEDE2000 formula and test data', url: 'https://hajim.rochester.edu/ece/sites/gsharma/ciede2000/' }, { name: 'Konica Minolta: what ΔE numbers mean to the eye', url: 'https://sensing.konicaminolta.eu/mi-en/colourblogtop/colour-blog/whatisdeltae' }, { name: 'X-Rite: colour tolerances in flexo and offset printing', url: 'https://www.xrite.com/blog/tolerancing-in-flexo-and-offset-printing/' }, { name: 'X-Rite: keeping pack colours consistent across materials', url: 'https://www.xrite.com/blog/cpg-color-accuracy-consistency' }, { name: 'Fujifilm: Pantone and CMYK compared', url: 'https://print-us.fujifilm.com/news-updates/pantone-vs-cmyk/' }], checked: '29 December 2026',
  related: ['pack-colour-contrast-checker', 'shelf-test-game', 'packaging-designer-quiz'],
  cta: ['Want one brand colour, not five?', 'We set colour references for pouches, cartons and labels so your range looks like one family.'],
};
