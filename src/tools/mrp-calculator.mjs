import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'mrp-calculator', short: 'MRP calculator for FMCG',
  card: 'Start from what a pack costs you and build up to a printable MRP, GST and trade margins included.',
  group: 'price', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'sun',
  title: 'MRP Calculator: Cost to MRP with GST and Trade Margins',
  desc: 'Build your MRP from cost: add your margin, super stockist, distributor and retailer margins, then GST at the current rate. Rounds to a price you can print.',
  h1: ['MRP', 'calculator.'],
  intro: 'Enter what one pack costs you and what everyone in the chain wants. You’ll get the MRP to print and the price each person pays on the way.',
  inputs: [
    { legend: 'Your pack', fields: [
      n('cost', 'Total cost per pack (₹)', 42, { help: 'Product, packaging, labour, factory overhead' }), n('own', 'Margin you want (% of your price)', 35, { max: 90 }), n('sch', 'Schemes and offers (% of your price)', 5, { max: 80, help: 'Free packs, seasonal discounts' }), n('frt', 'Freight you pay per pack (₹)', 2),
    ] },
    { legend: 'Trade margins (% of their selling price)', fields: [
      n('ss', 'Super stockist or C&F (%)', 4, { max: 60, help: '0 if you don’t use one' }), n('ds', 'Distributor (%)', 8, { max: 60 }), n('rt', 'Retailer (%)', 20, { max: 80 }),
    ] },
    { legend: 'Tax and rounding', fields: [
      s('gst', 'GST rate now', 5, [[0, '0%: UHT milk, packed paneer, roti'], [5, '5%: snacks, sweets, sauces, juice, soap, shampoo'], [18, '18%: standard rate'], [40, '40%: aerated and caffeinated drinks']], { numeric: true }),
      s('old', 'Rate before 22 September 2025', 12, [[0, '0%'], [5, '5%'], [12, '12%: namkeen, sauces, juice'], [18, '18%: biscuits, chocolate, soap'], [28, '28%: aerated drinks']], { numeric: true }),
      s('rnd', 'Round the MRP up to', 5, [[1, 'The next ₹1'], [5, 'The next ₹5'], [10, 'The next ₹10'], [9, 'A price ending in 9']], { numeric: true }),
    ] },
  ],
  compute(v, h) {
    const m = x => h.money(x, 'INR', 2), g = 1 + v.gst / 100, room = 1 - (v.own + v.sch) / 100;
    if (room <= 0.01) return { verdict: { tone: 'bad', text: 'Your margin and schemes add up to the whole price. Bring one of them down.' } };
    const chain = (1 - v.ss / 100) * (1 - v.ds / 100) * (1 - v.rt / 100), base = v.cost + v.frt, sell = base / room, shelf = sell / chain, exact = shelf * g;
    const up = x => Math.ceil(+x.toFixed(6)), mrp = v.rnd === 9 ? up((exact + 1) / 10) * 10 - 1 : up(exact / v.rnd) * v.rnd, M = Math.max(0, mrp);
    // walk back down from the printed MRP
    const net = M / g, pr = net * (1 - v.rt / 100), pd = pr * (1 - v.ds / 100), ps = pd * (1 - v.ss / 100), profit = ps * (1 - v.sch / 100) - base, mar = ps ? profit / ps * 100 : 0;
    const same = net * (1 + v.old / 100);
    return {
      raw: { exact, M, profit, mult: v.cost ? M / v.cost : 0 },
      headline: [{ label: 'Print this MRP', value: h.money(M, 'INR', 0) }, { label: 'You keep per pack', value: m(profit), bad: profit < 0 }],
      stats: [{ label: 'Before rounding', value: m(exact) }, { label: 'Your price to the trade', value: m(ps) }, { label: 'Your margin after rounding', value: h.pct(mar) }, { label: 'MRP is this many times cost', value: (v.cost ? h.num(M / v.cost, 1) : '0') + '×' }, { label: 'GST inside the MRP', value: m(M - net) }, { label: 'Same pack at the old GST', value: m(same) }],
      verdict: v.cost && M / v.cost < 2 ? { tone: 'mid', text: 'The MRP is under twice your cost. That’s thin once you pay for sampling, sales staff and expiry.' } : { text: 'Rounding adds ' + m(profit - (sell * room - base) - sell * v.own / 100) + ' per pack for you. The shop buys at ' + m(pr * g) + ' with GST and sells at ' + h.money(M, 'INR', 0) + '.' },
      bars: { title: 'What the MRP is made of', items: [{ label: 'GST', value: M - net }, { label: 'Retailer', value: net - pr }, { label: 'Distributor', value: pr - pd }, { label: 'Super stockist', value: pd - ps }, { label: 'Schemes', value: ps * v.sch / 100 }, { label: 'Your cost and freight', value: base }, { label: 'You', value: Math.max(0, profit), keep: true }] },
      html: '<div class="card"><h2>Price list for your trade</h2><div class="scroll"><table class="rows"><tbody><tr class="t"><td></td><td>Before GST</td><td>With GST</td></tr>' + [['You sell at', ps], ['Super stockist sells at', pd], ['Distributor sells at', pr], ['Shopper pays (MRP)', net]].map((r, i) => '<tr' + (i === 3 ? ' class="t"' : '') + '><td>' + r[0] + '</td><td>' + m(r[1]) + '</td><td style="text-align:right">' + m(r[1] * g) + '</td></tr>').join('') + '</tbody></table></div></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹110', '₹108.98', '₹26.32'] },
    { in: { cost: 60, own: 40, sch: 0, frt: 0, ss: 0, ds: 0, rt: 20, gst: 0, rnd: 9 }, has: ['₹129', '₹125.00'] }, // 60/.6=100/.8=125 → 129
  ],
  faqs: [
    ['Can a shop charge GST on top of MRP?', 'No. MRP already includes all taxes, and nobody may sell a packed product above it. Shops can sell below it.'],
    ['Did MRPs have to change after the GST cut?', 'The new rates started on 22 September 2025. If your pack moved from 12% to 5%, the same trade price now needs a lower MRP. The “old GST” box shows the gap. On a ₹110 pack it’s about ₹7.'],
    ['Why add the super stockist’s cut to MRP if big cities don’t use one?', 'You print one MRP for the whole country. If your price only works where you sell direct, the first small-town order loses money. Build the longest chain into the MRP and keep the extra where the chain is short.'],
    ['Should I launch at a round price like ₹10 or ₹20?', 'For small snack packs, yes, since coins and habit decide the sale. Then the sum runs the other way: fix the MRP and change the grams. Use the margin calculator linked below to see what cost a ₹10 pack can carry.'],
  ],
  sources: [
    { name: 'Press Information Bureau: food items moved to nil and 5% GST', url: 'https://pib.gov.in/FactsheetDetails.aspx?Id=149290' },
    { name: 'GST Council FAQ: 22 September 2025 start, soap, shampoo, toothpaste at 5%', url: 'https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf' },
    { name: 'Business Standard: aerated and caffeinated drinks at 40%', url: 'https://www.business-standard.com/economy/news/new-gst-rate-cut-what-gets-cheaper-expensive-5-18-percent-125092200215_1.html' },
    { name: 'FMCG Math: typical distributor, retailer and super stockist margins', url: 'https://fmcgmath.in/blog/distributor-margins-india' },
  ], checked: CHECKED,
  disclaimer: 'The GST box lists common examples, not every product. Confirm the HSN code and rate with your accountant. Trade margins here are starting points; published ranges are 8% to 12% for distributors and 15% to 22% for retailers.',
  related: ['margin-chain-calculator', 'unit-sale-price-calculator', 'fmcg-scheme-calculator', 'modern-trade-margin-calculator'],
  cta: ['The pack has to earn that MRP', 'If your MRP is ₹10 above the pack beside it, the design has to explain why. That’s our job.'],
};
const r = sim(t);
t.learn = `<h2>How to calculate MRP from cost</h2>
<p>Work outwards from your factory. Divide by what’s left after each margin, then add GST at the end.</p>
<ol><li>₹42 to make plus ₹2 freight is ₹44. You want 35% margin and 5% for schemes, so divide by 0.60. You sell at ₹73.33.</li><li>Super stockist at 4%: ₹73.33 ÷ 0.96 = ₹76.39.</li><li>Distributor at 8%: ₹76.39 ÷ 0.92 = ₹83.03.</li><li>Retailer at 20%: ₹83.03 ÷ 0.80 = ₹103.79.</li><li>Add 5% GST and you’re at ₹108.98. Print ₹110.</li></ol>
<p>The common mistake is adding 20% to the distributor’s price instead of dividing by 0.80. That gives the shop a 16.7% margin, and the shopkeeper will notice before you do.</p>
<h2>What GST does to the same pack</h2>
${table(['GST rate', 'Exact MRP', 'Printed MRP'], [0, 5, 18, 40].map(g => { const x = r({ gst: g }); return [g + '%', r.h.money(x.raw.exact, 'INR', 2), r.h.money(x.raw.M, 'INR', 0)]; }))}
<p>Your cost and everyone’s margin stay the same in all four rows. Since September 2025 most packaged food, soap and shampoo sit at 5%. Aerated and caffeinated drinks went up to 40%.</p>
<h2>Check the unit price before you print</h2>
<p>Most packs also need a unit sale price next to the MRP, such as ₹0.55 per g. Get it from the <a href="{{root}}tools/unit-sale-price-calculator">unit sale price calculator</a>.</p>`;
export default t;
