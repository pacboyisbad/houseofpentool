import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'nykaa-seller-commission-calculator', short: 'Nykaa seller commission calculator',
  card: 'Normal days and mega sales together: what a beauty brand really earns on Nykaa in a year.',
  group: 'market', region: ['in'], currency: 'INR', locale: 'en-IN',
  title: 'Nykaa Seller Commission Calculator for Beauty Brands',
  desc: 'See what a beauty brand keeps on Nykaa after commission or margin, marketing, returns and sale discounts. Works for marketplace sellers and stock Nykaa buys.',
  h1: ['Nykaa seller', 'commission calculator.'],
  intro: 'Nykaa’s cut looks fine on a normal day. Then the big sale arrives. Enter one product to see your profit across the whole year, sales included.',
  inputs: [
    { legend: 'Your product', fields: [
      n('mrp', 'MRP (₹)', 599), s('gst', 'GST on the product', 18, [[5, '5%: shampoo, soap, hair oil, face powder'], [18, '18%: other cosmetics and skincare']], { numeric: true }), n('cost', 'Cost with pack, before GST (₹)', 110),
    ] },
    { legend: 'Your deal with Nykaa', fields: [
      s('deal', 'How you sell', 'mk', [['mk', 'Marketplace: you own the stock'], ['inv', 'Nykaa buys your stock']]),
      s('cat', 'Category', 'skin', [['skin', 'Skincare'], ['make', 'Makeup'], ['hair', 'Haircare'], ['frag', 'Fragrance'], ['well', 'Wellness and personal care']]),
      n('own', 'Your commission or margin (%)', 0, { max: 70, help: 'Leave 0 to use the estimate' }),
      n('ship', 'Shipping per order (₹)', 60, { show: v => v.deal === 'mk' }), n('items', 'Units in an average order', 1.5, { min: 1, max: 20, show: v => v.deal === 'mk' }),
      n('mkt', 'Marketing you pay for (% of sales before GST)', 8, { max: 60 }), n('ret', 'Returned or written off (%)', 5, { max: 90 }), n('free', 'Free samples and gifts per unit (₹)', 5),
    ] },
    { legend: 'The year', fields: [
      n('off', 'Your usual discount (% off MRP)', 10, { max: 90 }), n('sale', 'Discount in mega sales (% off MRP)', 30, { max: 90 }), n('share', 'Units sold in mega sales (%)', 40, { max: 100 }), n('units', 'Units a year', 12000), n('days', 'Days until you’re paid', 30, { max: 180 }),
    ] },
  ],
  compute(v, h) {
    const C = v.deal === 'mk' ? { skin: 22, make: 25, hair: 20, frag: 24, well: 16 } : { skin: 35, make: 35, hair: 35, frag: 35, well: 35 }, m = x => h.money(x, 'INR'), rate = v.own || C[v.cat], g = 1 + v.gst / 100, mk = v.deal === 'mk';
    const run = off => {
      const p = v.mrp * (1 - off / 100), disc = v.mrp - p, net = p / g; // stock Nykaa buys: invoice is MRP less margin, and the brand funds the discount
      const cut = mk ? p * rate / 100 : v.mrp * rate / 100 / g, sales = net, ship = mk ? v.ship / v.items : 0, mar = net * v.mkt / 100, loss = v.ret / 100 * (net - cut);
      return { p, net, cut, ship, mar, loss, disc, x: sales - cut - ship - mar - loss - v.cost - v.free };
    };
    const a = run(v.off), b = run(v.sale), w = v.share / 100, avg = a.x * (1 - w) + b.x * w, year = avg * v.units, rev = (a.net * (1 - w) + b.net * w), take = rev ? (rev - avg - v.cost) / rev * 100 : 0;
    const gm = v.mrp ? (1 - v.cost / (v.mrp / g)) * 100 : 0, cash = rev * v.units / 365 * v.days, k = f => a[f] * (1 - w) + b[f] * w;
    return {
      raw: { a: a.x, b: b.x, avg, year, gm },
      headline: [{ label: 'Profit per unit, whole year', value: m(avg), bad: avg < 0 }, { label: 'Profit per unit in a mega sale', value: m(b.x), bad: b.x < 0 }],
      stats: [{ label: 'On a normal day', value: m(a.x) }, { label: 'Profit a year', value: m(year) }, { label: 'Your gross margin at MRP', value: h.pct(gm) }, { label: 'Goes on selling through Nykaa', value: h.pct(take) }, { label: 'Commission or margin used', value: h.pct(rate) }, { label: 'Sales waiting to be paid', value: m(cash) }],
      verdict: avg < 0 ? { tone: 'bad', text: 'You lose money over the year. Fix the MRP or the cost before you launch, because Nykaa’s terms won’t close a gap this big.' } : b.x < 0 ? { tone: 'mid', text: 'Mega sales lose ' + m(-b.x) + ' a unit and normal days carry them. Hold back your best seller or send a smaller pack for the sale.' } : { text: 'You make money even during the sale. Now check that you can fund the stock, since the sale months need it in advance.' },
      bars: { title: 'Average unit, before GST', items: [{ label: mk ? 'Commission' : 'Nykaa’s margin', value: k('cut') }, { label: 'Marketing', value: k('mar') }, { label: 'Shipping', value: k('ship') }, { label: 'Returns and write-offs', value: k('loss') }, { label: 'Product and samples', value: v.cost + v.free }, { label: 'You', value: Math.max(0, avg), keep: true }] },
      html: '<div class="card"><h2>Normal day against mega sale</h2><div class="scroll"><table class="rows"><tbody><tr class="t"><td></td><td>Normal</td><td>Sale</td></tr>' + [['Shopper pays', a.p, b.p], ['Price before GST', a.net, b.net], [mk ? 'Commission' : 'Nykaa’s margin', -a.cut, -b.cut], ['Shipping', -a.ship, -b.ship], ['Marketing', -a.mar, -b.mar], ['Returns, write-offs', -a.loss, -b.loss], ['Product', -v.cost, -v.cost], ['Samples and gifts', -v.free, -v.free], ['Profit', a.x, b.x]].map((r, i) => '<tr' + (i === 8 ? ' class="t"' : '') + '><td>' + r[0] + '</td><td>' + m(r[1]) + '</td><td style="text-align:right;white-space:nowrap">' + m(r[2]) + '</td></tr>').join('') + '</tbody></table></div></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹104', '₹130', '₹66.51'] }, // normal: 456.86−118.60−40−36.55−16.91−115 ; 60/40 mix
    { in: { mrp: 1180, cost: 300, own: 20, ship: 0, mkt: 0, ret: 0, free: 0, off: 0, sale: 50, share: 50 }, has: ['₹464', '₹82.00', '₹273'] }, // 1000−236−300 ; 500−118−300 ; mean
    { in: { deal: 'inv', mrp: 1180, cost: 300, own: 35, mkt: 0, ret: 0, free: 0, off: 0, share: 0 }, has: ['₹350'] }, // 1000−350−300
  ],
  faqs: [
    ['Does Nykaa publish its commission?', 'No. Guides give anything from 10% to 35%. Unicommerce says 15% to 30%, while others put beauty at 10% to 25%. Your rate is agreed when you join. We start near the middle for each category.'],
    ['Is it better if Nykaa buys the stock?', 'You get certainty: a purchase order, no shipping per order, and Nykaa handles delivery. It takes a bigger slice of MRP in return. One guide’s example uses 35%. Ask who pays for discounts and what happens to stock that doesn’t sell.'],
    ['How soon does Nykaa pay?', 'Reports range from 7 to 14 days after delivery to around 30, and some say up to 45. It probably depends on your deal. Budget for the slowest one, especially before a mega sale when you’ve paid for extra stock.'],
    ['What gross margin does a beauty brand need for Nykaa?', 'One agency suggests 65% or more. Use the figure in the results as your test. If the product costs more than a third of the MRP before GST, a sale discount and marketing will usually wipe out the profit.'],
  ],
  sources: [
    { name: 'Blooprint: Nykaa fees compared across guides, with what Nykaa does and doesn’t publish', url: 'https://blooprint.in/blog/nykaa-seller-fees-explained/' },
    { name: 'SW Cybernetics: Nykaa commission bands, marketing, mega-sale share and returns', url: 'https://swcybernetics.in/guides/nykaa-commission-2026' },
    { name: 'Unicommerce: commission of 15% to 30%, marketplace and stock purchase models', url: 'https://unicommerce.com/blog/how-to-sell-on-nykaa/' },
    { name: 'D2C Acquisition Lab: beauty commission of 10% to 25% and settlement timing', url: 'https://d2c-acquisitionlab.com/guides/how-to-sell-on-nykaa-india' },
    { name: 'GST Council FAQ: shampoo, soap and face powder at 5%', url: 'https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf' },
    { name: 'Business Standard: cosmetics left out of the 2025 GST cut', url: 'https://www.business-standard.com/amp/industry/news/no-gst-cut-for-detergents-cosmetics-surprises-fmcg-firms-analysts-125090700516_1.html' },
  ], checked: CHECKED,
  disclaimer: 'Nykaa doesn’t publish rates for sellers. Commission, shipping, marketing and sale figures come from third-party guides that disagree. Samples and units per order are examples. We assume you pay for all discounts, and that returned units earn nothing and are written off.',
  related: ['myntra-seller-fee-calculator', 'roas-break-even-calculator', 'mrp-calculator', 'legal-metrology-font-size-calculator'],
  cta: ['Beauty packs that hold their price', 'A carton and label that look worth ₹599 need less discount to sell. That’s the work we do for beauty brands.'],
};
const r = sim(t), m = x => r.h.money(x), k = r({});
t.learn = `<h2>What commission does Nykaa charge?</h2>
<p>There’s no public rate card. These are the ranges two guides collected in 2026:</p>
${table(['Category', 'Reported commission', 'We start at'], [['Skincare', '15% to 30%', '22%'], ['Makeup', '20% to 35%', '25%'], ['Haircare', '15% to 30%', '20%'], ['Fragrance', '22% to 35%', '24%'], ['Wellness and personal care', '10% to 28%', '16%']])}
<p>Commission is only the first line. Marketing is reported at 4% to 10% of sales, and beauty returns at 3% to 14%.</p>
<h2>Plan for the sale, not the normal day</h2>
<p>One agency estimates that 35% to 50% of a brand’s yearly Nykaa sales land in mega sales. With the example above, a normal day makes ${m(k.raw.a)} a unit and a sale makes ${m(k.raw.b)}. Go deeper and it changes fast:</p>
${table(['Mega sale discount', 'Profit in the sale', 'Average over the year'], [20, 30, 40, 50].map(o => { const x = r({ sale: o }); return [o + '%', m(x.raw.b), m(x.raw.avg)]; }))}
<h2>Watch the GST line</h2>
<p>Shampoo, soap, hair oil and face powder moved to 5% in September 2025. Most other cosmetics, serums and lipsticks included, stayed at 18%. On a ₹599 MRP that’s ₹91 in tax against ₹29, before anyone else takes a cut.</p>
<h2>Small packs for big sales</h2>
<p>Discounting your hero product teaches people to wait. Many beauty brands make a mini or a kit for the sale instead. It protects the main price and gets new buyers to try you.</p>`;
export default t;
