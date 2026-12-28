import { inject, r2, drawCss, dock } from './_print-helpers.mjs';

function compute(v, h) {
  const PI = Math.PI, tap = v.shape === 'taper', c = v.measure === 'c' ? 1 / PI : 1, d1 = v.d1 * c, d2 = tap ? v.d2 * c : d1, S = v.wall, k = Math.min(v.clear, S / 2 - 0.5), H = S - 2 * k, b = v.bleed;
  const join = v.join === 'lap' ? v.amt : -v.amt, a = d1 + (d2 - d1) * k / S, z = d1 + (d2 - d1) * (S - k) / S, big = Math.max(a, z), sm = Math.min(a, z), curved = tap && big - sm > 0.01;
  const len = Math.max(1, PI * big + join), f = x => String(Math.round(x * 1000) / 1000);
  let W, Ht, rise = 0, Ro = 0, Ri = 0, th = 0, shape, lap = '';
  const m = b + 5;
  if (!curved) {
    W = len; Ht = H; shape = o => `M${f(m - o)} ${f(m - o)}h${f(W + 2 * o)}v${f(H + 2 * o)}h${f(-W - 2 * o)}Z`;
    if (join > 0) lap = `<path d="M${f(m + W - join)} ${f(m)}v${f(H)}" fill="none" stroke="#0284c7" stroke-width=".25" stroke-dasharray="1.5 1"/>`;
  } else {
    Ro = H * big / (big - sm); Ri = Math.max(0, Ro - H); th = len / Ro; const half = Math.min(th / 2, PI * 0.99);
    W = half < PI / 2 ? 2 * Ro * Math.sin(half) : 2 * Ro; Ht = Ro - (half < PI / 2 ? Ri : Ro) * Math.cos(half); rise = Ro * (1 - Math.cos(half));
    const up = a > z, cx = m + W / 2, cy = up ? m + Ro : m + Ht - Ro, s = up ? -1 : 1;
    shape = o => { const R = Ro + o, r = Math.max(0, Ri - o), q = half + o / Math.max(1, (Ro + Ri) / 2), p = (rad, g) => `${f(cx + rad * Math.sin(g))} ${f(cy + s * rad * Math.cos(g))}`, big2 = 2 * q > PI ? 1 : 0, w = up ? 1 : 0; return `M${p(R, -q)}A${f(R)} ${f(R)} 0 ${big2} ${w} ${p(R, q)}L${p(r, q)}A${f(r)} ${f(r)} 0 ${big2} ${1 - w} ${p(r, -q)}Z`; };
    if (join > 0) { const g = half - join / Ro, p = r => `${f(cx + r * Math.sin(g))} ${f(cy + s * r * Math.cos(g))}`; lap = `<path d="M${p(Ro)}L${p(Ri)}" fill="none" stroke="#0284c7" stroke-width=".25" stroke-dasharray="1.5 1"/>`; }
  }
  const PW = Math.max(W, 50) + 2 * m, PH = Ht + 2 * m + 10, L = (id, x) => `<g id="${id}" inkscape:groupmode="layer" inkscape:label="${id}">${x}</g>`, sw = s => s ? Math.max(PW, PH) / 380 : 0.25;
  const svg = scr => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" ${scr ? 'role="img" aria-label="Flat shape of the label"' : `width="${f(PW)}mm" height="${f(PH)}mm"`} viewBox="0 0 ${f(PW)} ${f(PH)}">${b ? L('Bleed', `<path d="${shape(b)}" fill="#fbcfe8"/>`) : ''}${scr ? `<path d="${shape(0)}" fill="#fff"/>` : ''}${L('Overlap', lap.replace('.25"', f(sw(scr)) + '"'))}${L('Cut', `<path d="${shape(0)}" fill="none" stroke="#e11d8f" stroke-width="${f(sw(scr))}"/>`)}${L('Notes', `<path d="M${f(m)} ${f(PH - 4)}h50M${f(m)} ${f(PH - 5.5)}v3M${f(m + 50)} ${f(PH - 5.5)}v3" stroke="#000" fill="none" stroke-width="${f(sw(scr))}"/><text x="${f(m)}" y="${f(PH - 7)}" font-size="3" font-family="Arial,sans-serif">This line is 50 mm</text>`)}</svg>`;
  const circ = PI * big, warn = curved && Math.min(th / 2, PI) >= PI * 0.99 ? { tone: 'bad', text: 'That taper is too steep for one wrap label. Use a front and back label, or a shrink sleeve.' }
    : curved && rise > 1.5 ? { tone: 'mid', text: `This needs a curved label. Stick a straight one on and it will drift about ${r2(rise)} mm off level by the time it gets round, with creases at the narrow edge.` }
    : curved ? { text: 'The taper is slight. A straight label in a stretchy film will probably sit fine, but try one first.' }
    : v.join === 'lap' && v.amt < 5 ? { tone: 'mid', text: 'Under 5 mm of overlap leaves almost nothing for the applicator to miss by. Ask your label printer what their machine needs.' }
    : { text: 'Straight wall, straight label. Wrap a paper strip this size round a filled pack to check it.' };
  return {
    headline: [{ label: curved ? 'Label width, end to end' : 'Label width', value: `${r2(W)} mm` }, { label: curved ? 'Space the shape needs, height' : 'Label height', value: `${r2(Ht)} mm` }],
    stats: [{ label: 'Distance round the pack', value: `${r2(circ)} mm` }, { label: 'Artwork size with bleed', value: `${r2(W + 2 * b)} × ${r2(Ht + 2 * b)} mm` }, { label: 'What a shopper sees head-on (40%)', value: `${r2(circ * 0.4)} mm` }].concat(curved ? [{ label: 'Curve radius, outer and inner', value: `${r2(Ro)} and ${r2(Ri)} mm` }] : []),
    verdict: warn,
    html: `<div class="card dg"><h2>Flat label</h2><div>${svg(true)}</div><div class="key"><span><i style="border-color:#e11d8f"></i>Cut</span><span><i style="border-top:10px solid #fbcfe8"></i>Bleed</span>${join > 0 ? '<span><i style="border-color:#0284c7;border-top-style:dashed"></i>Overlap starts</span>' : ''}</div></div>`,
    after(o, h) { window.DL = () => h.save(`label-${r2(W)}x${r2(Ht)}mm.svg`, '<?xml version="1.0" encoding="UTF-8"?>\n' + svg(false), 'image/svg+xml'); },
  };
}

