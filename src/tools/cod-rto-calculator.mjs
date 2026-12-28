import { n, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'cod-rto-calculator', short: 'COD and RTO loss calculator',
  card: 'What cash on delivery returns really cost your D2C brand, and what a prepaid discount is worth.',
  group: 'ship', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'rose',
  title: 'COD RTO Calculator: What Returns Cost Your D2C Brand',
  desc: 'Work out what each undelivered COD order costs, your monthly RTO loss, and the largest prepaid discount you can offer before it stops paying for itself.',
  h1: ['COD and RTO', 'loss calculator.'],
  intro: 'Every refused parcel costs you two trips, a box and the ad that sold it. See the monthly bill, and how much you could spend to make people pay upfront.',
  inputs: [
    { legend: 'Your store', fields: [
      n('orders', 'Orders shipped a month', 1000), n('aov', 'Average order value (₹)', 899, { help: 'GST included' }), n('gst', 'GST in that price (%)', 5, { max: 40 }), n('goods', 'Product cost per order (₹)', 260), n('cac', 'Ad cost per order placed (₹)', 220),
    ] },
    { legend: 'How orders behave', fields: [
      n('cod', 'Orders that are COD (%)', 65, { max: 100 }), n('rc', 'COD orders that come back (%)', 26, { max: 100 }), n('rp', 'Prepaid orders that come back (%)', 2, { max: 100 }), n('dam', 'Returned stock you can’t resell (%)', 10, { max: 100 }),
    ] },
    { legend: 'Shipping, before GST', fields: [
      n('fwd', 'Forward shipping (₹)', 72), n('back', 'Return shipping (₹)', 72), n('fee', 'COD fee, minimum (₹)', 35), n('feep', 'COD fee, or % of order if higher', 1.5, { max: 10 }), n('pack', 'Packing and handling (₹)', 35), n('pg', 'Payment gateway fee, prepaid (%)', 2, { max: 10 }),
    ] },
    { legend: 'What if you push prepaid', fields: [
      n('shift', 'COD buyers who’d switch (%)', 20, { max: 100 }), n('disc', 'Prepaid discount you’d offer (₹)', 50),
    ] },
  ],
  compute(v, h) {
    const m = x => h.money(x, 'INR'), net = v.aov / (1 + v.gst / 100), fee = Math.max(v.fee, v.aov * v.feep / 100);
    const dead = v.goods * v.dam / 100, lose = v.fwd + v.back + v.pack + dead + v.cac; // one refused parcel; couriers bill the COD fee on delivered cash
    const okC = net - v.goods - v.fwd - v.pack - fee - v.cac, okP = net - v.goods - v.fwd - v.pack - v.aov * v.pg / 100 - v.cac;
    const eC = okC * (1 - v.rc / 100) - lose * v.rc / 100, eP = okP * (1 - v.rp / 100) - lose * v.rp / 100;
    const C = v.orders * v.cod / 100, P = v.orders - C, back = C * v.rc / 100 + P * v.rp / 100, bill = back * lose, now = C * eC + P * eP;
    const d = v.disc / (1 + v.gst / 100), S = C * v.shift / 100, ship = 1 - v.rp / 100;
    const then = (C - S) * eC + (P + S) * (eP - d * ship), gain = then - now; // existing prepaid buyers take the discount too
    const max = S ? Math.max(0, S * (eP - eC) / ((P + S) * ship) * (1 + v.gst / 100)) : 0, be = okC + lose > 0 ? Math.max(0, okC / (okC + lose) * 100) : 0;
    return {
      raw: { lose, bill, now, gain, max, eC, eP, be },
      headline: [{ label: 'RTO bill a month', value: m(bill), bad: bill > 0 }, { label: 'Each refused parcel costs', value: m(lose) }],
      stats: [{ label: 'Parcels coming back', value: h.num(back) }, { label: 'Profit per COD order', value: m(eC) }, { label: 'Profit per prepaid order', value: m(eP) }, { label: 'Profit a month now', value: m(now) }, { label: 'COD stops paying at', value: h.pct(be) + ' RTO' }, { label: 'Largest discount that pays', value: m(max) }],
      verdict: eC < 0 ? { tone: 'bad', text: 'Your average COD order loses ' + m(-eC) + '. More COD sales will make this worse.' } : gain >= 0 ? { text: 'A ' + m(v.disc) + ' prepaid discount adds ' + m(gain) + ' a month if ' + h.num(v.shift) + '% of COD buyers switch.' } : { tone: 'mid', text: 'At ' + m(v.disc) + ' the discount costs you ' + m(-gain) + ' a month, because people who already pay upfront take it too. Keep it under ' + m(max) + '.' },
      bars: { title: 'What one refused parcel is made of', items: [{ label: 'Ad that won the order', value: v.cac }, { label: 'Trip out', value: v.fwd }, { label: 'Trip back', value: v.back }, { label: 'Packing and handling', value: v.pack }, { label: 'Damaged stock', value: dead }] },
      rowsTitle: 'Monthly picture',
      rows: [['COD orders shipped', h.num(C)], ['COD orders refused', h.num(C * v.rc / 100)], ['Profit from COD orders', m(C * eC)], ['Profit from prepaid orders', m(P * eP)], ['Profit now', m(now), 1], ['Profit after the prepaid push', m(then)], ['Difference', m(gain), 1]],
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹425', '₹74,800', '₹62.80'] },
    { in: { orders: 100, aov: 500, gst: 0, goods: 200, cac: 0, cod: 100, rc: 50, dam: 0, fwd: 50, back: 50, fee: 0, feep: 0, pack: 0, shift: 0 }, has: ['₹5,000', '₹75.00', '71.4%'] }, // 50 back ×100 ; .5×250−.5×100
  ],
  faqs: [
    ['Is a 26% RTO rate normal?', 'It’s the figure Shipway published for COD orders at Indian D2C brands in FY25, with prepaid under 2%. ClickPost’s own network shows a higher 37.5% for COD. Fashion usually sits above home goods. Your own number by pin code matters more than any average.'],
    ['Should ad cost count as part of RTO?', 'Yes. You paid for the click whether or not the parcel was accepted. Leave it out and RTO looks like a courier problem costing ₹200 a time, when it’s closer to double that.'],
    ['Why is the prepaid discount limit so low?', 'Everyone who already pays upfront takes the discount as well. If a third of your buyers are prepaid, you’re paying them to do what they’d have done anyway. A small gift or faster delivery for prepaid orders often costs less.'],
    ['Would charging for COD work better?', 'Often. A ₹40 COD charge recovers the courier’s COD fee and puts off some of the people who were never going to accept the parcel. Test it for two weeks and watch total orders as well as RTO.'],
  ],
  sources: [
    { name: 'ClickPost: RTO rates in India by payment type and category', url: 'https://www.clickpost.ai/blog/ecommerce-rto-statistics-india' },
    { name: 'The Growth Agency: Shipway’s FY25 COD and prepaid RTO figures', url: 'https://www.thegrowthagency.in/blogs/cod-rto-cost-india' },
    { name: 'ClickPost: courier rates, COD fee and return freight', url: 'https://www.clickpost.ai/blog/ecommerce-shipping-cost-statistics-india' },
  ], checked: CHECKED,
  disclaimer: 'RTO rates, freight and COD fees start from published industry figures. Order value, product cost, ad cost and packing are examples. We assume the courier charges its COD fee only on delivered orders, so check your contract.',
  related: ['meesho-profit-calculator', 'amazon-flipkart-profit-calculator', 'mrp-calculator', 'blinkit-profit-calculator'],
  cta: ['Make the parcel worth opening', 'Buyers refuse parcels that look like a mistake. Good outer packaging and a clear name on the box help. We can design both.'],
};
const r = sim(t), m = x => r.h.money(x), k = r({});
t.learn = `<h2>What is RTO, and what does it cost?</h2>
<p>RTO means return to origin: the courier couldn’t hand over the parcel, so it comes back to you. With the numbers above, one refused order costs ${m(k.raw.lose)}. Freight is only a third of that. Half is the ad money you spent to get the order.</p>
<h2>How RTO eats a COD order</h2>
${table(['COD orders refused', 'Profit per COD order', 'RTO bill per 1,000 orders'], [10, 20, 26, 35, 45].map(x => { const y = r({ rc: x }); return [x + '%', m(y.raw.eC), m(y.raw.bill)]; }))}
<p>The same basket paid upfront earns ${m(k.raw.eP)}. That gap is what you have to play with when you nudge people towards UPI.</p>
<h2>What to fix first</h2>
<ol><li>Confirm COD orders on WhatsApp before you pack them, starting with first-time buyers.</li><li>Turn COD off for pin codes where more than ${r.h.num(k.raw.be)}% come back, since you lose money there.</li><li>Show the UPI price before the payment page, where people are still deciding.</li><li>Ship the same day. A parcel that arrives after the excitement fades gets refused.</li></ol>`;
export default t;
