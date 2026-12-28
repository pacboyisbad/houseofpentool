import { inject, cash, curField, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const $ = (x, d) => cash(x, v.cur, d), s = Math.max(1, v.skus), once = [['Licences, trademark and lab tests', v.legal], ['Barcode numbers', v.code], [`Pack design for ${h.num(s)} product${s > 1 ? 's' : ''}`, v.design], ['Plates, dies and samples', v.plates * s], ['Photos, website and listings', v.photo]];
  const stock = [['Packaging, minimum order', v.moq * v.pack * s], ['First batch of product', v.units * v.make * s], ['Transport and storage', v.freight]], mkt = [['Launch marketing', v.ads]];
  const sum = a => a.reduce((t, x) => t + x[1], 0), O = sum(once), S = sum(stock), K = sum(mkt), base = O + S + K, buf = base * v.buf / 100, total = base + buf;
  const unit = v.make + v.pack, m = v.price - unit - v.sell, sunk = O + K + buf + v.freight + v.free * unit, be = m > 0 ? Math.ceil(sunk / m - 1e-9) : null, made = v.units * s - v.free, months = be != null && v.month ? be / v.month : null, spare = Math.max(0, v.moq - v.units) * s * v.pack, soldout = made * v.price - made * v.sell;
  return {
    headline: [{ label: 'Money you need to launch', value: $(total) }, { label: 'Packs to sell to get it back', value: be == null ? 'Never' : h.num(be), bad: be == null }],
    stats: [{ label: 'You earn per pack', value: $(m) }, { label: 'Time to get there', value: months == null ? '–' : `${h.num(months, 1)} months` }, { label: 'Cash back if the first batch sells out', value: $(Math.max(0, soldout)) }, { label: 'Packaging left over', value: $(spare) }],
    verdict: m <= 0 ? { tone: 'bad', text: 'You lose money on every pack, so no launch budget will fix this. Raise the price or cut the cost first.' } : be > made ? { tone: 'mid', text: `Your first batch is ${h.num(made)} packs you can sell. You need ${h.num(be)} to break even, so plan the money for a second batch now.` } : { text: `Selling ${h.num(be / made * 100)}% of your first batch pays the launch back. That’s a sound plan.` },
    bars: { title: 'Where the launch money goes', items: [{ label: 'Set up once', value: O }, { label: 'Stock and packaging', value: S, keep: true }, { label: 'Marketing', value: K }, { label: 'Safety money', value: buf }] },
    rowsTitle: 'Your budget', rows: once.concat(stock, mkt).filter(r => r[1] > 0).map(r => [r[0], $(r[1])]).concat([[`Safety money at ${h.num(v.buf, 1)}%`, $(buf)], ['Total', $(total), 1]]),
  };
}

