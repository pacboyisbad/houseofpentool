import { inject, cash, curField, drawCss } from './_print-helpers.mjs';

function compute(v, h) {
  const $ = (x, d) => cash(x, v.cur, d), n = Math.max(1, Math.round(v.n)), D = q => v.ds + v.du * q, O = q => v.os + v.ou * q, gap = v.du - v.ou, set = v.os - v.ds, be = gap > 0 ? Math.max(0, set / gap) : null, beq = be == null ? null : Math.ceil(be - 1e-9);
  const d = D(v.q), o = O(v.q), win = d <= o ? 'Digital' : 'Offset', save = Math.abs(d - o) * n, sell = v.q * v.sell / 100 || 0, max = Math.max(be ? beq * 2 : 0, v.q * 1.3, 100), top = Math.max(D(max), O(max), 1);
  const X = q => 62 + q / max * 510, Y = c => 268 - c / top * 235, f = x => x.toFixed(1), r = q => q >= 1e6 ? h.num(q / 1e6, 1) + 'm' : q >= 1e4 ? h.num(q / 1e3) + 'k' : h.num(q);
  const mark = (q, l, y) => `<path d="M${f(X(q))} 28V268" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/><text x="${f(Math.min(510, Math.max(100, X(q))))}" y="${y}" text-anchor="middle">${l}</text>`;
  const yd = Y(D(max)), yo = Y(O(max)), lift = Math.abs(yd - yo) < 18 ? 9 - Math.abs(yd - yo) / 2 : 0, s = yd < yo ? -1 : 1;
  const svg = `<svg viewBox="0 0 640 300" role="img" aria-label="Cost of digital and offset as quantity grows" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="13" font-weight="700" fill="#0f172a"><path d="M62 28V268H572" fill="none" stroke="#000" stroke-width="2"/>${[0.5, 1].map(k => `<path d="M62 ${f(Y(top * k))}H572" stroke="#e2e8f0"/><text x="56" y="${f(Y(top * k) + 4)}" text-anchor="end">${r(top * k)}</text><text x="${f(X(max * k))}" y="288" text-anchor="middle">${r(max * k)}</text>`).join('')}<text x="62" y="288">0 packs per design</text>${be && beq < max ? mark(be, 'Same cost', 20) : ''}<path d="M${X(0)} ${f(Y(D(0)))}L${f(X(max))} ${f(yd)}" stroke="#d61f8d" stroke-width="4" fill="none"/><path d="M${X(0)} ${f(Y(O(0)))}L${f(X(max))} ${f(yo)}" stroke="#0369a1" stroke-width="4" fill="none"/><circle cx="${f(X(v.q))}" cy="${f(Y(Math.min(d, o)))}" r="7" fill="#bef264" stroke="#000" stroke-width="3"/><text x="579" y="${f(yd + 4 + s * lift)}" fill="#a3125f">Digital</text><text x="579" y="${f(yo + 4 - s * lift)}" fill="#0369a1">Offset</text></svg>`;
  const verdict = !v.q ? { tone: 'mid', text: 'Type how many packs you need per design.' } : be == null ? { text: v.ds + v.os && d <= o ? 'Digital is cheaper per pack here as well, so it wins at every quantity.' : 'These prices never cross. Check that you typed each one in the right box.' }
    : win === 'Digital' ? { text: `Print digital. You’re ${h.num(Math.max(0, beq - v.q))} packs short of the point where offset pays off.` }
    : v.sell < 100 && D(sell) < o ? { tone: 'mid', text: `Offset is cheaper on paper. But you expect to use only ${h.num(sell)}, and printing just those digitally would cost ${$(D(sell))} instead of ${$(o)}.` } : { text: `Print offset. You’re ${h.num(v.q - beq)} packs past the point where its setup pays for itself.` };
  return {
    headline: [{ label: 'Offset wins above', value: beq == null ? 'Never' : `${h.num(beq)} packs` }, { label: `${win} saves you`, value: $(save) }],
    stats: [{ label: 'Digital, per pack', value: v.q ? $(d / v.q) : '–' }, { label: 'Offset, per pack', value: v.q ? $(o / v.q) : '–' }, { label: `Digital, ${n} design${n > 1 ? 's' : ''}`, value: $(d * n) }, { label: `Offset, ${n} design${n > 1 ? 's' : ''}`, value: $(o * n) }],
    verdict, html: `<div class="card dg"><h2>Where the lines cross</h2><div>${svg}</div><p class="note" style="margin-top:10px">The green dot is your quantity.</p></div>`,
  };
}

