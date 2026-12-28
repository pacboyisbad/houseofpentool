import { r2, inject, layout, drawCss } from './_print-helpers.mjs';

function compute(v, h) {
  const [PL, PW, PHt, Pkg, name] = { eur: [1200, 800, 144, 25, 'Euro pallet'], ind: [1200, 1000, 150, 25, '1200 × 1000 pallet'], us: [1219, 1016, 145, 20, '48 × 40 in pallet'], own: [v.pl, v.pw, 150, 25, 'your pallet'] }[v.pal];
  const n = Math.max(1, Math.round(v.n)), t = v.wall; let best = null;
  for (let a = 1; a <= n; a++) if (n % a === 0) for (let b = 1; b <= n / a; b++) if ((n / a) % b === 0) {
    const c = n / a / b, L = a * v.l + 2 * t, W = b * v.w + 2 * t, H = c * v.h + 4 * t; if (v.one && c > 1) continue;
    // least board, but no silly long thin cases
    const s = 2 * (L * W + L * H + W * H) * (Math.max(L, W, H) > 600 ? 1.5 : 1); if (!best || s < best.s - 1e-6) best = { a, b, c, L: Math.max(L, W), W: Math.min(L, W), H, s };
  }
  const c = best, kg = (n * v.g + v.tare) / 1000, lay = layout(PL + 2 * v.over, PW + 2 * v.over, c.L, c.W), per = lay.length;
  const byH = Math.max(0, Math.floor((v.maxh - PHt) / c.H + 1e-9)), byKg = per && kg ? Math.max(0, Math.floor(v.maxkg / (kg * per) + 1e-9)) : byH, layers = Math.min(byH, byKg), cases = per * layers, tall = PHt + layers * c.H, load = cases * kg, use = per * c.L * c.W / (PL * PW) * 100;
  const f = x => String(Math.round(x * 10) / 10), m = 40, ov = v.over, sw = PL / 300, cols = ['#bef264', '#38bdf8'];
  const topv = `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pallet seen from above, ${per} cases on a layer" viewBox="${-m} ${-m} ${PL + 2 * m} ${PW + 2 * m}"><rect width="${PL}" height="${PW}" fill="#fde68a" stroke="#000" stroke-width="${sw}"/>${lay.map(r => `<rect x="${f(r[0] - ov)}" y="${f(r[1] - ov)}" width="${f(r[2])}" height="${f(r[3])}" fill="${cols[Math.abs(r[2] - c.L) < 0.01 ? 0 : 1]}" stroke="#000" stroke-width="${sw}"/>`).join('')}</svg>`;
  const front = [...new Set(lay.map(r => f(r[0]) + ',' + f(r[2])))].map(s => s.split(',').map(Number)), row = lay.filter(r => r[1] < 1), sh = Math.max(v.maxh, tall) + 2 * m;
  const side = `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Loaded pallet from the side, ${layers} layers" viewBox="${-m} ${-m} ${PL + 2 * m} ${f(sh)}"><path d="M${-m} 0H${PL + m}" stroke="#e11d8f" stroke-width="${sw * 1.5}" stroke-dasharray="${sw * 6} ${sw * 4}"/>${Array.from({ length: Math.min(layers, 60) }, (_, i) => row.map(r => `<rect x="${f(r[0] - ov)}" y="${f(v.maxh - PHt - (i + 1) * c.H)}" width="${f(r[2])}" height="${f(c.H)}" fill="${cols[Math.abs(r[2] - c.L) < 0.01 ? 0 : 1]}" stroke="#000" stroke-width="${sw}"/>`).join('')).join('')}<path d="M0 ${f(v.maxh - PHt)}h${PL}v22H0ZM0 ${v.maxh - 22}h${PL}v22H0ZM0 ${f(v.maxh - PHt)}h100v${PHt}H0ZM${PL / 2 - 60} ${f(v.maxh - PHt)}h120v${PHt}h-120ZM${PL - 100} ${f(v.maxh - PHt)}h100v${PHt}h-100Z" fill="#fde68a" stroke="#000" stroke-width="${sw}"/></svg>`;
  const verdict = !per ? { tone: 'bad', text: 'The case is bigger than the pallet. Put fewer packs in each case.' } : !layers ? { tone: 'bad', text: byH ? 'One layer is already over the weight limit.' : 'Not even one layer fits under the height limit.' }
    : kg > 15 ? { tone: 'mid', text: `Each case weighs ${r2(kg)} kg. That’s a lot to lift all day, and heavy cases get dropped. Think about fewer packs per case.` }
    : use < 80 ? { tone: 'mid', text: `Only ${h.num(use)}% of the pallet floor is covered. Changing the pack or case by a few millimetres could add cases to every layer.` }
    : { text: `Good fit. ${byKg < byH ? 'Weight' : 'Height'} is what stops you adding another layer.` };
  return {
    headline: [{ label: 'Cases on a pallet', value: h.num(cases) }, { label: 'Packs on a pallet', value: h.num(cases * n) }],
    stats: [{ label: 'Case size, outside', value: `${f(c.L)} × ${f(c.W)} × ${f(c.H)} mm` }, { label: 'Packs inside a case', value: `${c.a} × ${c.b}, ${c.c} high` }, { label: 'Case weight', value: `${r2(kg)} kg` }, { label: 'Cases per layer', value: `${per}, ${layers} layers` }, { label: 'Loaded height', value: `${h.num(tall)} mm` }, { label: 'Loaded weight with pallet', value: `${h.num(load + Pkg)} kg` }, { label: 'Pallet floor covered', value: h.pct(use, 0) }],
    verdict,
    html: `<div class="card dg"><h2>One layer on ${name}</h2><div>${topv}</div></div><div class="card dg"><h2>From the side</h2><div style="max-width:380px">${side}</div><div class="key"><span><i style="border-color:#e11d8f;border-top-style:dashed"></i>Your height limit</span></div></div>`,
  };
}

