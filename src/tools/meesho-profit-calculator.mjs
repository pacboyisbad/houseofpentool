import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'meesho-profit-calculator', short: 'Meesho profit calculator',
  card: 'Zero commission, but returns cost you. See profit per order after returns and RTO.',
  group: 'market', region: ['in'], currency: 'INR', locale: 'en-IN',
  title: 'Meesho Profit Calculator with Returns and RTO (2026)',
  desc: 'Meesho takes 0% commission, so returns decide your profit. Enter price, cost, return rate and RTO to see profit per order and your break-even return rate.',
  h1: ['Meesho', 'profit calculator.'],
  intro: 'Commission is 0%, so the calculators that stop there look lovely. This one runs 100 orders through RTO and customer returns, then shows what’s left.',
  inputs: [
    { legend: 'Your listing', fields: [
      s('basis', 'The price you’ll enter is', 'supplier', [['supplier', 'My supplier price (shipping is added on top)'], ['shopper', 'The price shoppers see (shipping is inside)']]),
      n('price', 'Price (₹)', 349, { help: 'GST included' }),
      c('reg', 'I’m GST registered (regular scheme)', true),
      s('gst', 'GST on the product', 5, [[0, '0%'], [5, '5%'], [18, '18%'], [40, '40%']], { numeric: true, show: v => v.reg }),
      n('cost', 'Product cost (₹)', 150), n('pack', 'Packaging per order (₹)', 12, { help: 'You lose it on every return' }), n('ads', 'Ads per order shipped (₹)', 10),
    ] },
    { legend: 'Out of 100 orders shipped', fields: [
      n('rto', 'RTO: never delivered (%)', 20, { max: 95 }), n('ret', 'Customer returns (% of delivered)', 15, { max: 95 }), n('bad', 'Returned items you can’t resell (%)', 20, { max: 100 }),
    ] },
    { legend: 'Shipping', fields: [
      n('fwd', 'Forward shipping (₹, before GST)', 70, { help: 'Seller blogs report ₹55 to ₹90 for 500 g across India' }), n('back', 'Return shipping per customer return (₹, before GST)', 130, { help: 'Check the rate card in your Supplier Panel' }), n('orders', 'Orders shipped a month', 600),
    ] },
  ],
  compute(v, h) {
    const m = x => h.money(x, 'INR'), g = v.reg ? v.gst / 100 : 0, tax = v.reg ? 1 : 1.18; // unregistered sellers can't claim GST on shipping
    const inside = v.basis === 'shopper', keepEach = v.price / (1 + g) - (inside ? v.fwd * tax : 0) - (inside ? 0 : v.reg ? 0 : v.fwd * .18);
    const run = ret => {
      const D = 100 - v.rto, R = D * ret / 100, K = D - R, back = R + v.rto;
      const sales = K * keepEach, goods = K * v.cost, dead = back * v.bad / 100 * v.cost, pk = 100 * v.pack, rs = R * v.back * tax, ad = 100 * v.ads;
      return { D, R, K, back, sales, goods, dead, pk, rs, ad, p: sales - goods - dead - pk - rs - ad };
    };
    const a = run(v.ret), per = a.p / 100, kept = a.K ? a.p / a.K : 0, clean = keepEach - v.cost - v.pack - v.ads;
    let be = 0; if (run(0).p > 0) { while (be < 95 && run(be + .5).p >= 0) be += .5; }
    const slope = a.K / (1 + g), need = slope ? v.price + Math.max(0, -a.p) / slope : 0;
    return {
      raw: { per, be, kept, p: a.p, K: a.K },
      headline: [{ label: 'Profit per order shipped', value: m(per), bad: per < 0 }, { label: 'Break-even return rate', value: run(0).p <= 0 ? 'None' : h.pct(be), bad: per < 0 }],
      stats: [{ label: 'If nothing came back', value: m(clean) }, { label: 'Lost to returns and RTO', value: m(clean - per) }, { label: 'Orders you get paid for', value: h.num(a.K, 1) + ' of 100' }, { label: 'Profit per paid order', value: m(kept) }, { label: 'Profit a month', value: m(per * v.orders) }, { label: 'Lowest safe price', value: per >= 0 ? 'You’re above it' : m(need) }],
      verdict: per < 0 ? { tone: 'bad', text: 'You lose money once returns are counted. Price at ' + m(need) + ' or more, or bring returns down.' } : v.ret > be * .7 ? { tone: 'mid', text: 'You’re close to the edge. Profit disappears at a ' + h.pct(be) + ' return rate and you’re at ' + h.pct(v.ret) + '.' } : { text: 'Returns can climb to ' + h.pct(be) + ' of delivered orders before this stops making money.' },
      bars: { title: 'What happens to 100 orders', items: [{ label: 'RTO, never delivered', value: v.rto }, { label: 'Returned by the customer', value: a.R }, { label: 'Kept and paid', value: a.K, keep: true }] },
      rowsTitle: 'Money for 100 orders shipped',
      rows: [['Paid for ' + h.num(a.K, 1) + ' kept orders', m(a.sales)], ['Product in kept orders', m(-a.goods)], ['Returned items you can’t resell', m(-a.dead)], ['Packaging for all 100', m(-a.pk)], ['Return shipping on ' + h.num(a.R, 1) + ' returns', m(-a.rs)], ['Ads', m(-a.ad)], ['Commission', m(0)], ['Profit on 100 orders', m(a.p), 1]],
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹76.82', '₹160'] },
    { in: { price: 200, gst: 0, cost: 100, pack: 0, ads: 0, rto: 0, ret: 20, bad: 0, back: 100 }, has: ['₹60.00', '50.0%'] }, // 80×100−20×100=6000 ; (100−r)=r
    { in: { basis: 'shopper', price: 200, reg: false, cost: 100, pack: 0, ads: 0, rto: 0, ret: 0, fwd: 50 }, has: ['₹41.00'] }, // 200−59−100
  ],
  faqs: [
    ['Do I pay shipping when an order comes back as RTO?', 'Meesho’s pricing page says no return shipping fee applies to RTO. You still lose the packaging, the days the item was away, and anything that comes back damaged. Customer returns are different: those carry a return fee based on weight.'],
    ['What return rate should I type if I’m new?', 'Start with 15% for customer returns and 20% for RTO, then swap in your own after about 100 orders. For scale, Meesho’s prospectus figures put undelivered COD orders at 22.3% in FY25 against 2.72% for prepaid.'],
    ['Why does the weight of my pack matter so much?', 'Shipping goes by slab. A 490 g parcel that becomes 510 g with a heavier box moves up a slab going out and coming back. Weigh the finished parcel, not the product.'],
    ['When does Meesho pay?', 'Its pricing page says 7 days from delivery, cash orders included.'],
  ],
  sources: [
    { name: 'Meesho Supplier: commission, collection fee, RTO and payment cycle', url: 'https://supplier.meesho.com/pricing' },
    { name: 'Meesho Supplier: return shipping and RTO', url: 'https://supplier.meesho.com/shipping' },
    { name: 'Shiprocket: seller-reported Meesho shipping slabs', url: 'https://www.shiprocket.in/blog/meesho-shipping-charges/' },
    { name: 'Seller Margin Meesho: reported return shipping of ₹140 to ₹170 with tax', url: 'https://sellermarginmeesho.vercel.app/blog/meesho-rto-return-charges' },
    { name: 'ClickPost: undelivered orders by payment type, including Meesho’s prospectus figures', url: 'https://www.clickpost.ai/blog/ecommerce-rto-statistics-india' },
  ], checked: CHECKED,
  disclaimer: 'Commission, RTO and payment terms are from Meesho. It doesn’t publish shipping amounts, so those are seller-reported and yours will depend on weight and distance.',
  related: ['cod-rto-calculator', 'amazon-flipkart-profit-calculator', 'blinkit-profit-calculator', 'mrp-calculator'],
  cta: ['Fewer “not as shown” returns', 'Clear packs and honest listing images cut the returns that come from surprise. We design both.'],
};
const r = sim(t), m = x => r.h.money(x);
const a = r({});
t.learn = `<h2>Meesho charges 0% commission. So where does the money go?</h2>
<p>Into orders that come back. With the starting numbers, a clean sale earns ${a.stats[0].value}. Now ship 100 of them. Twenty never get delivered, twelve of the rest get returned, and only 68 pay you. Spread over everything you shipped, you make ${m(a.raw.per)} an order.</p>
${table(['Customer returns', 'Orders paid for', 'Profit per order shipped'], [5, 15, 25, 35, 45].map(x => { const y = r({ ret: x }); return [x + '%', r.h.num(y.raw.K, 1) + ' of 100', m(y.raw.per)]; }))}
<h2>Supplier price or shopper price</h2>
<p>This trips up new sellers. Your supplier price is what you quote Meesho, and shipping gets added before the shopper sees it. A Meesho help page says suppliers aren’t charged forward shipping, only the 18% GST on it, which a registered seller can claim. If you start from the price on the app instead, take the shipping out first. The first box in the calculator switches between the two.</p>
<h2>Three ways to raise the number</h2>
<ul class="dots"><li>Fix the size chart and photos on your most returned product before touching ads.</li><li>Pull any product that sits above its break-even return rate for a month.</li><li>Use a pack that survives a round trip, so a returned item can be sold again.</li></ul>`;
export default t;
