import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'zepto-profit-calculator', short: 'Zepto profit calculator',
  card: 'Commission by category, storage that gets dearer with age, and the day your profit runs out.',
  group: 'market', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'rose',
  title: 'Zepto Profit Calculator: Commission, Fees & Margin (2026)',
  desc: 'Work out your profit per unit on Zepto after commission, fulfilment, inwarding, storage, ads and GST. See how many days stock can sit before you lose money.',
  h1: ['Zepto', 'profit calculator.'],
  intro: 'Put in your price and cost. You’ll see what Zepto pays you, what you keep, and how long a pack can sit in the dark store before the profit is gone.',
  inputs: [
    { legend: 'Your product', fields: [
      n('price', 'Selling price on Zepto (₹)', 249, { help: 'What the shopper pays, GST included' }),
      s('gst', 'GST on the product', 5, [[0, '0%'], [5, '5%'], [18, '18%'], [40, '40%']], { numeric: true }),
      n('cost', 'Product cost per unit (₹)', 70, { help: 'Before GST' }),
      n('pack', 'Packaging per unit (₹)', 8),
      n('freight', 'Freight to Zepto’s warehouse (₹)', 6, { help: 'Per unit' }),
    ] },
    { legend: 'Zepto’s fees (replace with your own)', fields: [
      s('cat', 'Category', 'snack', [['staple', 'Atta, rice, dal, sugar'], ['spice', 'Spices, dry fruit'], ['snack', 'Packaged snacks'], ['health', 'Protein bars, health snacks'], ['sweet', 'Chocolate and sweets'], ['drink', 'Juices, soft drinks'], ['tea', 'Tea and coffee'], ['hair', 'Shampoo, soap, oral care'], ['skin', 'Skincare'], ['beauty', 'Premium beauty'], ['baby', 'Diapers and wipes'], ['clean', 'Home cleaning'], ['home', 'Kitchen accessories'], ['pet', 'Pet food']]),
      n('own', 'Your commission (%)', 0, { max: 60, help: 'Leave 0 to use the category estimate' }),
      n('ful', 'Fulfilment per unit (₹)', 55), n('inw', 'Inwarding per unit (₹)', 6),
      n('t1', 'Storage a day, days 1 to 15 (₹)', 0.8), n('t2', 'Storage a day, days 16 to 30 (₹)', 1.2), n('t3', 'Storage a day after 30 (₹)', 1.8),
      n('days', 'Days stock sits before it sells', 10, { max: 720 }),
    ] },
    { legend: 'Growth and losses', fields: [
      n('ads', 'Ads and discounts (% of price before GST)', 10, { max: 90 }), n('loss', 'Damage and expiry (% of units)', 3, { max: 90 }), n('units', 'Units sold a month', 1500),
    ] },
  ],
  compute(v, h) {
    const C = { staple: 3.5, spice: 5.5, snack: 7.5, health: 11, sweet: 9, drink: 7, tea: 7, hair: 11, skin: 13.5, beauty: 16.5, baby: 13, clean: 12, home: 16, pet: 13 };
    const m = x => h.money(x, 'INR'), g = v.gst / 100, rate = v.own || C[v.cat];
    const stor = d => v.t1 * Math.min(d, 15) + v.t2 * Math.min(Math.max(d - 15, 0), 15) + v.t3 * Math.max(d - 30, 0);
    const goods = v.cost + v.pack + v.freight, loss = goods * v.loss / 100, net = v.price / (1 + g), comm = v.price * rate / 100, ads = net * v.ads / 100, st = stor(v.days);
    const fees = comm + v.ful + v.inw + st, profit = net - fees - goods - loss - ads, feeGst = fees * .18, tcs = net * .005, tds = v.price * .001, payout = v.price - fees - feeGst - tcs - tds;
    const keep = (1 - v.ads / 100) / (1 + g) - rate / 100, even = keep > 0 ? (v.ful + v.inw + st + goods + loss) / keep : 0;
    const room = profit + st; let d = 0; while (d < 365 && stor(d + 1) <= room) d++;
    const life = room < 0 ? 'Loss from day 1' : d >= 365 ? 'Over a year' : d + ' days', mar = v.price ? profit / v.price * 100 : 0;
    return {
      raw: { profit, mar, fees, payout, d },
      headline: [{ label: 'Profit per unit', value: m(profit), bad: profit < 0 }, { label: 'Stock can sit for', value: life, bad: room < 0 }],
      stats: [{ label: 'Margin on price', value: h.pct(mar) }, { label: 'Zepto pays you', value: m(payout) }, { label: 'Break-even price', value: even ? m(even) : 'None' }, { label: 'Profit a month', value: m(profit * v.units) }, { label: 'Fees as % of price', value: h.pct(v.price ? fees / v.price * 100 : 0) }, { label: 'Commission used', value: h.pct(rate) }],
      verdict: room < 0 ? { tone: 'bad', text: 'You lose money even if the pack sells the day it lands. The flat ' + m(v.ful + v.inw) + ' for fulfilment and inwarding is the usual reason, so try a bigger pack or a combo.' }
        : profit < 0 ? { tone: 'bad', text: 'This would make money if it sold faster. Storage has eaten the profit by day ' + v.days + ', so send smaller batches.' }
        : mar < 12 ? { tone: 'mid', text: 'You make money, but one bad month of ads or slow stock wipes it out.' } : { text: 'Healthy on these numbers. Send no more than ' + (d >= 365 ? 'your shelf life allows' : d + ' days of stock at a time') + '.' },
      bars: { title: 'Where the shopper’s money goes', items: [{ label: 'GST', value: v.price - net }, { label: 'Zepto’s fees', value: fees }, { label: 'Product and freight', value: goods }, { label: 'Ads', value: ads }, { label: 'Damage', value: loss }, { label: 'You', value: Math.max(profit, 0), keep: true }] },
      rows: [['Shopper pays', m(v.price)], ['GST on the product', m(-(v.price - net))], ['Commission', m(-comm)], ['Fulfilment', m(-v.ful)], ['Inwarding', m(-v.inw)], ['Storage for ' + v.days + ' days', m(-st)], ['Product, pack and freight', m(-goods)], ['Ads and discounts', m(-ads)], ['Damage and expiry', m(-loss)], ['Profit per unit', m(profit), 1], ['18% GST on fees (you claim it back)', m(feeGst)], ['0.5% GST TCS and 0.1% TDS (credited to you)', m(tcs + tds)]],
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹39.23', '₹144', '39 days'] }, // 237.14−18.675−55−6−8−84−2.52−23.71 ; storage of 47.23 lasts 39 days
    { in: { price: 105, gst: 5, cost: 0, pack: 0, freight: 0, own: 10, ful: 40, inw: 5, days: 30, ads: 0, loss: 0 }, has: ['₹14.50'] }, // 100−10.5−45−30=14.5
  ],
  faqs: [
    ['Why do two Zepto rate lists never match?', 'Nobody outside Zepto publishes an official list. One agency’s page puts packaged snacks at 6% to 9%, and the same agency’s newer guide says 12% to 16% for snacks and drinks, with much lower handling. They’re describing different deals. Only your agreement settles it, so type that rate in.'],
    ['What if Zepto buys my stock instead?', 'Then it takes a margin off your MRP, and guides put that at roughly 8% to 25%. You don’t see separate fulfilment and storage lines. Set your commission to that margin, make the other fees 0, and the calculator still works.'],
    ['Why does another calculator show ₹45 for fulfilment?', 'Estimates differ. Several calculators use ₹45 for fulfilment and ₹5 for inwarding, while the fee guide we started from says ₹55 and ₹6. We kept the higher pair so you’re not caught short. If your agreement says ₹45, type it in and your profit goes up by ₹10 a pack.'],
    ['Is the fulfilment fee charged per order or per unit?', 'The guides we read describe it per unit. If your contract says per order and shoppers usually buy two, halve the figure. On a cheap pack that one line often decides if you make money.'],
    ['Do I get the TCS and TDS back?', 'They’re deductions held against your tax, so they reduce the bank payout and not your profit. Claim the TCS through your GST return and the TDS in your income tax return.'],
  ],
  sources: [
    { name: 'SW Cybernetics: Zepto commission, fulfilment and inwarding estimates (agency, not official)', url: 'https://swcybernetics.in/knowledge-base/zepto-commission-rates-fee-structure-2026' },
    { name: 'SW Cybernetics: Zepto fee calculator, storage steps checked December 2026', url: 'https://swcybernetics.in/resources/zepto-fee-calculator' },
    { name: 'Ads On Air: Zepto fee calculator with the same storage steps', url: 'https://www.adsonair.in/zepto-fee-calculator/' },
    { name: 'SW Cybernetics: Zepto seller fees guide with different ranges', url: 'https://swcybernetics.in/guides/zepto-seller-fees-2026' },
    { name: 'Stryder Consulting: Zepto margins, 8% to 25% of MRP', url: 'https://stryderconsulting.com/blogs/zepto-seller-fees/' },
    { name: 'TDSMAN: 0.1% TDS on e-commerce sales from April 2026', url: 'https://blog.tdsman.com/2026/11/tds-on-e-commerce-transactions-section-3931-194o/' },
  ], checked: CHECKED,
  disclaimer: 'Zepto doesn’t publish a seller rate card. The starting fees are estimates from public agency guides, and category commissions are the middle of the range each guide gives.',
  related: ['blinkit-profit-calculator', 'swiggy-instamart-profit-calculator', 'quick-commerce-fee-comparison', 'mrp-calculator'],
  cta: ['Selling on Zepto from a thumbnail', 'Your pack gets about a second on a phone screen. We design packs and combo packs that read at that size.'],
};
const r = sim(t), m = x => r.h.money(x);
t.learn = `<h2>How much does Zepto charge sellers?</h2>
<p>There’s no official public rate card. Agencies that onboard brands describe four charges: a commission that depends on category, about ₹55 for fulfilment, about ₹6 for inwarding, and daily storage. 18% GST goes on top of all of them, and a registered seller claims that back.</p>
<p>The storage part is easy to miss. Two agency calculators use the same steps: ₹0.80 a day for the first 15 days, ₹1.20 until day 30, and ₹1.80 after that. A pack that sits for two months costs you a lot more than one that sells in a week.</p>
<h2>What slow stock does to a ₹249 pack</h2>
<p>This uses the starting numbers above: ₹70 to make, 7.5% commission and 10% on ads.</p>
${table(['Days in the store', 'Storage', 'Profit per unit', 'Margin'], [7, 21, 30, 45, 60].map(d => { const x = r({ days: d }); return [d, x.rows[5][1].replace('−', ''), m(x.raw.profit), r.h.pct(x.raw.mar)]; }))}
<p>So the useful question for your sales team is how many days of stock each dark store holds. A launch across 50 stores with 100 packs in each sounds great until half of them are still there in week six.</p>
<h2>Why small packs struggle</h2>
<p>Fulfilment and inwarding are flat. At the starting rates they take ₹61 from a ₹99 pack and ₹61 from a ₹499 combo. That’s 62% of one and 12% of the other. If your single pack loses money here, price a pack of three before you give up on the channel.</p>`;
export default t;
