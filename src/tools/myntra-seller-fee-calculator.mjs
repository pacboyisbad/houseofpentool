import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'myntra-seller-fee-calculator', short: 'Myntra seller fee calculator',
  card: 'Fees, returns and discounts on one style, plus the deepest discount you can run without a loss.',
  group: 'market', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'rose',
  title: 'Myntra Seller Fee Calculator: Commission and Returns 2026',
  desc: 'Work out what you keep on Myntra after commission, fixed fee, shipping, returns and GST. Shows the deepest discount you can offer before a style loses money.',
  h1: ['Myntra seller', 'fee calculator.'],
  intro: 'Fashion sells on discount and comes back often. Enter one style to see what’s left after Myntra’s fees and returns, and how far you can cut the price.',
  inputs: [
    { legend: 'Your style', fields: [
      n('mrp', 'MRP (₹)', 1999), n('off', 'Discount (%)', 40, { max: 95 }), n('cost', 'Cost per piece (₹)', 420, { help: 'Fabric, stitching, trims, before GST' }), n('pack', 'Polybag, tag and packing (₹)', 18),
      s('tax', 'GST', 'cloth', [['cloth', 'Clothing: 5% up to ₹2,500, 18% above'], ['5', '5%'], ['18', '18%']]),
    ] },
    { legend: 'Myntra’s fees', fields: [
      s('cat', 'Category', 'wear', [['wear', 'Women’s, men’s or ethnic wear'], ['kids', 'Kids’ or sportswear'], ['inner', 'Innerwear'], ['shoe', 'Footwear'], ['bag', 'Bags and wallets'], ['jewel', 'Fashion jewellery'], ['watch', 'Watches'], ['beauty', 'Beauty'], ['home', 'Home furnishing']]),
      c('zero', 'I’m on a zero commission plan', false, { help: 'Myntra launched one for new Indian D2C brands in January 2026' }),
      n('own', 'Your commission (%)', 0, { max: 60, help: 'Leave 0 to use the estimate' }), n('fix', 'Your fixed fee (₹)', 0, { help: 'Leave 0 to use the price-band estimate' }),
      n('ship', 'Shipping out (₹)', 50), n('rev', 'Shipping back (₹)', 50), n('col', 'Collection fee (%)', 1.5, { max: 10 }),
    ] },
    { legend: 'Returns and ads', fields: [ n('ret', 'Orders returned (%)', 30, { max: 90 }), n('bad', 'Returned pieces you can’t resell (%)', 10, { max: 100 }), n('ads', 'Ads (% of price before GST)', 8, { max: 90 }), n('units', 'Orders shipped a month', 400) ] },
  ],
  compute(v, h) {
    const C = { wear: 22, kids: 20, inner: 18, shoe: 20, bag: 20, jewel: 20, watch: 22, beauty: 18, home: 22 }, m = x => h.money(x, 'INR'), rate = v.zero ? 0 : v.own || C[v.cat], r = v.ret / 100;
    const run = off => {
      const p = v.mrp * (1 - off / 100), g = v.tax === 'cloth' ? (p <= 2500 ? 5 : 18) : +v.tax, net = p / (1 + g / 100), fx = v.fix || (p <= 0 ? 0 : p <= 500 ? 30 : p <= 1000 ? 50 : p <= 2000 ? 70 : p <= 5000 ? 100 : 130);
      const com = p * rate / 100, col = p * v.col / 100, ads = net * v.ads / 100, kept = net - com - fx - col - v.cost, back = r * (v.rev + v.cost * v.bad / 100);
      return { p, g, net, fx, com, col, ads, kept, back, x: (1 - r) * kept - v.ship - v.pack - back - ads };
    };
    const a = run(v.off); let deep = Math.min(95, Math.floor(v.off)); if (run(deep).x >= 0) while (deep < 95 && run(deep + 1).x >= 0) deep++; else while (deep >= 0 && run(deep).x < 0) deep--; // fees step by price band, so walk one point at a time
    const per = 1 - r ? a.x / (1 - r) : 0, clean = a.kept - v.ship - v.pack - a.ads;
    return {
      raw: { x: a.x, deep, p: a.p },
      headline: [{ label: 'Profit per order shipped', value: m(a.x), bad: a.x < 0 }, { label: 'Deepest safe discount', value: deep < 0 ? 'None' : deep + '%', bad: deep < v.off }],
      stats: [{ label: 'Shopper pays', value: m(a.p) }, { label: 'If nobody returned it', value: m(clean) }, { label: 'Returns cost you', value: m(clean - a.x) + ' an order' }, { label: 'Profit per piece kept', value: m(per) }, { label: 'Commission used', value: h.pct(rate) }, { label: 'Profit a month', value: m(a.x * v.units) }],
      verdict: deep < 0 ? { tone: 'bad', text: 'This style loses money even at full MRP. Raise the MRP, cut the cost, or keep it off Myntra.' } : a.x < 0 ? { tone: 'bad', text: 'You lose ' + m(-a.x) + ' on every order at ' + h.num(v.off) + '% off. Stop at ' + deep + '%.' } : deep - v.off < 10 ? { tone: 'mid', text: 'You can only go to ' + deep + '% before a loss. A big sale event will ask for more than that.' } : { text: 'You have room. A sale at up to ' + deep + '% off still covers your costs.' },
      bars: { title: 'Where the shopper’s money goes on a kept order', items: [{ label: 'GST', value: a.p - a.net }, { label: 'Commission', value: a.com }, { label: 'Fixed and collection fee', value: a.fx + a.col }, { label: 'Shipping and packing', value: v.ship + v.pack }, { label: 'Product', value: v.cost }, { label: 'Ads', value: a.ads }, { label: 'You', value: Math.max(0, clean), keep: true }] },
      rowsTitle: 'Average order shipped',
      rows: [['Price before GST (' + a.g + '%)', m(a.net)], ['Commission', m(-a.com)], ['Fixed fee', m(-a.fx)], ['Collection fee', m(-a.col)], ['Product', m(-v.cost)], ['Left on a kept order', m(a.kept), 1], ['Averaged over returns', m((1 - r) * a.kept)], ['Shipping out and packing', m(-v.ship - v.pack)], ['Return shipping and damage', m(-a.back)], ['Ads', m(-a.ads)], ['Profit per order shipped', m(a.x), 1]],
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹72.32', '48%'] }, // .7×(1142.29−263.87−70−17.99−420)−68−27.60−91.38 ; 49% off loses ₹4.30
    { in: { mrp: 1050, off: 0, cost: 300, pack: 0, zero: true, fix: 50, ship: 0, col: 0, ret: 0, ads: 0 }, has: ['₹650'] }, // 1000−50−300
    { in: { mrp: 3000, off: 0, zero: true, fix: 1, cost: 0 }, has: ['(18%)'] },
  ],
  faqs: [
    ['Why do some sites say Myntra’s commission is 4%?', 'Third-party figures run from 4% to 30%, and one agency’s own page says 4% to 5% while press reports in January 2026 say 25% to 30%. Myntra sets rates seller by seller and doesn’t publish them. We start near 20%, which is mid-range. Your contract is the only number that counts.'],
    ['Does Myntra charge to join?', 'Its FAQ says there’s no onboarding fee or deposit. One guide, quoting Myntra’s own deck, describes a growth charge for new sellers of ₹15,000 or ₹25,000, taken from payouts and returned as double the value in ad credits that last six months.'],
    ['Who gets zero commission?', 'Myntra launched it in January 2026 for new Indian fashion, beauty and lifestyle D2C brands. The announcement we read gives no end date and doesn’t define who qualifies, so ask how long it lasts and what other fees stay.'],
    ['Why does GST jump on costlier clothes?', 'Clothing up to ₹2,500 a piece is taxed at 5% and anything above at 18%. The price after discount decides. A ₹2,600 kurta leaves you less before GST than one at ₹2,500.'],
  ],
  sources: [
    { name: 'Blooprint: Myntra fees compared, with Myntra’s payment cycle and charges for new sellers', url: 'https://blooprint.in/blog/myntra-seller-fees-explained/' },
    { name: 'Global Websters: commission, fixed fee and shipping estimates used here', url: 'https://globalwebsters.com/myntra-seller-pricing-calculator/' },
    { name: 'SW Cybernetics: much lower commission figures, and 25% to 35% fashion returns', url: 'https://swcybernetics.in/knowledge-base/myntra-commission-rates-seller-fees-2026' },
    { name: 'YourStory: Myntra’s zero commission plan for D2C brands', url: 'https://yourstory.com/2026/02/startup-scale-myntras-zero-commission-model-powering-indias-next-d2c-wave' },
    { name: 'CAclubindia: 18% GST on clothing above ₹2,500', url: 'https://www.caclubindia.com/news/gst-rate-on-apparel-rationalised-18-percent-tax-for-garments-above-rs-2500-25945.asp' },
    { name: 'Press Information Bureau: GST on clothing from 22 September 2025', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2163905' },
  ], checked: CHECKED,
  disclaimer: 'Myntra doesn’t publish its commission. Every rate here is a third-party estimate and the guides disagree widely, so type your own. We assume commission and fixed fee are reversed on returned orders. GST on Myntra’s fees is left out because registered sellers claim it back.',
  related: ['flipkart-seller-fee-calculator', 'meesho-profit-calculator', 'nykaa-seller-commission-calculator', 'roas-break-even-calculator'],
  cta: ['Fewer returns start with the unboxing', 'Tags, polybags and boxes that feel like a brand make a piece harder to send back. We design the full set.'],
};
const r = sim(t), m = x => r.h.money(x);
t.learn = `<h2>How much does Myntra charge sellers?</h2>
<p>Four things come off an order: commission, a fixed fee that rises with price, shipping, and a collection fee of 1% to 2%. 18% GST goes on top of the fees. Myntra keeps its rates private, so public figures are estimates.</p>
${table(['Price after discount', 'Fixed fee, estimate'], [['Up to ₹500', '₹30'], ['₹501 to ₹1,000', '₹50'], ['₹1,001 to ₹2,000', '₹70'], ['₹2,001 to ₹5,000', '₹100'], ['Above ₹5,000', '₹130']])}
<h2>What discount does to your profit</h2>
<p>A ₹1,999 kurta that costs ₹420 to make, with 30% of orders coming back:</p>
${table(['Discount', 'Shopper pays', 'Profit per order shipped'], [20, 30, 40, 50, 60].map(o => { const x = r({ off: o }); return [o + '%', m(x.raw.p), m(x.raw.x)]; }))}
<p>Set the MRP with the sale in mind. If you know you’ll run 50% off for half the year, that’s your real price, and the MRP is the sticker.</p>
<h2>Returns hurt twice</h2>
<p>You pay shipping both ways, and the piece misses a week or two of sales. Here’s the same kurta at 40% off:</p>
${table(['Orders returned', 'Profit per order shipped'], [10, 20, 30, 40].map(o => [o + '%', m(r({ ret: o }).raw.x)]))}
<h2>When does Myntra pay?</h2>
<p>Its own material says 15 days from delivery, with payments sent on Mondays, Wednesdays and Fridays.</p>`;
export default t;