export default {
  slug: 'product-launch-budget-calculator', short: 'Product launch budget calculator', card: 'Add up licences, design, packaging, stock and marketing, and see when you earn it back.',
  group: 'brand', region: ['any'], color: 'rose', currency: 'INR', locale: 'en-IN',
  title: 'Product Launch Budget Calculator for Food and FMCG',
  desc: 'Plan the full cost of launching a packaged product: licences, barcodes, design, packaging minimums, first batch and marketing, plus your break-even in packs.',
  h1: ['Product launch', 'budget calculator.'],
  intro: 'The recipe is the cheap part. Add up everything else before you order packaging, and see how many packs it takes to get your money back.',
  style: colCss,
  inputs: [
    { legend: 'Your range', fields: [
      curField('INR'),
      { id: 'skus', label: 'Products in the launch', help: 'Each flavour and size counts as one', type: 'number', value: 3, min: 1, max: 100, step: 1 },
      { id: 'units', label: 'First batch, packs per product', type: 'number', value: 1000, min: 0 },
      { id: 'moq', label: 'Smallest packaging order, per product', help: 'The printer’s minimum', type: 'number', value: 3000, min: 0 },
    ] },
    { legend: 'Per pack', fields: [
      { id: 'price', label: 'You’re paid', help: 'After tax and the shop’s cut', type: 'number', value: 130, min: 0 },
      { id: 'make', label: 'Making it', help: 'Ingredients and labour', type: 'number', value: 48, min: 0 },
      { id: 'pack', label: 'Packaging', type: 'number', value: 8, min: 0 },
      { id: 'sell', label: 'Delivery and selling cost', type: 'number', value: 14, min: 0 },
    ] },
    { legend: 'Set up once', fields: [
      { id: 'legal', label: 'Licences, trademark, lab tests', type: 'number', value: 45000, min: 0 },
      { id: 'code', label: 'Barcode numbers', type: 'number', value: 50200, min: 0 },
      { id: 'design', label: 'Brand and pack design', type: 'number', value: 120000, min: 0 },
      { id: 'plates', label: 'Plates, dies, samples, per product', type: 'number', value: 15000, min: 0 },
      { id: 'photo', label: 'Photos, website, listings', type: 'number', value: 60000, min: 0 },
    ] },
    { legend: 'Getting it sold', fields: [
      { id: 'freight', label: 'Transport and storage', type: 'number', value: 20000, min: 0 },
      { id: 'ads', label: 'Marketing for the launch', type: 'number', value: 100000, min: 0 },
      { id: 'free', label: 'Packs you’ll give away', help: 'These come out of your first batch', type: 'number', value: 200, min: 0 },
      { id: 'buf', label: 'Safety money (%)', type: 'number', value: 15, min: 0, max: 100 },
      { id: 'month', label: 'Packs you expect to sell a month', type: 'number', value: 900, min: 0 },
    ] },
  ],
  compute: inject(compute, cash),
  tests: [{ in: {}, has: ['₹7,54,630', '9,164', '₹60.00', '₹48,000', '2,800 packs'] } /* 320200 + 236000 + 100000 = 656200, plus 15%; (320200+100000+98430+20000+11200)/60 */, { in: { price: 60 }, has: ['Never', 'lose money'] }],
  learn: `<h2>What does it cost to launch a packaged product?</h2>
<p>More than the first batch, always. In the example, three flavours with 1,000 packs each cost ₹1,44,000 to make. The full bill is ₹7,54,630. Design, plates, barcodes, licences and photos take ₹3,20,200 of that, and you pay it before you’ve sold one pack.</p>
<p>Each pack brings in ₹130 and costs ₹70 to make, pack and deliver, so you keep ₹60. You’d need to sell 9,164 packs to get everything back. At 900 a month that’s a little over ten months. The figures are made up, but the shape is typical: slow, then suddenly fine.</p>
<h2>The packaging minimum is the sneaky one</h2>
<p>You want 1,000 pouches of each flavour. The printer’s minimum is 3,000. So you pay for 6,000 extra pouches, ₹48,000 in the example, and they sit in a room while you find out if the design works. Three ways round it:</p>
<ul><li>Print the first run digitally, even at a higher price per pouch.</li><li>Launch with two flavours instead of three.</li><li>Order one plain pouch in a shared design and put a printed label on it for each flavour.</li></ul>
<h2>Plan for the second batch</h2>
<p>Look at “Cash back if the first batch sells out”. If it’s less than what you spent, and it nearly always is, you’ll need money for batch two before batch one has paid for itself. Shops may also pay you 30 to 60 days late. Brands get stuck here with a product that’s selling well.</p>
<h2>What to cut first, and what not to</h2>
<p>Cut flavours, fancy finishes and office costs. Don’t cut the lab test, the legal check on the label or the time it takes to test the pack with real product inside. Those are the mistakes that cost a full reprint.</p>`,
  faqs: [
    ['How much safety money should I keep?', 'We start at 15%. Go higher if you haven’t got written quotes yet, or if you’re importing packaging, since freight and duty move around.'],
    ['Should I count my own salary?', 'If you’re leaving a job for this, yes. Add your living costs for the months until break-even. It’s the number that decides whether you can hold on.'],
    ['Can I launch for less?', 'Yes. Sell one flavour at a local market in a stock pouch with a good label. You’ll learn what people pay and what they ask, and that makes the bigger budget far safer.'],
    ['Why isn’t advertising a cost per pack here?', 'Launch marketing is money you spend once to get going. Adverts that run all year belong in “Delivery and selling cost”, divided by the packs they sell.'],
  ],
  sources: [], checked: '29 December 2026',
  related: ['gs1-barcode-cost-calculator', 'packaging-design-cost-estimator', 'break-even-calculator', 'recipe-cost-calculator'],
  cta: ['Launching this year', 'We take new brands from name to printed pack, and tell you early where the money will go.'],
};
