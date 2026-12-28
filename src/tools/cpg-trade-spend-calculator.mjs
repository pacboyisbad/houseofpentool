import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const calc = srp => {
    const shop = srp * (1 - v.ret / 100), list = shop * (1 - v.dist / 100);
    const promo = srp * v.depth / 100 * v.onpromo / 100 * v.share / 100, mcb = list * v.mcb / 100, spoil = list * v.charge / 100, one = v.units ? v.fixed / v.units : 0, broker = (list - mcb) * v.broker / 100, trade = promo + mcb + spoil + one;
    return { shop, list, promo, mcb, spoil, one, broker, trade, net: list - trade, profit: list - trade - broker - v.cost - v.freight };
  };
  const x = calc(v.srp), pc = x.list ? x.trade / x.list * 100 : 0, m = x.net > 0 ? x.profit / x.net * 100 : 0;
  let lo = 0, hi = 1000; for (let i = 0; i < 60; i++) { const c = (lo + hi) / 2, y = calc(c); (y.net > 0 && y.profit / y.net * 100 >= v.goal) ? hi = c : lo = c; } const need = hi < 999 ? Math.ceil(hi * 100) / 100 : 0;
  return {
    headline: [{ label: 'You keep per unit', value: h.money(x.profit), bad: x.profit < 0 }, { label: 'Trade spend', value: h.pct(pc), bad: pc > 25 }],
    stats: [{ label: 'Your list price', value: h.money(x.list) }, { label: 'Net price after trade', value: h.money(x.net) }, { label: 'Margin on net sales', value: h.pct(m) }, { label: `Shelf price for ${h.num(v.goal)}% margin`, value: need ? h.money(need) : 'Not possible' }],
    verdict: x.profit < 0 ? { tone: 'bad', text: `You lose ${h.money(-x.profit)} on every unit. More stores would make it worse.` } : pc > 25 ? { tone: 'mid', text: 'Trade spend is above the 15% to 25% range that’s common in grocery. Look at how many weeks you’re on sale.' } : m < v.goal ? { tone: 'mid', text: `You’re below your goal. ${x.promo > x.mcb + x.spoil ? 'Promotions are the biggest leak, so shorten them before you raise the price.' : 'Check deductions line by line. Some of them are usually disputable.'}` } : { text: 'The price structure works. You can afford to open more stores.' },
    bars: { title: 'Where the shelf price goes', items: [{ label: 'Retailer', value: v.srp - x.shop }, { label: 'Distributor', value: x.shop - x.list }, { label: 'Promotions', value: x.promo }, { label: 'Chargebacks and other trade', value: x.mcb + x.spoil + x.one }, { label: 'Broker', value: x.broker }, { label: 'Making and moving it', value: v.cost + v.freight }, { label: 'You', value: Math.max(0, x.profit), keep: true }] },
    rows: [['Shelf price', h.money(v.srp)], ['Retailer pays', h.money(x.shop)], ['Distributor pays you (list)', h.money(x.list)], ['Promotions you fund', h.money(-x.promo)], ['Manufacturer chargebacks', h.money(-x.mcb)], ['Spoilage, shorts and fines', h.money(-x.spoil)], ['Slotting and free fill, spread', h.money(-x.one)], ['Net price', h.money(x.net), 1], ['Broker', h.money(-x.broker)], ['Cost to make', h.money(-v.cost)], ['Freight', h.money(-v.freight)], ['You keep', h.money(x.profit), 1], ['Trade budget for the year', h.money(x.trade * v.units, null, 0)]],
  };
}
const inputs = [
  { legend: 'Price chain', fields: [
    { id: 'srp', label: 'Shelf price ($)', type: 'number', value: 5.99, min: 0 },
    { id: 'ret', label: 'Retailer margin (%)', type: 'number', value: 35, min: 0, max: 90 },
    { id: 'dist', label: 'Distributor margin (%)', help: 'Use 0 if you sell direct', type: 'number', value: 25, min: 0, max: 90 },
    { id: 'cost', label: 'Cost to make one ($)', type: 'number', value: 1.45, min: 0 },
    { id: 'freight', label: 'Freight per unit ($)', type: 'number', value: .15, min: 0 },
    { id: 'units', label: 'Units a year', type: 'number', value: 60000, min: 1 },
  ] },
  { legend: 'Promotions', fields: [
    { id: 'depth', label: 'Discount off shelf price (%)', type: 'number', value: 20, min: 0, max: 100 },
    { id: 'onpromo', label: 'Units sold on promotion (%)', help: 'Not weeks. Sale weeks sell more', type: 'number', value: 30, min: 0, max: 100 },
    { id: 'share', label: 'Share of the discount you fund (%)', type: 'number', value: 100, min: 0, max: 100 },
  ] },
  { legend: 'Deductions and one-offs', fields: [
    { id: 'mcb', label: 'Manufacturer chargebacks (% of list)', type: 'number', value: 4, min: 0, max: 100 },
    { id: 'charge', label: 'Spoilage, shorts and fines (% of list)', type: 'number', value: 3, min: 0, max: 100 },
    { id: 'fixed', label: 'Slotting, free fill and shows ($ a year)', type: 'number', value: 9000, min: 0 },
    { id: 'broker', label: 'Broker (% of invoiced sales)', type: 'number', value: 5, min: 0, max: 50 },
    { id: 'goal', label: 'Margin you want on net sales (%)', type: 'number', value: 30, min: 0, max: 80 },
  ] },
];
const at = o => compute(defaults(inputs, o), US);
export default {
  slug: 'cpg-trade-spend-calculator', short: 'CPG trade spend calculator', card: 'From shelf price to what you keep, after retailer, distributor, promos and deductions.',
  group: 'price', region: ['us'], currency: 'USD', locale: 'en-US', color: 'lime',
  title: 'CPG Trade Spend Calculator: Shelf Price to Net',
  desc: 'See what a US grocery brand keeps per unit after retailer and distributor margins, promotions, chargebacks, slotting and broker, and the shelf price you need.',
  h1: ['CPG trade spend', 'calculator.'],
  intro: 'A $5.99 product doesn’t earn you $5.99, or even half. Walk the price down from shelf to bank and see how much of it is trade spend.',
  inputs, compute,
  tests: [
    { in: { srp: 10, ret: 40, dist: 25, cost: 2, freight: 0, depth: 20, onpromo: 25, share: 100, mcb: 0, charge: 0, fixed: 0, broker: 0 }, has: ['"$4.50"', '"$4.00"', '"$2.00"', '11.1%', '50.0%'] }, // 10 > 6 > 4.50; promo 10 x 20% x 25% = 0.50
    { in: { cost: 4 }, has: ['You lose'] },
  ],
  learn: `<h2>What counts as trade spend</h2>
<p>It’s money you give the trade so your product gets sold: promotions, chargebacks, slotting, free fill, ads in the retailer’s flyer, spoilage credits. Retailer and distributor margins aren’t trade spend. They’re built into the price chain before your list price exists.</p>
<p>Finance firm Eightx puts it at 15% to 25% of gross sales for grocery brands, with established ones clustering around 18% to 20%. We measure it against your list price, which is the same idea.</p>
<h2>Why promotions cost more than they look</h2>
<p>You fund a discount on the shelf price, but you only earned the list price. Take 20% off a $5.99 item. That’s $1.20 per promoted unit. Your list price here is ${at({}).stats[0].value}, so you’ve handed over ${US.pct(5.99 * .2 / (5.99 * .65 * .75) * 100, 0)} of what you were paid, not 20%.</p>
${table('Same product, more of it sold on promotion', ['Units sold on promotion', 'Trade spend', 'You keep per unit'], [0, 15, 30, 50].map(p => { const r = at({ onpromo: p }); return [p + '%', r.headline[1].value, r.headline[0].value]; }))}
<h2>Reading a distributor deduction</h2>
<p>A manufacturer chargeback, or MCB, covers the gap when a store buys at your promo price. It should match a promotion you agreed to, in weeks you agreed to. Shorts and spoilage should match a delivery. Keep the proof, because deductions with no backup are the ones you can win back.</p>`,
  faqs: [
    ['Are the default margins typical?', 'They’re examples for a small natural brand. Published figures run lower for big national brands: about 13% for a large distributor and 22% to 30% for center-store packaged food. Small brands usually pay more, so put in the numbers from your own agreements.'],
    ['Do retailers fund any of the discount?', 'Sometimes they take a lower margin during the promotion. If they do, bring down the share you fund. Get it in writing, since the default is that you pay for all of it.'],
    ['How do I lower trade spend without losing the shelf?', 'Fewer, deeper promotions often beat constant shallow ones, because shoppers stop noticing a permanent sale. Fixing case packs and labels also removes a surprising number of shortage and handling fines.'],
  ],
  sources: [
    { name: 'Eightx: US distribution margins and trade spend benchmarks', url: 'https://eightx.co/blog/cpg-retail-distribution-margins' },
    { name: 'Eightx: slotting costs', url: 'https://eightx.co/blog/cpg-slotting-fees-cost' },
  ], checked: DAY,
  disclaimer: 'Starting percentages are examples, not industry averages.',
  related: ['cpg-velocity-calculator', 'margin-chain-calculator', 'faire-wholesale-calculator', 'dieline-generator'],
  cta: ['Earn a price you don’t have to discount', 'If your pack looks like the $4 one, shoppers expect $4. We design packs that hold a higher price.'],
};
