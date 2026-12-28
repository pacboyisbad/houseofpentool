export default {
  slug: 'margin-chain-calculator',
  short: 'Distributor and retailer margin calculator',
  card: 'Work back from shelf price to see what each middleman takes and what reaches you.',
  group: 'price', region: ['any', 'in'],
  title: 'Distributor & Retailer Margin Calculator for FMCG',
  desc: 'Work out retailer, distributor and super stockist margins from your MRP or shelf price. See your ex-factory price, profit per unit and true margin.',
  h1: ['Distributor and retailer', 'margin calculator.'],
  intro: 'Type your shelf price and the margin each trade partner wants. You’ll see what each one pays, and what’s left for you after making the product.',
  currency: 'INR', locale: 'en-IN', color: 'sun',
  inputs: [
    { legend: 'Your product', fields: [
      { id: 'mrp', label: 'Shelf price (₹)', help: 'What the shopper pays, tax included', type: 'number', value: 100, min: 0 },
      { id: 'tax', label: 'GST or VAT in that price (%)', type: 'number', value: 5, min: 0, max: 50 },
      { id: 'cost', label: 'Cost to make one unit (₹)', help: 'Ingredients, pack, labour', type: 'number', value: 38, min: 0 },
    ] },
    { legend: 'Who takes a cut', fields: [
      { id: 'ret', label: 'Retailer margin (%)', type: 'number', value: 20, min: 0, max: 90 },
      { id: 'dist', label: 'Distributor margin (%)', type: 'number', value: 8, min: 0, max: 90 },
      { id: 'ss', label: 'Super stockist margin (%)', help: 'Use 0 if you don’t have one', type: 'number', value: 4, min: 0, max: 90 },
      { id: 'basis', label: 'Margins are worked out on', type: 'select', value: 'markdown', options: [['markdown', 'Their selling price (margin)'], ['markup', 'Their buying price (mark-up)']] },
    ] },
  ],
  compute(v, h) {
    const cut = (p, m) => v.basis === 'markup' ? p / (1 + m / 100) : p * (1 - m / 100);
    const net = v.mrp / (1 + v.tax / 100), a = cut(net, v.ret), b = cut(a, v.dist), c = cut(b, v.ss), profit = c - v.cost;
    const m = c ? profit / c * 100 : 0;
    return {
      headline: [{ label: 'You sell it at', value: h.money(c, 'INR', 2) }, { label: 'Your profit per unit', value: h.money(profit, 'INR', 2), bad: profit < 0 }],
      stats: [{ label: 'Your margin', value: h.pct(m) }, { label: 'Retailer buys at (before tax)', value: h.money(a, 'INR', 2) }, { label: 'Trade keeps', value: h.pct(net ? (net - c) / net * 100 : 0) }],
      verdict: profit < 0 ? { tone: 'bad', text: 'You lose money on every unit. Raise the price, cut a layer, or make it for less.' } : m < 25 ? { tone: 'mid', text: 'There’s profit here, but little room for schemes, samples or returns.' } : { text: 'Enough room to fund schemes and still make money.' },
      bars: { title: 'Who gets what from the shelf price', items: [{ label: 'Tax', value: v.mrp - net }, { label: 'Retailer', value: net - a }, { label: 'Distributor', value: a - b }, { label: 'Super stockist', value: b - c }, { label: 'Making it', value: Math.min(v.cost, c) }, { label: 'You', value: Math.max(profit, 0), keep: true }] },
      rows: [['Shelf price', h.money(v.mrp, 'INR', 2)], ['Less tax', h.money(-(v.mrp - net), 'INR', 2)], ['Retailer pays', h.money(a, 'INR', 2)], ['Distributor pays', h.money(b, 'INR', 2)], ['You’re paid', h.money(c, 'INR', 2)], ['Cost to make', h.money(-v.cost, 'INR', 2)], ['Profit per unit', h.money(profit, 'INR', 2), 1]],
    };
  },
  // each test: inputs that differ from the defaults, then text that must appear in the result
  tests: [
    { in: {}, has: ['₹67.29', '₹29.29'] }, // 100/1.05=95.24 ×.8 ×.92 ×.96
    { in: { tax: 0, ret: 25, dist: 0, ss: 0, basis: 'markup' }, has: ['₹80.00'] },
  ],
  learn: `<h2>Margin and mark-up aren’t the same number</h2>
<p>A shopkeeper who buys at ₹80 and sells at ₹100 has a 20% margin, because ₹20 is a fifth of ₹100. On the ₹80 he paid, the same ₹20 is a 25% mark-up. Ask which one your distributor means before you agree. On a ₹100 pack the mix-up costs you about ₹3 a unit, every unit, for as long as the deal lasts.</p>
<h2>How the chain works backwards</h2>
<ol><li>Take the tax out of the shelf price.</li><li>Take off the retailer’s margin. That’s what the distributor charges the shop.</li><li>Take off the distributor’s margin, then the super stockist’s if you use one.</li><li>What’s left is your selling price. Subtract your making cost and you have your profit.</li></ol>`,
  faqs: [['Should I give the same margin to every retailer?', 'Most small shops in one area talk to each other, so different rates cause trouble. Keep one base margin and use short schemes, such as free units on a case, when you want to push harder.'], ['What if a supermarket asks for listing fees too?', 'Treat listing fees, promoter costs and returns as extra cost per unit. Divide the yearly total by the units you honestly expect to sell there, then add it to your making cost above.']],
  sources: [], checked: '29 December 2026',
  related: ['blinkit-profit-calculator', 'quick-commerce-fee-comparison'],
  cta: ['Shops give space to packs that sell', 'We design packaging for food, drink and home brands that has to earn its place on a crowded shelf.'],
};
