import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'modern-trade-margin-calculator', short: 'Modern trade margin calculator',
  card: 'Should you list in that supermarket? Margin, listing fee, promoters, returns and payment days in one sum.',
  group: 'price', region: ['any', 'in'], currency: 'INR', locale: 'en-IN',
  title: 'Modern Trade Margin Calculator: Supermarket Listing Cost',
  desc: 'See if a supermarket listing pays. Enter store margin, back margin, listing fee, promoters, returns and credit days to get first-year profit and break-even.',
  h1: ['Modern trade', 'margin calculator.'],
  intro: 'A supermarket offer is never only the margin. Add the listing fee, promoters, returns and the wait for payment, and see how many packs each store has to sell.',
  inputs: [
    { legend: 'Your product', fields: [ n('mrp', 'MRP (₹)', 150), n('gst', 'GST in the MRP (%)', 5, { max: 50 }), n('cost', 'Cost per pack, delivered (₹)', 58, { help: 'Before GST' }), n('skus', 'Products listed', 3, { min: 1 }) ] },
    { legend: 'The chain’s terms', fields: [ n('front', 'Store margin (% of MRP before GST)', 25, { max: 80 }), n('back', 'Back margin and rebates (% of your bill)', 4, { max: 60, help: 'Targets, display, data, anything they deduct later' }), n('dist', 'Distributor margin (% of your bill)', 6, { max: 60, help: '0 if you supply direct' }), n('fee', 'Listing fee per product, whole chain (₹)', 50000), n('days', 'Days until they pay', 60, { max: 365 }), n('intr', 'Your cost of money (% a year)', 14, { max: 60 }) ] },
    { legend: 'In the stores', fields: [ n('stores', 'Stores', 40, { min: 1 }), n('rate', 'Packs per product, per store, per month', 30), n('ret', 'Returned or expired (% of packs)', 4, { max: 90 }), n('prom', 'Promoters in how many stores', 5), n('sal', 'Cost per promoter a month (₹)', 18000), n('off', 'Offers you fund (% of your bill)', 5, { max: 80 }) ] },
  ],
  compute(v, h) {
    const m = x => h.money(x, 'INR', 2), M = x => h.money(x, 'INR', 0), net = v.mrp / (1 + v.gst / 100), bill = net * (1 - v.front / 100);
    const per = { back: bill * v.back / 100, dist: bill * v.dist / 100, off: bill * v.off / 100, ret: v.ret / 100 * bill, mon: bill * v.intr / 100 * v.days / 365 }; // returned packs: credited in full and written off
    const con = bill - per.back - per.dist - per.off - per.ret - per.mon - v.cost, q = v.stores * v.skus * v.rate * 12, fixed = v.fee * v.skus, prom = v.prom * v.sal * 12;
    const y1 = q * con - fixed - prom, y2 = q * con - prom, need = con > 0 ? (fixed + prom) / con / 12 / v.stores / v.skus : null, mon = (q * con - prom) / 12, back = mon > 0 ? fixed / mon : null;
    const share = net ? (net - con - v.cost) / net * 100 : 0, cash = bill * q / 365 * v.days;
    return {
      raw: { con, y1, y2, need, back },
      headline: [{ label: 'First-year profit', value: M(y1), bad: y1 < 0 }, { label: 'Packs needed per store', value: need == null ? 'Never pays' : h.num(Math.ceil(need)) + ' a month', bad: need == null || need > v.rate }],
      stats: [{ label: 'You keep per pack', value: m(con) }, { label: 'Second-year profit', value: M(y2) }, { label: 'Listing fee earned back in', value: !fixed ? 'No fee' : back == null ? 'Never' : h.num(back, 1) + ' months' }, { label: 'True cut of the shelf price', value: h.pct(share) }, { label: 'Your bill per pack', value: m(bill) }, { label: 'Cash stuck with the chain', value: M(cash) }],
      verdict: con <= 0 ? { tone: 'bad', text: 'You lose money on each pack before promoters or listing fees. Renegotiate the terms or walk away.' } : y1 < 0 ? { tone: y2 < 0 ? 'bad' : 'mid', text: (y2 < 0 ? 'It loses money in both years. ' : 'It loses money in year one and earns after that. ') + 'You need ' + h.num(Math.ceil(need)) + ' packs per product, per store each month to cover year one.' } : { text: 'It pays in year one, as long as each store sells at least ' + h.num(Math.ceil(need)) + ' packs of each product a month.' },
      bars: { title: 'Shelf price before GST, per pack', items: [{ label: 'Store margin', value: net - bill }, { label: 'Back margin', value: per.back }, { label: 'Distributor', value: per.dist }, { label: 'Offers', value: per.off }, { label: 'Returns and waiting', value: per.ret + per.mon }, { label: 'Making it', value: v.cost }, { label: 'You, before fixed costs', value: Math.max(0, con), keep: true }] },
      rowsTitle: 'Year one',
      rows: [['Packs sold to the chain', h.num(q)], ['Billed', M(bill * q)], ['Back margin and rebates', M(-per.back * q)], ['Distributor', M(-per.dist * q)], ['Offers', M(-per.off * q)], ['Returns', M(-per.ret * q)], ['Cost of waiting ' + v.days + ' days', M(-per.mon * q)], ['Cost of goods', M(-v.cost * q)], ['Promoters', M(-prom)], ['Listing fees', M(-fixed)], ['Profit', M(y1), 1]],
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹26.32', '−₹92,978', '33 a month'] }, // 43,200 packs × 26.32 − 1,50,000 − 10,80,000
    { in: { mrp: 100, gst: 0, cost: 40, skus: 1, front: 30, back: 0, dist: 0, fee: 12000, days: 0, stores: 10, rate: 10, ret: 0, prom: 0, off: 0 }, has: ['₹30.00', '₹24,000', '4 a month', '4 months'] }, // 1200×30−12000
  ],
  faqs: [
    ['Why count returned packs at full price?', 'The chain credits itself what you billed and usually sends back stock too close to expiry to sell. We write it off fully. If you can resell some of it, lower the returns figure.'],
    ['What should I ask for in place of a listing fee waiver?', 'Fewer stores. A fee spread across 40 shops where 15 do the selling is money lost. Offer to start with the 15 that suit you and link the rest to sales.'],
    ['Is a promoter worth it?', 'Work out the packs they must add. At ₹18,000 a month and ₹26 kept per pack, one promoter has to bring in about 690 extra packs a month. That’s 26 or 27 a day over 26 working days. Weekends-only often does better.'],
    ['Does selling direct beat using a distributor?', 'You save their margin, but then you handle deliveries, appointments and collection yourself. In the example above their cut is about ₹2.8 lakh a year. Compare that with what you’d pay the person who does the job.'],
  ],
  sources: [
    { name: 'Base: modern trade margins of 20% to 35%, plus 3% to 5% behind the scenes', url: 'https://base.com/en-IN/blog/offline-retail-economics-for-d2c-brands/' },
    { name: 'FMCG Math: listing fees, 30 to 60 days credit and near-expiry returns', url: 'https://fmcgmath.in/blog/distributor-margins-india' },
  ], checked: CHECKED,
  disclaimer: 'Chains don’t publish their terms. The margins and credit days start from public guides, and one of them puts listing fees anywhere from ₹10,000 to several lakh. Promoter pay, sales per store and offers are examples.',
  related: ['margin-chain-calculator', 'mrp-calculator', 'fmcg-scheme-calculator', 'swiggy-instamart-profit-calculator'],
  cta: ['Win the shelf before you rent it', 'If a store has to sell 30 packs a month, the pack does most of that work. We design for the shelf you’re paying for.'],
};
const r = sim(t), M = x => r.h.money(x, 'INR', 0), k = r({});
t.learn = `<h2>What margin do supermarkets take in India?</h2>
<p>Guides put the store margin at 20% to 35%, with another 3% to 5% taken later as rebates, display charges and targets. Once you add offers, returns and the distributor, the full cut in the example above is ${k.stats[3].value} of the shelf price before GST. The buyer will only talk about the first 25%.</p>
<h2>Sales per store decide everything</h2>
<p>Listing fees and promoters cost the same whether a store sells 10 packs or 100. Here’s the example at different speeds:</p>
${table(['Packs per product, per store, per month', 'Year one', 'Year two'], [15, 30, 45, 60].map(q => { const x = r({ rate: q }); return [q, M(x.raw.y1), M(x.raw.y2)]; }))}
<h2>Before you sign</h2>
<ol><li>Get every deduction in writing, including the ones settled at year end.</li><li>Ask when the payment clock starts: on delivery, on the invoice, or when they enter it in their system.</li><li>Set a limit on returns and a cut-off date for near-expiry stock.</li><li>Ask what a similar brand sells per store. A buyer who won’t say is telling you something.</li></ol>`;
export default t;
