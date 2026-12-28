import { inject, cash, curField, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const $ = (x, d) => cash(x, v.cur, d), ex = v.aov / (1 + v.tax / 100), cost = v.cogs + v.ship + ex * v.fee / 100, back = v.ret / 100, kept = ex * (1 - back), m = kept - cost + v.cogs * back * v.resell / 100, be = m > 0 ? ex / m : null, goal = ex * v.goal / 100, tg = m - goal > 0 ? ex / (m - goal) : null, cpa = Math.max(0, m), ltv = m * Math.max(1, v.orders);
  const real = v.roas > 0 ? ex / v.roas : null, prof = real == null ? null : m - real, f = x => x == null ? 'None' : `${h.num(x, 2)}×`, cpc = cpa * v.cvr / 100;
  return {
    headline: [{ label: 'Break-even ROAS', value: be == null ? 'Never' : f(be), bad: be == null }, { label: 'Most you can pay for an order', value: $(cpa) }],
    stats: [{ label: `ROAS for ${h.num(v.goal, 1)}% profit`, value: f(tg) }, { label: 'Left per order before adverts', value: $(m) }, { label: 'Most you can pay per click', value: $(cpc, 2) }, { label: `Most to win a customer, over ${h.num(v.orders, 1)} orders`, value: $(Math.max(0, ltv)) }],
    verdict: m <= 0 ? { tone: 'bad', text: 'You lose money on each order before paying for a single advert. Raise the basket size or the price first.' } : prof == null ? { tone: 'mid', text: 'Type the ROAS your ads report now to see if they make money.' } : prof < 0 ? { tone: 'bad', text: `At ${f(v.roas)} you lose ${$(-prof)} on each order that comes from an ad. ${v.orders > 1 && ltv > real ? 'Repeat orders cover it later, if people do come back.' : 'Fix the ad, the page or the basket before you spend more.'}` } : { text: `At ${f(v.roas)} you keep ${$(prof)} on each order after paying for the ad.` },
    bars: { title: 'Where one order’s money goes', items: [{ label: 'Refunds and returns', value: ex * back }, { label: 'Product and pack', value: Math.max(0, v.cogs - v.cogs * back * v.resell / 100) }, { label: 'Shipping', value: v.ship }, { label: 'Payment and platform fees', value: ex * v.fee / 100 }, { label: 'Left for adverts and profit', value: Math.max(0, m), keep: true }] },
  };
}

export default {
  slug: 'roas-break-even-calculator', short: 'Break-even ROAS calculator', card: 'The ROAS your ads must hit to stop losing money, plus your highest cost per order and per click.',
  group: 'brand', region: ['any'], color: 'rose', currency: 'USD', locale: 'en-GB',
  title: 'Break-Even ROAS Calculator for Product Brands',
  desc: 'Work out the ROAS where your ads stop losing money, counting tax, returns, shipping, packaging and fees. See your top cost per order and cost per click.',
  h1: ['Break-even ROAS', 'calculator.'],
  intro: 'Your ad account says 2.5 and looks happy. Whether that’s good depends on what’s left in each order. Find the number your ads have to beat.',
  style: colCss,
  inputs: [
    { legend: 'An average order', fields: [
      curField('USD'),
      { id: 'aov', label: 'What the customer pays', type: 'number', value: 48, min: 0 },
      { id: 'tax', label: 'VAT or GST inside that (%)', help: 'Use 0 in the US, where sales tax is added on top', type: 'number', value: 0, min: 0, max: 50 },
      { id: 'cogs', label: 'Product and packaging', type: 'number', value: 14, min: 0 },
      { id: 'ship', label: 'Shipping and packing you pay for', type: 'number', value: 7.5, min: 0 },
      { id: 'fee', label: 'Payment and platform fees (%)', type: 'number', value: 3, min: 0, max: 60 },
      { id: 'ret', label: 'Orders refunded (%)', type: 'number', value: 4, min: 0, max: 100 },
      { id: 'resell', label: 'Returned goods you can sell again (%)', help: 'Usually 0 for food and beauty', type: 'number', value: 0, min: 0, max: 100 },
    ] },
    { legend: 'Your ads', fields: [
      { id: 'roas', label: 'ROAS you get now', help: 'Sales from ads divided by ad spend', type: 'number', value: 2, min: 0 },
      { id: 'goal', label: 'Profit you want from each order (%)', type: 'number', value: 10, min: 0, max: 100 },
      { id: 'cvr', label: 'Visitors who buy (%)', type: 'number', value: 2.5, min: 0, max: 100 },
      { id: 'orders', label: 'Orders per customer in a year', type: 'number', value: 1.6, min: 1, max: 100 },
    ] },
  ],
  compute: inject(compute, cash),
  tests: [
    { in: {}, has: ['2.07×', '$23.14', '2.62×', '$0.58', 'you lose $0.86'] }, // 48×.96 − 14 − 7.5 − 1.44 = 23.14; 48/23.14; 48/(23.14−4.8); 23.14×2.5%; 24 − 23.14
    { in: { cogs: 45 }, has: ['Never'] },
  ],
  learn: `<h2>What’s a good ROAS?</h2>
<p>There isn’t one that fits everyone. A brand that keeps 70 cents of each dollar does fine at 1.5. A brand that keeps 25 cents loses money at 3.5. What you need is your own break-even: the order value divided by what’s left after its costs.</p>
<p>Take the $48 order above. Refunds take $1.92 on average, product and pack take $14, shipping takes $7.50 and fees take $1.44. That leaves $23.14. Divide 48 by 23.14 and you get 2.07. At a ROAS of 2, you spend $24 on ads to win that order and lose 86 cents.</p>
<h2>From ROAS to a price per click</h2>
<p>If 2.5% of visitors buy, you need 40 clicks for one order. $23.14 spread over 40 clicks is 58 cents. Bid more than that and you’re paying for the sale yourself. Work it out before you set a budget, not after.</p>
<h2>Three ways to lower the bar</h2>
<ol><li><strong>Bigger baskets.</strong> Shipping one pouch costs nearly the same as shipping two. A bundle raises the order value much faster than its cost.</li><li><strong>Repeat orders.</strong> If a customer comes back, the first order can lose a little. Be strict, though, and use the repeat rate you have, not the one you hope for.</li><li><strong>A better first picture.</strong> The pack is usually the ad. If more people click and buy, each order costs you less with the same spend.</li></ol>`,
  faqs: [
    ['What’s the difference between ROAS and ROI?', 'ROAS is sales divided by ad spend. It ignores your costs. ROI looks at profit. An ad with a ROAS of 2 can still have a negative ROI, and that’s what this page shows.'],
    ['Should I count tax in ROAS?', 'Ad platforms often report sales with VAT or GST included, which flatters the number. We take the tax out, so compare like with like. If your dashboard includes tax, multiply your break-even by one plus the tax rate.'],
    ['Why is my ad account’s ROAS higher than what I see in the bank?', 'Each platform claims every sale it touched, so two of them can count the same order. Check total sales against total ad spend once a week. That blended number is the honest one.'],
  ],
  sources: [], checked: '29 December 2026',
  related: ['break-even-calculator', 'pack-size-price-calculator', 'product-launch-budget-calculator', 'thumbnail-test'],
  cta: ['The pack is in every ad', 'We design packs that stop the scroll, so more of the people you pay for end up buying.'],
};
