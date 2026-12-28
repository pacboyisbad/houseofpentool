import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const na = v.base === 'na', proc = o => na ? o * { 1: 3.5, 30: 2.4, 60: 1.9 }[v.pay] / 100 + .3 : v.pay === '1' ? (o + v.shipchg) * .03 : 0;
  const order = (o, kind) => { const com = kind === 'direct' ? 0 : o * (kind === 'first' && !na ? .25 : .15), nw = kind === 'first' && na ? 10 : 0, p = proc(o), cogs = o * v.cogs / 100, fee = com + nw + p; return { com, nw, p, fee, keep: o - fee, profit: o - fee - cogs - v.ship }; };
  const O = v.order, f = order(O, 'first'), r = order(O, 're'), d = order(O, 'direct'), n = v.re, life = f.profit + n * r.profit, sold = O * (n + 1), fees = f.fee + n * r.fee, lifeD = (n + 1) * d.profit;
  const pc = x => O ? x / O * 100 : 0, fewest = na ? (() => { const k = 1 - .15 - { 1: 3.5, 30: 2.4, 60: 1.9 }[v.pay] / 100 - v.cogs / 100; return k > 0 ? (10.3 + v.ship) / k : 0; })() : 0;
  return {
    headline: [{ label: 'Profit on the first order', value: h.money(f.profit), bad: f.profit < 0 }, { label: 'Profit on each reorder', value: h.money(r.profit), bad: r.profit < 0 }],
    stats: [{ label: 'Faire takes, first order', value: h.pct(pc(f.fee)) }, { label: 'Faire takes, reorder', value: h.pct(pc(r.fee)) }, { label: `Profit per shop after ${h.num(n)} reorders`, value: h.money(life) }, { label: 'Same shop on Faire Direct', value: h.money(lifeD) }],
    verdict: r.profit < 0 ? { tone: 'bad', text: 'Even reorders lose money. Your wholesale price is too low for a 15% commission.' } : f.profit < 0 ? { tone: 'mid', text: 'You pay to win the shop and only earn if it comes back. Raise your opening order minimum.' } : na && O < 150 && f.nw / O > .07 ? { tone: 'mid', text: `The $10 new customer fee is ${h.pct(10 / O * 100)} of this order. A higher opening minimum shrinks it.` } : { text: `First orders pay for themselves. Shops you already know should come through Faire Direct, which is worth ${h.money(lifeD - life)} more per shop.` },
    bars: { title: 'Where a first order goes', items: [{ label: 'Commission', value: f.com }, { label: 'New customer fee', value: f.nw }, { label: 'Payment processing', value: f.p }, { label: 'Making it', value: O * v.cogs / 100 }, { label: 'Shipping you cover', value: v.ship }, { label: 'You', value: Math.max(0, f.profit), keep: true }] },
    html: `<div class="card"><h2>Three kinds of order</h2><table class="rows"><thead><tr><th></th><th style="text-align:right">First</th><th style="text-align:right">Reorder</th><th style="text-align:right">Direct</th></tr></thead><tbody>${[['Order value', x => O], ['Commission', x => -x.com], ['New shop fee', x => -x.nw], ['Payment fee', x => -x.p], ['Making it', () => -O * v.cogs / 100], ['Shipping', () => -v.ship], ['Profit', x => x.profit]].map((k, i) => `<tr${i === 6 ? ' class="t"' : ''}><td>${k[0]}</td><td style="text-align:right">${h.money(k[1](f))}</td><td style="text-align:right">${h.money(k[1](r))}</td><td>${h.money(k[1](d))}</td></tr>`).join('')}</tbody></table><p class="note">Blended over ${h.num(n + 1)} orders, Faire keeps ${h.pct(sold ? fees / sold * 100 : 0)} of what the shop spends.${fewest ? ` Your first order breaks even at ${h.money(fewest)}.` : ''}</p></div>`,
  };
}
const inputs = [
  { legend: 'Your wholesale orders', fields: [
    { id: 'base', label: 'Where your brand is based', type: 'select', value: 'na', options: [['na', 'United States or Canada'], ['out', 'Outside North America']] },
    { id: 'order', label: 'Order value at wholesale ($)', type: 'number', value: 220, min: 1 },
    { id: 're', label: 'Reorders you expect per shop', type: 'number', value: 3, min: 0, step: 1 },
    { id: 'cogs', label: 'Cost to make it (% of wholesale)', type: 'number', value: 45, min: 0, max: 100 },
    { id: 'ship', label: 'Shipping you cover per order ($)', help: 'Free shipping offers and packing', type: 'number', value: 12, min: 0 },
  ] },
  { legend: 'How you get paid', fields: [
    { id: 'pay', label: 'Payout speed', type: 'select', value: '30', options: [['1', 'Next day'], ['30', '30 days'], ['60', '60 days (North America only)']] },
    { id: 'shipchg', label: 'Shipping billed to the shop ($)', type: 'number', value: 0, min: 0, show: v => v.base === 'out' },
  ] },
];
const at = o => compute(defaults(inputs, o), US);
export default {
  slug: 'faire-wholesale-calculator', short: 'Faire wholesale calculator', card: 'What Faire takes on a first order, a reorder and a Faire Direct order.',
  group: 'market', region: ['us'], currency: 'USD', locale: 'en-US',
  title: 'Faire Fee Calculator: First Order, Reorder, Direct',
  desc: 'Work out Faire commission, the $10 new customer fee and payment processing on first orders, reorders and Faire Direct, plus your profit per shop over time.',
  h1: ['Faire wholesale', 'fee calculator.'],
  intro: 'Faire’s 15% isn’t the whole story. Type a typical order to see what a new shop costs you, what a reorder earns, and how big a first order needs to be.',
  style: '.out .rows td+td,.out .rows th+th{padding-left:12px}@media(max-width:600px){.out .rows{font-size:13.5px}.out .rows td+td,.out .rows th+th{padding-left:6px}}',
  inputs, compute,
  tests: [
    { in: { order: 100, cogs: 0, ship: 0, re: 0 }, has: ['"$72.30"', '"$82.30"', '27.7%'] }, // 100 - 15 - 10 - 2.40 - 0.30
    { in: { order: 200, cogs: 50, ship: 0, pay: '1', re: 1 }, has: ['"$52.70"', '"$62.70"'] }, // 200-30-10-7.30-100
    { in: { base: 'out', order: 100, cogs: 0, ship: 0 }, has: ['"$75.00"', '"$85.00"'] },
  ],
  learn: `<h2>What Faire charges in 2026</h2>
<p>Orders from shops Faire introduces cost 15% of the order. A brand in the US or Canada also pays a one-time $10 on each new shop’s first order. Brands elsewhere are reported to pay 25% on that first order instead. Payment processing sits on top, and the faster you want your money, the more it costs.</p>
${table('Share Faire keeps, 30-day payout, US brand', ['Order value', 'First order', 'Reorder', 'Faire Direct'], [100, 150, 250, 500].map(o => { const r = at({ order: o, cogs: 0, ship: 0 }); const d = +r.stats[3].value.replace(/[^\d.]/g, '') / 4; return [US.money(o), r.stats[0].value, r.stats[1].value, US.pct((o - d) / o * 100)]; }))}
<h2>Set your opening minimum with this</h2>
<p>The $10 fee is fixed, so it hurts small orders most. On a $100 opener it’s a tenth of the order. On $250 it’s 4%. With the starting numbers above, a first order breaks even at ${at({}).html.match(/breaks even at (\$\d+\.\d\d)/)[1]}. Put your real costs in and use that as your floor for new shops, with some room above it.</p>
<h2>Bring your own shops through Faire Direct</h2>
<p>If a shop’s first order comes through your Faire Direct link, commission is 0% and you only pay processing. Put that link in your email footer, on your trade show card and inside every carton you ship.</p>`,
  faqs: [
    ['A shop I already sold to ordered through the marketplace. Can I get the 15% back?', 'You can ask Faire to move that shop to 0%. You’ll need something that shows the earlier relationship, such as an invoice or email thread, and Faire decides.'],
    ['Is next-day payout worth it?', 'It costs 1.1% more than waiting 30 days. On a $220 order that’s $2.42 to get paid about a month sooner. If you’re borrowing on a credit card to buy stock, that’s cheap money. If you aren’t, wait.'],
    ['Should I raise wholesale prices to cover Faire?', 'Shops compare your wholesale price with your own website’s retail price. If you push wholesale up, retail has to move too, or the shop can’t make its usual margin. Fixing the order minimum is normally easier.'],
  ],
  sources: [
    { name: 'Faire Help Center: fees for North American brands', url: 'https://www.faire.com/support/articles/360015893392' },
    { name: 'YCL CPA: Faire brand guide, including fees outside North America', url: 'https://yclcpa.com/en/faire' },
    { name: 'Retailpresso: Faire commission change requests', url: 'https://retailpresso.com/blog/faire-seller-fees' },
  ], checked: DAY,
  disclaimer: 'The figures for brands outside North America come from an accountant’s guide, not from Faire’s own page. Check your brand portal.',
  related: ['cpg-velocity-calculator', 'cpg-trade-spend-calculator', 'etsy-fee-calculator', 'barcode-generator'],
  cta: ['Shop owners buy with their eyes first', 'We design packs and shelf displays that make a small shop want to stock you, and restock you.'],
};
