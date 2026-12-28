import { UK, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  // name, max sides cm, max unit g, max dimensional g (0 = unit weight only), bands: [g, normal, holiday peak], cut announced for 2027
  const C = [
    ['Light envelope', 33, 23, 2.5, 100, 0, [[20, 1.83, 1.83], [40, 1.87, 1.87], [60, 1.89, 1.89], [80, 2.07, 2.07], [100, 2.08, 2.08]], .12],
    ['Standard envelope', 33, 23, 2.5, 460, 0, [[210, 2.10, 2.10], [460, 2.16, 2.16]], .12],
    ['Large envelope', 33, 23, 4, 960, 0, [[960, 2.72, 2.79]], .12], ['Extra-large envelope', 33, 23, 6, 960, 0, [[960, 2.94, 3.01]], .12],
    ['Small parcel', 35, 25, 12, 3900, 2100, [[150, 2.91, 3.02], [400, 3.00, 3.11], [900, 3.04, 3.15], [1400, 3.05, 3.16], [1900, 3.25, 3.37], [3900, 3.27, 3.39]], .21],
    ['Standard parcel', 45, 34, 26, 11900, 7960, [[150, 2.94, 3.05], [400, 3.01, 3.12], [900, 3.06, 3.18], [1400, 3.26, 3.38], [1900, 3.48, 3.61], [2900, 3.49, 3.62], [3900, 3.54, 3.67], [5900, 3.56, 3.69], [8900, 3.57, 3.70], [11900, 3.58, 3.71]], .22],
  ];
  const LOW = { 'Light envelope': [[20, 1.46], [40, 1.50], [60, 1.52], [80, 1.67], [100, 1.70]], 'Standard envelope': [[210, 1.73], [460, 1.87]], 'Large envelope': [[960, 2.42]], 'Extra-large envelope': [[960, 2.65]], 'Small parcel': [[150, 2.67], [400, 2.70]] };
  const [a, b, c] = [v.l, v.w, v.t].sort((x, y) => y - x), g = v.wt, dim = a * b * c / 5000 * 1000, T = C.find(t => a <= t[1] && b <= t[2] && c <= t[3] && g <= t[4] && (!t[5] || dim <= t[5])), bill = T && T[5] ? Math.max(g, dim) : g;
  const lim = v.when === '2027' ? 20 : /grocery|beauty|kitchen/.test(v.cat) ? 10 : 20;
  const isLow = p => T && LOW[T[0]] && g <= 400 && p <= lim;
  const ful = p => { if (!T) return v.over; if (isLow(p)) return LOW[T[0]].find(x => g <= x[0])[1]; const r = T[6].find(x => bill <= x[0]) || T[6][T[6].length - 1]; return v.when === 'peak' ? r[2] : r[1] - (v.when === '2027' ? T[7] : 0); };
  const ref = p => { const r = { grocery: p <= 10 ? 5 : 15, vit: p <= 10 ? 5 : 15, beauty: p <= 10 ? 8 : 15, home: p <= 20 ? 8 : 15, kitchen: 15, pet: p <= 10 ? 5 : 15, other: 15, elec: 7 }[v.cat]; return v.cat === 'grocery' ? p * r / 100 : Math.max(.25, p * r / 100); };
  const store = a * b * c / 28316.85 * (v.q4 ? 1.51 : .76) * v.months, plan = 25 / Math.max(1, v.units), k = v.reg ? 1 : 1.2;
  const all = p => { const vat = v.reg ? p - p / (1 + v.vat / 100) : 0, r = ref(p), f = ful(p), dsf = (r + f) * .02, fuel = f * .02, fees = (r + f + dsf + fuel + store + plan) * k, ad = p * v.ads / 100, rt = p * v.ret / 100; return { vat, r, f, dsf, fuel, fees, ad, rt, xv: fees - fees / k, profit: p - vat - fees - ad - rt - v.cost - v.ship }; };
  const x = all(v.price), m = v.price ? x.profit / v.price * 100 : 0, edges = [10, 20].filter(p => p < v.price && all(p).profit > x.profit + .005).sort((p, q) => all(q).profit - all(p).profit);
  const slim = T && c > 2.5 && a <= 33 && b <= 23 && g <= 460 && !isLow(v.price) ? ful(v.price) - (g <= 100 ? 2.08 : 2.16) + (v.when === '2027' ? .12 : 0) : 0;
  return {
    headline: [{ label: 'Profit per unit', value: h.money(x.profit), bad: x.profit < 0 }, { label: 'Margin on your price', value: h.pct(m) }],
    stats: [{ label: 'Size tier', value: T ? T[0] : 'Oversize' }, { label: 'Billed weight', value: h.num(bill) + ' g' }, { label: 'Rate used', value: !T ? 'Your own figure' : isLow(v.price) ? 'Low-price FBA' : 'Standard FBA' }, { label: 'Profit per month', value: h.money(x.profit * v.units, null, 0) }],
    verdict: !T ? { tone: 'mid', text: 'This pack is oversize. Type Amazon’s fee for it in the box that has appeared.' } : x.profit < 0 ? { tone: 'bad', text: 'You lose money on each order. A two-pack spreads the fulfilment fee and often fixes it.' } : edges.length ? { tone: 'mid', text: `Try ${h.money(edges[0])}. You’d keep ${h.money(all(edges[0]).profit)} a unit, more than now, because Amazon’s fees drop at that price.` } : slim > .02 ? { tone: 'mid', text: `Get the pack down to 2.5 cm thick and it travels as an envelope, saving about ${h.money(slim)} a unit.` } : m < 15 ? { tone: 'mid', text: 'There’s profit, but not enough to fund a price war or a slow quarter.' } : { text: 'Good numbers. You’ve got room for coupons and ads.' },
    bars: { title: 'Where the sale price goes', items: [{ label: 'VAT', value: x.vat }, { label: 'Referral fee', value: x.r * 1.02 * k }, { label: 'FBA and storage', value: (x.f * 1.04 + store) * k }, { label: 'Seller plan', value: plan * k }, { label: 'Ads and returns', value: x.ad + x.rt }, { label: 'Product and freight', value: v.cost + v.ship }, { label: 'You', value: Math.max(0, x.profit), keep: true }] },
    rows: [['Sale price', h.money(v.price)], ['VAT you pass on', h.money(-x.vat)], ['Referral fee', h.money(-x.r)], [v.when === '2027' && T && !isLow(v.price) ? 'FBA fulfilment (estimate)' : 'FBA fulfilment', h.money(-x.f)], ['Digital services fee, 2%', h.money(-x.dsf)], ['Fuel and logistics surcharge, 2%', h.money(-x.fuel)], [`Storage, ${h.num(v.months, 1)} months`, h.money(-store)], ['Seller plan share', h.money(-plan)], ...(v.reg ? [] : [['VAT on Amazon’s fees', h.money(-x.xv)]]), ['Ads', h.money(-x.ad)], ['Returns', h.money(-x.rt)], ['Product cost', h.money(-v.cost)], ['Freight to Amazon', h.money(-v.ship)], ['Profit per unit', h.money(x.profit), 1]],
  };
}
const inputs = [
  { legend: 'Your product', fields: [
    { id: 'price', label: 'Sale price, VAT included (£)', type: 'number', value: 10.99, min: 0 },
    { id: 'cat', label: 'Amazon category', type: 'select', value: 'grocery', options: [['grocery', 'Grocery and gourmet'], ['vit', 'Vitamins and supplements'], ['beauty', 'Beauty, health and personal care'], ['home', 'Home products'], ['kitchen', 'Kitchen'], ['pet', 'Pet food and clothing'], ['elec', 'Consumer electronics (7%)'], ['other', 'Toys, sports, pet supplies and most others (15%)']] },
    { id: 'reg', label: 'I’m VAT registered', type: 'check', value: true },
    { id: 'vat', label: 'VAT rate on the product (%)', help: '0 for most food. 20 for snacks, sweets, drinks and beauty', type: 'number', value: 0, min: 0, max: 20, show: v => v.reg },
    { id: 'cost', label: 'Cost to make one (£)', type: 'number', value: 2.4, min: 0 },
    { id: 'ship', label: 'Freight to Amazon, per unit (£)', type: 'number', value: .3, min: 0 },
  ] },
  { legend: 'The packed product', fields: [
    { id: 'l', label: 'Length (cm)', type: 'number', value: 22, min: 0 }, { id: 'w', label: 'Width (cm)', type: 'number', value: 15, min: 0 }, { id: 't', label: 'Thickness (cm)', type: 'number', value: 5, min: 0 }, { id: 'wt', label: 'Weight (g)', type: 'number', value: 280, min: 1 },
    { id: 'over', label: 'Amazon’s oversize fee (£)', help: 'From your Revenue Calculator', type: 'number', value: 6.5, min: 0, show: v => { const s = [v.l, v.w, v.t].sort((x, y) => y - x); return s[0] > 45 || s[1] > 34 || s[2] > 26 || v.wt > 11900 || s[0] * s[1] * s[2] / 5 > 7960; } },
  ] },
  { legend: 'How you sell', fields: [
    { id: 'when', label: 'Which rates', type: 'select', value: '2027', options: [['2027', 'From 15 January 2027 (estimate)'], ['peak', 'Holiday peak, until 14 January 2027'], ['now', '2026 card without the peak fee']] },
    { id: 'units', label: 'Units sold a month', type: 'number', value: 300, min: 1 }, { id: 'ads', label: 'Ad spend (% of sales)', type: 'number', value: 10, min: 0, max: 100 }, { id: 'ret', label: 'Returns (% of sales)', type: 'number', value: 2, min: 0, max: 100 }, { id: 'months', label: 'Months in storage', type: 'number', value: 1.5, min: 0 }, { id: 'q4', label: 'Stored October to December', type: 'check', value: false },
  ] },
];
const at = o => compute(defaults(inputs, o), UK), prof = o => at(o).headline[0].value;
export default {
  slug: 'amazon-uk-fba-calculator', short: 'Amazon UK FBA calculator', card: 'Referral fee, low-price FBA, VAT and real profit per unit on Amazon.co.uk.',
  group: 'market', region: ['uk'], currency: 'GBP', locale: 'en-GB', color: 'sun',
  title: 'Amazon FBA Calculator UK: Fees, VAT and Profit',
  desc: 'Work out Amazon UK FBA fees and real profit per unit. Covers the £10 and £20 price steps, low-price FBA, VAT, the 2% digital services fee and 2027 changes.',
  h1: ['Amazon FBA', 'calculator (UK).'],
  intro: 'A few pence on the price or a centimetre off the pack can change what Amazon charges you. Type one product and see your profit after VAT and every fee.',
  inputs, compute,
  tests: [
    { in: { when: 'now', price: 25, cat: 'other', l: 30, w: 20, t: 10, wt: 800 }, has: ['Small parcel', '1,200 g', '−£3.05', '−£3.75', '−£0.14'] }, // 6000/5000 = 1.2 kg; 2% x 6.80
    { in: { when: 'now', price: 9.5 }, has: ['−£0.48', '−£2.65', 'Low-price FBA'] }, // 5%; XL envelope, low price
    { in: { when: 'peak', price: 12 }, has: ['−£1.80', '−£3.01', 'Standard FBA'] }, // grocery over £10 isn’t low-price until 15 Jan
    { in: { when: 'now', price: 24, vat: 20, cat: 'beauty' }, has: ['−£4.00', '−£3.60'] },
    { in: { l: 60 }, has: ['Oversize', '−£6.50'] },
  ],
  learn: `<h2>The £10 step for food, supplements and beauty</h2>
<p>Grocery pays 5% up to £10 and 15% on the whole price above it. So the first penny over £10 is an expensive one. Same pack, same cost, from 15 January:</p>
${table('Grocery item, 280 g, 22 × 15 × 5 cm', ['Price', 'Referral fee', 'Profit per unit'], [8.99, 10, 10.99, 12.49].map(p => { const r = at({ price: p }); return [UK.money(p), r.rows[2][1].replace('−', ''), r.headline[0].value]; }))}
<h2>What changes on 15 January 2027</h2>
<p>Amazon announced average cuts of 12p on envelopes, 21p on small parcels and 22p on standard parcels. It also opened low-price FBA to food, beauty and kitchen items up to £20, where the limit used to be £10. We couldn’t open the new band-by-band card, so our 2027 option takes the average cut off the 2026 fee. Low-price rates stay as they were. Treat it as a planning number until you see Amazon’s quote for your ASIN.</p>
<h2>Thickness is what you pay for</h2>
${table('Fulfilment fee for a 300 g item over £20, 2026 card', ['Pack', 'Tier', 'Fee'], [2.5, 4, 6, 8].map(t => { const r = at({ when: 'now', price: 25, cat: 'other', l: 30, w: 20, t, wt: 300 }); return [`30 × 20 × ${t} cm`, r.stats[0].value, r.rows[3][1].replace('−', '')]; }))}
<p>Only parcels are billed on dimensional weight, which is length × width × height in cm divided by 5,000. Envelopes go by the scale. Flat pouches win for that reason.</p>`,
  faqs: [
    ['Is VAT taken off before Amazon’s cut?', 'No. The referral fee is worked out on the full price the shopper pays, VAT included. That’s why a standard-rated product earns less than a zero-rated one at the same price.'],
    ['What is the digital services fee?', 'Amazon adds 2% to its referral and fulfilment fees on UK sales. A 15% referral fee works out at 15.3%. The 2% fuel surcharge is separate and only applies to fulfilment.'],
    ['I’m not VAT registered. What changes?', 'You don’t hand over VAT on your sales, but you can’t claim back VAT on Amazon’s fees either. Untick the box and we add 20% to them.'],
    ['Does this work for Germany or France?', 'No. Those stores have their own euro rates, and small-item fees there are going up in January while the UK’s come down.'],
  ],
  sources: [
    { name: 'Amazon: FBA rate card Europe, from 2 November 2026 (PDF)', url: 'https://m.media-amazon.com/images/G/02/sell/images/261014-FBA-Rate-Card-EN.pdf' },
    { name: 'Amazon UK: selling plans and referral fee changes', url: 'https://sell.amazon.co.uk/pricing' },
    { name: 'About Amazon Europe: 2026 fee changes', url: 'https://www.aboutamazon.eu/news/empowering-small-business/update-to-european-referral-and-fulfilment-by-amazon-fees-for-2026' },
    { name: 'TrueBooks: UK and EU changes from January 2027', url: 'https://truebooks.co.uk/news/amazon-2027-eu-referral-fba-fee-changes' },
    { name: 'MrPrime: UK referral fees and digital services fee', url: 'https://mrprime.com/insights/amazon-seller-fees-uk/' },
  ], checked: DAY,
  disclaimer: 'Excludes oversize tiers, clothing, dangerous goods, storage utilisation and stock older than 240 days.',
  related: ['amazon-fba-calculator-us', 'uk-packaging-epr-calculator', 'tiktok-shop-fee-calculator', 'thumbnail-test'],
  cta: ['Two centimetres thinner, every order cheaper', 'We design packs that fit the cheaper Amazon tier and still look like a proper brand.'],
};
