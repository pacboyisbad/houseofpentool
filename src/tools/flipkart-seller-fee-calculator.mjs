import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'flipkart-seller-fee-calculator', short: 'Flipkart seller fee calculator',
  card: 'Every Flipkart fee on one order, with FBF and shipping from your own place side by side.',
  group: 'market', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'sun',
  title: 'Flipkart Seller Fee Calculator 2026: FBF vs Self-Ship',
  desc: 'Work out Flipkart commission, fixed fee, collection fee, shipping and returns on one order. Compare FBF with shipping from your place, GST and profit included.',
  h1: ['Flipkart seller', 'fee calculator.'],
  intro: 'Zero commission under ₹1,000 doesn’t mean zero fees. Enter your product to see what Flipkart takes, and if FBF earns you more than packing it yourself.',
  inputs: [
    { legend: 'Your product', fields: [
      n('price', 'Selling price (₹)', 799, { help: 'GST included' }),
      s('gst', 'GST on the product', 5, [[0, '0%'], [5, '5%'], [18, '18%'], [40, '40%']], { numeric: true }),
      n('cost', 'Product cost (₹)', 280, { help: 'Before GST' }),
      s('cat', 'Category', 'beauty', [['fashion', 'Fashion'], ['beauty', 'Beauty and personal care'], ['home', 'Home and kitchen'], ['grocery', 'Food and grocery'], ['sport', 'Sports and fitness'], ['book', 'Books'], ['elec', 'Consumer electronics'], ['lap', 'Laptops and accessories'], ['mob', 'Mobiles']]),
      n('own', 'Your commission at ₹1,000 and above (%)', 0, { max: 60, help: 'Leave 0 to use the middle of the reported range' }),
    ] },
    { legend: 'The parcel', fields: [
      n('g', 'Packed weight (g)', 450), n('L', 'Box length (cm)', 20), n('W', 'Box width (cm)', 14), n('H', 'Box height (cm)', 8),
      s('zone', 'Usual delivery distance', 2, [[0, 'Local, same city'], [1, 'Zonal, same region'], [2, 'National']], { numeric: true }),
      n('cod', 'Orders paid by cash (%)', 40, { max: 100 }),
    ] },
    { legend: 'FBF', fields: [ n('pick', 'Pick and pack per unit (₹)', 25, { help: 'Reported at ₹12 to ₹50 by size' }), n('stor', 'Storage per unit until it sells (₹)', 4, { help: 'An example. Flipkart doesn’t publish it' }) ] },
    { legend: 'Shipping from your place', fields: [ n('pack', 'Box, tape and filler (₹)', 14), n('lab', 'Your packing time per order (₹)', 8) ] },
    { legend: 'Returns and ads', fields: [ n('ret', 'Orders that come back (%)', 10, { max: 90 }), n('rev', 'Return fee (₹)', 160), n('bad', 'Returned items you can’t resell (%)', 15, { max: 100 }), n('ads', 'Ads (% of price before GST)', 8, { max: 90 }), n('units', 'Orders a month', 500) ] },
  ],
  compute(v, h) {
    const C = { fashion: 0, beauty: 12.5, home: 11, grocery: 5.5, sport: 9.5, book: 10, elec: 7, lap: 6.5, mob: 3.5 }, m = x => h.money(x, 'INR');
    const kg = Math.max(v.g / 1000, v.L * v.W * v.H / 5000), vol = v.L * v.W * v.H / 5000 > v.g / 1000;
    const S = [[.5, 0, 0, 40], [1, 27.5, 40, 62.5], [2, 47.5, 62.5, 85], [5, 75, 97.5, 125]], sr = S.find(r => kg <= r[0]), ship = kg === 0 ? 0 : sr ? sr[1 + v.zone] : S[3][1 + v.zone] + Math.ceil(kg - 5) * 20;
    const fix = (p, f) => p <= 250 ? (f ? 9 : 11) : p <= 500 ? (f ? 14 : 17.5) : p <= 1000 ? (f ? 24 : 30) : (f ? 60 : 75);
    const run = (p, f) => {
      const net = p / (1 + v.gst / 100), rate = p < 1000 || v.cat === 'fashion' ? 0 : v.own || C[v.cat], com = p * rate / 100, fx = p ? fix(p, f) : 0, col = p * (1.9 * (1 - v.cod / 100) + 2.5 * v.cod / 100) / 100, r = v.ret / 100, k = 1 - r, hand = f ? v.pick + v.stor : v.pack + v.lab, ads = net * v.ads / 100;
      const back = r * (v.rev + v.cost * v.bad / 100), fees = k * (com + fx + col) + ship + r * v.rev + (f ? hand : 0);
      return { net, rate, com, fx, col, hand, ads, back, fees, p: k * (net - com - fx - col - v.cost) - ship - hand - back - ads, lost: r * (net - com - fx - col - v.cost) };
    };
    const A = run(v.price, 1), B = run(v.price, 0), f = A.p >= B.p, best = f ? A : B, near = v.price >= 1000 && v.cat !== 'fashion', at = Math.max(run(999, 1).p, run(999, 0).p), trap = near && at > best.p;
    let up = v.price; if (trap) while (up < 5000 && Math.max(run(up, 1).p, run(up, 0).p) < at) up += 5;
    const tr = (l, a, b, t) => '<tr' + (t ? ' class="t"' : '') + '><td>' + l + '</td><td>' + m(a) + '</td><td style="text-align:right;white-space:nowrap">' + m(b) + '</td></tr>';
    return {
      raw: { fbf: A.p, own: B.p, fees: best.fees, up, best: best.p },
      headline: [{ label: 'Profit with FBF', value: m(A.p), bad: A.p < 0 }, { label: 'Profit shipping it yourself', value: m(B.p), bad: B.p < 0 }],
      stats: [{ label: 'Commission rate', value: h.pct(A.rate) }, { label: 'Flipkart’s fees, best option', value: m(best.fees) }, { label: 'Fees as % of price', value: h.pct(v.price ? best.fees / v.price * 100 : 0) }, { label: 'Charged weight', value: h.num(kg, 2) + ' kg' }, { label: 'What returns cost per order', value: m(best.back + best.lost) }, { label: 'Best profit a month', value: m(best.p * v.units) }],
      verdict: trap ? { tone: 'mid', text: 'You’d make more at ₹999: ' + m(at) + ' an order. Commission comes back at ₹1,000, and you only catch up at about ' + m(up) + '.' } : best.p < 0 ? { tone: 'bad', text: 'Loses money both ways. Check the return rate and the box size first, since those move the most.' } : { text: (f ? 'FBF' : 'Shipping it yourself') + ' leaves you ' + m(Math.abs(A.p - B.p)) + ' more per order.' + (vol ? ' You’re being charged for the size of the box, not its weight.' : '') },
      html: '<div class="card"><h2>Average order, line by line</h2><div class="scroll"><table class="rows"><tbody><tr class="t"><td></td><td>FBF</td><td>From you</td></tr>' + tr('Price before GST', A.net, B.net) + tr('Commission', -A.com, -B.com) + tr('Fixed fee', -A.fx, -B.fx) + tr('Collection fee', -A.col, -B.col) + tr('Shipping', -ship, -ship) + tr('Packing and storage', -A.hand, -B.hand) + tr('Product', -v.cost, -v.cost) + tr('Ads', -A.ads, -B.ads) + tr('Returns', -(A.back + A.lost), -(B.back + B.lost)) + tr('Profit', A.p, B.p, 1) + '</tbody></table></div><p class="note" style="margin-top:12px">Flipkart adds 18% GST to its fees. You claim it back, so it isn’t counted here.</p></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹246', '₹247'] }, // .9×(760.95−24−17.10−280)−40−29−20.20−60.88
    { in: { price: 1050, gst: 5, cost: 400, cat: 'fashion', g: 400, L: 0, zone: 0, cod: 0, pick: 20, stor: 0, pack: 10, lab: 0, ret: 0, ads: 0 }, has: ['₹500', '₹495'] }, // 1000−60−19.95−400−20 ; 1000−75−19.95−400−10
    { in: { price: 1050, cat: 'beauty' }, has: ['12.5%', 'more at ₹999'] },
  ],
  faqs: [
    ['Is footwear or jewellery covered by zero commission on fashion?', 'Flipkart’s July 2026 announcement says “all fashion products” at every price, and doesn’t list which ones. Check the category on your own listing in Seller Hub. A pair of shoes filed in the wrong category can bring commission back.'],
    ['Does FBF change my commission?', 'No. Commission is the same either way. FBF usually lowers the fixed fee by a few rupees and adds pick-and-pack and storage. It earns its place through faster delivery and less packing work for you.'],
    ['What do I pay when an order is returned?', 'The fixed fee applies to delivered orders, not returned ones, but you lose shipping, packing and a return fee. Guides disagree on that fee: one puts it at about ₹160 to ₹175 after Flipkart’s 2025 cut, another says that was the figure before a ₹35 cut. We start at ₹160.'],
    ['Are there penalties for shipping late?', 'Since 23 August 2026, reports say ₹30 for each late order, ₹60 for one you cancel, and ₹90 when both happen. New sellers get three months off. We leave these out, so add them if you often miss the cut-off.'],
  ],
  sources: [
    { name: 'Flipkart: zero commission below ₹1,000, November 2025', url: 'https://stories.flipkart.com/announcement/flipkart-launches-zero-commission-model-for-products-below-rs-1-000-strengthens-seller-success-with-unmatched-supply-chain-reliability-and-technology' },
    { name: 'Flipkart: zero commission on all fashion, 8 July 2026', url: 'https://stories.flipkart.com/announcement/flipkart-expands-zero-commission-across-fashion-empowering-sellers-and-accelerating-the-growth-of-india-s-fashion-ecosystem' },
    { name: 'myHQ: approximate fixed fee, collection fee, shipping and pick-and-pack ranges', url: 'https://myhq.in/blog/virtual-office/flipkart-seller-fees' },
    { name: 'Global Websters: commission ranges by category and return fee', url: 'https://globalwebsters.com/blog/flipkart-seller-fees-and-rate-card-2026-explained/' },
    { name: 'Blooprint: late and cancelled order penalties, FBF and rate card changes', url: 'https://blooprint.in/blog/flipkart-seller-fees-explained/' },
  ], checked: CHECKED,
  disclaimer: 'Flipkart shows its rate card only inside Seller Hub. Commission, fixed fee, shipping and collection fees here are the middle of ranges published by third parties. We use the same shipping for FBF, and an example rate of ₹20 for each kg above 5 kg.',
  related: ['amazon-flipkart-profit-calculator', 'roas-break-even-calculator', 'myntra-seller-fee-calculator', 'meesho-profit-calculator'],
  cta: ['Smaller box, smaller fee', 'A box that fits can drop you a whole shipping slab. We design mailers and cartons around the parcel weight.'],
};
const r = sim(t), m = x => r.h.money(x);
t.learn = `<h2>What fees does Flipkart charge sellers in 2026?</h2>
<p>Commission is 0% on eligible products under ₹1,000, and on all fashion at any price since 8 July 2026. These charges stay:</p>
${table(['Selling price', 'Fixed fee with FBF', 'Fixed fee, shipped by you'], [['Up to ₹250', '₹8 to ₹10', '₹10 to ₹12'], ['₹250 to ₹500', '₹12 to ₹16', '₹15 to ₹20'], ['₹500 to ₹1,000', '₹20 to ₹28', '₹25 to ₹35'], ['Above ₹1,000', '₹40 to ₹80', '₹50 to ₹100']])}
<p>Add a collection fee of roughly 2% on prepaid orders and a little more on cash. Shipping under 500 g is reported as free for local and zonal orders, and about ₹35 to ₹45 nationally. Your seller tier changes these, so copy your own from Seller Hub.</p>
<h2>₹999 or ₹1,000 and above?</h2>
<p>For anything that isn’t fashion, ₹1,000 is a step. The same beauty product, with the starting costs above:</p>
${table(['Price', 'Best profit per order'], [799, 999, 1000, 1099, 1199, 1299].map(p => ['₹' + p.toLocaleString('en-IN'), m(r({ price: p }).raw.best)]))}
<h2>When FBF makes sense</h2>
<p>On fees alone the two are usually close. FBF wins when your own packing is slow or costly, or when you sell enough that stock doesn’t sit. Shipping it yourself wins on slow sellers and on odd-shaped items with a high pick-and-pack slab.</p>
<p>To see the same product against Amazon, use the <a href="{{root}}tools/amazon-flipkart-profit-calculator">Amazon vs Flipkart calculator</a>.</p>`;
export default t;
