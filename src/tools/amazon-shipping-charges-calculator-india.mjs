import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const R = [['1', 'North: Delhi, Haryana, Punjab, Rajasthan, HP, J&K, Uttarakhand, Chandigarh'], ['1b', 'Uttar Pradesh, west and central (Zone A)'], ['2', 'West: Maharashtra, Gujarat, Madhya Pradesh, Daman'], ['3', 'South: Karnataka, Tamil Nadu, Telangana, AP, Kerala, Goa'], ['4', 'East and North-East, Bihar, Odisha, Chhattisgarh, West Bengal'], ['4b', 'Uttar Pradesh, east (Zone B: Varanasi, Prayagraj, Gorakhpur, Ayodhya)']];
const t = {
  slug: 'amazon-shipping-charges-calculator-india', short: 'Amazon shipping charges calculator (India)',
  card: 'Easy Ship, FBA and self-ship for the same parcel, by weight, box size and region.',
  group: 'ship', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'sun',
  title: 'Amazon Shipping Charges Calculator India: Easy Ship, FBA',
  desc: 'Calculate Amazon seller shipping charges in India by weight, box size and region. Compare Easy Ship, FBA and self-ship with the March 2026 rates and 18% GST.',
  h1: ['Amazon shipping charges', 'calculator for India.'],
  intro: 'Type your parcel’s weight and box size, and pick where it’s going. You’ll see what a seller pays with Easy Ship, FBA and your own courier.',
  inputs: [
    { legend: 'Your parcel, packed', fields: [ n('g', 'Weight (g)', 650), n('L', 'Length (cm)', 28), n('W', 'Width (cm)', 20), n('H', 'Height (cm)', 12) ] },
    { legend: 'Where it’s going', fields: [ s('from', 'Ships from', '2', R), s('to', 'Delivered to', '1', R), s('city', 'Same city?', 'no', [['no', 'No'], ['yes', 'Yes, seller and buyer are in one city']]), s('step', 'Your STEP level', 1, [[0, 'Premium or Advanced'], [1, 'Standard'], [2, 'Basic']], { numeric: true }) ] },
    { legend: 'If you use FBA', fields: [ n('months', 'Months in Amazon’s warehouse', 1, { max: 24 }) ] },
    { legend: 'If you ship it yourself', fields: [ n('c1', 'Your courier, first 500 g (₹)', 72, { help: 'Type your own rate, before GST' }), n('c2', 'Your courier, each extra 500 g (₹)', 40, { help: 'An example to replace' }), n('box', 'Your box and packing (₹)', 15, { help: 'Added to Easy Ship and self-ship' }) ] },
    { legend: 'Volume', fields: [ n('orders', 'Parcels a month', 300) ] },
  ],
  compute(v, h) {
    const m = x => h.money(x, 'INR', 2), up = x => Math.ceil(+x.toFixed(6)), reg = x => x[0], same = reg(v.from) === reg(v.to), zone = same ? 'Regional' : 'National', k = v.step;
    const vol = v.L * v.W * v.H / 5000, act = v.g / 1000, kg = Math.max(act, vol, .01), side = [v.L, v.W, v.H].sort((a, b) => b - a), hb = kg > 22.5 || side[0] > 183 || side[0] + 2 * (side[1] + side[2]) > 300;
    // [first 500 g, up to 1 kg, up to 2 kg] by STEP level, then each kg from 2 to 5, each kg after 5
    const G = { es: [[53, 73, 110], [55, 75, 112], [59, 79, 116], 34, 18], Regional: [[37, 52, 76], [39, 54, 78], [42, 58, 82], 24, 13], National: [[63, 83, 120], [65, 85, 122], [69, 89, 126], 34, 18] };
    const std = (T, w) => w <= .5 ? T[k][0] : w <= 1 ? T[k][1] : w <= 2 ? T[k][2] : T[k][2] + up(Math.min(w, 5) - 2) * T[3] + up(Math.max(0, w - 5)) * T[4];
    const HB = v.city === 'yes' ? [[108, 110, 114], 6, 5] : same ? [[158, 160, 164], 10, 6] : [[298, 300, 304], 18, 12], big = w => HB[0][k] + up(Math.max(0, Math.min(w, 25) - 12)) * HB[1] + up(Math.max(0, w - 25)) * HB[2];
    const wh = hb ? big(kg) : std(G[zone], kg), pick = hb ? 26 : 17 + up(Math.max(0, Math.min(kg, 5) - 1)) * 5 + up(Math.max(0, kg - 5) / 5) * 2, stor = v.L * v.W * v.H / 28316.85 * 50 * v.months;
    const es = hb ? null : std(G.es, kg), fba = wh + pick + stor, self = v.c1 + up(Math.max(0, kg - .5) / .5) * v.c2, A = es == null ? Infinity : es + v.box, S = self + v.box;
    const best = Math.min(A, fba, S), who = best === A ? 'Easy Ship' : best === fba ? 'FBA' : 'Your own courier', slab = w => w <= .5 ? 'Up to 500 g' : w <= 1 ? '500 g to 1 kg' : w <= 2 ? '1 to 2 kg' : up(w) + ' kg';
    const floor = Math.max(act, .01), save = !hb && vol > act ? std(G.es, kg) - std(G.es, floor) : 0, goal = floor <= .5 ? .5 : floor <= 1 ? 1 : up(floor);
    const na = 'Not covered', g = x => x == null ? na : m(x);
    return {
      raw: { es, wh, fba, self, kg, vol },
      headline: [{ label: 'Easy Ship charge', value: g(es) }, { label: 'FBA delivery charge', value: m(wh) }],
      stats: [{ label: 'You’re billed for', value: h.num(kg, 2) + ' kg' }, { label: 'Weight slab', value: slab(kg) }, { label: 'Volumetric weight', value: h.num(vol, 2) + ' kg' }, { label: 'FBA zone', value: hb && v.city === 'yes' ? 'Local' : zone }, { label: 'Cheapest in total', value: who }, { label: 'Cheapest, per month', value: h.money(best * v.orders, 'INR', 0) }],
      verdict: hb ? { tone: 'mid', text: 'Amazon treats this as heavy and bulky, so a different rate card applies. The FBA figure uses it. Get the Easy Ship rate from Seller Central.' } : save > 0 ? { tone: 'mid', text: 'You’re paying for air. The box counts as ' + h.num(vol, 2) + ' kg but the parcel weighs ' + h.num(act, 2) + ' kg. Get the box under ' + h.num(goal * 5000) + ' cubic cm and Easy Ship drops by ' + m(save) + ' a parcel.' } : { text: who + ' is cheapest for this parcel at ' + m(best) + ' before GST. Your box isn’t costing you extra.' },
      html: '<div class="card"><h2>Total cost of getting it there</h2><div class="scroll"><table class="rows"><tbody><tr class="t"><td></td><td>Easy Ship</td><td style="text-align:right">FBA</td><td style="text-align:right">You ship</td></tr>' + [['Delivery', es, wh, self], ['Pick and pack', 0, pick, 0], ['Storage', 0, stor, 0], ['Your box', v.box, 0, v.box], ['Total', es == null ? null : A, fba, S], ['With 18% GST on fees', es == null ? null : es * 1.18 + v.box, fba * 1.18, self * 1.18 + v.box]].map((r, i) => '<tr' + (i === 4 ? ' class="t"' : '') + '><td>' + r[0] + '</td><td>' + g(r[1]) + '</td><td style="text-align:right">' + g(r[2]) + '</td><td style="text-align:right">' + g(r[3]) + '</td></tr>').join('') + '</tbody></table></div><p class="note" style="margin-top:12px">Referral and closing fees are separate. Registered sellers can claim the GST back.</p></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['1.34 kg', '₹112.00', '₹122.00', '₹37.00', '₹155.87'] }, // 28×20×12/5000=1.344 ; pick 17+5 ; storage .2373 cu ft ×50=11.87 → 122+22+11.87=155.87
    { in: { g: 4800, L: 0, from: '1', to: '1b' }, has: ['₹150.00', 'Regional'] }, // 78+3×24
    { in: { g: 30000, L: 0 }, has: ['₹594.00', 'heavy and bulky'] }, // 300+13×18+5×12
    { in: { g: 400, L: 10, W: 10, H: 10, step: 0 }, has: ['₹53.00', '₹63.00', 'Up to 500 g'] },
  ],
  faqs: [
    ['Do buyers pay these charges?', 'No. These are what Amazon charges the seller to deliver an order. What a shopper sees at checkout depends on Prime, the order value and the seller’s own settings. To see the full effect on your profit, use the Amazon vs Flipkart calculator below.'],
    ['Why is Easy Ship the same for every city?', 'Since 16 March 2026 the published Easy Ship card is one flat rate for the whole country. Only FBA still changes with distance: cheaper when Amazon’s warehouse and the buyer are in the same region, dearer when the parcel crosses regions.'],
    ['Is there a discount on products under ₹300?', 'Amazon’s March 2026 note says Easy Ship sellers pay ₹10 less for delivery and ₹5 less in closing fees on products under ₹300. We leave that out because the rate card doesn’t show it. If your product is under ₹300, expect a slightly smaller bill.'],
    ['What makes a parcel heavy and bulky?', 'Any one of these: over 22.5 kg, a longest side over 183 cm, or length plus twice the width and height over 300 cm. Fridges, beds and similar goods count too.'],
  ],
  sources: [
    { name: 'Amazon.in: fees and pricing, volumetric weight and size limits', url: 'https://sell.amazon.in/fees-and-pricing' },
    { name: 'Amazon Seller Forums: fee changes from 16 March 2026', url: 'https://sellercentral.amazon.in/seller-forums/discussions/t/5edc203d-8623-4838-8ed3-b3fc6289cb45' },
    { name: 'Zoutons: Amazon’s March 2026 rate grids typed out by STEP level', url: 'https://zoutons.com/news/amazon-weight-handling-fee-2026' },
    { name: 'SellerAssist: the same rates, with Amazon’s four regions', url: 'https://sellerassist.in/guides/amazon-shipping-fees-for-sellers' },
    { name: 'Blooprint: FBA pick and pack, and storage', url: 'https://blooprint.in/blog/amazon-seller-fees-india-explained/' },
    { name: 'ClickPost: courier rates used for the self-ship example', url: 'https://www.clickpost.ai/blog/ecommerce-shipping-cost-statistics-india' },
  ], checked: CHECKED,
  disclaimer: 'Amazon shows its current rate grids as images, so these rates come from three sites that typed them out and agree with each other. Check Seller Central before you set prices. Long-term storage and removal fees aren’t included.',
  related: ['amazon-flipkart-profit-calculator', 'flipkart-seller-fee-calculator', 'dimensional-weight-calculator', 'cod-rto-calculator'],
  cta: ['Stop paying to ship air', 'A box 3 cm shorter can move you down a slab on every order. We design cartons around the product and the rate card.'],
};
const r = sim(t), m = x => r.h.money(x, 'INR', 0), W = [[500, 'Up to 500 g'], [1000, '500 g to 1 kg'], [2000, '1 to 2 kg'], [3000, '3 kg'], [5000, '5 kg'], [10000, '10 kg']];
t.learn = `<h2>Amazon shipping charges in India, 2026</h2>
<p>These are Amazon’s seller rates at the Standard STEP level from 16 March 2026, before 18% GST:</p>
${table(['Parcel', 'Easy Ship, all India', 'FBA, same region', 'FBA, across regions'], W.map(([g, l]) => { const a = r({ g, L: 0, from: '1', to: '1' }), b = r({ g, L: 0 }); return [l, m(a.raw.es), m(a.raw.wh), m(b.raw.wh)]; }))}
<p>Premium and Advanced sellers pay ₹2 less on most of these, and Basic sellers ₹3 to ₹4 more. FBA also adds pick and pack, from ₹17 a unit, plus storage at ₹50 a cubic foot each month.</p>
<h2>Volumetric weight, with an example</h2>
<p>Amazon multiplies length, width and height in centimetres and divides by 5,000. It bills whichever is higher, that number or the real weight.</p>
<p>Take a 650 g product in a 28 × 20 × 12 cm box. The box works out to 1.34 kg, so you pay ₹112 with Easy Ship. Put the same product in a 25 × 18 × 11 cm box and it’s 0.99 kg. Now you pay ₹75. That’s ₹37 back on every order for trimming 3 cm, 2 cm and 1 cm.</p>
<h2>Easy Ship, FBA or your own courier?</h2>
<ul class="dots"><li><b>Easy Ship:</b> you keep the stock and pack it, and Amazon picks it up. Good for a new or slow product.</li><li><b>FBA:</b> Amazon stores, packs and ships. Total cost is often a little higher, and you get faster delivery.</li><li><b>Self-ship:</b> you book the courier. Worth it for local orders, or if you ship enough to get a good rate.</li></ul>`;
export default t;
