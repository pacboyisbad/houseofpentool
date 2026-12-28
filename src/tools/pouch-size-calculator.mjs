import { inject, r2, drawCss, dock } from './_print-helpers.mjs';

function compute(v, h) {
  const dens = { coffeeg: 400, coffeeb: 368, sugar: 800, flour: 600, milk: 320, rice: 770, oats: 420, cashew: 560, peanut: 650, beans: 700, lentil: 750, bran: 325 }[v.prod] || v.dens;
  const need = v.wt / (dens / 1000), PI = Math.PI, [ratio, dep] = { std: [1.45, 0.5], tall: [1.75, 0.45], wide: [1.2, 0.5] }[v.shape];
  // cross-section is taken as an oval whose edge length never changes: deepest at the base, closing to nothing at the seal
  const area = (per, d) => { let lo = d / 2, hi = per / 4; const b = d / 2; if (b >= per / (2 * PI)) return per * per / (4 * PI); for (let i = 0; i < 40; i++) { const a = (lo + hi) / 2, p = PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b))); if (p < per) lo = a; else hi = a; } return PI * lo * b; };
  const vol = W => { const in_ = W - 2 * v.seal, H = W * ratio, use = H - v.top; if (in_ <= 5 || use <= 5) return 0; const fill = use * (1 - v.head / 100), n = 24; let s = 0; for (let i = 0; i <= n; i++) s += area(2 * in_, Math.max(0, W * dep * (1 - i / n * fill / use))) * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); return s * fill / n / 3 / 1000; };
  let lo = 20, hi = 900; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; vol(m) < need ? lo = m : hi = m; }
  const up = x => Math.ceil(x / 5 - 1e-6) * 5, W = up(hi), H = up(W * ratio), G = up(W * dep / 2) * 2, got = vol(W), film = (2 * H + G) * W / 1e6;
  const f = x => String(Math.round(x * 100) / 100), T = 2 * H + G, m = 8, PW = W + 2 * m, PH = T + 2 * m + 10, L = (id, x) => `<g id="${id}" inkscape:groupmode="layer" inkscape:label="${id}">${x}</g>`;
  const svg = scr => { const s = scr ? PH / 420 : 0.25, y = q => f(m + q), fs = Math.max(4, W / 16), t = (q, x, r) => `<text x="${f(PW / 2)}" y="${y(q)}" font-size="${f(fs)}" font-weight="700" text-anchor="middle" font-family="Arial,sans-serif"${r ? ` transform="rotate(180 ${f(PW / 2)} ${f(m + q - fs * 0.35)})"` : ''}>${x}</text>`, hl = (q, c) => `<path d="M${f(m)} ${y(q)}h${f(W)}" stroke="${c}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" ${scr ? 'preserveAspectRatio="xMinYMin" role="img" aria-label="Flat film layout: back, bottom gusset, front"' : `width="${f(PW)}mm" height="${f(PH)}mm"`} viewBox="0 0 ${f(PW)} ${f(PH)}">${L('Seals', `<path fill="#fde047" d="M${f(m)} ${f(m)}h${f(v.seal)}v${f(T)}h${f(-v.seal)}ZM${f(m + W - v.seal)} ${f(m)}h${f(v.seal)}v${f(T)}h${f(-v.seal)}ZM${f(m)} ${f(m)}h${f(W)}v${f(v.seal)}h${f(-W)}ZM${f(m)} ${y(T - v.seal)}h${f(W)}v${f(v.seal)}h${f(-W)}Z"/>`)}${L('Folds', `<g fill="none" stroke-width="${f(s)}" stroke-dasharray="${f(4 * s)} ${f(2.5 * s)}">${hl(H, '#0284c7')}${hl(H + G / 2, '#0284c7')}${hl(H + G, '#0284c7')}${v.top > v.seal ? hl(v.top, '#65a30d') + hl(T - v.top, '#65a30d') : ''}</g>`)}${L('Cut', `<rect x="${f(m)}" y="${f(m)}" width="${f(W)}" height="${f(T)}" fill="none" stroke="#e11d8f" stroke-width="${f(s)}"/>`)}${L('Notes', t(H / 2, 'BACK', 1) + t(H + G / 2 - fs * 0.4, 'BOTTOM GUSSET') + t(H + G + H / 2, 'FRONT') + `<path d="M${f(m)} ${f(PH - 4)}h50" stroke="#000" stroke-width="${f(s)}"/><text x="${f(m)}" y="${f(PH - 6)}" font-size="3.4" font-family="Arial,sans-serif">This line is 50 mm</text>`)}</svg>`; };
  return {
    headline: [{ label: 'Pouch size, width × height', value: `${W} × ${H} mm` }, { label: 'Bottom gusset, opened out', value: `${G} mm` }],
    stats: [{ label: 'Room your product takes', value: `${h.num(need)} ml` }, { label: 'This pouch holds, to your fill line', value: `about ${h.num(got)} ml` }, { label: 'Film per pouch, before waste', value: `${r2(film * 1e4)} cm²` }, { label: 'Usually quoted as', value: `${W} × ${H} + ${G / 2} + ${G / 2} mm` }],
    verdict: v.wt / dens * 1000 > 6000 ? { tone: 'mid', text: 'That’s a big pouch. Past about 5 litres, look at a side-gusset or flat-bottom bag, which stands better.' } : got > need * 1.18 ? { text: 'Rounded up to the next 5 mm, so there’s a little extra room.' } : { text: 'Good starting size. Order plain samples in this size and one step either side, then fill them with your real product.' },
    html: `<div class="card dg"><h2>Flat film layout</h2><div style="max-width:300px">${svg(true)}</div><div class="key"><span><i style="border-top:10px solid #fde047"></i>Seal, keep text out</span><span><i style="border-color:#0284c7;border-top-style:dashed"></i>Fold</span><span><i style="border-color:#65a30d;border-top-style:dashed"></i>Bottom of zip area</span></div></div>`,
    after(o, h) { window.DL = () => h.save(`pouch-${W}x${H}+${G}mm.svg`, '<?xml version="1.0" encoding="UTF-8"?>\n' + svg(false), 'image/svg+xml'); },
  };
}

