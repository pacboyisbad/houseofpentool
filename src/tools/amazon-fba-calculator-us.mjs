import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  // rate cards: [upper limit in lb, under $10, $10 to $50, over $50]
  const S27 = [[2, 2.64, 3.75, 4.31], [4, 2.72, 3.78, 4.34], [6, 2.80, 3.92, 4.47], [8, 2.83, 3.97, 4.53], [10, 2.87, 4.06, 4.62], [12, 2.92, 4.16, 4.73], [14, 2.96, 4.30, 4.85], [16, 2.99, 4.32, 4.88]];
  const L27 = [[4, 2.91, 3.79, 4.35], [8, 3.13, 4.01, 4.57], [12, 3.38, 4.26, 4.83], [16, 3.78, 4.67, 5.23], [20, 4.22, 5.19, 5.75], [24, 4.60, 5.57, 6.14], [28, 4.75, 5.72, 6.29], [32, 5.00, 5.98, 6.54], [36, 5.10, 6.08, 6.64], [40, 5.28, 6.26, 6.83], [44, 5.44, 6.42, 6.99], [48, 5.85, 6.85, 7.41], [320, 6.15, 7.16, 7.73]];
  const SPK = [[2, 2.62, 3.51, 3.77], [4, 2.68, 3.61, 3.87], [6, 2.76, 3.65, 3.91], [8, 2.86, 3.74, 4.00], [10, 2.98, 3.89, 4.15], [12, 3.03, 3.99, 4.25], [14, 3.14, 4.13, 4.39], [16, 3.17, 4.18, 4.44]];
  const LPK = [[4, 3.15, 3.97, 4.23], [8, 3.39, 4.21, 4.47], [12, 3.66, 4.48, 4.74], [16, 4.07, 4.89, 5.15], [20, 4.52, 5.34, 5.60], [24, 4.91, 5.73, 5.99], [28, 5.07, 5.89, 6.15], [32, 5.33, 6.15, 6.41], [36, 5.47, 6.29, 6.55], [40, 5.67, 6.49, 6.75], [44, 5.84, 6.66, 6.92], [48, 6.26, 7.08, 7.34], [320, 6.69, 7.51, 7.77]];
  // bigger tiers: name, max shipping lb, longest, median, shortest, length+girth, under $10, $10 and up, per lb, lb included
  const BIG = [['Small bulky', 50, 28, 24, 20, 130, 6.73, 7.51, .39, 1], ['Medium bulky', 50, 37, 28, 20, 130, 6.88, 7.66, .39, 1], ['Large bulky', 50, 52, 28, 28, 130, 9.09, 9.88, .39, 1], ['Extra-large bulky', 50, 59, 33, 33, 130, 9.31, 10.09, .39, 1], ['Small oversize', 50, 72, 999, 999, 130, 13.44, 14.22, .28, 1], ['Medium oversize', 70, 78, 999, 999, 130, 27.36, 28.15, .56, 51], ['Large oversize', 150, 96, 999, 999, 130, 37.97, 38.75, .68, 51], ['Long oversize', 150, 108, 999, 999, 165, 62.97, 63.75, .30, 1], ['Special oversize light', 150, 9999, 9999, 9999, 99999, 71.09, 71.87, .30, 1], ['Special oversize heavy', 99999, 9999, 9999, 9999, 99999, 190.50, 191.28, .19, 151]];
  const [a, b, c] = [v.l, v.w, v.t].sort((x, y) => y - x), oz = v.unit === 'lb' ? v.wt * 16 : v.wt, dim = a * b * c / 139 * 16, girth = a + 2 * (b + c);
  const small = oz <= 16 && a <= 15 && b <= 12 && c <= .75, bill = small ? oz : Math.max(oz, dim), large = !small && bill <= 320 && a <= 18 && b <= 14 && c <= 8;
  const big = small || large ? null : BIG.find(t => (t[0] === 'Special oversize heavy' ? oz : bill) / 16 <= t[1] && a <= t[2] && b <= t[3] && c <= t[4] && girth <= t[5]) || BIG[9];
  const tier = small ? 'Small standard' : large ? 'Large standard' : big[0];
  const card = (w, col) => { const T = small ? (v.when === 'peak' ? SPK : S27) : (v.when === 'peak' ? LPK : L27), r = T.find(x => w <= x[0] + 1e-9) || T[T.length - 1]; return r[col] + (!small && w > 48 ? Math.ceil((w - 48) / 4 - 1e-9) * .08 : 0); };
  const ful = (p, w) => { let col = p < 10 ? 1 : p <= 50 ? 2 : 3; if (col === 1 && v.cat === 'nolow' && v.when !== 'peak') col = 2; if (!big) return card(w, col); const lb = Math.ceil((big === BIG[9] ? oz : w) / 16 - 1e-9); return big[col === 1 ? 6 : 7] + Math.max(0, lb - big[9]) * big[8]; };
  const ref = p => { const r = { grocery: p <= 15 ? 8 : 15, beauty: p <= 10 ? 8 : 15, home: 15, elec: 8, auto: 12, nolow: 15 }[v.cat]; return v.cat === 'grocery' ? p * r / 100 : Math.max(.3, p * r / 100); };
  // single-location inbound placement: top of Amazon's published range, to stay safe
  const lb = bill / 16, place = v.place !== 'one' ? 0 : small ? .32 : large ? (lb <= .75 ? .40 : lb <= 1.5 ? .50 : lb <= 3 ? .60 : lb <= 5 ? .76 : lb <= 7 ? .98 : lb <= 10 ? 1.20 : lb <= 15 ? 1.50 : 1.90) : 0;
  const lowR = small ? [.89, .63, .32] : large ? (lb <= 3 ? [.97, .70, .36] : [1.11, .87, .47]) : /Small bulky|Medium bulky/.test(tier) ? [1.85, 1.02, .51] : /bulky/.test(tier) ? [2.09, 1.15, .57] : /Small|Medium|Large/.test(tier) ? [2.90, 1.30, .81] : [3.50, 1.57, .97];
  const low = v.cover === 'ok' ? 0 : lowR[{ a: 0, b: 1, c: 2 }[v.cover]];
  const cuft = a * b * c / 1728, rate = small || large ? (v.q4 ? 2.40 : .78) : (v.q4 ? 1.40 : .56), store = cuft * rate * v.months, plan = 39.99 / Math.max(1, v.units);
  const all = p => { const f = ful(p, bill), ad = p * v.ads / 100, rt = p * v.ret / 100, r = ref(p); return { r, f, sur: f * .035, ad, rt, profit: p - r - f * 1.035 - store - place - low - plan - ad - rt - v.cost - v.ship }; };
  const x = all(v.price), m = v.price ? x.profit / v.price * 100 : 0;
  // is there a lower price that leaves more?
  const edges = [9.99, 50].concat(v.cat === 'grocery' ? [15] : v.cat === 'beauty' ? [10] : []).filter(p => p < v.price && all(p).profit > x.profit + .005).sort((p, q) => all(q).profit - all(p).profit);
  const flat = big || small ? 0 : ful(v.price, bill) - ful(v.price, Math.max(oz, .01));
  const tip = x.profit < 0 ? { tone: 'bad', text: 'You lose money on every order. Check the pack size first: shrinking the box is often easier than raising the price.' } : edges.length ? { tone: 'mid', text: `You’d make more by charging less. At ${h.money(edges[0])} you keep ${h.money(all(edges[0]).profit)} a unit, because Amazon’s fees drop at that price.` } : flat > .005 ? { tone: 'mid', text: `Amazon is billing you for air. The product weighs ${h.num(oz, 1)} oz but the pack bills as ${h.num(dim, 1)} oz, which adds ${h.money(flat)} a unit.` } : m < 15 ? { tone: 'mid', text: 'You make money, but one bad ad week or a price war wipes it out.' } : { text: 'Healthy. There’s room here for coupons and a launch push.' };
  const fees = x.r + x.f * 1.035 + store + place + low + plan;
  return {
    headline: [{ label: 'Profit per unit', value: h.money(x.profit), bad: x.profit < 0 }, { label: 'Margin', value: h.pct(m) }],
    stats: [{ label: 'Size tier', value: tier }, { label: 'Billed weight', value: bill > 48 ? h.num(bill / 16, 2) + ' lb' : h.num(bill, 1) + ' oz' }, { label: 'Amazon takes', value: h.pct(v.price ? fees / v.price * 100 : 0) }, { label: 'Profit per month', value: h.money(x.profit * v.units, null, 0) }],
    verdict: tip,
    bars: { title: 'Where the sale price goes', items: [{ label: 'Referral fee', value: x.r }, { label: 'FBA and storage', value: x.f * 1.035 + store + place + low }, { label: 'Seller plan', value: plan }, { label: 'Ads', value: x.ad }, { label: 'Returns', value: x.rt }, { label: 'Product and freight', value: v.cost + v.ship }, { label: 'You', value: Math.max(0, x.profit), keep: true }] },
    rows: [['Sale price', h.money(v.price)], ['Referral fee', h.money(-x.r)], [`FBA fulfillment (${tier.toLowerCase()})`, h.money(-x.f)], ['Fuel and logistics surcharge, 3.5%', h.money(-x.sur)], [`Storage, ${h.num(v.months, 1)} months`, h.money(-store)], ['Inbound placement', h.money(-place)], ['Low-inventory fee', h.money(-low)], ['Seller plan share', h.money(-plan)], ['Ads', h.money(-x.ad)], ['Returns and refunds', h.money(-x.rt)], ['Product cost', h.money(-v.cost)], ['Freight to Amazon', h.money(-v.ship)], ['Profit per unit', h.money(x.profit), 1]],
  };
}
const inputs = [
  { legend: 'Your product', fields: [
    { id: 'price', label: 'Sale price ($)', type: 'number', value: 15.99, min: 0 },
    { id: 'cat', label: 'Amazon category', type: 'select', value: 'grocery', options: [['grocery', 'Grocery and gourmet'], ['beauty', 'Beauty, health, personal care or baby'], ['home', 'Home, kitchen, pet, toys, sports or other (15%)'], ['elec', 'Consumer electronics (8%)'], ['auto', 'Industrial and scientific supplies (12%)'], ['nolow', 'Musical instruments (15%, no under-$10 rate)']] },
    { id: 'cost', label: 'Cost to make one ($)', help: 'Product, pack and labor', type: 'number', value: 3.2, min: 0 },
    { id: 'ship', label: 'Freight to Amazon, per unit ($)', type: 'number', value: .45, min: 0 },
  ] },
  { legend: 'The packed product', fields: [
    { id: 'l', label: 'Length (in)', help: 'Measure it ready to ship', type: 'number', value: 9, min: 0 },
    { id: 'w', label: 'Width (in)', type: 'number', value: 6, min: 0 },
    { id: 't', label: 'Thickness (in)', type: 'number', value: 2.5, min: 0 },
    { id: 'wt', label: 'Weight', type: 'number', value: 9, min: 0 },
    { id: 'unit', label: 'Weight is in', type: 'select', value: 'oz', options: [['oz', 'Ounces'], ['lb', 'Pounds']] },
  ] },
  { legend: 'How you sell', fields: [
    { id: 'when', label: 'Which rate card', type: 'select', value: '2027', options: [['2027', 'From January 15, 2027'], ['peak', 'Holiday peak, until January 14, 2027']] },
    { id: 'units', label: 'Units sold a month', type: 'number', value: 400, min: 1 },
    { id: 'ads', label: 'Ad spend (% of sales)', type: 'number', value: 12, min: 0, max: 100 },
    { id: 'ret', label: 'Returns and refunds (% of sales)', type: 'number', value: 2, min: 0, max: 100 },
    { id: 'months', label: 'Months in storage', type: 'number', value: 1.5, min: 0 },
    { id: 'q4', label: 'Stored October to December', type: 'check', value: false },
    { id: 'place', label: 'Inbound shipments', type: 'select', value: 'split', options: [['split', 'Split across Amazon’s locations (no fee)'], ['one', 'All to one location (top of the fee range)']] },
    { id: 'cover', label: 'Stock you keep at Amazon', type: 'select', value: 'ok', options: [['ok', '28 days or more'], ['c', '21 to 28 days'], ['b', '14 to 21 days'], ['a', 'Under 14 days']] },
  ] },
];
const at = o => compute(defaults(inputs, o), US), prof = o => at(o).headline[0].value, fee = o => at(o).rows[2][1].replace('−', '');
export default {
  slug: 'amazon-fba-calculator-us', short: 'Amazon FBA calculator (US)', card: 'Real profit per unit on Amazon.com with the 2027 FBA rate card and the price traps shown.',
  group: 'market', region: ['us'], currency: 'USD', locale: 'en-US',
  title: 'Amazon FBA Calculator US: 2027 Fees and Real Profit',
  desc: 'Free Amazon FBA calculator for US sellers. Uses the January 2027 rate card, finds your size tier and dimensional weight, and shows real profit per unit.',
  h1: ['Amazon FBA', 'calculator (US).'],
  intro: 'Type your price, cost and pack size. You’ll see every fee Amazon takes, what’s left, and whether a slightly lower price or a smaller pack would leave you more.',
  inputs, compute,
  tests: [
    { in: { price: 25, l: 9, w: 6, t: 6, wt: 3.35, unit: 'lb', cat: 'home' }, has: ['−$7.32', 'Large standard', '−$3.75'] }, // Amazon's iron example: 7.16 + 2 x 0.08
    { in: { price: 25, l: 25, w: 10, t: 5, wt: 20, unit: 'lb', cat: 'home' }, has: ['Small bulky', '−$14.92'] }, // 7.51 + 19 x 0.39
    { in: { price: 9, cat: 'beauty', l: 6, w: 4, t: .5, wt: 2.88 }, has: ['−$2.72', '−$0.72', 'Small standard'] }, // phone case example
    { in: { when: 'peak', price: 25, wt: 14, l: 6, w: 6, t: 4 }, has: ['−$5.34'] }, // 144/139 = 1.036 lb billed
  ],
  learn: `<h2>What changes on January 15, 2027</h2>
<p>Amazon is raising US fulfillment fees by about 19 cents a unit on average. Small standard items go up most: roughly 40 cents between $10 and $50, and 70 cents above $50. Large standard items under $10 don’t move at all. The 3.5% fuel and logistics surcharge stays on top.</p>
${table('Fulfillment fee per unit, before the 3.5% surcharge', ['Packed item', 'Under $10', '$10 to $50', 'Over $50'], [['4 oz sachet box, 0.7 in thick', ...[9, 20, 60].map(p => fee({ price: p, l: 7, w: 5, t: .7, wt: 4 }))], ['4 oz box, 0.8 in thick', ...[9, 20, 60].map(p => fee({ price: p, l: 7, w: 5, t: .8, wt: 4 }))], ['1 lb jar box', ...[9, 20, 60].map(p => fee({ price: p, l: 5, w: 4, t: 4, wt: 16 }))], ['3 lb tub', ...[9, 20, 60].map(p => fee({ price: p, l: 8, w: 7, t: 6, wt: 48 }))]])}
<h2>How Amazon picks your size tier</h2>
<p>Small standard means 16 oz or less and no bigger than 15 × 12 × 0.75 inches. Large standard goes to 20 lb and 18 × 14 × 8 inches. Past that you’re in bulky, where the first pound alone costs more than most snacks can carry.</p>
<p>For everything except small standard, Amazon compares the scale weight with dimensional weight (length × width × height in inches, divided by 139) and bills the higher one. A 9 oz snack pouch in a 9 × 6 × 2.5 inch pack bills at ${at({}).stats[1].value}. That’s a packaging decision showing up as a shipping fee.</p>
<h2>The $15 and $10 price traps</h2>
<p>Grocery pays an 8% referral fee at $15 or less, and 15% on the whole price above it. Take the example above with everything else unchanged. At $15.00 you keep ${prof({ price: 15 })} a unit. At $15.99 you keep ${prof({})}. Beauty and baby products have the same cliff at $10.</p>`,
  faqs: [
    ['Should I use the 2026 or 2027 fees?', 'Holiday peak rates run until January 14, 2027, and the new card starts the next day. If you’re planning stock that hasn’t shipped yet, use the 2027 card. The storage and low-inventory changes follow on February 1.'],
    ['Is the referral fee charged on shipping and tax?', 'It’s charged on the total sales price, so shipping and gift wrap you bill to the buyer count too. If you offer free shipping, your sale price is the whole base.'],
    ['Does this work for clothing?', 'No. Apparel has its own fulfillment card and referral steps (5%, 10% and 17%), so the numbers here would be wrong for a T-shirt. Use Amazon’s own Revenue Calculator for that.'],
    ['Why is my inbound placement fee a range?', 'Amazon charges by weight and region when you send everything to one place. We use the top of the published range so you aren’t surprised. Sending at least five identical cartons of each item across the locations Amazon picks brings it to zero.'],
  ],
  sources: [
    { name: 'Amazon: US selling plans and referral fees', url: 'https://sell.amazon.com/pricing' },
    { name: 'Amazon Seller Forums: official 2027 US fee announcement', url: 'https://sellercentral.amazon.com/seller-forums/discussions/t/bc3deccc-28c6-47c1-ade3-9fbed1f29316' },
    { name: 'Goat Consulting: full 2027 FBA rate card, size tiers, placement and low-inventory fees', url: 'https://www.goatconsulting.com/amazon-fulfillment/amazon-fba-fee-changes-for-2027' },
    { name: 'Gridwinner: 2027 and holiday peak fulfillment fee tables', url: 'https://www.gridwinner.com/tools/amazon-fba-fees' },
    { name: 'Nova Data: 2027 bulky and oversize rates', url: 'https://novadata.io/resources/blog/amazon-seller-fees-explained' },
    { name: 'SellerUtility: Amazon’s worked fee examples for 2027', url: 'https://www.sellerutility.com/resources/amazon-fba-fee-changes-2027' },
  ], checked: DAY,
  disclaimer: 'Bulky and oversize items always use the 2027 card. Small and medium oversize rates start on February 17, 2027. Dangerous goods, apparel and stock older than 180 days cost more and aren’t included.',
  related: ['walmart-marketplace-fee-calculator', 'tiktok-shop-fee-calculator', 'amazon-uk-fba-calculator', 'thumbnail-test'],
  cta: ['A smaller pack can pay for its own redesign', 'We design packs for Amazon that look right at thumbnail size and don’t get billed for air.'],
};