export default {
  slug: 'digital-vs-offset-calculator', short: 'Digital vs offset calculator', card: 'Find the quantity where offset printing gets cheaper than digital for your packs.',
  group: 'price', region: ['any'], currency: 'INR', locale: 'en-IN',
  title: 'Digital vs Offset Printing Cost Calculator: Break-Even',
  desc: 'Compare digital and offset or flexo printing for your packaging. See the break-even quantity, cost per pack, and what unsold leftover packs do to the answer.',
  h1: ['Digital vs offset', 'calculator.'],
  intro: 'Digital has no plates but costs more per pack. Offset is the reverse. Put in your two quotes and see which side of the line you’re on.',
  style: drawCss,
  inputs: [
    { legend: 'Your order', fields: [
      curField('INR'),
      { id: 'q', label: 'Packs per design', type: 'number', value: 4000, min: 0, max: 100000000 },
      { id: 'n', label: 'Number of designs or flavours', help: 'Each one needs its own plates', type: 'number', value: 3, min: 1, max: 500, step: 1 },
      { id: 'sell', label: 'How much you’ll use before the design changes (%)', type: 'number', value: 100, min: 1, max: 100 },
    ] },
    { legend: 'Digital quote', fields: [
      { id: 'ds', label: 'Setup per design', type: 'number', value: 1500, min: 0 },
      { id: 'du', label: 'Price per pack', type: 'number', value: 9, min: 0 },
    ] },
    { legend: 'Offset or flexo quote', fields: [
      { id: 'os', label: 'Plates and setup per design', type: 'number', value: 28000, min: 0 },
      { id: 'ou', label: 'Price per pack', type: 'number', value: 3.5, min: 0 },
    ] },
  ],
  compute: inject(compute, cash),
  tests: [
    { in: {}, has: ['4,819 packs', '₹13,500', '₹9.38', '₹10.50'] }, // 26500/5.5 = 4818.2; (42000−37500)×3
    { in: { q: 10000 }, has: ['Offset saves you', '₹85,500'] }, // (91500−63000)×3
    { in: { q: 6000, sell: 40 }, has: ['use only 2,400', '₹23,100'] }, // 1500+2400×9
  ],
  learn: `<h2>How to find your break-even run</h2>
<p>Take the difference in setup and divide it by the difference in price per pack. In the example, offset costs ₹26,500 more to set up and ₹5.50 less per pack. Divide one by the other and you get 4,819 packs. Below that, digital is cheaper. Above it, offset is.</p>
<p>The count is per design, and that’s where people slip. Three flavours of 4,000 each add up to 12,000 packs, which sounds like an offset job. But each flavour needs its own plates, so what matters is 4,000. Digital wins here by ₹13,500 across the three.</p>
<h2>Leftover packs change the answer</h2>
<p>Suppose you print 6,000 by offset for ₹49,000 because it’s cheaper than digital. Then the recipe changes, and you’ve only used 2,400. Printing just those 2,400 digitally would have cost ₹23,100. For a new product, the money you lose on dead stock is usually bigger than the money you save per pack. Lower the “how much you’ll use” figure and see if offset still makes sense.</p>
<h2>Cost isn’t the only difference</h2>
<ul><li><strong>Colour.</strong> Offset and flexo can run true Pantone inks. Most digital presses mix the closest match.</li><li><strong>Speed.</strong> Digital skips plate making, so it suits a test batch or a festive pack.</li><li><strong>Many versions.</strong> Digital can change the artwork from one pack to the next for almost nothing.</li><li><strong>Finishes.</strong> Foil, embossing and spot varnish need tools of their own either way, so ask for them in both quotes.</li></ul>
<p>The prices filled in above are made-up examples. Use your own quotes for the same size, material and finish.</p>`,
  faqs: [
    ['Does this work for flexo and gravure too?', 'Yes. The sum is the same: setup once, then a price per pack. For gravure the setup figure will be much larger, so the break-even sits much further out.'],
    ['How do I make two quotes comparable?', 'Give both printers the same dieline, board, number of colours, finish and delivery place. Ask them to list setup on its own line. If one quote is a single lump sum, ask for the price at two quantities and work out the split.'],
    ['Can I start digital and move to offset later?', 'That’s a sensible route for a launch. Tell your designer on day one. They can choose colours that print well both ways, so the pack doesn’t change shade when you switch.'],
  ],
  sources: [], checked: '29 December 2026',
  related: ['packaging-cost-per-unit-calculator', 'packaging-design-cost-estimator', 'reorder-point-calculator', 'dieline-generator'],
  cta: ['Not sure which printer to trust', 'We prepare print-ready files for digital, offset, flexo and gravure, and check the proof with you.'],
};