export default {
  slug: 'pouch-size-calculator', short: 'Stand-up pouch size calculator', card: 'Turn grams of coffee, flour or snacks into a pouch width, height and gusset.',
  group: 'pack', region: ['any'], color: 'rose', currency: 'USD', locale: 'en-GB',
  title: 'Stand-Up Pouch Size Calculator by Product Weight',
  desc: 'Find the stand-up pouch size for 100 g, 250 g, 500 g or 1 kg from your product’s weight and density. Get width, height, gusset and a flat film layout.',
  h1: ['Stand-up pouch', 'size calculator.'],
  intro: 'A 250 g pouch of oats and a 250 g pouch of sugar aren’t the same size. Pick your product, type the weight, and see how much pouch it actually needs.',
  style: drawCss,
  inputs: [
    { legend: 'What goes in', fields: [
      { id: 'prod', label: 'Product', type: 'select', value: 'coffeeg', options: [['coffeeg', 'Ground coffee (400 g per litre)'], ['coffeeb', 'Roasted coffee beans (368)'], ['sugar', 'Granulated sugar (800)'], ['flour', 'Wheat flour (600)'], ['milk', 'Whole milk powder (320)'], ['rice', 'Rice (770)'], ['oats', 'Oats (420)'], ['cashew', 'Cashews (560)'], ['peanut', 'Shelled peanuts (650)'], ['beans', 'Dried beans (700)'], ['lentil', 'Lentils (750)'], ['bran', 'Rice bran (325)'], ['own', 'Something else, I’ll type it']] },
      { id: 'dens', label: 'Grams that fill 1 litre', help: 'Fill a 1 litre jug without pressing down, then weigh it', type: 'number', value: 500, min: 20, max: 2500, show: v => v.prod === 'own' },
      { id: 'wt', label: 'Net weight per pouch (g)', type: 'number', value: 250, min: 5, max: 10000 },
    ] },
    { legend: 'The pouch', fields: [
      { id: 'shape', label: 'Shape', type: 'select', value: 'std', options: [['std', 'Standard'], ['tall', 'Tall and slim'], ['wide', 'Short and wide']] },
      { id: 'top', label: 'Zip and top seal area (mm)', help: 'From the top edge down to just under the zip', type: 'number', value: 35, min: 0, max: 80 },
      { id: 'seal', label: 'Side seals (mm)', type: 'number', value: 8, min: 3, max: 20 },
      { id: 'head', label: 'Empty space under the zip (%)', help: 'So it closes without a fight', type: 'number', value: 20, min: 0, max: 60 },
    ] },
  ],
  compute: inject(compute, r2), mount: dock([['svg', 'Download SVG layout']]),
  tests: [
    { in: {}, has: ['625 ml'] }, // 250 / 0.4
    { in: { prod: 'sugar', wt: 1000 }, has: ['1,250 ml'] },
    { in: { prod: 'own', dens: 500, wt: 100 }, has: ['200 ml'] },
  ],
  learn: `<h2>Common pouch sizes, and why the weight alone won’t tell you</h2>
<p>Pouches are sold by grams, but they fill by volume. 250 g of ground coffee needs 625 ml of room. The same 250 g of sugar needs 313 ml, half as much. Here’s what this calculator gives for a standard shape with a zip:</p>
<div class="scroll"><table class="lt"><caption>Width × height + opened gusset, in mm</caption><thead><tr><th>Net weight</th><th>Ground coffee</th><th>Granulated sugar</th></tr></thead><tbody>
<tr><th>100 g</th><td>120 × 175 + 60</td><td>100 × 145 + 50</td></tr><tr><th>250 g</th><td>155 × 225 + 80</td><td>130 × 190 + 70</td></tr><tr><th>500 g</th><td>190 × 280 + 100</td><td>155 × 225 + 80</td></tr><tr><th>1 kg</th><td>235 × 345 + 120</td><td>190 × 280 + 100</td></tr></tbody></table></div>
<h2>How the volume is worked out</h2>
<p>Pouch sellers often multiply width by usable height by gusset. That gives the volume of a brick, and a pouch isn’t one. It’s an open oval at the bottom that closes to a flat line at the zip. So we slice the pouch into ovals from the base up, keep the film length round each slice the same, and add up only the slices below your fill line. On the 155 × 225 pouch that comes to about 645 ml, where the brick method would promise 2,356 ml.</p>
<h2>Measure your own product in two minutes</h2>
<ol><li>Put a 1 litre jug on a scale and set it to zero.</li><li>Pour the product in to the 1 litre line. Don’t shake or press it.</li><li>Read the grams. Choose “Something else” and type that number.</li></ol>
<p>Then tap the jug on the table a few times and watch the level drop. That’s what happens on the truck. If it settles a lot, shoppers will open a pouch that looks half empty, so show them why on the pack or pick a smaller size.</p>`,
  faqs: [
    ['What does 155 × 225 + 40 + 40 mean?', 'Width, then height, then the two halves of the bottom gusset. Some suppliers write the gusset as one number, 80. Ask which one they mean before you pay, because getting it wrong halves or doubles the base.'],
    ['Does the height include the gusset?', 'Usually not. Here the height is what you see on the front, from the bottom fold to the top edge. The gusset is extra film folded underneath.'],
    ['Can the same pouch size work for all my flavours?', 'If their densities are close, yes, and you’ll buy film cheaper. Size the pouch for the lightest, fluffiest flavour, then check that the heaviest one doesn’t look lost inside.'],
    ['How much artwork space do I really get?', 'Less than the front panel. Take off the side seals, the top seal and the zip, and remember the bottom 20 to 30 mm curves under when the pouch is full. Keep the net weight and any legal text above that curve.'],
  ],
  sources: [
    { name: 'Engineering ToolBox: bulk density of food products', url: 'https://engineeringtoolbox.com/foods-materials-bulk-density-d_1819.html' },
    { name: 'FAO: examples of bulk density', url: 'https://www.fao.org/4/S4314E/s4314e0q.htm' },
    { name: 'ePac: pouch volume by width × height × gusset', url: 'https://epacflexibles.com/?p=759373' },
  ],
  checked: '29 December 2026',
  disclaimer: 'Pouch volume is our own estimate from the shape of a filled pouch. Densities are typical figures and your product will differ. Always test with filled samples.',
  related: ['packaging-cost-per-unit-calculator', 'label-size-calculator', 'carton-and-pallet-calculator', 'packaging-type-size-calculator'],
  cta: ['Pouches people keep on the counter', 'We design pouch artwork that works with the seals, the zip and the curve of a full pack.'],
};