export default {
  slug: 'label-size-calculator', short: 'Label size calculator', card: 'Wrap label size for jars, bottles and cans, including the curved shape a tapered tub needs.',
  group: 'pack', region: ['any'], color: 'sun', currency: 'USD', locale: 'en-GB',
  title: 'Label Size Calculator for Jars, Bottles and Cans',
  desc: 'Work out wrap label size from diameter or circumference and height. Adds overlap and bleed, draws the curve for tapered tubs, and gives a real-size SVG.',
  h1: ['Label size', 'calculator.'],
  intro: 'Measure the jar, not the photo of it. Put in the width and the flat part of the wall, and you’ll get the label size plus a template you can design on.',
  style: drawCss,
  inputs: [
    { legend: 'The container', fields: [
      { id: 'shape', label: 'Wall', type: 'select', value: 'straight', options: [['straight', 'Straight sides (most jars, bottles, cans)'], ['taper', 'Tapered sides (tubs, cups, buckets)']] },
      { id: 'measure', label: 'I measured', type: 'select', value: 'd', options: [['d', 'Diameter (straight across)'], ['c', 'Circumference (tape round the outside)']] },
      { id: 'd1', label: 'That measurement (mm)', help: 'If the sides taper, take it at the top of the wall', type: 'number', value: 75, min: 10, max: 2000 },
      { id: 'd2', label: 'Same measurement at the bottom (mm)', type: 'number', value: 65, min: 10, max: 2000, show: v => v.shape === 'taper' },
      { id: 'wall', label: 'Height of the flat wall (mm)', help: 'Between the curves at top and bottom. On a tapered tub, measure along the slope', type: 'number', value: 60, min: 5, max: 1000 },
    ] },
    { legend: 'The label', fields: [
      { id: 'clear', label: 'Gap above and below (mm)', help: 'Keeps the label off the curves', type: 'number', value: 3, min: 0, max: 50 },
      { id: 'join', label: 'Where the ends meet', type: 'select', value: 'lap', options: [['lap', 'Overlap'], ['gap', 'Leave a gap']] },
      { id: 'amt', label: 'Overlap or gap (mm)', type: 'number', value: 10, min: 0, max: 100 },
      { id: 'bleed', label: 'Bleed (mm)', type: 'number', value: 2, min: 0, max: 10 },
    ] },
  ],
  compute: inject(compute, r2), mount: dock([['svg', 'Download SVG template']]),
  tests: [
    { in: {}, has: ['245.62 mm', '54 mm', '249.62 × 58 mm', '94.25 mm'] }, // π×75 = 235.62 + 10
    { in: { measure: 'c', d1: 235.62, amt: 3, join: 'gap' }, has: ['232.62 mm'] },
    { in: { shape: 'taper', d1: 100, d2: 80, wall: 100, clear: 0, amt: 0 }, has: ['500 and 400 mm', '309.02 mm', '24.47 mm'] }, // R = 100×100/20 = 500; angle = π×100/500 = 36°; 2×500×sin18°, 500×(1−cos18°)
  ],
  learn: `<h2>How to work out a wrap label by hand</h2>
<p>Multiply the diameter by 3.1416 to get the distance round, then add your overlap. A 75 mm jar is 235.62 mm round. With 10 mm of overlap the label is 245.62 mm wide. If the flat wall is 60 mm tall and you leave 3 mm at the top and bottom, the label is 54 mm high.</p>
<p>The common mistake is measuring the full height of the jar. Glass curves in at the shoulder and the base, and a label can only bend one way at a time. Run a fingernail up the wall and stop where it starts to roll. That’s your real height.</p>
<h2>Why a tapered tub needs a curved label</h2>
<p>Wrap a straight strip round a curd tub and it climbs. The wall is part of a cone, and a cone unrolls into a slice of a ring. Say the top is 100 mm across, the bottom is 80 mm and the wall is 100 mm along the slope. The label’s outer curve has a radius of 500 mm, and its ends sit about 24.5 mm lower than its middle. No amount of stretching hides that. Pick “Tapered sides” and the template draws the right curve.</p>
<p>Text on a curved label should follow the same curve, or it’ll look crooked once it’s on the tub.</p>
<h2>Keep the front message inside the front</h2>
<p>From straight ahead, a shopper reads less than half of a round pack. We show 40% of the way round, which is also the share US food rules use for the front of a cylinder. On the 75 mm jar that’s 94 mm. If your brand name is wider, someone sees half a word.</p>`,
  faqs: [
    ['How much overlap should a wrap label have?', '10 mm is a comfortable start for hand application. Machines can work with less, and your label printer will know the figure. Leave the strip under the overlap free of varnish or foil, because glue doesn’t hold well on either.'],
    ['Should I measure the jar full or empty?', 'Full, for anything soft. Plastic bottles swell a little when filled, and chilled ones shrink. Glass hardly moves.'],
    ['My label has a seam on the front. What went wrong?', 'The artwork was centred on the whole label width, including the overlap. Centre your front panel first, then let the join fall at the back.'],
    ['Do I need a different label size for a square bottle?', 'Yes. Use four straight sides plus the corners, or put separate labels on the front and back. This page only handles round packs.'],
  ],
  sources: [{ name: '21 CFR 101.1, front panel area on cylinders', url: 'https://www.law.cornell.edu/cfr/text/21/101.1' }],
  checked: '29 December 2026',
  related: ['packaging-type-size-calculator', 'dieline-generator', 'barcode-generator', 'pack-colour-contrast-checker'],
  cta: ['Labels that sit straight and sell', 'We design jar, bottle and can labels, and check them on the real container before you print thousands.'],
};
