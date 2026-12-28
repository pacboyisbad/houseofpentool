import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  // name, monthly price, price per month on a yearly bill, online %, premium card %, in person %, third-party fee %
  const P = [['Basic', 39, 29, 2.9, 3.5, 2.6, 2], ['Grow', 105, 79, 2.7, 3.3, 2.5, 1], ['Advanced', 399, 299, 2.5, 3.1, 2.4, .6], ['Plus', 2300, 2300, 2.25, 2.95, 2.3, .2]];
  const pos = v.sales * v.pos / 100, web = v.sales - pos, prem = web * v.prem / 100, std = web - prem, nw = v.aov ? web / v.aov : 0, np = v.aov ? pos / v.aov : 0;
  const cost = (p, s) => { const k = v.sales ? s / v.sales : 0; const fee = v.gate === 'own' ? web * k * (p[6] + v.gw) / 100 + nw * k * v.gwf + pos * k * p[5] / 100 + np * k * .1 : (std * p[3] + prem * p[4] + pos * p[5]) * k / 100 + nw * k * .3 + np * k * .1; return { plan: p[v.bill === 'year' ? 2 : 1], fee, total: p[v.bill === 'year' ? 2 : 1] + fee }; };
  const R = P.map(p => ({ n: p[0], ...cost(p, v.sales) })), best = R.reduce((a, b) => b.total < a.total ? b : a), mine = R.find(r => r.n === v.now), save = (mine.total - best.total) * 12;
  // sales level where the next plan starts to pay
  const per = i => v.sales ? (cost(P[i], v.sales).fee - cost(P[i + 1], v.sales).fee) / v.sales : 0, step = i => { const d = per(i); return d > 1e-9 ? (P[i + 1][v.bill === 'year' ? 2 : 1] - P[i][v.bill === 'year' ? 2 : 1]) / d : 0; };
  const next = step(0), up = [0, 1, 2].map(i => [`${P[i][0]} to ${P[i + 1][0]}`, step(i)]);
  return {
    headline: [{ label: 'Cheapest plan for you', value: best.n }, { label: 'Total cost a month', value: h.money(best.total) }],
    stats: [{ label: 'Share of your sales', value: h.pct(v.sales ? best.total / v.sales * 100 : 0, 2) }, { label: 'Card fees a month', value: h.money(best.fee) }, { label: `Saved a year against ${v.now}`, value: h.money(save, null, 0) }],
    verdict: best.n === v.now ? { text: `You’re on the right plan for ${h.money(v.sales, null, 0)} a month.` } : { tone: 'mid', text: P.findIndex(p => p[0] === best.n) > P.findIndex(p => p[0] === v.now) ? `${best.n} costs more on paper, but lower card fees more than cover it.` : `You’re paying for more plan than your sales can use. ${best.n} would save you ${h.money(save, null, 0)} a year on fees.` },
    html: `<div class="card"><h2>All four plans at your sales</h2><table class="rows"><thead><tr><th>Plan</th><th>Plan fee</th><th>Fees</th><th style="text-align:right">Total a month</th></tr></thead><tbody>${R.map(r => `<tr${r.n === best.n ? ' style="background:#bef264"' : ''}><td>${r.n}</td><td>${h.money(r.plan, null, 0)}</td><td>${h.money(r.fee, null, 0)}</td><td>${h.money(r.total, null, 0)}</td></tr>`).join('')}</tbody></table></div><div class="card"><h2>When moving up pays off</h2><table class="rows"><tbody>${up.map(u => `<tr><td>${u[0]}</td><td>${u[1] ? 'above ' + h.money(u[1], null, 0) + ' a month' : '–'}</td></tr>`).join('')}</tbody></table></div>`,
  };
}
const inputs = [
  { legend: 'Your sales', fields: [
    { id: 'sales', label: 'Sales a month ($)', type: 'number', value: 40000, min: 0 },
    { id: 'aov', label: 'Average order ($)', type: 'number', value: 48, min: 1 },
    { id: 'pos', label: 'Sold in person with Shopify POS (%)', help: 'Markets, pop-ups, your own shop', type: 'number', value: 0, min: 0, max: 100 },
    { id: 'prem', label: 'Online sales on premium cards (%)', help: 'Shopify charges a higher rate on these. Your payout report shows the mix', type: 'number', value: 20, min: 0, max: 100, show: v => v.gate === 'shop' },
  ] },
  { legend: 'Your setup', fields: [
    { id: 'now', label: 'Plan you’re on or considering', type: 'select', value: 'Basic', options: ['Basic', 'Grow', 'Advanced', 'Plus'] },
    { id: 'bill', label: 'How you pay for it', type: 'select', value: 'year', options: [['year', 'Yearly (cheaper)'], ['month', 'Month by month']] },
    { id: 'gate', label: 'Who processes online payments', type: 'select', value: 'shop', options: [['shop', 'Shopify Payments'], ['own', 'Another provider']] },
    { id: 'gw', label: 'Your provider’s rate (%)', type: 'number', value: 2.9, min: 0, max: 10, show: v => v.gate === 'own' },
    { id: 'gwf', label: 'Your provider’s fee per order ($)', type: 'number', value: .3, min: 0, show: v => v.gate === 'own' },
  ] },
];
const at = o => compute(defaults(inputs, o), US);
const total = (s, i) => +at({ sales: s, prem: 0 }).html.match(/<td>\$[\d,]+<\/td><\/tr>/g)[i].replace(/\D/g, '');
export default {
  slug: 'shopify-plan-calculator', short: 'Shopify plan calculator', card: 'Basic, Grow, Advanced or Plus: which one costs you least at your sales.',
  group: 'price', region: ['us'], currency: 'USD', locale: 'en-US', color: 'lime',
  title: 'Shopify Plan Calculator: Which Plan Is Cheapest?',
  desc: 'Compare Shopify Basic, Grow, Advanced and Plus at your real sales. Adds card fees and third-party charges, and shows the sales level where upgrading pays.',
  h1: ['Which Shopify plan', 'is cheapest for you?'],
  intro: 'The monthly price is only half the cost. Card fees drop as you go up, so there’s a sales level where the pricier plan becomes the cheap one.',
  style: '.out .rows td+td,.out .rows th+th{padding-left:12px}',
  inputs, compute,
  tests: [
    { in: { sales: 20000, aov: 50, prem: 0 }, has: ['"Basic"', '$729'] }, // 29 + 580 + 400 orders x .30
    { in: { sales: 40000, aov: 50, prem: 0 }, has: ['"Grow"', '$1,399', 'above $25,000', 'above $110,000'] }, // 79 + 1080 + 240; 50 / 0.2%
    { in: { sales: 40000, aov: 50, prem: 0, bill: 'month' }, has: ['above $33,000', 'above $147,000'] },
    { in: { sales: 6000, aov: 50, gate: 'own' }, has: ['"Grow"', 'above $5,000'] }, // 1% lower third-party fee
  ],
  learn: `<h2>The sales level where each upgrade pays</h2>
<p>Each step up cuts the online card rate by 0.2 of a percent. On yearly billing Grow costs $50 a month more than Basic, and $50 divided by 0.2% is $25,000. Below that, Basic is cheaper. Above it, Grow is.</p>
${table('Total monthly cost on yearly billing, $48 orders, standard cards', ['Sales a month', 'Basic', 'Grow', 'Advanced'], [10000, 25000, 60000, 150000].map(s => [US.money(s), ...[0, 1, 2].map(i => US.money(total(s, i), null, 0))]))}
<p>If you pay month by month, the switch points move up to $33,000 and $147,000.</p>
<h2>Using another payment provider changes everything</h2>
<p>Shopify adds its own fee when you don’t use Shopify Payments: 2% on Basic, 1% on Grow, 0.6% on Advanced. That’s on top of what your provider charges. The gap between Basic and Grow is then a full 1%, so upgrading pays from just $5,000 a month.</p>
<h2>What this leaves out</h2>
<p>Apps, themes and email tools often cost more than the plan. They’re the same whichever plan you pick, so they don’t change the answer. Staff accounts, reports and shipping discounts can, so check those before you move down.</p>`,
  faqs: [
    ['Should I move up exactly at the break-even?', 'Wait until you’ve been above it for two or three months. A single holiday month can fool you, and you’ve usually paid for the year.'],
    ['Is Shopify Plus worth it for the lower fee?', 'Rarely on fees alone. Against Advanced, the 0.25% saving has to cover about $2,000 a month, which needs roughly $800,000 in monthly sales. People buy Plus for its features and support.'],
    ['Why ask about premium cards?', 'Shopify’s pricing page lists a higher online rate for premium cards: 3.5% on Basic against 2.9% for standard ones. The gap between plans is still 0.2%, so your best plan rarely changes, but your bill does.'],
  ],
  sources: [{ name: 'Shopify: US pricing and card rates', url: 'https://www.shopify.com/pricing' }], checked: DAY,
  disclaimer: 'US prices in dollars, before tax. Plus is shown at its starting price. Other countries have their own rates.',
  related: ['etsy-fee-calculator', 'tiktok-shop-fee-calculator', 'faire-wholesale-calculator', 'dieline-generator'],
  cta: ['Your store sells the pack first', 'Good product pages start with a pack worth photographing. We design the pack, the renders and the brand around it.'],
};
