import { inject, cash, curField, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const $ = (x, d) => cash(x, v.cur, d), fix = v.cols * v.plate + v.die + v.other, keep = 1 - v.waste / 100;
  const at = (q, s) => { const good = Math.max(1, Math.floor(q * keep + 1e-9)), tot = q * v.unit + (s ? fix : 0) + v.freight; return { q, good, tot, per: tot / good }; };
  const a = at(v.qty, 1), b = at(v.qty, 0), share = a.tot ? fix / a.tot * 100 : 0, list = [...new Set([0.25, 0.5, 1, 2, 5].map(k => Math.round(v.qty * k)).filter(q => q > 0))].map(q => at(q, 1)), top = Math.max(...list.map(x => x.per), 0.01);
  const dbl = at(v.qty * 2, 1), drop = a.per ? (1 - dbl.per / a.per) * 100 : 0;
  return {
    headline: [{ label: 'True cost per usable pack', value: $(a.per) }, { label: 'When you reorder', value: $(b.per) }],
    stats: [{ label: 'Printer’s quote per pack', value: $(v.unit) }, { label: 'Total bill', value: $(a.tot) }, { label: 'Usable packs', value: h.num(a.good) }, { label: 'One-time setup', value: $(fix) }],
    verdict: share > 35 ? { tone: 'mid', text: `Setup is ${h.num(share)}% of this bill. Double the quantity and each pack costs ${h.num(drop)}% less, but only if you’ll sell them before the design changes.` } : { text: `Setup is ${h.num(share)}% of this bill, which is healthy. Ordering double would cut the cost per pack by about ${h.num(drop)}%.` },
    bars: { title: 'Where the money goes', items: [{ label: 'Packs you can use', value: a.good * v.unit, keep: true }, { label: 'Wasted packs', value: (v.qty - a.good) * v.unit }, { label: 'Plates or cylinders', value: v.cols * v.plate }, { label: 'Die and other setup', value: v.die + v.other }, { label: 'Freight', value: v.freight }] },
    html: `<div class="card"><h2>Cost per pack as you order more</h2><div class="pq">${list.map(x => `<div><span>${h.num(x.q)}</span><i style="width:${(x.per / top * 100).toFixed(1)}%${x.q === v.qty ? ';background:#bef264' : ''}"></i><b>${$(x.per)}</b></div>`).join('')}</div><p class="note" style="margin-top:12px">The printer’s price per pack is held the same here. Most printers drop it as you order more, so bigger runs will look better still.</p></div>`,
  };
}

