import { r2, inject, layout, drawCss } from './_print-helpers.mjs';

function compute(v, h) {
  const pal = v.mode === 'pallet', T = [['20 ft standard', 590, 235.2, 239.5, 229.2, 28130], ['40 ft standard', 1203.2, 235.2, 239.5, 229.2, 28750], ['40 ft high cube', 1203.2, 235, 270, 259.7, 28600]];
  const [pl, pw] = { eur: [120, 80], ind: [120, 100], us: [121.9, 101.6] }[v.pal].map(x => x + v.slack), per = pal ? Math.max(1, v.cpp) : 1, kg = pal ? v.pkg : v.kg;
  const res = T.map(([n, L, W, H, door, max]) => {
    const tries = pal ? [[pl, pw, v.ph]] : v.up ? [[v.l, v.w, v.h]] : [[v.l, v.w, v.h], [v.l, v.h, v.w], [v.w, v.h, v.l]]; let b = { q: 0, lay: [], hi: 0 };
    for (const [l, w, t] of tries) { if (!t || t > door) continue; const lay = layout(L, W, l, w), hi = pal ? (v.dbl && 2 * t <= H - v.gap ? 2 : 1) : Math.floor((H - v.gap) / t + 1e-9), q = lay.length * hi; if (q > b.q) b = { q, lay, hi, l, t }; }
    const byKg = kg ? Math.floor(max / kg + 1e-9) : Infinity, q = Math.min(b.q, byKg), vol = pal ? pl * pw * v.ph : v.l * v.w * v.h;
    return { n, L, W, H, max, ...b, room: b.q, q, heavy: byKg < b.q, cartons: q * per, use: q * vol / (L * W * H) * 100, wt: q * kg };
  });
  const r = res[v.box], need = r.cartons ? Math.ceil(v.want / r.cartons) : 0, last = need ? v.want - (need - 1) * r.cartons : 0, f = x => String(Math.round(x * 10) / 10), unit = pal ? 'pallet' : 'carton';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Container floor seen from above" viewBox="-12 -12 ${f(r.L + 24)} ${f(r.W + 24)}"><rect width="${r.L}" height="${r.W}" fill="#fff" stroke="#000" stroke-width="4"/>${r.lay.map(q => `<rect x="${f(q[0])}" y="${f(q[1])}" width="${f(q[2])}" height="${f(q[3])}" fill="${Math.abs(q[2] - r.l) < 0.01 ? '#bef264' : '#38bdf8'}" stroke="#000" stroke-width="1.2"/>`).join('')}<path d="M${r.L} 6V${f(r.W - 6)}" stroke="#e11d8f" stroke-width="7"/></svg>`;
  const verdict = !r.q ? { tone: 'bad', text: pal ? 'The loaded pallet is too tall for this container’s door. Lower the stack or use a high cube.' : 'This carton doesn’t fit. Check the sizes are in centimetres.' }
    : r.heavy ? { tone: 'mid', text: 'You run out of weight before space. A 40 ft box won’t carry much more than a 20 ft one, so heavy goods usually ship cheaper in 20s.' }
    : need > 1 && v.box === 0 && v.want <= res[1].cartons ? { tone: 'mid', text: 'One 40 ft container would take the whole order. Get a price for that next to the 20s.' }
    : need > 1 && last < r.cartons * 0.4 ? { tone: 'mid', text: `Your last container would carry only ${h.num(last)} cartons. Trim the order, top it up, or send the rest as a shared load.` }
    : { text: `Space runs out before weight. ${need === 1 && last < r.cartons * 0.5 ? 'You’re filling less than half, so ask for a shared container (LCL) price too.' : 'Ask your forwarder to confirm the plan before you book.'}` };
  return {
    headline: [{ label: `Cartons in a ${r.n.replace(' standard', '')}`, value: h.num(r.cartons) }, { label: `Containers for ${h.num(v.want)} cartons`, value: h.num(need) }],
    stats: [{ label: `${pal ? 'Pallets' : 'Cartons'} on the floor`, value: `${r.lay.length}, stacked ${r.hi} high` }, { label: 'Weight of the goods', value: `${h.num(r.wt)} kg` }, { label: 'Space used', value: h.pct(r.use, 0) }],
    verdict,
    html: `<div class="card dg"><h2>Floor plan, ${r.n}</h2><div>${svg}</div><div class="key"><span><i style="border-color:#e11d8f"></i>Doors</span></div></div><div class="card"><h2>All three side by side</h2><div class="scroll"><table class="lt" style="margin-bottom:0"><thead><tr><th>Container</th><th>Cartons</th><th>Stopped by</th></tr></thead><tbody>${res.map(q => `<tr><th>${q.n}</th><td>${h.num(q.cartons)}${pal ? ` on ${q.q} pallets` : ''}</td><td>${q.q ? q.heavy ? 'Weight' : 'Space' : 'Too tall'}</td></tr>`).join('')}</tbody></table></div></div>`,
  };
}

