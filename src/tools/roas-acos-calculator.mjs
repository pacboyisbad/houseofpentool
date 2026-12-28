import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'roas-acos-calculator', short: 'ROAS and ACOS calculator for India',
  card: 'Find your break-even ROAS from your real margin, and the most you can bid for a click.',
  group: 'market', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'lime',
  title: 'ROAS & ACOS Calculator: Break-Even for Indian Sellers',
  desc: 'Work out break-even ROAS and ACOS from your price, GST, fees and product cost. See your real ad profit and top bid for Amazon, Flipkart, Blinkit and Zepto ads.',
  h1: ['ROAS and ACOS', 'calculator.'],
  intro: 'A 4x ROAS can still lose money. Enter your margin and one campaign to see your break-even point, your real profit after ads, and the most you should pay for a click.',
  inputs: [
    { legend: 'One sale', fields: [
      n('price', 'Selling price (₹)', 499, { help: 'GST included' }), s('gst', 'GST on the product', 18, [[0, '0%'], [5, '5%'], [18, '18%'], [40, '40%']], { numeric: true }), n('cost', 'Product and pack cost (₹)', 140, { help: 'Before GST' }), n('fee', 'Commission (% of price)', 8, { max: 80 }), n('flat', 'Shipping and fixed fees (₹)', 75, { help: 'Before GST' }), n('ret', 'Orders returned (%)', 5, { max: 90 }), n('rc', 'Cost of each return (₹)', 80, { help: 'Shipping back, repacking, damage' }),
    ] },
    { legend: 'One campaign', fields: [
      s('app', 'Where you advertise', 'amz', [['amz', 'Amazon India'], ['fk', 'Flipkart'], ['bl', 'Blinkit'], ['in', 'Swiggy Instamart'], ['ze', 'Zepto'], ['oth', 'Somewhere else']]),
      n('spend', 'Ad spend (₹)', 20000, { help: 'Before GST' }), n('sales', 'Sales from ads (₹)', 70000, { help: 'As shown in the ad report' }), n('clicks', 'Clicks', 1400),
      s('incl', 'Sales in the report', 'yes', [['yes', 'Include GST'], ['no', 'Exclude GST']]), n('all', 'All sales of these products (₹)', 180000, { help: 'Ads and organic, same basis' }),
      c('itc', 'I claim back GST on ads', true),
    ] },
    { legend: 'Your target', fields: [ n('goal', 'Profit to keep after ads (% of price)', 10, { max: 80 }) ] },
  ],
  compute(v, h) {
    const B = { amz: [4, 6, 12, 22, 'Amazon India'], fk: [3.5, 5, 9, 18, 'Flipkart'], bl: [3.5, 5, 6, 25, 'Blinkit'], in: [3, 5, 5, 20, 'Instamart'], ze: [3, 5, 4, 18, 'Zepto'] }[v.app], m = x => h.money(x, 'INR'), x2 = x => h.num(x, 2) + 'x';
    const net = v.price / (1 + v.gst / 100), r = v.ret / 100, left = (1 - r) * (net - v.price * v.fee / 100 - v.cost) - v.flat - r * v.rc; // made on an average order before ads
    const base = v.incl === 'yes' ? v.price : net, tax = v.itc ? 1 : 1.18, be = base ? left / base / tax * 100 : 0, roas = be > 0 ? 100 / be : 0, tg = base ? (left - v.price * v.goal / 100) / base / tax * 100 : 0;
    const acos = v.sales ? v.spend / v.sales * 100 : 0, now = v.spend ? v.sales / v.spend : 0, orders = base ? v.sales / base : 0, prof = orders * left - v.spend * tax, cvr = v.clicks ? orders / v.clicks * 100 : 0, cpc = v.clicks ? v.spend / v.clicks : 0, bid = left * cvr / 100 / tax, tbid = (left - v.price * v.goal / 100) * cvr / 100 / tax, tacos = v.all ? v.spend / v.all * 100 : 0;
    const same = Math.abs(prof) < .5;
    return {
      raw: { be, roas, left, prof, bid },
      headline: [{ label: 'Break-even ROAS', value: be > 0 ? x2(roas) : 'None', bad: be <= 0 }, { label: 'Profit from this campaign', value: m(prof), bad: prof < 0 }],
      stats: [{ label: 'Break-even ACOS', value: be > 0 ? h.pct(be) : 'None' }, { label: 'Your ROAS now', value: x2(now) }, { label: 'Your ACOS now', value: h.pct(acos) }, { label: 'ROAS to hit your target', value: tg > 0 ? x2(100 / tg) : 'Not possible' }, { label: 'Highest bid at break-even', value: be > 0 ? m(bid) : m(0) }, { label: 'TACOS, all sales', value: h.pct(tacos) }],
      verdict: left <= 0 ? { tone: 'bad', text: 'You lose ' + m(-left) + ' on a sale before any ads. No ROAS fixes that. Work on price, cost or fees first.' } : same ? { tone: 'mid', text: 'You’re exactly at break-even.' } : prof < 0 ? { tone: 'bad', text: 'Your ' + x2(now) + ' ROAS loses money. You need ' + x2(roas) + ' to break even, or clicks at ' + m(bid) + ' in place of ' + m(cpc) + '.' } : tg > 0 && now >= 100 / tg ? { text: 'You’re past your target. There’s room to spend more, or bid up to ' + m(tbid) + ' a click.' } : { tone: 'mid', text: 'The campaign pays for itself but misses your ' + h.num(v.goal) + '% target.' },
      rowsTitle: 'One average order',
      rows: [['Price before GST', m(net)], ['Commission', m(-v.price * v.fee / 100)], ['Product and pack', m(-v.cost)], ['Shipping and fixed fees', m(-v.flat)], ['Effect of returns', m(left - (net - v.price * v.fee / 100 - v.cost - v.flat))], ['Left to spend on ads', m(left), 1], ['You spend on ads per order', m(orders ? -v.spend * tax / orders : 0)]],
      html: '<div class="card"><h2>Your clicks</h2><table class="rows"><tbody><tr><td>You pay per click</td><td>' + m(cpc) + '</td></tr><tr><td>Clicks that buy</td><td>' + h.pct(cvr) + '</td></tr>' + (B ? '<tr><td>Usual click price on ' + B[4] + '</td><td>₹' + B[2] + ' to ₹' + B[3] + '</td></tr><tr><td>Usual ROAS on ' + B[4] + '</td><td>' + B[0] + 'x to ' + B[1] + 'x</td></tr>' : '') + '</tbody></table>' + (B ? '<p class="note" style="margin-top:12px">The usual figures are agency estimates from 2026. Your own break-even matters more.</p>' : '') + '</div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['3.29x', '30.4%', '₹1,296'] }, // .95×(422.88−39.92−140)−75−4=151.81
    { in: { price: 1000, gst: 0, cost: 400, fee: 10, flat: 100, ret: 0, spend: 10000, sales: 20000, clicks: 200, goal: 0 }, has: ['2.5x', '40.0%', '−₹2,000', '₹40.00'] }, // 400 left ; 20×400−10000
    { in: { price: 118, gst: 18, cost: 50, fee: 0, flat: 0, ret: 0, incl: 'no', itc: false }, has: ['2.36x'] }, // 50/100/1.18
    { in: { cost: 400 }, has: ['before any ads'] },
  ],
  faqs: [
    ['Is a 4x ROAS good?', 'Only your margin can tell you. If ₹40 is left from every ₹100 of sales before ads, you break even at 2.5x and 4x is healthy. If only ₹20 is left, break-even is 5x and that same 4x loses money each day.'],
    ['Should I use sales with GST or without?', 'Match your ad report. Your margin has to come from the price before GST either way. If the report shows sales with GST, your break-even ROAS comes out higher, and that’s the number to compare against. Check one known order to see which your report uses.'],
    ['What about GST on the ad bill?', 'Amazon and Flipkart add 18% to ad invoices. A registered seller claims it back, so it doesn’t change profit, though it does tie up cash. If you’re not registered, untick the box: your ads really cost 18% more.'],
    ['When is it fine to run below break-even?', 'For a launch, or when buyers come back. If people reorder three times a year, you can lose a little on the first sale. Put an end date and a budget on it, and watch TACOS. It should fall as your organic sales grow.'],
  ],
  sources: [
    { name: 'Amazon Ads: what ACOS and ROAS mean', url: 'https://advertising.amazon.com/library/guides/acos-advertising-cost-of-sales' },
    { name: 'Gonukkad: 2026 click prices and ROAS on Amazon India and Flipkart', url: 'https://www.gonukkad.com/blog/are-marketplace-ads-worth-it-in-india' },
    { name: 'Ladya: click prices, conversion and ROAS on Blinkit, Instamart and Zepto', url: 'https://ladya.in/insights/quick-commerce-ad-benchmarks-india-2026' },
    { name: 'Blooprint: GST on Flipkart and Amazon ad invoices', url: 'https://blooprint.in/blog/flipkart-ads-vs-amazon-ads/' },
  ], checked: CHECKED,
  disclaimer: 'Click price and ROAS ranges come from agencies, not from the platforms. We assume every ad order is one unit at the price you typed.',
  related: ['flipkart-seller-fee-calculator', 'blinkit-profit-calculator', 'nykaa-seller-commission-calculator', 'zepto-profit-calculator'],
  cta: ['Better packs make cheaper clicks', 'If more people buy after clicking, you can pay less for each sale. The pack photo does most of that. Let’s fix yours.'],
};
const r = sim(t), m = x => r.h.money(x), k = r({});
const x2 = v => v > 0 ? r.h.num(v, 2) + 'x' : 'None';
t.learn = `<h2>How to calculate break-even ROAS</h2>
<p>Work out what’s left from one sale before ads, then divide the price by it. In the example above a ₹499 product leaves ${m(k.raw.left)} after GST, fees, cost and returns. ₹499 ÷ ${m(k.raw.left)} is ${x2(k.raw.roas)}. Below that you’re paying people to buy from you.</p>
<p>ACOS is the same thing upside down: ad spend ÷ ad sales. A ROAS of 4 is an ACOS of 25%.</p>
${table(['Left before ads, from ₹100 of sales', 'Break-even ROAS', 'Break-even ACOS'], [15, 20, 25, 30, 40, 50].map(a => ['₹' + a, r.h.num(100 / a, 2) + 'x', a + '%']))}
<h2>What a small price change does</h2>
<p>Same product, same costs:</p>
${table(['Price', 'Left before ads', 'Break-even ROAS'], [399, 449, 499, 549, 599].map(p => { const x = r({ price: p }); return ['₹' + p, m(x.raw.left), x2(x.raw.roas)]; }))}
<p>This is why bundles and bigger packs work so well with ads. Shipping and fixed fees stay flat, so nearly all the extra price goes towards paying for the click.</p>
<h2>What Indian sellers report</h2>
${table(['Where', 'Click price', 'ROAS'], [['Amazon India', '₹12 to ₹22', '4x to 6x'], ['Flipkart', '₹9 to ₹18', '3.5x to 5x'], ['Blinkit', '₹6 to ₹25', '3.5x to 5x'], ['Swiggy Instamart', '₹5 to ₹20', '3x to 5x'], ['Zepto', '₹4 to ₹18', '3x to 5x']])}
<p>Treat these as a rough guide. The agency behind the quick commerce figures also says that once you take off product cost and commission, the real return falls to between 1x and 2.5x.</p>
<h2>Your highest bid</h2>
<p>Multiply what’s left from a sale by your conversion rate. If a sale leaves ₹160 and one click in ten buys, you can pay ₹16 a click and break even. Anything you save under that is profit.</p>`;
export default t;