export default {
  slug: 'packaging-cost-per-unit-calculator', short: 'Packaging cost per unit calculator', card: 'Add plates, dies, waste and freight to the printer’s quote and see the real cost of one pack.',
  group: 'price', region: ['any'], color: 'lime', currency: 'INR', locale: 'en-IN',
  title: 'Packaging Cost per Unit Calculator with Plates and Waste',
  desc: 'Find the real cost of one pouch, box or label. Spread plates, cylinders, dies, wastage and freight over your order and see the price at bigger runs.',
  h1: ['Packaging cost', 'per unit calculator.'],
  intro: 'The printer says 4.20 a pouch. Then come the plates, the freight and the ones you throw away. Here’s what a pouch costs you in the end.',
  style: colCss + '.pq{display:grid;gap:10px;margin-top:14px}.pq div{display:grid;grid-template-columns:72px minmax(0,1fr) 84px;gap:12px;align-items:center;font-size:15px;font-weight:700}.pq i{height:26px;border:3px solid #000;background:#38bdf8}.pq b{text-align:right;font-variant-numeric:tabular-nums;color:#000}',
  inputs: [
    { legend: 'The quote', fields: [
      curField('INR'),
      { id: 'qty', label: 'Packs you order', type: 'number', value: 10000, min: 1, max: 100000000 },
      { id: 'unit', label: 'Printer’s price per pack', type: 'number', value: 4.2, min: 0 },
    ] },
    { legend: 'One-time setup', fields: [
      { id: 'cols', label: 'Printing colours', help: 'Count white and special inks too', type: 'number', value: 6, min: 0, max: 14 },
      { id: 'plate', label: 'Plate or cylinder, per colour', help: 'Use 0 for digital printing', type: 'number', value: 3500, min: 0 },
      { id: 'die', label: 'Cutting die or mould', type: 'number', value: 0, min: 0 },
      { id: 'other', label: 'Proofs, design changes, other', type: 'number', value: 2000, min: 0 },
    ] },
    { legend: 'Getting it to you', fields: [
      { id: 'waste', label: 'Packs lost in filling and sealing (%)', type: 'number', value: 4, min: 0, max: 60 },
      { id: 'freight', label: 'Freight and handling for the order', type: 'number', value: 4000, min: 0 },
    ] },
  ],
  compute: inject(compute, cash),
  tests: [
    { in: {}, has: ['₹7.19', '₹4.79', '₹69,000', '9,600'] }, // (42000+21000+2000+4000)/9600 = 7.1875; 46000/9600 = 4.79
    { in: { cur: 'USD', qty: 1000, unit: 0.5, cols: 0, other: 0, waste: 0, freight: 100 }, has: ['$0.60'] },
  ],
  learn: `<h2>Why the quoted price isn’t the real price</h2>
<p>Say you order 10,000 pouches at ₹4.20. That’s ₹42,000. Six colours at ₹3,500 a plate add ₹21,000, proofs add ₹2,000 and the truck adds ₹4,000. Now you’re at ₹69,000. Four in a hundred get wasted while filling and sealing, so you end up with 9,600 pouches you can sell. Each one cost ₹7.19, about 70% more than the quote.</p>
<p>The good news comes on the second order. The plates are paid for, so the same pouch drops to ₹4.79.</p>
<h2>Plates, cylinders and digital</h2>
<ul><li><strong>Flexo and offset plates</strong> cost less and suit small and medium runs. Expect to pay again when the artwork changes.</li><li><strong>Gravure cylinders</strong> cost far more per colour, last for very long runs, and only make sense once your volumes are big and the design is settled.</li><li><strong>Digital</strong> has no plates. The price per pack is higher, but short runs can still win. Compare them in our <a href="{{root}}tools/digital-vs-offset-calculator">digital vs offset calculator</a>.</li></ul>
<h2>Three ways a designer can cut this bill</h2>
<ol><li>Drop a colour. In the example, going from six to five saves ₹3,500 straight away.</li><li>Share plates across flavours. Keep the base design the same and change only one colour plate per flavour.</li><li>Print batch, price and date by inkjet later, so a price change doesn’t kill your plates.</li></ol>
<p>The starting numbers above are examples to show how it works. Replace them with your printer’s quote.</p>`,
  faqs: [
    ['How much of my selling price should packaging be?', 'There’s no fixed share, and it’s naturally higher on small packs. Watch it over time instead. If the pack costs more than what’s inside, try a larger size or simplify the finish before you raise the price.'],
    ['Who owns the plates after I’ve paid?', 'Get it in writing. Many printers keep them for you, but you should be able to take them elsewhere or ask for a remake. Cylinders matter most, because they cost the most.'],
    ['Why did my printer deliver fewer or more packs than I ordered?', 'Print runs usually end a little over or under, and quotes often allow for it. Ask what range they work to and whether you pay for the extra.'],
    ['Should I include the design fee?', 'If you want the full launch cost, put it under “other”. If you’re comparing printers, leave it out, since it’s the same with each of them.'],
  ],
  sources: [], checked: '29 December 2026',
  related: ['digital-vs-offset-calculator', 'packaging-design-cost-estimator', 'pack-size-price-calculator', 'recipe-cost-calculator'],
  cta: ['Good design can cost less to print', 'We plan colours, plates and finishes before the artwork starts, so your quote doesn’t come as a shock.'],
};
