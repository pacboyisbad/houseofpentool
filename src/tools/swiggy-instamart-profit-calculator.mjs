import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'swiggy-instamart-profit-calculator', short: 'Swiggy Instamart profit calculator',
  card: 'Compare selling your stock to Instamart with listing as a seller, ads and write-offs included.',
  group: 'market', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'sun',
  title: 'Swiggy Instamart Profit Calculator: Margin & Fees 2026',
  desc: 'See your profit on Swiggy Instamart when it buys your stock and when you sell as a marketplace seller. Includes margin on MRP, ad clicks, returns and fees.',
  h1: ['Swiggy Instamart', 'profit calculator.'],
  intro: 'Instamart can buy your stock and take a margin off MRP, or charge you fees as a seller. Enter one product and see which deal leaves you more.',
  inputs: [
    { legend: 'Your product', fields: [
      n('mrp', 'MRP (₹)', 199), n('off', 'Discount shoppers see (% off MRP)', 10, { max: 90, help: 'We assume you fund it' }),
      s('gst', 'GST on the product', 5, [[0, '0%'], [5, '5%'], [18, '18%'], [40, '40%']], { numeric: true }),
      n('cost', 'Cost per unit with pack and freight (₹)', 70, { help: 'Before GST' }),
    ] },
    { legend: 'Instamart’s cut', fields: [
      s('cat', 'Category', 'snack', [['staple', 'Groceries and staples'], ['snack', 'Snacks and packaged food'], ['drink', 'Drinks'], ['care', 'Personal care and beauty'], ['home', 'Home care'], ['baby', 'Baby products'], ['health', 'Health and wellness'], ['pet', 'Pet care'], ['dairy', 'Dairy and fresh'], ['frozen', 'Frozen food']]),
      n('own', 'Your agreed margin or commission (%)', 0, { max: 70, help: 'Leave 0 to use the category estimate' }),
      n('ful', 'Seller deal: fulfilment per unit (₹)', 40), n('inw', 'Seller deal: inwarding and packing (₹)', 7),
      n('stor', 'Seller deal: storage a day (₹)', 0.75), n('days', 'Days stock sits', 15, { max: 365 }),
    ] },
    { legend: 'Ads and losses', fields: [
      n('cpc', 'Cost per ad click (₹)', 5), n('conv', 'Clicks that turn into a sale (%)', 10, { min: 0.1, max: 100 }), n('share', 'Share of sales that come from ads (%)', 30, { max: 100 }),
      n('loss', 'Expired, damaged, sent back (% of units)', 3, { max: 90 }), n('units', 'Units sold a month', 2000),
    ] },
  ],
  compute(v, h) {
    const C = { staple: 15, snack: 18, drink: 17, care: 24, home: 21, baby: 18, health: 21, pet: 18, dairy: 11, frozen: 17 };
    const m = x => h.money(x, 'INR'), g = 1 + v.gst / 100, rate = v.own || C[v.cat], sp = v.mrp * (1 - v.off / 100), disc = v.mrp - sp;
    const ads = v.cpc / (v.conv / 100) * v.share / 100, loss = v.cost * v.loss / 100, extra = v.cost + ads + loss;
    // stock sold to Instamart: invoice is MRP less margin, and you fund the discount
    const buy = v.mrp * (1 - rate / 100), po = (buy - disc) / g - extra;
    // marketplace seller: commission on the selling price plus fees
    const st = v.stor * v.days, fees = sp * rate / 100 + v.ful + v.inw + st, mk = sp / g - fees - extra;
    const best = Math.max(po, mk), diff = Math.abs(po - mk), clicks = v.units * v.share / 100 / (v.conv / 100);
    return {
      raw: { po, mk, ads, rate },
      headline: [{ label: 'Profit if they buy stock', value: m(po), bad: po < 0 }, { label: 'Profit as a seller', value: m(mk), bad: mk < 0 }],
      stats: [{ label: 'Better deal, per month', value: m(best * v.units) }, { label: 'Margin on MRP, best deal', value: h.pct(v.mrp ? best / v.mrp * 100 : 0) }, { label: 'Ad cost per unit sold', value: m(ads) }, { label: 'Ad budget a month', value: m(clicks * v.cpc) }, { label: 'Instamart margin used', value: h.pct(rate) }, { label: 'Shopper pays', value: m(sp) }],
      verdict: best < 0 ? { tone: 'bad', text: 'Neither deal makes money. Look at the ad cost per unit and the discount before you argue over margin.' } : { tone: best < v.mrp * .08 ? 'mid' : '', text: (po >= mk ? 'Selling your stock to Instamart' : 'Listing as a seller') + ' leaves you ' + m(diff) + ' more per unit at these rates.' },
      bars: { title: (po >= mk ? 'Stock sold to Instamart' : 'Marketplace seller') + ': where the MRP goes', items: po >= mk ? [{ label: 'Discount to shopper', value: disc }, { label: 'Instamart margin', value: v.mrp - buy }, { label: 'GST in your invoice', value: (buy - disc) - (buy - disc) / g }, { label: 'Product', value: v.cost }, { label: 'Ads', value: ads }, { label: 'Losses', value: loss }, { label: 'You', value: Math.max(po, 0), keep: true }] : [{ label: 'Discount to shopper', value: disc }, { label: 'GST', value: sp - sp / g }, { label: 'Fees', value: fees }, { label: 'Product', value: v.cost }, { label: 'Ads', value: ads }, { label: 'Losses', value: loss }, { label: 'You', value: Math.max(mk, 0), keep: true }] },
      html: '<div class="card"><h2>Both deals, line by line</h2><div class="scroll"><table class="rows"><tbody><tr class="t"><td></td><td>They buy</td><td>You sell</td></tr>' + [['MRP', v.mrp, v.mrp], ['Discount', -disc, -disc], ['Margin or commission', -(v.mrp - buy), -sp * rate / 100], ['GST', -((buy - disc) - (buy - disc) / g), -(sp - sp / g)], ['Fulfilment, inwarding', 0, -(v.ful + v.inw)], ['Storage', 0, -st], ['Product', -v.cost, -v.cost], ['Ads', -ads, -ads], ['Losses', -loss, -loss], ['Profit', po, mk]].map((r, i) => '<tr' + (i === 9 ? ' class="t"' : '') + '><td>' + r[0] + '</td><td>' + m(r[1]) + '</td><td style="text-align:right;white-space:nowrap">' + m(r[2]) + '</td></tr>').join('') + '</tbody></table></div></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹49.36', '−₹7.02', '₹15.00'] },
    { in: { mrp: 105, off: 0, gst: 5, cost: 20, own: 20, ful: 10, inw: 0, stor: 0, cpc: 0, loss: 0 }, has: ['₹60.00', '₹49.00'] }, // 84/1.05−20=60 ; 100−21−10−20=49
  ],
  faqs: [
    ['Can I choose which deal I get?', 'Usually not at first. The category team decides, based on your price, speed of sale and shelf life. Knowing your number for both lets you push back on the right line. A brand on the seller deal should argue about fulfilment, while a brand selling stock should argue about who pays for discounts.'],
    ['Is my 18% margin the same as an 18% commission?', 'No. A margin comes off the full MRP. A commission is charged on the price the shopper pays. On a ₹199 pack sold at 10% off, 18% is ₹35.82 one way and ₹32.24 the other.'],
    ['How do I know my ad conversion rate?', 'Divide orders from ads by ad clicks in your campaign report. New brands often guess too high. If you enter 10% and the truth is 5%, your ad cost per sale doubles.'],
    ['Who pays when stock expires in the dark store?', 'Often you. One agency guide says expired stock is typically the brand’s cost and puts write-offs at 2% to 5% of stock value. Ask for the return-to-vendor rule in writing, with the number of days left at which they send stock back.'],
  ],
  sources: [
    { name: 'SW Cybernetics: Instamart commission by category, inwarding, clicks and write-offs (agency, not official)', url: 'https://swcybernetics.in/knowledge-base/swiggy-instamart-commission-rates-fee-structure-2026' },
    { name: 'Blooprint: Instamart fees compared across guides, plus Swiggy’s reported take rate', url: 'https://blooprint.in/blog/swiggy-instamart-seller-fees-explained/' },
    { name: 'Get Me Rank: Instamart fee calculator assumptions', url: 'https://getmerank.com/swiggy-instamart-fee-calculator/' },
  ], checked: CHECKED,
  disclaimer: 'Swiggy doesn’t publish an Instamart seller rate card. Category margins are averages from one agency’s guide, and the seller fees are estimates from public guides. The conversion rate and the share of sales from ads are examples to replace.',
  related: ['blinkit-profit-calculator', 'zepto-profit-calculator', 'quick-commerce-fee-comparison', 'modern-trade-margin-calculator'],
  cta: ['Better packs need fewer ads', 'When the pack is clear in the search grid, more clicks turn into orders. That’s the part we work on.'],
};
const r = sim(t), m = x => r.h.money(x);
t.learn = `<h2>What commission does Swiggy Instamart take?</h2>
<p>Swiggy hasn’t published a rate card for brands. Agency guides put it around 15% for staples, 18% for snacks and 24% for personal care. Other guides give anything from 12% to 28%. What Swiggy has reported is its overall take rate, which went from 12.2% to 15.2% of order value by late 2024, with a target of 20% to 22%. Expect the ask to go up when you renew.</p>
<h2>Selling stock or selling as a seller</h2>
<p>When Instamart buys your stock, you raise one invoice at MRP less their margin. Storage and picking are their problem. As a seller you own the goods until they’re sold, and pay for each step. Flat fees make the seller deal rough on cheap packs. Here’s the same snack, with a cost that’s 35% of MRP:</p>
${table(['MRP', 'They buy stock', 'You sell'], [99, 199, 349, 599].map(p => { const x = r({ mrp: p, cost: p * .35 }); return ['₹' + p, m(x.raw.po), m(x.raw.mk)]; }))}
<h2>Work out your real ad cost</h2>
<p>Clicks are reported at ₹3 to ₹8. Say you pay ₹5 and one click in ten buys. That sale cost ₹50 in ads. If 30% of your sales come from ads, the cost spread over every unit is ₹15. Many founders put “10% for ads” in a sheet and never check it against this.</p>`;
export default t;