export default {
  slug: 'container-load-calculator', short: 'Container load calculator', card: 'How many cartons or pallets fit in a 20 ft, 40 ft or high cube container.',
  group: 'ship', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], color: 'lime', currency: 'USD', locale: 'en-GB',
  title: 'Container Load Calculator: Cartons in 20 ft, 40 ft, 40 HC',
  desc: 'See how many cartons or pallets fit in a 20 ft, 40 ft or 40 ft high cube container by size and weight, with a floor plan and the containers you need.',
  h1: ['Container load', 'calculator.'],
  intro: 'Put in one export carton and your order. You’ll see how many fit in each container, what stops you first, and how to lay them on the floor.',
  style: drawCss,
  inputs: [
    { legend: 'How you ship', fields: [
      { id: 'mode', label: 'Loading', type: 'select', value: 'loose', options: [['loose', 'Loose cartons on the floor'], ['pallet', 'Cartons on pallets']] },
      { id: 'box', label: 'Container to draw', type: 'select', numeric: true, value: 0, options: [[0, '20 ft standard'], [1, '40 ft standard'], [2, '40 ft high cube']] },
      { id: 'want', label: 'Cartons in your order', type: 'number', value: 1500, min: 1, max: 1000000 },
    ] },
    { legend: 'Your load', fields: [
      { id: 'l', label: 'Carton length (cm)', type: 'number', value: 40, min: 1, max: 590, show: v => v.mode === 'loose' },
      { id: 'w', label: 'Carton width (cm)', type: 'number', value: 30, min: 1, max: 235, show: v => v.mode === 'loose' },
      { id: 'h', label: 'Carton height (cm)', type: 'number', value: 25, min: 1, max: 259, show: v => v.mode === 'loose' },
      { id: 'kg', label: 'Carton weight (kg)', type: 'number', value: 8, min: 0, max: 2000, show: v => v.mode === 'loose' },
      { id: 'up', label: 'This side up only', help: 'Untick if cartons can lie on any face', type: 'check', value: true, show: v => v.mode === 'loose' },
      { id: 'pal', label: 'Pallet', type: 'select', value: 'eur', options: [['eur', 'Euro, 1200 × 800 mm'], ['ind', '1200 × 1000 mm'], ['us', 'US, 48 × 40 in']], show: v => v.mode === 'pallet' },
      { id: 'cpp', label: 'Cartons on each pallet', type: 'number', value: 50, min: 1, max: 5000, show: v => v.mode === 'pallet' },
      { id: 'ph', label: 'Loaded pallet height (cm)', type: 'number', value: 140, min: 20, max: 270, show: v => v.mode === 'pallet' },
      { id: 'pkg', label: 'Loaded pallet weight (kg)', type: 'number', value: 425, min: 0, max: 3000, show: v => v.mode === 'pallet' },
      { id: 'slack', label: 'Space lost around each pallet (cm)', help: 'Pallets never touch perfectly', type: 'number', value: 1, min: 0, max: 10, show: v => v.mode === 'pallet' },
      { id: 'dbl', label: 'Pallets can be stacked two high', type: 'check', value: false, show: v => v.mode === 'pallet' },
      { id: 'gap', label: 'Gap left under the roof (cm)', help: 'Room for hands and airflow', type: 'number', value: 5, min: 0, max: 100 },
    ] },
  ],
  compute: inject(compute, r2, layout),
  tests: [
    { in: {}, has: ['stacked 9 high'] }, // (239.5−5)/25 = 9.38
    { in: { mode: 'pallet', pal: 'eur', slack: 0 }, has: ['550 on 11 pallets', '1,250 on 25 pallets'] }, // 7+4 and 15+10 Euro pallets, touching
    { in: { mode: 'pallet', pal: 'ind' }, has: ['500 on 10 pallets'] },
    { in: { kg: 40 }, has: ['"703"', 'Weight'] }, // 28130/40
  ],
  learn: `<h2>How many cartons fit in a 20 ft container?</h2>
<p>It depends on the carton, so here’s one worked through. Take 40 × 30 × 25 cm. A 20 ft container is 590 × 235.2 cm inside and 239.5 cm high. Turn some cartons sideways and 112 fit on the floor. Leave 5 cm under the roof and they stack nine high. That’s 1,008 cartons. The same carton gives 2,070 in a 40 ft and 2,300 in a high cube.</p>
<p>Divide the volumes instead and you’d get about 1,107 for the 20 ft. That’s the figure people quote and then can’t load.</p>
<div class="scroll"><table class="lt"><caption>Inside sizes used here, from Hapag-Lloyd</caption><thead><tr><th>Container</th><th>Length × width × height</th><th>Door height</th><th>Most it can carry</th></tr></thead><tbody>
<tr><th>20 ft</th><td>5,900 × 2,352 × 2,395 mm</td><td>2,292 mm</td><td>28,130 kg</td></tr><tr><th>40 ft</th><td>12,032 × 2,352 × 2,395 mm</td><td>2,292 mm</td><td>28,750 kg</td></tr><tr><th>40 ft high cube</th><td>12,032 × 2,350 × 2,700 mm</td><td>2,597 mm</td><td>28,600 kg</td></tr></tbody></table></div>
<h2>Heavy goods fill up on weight</h2>
<p>Look at the last column again. A 40 ft container has twice the room but carries almost the same weight as a 20 ft one. Jars of pickle or bottles of juice hit the weight limit with the box half empty. At 40 kg a carton you stop at 703 cartons in a 20 ft, no matter how much air is left on top. Snacks and tissue go the other way, so they want the high cube.</p>
<h2>Pallets cost space and save time</h2>
<p>On pallets you load fewer cartons, but a forklift can empty the container and boxes get handled less. Some buyers insist on it. Set the loading to pallets and compare the two numbers before you agree on terms.</p>`,
  faqs: [
    ['What’s the difference between FCL and LCL?', 'FCL means you hire the whole container. LCL means you share it and pay for the space you use. If your order fills less than half of a 20 ft, get prices for both.'],
    ['Why is the door height listed separately?', 'The door is about 10 cm lower than the ceiling. A pallet can be short enough for the inside and still not get through the door. We check pallets against the door.'],
    ['Can I change my carton to fit more in?', 'Often, yes. Try 1 cm off one side and watch the count. Because the change repeats across every row, a small trim can add a full extra stack.'],
    ['Is the container’s weight limit the only one?', 'No. Roads have limits too, and they change by country and by truck. Ask your forwarder for the legal weight at both ends, especially for 20 ft containers with liquids.'],
  ],
  sources: [
    { name: 'Hapag-Lloyd: 20 ft standard container', url: 'https://www.hapag-lloyd.com/en/services-information/cargo-fleet/container/20-standard.html' },
    { name: 'Hapag-Lloyd: 40 ft standard container', url: 'https://www.hapag-lloyd.com/en/services-information/cargo-fleet/container/40-standard.html' },
    { name: 'Hapag-Lloyd: 40 ft high cube container', url: 'https://www.hapag-lloyd.com/en/services-information/cargo-fleet/container/40-standard-high-cube.html' },
  ],
  checked: '29 December 2026',
  disclaimer: 'Sizes are from Hapag-Lloyd and differ slightly between lines and container ages. Road weight limits in your country can be lower than the container’s own limit. Loaders rarely match a perfect plan, so leave some slack.',
  related: ['carton-and-pallet-calculator', 'dimensional-weight-calculator', 'recipe-cost-calculator', 'best-before-date-calculator'],
  cta: ['Exporting your brand', 'We design export packs with the right languages, codes and carton marks for the country they’re landing in.'],
};
