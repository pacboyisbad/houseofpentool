import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const p = v.price, split = (t, a, b) => Math.min(p, t) * a + Math.max(0, p - t) * b;
  const ref = { grocery: p * (p <= 15 ? .08 : .15), beauty: p * (p <= 10 ? .08 : .15), home: p * .15, apparel: p * (p <= 15 ? .05 : p <= 20 ? .10 : .15), elec: p * .08, acc: split(100, .15, .08), furn: split(200, .15, .10), ind: p * .12, jewel: split(250, .20, .05) }[v.cat];
  const [a, b, c] = [v.l, v.w, v.t].sort((x, y) => y - x), dim = a * b * c / 139, girth = a + 2 * (b + c);
  // under 1 lb: add 0.25 lb of packaging then round up. 1 lb and over: the greater of unit and dimensional weight
  const lb = v.wt < 1 ? Math.ceil(v.wt + .25 - 1e-9) : Math.ceil(Math.max(v.wt, dim) - 1e-9);
  const base = lb <= 1 ? 3.45 : lb <= 2 ? 4.95 : lb <= 3 ? 5.45 : lb <= 20 ? 5.75 + .4 * (lb - 4) : lb <= 30 ? 15.55 + .4 * (lb - 21) : lb <= 50 ? 14.55 + .4 * (lb - 31) : 17.55 + .4 * (lb - 51);
  const freight = v.wt > 150 || a > 108 || girth > 165, over = a > 96 || girth > 130 ? 20 : a > 48 || b > 30 || girth > 105 ? 3 : 0;
  const sur = freight ? 0 : (p < 10 ? 1 : 0) + (v.cat === 'apparel' ? .5 : 0) + (v.haz ? .5 : 0) + over;
  const wfs = v.how === 'wfs', ful = !wfs ? v.own : freight ? 155 + .8 * Math.max(0, Math.ceil(v.wt) - 90) : (over === 20 && lb < 90 ? 17.55 + .4 * 39 : base);
  const store = wfs ? a * b * c / 1728 * (v.q4 ? 2.25 : .75) * v.months : 0, ad = p * v.ads / 100, rt = p * v.ret / 100;
  const profit = p - ref - ful - (wfs ? sur : 0) - store - ad - rt - v.cost - v.ship, m = p ? profit / p * 100 : 0;
  const cliff = v.cat === 'grocery' ? 15 : v.cat === 'beauty' ? 10 : 0;
  const tip = profit < 0 ? { tone: 'bad', text: 'This order loses money. Sell a two-pack, or ship it yourself if your own label is cheaper.' }
    : cliff && p > cliff && (cliff * .92) > (p * .85) ? { tone: 'mid', text: `Drop to ${h.money(cliff)} and you keep more. The referral fee falls from 15% to 8% on the whole price.` }
    : wfs && p < 10 ? { tone: 'mid', text: 'Walmart adds $1 to fulfillment on anything under $10. A bundle priced at $10 or more avoids it.' }
    : wfs && v.wt < 1 && v.wt > .75 ? { tone: 'mid', text: `Walmart adds 0.25 lb for packaging, so this ${h.num(v.wt * 16, 1)} oz item bills as 2 lb. Get it to 12 oz and you save $1.50 a unit.` }
    : m < 15 ? { tone: 'mid', text: 'It works, but there isn’t much left for price matching or slow months.' } : { text: 'A good margin for a marketplace sale, with no monthly fee on top.' };
  return {
    headline: [{ label: 'Profit per unit', value: h.money(profit), bad: profit < 0 }, { label: 'Margin', value: h.pct(m) }],
    stats: [{ label: 'Referral fee rate', value: h.pct(p ? ref / p * 100 : 0) }, { label: wfs ? 'WFS billed weight' : 'Your shipping', value: wfs ? lb + ' lb' : h.money(v.own) }, { label: 'Profit per month', value: h.money(profit * v.units, null, 0) }],
    verdict: tip,
    bars: { title: 'Where the sale price goes', items: [{ label: 'Referral fee', value: ref }, { label: 'Fulfillment', value: ful + (wfs ? sur : 0) }, { label: 'Storage', value: store }, { label: 'Ads and returns', value: ad + rt }, { label: 'Product and freight', value: v.cost + v.ship }, { label: 'You', value: Math.max(0, profit), keep: true }] },
    rows: [['Sale price', h.money(p)], ['Referral fee', h.money(-ref)], [wfs ? 'WFS base fee' : 'Your shipping and packing', h.money(-ful)], ...(wfs ? [['WFS surcharges', h.money(-sur)], ['Storage', h.money(-store)]] : []), ['Ads', h.money(-ad)], ['Returns', h.money(-rt)], ['Product cost', h.money(-v.cost)], ['Freight to warehouse', h.money(-v.ship)], ['Profit per unit', h.money(profit), 1]],
  };
}
const inputs = [
  { legend: 'Your product', fields: [
    { id: 'price', label: 'Sale price ($)', help: 'Include shipping you charge the buyer', type: 'number', value: 12.98, min: 0 },
    { id: 'cat', label: 'Walmart category', type: 'select', value: 'grocery', options: [['grocery', 'Grocery'], ['beauty', 'Beauty, health, personal care or baby'], ['home', 'Home, pet, toys, books or everything else (15%)'], ['apparel', 'Apparel and accessories'], ['elec', 'Consumer electronics or cameras (8%)'], ['acc', 'Electronics accessories'], ['furn', 'Furniture'], ['ind', 'Automotive, industrial or instruments (12%)'], ['jewel', 'Jewelry']] },
    { id: 'cost', label: 'Cost to make one ($)', type: 'number', value: 3.1, min: 0 },
    { id: 'ship', label: 'Freight to warehouse, per unit ($)', type: 'number', value: .4, min: 0 },
  ] },
  { legend: 'Fulfillment', fields: [
    { id: 'how', label: 'Who ships it', type: 'select', value: 'wfs', options: [['wfs', 'Walmart Fulfillment Services (WFS)'], ['own', 'I ship it myself']] },
    { id: 'own', label: 'Your shipping cost per order ($)', help: 'Label, box and packing', type: 'number', value: 6.5, min: 0, show: v => v.how === 'own' },
    { id: 'wt', label: 'Packed weight (lb)', type: 'number', value: .8, min: 0, show: v => v.how === 'wfs' },
    { id: 'l', label: 'Length (in)', type: 'number', value: 8, min: 0, show: v => v.how === 'wfs' },
    { id: 'w', label: 'Width (in)', type: 'number', value: 5, min: 0, show: v => v.how === 'wfs' },
    { id: 't', label: 'Height (in)', type: 'number', value: 3, min: 0, show: v => v.how === 'wfs' },
    { id: 'months', label: 'Months in storage', type: 'number', value: 1, min: 0, show: v => v.how === 'wfs' },
    { id: 'q4', label: 'Held over 30 days in October to December', type: 'check', value: false, show: v => v.how === 'wfs' },
    { id: 'haz', label: 'Aerosol, battery or chemical', type: 'check', value: false, show: v => v.how === 'wfs' },
  ] },
  { legend: 'Selling', fields: [
    { id: 'units', label: 'Units sold a month', type: 'number', value: 250, min: 0 },
    { id: 'ads', label: 'Ad spend (% of sales)', type: 'number', value: 6, min: 0, max: 100 },
    { id: 'ret', label: 'Returns and refunds (% of sales)', type: 'number', value: 2, min: 0, max: 100 },
  ] },
];
const at = o => compute(defaults(inputs, o), US);
export default {
  slug: 'walmart-marketplace-fee-calculator', short: 'Walmart Marketplace fee calculator', card: 'Referral fee, WFS shipping, storage and what you keep on each Walmart.com order.',
  group: 'market', region: ['us'], currency: 'USD', locale: 'en-US', color: 'sun',
  title: 'Walmart Marketplace Fee Calculator With WFS Costs',
  desc: 'Work out Walmart Marketplace referral fees, WFS fulfillment, storage and your profit per order. See the under-$10 surcharge and the $15 grocery fee step.',
  h1: ['Walmart Marketplace', 'fee calculator.'],
  intro: 'Walmart charges no monthly fee, so nearly everything comes down to the referral rate and shipping weight. Put in one product and see what you keep.',
  inputs, compute,
  tests: [
    { in: {}, has: ['−$1.04', '−$4.95', '2 lb', '12 oz'] }, // 12.98 x 8% ; 0.8 + 0.25 = 1.05 lb, bills as 2 lb
    { in: { price: 9, cat: 'home', wt: .5 }, has: ['−$1.35', '−$3.45', '−$1.00'] },
    { in: { price: 40, cat: 'home', wt: 6, l: 6, w: 6, t: 6 }, has: ['−$6.55', '−$6.00'] }, // 5.75 + 2 x 0.40
    { in: { price: 300, cat: 'furn', how: 'own', own: 20 }, has: ['−$40.00'] }, // 200 x 15% + 100 x 10%
  ],
  learn: `<h2>What Walmart charges</h2>
<p>There’s no setup fee and no monthly subscription. You pay a referral fee when something sells, and WFS fees if Walmart stores and ships it for you.</p>
${table('Walmart referral fees for consumer brands', ['Category', 'Rate'], [['Grocery', '8% at $15 or less, 15% above'], ['Beauty, health, baby', '8% at $10 or less, 15% above'], ['Apparel', '5% to $15, 10% to $20, 15% above'], ['Home, pet, toys', '15%'], ['Consumer electronics', '8%']])}
<h2>The packaging weight nobody mentions</h2>
<p>For items under a pound, WFS adds 0.25 lb for its own packing and then rounds up to the next pound. A 12 oz product becomes exactly 1 lb and costs $3.45. A 13 oz product becomes 1.06 lb, rounds up to 2 lb and costs $4.95. One heavier jar or an extra carton can cost you $1.50 on every order.</p>
${table('Same $12.98 grocery item, different packed weight', ['Packed weight', 'WFS fee', 'Profit per unit'], [['12 oz', .75], ['13 oz', .8125], ['1.5 lb', 1.5], ['3 lb', 3]].map(([n, wt]) => { const r = at({ wt }); return [n, r.rows[2][1].replace('−', ''), r.headline[0].value]; }))}
<h2>Low prices cost extra</h2>
<p>WFS adds $1 to anything that retails under $10. On a $9 item that’s 11% of the price gone before you’ve paid for the product. Bundles and multipacks usually fix it.</p>`,
  faqs: [
    ['Is Walmart cheaper than Amazon for a small brand?', 'The referral rates for food, beauty and home are close to identical. Walmart saves you the $39.99 monthly plan. On shipping it depends on weight. A 12 oz item priced from $10 to $50 costs $3.45 through WFS and more than that at Amazon from January 2027. At 13 to 16 oz WFS jumps to $4.95, which is above Amazon’s large standard fee.'],
    ['Does Walmart charge the referral fee on shipping?', 'Yes. It’s a percentage of gross sales, which covers shipping, handling and gift wrap you bill to the customer. Type the full amount the buyer pays, without sales tax.'],
    ['What does holiday storage cost?', 'The base rate is $0.75 per cubic foot a month. From October to December, stock that has sat for more than 30 days pays $2.25 in total. Tick the box to see it.'],
  ],
  sources: [
    { name: 'Walmart Marketplace Learn: referral fee schedule', url: 'https://marketplacelearn.walmart.com/guides/Getting%20started/Onboarding/Referral-fee-schedule-for-contract-categories' },
    { name: 'Walmart Marketplace Learn: WFS fees', url: 'https://marketplacelearn.walmart.com/guides/WFS-fees' },
    { name: 'Walmart Marketplace: pricing', url: 'https://marketplace.walmart.com/pricing' },
  ], checked: DAY,
  disclaimer: 'For items of 1 lb and over we round the greater of unit and dimensional weight up to the next whole pound. Stock held over a year, prep work and return processing cost extra.',
  related: ['amazon-fba-calculator-us', 'tiktok-shop-fee-calculator', 'cpg-trade-spend-calculator', 'thumbnail-test'],
  cta: ['Lose two ounces, keep $1.50', 'We can look at your jar, pouch or carton and find the weight you’re paying to ship.'],
};
