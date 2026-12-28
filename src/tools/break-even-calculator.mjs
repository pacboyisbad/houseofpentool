import { inject, cash, curField, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const $ = (x, d) => cash(x, v.cur, d), net = v.price / (1 + v.tax / 100) * (1 - v.trade / 100), vc = v.make + v.pack + v.ship, m = net - vc, need = m > 0 ? Math.ceil((v.fixed + v.goal) / m - 1e-9) : null, be = m > 0 ? Math.ceil(v.fixed / m - 1e-9) : null, now = v.sold * m - v.fixed;
  const sim = (p, k) => { const q = p / (1 + v.tax / 100) * (1 - v.trade / 100) - vc - k; return q > 0 ? h.num(Math.ceil(v.fixed / q - 1e-9)) : 'Never'; };
  const safe = be != null && v.sold ? (v.sold - be) / v.sold * 100 : 0;
  return {
    headline: [{ label: 'Break-even each month', value: be == null ? 'Never' : `${h.num(be)} packs`, bad: be == null }, { label: 'Profit at your sales now', value: $(now), bad: now < 0 }],
    stats: [{ label: 'You’re paid per pack', value: $(net, 2) }, { label: 'Left after its own costs', value: $(m, 2) }, { label: 'Sales needed at shelf price', value: be == null ? '–' : $(be * v.price) }].concat(v.goal > 0 && need != null ? [{ label: `Packs for ${$(v.goal)} profit`, value: h.num(need) }] : []),
    verdict: m <= 0 ? { tone: 'bad', text: 'Each pack costs you more than it brings in. Selling more makes it worse. Fix the price or the cost first.' } : now < 0 ? { tone: 'mid', text: `You’re ${h.num(be - v.sold)} packs a month short. Check the table below for the quickest way to close the gap.` } : { text: `You’re past break-even. Sales could drop ${h.num(Math.max(0, safe))}% before you start losing money.` },
    html: `<div class="card"><h2>What moves the line</h2><div class="scroll"><table class="lt" style="margin-bottom:0"><thead><tr><th>If you…</th><th>Break-even</th></tr></thead><tbody>${[['Raise the shelf price by 5%', sim(v.price * 1.05, 0)], ['Give a 10% discount', sim(v.price * 0.9, 0)], ['Save 20% on packaging', sim(v.price, -v.pack * 0.2)], ['Pay 10% more for ingredients', sim(v.price, v.make * 0.1)]].map(r => `<tr><th>${r[0]}</th><td>${r[1]}${r[1] === 'Never' ? '' : ' packs'}</td></tr>`).join('')}</tbody></table></div></div>`,
  };
}

export default {
  slug: 'break-even-calculator', short: 'Break-even calculator for product brands', card: 'How many packs you must sell each month to cover rent, wages and the rest.',
  group: 'price', region: ['any'], currency: 'INR', locale: 'en-IN',
  title: 'Break-Even Calculator for a Packaged Product Brand',
  desc: 'See how many packs a month cover your fixed costs after tax, trade margin, packaging and shipping, and how a price rise or a discount moves the number.',
  h1: ['Break-even', 'calculator.'],
  intro: 'Rent and wages don’t care how many packs you sold. This shows the number of packs that covers them, and what a discount does to it.',
  style: colCss,
  inputs: [
    { legend: 'One pack', fields: [
      curField('INR'),
      { id: 'price', label: 'Shelf price', help: 'Tax included', type: 'number', value: 200, min: 0 },
      { id: 'tax', label: 'Tax in that price (%)', type: 'number', value: 5, min: 0, max: 50 },
      { id: 'trade', label: 'Shop, distributor or platform takes (%)', type: 'number', value: 30, min: 0, max: 95 },
      { id: 'make', label: 'Ingredients and making', type: 'number', value: 55, min: 0 },
      { id: 'pack', label: 'Packaging', type: 'number', value: 10, min: 0 },
      { id: 'ship', label: 'Delivery and adverts per pack', type: 'number', value: 18, min: 0 },
    ] },
    { legend: 'Every month', fields: [
      { id: 'fixed', label: 'Fixed costs', help: 'Rent, wages, software, loan payments', type: 'number', value: 90000, min: 0 },
      { id: 'sold', label: 'Packs you sell now', type: 'number', value: 1500, min: 0 },
      { id: 'goal', label: 'Profit you’d like', type: 'number', value: 50000, min: 0 },
    ] },
  ],
  compute: inject(compute, cash),
  tests: [
    { in: {}, has: ['1,789 packs', '−₹14,500', '₹50.33', '₹133.33', '2,782', '1,579', '2,433'] }, // 200/1.05×.7 = 133.33 − 83 = 50.33; 90000/50.33 = 1788.1, so 1,789
    { in: { price: 100 }, has: ['Never'] },
  ],
  learn: `<h2>How to find break-even for a packaged product</h2>
<p>Start with what you’re actually paid. A ₹200 pack has 5% tax inside it, so ₹190.48 is left. The shop and distributor keep 30%, and ₹133.33 reaches you. Ingredients, packaging, delivery and adverts take ₹83 of that. You keep ₹50.33 a pack.</p>
<p>Now divide your monthly fixed costs by that figure. ₹90,000 ÷ ₹50.33 is just over 1,788, so you need 1,789 packs a month. At 1,500 packs you’re losing ₹14,500, even though every single pack “makes money”.</p>
<h2>Why a small discount hurts so much</h2>
<p>A 10% discount sounds gentle. But your costs don’t get 10% cheaper with it. In the example, what you keep falls from ₹50.33 to ₹37 a pack, and break-even jumps from 1,789 to 2,433. You’d have to sell 36% more packs to end up in the same place.</p>
<p>It works the other way too. Raise the price by 5% and you need only 1,579 packs. That’s why a pack that looks worth ₹210 is one of the cheapest fixes there is.</p>
<h2>Which costs go where</h2>
<ul><li><strong>Per pack:</strong> anything that doubles when sales double. Ingredients, pouches, courier, payment fees, adverts that bring the order.</li><li><strong>Fixed:</strong> anything you pay in a month with zero sales. Rent, salaries, software, loan payments, your own wage.</li></ul>
<p>Some costs sit in between, such as a part-time packer. Put them under fixed until you hire a second one.</p>`,
  faqs: [
    ['I sell several products. Which one do I use?', 'Use an average. Add up last month’s sales value, making cost and packs across everything, then divide each by the number of packs. If one product is very different from the rest, run it on its own as well.'],
    ['What if my break-even is more than I can produce?', 'Then the business doesn’t work at this price, however good the marketing is. Look at price, trade margin and pack cost before you look at volume.'],
    ['Should I include money I’ve already spent on the launch?', 'Not here. This covers running month to month. Use the product launch budget calculator to see how long the start-up money takes to come back.'],
  ],
  sources: [], checked: '29 December 2026',
  related: ['roas-break-even-calculator', 'margin-chain-calculator', 'recipe-cost-calculator', 'product-launch-budget-calculator'],
  cta: ['A better pack can hold a better price', 'We design packaging that earns its shelf price, so you don’t have to discount your way to sales.'],
};