export default {
  slug: 'carton-and-pallet-calculator', short: 'Carton and pallet calculator', card: 'Case size, cases per layer and packs per pallet, drawn for Euro, US and 1200 × 1000 pallets.',
  group: 'ship', region: ['any'], color: 'sun', currency: 'USD', locale: 'en-GB',
  title: 'Pallet Calculator: Cases per Layer and Units per Pallet',
  desc: 'Work out the case size for your packs, cases per layer, layers and units per pallet for Euro, US 48 × 40 and 1200 × 1000 pallets, with a stacking drawing.',
  h1: ['Carton and pallet', 'calculator.'],
  intro: 'Start from one pack. You’ll get a case that holds it, the best way to lay those cases on a pallet, and how many packs ride on it.',
  style: drawCss,
  inputs: [
    { legend: 'One pack', fields: [
      { id: 'l', label: 'Length (mm)', type: 'number', value: 90, min: 1, max: 1500 },
      { id: 'w', label: 'Width (mm)', type: 'number', value: 60, min: 1, max: 1500 },
      { id: 'h', label: 'Height (mm)', help: 'Packs stay upright', type: 'number', value: 160, min: 1, max: 1500 },
      { id: 'g', label: 'Weight, filled (g)', type: 'number', value: 280, min: 0, max: 100000 },
    ] },
    { legend: 'The case', fields: [
      { id: 'n', label: 'Packs in a case', type: 'number', value: 24, min: 1, max: 500, step: 1 },
      { id: 'one', label: 'Keep packs in a single layer', help: 'Safer for soft or fragile packs', type: 'check', value: false },
      { id: 'wall', label: 'Case board thickness (mm)', help: 'About 3 to 4 for single wall', type: 'number', value: 4, min: 0, max: 15 },
      { id: 'tare', label: 'Empty case weight (g)', type: 'number', value: 350, min: 0, max: 10000 },
    ] },
    { legend: 'The pallet', fields: [
      { id: 'pal', label: 'Pallet', type: 'select', value: 'eur', options: [['eur', 'Euro pallet, 1200 × 800 mm'], ['ind', '1200 × 1000 mm (India, UK)'], ['us', 'US pallet, 48 × 40 in'], ['own', 'My own size']] },
      { id: 'pl', label: 'Pallet length (mm)', type: 'number', value: 1100, min: 300, max: 2500, show: v => v.pal === 'own' },
      { id: 'pw', label: 'Pallet width (mm)', type: 'number', value: 1100, min: 300, max: 2500, show: v => v.pal === 'own' },
      { id: 'maxh', label: 'Height limit, pallet included (mm)', help: 'Ask the warehouse', type: 'number', value: 1800, min: 300, max: 3000 },
      { id: 'maxkg', label: 'Weight limit for the goods (kg)', type: 'number', value: 900, min: 10, max: 3000 },
      { id: 'over', label: 'Overhang allowed each side (mm)', help: 'Keep at 0. Hanging corners crush', type: 'number', value: 0, min: 0, max: 50 },
    ] },
  ],
  compute: inject(compute, r2, layout),
  tests: [
    { in: {}, has: ['278 × 248 × 336 mm', '1,152', '7.07 kg', '12, 4 layers'] }, // 3×90+8, 4×60+8, 2×160+16; 24×0.28+0.35
    { in: { w: 65 }, has: ['"768"', '8, 4 layers', '62%'] },
    { in: { l: 392, w: 292, h: 184, n: 1, g: 5000, tare: 300 }, has: ['400 × 300 × 200 mm', '8, 8 layers', '"64"', '1,744 mm', '100%'] }, // 1200×800 / 400×300 = 8; (1800−144)/200 = 8
    { in: { l: 392, w: 292, h: 184, n: 1, g: 19700, tare: 300 }, has: ['8, 5 layers', '20 kg'] }, // 900/(20×8) = 5.6
    { in: { pal: 'ind', l: 392, w: 292, h: 184, n: 1 }, has: ['10, 8 layers'] }, // known best for 400×300 on 1200×1000
  ],
  learn: `<h2>5 mm on the pack can empty a third of the pallet</h2>
<p>Here’s why designers should care about pallets. The default pack is 90 × 60 × 160 mm. Twenty-four of them go in a 278 × 248 × 336 mm case, twelve cases make a layer on a Euro pallet, and four layers fit under 1.8 m. That’s 1,152 packs.</p>
<p>Now make the pack 65 mm wide instead of 60. It looks nicer in the hand. The case grows by 20 mm, only eight cases fit on a layer, and the pallet drops to 768 packs. You’d pay for three trucks where two used to do. Type 65 into the width box and watch it happen.</p>
<h2>How the count works</h2>
<ol><li><strong>Case.</strong> We try every neat arrangement of your packs and keep the one that uses the least board. Two board thicknesses are added to the length and width, and four to the height because the flaps fold over each other.</li><li><strong>Layer.</strong> Cases are laid both ways round and in mixed blocks, not only in straight rows.</li><li><strong>Stack.</strong> Layers go up until they hit your height limit or your weight limit.</li></ol>
<h2>Pallet sizes to know</h2>
<p>The Euro pallet is 1200 × 800 mm, 144 mm high and about 25 kg. The UK and India mostly use 1200 × 1000 mm. The American one is 48 × 40 inches, or 1219 × 1016 mm. A case that measures 400 × 300 mm outside is a safe bet for all three. Eight cover a Euro pallet completely, and ten cover a 1200 × 1000.</p>`,
  faqs: [
    ['How high can a pallet be?', 'The buyer decides. Amazon’s US warehouses take a single pallet up to 72 inches, about 1.83 m, and 1,500 lb. Amazon’s UK freight guide mentions around 1.8 m for one pallet and 90 cm each when two are stacked. Always get the figure in writing.'],
    ['Should I stack cases in columns or criss-cross?', 'Columns carry more weight, because the corners of a box are its strongest part and they line up. Criss-cross holds together better but loads the weak middle of the walls. A common answer is columns with a criss-cross top layer and stretch film.'],
    ['How many packs should go in a case?', 'Start from the shop, not the pallet. A small store won’t buy 48 of something new. 12 or 24 is an easy first order, and it keeps each case light enough to lift.'],
    ['Can cases hang over the edge of the pallet?', 'Best not. A corner with nothing under it carries almost no load, so the bottom layer crushes first. If a case is a few millimetres too long, fix the pack.'],
  ],
  sources: [
    { name: 'EPAL: Euro pallet size, weight and load', url: 'https://uk-irl.epal-pallets.org/load-carriers/epal-euro-pallet' },
    { name: 'Mecalux: American (GMA) pallet', url: 'https://www.mecalux.com/blog/american-pallet' },
    { name: 'iGPS: GMA pallet loads', url: 'https://igps.net/gma-pallets-standard-sizes-and-specifications-explained/' },
    { name: 'Amazon Freight UK: pallet sizes and heights', url: 'https://freight.amazon.co.uk/newsroom/normal-pallet-size-freight' },
    { name: 'Flexport: Amazon US pallet limits', url: 'https://www.flexport.com/help/amazon-pallet-requirements-fcl/' },
    { name: 'Sino Shipping: pallets used in India', url: 'https://www.sino-shipping.com/de/country-guides-freight-from-china-to-india/iso-india-pallets/' },
  ],
  checked: '29 December 2026',
  related: ['container-load-calculator', 'dimensional-weight-calculator', 'dieline-generator', 'packaging-cost-per-unit-calculator'],
  cta: ['A pack that fits the pallet', 'We size packs with the case and the pallet in mind, so you stop paying to move empty space.'],
};
