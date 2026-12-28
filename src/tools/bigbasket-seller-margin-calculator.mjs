import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'bigbasket-seller-margin-calculator', short: 'BigBasket seller margin calculator',
  card: 'What’s left after BigBasket’s margin, and the highest margin you can afford to agree to.',
  group: 'market', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'lime',
  title: 'BigBasket Seller Margin Calculator: Profit per Unit 2026',
  desc: 'Work out your profit when BigBasket buys your stock or takes a commission. See the highest margin you can agree to, plus offers, expiry returns and credit days.',
  h1: ['BigBasket seller', 'margin calculator.'],
  intro: 'BigBasket usually buys your stock at MRP less a margin. Enter your product to see what you keep, and the highest margin you can say yes to.',
  inputs: [
    { legend: 'Your product', fields: [
      n('mrp', 'MRP (₹)', 180), s('gst', 'GST on the product', 5, [[0, '0%'], [5, '5%'], [18, '18%'], [40, '40%']], { numeric: true }), n('cost', 'Cost per pack (₹)', 72, { help: 'Product and packaging, before GST' }), n('frt', 'Freight to their warehouse, per pack (₹)', 5),
    ] },
    { legend: 'The deal', fields: [
      s('deal', 'How it works', 'buy', [['buy', 'BigBasket buys your stock'], ['com', 'You own the stock and pay commission']]),
      s('cat', 'Category', 'food', [['staple', 'Staples and grains'], ['food', 'Packaged food'], ['drink', 'Drinks'], ['care', 'Personal care'], ['clean', 'Household cleaning'], ['baby', 'Baby care']]),
      n('own', 'Margin or commission offered (%)', 0, { max: 80, help: 'Leave 0 to use the estimate' }), n('fees', 'Handling and storage per pack (₹)', 12, { help: 'An example. BigBasket doesn’t publish it', show: v => v.deal === 'com' }),
      n('off', 'Offers you pay for (% of MRP)', 5, { max: 80 }), n('exp', 'Near-expiry returns (% of packs)', 3, { max: 90 }), n('days', 'Days until they pay', 30, { max: 180 }),
    ] },
    { legend: 'Your target', fields: [ n('want', 'Profit you want (% of MRP)', 15, { max: 80 }), n('units', 'Packs a month', 3000) ] },
    { legend: 'Shelf life', fields: [ n('life', 'Total shelf life (days)', 180), n('age', 'Age when it reaches them (days)', 40) ] },
  ],
  compute(v, h) {
    const buy = v.deal === 'buy', C = buy ? { staple: 11.5, food: 20, drink: 20, care: 27.5, clean: 20, baby: 15 } : { staple: 10, food: 14, drink: 12.5, care: 18.5, clean: 15, baby: 15 }, m = x => h.money(x, 'INR'), rate = v.own || C[v.cat], g = 1 + v.gst / 100, off = v.mrp * v.off / 100;
    const run = r => {
      const cut = buy ? v.mrp * r / 100 : (v.mrp - off) * r / 100, paid = v.mrp - off - cut, net = buy ? paid / g : (v.mrp - off) / g - cut, bill = Math.max(0, net), wait = bill * .14 * v.days / 365, back = bill * v.exp / 100;
      return { cut, paid, net, back, wait, p: net - back - wait - v.cost - v.frt - (buy ? 0 : v.fees) };
    };
    const a = run(rate), mar = v.mrp ? a.p / v.mrp * 100 : 0; let top = -1, zero = -1; for (let r = 0; r <= 80; r += .5) { const p = run(r).p; if (p >= v.mrp * v.want / 100) top = r; if (p >= 0) zero = r; }
    const left = v.life ? Math.max(0, (v.life - v.age) / v.life * 100) : 0, maxAge = Math.floor(v.life * .4), good = left >= 60;
    return {
      raw: { p: a.p, top, zero, net: a.net },
      headline: [{ label: 'Profit per pack', value: m(a.p), bad: a.p < 0 }, { label: 'Highest margin to accept', value: top < 0 ? 'None' : h.num(top, 1) + '%', bad: top < rate }],
      stats: [{ label: 'BigBasket’s cut', value: m(a.cut) + ' (' + h.num(rate, 1) + '%)' }, { label: 'You’re paid, before GST', value: m(a.net) }, { label: 'Profit as % of MRP', value: h.pct(mar) }, { label: 'You break even at', value: zero < 0 ? 'No margin' : h.num(zero, 1) + '%' }, { label: 'Profit a month', value: m(a.p * v.units) }, { label: 'Shelf life left on delivery', value: h.pct(left, 0) }],
      verdict: a.p < 0 ? { tone: 'bad', text: 'You lose ' + m(-a.p) + ' a pack at ' + h.num(rate, 1) + '%. ' + (zero < 0 ? 'No margin works at this MRP.' : 'You only break even at ' + h.num(zero, 1) + '% or less.') } : !good && v.life ? { tone: 'mid', text: 'The money works, but only ' + h.pct(left, 0) + ' of the shelf life will be left. A guide says they want at least 60%, so deliver within ' + maxAge + ' days of production.' } : top < rate ? { tone: 'mid', text: 'You make money but miss your ' + h.num(v.want) + '% target. ' + (top < 0 ? 'No margin gets you there at this MRP.' : 'Ask for ' + h.num(top, 1) + '%, or have them share the cost of offers.') } : { text: 'This deal clears your target. You could go up to ' + h.num(top, 1) + '% and still make what you want.' },
      bars: { title: 'Where the MRP goes', items: [{ label: 'BigBasket', value: a.cut }, { label: 'Offers', value: off }, { label: 'GST', value: buy ? a.paid - a.paid / g : (v.mrp - off) - (v.mrp - off) / g }, { label: 'Product and freight', value: v.cost + v.frt }, { label: 'Returns, waiting and fees', value: a.back + a.wait + (buy ? 0 : v.fees) }, { label: 'You', value: Math.max(0, a.p), keep: true }] },
      rows: [['MRP', m(v.mrp)], ['Offers you fund', m(-off)], [buy ? 'BigBasket’s margin' : 'Commission', m(-a.cut)], ['GST', m(a.net - (v.mrp - off - a.cut))], ['Paid to you, before GST', m(a.net), 1]].concat(buy ? [] : [['Handling and storage', m(-v.fees)]], [['Near-expiry returns', m(-a.back)], ['Cost of waiting ' + v.days + ' days', m(-a.wait)], ['Product and freight', m(-v.cost - v.frt)], ['Profit per pack', m(a.p), 1]]),
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹46.23', '31.5%'] }, // 135÷1.05=128.57, less 3.86 returns, 1.48 waiting, 77
    { in: { mrp: 105, cost: 40, frt: 0, own: 20, off: 0, exp: 0, days: 0 }, has: ['₹40.00', '₹80.00'] }, // 84/1.05−40
    { in: { deal: 'com', mrp: 105, cost: 40, frt: 0, own: 20, off: 0, exp: 0, days: 0, fees: 10 }, has: ['₹29.00'] }, // 100−21−10−40
    { in: { age: 100 }, has: ['within 72 days'] },
  ],
  faqs: [
    ['Does BigBasket charge a listing or registration fee?', 'We found no fee published by BigBasket. Guides tell you to confirm it through its own partner channel. If someone asks you for money to “get listed”, check with BigBasket directly before you pay.'],
    ['Is 20% margin the same as 20% commission?', 'No. When they buy your stock, 20% comes off the MRP and you raise the invoice. With commission, 20% is charged on the selling price, and you also carry the stock, its expiry and any handling fees.'],
    ['How long do they take to pay?', 'One guide says about 30 days for stock they buy. Another reports weekly payments for commission sellers. Ask when the clock starts: at dispatch, at delivery, or when their warehouse accepts the goods.'],
    ['How do I get a purchase order from BigBasket?', 'Suppliers apply through the BB Sambandh partner portal, and a category manager then decides on price and margin. Bring your MRP, shelf life, barcode, FSSAI licence and sales from other shops. One guide says three to six weeks from application to going live.'],
  ],
  sources: [
    { name: 'SW Cybernetics: trade margins by category, 30-day payment and 60% shelf life', url: 'https://swcybernetics.in/knowledge-base/how-to-sell-on-bigbasket-complete-guide-2026' },
    { name: 'Unicommerce: commission ranges and documents', url: 'https://unicommerce.com/blog/how-to-sell-on-bigbasket-seller-registration-guide/' },
    { name: 'Finifi: purchase orders, near-expiry returns and commission ranges', url: 'https://finifi.io/knowledge-base/sales/bigbasket-seller-registration-process-guide/' },
    { name: 'Blooprint: what BigBasket does and doesn’t publish, and BB Now', url: 'https://blooprint.in/blog/how-to-sell-on-bigbasket-bb-now/' },
  ], checked: CHECKED,
  disclaimer: 'BigBasket doesn’t publish margins or fees. The starting rates are the middle of ranges from agency guides, which one reviewer couldn’t trace back to BigBasket. The cost of waiting uses 14% interest a year. Type in the rate you’ve been offered.',
  related: ['quick-commerce-fee-comparison', 'blinkit-profit-calculator', 'modern-trade-margin-calculator', 'mrp-calculator'],
  cta: ['Meeting a category manager soon?', 'Bring a finished pack, not a mockup on a phone. We’ll get your design, barcode and label details ready for that meeting.'],
};
const r = sim(t), m = x => r.h.money(x), k = r({});
t.learn = `<h2>How much margin does BigBasket take?</h2>
<p>It isn’t published. Guides describe two kinds of deal, with different ranges:</p>
${table(['Category', 'When they buy your stock', 'When you pay commission'], [['Staples and grains', '8% to 15%', '8% to 12%'], ['Packaged food', '15% to 25%', '10% to 18%'], ['Drinks', '15% to 25%', '10% to 15%'], ['Personal care', '20% to 35%', '15% to 22%'], ['Household cleaning', '15% to 25%', '10% to 20%'], ['Baby care', '10% to 20%', '12% to 18%']])}
<p>The same guide puts premium and D2C brands at 25% to 40%. Bigger brands get asked for less.</p>
<h2>What each extra point costs you</h2>
<p>A ₹180 food pack that costs ₹72 to make, with BigBasket buying the stock:</p>
${table(['Their margin', 'You’re paid, before GST', 'Your profit per pack'], [15, 20, 25, 30, 35].map(o => { const x = r({ own: o }); return [o + '%', m(x.raw.net), m(x.raw.p)]; }))}
<p>In this example you’d hit a 15% profit up to a ${r.h.num(k.raw.top, 1)}% margin. Know that number before the meeting. It’s much easier to say no to 35% when you’ve already done the sum.</p>
<h2>Is BigBasket better than Blinkit for a small pack?</h2>
<p>For cheap products it often is. Blinkit’s seller fees include flat amounts that eat a ₹99 pack. A margin takes a share, so it shrinks with your price. Test both in the <a href="{{root}}tools/quick-commerce-fee-comparison">quick commerce comparison</a>.</p>
<h2>Watch the shelf life</h2>
<p>One guide says goods need at least 60% of their shelf life left at the warehouse gate. A six-month product then has to arrive within 72 days of being made. If you produce in big batches, that can hurt more than the margin.</p>`;
export default t;
